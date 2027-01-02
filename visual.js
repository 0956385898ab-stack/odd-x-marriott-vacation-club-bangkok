{
 const regions=window.regionsV2,small=()=>document.body.classList.contains('mobileWorld')
 const top=add(stage,'div','','vHUD vTop'),bottom=add(stage,'div','','vHUD vBottom'),tools=add(view,'div','','vHUD vTools')
 const btn=(p,t,f)=>{let b=actionButton(p,t,f);b.type='button';if(t==='Camera')b.dataset.camera='';return b}
 const shell=t=>{openPanel();dialog.className='vSheet';add(content,'small','ODD.  /  OUR PEOPLE. OUR PLACE.');add(content,'h2',t);return add(content,'div','','vGrid')}
 const trigger=id=>()=>$(id).click()
 function menu(t,items){
  let grid=shell(t);if(t==='Camera'||t==='Light & graphics')dialog.classList.add('cameraSheet')
  for(let [label,fn] of items)btn(grid,label,()=>{dialog.close();fn()})
 }
 function expand(on){
  stage.classList.toggle('vFull',on);document.body.classList.toggle('vLock',on)
  layout();if(!on)stage.scrollIntoView({block:'center'})
 }
 function maps(){
  let grid=shell('Choose a world')
  regions.forEach((r,i)=>{
   let b=btn(grid,'',()=>{dialog.close();visitCountry(r)})
   let img=add(b,'img');img.alt='';img.src='region'+i+'.jpg?v=2';img.loading='lazy'
   add(b,'strong',r[3]+' '+r[0]);add(b,'span',r[4])
  })
  btn(grid,'Explore all places',window.vExplore)
 }
 function region(){
  let z=-cy/.6
  if(cx< -170&&z>32&&z<79)return Math.abs(cx+257)<10?['China Skyway',-257,54]:regions[cx< -257?13:14];if(cx>170)return regions[z>67?4:3]
  if(z>72&&cx>-171)return regions[cx< -54?2:cx>55?1:0]
  if(cx< -102&&cx>=-171)return regions[10];if(cx>102)return regions[8];return regions.slice(5).reduce((a,b)=>Math.hypot(a[1]-cx,a[2]-z)<Math.hypot(b[1]-cx,b[2]-z)?a:b)
 }
 stage.prepend(top);const home=btn(top,'Expand',()=>expand(!stage.classList.contains('vFull')))
 const name=add(top,'strong','Our Office')
 btn(top,'Map',maps)
 btn(tools,'Camera',cameraMenu)
 btn(tools,'Find Me',findMeNow)
 const exit=btn(view,'Exit cinematic',()=>cinema(false));exit.className='vHUD vReturn';exit.hidden=true
 let previous=false
 function cinema(on){
  if(on){previous=stage.classList.contains('vFull');expand(true)}
  stage.classList.toggle('vFilm',on);exit.hidden=!on
  if(!on)expand(previous)
 }
 function angle(a,h,width){
  azimuth=a;elevation=h;travel(cx,cy,width||68/zoom,true)
 }
 function cameraMenu(){
  menu('Camera',[
   ['Immersive View',()=>angle(Math.PI/4,.71,small()?23:52)],['Classic View',()=>angle(0,Math.atan(.75),small()?23:68)],
   ['Character View',()=>window.viewSelf()],['Overview',()=>{let r=region();azimuth=0;elevation=1.23;travel(r[1],-r[2]*.6,Math.max(76,aspect*60),true)}],
   ['Rotate left',()=>angle(azimuth-Math.PI/4,elevation)],['Rotate right',()=>angle(azimuth+Math.PI/4,elevation)],
   ['Follow Me',findMeNow],['Reset Camera',()=>angle(Math.PI/4,.71,small()?23:52)],
   ['Cinematic View',()=>cinema(true)],['Light & graphics',graphics]
  ])
 }
 function graphics(){
  menu('Light & graphics',[
   ...['Daytime','Sunset','Night'].map((t,i)=>[t,()=>{window.vLight=[1,2,4][i];light();render(0)}]),
   ...['Low','Standard','High'].map((t,i)=>[t,()=>performanceLevel(['Low','Medium','High'][i])]),
   ['Toggle names',trigger('names')],['Toggle joystick',()=>window.vStick.click()],['More settings',trigger('settings')]
  ])
 }
 const activity=()=>{expand(false);location.hash='next';$('next').scrollIntoView()}
 function more(){menu('More',[
 ...($('alexCheck')?[['Check',trigger('alexCheck')]]:[]),['Mystery Delivery',trigger('parcelBtn')],['Coin Shop',()=>window.coinShop()],['Community Feed',()=>{expand(false);$('feedBtn').click()}],['Appreciation Wall',trigger('thanks')],['Next Activity',activity],['Find Colleague',trigger('quickColleague')],['Camera',cameraMenu],['Light & graphics',graphics],['Joystick on / off',()=>window.vStick.click()],['Cinematic View',()=>cinema(true)],...Array.from(view.querySelectorAll('.jpTitle:not([hidden]):not(.witchHour)')).map(el=>[el.textContent.trim(),()=>{if(el.matches('button'))el.click();else el.querySelector('button')?.click()}]),['Explore',window.vExplore],...(club.member()?[['阿JEN & GEGE · Chases '+(window.guideOpt?'ON':'OFF'),()=>window.toggleChase()]]:[]),['Game settings',trigger('settings')],['Shopping',trigger('shops')],['Pause / Resume',trigger('pause')],['Dragon Express',()=>window.boardDragon()]
 ])}
 btn(bottom,'World',()=>expand(true))
 btn(bottom,'Me',()=>menu('Me',[['My Profile',trigger('mine')],['View Me',()=>window.viewSelf()],['Find Me',findMeNow],['Change outfit',()=>club.backpack()]]))
 btn(bottom,'Bag',()=>club.backpack())
 const chat=btn(bottom,'Chat',()=>menu('Chat',[['Private Messages',trigger('mail')],['Find Colleague',trigger('quickColleague')]]))
 btn(bottom,'More',more)
 btn(top,'Camera',cameraMenu).className='vDesk'
 btn(top,'More',more).className='vDesk'
 document.addEventListener('keydown',e=>{
  if(dialog.open||view.classList.contains('inOrbit')||e.target.closest('input,textarea,select,[contenteditable]'))return
  if(e.key==='Escape'){if(!exit.hidden)cinema(false);else if(stage.classList.contains('vFull'))expand(false);return}
  if(!visible||mineActor()?.liveRoom||e.ctrlKey||e.metaKey||e.altKey)return
  let d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key],a=mineActor()
  if(!d||!a)return;e.preventDefault()
  if(performance.now()-lastStep<260)return;lastStep=performance.now()
  let [x,z]=screenDelta(d[0],d[1]*Math.sin(elevation)),p=a.root.position
  let cell=walkTargets({x:p.x+x*3,z:p.z+z*3})[0];if(cell)queueWalk(a,{x:cell.x,z:cell.z})
 })
 let lastStep=0
 const pins=new Map()
 function contexts(){
  if(!small()&&!pins.size)return;let mobile=small(),a=mineActor(),p=a?.root.position,r=mineActor()?.liveRoom
  let [u,v]=p?project(p.x,p.y,p.z):[-100,-100],best=Infinity,winner
  for(let el of world.querySelectorAll('.jpRow,.rideStrip,.boutique,.baliPin,.hkPin,.fzBtn')){
   if(el.style.translate)el.style.translate='';if(el.hidden||!mobile||view.classList.contains('inOrbit')||el.matches('.jpActive,.leaveBeach,.inRide')||r){el.classList.remove('vFold');if(pins.has(el))pins.get(el).hidden=true;continue}
   const pct=t=>Number.parseFloat(t.includes('clamp(')?t.split(',')[1]:t)
   let x=pct(el.style.left),y=pct(el.style.top);if(el.style.left.endsWith('px'))x*=100/view.clientWidth;if(el.style.top.endsWith('px'))y*=100/view.clientHeight
   if(!Number.isFinite(x+y)){if(pins.has(el))pins.get(el).hidden=true;el.classList.remove('vFold');continue}
   let b=pins.get(el)
   if(!b){
    b=btn(world,el.matches('.boutique,[data-shop]')?'◇':'＋',()=>{selected=el;until=performance.now()+5200;contexts()})
    b.className='vPin';b.title=el.textContent.trim().slice(0,65);b.setAttribute('aria-label',b.title||'Show actions');pins.set(el,b)
   }
   let dist=Math.hypot((x-u)*.68/zoom,(y-v)*.68/zoom/aspect)
   if(selected===el&&performance.now()<until)dist=-1
   if(dist<7&&dist<best){best=dist;winner=el}
   b.style.left=x+'%';b.style.top=y+'%'
   b.hidden=x<0||y<0||x>100||y>100||getComputedStyle(el).display==='none'
   el.classList.add('vFold')
  }
  if(winner){
   winner.classList.remove('vFold');pins.get(winner).hidden=true
   if(winner.matches('.jpRow:not(button)')){
    const box=winner.getBoundingClientRect(),bounds=view.getBoundingClientRect()
    winner.style.translate='0px 0px'
    let dy=(parseFloat(pins.get(winner).style.top)-v)*view.clientHeight/100
    if(Math.abs(dy)<55&&Math.abs(parseFloat(pins.get(winner).style.left)-u)<20&&box.bottom<bounds.bottom-114)winner.style.translate='0px 58px'
   }
  }
 }
 let selected,until=0
 view.addEventListener('pointerdown',e=>{
  if(e.target.closest('.vHUD,.vPin,.xpStick'))dragged=false
 },true)
 setInterval(()=>{
  if(document.hidden||!visible)return
  const label=region()[0];if(name.textContent!==label)name.textContent=label
  home.textContent=stage.classList.contains('vFull')?'Home':'Expand'
  chat.textContent='Chat '+($('mail').textContent.match(/\d+/)?.[0]||'')
  contexts()
 },240)
 window.vLight=2;light();performanceLevel('Medium')
}