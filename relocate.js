
const hint=stage.querySelector('.caption span'),normalHint='Select a person → Go to… or tap the map · Double-tap for profile';
let timer;
function say(text){clearTimeout(timer);hint.textContent=text;timer=setTimeout(()=>hint.textContent=chosen?chosen.name+' · Select a destination':normalHint,7500)}
hint.textContent=normalHint;
function direct(a){
 let dest=a.manual,at=dest.ride,near=stations.filter(s=>!s.owner&&(!s.gate.owner||s.gate===a.cell)&&(at?s.kind===at:s.ride?dist(dest,s)<6||dist(dest,s.gate)<3:dist(dest,s)<(s.kind==="sleep"&&dest.z>21&&dest.z<28?14:3.4))).sort((s,t)=>dist(dest,s)-dist(dest,t));
 for(let c of [...near.map(s=>s.gate),...cells.filter(c=>!c.owner&&!c.station?.owner).sort((s,t)=>dist(dest,s)-dist(dest,t)).slice(0,24)]){
 let path=paused?[c]:route(a.cell,c);if(!path.length&&c!==a.cell)continue;
 if(dest.z>21&&dest.z<28&&dest.x< -10&&dest.x> -30&&!near.includes(c.station))say('Beds are busy. Resting nearby.');if(at&&!near.includes(c.station))say('No free seat · heading to the nearest path');if(near.includes(c.station))reserve(a,c.station);a.path=path;a.goal=c;if(!path.length)arrive(a);return
 }
 a.manual=null;a.wait=5;say('No clear route. Choose another spot.')
}
// User-directed rides always bind to a live seat, never a fallback path.
function board(a,dest){
 window.releasePlay?.(a);
 const kind=dest.ride;
 const choices=stations.filter(s=>s.kind===kind&&s.ride?.g&&(!s.owner||s.owner===a||(!s.owner.boarded&&!s.owner.manual&&s.owner.action===kind))&&(!s.gate.owner||s.gate.owner===a||s.gate.owner===s.owner));
 const score=s=>(s===dest.preferred?-1000:0)+(s.owner&&s.owner!==a?250:0)+dist(dest,s);
 let seat=choices.sort((l,r)=>score(l)-score(r))[0];
 a.manual=null;
 if(!seat){choose(a);say('All seats busy · Try again shortly');return}
 let old=seat.owner;
 if(a.next){a.next.owner=null;a.next=null}
 a.cell.owner=null;release(a);
 if(old&&old!==a){
  release(old);old.cell=cells.filter(c=>!c.owner&&!c.station).sort((l,r)=>dist(l,seat.gate)-dist(r,seat.gate))[0]||a.cell;old.cell.owner=old;old.wait=8;old.action='idle';old.leaving=false;old.path=[];old.goal=null;
  old.root.position.set(old.cell.x,.09,old.cell.z);pose(old,1)
 }
 a.path=[];a.goal=null;a.leaving=false;a.cell=seat.gate;a.cell.owner=a;reserve(a,seat);
 a.action=kind;a.boarded=true;a.wait=300;a.angle=0;pose(a,1);
 chosen=lastPerson=null;view.classList.remove('choosing');stopCamera();targetPerson=a;
 if(following){tracking=a;trackCamera(1)}
 say(a.name+(kind==='pool'?' · Swimming · ':' · On board · ')+rideLabels[kind]);render(0)
}
function sendTo(a,e){
 let b=world.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;
 if(!e.ride&&!e.dest&&(u<0||u>1||v<0||v>1))return;
 let z0=project(0,0,0)[1],z1=project(0,0,1)[1];
 a.hit.blur();hint.textContent=normalHint;a.manual=e.dest||{x:camera.left+u*(camera.right-camera.left),z:(v*100-z0)/(z1-z0)};
 let {x,z}=a.manual;
 if(!e.ride&&window.dropPlay?.(a,x,z,e)){a.manual=null;return}
 window.releasePlay?.(a);

 if(x>-100&&x<-39&&z<28){if(x<-69&&z<5)a.manual.ride='ship';else if(x>-65&&z<4)a.manual.ride='coaster';else if(x<-71&&z>7)a.manual.ride='pool';else if(x>-65&&z>5)a.manual.ride='cars'}
 if(x>107&&Math.abs(z)<3)a.manual.ride='tuk';if(Math.abs(x-135)>3&&z>quai(x)&&z<river(x)+6)a.manual.ride='boat';
 let hit=stations.filter(s=>s.ride?.g).map(s=>{
 let [px,py]=project(s.x,s.height+.6,s.z);
 return {s,d:Math.hypot(px/100-u,(py/100-v)/aspect)*68/zoom}
 }).sort((a,b)=>a.d-b.d)[0];
 if(hit&&hit.d<(hit.s.kind==='boat'?3.5:2.2)){a.manual.ride=hit.s.kind;a.manual.preferred=hit.s}
 if(e.ride)a.manual.ride=e.ride;
 if(a.manual.ride){board(a,a.manual);return}
let requested=a.manual.ride;a.wait=0;a.path=[];a.goal=null;if(a.action==='idle'&&!a.leaving)release(a);
 stopCamera();targetPerson=a;if(following)tracking=a;chosen=null;lastPerson=null;view.classList.remove('choosing');
 if(paused){if(a.next){a.next.owner=null;a.next=null}release(a);a.action='idle';a.leaving=false;direct(a);if(a.goal){a.cell.owner=null;a.cell=a.goal;a.cell.owner=a;a.path=[];a.root.position.set(a.cell.x,.09,a.cell.z);arrive(a)}pose(a,1);if(tracking)trackCamera(1);render(0)}
 if(hint.textContent===normalHint)say(a.name+' · '+(requested?rideLabels[requested]:'Destination selected')+(paused?'':' · On the way'));render(0);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){chosen=null;view.classList.remove('choosing');hint.textContent=normalHint}});
const marker=add(world,'span','','destination');

let lastTap=0,lastPerson=null;
function clearPick(){chosen=null;ring.visible=false;view.classList.remove('choosing');hint.textContent=normalHint;render(0)}
function pickPerson(a){
 if(dialog.open)return;
 if(a.play&&chosen&&chosen!==a){window.joinPlay(chosen,a.play.id);return}
 if(chosen&&chosen!==a&&a.seat?.ride?.g&&a.action===a.seat.kind){board(chosen,{ride:a.action,preferred:a.seat,x:a.seat.x,z:a.seat.z});return}
 let t=performance.now();if(lastPerson===a&&t-lastTap<570){lastPerson=null;clearPick();select(a);return}
 lastPerson=a;lastTap=t;choose(a);window.focusPlayerGame?.(a)}
function choose(a){stopCamera();clearTimeout(timer);chosen=a;view.classList.add('choosing');hint.textContent=a.name+' · Select a destination or press Esc';render(0)
}
view.addEventListener('pointerdown',e=>{grab=fingers.size===1?people.find(a=>a.hit===e.target||a.tag===e.target):null;if(fingers.size>1)marker.hidden=true});
view.addEventListener('pointerup',e=>{marker.hidden=true;if(grab&&dragged){
 let drop=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-play]');if(drop){window.joinPlay(grab,drop.dataset.play);grab=null;return}
 let under=document.elementFromPoint(e.clientX,e.clientY)?.closest('.ride');
 let k=under&&Object.keys(rideLabels).find(k=>under.textContent.startsWith(rideLabels[k]));
 if(k)rideRequest(grab,k);else sendTo(grab,e)
 }grab=null});
view.addEventListener('click',e=>{if(!e.target.closest('button')&&!dragged){if(chosen)sendTo(chosen,e);else window.inspectPlay?.(e)}});
view.addEventListener('pointercancel',()=>{grab=null;marker.hidden=true});
document.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>switchTo(+b.dataset.zone));
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearPick()});

view.addEventListener('dblclick',e=>{let a=people.find(p=>p.hit===e.target||p.tag===e.target);if(a&&!dialog.open){clearPick();select(a)}});
const rideLabels={tuk:'Tuk-tuk',ship:'Pirate Ship',coaster:'Roller coaster',pool:'Swimming Pool',cars:'Bumper Cars',boat:'River boat'};
function rideRequest(a,kind){
 const ride=kind==='boat'?{x:0,z:quai(0)}:rides.find(r=>r.kind===kind);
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
 if(type==='boat'){s.x=0;s.z=quai(0)}
}
refreshSigns();

let targetPerson=null;
const stops=[['Office',0,0],['Shopping District',-136,0],['Coffee Corner',-22,-15],['Swimming Pool','pool'],['Pirate Ship','ship'],['Roller Coaster','coaster'],['Bumper Cars','cars'],['Zoo',59,0],['Chinatown',136,8],['Night Market',135,66],['Tuk-tuk','tuk'],['Riverside',0,35],['River Boat','boat'],['Music Room',18,25.5],['Nap Room',-19.5,24]];
for(let [i,[label]] of stops.entries())$('go').add(new Option(label,i));
$('go').onchange=e=>{
 let [,x,z]=stops[+e.target.value];e.target.selectedIndex=0;
 if(!chosen){
 directory();content.querySelector('h2').textContent='Who should go?';
 $('results').addEventListener('click',ev=>{if(ev.target.closest('button')&&chosen){if(typeof x==='string')rideRequest(chosen,x);else sendTo(chosen,{dest:{x,z}})}});
 return
 }
 if(typeof x==='string')rideRequest(chosen,x);else sendTo(chosen,{dest:{x,z}})
};
$('follow').onclick=e=>{
 following=!following;tracking=following?(chosen||targetPerson):null;
 e.target.textContent=following?'Follow ✓':'Follow';e.target.setAttribute('aria-pressed',following);
 if(tracking){flight++;trackCamera(1);render(0)}
};
function trackCamera(dt){
 if(!tracking)return;
 let p=tracking.root.position,f=Math.min(1,dt*6);
 cx+=(p.x-cx)*f;cy+=(-.6*p.z+.8*p.y-cy)*f;
 zoom+=(Math.max(zoom,1)-zoom)*f;move(false)
}
const trace=document.createElementNS('http://www.w3.org/2000/svg','svg');
trace.innerHTML='<polyline stroke="#ffc635" stroke-width="4" stroke-dasharray="6 6" fill="none"/><circle r="8" stroke="#ffda55" stroke-width="4" fill="#812b3d"/>';
world.append(trace);
world.route=()=>{
 let a=targetPerson;
 trace.style.display=a?.manual?'block':'none';if(!a?.manual)return;
 let pts=[a.root.position,a.next,...a.path,a.goal||a.manual].filter(Boolean).map(p=>{
 let [u,v]=project(p.x,p.y||deckY(p.x,p.z)+.1,p.z);return [u*world.clientWidth/100,v*world.clientHeight/100]});
 trace.firstChild.setAttribute('points',pts.join(' '));trace.lastChild.setAttribute('cx',pts.at(-1)[0]);trace.lastChild.setAttribute('cy',pts.at(-1)[1])
};
