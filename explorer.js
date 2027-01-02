{
const make=(parent,cls)=>add(parent,'div','',cls)
const keyFor=k=>'odd.nav.'+(myUid()||'guest')+'.'+k
function readList(k){try{const list=JSON.parse(localStorage.getItem(keyFor(k)));return Array.isArray(list)?list:[]}catch{return []}}
function writeList(k,l){try{localStorage.setItem(keyFor(k),JSON.stringify(l))}catch{club.toast('Device storage unavailable')}}
const districts=[
 ['Little Japan',0,118.5,'🌸','Ramen · shrine · bullet train'],
 ['Little Taiwan',91.5,103.5,'🏮','Night market · Alishan'],
 ['The Witching World',-97.5,118.5,'🔮','Dragons · potions · pets'],
 ['Little Hong Kong',211.5,3,'🌃','Hong Kong · HK Exclusive · Typhoon · Helicopter'],
 ['Forbidden Zone',219,111,'☣','Forbidden Zone · Zombies · Blackgate Couture · Escape'],
 ['Our Office',0,0,'☕','Lounge · studio · coffee'],
 ['Fun Park',-67,0,'🎡','Pirate ship · pool · cars'],
 ['Zoo',59,0,'🦒','Animals · garden paths'],
 ['Chinatown',136,8,'🛺','Tuk-tuk · night market'],
 ['Riverside',0,35,'⛵','River boat · bridges'],
 ['Shopping District',-136,0,'🛍️','Fashion Plaza · boutiques'],
 ['Bali Beach Club',-306,1.5,'🌴','Beach · floats · boutique'],
 ['The Playground',-241.5,25.5,'🎢','Roller coaster · games'],['Little Yunnan',-309,48,'🏔','Erhai Lake · tea · skyway'],['Little Chengdu',-219,48,'🐼','Pandas · Sichuan Opera']]
window.regionsV2=districts;const goMenu=$('go')
for(const [name] of districts)goMenu.add(new Option(name==='Little Hong Kong'?'Hong Kong':name,name))
goMenu.add(new Option('🐉 Dragon Express','skyrail'))
goMenu.onchange=()=>{
 if(goMenu.value==='skyrail'){goMenu.selectedIndex=0;window.boardDragon?.();return}
 const region=districts.find(([name])=>name===goMenu.value)
 goMenu.selectedIndex=0
 if(region)visitCountry(region)
}
const quickMenu=goMenu.cloneNode(true)
quickMenu.id='quickRegions'
for(const menu of [quickMenu,goMenu]){menu.style.minHeight='44px';menu.addEventListener('pointerdown',e=>e.stopPropagation());menu.addEventListener('keydown',e=>e.stopPropagation())}
quickMenu.onchange=()=>{goMenu.value=quickMenu.value;quickMenu.selectedIndex=0;goMenu.onchange()}
quick.prepend(quickMenu)
function places(){
 const list=[...districts,['Death River',213,118.5,'🐊','Forbidden Zone'],['Prison',222,171,'⛓','Forbidden Zone'],['Victoria Harbour',228,27,'⛴','Hong Kong'],['The Peak',255,-16,'⛰','Hong Kong'],['Central',231,3,'🏙','Hong Kong'],['Crazy Taxi',193.5,3,'🚕','Hong Kong'],['Hong Kong Exclusive',()=>club.storeView(96),0,'👗','Hong Kong'],['Tower Climb',229.5,3,'🏙','Hong Kong'],['Harbour Cruise',228,27,'🛥️','Hong Kong'],['Typhoon 10',252,3,'🌪','Hong Kong']]
 for(let [title,x,z] of stops.slice(5))if(!list.some(a=>a[0]===title))list.push([title,x,z,'↗',typeof x==='string'?'Ride':'Destination'])
 for(let [title,,x,z] of [...Object.values(jpSites),...Object.values(witchCfg.sites),...Object.values(window.exploreTW?.()||{})])list.push([title,x,z+2,'✦',x< -58?'Magic':x>58?'Taiwan':'Japan'])
 list.push(['CHINA COIN SHOP',-256.5,49.5,'◉','Little Yunnan · Little Chengdu'])
 for(let [i,n] of window.shopNames.entries())list.push([n,()=>club.storeView(i),0,'◇','Shopping District'])
 for(let [id,title,x,z] of defines)list.push([title,()=>mineActor()?directRide(id):travel(x,1-z*.6,40),0,'▶','Playground · Play'])
 return list
}
function visit(place){
 const [label,x,z]=place
 dialog.close();$('office').scrollIntoView({block:'start'})
 if(typeof x==='function')x()
 else if(typeof x==='string')directRide(x)
 else if(mineActor()){if(mineActor().liveRoom&&!confirm('Leave your current activity and go to '+label+'?'))return;command('jump','',{x,z})}
 else travel(x,1-z*.6,44)
 writeList('recent',[label,...readList('recent').filter(n=>n!==label)].slice(0,5))
}
const keywords={'Mutation Lab':'dna 基因 實驗室','Witch’s Kitchen':'potion 變身 女巫 廚房','Magic Carpet':'飛毯','Sky Whale':'巨鯨','Fortune Wheel':'轉盤','Little Japan':'日本 東京','Little Taiwan':'台灣 台湾','The Witching World':'魔法世界','Shopping District':'商店街','The Shoe Store':'鞋子 高跟鞋','Our Office':'辦公室 办公室','The Playground':'遊樂場 游乐场','Mega Roller Coaster':'雲霄飛車 过山车','River Boat':'船 遊船 游船','Bumper Cars':'碰碰車 碰碰车','Swimming Pool':'泳池 游泳'}
function explore(){
 openPanel();dialog.className='wide explorer';add(content,'small','ODD.   /   BANGKOK');add(content,'h2','World Explorer')
 let search=add(content,'input');search.placeholder='Search worlds, rides & shops';search.type='search'
 const nav=make(content,'expNav'),grid=make(content,'expGrid'),list=places()
 let tab='Worlds'
 for(let n of ['Worlds','Favorites','Recent','All'])actionButton(nav,n,()=>{tab=n;search.value='';draw()})
 actionButton(nav,'Surprise me!',()=>visit(districts[Math.floor(Math.random()*districts.length)]))
 function draw(){
  grid.replaceChildren()
  let q=search.value.trim().toLowerCase().replace('拉麵','ramen').replace('拉面','ramen').replace('溫泉','onsen').replace('新幹線','shinkansen'),favorites=readList('stars')
  for(let b of nav.children)b.setAttribute('aria-pressed',b.textContent===tab&&!q)
  let group=q?list.filter(a=>(a[0]+' '+a[4]+' '+(keywords[a[0]]||'')).toLowerCase().includes(q)):tab==='Worlds'?districts:tab==='All'?list:readList(tab==='Recent'?'recent':'stars').map(n=>list.find(a=>a[0]===n)).filter(Boolean)
  if(!group.length)add(grid,'p',q?'No matches':tab==='Favorites'?'Tap ☆ to save a destination on this device.':'Your last five destinations appear here.')
  for(let item of group){
   const [name,,,icon,note]=item,box=make(grid,'expTile'),b=actionButton(box,'',()=>visit(item))
   add(b,'span',icon);add(b,'strong',name);add(b,'small',note)
   let fav=favorites.includes(name),star=actionButton(box,fav?'★':'☆',()=>{writeList('stars',fav?favorites.filter(n=>n!==name):[name,...favorites]);draw()})
   star.setAttribute('aria-label',(fav?'Unsave ':'Save ')+name)
  }
 }
 search.oninput=draw;draw()
}
const launch=actionButton(stage.querySelector('.tools'),'✦ Explore',explore)
launch.id='exploreWorld';stage.querySelector('.tools').prepend(launch)
dock.firstElementChild.onclick=explore
const rail=make(stage,'expRail');$('split').after(rail)
const cams=make(rail,'expCams')
let mode='Explore',stickOn=mediaWorld.matches&&localStorage.getItem('odd.stick')!=='off'
function changeMode(m){
 if(m!=='Explore'&&!mineActor())return $('mine').click()
 mode=m
 stopCamera();following=m!=='Explore'
 if(following){findMeNow();if(m==='Play'){zoom=68/(aspect<1?13:19);move()}}
 else{$('follow').textContent='Follow';$('follow').setAttribute('aria-pressed','false')}
}
for(let n of ['Explore','Follow Me','Play'])actionButton(cams,n,()=>changeMode(n))
const names=actionButton(cams,'Hide names',()=>{$('names').click();refresh()})
const bag=()=>club.backpack()
let pairs=[],rest=[],ownPair
const drop=actionButton(view,'',()=>command('drop'));drop.className='xpDrop';drop.hidden=true
for(let ev of ['pointerdown','pointerup','click','dblclick'])drop.addEventListener(ev,e=>e.stopPropagation())
window.carryHost=a=>{const id=club.uid(a),p=pairs.find(l=>l.guest===id);return p?actorFor(p.host)||a:a}
window.syncCarry=data=>{
 const old=pairs
 pairs=data.pairs||[]
 if(old.some(link=>!pairs.some(l=>l.guest===link.guest)))window.clearCarry?.()
 for(const link of old){
  if(pairs.some(l=>l.guest===link.guest)||data.rooms.some(r=>r.seats.some(s=>s.uid===link.guest)))continue
  const host=actorFor(link.host),guest=actorFor(link.guest)
  if(!host||!guest||guest.liveRoom||data.moves[link.guest]?.stamp!==guest.walkStamp)continue
  const {x,z}=host.root.position
  if(Number.isFinite(x)&&Number.isFinite(z))landAt(guest,{x,z})
 }
 const prev=ownPair
 ownPair=pairs.find(p=>p.host===myUid()||p.guest===myUid())
 if(ownPair?.guest===myUid()&&ownPair?.host!==prev?.host)requestAnimationFrame(()=>{if(ownPair?.guest===myUid())findMeNow()})
 drop.hidden=!ownPair
 if(ownPair)drop.textContent=ownPair.host===myUid()?'Put down · 放下':'Get down · 下來'
}
window.offerCarry=(el,id)=>{
 let b=actionButton(el,'Piggyback · 背起來',async()=>{
  b.disabled=true
  try{if(await command('carry','',{},id)){dialog.close();findMeNow()}}finally{b.disabled=false}
 });b.className='primary'
}
window.clearCarry=()=>{
 for(let [a,pos,roll,legs] of rest){a.root.position.copy(pos);a.body.rotation.z=roll;a.legs.forEach((l,i)=>l.rotation.x=legs[i])}
 rest=[]
}
window.paintCarry=()=>{
 for(let {host,guest} of pairs){
  let a=actorFor(host),b=actorFor(guest)
  if(!a||!b||a.liveRoom||b.liveRoom)continue
  if(guest===myUid()&&tracking===b)tracking=a
  const p=a.root.position,h=a.body.scale.x*1.49
  rest.push([b,b.root.position.clone(),b.body.rotation.z,b.legs.map(l=>l.rotation.x)])
  b.root.position.set(p.x+.52,p.y+h,p.z-.69);b.body.rotation.z=-.17
  for(let l of b.legs)l.rotation.x=-1.2
  b.tag.hidden=b.hit.hidden=a.hit.hidden
  if(!a.hit.hidden){place(b.hit,p.x+.52,p.y+h,p.z-.69);place(b.tag,p.x+.52,p.y+h+b.body.scale.x*2.9,p.z-.69);place(a.tag,p.x-1.2,p.y+1,p.z+.55)}
 }
}
actionButton(rail,'Backpack',bag).className='hkBag'
const mini=add(view,'canvas','','xpMini');mini.width=650;mini.height=246;mini.setAttribute('aria-label','Move camera · world map')
const mapToggle=actionButton(view,'Map',()=>{mini.hidden=!mini.hidden;mapToggle.textContent=mini.hidden?'Map':'Close map';refresh()})
mapToggle.className='xpToggle';mini.hidden=true;mapToggle.textContent=mini.hidden?'Map':'Close map'
const pen=mini.getContext('2d')
function paint(){
 if(mini.hidden)return
 pen.clearRect(0,0,650,246);pen.save();pen.translate(366,34)
 pen.fillStyle='#9ed1d0';pen.fillRect(-342,73,510,9);pen.fillRect(-69,116,16,5);pen.fillRect(55,116,14,5)
 let zones=[[-342,-25,170,98,'PLAY','#635681'],[-170,-25,70,98,'SHOP','#905361'],[-100,-25,65,55,'PARK','#a76d40'],[-35,-25,70,55,'OFFICE','#745039'],[35,-25,64,55,'ZOO','#437259'],[174,78,94,108,'ZONE','#476953'],[170,-25,98,58,'HK','#b43469'],[99,-25,69,98,'CHINA','#a44b40'],[-100,30,199,43,'RIVER','#396785'],[-340,81,271,64,'MAGIC','#61459a'],[-55,81,110,64,'JAPAN','#995973'],[69,81,99,106,'TAIWAN','#407b70']]
 pen.textAlign='center';pen.font='bold 16px Arial'
 for(let [x,z,w,h,label,c] of zones){pen.fillStyle=c;pen.fillRect(x+1,z+1,w-2,h-2);pen.fillStyle='#ffffff16';for(let j=6;j<w-6;j+=12){pen.fillRect(x+j,z+5,7,6);pen.fillRect(x+j,z+h-11,7,6)}
 pen.fillStyle='white';pen.fillText(label,x+w/2,z+h/2+5,w-5)}
 pen.strokeStyle='#fff';pen.lineWidth=2;pen.strokeRect(camera.left,-camera.top/.6,camera.right-camera.left,(camera.top-camera.bottom)/.6)
 let a=mineActor();if(a){let p=a.root.position;pen.fillStyle='#ffd566';pen.beginPath();pen.arc(p.x,p.z,7,0,Math.PI*2);pen.fill();pen.stroke()}
 pen.restore()
}
mini.onclick=e=>{let r=mini.getBoundingClientRect();let x=(e.clientX-r.left)*650/r.width-366,z=(e.clientY-r.top)*246/r.height-34;changeMode('Explore');travel(x,-z*.6,Math.min(68/zoom,54),true);if(view.clientWidth<700)mapToggle.click()}
const stick=make(view,'xpStick'),nub=make(stick,'xpNub')
stick.hidden=true
const toggle=actionButton(cams,'Joystick',()=>{stickOn=!stickOn;localStorage.setItem('odd.stick',stickOn?'on':'off');toggle.setAttribute('aria-pressed',stickOn);refresh()})
let pointer=null,dx=0,dz=0,sending=false
function steer(e){
 let rect=stick.getBoundingClientRect(),x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2,r=Math.max(28,Math.hypot(x,y))
 dx=x/r;dz=y/r;nub.style.transform='translate('+dx*27+'px,'+dz*27+'px)'
}
function release(){pointer=null;dx=dz=0;nub.style.transform=''}
async function walk(){
 let a=mineActor()
 if(pointer===null||sending||Math.hypot(dx,dz)<.22||!a||a.liveRoom||document.hidden||dialog.open)return
 const [vx,vz]=screenDelta(dx,dz*Math.sin(elevation)),p=a.root.position,x=p.x+vx*3.3,z=p.z+vz*3.3
 let closest=5,dest
 for(let c of cells){let d=(c.x-x)**2+(c.z-z)**2;if(d<closest){closest=d;dest=c}}
 if(!dest)return
 sending=true;try{await queueWalk(a,{x:dest.x,z:dest.z})}finally{sending=false}
}
stick.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;stick.setPointerCapture(pointer);steer(e);if(tracking!==mineActor())changeMode('Follow Me');walk()}
stick.onpointermove=e=>{if(pointer===e.pointerId)steer(e)}
stick.onlostpointercapture=release;stick.onpointercancel=release;stick.onpointerup=release
window.addEventListener('blur',release)
for(let el of [stick,mini,mapToggle])for(let ev of ['pointerdown','pointerup','pointermove','click','dblclick','touchstart','touchend','wheel'])el.addEventListener(ev,e=>e.stopPropagation())
setInterval(walk,360)
window.vStick=toggle;window.vExplore=explore;let lastUid
function refresh(){
 if(document.hidden)return
 const a=mineActor()
 if(lastUid!==a){lastUid?.tag.classList.remove('myName');a?.tag.classList.add('myName');lastUid=a}
 let visible=world.classList.contains('labels')
 names.textContent=visible?'Hide names':'Show names'
 stick.hidden=!stickOn||!a||!!a.liveRoom||!mini.hidden&&view.clientHeight<320
 if(stick.hidden)release()
 if(lens)mode='Play';else if(!a||tracking!==a)mode='Explore';else mode=zoom>=68/(aspect<1?14:20)?'Play':'Follow Me'
 for(let b of [...cams.children].slice(0,3))b.setAttribute('aria-pressed',b.textContent===mode)
 paint()
}
actionButton(quick,'More',destinations)
const oldLayout=layout
new ResizeObserver(()=>{if(document.fullscreenElement||stage.classList.contains('expanded'))oldLayout()}).observe(rail)
setInterval(refresh,250);refresh()
}
