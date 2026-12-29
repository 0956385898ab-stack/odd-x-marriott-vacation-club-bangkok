import witchCfg from './witch.json'
{
const {sites:S,goods,pets}=witchCfg,root=group(scene,0,0,0),B=box,G=group,O=roundJP,pi=Math.PI,tau=2*pi,si=Math.sin,co=Math.cos
const gold=0xffce65,pink=0xff5da9,blue=0x56eafa,indigo=0x302451,violet=0x814cdc,white=0xfff1da,jade=0x34dcad,dark=0x181332,red=0xef554e,pal=[red,blue,violet,jade,pink,gold,white],petColors=[red,blue,pink,0xff9237,white,0xc589ff,jade,0xccedff,0x87ceff,0xcd9376,violet,red,gold,0xffc7db,0x7463ac,0xffed91]
const rooms=['Floating Staircase','Enchanted Library','Crystal Chamber','Mirror Room','Treasury','Witch Chamber','Upside Down'],potions=['Giant Frog','Walking Mushroom','Three Heads','Ghost','Flying Potato','Rainbow Chicken','Giant Cat','Tiny Witch','Floating Jelly','Six Wings'],dragons=['Fire','Ice','Rainbow','Thunder','Shadow','Golden'],realms=['Cloud Kingdom','Upside Down','Candy Kingdom','Miniature World','Giant World','Rainbow Dimension','Mystery Form'],spells=['Duck','Bubble','Banana Rain','Ball','Tornado','Tiny','Big Head','Dance','Flying Chair'],books=['Triplicate','Six Wings','Thundercloud','Sofa','Vacuum','Rainbow','Big Head','Crystal','Orbit','Ghost Fleet','Inversion','Royal Cape']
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
function creature(g,i){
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
 const c=canvas.getContext('2d');c.scale(2048/216,1024/110);c.translate(284,-79)
 const glow=(x,y,r,color)=>{const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');c.fillStyle=grad;c.fillRect(x-r,y-r,r*2,r*2)}
 let seed=319,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 c.fillStyle='#171537';c.fillRect(-284,79,216,110)
 for(let j=0;j<83;j++)glow(-284+rand()*216,79+rand()*110,6+rand()*27,['#64388f88','#219ba666','#385fc590'][j%3])
 for(let j=0;j<2100;j++){c.fillStyle=j%5?'#d8cdff88':'#ffed98';let x=-284+rand()*216,z=79+rand()*110;c.fillRect(x,z,.18,.18);if(j%17===0){c.fillRect(x-.35,z,.9,.12);c.fillRect(x,z-.35,.12,.9)}}
 function road(x,z,w,h){
 c.save();c.beginPath();c.rect(x,z,w,h);c.clip();c.fillStyle='#282052';c.fillRect(x,z,w,h)
 for(let i=0;i<h;i+=1.25)for(let j=-(i%2.5);j<w;j+=2.5){c.fillStyle=['#4c4476','#514577','#463e6a','#554978'][Math.floor(rand()*4)];c.fillRect(x+j,z+i,2.42,1.17)}
 c.strokeStyle='#c59962';c.lineWidth=.38;c.strokeRect(x,z,w,h);c.restore()
 }
 for(let x of [-245,-204,-165,-123,-78])road(x-2,79,4,110)
 for(let z of [117,152,185])road(-284,z-3,216,6)
 for(const [i,[,,x,z]] of Object.values(S).entries()){
  glow(x,z-7,18,['#935eff','#db478d','#327bd6','#08a593'][i%4])
  c.strokeStyle='#edcd7c';c.lineWidth=.13
  for(let r of [11,12,12.5]){c.beginPath();c.arc(x,z-7,r,0,tau);c.stroke()}
  for(let j=0;j<24;j++){c.save();c.translate(x,z-7);c.rotate(j*tau/24);c.fillStyle='#fddf91';c.font='.9px serif';c.fillText(j%3?'✧':'◆',-.36,12);c.restore()}
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 const ground=new T.Mesh(new T.PlaneGeometry(216,110),new T.MeshBasicMaterial({map:tex}));ground.rotation.x=-pi/2;ground.position.set(-176,.12,134);root.add(ground)
}
function embellish(){
 paintedFloor()
 const fixed=G(root,0,0,0)
 for(let j=0;j<62;j++){
  let x=-280+(j*41%205),z=[84,113,145,180][j%4]
  for(let k=0;k<3;k++)gem(fixed,x+k*.67,.75,z+.27*k,.34,1.22-k*.23,k%2?blue:violet).rotation.z=.41-k*.38
 }
 for(let x of [-274,-251,-233,-213,-194,-172,-155,-132,-111,-86,-72])for(let z of [114,149,182]){
  B(fixed,x,1.42,z,.24,2.8,.24,indigo);B(fixed,x,.3,z,.87,.5,.87,gold)
  B(fixed,x,3,z,.77,1.06,.77,gold);cone(fixed,x,3.91,z,.78,.89,violet)
 }
 for(let [id,[,,x,z]] of Object.entries(S)){
  let g=G(fixed,x,0,z-7)
  if(id==='wc'||id==='wh'){
   for(let d of [-1,1]){
    for(let j=0;j<3;j++){let y=2.3+3*j;B(g,d*5.7,y,4.2,2.2,2.71,.42,indigo);B(g,d*5.7,y,4.45,1.6,2.28,.08,j%2?pink:gold);B(g,d*5.7,y,4.54,.14,2.35,.1,indigo);B(g,d*5.7,y+.28,4.55,1.7,.12,.12,indigo)}
    B(g,d*7.96,5.42,4.57,.44,10.89,.44,gold)
    B(g,d*3.64,7.28,4.98,.98,6.3,.12,id==='wc'?pink:jade)
    gem(g,d*3.64,7.28,5.08,.43,1.23,gold)
   }
   ring(g,0,10.94,2.5,2.48,gold);O(g,0,10.94,2.42,2.38,2.38,.1,indigo)
   for(let i=0;i<12;i++)gem(g,1.97*si(i*pi/6),10.94+1.97*co(i*pi/6),2.68,.13,.23,white)
   for(let i=0;i<2;i++){let hand=G(models[id],0,10.94,2.9);B(hand,0,.75,0,.16,1.53,.12,gold);loop.push(t=>hand.rotation.z=-t*(i?.14:.012))}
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
  if(id==='ws'){for(let d of [-1,1])for(let i=-1;i<=1;i++)B(g,d*8,.6,i*3,3,1.16,2.8,violet)}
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
function stageRoom(g,id,n){
 const h=G(g,0,-1.3,0)
 const c=id==='wm'?0xb65083:id==='wh'?0x30577a:pal[n%7]
 B(h,0,-.4,0,21,.6,13,indigo);B(h,0,3,-6,21,7,.54,dark)
 for(let j=-4;j<=4;j++){
  B(h,j*2.3,3.1,-5.54,2.14,6,.22,j%2?indigo:0x453a72)
  if(id==='wc'&&n===1)for(let k=0;k<4;k++)B(h,j*2.3,1+k*1.3,-5.1,1.7,.99,.64,pal[(j+k+7)%7])
  else gem(h,j*2.3,3.5,-5,.46,1.31,c)
 }
 for(let d of [-1,1]){
  B(h,d*9.7,3,0,.48,7,12,indigo)
  for(let j=-1;j<=1;j++){B(h,d*8.8,2.4,j*4,.54,5,.54,gold);gem(h,d*8.8,5.5,j*4,.61,1.15,c)}
 }
 if(id==='wh'){
  ghostRoom(h)
  B(h,-4,1.6,-3,5,3,2,dark);for(let j=0;j<10;j++)B(h,-6+j*.43,2,-1.7,.39,.2,1,white)
  B(h,5,.9,-2,3,1.8,2,wood);B(h,5,1,-.9,.49,1.1,.15,gold)
 }
 if(id==='wm'){for(let j=-3;j<=3;j++)O(h,j*2.8,.18,3,1.26,.65,1.25,pal[j+3])}
 if(id==='wc'&&n===6||id==='wp'&&n===1){B(h,0,7,-4,8,.5,4,gold);for(let d of [-1,1])B(h,d*3,5.6,-2,.52,2.8,.53,wood)}
 if(id==='wc'&&n===4)for(let j=0;j<12;j++)gem(h,si(j)*6,.54,co(j)*4,.85,1.12,gold)
 g.tick=h.tick;starfield(h,40,16,7)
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
 const darken=B(root,-176,.154,134,215,.02,109,dark,0)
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
  if(k==='wm'){const tongue=O(g,0,4.5,8,3,1,2,pink);loop.push(t=>tongue.scale.z=2+1.6*si(t*2))}
  if(k==='wb'){for(let i=0;i<8;i++){let x=si(i*pi/4)*10,z=co(i*pi/4)*10;B(g,x,1.35,z,.56,3,.56,indigo);gem(g,x,3.7,z,.68,1.21,i%2?pink:blue)}}
 }
}
function ghostRoom(h){
 const candles=[],keys=[]
 for(let d of [-1,1])for(let j=0;j<4;j++){
  const a=G(h,d*(6+j*.76),3,j-3);B(a,0,0,0,.25,1,.25,white);gem(a,0,.8,0,.16,.4,gold);candles.push(a)
 }
 for(let j=0;j<10;j++)keys.push(B(h,-6+j*.43,2.2,-1.54,.34,.17,1,white))
 const chair=G(h,3,2,1);B(chair,0,0,0,2,.26,2,violet);B(chair,0,1,-1,2,2,.2,violet)
 const art=B(h,0,3.8,-5,4.6,4,.3,gold);face(G(h,0,3.2,-4.5),indigo)
 h.tick=t=>{candles.forEach((c,i)=>c.position.y=3+si(t+i));keys.forEach((k,i)=>k.position.y=2.21+.16*si(t*6+i));chair.position.y=2+si(t*1.6);chair.rotation.y=t;art.rotation.z=.11*si(t)}
}

function sceneArt(){
 built=true
 B(root,-176,-.7,134,216,1.3,110,0x242047)
 for(let z of [117,152,185]){B(root,-176,.01,z,215,.12,6,0x504077);for(let d of [-1,1])B(root,-176,.1,z+2.95*d,214,.11,.15,gold)}
 for(let x of [-245,-204,-165,-123,-78])B(root,x,.04,134,4,.14,106,0x52477b)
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
  let x=-276+(j*47%199),z=[83,112,147,181][j%4]
  let a=G(root,x,.1,z);a.scale.setScalar(1+j%4*.42)
  if(j%3){B(a,0,1,0,.45,2,.45,indigo);cone(a,0,2,0,1.56,3,0x156565);cone(a,0,3.3,0,1.13,2.6,0x268984);gem(a,0,4.65,0,.23,.47,blue)}
  else {gem(a,0,1,0,.69,1.84,pal[j%7]);ring(a,0,1,0,1.2,gold,true)}
 }
 for(let i=0;i<8;i++){
  let a=G(root,-91-i*24,6,87);cone(a,0,0,0,4,5,0x52467f).rotation.x=pi;O(a,0,2.5,0,4.1,.7,4,jade)
  gem(a,0,4.7,0,1.4,3,pal[i%7]);loop.push(t=>a.position.y=6+si(t+i))
 }
 for(const [id,[name,txt,x,z]] of Object.entries(S)){
  const g=models[id]=G(root,x,0,z-7)
  ring(g,0,.19,0,10.1,gold,true);O(g,0,0,0,10,.32,10,0x483870)
  if(id==='wc'||id==='wh'){
   const castle=id==='wc',c=castle?0xa27add:0x446387
   B(g,0,5,0,17,10,8,c)
   for(let j=-2;j<=2;j++)tower(g,j*4.7,-Math.abs(2-Math.abs(j))*2,(castle?22:13)-Math.abs(j)*3,c)
   B(g,0,4,4.4,6,8,1,dark);ring(g,0,6,5,3,gold)
   for(let d of [-1,1]){let door=B(g,d*1.4,3,5.1,2.8,6,.4,indigo);loop.push(t=>door.position.x=d*(2.4+si(t)))}
   for(let j=0;j<6;j++){const step=B(g,0,2.3-j*.37,5+j*.73,6,.38,.75,white);loop.push(t=>step.position.y=2.3-j*.37+.22*si(t+j))}
   if(!castle){const a=G(g,0,10,5);creature(a,7);a.scale.setScalar(3);loop.push(t=>a.position.x=si(t)*6)}
  }else if(id==='wk'){
   const witch=G(g,0,2,-2);creature(witch,10);witch.scale.setScalar(6);cone(g,0,4,-2,6,9,violet)
   O(g,0,3,4,5,3,4,dark);O(g,0,5,4,4.4,.85,3.5,jade);ring(g,0,5,4,4.6,gold,true)
   const stick=B(g,2,7,4,.46,7,.46,gold)
   loop.push(t=>{stick.position.x=2*si(t*3);stick.rotation.z=.52*si(t*3);witch.rotation.y=si(t)*.4})
   starfield(G(g,0,5,4),60,6,6)
  }else if(id==='wm'){
   const beast=G(g,0,0,0);B(beast,0,9,0,19,17,12,0xbb528c,3)
   for(let d of [-1,1]){cone(beast,7*d,18,0,2.2,5,gold);O(beast,4*d,14,5.9,2,2,.74,white);const eye=O(beast,4*d,14,6.6,.84,1,.3,dark);loop.push(t=>eye.scale.y=co(t*2)>.96?.1:1)}
   const jaw=O(beast,0,7.4,6,7,5,1,dark);O(beast,0,4.5,7.5,4,1,3,pink)
   loop.push(t=>{beast.rotation.z=.05*si(t);jaw.scale.y=4.5+.6*si(3*t)})
  }else if(id==='wd'){
   const a=G(g,0,7,0);dragon(a,0);a.scale.setScalar(4)
   loop.push((t,e)=>{a.position.set(e?-45+si(t*.5)*38:0,8+2*si(t)+(e?14:0),0);a.flap.forEach((f,j)=>f.rotation.z=(j?1:-1)*(.5+si(t*3)*.56))})
  }else if(id==='wf'){
   for(let i=0;i<7;i++){let a=G(g,si(i*2.7)*8,.25,co(i*2.7)*6);a.scale.setScalar(3+i%4);mushroom(a,pal[i])}
  }else if(id==='we'){
   for(let j=-1;j<=1;j++){let x=j*5;B(g,x,1.2,0,4.8,2,5,indigo);ring(g,x,2.24,0,2.45,gold,true);const egg=O(g,x,5,0,2.2,3,2.2,pal[2*j+3]);loop.push(t=>egg.position.y=6+si(t*2+j));gem(g,x,10,0,.5,1,gold)}
   starfield(g,85,16,11)
  }else if(id==='ws'){
   for(let d of [-1,1]){const h=G(g,0,7,0);B(h,7*d,0,0,14,1,17,indigo);B(h,7*d,.7,0,13,.6,16,white);for(let j=-3;j<4;j++)B(h,7*d,1.08,j*2,9-j%3,.09,.27,j===0?pink:violet);loop.push(t=>{h.rotation.z=d*(.35+.17*si(t));h.position.y=7+si(t)})}
   let page=G(g,0,8,0);B(page,6,0,0,12,.16,15,gold);loop.push(t=>page.rotation.z=t%pi)
  }else if(shop(id)){
   const i=+id[1],c=pal[i+1]
   B(g,0,3,0,15,6,9,indigo);B(g,0,3,4.6,13,4,.2,c);B(g,0,2.1,4.85,3,4,.3,dark)
   for(let j=-4;j<=4;j++)B(g,j*1.7,6,5,1.7,.65,3,j%2?white:c).rotation.x=.3
   if(i===0)vehicle(G(g,0,9,0),0).scale.setScalar(2.4)
   if(i===1)cone(g,0,10,0,6,9,violet)
   if(i===2)gem(g,0,10,0,3,5,blue)
   if(i===3){const a=G(g,0,7,0);creature(a,5);a.scale.setScalar(4)}
  }else{
   for(let j=0;j<4;j++){let a=ring(g,0,id==='wb'?1+j*.52:7,j*.48,9-j*1.55,pal[j],id==='wb');if(id!=='wb')loop.push(t=>a.rotation.y=t*.64+j)}
   if(id==='wb'){const dummy=g.dummy=G(g,0,2,0);creature(dummy,6);dummy.scale.setScalar(3)}
  }
 }
 embellish();atmosphere()
 for(let i=0;i<12;i++){let [x,y,z]=course(i/12);ring(root,x,y,z,4.3,pal[i%7]).rotation.y=pi/2-i*tau/12}
}
function course(u){return [-180-44*co(tau*u),10+5*si(tau*u*3),132+17*si(tau*u)]}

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
 panel('The Witching World');add(content,'p','One magical companion, for life. Visit the Creature Hatchery to choose an egg.')
 button(content,'Cross the bridge',()=>{dialog.close();$('office').scrollIntoView();travel(-63,-67,36,true)})
 button(content,'Overview',()=>{dialog.close();travel(-176,-75,219,true)})
 button(content,sound?'Sound on':'Sound off',()=>{sound=!sound;if(sound){ctx??=new AudioContext();ctx.resume();chime()}atlas()})
 for(const [id,[title]] of Object.entries(S))button(content,title,()=>focus(id))
}
$('witchGate').onclick=atlas
const compass=actionButton(view,'✦ Witching World',atlas);compass.className='jpTitle witchAtlas';compass.hidden=true
const hour=actionButton(view,'',async()=>{if(nowLive()%900000>=60000)return;if(await command('hour'))club.toast('Witching Hour Halo · Backpack')});hour.className='jpTitle witchHour';hour.hidden=true
function chime(){
 if(!sound)return;ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()
 for(let i=0;i<4;i++){const t=ctx.currentTime+i*.13,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=[392,494,587,784][i];g.gain.setValueAtTime(.046,t);g.gain.exponentialRampToValueAtTime(.0001,t+.55);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.6)}
}
window.petInfo=(p,id,own)=>{
 const a=state.pets[id];if(!a?.at)return
 add(p,'h3','✦ '+(a.name||pets[a.type]));add(p,'p',pets[a.type]+' · '+new Date(a.at).toLocaleDateString('en-GB',{timeZone:'Asia/Bangkok'}))
 if(own){let input=add(p,'input');input.maxLength=24;input.placeholder='Companion name';input.value=a.name
 button(p,'Save pet name',async()=>{if(input.value.trim()&&await command('namePet','',{name:input.value.trim()})){club.toast('Companion name saved');dialog.close()}})}
}
function shopPanel(slot,bag=false){
 panel(bag?'Magic Collection':S['w'+slot][0])
 goods.forEach((items,k)=>items.forEach((name,i)=>{
  const has=state.bag.includes(k+':'+i),on=state.gear[myUid()]?.[k]===i
  if(bag?!has:k!==slot||k===3&&i>=8)return
  button(content,(on?'Remove · ':has?'Equip · ':'Wear free · ')+name,async()=>{
   if(await command('equipMagic','w'+k,{slot:k,item:on?-1:i})){club.toast(on?'Removed':name+' · Backpack');dialog.close()}
  })
 }))
 button(content,'LEAVE',()=>dialog.close())
}
window.witchBag=p=>{window.petInfo(p,myUid(),true);button(p,'✦ Magic Collection · '+state.bag.length,()=>shopPanel(0,true))}
function companion(){panel('Your Magical Companion');window.petInfo(content,myUid(),true);button(content,'LEAVE HATCHERY',()=>dialog.close())}
function choose(title,list,fn){panel(title);list.forEach((v,i)=>button(content,v,()=>{dialog.close();fn(i)}));button(content,'Cancel',()=>dialog.close())}
async function play(id,d){
 const a=mineActor();if(!a)return club.toast('Use your personal link to play')
 if(busy)return
 if(id==='we'&&state.pets[myUid()])return companion()
 if(!d){
  if(sound){ctx??=new AudioContext();ctx.resume()}
  if(a.liveRoom){if(!confirm('Leave your current game?'))return;if(!await command('leave',a.liveRoom))return}
  if(shop(id)){const [,,x,z]=S[id];if(await command('jump','',{x,z:z+2}))shopPanel(+id[1]);return}
  if(id==='we')return choose('One egg, one permanent companion',['Rose Quartz','Jade','Sunstone'],item=>play(id,{item}))
  if(id==='wd')return choose('Choose a dragon',dragons,item=>play(id,{item}))
  if(id==='wb'&&!confirm('Join the arena? Other participants can cast temporary spells on you until you leave.'))return
  if(id==='wk'){
   panel('Choose three ingredients');const recipe=new Set()
   for(const [i,n] of ['Dragon Tears','Moon Dust','Frog Slime','Rainbow Mushrooms','Ghost Candy','Golden Feathers','Monster Hair','Crystal Powder'].entries()){
    const b=button(content,n,()=>{if(recipe.has(i))recipe.delete(i);else if(recipe.size<3)recipe.add(i);b.textContent=(recipe.has(i)?'✓ ':'')+n;brew.disabled=recipe.size!==3})
   }
   const brew=button(content,'BREW!',()=>{dialog.close();play(id,{recipe:[...recipe]})});brew.disabled=true;button(content,'Cancel',()=>dialog.close());return
  }
 }
 busy=true
 try{if(await command('play',id,d||{consent:id==='wb'})){stopCamera();tracking=a;following=true;zoom=68/(mobile()?24:46);trackCamera(1);move();chime()}}finally{busy=false}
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
 if(id==='wc')actionButton(tools,'Next room',()=>act(0))
 if(id==='wb'||id==='wf'||id==='wh')actionButton(tools,id==='wb'?'Cast spell':id==='wf'?'Jump':'Explore',()=>choose(title,id==='wb'?spells:id==='wf'?['Red','Blue','Purple','Green','Pink','Gold','Mystery']:['Hall','Piano','Attic','Cellar'],act))
 if(id==='wd'||id==='wr')for(let [i,n] of [[-1,'◀'],[0,'Boost'],[1,'▶']])actionButton(tools,n,()=>act(i))
 const pin=actionButton(world,title,()=>focus(id));pin.className='jpRow witchPin';pin.hidden=true
 rows[id]={row,name,go,tools,exit,pin}
}
const nodes=[]
for(let x=-282;x<=-57;x+=1.5)for(let z=82.5;z<=187.5;z+=1.5){
 if(x>-69&&Math.abs(z-118.5)>1.5)continue
 const c={x,z,witch:true};cells.push(c);nodes.push(c);grid.set(key(x,z),c)
}
for(const c of [...nodes,...cells.filter(c=>c.x===-55.5&&Math.abs(c.z-118.5)<3)])c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean)
window.witchFrame=dt=>{
 const now=nowLive(),mine=mineActor()?.liveRoom,my=S[mine],show=camera.left< -54&&camera.right> -284&&camera.bottom< -43
 root.visible=show;compass.hidden=!show||cx> -54||!!my
 const period=now%900000,event=period<60000
 hour.hidden=compass.hidden||!event&&period<890000
 if(!hour.hidden)hour.textContent=event?'✦ THE WITCHING HOUR · JOIN':'Witching Hour · '+Math.ceil((900000-period)/1000)
 if(!show&&!my&&!live)return
 live=show||!!my
 if(show){
  if(!built)sceneArt()
  for(const k of ['wc','wm','wh','wp'])models[k].visible=mine!==k
  if(!reduced)time+=dt
  if(event&&lastChime!==Math.floor(now/900000)){chime();lastChime=Math.floor(now/900000)}
  loop.forEach(fn=>fn(time,event))
 }
 for(let [id,{row,name,go,tools,exit,pin}] of Object.entries(rows)){
  let [title,txt,x,z]=S[id],r=classic[id]?.room,on=mine===id,[u,v]=project(x,0,z+1)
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
  if(captured)go.textContent='YOUR MAGICAL COMPANION'
  let text=title+(r?' · '+r.seats.length+'/12':'')
  if(on&&r){let p=r.seats.find(s=>s.uid===myUid())
   if(p){let label=({wc:rooms,wd:dragons,wp:realms,ws:books,wk:potions,we:p.until-now<3500?pets:[]})[id]?.[p.type]
   text=(p.found?'Mansion Jewel · Backpack':label||title)+' · '+Math.max(0,Math.ceil((p.until-now)/1000))+'s'}
  }
  if(name.textContent!==text)name.textContent=text
 }
}

function transform(g,i){
 const c=[jade,red,pink,white,0xc88756,white,0xffb38d,violet,blue,gold][i]
 if(i===1){mushroom(g,red);for(let d of [-1,1])B(g,d*.14,.46,.32,.07,.13,.06,dark)}
 else if(i===2)for(let d=-1;d<=1;d++)face(G(g,d,.24-Math.abs(d)*.23,0),pal[d+3])
 else if(i===3){creature(g,7);g.traverse(o=>{if(o.material){const k='spirit'+o.material.uuid;o.material=mats[k]??=Object.assign(o.material.clone(),{transparent:true,opacity:.56})}})}
 else if(i===6||i===7)creature(g,i===6?5:10)
 else{
  face(g,c);if(i===0)for(let d of [-1,1]){O(g,d*.39,1.13,0,.27,.31,.27,jade);O(g,d*.39,1.2,.24,.13,.14,.1,dark);O(g,d*.53,.1,0,.41,.22,.48,jade)}
  if(i===4){O(g,0,.6,-.17,.82,.93,.61,c);wings(g,white)}
  if(i===5){gem(g,0,.41,.62,.21,.19,gold);for(let j=-2;j<=2;j++)gem(g,j*.21,1.19,0,.17,.24,pal[j+2])}
  if(i===8){O(g,0,.84,0,.72,.62,.47,c);for(let j=-2;j<=2;j++)O(g,j*.23,.03,0,.12,.42,.12,pink)}
  if(i===9)wings(g,gold,3)
 }
 g.scale.setScalar(i===7?.93:i===6?3.25:2)
}
function illusion(g,n,a){
 if(n===0)for(let j=0;j<3;j++){let b=a.body.clone();b.visible=true;b.position.set((j-1)*3,0,-3);g.add(b)}
 if(n===1)wings(G(g,0,1,0),pink,3)
 if(n===2){for(let j=-1;j<=1;j++)O(g,j*.63,4.5,0,.8,.55,.64,indigo);gem(g,1,3.73,0,.14,.84,gold)}
 if(n===3||n===4)vehicle(g,n===3?6:5)
 if(n===5||n===8)for(let j=0;j<7;j++)O(g,si(j*.9)*2,1.4+co(j)*.66,co(j*.9)*2,.28,.28,.28,pal[j])
 if(n===6){let big=G(g,0,1.4,0);face(big,white);big.scale.setScalar(2.44)}
 if(n===7)gem(g,0,1.7,0,2,3,blue).material=mats.witchglass??=new T.MeshStandardMaterial({color:blue,transparent:true,opacity:.38})
 if(n===9)for(let j=0;j<5;j++)creature(G(g,si(j*1.26)*2,1,co(j*1.26)*2),7)
 if(n===11)B(g,0,1,-.74,3,3,.16,red)
}
function battle(g,i){
 if(i===0){face(g,gold);B(g,0,.37,.63,.61,.2,.32,red);g.scale.setScalar(2)}
 if(i===1||i===3){const ball=O(g,0,1.5,0,2,2,2,pink);if(i===1)ball.material=mats.bubbleW??=new T.MeshStandardMaterial({color:blue,transparent:true,opacity:.42})}
 if(i===2)for(let j=0;j<7;j++)B(g,si(j*3)*2,j*.91,co(j),.8,.28,.27,gold,.12).rotation.z=j
 if(i===4)for(let j=0;j<7;j++)ring(g,0,j*.65,0,.5+j*.33,pal[j],true)
 if(i===6)illusion(g,6)
 if(i===8)vehicle(g,6)
}
function display(g,id,n,a,p){
 if(['wc','wh','wm','wp'].includes(id)&&a===mineActor()){
  g.set=G(scene,...[S[id][2],id==='wm'?14:12,S[id][3]-1]);stageRoom(g.set,id,n)
 }
 if(id==='wd'){const mount=g.mount=G(g,0,-1.1,2.45);dragon(mount,n);mount.scale.setScalar(1.95)}
 if(id==='we'){g.egg=G(g,0,0,1.3);for(let d of [-1,1])O(g.egg,d*.42,1.4,0,.77,1.52,1,pal[1+p.egg*2]);gem(g.egg,0,1.6,1,.15,.71,white);starfield(g,66,5,5)}
 if(id==='wk'){O(g,1,1.4,1,.46,.57,.47,pal[p.hue]);starfield(g,30,3,4)}
 if(id==='wc'||id==='wp'){
  if(n===0||n===1||n===2)for(let j=0;j<7;j++){
   let x=si(j*.9)*5,z=co(j*.9)*5
   if(id==='wp'&&n===0)O(g,x,0,z,2,.91,2,white)
   else if(n===2)gem(g,x,2,z,1,2,pal[j])
   else B(g,x,j*.65-1,z,n===0?3:1.4,n===0?.4:2,1,pal[j])
  }
  if(id==='wc'){if(n===3)illusion(g,0,a);if(n===4)illusion(g,8,a);if(n===5)creature(G(g,2,1,0),10)}
  if(id==='wp'&&n===5)illusion(g,5,a)
 }
 if(id==='wm')for(let j=0;j<10;j++){const h=G(g,si(j*2)*5,si(j)*2,co(j*2)*4);B(h,0,0,0,.14,3,.14,white);O(h,0,1.5,0,1,1,.5,pal[j%7])}
 if(id==='ws')illusion(g,n,a)
 if(id==='wb'){if(n>=0)battle(g,n);if(p.dummy?.until>nowLive())battle(G(g,3,0,0),p.dummy.i)}
 if(id==='wf'){mushroom(G(g,0,-1.36,0),pal[n]);if(n===4||n===5)illusion(g,n===4?5:8,a)}
 if(id==='wh'){transform(G(g,0,0,0),3);if(p.found)gem(g,0,3.7,0,.62,1,gold)}
 if(id==='wr'){starfield(g,32,6,4);g.finish=celebration(g,0,2,0)}
}
function follower(a,pet,dt,hidden){
 if(!pet)return
 const t=reduced?0:elapsed,i=pet.type,pos=a.root.position
 if(!a.familiar){const f=a.familiar=G(scene,pos.x,pos.y,pos.z);creature(f,i);f.scale.setScalar(.91);gem(f,0,1.82,0,.1,.22,petColors[i])}
 const f=a.familiar
 f.visible=!hidden&&a.root.visible
 if(!f.visible)return
 const target=V(pos.x+1.97,pos.y+.8+.32*si(t*(2+i*.1)+i),pos.z+.41)
 const d=f.position.distanceTo(target)
 f.position.lerp(target,d>9||!dt?1:Math.min(1,dt*(4+d)))
 f.rotation.y=.37*si(t+i);f.rotation.z=.11*si(t*3+i)
 f.flap?.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.53+.51*si(t*6)))
}
window.witchPose=(a,dt)=>{
 const uid=club.uid(a),id=S[a.liveRoom]?a.liveRoom:'',p=classic[id]?.room?.seats.find(s=>s.uid===uid),pos=a.root.position,now=nowLive(),b=a.body
 const gear=state.gear[uid],pet=state.pets[uid],fx=state.fx[uid]
 const inside=pos.x<=-58&&pos.z>=81&&(!a.liveRoom||id),fly=!!p||inside
 if(!fly&&!pet&&!gear&&!a.witchData&&!fx)return
 const m=a.witchData??={}
 if(m.hidden){if(!a.jpSuit&&!a.twHide)b.visible=true;m.hidden=false}
 if(m.inverted&&!id){b.rotation.z=0;m.inverted=false}
 const t=p?Math.max(0,(now-p.at)/1000):0,u=p?clamp(t/S[id][4]):0,sec=reduced?0:elapsed
 let n=p?.type??0
 if(id==='wb')n=p.spell?.until>now?p.spell.i:-1
 const shape=fx?.end>now&&!a.liveRoom&&!a.play&&!a.seat?fx.type:id==='wp'&&n===6?4:-1
 if(p){
  const [,,x,z]=S[id],i=p.slot,side=(i%4-1.5)*2,phase=si(pi*u),boost=p.boost&&now-p.boost<1800
  pos.set(x+(i===0?0:side),1.1+Math.floor(i/4)*.7,z-1+Math.floor(i/4)*2)
  b.rotation.set(0,0,0)
  if(id==='wd'||id==='wr'){
   const v=u-.25*si(tau*u)/tau+(boost?.022*si(pi*(now-p.boost)/1800):0)
   const xyz=id==='wr'?course(v):[x-103*(1-co(tau*v))*.5,2+phase*(22+si(t*.8)*4),z+52*si(pi*v)**2+si(tau*v)*17]
   pos.set(xyz[0]+(p.lane||0)*2+i%4*1.5,xyz[1]+(boost?3:0)+Math.floor(i/4)*2,xyz[2])
   b.rotation.z=id==='wr'&&u>.4&&u<.6?(u-.4)*5*tau:.23*si(t*1.5)
  }
  if(id==='wm'){pos.y+=u<.72?5+Math.abs(si(t*2))*3:si((u-.72)*pi/.28)*22;pos.z-=si(u*pi)*3;b.rotation.z=u>.72?t*4:0}
  if(id==='wc'||id==='wp'){pos.y+=4+2*si(t);if(id==='wc'&&n===6||id==='wp'&&n===1){b.rotation.z=pi;b.position.y+=2.4};if(id==='wp'&&n===3)b.scale.multiplyScalar(.36);if(id==='wp'&&n===4)b.scale.multiplyScalar(2)}
  if(['wc','wp','wm','wh'].includes(id))pos.y+=12
  if(id==='wh'){pos.x+=si(t)*4+(p.zone%2?3:-3);pos.z-=p.zone>1?5:-1;pos.y=15+2*si(t*1.3)}
  if(id==='wb'){pos.y+=n===3||n===8?Math.abs(si(t*4))*4:0;if(n===5)b.scale.multiplyScalar(.4);if(n===7)b.rotation.z=.45*si(t*8)}
  if(id==='wf'){pos.y+=2+Math.abs(si(t*2))*(n===3?8:2);pos.x+=si(t)*4;b.scale.multiplyScalar(n===0?1.9:n===1?.48:1);if(n===2){b.rotation.z=pi;b.position.y+=2.4}}
  if(id==='ws'&&n===10){b.rotation.z=pi;b.position.y+=2.4}
  m.inverted=true
 }
 if(id==='wr'&&u>.9){b.rotation.z=0}
 const flying=fly&&(!id||['wr','ws','wp','wc'].includes(id))
 if(flying&&!id){
  let level=clamp((-pos.x-56)/11)
  pos.y=deckY(pos.x,pos.z)+level*(3.5+.37*si(sec*2.6+a.i))
  for(let l of a.legs)l.rotation.x=-1.1
 }
 if(!fly&&m.wasFlying&&!a.liveRoom&&!a.seat){pos.y=deckY(pos.x,pos.z);for(let l of a.legs)l.rotation.x=0}
 m.wasFlying=!!fly
 const signature=[id,n,shape,flying,p?.at,p?.tap,p?.dummy?.until>now,gear?.[0],gear?.[1],gear?.[2],gear?.[3]].join('/')
 if(m.sig!==signature){
  m.sig=signature
  for(let obj of [m.group?.set,m.group])if(obj){obj.traverse(o=>{if(o.isPoints){o.geometry.dispose();o.material.dispose()}});obj.removeFromParent()}
  m.group=G(a.root,0,0,0);m.broom=null;m.form=null
  if(flying&&!(id==='ws'&&[3,4].includes(n)))m.broom=vehicle(m.group,gear?.[0]??0)
  if(p)display(m.group,id,n,a,p)
  if(shape>=0){m.form=G(m.group,0,0,0);transform(m.form,shape)}
  if(gear&&shape<0&&id!=='wh'&&!(id==='wb'&&[0,3].includes(n)))for(let k=1;k<=3;k++)if(gear[k]!=null&&gear[k]>=0)dressMagic(m.group,k,gear[k])
 }
 if(shape>=0||id==='wh'||id==='wb'&&[0,3].includes(n)){b.visible=false;m.hidden=true}
 if(m.form){m.form.position.y=.53*Math.abs(si(sec*(2+shape*.25)));m.form.rotation.z=.17*si(sec*4)}
 if(m.broom){m.broom.position.y=.52+.12*si(sec*(2+(gear?.[0]||0)*.33));m.broom.rotation.z=.09*si(sec*3);m.broom.rotation.y=b.rotation.y;if(id==="wr")m.broom.scale.setScalar(1+Math.max(0,si(t*2))*.42)}
 m.group.set?.tick?.(t)
 if(m.group.mount)m.group.mount.flap.forEach((o,j)=>o.rotation.z=o.userData.side*(.51+si(t*(3+n*.35))*.48))
 if(m.group.finish){m.group.finish.visible=u>.91;m.group.finish.scale.setScalar(Math.max(.1,(u-.91)*22))}
 if(m.group.egg){let egg=m.group.egg;egg.visible=t<4;egg.rotation.z=.16*si(t*14);for(let j=0;j<2;j++)egg.children[j].position.x=(j?1:-1)*(.42+clamp(t-2.7)*2)}
 if(id==='wc'||id==='wp'||id==='ws')m.group.rotation.y=t*.62
 if(id==='wk'){a.arms[1].rotation.x=-Math.min(t,2.5);m.group.position.y=clamp(t/2)*.85}
 if(id==='wm')m.group.rotation.y=t*.36
 if(id==='we'&&m.group.egg) m.group.egg.position.y=.3*Math.sin(t*4)
 if(m.group.mount){m.group.mount.rotation.z=.11*si(t*(n+1));m.group.mount.position.y=-1.1+.21*si(t*3)}
 if(id==='wb'&&n===2)m.group.position.y=2-(t*5)%6
 if(id==='wb'&&n===4)m.group.rotation.y=t*8
 if(id==='wm'&&u>.72&&!m.sneeze){m.sneeze=true;if(a===mineActor())chime()}
 if(id!=='wm')m.sneeze=false
 if(id==='we'&&t>=3.6&&!m.hatched){m.hatched=true;if(a===mineActor()){chime();club.toast('Welcome · '+pets[n])}}
 if(id!=='we')m.hatched=false
 follower(a,pet,dt,!!a.liveRoom&&(!p||id==='we'&&t<3.5))
}
}

