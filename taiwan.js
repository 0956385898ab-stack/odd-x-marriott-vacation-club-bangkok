// Little Taiwan: the authenticated snapshot supplies the site plan and seats.
{
const gate=$('taiwanGate'),entry=actionButton(world,'LITTLE TAIWAN 🇹🇼 · Connecting…',welcome)
entry.className='jpRow twGate'
const messages=Array.from({length:6},()=>{const m=add(world,'div','','twWish');m.hidden=true;return m})
const root=group(scene,0,0,0),anim=[],draw={},rows={},mint=0x59b9a9,red=0xd62e39,blue=0x26435c,ivory=0xffebc4,amber=0xffba44,pink=0xf5849b,jade=0x377864,soil=0x975039
const tones=[red,amber,mint,pink],prizes=['Bubble Tea Pet','Formosan Black Bear Pet','Pineapple Cake Hat','Giant Fried Chicken Backpack','Taiwanese Floral Outfit','Blue & White Slippers','Retro Scooter Helmet','Mini Taipei 101 Hat','Sky Lantern Halo','Night Market Neon Aura','Golden Dragon Wings','Mini Forest Train Pet']
const wishes=['Write my own wish','May we all be happy and healthy.','Good luck to our team!','More adventures together.','May our dreams take flight.']
const prayers=['Good things are coming your way.','May your day be filled with happiness.','New opportunities are waiting for you.','Wishing you peace, friendship, and good fortune.']
const blessing=actionButton(view,'',()=>blessing.hidden=true)
blessing.hidden=true;blessing.id='twBlessing'
let blessingTimer
let state,ready=false,built=false,lastNews=0,busy=false,clock=0,music=true,overviewTW=false
const B=(g,...a)=>box(g,...a),O=(g,x,y,z,w,h,d,c)=>roundJP(g,x,y,z,w,h,d,c)
const label=(g,x,y,z,w,h,str,bg='#87263a')=>neon(g,x,y,z,w,h,[str],bg,'#fff2cb')
const feature=id=>state?.sites?.[id],here=()=>mineActor()?.liveRoom
window.exploreTW=()=>state?.sites;window.twSite=feature
function focusTW(x=117,z=97,w=126){travel(x,1-z*.6,w,true)}
function enter(){dialog.close();$('office').scrollIntoView();if(!state)return;focusTW(...(view.clientWidth<760?[91,102,39]:[117,106,126]))}
function welcome(){
 openPanel();const banner=add(content,'div','','twBanner')
 add(banner,'small','TAIWAN   •   台 灣');add(banner,'h2','LITTLE TAIWAN 🇹🇼');add(banner,'p','The Island of Endless Fun')
 if(!state){add(banner,'strong','Connecting…');add(banner,'p','Please reopen Little Taiwan once the world is connected.');return}
 actionButton(banner,state.private?'PRIVATE PREVIEW — ENTER TAIWAN':'ENTER TAIWAN',enter).className='chip'
 for(let [name,x,z,w] of [['Night Market',91,102,44],['Taipei City',141,94,48],['Jiufen & Pingxi',139,117,49],['Alishan',138,155,74]])actionButton(content,name,()=>{enter();focusTW(x,z,view.clientWidth<760||view.clientHeight<425?Math.min(40,w):w)}).className='chip'
 actionButton(content,'Pingxi • All wishes',allWishes).className='chip'
 add(content,'h3','Explore Taiwan')
 for(const [title,,x,z] of Object.values(state.sites))actionButton(content,title,()=>{enter();focusTW(x,z-2,Math.max(26,aspect*20))}).className='chip'
}
gate.onclick=welcome
window.fitTaiwan=(b,i)=>{const g=group(b,0,0,0);g.scale.setScalar(.63);reward(g,i)}
window.islandItems=()=>(state?.bag||[]).map(i=>({taiwan:i,name:prizes[i],slot:['pet','pet','head','back','suit','feet','head','head','effect','effect','back','pet'][i],worn:state.gear[myUid()]===i,toggle:()=>command('twWear','',{item:state.gear[myUid()]===i?-1:i})}))
window.taiwanBag=p=>{
 if(!state)return
 const details=add(p,'details');add(details,'summary','Taiwan Collection · '+state.bag.length+' / 12')
 for(const [i,n] of prizes.entries()){
  if(!state.bag.includes(i)){add(details,'p','◇ '+n);continue}
  const on=state.gear[myUid()]===i
  actionButton(details,(on?'Remove • ':'Equip • ')+n,async()=>{if(await command('twWear','',{item:on?-1:i})){club.backpack();content.querySelector('details').open=true;render(0)}}).className='chip'
 }
}
function twGrid(){
 const extra=[]
 for(let x=57;x<=166.5;x+=1.5)for(let z=79.5;z<=187.5;z+=1.5){
  if(x<69&&Math.abs(z-106.5)>1.6)continue
  if(Object.values(state.sites).some(([,,u,v])=>Math.abs(x-u)<8.4&&z<v+1&&z>v-10))continue
  const c={x,z,tw:true};cells.push(c);extra.push(c);grid.set(key(x,z),c)
 }
 for(let x=168;x<174;x+=1.5)for(let z of [109.5,111,112.5]){
  const c={x,z,tw:true};cells.push(c);extra.push(c);grid.set(key(x,z),c)
 }
 for(const z of [109.5,111,112.5])extra.push(grid.get(key(174,z)))
 for(let c of [...extra,...cells.filter(c=>c.x===55.5&&c.z>100)])c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean)
}
function menu(title,items,fn){
 openPanel();add(content,'small','LITTLE TAIWAN   •   台灣');add(content,'h2',title)
 items.forEach((name,i)=>actionButton(content,name,()=>{dialog.close();fn(i)}).className='chip')
}
async function start(id,item,message=0){
 if(!feature(id)||busy)return
 const a=mineActor(),[title,,x,z]=feature(id)
 if(!a)return club.toast('Open your personal link to play.')
 if(item==null){
  if(id==='pearl')return menu(title,['Classic Pearl Milk Tea','Brown Sugar Bubble Tea','Taro Bubble Tea'],i=>start(id,i))

  if(id==='wish'){
   openPanel();add(content,'h2','Pingxi • Make a wish')
   const select=add(content,'select');wishes.forEach((v,i)=>select.add(new Option(v,i)))
   const field=add(content,'textarea');field.maxLength=120;field.placeholder='Write your wish…  寫下你的願望';field.rows=3
   select.onchange=()=>{field.value=wishes[select.selectedIndex]&&select.selectedIndex?wishes[select.selectedIndex]:''}
   add(content,'p','Anyone, including visitors, can read your wish for 24 hours. 公開 24 小時，請勿填寫私人資料。')
   const color=add(content,'select');color.setAttribute('aria-label','Lantern colour')
   ;['Vermilion','Golden','Jade','Rose'].forEach((n,i)=>color.add(new Option(n,i)))
   field.style.cssText='display:block;width:100%;box-sizing:border-box;font-size:16px;min-height:100px'
   const note=add(content,'p')
   actionButton(content,'RELEASE LANTERN',async()=>{
    if(!field.value.trim()){note.textContent='Write your wish first.';field.focus();return}
    if(await start(id,color.selectedIndex,field.value.trim())){if(field.isConnected)dialog.close()}
    else note.textContent='Not released. Check your connection or current activity and try again.'
   }).className='chip'
   field.focus()
   return
  }
 }
 busy=true
 try{
  if(a.liveRoom&&(!confirm('Leave your current activity?')||!await command('leave',a.liveRoom)))return
  if(id==='lion'&&music)enableBeat()
  if(!await command('play',id,{item:item||0,message,publish:id==='wish'}))return
  overviewTW=false;stopCamera();tracking=a;following=true;zoom=68/Math.max(26,aspect*21);trackCamera(1);move();return true
 }finally{busy=false}
}
function act(id,item){
 const p=classic[id].room?.seats.find(p=>p.uid===myUid())
 if(p)command('interact',id,{item,})
}
function buildControls(){
 twGrid()
 for(const [id,[title,txt,x,z,cap]] of Object.entries(state.sites)){
  classic[id]={id,title,classic:true,players:[],cap}
  fronts[id]=[x,z+3]
  for(let j=0;j<cap;j++)stations.push({kind:id,ride:{g:group(root,x,0,z),h:0},gate:{x,z},x,z,height:.1})
  const row=add(world,'div','','jpRow twSite'),name=add(row,'span'),go=actionButton(row,txt,()=>start(id)),tools=add(row,'div','','twTools')
  if(id==='wish')actionButton(row,'All wishes',allWishes).className='skyRead'
  row.dataset.tw=id;go.className='jpStart'
  const exit=actionButton(row,'EXIT',()=>command('leave',id));exit.className='jpExit'
  const button=(t,fn)=>actionButton(tools,t,fn)
  if(id==='sky101'||id==='ali'){
   button('ENJOY THE VIEW',()=>{overviewTW=!overviewTW;if(overviewTW)focusTW(118,148,Math.max(106,aspect*40));else{stopCamera();tracking=mineActor();zoom=68/Math.max(26,aspect*22);trackCamera(1);move()}})
   if(id==='sky101')button('PARACHUTE',()=>{stopCamera();following=true;tracking=mineActor();overviewTW=false;zoom=68/Math.max(29,aspect*23);act(id,1)})
  }

  if(id==='lion'){let b=button('♫ On',()=>{music=!music;if(music)enableBeat();b.textContent=music?'♫ On':'Muted'})}
  rows[id]={row,name,go,tools,exit,x,z}
 }
}
window.twSync=data=>{
 state=data.tw
 if(!state){entry.textContent='LITTLE TAIWAN 🇹🇼 · Connecting…';root.visible=false;for(const u of Object.values(rows))u.row.hidden=true;return}
 if(!ready){ready=true;buildControls();entry.textContent='🇹🇼 ENTER LITTLE TAIWAN'}
 const n=state.news
 if(n&&n.at!==lastNews&&data.now-n.at<5000){
  lastNews=n.at
  if(n.id==='temple'){
   blessing.textContent='✦  Wishing you good luck!  ·  '+prayers[n.pick]+'   ×'
   blessing.hidden=false;clearTimeout(blessingTimer);blessingTimer=setTimeout(()=>blessing.hidden=true,12000)
   return
  }
  club.toast('Alishan • '+prizes[n.pick]+' · Backpack')
 }
}
const trains=[],fish=[],scooters=[],floats=[],dragon=[],skylights=[],bursts=[]
let rail,circuit,sun,dawn,lift
const singerTag=add(world,'div','七里香','twSingerName')
singerTag.hidden=true
let sing
function streetSinger(){
 const g=group(root,0,0,0),body=group(g,0,0,0),legs=[],notes=[],suit=0x23325c,skin=0xfff7ed,ink=0x191726
 g.scale.setScalar(2.25)
 B(body,0,.89,0,.7,.68,.48,suit,.07)
 B(body,0,1.07,.25,.23,.29,.04,skin)
 B(body,0,1.07,.29,.09,.23,.04,red)
 B(body,0,1.57,0,.91,.78,.77,skin,.15)
 B(body,0,1.93,-.03,1,.35,.87,0x683927,.14)
 B(body,.22,1.8,.35,.51,.19,.19,0x683927,.06).rotation.z=-.22
 const mouth=B(body,0,1.37,.4,.14,.1,.05,0x87263a,.02)
 for(const d of [-1,1]){
  const leg=group(body,d*.17,.6,0);legs.push(leg)
  B(leg,0,-.23,0,.3,.48,.36,suit);B(leg,0,-.49,.04,.32,.2,.46,ink)
  B(body,d*.18,1.55,.39,.08,.12,.04,ink)
  B(body,d*.16,1.05,.27,.09,.33,.04,blue).rotation.z=-d*.42
  B(body,d*.44,.99,d>0?.22:0,.23,.47,.32,suit,.08).rotation.x=d>0?-1.45:0
  B(body,d*.43,d>0?1.06:.7,d>0?.49:0,.23,.23,.25,skin,.08)
  const n=group(g,d*.72,2,0);notes.push(n)
  B(n,0,0,0,.21,.16,.1,amber,.04);B(n,.075,.15,0,.06,.34,.08,amber);B(n,.14,.3,0,.17,.08,.08,amber)
 }
 B(body,.32,1.17,.54,.085,.5,.09,ink).rotation.z=.65
 O(body,.17,1.35,.54,.12,.12,.12,amber)
 sing=t=>{
  const beat=Math.sin(t*7),pos=Math.sin(t*.13)
  g.position.set(105+29*pos,.56+Math.abs(beat)*.12,99.5)
  place(singerTag,g.position.x,g.position.y+5.45,g.position.z)
  g.rotation.y=.85*Math.tanh(5*Math.cos(t*.13))
  legs[0].rotation.x=beat*.5;legs[1].rotation.x=-beat*.5
  mouth.scale.y=1+.65*Math.sin(t*12)
  notes.forEach((n,i)=>{n.position.y=1.8+(t+i*.7)%1.4;n.rotation.z=.23*Math.sin(t*4+i)})
 }
}
function makeWorld(){
 streetSinger()
 built=true
 const town=group(root,0,0,0),b=(...a)=>B(town,...a),o=(...a)=>O(town,...a)
 const rod=(a,d,c,w=.14)=>beam(town,V(...a),V(...d),w,c)
 function lamp(x,y,z){b(x,y,z,.84,1.2,.84,red,.24);b(x,y-.68,z,.34,.54,.35,amber);b(x,y+.63,z,.53,.18,.55,amber)}
 function roof(x,y,z,w,c){
  for(let i=0;i<5;i++){b(x,y+i*.38,z,w-i*1.25,.48,6-i*1.07,c);for(let k of [-1,1])b(x+k*(w/2+i*.32-.4),y+i*.28,z,1,.45,5-i*.88,c)}
  b(x,y+1.9,z,w-3,.24,.53,amber)
 }
 function pine(x,z,h){
  b(x,h*.33,z,.56,h*.68,.56,soil)
  for(let i=0;i<3;i++)b(x,h*(.55+i*.19),z,3.1-i*.71,1.78,3.1-i*.71,[0x245749,0x34725c,0x53956c][i],.37)
 }
 function shops(x,z,y){
  b(x,y+2,z,5.2,4,4,soil)
  for(let i=-1;i<=1;i++)b(x+i*1.44,y+2.4,z+2,1.1,1.85,.12,i?amber:red)
  b(x,y+4.34,z,5.9,.69,4.7,blue);lamp(x+2,y+3.26,z+2.47)
 }
 // South bank — market cobbles, pedestrian bridge above the two rail lines.
 b(118,-.52,110,104,1,66,0x739671);b(91,.04,100,46,.14,42,0x454258)
 b(141,.04,90,53,.16,21,0x78949a);b(140,.05,113,52,.16,24,0xbb8b68)
 for(let z of [100,121])b(117,.16,z,99,.25,4.2,0xdec496)
 for(let x of [91,115,140])b(x,.18,101,3.9,.28,42,0xdaba8f)
 for(let i=0;i<=19;i++){
  let x=51+i,h=.32+4.3*Math.max(0,1-((i-7)/7)**2)
  b(x,h,106.5,1.02,.39,4.8,soil)
  for(let k of [-1,1]){b(x,h+.9,106.5+2.18*k,1.1,.18,.21,red);b(x,h+.4,106.5+2.18*k,.14,.85,.14,red)}
 }
 for(let i=0;i<22;i++){b(69+i*2,.23,100,1.38,.06,.16,ivory);if(i%3===0)lamp(69+i*2,5.35+Math.cos(i*.31),99)}
 for(let j=0;j<4;j++)for(let i=0;i<2;i++)shops(118+j*5.5,106+i*3.1,2.85-i*1.42)
 for(let i=0;i<10;i++){b(115,.41+i*.45,114-i,3,.55,1,ivory);lamp(113,2+i*.45,114-i)}
 // Market stalls: scalloped awnings, lacquer counters and model signs.
 for(const [j,id] of ['pearl','tofu','cutlet'].entries()){
  const [,,x,z]=feature(id),c=[0x974c89,0xcf5129,0xcf3931][j]
  b(x,2.6,z-6,16,5,2,blue)
  let h=9+j*1.7
  b(x-1,h/2,z-7,13,h,2,0x824c49)
  for(let i=0;i<4;i++)b(x-1,h+i*.35,z-7,15-i*.68,.41,4-i*.91,jade)
  for(let i=-3;i<=3;i++){b(x-1+i*1.7,h-1.4,z-5.9,1.4,1.76,.2,amber);if(i%2)lamp(x-1+i*1.7,h-2,z-5.4)}
  for(let k of [-1,1]){b(x+k*7.6,3,z-2,.47,6,.5,soil);lamp(x+k*6.9,4,z-1.9)}
  for(let k=-6;k<=6;k++){b(x+k*1.27,5.7,z-4,1.29,.45,6,k%2?c:ivory);b(x+k*1.27,5.26,z-1,1.29,1,.54,k%2?c:ivory,.17)}
  b(x,1.05,z-2,15.7,1.9,1.72,c);b(x,2,z-2,16,.3,2,ivory)
  label(town,x,6.54,z-1.3,12,2.12,['珍珠奶茶','酥炸臭豆腐','超大雞排'][j],['#7c3265','#ac4422','#ab3026'][j])
  if(j===0){
   b(x,8.2,z-4,3.74,4.76,3.74,0xe1a865,.54);b(x,10.62,z-4,4.22,.46,4.2,ivory);b(x+.58,11.9,z-4,.46,2.8,.46,red).rotation.z=-.29
   for(let k=-2;k<3;k++){o(x+k*.69,8.3+.37*Math.cos(k*4),z-2.11,.32,.33,.33,0x39253b);b(x+k*1.9,2.77,z-2,.89,1.25,.84,tones[(k+2)%4],.2)}
  }else if(j===1){
   for(let k=-2;k<3;k++){b(x+k*1.49,2.63,z-2,1.37,.93,1.1,0xf0ab51,.14);b(x+k*1.49,3.13,z-2,.41,.17,.53,jade)}
   for(let k=-1;k<=1;k++)b(x+k*2,7.6,z-4,1.93,2.51,2.58,amber,.22).rotation.z=k*.3
  }
  else for(let k=0;k<3;k++)o(x+k-1,8+k*.59,z-4,2.4,1.45,.86,0xf18c24).rotation.z=k*.52
 }
 // Taipei 101 — eight flared glass sections, cornices and antenna.
 for(let i=0;i<8;i++){
  const y=3+i*3.31
  for(let j=0;j<4;j++){const w=6.9+j*.57;b(128,y+j*.77,92,w,.81,w,0x287b7b);b(128,y+j*.77+.35,92,w+.2,.16,w+.2,0x90d8cd)}
  for(let k of [-1,1])b(128+4.36*k,y+2.43,96,.71,.83,.71,amber)
 }
 b(128,1.53,92,12,3,10,blue);b(128,30,92,3,5,3,mint);b(128,35,92,.4,7,.4,ivory)
 b(128,28.19,94,11,.49,10,ivory);label(town,128,26.72,98,6,2,'TAIPEI 101','#215652')
 lift=group(root,128,0,98);B(lift,0,0,0,9,.45,3,amber)
 for(let x of [121,135])for(let i=0;i<4;i++)b(x,2+i*1.35,90,3,1.24,4,i%2?mint:blue)
 // Temple and dragon plaza
 for(let j=0;j<4;j++)b(152,.38+j*.34,115,18-j,.48,8-j,0x968b81)
 for(let i=-2;i<=2;i++){b(152+i*3,4,115,.71,6,.72,red);lamp(152+i*3,5,117)}
 roof(152,6.5,113,17,jade);roof(152,9.1,113,11,red)
 label(town,152,7.6,117,8,2,'祈 福 宮','#572834')
 for(let x of [143,161]){o(x,1.3,117,1,1.37,.9,0xa3a59a);o(x,2.53,117,1,1,1,0xbfc3af)}
 for(let i=0;i<15;i++){const g=group(root,0,0,0);B(g,0,0,0,1,1.52,1,tones[i%4],.18);B(g,0,-.75,0,.76,.25,.7,amber);skylights.push(g)}
 for(let k=0;k<14;k++){const g=group(root,0,0,0);O(g,0,0,0,1.11,1.02,1.02,k%2?amber:red);B(g,0,.91,0,.6,.41,.77,amber)
 if(!k){B(g,0,0,0,2.89,2.11,2.29,red,.49);for(let i of [-1,1]){O(g,i*.77,.55,1.18,.43,.46,.24,ivory);O(g,i*.77,.6,1.4,.18,.22,.12,blue);B(g,i*.94,1.23,0,.34,1.4,.38,amber).rotation.z=-i*.48}B(g,0,-.52,1.19,1.89,.42,.37,ivory)}
 dragon.push(g)}
 for(let j=0;j<42;j++)bursts.push(B(root,0,0,0,.27,.63,.29,j%2?amber:red))
 for(let i=0;i<9;i++){lamp(92+i*3,5,126);b(92+i*3,2.5,126,.12,5,.15,soil)}
 // Forest railway on a continuous spline; visible ties and paired steel rails.
 function path(points,w,c,h=0){
  const curve=new T.CatmullRomCurve3(points.map(([x,z,y])=>V(x,y||.42,z)),true)
  const len=curve.getLength(),steps=Math.ceil(len/.93)
  for(let j=0;j<steps;j++){
   const u=j/steps,p=curve.getPointAt(u),v=curve.getTangentAt(u),r=Math.atan2(-v.z,v.x)
   b(p.x,p.y,p.z,1.15,.25,w,c).rotation.y=r
   if(h){for(let k of [-1,1])b(p.x+v.z*k,p.y+.19,p.z-v.x*k,1.2,.16,.16,0xaaa598).rotation.y=r
    if(j%4===0)b(p.x,p.y*.5,p.z,1.25,p.y,1.5,soil)
   }else if(j%3===0)b(p.x,p.y+.14,p.z,1.29,.06,.21,amber).rotation.y=r
  }
  return curve
 }
 // From the old market corner to the high forest.
 b(118,-.74,166,104,1.42,48,0x58856a)
 b(80,.21,112,20,.34,18,0x618663)
 for(let k=0;k<4;k++)for(let l=0;l<5;l++)b(75+2.5*k,.5+k*.24,106+l*2,2.27,.93,1.65,l%2?0x85ad51:0x609738,.25)
 for(let k=0;k<5;k++)pine(72+k*3,117,4+k%3)
 label(town,80,3.6,115,10,1.88,'阿里山茶園','#245541')
 for(let j=0;j<20;j++){
  const x=70+4.98*j,h=4.1+Math.cos(j*2)*2.2+Math.sin(j)*1.36
  for(let i=0;i<5;i++)b(x,h*(i/5),184,9.3-1.68*i,h*.34,9.7-1.7*i,[0x32564d,0x416958,0x568461,0x719a72,0xacc188][i],.42)
  pine(x,178+j%2,4+j%4)
 }
 for(let k=0;k<3;k++)for(let j=0;j<8;j++){
  pine(75+j*3.6,147+k*4.2,4+Math.sin(j)*1.6+k)
  pine(130+j*3.5,158+k*3.55,5.4+k+Math.cos(j))
 }
 for(let k=0;k<6;k++)for(let j=0;j<10;j++)b(97+j*2.84,.44+.19*k,161+k*1.74+.88*Math.sin(j*.6),2.74,1.13,1.48,k%2?0x9cb948:0x69a345,.25)
 for(let k=0;k<8;k++)b(112+Math.sin(k*.65)*1.4,.13,143+k*2.15,4,.23,2.33,0x74bdb8)
 for(let x of [119,124,129]){shops(x,146,0);pine(x,151,4)}
 for(let k=0;k<4;k++){b(144,1.8,147,15,3.6,4.3,0xb14e36);b(139+k*3.3,2,149.2,2.15,2.4,.23,ivory)}
 roof(144,3.91,147,16,blue)
 label(town,144,5.1,150,13,2,'阿里山 • ALISHAN','#763332')
 // Red rail passes through the valley. The touring road stays outside it.
 circuit=path([[153,96],[141,100],[117,100],[91,100],[73,100],[69.5,109],[69.5,139],[70,166],[76,175],[103,175],[141,175],[161,174],[167,165],[166,129],[166,102],[164,89],[154,85],[144,88],[145,94]],4.35,0x414552)
 rail=path([[149,153],[158,151],[161,137,2],[155,127,3],[126,125,2],[99,123,3],[78,124,4],[75,134,4],[83,140,3],[98,141,1],[104,149],[94,157,1],[80,159,2],[76,165,3],[89,170,2],[124,170],[155,169],[158,163],[150,158]],3.32,0x4a3630,1)
 for(let i=0;i<6;i++){
  const x=145+i*2.86
  b(x,.74,91,2.57,.73,1.28,blue)
  for(let k of [-1,1])o(x+k*.83,.46,91,.46,.46,.42,ink)
  b(x+.73,1.4,91,.54,1.24,1.14,tones[i%4])
 }
 label(town,153,3.87,91,12,1.82,'環島 • SCOOTERS','#165448')
 for(let j=0;j<4;j++){
  let g=group(root,0,0,0);trains.push(g)
  B(g,0,.68,0,6.3,1.31,3.5,red,.16);B(g,0,1.27,0,6.34,.28,3.56,ivory)
  B(g,0,1.94,-1.55,6.22,1.88,.29,red)
  for(let k of [-1,1]){B(g,k*1.51,2,-1.34,2.45,1.17,.24,0xffca74);for(let side of [-1,1])O(g,k*1.91,.26,side*1.61,.55,.55,.28,blue)}
  if(!j){B(g,2.31,2,0,1.9,2.33,3.46,red);B(g,2.38,3.31,0,2.19,.34,3.73,blue);O(g,3.32,1.59,0,.23,.48,.48,ivory)}
 }
 for(let j=0;j<12;j++){pine(70+j*1.66,129+j%3*2,4+j%4);pine(121+j*1.72,128+j%2*2,4+j%5)}
 for(let j=0;j<5;j++)for(let k=0;k<6;k++)b(93+j*2,.56,128+k*1.39,1.79,.92,1.2,k%2?0x508143:0x88a94d,.29)
 for(let k of [-1,1])b(80,4,138+2.7*k,5,7,1.65,blue)
 b(80,8,138,6,2,7,0x476157,.48)
 sun=O(root,140,5,164,4,4,1,0xffb552)
 dawn=new T.MeshBasicMaterial({color:0xffb658,transparent:true,opacity:.35});sun.material=dawn
 for(let i=0;i<6;i++){
  const g=group(root,0,0,0),c=[mint,pink,red,blue,amber,soil][i];scooters.push(g)
  B(g,0,.94,0,2.7,.97,1.09,c,.3);B(g,.9,1.53,0,.51,1.6,1.02,c)
  B(g,.88,2.19,0,.32,.27,1.9,blue);O(g,1.24,1.83,0,.26,.35,.38,ivory)
  for(let k of [-1,1])O(g,k*1.04,.46,0,.54,.54,.52,blue)
 }
 for(let i=0;i<6;i++){const g=group(root,0,0,0);floats.push(g);B(g,0,0,0,1.64,2.38,1.64,red,.36);B(g,0,-1.22,0,1.2,.37,1.16,amber)}

 // Arcade shopfronts, wayfinding and the hillside.
 for(let i=0;i<6;i++){
  const x=144+i*3.72
  b(x,2,80,3.57,3.9,3.4,i%2?jade:blue);b(x,4.16,80,3.82,.42,3.81,soil)
  for(let j=0;j<3;j++)b(x+(j-1)*.92,2.46,81.78,.64,1.35,.2,amber)
 }

 for(let j=0;j<8;j++)pine(117+j*1.54,135+j%2*1.2,3.1+j%4)
 for(let k=0;k<12;k++){
  const x=70+(k%6)*7.2,z=k<6?79:102
  b(x,1.56,z,.18,3,.18,soil);lamp(x,3.29,z)
 }
 for(let [x,z,t,c] of [[69.5,92,'奶 茶','#722662'],[112,92,'豆 腐','#ac3026'],[69.5,113,'夜 市','#225652'],[112,113,'雞 排','#8f2520']]){
  b(x,2.5,z,.27,5,.27,soil);label(town,x,4.7,z,3.66,1.8,t,c)
 }
 for(let j=0;j<3;j++){
  const x=124+j*5
  b(x,.35,116,3.1,.48,1.7,soil);b(x,.95,116,2.1,1.1,1.4,red)
  for(let k of [-1,1])b(x+k*.84,1.7,116,.23,2.6,.23,soil)
  b(x,3.02,116,3.26,.35,2,amber);lamp(x,2.21,117)
 }
 for(let k of [-1,1]){
  b(150+k*6,.81,135,.38,1.78,.38,soil)
  b(150+k*6,1.6,135,1.11,.35,1.24,amber)
 }
 // A stepped mountain range seen behind the forest line.
 for(let j=0;j<7;j++){
  const x=71+j*3.2,h=3+Math.sin(j*2)*2
  for(let k=0;k<4;k++)b(x,h*k*.32,121.2,5.6-k,.98,3.7-k*.7,[0x316658,0x477765,0x658d70,0x8ba679][k],.32)
 }
 consolidate(town)
}
let drum,lastBeat=0
function enableBeat(){if(window.AudioContext){drum??=new AudioContext();drum.resume().catch(()=>{})}}
function drumBeat(t){
 if(!music||!drum||document.hidden||!visible||t-lastBeat<.32)return
 lastBeat=t
 const o=drum.createOscillator(),g=drum.createGain(),now=drum.currentTime
 o.frequency.value=Math.floor(t*3)%2?193:290;o.frequency.exponentialRampToValueAtTime(60,now+.2)
 g.gain.value=Math.max(.001,volume*.4);g.gain.exponentialRampToValueAtTime(.001,now+.29)
 o.connect(g);g.connect(drum.destination);o.start();o.stop(now+.3)
}
const clamp=u=>Math.max(0,Math.min(1,u))
function followPath(g,curve,u,offset=0){
 u=(u%1+1)%1
 const v=curve.getTangentAt(u);g.position.copy(curve.getPointAt(u))
 g.position.x+=v.z*offset;g.position.z-=v.x*offset;g.rotation.y=Math.atan2(-v.z,v.x)
}
const sunriseStrip=add(view,'div','','twDawn')
sunriseStrip.hidden=true
sunriseStrip.innerHTML='<i></i><b></b><em></em><small>阿 里 山　 •　 FIRST LIGHT</small>'
const banner=actionButton(view,'TAIWAN • EXPLORE',welcome);banner.className='jpTitle twExplore';banner.hidden=true
function allWishes(){
 openPanel();add(content,'h2','Pingxi • 天燈心願')
 const live=(state?.lanterns||[]).filter(v=>v.end>nowLive()).reverse()
 if(!live.length)add(content,'p','The sky is waiting for its first wish.')
 for(const v of live){
  const line=add(content,'p',v.text,'skyLine')
  line.dataset.until=v.end
  add(line,'small',new Date(v.at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' · Bangkok')
 }
}
setInterval(()=>{if(dialog.open)for(const n of content.querySelectorAll('.skyLine'))if(+n.dataset.until<=nowLive())n.remove()},1000)
function sky(now){
 const list=state.lanterns
 if(!list?.length)return
 const [x,y]=project(129,0,121),width=view.clientWidth,h=view.clientHeight
 if(x<0||x>100||y<0||y>110)return
 const count=Math.min(list.length,width<680?1:width<1100?2:3)
 const start=Math.floor(now/8500)*count
 for(let i=0;i<count;i++){
  const v=list[(start+i)%list.length],m=messages[i]
  if(v.end<=now)continue
  m.hidden=false
  if(m.textContent!==v.text)m.textContent=v.text
  m.style.setProperty('--glow',['#a83329','#905000','#11645e','#983758'][v.color])
  m.style.left=Math.max(92*count/2,Math.min(width-92*count/2,x*width/100))+(i-(count-1)/2)*184+'px'
  m.style.top=Math.max(43,Math.min(h-145,y*h/100-157))+(reduced?0:Math.sin(clock+i)*6)+'px'
 }
}
window.twTick=dt=>{
 const now=nowLive(),id=here(),inTW=feature(id),show=!!state&&vista.right>51&&vista.left<171&&vista.bottom< -42
 let [xx,yy]=project(60,5,106.5)
 entry.hidden=xx<0||xx>100||yy<0||yy>100||68/zoom>155
 if(!entry.hidden){entry.style.left=xx+'%';entry.style.top=yy+'%'}
 banner.hidden=!show||cx<59||cy> -41||!!inTW
 sunriseStrip.hidden=!(show&&id==='ali'&&classic.ali.room&&(now-classic.ali.room.start)>34700)
 singerTag.hidden=!show
 for(const m of messages)m.hidden=true
 if(!state)return
 root.visible=show
 if(!show&&!inTW){for(let u of Object.values(rows))u.row.hidden=true;return}
 if(!built)makeWorld()
 if(show)sky(now)
 if(!reduced)clock+=dt
 sing(clock)
 const train=classic.ali.room,route=train?(now-train.start)/48000:now%48000/48000
 trains.forEach((g,i)=>followPath(g,rail,route+(1.5-i)*6.61/rail.getLength()))
 const sunrise=clamp((route-.74)*4)
 if(!sunriseStrip.hidden)sunriseStrip.style.setProperty('--rise',sunrise.toFixed(2))
 sun.position.y=4+sunrise*7;dawn.opacity=.44+sunrise*.56;dawn.color.setHex(sunrise>.4?0xffd679:0xe5855b)
 skylights.forEach((g,i)=>{g.position.set(118+i*1.45+Math.sin(clock+i),3+(clock*1.2+i*5.1)%13,107+i%3);g.rotation.z=.13*Math.sin(i+clock)})
 const lion=classic.lion.room,cycle=lion?(now-lion.start)/18000:0
 function parade(i){const u=cycle*tau-i*.124;return [103+13*Math.sin(u),132+4*Math.cos(u)]}
 dragon.forEach((g,i)=>{const [x,z]=parade(i);g.visible=i<(lion?.seats.length===1?3:14);g.position.set(x,5+Math.sin(clock*6-i*.65),z);g.rotation.y=1.54-cycle*tau+i*.124})
 if(id==='lion')drumBeat(clock)
 bursts.forEach((g,i)=>{g.visible=cycle>.81;if(g.visible){const r=(cycle-.81)*38;g.position.set(103+Math.cos(i*2)*r+(i%3-1)*9,9+Math.sin(i*2)*r,131+i%3);g.rotation.z=i*2}})
 scooters.forEach((g,i)=>{g.visible=false})
 floats.forEach(g=>g.visible=false)
 lift.position.y=.3
 for(const [k,v] of Object.entries(rows)){
  const {row,name,go,tools,exit,x,z}=v,s=classic[k],r=s.room,mine=r?.seats.find(p=>p.uid===myUid()),on=!!mine
  for(const p of r?.seats||[]){
   let a=actorFor(p.uid),g=a?.sharedSeat?.ride.g
   if(!g||a.liveRoom!==k)continue
   let i=p.slot,t=(now-p.at)/1000
   g.position.set(x+(i-(s.cap-1)/2)*2.45,.42,z)
   if(k==='ali'){const car=trains[i>>1];g.position.copy(car.localToWorld(V(i%2?1.12:-1.42,1.4,0)))}
   if(k==='scoot'){
    const bike=scooters[i];bike.visible=true
    followPath(bike,circuit,t/62+i*.009,(i%3-1)*.67)
    bike.children[0].material=mats[[mint,pink,red,blue,amber,soil][p.item]]
    bike.scale.setScalar(p.item===2?1.55:1)
    g.position.copy(bike.position);g.position.y+=bike.scale.x*1.19;g.rotation.y=bike.rotation.y
   }
   if(k==='lion'){let [u,v]=parade(i*1.45);g.position.set(u,.48,v)}
   if(k==='wish'){const l=floats[i];l.visible=true;l.children[0].material=mats[tones[p.item]];l.position.set(g.position.x+Math.sin(t),3.6+t*1.32,z-t*.43)}
   if(k==='sky101'){
    const u=p.glide?clamp((now-p.glide)/9200):0
    let y=28*clamp(t/3)*(1-u)
    lift.position.y=Math.max(lift.position.y,y)
    g.position.set(x+(i-2.5)*1.47-36*u+Math.sin(u*tau)*7,.63+y,98+5*u)
   }
  }
  let [u,vv]=project(x,0,z+2)
  const small=view.clientWidth<760||view.clientHeight<425
  row.hidden=!on&&(!show||u<0||u>100||vv<0||vv>100||68/zoom>(small?52:128))
  if(row.hidden)continue
  row.classList.toggle('jpActive',on)
  go.hidden=on;tools.hidden=exit.hidden=!on
  row.style.left=on?'50%':'clamp(111px,'+u+'%,calc(100% - 111px))'
  row.style.top=on?'auto':'clamp(8px,'+vv+'%,calc(100% - 146px))'
  if(!on&&small&&k==='ali')row.style.top='clamp(10px,'+vv+'%,calc(100% - 132px))'
  row.style.bottom=on?'74px':'auto'
  let info=s.players.length+'/'+s.cap
  if(on){
   let t=(now-mine.at)/1000
   if(k==='sky101'){tools.hidden=t<3.1||!!mine.glide;info=mine.glide?'Gliding':t<3?'Ascending':'Observation deck'}
   else if(k==='wish')info='Wish released • 24h'
   else if(k==='ali')info=route>.74?'Sunrise':route>.48?'Tea terraces':'Forest line'
   else if(k==='lion')info=r.seats.length===1?'Lion dance':'Dragon dance'
   else if(k==='scoot')info='Island tour · '+Math.max(0,Math.ceil((mine.until-now)/1000))+'s'
   else info='Enjoy!'
  }
  const title=s.title+' · '+info
  if(name.textContent!==title)name.textContent=title
 }
}
function reward(g,i){
 const o=(...a)=>O(g,...a),b=(...a)=>B(g,...a)
 if([0,1,11].includes(i)){
  const pet=group(g,1.93,.7,.19);g.pet=pet
  B(pet,0,0,0,1.26,1.24,1.04,i===0?amber:i===1?0x242336:red,.3)
  for(let k of [-1,1]){O(pet,k*.24,.09,.52,.097,.1,.067,ivory);if(i===1)O(pet,k*.46,.61,0,.21,.22,.21,blue);if(i===11)O(pet,k*.46,-.51,.53,.26,.26,.12,blue)}
  if(i===1)for(let k of [-1,1])B(pet,k*.15,-.31,.54,.39,.11,.11,ivory).rotation.z=k*.5
  if(!i){B(pet,0,.87,0,.13,.87,.16,red);for(let j=-1;j<=1;j++)o(1.93+j*.24,.36,.72,.1,.1,.1,soil)}
  if(i===11)B(pet,0,.56,0,1.7,.29,1.15,ivory)
 }else if(i===2){b(0,3.56,0,1.78,.69,1.38,amber,.15);b(0,3.94,0,.89,.13,.8,soil)}
 else if(i===3)o(0,1.89,-.72,1.27,1.49,.46,amber).rotation.z=.42
 else if(i===4){b(0,1.64,0,1.48,1.25,1.01,red);for(let j=0;j<9;j++)o((j%3-1)*.47,1.31+Math.floor(j/3)*.36,.53,.18,.14,.07,j%2?pink:ivory)}
 else if(i===5)for(let k of [-1,1]){b(k*.42,.19,.22,.81,.42,1.28,ivory);b(k*.42,.42,.41,.81,.14,.54,0x316cc1)}
 else if(i===6){o(0,3.06,0,1.12,.76,1,red);b(0,3,.81,1.9,.28,.59,amber)}
 else if(i===7){for(let j=0;j<5;j++)b(0,3.42+j*.28,0,1-j*.07,.23,1-j*.07,mint);b(0,4.83,0,.13,.46,.13,blue)}
 else if(i===10){for(let k of [-1,1])for(let j=0;j<6;j++)o(k*(1+j*.29),1.5+j*.28,-.33,.26,.96,.22,amber).rotation.z=-k*.61}
 else for(let j=0;j<12;j++)b(Math.cos(j*tau/12)*1.47,i===8?4.06:.31,Math.sin(j*tau/12)*1.47,.32,i===8?.59:.27,.32,i===8?red:tones[j%4])
}
window.twPose=a=>{
 const uid=club.uid(a),id=feature(a.liveRoom)?a.liveRoom:'',p=classic[id]?.room?.seats.find(p=>p.uid===uid),now=nowLive()
 const fx=state?.effects[uid],kind=fx?.end>now&&!a.play&&!a.seat?fx.id:'',i=state?.gear[uid],t=p?(now-p.at)/1000:clock
 if(a.twGear!==i){a.twObj?.removeFromParent();a.twGear=i;a.twObj=null;if(i!=null){a.twObj=group(a.root,0,0,0);reward(a.twObj,i)}}
 if(a.twObj?.pet)a.twObj.pet.position.y=.85+.19*Math.sin(clock*4)
 const key=id+kind+(kind?fx.item:'')+(p?.glide?'glide':'')
 if(key!==a.twKey){
  if(a.twKey==='tofu0'&&!a.play)a.arms[0].rotation.x=0
  if(a.twKey==='cutlet0'&&!a.play)a.body.position.y=0
  if(a.twHide&&!a.jpSuit)a.body.visible=true
  a.twHide=false;a.twKey=key;a.tw?.removeFromParent();a.tw=null
  if(key){
   const g=a.tw=group(a.root,0,0,0),o=(...v)=>O(g,...v),b=(...v)=>B(g,...v)
   if(kind==='pearl'){
    a.twHide=true;a.body.visible=false
    const c=[0x452638,0xcb752f,0xab80d6][fx.item]
    o(0,1.46,0,1.46,1.45,1.33,c)
    for(let k of [-1,1]){o(k*.54,.25,.2,.47,.28,.48,c);o(k*1.37,1.44,0,.32,.45,.32,c);o(k*.45,1.77,1.26,.19,.26,.12,ivory);o(k*.45,1.77,1.35,.12,.18,.08,blue);o(k*.81,1.37,1.09,.21,.12,.12,pink)}
    o(0,1.27,1.32,.32,.12,.1,red)
    if(!fx.item){b(0,2.89,0,1.74,.23,1.91,ivory);b(.27,3.24,0,.22,.98,.22,red).rotation.z=.32}
    if(fx.item===1){o(0,2.56,0,1.2,.44,1.09,soil);for(let j=-1;j<=1;j++)o(j*.66,2.47,1,.19,.54,.21,soil)}
    if(fx.item===2)for(let k of [-1,1])o(k*.72,2.97,0,.41,.81,.39,c).rotation.z=-k*.32
   }
   if(kind==='tofu'||kind==='pearl'){
    g.bits=[];for(let j=0;j<8;j++)g.bits.push(o(0,0,0,.18,.18,.18,kind==='tofu'?0x99be68:[soil,amber,0xdd97fa][fx.item]))
   }
   if(kind==='cutlet'){g.plumes=[];for(let j=0;j<8;j++)g.plumes.push(o(0,0,0,.1,.33,.12,ivory))}
   if(kind==='cutlet')for(let k of [-1,1])for(let j=0;j<6;j++)o(k*(1+j*.33),1.85+j*.26,-.26,.36,1,.24,ivory).rotation.z=-k*.66
   if(id==='pearl'){b(.55,1.89,.91,1,.99,.83,[soil,amber,0xa076b7][p.item]);b(.52,2.6,.83,.12,.59,.14,ivory)}
   if(id==='tofu')b(.24,1.87,.95,1.1,.91,.95,amber)
   if(id==='cutlet')o(.79,1.91,1.12,1.71,2.24,.58,amber).rotation.z=.5
   if(id==='temple')for(let k of [-1,1])o(k*.48,.4,1.26,.32,.18,.69,red).rotation.z=k*.87
   if(id==='scoot'){
    reward(g,6)
    if(p.item===5)for(let k of [-1,1])o(k*.73,3.66,0,.39,.38,.33,soil)
    if(p.item===4)for(let k=-1;k<2;k++)b(k*.47,3.8,0,.25,.64,.27,amber)
    if(p.item===3)b(0,2.92,.91,1.99,.34,.34,mint)
   }
   if(p?.glide)for(let j=-3;j<=3;j++){
    o(j*.88,6.1-.14*j*j,0,.81,.87,1.83,tones[(j+3)%4])
    if(Math.abs(j)===3)b(j*.55,3.52,0,.06,3.66,.08,ivory).rotation.z=-j*.19
   }
  }
 }
 const g=a.tw
 if(!g)return
 if(kind==='tofu'){a.arms[0].rotation.x=-.5+.25*Math.sin(t*6)}
 if(kind==='pearl'){g.position.y=Math.abs(Math.sin(t*(fx.item===0?6:3)))*.68;g.rotation.z=Math.sin(t*5)*(fx.item===2?.37:.1)}
 if(g.bits)g.bits.forEach((obj,j)=>{let q=t+j*tau/8;obj.position.set(1.87*Math.sin(q),kind==='tofu'?(t*2+j)%4:.55+Math.sin(q*3)*.31,1.85*Math.cos(q));if(kind==='pearl'&&fx.item===1){const age=(t+j*.25)%2;obj.position.z=-age*1.7;obj.position.y=.24;obj.position.x=Math.sin(j)*.78}
 obj.scale.setScalar(kind==='tofu'?.22+.14*Math.sin(q):.17)})
 if(kind==='cutlet'){g.plumes.forEach((m,j)=>{m.position.set((j%2?1:-1)*(1.1+(j+t)%2),2-(j*.65+t*1.7)%3,.6);m.rotation.z=j+t});let y=1.89+Math.sin(t*3);g.position.y=y;a.body.position.y=y;g.rotation.z=.16*Math.sin(t*8)}
 if(id==='temple'){g.position.y=Math.abs(Math.sin(t*4))*1.31;g.rotation.x=t*4;a.body.rotation.x=.39*Math.abs(Math.sin(t*3))}
 if(['cutlet','pearl','tofu'].includes(id)){g.position.y=.43*Math.sin(t*7);a.arms[0].rotation.x=-1.32;if(id==='tofu')a.body.rotation.z=.24*Math.sin(t*13)}
 if(id==='lion')a.arms[0].rotation.x=a.arms[1].rotation.x=-2.46
 if(id==='scoot'){a.arms[0].rotation.x=a.arms[1].rotation.x=-1.3;a.body.rotation.y=g.rotation.y=scooters[p.slot].rotation.y+Math.PI/2}
}
}

$('taiwanGate').addEventListener('click',e=>{if(window.pickRail?.(96,105))e.stopImmediatePropagation()},true)
