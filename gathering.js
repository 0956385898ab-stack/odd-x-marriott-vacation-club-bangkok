const arrival=['4:45 PM – 5:30 PM','5:30 PM – 6:30 PM','After 6:30 PM','Not sure yet']
const events=()=>[one('event',firstEvent.id)||firstEvent,...all('event').filter(r=>r.id!==firstEvent.id).map(r=>r.data)].sort((a,b)=>Date.parse(a.start)-Date.parse(b.start))
const attendees=id=>all('rsvp').concat(all('guest')).filter(r=>r.recipient===id)
const when=e=>new Date(e.start).toLocaleString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Bangkok'})+' · Bangkok'
const ended=e=>e.closed||Date.now()>Date.parse(e.start)+86400000
function countdown(e){
 let d=Math.ceil((Date.parse(e.start)-Date.now())/60000)
 return ended(e)?'Gathering recap':d<=0?'Today · Join when your shift ends':Math.floor(d/1440)+'d   '+Math.floor(d%1440/60)+'h   '+d%60+'m'
}
let bbqPending=false
window.bbqInvite=()=>member()&&online&&!ended(one('event',firstEvent.id)||firstEvent)&&!one('rsvp',firstEvent.id+'_'+me)&&!one('declined',firstEvent.id+'_'+me)
window.bbqRespond=async yes=>{
 if(bbqPending||!member())return
 bbqPending=true
 try{
 await save('rsvp',{id:firstEvent.id,data:yes?{arrival:3}:{cancel:true}})
 toast(yes?'You’re on the list · 321 BBQ':'Not attending · You can change this in My Events')
 }finally{bbqPending=false}
}
function nextActivity(){
 let p=get('next'),cal=get('calendar'),e=events().find(e=>!ended(e))||events().at(-1)
 p.replaceChildren();cal.replaceChildren();let copy=add(p,'div','','invitation')
 add(copy,'small',ended(e)?'FROM THE ARCHIVE':'NEXT ACTIVITY   /   '+e.subtitle)
 add(copy,'h2',e.title);add(copy,'p',e.tagline);add(copy,'strong',when(e));add(copy,'p',e.venue)
 if(!ended(e)){
 if(guestCount(e.id)!=null)add(copy,'p',guestCount(e.id)+' attending','attendanceTotal')
 if(member()&&!attendees(e.id).some(r=>r.author===me))btn(copy,'COUNT ME IN',async()=>{await save('rsvp',{id:e.id,data:{arrival:3}});gather(e.id)},'primary')
 if(!me)btn(copy,'REGISTER AS A GUEST',()=>guestForm(e),'primary')
 }
 btn(copy,'View gathering ↗',()=>gather(e.id),'primary')
 let cover=btn(p,'',()=>gather(e.id),'cover');cover.setAttribute('aria-label',e.title);picture(cover,e.image,e.title)
 for(let item of events())btn(cal,item.title+' ↗',()=>gather(item.id),'entry')
}
function mapLink(p,e){
 let a=add(p,'a','Open in Google Maps ↗','mapLink');a.href=e.maps;a.target='_blank';a.rel='noopener noreferrer'
}
function gather(id){
 let e=events().find(v=>v.id===id),p=panel(e.title,e.subtitle,'wide banquet')
 let row=add(p,'div','','gather'),pic=add(row,'div'),copy=add(row,'div')
 picture(pic,e.image,e.title);add(pic,'p',e.tagline);add(copy,'strong',when(e));add(copy,'h3',e.venue);add(copy,'p',e.address);mapLink(copy,e)
 let timer=add(copy,'p',countdown(e),'countdown')
 let it=setInterval(()=>{if(!timer.isConnected)clearInterval(it);else timer.textContent=countdown(e)},15000)
 let controls=add(copy,'div'),list=add(p,'section','','attend')
 function update(){
 let people=attendees(id),mine=people.find(v=>v.author===me)
 list.replaceChildren()
 if(!me){
 if(!controls.childElementCount&&!ended(e))btn(controls,'REGISTER AS A GUEST',()=>guestForm(e),'primary')
 if(guestCount(id)!=null)add(list,'h3',guestCount(id)+' attending')
 }else {
 if(member()&&!ended(e)&&!controls.childElementCount){
 if(id===firstEvent.id){
 add(controls,'p',mine?'You’re on the list':one('declined',id+'_'+me)?'Not attending':'Join us at 321 BBQ?')
 btn(controls,mine?'Not attending':'COUNT ME IN',async()=>{await window.bbqRespond(!mine);gather(id)},'primary')
 }else{
 if(mine)add(controls,'p','You’re on the list · '+arrival[mine.data.arrival])
 let pick=options(controls,'Estimated arrival',arrival.map((v,i)=>[i,v]),mine?.data.arrival??3)
 add(controls,'small','Your name and avatar will be visible to colleagues. Arrival time is shared with the organiser.')
 btn(controls,mine?'Update arrival':'Count Me In!',async()=>{await save('rsvp',{id,data:{arrival:+pick.value}});gather(id);toast('Confirmed · '+pick.value.replace(/^\d$/,()=>arrival[+pick.value]))},'primary')
 if(mine)btn(controls,'Cancel RSVP',async()=>{await save('rsvp',{id,data:{cancel:true}});gather(id);toast('Registration cancelled')})
 }
 }
 add(list,'h3',people.length+' attending')
 const players=people.filter(r=>r.kind==='rsvp');guestList(list,e,people)
 if(players.length){let room=add(list,'div','','tables');window.partyRoom(room,players.map(r=>human(r.author)).filter(Boolean),e)}
 if(me==='admin')report(list,e,people)
 }
 }
 window.refreshPanel=()=>{if(JSON.stringify(events().find(v=>v.id===id))!==JSON.stringify(e))gather(id);else update()};update()
 add(p,'h3',ended(e)?'Our memories':'Flexible arrival');add(p,'p',e.recap||e.description,'prose')
 if(e.schedule)add(p,'p',e.schedule,'schedule')
}
function myEvents(){let p=panel('My Events');for(let e of events()){let r=attendees(e.id).find(r=>r.author===me);btn(p,e.title+' · '+(r?e.id===firstEvent.id?'Attending':arrival[r.data.arrival]:'View event'),()=>gather(e.id))}}
get('room').onclick=myEvents
nextActivity()
setInterval(()=>{if(!document.hidden&&access&&!liveConnected)sync().then(connect)},18000);setInterval(()=>{if(!document.hidden)sync()},180000)

