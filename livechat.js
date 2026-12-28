;(()=>{
 const log=get('history'),fold=get('foldChat'),body=get('chatBody'),jump=get('jumpChat'),form=get('speak'),input=form.querySelector('textarea')
 let identity,unseen=0,pending=false,epoch=0,rows=[],token,lastText
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})
 function badge(){fold.textContent=body.hidden?'Open chat'+(unseen?' · '+unseen:''):'Collapse';jump.hidden=!unseen;jump.textContent=unseen+' new ↓'}
 function bottom(){log.scrollTop=log.scrollHeight;unseen=0;badge()}
 fold.onclick=()=>{body.hidden=!body.hidden;badge();if(!body.hidden&&unseen)bottom()}
 jump.onclick=bottom
 log.onscroll=()=>{if(log.scrollTop+log.clientHeight>=log.scrollHeight-20&&!body.hidden){unseen=0;badge()}}
 function freshOwn(list){return list.at(-1)?.author===me}
 async function refresh(older=false){
 if(!me)return
 const n=++epoch,list=[],target=rows.length+(older?40:0)
 let more
 do{
 const end=list.at(-1),res=await rpc('history',{data:end?{before:end.stamp,cursor:end.id}:{}})
 if(n!==epoch)return
 list.push(...res.rows);more=res.more
 }while(more&&list.length<target)
 list.reverse()
 if(rows.length&&JSON.stringify(rows)===JSON.stringify(list))return
 const visible=log.getBoundingClientRect().top<innerHeight&&log.getBoundingClientRect().bottom>0
 const near=(visible||!rows.length||freshOwn(list))&&log.scrollHeight-log.scrollTop-log.clientHeight<40&&!body.hidden,top=log.scrollTop,h=log.scrollHeight
 const old=new Set(rows.map(r=>r.id)),fresh=list.filter(r=>!old.has(r.id)&&r.stamp>=(rows.at(-1)?.stamp||0))
 const nodes=new Map(Array.from(log.children,e=>[e.dataset.key,e]))
 const frag=document.createDocumentFragment()
 if(more)btn(frag,'Earlier messages',()=>refresh(true))
 if(!list.length)add(frag,'p','Start a conversation with your colleagues.')
 for(let r of list){
 let el=nodes.get(r.id)
 if(el){frag.append(el);continue}
 el=add(frag,'article');el.dataset.key=r.id
 let face=add(el,'div');avatar(face,r.author,wardrobe(r.author),46)
 let msg=add(el,'div');add(msg,'b',nameOf(r.author));add(msg,'time',fmt.format(r.stamp)+' · Bangkok');add(msg,'p',r.text)
 if(r.author===me||me==='admin')btn(el,'Delete',async()=>{await rpc('erase',{id:r.id});await refresh()})
 }
 log.replaceChildren(frag)
 if(older)log.scrollTop=top+log.scrollHeight-h
 else if(near||!rows.length&&!body.hidden)bottom()
 else{log.scrollTop=top;unseen+=fresh.length;badge()}
 rows=list
 }
 input.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}}
 input.onfocus=()=>setTimeout(()=>form.scrollIntoView({block:'nearest'}),350)
 form.onsubmit=async e=>{
 e.preventDefault();let text=input.value.trim();if(!member()||pending||!text)return
 if(text!==lastText||!token)token=crypto.randomUUID()
 lastText=text;pending=true
 try{await rpc('chat',{id:token,data:{text}});token=null;if(input.value.trim()===text)input.value='';await refresh();bottom()}catch(err){toast(err.message)}finally{pending=false}
 }
 const read=()=>refresh().catch(()=>{if(me)toast('Chat reconnecting…')})
 window.memberChanged=(_,id)=>{
 if(identity===id)return
 identity=id;epoch++;rows=[];unseen=0;input.value='';log.replaceChildren();badge()
 input.disabled=form.querySelector('button').disabled=!member()
 if(!id)add(log,'p','Open your personal link to read and send messages.')
 else read()
 window.pullWorld?.(true)
 }
 window.receiveLive=type=>{if(type==='world'||type==='ready')window.pullWorld?.();if(type!=='world')read()}
 setInterval(()=>{if(!document.hidden&&me&&!liveConnected)read()},9000)
})()
