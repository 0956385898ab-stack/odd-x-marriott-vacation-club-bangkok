// Three neighbouring districts share one orthographic camera and navigation grid.
let district=0,chosen=null,grab=null;
const districtOf=x=>Math.round(x/68),staticPark=group(scene,0,0,0);
const tile=(...args)=>box(staticPark,...args),gold=0xe3a33d,red=0xb94845,aqua=0x36868a,grass=0x97ae79,water=0x4ca8b9;
const signs=[...world.querySelectorAll('.zone,.mark')].map(node=>({node,x:parseFloat(node.style.left)*.68-34,y:1+(16-parseFloat(node.style.top)*.34)/.8,z:0}));
const rides=[],ticks=[],tau=Math.PI*2;
function sign(label,x,z,y=.3,fn){
 let node=add(world,fn?'button':'span',label,fn?'gate':'zone');if(fn)node.onclick=fn;
 signs.push({node,x,z,y,zone:districtOf(x)})
}
// Labels only. Do not add destinations to the autonomous movement planner.
for(const [name,x,z] of [['Marketing',-14,-7.5],['Accounting',-3,-7.5],['Finance',-3,2.2],['Human Resources',-10,8.5]])sign(name,x,z,.15)
function beam(g,a,b,w,color){
 let v=b.clone().sub(a),m=box(g,...a.clone().lerp(b,.5).toArray(),w,v.length(),w,color,0);
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
}
function tree(x,z,h=3){
 tile(x,h*.45,z,.57,h,.57,0x805036);tile(x,h,z,2.55,2.2,2.48,0x517855,.4);tile(x-.28,h+1,z,1.87,1.7,1.8,0x739657,.3);for(let i=0;i<5;i++)tile(x+Math.cos(i*2.4),h+.58*Math.sin(i*3.8),z+Math.sin(i*2.4),1.44,1.32,1.48,[0x366957,0x80a951,0x638c45][i%3],.21);solid(x,z,1.8,1.8)
}
function border(x,z,w,d){tile(x,.075,z,w+.8,.18,d+.8,cream);tile(x,.18,z,w,.13,d,water);solid(x,z,w,d)}
function passenger(kind,g,x,z,h=.55){rides.push({kind,g,x,z,h})}
for(let side of [-1,1]){
 let o=side*68;
 tile(o,-.5,3,68,1,56,side<0?0xaebe87:grass);
 tile(o,.03,0,68,.09,5.4,0xecd6ad);tile(o,.03,3,5.6,.1,54,0xecd6ad);
 for(let i=-31;i<33;i+=3)tile(o+i,.09,0,2.85,.04,4.25,0xf5dfba);

 for(let z of (side>0?[-20,-13,-7]:[-20,-13,-7,7,14,22]))tree(o+side*29,z,2.8+Math.cos(z));
 for(let z of (side>0?[-16,-10]:[-16,-10,10,18,24]))tree(o-side*29,z);
 for(let x of [-24,-10,10,24]){
 tile(o+x,1.6,-2.8,.16,3.2,.16,ink);tile(o+x,3.35,-2.8,.67,.86,.67,0xffdf8b,.17);tile(o+x,3.86,-2.8,.89,.17,.89,ink)}
}
sign('← Fun Park',-30,1,4.8,()=>switchTo(-1));sign('Zoo →',30,1,4.8,()=>switchTo(1));
sign('Office →',-38,1,4.8,()=>switchTo(0));sign('← Office',38,1,4.8,()=>switchTo(0));
// Open deck on a pendulum
const V=(...a)=>new T.Vector3(...a),swing=group(scene,-84,12,-5);
for(let k of [-1,1]){
 beam(staticPark,V(-84+k*6,0,-7),V(-84,12,-6),.56,aqua);
 beam(swing,V(0,0,-.6),V(k*5,-9,-.6),.24,gold);
 box(swing,k*5.85,-8.85,0,2.4,1.67,2.8,wine).rotation.z=k*.56;
 box(swing,k*6.7,-7.25,0,.18,2.2,.19,wood);
 box(swing,k*6.7+.67,-6.5,0,1.38,.83,.11,red)
}
box(swing,0,-9.64,0,11,1.42,3,0x874333);box(swing,0,-9.24,1.51,11,.22,.12,gold);
for(let i=-2;i<=2;i++){
 box(swing,i*2,-9.77,1.55,.64,.64,.12,ink,.22);
 passenger('ship',group(swing,i*2,-8.91,.7),-84+i*2,1.5,.1)
}
ticks.push(t=>swing.rotation.z=.89*Math.sin(t*.89));
solid(-84,-6,23,7);sign('Pirate Ship',-84,2);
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
 let swim=group(scene,0,0,0);
 for(let k of [-1,1])box(swim,k*.91,0,0,.53,.05,.12,0xc7eeee);
 ticks.push(t=>swim.position.set(-89+i*6,.32,16+4.8*Math.sin(t*.54+i)));
 passenger('pool',swim,-90+i*6,7.5,.08)
}
for(let x of [-92,-85,-78]){
 tile(x,1.62,25,.19,3.2,.19,cream);tile(x,3.19,25,4,.45,3.6,red);tile(x,3.56,25,2.6,.37,2.2,cream);tile(x,3.9,25,1.35,.34,1.2,red);
 tile(x+2,.36,25,1.7,.45,3.6,cream);tile(x+2,.9,23.61,1.7,.32,1.75,aqua).rotation.x=.74;tile(x+2,.63,25.5,1.55,.12,2.3,aqua);solid(x+1,25,3,3)
}
sign('Swimming Pool',-84,23);
tile(-53,.17,15,20,.34,14,0x738c91);solid(-53,15,20,14);
for(let i=0;i<10;i++)for(let k of [-1,1])tile(-62+i*2,.51,15+k*7,1.98,.68,.65,i%2?red:cream);
for(let i=0;i<5;i++){
 let car=group(scene,0,0,0),c=[red,aqua,gold,wine,green][i];
 box(car,0,.24,0,3.48,.53,2.64,ink,.24);box(car,0,.66,0,3.12,.69,2.38,c,.28);
 box(car,0,1,-.8,1.73,.87,.38,cream);box(car,0,1.16,.75,1,.18,.39,ink);
 ticks.push(t=>{let u=t*.48+i*tau/5;car.position.set(-53+7*Math.cos(u),.37,15+4*Math.sin(u)+.45*Math.cos(u*4));car.rotation.y=.48*Math.sin(u)});
 passenger('cars',car,-60+i*3,6,1)
}
sign('Bumper Cars',-53,23);
for(let x of [-65,-40,-62,-45])tree(x,24);
// Riverside animal garden.
for(let x of [46,56,68,78,90]){
 tree(x,-19,3.4);tree(x+1.5,-16,2.4);
 for(let z of [-3,6]){if(x===68&&z===6)continue;tile(x,.71,z,5,1.2,1.14,0x915b38);tile(x,1.45,z-.61,5,.92,.25,0x815137);solid(x,z,5,1.2);for(let dx of [-1.4,1.4])rides.push({kind:'bench',x:x+dx,z:z+2,bench:[x+dx,z+.35]})}
}

for(let [x,z,w,d,c] of [[52,-11,18,11,0xbac888],[78,-11,17,10,0xc8bd86],[54,17,19,12,0x84a567],[84,17,21,12,0x70adb0]]){
 solid(x,z,w,d);
 for(let j=-d/2;j<=d/2;j++){
 let a=w*Math.sqrt(1-(j/(d*.58))**2);
 tile(x,.09,z+j,a,.17,1.1,c,0);
 for(let k of [-1,1])tile(x+k*a/2,.27,z+j,1,.5+.24*Math.cos(j),1.2,j%3?0x748757:0xaca48b,.18)
 }
 for(let k of [-1,1]){tree(x+k*w*.42,z-4,3);plant(staticPark,x+k*4,z+5)}
}
for(let i=0;i<28;i++){
 let x=40+i*2;
 tile(x,.065,8.8+.73*Math.sin(i*.5),2.3,.09,2.5,0xe6cc9c);
 tile(x,.065,25+.8*Math.sin(i*.5),2.3,.09,2.6,0xe6cc9c)
}
for(let x of [43,63,74,96])for(let z of [11,23])tree(x,z,2.35);
for(let i=0;i<9;i++)tile(84,.28,13+i,3,.32,.94,wood);
for(let x of [82.5,85.5])tile(x,1,17,.16,.15,9,cream);
function kiosk(x,z,label,c){
 solid(x,z,5,3);tile(x,.62,z,5,1.25,2.8,wood);
 for(let k of [-2,2])tile(x+k,2,z,.18,3,.18,cream);
 for(let j=-3;j<=3;j++)tile(x+j*.82,3.42,z,.83,.4,3.55,j%2?c:cream).rotation.x=.18;
 for(let j=-2;j<=2;j++)tile(x+j*.66,1.6,z,.52,.69,.48,j%2?gold:cream);
 sign(label,x,z+1.6)
}
kiosk(54,14,'Pet café',aqua);kiosk(-62,26,'Popcorn',red);kiosk(-42,20,'Gelato',aqua);
tile(-51,.32,-.7,10,.62,1.65,wood);
for(let k of [-1,1])tile(-92+k*.74,.68,10,.11,1.3,.14,cream);
for(let i=0;i<16;i++)tile(-91+i%5*3.8,.27,11+i*7%11,1.13,.04,.13,0x9edbe0);
function animal(x,z,kind,color,size){
 const g=group(scene,x,0,z),long=kind==='giraffe',cat=kind==='cat',dog=kind==='dog',ele=kind==='elephant',y=long?3.5:ele?2.6:1.35;
 g.scale.setScalar(size);
 const part=(...a)=>box(g,...a),legs=[];
 const zebra=kind==='zebra',rabbit=kind==='rabbit';
 if(zebra)for(let i=-2;i<=2;i++)for(let k of [-1,1])part(i*.54,y,k*.78,.2,1.5,.06,ink).rotation.z=i*.1;

 part(0,y,0,2.9,1.62,1.54,color,.22);
 for(let k of [-1,1])for(let j of [-1,1]){let hip=group(g,k*.97,y,j*.48);legs.push([hip,k*j]);box(hip,0,-y/2,0,ele?.78:.42,y,ele?.72:.42,color)}
 let h=long?y+4:y+1;
 if(long){part(1.04,y+2,0,.91,4,.93,color);for(let k=0;k<5;k++)part(1.04,y+.75*k,.48,.48,.39,.07,0x914527);for(let k of [-1,0,1])part(k*.78,y,.8,.52,.68,.08,0x965322)}
 part(1.32,h,0,1.73,1.54,1.68,color,.16);
 part(2.1,h-.32,.14,.8,.68,1.19,ele?color:cream);
 for(let k of [-1,1]){
  part(1.69,h+.16,k*.851,.21,.24,.07,ink);part(1.02,h+(rabbit?1.4:cat?.99:dog?.06:ele?0:.89),k*.72,ele?1.2:.55,ele?1.65:rabbit?1.9:dog?1.36:.65,.46,dog?0x53382b:color);
  if(long)part(1.4,h+1,k*.4,.16,.65,.17,0x864526)
 }
 let trunk;if(ele)trunk=part(2.4,h-1.12,0,.49,2.33,.65,color,.14);else part(2.54,h-.18,0,.16,.23,.34,ink);
 let tail=part(-1.69,y+.45,0,.32,1.72,.33,color);tail.rotation.z=.65;
 ticks.push(t=>{
 let u=t*.21+x,v=Math.cos(u),pace=Math.abs(v);
 g.position.x=x+Math.sin(u)*1.68;g.position.z=z+.7*Math.cos(u);
 g.position.y=.18+pace*Math.abs(Math.sin(t*3))*(rabbit?.22:.035);
 g.rotation.y=-Math.atan2(-.7*Math.sin(u),1.68*v);
 if(dog){
 let q=t*.027,dx=Math.cos(q);g.position.set(96*Math.sin(q),.14,1.07*Math.sin(6*q));g.position.y=deckY(g.position.x,g.position.z)+.06;g.rotation.y=dx>0?0:Math.PI;pace=Math.abs(dx)
 }
 tail.rotation.x=.62*Math.sin(t*3+x);
 if(trunk)trunk.rotation.z=.22*Math.sin(t*1.7);
 for(let [hip,d] of legs)hip.rotation.z=d*pace*.29*Math.sin(t*3+x)
 })
}
animal(49,-10,'giraffe',0xe4a646,.65);animal(55,-10,'giraffe',0xf4bc64,.48);
animal(76,-11,'elephant',0x879493,.74);animal(82,-9,'zebra',cream,.57);
animal(0,0,'dog',0xbb7c46,.155);animal(55,19,'cat',0xedaa50,.15);animal(59,17,'rabbit',cream,.108);
for(let i=0;i<7;i++){
 let bird=group(scene,0,.18,0),pink=i<3,c=pink?0xe58e83:cream,h=pink?1.4:.41;
 box(bird,0,h*.46,0,.78,.4,.47,c);box(bird,.28,h*.71,0,.14,h*.6,.16,c);box(bird,.29,h,0,.34,.31,.34,c);box(bird,.54,h,0,.25,.12,.21,pink?ink:gold);
 if(pink)for(let k of [-1,1])box(bird,k*.14,.29,0,.05,.58,.05,red);
 ticks.push(t=>{bird.position.x=(pink?79:89)+1.6*Math.sin(t*.35+i);bird.position.z=14+i%4*2+Math.cos(t*.35+i);bird.rotation.y=t*.35+i})
}
animal(57,-13,'zebra',cream,.41);animal(78,-8,'elephant',0x9eaaad,.39);
animal(51,20,'rabbit',0xc8b09c,.14);animal(58,20,'cat',0x686158,.16);
animal(51,-8,'giraffe',0xf4be62,.36);
sign('Giraffes',52,-5);sign('Savanna',78,-5);sign('Flamingo pond',84,23);
/*RIVER*/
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
tile(0,.28,68,22,.66,9,cream);prang(0,67,1.12);
for(let k of [-1,1]){prang(k*5.7,68,.6);prang(k*9,68,.38)}
sign('Wat Arun · วัดอรุณ',0,73,1.8);
/*CHINATOWN*/
consolidate(staticPark);

function refreshSigns(){for(let s of signs){if(!window.positionRide?.(s))place(s.node,s.x,s.y,s.z)}}
function switchTo(id){
 if(id===10||id===8)return visitCountry(window.regionsV2[id===10?13:14])
 const destinations={'-1':[-69,0],0:[0,0],1:[60,0],2:[0,31],3:[136,9],4:[136,9],5:[-135,0],6:[-135,0],7:[-306,12],8:[-240,25],9:[-240,25],10:[-240,25],11:[-240,25],12:[0,118]}
 if(destinations[id]&&window.pickRail?.(...destinations[id]))return;
if(id===7&&window.visitBali)return window.visitBali();window.changeZone?.(id);if(id===12)return aspect<.95?travel(0,-64,33,true):travel(0,-62,Math.max(104,aspect*51),true);if(id>=6)return travel(...({6:[-136,-32,68],7:[-307,7,78],8:[-222,-29,98],9:[-242,7,78],10:[-308,-28,68],11:[-190,5,65]})[id]);if(id===5)return travel(-136,-3.8,Math.max(83,aspect*33),!document.body.classList.contains("mobileWorld"));if(id===4)return travel(135,-30,68);travel(id===3?136:id===2?0:id*68,id===2?-30:-1,id===2?86:68)}
function animateParks(){
 for(let f of ticks)f(window.parkTime?.()??elapsed);
 for(let s of stations)if(s.ride?.g){let p=s.ride.g.getWorldPosition(new T.Vector3());s.x=p.x;s.z=p.z;s.height=p.y+s.ride.h}
 window.drawLanding?.()
}
refreshSigns();
