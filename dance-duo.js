{
// Two shared, non-account performers. All pose changes last for one render only.
const hosts=[],undo=[],sin=Math.sin,cos=Math.cos
const notice=add(view,'button','','danceNotice')
notice.type='button';notice.hidden=true
function dancer(name,index){
 const root=group(scene,0,0,0),body=group(root,0,0,0)
 root.scale.setScalar(3)
 const hair=index?0x50212a:0x28192e,swim=index?0x02bcb7:0xf32f77,skin=0xfff4e7,gold=0xffc34b,white=0xfffdfa
 const arms=[],legs=[],spark=[]
 const B=(...a)=>box(body,...a),O=(...a)=>roundJP(body,...a)
 B(0,1.24,0,.69,.69,.46,skin,.095)
 B(0,1.41,0,.72,.18,.5,swim);B(0,1,0,.72,.19,.49,swim)
 B(0,1.92,0,.91,.78,.77,skin,.18)
 B(0,2.27,-.04,1,.34,.89,hair,.13);B(0,1.87,-.35,1,1.09,.32,hair,.16)
 B(-.19,2.19,.349,.64,.17,.17,hair,.08).rotation.z=.2
 if(index)O(.12,2.55,-.18,.34,.31,.32,hair)
 else for(let j=-2;j<=2;j++)B(j*.177,1.59,-.48,.26,1.27-.05*j*j,.17,hair,.08)
 for(const d of [-1,1]){
  const arm=group(body,d*.45,1.49,0),leg=group(body,d*.18,.96,0)
  arms.push(arm);legs.push(leg)
  box(arm,0,-.23,0,.215,.56,.31,skin,.09);box(arm,0,-.54,.04,.23,.23,.26,skin,.085)
  box(arm,0,-.425,0,.24,.07,.33,gold)
  box(leg,0,-.27,0,.299,.56,.36,skin)
  box(leg,0,-.58,0,.323,.105,.395,swim)
  box(leg,0,-.698,.094,.338,.182,.58,swim).rotation.x=.5
  box(leg,0,-.89,.29,.353,.14,.326,swim)
  box(leg,0,-.78,-.145,.071,.36,.082,gold)
  B(.25*d,1.53,.19,.063,.25,.092,swim).rotation.z=-d*.36
  B(.185*d,1.94,.383,.085,.137,.048,0x2e1825)
  B(.216*d,2.01,.39,.114,.026,.04,hair).rotation.z=.35*d
  O(.27*d,1.83,.38,.086,.043,.026,0xff9f99)
  O(.493*d,1.765,.12,.065,.091,.065,gold)
  O(.155*d,1.408,.25,.17,.114,.054,swim)
 }
 B(0,1.784,.392,.154,.04,.035,0xc63854)
 O(0,1.41,.312,.048,.048,.03,gold)
 for(let j=0;j<6;j++){let a=j*Math.PI/3
  O(.4+.174*cos(a),2.27+.174*sin(a),.396,.124,.124,.073,index?0xff8e58:white)
 }
 O(.4,2.27,.47,.098,.098,.061,gold)
 for(let i=0;i<9;i++)spark.push(box(root,0,0,0,.05,.11,.05,i%2?gold:swim))
 const tag=add(world,'span',name,'duoName')
 const hit=add(world,'button','','duoTarget'),go=add(world,'button','DANCE','duoGo')
 hit.type=go.type='button';hit.setAttribute('aria-label',name+' · double-tap to dance')
 hit.hidden=go.hidden=true
 let at=-1000
 for(const el of [hit,tag,go]){
  for(const ev of ['pointerdown','pointerup','pointermove','dblclick'])el.addEventListener(ev,e=>e.stopPropagation())
  if(el!==go)el.onclick=e=>{
   if(e.detail===0||e.timeStamp-at<600){for(const h of hosts)h.go.hidden=true;go.hidden=false;at=-1000}else at=e.timeStamp
  }
 }
 go.onclick=async()=>{
  if(!mineActor())return club.toast('Open your personal link to dance.')
  if(blocked||mineActor().liveRoom)return club.toast('Leave your activity first.')
  go.hidden=true
  await command('danceStart','',{partner:index})
  if(!active(current()))club.toast(name+' is busy. Try again shortly.')
 }
 return {root,body,arms,legs,tag,spark,name,hit,go}
}
hosts.push(dancer('Mei Juan',0),dancer('Ya Zhu',1))
let dances={},due=0,blocked=false,retry=0,ignored=0,requesting=false
const current=()=>dances[myUid()]
const active=v=>v&&v.until>nowLive()&&v.start!==ignored
window.dancingNow=a=>!!active(dances[club.uid(a)])
window.duoSync=data=>{
 dances=data.dances||{};due=data.danceDue||0
 const id=myUid()
 blocked=!!(data.pairs?.some(v=>v.host===id||v.guest===id)||data.bali?.play?.[id]||data.hk?.[id]||data.fz?.[id]?.jail||data.magic?.fx?.[id]||data.forms?.[id])
 
}
const letterOpen=()=>dialog.open&&dialog.classList.contains('parcelView')
let showing=false
function present(on){
 if(showing===on)return
 showing=on
 dialog.classList.toggle('danceIntermission',on&&letterOpen())
 if(on){
  if(!visible&&letterOpen())view.scrollIntoView({block:'center'})
  if(!reduced)view.animate([{filter:'brightness(1)'},{filter:'brightness(1.65) saturate(1.45)',offset:.22},{filter:'brightness(1)'}],{duration:550})
 }else{
  notice.hidden=true;view.classList.remove('duoScene');window.duoFocus=null
  if(paused)render(0)
 }
}
function dismiss(){
 const v=current()
 if(!active(v))return
 ignored=v.start;present(false)
 command('danceEnd','',{start:v.start})
}
for(const ev of ['pointerdown','keydown','click','wheel'])document.addEventListener(ev,e=>{
 if(!active(current()))return
 if(e.cancelable)e.preventDefault()
 e.stopImmediatePropagation();dismiss()
},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)dismiss()})
setInterval(async()=>{
 const a=mineActor(),t=performance.now()
 if(!a||document.hidden||!navigator.onLine)return
 if(active(current())){
  if(dialog.open&&!letterOpen()||a.liveRoom){dismiss();return}
  present(true)
  if(paused)render(0)
  return
 }
 present(false)
 if(view.classList.contains("cinema")||due<=0||requesting||nowLive()<due||retry>t||blocked||(!letterOpen()&&(dialog.open||!visible))||a.liveRoom||a.play||fingers.size||!a.root.visible||!a.body.visible)return
 requesting=true;retry=t+3500
 try{await command('danceStart');if(active(current()))present(true)}finally{requesting=false}
},500)
window.duoPose=()=>{
 window.duoFocus=null
 const now=nowLive()
 for(let i=0;i<2;i++){
  const h=hosts[i],entry=Object.entries(dances).find(([,v])=>v.host===i&&active(v)),a=entry&&actorFor(entry[0])
  const dancing=a&&!a.liveRoom&&a.root.visible
  const sec=dancing?(now-entry[1].start)/1000:now/1000+i*3
  const t=reduced?0:sec,beat=t*(dancing?6:2),sway=sin(beat),spin=dancing?.52*sin(t*2.25)+Math.PI*2*Math.max(0,Math.min(1,(t-4)/2)):sin(t*.74)*.48
  const lift=dancing?Math.max(0,Math.min(1,sec*2.6,(12-sec)*1.7)):0
  const p=dancing?a.root.position:null
  const other=dancing&&Object.entries(dances).find(([,v])=>v.host!==i&&active(v))
  const near=other&&actorFor(other[0])?.root.position
  const split=near&&p.distanceTo(near)<9?(p.x===near.x?(i?1:-1):Math.sign(p.x-near.x))*4.8*lift:0
  const x=dancing?p.x+split-1.4*lift:-302+i*7+sin(t*.57)*1.45,z=dancing?p.z:10+cos(t*.57)*1.18,y=dancing?p.y:deckY(x,z)
  h.root.position.set(x,y,z);h.root.rotation.y=spin
  h.body.position.y=Math.abs(sway)*.07;h.body.rotation.z=.053*sway
  for(let j=0;j<2;j++){
   const d=j?1:-1
   h.legs[j].rotation.x=d*sway*.31
   h.arms[j].rotation.x=dancing?-1.38-.12*lift:-.36+.28*sway*d
   h.arms[j].rotation.z=dancing?.54+.31*d:.46*d
  }
  h.spark.forEach((o,k)=>{o.visible=!!dancing;if(dancing){o.position.set(1.38*sin(t*2+k*2.4),.25+(t*.85+k*.58)%2.75,1.15*cos(t*2+k*2.4));o.rotation.z=t+k;o.scale.setScalar(1+5*Math.max(0,1-sec))}})
  const [u,v]=project(x,y+8.35,z)
  h.tag.hidden=!h.root.visible||u<0||u>100||v<0||v>100
  h.hit.hidden=h.tag.hidden||!!dancing
  if(h.hit.hidden)h.go.hidden=true
  if(!h.tag.hidden){place(h.tag,x,y+8.35,z);place(h.hit,x,y+4,z);place(h.go,x,y+1,z)}
  if(!dancing)continue
  const pos=p.clone(),q=a.root.quaternion.clone(),rot=a.body.quaternion.clone(),limbs=[...a.arms,...a.legs],before=limbs.map(o=>o.quaternion.clone())
  undo.push(()=>{p.copy(pos);a.root.quaternion.copy(q);a.body.quaternion.copy(rot);limbs.forEach((o,j)=>o.quaternion.copy(before[j]))})
  const dx=1.52*lift,dz=1.96*lift
  p.set(x+dx*cos(spin)+dz*sin(spin),y+lift*(3.04+.32*Math.abs(sway)),z+dz*cos(spin)-dx*sin(spin))
  a.root.rotation.set(0,spin,0);a.body.rotation.set(0,0,(-.34+.12*sway)*lift)
  limbs.forEach((o,j)=>o.rotation.set(j<2?-.65:-.96+.38*sin(beat+j),0,j<2?(j?1:-1)*(1.5+.34*sway):0))
  if(a===mineActor()){
   present(true)
   window.duoFocus={host:h.root,player:a,center:new T.Vector3(x+.6,y+4.45,z+.5),angle:-.22,tilt:.19}
   const text=sec<1.6?h.name+' is here! Let’s dance!':h.name+'  ·  Tap anywhere or press any key to leave'
   if(notice.textContent!==text)notice.textContent=text
  }
 }
 notice.hidden=!window.duoFocus
 if(view.classList.contains('duoScene')!==!!window.duoFocus)view.classList.toggle('duoScene',!!window.duoFocus)
}
window.duoRestore=()=>{while(undo.length)undo.pop()()}
}
