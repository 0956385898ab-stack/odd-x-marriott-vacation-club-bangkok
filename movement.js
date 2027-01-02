// The same clearance grid drives spawning, routes, and seat approaches.
const cells=[],key=(x,z)=>x+','+z,grid=new Map(),rand=a=>a[Math.floor(Math.random()*a.length)],dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
for(let x=-168;x<=168;x+=1.5)for(let z=-25.5;z<=(Math.abs(x)<=55.5?141:72);z+=1.5){
 const tokyoBridge=Math.abs(x-13.5)<=1.5&&z>=33&&z<=60
 const south=tokyoBridge||z>=58.5&&z<76.5&&Math.abs(x-13.5)<=1.5||z>=76.5&&Math.abs(x)<=55.5
 if(x< -101&&z>42)continue;
 if(Math.abs(x+169.5)<3.7&&Math.abs(z-25.5)>1.5)continue;
 const crossingRiver=Math.abs(x-135)<=1.5&&z>=33&&z<=57;
 if(x>101&&Math.abs(z)<3.5&&Math.abs(x-136)>2&&x>107)continue;
 if(x>=-101&&z>quai(x)-1&&!south&&!crossingRiver&&!(x>=106&&z>=Math.max(55.5,river(x)+7.5)))continue;
 if(z<76.5&&[...canals,-102].some(u=>Math.abs(x-u)<3.7)&&Math.abs(z)>1.5&&Math.abs(z-31.5)>1.5&&Math.abs(z+25.5)>1.5)continue;
 if(obs.some(([u,v,w,d])=>Math.abs(x-u)<w+.87&&Math.abs(z-v)<d+.87))continue;
 let c={x,z};cells.push(c);grid.set(key(x,z),c)
}
// A continuous pedestrian strip from the shopping district to the play area.
for(let x=-340.5;x< -168;x+=1.5)for(let z of [22.5,24,25.5,27]){
 if(Math.abs(x+169.5)<3.7&&Math.abs(z-25.5)>1.5)continue
 let c={x,z};cells.push(c);grid.set(key(x,z),c)
}
// Connect the boulevard to the boarding aprons without routing through ride models.
for(let [x,z] of [[-241.5,19.5],[-202.5,19.5],[-190.5,19.5],[-177,19.5],[-307.5,31.5],[-222,31.5]]){
 for(let i=-1;i<=1;i++)for(let v=z;v<22.5||v>27;v+=v<22.5?1.5:-1.5){
  const c={x:x+i*1.5,z:v};cells.push(c);grid.set(key(c.x,v),c)
 }
}
// Central garden promenade and the north-south ramp beside the coaster.
for(let z=-25.5;z<22.5;z+=1.5){
 let c={x:-210,z};cells.push(c);grid.set(key(c.x,c.z),c)
}
for(let x=-208.5;x<=-174;x+=1.5){
 let c={x,z:-3};cells.push(c);grid.set(key(c.x,c.z),c)
}
for(let x=-339;x<=-276;x+=1.5)for(let z=-21;z<=21;z+=1.5){
 if(z>=15&&Math.abs(x+306)>1.5||z>=6&&z<=10.5&&(x<-327||x>-288)||z>=-10.5&&z<=-6&&Math.abs(x+306)<8)continue
 let c={x,z,bali:true};cells.push(c);grid.set(key(x,z),c)
}
// Walkable lanes, plaza, backstage exits and paths to the old boulevard.
for(let x=-340.5;x<=-172.5;x+=1.5)for(let z=28.5;z<=73.5;z+=1.5){
 if(grid.has(key(x,z)))continue
 if(Math.abs(x+257)<11&&z>58.5)continue
 if((z-40)**2/100+(x+288)**2/289<1)continue
 if(z<48&&![-318,-268.5,-226.5,-192].some(v=>Math.abs(x-v)<=1.5))continue
 if(z>=61.5&&z<69&&Object.values(southwest).some(([,,u,v])=>v>54&&Math.abs(u-x)<5.5))continue
 const c={x,z};cells.push(c);grid.set(key(x,z),c)
}
for(let c of cells)c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean);
// Weighted A* prefers hard paths and separate outbound/return lanes at the doors.
function southPath(n){return n.x===13.5&&n.z>=33&&n.z<105||(n.z===126||n.z===94.5||Math.abs(Math.abs(n.x)-35)<1&&n.z>94)&&Math.abs(n.x)<56}
function route(start,end){
 if(!end||start===end)return [];
 const prev=new Map([[start,null]]),cost=new Map([[start,0]]),queue=[{c:start,f:0}],closed=new Set();
 const east=end.x>start.x;
 function push(node){
  let i=queue.length;queue.push(node)
  while(i){const p=(i-1)>>1;if(queue[p].f<=node.f)break;queue[i]=queue[p];i=p}
  queue[i]=node
 }
 function pop(){
  const head=queue[0],last=queue.pop();if(!queue.length)return head.c
  let i=0
  while(2*i+1<queue.length){let k=2*i+1;if(k+1<queue.length&&queue[k+1].f<queue[k].f)k++
   if(queue[k].f>=last.f)break;queue[i]=queue[k];i=k}
  queue[i]=last;return head.c
 }
 while(queue.length){
  const c=pop();
  if(c===end)break;if(closed.has(c))continue;closed.add(c);
  for(let n of c.links){
   if(closed.has(n)||n.owner||(n.station?.owner&&n!==end))continue;
   const side=Math.abs(n.x)>32,main=Math.abs(n.z)<=1.5;
   const quay=n.z>28&&(Math.abs(n.z-quai(n.x)+1.6)<1.4||[51,62,84,93].some(x=>Math.abs(n.x-x)<1.1&&n.z>=0));
   const paved=southPath(n)||Math.abs(n.x+135.75)<1&&n.z>0||Math.abs(n.z-31.5)<=1.5||Math.abs(n.z+25.5)<=1.5||n.x<-145&&Math.abs(n.z-25.5)<=1.5||main||quay||(side&&Math.abs(Math.abs(n.x)-68)<2);
   let g=cost.get(c)+(paved?1:side?1.7:1.24);
   if(main&&n.x!==c.x&&n.z!==(east?1.5:-1.5))g+=.22;
   if(prev.get(c)&&prev.get(c).x!==n.x&&prev.get(c).z!==n.z)g+=.41;
   if(n.station&&n!==end)g+=2;
   if(g>=(cost.get(n)??Infinity))continue;
   cost.set(n,g);prev.set(n,c);push({c:n,f:g+(Math.abs(n.x-end.x)+Math.abs(n.z-end.z))/1.5})
  }
 }
 let path=[];if(prev.has(end))for(let p=end;p!==start;p=prev.get(p))path.push(p);return path.reverse()
}
const zones=areas.map(([title,x,z])=>({title,cells:cells.filter(c=>dist(c,{x,z})<6)}));
/*ACTIVITIES*/
const details=window.hubData.profiles.length?window.hubData.profiles:Array.from({length:54},(_,i)=>({name:'',look:i}));
const initial=stations.filter((s,i)=>s.ride?s.kind==='bench'?i%3===0:false:s.kind==='sit'?i%3===0:i%2===0);
function districtWalk(c,zone){
 if(c.witch)return false
 if(c.station||c.owner||canals.some(u=>Math.abs(c.x-u)<5)||Math.abs(c.x-135)<3&&c.z>32&&c.z<58)return false;
 return [Math.abs(c.x)<29&&c.z<26,c.x<-39&&c.x>-99&&c.z<27,c.x>39&&c.x<99&&c.z<27,c.x>105&&Math.abs(c.z)>4&&c.z<30,c.z>=31&&Math.abs(c.x)<91,c.x>106&&c.z>57,c.x< -107&&c.x>=-168&&c.z<26][zone]
}
for(let i=initial.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[initial[i],initial[k]]=[initial[k],initial[i]]}
for(let [i,p] of details.entries())spawn(i,p);
function spawn(i,p){
 let available=cells.filter(c=>districtWalk(c,[0,3,2,4,1,5,2,6][i%8])),pick=rand(available);
 if(!pick)return;
 for(let j=0;j<26;j++){let t=rand(available);if(people.every(a=>Math.hypot(a.cell.x-t.x,(a.cell.z-t.z)*.7)>3)){pick=t;break}}
 let seat=i>=8&&i<8+initial.length?initial[i-8]:null;
 if(seat)pick=seat.gate;
 person(p.name||'',i);let a=people.at(-1);a.body.scale.setScalar(p.manager?1.78:1.5);a.root.position.set(pick.x,.09,pick.z);pick.owner=a;
 Object.assign(a,{cell:pick,home:pick,wait:i<6?i*2:12+Math.random()*95,path:[],speed:.88+Math.random()*.88,angle:Math.random()-.5,phase:Math.random()*6,profile:p});
 a.action='idle';a.icon=add(world,'span','','activity');
 if(seat){reserve(a,seat);arrive(a);a.wait=seat.kind==="sit"?40+Math.random()*135:22+Math.random()*70;pose(a,1)}
 a.tag.style.setProperty('--festive', ['#962656','#7242ae','#065784','#146966','#95331c','#40469d','#8c5305','#345d21','#a61d42','#573474'][i%10]);a.tag.tabIndex=-1;let btn=a.hit=add(world,'button','','hit'+(p.scale>1?' big':''));btn.setAttribute('aria-label',p.name||'Office character');btn.onclick=a.tag.onclick=()=>pickPerson(a);
 btn.onfocus=btn.onpointerenter=()=>{if(p.name)a.tag.classList.add('active')};btn.onblur=btn.onpointerleave=()=>a.tag.classList.remove('active');
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,last=0;
const bbqBubble=add(world,'div','','bbqBubble')
bbqBubble.hidden=true
add(bbqBubble,'strong','15 JAN · 321 BBQ')
for(const yes of [true,false])actionButton(bbqBubble,yes?'Join':'Not joining',async()=>{
 if(bbqBubble.inert)return
 bbqBubble.inert=true
 try{await window.bbqRespond(yes)}catch(e){club.toast(e.message)}finally{bbqBubble.inert=false}
})
bbqBubble.onpointerdown=e=>e.stopPropagation()
let bbqCheck=0,bbqShow=false
function render(dt){
 if(performance.now()>=bbqCheck){bbqShow=window.bbqInvite?.();bbqCheck=performance.now()+350}
 bbqBubble.hidden=true;
window.clearCarry?.();ambient(dt);window.rideLens?.(dt);window.animateZone?.(dt);if(dt)trackCamera(dt);window.southTick?.();window.japanTick?.(dt);window.twTick?.(dt);window.witchFrame?.(dt);animateParks();window.dragonFrame?.();window.marketFrame?.();window.coinFrame?.();window.hkTick?.(dt);window.fzTick?.(dt);window.baliTick?.(dt);
 for(let a of people){if(southwest[a.liveRoom])a.parked=true;else if(a.liveGate)a.root.position.set(a.liveGate.x,.15,a.liveGate.z);else if(a.sharedSeat)pose(a,dt);else if(dt&&!a.play&&!a.parked&&!window.dancingNow?.(a))advance(a,dt);window.animatePlayer?.(a,dt);if(window.dressTick)window.dressTick(a);window.jpPose?.(a);window.twPose?.(a);window.witchPose?.(a,dt);window.hkPose?.(a);window.fzPose?.(a);window.baliPose?.(a);window.livePose?.(a);window.coinPose?.(a);window.southPose?.(a);let {x,y,z}=a.root.position;let [u,v]=project(x,y,z),away=!a.root.visible||u<0||u>100||v<0||v>105;a.hit.hidden=a.tag.hidden=a.icon.hidden=away;if(away)continue;
 if(bbqShow&&!a.liveRoom&&!(performance.now()<window.eggRevealUntil)&&!(a.monkeyHat&&performance.now()<window.pollyRevealUntil)&&!(x>=-171&&x<=-101&&z>=-24&&z<=27)&&a===mineActor()&&!window.inBali?.(x,z)){
 const [px,py]=project(x,y+(a.monkeyHat?19:3.2),z)
 bbqBubble.hidden=false;bbqBubble.style.left='clamp(86px,'+px+'%,calc(100% - 86px))';let bottom=Math.max(88,py*view.clientHeight/100-24)
 const [shopX,shopY]=project(-1.5,1.1,-5.1),line=shopY*view.clientHeight/100
 if(shopY>0&&shopY<100&&shopX>-25&&shopX<125&&bottom>line-30&&bottom<line+112){
  bottom=line>=124?line-31:line+116
 }
 // Keep the invitation away from the player's drag target, including at close zoom.
 const foot=v*view.clientHeight/100,mid=px*view.clientWidth/100
 if(bottom>foot-110&&bottom<foot+108){
  if(foot>205)bottom=foot-115
  else if(view.clientWidth>330)bbqBubble.style.left=(mid<view.clientWidth/2?view.clientWidth-88:88)+'px'
  else bottom=foot+115
 }
 bbqBubble.style.top=bottom+'px'
 }
 if(a.liveRoom==="we")a.tag.hidden=true;window.niuPose?.(a);place(a.hit,x,y,z);place(a.tag,x,y+(a.action==="sleep"&&!a.play?1.85:(a.monkeyHat?3.93:a.body.userData.rabbit?3.97:2.58)*(a.niuHeight||1)*a.body.scale.x+a.body.position.y),z)}
 if(chosen){ring.visible=true;ring.position.copy(chosen.root.position);ring.position.y+=.12}else ring.visible=false;window.paintCarry?.();window.sceneryTick?.();if(world.route)world.route();positionLabels();window.hkFrame?.();window.berryFrame?.();try{window.duoPose?.();if(window.orbitDraw)window.orbitDraw();else renderer.render(scene,camera)}finally{window.duoRestore?.();window.undoNiu?.();window.restoreCoinPose?.();window.undoSouth?.();window.restorePose?.();window.baliRestore?.();window.berryRestore?.();window.hkRestore?.();window.fzRestore?.()}window.newYearFrame?.(dt)
}
function frame(t){requestAnimationFrame(frame);if(!visible||paused||document.hidden||t-last<(window.frameMS||50))return;render(Math.min(.12,(t-last)/1000));last=t}
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(view);
renderer.setSize(innerWidth<700?1536:2048,innerWidth<700?768:1024,false);
const shadow=new T.CircleGeometry(.63,18),shade=new T.MeshBasicMaterial({color:0x47331e,transparent:true,opacity:.19,depthWrite:false});
for(let a of people){let m=new T.Mesh(shadow,shade);m.rotation.x=-Math.PI/2;m.position.y=.018;m.scale.setScalar(a.body.scale.x*.92);a.root.add(m)}


const ring=new T.Mesh(new T.RingGeometry(.89,1.19,36),new T.MeshBasicMaterial({color:0xffd027,side:T.DoubleSide,depthTest:false,transparent:true,opacity:.95}));ring.rotation.x=-Math.PI/2;ring.renderOrder=100;scene.add(ring);
world.classList.add('labels');
let prevLabel=0;
function positionLabels(){
 if(!world.classList.contains('labels')||performance.now()-prevLabel<110)return;
 prevLabel=performance.now();
 for(const a of people)if(!a.tag.hidden&&a.name&&!a.tag.querySelector(".nyRibbon"))add(a.tag,"span","Happy New Year 2027","nyRibbon");
 const W=world.clientWidth,H=world.clientHeight,used=[],points=people.filter(a=>!a.tag.hidden).map(a=>({a,x:parseFloat(a.tag.style.left)*W/100,y:parseFloat(a.tag.style.top)*H/100,w:Math.max(a.tag.offsetWidth,94),h:a.tag.offsetHeight+23}));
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
  used.push({l,t:top,r:l+w,b:top+h});a.tag.style.transform='translate('+(l-x+(w-a.tag.offsetWidth)/2)+'px,'+(top-y+23)+'px)';
 }
}
render(0);requestAnimationFrame(frame);

