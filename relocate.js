let chosen=null,grab=null;
const hint=stage.querySelector('.caption span'),normalHint='Drag a character or select Move · Simulated only';
let timer;
function say(text){clearTimeout(timer);hint.textContent=text;timer=setTimeout(()=>hint.textContent=normalHint,5500)}
hint.textContent=normalHint;
function direct(a){
 let dest=a.manual,near=stations.filter(s=>!s.owner&&(!s.gate.owner||s.gate===a.cell)&&dist(dest,s)<(s.kind==="sleep"&&dest.z>21?14:3.4)).sort((s,t)=>dist(dest,s)-dist(dest,t));
 for(let c of [...near.map(s=>s.gate),...cells.filter(c=>!c.owner&&!c.station?.owner).sort((s,t)=>dist(dest,s)-dist(dest,t)).slice(0,24)]){
 let path=paused?[c]:route(a.cell,c);if(!path.length&&c!==a.cell)continue;
 if(dest.z>21&&dest.x< -10&&!near.includes(c.station))say('Beds are busy. Resting nearby.');if(near.includes(c.station))reserve(a,c.station);a.path=path;a.goal=c;if(!path.length)arrive(a);return
 }
 a.manual=null;a.wait=5;say('No clear route. Choose another spot.')
}
function sendTo(a,e){
 let b=world.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;
 if(u<0||u>1||v<0||v>1)return;
 let z0=project(0,0,0)[1],z1=project(0,0,1)[1];
 a.manual={x:(u-.5)*68,z:(v*100-z0)/(z1-z0)};
 a.wait=0;a.path=[];a.goal=null;if(a.action==='idle'&&!a.leaving)release(a);
 chosen=null;view.classList.remove('choosing');
 if(paused){if(a.next){a.next.owner=null;a.next=null}release(a);a.action='idle';a.leaving=false;direct(a);if(a.goal){a.cell.owner=null;a.cell=a.goal;a.cell.owner=a;a.path=[];a.root.position.set(a.cell.x,.09,a.cell.z);arrive(a)}pose(a,1);render(0)}
 if(!hint.textContent.startsWith('Beds')&&!hint.textContent.startsWith('No clear'))say(a.name+' · Destination selected');a.hit.focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){chosen=null;view.classList.remove('choosing');hint.textContent=normalHint}});
const marker=add(world,'span','','destination');
view.addEventListener('pointerdown',e=>{grab=fingers.size===1?(chosen||people.find(a=>a.hit===e.target)):null;if(fingers.size>1)marker.hidden=true});
view.addEventListener('pointerup',e=>{marker.hidden=true;if(grab&&(dragged||chosen)){sendTo(grab,e);dragged=true}grab=null});
view.addEventListener('pointercancel',()=>{grab=null;marker.hidden=true});
