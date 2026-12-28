// Three neighbouring districts share one orthographic camera and navigation grid.
let district=0,chosen=null,grab=null;
const districtOf=x=>Math.round(x/68),staticPark=group(scene,0,0,0);
const tile=(...args)=>box(staticPark,...args),gold=0xe3a33d,red=0xb94845,aqua=0x36868a,grass=0x97ae79,water=0x4ca8b9;
const signs=[...world.querySelectorAll('.zone,.mark')].map(node=>({node,zone:0}));
const rides=[],ticks=[],tau=Math.PI*2;
function sign(label,x,z,y=.3,fn){
 let node=add(world,fn?'button':'span',label,fn?'gate':'zone');if(fn)node.onclick=fn;
 signs.push({node,x,z,y,zone:districtOf(x)})
}
function beam(g,a,b,w,color){
 let v=b.clone().sub(a),m=box(g,...a.clone().lerp(b,.5).toArray(),w,v.length(),w,color,0);
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
}
function tree(x,z,h=3){
 tile(x,h*.45,z,.57,h,.57,0x805036);tile(x,h,z,2.55,2.2,2.48,0x517855,.4);tile(x-.28,h+1,z,1.87,1.7,1.8,0x739657,.3);solid(x,z,1.8,1.8)
}
function border(x,z,w,d){tile(x,.075,z,w+.8,.18,d+.8,cream);tile(x,.18,z,w,.13,d,water);solid(x,z,w,d)}
function passenger(kind,g,x,z,h=.55){rides.push({kind,g,x,z,h})}
for(let side of [-1,1]){
 let o=side*68;
 tile(o,-.5,3,68,1,56,side<0?0xaebe87:grass);
 tile(o,.03,0,68,.09,5.4,0xecd6ad);tile(o,.03,3,5.6,.1,54,0xecd6ad);
 for(let i=-31;i<33;i+=3)tile(o+i,.09,0,2.85,.04,4.25,0xf5dfba);
 for(let x of [side*32,side*36]){
 for(let z of [-2.7,2.7])tile(x,2,z,.57,4,.65,red);
 tile(x,4,0,.85,.58,6.2,gold);tile(x,4.46,0,1,.35,6.9,red)
 }
 for(let z of [-20,-13,-7,7,14,22])tree(o+side*31,z,2.8+Math.cos(z));
 for(let z of [-16,-10,10,18,24])tree(o-side*30,z);
 for(let x of [-24,-10,10,24]){
 tile(o+x,1.6,-2.8,.16,3.2,.16,ink);tile(o+x,3.35,-2.8,.67,.86,.67,0xffdf8b,.17);tile(o+x,3.86,-2.8,.89,.17,.89,ink)}
}
sign('← Fun Park',-30,1,4.8,()=>switchTo(-1));sign('Zoo →',30,1,4.8,()=>switchTo(1));
sign('Office →',-38,1,4.8,()=>switchTo(0));sign('← Office',38,1,4.8,()=>switchTo(0));
// Ferris wheel with counter-rotating cabins.
const V=(...a)=>new T.Vector3(...a),wheel=group(scene,-84,9,0);
tile(-84,.1,-3,20,.2,6,0xce956c);solid(-84,-3,19,6);
for(let s of [-1,1])beam(staticPark,V(-84+s*5,0,-1),V(-84,9,0),.65,red);
for(let i=0;i<12;i++){
 let a=i*tau/12,b=a+tau/12,pt=t=>V(8*Math.cos(t),8*Math.sin(t),0);
 beam(wheel,pt(a),pt(b),.36,red);beam(wheel,V(0,0,0),pt(a),.16,cream);
 let cab=group(wheel,...pt(a).toArray());let c=[red,aqua,gold][i%3];
 box(cab,0,-.54,.45,2.48,.84,1.8,c);box(cab,0,1.44,.45,2.7,.21,2,cream);
 for(let k of [-1,1])box(cab,k*1.1,.51,.46,.12,2,.12,c);
 ticks.push(t=>cab.rotation.z=-t*.115);
 if(i%3===0)passenger('wheel',cab,-93+i,1.5,.1)
}
ticks.push(t=>wheel.rotation.z=t*.115);sign('Sky wheel',-84,2);
for(let x of [-95,-90,-85,-80,-75,-70])tree(x,-17,2.2);
// Banked oval rail with a rising back stretch.
const rail=t=>V(-52+11*Math.cos(t),1.55+(1-Math.sin(t))*(2.1+1.4*Math.cos(t*3)),-8+6*Math.sin(t));
for(let i=0;i<100;i++){
 let v=rail(i*tau/100),w=rail((i+1)*tau/100);
 beam(staticPark,v,w,.45,red);
 if(i%5===0){beam(staticPark,V(v.x,0,v.z),v,.32,aqua);solid(v.x,v.z,.65,.65)}
}
solid(-52,-8,22,11);tile(-52,.04,-8,22,.08,11,0x7d9a67);
for(let i=0;i<4;i++){
 let car=group(scene,0,0,0);box(car,0,.65,0,1.82,.96,1.88,i%2?gold:red);box(car,0,1.12,-.63,1.82,.67,.34,cream);
 ticks.push(t=>{let u=1.6+t*.48-i*.265,p=rail(u);car.position.copy(p);car.lookAt(rail(u+.03))});
 if(i%2===0||i===3)passenger('coaster',car,-51+i*2,1.5,1.27)
}
sign('Roller coaster',-51,2);
for(let x of [-58,-52,-46]){tree(x,-9,2);tree(x+1.5,-6,1.6)}
for(let i=0;i<12;i++){let x=-28+i*5;for(let side of [-68,68]){
 tile(x+side,.42,-21,4.97,.84,1,0x698855);for(let j=-1;j<2;j++)tile(x+side+j,.97,-21,.42,.42,.45,[cream,red,gold][(i+j+3)%3])}}

// Pool, parasols and deck.
tile(-83,.01,16,23,.16,19,0xd9b389);border(-83,16,18,13);
for(let x of [-88,-83,-78])tile(x,.27,16,.11,.04,12,0xf2e6ba);
for(let i=0;i<3;i++){
 let swim=group(scene,0,0,0);box(swim,0,0,0,2.1,.3,1.95,[red,gold,cream][i],.14);
 ticks.push(t=>swim.position.set(-89+i*6,.53+.09*Math.sin(t*2+i),16+4.6*Math.sin(t*.38+i)));
 passenger('pool',swim,-90+i*6,7.5,.14)
}
for(let x of [-92,-85,-78]){
 tile(x,1.62,25,.19,3.2,.19,cream);tile(x,3.19,25,4,.45,3.6,red);tile(x,3.56,25,2.6,.37,2.2,cream);tile(x,3.9,25,1.35,.34,1.2,red);
 tile(x+2,.39,25,1.42,.74,3,cream);solid(x+1,25,3,3)
}
sign('Lido pool',-84,23);
const merry=group(scene,-53,0,15);
for(let i=0;i<16;i++){
 let r=i*tau/16,g=group(merry,0,0,0);g.rotation.y=r;
 for(let k=0;k<4;k++)box(g,0,5+k*.63,6-k*1.6,(7-k*1.55)*.41,.72,1.81,i%2?red:cream);
 if(i%2===0){box(g,0,2.55,5,.14,5,.14,gold);box(g,0,1.28,5,2.3,.95,1.38,aqua);box(g,.94,2,5,.77,.94,.92,cream);if(i%4===0)passenger('carousel',group(g,0,1.8,5),-55+i*.5,6,.24)}
}
box(merry,0,4,0,1.2,8,1.2,gold);solid(-53,15,14,14);
ticks.push(t=>merry.rotation.y=t*.33);sign('Carousel',-53,23);
for(let x of [-65,-40,-62,-45])tree(x,24);
// Riverside animal garden.
for(let x of [43,55,68,82,94]){
 tree(x,-19,3.4);tree(x+1.5,-16,2.4);
 for(let z of [-3,6]){tile(x,.71,z,5,1.2,1.14,0x915b38);tile(x,1.45,z-.61,5,.92,.25,0x815137);solid(x,z,5,1.2);for(let dx of [-1.4,1.4])rides.push({kind:'bench',x:x+dx,z:z+2,bench:[x+dx,z+.35]})}
}
for(let x of [52,80,92]){
 tile(x,.05,-10,12,.13,10,0xb7c987);solid(x,-10,12,10);
 for(let z of [-15,-5]){tile(x,1,z,12,.22,.19,wood);for(let k=-6;k<=6;k+=2)tile(x+k,.68,z,.26,1.36,.26,0x86532b)}
}
function animal(x,z,kind,color,size){
 const g=group(scene,x,0,z),long=kind==='giraffe',cat=kind==='cat',dog=kind==='dog',ele=kind==='elephant',y=long?3.5:ele?2.6:1.35;
 g.scale.setScalar(size);
 const part=(...a)=>box(g,...a);
 part(0,y,0,2.9,1.62,1.54,color,.22);
 for(let k of [-1,1])for(let j of [-1,1])part(k*.97,y/2,j*.48,.45,y,.45,color);
 let h=long?y+4:y+1;
 if(long){part(1.04,y+2,0,.91,4,.93,color);for(let k=0;k<5;k++)part(1.04,y+.75*k,.48,.48,.39,.07,0x914527);for(let k of [-1,0,1])part(k*.78,y,.8,.52,.68,.08,0x965322)}
 part(1.32,h,0,1.73,1.54,1.68,color,.16);
 part(2.1,h-.32,.14,.8,.68,1.19,ele?color:cream);
 for(let k of [-1,1]){
  part(1.69,h+.16,k*.851,.21,.24,.07,ink);part(1.02,h+(cat?.99:dog?.06:ele?0:.89),k*.72,ele?1.2:.55,ele?1.65:dog?1.36:.65,.46,dog?0x53382b:color);
  if(long)part(1.4,h+1,k*.4,.16,.65,.17,0x864526)
 }
 if(ele)part(2.4,h-1.12,0,.49,2.33,.65,color,.14);else part(2.54,h-.18,0,.16,.23,.34,ink);
 let tail=part(-1.69,y+.45,0,.32,1.72,.33,color);tail.rotation.z=.65;
 ticks.push(t=>{tail.rotation.x=.6*Math.sin(t*3+x);g.position.x=x+Math.sin(t*.36+x)*1.34;g.rotation.y=-.44+Math.sin(t*.44+z)*.29})
}
animal(50,-10,'giraffe',0xe7a344,1.07);animal(55,-8,'giraffe',0xf1be68,.7);
animal(79,-10,'cat',0xe08b41,1);animal(83,-10,'dog',0xab6938,.87);animal(91,-10,'elephant',0x819297,1.27);
sign('Giraffes',52,-5);sign('Cats & dogs',80,-5);sign('Elephants',92,-5);
tile(68,.09,18,68,.15,13,0x457f88);solid(68,18,68,13);
for(let i=0;i<90;i++)tile(36+i*29%64,.19,12+(i*1.137)%12,.55+i%3*.65,.03,.12,i%2?0xa5d6cd:0x619b9b);
for(let x of [44,74,93]){tile(x,.27,11.5,5,.47,4,wood);for(let k of [-2,2])tile(x+k,.76,13,.38,1.53,.38,ink)}
for(let i=0;i<2;i++){
 let boat=group(scene,0,0,0);
 box(boat,0,.35,0,8,.73,2.15,0x8c412a);box(boat,0,.81,0,7.9,.22,2.18,gold);
 for(let k of [-1,1]){box(boat,k*4.2,.86,0,1.36,.58,1.78,wood).rotation.z=.42*k;box(boat,k*2.65,1.75,-.7,.14,2,.14,cream)}
 box(boat,0,2.93,-.58,5.9,.24,1.62,i?red:aqua);
 ticks.push(t=>boat.position.set(68+27*Math.sin(.095*t+i*3.14+1.1),.17+.08*Math.cos(t*2),15+i*5));
 for(let k of [-1,1])passenger('boat',group(boat,k*1.25,1,.54),45+i*45+k*1.5,9,.21)
}
sign('Chao Phraya',52,18);
function prang(x,z,s){
 let y=0;
 for(let j=0;j<17;j++){
  let w=(j<4?6.2-j*.48:4.6*Math.pow((17-j)/13,.8))*s,h=(j<4?.67:.84)*s;
  let m=tile(x,y+h/2,z,w,h,w,j%4===1?0xe0a556:0xfff0cf);m.rotation.y=Math.PI/4;
  tile(x,y+h,z,w*.84,.16*s,w*.84,j%3?0xf4d39a:0x966242);
  if(j<12)for(let k of [-1,1])tile(x+k*w*.28,y+h*.5,z+w*.42,.26*s,.44*s,.29*s,j%2?0x47978e:0xa44432);
  y+=h
 }
 tile(x,y+1.25*s,z,.21*s,3*s,.21*s,gold);
}
tile(68,.12,28,24,.34,7,cream);prang(68,27,1.04);for(let k of [-1,1]){prang(68+k*6,27,.58);prang(68+k*10,27,.37)}
sign('Wat Arun · วัดอรุณ',68,29,1.8);
for(let x of [40,50,85,93])tree(x,27);
consolidate(staticPark);
function refreshSigns(){for(let s of signs){s.node.hidden=s.zone!==district;if(!s.node.hidden&&s.x!=null)place(s.node,s.x,s.y,s.z)}}
function switchTo(id){
 district=id;camera.position.x=id*68;camera.updateMatrixWorld();refreshSigns();fit();render(0);
 for(let b of document.querySelectorAll('[data-zone]'))b.setAttribute('aria-pressed',+b.dataset.zone===id)
}
function animateParks(){
 for(let f of ticks)f(elapsed);
 for(let s of stations)if(s.ride?.g){let p=s.ride.g.getWorldPosition(new T.Vector3());s.x=p.x;s.z=p.z;s.height=p.y+s.ride.h}
}
refreshSigns();
