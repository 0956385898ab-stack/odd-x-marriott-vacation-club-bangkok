import {wallet,coinSets,gameCoins,rewardKey} from './coins.mjs'
import {guestRSVP} from './guest.mjs'
import {openDelivery,prizeById} from './delivery.mjs'
import {world} from './world.mjs'
import catalog from '../catalog.json'
import bbq from '../bbq.json'
const live='https://0956385898ab-stack.github.io'
const digest=async key=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))),x=>x.toString(16).padStart(2,'0')).join('')
export default {async fetch(req,env,ctx){
 const origin=req.headers.get('Origin'),local=['localhost','127.0.0.1'].includes(new URL(req.url).hostname)
 const allowed=origin===live||local&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
 const headers={'Access-Control-Allow-Origin':allowed?origin:live,'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'}
 const reply=(data,status=200)=>Response.json(data,{status,headers})
 const room=env.ROOM.get(env.ROOM.idFromName('community'))
 let attendanceChanged=false
 const notify=(audience,revoke=false)=>ctx.waitUntil(room.fetch('https://room/notify',{method:'POST',body:JSON.stringify({audience,revoke,attendance:attendanceChanged})}).catch(()=>{}))
 if(allowed&&req.headers.get('Upgrade')==='websocket')return room.fetch(req)
 if(req.method==='OPTIONS')return new Response(null,{headers})
 if(req.method!=='POST'||origin&&!allowed)return reply({},403)
 const sql=(q,...v)=>env.DB.prepare(q).bind(...v)
 const check=(b,msg='Not permitted')=>{if(!b)throw new Error(msg)}
 try{
 const hash=await digest((req.headers.get('Authorization')||'').replace(/^Bearer /,''))
 const me=(await sql('SELECT uid FROM access WHERE hash=?',hash).first())?.uid,admin=me==='admin'
 const raw=await req.text();check(raw.length<740000,'File too large')
 const {op,id='',to='',kind='',data:d={}}=JSON.parse(raw)
 const get=async(k,i)=>{let r=await sql('SELECT * FROM records WHERE kind=? AND id=?',k,i).first();return r&&{...r,data:JSON.parse(r.body)}}
 const valid=async i=>/^p([1-9]|[1-6]\d|7[0-3])$/.test(i)||/^u-[a-f0-9-]+$/.test(i)&&!!await get('person',i)
 const text=(s,n=1200)=>{check(typeof s==='string'&&s.length<=n,'Check text length');return s.trim()}
 const put=async(k,i,body,dest='',owner=me,stamp=Date.now())=>sql('INSERT OR REPLACE INTO records VALUES(?,?,?,?,?,?)',k,i,owner,dest,JSON.stringify(body),stamp).run()
 const item=async i=>catalog.find(a=>a.id===i)||(await get('item',i))?.data
 const event=async i=>(await get('event',i))?.data||(i===bbq.id?bbq:null)
 attendanceChanged=op==='rsvp'||op.startsWith('guest')||kind==='event'
 if(['guestCreate','guestRead','guestCancel','guestEdit','guestRemove'].includes(op)){
  check(raw.length<2048)
  return reply(await guestRSVP({op,id,d,sql,db:env.DB,admin,event,digest,ip:req.headers.get('CF-Connecting-IP')||'local',notify,check}))
 }
 const polly=me==='u-a4cc307c-f741-4e10-97ac-a0b1618f4c46'
 if(op==='openPolly'||op==='openDress'){
  const dress=op==='openDress',receiptId=dress?me+'_dress':me
  check(polly&&await valid(me))
  const now=Date.now(),nonce=crypto.randomUUID(),parts=catalog.filter(i=>dress?i.pollyDress:i.polly)
  check(parts.length===(dress?1:5))
  const once="EXISTS(SELECT 1 FROM records WHERE kind='giftReceipt' AND id=? AND body=?)"
  const changes=[sql("INSERT OR IGNORE INTO records VALUES('giftReceipt',?,?,?, ?,?)",receiptId,me,me,nonce,now),
   sql("DELETE FROM records WHERE kind='outfit' AND author=? AND "+(dress?"(json_extract(body,'$.slot') IN ('top','bottom','regalia') OR json_extract(body,'$.item') LIKE 'polly-%')":"json_extract(body,'$.slot') IN ('suit','regalia')")+" AND "+once,me,receiptId,nonce)]
  for(const i of parts){
   changes.push(sql("INSERT OR IGNORE INTO records SELECT 'claim',?,?,?,?,? WHERE "+once,me+'_'+i.id,me,me,JSON.stringify({item:i.id}),now,receiptId,nonce),
   sql("INSERT OR REPLACE INTO records SELECT 'outfit',?,?,?,?,? WHERE "+once,me+'_'+i.slot,me,me,JSON.stringify({slot:i.slot,item:i.id}),now,receiptId,nonce))
  }
  const [receipt]=await env.DB.batch(changes)
  if(receipt.meta.changes){
   for(const slot of ['suit','head'])await room.fetch('https://room/arena',{method:'POST',body:JSON.stringify({me,action:'streetWear',d:{slot}})})
   notify([])
  }
  return reply({ok:true})
 }
 if(op==='visit'){
  check(me&&!admin&&await valid(me))
  await sql("INSERT INTO records VALUES('visit',?,?,'','{}',?) ON CONFLICT(kind,id) DO UPDATE SET stamp=excluded.stamp WHERE records.stamp<excluded.stamp-30000",me,me,Date.now()).run()
  return reply({ok:true})
 }
 if(op==='checkVisits'){
  if(me!=='p49')return reply({error:'Not permitted'},403)
  const {results}=await sql("SELECT id,stamp FROM records WHERE kind='visit' AND stamp>? ORDER BY stamp DESC",Date.now()-86400000).all()
  return reply({visits:results})
 }
 if(op==='identity')return reply({me:me||''})
 if(op==='arena'){
 const action=d.action
 check(typeof action==='string'&&(action==='snapshot'||me&& !admin))
 check(!['uid','actor','author','target','player','character','userId'].some(k=>Object.hasOwn(JSON.parse(raw),k)))
 check(!d.uid&&!d.author&&!d.actor&&!d.target&&!d.player&&(!to||['invite','carry'].includes(action)))
 if(['carry','invite'].includes(action))check(typeof to==='string'&&await valid(to))
 let res=await room.fetch('https://room/arena',{method:'POST',body:JSON.stringify({me,action,id,to,d})})
 let data=await res.json()
 const game=rewardKey(action,id,d,data,me)
 if(game)try{data.playReward=await gameCoins(env.DB,me,game)}catch{data.rewardUnavailable=true}
 return reply(data,data.error?403:200)
 }
 if(op==='state'){
 if(me&&!admin&&await valid(me)&&!await sql("SELECT 1 FROM records WHERE kind='claim' AND recipient=? AND id LIKE '%_cloud-%'",me).first()){
  await sql("INSERT OR IGNORE INTO records(kind,id,author,recipient,body,stamp) SELECT 'claim',?||'_'||item,'club',?,json_object('item',item),? FROM (SELECT 'cloud-'||(count(*)%10) item FROM records WHERE kind='claim' AND id LIKE '%_cloud-%') WHERE NOT EXISTS(SELECT 1 FROM records WHERE kind='claim' AND recipient=? AND id LIKE '%_cloud-%')",me,me,Date.now(),me).run()
 }
 let {results}=await sql("SELECT * FROM records WHERE (kind IN ('shortcut','delivery','declined') AND author=?) OR kind IN ('event','person','item') OR (kind='msg' AND (author=? OR recipient=?)) OR (kind IN ('claim','grant','mystery','japan') AND (recipient=? OR ?=1)) OR (kind IN ('coinMove','expression','magic','outfit','profile','post','comment','like','wall','rsvp') AND ?=1) ORDER BY stamp DESC",me||'',me||'',me||'',me||'',+admin,+!!me).all()
 if(me){
 const {results:guests}=await sql("SELECT id,recipient,stamp,body FROM records WHERE kind='guest' AND ?=1",1).all()
 for(const g of guests){const {name,arrival}=JSON.parse(g.body);results.push({...g,kind:'guest',author:'',body:JSON.stringify({name,arrival:admin?arrival:undefined})})}
 }else{
 const {results:counts}=await sql("SELECT recipient,count(*) AS n FROM records WHERE kind IN ('rsvp','guest') AND ?=1 GROUP BY recipient",1).all()
 for(const row of counts)results.push({kind:'attendance',id:row.recipient,body:JSON.stringify({count:row.n})})
 }
 return reply({me:me||'',dressGift:polly&&!results.some(r=>r.kind==="claim"&&r.id===me+"_lemon-pleats"),pollyGift:polly&&!results.some(r=>r.kind==='claim'&&r.id===me+'_polly-0'),serverTime:Date.now(),rows:results.map(({body,...r})=>{let data=JSON.parse(body);if(r.kind==='rsvp'&&!admin&&r.author!==me)delete data.arrival;return {...r,data}})})
 }
 if(op==='photo'&&!me){let photo=await sql("SELECT src FROM photos WHERE id=? AND EXISTS(SELECT 1 FROM records WHERE kind='event' AND json_extract(body,'$.image')=?)",id,'asset:'+id).first();return reply({src:photo?.src})}
 if(!me)return reply({error:'Open your personal link to continue.'},401)
 if(['wallet','collectCoins','redeemCoins'].includes(op)){
  check(!admin&&await valid(me))
  const result=await wallet(env.DB,me,op,id)
  if(result.changed)notify([me])
  return reply(result)
 }
 if(op==='coinMove'){
  check(!admin&&await valid(me)&&coinSets.some(it=>it.id===id))
  const now=Date.now()
  const res=await sql("INSERT INTO records SELECT 'coinMove',?,?,?,?,? WHERE EXISTS(SELECT 1 FROM records WHERE kind='outfit' AND author=? AND json_extract(body,'$.item')=?) ON CONFLICT(kind,id) DO UPDATE SET body=excluded.body,stamp=excluded.stamp WHERE records.stamp<=?",me,me,'',JSON.stringify({item:id}),now,me,id,now-4500).run()
  check(res.meta.changes,'Wait a moment before performing again.')
  notify([]);return reply({now})
 }
 if(op==='openDelivery'){
  check(!admin&&await valid(me))
  const result=await openDelivery(env.DB,me)
  if(result.awarded)notify([me])
  return reply(result)
 }
 if(op==='history'){
 const rows=(await sql("SELECT id,author,body,stamp FROM records WHERE kind='chat' AND (stamp<? OR (stamp=? AND id<?)) ORDER BY stamp DESC,id DESC LIMIT 41",d.before||1e15,d.before||1e15,String(d.cursor||'')).all()).results
 return reply({more:rows.length>40,rows:rows.slice(0,40).map(r=>({...r,text:JSON.parse(r.body).text,body:undefined}))})
 }
 if(op==='chat'||op==='erase'){
 check(!to&&!d.author&&!d.uid)
 if(op==='chat'){
 check(!admin&&await valid(me)&&/^[a-f0-9-]{36}$/.test(id))
 let body=text(d.text,1500);check(body)
 await sql("INSERT OR IGNORE INTO records VALUES('chat',?,?,?,?,?)",me+'_'+id,me,'',JSON.stringify({text:body}),Date.now()).run()
 }else{
 const row=await get('chat',id);check(row&&(admin||row.author===me))
 await sql("DELETE FROM records WHERE kind='chat' AND id=?",id).run()
 }
 ctx.waitUntil(room.fetch('https://room/notify',{method:'POST',body:JSON.stringify({audience:[],event:op==='erase'?'erase':'chat'})}));return reply({ok:true})
 }
 if(op==='link'){
 check(admin&&await valid(to));let token=crypto.randomUUID()+crypto.randomUUID()
 if(d.revoke)await sql('DELETE FROM access WHERE uid=?',to).run()
 else await sql('INSERT OR REPLACE INTO access VALUES(?,?)',await digest(token),to).run()
 notify([to],true);return reply({token:d.revoke?'':token})
 }
 if(op==='photo'){
 let r=await sql("SELECT src FROM photos WHERE id=? AND (author=? OR EXISTS (SELECT 1 FROM records WHERE kind='post' AND json_extract(body,'$.photo')=?) OR EXISTS (SELECT 1 FROM records WHERE kind='event' AND json_extract(body,'$.image')=?))",id,me,id,'asset:'+id).first();return reply({src:r?.src})
 }
 if(op==='upload'){
 check(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.src)&&d.src.length<720000)
 const key=crypto.randomUUID();await sql('INSERT INTO photos VALUES(?,?,?)',key,me,d.src).run();return reply({id:key})
 }
 if(op==='manage'){
 check(admin&&['event','person','item'].includes(kind))
 let key=id||'u-'+crypto.randomUUID();check(/^[a-zA-Z0-9-]{1,80}$/.test(key))
 if(kind==='person'){
  const prev=(await get(kind,key))?.data
  const gender=['F','M'].includes(d.gender)?d.gender:prev?.gender
  await put(kind,key,{name:text(d.name,75),department:text(d.department,80),manager:!!d.manager,gender,giantBadge:d.giantBadge===true||(d.giantBadge==null&&!!prev?.giantBadge)})
 }
 if(kind==='item'){
 const base=catalog.find(i=>i.id===d.base);check(base&&base.sw==null&&base.yao==null&&base.jp==null&&!base.pollyDress&&!base.polly&&!base.coin&&!base.cloud&&(!base.elite||d.elite)&&!catalog.some(i=>i.id===key))
 await put(kind,key,{...base,id:key,name:text(d.name,70),color:text(d.color,7),elite:!!d.elite,month:text(d.month||'',7),base:base.id,shop:d.elite?8:base.shop})}
 if(kind==='event'){
 check(Number.isFinite(Date.parse(d.start))&&/^https:\/\/(maps\.app\.goo\.gl|www\.google\.com|maps\.google\.com)\//.test(d.maps))
 let obj={id:key,closed:!!d.closed};for(let f of ['title','subtitle','tagline','start','venue','address','maps','description','schedule','image','recap','theme'])obj[f]=text(d[f]||'',3500)
 check(!obj.image||obj.image==='assets/321-bbq.jpg'||/^asset:[\da-f-]+$/.test(obj.image))
 await put(kind,key,obj)}
 }
 else if(op==='grant'){check(admin&&await valid(to)&&(await item(id))?.elite);await put('grant',to+'_'+id,{item:id},to)}
 else if(op==='remove'){
 let old=await get(kind,id);check(old&&(['post','wall','comment'].includes(kind)&&(old.author===me||admin)||admin&&kind==='grant'))
 await sql('DELETE FROM records WHERE kind=? AND id=?',kind,id).run()
 if(kind==='post')await sql("DELETE FROM records WHERE kind IN ('like','comment') AND recipient=?",id).run()
 if(old.data.photo)await sql('DELETE FROM photos WHERE id=? AND author=?',old.data.photo,old.author).run()
 }
 else{
 check(!admin&&await valid(me))
if(op==='yaoGold'){
 const prizes=catalog.filter(i=>i.yao!=null)
 const prize=prizes[crypto.getRandomValues(new Uint32Array(1))[0]%prizes.length]
 await sql("INSERT OR IGNORE INTO records VALUES('claim',?,?,?,?,?)",me+'_'+prize.id,me,me,JSON.stringify({item:prize.id}),Date.now()).run()
 return reply({item:prize.id,playReward:await gameCoins(env.DB,me,'yaoGold')})
}else if(op==='expression'){
 check(!id&&!to&&Object.keys(d).length===1&&['','laugh','cry','smirk','sleep','wow'].includes(d.mood))
 await put('expression',me,{mood:d.mood})
 }else if(op==='magic'){
 check(id===-1||Number.isInteger(id)&&id>=0&&id<19&&await get('mystery',me+'_'+id))
 await put('magic',me,{pick:id},me)
 }else if(op==='profile'){
 let birthday=text(d.birthday||'',5);check(!birthday||/^\d\d-\d\d$/.test(birthday)&&!isNaN(Date.parse('2000-'+birthday))&&new Date('2000-'+birthday).toISOString().slice(5,10)===birthday,'Use MM-DD')
 let display=[];for(let i of d.display||[])if(await get('claim',me+'_'+i))display.push(i)
 await put('profile',me,{bio:text(d.bio,500),status:text(d.status,70),birthday,display})
 }else if(op==='shortcut'){
 check(!admin&&Number.isInteger(d.index)&&d.index>=0&&d.index<5&&typeof id==='string'&&id.length<100)
 check(!id||/^magic:[0-4]:[0-9]{1,2}$/.test(id)||await get('claim',me+'_'+id))
 await put('shortcut',me+'_'+d.index,{item:id},me)
 }else if(op==='duskSet'){
 const parts=catalog.filter(i=>i.dusk)
 check(parts.length===6)
 for(const i of parts)check(await get('claim',me+'_'+i.id))
 const changes=[]
 for(const i of parts){
 const key=me+'_'+i.slot
 if(d.remove){changes.push(sql("DELETE FROM records WHERE kind='outfit' AND id=? AND author=? AND json_extract(body,'$.item')=?",key,me,i.id))}
 else changes.push(sql("INSERT OR REPLACE INTO records VALUES('outfit',?,?,?,?,?)",key,me,me,JSON.stringify({slot:i.slot,item:i.id}),Date.now()))
 }
 if(!d.remove)for(const slot of ['suit','head','hair','regalia'])changes.push(sql("DELETE FROM records WHERE kind='outfit' AND id=? AND author=?",me+'_'+slot,me))
 await env.DB.batch(changes)
 if(!d.remove)check((await room.fetch('https://room/arena',{method:'POST',body:JSON.stringify({me,action:'streetWear',d:{slot:'suit'}})})).ok)
 }else if(op==='wear'){
 const it=prizeById.get(id)||await item(id);check(it)
 if(it.polly||it.pollyDress)check(polly&&await get("claim",me+"_"+id))
 if(it.sw>=16&&it.sw<=22)check(await get('claim',me+'_'+id),'Complete Sichuan Opera first')
 if(it.yao!=null)check(await get('claim',me+'_'+id),'Visit Golden Fortune first')
 if(it.jp!=null){
  const won=await get('japan',me+'_'+it.jp)
  check(won?.author===me&&won.recipient===me&&won.data.pick===it.jp,'Win this prize at Gachapon Station first.')
 }
 if(it.coin)check(await get("claim",me+"_"+id),"Redeem this set first")
 // Cloud colours are complimentary for all members.
 if(it.dusk)check(await get("claim",me+"_"+id))
 if(it.delivery)check(await get('claim',me+'_'+id),'Open your delivery first')
 let key=me+'_'+id
 check(!it.elite||await get('grant',key)||await get('claim',key),'Award eligibility needed')
 if(it.jp==null&&!await get('claim',key))await put('claim',key,{item:id},me)
 const changes=[]
 if(d.remove)changes.push(sql("DELETE FROM records WHERE kind='outfit' AND id=? AND author=? AND json_extract(body,'$.item')=?",keyFor(it.slot),me,id))
 else{
 if(it.china!=null&&it.slot!=='cloud'||!it.coin&&(it.yao!=null||it.jp!=null||['top','bottom','suit','shoes','head','mask','hair','back','hand'].includes(it.slot)))changes.push(sql("DELETE FROM records WHERE kind='outfit' AND id=?",keyFor('regalia')))
 const conflicts=it.slot==='suit'?['top','bottom']:['top','bottom'].includes(it.slot)?['suit']:[]
 for(const slot of conflicts)changes.push(sql("DELETE FROM records WHERE kind='outfit' AND id=? AND author=?",keyFor(slot),me))
 changes.push(sql("INSERT OR REPLACE INTO records VALUES('outfit',?,?,?,?,?)",keyFor(it.slot),me,me,JSON.stringify({slot:it.slot,item:id}),Date.now()))
 }
 function keyFor(slot){return me+'_'+slot}
 await env.DB.batch(changes)
 if(!d.remove){
 const response=await room.fetch('https://room/arena',{method:'POST',body:JSON.stringify({me,action:'streetWear',d:{slot:it.coin&&it.china==null?'suit':it.slot}})})
 check(response.ok,'Please refresh your wardrobe')
 }
 }else if(op==='rsvp'){
 let ev=await event(id);check(ev&&!ev.closed&&Date.now()<Date.parse(ev.start)+86400000,'Registration closed')
 if(id==='china-2027'){
 const yes=!d.cancel,ref=id+'_'+me
 await env.DB.batch([
 sql('DELETE FROM records WHERE kind=? AND id=?',yes?'declined':'rsvp',ref),
 sql('INSERT OR REPLACE INTO records VALUES(?,?,?,?,?,?)',yes?'rsvp':'declined',ref,me,id,yes?'{"arrival":3}':'{}',Date.now())
 ])
 }else if(d.cancel)await sql("DELETE FROM records WHERE kind='rsvp' AND id=?",id+'_'+me).run()
 else{check(Number.isInteger(d.arrival)&&d.arrival>=0&&d.arrival<4);await put('rsvp',id+'_'+me,{arrival:d.arrival},id)}
 }else if(op==='read')await sql("UPDATE records SET body=json_set(body,'$.read',1) WHERE kind='msg' AND recipient=? AND author=?",me,to).run()
 else if(op==='like'){check(await get('post',id));if(d.remove)await sql("DELETE FROM records WHERE kind='like' AND id=?",id+'_'+me).run();else await put('like',id+'_'+me,{},id)}
 else if(['post','comment','msg','wall'].includes(op)){
 let body={text:text(d.text)};check(body.text,'Please enter a message')
 if(op==='msg'||op==='wall')check(to!==me&&await valid(to))
 if(op==='comment'){check(await get('post',to));if(d.parent){check((await get('comment',d.parent))?.recipient===to);body.parent=d.parent}}
 if(op==='post'&&d.photo){check((await sql('SELECT author FROM photos WHERE id=?',d.photo).first())?.author===me);body.photo=d.photo}
 if(id){let old=await get('post',id);check(op==='post'&&old?.author===me);body.photo=old.data.photo}
 await put(op,id||crypto.randomUUID(),body,to)
 }else check(false)
 }
 notify(op==='shortcut'?[me]:['msg','read'].includes(op)?[me,to]:op==='grant'?[to,'admin']:[]);return reply({ok:true})
 }catch(e){return reply({error:e.message.startsWith('D1')?'Storage unavailable':e.message.slice(0,90)},400)}
}}

export class Updates {
 constructor(ctx,env){this.ctx=ctx;this.env=env}
 async alarm(){await this.ctx.blockConcurrencyWhile(()=>world(this,null))}
 async fetch(req){
  if(req.headers.get('Upgrade')==='websocket'){
   const [client,server]=Object.values(new WebSocketPair())
   const path=new URL(req.url).pathname;this.ctx.acceptWebSocket(server,path==='/attendance'?['attendance']:path==='/motion'?['motion']:[])
   return new Response(null,{status:101,webSocket:client})
  }
  if(new URL(req.url).pathname==='/arena'){
   const args=await req.json()
   return Response.json(await this.ctx.blockConcurrencyWhile(()=>world(this,args)))
  }
  const {audience,revoke,event,attendance}=await req.json()
  if(attendance)for(const socket of this.ctx.getWebSockets('attendance'))try{socket.send('attendance')}catch{}
  for(let socket of this.ctx.getWebSockets()){
   const user=socket.deserializeAttachment()
   if(user&&(!audience.length||audience.includes(user)))try{socket.send(event||'refresh');if(revoke){this.frames?.delete(user);socket.serializeAttachment(null);socket.close(4001,'Access changed')}}catch{}
  }
  return new Response('ok')
 }
 async webSocketMessage(socket,msg){
  const uid=socket.deserializeAttachment()
  if(uid&&uid!=='admin'&&typeof msg==='string'&&msg.startsWith('pose:')&&msg.length<450){
   let v
   try{v=JSON.parse(msg.slice(5))}catch{return}
   if(!Array.isArray(v)||v.length!==22||!v.every(Number.isFinite))return
   const [stamp,x,y,z]=v,now=Date.now()
   if(x< -345||x>270||z< -45||z>190||y< -20||y>100||v.slice(4).some(n=>Math.abs(n)>1000))return
   this.frames??=new Map()
   const prev=this.frames.get(uid)
   if(prev&&(now-prev.time<95||stamp<prev.v[0]&&now-prev.time<4000))return
   const packet='pose:'+JSON.stringify([uid,now,v])
   this.frames.set(uid,{time:now,v,packet})
   for(const peer of this.ctx.getWebSockets('motion')){
    if(peer===socket||!peer.deserializeAttachment())continue
    try{peer.send(packet)}catch{}
   }
   return
  }
  if(socket.deserializeAttachment()||typeof msg!=='string'||msg.length>100){socket.close(1008);return}
  const user=await this.env.DB.prepare('SELECT uid FROM access WHERE hash=?').bind(await digest(msg)).first()
  if(!user){socket.close(1008);return}
  socket.serializeAttachment(user.uid);socket.send('ready')
  if(this.ctx.getTags(socket).includes('motion'))for(const frame of this.frames?.values()||[])if(Date.now()-frame.time<4500)socket.send(frame.packet)
 }
 webSocketClose(socket,code){try{socket.close(code)}catch{}}
}
