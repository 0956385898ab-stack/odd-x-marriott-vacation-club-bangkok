import {sceneHost} from './service/guides.mjs'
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
const lineCN=new T.CatmullRomCurve3([[-207,72],[-179,72],[-173,69],[-173,53],[-179,48],[-208,48],[-215,51],[-214,68],[-211,72]].map(([x,z])=>V(x,.34,z)),true)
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
const guides=[]
let chase,recall,lastReady=false,nextReady=0,ringAt=0
const reaction=add(world,'span','','cnPin')
reaction.hidden=true;reaction.style.pointerEvents='none'
function canChase(){
 const a=mineActor(),v=a?.root.position
 return !!(window.guideOpt&&v&&!document.hidden&&!dialog.open&&!a.liveRoom&&!a.play&&!a.manual&&!formsCN[myUid()]&&v.x>=-335&&v.x<=-178&&v.z>=51&&v.z<=57)
}
window.toggleChase=async()=>{
 const on=!window.guideOpt
 if(!on){window.guideOpt=false;lastReady=false}
 if(await command('guideConsent','',{on,ready:false}))club.toast('阿JEN & GEGE · Chases '+(on?'ON · Move away to dodge':'OFF'))
}
function readiness(){
 const ready=canChase(),now=performance.now()
 if(ready!==lastReady||ready&&now>=nextReady){
 lastReady=ready;nextReady=now+4200
 if(club.member())void command('guideReady','',{ready})
 }
}
document.addEventListener('visibilitychange',readiness)
new MutationObserver(readiness).observe(dialog,{attributes:true,attributeFilter:['open']})
function guideCN(name,index){
 const root=group(scene,0,0,0),skin=0xffd2ac,cloth=index?0x184561:0xb32456
 root.name=name;root.scale.setScalar(2.25)
 const B=(...a)=>box(root,...a),gold=0xffcd69
 B(0,1,0,.84,.99,.61,cloth);B(0,.71,0,.96,.14,.69,gold)
 B(0,1.94,0,1.07,.99,.89,skin,.12);B(0,2.35,0,1.16,.3,1,ink,.07)
 const legs=[],arms=[],eyes=[]
 for(let d of [-1,1]){
 eyes.push(B(d*.21,1.96,.46,.089,.14,.06,ink))
 const arm=group(root,d*.54,1.45,0)
 box(arm,0,-.31,0,.29,.63,.42,cloth);box(arm,0,-.68,0,.26,.19,.34,skin);arms.push(arm)
 legs.push(B(d*.23,.34,0,.34,.68,.48,ink))
 if(!index){
 B(d*.49,1.78,-.23,.25,1.18,.64,ink);orb(root,d*.5,2.44,0,.26,ink)
 for(let j=0;j<5;j++)orb(root,d*.54+.13*Math.sin(j*1.26),2.41+.13*Math.cos(j*1.26),.29,.104,j%2?ivory:0xff6089)
 B(d*.17,1.22,.32,.55,.11,.08,0x48dcc5).rotation.z=d*.54
 }else{
 B(d*.24,2.13,.46,.28,.06,.06,ink).rotation.z=d*.32
 B(d*.25,.94,.34,.11,.53,.06,brick)
 B(d*.57,2.46,0,.54,.1,.23,ink).rotation.z=d*.31
 }}
 if(!index){
 for(let j=0;j<3;j++)B(0,.55+.11*j,0,1.15-.09*j,.11,.84-j*.06,[0x1fc7cb,gold,cloth][j])
 for(let j=-3;j<=3;j++)B(j*.13,2.46,.46,.09,.13,.1,j%2?gold:ivory)
 }else{
 disc(root,0,2.49,0,.74,.14,brick);disc(root,0,2.63,0,.52,.22,ink);orb(root,0,2.82,0,.13,brick)
 for(let j=0;j<3;j++)B(0,1.35-j*.18,.32,.29,.06,.09,gold)
 }
 const mouth=B(0,1.72,.46,.22,.06,.05,brick)
 const lashes=Array.from({length:21},(_,j)=>B(0,0,0,.099,.105,.11,j%3?woodCN:gold))
 const stars=Array.from({length:9},(_,j)=>j%2?orb(root,0,0,0,.14,ivory,.66):B(0,0,0,.18,.18,.13,gold))
 const cloud=Array.from({length:6},()=>orb(root,0,0,0,.2,ivory,.44))
 const badge=add(world,'span',name,'cnPin');badge.hidden=true;badge.style.pointerEvents='none'
 const car=group(scene,0,0,0)
 box(car,0,0,0,3.8,.25,3.5,brick);for(const d of [-1,1]){box(car,d*1.72,6.15,0,.36,.25,3.5,gold);box(car,0,6.15,d*1.63,3.8,.25,.25,gold)}
 for(const d of [-1,1]){box(car,0,.61,1.63*d,3.8,.73,.16,cloth);for(const k of [-1,1])box(car,k*1.75,3,1.63*d,.14,6,.14,gold)}
 box(car,0,6,-(index?-1:1)*1.42,.2,.25,3,ink)
 guides.push(near=>{
 root.visible=near;badge.hidden=true;car.visible=false;if(!near)return
 const ms=nowLive(),t=ms/1000
 if(chase?.uid===myUid()&&!canChase()&&chase.i===index){recall={...sceneHost(ms,index,chase),i:index,at:ms};chase=null}
 const e=chase
 const p=sceneHost(ms,index,e)
 if(recall?.i===index&&ms-recall.at<3400){let w=Math.max(0,(ms-recall.at)/3400);p.x=recall.x*(1-w)+p.x*w;p.z=recall.z*(1-w)+p.z*w}
 const {x,z,mode}=p,ride=mode==='ride',run=mode==='run'||mode==='escape',laugh=mode==='laugh',swing=mode==='swing'
 const beat=t*(run?15:6),nearby=people.some(a=>a.root.visible&&Math.hypot(a.root.position.x-x,a.root.position.z-z)<6)
 const up=mode==='jump'?1.7*Math.abs(Math.sin(p.beat*Math.PI)):laugh?.61*Math.abs(Math.sin(t*10)):0
 root.position.set(x,p.y+.22+up+(ride||mode==='rest'?0:.14*Math.abs(Math.sin(beat))),z)
 root.rotation.y=laugh?t*5:Math.abs(p.face)===1?p.face*1.57:p.face
 if(!root.userData.shade){
 const materials=new Map()
 root.traverse(m=>{if(!m.isMesh)return
 if(!materials.has(m.material)){const a=m.material.clone();a.transparent=true;materials.set(m.material,a)}
 m.material=materials.get(m.material)})
 root.userData.shade=[...materials.values()].map(m=>[m,m.opacity]);root.userData.opacity=1
 }
 const me=mineActor()?.root.position
 const [sx,sy]=project(x,root.position.y+2.8,z),[px,py]=me?project(me.x,me.y+1.6,me.z):[999,999]
 const covered=me&&(Math.hypot(me.x-x,me.z-z)<3.1||Math.abs(sx-px)<7&&Math.abs(sy-py)<12)&&e?.i!==index&&!swing
 root.userData.opacity+=((covered?.36:1)-root.userData.opacity)*.16
 for(const [mat,opacity] of root.userData.shade){mat.opacity=opacity*root.userData.opacity;mat.depthWrite=root.userData.opacity>.84}
 root.rotation.z=laugh?.21*Math.sin(t*14):0
 car.visible=ride||mode==='lift';if(car.visible)car.position.set(x,p.y,z)
 mouth.scale.y=laugh||swing||up?4:1;eyes.forEach(m=>m.scale.y=swing?.4:up?1.65:1)
 legs.forEach((m,j)=>m.rotation.x=ride||mode==='rest'?-1.12:(j?1:-1)*(run?.85:.48)*Math.sin(beat))
 arms[0].rotation.z=laugh||mode==='wave'||nearby&&!run&&!ride?-2.35+.54*Math.cos(t*9):-.29
 arms[1].rotation.x=swing?-1.57:run?.8*Math.sin(beat):0
 const a=swing?Math.max(0,Math.sin(Math.PI*(p.beat-5.55)/.75)):0
 lashes.forEach((m,j)=>m.position.set(.59+.021*j+.11*Math.sin(j*.4+t*5),1.45-.68*Math.cos(arms[1].rotation.x)+j*(a*.046-.028)+.11*Math.sin(j*.6+t*9),-.68*Math.sin(arms[1].rotation.x)+j*(swing?.06:.038)))
 cloud.forEach((m,j)=>{m.visible=swing||mode==='jump';if(m.visible){const u=(t*2+j*.19)%1;m.position.set(.42+u*Math.sin(j),.66+u,swing?1.12:.46);m.scale.setScalar(.3+u)}})
 stars.forEach((m,j)=>{m.visible=!!up||swing;if(m.visible)m.position.set(Math.sin(j*5+t)*.94,2.81+.33*Math.sin(t*5+j),Math.cos(j*5+t)*.84)})
 const [u,v]=project(x,root.position.y+6.9,z)
 badge.hidden=!!mineActor()?.liveRoom||e?.i===index||u<4||u>96||v<6||v>92||dialog.open
 if(!badge.hidden)place(badge,x,root.position.y+6.9,z)
 })
}
function prankPose(a){
 if(!chase||chase.uid!==club.uid(a)||a.liveRoom||a===mineActor()&&!canChase())return
 const k=(nowLive()-chase.start-3650)/1350,p=a.root.position
 if(k<0||k>1||Math.hypot(p.x-chase.x,p.z-chase.z)>2.1)return
 if(ringAt!==chase.start){ringAt=chase.start;if(a===mineActor()){note(580,.11);note(855,.17)}}
 const before=a.body.position.y;a.body.position.y+=2*Math.sin(Math.PI*k);undoPrank=()=>a.body.position.y=before
 reaction.hidden=false;reaction.textContent='😮 '+chase.line;place(reaction,p.x,p.y+6+1.4*Math.sin(Math.PI*k),p.z)
 sparksCN.visible=true;sparksCN.position.copy(p)
 sparksCN.children.forEach((m,j)=>m.position.set(Math.sin(j*3)*k*3,1+k*4+Math.sin(j),Math.cos(j*3)*k*3))
}
let undoPrank
function buildCN(){
 guideCN('阿JEN',0);guideCN('GEGE',1)
 builtCN=true;buildWest();land=group(scene,0,0,0)
 const B=(...args)=>box(land,...args),O=(...args)=>orb(land,...args)
 B(-256,-.16,54,172,.32,47,0x92ad71)
 for(let i=0;i<86;i++)for(let j=0;j<4;j++)B(-341+i*2,.018,51+j*2,1.97,.052,1.97,[0xdabda2,0xc9ae97,0xd6b99f][(i*7+j)%3])
 function bamboo(x,z,h){B(x,h/2,z,.24,h,.24,0x699345);for(let i=0;i<4;i++)B(x+.38*(i%2?1:-1),h-i*.83,z,1.29,.44,.55,i%2?leafCN:0x8ac855).rotation.z=i%2?.56:-.56}
// Snowline follows a broken rock ridge. Each ring has an offset saddle and ledges.
 function mountain(x,z,h){
 const ring=(k,i)=>{
 const a=i*Math.PI/5,r=(1-k*.19)*(6+1.1*Math.sin(i*7+x))
 return V(x+r*Math.cos(a)+k*.38,h*(k*.18+(k?Math.sin(i*13+x+k)*.057:0)),z+r*.68*Math.sin(a)+Math.sin(k))}
 for(let k=0;k<=5;k++)for(let i=0;i<10;i++){
 const a=ring(k,i),b=ring(k,i+1),c=k===5?V(x+2,h,z):ring(k+1,i),d=k===5?c:ring(k+1,i+1)
 const geo=new T.BufferGeometry().setFromPoints([a,c,b,b,c,d]);geo.computeVertexNormals()
 geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(12),2))
 meshAt(land,geo,k>=4||k===3&&i%3===1?[0xfdfbfa,0xc5ddeb,0xe4eef6][i%3]:[0x526375,0x87919d,0x657887,0x697677][(i+k)%4],0,0,0)
 }}
 for(let i=0;i<13;i++)mountain(-338+i*5.9,32+Math.sin(i)*1.4,[7,10,8,13,16,21,14,18,13,11,16,9,7][i])
 for(let x=-243;x<-171;x+=2)bamboo(x,33+Math.sin(x),4+3*Math.abs(Math.cos(x)))
 B(-257,.055,54,23,.09,46,0x458c98)
 disc(land,-257,.12,43,9.2,.28,0x89a465)
 for(let side of [-1,1])for(let j=0;j<14;j++){
 const X=-257+side*(10+Math.sin(j)),Z=31+1.4*j,H=1.3+4.7*Math.abs(Math.sin(j*.45))*(1-j/15)
 O(X,H*.26,Z,1.75,j%2?0x526771:0x70878a).scale.set(.84,H*.52,1)
 O(X,H*.77,Z,.98,leafCN)
 if(j%3===0)bamboo(X,Z,H+2)
 }
 for(let i=0;i<38;i++){
 const x=-268+i*.6
 B(x,.09,54,.58,.16,8,woodCN)
 for(const d of [-1,1]){if(i%3===0)B(x,.86,54+d*4,.26,1.65,.26,brick);B(x,1.43,54+d*4,.6,.2,.21,honey)}
 if(i%2===0){const z=61+i*.4;O(x,.9,z,2.2,slate);bamboo(x,z,4+i%6);O(x,1,74-i*.24,1.51,leafCN)}
 }
 for(let i=0;i<8;i++){B(-260+i,.15,49,1,.25,6,0xe3c59a);O(-261+i*1.2,2,35,3,0x59716b)}
 const plates=group(scene,0,0,0)
 land.userData.labels=plates
 for(const [text,x,z,h,w] of [['LITTLE YUNNAN',-312,49,5,13],['LITTLE CHENGDU',-213,49,5,14],['YUNNAN–CHENGDU SKYWAY',-257,41,16,19]]){
 neon(plates,x,h,z,w,1.95,[text],x<-257?'#174954':'#711f21','#ffdf98')
 for(const d of [-1,1])B(x+w*.46*d,h/2,z-.4,.35,h,.36,woodCN)
 }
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
 if(!label)neon(plates,x,4.3,z+3.85,10,1.32,[title],'#392431','#ffdfaf')
 if(id==='village'){
 for(let j=-1;j<=1;j++){const X=x+4*j,h=j?3:6
 B(X,h/2,z,3.9,h,4,ivory);B(X,h-.45,z,4.2,1,4.25,brick)
 for(let d of [-1,1])B(X+d,1.6,z+2,.66,1.3,.2,woodCN)
 for(let k=0;k<3;k++)B(X,h+k*.43,z,4.7-k,.48,4.6-k,honey)
 }
 for(let j=-8;j<=8;j++)B(x+j*.77,5+j*j*.026,z+3,.71,.99,.1,[brick,0x008dab,honey,leafCN,ivory][(j+10)%5])
 disc(land,x,1.55,z+3,1.1,3,honey);for(let j=0;j<3;j++)disc(land,x,.25+j*1.4,z+3,1.2,.15,woodCN)
 }else if(id==='lijiang'){
 for(let j=-1;j<=1;j++){
 const X=x+j*5.6,Z=z+j*1.32
 pavilion(X,Z,4.7,3.1,woodCN,j?2:1,false)
 B(X,4,Z+2.7,5.2,.25,2,woodCN)
 for(let k=-4;k<=4;k++)B(X+k*.57,4.52,Z+3.55,.11,1,.12,brick)
 B(X,5,Z+3.55,5.2,.15,.15,honey)
 }
 }else if(id==='jinli'){
 for(let j=-1;j<=1;j++){
 let X=x+j*3.62
 B(X,3,z,3.56,6+2*Math.cos(j*2),4,brick)
 for(let k=-1;k<=1;k++){B(X+k,4,z+2,.75,1.8,.13,honey);O(X+k,2.65,z+3,.34,0xff4022);B(X+k,1,z+3,.9,1.5,1.3,woodCN);O(X+k,1.9,z+3,.33,ivory)}
 for(let k=0;k<4;k++)B(X,6+2*Math.cos(j*2)+k*.39,z,4.5-k*.35,.45,6-k*1.44,slate)
 B(X,3.4,z+2.5,4.2,.24,2.3,honey).rotation.x=.3
 }
 }else if(id==='alley'){
 for(let d of [-1,1])for(let j=0;j<3;j++){
 let X=x+d*(2.61+j*.51),Z=z+2-j*3
 B(X,2,Z,3,4,3,0x817e78);B(X,4,Z,3.44,.6,3.24,slate)
 for(let k=1;k<7;k++)B(X,k*.54,Z+1.51,3,.06,.08,0xbfb9ab)
 B(X-d*1.53,1.44,Z,.16,2.9,1.85,woodCN)}
 B(x,4,z+2,8,.64,1.8,slate)
 }else if(id==='erhai'){
 disc(land,x,.15,z,10,.26,0x3498aa,48).scale.x=1.68
 disc(land,x,.3,z,3.8,.6,0x99b770);pavilion(x,z,3.4,2.4,ivory,1,false)
 for(let j=0;j<40;j++){
 let t=j*.15708
 B(x+16.85*Math.sin(t),.27,z+10.1*Math.cos(t),2.8,.26,1,0xd6ba94).rotation.y=-Math.atan2(-10*Math.sin(t),16.85*Math.cos(t))
 }
 for(let j=0;j<9;j++)B(x,.58,z+10-j*.42,3.8,.34,.4,woodCN)
 waterfall=group(scene,x,0,z-6)
 for(let j=0;j<12;j++){const X=x+Math.sin(j)*15.92,Z=z+Math.cos(j)*9.25
 if(Z<47){O(X,.39,Z,.78,leafCN);for(let k=0;k<5;k++)O(X+.66*Math.sin(k*4),1,Z+.53*Math.cos(k*4),.22,k%2?honey:0xff97ae)}}
 for(let j=0;j<8;j++)box(waterfall,j*.48,3,0,.5,6+Math.sin(j),.57,j%2?0x99edee:0x60b7cc)
 for(let j=0;j<50;j++)box(waterfall,Math.sin(j*7)*13,.34,6+Math.cos(j*3)*6,1.3,.025,.09,0xb8faf1)
 }else if(id==='pandas'){
 for(let j=0;j<24;j++){let X=x+7*Math.cos(j*.28),Z=z-4+2*Math.sin(j*.28);bamboo(X,Z,3+j%5);O(X,.45,Z+1,.94,0x869676)}
 for(let j=-3;j<=3;j++)B(x+j,.35,z-1,1,.4,3,woodCN)
 animal=panda(scene,x,0,z,2.45);panda(land,x+4,0,z+1,1.12);panda(land,x-4,0,z,.98)
 }else if(id==='huntY'||id==='huntC'){
 for(let j=0;j<18;j++){const a=x+5*Math.sin(j*4),b=z+3*Math.cos(j*3)
 if(id==='huntC'){bamboo(a,b,5+j%5);if(j<3)panda(land,x+(j-1)*4,0,z+Math.sin(j*4)*2,.81)}
 else{disc(land,a,1,b,.38,2,ivory);O(a,2,b,1+j%3*.32,j%2?brick:honey).scale.y=.56;O(a,2.66,b,.25,ivory)}}
 }else{
 const open=['flowers','puer','gardenCN','operaCN','trainCN','jade','bamboo'].includes(id)
 pavilion(x,z,id==='operaCN'?11:8,id==='operaCN'?6:4,id==='cdShop'?brick:woodCN,['ynShop','cdShop','tilesCN'].includes(id)?2:1,open)
 if(id==='trainCN'||id==='bamboo'){
 for(let j=-4;j<=4;j++)B(x+j,4.41,z+3.6,.96,.58,.92,j%2?ivory:leafCN)
 for(let d of [-1,1])bamboo(x+4.7*d,z,6)
 }
 if(id==='puer'||id==='gardenCN'){
 const tone=id==='puer'?0x347462:0xb52c2e
 for(let d of [-1,1]){let X=x+d*3.24
 disc(land,X,1.94,z+4,.08,3.9,woodCN)
 meshAt(land,new T.ConeGeometry(2.13,1.17,12),tone,X,4,z+4)
 O(X,4.58,z+4,.18,honey)}
 }
 if(id==='operaCN'){
 for(let j=0;j<4;j++)B(x,8.18+j*.38,z,8-j,.43,5-j, j===0?honey:0x882635)
 for(let d of [-1,1])for(let k=0;k<3;k++)O(x+d*5,2+k*1.5,z+3.4,.54,0xf84323)
 neon(plates,x,6.83,z+3.9,9,1.16,['SICHUAN OPERA'],'#841829','#ffde74')
 }
 if(id==='chili'||id==='fungi'){
 const spicy=id==='chili'
 for(let d of [-1,1]){
 if(spicy){for(let j=0;j<5;j++)O(x+d*(3.1+j*.15),3.22-j*.32,z+3.52,.29,0xe83317).scale.y=1.72}
 else{disc(land,x+d*3,5.8,z,.62,1.7,ivory);O(x+d*3,6.54,z,1.5,0xca5532).scale.y=.63}
 }
 }
 if(id==='flowers')for(let j=0;j<24;j++)O(x+j%8-3.5,.66+Math.floor(j/8)*.65,z+3-j/8,.49,[0xff6386,honey,ivory,0x9959ca][j%4])
 if(id==='operaCN'){B(x,3,z-2,10,6,.44,brick);B(x,.26,z+4,10,.51,4,brick);for(let d of [-1,1])B(x+d*4,3,z+1,1.48,6,.45,brick)}
 if(id==='gardenCN'||id==='puer')for(let j of [-1,1]){disc(land,x+j*2,1,z+2,1.4,.24,woodCN);disc(land,x+j*2,.5,z+2,.3,1,woodCN);disc(land,x+j*2,1.33,z+2,.31,.45,ivory)}
 if(id==='operaCN'){
 for(let j=-10;j<=10;j++){B(x+j*.52,4,z-.6,.54,7,.54,j%2?0xb71c29:0x8a1422);O(x+j*.52,7.2,z+1,.24,honey)}
 for(let d of [-1,1]){B(x+d*5,4,z+3,.63,8,.65,honey);O(x+d*4.7,6,z+3,.61,ivory)}
 }
 if(id==='flowers')for(let j=-6;j<=6;j++){const X=x+j*.88;disc(land,X,.39,z+4,.44,.78,woodCN);for(let k=0;k<5;k++)O(X+.33*Math.sin(k*4),1+.3*Math.cos(k),z+4+.4*Math.cos(k*4),.26,[0xf47ca3,honey,ivory,0xa56bbd,brick][k])}
 if(id==='chili'||id==='fungi'){
 const steam=group(scene,x,1.93,z+4)
 for(let j=0;j<12;j++)orb(steam,0,0,0,.16,j%2?ivory:honey,.58)
 guides.push(near=>{steam.visible=near;if(near)steam.children.forEach((m,j)=>{let v=(elapsed*.58+j/12)%1;m.position.set(1.22*Math.sin(j*4+v),2.4*v*v,Math.cos(j));m.scale.setScalar(.36+Math.sin(v*Math.PI))})})
 disc(land,x,.72,z+4,3,.44,woodCN);disc(land,x,1.25,z+4,2.16,.82,ink);disc(land,x,1.7,z+4,2,.17,id==='chili'?0xf33312:honey)
 for(let j=0;j<8;j++){let q=j*Math.PI/4;disc(land,x+3.6*Math.sin(q),.38,z+4+3.6*Math.cos(q),.73,.76,woodCN);B(x+1.48*Math.sin(q),1.87,z+4+1.48*Math.cos(q),.71,.23,.3,j%2?brick:ivory).rotation.y=q}
 disc(land,x,5.61,z+3,1.5,1,ink);disc(land,x,6.15,z+3,1.36,.13,id==='chili'?brick:honey);for(let j=-1;j<=1;j++)O(x+j*.73,6.3,z+3,.38,ivory)}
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
const exitCN=actionButton(control,'EXIT',()=>command('leave',mineActor()?.liveRoom||'fungi'))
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
 
 return
 }
 async function playCN(choice){
 if(await command('play',id,{choice})){stopCamera();tracking=a;following=true;targetPerson=a;zoom=68/Math.max(28,aspect*22);move(false)}
 }
 if(id==='chili'){
 openPanel();add(content,'h2',title);add(content,'p','Spicy Madness · Choose your heat')
 ;['1 · Mild','2 · Medium Spicy','3 · Sichuan Spicy','4 · Extreme Spicy','5 · Dragon Hellfire'].forEach((t,i)=>actionButton(content,t,()=>{dialog.close();playCN(i)}).className='chip')
 actionButton(content,'Cancel',()=>dialog.close()).className='chip';return
 }
 if(['operaCN','chili','gardenCN'].includes(id)&&sound){audioCtx??=new AudioContext();audioCtx.resume()}
 playCN(0)
}
for(const [id,[title,label,x,z]] of Object.entries(southwest)){
 if(!label)continue
 const pin=actionButton(world,title,()=>{if(pin.dataset.open==='yes'||entry.until>performance.now())enter(id);else{for(const o of pinsCN)o.until=0;entry.until=performance.now()+5500}})
 const entry={pin,id,title,label,x,z:id==="erhai"?46:z,until:0}
 pin.hidden=true;pin.className='cnPin';pin.dataset.cn=id;pinsCN.push(entry)
}
for(let k=0;k<3;k++){
 const b=actionButton(world,'',()=>command('interact',mineActor()?.liveRoom,{pick:k}))
 b.className='cnPick';b.hidden=true;objects.push(b)
}
async function revealCN(win){
 const uid=myUid(),item=window.goods.find(i=>i.sw===win.n)
 if(!item||!uid)return
 for(let j=0;j<3&&!club.one('claim',uid+'_'+item.id);j++){
 try{await club.sync()}catch{}
 if(!club.one('claim',uid+'_'+item.id))await new Promise(done=>setTimeout(done,900))
 }
 if(uid!==myUid()||!club.one('claim',uid+'_'+item.id)){if(uid===myUid())club.toast('Check your Backpack after reconnecting.');return}
 phase=performance.now()+2300
 openPanel()
 const card=add(content,'div')
 card.style.cssText='background:radial-gradient(ellipse at center,#fff7c1,#ffcd76 48%,#8e2422 82%);border:4px double #ffd685;text-align:center;text-shadow:0 2px 4px #42150d;border-radius:22px;color:white;padding:16px;overflow:auto;max-height:76dvh'
 add(card,'strong',win.complete?'COLLECTION COMPLETE':'CONGRATULATIONS!')
 add(card,'h2',win.complete?'All six masks collected':'RARE MASK UNLOCKED').style.color='white'
 if(!win.complete)add(card,'div','You have received:')
 const stage=add(card,'div');stage.style.cssText='height:195px;overflow:hidden;display:grid;place-items:center'
 window.paintAvatar(stage,mineActor(),{mask:item},225,true)
 stage.querySelector('canvas,img')?.style.setProperty('transform','scale(1.65) translateY(9%)');stage.animate([{transform:'scale(.35) rotate(-12deg)'},{transform:'scale(1.1)'},{transform:'scale(1)'}],{duration:770})
 const label=add(card,'div',item.name);label.style.cssText='background:#481726;color:#ffe6a0;font:bold 20px Georgia;padding:10px;border-radius:12px'
 if(win.master&&!win.complete)add(card,'strong','+ Legendary Face-Changing Master Mask')
 add(card,'p',win.complete?'Your full collection is in your Backpack.':'Permanently added to your Backpack!').style.color='white'
 actionButton(card,'EQUIP NOW',async()=>{if(uid!==myUid())return;if(!club.isOn(item))await club.togglePin(item);dialog.close()}).className='chip'
 actionButton(card,'CONTINUE EXPLORING',()=>dialog.close()).className='chip'
}
window.southSync=(data,initial)=>{
 window.guideOpt=!!data.guideAllowed;chase=data.guideEvent;recall=data.guideRecall
 formsCN=data.cnForms||{}
 rooms=Object.fromEntries(data.rooms.filter(r=>southwest[r.id]).map(r=>[r.id,r]))
 const win=data.cnWin
 if(win&&win.at!==lastAward){
 lastAward=win.at
 if(!initial&&data.now-win.at<20000)void revealCN(win)
 }
}
let activeCN
const sparksCN=group(scene,0,0,0)
for(let j=0;j<28;j++)box(sparksCN,0,0,0,.14,.34,.14,j%2?honey:ivory)
sparksCN.visible=false
window.southTick=()=>{
 reaction.hidden=true;readiness()
 sparksCN.visible=performance.now()<phase
 if(sparksCN.visible){
 const t=1-(phase-performance.now())/2300
 sparksCN.position.copy(mineActor()?.root.position||V(-249,0,69))
 sparksCN.children.forEach((o,j)=>{o.position.set(Math.sin(j*2.4)*t*6,2+13*t-14*t*t+Math.sin(j)*t*3,Math.cos(j*2.4)*t*6);o.rotation.z=t*7+j})
 }
 const a=mineActor(),id=a?.liveRoom,seat=rooms[id]?.seats.find(p=>p.uid===myUid()),near=cx< -138&&cy<4&&cy> -74
 if((near||seat)&&!builtCN)buildCN()
 for(const draw of guides)draw(near)
 palaceTick?.(near,elapsed)
 if(land){land.userData.labels.visible=near;waterfall.position.x=-288+.52*Math.sin(elapsed);if(animal)animal.rotation.x=0;land.visible=animal.visible=waterfall.visible=near;animal.rotation.z=.08*Math.sin(elapsed*2);waterfall.scale.y=1+.04*Math.sin(elapsed*5)}
 for(const o of pinsCN){
 const {pin,x,z}=o,[u,v]=project(x,1,z+4)
 pin.hidden=!near||!!seat||!!formsCN[myUid()]||u<0||u>100||v<0||v>100
 if(pin.hidden)continue
 const open=o.until>performance.now()||a&&Math.hypot(a.root.position.x-x,a.root.position.z-z-4)<5
 if(!pin.title)pin.title=o.title;if(!pin.hasAttribute('aria-label'))pin.setAttribute('aria-label',o.title+' · '+o.label)
 const text=(o.id!=='treasureCN'&&!open&&(innerWidth<720||zoom<1.15)?'＋':o.title)+(open?'\n'+o.label.toUpperCase():'')
 if(pin.textContent!==text)pin.textContent=text
 if(pin.dataset.open!==(open?'yes':'no'))pin.dataset.open=open?'yes':'no';place(pin,x,1,z+4)
 }
 const form=!id&&formsCN[myUid()]
 control.hidden=!seat&&!form
 exitCN.textContent=form?'RESTORE MY CHARACTER':id==='chili'?'COOL DOWN':seat&&seat.at>nowLive()?'CANCEL':'EXIT'
 if(form)status.textContent=species[form.choice]+' · '+Math.ceil((form.until-nowLive())/1000)+'s'
 if(activeCN!==id){activeCN=id;extra.replaceChildren();extra.className='';if(id==='tilesCN'&&seat)tileGame(seat)}
 if(seat)status.textContent=(['jade','bamboo'].includes(id)?'YUNNAN–CHENGDU SKYWAY':southwest[id][0])+' · '+Math.max(0,Math.ceil((seat.until-nowLive())/1000))+'s'
 if(seat&&rooms[id].depart)status.textContent+=' · '+rooms[id].seats.length+'/6 · '+(seat.at>nowLive()?'Departs in '+Math.ceil((seat.at-nowLive())/1000)+'s':'On board')
 if(seat&&id==='gardenCN'&&seat.until-nowLive()<4000)status.textContent=['TEA MASTER','TEA FOUNTAIN','TEA DISASTER'][seat.choice]
 if(seat&&id==='flowers'&&seat.found.length===3)status.textContent='Flower crown · 3/3'
 objects.forEach((b,j)=>{
 b.hidden=!seat||!['huntY','huntC','flowers'].includes(id)||seat.found.includes(j)
 if(!b.hidden){const [,,x,z]=southwest[id];b.textContent=id==='huntY'?'🍄':id==='flowers'?'🌺':'🐼';place(b,x+(j-1)*4,1.6,z+Math.sin(j*4)*2)}
 })
}
const species=['Red Panda','Golden Monkey','Asian Elephant','Green Peacock','Giant Panda','Golden Takin']
let formsCN={}
function beast(n){
 const g=group(scene,0,0,0),b=group(g,0,0,0),tail=group(b,0,1,-.72),feet=[],ears=[],jet=[]
 const c=[0xc84922,0xffa123,0x8494ab,0x138979,ivory,0xc78b42,0x422b26][n],h=n===2?1.9:n===3?.8:1.35
 const R=(...a)=>roundJP(b,...a)
 box(b,0,h*.65,0,h,h,1.95,c,.32)
 box(b,0,h+.46,.75,n===4?2:1.5,1.35,1.35,c,.28)
 for(let d of [-1,1]){
 if(n!==3)ears.push(R(.74*d,h+.84,.68,n===2?1.37:.49,n===2?1.83:.57,.44,n===4?ink:c))
 if(n===4||n===0||n===1)R(.34*d,h+.54,1.4,.57,.62,.16,n===4?ink:ivory)
 R(.32*d,h+.57,1.5,.21,.27,.13,n===4?ivory:ink)
 for(let e of [-1,1])feet.push(box(b,.39*d,.35,.57*e,.42,.72,.51,n===2?c:ink,.15))
 if(n>=5){box(b,d*.93,h+1,.68,.86,.26,.3,ivory).rotation.z=d*.46;box(b,d*1.3,h+1.42,.68,.17,.7,.22,ivory).rotation.z=-d*.22}
 }
 R(0,h+.21,1.44,.53,.32,.33,n===3?honey:ink)
 if(n===0||n===1)for(let j=0;j<8;j++)box(tail,0,.15*j,-j*.29,n?.3:.74,n?.3:.8,.46,j%2?c:n?honey:woodCN,.14)
 if(n===2)for(let j=0;j<9;j++){R(0,2.13-.17*j+.058*Math.max(0,j-4)**2,1.63+j*.133,.45,.46,.44,c);jet.push(orb(b,0,0,0,.11,0x70dcff))}
 if(n===3)for(let j=-7;j<=7;j++){
 const stem=group(tail,0,0,0);stem.rotation.z=j*.18
 roundJP(stem,0,1.85,0,.7,4,.36,j%2?0x109c83:0x22b591)
 for(let k=0;k<3;k++)roundJP(stem,0,3.36,.16+k*.05,.63-k*.17,.84-k*.23,.12,[honey,0x19eaff,0x242483][k])
 }
 if(n===6)for(let j=-5;j<=5;j++)box(b,j*.17,.82,0,.19,1.25+.3*Math.cos(j),2.1,woodCN,.06)
 const smoke=Array.from({length:18},(_,j)=>orb(g,0,0,0,.4,[honey,0xee7db6,0x72eeff][j%3]))
 g.userData.act=t=>{
 const q=t*(n===5?12:6),r=t%5
 b.position.y=.24+Math.abs(Math.sin(q))*(n===1?.87:n===0?.51:.17)
 b.position.z=n===5?Math.sin(t*3)*.75:0
 b.rotation.x=n===1&&r<1?r*6.283:0;b.rotation.z=n===4&&r<1?r*6.283:.065*Math.sin(q)
 tail.rotation.y=.52*Math.sin(q*.64);if(n===3)tail.scale.x=.65+.34*Math.cos(t*3)
 feet.forEach((m,j)=>m.rotation.x=.58*Math.sin(q+j*2))
 ears.forEach((m,j)=>m.rotation.y=(j?1:-1)*.36*Math.sin(q))
 jet.forEach((m,j)=>{const k=(t+j/9)%1;m.position.set(.25*Math.sin(j),1.66+6*k-6*k*k,2.7+2*k)})
 smoke.forEach((m,j)=>{m.visible=t<1.6;if(m.visible)m.position.set(2*t*Math.sin(j*3),t*2+j%3,2*t*Math.cos(j*3))})
 }
 return g
}
function vehicleCN(id,p,g,t,f,pos){
 const boat=id==='erhai',dir=id==='jade'?1:-1,q=f*Math.PI*2
 if(boat)pos.set(-288+11.5*Math.sin(q),.68+.095*Math.sin(t*3),40+6.8*Math.cos(q))
 else{pos.copy(cable(dir===1?f:1-f));pos.y-=6;pos.z+=dir*2.85}
 const yaw=boat?Math.atan2(11.5*Math.cos(q),-6.8*Math.sin(q)):0
 g.position.copy(pos);g.rotation.y=yaw
 g.visible=p.slot===Math.min(...rooms[id].seats.map(s=>s.slot))
 g.scale.set(boat?1.65:1.23,1,boat?1.4:1.72)
 if(boat)g.children.slice(-10).forEach((m,j)=>{let k=(t+j*.1)%1;m.position.set((j%2?1:-1)*(1.2+k),-.25,-1.7-k*2);m.scale.x=.8+k})
 pos.add(V((p.slot%3-1)*1.48,0,(Math.floor(p.slot/3)-.5)*2.05).applyAxisAngle(V(0,1,0),yaw))
 return yaw
}
function teaRig(g){
 const pot=group(g,0,0,0)
 roundJP(pot,0,0,0,.95,.84,.91,0x2caf99);disc(pot,0,.42,0,.32,.1,honey)
 beam(pot,V(.25,0,0),V(1.98,.81,0),.13,honey)
 const stream=Array.from({length:22},()=>orb(g,0,0,0,.067,0xffcd68))
 const cup=disc(g,-.64,.81,1,.31,.46,ivory)
 g.userData.pour=(t,kind,small)=>{
 const end=t>11&&!small,spin=small?0:t<4?t*4:t<8?Math.PI:0
 pot.scale.setScalar(small?.53:1);pot.rotation.y=spin;pot.rotation.z=-.59+.32*Math.cos(t*3)
 pot.position.set(.69,small?1.46:2+.81*Math.sin(t*2),spin===Math.PI?-.74:.72)
 const tip=V(1.98,.81,0).multiplyScalar(pot.scale.x).applyEuler(pot.rotation).add(pot.position)
 cup.position.y=small&&t>7?1.47:.81
 stream.forEach((m,j)=>{let f=(j+t*16)%22/22;m.position.copy(tip).lerp(end&&kind===2?V(0,1.87,0):cup.position,f)
 m.position.y+=Math.sin(f*Math.PI)*(small?.41:end&&kind===1?5:1.91)
 if(small&&t>7){m.position.copy(cup.position);m.position.y+=2*f;m.position.x+=.23*Math.cos(j+t)}
 if(end&&kind===0)m.position.set(3*Math.sin(j)*f,7*f*(1-f)+2,3*Math.cos(j)*f)
 if(end&&kind===2)m.position.y-=3*Math.max(0,f-.63)})
 }
}
function flameRig(g,n){
 const fire=Array.from({length:32},(_,j)=>orb(g,0,0,0,1,[0xff4921,0xff9c1d,0xffeb74,0xed3013][j%4]))
 const dragon=group(g,0,0,0);dragon.visible=n===4
 if(n===4){
 box(dragon,0,0,0,1.5,1.3,2,brick,.26);box(dragon,0,-.38,1,.98,.58,1.12,honey)
 for(let d of [-1,1]){box(dragon,d*.51,.86,0,.22,1.4,.23,honey).rotation.z=-d*.4;orb(dragon,d*.38,.2,1,.21,ivory)}
 }
 g.userData.burn=t=>{
 dragon.position.set(.8*Math.sin(t*6),2.8+.55*Math.cos(t*7),2.43)
 fire.forEach((m,j)=>{
 const f=(j*.618+t*1.68)%1,tail=j>22,nose=j<7
 m.visible=n>0&&(!tail||n>=3)&&(n>=2||nose)
 m.position.set(.4*Math.sin(j*7+t*4),1.48+f*.52,.55+f*(n===4?5:1.22))
 if(!nose)m.position.set(Math.cos(j*3+t*3)*.84,f*(n===4?6.1:n+1),tail?-f*5:Math.sin(j*3+t*3)*.8)
 const r=(.12+n*.105)*(1-.76*f);m.scale.set(r,nose?r:r*2.6,nose?r*2:r)
 })
 }
}
function prop(id,p){
 const g=group(scene,0,0,0),B=(...args)=>box(g,...args)
 if(['jade','bamboo'].includes(id)){
 B(0,-.14,0,4.2,.32,3.6,brick);for(let d of [-1,1]){B(d*1.97,4.45,0,.36,.33,3.9,honey);B(0,4.45,d*1.8,4.4,.33,.35,honey)}
 for(let d of [-1,1]){for(let s of [-1,1])B(d*1.93,2.2,s*1.6,.16,4.4,.16,brick);B(0,.55,d*1.68,4.1,1,.18,brick);B(d*1.93,.55,0,.18,1,3.28,brick)}
 B(0,5.2,0,.22,1.5,.22,ink);B(0,6,0,.23,.22,4.18,ink);B(0,.51,0,2.9,.46,1.42,woodCN)
 }else if(id==='trainCN'||id==='erhai'){
 B(0,-.12,0,3,.45,5,id==='trainCN'?leafCN:woodCN)
 for(let d of [-1,1]){B(d*1.4,.4,0,.2,.77,5,honey);if(id==='trainCN')for(let k of [-1,1])box(g,d*1.55,-.4,k*1.5,.31,.88,.88,ink,.19)}
 if(id==='erhai'){
 B(0,-.32,0,2.52,.52,4.85,woodCN)
 for(const k of [-1,1]){B(0,.27,k*2.44,2.99,.55,.26,brick);B(0,.47,k*2.44,3,.14,.28,honey);B(0,.2,k*.78,2.55,.45,.5,0xba714e)}
 for(let i=0;i<10;i++)box(g,0,0,0,.66,.055,.09,ivory)
 }
 if(id==='trainCN')panda(g,0,.1,1.98,.87)
 }else if(id==='operaCN'){
 southWear(g,12);g.userData.faces=[]
 for(let j=0;j<6;j++){const face=group(g,0,0,.16);southWear(face,16+j);g.userData.faces.push(face)}
 for(let d of [-1,1]){const cone=orb(g,1.2*d,1,0,1,0xffc25e,.18);cone.scale.set(.8,3,.8);cone.rotation.z=d*.36}
 }else if(id==='village')return beast(6)
 else if(id==='puer'||id==='gardenCN')teaRig(g)
 else if(id==='chili'){flameRig(g,p.choice);for(let d of [-1,1])orb(g,d*.49,2,.42,.115,0x73eaff);for(let d of [-1,1])orb(g,d*.31,1.45,.4,.12+.05*p.choice,brick)}
 else if(id==='pandas')B(.55,1,-.7,.15,2,.15,0x83cf46).rotation.z=.6
 else if(['gardenCN','puer','tilesCN'].includes(id)){B(0,.3,0,1,.6,.9,woodCN);disc(g,.45,1.21,.57,.18,.31,ivory)}
 if(['operaCN','fungi','chili'].includes(id))for(let j=0;j<16;j++)orb(g,0,0,0,.095,id==='chili'?(p.choice===2?brick:ivory):id==='operaCN'?j%2?honey:ivory:[honey,0xfe4493,0x78cfff,0x64edac][j%4])
 return g
}
const restoreCN=[],restoreTint=[],rainbow=[0xff5151,0xf9c346,0x40cf8a,0x4fbffe,0xbe71f1].map(color=>new T.MeshStandardMaterial({color}))
window.undoSouth=()=>{undoPrank?.();undoPrank=null;for(const o of restoreCN)o.visible=true;restoreCN.length=0;for(const [o,m] of restoreTint)o.material=m;restoreTint.length=0}
window.southPose=a=>{
 prankPose(a)
 const form=!a.liveRoom&&formsCN[club.uid(a)],id=form?'fungi':a.liveRoom,p=form||rooms[id]?.seats.find(s=>s.uid===club.uid(a))
 if(a.cn&&a.cn.at!==p?.at){a.cn.g.removeFromParent();a.cn.g.traverse(o=>{if(o.isMesh&&['SphereGeometry','CylinderGeometry'].includes(o.geometry.type))o.geometry.dispose()});a.cn=null;normalPose(a)}
 if(!p)return
 if(!a.cn){a.cn={at:p.at,g:form?beast(p.choice):prop(id,p)};if(a===mineActor()&&!tracking){tracking=a;following=true}}
 if(id==='jade'||id==='bamboo'||id==='trainCN'||id==='erhai')for(const f of [a.familiar,a.twinFamiliar])if(f)f.visible=true
 if(id==='operaCN'){for(const o of a.body.children)if(o.name==='garment'&&!o.userData.hairstyle&&o.visible){o.visible=false;restoreCN.push(o)}}
 const g=a.cn.g,t=Math.max(0,(nowLive()-p.at)/1000),[,,x,z,len]=southwest[id],f=Math.min(1,t/len),pos=a.root.position
 if(form){g.position.copy(pos);g.rotation.y=a.root.rotation.y;g.userData.act(t);if(a.body.visible){a.body.visible=false;restoreCN.push(a.body)}return}
 let yaw=0,scale=a.body.scale.x,sit=false
 pos.set(x+(p.slot%4-1.5)*2.4,.15,z+4+Math.floor(p.slot/4)*2)
 pos.x=x+[0,-3,3,-5,0,-3,3,-5][p.slot]
 if(['jade','bamboo','erhai'].includes(id)){yaw=vehicleCN(id,p,g,t,f,pos);sit=true}
 if(id==='trainCN'){const q=f*6.283185-p.slot*.175;pos.copy(rail(q));pos.y+=.63;const ahead=rail(q+.012);yaw=Math.atan2(ahead.x-pos.x,ahead.z-pos.z);scale=1;sit=true}
 if(id==='village'){pos.set(x+9*Math.sin(f*6.283),.12,70+1.25*Math.cos(f*6.283));yaw=Math.atan2(9*Math.cos(f*6.283),-2*Math.sin(f*6.283));sit=true;g.userData.act(t)}
 if(id==='chili'){
 const n=p.choice,q=[1,7,2,6,0,3,5,4][p.slot]*Math.PI/4
 pos.set(x+4*Math.sin(q),.18,z+4+4*Math.cos(q));yaw=q+Math.PI;sit=true
 if(t>1&&n>=2){const r=(t-1)*(n*.38),k=Math.min(1,t-1)
 const path=[[x+3.6,69],[x+6.8,69],[x+6.8,58],[x-6.8,58],[x-6.8,69],[x-3.6,69]],u=(t-1)*(.38+n*.22)%6,i=Math.floor(u),v=path[i],w=path[(i+1)%6];pos.lerp(V(v[0]+(w[0]-v[0])*(u-i),.25+.42*Math.abs(Math.sin(t*12)),v[1]+(w[1]-v[1])*(u-i)),k)
 yaw=Math.atan2(w[0]-v[0],w[1]-v[1]);sit=false;a.legs.forEach((l,j)=>l.rotation.x=(j?1:-1)*Math.sin(t*18))}
 if(n===1)pos.y+=Math.abs(Math.sin(t*9))*.66
 if(n===4&&a===mineActor()&&a.cn.beat!==Math.floor(t)){a.cn.beat=Math.floor(t);note(110+t*5,.15)}
 g.userData.burn(t)
 }
 if(id==='gardenCN'||id==='puer'){g.userData.pour(t,p.choice,id==='puer');if(id==='gardenCN')yaw=t<9?Math.sin(t*2)*2:0}
 if(['puer','gardenCN','tilesCN'].includes(id)){sit=id!=='gardenCN';a.arms[1].rotation.x=-1.25+.45*Math.sin(t*2)}
 if(sit){a.body.position.y=id==='village'?2.15:.51;a.body.scale.setScalar(1.25)}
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
 if(id==='chili'){m.visible=j<8+p.choice*3;m.position.set(.37*Math.sin(j+t),1.6+u*(p.choice===0?.7:1.95),.65+u*.49);m.scale.setScalar(1.2+u*1.55)}
 else{m.visible=id==='operaCN'||p.choice!==0;m.position.set(1.15*Math.sin(t*3+j),u*3,1.15*Math.cos(t*3+j))}
 })
 a.root.rotation.y=yaw;if(['jade','bamboo','erhai'].includes(id))return;g.position.copy(pos);g.rotation.y=yaw;g.scale.setScalar(scale)
}
}
