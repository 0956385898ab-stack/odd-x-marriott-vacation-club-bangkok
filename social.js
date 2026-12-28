const unread=()=>all('msg').filter(r=>r.recipient===me&&!r.data.read).length
const stamp=r=>new Date(r.stamp).toLocaleString('en-GB',{timeZone:'Asia/Bangkok',dateStyle:'medium',timeStyle:'short'})
function compose(p,label,fn,media=false){
 let t=field(p,label,'','area'),file=media?field(p,'Optional photo · only with permission','','file'):null
 if(file)file.accept='image/*'
 btn(p,media?'Publish':'Send',async()=>{if(!t.value.trim())return;let photo=await upload(file?.files[0]);await fn(t.value,photo);t.value='';if(file)file.value=''},'primary')
}
function manageRow(p,r){
 if(r.author===me&&r.kind==='post')btn(p,'Edit',async()=>{let text=prompt('Edit post',r.data.text);if(text)await save('post',{id:r.id,data:{text}})})
 if(me==='admin'||me===r.author)btn(p,'Remove',async()=>{if(confirm('Remove this entry?'))await save('remove',{kind:r.kind,id:r.id})})
}
function feedView(){
 let p=get('feed');if(p.hidden)return
 let box=get('posts')
 if(!box){p.replaceChildren();btn(p,'Close ×',()=>{p.hidden=true},'dismiss');add(p,'h3','Community Feed');if(member())compose(p,'Share something with colleagues',(text,photo)=>save('post',{data:{text,photo}}),true);box=add(p,'div');box.id='posts'}
 box.replaceChildren();if(!me)return locked(box)
 for(let a of cast.filter(a=>born(uid(a)))){let card=add(box,'article');add(card,'b','Happy birthday, '+a.name+'!');btn(card,'Send wishes',()=>wall(uid(a)))}
 if(!all('post').length)add(box,'p','No posts yet.')
 for(let r of all('post')){
 let card=add(box,'article');avatar(card,r.author,wardrobe(r.author),54);add(card,'b',nameOf(r.author));add(card,'small',stamp(r));add(card,'p',r.data.text);if(r.data.photo)picture(card,'asset:'+r.data.photo,'Shared photo')
 let likes=all('like').filter(v=>v.recipient===r.id),liked=likes.some(v=>v.author===me)
 if(member())btn(card,(liked?'♥ ':'♡ ')+likes.length,()=>save('like',{id:r.id,data:{remove:liked}}))
 manageRow(card,r)
 function comment(parent){let t=prompt('Your reply');if(t)return save('comment',{to:r.id,data:{text:t,parent}})}
 if(member())btn(card,'Comment',()=>comment(''))
 for(let c of all('comment').filter(c=>c.recipient===r.id).reverse()){
 let el=add(card,'div','','comment'),parent=all('comment').find(v=>v.id===c.data.parent)
 avatar(el,c.author,wardrobe(c.author),34);add(el,'small',stamp(c)+' · Bangkok');add(el,'b',nameOf(c.author)+(parent?' → '+nameOf(parent.author):''));add(el,'p',c.data.text);if(member())btn(el,'Reply',()=>comment(c.id));manageRow(el,c)
 }
 }
}
get('feedBtn').onclick=()=>{get('feed').hidden=!get('feed').hidden;feedView()}
function colleagues(p,id){return options(p,'Colleague',cast.filter(a=>uid(a)!==me).map(a=>[uid(a),a.name]),id)}
function wall(id){
 let p=panel('Appreciation Wall','COMMUNITY','wide')
 if(!me)return locked(p)
 if(member()){
 let who=colleagues(p,id),mode=options(p,'Visibility',[['wall','Community card'],['msg','Private message']])
 compose(p,'Your message',async text=>{await save(mode.value,{to:who.value,data:{text}});toast('Sent')})
 }
 let board=add(p,'div','','wall');window.refreshPanel=()=>{board.replaceChildren();for(let r of all('wall')){
 let c=add(board,'article');add(c,'strong','To '+nameOf(r.recipient));add(c,'p',r.data.text);add(c,'small',nameOf(r.author));manageRow(c,r)
 }};window.refreshPanel()
}
get('thanks').onclick=()=>wall()
function inbox(){
 let p=panel('My Messages'),sel=colleagues(p);btn(p,'Start conversation',()=>conversation(sel.value))
 for(let id of new Set(all('msg').map(r=>r.author===me?r.recipient:r.author))){let n=all('msg').filter(r=>r.author===id&&!r.data.read).length;btn(p,nameOf(id)+(n?' · '+n+' new':''),()=>conversation(id))}
}
function conversation(id){
 let p=panel(nameOf(id),'PRIVATE MESSAGES'),thread=add(p,'div','','thread')
 window.refreshPanel=()=>{thread.replaceChildren();let list=all('msg').filter(r=>r.author===id||r.recipient===id).reverse()
 for(let r of list){let b=add(thread,'article',r.data.text,r.author===me?'mine':'');add(b,'small',stamp(r)+(r.author===me&&r.data.read?' · Read':''))}
 thread.scrollTop=thread.scrollHeight
 if(dialog.open&&!document.hidden&&list.some(r=>r.author===id&&!r.data.read))save('read',{to:id}).catch(e=>toast(e.message))
 };window.refreshPanel();compose(p,'Private message',text=>save('msg',{to:id,data:{text}}))
}
dialog.addEventListener('close',()=>window.refreshPanel=null)
window.club.wall=wall


get('mail').onclick=()=>member()?inbox():locked(panel('My Messages'))
get('bells').onclick=()=>{
 let p=panel('Notifications')
 if(!member())return locked(p)
 window.refreshPanel=()=>{p.querySelectorAll('.alertRow').forEach(n=>n.remove())
 let messages=all('msg').filter(r=>r.recipient===me&&!r.data.read)
 let activity=all('like').concat(all('comment')).filter(r=>r.author!==me&&(all('post').some(k=>k.id===r.recipient&&k.author===me)||r.data.parent&&all('comment').some(c=>c.id===r.data.parent&&c.author===me))).sort((a,b)=>b.stamp-a.stamp)
 if(!messages.length)add(p,'p','No unread messages.','alertRow')
 for(let r of messages)btn(p,'✉ '+nameOf(r.author)+' · '+stamp(r),()=>conversation(r.author),'chip alertRow')
 for(let r of activity.slice(0,20))btn(p,nameOf(r.author)+(r.kind==='like'?' liked your post':' replied · '+r.data.text)+' · '+stamp(r),()=>{dialog.close();get('feed').hidden=false;feedView();get('feed').scrollIntoView()},'chip alertRow')}
 window.refreshPanel()
}
