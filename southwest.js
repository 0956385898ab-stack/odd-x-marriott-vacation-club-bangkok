function southWear(g,n,limbs,rig){
 const B=(...a)=>box(g,...a),O=(...a)=>orb(g,...a),red=0xc62836,gold=0xffc448,black=0x201d2c,white=0xfff4d8,green=0x369774
 if(n>=16&&n<=22){
 const c=[red,0x1678c5,gold,green,0xa69fde,0x612888,0xff8f15][n-16]
 B(0,1.55,.434,.97,.79,.125,c,.15)
 for(const d of [-1,1]){
 B(d*.23,1.62,.525,.43,.21,.06,black,.06).rotation.z=d*.47
 B(d*.215,1.595,.565,.22,.077,.04,white)
 for(let j=0;j<2+n%3;j++)B(d*(.21+.073*j),1.32+.045*j,.534,.063,.23,.05,j%2?black:white).rotation.z=-d*.53
 if(n>=18)B(d*.47,1.9,.45,.095,.22+(n-18)*.09,.09,gold).rotation.z=-d*.55
 }
 B(0,1.86,.55,.18,.18,.055,n===18?red:gold).rotation.z=n*.47
 B(0,1.28,.56,.27,.065,.05,black)
 if(n===22)for(let j=-3;j<=3;j++)O(j*.135,2.15-.02*j*j,.37,.12,j%2?gold:red)
 return
 }
 if([0,8,9,12].includes(n)){
 const c=n===0?0x087d88:n===12?red:white
 B(0,.89,0,.82,.76,.61,c,.09)
 for(const d of [-1,1]){
 B(.18*d,1,.327,.1,.61,.08,n===0?gold:black).rotation.z=-d*.72
 if(limbs)box(rig(limbs[d<0?1:3]),0,-.18,0,.3,.53,.42,n===0?red:black)
 if(n===9||n===8){O(d*.42,2.16,0,.23,black);if(n===9)O(d*.24,1.6,.406,.147,black)}
 }
 if(n===9||n===8)B(0,2,0,1.11,.32,1,white,.12)
 if(n!==8)for(let j=0;j<4;j++)B(0,.64-j*.122,0,.86+j*.065,.138,.69,j===3?gold:c)
 if(n===12){B(0,.8,-.49,1.44,1.56,.13,red);for(let j=-2;j<=2;j++)O(j*.22,2.22,.25,.15,gold)}
 }
 if(n===1||n===7){g=group(g,n===7?.95:0,n===7?.41:2.27,0);g.scale.setScalar(n===7?.62:1);disc(g,0,0,0,.26,.62,white);orb(g,0,.2,0,.78,red).scale.y=.56;for(let j=0;j<8;j++)orb(g,.58*Math.cos(j),.42,.58*Math.sin(j),.11,white)}
 if(n===2||n===13||n===23)for(let j=0;j<10;j++){
 const x=Math.sin(j),z=Math.cos(j)
 O(n===23?.62+x*.19:x*.53,n===23?1+j*.02:2.09,n===23?.51+z*.2:z*.43,.145,n===13?red:[0xff8095,gold,white][j%3]).scale.y=n===13?2:1
 }
 if(n===3){B(0,.74,-.55,1.47,1.53,.17,0x659bca);for(let j=-3;j<=3;j++)B(j*.19,1.29,-.66,.25,.36,.15,white).rotation.z=.77}
 if(n===4||n===11)for(let j=-2;j<=2;j++){disc(g,j*.18,.87,-.58,.12,n===4?.76:1.25,n===4?0xad6431:green);B(0,.91,-.72,1,.13,.09,gold)}
 if(n===5||n===10)for(let j of [0,2]){const shoe=rig(limbs[j]);box(shoe,0,-.47,.16,.43,.34,.74,n===5?red:white,.08);for(let d of [-1,1])orb(shoe,d*.12,-.33,.4,.092,n===5?gold:black)}
 if(n===6)for(let d of [-1,1])for(let j of [0,1])O(d*(.88-.23*j),1.49-j*.8,-.55,.59,j?0x3099e5:0xb979ef).scale.set(1,1.12,.22)
 if(n===14){disc(g,0,2.21,0,.68,.32,black);disc(g,0,2.39,0,.61,.06,red);for(let j=0;j<6;j++)O(.4*Math.sin(j),2.44,.4*Math.cos(j),.12,j%2?green:gold)}
 if(n===15){O(.78,.76,.27,.36,red);disc(g,.78,.76,.27,.09,1,gold)}
}
{
const woodCN=0x73392b,slate=0x364353,brick=0xb53927,ivory=0xffefca,honey=0xffb542,leafCN=0x397258
let palaceTick, builtCN=false,land,waterfall,animal,rooms={},lastAward,phase=0
const lineCN=new T.CatmullRomCurve3([[-207,72],[-179,72],[-173,69],[-173,53],[-179,48],[-218,48],[-250,48],[-256,52],[-256,68],[-249,72]].map(([x,z])=>V(x,.34,z)),true)
const rail=t=>lineCN.getPointAt(((t/(2*Math.PI))%1+1)%1)
function panda(g,x,y,z,r){
 const a=group(g,x,y,z);a.scale.setScalar(r)
 box(a,0,.77,0,1.35,1.48,1.14,ivory,.26);box(a,0,1.9,0,1.88,1.47,1.48,ivory,.31)
 for(const d of [-1,1]){
 orb(a,d*.74,2.53,0,.36,ink);orb(a,d*.4,1.96,.71,.27,ink).scale.y=1.23;orb(a,d*.39,2.02,.957,.07,ivory)
 box(a,d*.73,.92,.22,.44,1,.64,ink,.13).rotation.z=d*.43
 orb(a,d*.51,.26,.54,.42,ink)}
 orb(a,0,1.62,.78,.16,ink);return a
}
function buildCN(){
 builtCN=true;buildWest();land=group(scene,0,0,0)
 const B=(...args)=>box(land,...args),O=(...args)=>orb(land,...args)
 B(-256,-.16,54,172,.32,47,0x92ad71)
 for(let i=0;i<86;i++)for(let j=0;j<4;j++)B(-341+i*2,.018,51+j*2,1.97,.052,1.97,[0xdabda2,0xc9ae97,0xd6b99f][(i*7+j)%3])
 function bamboo(x,z,h){B(x,h/2,z,.24,h,.24,0x699345);for(let i=0;i<4;i++)B(x+.38*(i%2?1:-1),h-i*.83,z,1.29,.44,.55,i%2?leafCN:0x8ac855).rotation.z=i%2?.56:-.56}
 function mountain(x,z,h){
 for(let j=0;j<4;j++){let m=meshAt(land,new T.CylinderGeometry((4-j)*1.14,(5-j)*1.4,h/4+.25,7),j===3?0xfffaef:[0x586857,0x707e7c,0x91969b][j],x,h*(j+.5)/4,z);m.rotation.y=x}
 }
 for(let i=0;i<24;i++){let x=-337+7*i;if(i<10)mountain(x,34,6+Math.abs(Math.cos(i*1.23))*9);else for(let j=0;j<4;j++)bamboo(x+j,34+Math.sin(j),5+j)}
 for(let i=0;i<48;i++){const x=-340+3.5*i;B(x,1.4,76,.5,3,.55,woodCN);for(let j=0;j<3;j++)B(x,2+j,76,3.5-j*.89,1.75,3.2-j*.78,j%2?0x548763:leafCN,.31)}
 for(let i=0;i<12;i++){let x=-339+14*i;B(x,2,49,.24,4,.24,woodCN);B(x,4,49,.97,1.25,.97,honey,.12);B(x,4.77,49,1.37,.23,1.4,slate);for(let j=0;j<4;j++)O(x+j*.66,.63,49,.55,j%2?0xe98793:leafCN)}
 function pavilion(x,z,w,h,c,tier,open){
 for(let j=0;j<tier;j++){
 let y=.3+j*(h+1)
 B(x,y,z,w+.6,.4,6.5,0xb3937c)
 if(!open||j)B(x,y+h/2,z-1,w,h,4.3,c)
 for(let d of [-1,1]){
 for(let k of [-1,1])B(x+d*(w/2-.3),y+h/2,z+k*2.55,.44,h,.44,brick)
 if(!open){B(x+d*w*.29,y+h*.55,z+1.22,w*.28,h*.52,.21,honey);for(let k=-2;k<=2;k++)B(x+d*w*.29+k*w*.056,y+h*.55,z+1.36,.085,h*.54,.11,woodCN)}
 O(x+d*w*.4,y+h-.84,z+3,.57,0xf34222).scale.y=1.28
 B(x+d*w*.4,y+h-1.5,z+3,.17,.56,.17,honey)
 }
 for(let k=0;k<5;k++){B(x,y+h+k*.41,z,w+2-k*.6,.48,7.8-k*1.56,k===0?woodCN:slate);for(let d of [-1,1])B(x+d*(w/2+.89),y+h+.2,z+d*(3-k*1.46),1.18,.34,1.4,slate).rotation.z=d*.44}
 if(!open)B(x,y+h*.42,z+1.25,1.96,h*.84,.35,woodCN)
 w*=.78
 }
 }
 for(const [id,[title,label,x,z]] of Object.entries(southwest)){
 if(id==='treasureCN'){palaceTick=treasureHall(land,x,z);continue}
 B(x,.012,z<54?47:60,4,.065,9,0xd6bfa6)
 if(['lijiang','jinli','alley','village'].includes(id)){
 for(let j of (id==="village"||id==="jinli"?[0]:[-1,1]))pavilion(x+j*3.14,z+j,4.96,id==='village'?4.3:3.3,id==='alley'?ivory:woodCN,j===1||id==='jinli'?2:1,false)
 }else if(id==='erhai'){
 disc(land,x,.13,z,6.3,.24,0x46bcca).scale.x=1.92
 for(let j=0;j<16;j++)B(x+Math.cos(j)*9,.29,z+Math.sin(j)*4,1.7,.06,.14,0xb8faf1)
 for(let j=0;j<10;j++)B(x-9+j*.61,.44+Math.sin(j*.35),z+1,.63,.29,2.55,woodCN)
 waterfall=group(scene,x,0,z-6)
 for(let j=0;j<8;j++)box(waterfall,j*.48,3,0,.5,6+Math.sin(j),.57,j%2?0x99edee:0x60b7cc)
 }else if(id==='pandas'){
 animal=panda(scene,x,0,z,2.45);panda(land,x+4,0,z+1,1.12);panda(land,x-4,0,z,.98)
 }else if(id==='huntY'||id==='huntC'){
 for(let j=0;j<18;j++){const a=x+5*Math.sin(j*4),b=z+3*Math.cos(j*3)
 if(id==='huntC')bamboo(a,b,5+j%5)
 else{disc(land,a,1,b,.38,2,ivory);O(a,2,b,1+j%3*.32,j%2?brick:honey).scale.y=.56;O(a,2.66,b,.25,ivory)}}
 }else{
 const open=['flowers','puer','gardenCN','operaCN','trainCN','jade','bamboo'].includes(id)
 pavilion(x,z,id==='operaCN'?11:8,id==='operaCN'?6:4,id==='cdShop'?brick:woodCN,['ynShop','cdShop','tilesCN'].includes(id)?2:1,open)
 if(id==='flowers')for(let j=0;j<24;j++)O(x+j%8-3.5,.66+Math.floor(j/8)*.65,z+3-j/8,.49,[0xff6386,honey,ivory,0x9959ca][j%4])
 if(id==='operaCN'){B(x,3,z-2,10,6,.44,brick);B(x,.26,z+4,10,.51,4,brick);for(let d of [-1,1])B(x+d*4,3,z+1,1.48,6,.45,brick)}
 if(id==='gardenCN'||id==='puer')for(let j of [-1,1]){disc(land,x+j*2,1,z+2,1.4,.24,woodCN);disc(land,x+j*2,.5,z+2,.3,1,woodCN);disc(land,x+j*2,1.33,z+2,.31,.45,ivory)}
 if(id==='chili'||id==='fungi'){disc(land,x,5.61,z+3,1.5,1,ink);disc(land,x,6.15,z+3,1.36,.13,id==='chili'?brick:honey);for(let j=-1;j<=1;j++)O(x+j*.73,6.3,z+3,.38,ivory)}
 if(id==='trainCN'||id==='cdShop')panda(land,x,4.6,z+3,.91)
 }
 }
 for(let i=0;i<120;i++){
 const t=i*Math.PI/60,p=rail(t),q=rail(t+Math.PI/60)
 const side=V(q.z-p.z,0,p.x-q.x).normalize().multiplyScalar(.56)
 for(const d of [-1,1])beam(land,p.clone().addScaledVector(side,d),q.clone().addScaledVector(side,d),.15,slate)
 B(p.x,.19,p.z,1.85,.18,.41,woodCN).rotation.y=Math.atan2(q.x-p.x,q.z-p.z)
 }
 for(let i=0;i<36;i++)beam(land,cable(i/36),cable((i+1)/36),.17,ink)
 for(let i=0;i<=4;i++){let p=cable(i/4);B(p.x,p.y/2,38,.53,p.y,.55,slate);B(p.x,p.y,39.5,.52,.52,4,slate)}
 // Timber galleries, hanging lanterns and a carved ridge above the street.
 for(const [id,[,,x,z]] of Object.entries(southwest)){
 if(['treasureCN','erhai','huntY','huntC','pandas'].includes(id))continue
 const upper=z<54,dy=upper?0:1
 for(let d of [-1,1]){
 const a=x+d*4.55
 B(a,.51,z+3.5,1.6,.91,1.44,0x99624c)
 for(let j=0;j<5;j++){const h=.48+Math.sin(j*3+x)*.2
 B(a+Math.sin(j*4)*.52,1.13,z+3.5+.47*Math.cos(j),.48,h+.58,.48,j%2?0x5c8646:0x89a353,.08)
 O(a+.52*Math.sin(j*4),1.46+h*.6,z+3.5+.47*Math.cos(j),.23,j%2?0xff8776:0xffce6d)}
 }
 if(!upper&&id!=='operaCN'){
 for(let j=-3;j<=3;j++){
 B(x+j,3.93,z+3.01,.92,.73,.21,id==='ynShop'?0x1c8287:id==='puer'?0x488362:brick)
 B(x+j,3.62,z+3.13,.88,.07,.08,honey)}
 for(let d of [-1,1]){B(x+d*3.31,2.17,z+3.3,.18,4.2,.15,woodCN)
 B(x+d*3.31,2.22,z+3.33,.76,1.6,.66,honey,.12)
 for(let k=0;k<4;k++)B(x+d*3.31,1.42+.53*k,z+3.33,.84,.087,.73,brick)}
 }
 }
 for(let x=-338;x<-173;x+=16){
 for(let d of [-1,1]){
 let z=54+d*5.6
 B(x,.23,z,4,.44,1.36,0xb08465)
 for(let j=0;j<6;j++)B(x-1.56+.62*j,.77,z,.81,.85+.3*Math.sin(x+j),1.14,j%2?leafCN:0x739342,.19)
 }
 }
 for(let x=-331;x<-172;x+=31){
 for(let d of [-1,1])B(x,3.46,54+d*5,.29,7,.29,woodCN)
 for(let j=-5;j<=5;j++){
 const y=5.7+j*j*.052
 B(x,y,54+j,.088,.12,1.1,woodCN)
 if(j%2){O(x,y-.59,54+j,.44,0xf84222).scale.y=1.26;B(x,y-1.23,54+j,.1,.36,.1,honey)}
 }
 }
 for(let i=0;i<10;i++){
 const x=-321+i*12
 for(let j=0;j<3;j++)O(x+j*1.6,6+Math.sin(i+j),34.5,1.54,0xf9f1df).scale.set(1.55,.52,1.13)
 }
 // Gate arch and timber walkway over the stream
 B(-321,.09,42,3,.15,15,0x4ca9af)
 for(let j=-4;j<=4;j++){
 const y=.19+.68*Math.cos(j*.37)
 B(-321+j*.75,y,46,.73,.32,3,woodCN)
 for(let d of [-1,1]){B(-321+j*.75,y+.69,46+d*1.44,.12,1.49,.13,brick);B(-321+j*.75,y+1.31,46+d*1.44,.8,.16,.22,brick)}
 }
 consolidate(land)
}
function cable(t){return V(-309+108*t,11+6*Math.sin(t*Math.PI),41)}
const pinsCN=[],objects=[],control=add(view,'div','','cnControl')
control.hidden=true
const exitCN=actionButton(control,'EXIT',()=>command('leave',mineActor()?.liveRoom))
const status=add(control,'span'),extra=add(control,'div')
function tileGame(seat){
 const deck=seat.deck?.map(i=>'東南西北中發'[i])
 if(!deck)return
 let last
 extra.className='tileSet'
 for(const [index,t] of deck.entries()){
 const el=actionButton(extra,'🀫',async()=>{
 if(el.disabled)return
 el.disabled=true;el.textContent=t
 if(!last){last=el;return}
 const pair=last;last=null
 if(pair.textContent===t){
 extra.inert=true
 try{
 if(await command('interact','tilesCN',{left:+pair.dataset.tile,right:index}))el.style.opacity=pair.style.opacity='.3'
 else{el.disabled=pair.disabled=false;el.textContent=pair.textContent='🀫'}
 }finally{extra.inert=false}
 }
 else setTimeout(()=>{el.disabled=pair.disabled=false;el.textContent=pair.textContent='🀫'},650)
 })
 el.dataset.tile=index
 if(seat.found.includes(index)){el.textContent=t;el.disabled=true;el.style.opacity='.3'}
 }
}
async function enter(id){
 const a=mineActor(),[title,label,x,z,seconds]=southwest[id]
 if(!a)return club.toast('Use your personal link to play.')
 if(a.liveRoom){if(!confirm('Leave your current activity?')||!await command('leave',a.liveRoom))return}
 if(!seconds){
 if(!await command('jump','',{x,z:z+5}))return
 if(id==='treasureCN')return window.coinShop('china')
 if(['ynShop','cdShop','flowers'].includes(id)){club.storeView(id==='cdShop'?95:94);if(id==='flowers')content.querySelector('[data-item="sw-2"]')?.click()}
 else{club.toast(title);travel(x,1-z*.6,27,true)}
 return
 }
 async function playCN(choice){
 if(await command('play',id,{choice})){stopCamera();tracking=a;following=true;targetPerson=a;zoom=68/Math.max(28,aspect*22);move(false)}
 }
 if(id==='fungi'||id==='chili'){
 openPanel();add(content,'h2',title);add(content,'p','Choose a 30-second effect')
 ;(id==='fungi'?['Giant mushroom','Rainbow sparkle','Fairy dust']:['Mild','Spicy','Extreme']).forEach((t,i)=>actionButton(content,t,()=>{dialog.close();playCN(i)}).className='chip')
 actionButton(content,'Cancel',()=>dialog.close()).className='chip';return
 }
 if(id==='operaCN'&&sound){audioCtx??=new AudioContext();audioCtx.resume()}
 playCN(0)
}
for(const [id,[title,label,x,z]] of Object.entries(southwest)){
 const pin=actionButton(world,title,()=>{if(pin.dataset.open==='yes'||entry.until>performance.now())enter(id);else{for(const o of pinsCN)o.until=0;entry.until=performance.now()+5500}})
 const entry={pin,id,title,label,x,z,until:0}
 pin.hidden=true;pin.className='cnPin';pin.dataset.cn=id;pinsCN.push(entry)
}
for(let k=0;k<3;k++){
 const b=actionButton(world,'',()=>command('interact',mineActor()?.liveRoom,{pick:k}))
 b.className='cnPick';b.hidden=true;objects.push(b)
}
window.southSync=(data,initial)=>{
 rooms=Object.fromEntries(data.rooms.filter(r=>southwest[r.id]).map(r=>[r.id,r]))
 const win=data.cnWin
 if(win&&win.at!==lastAward){
 lastAward=win.at
 if(!initial&&data.now-win.at<20000){club.sync();club.toast('RARE MASK UNLOCKED · '+window.goods.find(i=>i.sw===win.n).name+(win.master?' · Legendary Master!':''));phase=performance.now()+2300}
 }
}
let activeCN
const sparksCN=group(scene,0,0,0)
for(let j=0;j<28;j++)box(sparksCN,0,0,0,.14,.34,.14,j%2?honey:ivory)
sparksCN.visible=false
window.southTick=()=>{
 sparksCN.visible=performance.now()<phase
 if(sparksCN.visible){
 const t=1-(phase-performance.now())/2300
 sparksCN.position.copy(mineActor()?.root.position||V(-249,0,69))
 sparksCN.children.forEach((o,j)=>{o.position.set(Math.sin(j*2.4)*t*6,2+13*t-14*t*t+Math.sin(j)*t*3,Math.cos(j*2.4)*t*6);o.rotation.z=t*7+j})
 }
 const a=mineActor(),id=a?.liveRoom,seat=rooms[id]?.seats.find(p=>p.uid===myUid()),near=cx< -138&&cy<4&&cy> -74
 if((near||seat)&&!builtCN)buildCN()
 palaceTick?.(near,elapsed)
 if(land){if(animal)animal.rotation.x=0;land.visible=animal.visible=waterfall.visible=near;animal.rotation.z=.08*Math.sin(elapsed*2);waterfall.scale.y=1+.04*Math.sin(elapsed*5)}
 for(const o of pinsCN){
 const {pin,x,z}=o,[u,v]=project(x,1,z+4)
 pin.hidden=!near||!!seat||u<0||u>100||v<0||v>100
 if(pin.hidden)continue
 const open=o.until>performance.now()||a&&Math.hypot(a.root.position.x-x,a.root.position.z-z-4)<5
 if(!pin.title)pin.title=o.title;if(!pin.hasAttribute('aria-label'))pin.setAttribute('aria-label',o.title+' · '+o.label)
 const text=(o.id!=='treasureCN'&&!open&&(innerWidth<720||zoom<1.15)?'＋':o.title)+(open?'\n'+o.label.toUpperCase():'')
 if(pin.textContent!==text)pin.textContent=text
 if(pin.dataset.open!==(open?'yes':'no'))pin.dataset.open=open?'yes':'no';place(pin,x,1,z+4)
 }
 control.hidden=!seat
 if(activeCN!==id){activeCN=id;extra.replaceChildren();extra.className='';if(id==='tilesCN'&&seat)tileGame(seat)}
 if(seat)status.textContent=(['jade','bamboo'].includes(id)?'YUNNAN–CHENGDU SKYWAY':southwest[id][0])+' · '+Math.max(0,Math.ceil((seat.until-nowLive())/1000))+'s'
 objects.forEach((b,j)=>{
 b.hidden=!seat||!['huntY','huntC'].includes(id)||seat.found.includes(j)
 if(!b.hidden){const [,,x,z]=southwest[id];b.textContent=id==='huntY'?'🍄':'🎋';place(b,x+(j-1)*4,1.6,z+Math.sin(j*4)*2)}
 })
}
function prop(id,p){
 const g=group(scene,0,0,0),B=(...args)=>box(g,...args)
 if(['jade','bamboo'].includes(id)){
 B(0,-.14,0,4.2,.32,3.6,brick);B(0,4.45,0,4.4,.33,3.9,honey)
 for(let d of [-1,1]){for(let s of [-1,1])B(d*1.93,2.2,s*1.6,.16,4.4,.16,brick);B(0,.55,d*1.68,4.1,1,.18,brick);B(d*1.93,.55,0,.18,1,3.28,brick)}
 B(0,5.2,0,.22,1.5,.22,ink);B(0,6,0,.23,.22,4.18,ink);B(0,.51,0,2.9,.46,1.42,woodCN)
 }else if(id==='trainCN'||id==='erhai'){
 B(0,-.12,0,3,.45,5,id==='trainCN'?leafCN:woodCN)
 for(let d of [-1,1]){B(d*1.4,.4,0,.2,.77,5,honey);if(id==='trainCN')for(let k of [-1,1])box(g,d*1.55,-.4,k*1.5,.31,.88,.88,ink,.19)}
 if(id==='trainCN')panda(g,0,.1,1.98,.87)
 }else if(id==='operaCN'){
 southWear(g,12);g.userData.faces=[]
 for(let j=0;j<6;j++){const face=group(g,0,0,.16);southWear(face,16+j);g.userData.faces.push(face)}
 for(let d of [-1,1]){const cone=orb(g,1.2*d,1,0,1,0xffc25e,.18);cone.scale.set(.8,3,.8);cone.rotation.z=d*.36}
 }else if(id==='fungi'&&!p.choice)southWear(g,1)
 else if(id==='chili'){for(let d of [-1,1])orb(g,d*.31,1.45,.4,.12+.05*p.choice,brick)}
 else if(id==='pandas')B(.55,1,-.7,.15,2,.15,0x83cf46).rotation.z=.6
 else if(['gardenCN','puer','tilesCN'].includes(id)){B(0,.3,0,1,.6,.9,woodCN);disc(g,.45,1.21,.57,.18,.31,ivory)}
 if(['operaCN','fungi','chili'].includes(id))for(let j=0;j<16;j++)orb(g,0,0,0,.095,id==='chili'?(p.choice===2?brick:ivory):id==='operaCN'?j%2?honey:ivory:[honey,0xfe4493,0x78cfff,0x64edac][j%4])
 return g
}
const restoreCN=[],restoreTint=[],rainbow=[0xff5151,0xf9c346,0x40cf8a,0x4fbffe,0xbe71f1].map(color=>new T.MeshStandardMaterial({color}))
window.undoSouth=()=>{for(const o of restoreCN)o.visible=true;restoreCN.length=0;for(const [o,m] of restoreTint)o.material=m;restoreTint.length=0}
window.southPose=a=>{
 const id=a.liveRoom,p=rooms[id]?.seats.find(s=>s.uid===club.uid(a))
 if(a.cn&&a.cn.at!==p?.at){a.cn.g.removeFromParent();a.cn.g.traverse(o=>{if(o.isMesh&&['SphereGeometry','CylinderGeometry'].includes(o.geometry.type))o.geometry.dispose()});a.cn=null;normalPose(a)}
 if(!p)return
 if(!a.cn){a.cn={at:p.at,g:prop(id,p)};if(a===mineActor()&&!tracking){tracking=a;following=true}}
 if(id==='jade'||id==='bamboo'||id==='trainCN'||id==='erhai')for(const f of [a.familiar,a.twinFamiliar])if(f)f.visible=true
 if(id==='operaCN'){for(const o of a.body.children)if(o.name==='garment'&&!o.userData.hairstyle&&o.visible){o.visible=false;restoreCN.push(o)}}
 const g=a.cn.g,t=Math.max(0,(nowLive()-p.at)/1000),[,,x,z,len]=southwest[id],f=Math.min(1,t/len),pos=a.root.position
 let yaw=0,scale=a.body.scale.x,sit=false
 pos.set(x+(p.slot%4-1.5)*2.4,.15,z+4+Math.floor(p.slot/4)*2)
 pos.x=x+[0,-3,3,-5,0,-3,3,-5][p.slot]
 if(id==='jade'||id==='bamboo'){pos.copy(cable(id==='jade'?f:1-f));pos.y-=6;pos.z+=(id==='jade'?1:-1)*1.95;pos.x+=p.slot*(id==='jade'?-1:1)*4.35*Math.sin(Math.PI*f);scale=1;sit=true}
 if(id==='trainCN'){const q=f*6.283185-p.slot*.175;pos.copy(rail(q));pos.y+=.63;const ahead=rail(q+.012);yaw=Math.atan2(ahead.x-pos.x,ahead.z-pos.z);scale=1;sit=true}
 if(id==='erhai'){const q=f*6.283185+p.slot*.785;pos.set(x+7*Math.sin(q),.64+.13*Math.sin(t*3),z+3.3*Math.cos(q));yaw=Math.atan2(7*Math.cos(q),-3.3*Math.sin(q));scale=1;sit=true}
 if(['puer','gardenCN','tilesCN'].includes(id)){sit=true;a.arms[1].rotation.x=-1.25+.45*Math.sin(t*2)}
 if(sit){a.body.position.y=.51;a.body.scale.setScalar(1.25)}
 if(sit)for(const leg of a.legs)leg.rotation.x=-1.18
 if(id==='pandas'){yaw=Math.PI;pos.z=z+5;a.arms[0].rotation.x=-1.3+.38*Math.sin(t*4);if(animal)animal.rotation.x=.22*Math.abs(Math.sin(t*3))}
 if(id==='operaCN'){
 pos.y=.65+.22*Math.abs(Math.sin(t*5));yaw=.49*Math.sin(t*4)
 const n=Math.floor(t*1.6)%6
 g.userData.faces.forEach((o,j)=>o.visible=j===n)
 if(n!==a.cn.n&&a===mineActor())note([392,523,587,784,880,1047][n],.28)
 a.cn.n=n
 for(let j=0;j<2;j++)a.arms[j].rotation.z=(j?1:-1)*(1+.5*Math.sin(t*5))
 }
 if(id==='fungi'&&p.choice===1){for(const o of a.body.children)if(o.isMesh&&o.visible){const mat=o.material;o.material=rainbow[Math.floor(t*5)%rainbow.length];restoreTint.push([o,mat])}}
 if(['operaCN','fungi','chili'].includes(id))g.children.slice(-16).forEach((m,j)=>{
 const u=(j/16+t*.72)%1
 if(id==='chili'){m.visible=j<5+p.choice*5;m.position.set(.25*Math.sin(j),1.35+u*(p.choice===2?.43:1.65),.56+u*p.choice*1.4);if(p.choice===2)m.scale.set(.7,1,2.8)}
 else{m.visible=id==='operaCN'||p.choice!==0;m.position.set(1.15*Math.sin(t*3+j),u*3,1.15*Math.cos(t*3+j))}
 })
 a.root.rotation.y=yaw;g.position.copy(pos);g.rotation.y=yaw;g.scale.setScalar(scale)
}
}
