const guestKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
const guestUrl=k=>location.origin+location.pathname+'#rsvp='+k
const guestCount=id=>me?attendees(id).length:online?(one('attendance',id)?.count??0):null
function guestForm(e,key=guestKey(),previous=null){
 const p=panel(previous?'Edit my RSVP':'Register as a guest',e.title,'guestForm')
 add(p,'p',when(e));add(p,'p',e.venue)
 const f=add(p,'form')
 const name=field(f,'Your Name',previous?.name||'')
 name.placeholder='Your name or English work name';name.maxLength=70;name.required=true;name.readOnly=!!previous
 const pick=options(f,'Expected Arrival Time',arrival.map((v,i)=>[i,v]),previous?.arrival??3)
 const trap=add(f,'input');trap.name='website';trap.hidden=true;trap.autocomplete='off'
 add(f,'p','Your name will appear on the colleagues’ attendance list. Only the organiser and you can see your arrival time.')
 const err=add(f,'p');err.setAttribute('role','alert')
 const send=add(f,'button',previous?'SAVE CHANGES':'CONFIRM MY ATTENDANCE','primary');send.type='submit'
 f.onsubmit=async ev=>{
 ev.preventDefault();if(send.disabled)return
 send.disabled=true;err.textContent=''
 const data={key,name:name.value.trim(),arrival:+pick.value,website:trap.value}
 try{
 await rpc(previous?'guestEdit':'guestCreate',{id:e.id,data})
 guestCard(e,key,data,true);sync()
 }catch(error){err.textContent=error.message;send.disabled=false}
 }
}
function guestCard(e,key,r,success=false){
 const p=panel(success?'You’re on the list!':'Manage my RSVP',e.title,'guestForm')
 if(success)add(p,'p',e.id===firstEvent.id?'We look forward to seeing you at 321 BBQ on January 15, 2027!':'We look forward to seeing you at '+e.title+'!')
 add(p,'strong',r.name+' · '+arrival[r.arrival]);add(p,'p',when(e))
 add(p,'p','Save this private link before closing. Anyone with it can edit or cancel this RSVP.')
 const url=field(p,'My private RSVP link',guestUrl(key));url.readOnly=true;url.onclick=()=>url.select()
 btn(p,'Copy private link',async()=>{try{await navigator.clipboard.writeText(url.value);toast('Private link copied')}catch{url.select();toast('Copy the selected link')}})
 if(!ended(e)){
 btn(p,'EDIT MY RSVP',()=>guestForm(e,key,r),'primary')
 btn(p,'CANCEL MY RSVP',async()=>{
 if(!confirm('Cancel your attendance at '+e.title+'?'))return
 await rpc('guestCancel',{id:e.id,data:{key}})
 const done=panel('Your RSVP has been cancelled',e.title);btn(done,'View gathering',()=>gather(e.id));sync()
 })
 }
}
async function manageGuest(){
 const key=new URLSearchParams(location.hash.slice(1)).get('rsvp')
 if(!key)return
 history.replaceState(null,'',location.pathname+location.search)
 try{
 const r=await rpc('guestRead',{data:{key}})
 const e=events().find(v=>v.id===r.id)
 if(!e)throw Error('Event unavailable')
 guestCard(e,key,r)
 }catch(error){panel('Could not open RSVP',error.message)}
}
window.addEventListener('hashchange',manageGuest)
let guestSocket,guestReconnect
function watchAttendance(){
 if(me||guestSocket&&guestSocket.readyState<2)return
 guestSocket=new WebSocket(endpoint.replace(/^http/,'ws')+'/attendance')
 guestSocket.onmessage=()=>{clearTimeout(guestReconnect);guestReconnect=setTimeout(sync,250)}
 guestSocket.onopen=()=>sync()
 guestSocket.onclose=()=>{if(!me)setTimeout(watchAttendance,10000)}
}
setInterval(()=>{if(!document.hidden&&!me&&guestSocket?.readyState!==1)sync()},15000)
function guestList(list,e,people){
 const guests=people.filter(r=>r.kind==='guest')
 for(const r of guests){
 const line=add(list,'div','','guestLine')
 add(line,'span','♟');add(line,'strong',r.data.name);add(line,'small','Guest')
 if(me==='admin'){
 add(line,'small',arrival[r.data.arrival])
 btn(line,'Remove',async()=>{if(confirm('Remove guest '+r.data.name+'?'))await save('guestRemove',{id:e.id,data:{ref:r.id}})})
 }
 }
}
