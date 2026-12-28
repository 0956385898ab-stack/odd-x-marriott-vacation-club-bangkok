const classic=Object.fromEntries(Object.entries(rideLabels).map(([id,title])=>[id,{id,title,players:[],classic:true,cap:stations.filter(st=>st.kind===id&&st.ride?.g).length}]))
const myUid=()=>club.current(),actorFor=id=>people.find(a=>club.uid(a)===id),mineActor=()=>club.member()?actorFor(myUid()):null
const notices=document.createElement('div');notices.id='invites';stage.before(notices)
let offset=0,lastSnapshot=-1,prizeSeen,signature='',loaded=false
const nowLive=()=>Date.now()+offset
function syncTime(s){
 const r=s.room,was=s.running
 s.running=!!r?.start&&nowLive()>=r.start&&(!r.end||nowLive()<r.end)
 s.t=s.running?(nowLive()-r.start)/1000:0
 if(!was&&s.running){
 if(s.id==='claw'){s.grabTime=0;s.hookStart=r.hook}
 if(s.id==='mystery')s.winner=actorFor(r.owner)
 if(s.id==='cake'){s.blown=0;burst(s,0,6,0,40)}
 if(s.id==='fans')burst(s,0,4,1,21)
 if(activeGame===s&&!s.classic){s.saved=[cx,cy,68/zoom];aim(s);note(550)}
 }
 if(was&&!s.running){s.holding=null;s.grabTime=null;if(lens===s){lens=null;if(s.saved)travel(...s.saved,true)}}
}
function hydrate(data){
 if(data.now<lastSnapshot)return
 lastSnapshot=data.now;offset=data.now-Date.now()
 let rooms=new Map(data.rooms.map(r=>[r.id,r]))
 for(let a of people){
 const id=club.uid(a),room=data.rooms.find(r=>r.seats.some(p=>p.uid===id)),move=data.moves[id]
 if(a.liveGate&&!room)a.root.position.set(a.cell.x,.1,a.cell.z);a.liveGate=null;a.liveRoom=room?.id
 if(a.play&&a.play.id!==room?.id)releaseGame(a)
 if(a.sharedSeat&&(a.sharedSeat.kind!==room?.id||!room.start||room.start>data.now)){release(a);a.sharedSeat=null;normalPose(a);a.action='idle';a.wait=12;a.root.position.set(a.cell.x,.1,a.cell.z)}
 if(!room&&move&&move.stamp!==a.walkStamp){a.walkStamp=move.stamp;if(!move.exit)applyWalk(a,{...move})}
 a.liveState=room?(room.start&&room.start<=data.now?'Playing':'Waiting'):move?.exit&&data.now-move.stamp<600?'Exiting':!data.online.includes(id)?'Offline':a.manual?'Walking':'Idle'
 }
 for(const s of [...Object.values(games),...Object.values(classic)]){
 const r=rooms.get(s.id)
 if(!r&&!s.room)continue
 const seats=r?.seats||[],list=[]
 for(const seat of seats){
 const a=actorFor(seat.uid);if(!a)continue
 list.push(a)
 if(s.classic){
 const st=stations.filter(st=>st.kind===s.id&&st.ride?.g)[seat.slot]
 if(!r.start||r.start>data.now){if(st){if(a.next)a.next.owner=null;release(a);Object.assign(a,{wait:10,next:null,path:[],manual:null,goal:null,action:'idle',leaving:false,liveGate:st.gate});normalPose(a)}}else if(st&&!a.sharedSeat){
 release(a);if(a.next)a.next.owner=null
 Object.assign(a,{manual:null,next:null,path:[],goal:null,leaving:false,action:s.id,sharedSeat:st,seat:st,boarded:true});st.owner=a
 }
 }else{
 if(!a.play){if(chosen===a){chosen=null;view.classList.remove('choosing')}joinGame(a,s.id,true)}
 Object.assign(a.play,{slot:seat.slot,order:seat.order,mode:seat.mode,alienMode:seat.alien})
 if(s.room?.round!==r.round){a.play.drift=null;a.play.splashed=false;a.play.origin=null}
 }
 }
 s.room=r;s.players=list;s.selected=list.includes(mineActor())?mineActor():list[0]
 if(r?.start)Object.assign(s,{col:r.col,row:r.row,hookX:r.hook})
 syncTime(s)
 }
 if(data.win&&prizeSeen!==data.win.round){
 prizeSeen=data.win.round
 if(loaded&&data.now-data.win.stamp<15000)club.sync().then(()=>{if(!mineActor())return;if(!dialog.open&&activeGame===games.mystery)window.mysteryShelf(mineActor(),data.win.pick);else club.toast('Mystery Collection · '+prizes[data.win.pick])})
 }
 loaded=true
 notices.replaceChildren()
 for(const i of data.invites){
 let line=add(notices,'div',(actorFor(i.from)?.name||'A colleague')+' invited you to join '+(games[i.game]||classic[i.game]).title+'! ')
 actionButton(line,'JOIN',async()=>{if(await command('accept',i.id))openLive(i.game)})
 actionButton(line,'DECLINE',()=>command('decline',i.id))
 }
 const sig=JSON.stringify([myUid(),data.rooms])
 if(sig!==signature){signature=sig;drawBar();render(0)}
}
function openLive(id){if(games[id])showGame(id,true);else pickRide(id)}
async function command(action,id='',extra={},to=''){
 const user=myUid()
 try{
 let data=await club.rpc('arena',{id,to,data:{action,...extra}})
 if(user!==myUid())return
 hydrate(data)
 if(action==='invite')club.toast('Invitation sent')
 if(action==='join'||action==='accept')clearPick()
 if(['start','accept','join'].includes(action)&&paused)$('pause').click()
 return true
 }catch(e){if(!['pulse','snapshot'].includes(action))club.toast(e.message);else if(activeGame)bar.dataset.connection='offline'}
}
window.pullWorld=pulse=>command(pulse&&club.member()?'pulse':'snapshot')
setInterval(()=>{if(!document.hidden)window.pullWorld(true)},24000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.pullWorld(true)})
setInterval(()=>{if(document.hidden)return
 if(!club.member()||!window.socketReady?.())window.pullWorld()
},5000)
function inviteMenu(s){
 openPanel();add(content,'small',s.title);add(content,'h2','Invite to play')
 let q=add(content,'input');q.placeholder='Search colleagues'
 let list=add(content,'div');list.id='results'
 q.oninput=()=>{list.replaceChildren();for(let a of people)if(a!==mineActor()&&a.name.toLowerCase().includes(q.value.toLowerCase())){
 let b=actionButton(list,a.name+(a.liveRoom?' · Busy':' · Invite'),()=>{dialog.close();command('invite',s.id,{},club.uid(a))});b.disabled=!!a.liveRoom}}
 q.oninput()
}
function drawBar(){
 const s=activeGame;if(!s||bar.hidden)return
 const r=s.room,seat=r?.seats.find(p=>p.uid===myUid()),host=!!seat&&r.seats[0]===seat
 const btn=(t,f)=>actionButton(bar,t,f)
 function menu(label,arr,value,fn){let e=add(bar,'select');e.setAttribute('aria-label',label);arr.forEach((t,i)=>e.add(new Option(t,i)));e.value=value;e.onchange=()=>fn(+e.value)}
 bar.replaceChildren();s.status=add(bar,'strong');statusRide(s)
 const current=mineActor()?.liveRoom
 if(!club.member())add(bar,'span','Spectating · Use your personal link to join')
 else if(!seat){
 if(current)btn('My ride · '+(games[current]||classic[current]).title,()=>openLive(current))
 else{
 let closed=r?.start&&!['space','mystery','disco'].includes(s.id)
 let b=btn(closed?'Next ride':s.players.length>=s.cap?'Full':'JOIN RIDE',()=>command('join',s.id));b.disabled=!!closed||s.players.length>=s.cap;b.className='startPlay'
 }
 }else{
 if(host&&!r.start){
 if(['claw','mystery'].includes(s.id))for(let [txt,x,z] of [['←',-1,0],['→',1,0],['↑',0,-1],['↓',0,1]]){
 if(z&&s.id==='claw')continue
 btn(txt,()=>{s.col=limit((s.col||0)+x,2);s.row=limit((s.row||0)+z,1);s.hookX=limit((s.hookX||0)+x,4);render(0)})}
 btn(s.id==='mystery'?'GRAB!':'START RIDE',()=>command('start',s.id,{round:r.round,col:s.col,row:s.row,hook:s.hookX})).className='startPlay'
 }else if(!r.start||s.id==='mystery')add(bar,'span','Queue · '+(r.seats.indexOf(seat)+1))
 btn('LEAVE',()=>command('leave',s.id))
 if(s.players.length<s.cap)btn('Invite',()=>inviteMenu(s))
 if(s.id==='space'||s.id==='disco')menu('Movement',s.id==='space'?['Zero Gravity','Moon Gravity','Normal Gravity','Space Dance','Black Hole','Planet Orbit']:['Twist','Shuffle','Wave'],seat.mode,mode=>command('mode',s.id,{mode}))
 if(s.id==='ufo'){
 btn(s.inside?'Exterior':'Interior',()=>{s.inside=!s.inside;drawBar();render(0)})
 btn('Alien '+(seat.alien?'✓':''),()=>command('mode',s.id,{mode:0,alien:!seat.alien,transfer:seat.transfer}))
 btn(seat.transfer?'Return to ground':'To Zero Gravity',()=>command('mode',s.id,{mode:0,alien:seat.alien,transfer:!seat.transfer}))}
 if(s.id==='space')btn('Catch a prop',()=>{let a=mineActor(),m=s.props[a.play.slot%s.props.length];m.userData.fly=a;m.userData.until=s.t+3})
 if(s.id==='disco')btn('Lights',()=>{s.theme=(s.theme+1)%3;render(0)})
 if(s.id==='mystery')btn('Collection',()=>window.mysteryShelf(mineActor()))
 }
 if(!s.classic){let views=['Follow','Overview','Rider View'];menu('Camera',views,Math.max(0,views.indexOf(s.view)),i=>{s.view=views[i];aim(s)})}
 btn(sound?'Mute':'Sound',()=>{audioToggle();drawBar()});btn('×',()=>{activeGame=null;lens=null;bar.hidden=true})
}
function statusRide(s){
 const r=s.room,secs=Math.ceil((r?.start-nowLive())/1000)
 let text=s.title+' · '+(secs>0?'Starting in '+secs:r?.start?'Playing':'Waiting for riders')+' · '+s.players.length+'/'+s.cap
 if(s.status&&s.status.textContent!==text)s.status.textContent=text
}
setInterval(()=>{if(activeGame)statusRide(activeGame)
 for(let s of Object.values(classic))if(s.room?.start&&!s.running&&nowLive()>=s.room.start){s.running=true;window.pullWorld()}
},300)

window.parkTime=()=>nowLive()/1000
