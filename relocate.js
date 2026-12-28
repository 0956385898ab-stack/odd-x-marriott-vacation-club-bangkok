
const hint=stage.querySelector('.caption span'),normalHint='Select a person, then a destination · Double-tap for profile';
let timer;
function say(text){clearTimeout(timer);hint.textContent=text;timer=setTimeout(()=>hint.textContent=chosen?chosen.name+' · Select a destination':normalHint,7500)}
hint.textContent=normalHint;
function direct(a){
 let dest=a.manual,at=dest.ride,near=stations.filter(s=>!s.owner&&(!s.gate.owner||s.gate===a.cell)&&(at?s.kind===at:s.ride?dist(dest,s)<6||dist(dest,s.gate)<3:dist(dest,s)<(s.kind==="sleep"&&dest.z>21?14:3.4))).sort((s,t)=>dist(dest,s)-dist(dest,t));
 for(let c of [...near.map(s=>s.gate),...cells.filter(c=>!c.owner&&!c.station?.owner).sort((s,t)=>dist(dest,s)-dist(dest,t)).slice(0,24)]){
 let path=paused?[c]:route(a.cell,c);if(!path.length&&c!==a.cell)continue;
 if(dest.z>21&&dest.x< -10&&dest.x> -30&&!near.includes(c.station))say('Beds are busy. Resting nearby.');if(at&&!near.includes(c.station))say('No free seat · heading to the nearest path');if(near.includes(c.station))reserve(a,c.station);a.path=path;a.goal=c;if(!path.length)arrive(a);return
 }
 a.manual=null;a.wait=5;say('No clear route. Choose another spot.')
}
function sendTo(a,e){
 let b=world.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;
 if(u<0||u>1||v<0||v>1)return;
 let z0=project(0,0,0)[1],z1=project(0,0,1)[1];
 a.hit.blur();hint.textContent=normalHint;a.manual={x:(u-.5+district)*68,z:(v*100-z0)/(z1-z0)};
 let {x,z}=a.manual;
 if(x<-35){if(x<-69&&z<3)a.manual.ride='wheel';else if(x>-65&&z<2)a.manual.ride='coaster';else if(x<-71&&z>7)a.manual.ride='pool';else if(x>-64&&z>7)a.manual.ride='carousel'}
 if(x>35&&z>quai(x)&&z<river(x)+6)a.manual.ride='boat';
 if(e.ride)a.manual.ride=e.ride;let requested=a.manual.ride;a.wait=0;a.path=[];a.goal=null;if(a.action==='idle'&&!a.leaving)release(a);
 chosen=null;lastPerson=null;view.classList.remove('choosing');
 if(paused){if(a.next){a.next.owner=null;a.next=null}release(a);a.action='idle';a.leaving=false;direct(a);if(a.goal){a.cell.owner=null;a.cell=a.goal;a.cell.owner=a;a.path=[];a.root.position.set(a.cell.x,.09,a.cell.z);arrive(a)}pose(a,1);render(0)}
 if(hint.textContent===normalHint)say(a.name+' · '+(requested?rideLabels[requested]:'Destination selected')+(paused?'':' · On the way'));render(0);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){chosen=null;view.classList.remove('choosing');hint.textContent=normalHint}});
const marker=add(world,'span','','destination');

let lastTap=0,lastPerson=null;
function clearPick(){chosen=null;ring.visible=false;view.classList.remove('choosing');hint.textContent=normalHint;render(0)}
function pickPerson(a){
 if(dialog.open)return;
 let t=performance.now();if(lastPerson===a&&t-lastTap<570){lastPerson=null;clearPick();select(a);return}
 lastPerson=a;lastTap=t;clearTimeout(timer);chosen=a;view.classList.add('choosing');hint.textContent=a.name+' · Select a destination or press Esc';render(0)
}
view.addEventListener('pointerdown',e=>{grab=fingers.size===1?people.find(a=>a.hit===e.target||a.tag===e.target):null;if(fingers.size>1)marker.hidden=true});
view.addEventListener('pointerup',e=>{marker.hidden=true;if(grab&&dragged){sendTo(grab,e)}grab=null});
view.addEventListener('click',e=>{if(chosen&&!e.target.closest('button')&&!dragged)sendTo(chosen,e)});
view.addEventListener('pointercancel',()=>{grab=null;marker.hidden=true});
document.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>switchTo(+b.dataset.zone));
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearPick()});

view.addEventListener('dblclick',e=>{let a=people.find(p=>p.hit===e.target||p.tag===e.target);if(a&&!dialog.open){clearPick();select(a)}});
const rideLabels={wheel:'Sky wheel',coaster:'Roller coaster',pool:'Lido pool',carousel:'Carousel',boat:'River boat'};
function rideRequest(a,kind){
 const ride=rides.find(r=>r.kind===kind);
 if(!ride)return;
 const rect=world.getBoundingClientRect(),[x,y]=project(ride.x,0,ride.z);
 sendTo(a,{clientX:rect.left+rect.width*x/100,clientY:rect.top+rect.height*y/100,ride:kind});
}
function pickRide(kind){
 if(chosen){rideRequest(chosen,kind);return}
 openPanel();add(content,'small','CHOOSE A RIDER');add(content,'h2',rideLabels[kind]);
 const q=add(content,'input');q.placeholder='Search by name';const list=add(content,'div');list.id='results';
 q.oninput=()=>{list.replaceChildren();for(let a of people.filter(a=>a.name.toLowerCase().includes(q.value.toLowerCase()))){let b=add(list,'button',a.name);b.onclick=()=>{dialog.close();rideRequest(a,kind)}}if(!list.children.length)add(list,'p','No matching colleague.')};q.oninput();q.focus()
}
for(let s of signs){
 let type=s.node.textContent==='Chao Phraya'?'boat':Object.keys(rideLabels).find(k=>rideLabels[k]===s.node.textContent);
 if(!type)continue;
 let old=s.node;s.node=add(world,'button',rideLabels[type]+' ↗','gate ride');old.remove();
 s.node.onclick=()=>pickRide(type);
 if(type==='boat'){s.x=51;s.z=13}
}
refreshSigns();

