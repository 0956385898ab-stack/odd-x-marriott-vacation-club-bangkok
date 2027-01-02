// Shared activities use the existing authenticated world channel.
const jpUI={},jpRewards=window.goods.filter(i=>i.jp!=null).sort((a,b)=>a.jp-b.jp)
const jpFortunes=[['大吉','Great Blessing','Your kindness will come back to you twice over.'],['中吉','Middle Blessing','A small detour brings a welcome surprise.'],['小吉','Small Blessing','A shared snack will brighten your afternoon.'],['吉','Blessing','Someone will remember your thoughtful words.'],['末吉','Future Blessing','Give a good idea one more day to bloom.']]
let jpData={},jpLast='',jpSound=true,jpMode='Auto',jpBusy=false
const jpTitle=add(view,'div','','jpTitle')
add(jpTitle,'strong','LITTLE JAPAN')
add(jpTitle,'span','The Land of Surprises')
const jpSwitch=actionButton(jpTitle,'Auto',()=>{jpMode=({Auto:'Day',Day:'Night',Night:'Auto'})[jpMode];jpSwitch.textContent=jpMode;render(0)})
const jpTimer=add(view,'div','','jpTimer')
window.gachaStation=()=>{
 if(!club.member())return club.toast('Open your personal link to play.')
 openPanel();dialog.className='gachaStation'
 add(content,'small','LITTLE JAPAN   /   FREE PLAY')
 add(content,'h2','Gachapon Station')
 const globe=add(content,'div','','gachaGlobe')
 globe.setAttribute('aria-hidden','true')
 for(const [j,it] of jpRewards.entries()){
  const ball=add(globe,'i');ball.style.setProperty('--shell',it.color)
  ball.style.left=[10,41,72,103,134,22,55,88,121,36,68,100,72][j]+'px'
  ball.style.bottom=(j<5?3:j<9?30:j<12?57:84)+'px'
  ball.style.transform='rotate('+(j*41%100-50)+'deg)'
 }
 add(content,'p','Turn the dial to win a wearable surprise. Every prize goes straight to your Backpack.')
 actionButton(content,'TURN & SURPRISE!',()=>{dialog.close();window.deferLetter?.();enterJapan('capsule')}).className='primary'
 actionButton(content,'My prizes in Backpack',()=>club.backpack('Japan')).className='chip'
}
function jpResult(type,pick){
 openPanel();add(content,'small',type==='fortune'?'今日の運勢  /  BANGKOK TIME':'LITTLE JAPAN • GACHAPON')
 if(type==='fortune'){
  const [kanji,label,msg]=jpFortunes[pick]
  add(content,'div',kanji,'jpPaper');add(content,'h2',label);add(content,'p',msg)
 }else{
  add(content,'div',['🐈','🌸','🦊','👘','⚔️','🏮','🗻','🎎','🏮','🪽','✨','🍣','🍜'][pick],'jpPaper')
  const item=jpRewards[pick],owner=myUid()
  add(content,'h2',item.name)
  add(content,'p','Saved in Backpack · Search for Japan to find your prizes.')
  const wear=actionButton(content,club.isOn(item)?'Wearing':'WEAR NOW',async()=>{
   if(owner!==myUid()||wear.disabled)return
   wear.disabled=true
   try{
    if(!club.isOn(item))await club.togglePin(item)
    if(owner===myUid()){dialog.close();window.locatePerson(mineActor());club.toast(item.name+' equipped')}
   }catch(e){club.toast(e.message)}finally{wear.disabled=false}
  });wear.className='primary'
  actionButton(content,'Backpack',async()=>{await club.sync();if(owner===myUid())club.backpack('Japan')}).className='chip'
  actionButton(content,'Turn again',()=>{dialog.close();enterJapan('capsule')}).className='chip'
 }
 actionButton(content,'Back to Japan',()=>dialog.close()).className='chip'
}
window.jpSync=data=>{
 jpData=data;jpStorm=(data.storm||0)+12000
 for(let k of ['fortune','japanWin']){
  let result=data[k]
  if(result&&result.at>data.now-7000&&jpLast!==result.at&&!dialog.open){
   jpLast=result.at;jpResult(k,result.pick);if(k==='japanWin')club.sync()
  }
 }
}
function jpMenu(){
 openPanel();add(content,'small','魔法らーめん • 30 SECOND TRANSFORMATIONS');add(content,'h2','Magical Ramen Shop')
 const names=['Tonkotsu','Spicy Miso','Shoyu']
 names.forEach((name,i)=>{
  let b=actionButton(content,'',()=>{dialog.close();enterJapan('ramen',i)});b.className='jpDish'
  let image=add(b,'canvas');image.width=160;image.height=128
  const c=image.getContext('2d')
  function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
  oval(80,78,62,43,['#294564','#8b3132','#463327'][i]);oval(80,59,69,46,'#f9ebd7');oval(80,58,63,40,['#eaba7b','#cb4c21','#9e542c'][i])
  for(let j=0;j<8;j++){c.strokeStyle='#ffdc86';c.lineWidth=3;c.beginPath();c.moveTo(32,44+j*4);c.bezierCurveTo(52,12+j*6,81,90+j*2,127,38+j*5);c.stroke()}
  for(let j=0;j<=i;j++){oval(46+24*j,44,17,14,'#f6b3a0');oval(46+24*j,44,11,9,'#ab5847')}
  oval(106,68,21,16,'#fff6d9');oval(107,68,11,10,'#ffa229')
  for(let j=0;j<9;j++)oval(42+j*4,70+Math.sin(j)*6,4,3,i===1?'#a71914':'#54813d')
  let txt=add(b,'span');add(txt,'strong',name+' Ramen');add(txt,'small',['Creamy broth · Bouncy mochi','Chilli and miso · Fiery cheeks','Soy broth · Sumo swagger'][i])
 })
}
async function enterJapan(id,item){
 const a=mineActor()
 if(!a)return club.toast('Use your personal link to play.')
 if(jpBusy)return
 if(id==='taiko')unlockFestival()
 if(id==='fortune'&&jpData.fortune?.day===new Date(nowLive()+25200000).toISOString().slice(0,10))return jpResult(id,jpData.fortune.pick)
 if(id==='ramen'&&item==null)return jpMenu()
 if(a.liveRoom===id)return
 jpBusy=true
 try{
  if(a.liveRoom&&(!confirm('Leave your current activity?')||!await command('leave',a.liveRoom)))return
  if(await command('play',id,{item,turn:id==='capsule'?crypto.randomUUID():undefined})){
   const [,,x,z]=jpSites[id];activeGame=null;bar.hidden=true
   if(id==='bullet'){stopCamera();tracking=a;following=true;zoom=68/Math.max(30,aspect*20);trackCamera(1);move()}else travel(x,1.6-z*.6,Math.max(30,aspect*20),true)
  }
 }finally{jpBusy=false}
}
const flights=['Plane','Rocket','Eagle','Helicopter','UFO']
const foods=['Salmon','Tuna','Tamago','Shrimp','Cucumber Roll']
function sushiModel(parent,n){
 const g=group(parent,0,0,0),white=0xfff6db,navy=0x192d55,blue=0x47ddec,red=0xe44443,gold=0xffbd36
 g.name='sushiFlight'+n
 const b=(...v)=>box(g,...v),o=(...v)=>roundJP(g,...v),wings=[]
 let rotor,jet
 if(n===0){
  o(0,0,0,.48,.46,1.95,white);b(0,0,0,4.6,.14,.78,red);b(0,.41,-1.48,.14,.85,.52,navy).rotation.x=-.36
  b(0,.09,-1.43,1.72,.12,.42,navy);o(0,.23,1.13,.39,.32,.49,blue)
  for(const d of [-1,1]){o(d*1.25,-.19,.15,.24,.24,.55,navy);o(d*1.25,-.18,.61,.18,.18,.12,blue)}
 }else if(n===1){
  o(0,0,0,.66,.66,1.62,white);o(0,0,1.18,.51,.51,.8,red);o(0,.58,.26,.34,.16,.37,blue)
  for(const d of [-1,1])b(.76*d,0,-.92,.53,.23,1.17,red).rotation.y=-d*.4
  jet=o(0,0,-1.91,.39,.39,.86,gold);o(0,0,-1.24,.57,.57,.34,navy)
 }else if(n===2){
  o(0,0,0,.53,.52,1.18,0x733d2b);o(0,.31,.86,.49,.51,.56,white);b(0,.25,1.44,.35,.24,.44,gold)
  for(const d of [-1,1]){
   o(d*.31,.44,1.24,.083,.1,.085,navy)
   const wing=group(g,d*.32,.18,.04);wings.push(wing)
   for(let j=0;j<6;j++)box(wing,d*(.18+j*.34),0,-j*.12,.41,.16,1.46-j*.13,j<3?0x925532:0x492634,.075)
   b(d*.24,0,-1,.55,.16,.87,white).rotation.y=-d*.28
  }
 }else if(n===3){
  o(0,0,.23,.84,.76,1.12,gold);o(0,.15,.86,.72,.59,.61,navy);b(0,0,-1.3,.23,.23,2.2,gold)
  b(0,.22,-2.25,.12,.89,.38,red);b(0,.8,0,.14,.53,.14,navy)
  rotor=group(g,0,1.09,0)
  for(const d of [-1,1]){box(rotor,0,0,0,4.3,.075,.18,navy).rotation.y=d*.785;b(d*.58,-.79,0,.13,.12,2,navy);b(d*.58,-.56,0,.12,.52,.12,navy)}
 }else{
  o(0,0,0,1.77,.42,1.77,0x854abc);o(0,.36,0,.95,.82,.95,blue)
  rotor=group(g,0,0,0)
  for(let j=0;j<12;j++)roundJP(rotor,1.62*Math.sin(j*.524),.09,1.62*Math.cos(j*.524),.14,.14,.14,j%2?gold:white)
 }
 g.scale.setScalar(1.45)
 g.userData.animate=t=>{
  if(rotor)rotor.rotation.y=t*(n===3?19:3)
  if(jet)jet.scale.z=.81+.23*Math.sin(t*22)
  wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(t*5)*.55)
 }
 return g
}
function sushiTime(p,now){return p?.bite&&flights[p.food]?(now-p.bite-550)/1000:-1}
function flying(p,now){const t=sushiTime(p,now);return t>=0&&t<10}
function sushiPath(slot,time){
 const u=Math.min(1,Math.max(0,time/10)),theta=Math.PI*2*(u-Math.sin(u*2*Math.PI)*.105),lift=Math.sin(Math.PI*u)
 const x=-35+(slot-2)*3.6
 return [x+(33-(slot-2)*2.3)*(1-Math.cos(theta)),.74+lift*(15+slot*1.3)+1.3*lift*Math.sin(theta*3),110-18*Math.sin(theta)+lift*(slot-2)*2]
}

let jpMusic,jpNext=0,jpStep=0,jpMix
function unlockFestival(){
 if(!jpSound||!window.AudioContext)return
 jpMusic??=new AudioContext()
 if(!jpMix){jpMix=jpMusic.createGain();jpMix.connect(jpMusic.destination)}
 jpMusic.resume().catch(()=>{})
}
function festivalVoice(hz,len,amp,drum=false,time=jpMusic.currentTime){
 const osc=jpMusic.createOscillator(),gain=jpMusic.createGain()
 osc.type=drum?'sine':'triangle'
 osc.frequency.setValueAtTime(hz,time)
 if(drum)osc.frequency.exponentialRampToValueAtTime(52,time+.16)
 gain.gain.setValueAtTime(.0001,time)
 gain.gain.linearRampToValueAtTime(amp,time+.008)
 gain.gain.exponentialRampToValueAtTime(.0001,time+len)
 osc.connect(gain);gain.connect(jpMix);osc.start(time);osc.stop(time+len+.01)
}
function festivalMix(){
 if(!jpMusic)return
 const play=jpSound&&!paused&&!document.hidden&&visible&&mineActor()?.liveRoom==='taiko'&&camera.left<46&&camera.right>24&&camera.bottom< -53&&camera.top> -74
 const t=jpMusic.currentTime
 jpMix.gain.setTargetAtTime(play?volume:0,t,.018)
 if(!play){jpNext=0;jpStep=0;return}
 if(jpNext<t-.1)jpNext=t+.02
 const melody=[392,440,523,659,587,523,440,0,392,523,587,784,659,587,523,440]
 while(jpNext<t+.12){
  const i=jpStep++%16,h=melody[i]
  if(h)festivalVoice(h,.29,.12,false,jpNext)
  if(i%2===0){festivalVoice(i%4?138:196,.24,.17,true,jpNext);festivalVoice(i<8?196:261.63,.4,.07,false,jpNext)}
  jpNext+=.21
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&jpMix)jpMix.gain.value=0})
function jpHit(id,item){
 if(mineActor()?.liveRoom!==id)return
 if(id==='sushi'){const seat=classic.sushi.room?.seats.find(p=>p.uid===myUid());if(seat?.bite&&nowLive()-seat.bite<10550)return}
 if(id==='taiko'&&jpSound){
  unlockFestival();if(jpMusic)festivalVoice(217,.38,.62,true)
 }
 command('interact',id,{item})
}
window.addEventListener('keydown',e=>{
 if(e.code==='Space'&&!e.repeat&&!dialog.open&&!e.target.closest('input,textarea,button,select,[contenteditable]')&&['taiko','dohyo'].includes(mineActor()?.liveRoom)){
 e.preventDefault();jpHit(mineActor().liveRoom)}
})
for(const [id,[title,label,x,z,cap]] of Object.entries(jpSites)){
 classic[id]={id,title,classic:true,players:[],cap}
 fronts[id]=[x,z+5]
 for(let i=0;i<cap;i++)stations.push({kind:id,ride:{g:group(japanScene,x,0,z),h:0},gate:{x,z},x,z,height:.1})
 const row=add(world,'div','','jpRow');row.dataset.jp=id
 const caption=add(row,'span'),start=actionButton(row,label,()=>enterJapan(id)),tools=add(row,'div','','jpTools')
 start.className='jpStart'
 const exit=actionButton(row,'EXIT',()=>command('leave',id));exit.className='jpExit'
 const act=(txt,fn)=>actionButton(tools,txt,fn)
 if(id==='picnic'){act('Feed koi',()=>jpHit(id,1));act('Tea break',()=>jpHit(id,2));act('SAKURA STORM!',()=>jpHit(id))}
 if(id==='taiko'){
  act('BEAT • Space',()=>jpHit(id))
  const mute=act('♫ Music on',()=>{jpSound=!jpSound;unlockFestival();festivalMix();mute.textContent=jpSound?'♫ Music on':'Music off'})
 }
 if(id==='dohyo')act('PUSH!',()=>jpHit(id))
 if(id==='sushi')foods.forEach((v,i)=>act(v+' → '+flights[i],()=>jpHit(id,i)))
 if(id==='capsule')actionButton(row,'Backpack',()=>club.backpack('Japan')).className='jpShelf'
 jpUI[id]={row,caption,start,tools,exit,x,z}
}
function jpFrame(dt){
 festivalMix()
 const show=camera.bottom< -35&&camera.left<60&&camera.right> -60
 if(show||Object.keys(jpSites).includes(mineActor()?.liveRoom))buildJapan()
 japanScene.visible=show
 jpTitle.hidden=cx>58||!show||cy> -42||!!jpSites[mineActor()?.liveRoom]
 jpNight=jpMode==='Night'||jpMode==='Auto'&&((new Date(nowLive()).getUTCHours()+7)%24>=18||(new Date(nowLive()).getUTCHours()+7)%24<6)
 view.classList.toggle('jpNight',jpNight&&cx<58&&show&&cy< -42)
 const now=nowLive(),my=mineActor(),form=jpData.forms?.[myUid()]
 jpTimer.hidden=!(form?.end>now)
 if(!jpTimer.hidden)jpTimer.textContent=['Mochi','Spicy','Sumo'][form.flavour]+' · '+Math.ceil((form.end-now)/1000)+'s'
 if(!jpBuilt)return
 if(show){if(!reduced)jpClock+=dt;for(const fn of jpAnim)fn(jpClock)}
 const train=classic.bullet.room
 if(show||train)jpTrain(train?Math.max(0,Math.min(1,(now-train.depart)/38000)):0)
 for(const [id,ui] of Object.entries(jpUI)){
  const {row,start,tools,caption,exit,x,z}=ui,s=classic[id],r=s.room
  const mine=r?.seats.find(p=>p.uid===myUid()),active=!!mine
  const air=id==='sushi'&&active&&mine.bite&&now-mine.bite<10550&&flights[mine.food]
  if(id==='sushi'){
   row.classList.toggle('airborne',!!air)
   const wasAir=ui.air;ui.air=!!air
   if(air&&!wasAir){stopCamera();tracking=my;following=true;zoom=68/Math.max(38,aspect*25);move(false)}
   if(!air&&wasAir){const back=active||tracking===my;stopCamera();if(back)travel(x,1.6-z*.6,Math.max(30,aspect*20),true)}
  }
  let u=x,v=z+1
  if(id==='bullet'&&active&&now>r.depart){const g=jpRail[Math.floor(mine.slot/2)];u=g.position.x;v=g.position.z+5}
  let [px,py]=project(u,0,v)
  if(id==='sushi'&&!active){const [sx,sy]=project(x,2,z-4);if(sx>=0&&sx<=100&&sy>=0&&sy<=100){px=sx;py=Math.min(88,Math.max(10,sy+6))}}
  const away=!show||px<0||px>100||py<0||py>105
  row.hidden=!active&&(away||id!=='sushi'&&68/zoom>158)
  if(active&&away){px=100;py=18}
  if(!row.hidden){
   const compact=view.clientHeight<430&&!active
   if(compact&&cy< -58&&cy> -66&&68/zoom>=98)py=30+(z-91)*1.21
   row.style.left='clamp(103px,'+px+'%,calc(100% - 103px))'
   row.style.top='clamp(4px,'+py+'%,calc(100% - '+(active&&id==='sushi'?225:active&&id==='picnic'?202:active?160:compact?66:view.clientWidth<700?156:105)+'px))'
   start.hidden=active;exit.hidden=!active;tools.hidden=!active||(away&&id!=='sushi')||!!air;row.classList.toggle('jpActive',active)
   let status=s.players.length+'/'+s.cap
   if(active){

    if(air)status=flights[mine.food]+' · '+Math.min(10,Math.ceil(10-sushiTime(mine,now)))+'s'
    else if(now<mine.at)status='Arriving'
    else if(id==='dohyo')status=!r.bell?'Waiting for a rival':r.winner?r.winner===mine.uid?'Winner!':'Good match':now<r.bell?Math.ceil((r.bell-now)/1000):'Push! '+r.score
    else if(id==='taiko')status=(mine.beats||0)+'/8 '+(Math.floor(now/420)%2?'●':'○')
    else if(id==='picnic')status=jpStorm-12000>Math.max(mine.feed||0,mine.tea||0)&&now<jpStorm?'Petal shower':now-mine.tea<5000&&mine.tea>(mine.feed||0)?'Matcha time':now-mine.feed<5000?'Koi feeding':'Picnic by the pond'
    else if(id==='bullet')status=now<r.depart?'Leaving in '+Math.ceil((r.depart-now)/1000)+'s':['Festival','Hot springs','Shrine','Mt Fuji','Food Street','Station'][Math.min(5,Math.floor((now-r.depart)/6500))]+' · '+Math.max(0,Math.ceil((r.end-now)/1000))+'s'
   }
   const msg=s.title+' · '+status
   if(caption.textContent!==msg)caption.textContent=msg
  }
  if(!r)continue
  for(let p of r.seats){
   const g=stations.find(st=>st.kind===id&&st.owner&&club.uid(st.owner)===p.uid)?.ride.g
   if(!g)continue
   let i=p.slot,dx=(i-(s.cap-1)*.5)*3.6,dz=0,y=.18
   if(id==='ramen'){dz=-1;y=.91}
   if(id==='sushi'){if(flying(p,now)){g.position.set(...sushiPath(i,sushiTime(p,now)));continue}dz=-1;y=.74}
   if(id==='onsen'||id==='picnic'){dx=(i%3-1)*4;dz=Math.floor(i/3)*3-2;y=id==='onsen'?-.24:.35}
   if(id==='taiko'){dx=(i-1.5)*4;dz=-2;y=1;jpDrums[i].rotation.z=now-p.beat<200?.13:0}
   if(id==='dohyo'){dx=(i?1:-1)*2+(r.score||0)*1.58;dz=-2;y=.88}
   if(id==='bullet'){
    const car=jpRail[Math.floor(i/2)]
    const pt=car.localToWorld(V(i%2?1.5:-1.5,.84,0))
    dx=pt.x-x;dz=pt.z-z;y=pt.y
    if(myUid()===p.uid&&now>=r.depart&&my.jpDepart!==r.depart){my.jpDepart=r.depart;tracking=my}
   }
   let k=Math.max(0,Math.min(1,1+(now-p.at)/1800))
   g.position.set(x+dx*k,.1+(y-.1)*k,z+5+(dz-5)*k)
  }
 }
}
window.japanTick=jpFrame
// Temporary props never modify the wardrobe or the source portrait.
const jpSphere=new T.SphereGeometry(1,16,12)
function roundJP(g,x,y,z,w,h,d,c){
 const obj=new T.Mesh(jpSphere,mats[c]??=new T.MeshStandardMaterial({color:c}))
 obj.position.set(x,y,z);obj.scale.set(w,h,d);g.add(obj);return obj
}
function jpSuit(a,kind){
 const g=group(a.root,0,0,0),o=(...p)=>roundJP(g,...p),c=[0xfff5e6,0xef4535,0xf3b78b,0x347c94][kind]
 const gut=o(0,.82,0,kind===3?.55:.85,.75,.66,c)
 if(kind===3)gut.scale.z=.44
 for(let k of [-1,1]){
  o(k*.27,.18,.05,.225,.19,.27,kind===3?0x225075:c)
  o(k*(kind===3?.51:.78),.95,.04,.2,.32,.22,c).rotation.z=k*.55
  if(kind===3)box(g,k*.15,1.16,.36,.1,.62,.09,cream).rotation.z=-k*.54
 }
 const head=group(g,0,.02,.07)
 for(const m of a.body.children.slice(4))if(m.visible&&m.name!=='garment'&&m.name!=='expression'&&m.position.y>1.33)head.add(m.clone())
 for(let k of [-1,1]){
  o(k*.17,1.61,.49,.055,kind===3?.018:.065,.026,ink)
  o(k*.294,1.5,.47,.096,.046,.023,0xff8883)
 }
 o(0,1.465,.501,.096,kind===1?.088:.039,.022,0x933448)
 if(kind===0){o(0,2.13,0,.25,.17,.24,0xff9725);o(.12,2.3,0,.13,.052,.082,green)}
 if(kind===1)for(let k of [-1,1])box(g,k*.18,1.74,.49,.2,.043,.06,ink).rotation.z=k*.36
 if(kind===2){o(0,2.18,0,.27,.21,.26,ink);o(0,.52,0,.85,.18,.681,0x2d395b);box(g,0,.43,.652,.41,.53,.081,0x2d395b)}
 if(kind===3){box(g,0,2.18,0,.68,.18,.53,cream,.08);o(0,.79,0,.592,.14,.49,0x172e4c)}
 return g
}
function jpProps(a,id){
 const g=group(a.root,0,0,0)
 if(id==='ramen'){
  roundJP(g,0,0,0,.66,.36,.63,cream);roundJP(g,0,.18,0,.63,.14,.6,0xd49145)
  for(let k of [-1,1])box(g,.3+k*.092,.64,0,.05,1.26,.05,wood).rotation.z=-.39
 }
 if(id==='picnic'){roundJP(g,0,0,0,.32,.28,.32,cream);roundJP(g,0,.21,0,.28,.05,.28,0x619447)}
 if(id==='taiko')for(let k of [-1,1])box(g,k*.54,1.27,.64,.12,.12,1.34,wood)
 if(id==='fortune'){box(g,0,1.1,.74,.52,.74,.52,wood);box(g,0,1.64,.74,.12,.76,.13,cream)}
 if(id==='capsule')for(let k of [-1,1])roundJP(g,0,0,0,.63,.36,.63,k<0?cream:0xf24f67)
 if(id==='sushi'){box(g,0,0,0,.94,.36,.52,cream);box(g,0,.26,0,1.14,.23,.65,0xff6f57)}
 return g
}
window.jpPose=a=>{
 const now=nowLive(),uid=club.uid(a),id=jpSites[a.liveRoom]?a.liveRoom:'',room=classic[id]?.room,p=room?.seats.find(q=>q.uid===uid)
 const form=jpData.forms?.[uid],t=p?(now-p.at)/1000:0
 const kind=id==='onsen'?3:id==='dohyo'?2:id==='ramen'&&t>4?p.flavour:!id&&form?.end>now&&!a.play&&!a.seat?form.flavour:-1
 if(kind!==a.jpKind){
  if(a.jpSuit){a.jpSuit.removeFromParent();a.jpSuit=null;a.body.visible=true}
  a.jpKind=kind
  if(kind>=0){a.jpSuit=jpSuit(a,kind);a.body.visible=false}
 }
 if(a.jpID!==id){
  a.jpProp?.removeFromParent();a.jpID=id;a.jpProp=id?jpProps(a,id):null
  if(!id&&a.jpMarked){a.icon.textContent='';a.jpMarked=false}
 }
 const airborne=id==='sushi'&&flying(p,now)
 if(a.jet&&(!airborne||a.jet!==a.aircraft[p.food])){a.jet.visible=false;a.jet=null;a.body.visible=!a.jpSuit}
 if(airborne){
  const t=sushiTime(p,now),pos=sushiPath(p.slot,t),next=sushiPath(p.slot,t+.02)
  a.aircraft??={}
  const plane=a.jet=a.aircraft[p.food]??=sushiModel(a.root,p.food)
  plane.visible=true;a.body.visible=false
  plane.rotation.y=Math.atan2(next[0]-pos[0],next[2]-pos[2])
  plane.rotation.z=reduced?0:.22*Math.sin(t*1.6)
  plane.rotation.x=p.food===1?-.55*Math.cos(t*.314):0
  plane.position.y=1.2
  plane.userData.animate(reduced?0:t)
 }
 let icon=''
 const t0=reduced?0:elapsed
 if(a.jpSuit){
  const g=a.jpSuit,walk=a.next?1:.24,freq=[5,11,6,2][kind],k=Math.sin(t0*freq)
  g.scale.setScalar((a.profile.manager?1.64:1.43)*(id==='ramen'?Math.min(1,.65+(t-4)*.25):1))
  g.rotation.y=id==='dohyo'?(p.slot?-1:1)*1.2:id?0:a.body.rotation.y
  g.rotation.z=k*.14*walk;g.position.y=Math.abs(k)*.19*walk
  if(kind===1)icon=Math.sin(t0*4)>.47?'🔥':'💨'
  if(kind===2&&a.next){icon='💥';g.position.x=.052*Math.sin(t0*18)}
  if(kind===3){g.position.y+=.19*Math.sin(t0*2);icon='♨'}
 }
 if(p){
  const g=a.jpProp
  g.visible=t>=0
  if(t<0){a.legs[0].rotation.x=Math.sin(t*11)*.61;a.legs[1].rotation.x=-a.legs[0].rotation.x}
  else if(id==='ramen'){
   g.position.set(0,1.43+.36*Math.sin(t*6),.83);g.rotation.x=.42*Math.sin(t*6)
   if(t<4)a.body.scale.x*=1+Math.max(0,t-1)*.14;a.arms[0].rotation.x=a.arms[1].rotation.x=-1.3-.38*Math.sin(t*6);icon=t>4?'✨':'♨'
  }else if(id==='fortune'){a.body.rotation.x=.55*Math.abs(Math.sin(t*2));g.rotation.z=.36*Math.sin(t*14);icon='🎋'}
  else if(id==='capsule'){g.position.set(0,1.14+Math.max(0,2-t*2),.9);g.rotation.y=t*5;g.children.forEach((m,i)=>m.position.y=(i?1:-1)*(.16+Math.max(0,t-2)*.62));icon=t>2?'🎁':''}
  else if(id==='sushi'){
   const age=(now-p.bite)/1000;g.visible=age>=0&&age<.55
   if(g.visible){
    g.position.set(0,1.34+.91*age,.86);a.arms[0].rotation.x=-1.45
    g.children[1].material=mats[[0xff9352,0xdc324a,0xffcc40,0xff9676,green][p.food]]||g.children[1].material
   }
  }else if(id==='taiko'){
   const f=Math.max(0,1-(now-(p.beat||0))/320)
   for(let j=0;j<2;j++){g.children[j].rotation.x=f*1.44-1;a.arms[j].rotation.x=-1.65+f}
   icon=p.beats>=8?'🎆✨':f?'♫':''
  }else if(id==='dohyo'&&a.jpSuit){
   a.jpSuit.rotation.z=room.winner&&room.winner!==uid?1.32:now-p.push<240?.3:0
   icon=room.winner===uid?'🏆':room.bell>now?String(Math.ceil((room.bell-now)/1000)):''
  }else if(id==='picnic'){a.body.rotation.z=.08*Math.sin(t*1.6+p.slot);g.visible=now-p.tea<4900&&p.tea>(p.feed||0);g.position.set(.4,1.23+.25*Math.sin(t*4),.71);if(g.visible||now-p.feed<5000)a.arms[0].rotation.x=-1.41+.31*Math.sin(t*4);icon=g.visible?'🍵':now-p.feed<5000?'🐟':Math.sin(t*1.3+p.slot)>.68?'💬':''}
 }
 if(uid===myUid()&&jpData.fortune?.pick===0&&now-jpData.fortune.at<3600)icon='🌟✨'
 if(icon||a.jpMarked){a.icon.textContent=icon;a.jpMarked=!!icon;if(icon)place(a.icon,a.root.position.x+1.45,a.root.position.y+3.2,a.root.position.z)}
}
window.pickSushi=e=>{
 if(mineActor()?.liveRoom!=='sushi')return false
 const b=world.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera)
 const hit=ray.intersectObjects(jpPlates,true)[0]
 if(!hit)return false
 jpHit('sushi',jpPlates.indexOf(hit.object.parent)%5);return true
}

 // A paused canvas still needs to retire server-timed forms and let riders exit.
 setInterval(()=>{
  if(paused&&!document.hidden&&visible&&(Object.keys(jpData.forms||{}).length||people.some(a=>a.jpSuit||a.jpID)))render(0)
 },700)

window.reframeJapan=()=>{const id=mineActor()?.liveRoom,site=jpSites[id];if(!site||id==="bullet"&&tracking)return;stopCamera();cx=site[2];cy=1.6-site[3]*.6;zoom=68/Math.max(30,aspect*20)}
