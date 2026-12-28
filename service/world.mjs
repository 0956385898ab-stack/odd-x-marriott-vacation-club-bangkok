const caps={run:8,fans:7,mystery:6,king:1,disco:15,racer:4,spiral:4,raft:6,mega:16,claw:4,cake:5,keys:6,cannon:6,bounce:4,sumo:2,ufo:16,space:30,boat:10,ship:5,pool:3,cars:5,tuk:3,coaster:3}
const durations={mystery:6100,mega:35000,spiral:13000,racer:13000,raft:13000,ufo:19200,claw:4600,disco:30000,space:0,boat:45000,ship:30000,pool:60000,cars:30000,tuk:30000,coaster:30000}
function requireOK(v,msg='Not permitted'){if(!v)throw Error(msg)}
function find(w,user){return Object.values(w.rooms).find(r=>r.seats.some(p=>p.uid===user))}
function add(w,user,id){
 requireOK(!find(w,user),'Leave your current ride first.')
 const r=w.rooms[id]??={id,seats:[],start:0,end:0,round:crypto.randomUUID()}
 requireOK(!r.start||['space','disco','mystery'].includes(id),'Next departure only')
 requireOK(r.seats.length<caps[id],'Ride is full')
 let slot=0;while(r.seats.some(p=>p.slot===slot))slot++
 r.seats.push({uid:user,slot,mode:0});delete w.moves[user]
}
function remove(w,user){
 let r=find(w,user);if(!r)return
 if(r.id==='mystery'&&r.owner===user)delete r.owner
 r.seats=r.seats.filter(p=>p.uid!==user)
 if(!r.seats.length)delete w.rooms[r.id]
}
function signal(self,kind,users){
 for(let socket of self.ctx.getWebSockets())try{let id=socket.deserializeAttachment();if(id&&(!users||users.includes(id)))socket.send(kind)}catch{}
}
export async function world(self,input){
 const storage=self.ctx.storage
 let w=await storage.get('arena')||{rooms:{},moves:{},seen:{},invites:[],wins:{}},now=Date.now(),changed=false
 for(let [user,time] of Object.entries(w.seen))if(now-time>90000){remove(w,user);delete w.seen[user];delete w.moves[user];changed=true}
 for(let [id,r] of Object.entries(w.rooms)){
 if(id==='mystery'&&r.start&&!r.awarded&&now>=r.start+4800){
 if(r.seats.some(p=>p.uid===r.owner)){
 let uid=r.owner,pick=r.pick
 await self.env.DB.prepare("INSERT OR IGNORE INTO records VALUES('mystery',?,?,?,?,?)").bind(uid+'_'+pick,uid,uid,JSON.stringify({pick}),now).run()
 w.wins[uid]={pick,round:r.round,stamp:now};signal(self,'refresh',[uid])
 }
 r.awarded=true;changed=true
 }
 if(r.end&&now>=r.end){
 if(id==='mystery'&&r.seats[0]?.uid===r.owner)r.seats.push(r.seats.shift())
 if(id==='ufo')for(let p of [...r.seats])if(p.transfer&&(w.rooms.space?.seats.length||0)<caps.space){remove(w,p.uid);add(w,p.uid,'space');let room=w.rooms.space;if(!room.start)room.start=now}
 r.start=r.end=0;r.round=crypto.randomUUID();delete r.owner;changed=true
 }
 }
 w.invites=w.invites.filter(i=>i.until>now)
 let {me,action,id,to,d}=input||{}
 let fault
 try{
 if(me&&me!=='admin'&&action!=='snapshot')w.seen[me]=now
 if(action&&!['snapshot','pulse'].includes(action)){
 requireOK(me&&me!=='admin')
 let r=find(w,me)
 if(action==='move'){
 requireOK(!r,'Leave your ride first')
 requireOK(Number.isFinite(d.x)&&Number.isFinite(d.z)&&d.x>=-342&&d.x<=170&&d.z>=-26&&d.z<=78)
 w.moves[me]={x:d.x,z:d.z,stamp:now}
 }else if(action==='accept'||action==='decline'){
 const inv=w.invites.find(i=>i.id===id&&i.to===me);requireOK(inv,'Invitation expired')
 if(action==='accept'){requireOK(find(w,inv.from)?.id===inv.game,'Host has left');add(w,me,inv.game)}
 w.invites=w.invites.filter(i=>i!==inv)
 }else{
 requireOK(typeof id==='string'&&Object.hasOwn(caps,id))
 if(action==='join')add(w,me,id)
 else{
 requireOK(r?.id===id,'Join this ride first')
 let p=r.seats.find(p=>p.uid===me)
 if(action==='leave'){remove(w,me);w.invites=w.invites.filter(i=>i.from!==me);w.moves[me]={exit:true,stamp:now}}
 else if(action==='invite'){
 requireOK(to&&to!==me&&!find(w,to),'Colleague already playing')
 requireOK(!w.invites.some(i=>i.from===me&&i.to===to),'Invitation already sent')
 w.invites.push({game:id,from:me,to,id:crypto.randomUUID(),until:now+120000})
 }else if(action==='mode'){
 requireOK(Number.isInteger(d.mode)&&d.mode>=0&&d.mode<=5);p.mode=d.mode;p.transfer=!!d.transfer;p.alien=!!d.alien
 }else if(action==='start'){
 requireOK(r.seats[0].uid===me&&!r.start&&r.round===d.round,'Only the host can start the current round')
 let duration=id==='run'?r.seats.length*8000+4500:id==='cannon'?r.seats.length*5000+1000:durations[id]??10000
 r.seats.forEach((p,i)=>p.order=i);r.count=r.seats.length;r.owner=me;r.start=now+2500;r.end=duration?r.start+duration:0;r.awarded=false
 r.col=Math.min(2,Math.max(-2,Math.round(+d.col||0)));r.row=Math.min(1,Math.max(-1,Math.round(+d.row||0)));r.hook=Math.min(4,Math.max(-4,Math.round(+d.hook||0)))
 if(id==='mystery')r.pick=crypto.getRandomValues(new Uint32Array(1))[0]%19
 }else requireOK(false)
 }
 }
 changed=true
 }
 }catch(e){fault=e.message}
 if(changed||action==='pulse'||!input){
 await storage.put('arena',w)
 const timers=[...Object.values(w.seen).map(t=>t+90050)]
 for(let r of Object.values(w.rooms)){if(r.end)timers.push(r.end);if(r.id==='mystery'&&r.start&&!r.awarded)timers.push(r.start+4800)}
 if(timers.length)await storage.setAlarm(Math.max(now+50,Math.min(...timers)))
 if(changed)signal(self,'world')
 }
 if(fault)return {error:fault}
 const rooms=Object.values(w.rooms).map(({pick,...r})=>r)
 return {now,rooms,moves:w.moves,invites:w.invites.filter(i=>i.to===me),win:w.wins[me],online:me?Object.keys(w.seen):[]}
}
