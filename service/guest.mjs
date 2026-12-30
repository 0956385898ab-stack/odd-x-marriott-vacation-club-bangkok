export async function guestRSVP({op,id,d,sql,db,admin,event,digest,ip,notify,check}){
 const fail='This RSVP link is invalid or no longer active.'
 const now=Date.now()
 if(op==='guestRemove'){
  check(admin)
  await sql("DELETE FROM records WHERE kind='guest' AND id=? AND recipient=?",d.ref,id).run()
  notify([]);return {ok:true}
 }
 check(typeof d.key==='string'&&/^[a-f0-9]{64}$/.test(d.key),fail)
 const owner=await digest('guest:'+d.key)
 const read=()=>sql("SELECT recipient,body FROM records WHERE kind='guest' AND author=?",owner).first()
 const old=await read()
 if(op==='guestRead'){check(old,fail);return {id:old.recipient,...JSON.parse(old.body)}}
 check(typeof id==='string'&&id.length<=150)
 const ev=await event(id)
 check(ev&&!ev.closed&&now<Date.parse(ev.start)+86400000,'Registration closed')
 if(op==='guestCancel'){
  check(old?.recipient===id,fail)
  await sql("DELETE FROM records WHERE kind='guest' AND recipient=? AND author=?",id,owner).run()
 }else{
  check(Number.isInteger(d.arrival)&&d.arrival>=0&&d.arrival<4,'Choose an arrival time')
  if(op==='guestEdit'){
   check(old?.recipient===id,fail)
   const res=await sql("UPDATE records SET body=json_set(body,'$.arrival',?) WHERE kind='guest' AND recipient=? AND author=?",d.arrival,id,owner).run()
   check(res.meta.changes===1,fail)
  }else{
   check(op==='guestCreate'&&typeof d.name==='string'&&d.name.length<=100&&!d.website)
   const name=d.name.normalize('NFKC').trim().replace(/\s+/gu,' ')
   check(/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .’'()_-]{0,69}$/u.test(name),'Enter your name or English work name.')
   if(old){check(old.recipient===id&&JSON.parse(old.body).name===name,fail);return {ok:true}}
   const bucket=await digest('rsvp:'+ip+':'+Math.floor(now/600000))
   const body=JSON.stringify({name,arrival:d.arrival,norm:name.toLowerCase()})
   const [,,result]=await db.batch([
    sql("DELETE FROM records WHERE kind='guestRate' AND stamp<?",now-1200000),
    sql("INSERT INTO records VALUES('guestRate',?,'','', '1',?) ON CONFLICT(kind,id) DO UPDATE SET body=CAST(body AS INTEGER)+1",bucket,now),
    sql("INSERT INTO records SELECT 'guest',?,?,?,?,? WHERE (SELECT CAST(body AS INTEGER) FROM records WHERE kind='guestRate' AND id=?)<=20 AND NOT EXISTS(SELECT 1 FROM records WHERE kind='guest' AND (author=? OR (recipient=? AND json_extract(body,'$.norm')=?)))",crypto.randomUUID(),owner,id,body,now,bucket,owner,id,name.toLowerCase())
   ])
   if(!result.meta.changes){
    const retry=await read()
    check(retry?.recipient===id&&JSON.parse(retry.body).name===name,'Please try later or use a more specific work name if already registered.')
   }
  }
 }
 notify([]);return {ok:true}
}
