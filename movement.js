// The same clearance grid drives spawning, routes, and seat approaches.
const cells=[],key=(x,z)=>x+','+z,grid=new Map(),rand=a=>a[Math.floor(Math.random()*a.length)],dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
for(let x=-27;x<=27;x+=1.5)for(let z=-18;z<=19.5;z+=1.5){
 if(obs.some(([u,v,w,d])=>Math.abs(x-u)<w+.87&&Math.abs(z-v)<d+.87))continue;
 let c={x,z};cells.push(c);grid.set(key(x,z),c)
}
for(let c of cells)c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean);
function route(start,end){
 const q=[start],prev=new Map([[start,null]]);
 for(let c of q){if(c===end)break;for(let next of c.links)if(!prev.has(next)&&!next.owner){prev.set(next,c);q.push(next)}}
 let path=[];if(prev.has(end))for(let p=end;p!==start;p=prev.get(p))path.unshift(p);return path
}
const zones=areas.map(([title,x,z])=>({title,cells:cells.filter(c=>dist(c,{x,z})<6)}));
const seats=furnishings.filter(f=>f[0]==='sofa').flatMap(([,x,z])=>[-2,0,2].map(dx=>({x:x+dx,z:z+.56})));
for(let seat of seats)seat.gate=cells.filter(c=>c.z>seat.z).sort((a,b)=>dist(a,seat)-dist(b,seat))[0];
const details=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(_,i)=>({name:'',look:i}));
for(let [i,p] of details.entries()){
 let available=cells.filter(c=>!c.owner),pick=rand(available);
 if(!pick)break;
 for(let j=0;j<26;j++){let t=rand(available);if(people.every(a=>Math.hypot(a.cell.x-t.x,(a.cell.z-t.z)*.7)>3)){pick=t;break}}
 person(p.name||'',i);let a=people.at(-1);a.body.scale.setScalar(p.scale||1);a.root.position.set(pick.x,.09,pick.z);pick.owner=a;
 Object.assign(a,{cell:pick,home:pick,wait:Math.random()*9,path:[],speed:1.05+Math.random()*1.65,angle:Math.random()-.5,phase:Math.random()*6,profile:p});
 a.tag.tabIndex=-1;let btn=a.hit=add(world,'button','','hit'+(p.scale>1?' big':''));btn.setAttribute('aria-label',p.name||'Office character');btn.onclick=()=>select(a);
 btn.onfocus=btn.onpointerenter=()=>{if(p.name)a.tag.classList.add('active')};btn.onblur=btn.onpointerleave=()=>a.tag.classList.remove('active');
}
function plan(a){
 let target=rand(rand(zones).cells)||a.home,r=Math.random();
 if(r<.22)target=a.home;
 else if(r<.43){let near=rand(people);target=rand(near.cell.links)||target}
 else if(r<.58){let seat=rand(seats.filter(s=>!s.owner&&!s.gate.owner));if(seat){a.seat=seat;seat.owner=a;target=seat.gate}}
 a.path=route(a.cell,target);if(!a.path.length){release(a);a.wait=.45+Math.random()*2}
}
function release(a){if(a.seat){a.seat.owner=null;a.seat=null}}
function advance(a,dt){
 let p=a.root.position;a.wait-=dt;
 if(a.sitting){
   if(a.wait<=0){a.sitting=false;a.leave=true}
 }else if(a.leave){
   p.lerp(new T.Vector3(a.cell.x,.09,a.cell.z),Math.min(1,dt*6));if(dist(p,a.cell)<.05){a.leave=false;release(a)}
 }else if(a.wait<=0){
  if(!a.next&&!a.path.length)plan(a);
  if(!a.next&&a.path.length){let c=a.path.shift();if(c.owner){a.path=[];release(a);a.wait=.5+Math.random()}else{a.next=c;c.owner=a}}
  if(a.next){
   let c=a.next,d=dist(c,p),f=Math.min(1,dt*a.speed/Math.max(d,.001));a.angle=Math.atan2(c.x-p.x,c.z-p.z);
   p.x+=(c.x-p.x)*f;p.z+=(c.z-p.z)*f;a.phase+=dt*a.speed*4;
   if(f===1){a.cell.owner=null;a.cell=c;a.next=null;if(!a.path.length){a.wait=3+Math.random()*13;a.angle=Math.random()-.5;if(a.seat)a.sitting=true}}
  }
 }
 if(a.sitting){p.lerp(new T.Vector3(a.seat.x,.74,a.seat.z),Math.min(1,dt*5));a.angle=0}
 let step=a.next?.56*Math.sin(a.phase):0;
 if(!a.next&&!a.sitting&&a.wait>0){let friend=people.find(b=>b!==a&&!b.next&&dist(b.root.position,p)<2.5);if(friend){a.angle=Math.atan2(friend.root.position.x-p.x,friend.root.position.z-p.z);a.arms[0].rotation.x=-.48+.26*Math.sin(a.wait*4)}}
 a.body.rotation.y+=Math.atan2(Math.sin(a.angle-a.body.rotation.y),Math.cos(a.angle-a.body.rotation.y))*Math.min(1,dt*6);
 a.body.position.y=Math.abs(step)*.12;
 for(let i=0;i<2;i++){a.legs[i].rotation.x=a.sitting?-1.4:step*(i?1:-1);a.arms[i].rotation.x=-step*(i?1:-1)}
 a.arms[1].rotation.z=a.wave>performance.now()?2.3+.42*Math.sin(performance.now()/90):0;
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,last=0;
function render(dt){ambient(dt);
 for(let a of people){if(dt)advance(a,dt);let {x,y,z}=a.root.position;place(a.hit,x,y,z);place(a.tag,x,y+2.58*a.body.scale.x,z)}
 positionLabels();renderer.render(scene,camera)
}
function frame(t){requestAnimationFrame(frame);if(!visible||paused||document.hidden||t-last<50)return;render(Math.min(.12,(t-last)/1000));last=t}
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(view);
renderer.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,false);
const shadow=new T.CircleGeometry(.63,18),shade=new T.MeshBasicMaterial({color:0x47331e,transparent:true,opacity:.19,depthWrite:false});
for(let a of people){let m=new T.Mesh(shadow,shade);m.rotation.x=-Math.PI/2;m.position.y=.018;m.scale.setScalar(a.body.scale.x);a.root.add(m)}


world.classList.add('labels');
let prevLabel=0;
function positionLabels(){
 if(!world.classList.contains('labels')||performance.now()-prevLabel<110)return;
 prevLabel=performance.now();
 const W=world.clientWidth,H=W/2,used=[],points=people.map(a=>({a,x:parseFloat(a.tag.style.left)*W/100,y:parseFloat(a.tag.style.top)*H/100,w:a.tag.offsetWidth,h:a.tag.offsetHeight}));
 for(let {a,x,y,w,h} of points.sort((a,b)=>a.y-b.y)){
  let l=Math.max(1,Math.min(W-w-1,x-w/2)),top=Math.max(1,y-h),best=Infinity;
  for(let dy of [0,-1,1,-2,2,-3,3,-4,4])for(let dx of [0,-.52,.52,-1,1]){
   let X=Math.max(1,Math.min(W-w-1,x-w/2+dx*w)),Y=Math.max(1,Math.min(H-h-1,y-h+dy*(h+2)));
   let cost=Math.abs(X+w/2-x)+Math.abs(Y+h-y)*1.4;
   if(cost>=best)continue;
   if(used.some(b=>X<b.r+1&&X+w>b.l-1&&Y<b.b+1&&Y+h>b.t-1))cost+=3000;
   if(points.some(b=>b.x>X-W*.008&&b.x<X+w+W*.008&&b.y+W*.008>Y&&b.y+W*.008<Y+h))cost+=80;
   if(cost<best){l=X;top=Y;best=cost}
  }
  used.push({l,t:top,r:l+w,b:top+h});a.tag.style.transform='translate('+(l-x)+'px,'+(top-y)+'px)';
 }
}
render(0);requestAnimationFrame(frame);
