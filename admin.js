function report(p,e,people){
 add(p,'p',arrival.map((v,i)=>v+' · '+people.filter(r=>r.data.arrival===i).length).join('  /  '))
 btn(p,'Export CSV',()=>{
 let rows=[['Name','Arrival'],...people.map(r=>[r.kind==='guest'?r.data.name+' (Guest)':nameOf(r.author),arrival[r.data.arrival]])]
 let csv=rows.map(row=>row.map(s=>'"'+s.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download=e.id+'.csv';a.click();URL.revokeObjectURL(a.href)
 })
}
function adminHome(){
 let p=panel('Administration','PRIVATE   /   ORGANISER'),who=colleagues(p),person=()=>human(who.value)
 btn(p,'Issue or replace link',async()=>{
 if(!confirm('Replace access for '+person().name+'? Previous links will stop working.'))return
 let {token}=await save('link',{to:who.value,data:{}})
 let q=panel(person().name,'PRIVATE LINK · COPY ONCE')
 let f=field(q,'Send privately to this person only',location.origin+location.pathname+'#access='+token);f.readOnly=true;btn(q,'Copy',async()=>{await navigator.clipboard.writeText(f.value);toast('Copied')})
 })
 btn(p,'Revoke access',async()=>{if(confirm('Revoke access for '+person().name+'?')){await save('link',{to:who.value,data:{revoke:true}});toast('Access revoked')}})
 function editPerson(a){let q=panel('Character'),name=field(q,'Approved name',a?.name),dep=field(q,'Department',a?.profile.department||'Member Services'),manager=field(q,'Manager','','checkbox');manager.checked=!!a?.profile.manager
 btn(q,'Save',async()=>{if(!name.value.trim())return;await save('manage',{kind:'person',id:a?uid(a):'',data:{name:name.value,department:dep.value,manager:manager.checked}});toast('Saved');adminHome()})}
 btn(p,'New character',()=>editPerson());btn(p,'Edit character',()=>editPerson(person()))
 add(p,'h3','Activities');btn(p,'New event',()=>editEvent({}))
 for(let e of events()){let row=add(p,'div');btn(row,e.title+' · RSVP & CSV',()=>gather(e.id));btn(row,'Edit',()=>editEvent(e))}
 add(p,'h3','Performance Special Collection');add(p,'p','Recipient · '+person().name,'recipient');who.onchange=()=>p.querySelector('.recipient').textContent='Recipient · '+person().name
 let award=options(p,'Award',items().filter(i=>i.elite).map(i=>[i.id,i.name+' '+(i.month||'')]))
 btn(p,'Grant to selected colleague',async()=>{await save('grant',{to:who.value,id:award.value});toast('Eligibility saved')})
 btn(p,'Remove eligibility',async()=>{await save('remove',{kind:'grant',id:who.value+'_'+award.value});toast('Eligibility removed. Collected items remain.')})
 btn(p,'New item',()=>{let q=panel('Create variant'),base=options(q,'Model',goods.map(i=>[i.id,i.name])),name=field(q,'Display name'),color=field(q,'Colour','#c8a047','color'),elite=field(q,'Exclusive','','checkbox'),month=field(q,'Award month','','month')
 btn(q,'Add to shop',async()=>{await save('manage',{kind:'item',data:{base:base.value,name:name.value,color:color.value,elite:elite.checked,month:month.value}});adminHome()})})
 btn(p,'Moderate cards',()=>wall());btn(p,'Moderate posts',()=>{dialog.close();get('feed').hidden=false;feedView()})
 btn(p,'Exit admin',()=>location.reload())
}
function editEvent(e){
 let p=panel('Event editor'),f={}
 for(let key of ['title','subtitle','tagline','venue','address','maps','description','schedule','recap'])f[key]=field(p,key,e[key],['description','schedule','recap'].includes(key)?'area':'text')
 let start=field(p,'Bangkok time',e.start?.slice(0,16),'datetime-local'),theme=options(p,'Room theme',['Chinese restaurant','Beach','Birthday','Garden'].map(x=>[x,x]),e.theme||'Chinese restaurant'),image=field(p,'Approved cover photo','','file'),closed=field(p,'Close RSVP / show recap','','checkbox');closed.checked=!!e.closed
 btn(p,'Publish',async()=>{let photo=await upload(image.files[0]);let data={...Object.fromEntries(Object.entries(f).map(([k,v])=>[k,v.value])),start:start.value+':00+07:00',theme:theme.value,closed:closed.checked,image:photo?'asset:'+photo:e.image||''}
 await save('manage',{kind:'event',id:e.id,data});adminHome()},'primary')
}

