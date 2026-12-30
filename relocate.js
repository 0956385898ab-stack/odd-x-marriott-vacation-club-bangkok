
const hint=stage.querySelector('.caption span'),normalHint='Double-tap to walk · Drag to teleport · Drop on a ride to play';
let timer;
function say(text){clearTimeout(timer);hint.textContent=text;timer=setTimeout(()=>hint.textContent=chosen?chosen.name+' · Select a destination':normalHint,7500)}
hint.textContent=normalHint;
function walkTargets(dest){
 const top=[]
 for(const c of cells){
  if(c.owner||c.station?.owner||!c.links?.length)continue
  const d=(c.x-dest.x)**2+(c.z-dest.z)**2
  if(top.length===6&&top[5].d<=d)continue
  let j=top.length;while(j&&top[j-1].d>d)j--
  top.splice(j,0,{d,c});if(top.length>6)top.pop()
 }
 return top.map(o=>o.c)
}
function direct(a){
 let dest=a.manual,at=dest.ride,near=stations.filter(s=>!s.owner&&(!s.gate.owner||s.gate===a.cell)&&(at?s.kind===at:s.ride?false:dist(dest,s)<(s.kind==="sleep"&&dest.z>21&&dest.z<28?14:3.4))).sort((s,t)=>dist(dest,s)-dist(dest,t));
 for(let c of [...near.map(s=>s.gate),...walkTargets(dest)]){
 let path=paused?[c]:route(a.cell,c);if(!path.length&&c!==a.cell)continue;
 if(dest.z>21&&dest.z<28&&dest.x< -10&&dest.x> -30&&!near.includes(c.station))say('Beds are busy. Resting nearby.');if(at&&!near.includes(c.station))say('No free seat · heading to the nearest path');if(near.includes(c.station))reserve(a,c.station);a.path=path;a.goal=c;if(!path.length)arrive(a);return
 }
 a.manual=null;a.wait=5;say('No clear route. Choose another spot.')
}
function sendTo(a,e){
 if(!a||a!==mineActor())return

 let b=world.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;
 if(!e.ride&&!e.dest&&(u<0||u>1||v<0||v>1))return;
 const z0=project(0,0,0)[1],z1=project(0,0,1)[1];
 if(e.dest){pendingWalk=null;clearPick();command('jump','',e.dest);return}
 let target={x:camera.left+u*(camera.right-camera.left),z:(v*100-z0)/(z1-z0)}
 if(e.walk){
 if(a.liveRoom&&!confirm('Leave this activity and walk here?'))return
 if(paused)$('pause').click()
 chosen=null;ring.visible=false;view.classList.remove('choosing');hint.textContent=normalHint
 let best=Infinity,cell
 for(const c of cells){if(c.owner&&c.owner!==a||!c.links?.length)continue
  const d=(target.x-c.x)**2+(target.z-c.z)**2
  if(d<best){best=d;cell=c}
 }
 if(!cell)return say('Choose an open path')
 const dot=add(world,'span','','walkDot');place(dot,cell.x,.22,cell.z);setTimeout(()=>dot.remove(),800)
 const dest=best>12?{x:cell.x,z:cell.z}:target
 if(target.z>78||target.z< -25.5||target.x< -340||target.x>168){dest.x=cell.x;dest.z=cell.z}
 queueWalk(a,dest);return
}
 if(target.x>168){
 const node=walkTargets(target)[0]
 if(node){target.x=node.x;target.z=node.z}
 }
 a.manual=target;
 let {x,z}=a.manual;
 if(!e.ride&&window.dropPlay?.(a,x,z,e)){a.manual=null;return}
 

 if(Math.abs(x+84)<12&&Math.abs(z+6)<5)a.manual.ride='ship'
 else if(Math.abs(x+52)<12&&Math.abs(z+8)<7)a.manual.ride='coaster'
 else if(Math.abs(x+83)<9.5&&Math.abs(z-16)<7)a.manual.ride='pool'
 else if(Math.abs(x+53)<10.5&&Math.abs(z-15)<7.5)a.manual.ride='cars'
 if(x>107&&x<169&&Math.abs(z)<3)a.manual.ride='tuk';if(x<169&&Math.abs(x-13.5)>3&&Math.abs(x-135)>3&&z>quai(x)&&z<river(x)+6)a.manual.ride='boat';
 let hit=stations.filter(s=>s.ride?.g).map(s=>{
 let [px,py]=project(s.x,s.height+.6,s.z);
 return {s,d:Math.hypot(px/100-u,(py/100-v)/aspect)*68/zoom}
 }).sort((a,b)=>a.d-b.d)[0];
 if(hit&&hit.d<(['boat','tuk'].includes(hit.s.kind)?3.5:2.2)){a.manual.ride=hit.s.kind;a.manual.preferred=hit.s}
 if(e.ride)a.manual.ride=e.ride;
 if(a.manual.ride==='boat'&&!a.manual.preferred)a.manual.preferred=stations.filter(s=>s.kind==='boat').sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
 let kind=a.manual.ride,preferred=a.manual.preferred;a.manual=null;clearPick()
 if(kind)return directRide(kind,preferred?stations.filter(st=>st.kind===kind&&st.ride?.g).indexOf(preferred):undefined)
 stopCamera()
 const drop=a.pendingDrop={x,z}
 command('jump','',drop).finally(()=>{if(a.pendingDrop===drop)a.pendingDrop=null})
}
let pendingWalk=null,walkingRequest=false
async function queueWalk(a,dest){
 pendingWalk={a,dest}
 if(walkingRequest)return
 walkingRequest=true
 try{while(pendingWalk){
  let task=pendingWalk;pendingWalk=null
  if(task.a!==mineActor())continue
  if(!await command('move','',task.dest))say('Could not move. Try an open path.')
 }}finally{walkingRequest=false}
}
function applyWalk(a,dest){
 a.parked=false;a.manual=dest;
let requested=a.manual.ride;a.wait=0;a.path=[];a.goal=null;if(a.action==='idle'&&!a.leaving)release(a);
 if(a===mineActor()){chosen=null;stopCamera();targetPerson=a;if(following)tracking=a}
 if(paused){if(a.next){a.next.owner=null;a.next=null}release(a);a.action='idle';a.leaving=false;direct(a);if(a.goal){a.cell.owner=null;a.cell=a.goal;a.cell.owner=a;a.path=[];a.root.position.set(a.cell.x,.09,a.cell.z);arrive(a)}pose(a,1);if(tracking)trackCamera(1);render(0)}
 if(hint.textContent===normalHint)say(a.name+' · '+(requested?rideLabels[requested]:'Destination selected')+(paused?'':' · On the way'));render(0);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){chosen=null;view.classList.remove('choosing');hint.textContent=normalHint}});
const marker=add(world,'span','','destination');

let lastTap=0,lastPerson=null;
function clearPick(){chosen=null;ring.visible=false;view.classList.remove('choosing');hint.textContent=normalHint;render(0)}
function pickPerson(a){
 if(dialog.open)return;
 if(a!==mineActor()){clearPick();select(a);return}
 let t=performance.now();if(lastPerson===a&&t-lastTap<570){lastPerson=null;clearPick();select(a);return}
 lastPerson=a;lastTap=t;choose(a);window.focusPlayerGame?.(a)}
function choose(a){if(a!==mineActor())return;stopCamera();clearTimeout(timer);chosen=a;view.classList.add('choosing');hint.textContent=a.name+' · Select a destination or press Esc';render(0)
}
view.addEventListener('pointerdown',e=>{grab=fingers.size===1?people.find(a=>a===mineActor()&&(a.hit===e.target||a.tag===e.target)):null;if(fingers.size>1)marker.hidden=true});
view.addEventListener('pointerup',e=>{marker.hidden=true;if(grab&&dragged){
 if(hitsRex(e)){grab=null;directRide('dino');return}
 let target=boatTarget(e)
 if(target!=null){grab=null;directRide('boat',target);return}
 let drop=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-play]');if(drop){window.joinPlay(grab,drop.dataset.play);grab=null;return}
 let under=document.elementFromPoint(e.clientX,e.clientY)?.closest('.ride');
 let k=under&&Object.keys(rideLabels).find(k=>under.textContent.startsWith(rideLabels[k]));
 if(k)rideRequest(grab,k);else sendTo(grab,e)
 }grab=null});

view.addEventListener('pointercancel',()=>{grab=null;marker.hidden=true;hideLanding()});
const boats=stations.filter(st=>st.kind==='boat')
const landing=boats.filter((_,i)=>i%2===0).map((_,i)=>{let b=add(world,'span','Board ↓','boardHere');b.hidden=true;return b})
function hideLanding(){for(let b of landing)b.hidden=true}
function boatTarget(e){
 let best=Infinity,slot
 for(let i=0;i<landing.length;i++){
 let b=landing[i];if(b.hidden)continue
 let r=b.getBoundingClientRect(),d=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)
 if(d<best&&d<Math.max(43,view.clientWidth*3.8*zoom/68)){best=d;slot=i*2}
 }
 return slot
}
window.drawLanding=()=>{
 if(!grab||!dragged){hideLanding();return}
 for(let i=0;i<landing.length;i++){
 let a=boats[2*i],b=boats[2*i+1],badge=landing[i]
 badge.hidden=false;place(badge,(a.x+b.x)/2,a.height+.5,(a.z+b.z)/2)
 }
}
view.addEventListener('pointermove',()=>window.drawLanding())
view.addEventListener('pointerup',hideLanding)

document.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>switchTo(+b.dataset.zone));
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearPick()});

view.addEventListener('dblclick',e=>{let a=people.find(p=>p.hit===e.target||p.tag===e.target);if(a&&!dialog.open){clearPick();select(a)}});
const rideLabels={dino:'Dino Express',tuk:'Tuk-tuk',ship:'Pirate Ship',coaster:'Roller coaster',pool:'Swimming Pool',cars:'Bumper Cars',boat:'River boat'};
function rideRequest(a,id){if(a!==mineActor())return;pickRide(id)}
function pickRide(id){directRide(id)}
for(let s of signs){
 let type=s.node.textContent==='Chao Phraya'?'boat':Object.keys(rideLabels).find(k=>rideLabels[k]===s.node.textContent);
 if(!type)continue;
 let old=s.node;s.node=add(world,'button',rideLabels[type]+' ↗','gate ride');old.remove();
 s.node.dataset.ride=type;s.node.onclick=()=>pickRide(type);
 if(type==='boat'){s.x=0;s.z=quai(0)}
}
refreshSigns();

let targetPerson=null;
const quickCountries=[['Little Japan',0,118.5],['Little Taiwan',91.5,103.5],['The Witching World',-97.5,118.5],['Little Hong Kong',211.5,3],['Forbidden Zone',219,111]]
function visitCountry([name,x,z]){
 const a=mineActor()
 if(!a)return travel(x,1-z*.6,46)
 if(a.liveRoom&&!confirm('Leave your current activity and go to '+name+'?'))return
 sendTo(a,{dest:{x,z}})
}
const stops=[...quickCountries,['Office',0,0],['Shopping District',-136,0],['Coffee Corner',-22,-15],['Swimming Pool','pool'],['Pirate Ship','ship'],['Roller Coaster','coaster'],['Bumper Cars','cars'],['Zoo',59,0],['Chinatown',136,8],['Night Market',135,66],['Tuk-tuk','tuk'],['Riverside',0,35],['River Boat','boat'],['Music Room',18,25.5],['Nap Room',-19.5,24],['Garden Walk',-190.5,-3],['Riverwalk Bridge',-102,31.5],['Shopping Arcade',-135,25.5],['Playground Bridge',-169.5,25.5],['Games Boulevard',-241.5,25.5],['Dino Express','dino'],['Japan Bridge',13.5,45],['Food Street',-35,97],['Festival',35,118.5]];
for(let [i,[label]] of stops.entries())$('go').add(new Option(label,i));
$('go').onchange=e=>{
 const stop=stops[+e.target.value];if(!stop)return;let [,x,z]=stop;e.target.selectedIndex=0;
 if(quickCountries.includes(stop))return visitCountry(stop)
 chosen=mineActor();if(!chosen)return say('Use your personal link to move')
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
