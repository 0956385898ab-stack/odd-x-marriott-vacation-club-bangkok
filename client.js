const endpoint=['localhost','127.0.0.1'].includes(location.hostname)?'http://127.0.0.1:8796':'https://odd-bangkok-community.odd-bangkok-hub.workers.dev'
let access=new URLSearchParams(location.hash.slice(1)).get('access')
if(access){history.replaceState(null,'',location.pathname+location.search)}
if(access)sessionStorage.setItem('odd.access',access);else access=sessionStorage.getItem('odd.access')||''
let dressGift=false,pollyGift=false,me='',records=[],online=false,seq=0
const shopNames=['The Clothing Store','The Bottoms Store','The Shoe Store','The Mask Shop','The Accessories Store','The Tech Store','The Hair Studio','The Costume House','The Elite Collection']
window.shopNames=shopNames
const uid=a=>a.profile.id||'p'+(a.i+1), all=k=>records.filter(r=>r.kind===k),one=(k,id)=>all(k).find(r=>r.id===id)?.data
const human=id=>window.cast?.find(a=>uid(a)===id),nameOf=id=>human(id)?.name||'Member',member=()=>!!me&&me!=='admin'
const items=()=>goods.concat(window.deliveryGoods,all('item').map(r=>r.data)),product=id=>items().find(i=>i.id===id)
const rawWardrobe=id=>Object.fromEntries(all('outfit').filter(r=>r.author===id&&r.data.item).map(r=>[r.data.slot,product(r.data.item)]))
const wardrobe=id=>{const w=rawWardrobe(id);return w.regalia?{regalia:w.regalia,...(w.cloud?{cloud:w.cloud}:{})}:w}
const localDay=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
const born=id=>one('profile',id)?.birthday===localDay().slice(5)
function toast(s){let n=get('toast')||add(dialog.open?dialog:document.body,'div','','toast');n.id='toast';(dialog.open?dialog:document.body).append(n);n.textContent=s;clearTimeout(n.timer);n.timer=setTimeout(()=>n.remove(),4400)}
function btn(p,t,fn,c='chip'){let b=add(p,'button',t,c);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){toast(e.message)}finally{b.disabled=false}};return b}
function field(p,label,v='',type='text'){let l=add(p,'label',label),e=add(l,type==='area'?'textarea':'input');if(type!=='area')e.type=type;e.value=v;return e}
function options(p,label,opts,v){let l=add(p,'label',label),s=add(l,'select');for(let [id,t] of opts)s.add(new Option(t,id));if(v!=null)s.value=v;return s}
function panel(title,sub='ODD.   /   BANGKOK',cls=''){openPanel();dialog.className=cls;add(content,'small',sub);add(content,'h2',title);return content}
async function rpc(op,args={}){
 if(!endpoint)throw Error('Registration service is not connected yet.')
 let r=await fetch(endpoint,{...(op==='state'&&typeof AbortSignal!=='undefined'&&AbortSignal.timeout?{signal:AbortSignal.timeout(14000)}:{}),method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+access},body:JSON.stringify({op,...args})})
 let obj=await r.json();if(!r.ok)throw Error(obj.error||'Service unavailable')
 if(obj.playReward){
 const {name,amount,next}=obj.playReward,owner=me
 const when=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(next)
 setTimeout(()=>{
 if(owner!==me)return
 document.getElementById('gamePay')?.remove()
 const n=add(dialog.open?dialog:document.fullscreenElement||document.body,'div','','gamePay')
 n.id='gamePay';n.setAttribute('role','status')
 add(n,'b','Thank you for playing '+name+'!')
 add(n,'div',amount?'Congratulations! You earned 10 Coins.':'Already collected · Keep playing for fun!')
 add(n,'small','Next reward · '+when+' Bangkok time')
 setTimeout(()=>n.remove(),5700)
 },350)
 }
 if(obj.rewardUnavailable)toast('Coin service unavailable. Try the game again later.')
 return obj
}
async function save(op,args){
 const owner=me,r=await rpc(op,args)
 await sync()
 if(op==='wear'&&owner===me){
 await window.pullWorld?.()
 const changed=()=>args.data?.remove?!isOn(product(args.id)):isOn(product(args.id))
 if(!changed())await sync()
 if(!changed())throw Error('Outfit was not confirmed. Reopen the shop and try again.')
 }
 return r
}
function locked(p){if(p.querySelector('.notice'))return;add(p,'p',!online?'Member services are not connected. No registration has been submitted.':me==='admin'?'Use a personal link for member actions.':'Open your personal access link to participate. Keep it private.','notice')}
async function sync(){
 let n=++seq,res
 try{
  res=await rpc('state')
  if(n!==seq)return
  if(!Array.isArray(res.rows)||typeof res.me!=='string')throw Error('Incomplete session')
  clearTimeout(retrySync);retryDelay=1200;online=true
 }catch{
  if(n!==seq)return
  online=false
  clearTimeout(retrySync)
  retrySync=setTimeout(()=>{if(!document.hidden)sync().then(connect)},retryDelay)
  retryDelay=Math.min(15000,retryDelay*2)
  return
 }
 if(access&&!res.me){access='';sessionStorage.removeItem('odd.access');disconnect()}
 let before=records,was=me;me=res.me;dressGift=!!res.dressGift;pollyGift=!!res.pollyGift;records=res.rows
 if(was&&was!==me){if(online)sessionStorage.removeItem('odd.access');dialog.close();content.replaceChildren();get('feed').replaceChildren();cachePic.clear();channel?.close()}
 if(n>1&&was===me&&records.some(r=>r.kind==='msg'&&r.recipient===me&&!r.data.read&&!before.some(x=>x.id===r.id)))toast('New private message')
 if(n===1||was!==me||JSON.stringify(before)!==JSON.stringify(records)){
 window.updateCast?.();nextActivity();feedView();if(dialog.open)window.refreshPanel?.()
 }
 if(was!==me){lastVisit=0;recordVisit();window.refreshCheck?.()}
 window.memberChanged?.(was,me);window.deliveryTime?.(res.serverTime);get('bells').textContent='Notifications'+(unread()?' · '+unread():'');get('mail').textContent='My Messages'+(unread()?' ('+unread()+')':'');get('mine').textContent=me==='admin'?'Admin':me?nameOf(me)+(unread()?' · '+unread():''):'My Space'
}
const cachePic=new Map()
async function picture(p,src,alt){
 if(!src)return
 let im=add(p,'img');im.alt=alt
 if(src.startsWith('asset:')){let id=src.slice(6);if(!cachePic.has(id))cachePic.set(id,rpc('photo',{id}).then(r=>r.src));im.src=await cachePic.get(id)}
 else if(src==='assets/321-bbq.jpg')im.src=src
}
async function upload(file){
 if(!file)return ''
 const image=await createImageBitmap(file),c=document.createElement('canvas'),k=Math.min(1,1050/Math.max(image.width,image.height))
 c.width=image.width*k;c.height=image.height*k;c.getContext('2d').drawImage(image,0,0,c.width,c.height);image.close()
 return (await rpc('upload',{data:{src:c.toDataURL('image/jpeg',.72)}})).id
}
function avatar(p,id,look=wardrobe(id),size=150){let a=human(id);if(a)window.paintAvatar(p,a,look,size)}
function expressionPanel(p,id,own){
 const wrap=add(p,'div','','expressionPanel')
 const list=own?add(wrap,'div','','expressions'):null
 const preview=add(wrap,'div','','facePreview')
 const choices=[['laugh','😄','Laugh'],['cry','😭','Cry'],['smirk','😏','Mischievous grin'],['sleep','😴','Sleepy'],['wow','😲','Surprised']]
 let busy=false
 if(own){
 list.setAttribute('role','group');list.setAttribute('aria-label','Change expression')
 for(const [key,icon,label] of choices){
 const button=btn(list,icon,async()=>{
 if(busy||me!==id)return
 busy=true
 try{await save('expression',{data:{mood:one('expression',id)?.mood===key?'':key}});if(wrap.isConnected)draw()}finally{busy=false}
 },'moodChoice')
 button.dataset.value=key;button.title=label;button.setAttribute('aria-label',label)
 }
 }
 function draw(){
 const current=one('expression',id)?.mood
 for(let b of list?.children||[])b.setAttribute('aria-pressed',String(current===b.dataset.value))
 preview.dataset.portraitOwner=id;preview.replaceChildren();avatar(preview,id,wardrobe(id),264);const beauty=window.appliedBeauty?.(id);if(beauty?.length)add(preview,'small',beauty.join(' • '),'profileBeauty')
 if(own)add(preview,'small',current?'Tap again to reset':'Choose an expression')
 }
 draw()
 window.refreshPanel=()=>{if(wrap.isConnected&&(!own||me===id))draw()}
}
function streetButton(p,after){
 const owner=me
 return btn(p,'Wear my regular clothes',async()=>{
  if(me===owner&&await window.restoreStreet()&&me===owner)after()
 },'chip')
}
function profile(a){
 let id=uid(a),info=one('profile',id)||{},p=panel(a.name+(a.profile.giantBadge?' · 管理員':''),a.profile.department),own=id===me
 if(!own&&member())window.offerCarry?.(p,id)
 expressionPanel(p,id,own);window.petInfo?.(p,id,own)
 if(info.status)add(p,'blockquote',info.status)
 if(info.bio)add(p,'p',info.bio)
 if(info.birthday)add(p,'p','Birthday · '+info.birthday+(born(id)?'  🎂 Happy birthday!':''))
 const label=add(p,'p',''),refreshFace=window.refreshPanel
 const restore=own?streetButton(p,()=>window.refreshPanel?.()):null
 function updateWearing(){
  const names=Object.values(wardrobe(id)).filter(i=>i&&!maskedBySwimwear(id,i)).map(i=>i.name)
  const swim=window.beachSuitName?.(a);if(swim)names.unshift(swim);if(restore)restore.hidden=!swim
  label.textContent='Wearing · '+(names.join(', ')||'Original outfit')
 }
 updateWearing()
 window.refreshPanel=()=>{refreshFace?.();updateWearing()}
 if(info.display?.length)add(p,'p','Collection · '+info.display.map(i=>product(i)?.name).join(' · '))
 if(own)myTools(p)
 else btn(p,'Send Message',()=>member()?conversation(id):locked(p),'primary')
 btn(p,'Find on map',()=>{dialog.close();window.locatePerson(a)})
 if(!own)return
 let line=add(p,'div','','reactions')
 for(let label of ['Wave hello','Coffee','Thank you'])btn(line,label,()=>{dialog.close();window.greet(a,label)})
 add(p,'small','Reactions are local animations only.')
}
function myTools(p){
 for(let [t,f] of [['My Profile',editMe],['My Status',editMe],['Backpack',backpack],['My Wardrobe',()=>storeView(-1)],['My Collection',()=>storeView(-2)],['Gachapon Station',()=>window.gachaStation()],['Mystery Collection',()=>window.mysteryShelf(human(me))],['My Messages',inbox],['My Events',myEvents],['Exit this session',()=>{sessionStorage.removeItem('odd.access');location.reload()}]])btn(p,t,f)
 add(p,'p','Keep your personal link private. Anyone with it can use this character.','notice')
}
function editMe(){
 let p=panel('My Profile'),v=one('profile',me)||{},bio=field(p,'Introduction',v.bio,'area'),status=field(p,'My Status',v.status),birthday=field(p,'Optional public birthday · MM-DD',v.birthday)
 add(p,'p','Visible to colleagues. Leave blank to hide. Select awards to display.')
 let checks=all('claim').filter(r=>product(r.data.item)?.elite).map(r=>{let i=r.data.item,b=field(p,product(i).name,'','checkbox');b.checked=v.display?.includes(i);return [i,b]})
 btn(p,'Save profile',async()=>{await save('profile',{data:{bio:bio.value,status:status.value,birthday:birthday.value,display:checks.filter(j=>j[1].checked).map(j=>j[0])}});profile(human(me))},'primary')
}
function inventory(){
 if(!member())return []
 const owned=new Set(all('claim').filter(r=>r.recipient===me).map(r=>r.data.item))
 for(const r of all('japan'))if(r.author===me&&r.recipient===me)owned.add('jp-gacha-'+r.data.pick)
 return [...items().filter(i=>owned.has(i.id)),...(window.magicInventory?.()||[])]
}
function maskedBySwimwear(id,i){return ['top','bottom','suit','regalia'].includes(i.slot)&&!!window.beachSuitName?.(human(id))}
function isOn(i){return i.magic?i.worn:!maskedBySwimwear(me,i)&&wardrobe(me)[i.slot]?.id===i.id}
async function togglePin(i){
 if(!member())return
 if(i.magic)await window.toggleMagic(i)
 else await save('wear',{id:i.id,data:{remove:isOn(i)}})
}
function faces(){let p=panel('Expressions');if(!member())return locked(p);expressionPanel(p,me,true)}
function backpack(initial='All'){
 const p=panel('Backpack','WHAT TO WEAR','wide')
 if(!member())return locked(p)
 const main=add(p,'div','','packLayout'),preview=add(main,'div','','packLook'),list=add(main,'div')
 const portraitWrap=add(preview,'div','','packPortrait');avatar(portraitWrap,me,wardrobe(me),196);add(preview,'b',nameOf(me))
 const restore=streetButton(preview,()=>backpack(filter))
 btn(preview,'Face & Body',()=>window.niuStudio(false));btn(preview,'Expressions',faces);btn(preview,'My Pet',()=>window.showPet());btn(preview,'Gachapon Station',()=>window.gachaStation())
 const search=add(list,'input');search.placeholder='Search your items';search.type='search'
 const nav=add(list,'div','','expNav'),rack=add(list,'div','','packRack')
 const section=i=>{
 if(i.magic)return /hat|crown|mask/i.test(i.name)?"Head":/pet|cat|owl|fox|ghost|rabbit/i.test(i.name)?'Pets':/robe|dress|outfit|costume|fashion/i.test(i.name)?'Outfits':/boots/i.test(i.name)?'Shoes':'Accessories'
 return ({regalia:'Outfits',top:'Tops',bottom:'Bottoms',suit:'Outfits',feet:'Shoes',shoes:'Shoes',pet:'Pets',hair:'Head',head:'Head',mask:'Head',eyes:'Head'})[i.slot]||'Accessories'
 }
 const groups=['Coin Shop','Wearing','All','Outfits','Tops','Bottoms','Shoes','Head','Accessories','Pets']
 const deliveryIds=new Set(window.deliveryGoods.map(i=>i.id))
 const origin=i=>i.coin?'Coin Shop':i.sourceGroup|| (i.magic?'Magic':deliveryIds.has(i.id)?'Mystery Delivery':i.jp!=null?'Japan':i.hkLook!=null?'Hong Kong':i.fzLook!=null?'Forbidden Zone':i.elite?'Elite':'Other')
 const collect=()=>[...inventory(),...[['Bali',window.beachItems],['Taiwan',window.islandItems],['Mystery Claw',window.clawItems]].flatMap(([sourceGroup,fn])=>(fn?.()||[]).map(i=>({...i,sourceGroup})))]
 const shelf=add(list,'div','','packShelf');list.insertBefore(shelf,nav)
 const source=add(shelf,'select');source.setAttribute('aria-label','Filter by collection')
 for(const label of ['All collections','Coin Shop','Mystery Delivery','Mystery Claw','Japan','Taiwan','Hong Kong','Forbidden Zone','Bali','Magic','Elite','Other'])source.add(new Option(label,label))
 const summary=add(shelf,'small','')
 const purchased=collect().filter(i=>i.coin).length
 let filter=groups.includes(initial)?initial:'All'
 const wearing=i=>i.toggle?i.worn:isOn(i)
 const dusk=inventory().filter(i=>i.dusk)
 if(dusk.length===6){

 const full=dusk.every(isOn)
 const outfit=btn(preview,full?'Put away Dusk set':'Wear Dusk set',async()=>{
 outfit.disabled=true
 try{await save('duskSet',{data:{remove:full}});backpack(filter)}finally{outfit.disabled=false}
 },'primary')

 }
 for(let name of groups){
  const b=btn(nav,name==='Coin Shop'?'Coin Shop ('+purchased+')':name,()=>{
   filter=name;source.selectedIndex=0;search.value='';rack.scrollTop=0;draw()
  })
  b.dataset.category=name
 }
 source.onchange=()=>{filter=source.value==='Coin Shop'?'Coin Shop':'All';search.value='';rack.scrollTop=0;draw()}
 function draw(){
  restore.hidden=!window.beachSuitName?.(human(me))
  rack.replaceChildren()
  for(let b of nav.children)b.setAttribute('aria-pressed',b.dataset.category===filter)
  const matches=collect().filter(i=>(!source.selectedIndex||origin(i)===source.value)&&(filter==='All'||(filter==='Coin Shop'?!!i.coin:filter==='Wearing'?wearing(i):section(i)===filter))&&(origin(i)+' '+i.name+' '+(i.move||'')).toLowerCase().includes(search.value.trim().toLowerCase()))
  summary.textContent=filter==='Coin Shop'?'Owned sets · Wear again for free':matches.length+' items'
  if(!matches.length){
   add(rack,'p',filter==='Coin Shop'&&!purchased?'Your purchased sets will appear here.':'No matching items.')
   if(filter==='Coin Shop'&&!purchased)btn(rack,'Visit Coin Shop',()=>window.coinShop())
  }
  for(let i of matches){
   const r=add(rack,'div','','packRow'),t=add(r,'div')
   r.style.borderLeftColor=i.color||'#967145';add(t,'b',i.name);add(t,'small',section(i)+' · '+origin(i)+(i.coin&&i.move?' · '+i.move:''))
   btn(r,wearing(i)?'Put away':'Wear',async()=>{if(i.toggle)await i.toggle();else await togglePin(i);if(i.dusk&&dusk.length===6)return backpack(filter);portraitWrap.replaceChildren();avatar(portraitWrap,me,wardrobe(me),196);draw()})
  }
 }
 if(initial==='Japan')source.value='Japan';search.oninput=draw;draw()
}
function storeView(k){
 let id=member()?me:uid(window.cast[0]),p=panel(k===97?'Blackgate Couture':k===96?'Hong Kong Exclusive':shopNames[k]|| (k===-1?'My Wardrobe':'My Collection'),k===97?'FORBIDDEN ZONE   /   FREE SETS & CLOUDS':k===96?'KOWLOON   /   TEN FREE LOOKS':'SHOPPING DISTRICT','wide')
 if(k===8)btn(p,'Coin Shop · Limited Sets',()=>window.coinShop(),'primary')
 if(member())btn(p,'Backpack',backpack)
 btn(p,'EXIT',()=>dialog.close());let nav=options(p,'Browse',shopNames.map((s,i)=>[i,s]).concat([[-1,'My Wardrobe'],[-2,'My Collection']]),k);if(k===97)nav.add(new Option('Blackgate Couture',97,true,true));if(k===96)nav.add(new Option('Hong Kong Exclusive',96,true,true));nav.onchange=()=>storeView(+nav.value)
 let grid=add(p,'div','','shopGrid'),left=add(grid,'div','','fitting'),right=add(grid,'div','','rack')
 let assortment=items().filter(i=>k>=0?(!i.coin&&(k===96?i.hkLook!=null:k===97?i.fzLook!=null||i.cloud:i.shop===k)):(one('claim',id+'_'+i.id)||i.jp!=null&&one('japan',id+'_'+i.jp))&&(k===-1||i.elite))
 const instant=(k===97||k===96||k>=0&&k<8)&&member()
 if(instant)add(right,'small','Tap an item to wear it now.')
 let saving=false
 function preview(i,apply=false){
 if(saving)return
 for(const el of right.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el.dataset.item===i.id))
 left.replaceChildren();let look=wardrobe(id);if(look.regalia&&apply&&!i.coin)look={};let worn=!maskedBySwimwear(id,i)&&look[i.slot]?.id===i.id
 if(apply||!instant){if(i.slot==='suit'){delete look.top;delete look.bottom}else if(['top','bottom'].includes(i.slot))delete look.suit;look[i.slot]=i}
 const actor=human(id);if(actor)window.paintAvatar(left,actor,look,204,true);add(left,'h3',instant&&!apply&&!worn?'Current outfit':i.name);add(left,'p',i.elite?'Performance Special · '+(i.month||'Limited'):'Complimentary · '+i.slot)
 if(!member()){add(left,'small','Preview only · '+nameOf(id));locked(left)}
 else if(i.elite&&!one('grant',id+'_'+i.id)&&!one('claim',id+'_'+i.id))add(left,'p','Award eligibility required.')
 else {
 if(instant&&!apply&&!worn){add(left,'strong','Select an item to wear it.','wearStatus');return}
 const note=add(left,'strong',worn?'✓ Wearing now':'Preview','wearStatus')
 const button=btn(left,worn?'Take off':'Wear Now',async()=>{
 saving=true;right.inert=true;note.textContent='Saving…'
 try{
 await save('wear',{id:i.id,data:{remove:worn}})
 if(!left.isConnected||!dialog.open||me!==id)return
 saving=false;preview(i)
 left.querySelector('.wearStatus').textContent=worn?'Removed · In Backpack':'✓ Wearing now'
 if(worn&&!instant){const c=left.querySelector('canvas');if(c){let tmp=document.createElement('div');window.paintAvatar(tmp,actor,wardrobe(id),204,true);c.replaceWith(tmp.firstChild)}}
 }catch(e){note.textContent=e.message;throw e}finally{saving=false;right.inert=false}
 },'primary')
 left.insertBefore(button,note);if(k===97||k===96)btn(left,'EXIT',()=>dialog.close(),'chip')
 if(instant&&apply&&!worn)button.click()

 }
 }
 for(let i of assortment){let b=btn(right,i.name,()=>{preview(i,true);if(innerWidth<760)left.scrollIntoView({block:'nearest'})});if(k===97&&i.cloud)b.title='Free cloud colour';if(i.cute!=null)b.classList.add("cuteNew");b.dataset.item=i.id;b.style.borderLeft='5px solid '+i.color}
 if(assortment.length)preview(assortment.find(isOn)||assortment[0]);else add(left,'p','No items collected yet.')
}
let lastVisit=0
function recordVisit(){
 if(!member()||document.hidden||Date.now()-lastVisit<60000)return
 lastVisit=Date.now()
 rpc('visit').catch(()=>{lastVisit=0})
}
for(const ev of ['pointerdown','keydown','wheel','visibilitychange'])document.addEventListener(ev,e=>{if(e.isTrusted)recordVisit()},{capture:true,passive:true})
async function showVisits(){
 if(me!=='p49')return
 window.deferLetter?.()
 const p=panel('Last 24 hours','CHECK   /   BANGKOK TIME')
 add(p,'p','Last personal link visit or interaction. Automatic character movement is excluded.')
 const block=add(p,'div')
 btn(p,'Refresh',showVisits)
 block.textContent='Loading…'
 try{
  const {visits}=await rpc('checkVisits')
  if(me!=='p49'||!block.isConnected)return
  block.textContent=''
  add(block,'b',visits.length+' players')
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})
  for(const v of visits){
   const row=add(block,'div','','checkRow')
   add(row,'strong',nameOf(v.id));add(row,'span',fmt.format(v.stamp))
  }
 }catch{block.textContent='Unable to load visits. Please refresh.'}
}
window.club={showVisits,isOn,togglePin,faces,backpack,member,save,rpc,toast,sync,current:()=>me,unread:()=>unread(),profile,storeView,uid,wardrobe,born,one,all}
get('mine').onclick=()=>me==='admin'?adminHome():member()?profile(human(me)):locked(panel('My Space'))


let retrySync,retryDelay=1200,retrySocket,wakeTimer,channel,liveConnected=false,queued,prevDay=localDay()
function disconnect(){
 clearTimeout(retrySocket);clearTimeout(queued)
 const old=channel;channel=null;liveConnected=false;old?.close()
}
function connect(){
 if(document.hidden)return
 if(!access||!me||channel&&channel.readyState<2)return
 const ws=channel=new WebSocket(endpoint.replace(/^http/,'ws')+'/motion')
 const timeout=setTimeout(()=>{if(channel===ws&&!liveConnected)ws.close()},12000)
 ws.onopen=()=>{if(channel===ws)ws.send(access)}
 ws.onmessage=e=>{if(channel!==ws)return;clearTimeout(timeout);liveConnected=true;if(e.data.startsWith('pose:')){window.readPose?.(JSON.parse(e.data.slice(5)));return}if(['world','chat','erase'].includes(e.data)){window.receiveLive?.(e.data);return}if(e.data==='ready')window.receiveLive?.('ready');clearTimeout(queued);queued=setTimeout(sync,500)}
 ws.onclose=e=>{clearTimeout(timeout);if(channel!==ws)return;liveConnected=false;channel=null
  if(me&&!document.hidden)retrySocket=setTimeout(()=>sync().then(connect),e.code===4001?0:2000)
 }
}
window.startClub=async()=>{await sync();connect();watchAttendance();await manageGuest()}
function wake(){
 clearTimeout(wakeTimer)
 if(document.hidden)return
 wakeTimer=setTimeout(async()=>{
  disconnect()
  if(guestSocket){guestSocket.onclose=null;guestSocket.close();guestSocket=null}
  await sync()
  if(document.hidden)return
  if(me){connect();window.pullWorld?.(true)}else watchAttendance()
  if(dialog.open)window.refreshPanel?.()
 },100)
}
document.addEventListener('visibilitychange',wake)
window.addEventListener('online',wake)
window.addEventListener('pageshow',e=>{if(e.persisted)wake()})
window.addEventListener('hashchange',()=>{
 const key=new URLSearchParams(location.hash.slice(1)).get('access')
 if(!key)return
 if(key!==access){location.reload();return}
 history.replaceState(null,'',location.pathname+location.search);wake()
})
setInterval(()=>{if(localDay()!==prevDay){prevDay=localDay();window.updateCast?.();feedView()}},60000)

window.sendPose=values=>{if(liveConnected&&channel?.readyState===1&&channel.bufferedAmount<4096)channel.send('pose:'+JSON.stringify(values))}
window.socketReady=()=>liveConnected
