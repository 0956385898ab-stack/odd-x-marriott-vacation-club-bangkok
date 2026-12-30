{
 const titles=['Bangkok Tuk-Tuk','Golden Buddha','Tom Yum Noodles','Mango Sticky Rice','Young Coconut','Thai Milk Tea']
 const gold=0xffbc34,red=0xe33934,jade=0x25985c,blue=0x1978cf
 function costume(k){
  const g=new T.Group(),b=(...args)=>box(g,...args)
  const face=(y,z)=>{for(const s of [-1,1]){b(.21*s,y,z,.1,.14,.07,ink);b(.34*s,y-.1,z,.13,.07,.06,0xff9380)}b(0,y-.13,z,.14,.05,.06,ink)}
  if(k===0){
   b(0,.58,0,1.66,.65,1.35,blue,.15);b(0,1.25,.49,1.31,.75,.12,0xa5f9ff)
   b(0,1.74,0,1.85,.25,1.64,red,.12);b(0,1.94,0,.64,.2,.29,gold)
   for(const s of [-1,1]){
    for(const z of [-.55,.55])b(s*.69,1.22,z,.09,.93,.09,gold)
    b(s*.75,.34,-.45,.35,.65,.63,ink,.16);b(s*.54,.69,.7,.25,.22,.1,cream,.09)
   }
   b(0,.33,.78,.34,.66,.68,ink,.14);b(0,.65,.81,.5,.15,.59,red);face(1.3,.58)
  }else if(k===1){
   b(0,.18,0,1.72,.34,1.16,0xcf6447,.16);b(0,.48,0,1.59,.44,1,gold,.21)
   b(0,.93,0,1,.96,.75,gold,.24);b(0,1.63,0,1.07,.94,.9,0xffd768,.32)
   b(0,2,0,1.12,.42,.94,0xc88919,.19);b(0,2.29,0,.41,.35,.42,gold,.16)
   for(const s of [-1,1]){b(s*.57,1.53,0,.15,.49,.2,gold);b(s*.22,1.58,.46,.22,.045,.04,ink);b(s*.36,.89,.36,.32,.72,.32,gold,.14).rotation.z=s*-.62}
   b(0,.67,.48,.75,.2,.3,0xffdf76);b(0,1.74,.47,.08,.08,.05,red)
  }else if(k===2){
   b(0,.78,0,1.35,1.42,1.18,red,.18);b(0,.79,0,1.38,.69,1.2,gold);face(.87,.61)
   b(0,1.47,0,1.61,.17,1.39,cream);b(0,1.58,0,1.41,.11,1.19,0xc94717)
   for(let i=0;i<6;i++)b(-.4+i*.13,1.82,.1,.08,.62,.09,gold).rotation.z=-.3
   for(let i=0;i<2;i++)b(.56,2.09,i*.23,.07,1.34,.07,wood).rotation.z=-.54
   for(let i=0;i<4;i++)b(i*.32-.5,1.68,.4,.19,.13,.15,jade)
  }else if(k===3){
   b(0,.31,0,2,.39,1.52,jade,.19);b(-.34,.89,0,1.21,1.12,1.23,cream,.47);face(.89,.61)
   for(let j=0;j<3;j++)b(.41+.18*j,.9,.05, .33,1.14,.93,gold,.16).rotation.z=-.33
   for(let i=0;i<5;i++)b(-.57+i*.14,1.44,.1,.09,.07,.16,wood)
  }else if(k===4){
   b(0,.82,0,1.68,1.58,1.57,0x8ac942,.59);b(0,1.53,0,1.15,.27,1.13,cream,.12)
   b(.21,1.96,0,.1,.92,.11,red).rotation.z=-.36;face(.89,.79)
   for(let i=0;i<5;i++){let t=i*1.257;b(-.48+.17*Math.cos(t),1.67+.17*Math.sin(t),.45,.21,.22,.12,0xff71ad,.08)}
  }else{
   b(0,.89,0,1.28,1.72,1.19,0xe67822,.19);b(0,1.59,0,1.3,.28,1.22,cream)
   b(0,1.8,0,1.5,.14,1.39,jade);b(-.24,2,0,.15,.82,.15,ink).rotation.z=.21
   for(let i=0;i<5;i++)b(i*.22-.44,.22+i%2*.12,.58,.17,.17,.1,ink,.07)
   face(1,.61)
  }
  return g
 }
 const templates=[],spots=[],restore=[],models=new Map()
 let fx={},busy=false
 window.berrySync=data=>{fx=data}
 const timer=add(view,'div','','berryTimer');timer.hidden=true
 function pickup(x,z){
  const btn=add(world,'button','🍓','berryPick');add(btn,'small','take me')
  btn.title='Double tap · Thai surprise · 2 min'
  let tap=0,start
  for(const type of ['pointerdown','pointerup','pointercancel','click','dblclick'])btn.addEventListener(type,e=>{
   e.stopPropagation()
   if(type==='pointerdown')start=e
   if(type==='pointercancel')start=null
   if(type==='click'&&e.detail===0)return take()
   if(type!=='pointerup'||!start||!e.isPrimary||e.button!==0||Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>14)return
   const t=performance.now()
   if(tap&&t-tap<570){tap=0;take()}else tap=t
  })
  spots.push({btn,x,z})
 }
 async function take(){
  if(busy)return
  if(!mineActor())return club.toast('Open your personal link to transform')
  busy=true
  try{if(await command('berry')){
   const v=fx[myUid()]
   if(!v)return
   if(paused)$('pause').click()
   findMeNow();club.toast('🍓 '+titles[v.type]+' · 2 min')
  }}finally{busy=false}
 }
 function scatter(points){
  for(const [x,z] of points){
   let best=6,node
   for(const c of cells){let d=Math.hypot(c.x-x,c.z-z);if(d<best&&c.links?.length){best=d;node=c}}
   if(node)pickup(node.x,node.z)
  }
 }
 scatter([[184,3],[204,15],[223,26],[249,3],[260,24],[-10,3],[6,2],[18,-9],[-21,14],[11,18],[-81,0],[-60,1],[-72,18],[-48,-16],[47,1],[63,-4],[76,13],[91,-14],[119,9],[143,6],[154,-13],[132,22],[-18,29],[12,33],[38,29],[135,51],[-154,2],[-129,3],[-112,15],[-145,-15],...[-325,-303,-278,-253,-231,-206,-185].map(x=>[x,24]),[-42,95],[-16,114],[9,120],[31,126],[46,108],[-3,135],...[-79,-105,-130,-157,-183,-210,-237,-264,-292,-320].map((x,i)=>[x,i%2?113:120])])
 let taiwan=false
 window.berryFrame=()=>{
  if(!taiwan&&grid.get('90,106.5')?.tw){taiwan=true;scatter([[78,103],[98,109],[122,102],[148,119],[83,140],[112,156],[144,170]])}
  for(const {btn,x,z} of spots){
   const [u,v]=project(x,.15,z),hide=u<0||v<0||u>100||v>100
   if(btn.hidden!==hide)btn.hidden=hide
   if(!hide)place(btn,x,.15,z)
  }
  const now=nowLive(),own=fx[myUid()]
  timer.hidden=!own||own.end<=now
  if(!timer.hidden){let n=Math.ceil((own.end-now)/1000),s='🍓 '+titles[own.type]+' '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(timer.textContent!==s)timer.textContent=s}
  for(const [id,m] of models)if(!(fx[id]?.end>now)||fx[id].type!==m.type){m.g.removeFromParent();models.delete(id)}
  for(const [id,v] of Object.entries(fx)){
   if(v.end<=now)continue
   const a=actorFor(id);if(!a||a.liveRoom||!a.root.visible)continue
   let m=models.get(id)
   if(!m){const g=(templates[v.type]??=costume(v.type)).clone();a.root.add(g);models.set(id,m={g,type:v.type})}
   const g=m.g;g.visible=true;g.position.y=a.body.position.y+.07+.065*Math.sin(now*.006)
   g.rotation.y=.3*Math.sin(now*.003);g.scale.setScalar(a.body.scale.x)
   restore.push([a.body,a.body.visible,g]);a.body.visible=false
  }
 }
 window.berryRestore=()=>{for(const [b,on,g] of restore){b.visible=on;g.visible=false}restore.length=0}
}
