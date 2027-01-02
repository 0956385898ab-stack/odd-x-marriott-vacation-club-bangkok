import witchCfg from './witch.json'
{
const {sites:S,goods,pets}=witchCfg,root=group(scene,0,0,0),B=box,G=group,O=roundJP,pi=Math.PI,tau=2*pi,si=Math.sin,co=Math.cos
const gold=0xffce65,pink=0xff5da9,blue=0x56eafa,indigo=0x302451,violet=0x814cdc,white=0xfff1da,jade=0x34dcad,dark=0x181332,red=0xef554e,pal=[red,blue,violet,jade,pink,gold,white],petColors=[red,blue,pink,0xff9237,white,0xc589ff,jade,0xccedff,0x87ceff,0xcd9376,violet,red,gold,0xffc7db,0x7463ac,0xffed91,jade,0xff9eb9,0xcc874f,red,white,gold,violet,0xe49336,0x88c456,indigo]
const dragons=['Fire','Ice','Rainbow','Thunder','Shadow','Golden'],spells=['Duck','Bubble','Banana Rain','Ball','Tornado','Tiny','Big Head','Dance','Flying Chair']
const loop=[],rows={},models={},clamp=n=>Math.min(1,Math.max(0,n)),shop=id=>/^w[0-3]$/.test(id),mobile=()=>view.clientWidth<760||view.clientHeight<430
let built=false,time=0,state={pets:{},gear:{},bag:[],fx:{}},busy=false,live=false,ctx,lastChime=-1
const mesh=(g,x,y,z,shape,c)=>{const o=new T.Mesh(shape,mats[c]??=new T.MeshStandardMaterial({color:c}));g.add(o);o.position.set(x,y,z);return o}
const coneGeo=new T.ConeGeometry(1,1,8),gemGeo=new T.OctahedronGeometry(1),ringGeo=new T.TorusGeometry(1,.055,6,32)
function cone(g,x,y,z,w,h,c){let a=mesh(g,x,y,z,coneGeo,c);a.scale.set(w,h,w);return a}
function gem(g,x,y,z,w,h,c){let a=mesh(g,x,y,z,gemGeo,c);a.scale.set(w,h,w);return a}
function ring(g,x,y,z,w,c,flat=false){let a=mesh(g,x,y,z,ringGeo,c);a.scale.setScalar(w);if(flat)a.rotation.x=pi/2;return a}
function wings(g,c,n=1){
 let out=[]
 for(let d of [-1,1])for(let i=0;i<n;i++){
  let w=G(g,d*.46,.62,-.23);w.rotation.z=d*(.58-i*.56);out.push(w)
  for(let j=0;j<3;j++)B(w,d*(.58-j*.1),.28-j*.21,0,1.24-j*.26,.23,.17,j===0?gold:c,.08)
 }
 return out
}
function mushroom(g,c){
 O(g,0,.48,0,.32,.61,.32,white);O(g,0,1,0,.94,.48,.94,c)
 for(let j=0;j<6;j++)O(g,.64*si(j*1.047),1.31,.64*co(j*1.047),.14,.08,.14,white)
}
function face(g,c,n=2){
 B(g,0,.62,0,1.13,1.02,.94,c,.21)
 for(let j=0;j<n;j++){let x=(j-(n-1)/2)*.62/(n-1);B(g,x,.65,.48,.135,.22,.08,dark);B(g,x,.707,.53,.056,.065,.03,white)}
 B(g,0,.42,.49,.18,.06,.045,indigo)
}
function rareBuddy(g,i){
 const c=petColors[i],sides=[-1,1],black=0x231533,cream=0xffdbac
 const orb=(...args)=>O(g,...args),block=(...args)=>B(g,...args)
 const eyes=(y,z,w=.29,r=.085)=>{for(const d of sides){orb(d*w,y,z,r,r*1.3,r,black);orb(d*w-.022,y+.035,z+r,.024,.024,.018,white)}}
 if(i===16){
  face(g,jade);g.flap=wings(g,red)
  for(const d of sides){cone(g,.39*d,1.34,0,.14,.69,gold).rotation.z=-.32*d;orb(d*.58,.42,.58,.47,.04,.04,gold).rotation.z=d*.28}
  orb(0,.37,.55,.42,.19,.26,cream)
  for(let j=0;j<7;j++)orb(.34*si(j*.8),.37,-.46-j*.21,.32-j*.028,.32-j*.028,.3,j%2?jade:gold)
  orb(0,.07,.88,.18,.22,.18,red)
 }else if(i===17){
  orb(0,.72,0,1.05,.81,.72,c);eyes(.86,.65,.44,.103)
  orb(0,.58,.694,.42,.255,.145,0xff6999)
  for(const d of sides){cone(g,d*.68,1.4,0,.31,.57,0xff76a4).rotation.z=-d*.45;orb(.15*d,.58,.83,.057,.09,.035,black);orb(.48*d,.03,0,.17,.18,.18,0xec678f)}
 }else if(i===18){
  block(0,.65,0,1.06,1.23,.93,0xeab573,.19);block(0,1.29,0,1.24,.16,1.06,white,.07);block(.21,1.55,0,.15,.75,.15,pink).rotation.z=-.33
  for(let j=0;j<8;j++)orb((j%4-1.5)*.235,.16+.22*(j>>2),.46,.105,.105,.085,black)
  eyes(.85,.48);orb(0,.69,.47,.09,.049,.04,red)
 }else if(i===19){
  const devil=G(g,0,.39,0);face(devil,red);g.flap=wings(devil,indigo)
  for(const d of sides){cone(g,.38*d,1.61,0,.2,.54,black).rotation.z=-d*.4;block(.32*d,.35,0,.22,.45,.24,red);block(.32*d,.19,.14,.33,.18,.65,pink,.07).rotation.x=.32;block(.32*d,.095,-.11,.065,.29,.08,gold)}
 }else if(i===20){
  orb(0,.91,0,.69,.66,.53,white);block(0,.38,.21,.78,.4,.52,white,.09);eyes(.94,.484,.26,.182)
  for(let j=-1;j<=1;j++)block(j*.16,.32,.485,.032,.18,.04,dark)
  const jets=[]
  for(const d of sides){block(.68*d,.54,-.2,.28,.86,.38,0x999adc);cone(g,.68*d,1.11,-.2,.21,.37,red);const flame=cone(g,.68*d,-.16,-.2,.14,.66,gold);flame.rotation.z=pi;jets.push(flame)}
  g.pulse=t=>jets.forEach(o=>o.scale.y=.58+.24*si(t*17))
 }else if(i===21){
  block(0,.22,0,2.45,.23,1.28,0x985133);block(0,.41,0,2.38,.21,1.22,white,.09)
  orb(-.75,.61,0,.52,.22,.54,cream);orb(-.69,.93,0,.43,.43,.43,0xffc28b)
  for(const d of sides)block(-.69+d*.17,.97,.38,.14,.035,.04,dark)
  block(.4,.72,0,1.42,.57,1.15,0xff941e,.16);block(-.13,.74,0,.12,.61,1.18,gold)
  ring(g,-.69,1.49,0,.4,gold,true)
 }else if(i===22){
  orb(0,.86,0,.75,.65,.65,c);block(0,.94,.58,1.22,.26,.13,black);block(-.19,.97,.66,.4,.08,.052,blue)
  for(let j=0;j<8;j++){let a=j*pi/4;orb(.67*si(a),.29,.67*co(a),.21,.28,.21,j%2?pink:c)}
  ring(g,0,1.36,0,.52,gold,true)
 }else if(i===23){
  for(let j=-4;j<=4;j++)orb(.23*j,.89-.038*j*j,0,.34,.54-.08*Math.abs(j),.43,j%2?0xf1a335:0xffca69).rotation.z=-j*.27
  eyes(.92,.43);g.flap=wings(g,white)
 }else if(i===24){
  block(0,.64,0,.92,1.26,.83,c,.25);eyes(.7,.41);block(0,1.25,0,1.86,.12,1.3,0xaa5828);block(0,1.48,0,1,.41,.88,0xcd7a2e,.13);block(0,1.35,0,1.04,.13,.93,red)
  for(const d of sides){block(.67*d,.44,0,.55,.21,.29,c);orb(.85*d,.69,0,.155,.34,.16,c)}
 }else{
  orb(0,.91,0,.6,.69,.57,black);orb(0,.89,.36,.49,.49,.26,white);eyes(1,.596,.19);orb(0,.83,.64,.14,.065,.1,gold)
  orb(0,.38,0,1.19,.25,.88,0x8895cb);ring(g,0,.38,0,1.06,blue,true)
  for(let j=-2;j<=2;j++)orb(j*.37,.4,.87-.05*j*j,.09,.09,.09,pal[j+2])
 }
}
function creature(g,i){
 if(i>=16)return rareBuddy(g,i)
 const c=petColors[i],ds=[-1,1]
 face(g,c,i===6?3:2)
 if([0,1,2,3,5,9,12].includes(i))g.flap=wings(g,i===2?blue:c)
 if(i<=2||i===12){B(g,0,.4,.61,.7,.32,.51,white,.1);for(let j=0;j<4;j++)gem(g,0,1.21-j*.2,-j*.33,.2,.32,i===2?pal[j]:gold)}
 if([0,1,2,4,5,8,9,13,14].includes(i))for(let d of ds)cone(g,d*.35,i===13?1.53:1.19,0,.21,i===13?1.16:.61,i<3?gold:c).rotation.z=-d*.24
 if(i===4)cone(g,0,1.42,.26,.15,.85,gold)
 if(i===8||i===14)gem(g,.66,.42,-.33,.27,.72,c).rotation.z=-.7
 if([3,9,12].includes(i))gem(g,0,.47,.58,.2,.17,gold)
 if(i===10){cone(g,0,1.52,0,.66,1.22,dark);B(g,0,1.1,0,1.54,.11,1.45,violet)}
 if(i===11)mushroom(G(g,0,.17,0),red)
 if(i===15){ring(g,0,.6,0,.94,gold);gem(g,0,1.4,0,.2,.48,white)}
 if(i===7||i===6)for(let j=-1;j<=1;j++)O(g,j*.36,.1,0,.21,.27,.34,c)
 if(i===9)for(let d of ds)ring(g,d*.31,.67,.54,.24,gold)
 for(let d of ds)B(g,d*.33,.08,.19,.24,.21,.32,i===13?pink:gold)
}
function dragon(g,i){
 creature(g,i%3);const c=[red,blue,pink,gold,indigo,0xffac32][i]
 B(g,0,.17,-1.25,1.32,1.08,2.14,c,.29)
 for(let j=0;j<7;j++)gem(g,0,.1+j*.09,-2-j*.36,.52-j*.06,.65-j*.06,i===2?pal[j]:c)
 const h=G(g,0,.1,-1.4);h.scale.set(2.35,2.3,2)
 g.flap=wings(h,c,i===3?2:1);g.flap.forEach((wing,j)=>wing.userData.side=j<g.flap.length/2?-1:1)
 for(let j=0;j<5;j++)B(g,0,.34,-.34-j*.36,1.24,.91,.68,c,.19)
 for(let d of [-1,1])cone(g,d*.49,1.4,0,.17,.72+i*.1,i===4?pink:gold)
 for(let j=0;j<5;j++)gem(g,si(j)*.22,.35,.97+j*.29,.2,.27,i===2?pal[j]:c)
}
function starfield(g,n,w,h){
 const pos=[]
 for(let i=0;i<n;i++)pos.push((Math.random()-.5)*w,Math.random()*h,(Math.random()-.5)*w)
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const p=new T.Points(geo,new T.PointsMaterial({color:0xffdf96,size:.19,transparent:true,opacity:.85}));g.add(p);return p
}
function tower(g,x,z,h,c){
 B(g,x,h/2,z,4.1,h,4.1,c,.32)
 for(let y=3;y<h;y+=3)for(let d of [-1,1])B(g,x+d*.78,y,z+2.08,.56,1.5,.13,y%2?gold:blue,.06)
 B(g,x,h,z,4.65,.61,4.65,gold)
 cone(g,x,h+3.3,z,3.7,7.1,indigo);cone(g,x,h+5,z,2.25,4.97,violet);gem(g,x,h+7.8,z,.49,1.37,gold)
}

// A single painted floor keeps the road network, constellations and pools of light inexpensive.
function paintedFloor(){
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024
 const c=canvas.getContext('2d');c.scale(2048/272,1024/66);c.translate(340,-79)
 const glow=(x,y,r,color)=>{const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');c.fillStyle=grad;c.fillRect(x-r,y-r,r*2,r*2)}
 let seed=319,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 c.fillStyle='#171537';c.fillRect(-340,79,272,66)
 for(let j=0;j<83;j++)glow(-340+rand()*272,79+rand()*66,6+rand()*27,['#64388f88','#219ba666','#385fc590'][j%3])
 for(let j=0;j<2100;j++){c.fillStyle=j%5?'#d8cdff88':'#ffed98';let x=-340+rand()*272,z=79+rand()*66;c.fillRect(x,z,.18,.18);if(j%17===0){c.fillRect(x-.35,z,.9,.12);c.fillRect(x,z-.35,.12,.9)}}
 function road(x,z,w,h){
 c.save();c.beginPath();c.rect(x,z,w,h);c.clip();c.fillStyle='#282052';c.fillRect(x,z,w,h)
 for(let i=0;i<h;i+=1.25)for(let j=-(i%2.5);j<w;j+=2.5){c.fillStyle=['#4c4476','#514577','#463e6a','#554978'][Math.floor(rand()*4)];c.fillRect(x+j,z+i,2.42,1.17)}
 c.strokeStyle='#c59962';c.lineWidth=.38;c.strokeRect(x,z,w,h);c.restore()
 }
 for(let x of [-306,-269,-232,-194,-156,-117,-78])road(x-2,79,4,66)
 for(let z of [117,143])road(-340,z-3,272,6)
 for(const [i,[,,x,z]] of Object.values(S).entries()){
  glow(x,z-7,18,['#935eff','#db478d','#327bd6','#08a593'][i%4])
  c.strokeStyle='#edcd7c';c.lineWidth=.13
  for(let r of [11,12,12.5]){c.beginPath();c.arc(x,z-7,r,0,tau);c.stroke()}
  for(let j=0;j<24;j++){c.save();c.translate(x,z-7);c.rotate(j*tau/24);c.fillStyle='#fddf91';c.font='.9px serif';c.fillText(j%3?'✧':'◆',-.36,12);c.restore()}
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 const ground=new T.Mesh(new T.PlaneGeometry(272,66),new T.MeshBasicMaterial({map:tex}));ground.rotation.x=-pi/2;ground.position.set(-204,.12,112);root.add(ground)
}
function embellish(){
 paintedFloor()
 const fixed=G(root,0,0,0)
 for(let j=0;j<62;j++){
  let x=-336+(j*41%261),z=[84,113,142][j%3]
  for(let k=0;k<3;k++)gem(fixed,x+k*.67,.75,z+.27*k,.34,1.22-k*.23,k%2?blue:violet).rotation.z=.41-k*.38
 }
 for(let x of [-274,-251,-233,-213,-194,-172,-155,-132,-111,-86,-72])for(let z of [114,143]){
  B(fixed,x,1.42,z,.24,2.8,.24,indigo);B(fixed,x,.3,z,.87,.5,.87,gold)
  B(fixed,x,3,z,.77,1.06,.77,gold);cone(fixed,x,3.91,z,.78,.89,violet)
 }
 for(let [id,[,,x,z]] of Object.entries(S)){
  let g=G(fixed,x,0,z-7)
  for(let k of [-1,1]){
   let h=3+Math.abs(Math.sin(x))*4
   B(g,k*8,h/2,-3,2.4,h,2.4,indigo)
   for(let i=1;i<h;i+=1.6)B(g,k*8,i,-1.75,.68,1,.12,gold)
   cone(g,k*8,h+2,-3,2.1,4,violet);gem(g,k*8,h+4.6,-3,.49,.9,blue)
  }
  if(shop(id)){
   for(let d of [-1,1])for(let i=0;i<3;i++){B(g,d*(2+i*1.56),3.2,4.77,.21,4,.22,gold);gem(g,d*(2.78+i*1.49),3.5,4.91,.46,.82,pal[(+id[1]+i)%7])}
   for(let i=0;i<3;i++)B(g,0,.71-i*.22,5.3+i*.76,8+i,.4,.8,i===1?gold:violet)
  }
  if(id==='we'){
   for(let d of [-1,1]){tower(g,d*8,-3,5,0x41539e);beam(g,V(d*8,7,-3),V(0,12,-3),.31,gold)}
   ring(g,0,7,-3,6.7,blue);gem(g,0,12,-3,1,2,pink)
  }
  if(id==='wp'){O(g,0,7,-.45,8,8,.35,0x100c28);for(let j=0;j<16;j++){let r=8.92;gem(g,si(j*pi/8)*r,7+co(j*pi/8)*r,0,.62,.94,j%2?blue:gold)}}

 }
 consolidate(fixed)
 const sky=G(root,-165,21,106);creature(sky,10);vehicle(sky,3);sky.scale.setScalar(3)
 const sparks=starfield(G(root,-147,10,100),150,36,21)
 const flash=ring(root,-147,1,98,16,gold,true)
 loop.push((t,e)=>{
  sky.visible=sparks.visible=flash.visible=e
  if(!e)return
  sky.position.x=-167+si(t*.36)*74;sky.position.y=22+si(t)*4
  sparks.rotation.y=t;flash.scale.setScalar(10+6*si(t*2))
 })
}
function celebration(g,x,y,z){
 const f=G(g,x,y,z)
 for(let i=0;i<17;i++){
  const a=i*tau/17
  gem(f,si(a)*4,co(a)*4,.2*si(3*a),.19,.47,pal[i%7]).rotation.z=-a
 }
 return f
}
function atmosphere(){
 const darken=B(root,-204,.154,112,271,.02,65,dark,0)
 darken.material=new T.MeshBasicMaterial({transparent:true,opacity:0,color:0x090319,depthWrite:false})
 const flash=G(root,-146,16,99)
 for(let j=0;j<4;j++)beam(flash,V(j%2,8-j*3,0),V((j+1)%2,5-j*3,0),.4,blue)
 const fireworks=[-210,-154,-96].map((x,j)=>celebration(root,x,14+j*3,118))
 const bike=G(root,-165,0,103);vehicle(bike,1)
 const fog=G(root,-63,1,118.5)
 for(let j=0;j<8;j++){
  const a=O(fog,si(j)*6,2,co(j)*2,1.75,.52,1.16,blue)
  a.material=mats.fogW??=new T.MeshBasicMaterial({color:0xa496ff,transparent:true,opacity:.18,depthWrite:false})
 }
 loop.push((t,e)=>{
  bike.position.set(-160+si(t*.28)*28,8+si(t),110)
  fog.position.y=.3*si(t)
  darken.material.opacity=e?.34:0
  flash.visible=e&&!reduced&&si(t*1.7)>.92
  fireworks.forEach((f,j)=>{f.visible=e;f.scale.setScalar(.24+(t+j*.6)%2);f.rotation.z=t*.42})
 })
 for(const [k,g] of Object.entries(models)){
  if(shop(k)){
   const s=+k[1]
   neon(g,0,5.88,6.6,14.8,1.68,[['SKY MOTORS','MOON ATELIER','STAR WANDS','FAMILIARS'][s]],'#251538','#ffdf92')
   if(s===1)for(let d of [-1,1])tower(g,d*7,-2,5,indigo)
   if(s===2)for(let i=0;i<7;i++){const ray=G(g,0,6,-1);ray.rotation.z=(i-3)*.31;B(ray,0,4,0,.33,8,.33,gold);gem(ray,0,8.2,0,.62,1.5,pal[i])}
   if(s===3)for(let d of [-1,1])cone(g,6*d,8,0,2,4,pink)
  }
  if(k==='wk'){const arm=B(g,3,7,-.7,1,1,6,violet);loop.push(t=>arm.rotation.y=.45*si(t*3))}

  if(k==='wb'){for(let i=0;i<8;i++){let x=si(i*pi/4)*10,z=co(i*pi/4)*10;B(g,x,1.35,z,.56,3,.56,indigo);gem(g,x,3.7,z,.68,1.21,i%2?pink:blue)}}
 }
}
const rides={},trail=new T.CatmullRomCurve3([[-213,136],[-297,112],[-245,25],[-136,0],[-60,0],[0,0],[62,0],[136,8],[108,44],[94,105],[0,118],[-98,114]].map(([x,z])=>V(x,0,z)),true)
function townModel(id,g){
 if(id==='wt'){
  const rotor=G(g,0,8,0)
  for(let j=0;j<24;j++){
   let a=G(rotor,0,0,0);a.rotation.z=tau*j/24
   B(a,0,4,.2,1,7.7,.55,pal[j%6]);gem(a,0,7.52,.61,.4,.68,white)
  }
  ring(g,0,8,0,8.33,gold);O(g,0,8,1,2,2,.61,indigo);gem(g,0,8,1.67,1,1.65,gold)
  cone(g,0,16,1,1,2.7,red).rotation.z=pi
  for(let d of [-1,1])B(g,d*5,3,0,.97,8,1,gold).rotation.z=-d*.45
  loop.push(t=>{const spin=state.spin;let u=spin?clamp((nowLive()-spin.at)/3000):0;rotor.rotation.z=spin?(tau*6-tau*spin.i/24)*(1-(1-u)**3):t*.27})
 }
 if(id==='wg'||id==='wcl'){
  const clone=id==='wcl'
  for(let j=-1;j<=1;j++){
   const a=G(g,j*6,0,0);const c=clone?blue:pal[2*j+3]
   for(let y of [1,10]){B(a,0,y,0,5.45,1.5,5.45,indigo);ring(a,0,y+.34,0,2.98,gold,true)}
   for(let d of [-1,1])B(a,2.5*d,5.4,0,.39,9,.46,c)
   B(a,0,5.42,-1.5,4.89,8,1,0x282047)
   if(clone){let b=G(a,0,3,0);creature(b,5);b.scale.setScalar(2.54);loop.push(t=>{b.position.y=3.9+si(t*2+j);b.rotation.y=t})}
   else{const helix=G(a,0,2,0);for(let k=0;k<10;k++){let step=G(helix,0,k*.76,0);step.rotation.y=k*.54;B(step,0,0,0,2.84,.14,.12,white);for(let d of [-1,1])O(step,d*1.42,0,0,.34,.34,.34,d<0?pink:jade)}loop.push(t=>helix.rotation.y=t*1.7+j)}
  }
  neon(g,0,11.9,2.5,18,2.16,[clone?'MINI • ME':'GENE LAB'],'#351a48','#ffd572')
 }
 if(id==='ww'||id==='wmc'){
  for(let d of [-1,1]){B(g,d*7,3,0,.7,6,.7,wood);gem(g,d*7,6.8,0,.84,1.6,blue)}
  for(let j=0;j<8;j++)B(g,0,.37+j*.1,6-j,15,.4,.94,j%2?0x997259:wood)
  neon(g,0,5.8,0,14,2,[id==='ww'?'STAR WHALE':'SKY EXPRESS'],'#202445','#ffe7a0')
  const a=rides[id]=G(scene,0,0,0)
  if(id==='ww'){
   O(a,0,0,0,14,5.85,7,0x5650b8);O(a,-1,-1.86,1,12.6,4.58,6.45,0x91e5f5)
   O(a,-4,.78,0,10,5.13,7.12,0x5044bd)
   for(let d of [-1,1]){O(a,-9,.17,5.86*d,1.04,1.17,.61,ink);O(a,-9.32,.58,6.32*d,.36,.4,.22,white);O(a,-1,-2,6.74*d,4.7,1.16,2.2,0x8174ee).rotation.z=-.46}
   const tail=a.tail=G(a,10,0,0);O(tail,4,1,0,6.1,2.8,3.1,0x4949aa)
   for(let d of [-1,1])O(tail,10,2.89,3*d,3,.98,4.95,0x716bdd).rotation.y=-d*.53
   for(let i=0;i<26;i++)gem(a,-9+i*.71,1.5+si(i*.64),5.91-i*.015,.12,.34,i%3?blue:gold)
   O(a,0,5.33,0,8,.89,4.6,jade)
   for(let d of [-1,1]){B(a,d*6,7,-2,.4,2.7,.4,wood);O(a,d*6,8.47,-2,1.88,1.76,1.72,pink)}
   for(let j=0;j<5;j++)ring(a,-9,6.1,0,2.85-j*.31,pal[j])
   a.spray=starfield(G(a,-9,5,0),42,5,6)
  }else{
   B(a,0,0,0,13,.29,9,0xad2546)
   for(let j=0;j<3;j++)B(a,0,.18+j*.06,0,12-j,.11,8-j,[gold,indigo,0x953656][j])
   for(let d of [-1,1])for(let j=-4;j<=4;j++)B(a,d*6.75,.16,j,.97,.25,.27,gold)
   for(let j=-2;j<=2;j++)B(a,j*2,.37,0,1.34,.11,1.34,gold).rotation.y=pi/4
   starfield(a,52,13,2)
  }
 }
}
function vehiclePose(id,now){
 const g=rides[id];if(!g)return
 const r=classic[id].room,whale=id==='ww',u=(r?(Math.max(0,now-r.start)/1000/S[id][4]):now/58000)%1
 g.visible=!!r||root.visible
 if(!g.visible)return
 if(whale){
  const phase=now/58000%1
  g.position.set(-232+22*si(tau*phase),27+1.8*co(tau*phase*2),86+2*si(tau*phase*2))
  if(!g.userData.fadeParts){
   const parts=[]
   g.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){o.material=o.material.clone();o.material.transparent=true;parts.push([o.material,o.material.opacity])}})
   g.userData.fadeParts=parts;g.userData.alpha=1
  }
  const me=mineActor(),v=g.position.clone().project(camera),b=me?.root.position.clone().project(camera)
  const crossing=Math.hypot(v.x,v.y)<.92||b&&Math.hypot(v.x-b.x,v.y-b.y)<1.12
  const goal=me?.liveRoom==='ww'?1:crossing?.09:.68
  g.userData.alpha+=(goal-g.userData.alpha)*.09
  for(const [mat,alpha] of g.userData.fadeParts){mat.opacity=alpha*g.userData.alpha;mat.depthWrite=g.userData.alpha>.8}
  g.tail.rotation.z=.21*si(4*tau*u);g.spray.rotation.y=tau*u*7
 }else{
  const v=r?trail.getPointAt(u):V(-213,0,130)
  g.position.set(v.x,r?12+5*si(pi*u)+1.3*si(tau*u*5):3+.43*si(time),v.z)
  g.rotation.z=r?.13*si(tau*u*8):0
 }
}
function townPose(a,id,p,pos,now){
 const ride=rides[id];if(!ride)return
 const i=p.slot,whale=id==='ww'
 const offset=V((i%4-1.5)*2.45,whale?6.2:.49,(Math.floor(i/4)-1)*2)
 pos.copy(ride.localToWorld(offset));a.body.rotation.z=ride.rotation.z
 for(let l of a.legs)l.rotation.x=-1.25
}
function petPark(){
 const home=G(root,-174,0,115)
 for(let j=-2;j<=2;j++){B(home,j*2,.36,0,1.94,.65,3.5,wood)}
 B(home,0,1.8,0,4,3,3.5,0xbf7350);cone(home,0,4.2,0,3.87,3.64,violet)
 B(home,0,1.46,1.8,1.68,2.57,.13,indigo);gem(home,0,3,1.95,.4,.62,gold)
 neon(home,0,4,2.4,5,1.1,['PET HOUSE'],'#211531','#ffecd5')
}


// Separate rigs for transfiguration, mutation and collectible silhouettes.
const genes=['Mega Head','Stilts','Gorilla Arms','Paper Cutout','Muscle Mania','Rolling Head','Spider Legs','Slinky','Wandering Beggar','Grandpa','Giant Baby','King Cobra','Disco Octopus','Mega Crab','Turbo Snail','Boxing Robot','Dancing Cactus','Alien Saucer']
function morph(g,i){
 const part=(...args)=>B(g,...args),oval=(...args)=>O(g,...args)
 const colors=[0x7987a2,0xab572b,0xeb9947,0x292439,pink,0x41394c,white,0x99613d,0xffbb45,jade,white,0xc2845f,blue,0xce7333,gold,red,0x8a6bca,0xcf8847,indigo,pink,white,gold,0x44384c,white,indigo,blue,white,violet]
 const c=colors[i],feet=g.feet=[],tails=g.tails=[],ds=[-1,1]
 function eyes(x,y,z,w){for(let d of ds){B(g,x+d*w,y,z,.18,.24,.11,dark,.04);B(g,x+d*w+.03,y+.06,z+.06,.065,.065,.025,white)}}
 function legs(w,d,h,n=2){for(let s of ds)for(let j=0;j<n;j++){
  let a=G(g,w*s,h,(j*2-n+1)*d);feet.push(a);B(a,0,-h*.43,0,.32,h,.37,i===14?pink:c);B(a,0,-h+.14,.1,.4,.27,.57,i===14?red:dark)
 }}
 if(i<10||i>=20){
  const long=i===1,high=i===8,bug=i===27,bodyZ=long?2.15:1.13
  oval(0,1.29,0,1.14,.91,bodyZ,c);legs(.64,bodyZ*.6,.85)
  if(high){part(0,2.8,.2,.72,3.6,.85,c);for(let k=0;k<4;k++)part(.17*si(k*3),1.55+k*.72,.64,.37,.39,.04,wood)}
  let h=high?4.72:i===6?3.2:2.12
  if(i===6)part(0,2.17,.53,.62,2,.67,white)
  for(let k of (i===22?[-1,0,1]:[0])){
   const x=k*1.27,z=bodyZ*.83,y=h-.33*Math.abs(k)
   part(x,y,z,1.56,1.35,1.34,c,.32)
   eyes(x,y+.09,z+.67,.37)
   part(x,y-.26,z+.84,i===9?1.21:.86,.46,.55,[6,21,26].includes(i)?gold:[3,22].includes(i)?0x786077:white,.15)
   if(![6,21,26].includes(i))part(x,y-.1,z+1.12,.31,.19,.13,dark)
   for(let d of ds){
    if([1,7].includes(i))oval(x+.76*d,y-.16,z,.3,.69,.32,wood)
    else if(i===4){oval(x+.4*d,y+1.34,z,.27,1.13,.24,pink).rotation.z=-d*.2;oval(x+.4*d,y+1.34,z+.19,.15,.82,.1,white).rotation.z=-d*.2}
    else if(![6,21,26].includes(i))cone(g,x+d*.51,y+.76,z,.34,.86,i===8?wood:c).rotation.z=-d*.28
    if(i===3){part(x+d*.4,y+.13,z+.78,.72,.49,.16,ink);part(x+d*.4,y+.27,z+.88,.36,.05,.04,blue)}
    if(i===5){part(d*.77,1.27,1,.39,1.5,.46,dark);part(d*.42,1.34,1.03,.28,.83,.18,white).rotation.z=-d*.35}
   }
  }
  if(i===5)part(0,1.38,1.2,.27,.69,.1,red)
  if(i===2)oval(0,.99,1.02,.67,.6,.4,white)
  if(i===23)cone(g,0,3.33,1.19,.23,1.36,gold)
  if(i===26)ring(g,0,3.33,1,.88,gold,true)
  if([21,24,25,26,27].includes(i)){let a=G(g,0,.42,0);a.scale.setScalar(1.91);g.flap=wings(a,i===21?red:i===26?gold:c,i===26?3:1)}
  if(i===25||i===9)for(let j=0;j<6;j++)gem(g,0,2-j*.14,-j*.43,.3,.62-j*.045,i===25?white:jade)
  if(bug)ring(g,0,1.86,0,2.45,blue,true)
  if([0,1,2,3,4,20,21,24].includes(i))for(let j=0;j<(i===20?9:1);j++){
   const a=G(g,0,1,-bodyZ*.73);tails.push(a);a.rotation.z=i===20?(j-4)*.38:.43
   const l=i===20?2.77:1.36
   O(a,0,l*.5,0,.33,l*.57,.44,i===20?pink:c);gem(a,0,l,0,.33,.57,white)
  }
  if(i===7)oval(0,2.98,1,.34,.3,.31,0xff9000)
  return
 }
 legs(.65,0,.81,1)
 if(i===10){part(0,2,-.61,2,2.7,.64,white);oval(0,1.1,.43,1.14,.73,1.29,white);oval(0,1.72,.57,.85,.14,.96,blue);part(0,3.41,-.62,2.17,.15,.72,blue);eyes(0,2.66,-.26,.43)}
 if(i===11){part(0,1.81,0,2,2.54,1.64,c,.2);part(0,3.12,0,2.24,.25,1.92,white);part(.24,3.67,0,.28,1.34,.3,pink).rotation.z=-.3;for(let j=0;j<9;j++)oval((j%5-2)*.37,.91+Math.floor(j/5)*.37,.83,.17,.17,.17,dark);eyes(0,2.33,.86,.46)}
 if(i===12){part(0,2.45,0,2.21,3.66,1.8,c,.19);part(0,2.87,0,2.22,.12,1.86,dark);part(.8,1.97,.92,.14,1.13,.17,white);eyes(0,3.62,.92,.42)}
 if(i===13||i===17){oval(0,1.76,0,1.34,1.28,1,c);for(let d of ds){if(i===13){oval(d*1.2,1.17,.67,.51,.88,.61,wood);part(d*1.3,1.96,.7,.31,.83,.31,white)}}eyes(0,2,1,.43);const a=G(g,0,.56,-.45);a.scale.setScalar(2);g.flap=wings(a,white)}
 if(i===14){for(let k=-4;k<=4;k++)oval(k*.39,1.3+.12*k*k,0,.55,.62,.55,Math.abs(k)===4?wood:gold);eyes(0,1.42,.56,.42)}
 if(i===15){part(0,1.25,0,3,1.26,1.9,white,.32);part(0,2,0,3.56,.56,2.14,0xff795d,.22);for(let j=-2;j<=2;j++)part(.65*j,2.3,0,.18,.05,2,white).rotation.y=.36;eyes(0,1.29,.97,.52)}
 if(i===16){part(0,1,0,3.6,.53,2.24,wood);part(0,1.36,0,3.48,.48,2.17,white);part(.63,1.7,0,2.23,.4,2.29,violet);oval(-1,1.76,0,.6,.26,.9,pink);eyes(.63,1.69,1.16,.45)}
 if(i===18){part(0,1.31,0,2.1,.5,1.8,blue);part(0,2.37,-.7,2.1,2.42,.41,blue);for(let d of ds)part(1.08*d,1.64,0,.28,.71,1.78,dark);eyes(0,2.73,-.48,.38)}
 if(i===19){part(0,2,0,2.44,2.6,1.12,pink,.27);for(let d of ds){part(.82*d,2,.57,.21,2.52,.12,gold);part(.48*d,3.8,0,.13,1.4,.18,white)}part(0,4.5,0,1.21,.23,.36,dark);eyes(0,2.29,.62,.42)}
}
function wildGene(g,i){
 const skin=0xffc896,steel=0x91aac8,leaf=0x39bf79,orange=0xff823d,D=[-1,1],bits=[]
 const block=(...args)=>B(g,...args),ball=(...args)=>O(g,...args)
 function eyes(y,z,w=.4){
  for(let s of D){ball(s*w,y,z,.24,.29,.14,white);ball(s*w,y,z+.11,.12,.17,.07,dark);ball(s*w-.04,y+.07,z+.17,.04,.05,.03,white)}
 }
 function pair(y,w,fn){for(let s of D){let h=G(g,w*s,y,0);bits.push(h);fn(h,s)}}
 let tick=()=>{}
 if(i<=10){
  const baby=i===10,elder=i===9,c=baby?blue:elder?0x60579e:0x906142,y=baby?1.98:2.8
  pair(.64,.37,(h,s)=>{B(h,0,-.19,0,.51,.59,.62,baby?skin:indigo);B(h,0,-.49,.12,.63,.29,.93,baby?pink:wood)})
  block(0,baby?.92:1.42,0,1.54,baby?.84:1.64,1.18,c,.18)
  ball(0,y,0,baby?1.4:1.12,baby?1.21:1.08,1.01,skin);eyes(y,1)
  for(let s of D)ball(s*.72,y-.28,.77,.22,.13,.13,0xff947d)
  if(baby){
   ball(0,.66,.23,.91,.46,.73,white);ring(g,0,y+1.34,0,.24,gold)
   ball(0,y-.48,1.04,.43,.32,.15,pink);ring(g,0,y-.62,1.24,.22,blue)
   pair(.98,1,(h,s)=>{O(h,0,0,.6,.31,.33,.49,skin);if(s>0){B(h,.38,.3,.6,.14,1,.14,gold);O(h,.38,.93,.6,.43,.43,.43,red)}})
  }else{
   for(let s of D)block(.94*s,1.42,0,.42,1.14,.67,c)
   if(elder){
    for(let j=-3;j<=3;j++)ball(.31*j,y+.93-.06*j*j,0,.44,.55,.79,white)
    for(let s of D){ring(g,s*.42,y,1.18,.4,dark);ball(s*.27,y-.43,1,.36,.14,.2,white)}
    block(0,y,1.2,.23,.07,.1,dark);block(1.32,1,.53,.17,2,.17,wood);ball(1.25,2,.53,.35,.19,.19,gold)
   }else{
    block(0,y+.73,0,2.77,.21,2.35,wood);block(0,y+1,0,1.89,.64,1.59,leaf,.16)
    block(.36,1.34,.62,.49,.58,.1,orange).rotation.z=.22
    block(-1.34,2,-.45,.17,4.26,.17,wood).rotation.z=.14;ball(-1.85,3.51,-.5,.81,.85,.75,red)
    ball(.83,1.24,1.04,.78,.38,.62,steel);ball(.83,1.52,1.04,.65,.07,.55,dark);gem(g,.83,1.69,1.05,.2,.27,gold)
   }
  }
  tick=t=>bits.forEach((h,j)=>h.rotation.x=.44*si(t*(elder?3:7)+j*pi))
 }else if(i===11){
  for(let j=0;j<14;j++){let r=.69-j*.035;bits.push(ball(0,r,-j*.38,r,r,r,j%3?leaf:gold))}
  ball(0,1.65,0,.67,1.48,.64,leaf);ball(0,2.2,-.31,1.25,1.33,.43,jade)
  ball(0,2.93,.42,1.07,.81,.87,leaf);eyes(3,1.2)
  for(let s of D)block(s*.14,2.51,1.65,.09,.09,1,pink).rotation.y=s*.23
  tick=t=>bits.forEach((o,j)=>o.position.x=.85*si(t*4-j*.63)*j/13)
 }else if(i===12){
  ball(0,2,0,1.51,1.61,1.35,violet);eyes(2.26,1.28,.54);ring(g,0,1.63,1.35,.3,pink)
  for(let j=0;j<8;j++){let h=G(g,0,.9,0);h.rotation.y=j*pi/4;let a=G(h,.83,0,0);bits.push(a);O(a,.66,0,0,1,.44,.4,pink);O(a,1.53,.25,0,.38,.54,.34,violet)}
  tick=t=>bits.forEach((a,j)=>a.rotation.z=.43*si(t*5+j))
 }else if(i===13){
  ball(0,1.15,0,1.68,.88,1,red);eyes(2.04,.48,.64)
  pair(1.55,1.86,(h,s)=>{O(h,0,0,0,.63,.68,.53,orange);for(let d of D)cone(h,d*.34,.68,0,.34,1,red).rotation.z=-d*.32
   for(let j=0;j<3;j++)B(g,s*(1.12+j*.41),.53,.68-j*.6,.23,1.37,.28,red).rotation.z=.62*s})
  tick=t=>bits.forEach((o,j)=>o.rotation.z=.55*si(t*6+j*pi))
 }else if(i===14){
  ball(0,.51,0,1,.51,1.95,jade);ball(0,1.75,-.43,1.47,1.48,1.32,orange)
  for(let s of D){for(let j=0;j<15;j++)ball(s*1.39,1.78+j*.057*si(j*.58),-.43+j*.057*co(j*.58),.15,.16,.16,gold)
   block(s*.44,1.68,1.45,.12,1.55,.15,leaf)}
  ball(0,1.13,1.42,.88,.76,.61,jade);eyes(2.51,1.53,.44);tick=t=>g.scale.z=1+.13*si(t*4)
 }else if(i===15){
  block(0,1.56,0,1.98,1.84,1.2,steel,.16);block(0,3,0,2.35,1.43,1.6,dark,.18);block(0,3,.83,1.97,.41,.12,blue)
  block(0,3.99,0,.14,.65,.14,white);ball(0,4.4,0,.29,.29,.29,red)
  pair(2.04,1.52,h=>{B(h,0,-.44,0,.74,1.4,.9,indigo);B(h,0,-1.17,0,.99,.71,1.12,orange)})
  for(let s of D)block(s*.59,.39,0,.96,.76,1.53,dark)
  tick=t=>bits.forEach((h,j)=>h.rotation.x=-1.1+si(t*4+j*pi))
 }else if(i===16){
  block(0,.52,0,1.86,1,1.53,orange,.15);ball(0,2.3,0,.91,2,.85,leaf);eyes(2.85,.78)
  pair(1.71,.54,(h,s)=>{B(h,.54*s,0,0,1.3,.51,.54,leaf);O(h,s*1.13,.56,0,.36,.98,.39,leaf)})
  for(let j=0;j<6;j++)ball(.35*si(j*pi/3),4.2+.35*co(j*pi/3),0,.27,.26,.25,pink)
  tick=t=>bits.forEach((h,j)=>h.rotation.z=.47*si(t*5+j))
 }else{
  ball(0,2.3,0,1.23,1.38,1.22,jade);eyes(2.64,1.13,.51);ball(0,1.63,0,2.46,.61,2.46,steel)
  let h=G(g,0,1.62,0);for(let j=0;j<12;j++)O(h,2.36*si(j*pi/6),0,2.36*co(j*pi/6),.22,.22,.22,pal[j%6])
  cone(g,0,.69,0,.87,1.56,blue);tick=t=>h.rotation.y=t*3
 }
 g.animate=t=>{g.position.y=(i===17?.43:.13)*Math.abs(si(t*3));g.rotation.z=.055*si(t*4);tick(t)}
}
function mutation(g,a,i){
 if(i>=8)return wildGene(g,i)
 const body=a.body.clone();body.visible=true;body.position.set(0,0,0);body.rotation.set(0,0,0);body.scale.setScalar(1.55);g.add(body)
 if(i===0||i===5){
  body.children.slice().forEach((o,j)=>{if(j<6)o.visible=i!==5;else{o.scale.multiplyScalar(2.46);o.position.y=(o.position.y-1.55)*2.46+(i===5?1.32:2.62)}})
  if(i===5)body.visible=false
  if(i===5){let h=G(g,0,0,0);face(h,white);h.scale.setScalar(3.4);B(h,0,1.17,0,1.22,.33,1,wood)}
 }
 if(i===1){body.position.y=2;for(let d of [-1,1])B(g,d*.32,1.3,0,.43,2.6,.5,indigo)}
 if(i===2)for(let j of [2,3]){body.children[j].scale.y=3.6;body.children[j].rotation.x=-.4}
 if(i===3){body.scale.z=.12;body.scale.x=3}
 if(i===4)for(let d of [-1,1])O(g,1.27*d,1.6,0,.81,.82,.68,red)
 if(i===6)for(let j=0;j<8;j++){let h=G(g,0,1.2,0);h.rotation.y=tau*j/8;B(h,1,0,0,2,.22,.24,violet);B(h,2,-.55,0,.24,1.55,.24,dark).rotation.z=.34}
 if(i===7){body.position.y=2;for(let j=0;j<7;j++)ring(g,0,.26+j*.3,0,.79,pal[j],true)}
}
function prize(g,i){
 const k=Math.floor(i/2),c=[gold,blue,red,0x9dfaff,violet,white,pink,jade,white,dark,blue,red,gold,violet,pink,gold,blue,jade,pink,violet,red,gold,blue,jade][i]
 if(k===0||i===18){const h=G(g,0,.18,-.56);h.scale.setScalar(2.3);wings(h,c,3)}
 if(k===1||k===8){ring(g,0,3.23,0,1.04,c,true);for(let d of [-1,1])for(let j=0;j<4;j++)gem(g,d*(.39+j*.24),3.6+(k===8?j*.51:0),0,.22,.56+j*.14,c).rotation.z=d*(k===8?-.56:.12)}
 if(k===2||k===6||i===19){for(let j=0;j<(i===12?6:2);j++)ring(g,0,2.36+j*.085,-.82,2.25+j*.16,i===12?pal[j]:c,k===2).rotation.z=j*.22;for(let j=0;j<7;j++)O(g,2.42*si(j*.9),2.42+2.42*co(j*.9),-.8,.22,.22,.22,i===5?white:pal[j])}
 if(k===3){B(g,0,1.6,-.9,3.1,3,.22,c);for(let j=-3;j<=3;j++)B(g,j*.42,1.6,-.75,.32,2.84,.13,i===6?pal[j+3]:white)}
 if(k===4)for(let d of [-1,1]){cone(g,1*d,3.94,0,.6,i===8?2.8:1.46,c).rotation.z=-d*.37;gem(g,d,3.89,.23,.27,.84,pink)}
 if(k===5||i===20)for(let j=-4;j<=4;j++){let h=G(g,0,.67,-.89);h.rotation.z=.41*j;O(h,0,2.1,0,.4,2.12,.36,c);gem(h,0,4,0,.34,.54,i===10?jade:gold)}
 if(k===7||i===21)for(let j=0;j<7;j++){let h=G(g,2.6*si(j*.9),2.7+1.62*co(j*.9),.5*si(j));if(i===14){O(h,-.17,0,0,.26,.28,.22,c);O(h,.17,0,0,.26,.28,.22,c);gem(h,0,-.2,0,.4,.36,c)}else if(i===21){B(h,0,0,0,.6,.8,.6,red);B(h,0,-.52,0,.12,.47,.12,c)}else gem(h,0,0,0,.38,.65,c)}
 if(i===16)for(let d of [-1,1])for(let j=0;j<3;j++)B(g,d*(1.94+j*.24),1+j,.1,.44,1.53,.32,c).rotation.z=j%2?.55:-.55
 if(k===11)for(let j=0;j<10;j++)gem(g,si(j*.54),1+.47*si(j),-1-j*.48,.63-j*.043,1-j*.063,i===22?pal[j%7]:c)
}

function sceneArt(){
 built=true
 B(root,-204,-.7,112,272,1.3,66,0x242047)
 for(let j=0;j<15;j++){
  let x=-55-j,y=deckY(x,118.5)
  B(root,x,y-.44,118.5,.93,.75,6.2,j%2?0x6857a2:0x8273ba)
  for(let d of [-1,1]){B(root,x,y,118.5+d*3,.98,.25,.3,gold);if(j%3===1)gem(root,x,y+.88,118.5+d*3,.54,1.24,j%2?blue:pink)}
 }
 const arch=ring(root,-69,3,118.5,6.2,gold);arch.rotation.y=.9
 for(let d of [-1,1]){let st=G(root,-71,.32,118.5+d*5.4);st.scale.setScalar(2.8);creature(st,9)}
 starfield(G(root,-64,1,118.5),70,12,8)
 const moon=O(root,-259,14,94,7,7,3,gold);O(root,-256,15,96,5.9,5.9,3,dark)
 const dust=starfield(G(root,-176,.7,135),660,180,17)
 loop.push((t,e)=>{moon.scale.setScalar(e?9:7);dust.position.y=si(t);dust.material.size=e?.48:.18})
 for(let j=0;j<46;j++){
  let x=-336+(j*47%261),z=[83,112,142][j%3]
  let a=G(root,x,.1,z);a.scale.setScalar(1+j%4*.42)
  if(j%3){B(a,0,1,0,.45,2,.45,indigo);cone(a,0,2,0,1.56,3,0x156565);cone(a,0,3.3,0,1.13,2.6,0x268984);gem(a,0,4.65,0,.23,.47,blue)}
  else {gem(a,0,1,0,.69,1.84,pal[j%7]);ring(a,0,1,0,1.2,gold,true)}
 }
 for(let i=0;i<8;i++){
  let a=G(root,-91-i*24,6,87);cone(a,0,0,0,4,5,0x52467f).rotation.x=pi;O(a,0,2.5,0,4.1,.7,4,jade)
  gem(a,0,4.7,0,1.4,3,pal[i%7]);loop.push(t=>a.position.y=6+si(t+i))
 }
 for(const [id,[name,txt,x,z]] of Object.entries(S)){
  const g=models[id]=G(root,x,0,z-7);townModel(id,g)
  ring(g,0,.19,0,10.1,gold,true);O(g,0,0,0,10,.32,10,0x483870)
  if(id==='wk'){
   const witch=G(g,0,2,-2);creature(witch,10);witch.scale.setScalar(6);cone(g,0,4,-2,6,9,violet)
   O(g,0,3,4,5,3,4,dark);O(g,0,5,4,4.4,.85,3.5,jade);ring(g,0,5,4,4.6,gold,true)
   const stick=B(g,2,7,4,.46,7,.46,gold)
   loop.push(t=>{stick.position.x=2*si(t*3);stick.rotation.z=.52*si(t*3);witch.rotation.y=si(t)*.4})
   starfield(G(g,0,5,4),60,6,6)
  }else if(id==='wd'){
   const a=G(g,0,7,0);dragon(a,0);a.scale.setScalar(4)
   loop.push((t,e)=>{a.position.set(e?-45+si(t*.5)*38:0,8+2*si(t)+(e?14:0),0);a.flap.forEach((f,j)=>f.rotation.z=(j?1:-1)*(.5+si(t*3)*.56))})
  }else if(id==='we'){
   for(let j=-1;j<=1;j++){let x=j*5;B(g,x,1.2,0,4.8,2,5,indigo);ring(g,x,2.24,0,2.45,gold,true);const egg=O(g,x,5,0,2.2,3,2.2,pal[2*j+3]);loop.push(t=>egg.position.y=6+si(t*2+j));gem(g,x,10,0,.5,1,gold)}
   starfield(g,85,16,11)
  }else if(shop(id)){
   const i=+id[1],c=pal[i+1]
   B(g,0,3,0,15,6,9,indigo);B(g,0,3,4.6,13,4,.2,c);B(g,0,2.1,4.85,3,4,.3,dark)
   for(let j=-4;j<=4;j++)B(g,j*1.7,6,5,1.7,.65,3,j%2?white:c).rotation.x=.3
   if(i===0)vehicle(G(g,0,9,0),0).scale.setScalar(2.4)
   if(i===1)cone(g,0,10,0,6,9,violet)
   if(i===2)gem(g,0,10,0,3,5,blue)
   if(i===3){const a=G(g,0,7,0);creature(a,5);a.scale.setScalar(4)}
  }else if(id==="wp"||id==="wb"){
   for(let j=0;j<4;j++){let a=ring(g,0,id==='wb'?1+j*.52:7,j*.48,9-j*1.55,pal[j],id==='wb');if(id!=='wb')loop.push(t=>a.rotation.y=t*.64+j)}
   if(id==='wb'){const dummy=g.dummy=G(g,0,2,0);creature(dummy,6);dummy.scale.setScalar(3)}
  }
 }
 embellish();atmosphere()
 petPark()
}


function vehicle(parent,i){
 const g=G(parent,0,0,0),c=[gold,blue,pink,red,white,jade,pink,violet,white,gold][i]
 if(i<5){B(g,0,0,0,4.7,.16,.19,c);for(let j=-2;j<=2;j++)B(g,-2,-.05,j*.17,1.22,.32,.16,i===2?pal[j+2]:j%2?gold:c).rotation.y=.15*j}
 if(i===5){B(g,0,0,0,2,.68,1,jade);B(g,1.3,.44,0,.18,1.5,.18,white).rotation.z=-.6;B(g,-1.3,0,0,1,.3,1.64,dark)}
 if(i===6||i===8){B(g,0,0,0,3.2,.6,1.6,c,.27);B(g,0,.55,-.74,3.2,1.4,.26,c);for(let d of [-1,1])B(g,d*1.48,.4,0,.34,1,1.6,c);if(i===8)O(g,0,.35,0,1.38,.18,.65,blue)}
 if(i===7)for(let d=-4;d<=4;d++)B(g,d*.47,Math.abs(d)**2*.03,0,.48,.17,2,d%3?c:gold)
 if(i===9)for(let d=-4;d<=4;d++)O(g,d*.42,d*d*.069,0,.44,.42,.54,Math.abs(d)===4?dark:c)
 for(let d=0;d<7;d++)gem(g,-2.3-d*.41,.16*si(d),.37*co(d),.1,.19,pal[i===2?d:5])
 return g
}
function dressMagic(g,slot,i){
 const c=pal[(i+2)%7]
 if(slot===1){
  if(i===0){cone(g,0,3.9,0,.94,1.65,indigo);B(g,0,3.18,0,2.36,.15,2.3,violet)}
  else if(i===6)for(let j=0;j<6;j++)gem(g,.63*si(j),3.35,.63*co(j),.23,.56,blue)
  else if(i===8)for(let d of [-1,1])B(g,d*.29,.39,.15,.54,.72,.83,indigo)
  else{B(g,0,1,-.58,1.6,2,.2,i===5?gold:c);if(i!==2)cone(g,0,.93,0,i===3?1.18:.87,1.9,i===4?dark:i===5?gold:c);gem(g,0,1.58,.49,.16,.21,gold)}
 }else if(slot===2){
  B(g,.9,1.65,.49,.1,2,.1,gold).rotation.z=-.26
  if(i===4)O(g,1.2,2.8,.49,.5,.5,.18,pink)
  else if(i===5)ring(g,1.2,2.8,.49,.39,gold)
  else gem(g,1.2,2.8,.49,.32,.63,[blue,red,pink,gold,white,white,jade,gold][i])
  starfield(G(g,1.2,2.56,.5),12,1,1)
 }else if(slot===3){
  if(i===0||i===6){const a=G(g,0,1,-.58);a.scale.setScalar(1.5);wings(a,i?pink:blue,2)}
  else if(i===4||i===5)creature(G(g,-2,1,0),i===4?7:5)
  else{ring(g,0,i===3?.1:3.8,0,1.14,i===9?gold:c,true);for(let j=0;j<8;j++)gem(g,si(j*pi/4),i===3?.24:3.96,co(j*pi/4),.14,i===1?.49:.23,gold)}
 }
}
const button=(el,label,fn)=>{const b=actionButton(el,label,fn);b.className='chip';return b}
function panel(title){openPanel();add(content,'small','THE WITCHING WORLD   ✦   Where Magic Has No Limits.');add(content,'h2',title)}
function focus(id){dialog.close();$('office').scrollIntoView();const [,,x,z]=S[id];travel(x,(id==='wc'?9:5)-z*.6,mobile()?Math.max(32,aspect*22):id==='wc'?83:62,true)}
function atlas(){
 panel('The Witching World');add(content,'p','Up to two permanent companions. Visit the Creature Hatchery to choose an egg.')
 button(content,'Cross the bridge',()=>{dialog.close();$('office').scrollIntoView();travel(-63,-67,36,true)})
 button(content,'Overview',()=>{dialog.close();travel(-204,-65,272,true)})
 button(content,sound?'Sound on':'Sound off',()=>{sound=!sound;if(sound){ctx??=new AudioContext();ctx.resume();chime()}atlas()})
 for(const [id,[title]] of Object.entries(S))button(content,title,()=>id==='we'&&mineActor()?play(id):focus(id))
}
$('witchGate').onclick=atlas
const compass=actionButton(view,'✦ Witching World',atlas);compass.className='jpTitle witchAtlas';compass.hidden=true
const hour=actionButton(view,'',async()=>{if(nowLive()%900000>=60000)return;if(await command('hour'))club.toast('Witching Hour Halo · Backpack')});hour.className='jpTitle witchHour';hour.hidden=true
function chime(){
 if(!sound)return;ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()
 for(let i=0;i<4;i++){const t=ctx.currentTime+i*.13,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=[392,494,587,784][i];g.gain.setValueAtTime(.046,t);g.gain.exponentialRampToValueAtTime(.0001,t+.55);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.6)}
}

function petTools(p,a,petSlot){
 const care=async(item,hat)=>{if(await command('petCare','',{item,hat,petSlot})){dialog.close();window.locatePerson(mineActor());club.toast((a.name||pets[a.type])+' · '+['Snack time!','♥','Dance!','Zzz','New look','Giant ride','Home','Restored','Evolved'][item])}}
 ;['Feed','Pet ♥','Dance','Nap','Dress up','Giant ride','Pet house','Stop'].forEach((n,i)=>button(p,n,()=>i===4?choose('Dress up',['Bare','Crown','Wizard hat','Blossom'],h=>care(i,h)):care(i)))
 if(a.evolved)add(p,'p','✦ Evolved')
 else if(a.at+86400000<=nowLive())button(p,'Evolve ✦',()=>care(8))
 else add(p,'p','Evolution opens 24 hours after hatching.')
}
function reveal(s){
 panel('✦ '+goods[4][s.i]);add(content,'p','Saved to Backpack · Magic Collection. Next spin at midnight in Bangkok.')
 button(content,'Wear now',async()=>{if(await command('equipMagic','w4',{slot:4,item:s.i}))dialog.close()})
 button(content,'Close',()=>dialog.close())
}
const bar=add(view,'div','','magicTools')
bar.style.cssText='position:absolute;top:99px;right:6px;z-index:19;max-width:62%;text-align:right;pointer-events:auto'
const pattern=button(bar,'Formation',()=>choose('Mini Me',['Follow','Circle','Dance','Sit','Army'],item=>command('cloneMode','',{item})))
const restore=button(bar,'Restore',()=>state.fx[myUid()]?.end>nowLive()?command('restoreW',''):command('petCare','',{item:7,petSlot:ridingSlot(myUid())}))
function ridingSlot(uid){const act=state.secondPets?.[uid]?.act;return act?.i===5&&act.end>nowLive()?1:0}
function updateTools(now){
 let uid=myUid(),f=state.fx[uid],r=(ridingSlot(uid)?state.secondPets:state.pets)[uid]?.act
 if(!uid||mineActor()?.liveRoom){bar.hidden=true;return}
 let x=f?.end>now?f:r?.i===5&&r.end>now?r:null
 bar.hidden=!x;if(!x)return
 bar.style.top=hour.hidden?'99px':'150px'
 pattern.hidden=x.kind!=='wcl'
 let label=(x.kind==='wk'?witchCfg.forms[x.type]:x.kind==='wg'?genes[x.type]:x.kind==='wcl'?'Mini Me':'Dismount')+' · '+Math.ceil((x.end-now)/1000)+'s × Restore'
 if(restore.textContent!==label)restore.textContent=label
}
function petStyle(f,pet,t,pos,carry){
 const act=pet.act?.end>nowLive()?pet.act.i:-1
 const sig=[pet.hat,pet.evolved,act].join('/')
 if(f.look!==sig){
  f.look=sig;f.acc?.removeFromParent();let g=f.acc=G(f,0,0,0)
  if(pet.hat===1)for(let j=-1;j<=1;j++)cone(g,j*.4,1.56,0,.36,1,gold)
  if(pet.hat===2){B(g,0,1.3,0,2,.15,1.6,indigo);cone(g,0,1.95,0,.88,1.54,violet)}
  if(pet.hat===3)for(let j=0;j<6;j++)O(g,.4+.35*si(j*pi/3),1.62+.35*co(j*pi/3),.5,.27,.27,.24,pink)
  if(pet.evolved)wings(g,gold,1.35)
  if(act===0){O(g,0,.25,1.2,.5,.5,.5,red);gem(g,0,.83,1.2,.12,.27,jade)}
  if(act===1){for(let d of [-1,1])O(g,d*.25,2.4,0,.34,.34,.28,pink);cone(g,0,2.04,0,.54,.8,pink).rotation.z=pi}
  if(act===3)neon(g,0,2,.4,2,.9,['Zzz'],'#221942','#fffaff')
 }
 f.scale.setScalar(carry?2.72:pet.evolved?1.18:.91)
 if(carry)f.position.set(pos.x,pos.y-3,pos.z+.2)
 if(act===2){f.rotation.y=t*6;f.position.y+=.31*Math.abs(si(t*6))}
 if(act===3)f.rotation.z=1.46
 if(f.acc)f.acc.position.y=act===0?.45*si(t*6):act===1?.28*si(t*3):0
}
function copies(m,b,fx,t,pos){
 if(!m.minis){m.path=[];m.minis=Array.from({length:fx.type},()=>{let c=b.clone();c.visible=true;c.scale.setScalar(.8);m.group.add(c);return c})}
 let path=m.path
 if(!path.length||path[0].distanceTo(pos)>.45){path.unshift(pos.clone());path.length=Math.min(path.length,48)}
 m.minis.forEach((c,i)=>{
  let v=t*.84+tau*i/fx.type,d=(i+1)*1.65,h=.2*si(t*6+i)
  let p=path[Math.min(path.length-1,i*3+3)]
  c.position.set(0,h,d);c.rotation.set(0,b.rotation.y,0)
  if(!fx.mode&&path.length>i*3+3)c.position.copy(p).sub(pos)
  if(fx.mode===1)c.position.set(4*si(v),h,4*co(v))
  if(fx.mode>=2)c.position.set((i%5-2)*1.7,fx.mode===2?Math.abs(si(t*6+i)):0,2+2*Math.floor(i/5))
  if(fx.mode===2)c.rotation.z=.6*si(t*5+i)
  if(fx.mode===3)for(let j of [0,1])c.children[j].rotation.x=-1.48
  if(fx.mode===4)c.position.z+=Math.abs(i%5-2)+h
 })
}

window.petInfo=(p,id,own)=>{
 for(const [petSlot,a] of [state.pets[id],state.secondPets?.[id]].entries()){
 if(!a?.at)continue
 add(p,'h3','✦ '+(a.name||pets[a.type]));add(p,'p',pets[a.type]+' · '+new Date(a.at).toLocaleDateString('en-GB',{timeZone:'Asia/Bangkok'}))
 if(own){petTools(p,a,petSlot);let input=add(p,'input');input.maxLength=24;input.placeholder='Companion name';input.value=a.name
 button(p,'Save pet name',async()=>{if(input.value.trim()&&await command('namePet','',{petSlot,name:input.value.trim()})){club.toast('Companion name saved');dialog.close()}})}
}
}
window.fitMagic=(b,{k,i})=>{const g=G(b,0,0,0);g.scale.setScalar(.64);if(k===0)vehicle(g,i).position.y=.9;else if(k===4)prize(g,i);else dressMagic(g,k,i)}
function shopPanel(slot,bag=false){
 panel(bag?'Magic Collection':S['w'+slot][0])
 button(content,'LEAVE',()=>dialog.close())
 const entries=[]
 goods.forEach((items,k)=>items.forEach((name,i)=>{
 const owned=()=>state.bag.includes(k+':'+i),worn=()=>state.gear[myUid()]?.[k]===i
 if(bag?!owned():k!==slot||k===3&&i>=8)return
 entries.push({item:{magic:true,k,i,name,slot:'Magic',id:'magic:'+k+':'+i},owned,worn,commit:async()=>{if(!await command('equipMagic','w'+k,{slot:k,item:worn()?-1:i}))throw Error('Could not update magic gear.')}})
 }))
 window.fitShop(content,entries)
}
window.witchBag=p=>{window.petInfo(p,myUid(),true);button(p,'✦ Magic Collection · '+state.bag.length,()=>shopPanel(0,true))}
window.showPet=()=>{if(!mineActor())return $('mine').click();play('we')}
window.witchBagPage=()=>{panel('Magic & Pet');window.witchBag(content);button(content,'Backpack',()=>club.backpack())}
window.magicInventory=()=>state.bag.map(key=>{const [k,i]=key.split(':').map(Number);return {magic:true,id:'magic:'+key,name:goods[k]?.[i],slot:'Magic',k,i,worn:state.gear[myUid()]?.[k]===i}}).filter(it=>it.name)
window.toggleMagic=it=>command('equipMagic','w'+it.k,{slot:it.k,item:it.worn?-1:it.i})
function companion(){panel('My Magical Companions')
 if(!state.secondPets?.[myUid()])button(content,'HATCH MY SECOND PET',()=>eggs(1)).classList.add('primary')
 else add(content,'p','2 / 2 companions · Both are yours for life.')
 window.petInfo(content,myUid(),true);button(content,'LEAVE HATCHERY',()=>dialog.close())}
function eggs(petSlot){
 window.deferLetter?.()
 panel('Choose your '+(petSlot?'second':'first')+' egg')
 add(content,'p','Each egg gives you one permanent companion. Choose carefully — no re-rolls.')
 const tray=add(content,'div','','eggTray')
 ;['Rose Quartz','Jade','Sunstone'].forEach((label,item)=>{
  const b=button(tray,label,async()=>{
   if(busy)return
   const a=mineActor()
   if(!a)return club.toast('Open your personal link to hatch.')
   if(a.liveRoom){if(!confirm('Leave your current activity?'))return;if(!await command('leave',a.liveRoom))return}
   dialog.close();window.deferLetter?.();await play('we',{item,petSlot})
  })
  b.style.setProperty('--egg',['#ff86c0','#40cfac','#ffb535'][item])
 })
 button(content,'Cancel',()=>dialog.close())
}
function choose(title,list,fn){panel(title);list.forEach((v,i)=>button(content,v,()=>{dialog.close();fn(i)}));button(content,'Cancel',()=>dialog.close())}
async function play(id,d){
 const a=mineActor();if(!a)return club.toast('Use your personal link to play')
 if(busy)return club.toast('Finishing your last action…')
 if(id==='we'&&!d)return state.pets[myUid()]?companion():eggs(0)
 if(!d){
  if(sound){ctx??=new AudioContext();ctx.resume()}
  if(a.liveRoom){if(!confirm('Leave your current game?'))return;if(!await command('leave',a.liveRoom))return}
  if(shop(id)){const [,,x,z]=S[id];if(await command('jump','',{x,z:z+2}))shopPanel(+id[1]);return}
  if(id==='wt'&&state.spin?.day===Math.floor((nowLive()+25200000)/86400000))return reveal(state.spin)

  if(id==='wd')return choose('Choose a dragon',dragons,item=>play(id,{item}))
  if(id==='wb'&&!confirm('Join the arena? Other participants can cast temporary spells on you until you leave.'))return
  if(id==='wk'){
   panel('Choose three ingredients');const recipe=new Set()
   for(const [i,n] of ['Dragon Tears','Moon Dust','Frog Slime','Rainbow Mushrooms','Ghost Candy','Golden Feathers','Monster Hair','Crystal Powder'].entries()){
    const b=button(content,n,()=>{if(recipe.has(i))recipe.delete(i);else if(recipe.size<3)recipe.add(i);b.textContent=(recipe.has(i)?'✓ ':'')+n;if(recipe.size===3){dialog.close();play(id,{recipe:[...recipe]})}})
   }
   button(content,'Cancel',()=>dialog.close());return
  }
 }
 busy=true
 try{if(await command('play',id,d||{consent:id==='wb'})){if(id==='wt'){chime();const s=state.spin;setTimeout(()=>{if(s&&!dialog.open)reveal(s)},3050);return}
 if(id==='we'){
 window.eggRevealUntil=performance.now()+8000
 const owner=myUid(),stamp=(d.petSlot?state.secondPets:state.pets)?.[owner]?.at
 setTimeout(()=>{if(myUid()===owner&&stamp&&Math.abs(a.root.position.x-S.we[2])<12&&Math.abs(a.root.position.z-S.we[3])<12&&!dialog.open&&(!a.liveRoom||a.liveRoom==='we')&&(d.petSlot?state.secondPets:state.pets)?.[owner]?.at===stamp)companion()},7200)
 }
 if(id==='wp')club.toast('Welcome · '+state.destination)
 stopCamera();tracking=a;following=true;zoom=68/(mobile()?24:46);trackCamera(1);move();try{chime()}catch{}}}finally{busy=false}
}
window.witchSite=id=>S[id]
let expiration
window.witchSync=data=>{
 if(!data.magic)return
 state=data.magic
 clearTimeout(expiration)
 const soon=Object.values(state.fx).map(f=>f.end).filter(t=>t>data.now)
 if(soon.length)expiration=setTimeout(()=>{render(0);window.pullWorld()},Math.max(0,Math.min(...soon)-nowLive()+50))
}
for(const [id,[title,txt,x,z]] of Object.entries(S)){
 if(!shop(id)){
  classic[id]={id,title,classic:true,players:[],cap:12};fronts[id]=[x,z+3]
  for(let i=0;i<12;i++)stations.push({kind:id,ride:{g:G(root,x,0,z)},gate:{x,z},x,z,height:1})
 }
 const row=add(world,'div','','jpRow witchRow'),name=add(row,'span',title),go=actionButton(row,txt,()=>play(id)),tools=add(row,'div','','twTools'),exit=actionButton(row,'EXIT',()=>command('leave',id))
 row.hidden=true;row.dataset.magic=id;go.className='jpStart';exit.className='jpExit'
 const act=item=>command('interact',id,{item})

 if(id==='wb')actionButton(tools,'Cast spell',()=>choose(title,spells,act))
 if(id==='wd')for(let [i,n] of [[-1,'◀'],[0,'Boost'],[1,'▶']])actionButton(tools,n,()=>act(i))
 const pin=actionButton(world,title,()=>id==='we'&&mineActor()?play(id):focus(id));pin.className='jpRow witchPin';pin.hidden=true
 rows[id]={row,name,go,tools,exit,pin}
}
const nodes=[]
for(let x=-339;x<=-57;x+=1.5)for(let z=82.5;z<=144;z+=1.5){
 if(x>-69&&Math.abs(z-118.5)>1.5)continue
 const c={x,z,witch:true};cells.push(c);nodes.push(c);grid.set(key(x,z),c)
}
for(const c of [...nodes,...cells.filter(c=>c.x===-55.5&&Math.abs(c.z-118.5)<3)])c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean)
window.witchFrame=dt=>{
 const now=nowLive(),mine=mineActor()?.liveRoom,my=S[mine],show=vista.left< -54&&vista.right> -340&&vista.bottom< -43
 root.visible=show;compass.hidden=!show||cx> -54||cy> -43||!!my
 const period=now%900000,event=period<60000
 hour.hidden=compass.hidden||!event&&period<890000
 if(!hour.hidden)hour.textContent=event?'✦ THE WITCHING HOUR · JOIN':'Witching Hour · '+Math.ceil((900000-period)/1000)
 if((show||my||classic.ww.room||classic.wmc.room)&&!built)sceneArt()
 vehiclePose('ww',now);vehiclePose('wmc',now);updateTools(now)
 if(!show&&!my&&!live)return
 live=show||!!my
 if(show){
  if(!built)sceneArt()

  if(!reduced)time+=dt
  if(event&&lastChime!==Math.floor(now/900000)){chime();lastChime=Math.floor(now/900000)}
  loop.forEach(fn=>fn(time,event))
 }
 for(let [id,{row,name,go,tools,exit,pin}] of Object.entries(rows)){
  let [title,txt,x,z]=S[id],r=classic[id]?.room,on=mine===id,[u,v]=project(x,0,z+1)
  const own=mineActor()?.root.position
  if(!on&&own&&Math.abs(own.x-x)<6&&Math.abs(own.z-z)<8)v=id==='we'?22:v-Math.min(23,12500/view.clientHeight)
  row.hidden=!on&&(!show||u<0||u>100||v<0||v>100||68/zoom>(mobile()?56:158))
  pin.hidden=!row.hidden||!show||!!my||u<0||u>100||v<0||v>100||view.clientWidth*zoom/68<4.6
  const nearFind=u*view.clientWidth<18400
  if(!pin.hidden){pin.style.left='clamp(58px,'+u+'%,calc(100% - 58px))';pin.style.top='clamp(12px,'+v+'%,calc(100% - '+(nearFind?106:52)+'px))'}
  if(row.hidden)continue
  row.classList.toggle('jpActive',on);go.hidden=on;tools.hidden=exit.hidden=!on
  row.style.left=on?'50%':'clamp(95px,'+u+'%,calc(100% - 95px))'
  row.style.top=on?'auto':'clamp(20px,'+v+'%,calc(100% - '+(nearFind?150:112)+'px))'
  row.style.bottom=on?(mobile()?'63px':'15px'):'auto'
  if(id==='we'&&!state.pets[myUid()])go.textContent=txt
  const captured=id==='we'&&state.pets[myUid()]
  if(captured)go.textContent=state.secondPets?.[myUid()]?'MY COMPANIONS · 2/2':'MY PET · HATCH SECOND'
  let text=title+(r?' · '+r.seats.length+'/12':'')
  if(on&&r){let p=r.seats.find(s=>s.uid===myUid())
   if(p){let label=({wd:dragons,we:p.until-now<3500?pets:[]})[id]?.[p.type]
   text=(p.found?'Mansion Jewel · Backpack':label||title)+' · '+Math.max(0,Math.ceil((p.until-now)/1000))+'s'}
  }
  if(name.textContent!==text)name.textContent=text
 }
}

function battle(g,i){
 if(i===0){face(g,gold);B(g,0,.37,.63,.61,.2,.32,red);g.scale.setScalar(2)}
 if(i===1||i===3){const ball=O(g,0,1.5,0,2,2,2,pink);if(i===1)ball.material=mats.bubbleW??=new T.MeshStandardMaterial({color:blue,transparent:true,opacity:.42})}
 if(i===2)for(let j=0;j<7;j++)B(g,si(j*3)*2,j*.91,co(j),.8,.28,.27,gold,.12).rotation.z=j
 if(i===4)for(let j=0;j<7;j++)ring(g,0,j*.65,0,.5+j*.33,pal[j],true)
 if(i===6){const h=G(g,0,2,0);face(h,white);h.scale.setScalar(3)}
 if(i===8)vehicle(g,6)
}
function display(g,id,n,a,p){
 if(id==='wd'){const mount=g.mount=G(g,0,-1.1,2.45);dragon(mount,n);mount.scale.setScalar(1.95)}
 if(id==='we'){g.egg=G(g,0,0,1.3);g.egg.scale.setScalar(1.42);for(let d of [-1,1])O(g.egg,d*.42,1.4,0,.77,1.52,1,[pink,jade,gold][p.egg]);gem(g.egg,0,1.6,1,.15,.71,white);starfield(g,66,5,5)}
 if(id==='wb'){if(n>=0)battle(g,n);if(p.dummy?.until>nowLive())battle(G(g,3,0,0),p.dummy.i)}



}
function follower(a,pet,dt,hidden,slot=0){
 if(!pet)return
 const t=reduced?0:elapsed,i=pet.type,pos=a.root.position
 const key=slot?'twinFamiliar':'familiar';if(!a[key]){const f=a[key]=G(scene,pos.x,pos.y,pos.z);creature(f,i);f.scale.setScalar(.91);gem(f,0,1.82,0,.1,.22,petColors[i])}
 const f=a[key]
 f.visible=!hidden&&a.root.visible
 if(!f.visible)return
 const target=V(pos.x+(slot?-1:1)*Math.max(2.35,a.body.scale.x*1.32,2*(a.niuHeight||1)),pos.y+.8+.32*si(t*(2+i*.1)+i),pos.z+.41)
 const d=f.position.distanceTo(target)
 f.position.lerp(target,d>9||!dt?1:Math.min(1,dt*(4+d)))
 f.pulse?.(t);f.rotation.y=.37*si(t+i);f.rotation.z=.11*si(t*3+i)
 f.flap?.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.53+.51*si(t*6)))
}
window.witchPose=(a,dt)=>{
 const uid=club.uid(a),id=S[a.liveRoom]?a.liveRoom:'',p=classic[id]?.room?.seats.find(s=>s.uid===uid),pos=a.root.position,now=nowLive(),b=a.body
 const gear=state.gear[uid],first=state.pets[uid],second=state.secondPets?.[uid],ridden=ridingSlot(uid),pet=ridden?second:first,fx=state.fx[uid]
 const inside=pos.x<=-58&&pos.z>=81&&(!a.liveRoom||id),fly=!!p||inside
 if(!fly&&!pet&&!gear&&!a.witchData&&!fx)return
 const m=a.witchData??={}
 if(m.hidden){if(!a.jpSuit&&!a.twHide)b.visible=true;m.hidden=false}
 if(m.inverted&&!id){b.rotation.z=0;m.inverted=false}
 const t=p?Math.max(0,(now-p.at)/1000):0,u=p?clamp(t/S[id][4]):0,sec=reduced?0:elapsed
 let n=p?.type??0
 if(id==='wb')n=p.spell?.until>now?p.spell.i:-1
 const free=!a.liveRoom&&!a.play&&!a.seat,active=fx?.end>now&&free,carry=free&&pet?.act?.i===5&&pet.act.end>now,shape=active&&fx.kind!=='wcl'?fx.type:-1
 if(p){
  const [,,x,z]=S[id],i=p.slot,side=(i%4-1.5)*2,phase=si(pi*u),boost=p.boost&&now-p.boost<1800
  pos.set(x+(i===0?0:side),1.1+Math.floor(i/4)*.7,z-1+Math.floor(i/4)*2)
  b.rotation.set(0,0,0)
  if(id==='wd'){
   const v=u-.25*si(tau*u)/tau+(boost?.022*si(pi*(now-p.boost)/1800):0)
   const xyz=[x-103*(1-co(tau*v))*.5,2+phase*(22+si(t*.8)*4),z+16*si(pi*v)**2+si(tau*v)*11]
   pos.set(xyz[0]+(p.lane||0)*2+i%4*1.5,xyz[1]+(boost?3:0)+Math.floor(i/4)*2,xyz[2])
   b.rotation.z=.23*si(t*1.5)
  }
  if(id==='ww'||id==='wmc')townPose(a,id,p,pos,now)
  if(id==='wb'){pos.y+=n===3||n===8?Math.abs(si(t*4))*4:0;if(n===5)b.scale.multiplyScalar(.4);if(n===7)b.rotation.z=.45*si(t*8)}


  m.inverted=true
 }

 const flying=shape<0&&!carry&&fly&&!id
 if(flying&&!id){
  let level=clamp((-pos.x-56)/11)
  pos.y=deckY(pos.x,pos.z)+level*(3.5+.37*si(sec*2.6+a.i))
  for(let l of a.legs)l.rotation.x=-1.1
 }
 if(!flying&&m.wasFlying&&!a.liveRoom&&!a.seat){pos.y=deckY(pos.x,pos.z);for(let l of a.legs)l.rotation.x=0}
 if(carry)pos.y=deckY(pos.x,pos.z)+3.7+.16*si(sec*3)
 m.wasFlying=flying||carry
 const signature=[id,n,shape,flying,active,fx?.at,gear?.[4],p?.at,p?.tap,p?.dummy?.until>now,gear?.[0],gear?.[1],gear?.[2],gear?.[3]].join('/')
 if(m.sig!==signature){
  m.sig=signature
  for(let obj of [m.group?.set,m.group])if(obj){obj.traverse(o=>{if(o.isPoints){o.geometry.dispose();o.material.dispose()}});obj.removeFromParent()}
  m.group=G(a.root,0,0,0);m.broom=null;m.form=null;m.minis=null
  if(flying)m.broom=vehicle(m.group,gear?.[0]??0)
  if(p)display(m.group,id,n,a,p)
  if(shape>=0){m.form=G(m.group,0,0,0);if(fx.kind==='wk')morph(m.form,shape);else mutation(m.form,a,shape)}
  if(gear&&shape<0&&!(id==='wb'&&[0,3].includes(n)))for(let k=1;k<=4;k++)if(gear[k]!=null&&gear[k]>=0){if(k===4)prize(m.group,gear[k]);else dressMagic(m.group,k,gear[k])}
 }
 if(shape>=0||id==='wb'&&[0,3].includes(n)){b.visible=false;m.hidden=true}
 if(active&&fx.kind==='wcl')copies(m,b,fx,sec,pos)
 if(m.form){
  m.form.rotation.y=b.rotation.y
  m.form.flap?.forEach((o,i)=>o.rotation.z=(i<m.form.flap.length/2?-1:1)*(.5+.26*si(sec*5)-.53*(i%(m.form.flap.length/2))))
  m.form.feet?.forEach((o,i)=>o.rotation.x=.55*si(sec*7+i*pi))
  m.form.tails?.forEach((o,i)=>o.rotation.y=.23*si(sec*3+i))
  m.form.position.y=.53*Math.abs(si(sec*(2+shape*.25)));m.form.rotation.z=.17*si(sec*4);m.form.animate?.(sec)}
 if(m.broom){m.broom.position.y=.52+.12*si(sec*(2+(gear?.[0]||0)*.33));m.broom.rotation.z=.09*si(sec*3);m.broom.rotation.y=b.rotation.y;if(id==="wr")m.broom.scale.setScalar(1+Math.max(0,si(t*2))*.42)}
 m.group.set?.tick?.(t)
 if(m.group.mount)m.group.mount.flap.forEach((o,j)=>o.rotation.z=o.userData.side*(.51+si(t*(3+n*.35))*.48))
 if(m.group.finish){m.group.finish.visible=u>.91;m.group.finish.scale.setScalar(Math.max(.1,(u-.91)*22))}
 if(m.group.egg){let egg=m.group.egg;egg.visible=t<4;egg.rotation.z=.16*si(t*14);for(let j=0;j<2;j++)egg.children[j].position.x=(j?1:-1)*(.42+clamp(t-2.7)*2)}

 if(id==='wk'){a.arms[1].rotation.x=-Math.min(t,2.5);m.group.position.y=clamp(t/2)*.85}

 if(id==='we'&&m.group.egg) m.group.egg.position.y=4.3+.3*Math.sin(t*4)
 if(m.group.mount){m.group.mount.rotation.z=.11*si(t*(n+1));m.group.mount.position.y=-1.1+.21*si(t*3)}
 if(id==='wb'&&n===2)m.group.position.y=2-(t*5)%6
 if(id==='wb'&&n===4)m.group.rotation.y=t*8


 if(id==='we'&&t>=3.6&&!m.hatched){m.hatched=true;if(a===mineActor()){club.toast('Welcome · '+pets[n]);try{chime()}catch{}}}
 if(id!=='we')m.hatched=false
 for(let k=0;k<2;k++){
  const buddy=k?second:first
  if(!buddy)continue
  const hatching=id==='we'&&(p?.petSlot||0)===k
  follower(a,buddy,dt,!!a.liveRoom&&!southwest[a.liveRoom]&&(!p||hatching&&t<3.5),k)
  const f=k?a.twinFamiliar:a.familiar
  if(f.visible){
   petStyle(f,buddy,sec,pos,carry&&ridden===k)
   if(hatching){f.position.set(pos.x,pos.y+5.6,pos.z+1.6);f.scale.setScalar(.05+1.6*clamp((t-3.5)*1.6))}
  }
 }
}
}

$('witchGate').addEventListener('click',e=>{if(window.pickRail?.(-135,118))e.stopImmediatePropagation()},true)
