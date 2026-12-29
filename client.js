const endpoint=['localhost','127.0.0.1'].includes(location.hostname)?'http://127.0.0.1:8796':'https://odd-bangkok-community.odd-bangkok-hub.workers.dev'
let access=new URLSearchParams(location.hash.slice(1)).get('access')
if(access){history.replaceState(null,'',location.pathname+location.search)}
if(access)sessionStorage.setItem('odd.access',access);else access=sessionStorage.getItem('odd.access')||''
let me='',records=[],online=false,seq=0
const shopNames=['The Clothing Store','The Bottoms Store','The Shoe Store','The Mask Shop','The Accessories Store','The Tech Store','The Hair Studio','The Costume House','The Elite Collection']
window.shopNames=shopNames
const uid=a=>a.profile.id||'p'+(a.i+1), all=k=>records.filter(r=>r.kind===k),one=(k,id)=>all(k).find(r=>r.id===id)?.data
const human=id=>window.cast?.find(a=>uid(a)===id),nameOf=id=>human(id)?.name||'Member',member=()=>!!me&&me!=='admin'
const items=()=>goods.concat(all('item').map(r=>r.data)),product=id=>items().find(i=>i.id===id)
const wardrobe=id=>Object.fromEntries(all('outfit').filter(r=>r.author===id&&r.data.item).map(r=>[r.data.slot,product(r.data.item)]))
const localDay=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
const born=id=>one('profile',id)?.birthday===localDay().slice(5)
function toast(s){let n=get('toast')||add(dialog.open?dialog:document.body,'div','','toast');n.id='toast';(dialog.open?dialog:document.body).append(n);n.textContent=s;clearTimeout(n.timer);n.timer=setTimeout(()=>n.remove(),4400)}
function btn(p,t,fn,c='chip'){let b=add(p,'button',t,c);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){toast(e.message)}finally{b.disabled=false}};return b}
function field(p,label,v='',type='text'){let l=add(p,'label',label),e=add(l,type==='area'?'textarea':'input');if(type!=='area')e.type=type;e.value=v;return e}
function options(p,label,opts,v){let l=add(p,'label',label),s=add(l,'select');for(let [id,t] of opts)s.add(new Option(t,id));if(v!=null)s.value=v;return s}
function panel(title,sub='ODD.   /   BANGKOK',cls=''){openPanel();dialog.className=cls;add(content,'small',sub);add(content,'h2',title);return content}
async function rpc(op,args={}){
 if(!endpoint)throw Error('Registration service is not connected yet.')
 let r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+access},body:JSON.stringify({op,...args})})
 let obj=await r.json();if(!r.ok)throw Error(obj.error||'Service unavailable');return obj
}
async function save(op,args){let r=await rpc(op,args);await sync();return r}
function locked(p){if(p.querySelector('.notice'))return;add(p,'p',!online?'Member services are not connected. No registration has been submitted.':me==='admin'?'Use a personal link for member actions.':'Open your personal access link to participate. Keep it private.','notice')}
async function sync(){
 let n=++seq,res
 try{res=await rpc('state');if(n!==seq)return;online=true}catch{if(n!==seq)return;online=false;res={me:'',rows:[]}}
 let before=records,was=me;me=res.me;records=res.rows
 if(was&&was!==me){if(online)sessionStorage.removeItem('odd.access');dialog.close();content.replaceChildren();get('feed').replaceChildren();cachePic.clear();channel?.close()}
 if(n>1&&was===me&&records.some(r=>r.kind==='msg'&&r.recipient===me&&!r.data.read&&!before.some(x=>x.id===r.id)))toast('New private message')
 if(n===1||was!==me||JSON.stringify(before)!==JSON.stringify(records)){
 window.updateCast?.();nextActivity();feedView();if(dialog.open)window.refreshPanel?.()
 }
 window.memberChanged?.(was,me);get('bells').textContent='Notifications'+(unread()?' · '+unread():'');get('mail').textContent='My Messages'+(unread()?' ('+unread()+')':'');get('mine').textContent=me==='admin'?'Admin':me?nameOf(me)+(unread()?' · '+unread():''):'My Space'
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
 preview.replaceChildren();avatar(preview,id,wardrobe(id),264)
 if(own)add(preview,'small',current?'Tap again to reset':'Choose an expression')
 }
 draw()
 window.refreshPanel=()=>{if(wrap.isConnected&&(!own||me===id))draw()}
}
function profile(a){
 let id=uid(a),info=one('profile',id)||{},p=panel(a.name+(a.profile.giantBadge?' · 管理員':''),a.profile.department),own=id===me
 expressionPanel(p,id,own);window.petInfo?.(p,id,own)
 if(info.status)add(p,'blockquote',info.status)
 if(info.bio)add(p,'p',info.bio)
 if(info.birthday)add(p,'p','Birthday · '+info.birthday+(born(id)?'  🎂 Happy birthday!':''))
 add(p,'p','Wearing · '+(Object.values(wardrobe(id)).map(i=>i.name).join(', ')||'Original outfit'))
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
 for(let [t,f] of [['My Profile',editMe],['My Status',editMe],['Backpack',backpack],['My Wardrobe',()=>storeView(-1)],['My Collection',()=>storeView(-2)],['Japan Collection',()=>window.japanShelf()],['Mystery Collection',()=>window.mysteryShelf(human(me))],['My Messages',inbox],['My Events',myEvents],['Exit this session',()=>{sessionStorage.removeItem('odd.access');location.reload()}]])btn(p,t,f)
 add(p,'p','Keep your personal link private. Anyone with it can use this character.','notice')
}
function editMe(){
 let p=panel('My Profile'),v=one('profile',me)||{},bio=field(p,'Introduction',v.bio,'area'),status=field(p,'My Status',v.status),birthday=field(p,'Optional public birthday · MM-DD',v.birthday)
 add(p,'p','Visible to colleagues. Leave blank to hide. Select awards to display.')
 let checks=all('claim').filter(r=>product(r.data.item)?.elite).map(r=>{let i=r.data.item,b=field(p,product(i).name,'','checkbox');b.checked=v.display?.includes(i);return [i,b]})
 btn(p,'Save profile',async()=>{await save('profile',{data:{bio:bio.value,status:status.value,birthday:birthday.value,display:checks.filter(j=>j[1].checked).map(j=>j[0])}});profile(human(me))},'primary')
}
function backpack(){
 const p=panel('Backpack','MY WARDROBE');if(member()){window.witchBag?.(p);window.taiwanBag?.(p)}
 if(!member())return locked(p)
 const current=wardrobe(me),owned=items().filter(i=>one('claim',me+'_'+i.id))
 const worn=i=>current[i.slot]?.id===i.id
 function section(title,group,active){
 add(p,'h3',title)
 if(!group.length)add(p,'p',active?'Original outfit':'Items you take off will appear here.')
 for(const i of group){
 let row=add(p,'div','','packRow'),txt=add(row,'div')
 row.style.borderLeftColor=i.color
 add(txt,'b',i.name)
 const prev=current[i.slot]
 add(txt,'small',i.slot+(!active&&prev?' · Replaces '+prev.name:''))
 btn(row,active?'Put away':'Wear',async()=>{
 await save('wear',{id:i.id,data:{remove:active}})
 backpack();toast(active?i.name+' stored':prev?prev.name+' stored · Wearing '+i.name:'Wearing '+i.name)
 })
 }
 }
 section('Wearing',owned.filter(worn),true)
 section('Stored',owned.filter(i=>!worn(i)),false)
 btn(p,'My Wardrobe',()=>storeView(-1))
 btn(p,'Japan Collection',()=>window.japanShelf());btn(p,'Mystery Collection',()=>window.mysteryShelf(human(me)))
}
function storeView(k){
 let id=member()?me:uid(window.cast[0]),p=panel(shopNames[k]|| (k===-1?'My Wardrobe':'My Collection'),'SHOPPING DISTRICT','wide')
 if(member())btn(p,'Backpack',backpack)
 btn(p,'EXIT',()=>dialog.close());let nav=options(p,'Browse',shopNames.map((s,i)=>[i,s]).concat([[-1,'My Wardrobe'],[-2,'My Collection']]),k);nav.onchange=()=>storeView(+nav.value)
 let grid=add(p,'div','','shopGrid'),left=add(grid,'div','','fitting'),right=add(grid,'div','','rack')
 let assortment=items().filter(i=>k>=0?i.shop===k:one('claim',id+'_'+i.id)&&(k===-1||i.elite))
 function preview(i){
 left.replaceChildren();let look=wardrobe(id),worn=look[i.slot]?.id===i.id
 if(worn)delete look[i.slot];else look[i.slot]=i
 avatar(left,id,look,204);add(left,'h3',i.name);add(left,'p',i.elite?'Performance Special · '+(i.month||'Limited'):'Complimentary · '+i.slot)
 if(!member()){add(left,'small','Preview only · '+nameOf(id));locked(left)}
 else if(i.elite&&!one('grant',id+'_'+i.id)&&!one('claim',id+'_'+i.id))add(left,'p','Award eligibility required.')
 else btn(left,worn?'Take off':'Wear Now',async()=>{await save('wear',{id:i.id,data:{remove:worn}});toast(worn?'Stored in Backpack':'Added to your wardrobe');storeView(k)},'primary')
 }
 for(let i of assortment){let b=btn(right,i.name,()=>{preview(i);if(innerWidth<760)left.scrollIntoView({block:'nearest'})});b.style.borderLeft='5px solid '+i.color}
 if(assortment.length)preview(assortment[0]);else add(left,'p','No items collected yet.')
}
window.club={backpack,member,save,rpc,toast,sync,current:()=>me,unread:()=>unread(),profile,storeView,uid,wardrobe,born,one,all}
get('mine').onclick=()=>me==='admin'?adminHome():member()?profile(human(me)):locked(panel('My Space'))


let channel,liveConnected=false,queued,prevDay=localDay()
function connect(){
 if(!access||!me||channel&&channel.readyState<2)return
 channel=new WebSocket(endpoint.replace(/^http/,'ws'))
 channel.onopen=()=>channel.send(access)
 channel.onmessage=e=>{liveConnected=true;if(['world','chat','erase'].includes(e.data)){window.receiveLive?.(e.data);return}if(e.data==='ready')window.receiveLive?.('ready');clearTimeout(queued);queued=setTimeout(sync,500)}
 channel.onclose=()=>{liveConnected=false;if(me)setTimeout(connect,12000)}
}
window.startClub=async()=>{await sync();connect()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync().then(()=>{connect();if(dialog.open)window.refreshPanel?.()})}})
setInterval(()=>{if(localDay()!==prevDay){prevDay=localDay();window.updateCast?.();feedView()}},60000)

window.socketReady=()=>liveConnected
