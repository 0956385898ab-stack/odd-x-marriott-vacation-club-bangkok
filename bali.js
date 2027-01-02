import {beach,shore,baliItems,baliSlot,baliSpots} from './service/bali.mjs'
{
const sea=group(scene,0,0,0),fixed=group(sea,0,0,0),tide=[],floats=[],pins=[],restore=[],ward=new Map()
const sand=0xffe5bc,teak=0x99603a,jade=0x176454,pink=0xff646e,fizz=0xffce50,ivory=0xfffbec
let duskSun;let state={gear:{},bag:[],play:{}},started=false,time=0,sunset,beat=-1
window.baliSync=v=>{if(v){state=v;window.niuSync?.(v)}}
const block=(...args)=>box(fixed,...args,0)
const ring=(g,x,y,z,r,w,c)=>{const o=hoop(g,x,y,z,r,w,c);o.rotation.x=Math.PI/2;return o}
function palm(x,z,h){
 for(let i=0;i<7;i++)block(x+.022*i*i,h*(i+.5)/7,z,.53,h/7+.1,.55,i%2?teak:0xb77c49)
 for(let i=0;i<8;i++){
 const a=i*Math.PI/4,l=group(fixed,x+.91,h,z);l.rotation.y=a
 for(let j=0;j<3;j++)box(l,.62+j*1.06,.38+.52*Math.sin(j*1.8),0,1.47,.31,1.11-.21*j,[0x247454,0x5f9b43,0x87ba4c][(i+j)%3],0).rotation.z=.62-.69*j
 }
 for(let j=0;j<3;j++)orb(fixed,x+.55+j*.46,h-.2,z+.46,.38,0x967438)
}
function hut(x,z,title){
 block(x,1.7,z,10,3.4,4.5,teak)
 block(x,2.5,z+2.3,8,2,.2,0x432c25)
 for(let i=0;i<7;i++)block(x,4+i*.41,z,12-i*1.28,.46,6-i*.75,i%2?0xca8d47:0xf1bb6c)
 for(let s of [-1,1]){
 block(x+s*4.9,2,z+2.8,.33,4,.33,teak)
 block(x+s*4.25,2,z+2.72,.85,3.9,.22,ivory).rotation.z=-s*.18
 }
 block(x,1.5,z+2.8,9,.26,1,cream)
 for(let j=0;j<7;j++)block(x-3+j,1.99,z+2.8,.4,.67,.43,[pink,fizz,jade][j%3])
 neon(fixed,x,4.5,z+3.1,11,1.5,[title],'#163e39','#fff0c2')
}
function mount(g,i){
 const c=({15:0xffd12b,16:0xff759f,17:ivory,18:0xe88d51,19:0x4a9e54,20:fizz,21:teak,24:0xff8899,25:0xf3ad27,26:0x7ab6ff})[i]
 if(i===21){
 box(g,0,0,0,3.8,.5,2.8,teak);for(let k of [-1,1]){box(g,0,.4,k*1.4,4,.72,.23,ivory);box(g,k*1.9,.4,0,.22,.75,2.8,teak)}
 return
 }
 ring(g,0,0,0,1.52,.58,c)
 if([18,19,26].includes(i)){
 ring(g,0,.31,0,1.5,.38,i===19?pink:0xff9cb4)
 for(let j=0;j<18;j++)box(g,1.56*Math.cos(j*.349),.7,1.56*Math.sin(j*.349),.25,.1,.14,i===19?ink:playPalette[j%6]).rotation.y=j
 }
 if(i===20){for(let j=-2;j<=2;j++)box(g,1.6+j*.2,1,0,.26,1.84,.38,jade).rotation.z=-j*.46;return}
 if([18,19].includes(i))return
 let h=i===16?2.45:1.52
 orb(g,1.56,h/2,0,.52,c).scale.y=h
 orb(g,1.69,h,0,.9,c)
 box(g,2.56,h-.11,0,.74,.31,.87,i===16?ink:i===17?pink:0xf78235,.11)
 for(let s of [-1,1])orb(g,2.11,h+.17,s*.7,.14,ink)
 if(i===17){meshAt(g,new T.ConeGeometry(.24,1.1,7),fizz,1.99,h+1.23,0);for(let j=0;j<5;j++)orb(g,1.04,h+.65-j*.29,0,.35,playPalette[j])}
 for(let s of [-1,1])orb(g,-.2,.32,s*1.71,.59,c).scale.set(1.6,.76,.75)
}
function build(){
 window.niuBuilding(fixed)
 started=true
 block(-308,.026,6.7,67,.15,21.5,sand)
 for(let i=0;i<67;i++){
 const x=-341+i,z=shore(x)
 block(x,.025,z+2.1,1.02,.16,5.5,sand)
 for(let j=0;j<5;j++){
 const a=j===4?-24:z-(j+1)*3.1,b=z-j*3.1
 block(x,.12,(a+b)/2,1.02,.17,b-a+.1,[0x73dcca,0x3fcac3,0x1eb4bd,0x119fb4,0x187aa8][j])
 }
 const foam=box(sea,x,.23,z,1.18,.07,.46,0xdefdf7,0);tide.push([foam,z,i,.55])
 if(i%2===0)for(let j=1;j<=3;j++){
 const u=z-j*4-1.55*Math.sin(i+j)
 tide.push([box(sea,x,.25,u,.55+(i*j%5)*.35,.05,.12,0x93efe3,0),u,i+j,.86])
 }
 if(i%3===0){
 const a=group(fixed,x,.16,z+1+i%4*.25)
 for(let n=0;n<5;n++){const f=n*Math.PI*.4;box(a,.22*Math.cos(f),0,.22*Math.sin(f),.54,.09,.16,i%2?0xff975c:ivory).rotation.y=-f}
 }
 }
 for(let x of [-336,-315,-286]){
 disc(fixed,x,.38,-21,3.8,.49,sand);disc(fixed,x,.72,-21,3,.51,0x70aa5a);palm(x-1,-21,4.2)
 }
 for(let [x,z,h] of [[-339,3,7],[-327,13,6],[-314,13,7],[-300,12,6],[-277,1,7],[-279,15,6],[-316,-8,5],[-298,-8,6],[-331,-4,5]])palm(x,z,h)
 for(let x of [-331,-317,-296,-282])for(let i=0;i<6;i++){
 const xx=x+Math.sin(i)*2,zz=15+Math.cos(i)
 block(xx,.42,zz,1.35,.83,1.16,jade);block(xx,.98,zz,.53,.36,.49,i%2?pink:fizz)
 }
 hut(-333,8,'BALI EXCLUSIVE BOUTIQUE');hut(-282,8,'COCONUT BAR')
 for(let i=0;i<6;i++){
 const x=-328.5+3*i
 block(x,.42,3,2.08,.52,4.36,teak);block(x,.76,3,1.94,.22,4.23,ivory)
 block(x,.91,4,1.82,.11,1.39,i%2?0x409da3:pink);block(x,1,1.36,1.86,.42,.77,cream)
 if(i%2===0){
 block(x+1.5,2,-.34,.16,4,.16,teak)
 for(let j=0;j<10;j++)meshAt(fixed,new T.ConeGeometry(2.68,1.27,1,1,true,j*.6284,.63),j%2?ivory:i===2?0x32afa6:0xed7563,x+1.5,4,-.34)
 }
 }
 for(let x of [-334,-287])for(let j=0;j<12;j++)block(x,.44,-3-j*.86,3.08,.25,.8,j%2?wood:teak)
 block(-308,.08,19.8,67,.14,4.6,0x35bdb7)
 for(let i=0;i<13;i++)block(-306,.22,15+i*.66,4.8,.32,.61,i%2?wood:teak)
 for(let s of [-1,1]){
 for(let j=0;j<5;j++)block(-306+s*2.4,.74,15+j*1.85,.29,1.4,.3,teak)
 block(-306+s*2.4,1.35,19,.19,.15,8,wood)
 for(let j=0;j<13;j++){
 const w=4.1-j*.28
 block(-306+s*(2.68+w*.5),.36+j*.63,15,w,.66,2.17+j%2*.46,j%3?0x545450:0x82796d)
 }
 const x=-306+s*7.8
 block(x,1,16,2,2,2,0x514d45);block(x,2.55,16,1.5,1.42,1.23,0x766c61);block(x,3.48,16,1.83,.5,1.6,0x56534b)
 for(let k of [-1,1])block(x+k*.39,2.65,16.65,.23,.17,.1,fizz)
 }
 for(let j=0;j<11;j++)block(-306,.31,-4-j*.83,16,.37,.81,j%2?wood:teak)
 block(-306,2.1,-9,15.9,4,1.4,0x594334)
 for(let j=0;j<30;j++)block(-313.25+j*.5,2.17,-8.23,.4,4.03,.22,0x825d42)
 block(-306,2.65,-7.85,15.4,4.9,.51,0x15423d)
 for(const y of [.45,4.88])block(-306,y,-7.54,15.1,.08,.15,0xedca82)
 const glyph={M:'10001/11011/10101/10001/10001',A:'01110/10001/11111/10001/10001',R:'11110/10001/11110/10100/10010',I:'111/010/010/010/111',O:'01110/10001/10001/10001/01110',T:'11111/00100/00100/00100/00100'}
 let u=-312.42
 for(const c of 'MARRIOTT'){
 const rows=glyph[c].split('/')
 rows.forEach((line,j)=>[...line].forEach((v,i)=>{if(+v)block(u+i*.28,4.33-j*.32,-7.42,.285,.33,.36,0xffdea0)}))
 u+=(rows[0].length+1)*.28
 }
 neon(fixed,-306,1.79,-7.1,14.7,1.84,['BALI NUSA DUA'],'#25423d','#fff5d3')
 for(let x of [-314,-298])plant(fixed,x,-6)
 for(let i=0;i<16;i++)block(-298+i*.7,.15,10,.67,.15,5.4,i%2?wood:teak)
 for(let i=0;i<15;i++)orb(fixed,-298+i*.73,4+.025*(i-7)**2,9,.21,i%2?pink:fizz)
 for(let x of [-298,-288])block(x,2.6,9,.19,5.2,.19,teak)
 for(let i=0;i<3;i++){
 const g=group(sea,[-324,-301,-281][i],.6,-13);mount(g,[15,16,18][i]);floats.push(g)
 }
 for(let j=-1;j<2;j++){disc(fixed,-291+j*1.6,1-Math.abs(j)*.32,-1,1,2-Math.abs(j)*.64,0xe6ac63,8);meshAt(fixed,new T.ConeGeometry(1.1,1.3,8),0xe58250,-291+j*1.6,2.57-Math.abs(j)*.64,-1)}
 const cv=document.createElement('canvas');cv.width=16;cv.height=256
 const paint=cv.getContext('2d'),gradient=paint.createLinearGradient(0,0,0,256)
 gradient.addColorStop(0,'#633786');gradient.addColorStop(.55,'#fc7361');gradient.addColorStop(1,'#ffcc72');paint.fillStyle=gradient;paint.fillRect(0,0,16,256)
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 sunset=new T.Mesh(new T.PlaneGeometry(67,24),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,opacity:0}));sea.add(sunset);sunset.position.set(-308,12,-23)
 duskSun=orb(sea,-303,3,-21,2.7,0xffdf82)
 for(let j=0;j<11;j++)orb(sea,-298+j,4.7,9,.13,0xff9c51)
 consolidate(fixed)
}
window.inBali=(x,z)=>beach(x,z)||Math.abs(x+306)<4&&z>=18&&z<=27;window.visitBali=()=>visitCountry(['Bali Beach Club',-306,1.5])
const titles={niu:"Enter Niu Niu",ride:'Ride a duck',relax:'Relax on the beach',shop:'Shop the beach collection',drink:'Get a coconut',castle:'Build a sandcastle',party:'Join the beach party',wear:'Beachwear'}
const suitChoices=[5,22,6,7,8,9,23],rideChoices=[15,24,25,26,16,17,18]
const active=()=>state.play[myUid()]
let pending=false
async function send(key,item){
 if(!mineActor()){club.toast('Use your personal link to play');return false}
 if(pending)return false
 pending=true
 try{return await command('bali','',{key,item})}finally{pending=false}
}
function closeShop(){if(active()?.key==='shop')send('leave')}
window.fitBali=(b,i)=>{
 const slot=baliSlot(i)
 if(slot==='suit')for(const o of b.children.slice(0,6))o.visible=false
 dressBeach({legs:[b.children[0],b.children[2]]},group(b,0,0,0),slot==='suit'?i:null,{[slot]:i},false,slot==='float'?i:null)
}
function menu(mode){
 openPanel();dialog.className='beachMenu'
 add(content,'small','MARRIOTT   /   BALI NUSA DUA')
 add(content,'h2',{shop:'Bali Exclusive Boutique',bag:'Bali Collection',ride:'Choose your float',wear:'Beachwear'}[mode])
 const shelf=mode==='shop'||mode==='bag'
 add(content,'p',shelf?'Free forever · Swimwear chosen here lasts for this visit. Equip it outside Bali to wear it everywhere.':'Just for this beach visit · Your usual outfit stays saved.')
 const leave=actionButton(content,mode==='shop'?'LEAVE SHOP':'Close',()=>dialog.close())
 leave.className='chip'
 if(mode==='shop')dialog.addEventListener('close',closeShop,{once:true})
 if(shelf)return window.fitShop(content,(mode==='bag'?state.bag:baliItems.map((_,i)=>i)).map(i=>{
 const owned=()=>state.bag.includes(i),worn=()=>owned()&&beachOn(i)
 return {item:{id:'bali-'+i,bali:i,slot:baliSlot(i),name:baliItems[i]},owned,worn,commit:async()=>{
 if(!owned()){if(!await send('claim',i))throw Error('Could not collect.');if(beachOn(i))return}
 if(!await send('equip',i))throw Error('Could not change outfit.')
 }}
 }))
 const list=add(content,'div','','baliGoods')
 function update(){
 list.replaceChildren()
 const all=mode==='ride'?rideChoices:mode==='wear'?suitChoices:mode==='bag'?state.bag:baliItems.map((_,i)=>i)
 if(!all.length)add(list,'p','Collect free pieces at the Bali Exclusive Boutique.')
 for(const i of all){
 const row=add(list,'div','','baliItem'),have=state.bag.includes(i),on=beachOn(i)
 add(row,'strong',baliItems[i])
 const b=actionButton(row,shelf?have?on?'Unequip':'Equip':'Collect free':mode==='ride'?'Ride':'Wear',async()=>{
 b.disabled=true
 try{if(await send(shelf?have?'equip':'claim':mode==='ride'?'ride':'style',i)){
 if(shelf){update();club.toast(!have?'Saved to Bali Collection':on?'Put away':'Equipped')}else dialog.close()
 }}finally{b.disabled=false}
 })
 b.className='chip';b.dataset.item=i
 }
 }
 update()
}
window.beachItems=()=>state.bag.map(i=>({bali:i,name:baliItems[i],slot:baliSlot(i),worn:beachOn(i),toggle:()=>send('equip',i)}))
window.baliBag=()=>menu('bag')
const chairs=Array.from({length:6},(_,i)=>{
 const el=actionButton(world,'Relax',()=>send('relax',i))
 el.className='baliPin baliChair';el.hidden=true;el.dataset.chair=i
 el.setAttribute('aria-label','Relax on lounger '+(i+1))
 return el
})
window.dropLounger=e=>chairs.some((el,i)=>{
 if(el.hidden)return false
 const r=el.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return false
 send('relax',i);return true
})
for(const [k,label] of Object.entries(titles)){
 if(k==='relax')continue
 const el=actionButton(world,label.toUpperCase(),async()=>{
 if(!mineActor())return club.toast('Use your personal link to play')
 if(k==='niu'){if(active()?.key==='niu'||await send(k))window.niuStudio(true);return}
 if(k==='ride')return menu(k)
 if(k==='wear'&&beach(mineActor().root.position.x,mineActor().root.position.z))return menu(k)
 if(k==='party'&&window.AudioContext){if(!audioCtx)sound=true;audioCtx??=new AudioContext();if(sound)audioCtx.resume()}
 if(await send(k)){
 if(k==='shop'||k==='wear')menu(k)
 if(k==='party'||k==='relax'||k==='castle')club.toast({party:'Sunset Beach Party',relax:'Your lounger is ready',castle:'Sandcastle built!'}[k])
 }
 })
 el.hidden=true;el.className='baliPin';el.dataset.bali=k
 pins.push([el,k])
}
const music=actionButton(world,'Music',()=>{
 if(!window.AudioContext)return
 sound=!sound;audioCtx??=new AudioContext();if(sound)audioCtx.resume();else audioCtx.suspend()
})
music.className='baliPin';music.hidden=true
const leave=actionButton(world,'LEAVE',()=>send('leave'))
leave.hidden=true;leave.className='baliPin leaveBeach'
const sandcastles=new Map()
function tower(id,p){
 if(!sandcastles.has(id)){
 const g=group(sea,0,0,0)
 for(let i=-1;i<=1;i++){
 disc(g,i,1,0,.68,i?1.42:2.25,0xe8b775,8)
 for(let j=0;j<5;j++)box(g,i+.5*Math.cos(j*1.257),i?1.82:2.22,.5*Math.sin(j*1.257),.28,.39,.28,sand)
 }
 box(g,0,2.95,0,.09,1.5,.09,teak);box(g,.46,3.54,0,.9,.45,.08,pink)
 sandcastles.set(id,g)
 }
 const g=sandcastles.get(id);g.visible=true;g.position.set(-294+p.seat%3*3,.15,-2)
 g.scale.set(1+p.variant*.1,(p.variant===4?2.6:.8+p.variant*.25)*Math.min(1,(nowLive()-p.start)/1000),1)
}
window.baliTick=dt=>{
 const show=vista.left< -274&&vista.top> -16&&vista.bottom<23
 if(show&&!started)build()
 sea.visible=show
 if(dt)time+=dt
 const p=active()
 chairs.forEach((el,i)=>{
 const x=-328.5+i*3,[u,v]=project(x,.82,3),scale=world.clientWidth*zoom/68
 el.hidden=!show||u<0||u>100||v<0||v>100||p?.key==='relax'&&p.seat===i
 if(el.hidden)return
 place(el,x,.82,3)
 el.style.width=2.9*scale+'px';el.style.height=Math.max(44,3.5*scale)+'px'
 const taken=Object.values(state.play).some(q=>q.key==='relax'&&q.seat===i)
 const txt=taken?'Taken':scale<13?'☀':'Relax'
 if(el.textContent!==txt)el.textContent=txt
 })
 for(const [el,k] of pins){
 let [x,z]=baliSpots[k]
 if(k==='relax')z=6
 if(k==='wear'){z=9;x=-311}
 if(k==='ride'){x=-325.5;z=-8}
 const [u,v]=project(x,.4,z)
 el.hidden=!show||u<0||u>100||v<0||v>100||p?.key===k&&k!=='wear'&&k!=='niu'
 if(!el.hidden){place(el,x,.4,z);el.style.left="clamp(60px,"+u+"%,calc(100% - 60px))"}
 }
 music.hidden=!show||p?.key!=='party';if(!music.hidden){music.textContent=sound?'Music On':'Music Off';place(music,-298,.3,10)}
 leave.hidden=!p||!show
 if(p&&show){
 const a=mineActor(),pt=a?.root.position
 if(!pt)return
 leave.textContent=({niu:'LEAVE HOSPITAL',reveal:'LEAVE RUNWAY',ride:'GET OFF',relax:'STAND UP',shop:'LEAVE SHOP'})[p.key]||'LEAVE'
 const [u,v]=project(pt.x,0,pt.z)
 leave.style.left=Math.min(86,Math.max(14,u))+'%';leave.style.top=Math.min(86,Math.max(10,v+10))+'%'
 if(p.key==='party'){const [mu,mv]=project(-298,.3,10);const center=Math.max(122,Math.min(world.clientWidth-122,mu*world.clientWidth/100));music.style.left=center-60+'px';leave.style.left=center+60+'px';music.style.top=leave.style.top=Math.min(86,Math.max(10,mv))+'%'}
 }
 if(!show)return
 for(const [m,z,i,w] of tide)m.position.z=z+w*Math.sin(time*(reduced?.35:1.3)+i*.34)
 floats.forEach((g,i)=>{g.position.y=.69+.14*Math.sin(time*2+i);g.rotation.z=.08*Math.sin(time+i);g.rotation.y=.28*Math.sin(time*.47+i)})
 for(const g of sandcastles.values())g.visible=false
 let party=false
 for(const [id,rec] of Object.entries(state.play)){
 if(rec.key==='castle')tower(id,rec)
 if(rec.key==='party')party=true
 }
 sunset.material.opacity+=((party?.96:0)-sunset.material.opacity)*.035
 duskSun.visible=party;duskSun.position.y=2+5*(1-sunset.material.opacity)
 if(p?.key==='party'&&beat!==Math.floor(time*3.3)){
 beat=Math.floor(time*3.3);note([392,494,587,659,587,494,440,330,392,440,494,587,523,494,440,330][beat%16],.29)
 if(beat%4===0)note(beat%8?165:196,.48)
 }
}
function dressBeach(a,g,suit,gear,drink,ride){
 const c=[pink,0x17b7b5,0x4e77c9,0x232746,0xf9c224][suit-5]||0x327ea8
 const b=(...p)=>box(g,...p)
 const limbs=[]
 if(suit!=null){
 const shorts=[7,22,23].includes(suit)
 b(0,.88,0,.69,.68,.46,0xfff2df,.1)
 b(0,.65,0,.74,shorts?.39:.18,.5,c)
 if(!shorts){
 b(0,1,0,.73,suit===6||suit===8?.45:.19,.49,c)
 for(let d of [-1,1]){
 b(d*.22,1.13,0,.078,.26,.51,c)
 b(d*.17,1.02,.25,.32,.24,.16,c,.08)
 if(suit===9){orb(g,d*.17,1.1,.35,.047,ink);b(d*.17,1,.36,.13,.06,.09,0xe27023)}
 }
 }
 for(let d of [-1,1]){
 const leg=group(g,d*.17,.6,0),arm=group(g,d*.44,1.12,0);limbs.push(leg,arm)
 box(leg,0,-.28,0,.3,.57,.35,0xfff2df);box(arm,0,-.29,0,.2,.64,.29,0xfff2df,.09)
 if(shorts)box(leg,0,-.09,0,.34,suit===22?.15:.36,.41,c)
 }
 if([6,7,8,23].includes(suit))for(let j=0;j<5;j++)b(-.27+j*.135,(shorts?.62:1)+Math.sin(j*4)*.088,.28,.086,.082,.04,j%2?ivory:fizz)
 }
 if(gear.eyes!=null){
 const i=gear.eyes
 for(const d of [-1,1]){
 b(d*.24,1.57,.44,i===4?.57:.44,i===0||i===4?.38:.28,.1,i===1?pink:i===2?fizz:i===3?d>0?violet:0x11d8cf:ink,.09)
 if(i===1)b(d*.24,1.48,.46,.23,.23,.1,pink).rotation.z=.785
 b(d*.24,1.61,.51,.11,.04,.02,ivory)
 }
 b(0,1.57,.46,.12,.055,.05,ink)
 }
 if(gear.hat===10){disc(g,0,2.11,0,.84,.11,sand);disc(g,0,2.24,0,.49,.27,0xefbb6b);disc(g,0,2.18,0,.5,.09,teak)}
 if(gear.hat===11)for(let i=0;i<10;i++)orb(g,.51*Math.sin(i*.628),1.96,.46*Math.cos(i*.628),.14,[pink,ivory,fizz][i%3])
 if(gear.bag!=null){b(-.62,.58,0,.56,.53,.36,wood);hoop(g,-.62,.87,0,.2,.035,sand)}
 if(drink||gear.drink!=null){orb(g,.55,.91,.41,.23,0x699034);disc(g,.55,1.05,.41,.19,.08,cream);b(.59,1.21,.43,.035,.39,.035,pink).rotation.z=-.25}
 if(gear.feet!=null)for(let d of [-1,1])box(limbs[d<0?0:2]||a.legs[d<0?0:1],0,-.53,.09,.37,.16,.54,0x0fadc2).name='baliShoe'
 if(ride!=null){const m=group(g,0,.38,0);m.scale.setScalar(.74);mount(m,ride)}
 return limbs
}
// The beach look is a temporary layer. Only a suit equipped off the beach travels.
function suitFor(a){
 if(!a)return
 const id=club.uid(a),pt=a.root.position
 const suit=beach(pt.x,pt.z)?state.style?.[id]??5:state.gear[id]?.suit
 return suit===-1?undefined:suit
}
function beachOn(i){
 return (baliSlot(i)==='suit'?suitFor(mineActor()):state.gear[myUid()]?.[baliSlot(i)])===i
}
window.restoreStreet=()=>send('street')
window.beachSuitName=a=>baliItems[suitFor(a)]
window.beachPortrait=(a,b)=>{
 const id=club.uid(a),gear=state.gear[id]||{},suit=suitFor(a)
 if(suit==null&&!Object.keys(gear).length)return
 const g=group(b,0,0,0);g.name='baliLook';g.userData.swim=suit!=null
 dressBeach({legs:[b.children[0],b.children[2]]},g,suit,gear,false,gear.float)
 return g
}
window.baliPose=a=>{
 const id=club.uid(a),pt=a.root.position,here=beach(pt.x,pt.z),p=state.play[id],gear=state.gear[id]||{}
 if(!here&&!Object.keys(gear).length&&!ward.has(a)&&a.lastSwim==null)return
 const water=here&&pt.z<shore(pt.x)&&!(Math.abs(pt.x+334)<1.65||Math.abs(pt.x+287)<1.65)&&!(Math.abs(pt.x+306)<8&&pt.z>=-12)
 const ride=southwest[a.liveRoom]||a.play||a.seat||p?.key==='relax'?null:p?.key==='ride'?p.item:gear.float
 const suit=suitFor(a)
 if(a.lastSwim!==suit){
  a.lastSwim=suit
  if(dialog.open&&content.querySelector('.facePreview')?.dataset.portraitOwner===id)queueMicrotask(()=>window.refreshPanel?.())
 }
 const look={...gear};if(p?.key==='relax')look.eyes??=0
 const key=JSON.stringify([look,suit,p?.key,ride])
 let r=ward.get(a)
 if(r?.key!==key){
 r?.g.removeFromParent()
 for(const leg of a.legs)leg.getObjectByName('baliShoe')?.removeFromParent()
 if(!here&&!Object.keys(gear).length){r?.rip.removeFromParent();ward.delete(a);return}
 const g=group(a.body,0,0,0),limbs=dressBeach(a,g,suit,look,p?.key==='drink'||p?.key==='relax',ride)
 g.name="baliLook";g.userData.swim=suit!=null;const rip=group(a.root,0,0,0)
 if(r)r.rip.removeFromParent()
 ring(rip,0,0,0,1,.042,ivory)
 for(let j=0;j<6;j++)orb(rip,1.04*Math.sin(j),.08,1.04*Math.cos(j),.09,ivory)
 r={g,limbs,key,rip};ward.set(a,r)
 }
 const body=a.body,old=body.position.clone(),q=body.quaternion.clone(),hidden=[]
 if(suit!=null){
 for(const o of body.children.slice(0,6))if(o.visible){hidden.push(o);o.visible=false}
 for(const o of body.children)if(!o.userData.hairstyle&&o.name==='garment'&&o.visible){hidden.push(o);o.visible=false}
 }
 const h=time*3+a.i
 r.limbs.forEach((l,j)=>{l.rotation.copy(body.children[j].rotation);if(water)l.rotation.x=Math.sin(h*2+j*3.1)*(j%2?1:.6);if(ride!=null&&j%2===0)l.rotation.x=-1.3})
 r.rip.visible=water
 if(water){r.rip.position.y=.24;r.rip.scale.setScalar((ride!=null?2.5:1.1)+.22*Math.sin(h));r.rip.rotation.y=h}
 if(ride!=null){body.position.y=.4+.18*Math.sin(h);body.rotation.z=.064*Math.sin(h)}
 else if(water){body.position.y=-.41+.13*Math.sin(h);body.rotation.x=.52;body.rotation.z=.09*Math.sin(h)}
 else if(p?.key==='relax'&&!a.manual&&!a.next){body.rotation.set(-1.29,0,0);body.position.y=1.11;body.position.z=1.25}
 else if(p?.key==='party'){body.position.y+=.43*Math.abs(Math.sin(h*1.8));body.rotation.z=.32*Math.sin(h*1.8);r.limbs.forEach((l,j)=>{if(j%2)l.rotation.x=-2.48+.42*Math.cos(h)})}
 restore.push(()=>{body.position.copy(old);body.quaternion.copy(q);for(const o of hidden)o.visible=true})
}
window.baliRestore=()=>{while(restore.length)restore.pop()()}
}
