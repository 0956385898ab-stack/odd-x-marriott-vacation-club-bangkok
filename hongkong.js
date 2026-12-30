{
const air=group(scene,0,0,0),peopleHK=[];const land=group(scene,0,0,0),blocks=[],traffic=[],pins=[],beams=[]
const night=0x182649,coral=0xff5366,tea=0xffc468,cyan=0x51dfda
const sites=[['Crazy Taxi','DRIVE',193.5],['Dim Sum Master','SERVE',211.5],['Rooftop Jump','JUMP',232.5]]
for(let x=185;x<=257;x+=9)blocks.push([x,-12,7.6,12])
for(let x of [187,199,217,235,248,260])blocks.push([x,15,8,8])
const hkStop=quickCountries.find(([name])=>name==='Little Hong Kong')
for(const [parent,label] of [[stage.querySelector('.districts'),'🇭🇰 Hong Kong 香港'],[quick,'🇭🇰 香港']]){
 const link=actionButton(parent,label,()=>visitCountry(hkStop))
 link.className='hkShortcut'
 link.setAttribute('aria-label','Hong Kong 香港')
 if(parent===quick)quick.prepend(link)
 else parent.querySelector('[data-zone="0"]').after(link)
}
const paths=[]
for(let x=163.5;x<=168;x+=1.5)for(let z=-3;z<=3;z+=1.5){
 if(grid.has(key(x,z)))continue
 const c={x,z,hk:true};grid.set(key(x,z),c);cells.push(c);paths.push(c)
}
for(let x=169.5;x<=267;x+=1.5)for(let z=-24;z<=31.5;z+=1.5){
 if(x<180&&Math.abs(z)>1.5||blocks.some(([u,v,w,d])=>Math.abs(x-u)<w/2+.54&&Math.abs(z-v)<d/2+.54))continue
 const c={x,z,hk:true};grid.set(key(x,z),c);cells.push(c);paths.push(c)
}
for(const c of [...paths,...cells.filter(c=>c.x>=162&&c.x<=168&&Math.abs(c.z)<=4.5)])c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean)
let built=false
function city(){
 built=true
 const b=(...args)=>box(land,...args,0)
 const sign=(x,y,z,w,h,t,c='#ffdf9d',bg='#591431')=>neon(land,x,y,z,w,h,[t],bg,c)
 b(220,-1.2,24,100,1,100,0x124164);b(224,-.42,4,91,.84,57,0x46536b)
 b(174,.01,0,10,.12,5,0x635451)
 for(let side of [-1,1]){
 b(174,.65,side*2.5,10,.15,.15,tea)
 for(let x=170;x<180;x+=2){b(x,.52,side*2.5,.22,1,.22,coral);b(x,1.11,side*2.5,.42,.42,.42,tea)}
 }
 b(224,.025,0,90,.05,6,night)
 for(let x=181;x<268;x+=3)b(x,.07,0,1.45,.035,.1,cream)
 for(let x of [190,206,225,241,255])for(let j=-3;j<=3;j++)b(x,.08,j*.75,2.4,.05,.32,cream)
 const names=['旺角冰室','的士站','彌敦道','金龍茶樓','霓虹戲院','中環','雲頂天台','港灣中心','國際金融','金魚街','花墟','廟街','茶餐廳','海味行','山頂纜車']
 blocks.forEach(([x,z,w,d],i)=>{
  const h=[9,14,10,12,16,21,12,24,18,4,5,4,5,4,5][i],front=z+d/2
  b(x,h/2,z,w,h,d,[0x743d54,0x364267,0x21485b,0x49334c][i%4])
  b(x,h+.14,z,w+.4,.28,d+.3,i%2?cyan:coral)
  b(x,h+.7,z,3,1.2,3,night)
  for(let j=4;j<h-.3;j+=1.65)for(let s=-2;s<=2;s++)b(x+s*1.32,j,front+.06,.86,.88,.14,[tea,night,cyan,cream,night][(i+s+Math.floor(j))%5])
  for(let j=-2;j<=2;j++)b(x+j*1.34,1.26,front+.04,1.14,2.35,.16,j===0?night:0xef9c57)
  sign(x,2.94,front+.27,7.5,1.5,names[i],i%2?'#ffdf84':'#b1fffb',i%2?'#911a34':'#055152')
  if(i<9&&i!==3&&i!==4)neon(land,x-3.4,6.65,front+.7,1.45,5.5,[...names[i]],'#300d39',i%2?'#ff77b2':'#65ffef')
  if(i===5||i===7){b(x,h+3,z,.16,6,.16,tea);for(let j=0;j<3;j++)b(x,6+j*4,front+.2,.14,8,.1,cyan).rotation.z=j%2?.92:-.92}
 })
 // Scalloped shop canopies, fluted columns and rooftop plant rooms.
 for(const [i,[x,z,w,d]] of blocks.entries()){
 const f=z+d/2
 for(let j=-4;j<=4;j++){
 b(x+j*.82,2.15,f+.56,.82,.18,1.23,j%2?cream:i%2?0xe54f55:0x14877e).rotation.x=.18
 b(x+j*.82,2,f+1.12,.82,.28,.12,j%2?cream:i%2?0xe54f55:0x14877e)
 }
 for(let s of [-1,1]){
 b(x+3.49*s,1.12,f+.15,.32,2.2,.4,night)
 b(x+2.86*s,1.62,f+.84,.42,.62,.43,coral)
 b(x+2.86*s,1.25,f+.84,.28,.12,.25,tea)
 b(x+2.45*s,4.29,f+.45,1.25,.63,.59,0xc4b9b6)
 for(let n=-2;n<=2;n++)b(x+2.45*s+n*.18,4.32,f+.76,.08,.43,.04,night)
 }
 if(i>8){for(let j=-2;j<=2;j++)b(x+j*1.48,5.38,z,.18,.16,7,0x785158)}
 }
 for(let x=182;x<267;x+=6){
 b(x,.06,5.63,5.95,.07,.15,0xc7ab7c)
 b(x,.06,-3.36,5.95,.07,.12,tea)
 for(let z of [-4,6,22,27])b(x,.053,z,.05,.04,1.87,0x344358)
 }
 for(let i=0;i<18;i++){
 const g=group(land,0,.1,i%2?7.5:25)
 box(g,0,.81,0,.55,.76,.43,[coral,tea,cyan,cream][i%4])
 box(g,0,1.47,0,.73,.66,.63,0xffdbbb,.14)
 box(g,0,1.77,0,.76,.23,.65,night)
 for(let s of [-1,1]){box(g,s*.16,.25,0,.23,.49,.28,night);box(g,s*.15,1.51,.33,.08,.09,.05,ink)}
 peopleHK.push(g)
 }
 // A hillside tram, stepped lookout and working double-decker tram.
 for(let j=0;j<12;j++){
  b(243+j*1.22,.22+j*.29,-18,1.25,.22,2.5,0x756279)
  for(let side of [-1,1])b(243+j*1.22,.4+j*.29,-18+side*.72,1.28,.13,.11,tea)
 }
 const tram=group(land,0,0,-18);traffic.tram=tram
 box(tram,0,.85,0,4,1.6,2,0xc11c35);box(tram,0,1.76,0,4.25,.23,2.23,cream)
 for(let q=-1;q<=1;q++)box(tram,q*1.15,1.13,1.02,.98,.77,.12,tea)
 for(let j=0;j<22;j++)plant(land,182+j*4,29)
 for(let j=0;j<4;j++){
 let x=242+j*5
 b(x,1.5,26,.16,3,.16,night);b(x,3,26,1,.25,.65,tea)
 b(x,.52,27,2.7,.22,.86,wood);b(x,.89,26.6,2.7,.78,.16,wood)
 }
 box(air,0,0,0,7,.72,.98,cream,.35);box(air,0,0,0,1.23,.15,7,0xdee7ec)
 box(air,-2.76,.56,0,.86,1.27,.24,0x007979)
 for(let j=-2;j<=2;j++)box(air,j*.72,.05,.5,.33,.21,.09,night)
 for(let i=0;i<3;i++)b(256,1+i*1.6,-21,25-i*6,2.5,7-i,0x21534c)
 sign(254,6,-18,11,2,'太平山  THE PEAK')
 sign(211,5.9,-4.8,12,1.65,'香港   LITTLE HONG KONG','#ffdd88','#171531')
 sign(227,2,31,16,1.6,'維多利亞港  VICTORIA HARBOUR','#74fff2','#142646')
 for(let x=181;x<268;x+=4){
  b(x,.55,31,.15,1.1,.15,tea);b(x,.9,30.9,4,.12,.1,cyan)
  if(x%8===5){plant(land,x,24);b(x,1.6,8,.15,3.2,.15,night);b(x,3.2,8,.6,.85,.6,tea)}
  for(let j=0;j<5;j++)b(x+j%2,-.63,34+j*2.7+(x%3),.25+j*.17,.06,1.4,[0x25879c,0x42507d,0xa45660][x%3])
 }
 for(let i=0;i<13;i++){
  const x=182+i*7,h=4+i*7%12
  b(x,h/2,61,6,h,5,night)
  for(let j=1;j<h;j+=2)b(x,j,58.4,4.5,.27,.2,i%2?tea:cyan)
  let o=b(x,h+5,60,.12,12,.12,i%2?cyan:coral);beams.push(o)
 }
 for(let i=0;i<7;i++){
  const g=group(land,0,.18,i===6?43:i%2?1.56:-1.56),bus=i===1||i===4,boat=i===6
  const w=boat?10:bus?5.8:3.2
  box(g,0,.65,0,w,1.1,1.58,boat?0x107566:bus?tea:0xe53547,.14)
  if(!boat&&!bus){box(g,0,2.18,0,.97,.35,.44,cream);neon(g,0,2.2,.27,1,.42,["TAXI"],"#ffedbd","#79151c")}
  box(g,0,1.48,0,w*.82,.86,1.46,night)
  if(bus||boat)box(g,0,2.36,0,w*.85,.8,1.49,0x458294);if(bus||boat)for(let n=-2;n<=2;n++)box(g,n*w*.163,2.36,.76,.11,.82,.09,cream)
  box(g,0,bus||boat?2.84:1.94,0,w*.87,.17,1.56,cream)
  for(let s of [-1,1])if(!boat)box(g,s*w*.31,.27,.74,.62,.62,.26,ink,.19)
  for(let j=-1;j<=1;j++)box(g,j*w*.2,1.55,.76,.1,.79,.08,cream)
  traffic.push(g)
 }
 for(const [i,[title,verb,x]] of sites.entries()){
  const el=actionButton(world,'',()=>launch(i));el.className='hkPin'
  add(el,'small',title);add(el,'strong',verb+'  ›');pins.push(el)
 }
 // Batch the fixed city blocks by material.
 const batches=new Map()
 for(const o of [...land.children])if(o.isMesh&&!o.material.map){
  const list=batches.get(o.material)||[];list.push(o);batches.set(o.material,list)
 }
 for(const [mat,list] of batches){
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,list.length)
  list.forEach((o,i)=>{o.updateMatrix();const {width,height,depth}=o.geometry.parameters;mesh.setMatrixAt(i,o.matrix.clone().scale(new T.Vector3(width,height,depth)));land.remove(o)})
  land.add(mesh)
 }
}
window.hkFrame=()=>{
 const visible=camera.right>169&&camera.top>-49
 land.visible=visible;air.visible=false
 if(visible&&!built)city()
 const t=nowLive()/1000
 pins.forEach((el,i)=>{
  const x=sites[i][2],[u,v]=project(x,.4,4.5)
  el.hidden=!visible||u<0||u>100||v<0||v>100||68/zoom>view.clientWidth*.165
  if(!el.hidden){place(el,x,.4,4.5);el.style.left="clamp(55px,"+u+"%,calc(100% - 55px))"}
 })
 if(!visible)return
 air.visible=t%95<20;air.position.set(171+t%95*5,11,22)
 peopleHK.forEach((g,i)=>{g.position.x=182+(i*13+t*1.4)%82;g.position.y=.11+.07*Math.sin(t*6+i);g.rotation.z=.06*Math.sin(t*5+i)})
 const hill=(1+Math.sin(t*.27))/2;traffic.tram.position.set(243+13*hill,.5+hill*3.15,-18);traffic.tram.rotation.z=.23;traffic.forEach((g,i)=>{const u=(t*(i===6?2:4)+Math.floor(i/2)*29)%87;g.position.x=i%2?267-u:180+u})
 beams.forEach((o,i)=>{o.visible=t%900<45;o.rotation.z=.72*Math.sin(t+i)})
}
let opening=false
async function launch(i){
 const a=mineActor()
 if(!a)return club.toast('Open your personal link to play')
 if(opening||dialog.open||a.liveRoom&&!confirm('Leave your current ride to play?'))return
 opening=true
 try{if(await command('jump','',{x:sites[i][2],z:4.5}))game(i,a)}finally{opening=false}
}
function game(i,a){
 openPanel();dialog.className='hkGame'
 const host=add(content,'div','','hkPlay'),key='hk.best.'+myUid()+'.'+i
 let score=0,best=0,done=false,elapsed=0,frame,last=performance.now(),duration=[120,90,Infinity][i],tick=()=>{},keyfn=()=>{}
 try{best=Number(localStorage.getItem(key))||0}catch{}
 const head=add(host,'div','','hkHead');add(head,'strong',sites[i][0]);actionButton(head,'EXIT ×',()=>dialog.close())
 const stats=add(host,'div','','hkStats'),status=add(host,'div','','hkStatus')
 const canvas=add(host,'canvas'),c=canvas.getContext('2d'),tools=add(host,'div','','hkTools')
 canvas.width=960;canvas.height=560;c.scale(2,2)
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const text=(s,x,y,size,color='#ffe5ac')=>{c.fillStyle=color;c.font='bold '+size+'px sans-serif';c.textAlign='center';c.fillText(s,x,y)}
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function sky(){
 const grad=c.createLinearGradient(0,0,0,280);grad.addColorStop(0,'#121433');grad.addColorStop(1,'#a74775');rect(0,0,480,280,grad);dot(385,51,26,'#ffdc95')
 for(let n=0;n<19;n++){const y=92+n*71%129;rect(n*27,y,26,280-y,'#172344');for(let j=y+6;j<270;j+=11)rect(n*27+5,j,14,3,j%3?'#7f6280':'#ffe396')}
 }
 function finish(){
  done=true;tools.replaceChildren();status.textContent='Round complete · '+score+' points';tools.classList.remove('hkMenu')
  actionButton(tools,'PLAY AGAIN',()=>{cleanup();game(i,a)})
 }
 function cleanup(){cancelAnimationFrame(frame);document.removeEventListener('keydown',onkey);document.removeEventListener('keyup',onkey);dialog.removeEventListener('close',cleanup)}
 function onkey(e){if(!host.isConnected)return;if(e.code.startsWith('Arrow')||e.code==='Space'){e.preventDefault();if(!done&&!e.repeat)keyfn(e.code,e.type==='keydown')}}
 document.addEventListener('keydown',onkey);document.addEventListener('keyup',onkey);dialog.addEventListener('close',cleanup)
 function hold(label,fn){
  const el=actionButton(tools,label,()=>{})
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);fn(true)}
  el.onlostpointercapture=()=>fn(false);el.oncontextmenu=e=>e.preventDefault()
 }
 if(i===0){
  let x=1,y=2,dx=0,dy=0,speed=0,boost=false,brake=false,trip=false,target=[2,2],delay=0,honk=0
  const turn=(u,v)=>{dx=u;dy=v}
  const controls=[['←',-1,0,'ArrowLeft'],['↑',0,-1,'ArrowUp'],['↓',0,1,'ArrowDown'],['→',1,0,'ArrowRight']]
  for(const [label,u,v] of controls)actionButton(tools,label,()=>turn(u,v))
  hold('GAS',v=>boost=v);hold('BRAKE',v=>brake=v)
  actionButton(tools,'📣',()=>{honk=elapsed+2;delay=0})
  keyfn=(code,on)=>{if(code==='Space')boost=on;else if(on){const q=controls.find(t=>t[3]===code);if(q)turn(q[1],q[2])}}
  let heading=[0,0]
  tick=dt=>{
   const roundX=Math.round(x),roundY=Math.round(y)
   if(Math.abs(x-roundX)<.055&&Math.abs(y-roundY)<.055&&(dx!==heading[0]||dy!==heading[1])){
    x=roundX;y=roundY;heading=[dx,dy]
   }
   speed=brake||elapsed<delay?0:boost?2.25:1.26
   const [u,v]=heading
   x=Math.max(0,Math.min(5,x+u*speed*dt));y=Math.max(0,Math.min(3,y+v*speed*dt))
   if(Math.hypot(x-target[0],y-target[1])<.19){
    if(trip)score++
    trip=!trip
    do target=[Math.floor(Math.random()*6),Math.floor(Math.random()*4)];while(Math.hypot(x-target[0],y-target[1])<2)
   }
   const names=['Mong Kok','Jordan','Central','Wan Chai','Causeway Bay','The Peak']
   status.textContent=elapsed<delay?'Traffic! Tap 📣 to clear':(trip?'Drop off at ':'Pick up in ')+names[target[0]]+' · Arrows to steer at crossings'
   rect(0,0,480,280,'#343454')
   for(let j=0;j<6;j++)rect(24+j*80,0,32,280,'#151833')
   for(let j=0;j<4;j++)rect(0,18+j*70,480,32,'#151833')
   for(let n=0;n<5;n++)for(let j=0;j<3;j++){
    rect(62+n*80,55+j*70,36,26,'#5f5573');rect(62+n*80,55+j*70,36,3,j%2?'#fc87a2':'#68d7ce')
   }
   for(let j=0;j<4;j++){
    const bx=(elapsed*(j+1)*.32+j*1.3)%6-.5
    if(elapsed>honk&&Math.hypot(bx-x,j-y)<.27)delay=elapsed+.35
    text(j%2?'🚌':'🚶',40+bx*80,42+j*70,20)
   }

   const tx=40+80*target[0],ty=34+70*target[1]
   dot(tx,ty,19+2*Math.sin(elapsed*5),'#ffbe50');text(trip?'🏁':'🙋',tx,ty+8,21)
   const px=40+x*80,py=34+y*70
   rect(px-15,py-10,30,20,'#f84252');rect(px-9,py-7,18,14,'#fff8dc');text('的士',px,py+4,10,'#93243c')
   if(elapsed<honk)text('BEEP!',px,py-12,12)
  }
 }else if(i===1){
  const menu=['蝦餃','燒賣','叉燒包','蛋撻','鳳爪','腸粉','菠蘿油','奶茶']
  function dish(ctx,k,x,y){
   ctx.save();ctx.translate(x,y)
   const oval=(u,v,w,h,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(u,v,w,h,0,0,7);ctx.fill()}
   oval(0,0,25,18,'#b46a34');oval(0,-3,23,16,'#ffd28f');oval(0,-3,20,13,'#885532')
   if(k===7){ctx.fillStyle='#ffebc6';ctx.fillRect(-12,-15,24,20);oval(0,-15,12,5,'#ac5628')}
   else if(k===4){for(let j=-1;j<=1;j++)oval(j*8,-5,3,11,'#da5131');oval(0,2,10,6,'#ca4726')}
   else if(k===5){for(let j=-1;j<=1;j++)oval(0,j*7-4,16,3,'#fff6e2')}
   else if(k===3||k===6){oval(0,-6,17,12,'#ec9b41');oval(0,-7,11,k===3?8:4,'#ffdc51')}
   else for(let j=-1;j<=1;j++){oval(j*10,j===0?-10:0,8,8,k===1?'#ffbc39':'#fff3e1');oval(j*10,j===0?-13:-3,4,2,k===1?'#e45b2e':'#f6cdab')}
   ctx.restore()
  }
  let order=[],deadline=0,feedback=''
  function next(){order=Array.from({length:Math.min(4,2+Math.floor(score/5))},()=>Math.floor(Math.random()*8));deadline=elapsed+Math.max(4,10-score*.3)}
  next();tools.classList.add('hkMenu')
  menu.forEach((name,k)=>{
   const b=actionButton(tools,'',()=>{
    if(order[0]===k){order.shift();feedback='✓';if(!order.length){score++;next()}}
    else{deadline-=1;feedback='Try again · −1s'}
   })
   const icon=add(b,'canvas');icon.width=60;icon.height=42;dish(icon.getContext('2d'),k,30,22);add(b,'span',name)
  })
  tick=()=>{
   if(elapsed>=deadline){next();feedback='Next table'}
   status.textContent='Serve left to right · '+Math.ceil(deadline-elapsed)+'s · '+feedback
   rect(0,0,480,280,'#711f36')
   for(let j=0;j<10;j++)rect(j*50,0,4,280,'#9a3644')
   text('金 龍 茶 樓',240,38,22);text(deadline-elapsed<3?'😤':feedback==='✓'?'😋':'🙂',240,101,54)
   rect(20,116,440,146,'#df9e54');rect(25,121,430,136,'#fff0cf')
   order.forEach((k,j)=>{const x=240+(j-(order.length-1)/2)*100;dish(c,k,x,174);text(menu[k],x,222,17,'#752034')})
  }
 }else{
  const holder=document.createElement('div');window.paintAvatar(holder,a,club.wardrobe(myUid()),170);const avatar=holder.firstChild
  let x=78,y=202,goal=255,top=179,held=false,power=0,flight=0,startY=0,span=0,miss=false
  function charge(on){
   if(flight||done)return
   if(on){held=true;power=0}
   else if(held){held=false;span=95+power*235;flight=.001;startY=y}
  }
  hold('HOLD & RELEASE · 蓄力跳躍',charge);keyfn=(code,on)=>{if(code==='Space')charge(on)}
  tick=dt=>{
   if(held)power=Math.min(1,power+dt*.76)
   if(flight){
    flight+=dt*1.34;const u=Math.min(1,flight)
    x=78+span*u;y=startY+(top-startY)*u-105*4*u*(1-u)
    if(u===1){
     if(Math.abs(x-goal)<=35){score++;x=78;y=top;goal=206+Math.random()*186;top=153+Math.random()*76;flight=power=0}
     else {miss=true;y=top+(flight-1)*215;if(y>260){y=257;finish()}}
    }
   }
   sky()
   for(const [px,py] of [[78,flight?startY:y],[goal,top]]){
    rect(px-36,py,72,280-py,'#42547c');rect(px-39,py,78,6,'#52f4eb')
    text('香港',px,py+29,16,'#ff92b5')
   }
   rect(123,260,340,20,'#ed5777');text('SAFETY AIRBAG',300,275,12)
   c.drawImage(avatar,x-35,y-67,70,70)
   rect(22,20,235,9,'#443756');rect(22,20,235*power,9,'#ffb84b')
   rect(22+goal-78-95-3,16,6,17,'#adfff0')
   if(!done)status.textContent=miss?'Airbag!':'Release at the mint mark · Hold button or space'
  }
 }
 function loop(now){
  if(!host.isConnected||!dialog.open)return cleanup()
  const delta=Math.max(0,(now-last)/1000),dt=Math.min(.04,delta);last=now;elapsed+=delta
  tick(dt)
  if(score>best){best=score;try{localStorage.setItem(key,String(best))}catch{}}
  stats.textContent=(i===2?'':Math.max(0,Math.ceil(duration-elapsed))+'s   ·   ')+'Score '+score+'   /   Best '+best
  if(elapsed>=duration)finish()
  if(!done)frame=requestAnimationFrame(loop)
 }
 frame=requestAnimationFrame(loop)
}
}
