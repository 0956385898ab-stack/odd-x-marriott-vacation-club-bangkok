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
 if(was&&!s.running){s.holding=null;s.grabTime=null;if(lens===s)lens=null}
}
function hydrate(data){
 if(data.now<lastSnapshot)return
 const initial=lastSnapshot<0
 window.southSync?.(data,initial);window.duoSync?.(data);window.poseSnapshot?.(data);lastSnapshot=data.now;offset=data.now-Date.now()
 window.baliSync?.(data.bali);window.fzSync?.(data.fz||{});window.hkSync?.(data.hk||{});window.berrySync?.(data.berries||{});window.syncCarry?.(data);window.witchSync?.(data);window.twSync?.(data);window.jpSync?.(data)
 let rooms=new Map(data.rooms.map(r=>[r.id,r]))
 for(let a of people){
 const id=club.uid(a),room=data.rooms.find(r=>r.seats.some(p=>p.uid===id)),move=data.moves[id]
 if(a.liveGate&&!room)a.root.position.set(a.cell.x,.1,a.cell.z);a.liveGate=null;a.liveRoom=room?.id
 if(a.play&&a.play.id!==room?.id)releaseGame(a)
 if(a.sharedSeat&&(a.sharedSeat.kind!==room?.id||!room.start||room.start>data.now)){if(['tuk','dino'].includes(a.sharedSeat.kind))a.lastCab={x:a.sharedSeat.x,z:a.sharedSeat.z};release(a);a.sharedSeat=null;normalPose(a);a.action='idle';a.wait=12;a.root.position.set(a.cell.x,.1,a.cell.z)}
 if(room||a.manual)a.parked=false; if(!room&&move&&move.stamp!==a.walkStamp){a.walkStamp=move.stamp;if(move.exit||move.jump||initial&&Number.isFinite(move.x))landAt(a,move);else{if(move.from&&!southwest[move.from])landAt(a,{ride:move.from});applyWalk(a,{...move})}}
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
 if(!r.start||r.start>data.now){if(st){if(a.next)a.next.owner=null;release(a);Object.assign(a,{wait:10,next:null,path:[],manual:null,goal:null,action:'idle',leaving:false,liveGate:st.gate});normalPose(a)}}else if(st&&a.sharedSeat!==st){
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
 window.population?.(data);updateExit()
 if(data.win&&prizeSeen!==data.win.round){
 prizeSeen=data.win.round
 if(loaded&&data.now-data.win.stamp<15000)club.sync().then(()=>{if(!mineActor())return;club.toast('Mystery Collection · '+prizes[data.win.pick])})
 }
 loaded=true
 notices.replaceChildren()
 for(const i of data.invites){
 let line=add(notices,'div',(actorFor(i.from)?.name||'A colleague')+' invited you to join '+(games[i.game]||classic[i.game]).title+'! ')
 actionButton(line,'JOIN',async()=>{if(await command('accept',i.id))openLive(i.game)})
 actionButton(line,'DECLINE',()=>command('decline',i.id))
 }
 const sig=JSON.stringify([myUid(),data.rooms,data.pairs])
 if(sig!==signature||data.moves[myUid()]?.stamp===data.now){signature=sig;drawBar();render(0)}
}
function openLive(id){if(games[id])showGame(id,true);else pickRide(id)}
async function command(action,id='',extra={},to=''){
 const user=myUid()
 try{
 if(action==='leave'&&id==='skyrail')extra.stop=window.nearestRailStop?.();let data=await club.rpc('arena',{id,to,data:{action,...extra}})
 if(user!==myUid())return
 hydrate(data)
 if(action==='pulse')window.postArrival?.(user,data)
 if(action==='invite')club.toast('Invitation sent')
 if(action==='join'||action==='accept'||action==='play')clearPick()
 if(['start','accept','join','play','move'].includes(action)&&paused)$('pause').click()
 return true
 }catch(e){if(!['pulse','snapshot'].includes(action))club.toast(e.message);else if(activeGame)bar.dataset.connection='offline'}
}
window.pullWorld=pulse=>command(pulse&&club.member()?'pulse':'snapshot')
setInterval(()=>{if(!document.hidden)window.pullWorld(true)},24000)
// Session recovery requests a fresh world snapshot after authentication.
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
 if(current)btn('Back to my ride',()=>openLive(current))
 else btn('Play',()=>directRide(s.id))
 }else{
 if(host&&!r.start){
 if(['claw','mystery'].includes(s.id))for(let [txt,x,z] of [['←',-1,0],['→',1,0],['↑',0,-1],['↓',0,1]]){
 if(z&&s.id==='claw')continue
 btn(txt,()=>{s.col=limit((s.col||0)+x,2);s.row=limit((s.row||0)+z,1);s.hookX=limit((s.hookX||0)+x,4);render(0)})}
 btn(['claw','mystery'].includes(s.id)?'GRAB!':'Play',()=>command('start',s.id,{round:r.round,col:s.col,row:s.row,hook:s.hookX})).className='startPlay'
 }else if(!r.start||s.id==='mystery')add(bar,'span','Queue · '+(r.seats.indexOf(seat)+1))
 
 btn('EXIT',()=>command('leave',s.id))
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
 let text=s.title+' · '+(secs>0?'Starting in '+secs:r?.start?'Playing':'Ready')+' · '+s.players.length+'/'+s.cap
 if(s.status&&s.status.textContent!==text)s.status.textContent=text
}
setInterval(()=>{if(activeGame)statusRide(activeGame)
 for(let s of Object.values(classic))if(s.room?.start&&!s.running&&nowLive()>=s.room.start){s.running=true;window.pullWorld()}
},300)

window.parkTime=()=>nowLive()/1000

function shopMenu(){
 openPanel();add(content,'h2','Shopping District')
 window.shopNames.forEach((name,i)=>actionButton(content,name,()=>club.storeView(i)).className='chip')
}
$('shops').onclick=shopMenu
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&stage.contains(dialog))document.body.append(dialog)})
function findMeNow(){
 let a=mineActor()
 if(!a)return $('mine').click()
 a=window.carryHost?.(a)||a
 stopCamera();targetPerson=a;tracking=a;following=true
 let p=window.remotePosition?.(a)||a.root.position;cx=p.x;cy=-.6*p.z+.8*p.y+1.35;zoom=68/(document.body.classList.contains('mobileWorld')?16:26)
 $('follow').textContent='Follow ✓';$('follow').setAttribute('aria-pressed','true')
 move();a.tag.animate?.([{outline:'3px solid #ffce62'},{outline:'3px solid transparent'}],{duration:1100})
}
window.locatePerson=a=>{if(!a)return;if(a!==mineActor())return focus(a);findMeNow()
 if(a.profile.giantBadge){
  zoom=68/Math.max(22,aspect*16);cy+=1.45;move()
 }
}
const locateMe=actionButton(view,'Find me',findMeNow);locateMe.id='findMeNow'
const quit=actionButton(view,'Leave · 離開',()=>{let id=mineActor()?.liveRoom;if(id)command('leave',id)})
quit.id='quitRide';quit.hidden=true
let tapPoint,rideBusy=false
function repeatGroundTap(prev,e){
 return prev&&e.timeStamp-prev.timeStamp<550&&Math.hypot(e.clientX-prev.clientX,e.clientY-prev.clientY)<(e.pointerType==='touch'?30:16)
}
function groundTap(e){
 if(repeatGroundTap(tapPoint,e)){tapPoint=null;return}
 tapPoint=e
 const a=mineActor()
 if(!a)return club.toast('Use your personal link to walk')
 sendTo(a,{walk:true,clientX:e.clientX,clientY:e.clientY})
}
function updateExit(){
 const id=mineActor()?.liveRoom;quit.hidden=!id||!!southwest[id]||!!jpSites[id]||!!(window.twSite?.(id)||window.witchSite?.(id));refreshSigns()
 if(!id){if(activeGame?.mine){activeGame.mine=false;activeGame=null;bar.hidden=true;lens=null}}
 else if(southwest[id]||jpSites[id]||(window.twSite?.(id)||window.witchSite?.(id))){bar.hidden=true;activeGame=null;lens=null}
 else if(activeGame&&activeGame.id!==id){
 if(games[id])showGame(id);else{activeGame=classic[id];bar.hidden=false;drawBar()}
 }
 if(id&&activeGame)activeGame.mine=true
}
async function directRide(id,slot){
 const a=mineActor(),s=games[id]||classic[id]
 if(!a){if(games[id])showGame(id,true);else{activeGame=s;bar.hidden=false;drawBar()}return club.toast('Open your personal link to play')}
 if(rideBusy)return
 if(a.liveRoom&&a.liveRoom!==id&&!confirm('Leave your current activity?'))return
 rideBusy=true
 try{
 clearPick();stopCamera()
 if(games[id])buildWest()
 if(id==='tuk'&&slot==null)slot=stations.filter(st=>st.kind==='tuk'&&st.ride?.g).map((st,i)=>({i,d:Math.hypot(st.x-cx,st.z+cy/.6)})).sort((a,b)=>a.d-b.d)[0]?.i
 if(!await command('play',id,{slot}))return
 activeGame=s;s.mine=true;bar.hidden=true;refreshSigns()
 if(s.classic){tracking=a;zoom=68/(document.body.classList.contains('mobileWorld')?21:44);trackCamera(1);move()}
 else{overview(s);if(s.running)aim(s)}
 render(0)
 }finally{rideBusy=false}
}
const fronts={dino:[136,4],ship:[-84,4],cars:[-53,25],pool:[-84,25],coaster:[-51,4],boat:[0,quai(0)-2],tuk:[136,6]}
function landAt(a,m){
 let s=games[m.ride],pos=m.landing?[92,103]:fronts[m.ride]||(s?[s.x,Math.min(s.z+s.d+1,s.x< -170?75:73)]:[m.x,m.z])
 const dest=['tuk','dino'].includes(m.ride)&&a.lastCab?{...a.lastCab,z:a.lastCab.z+2.8}:{x:pos[0],z:pos[1]}
 if(s)buildWest()
 if(a.next)a.next.owner=null
 release(a);a.cell.owner=null
 let cell=cells.filter(c=>!c.owner&&!c.station).sort((l,r)=>dist(l,dest)-dist(r,dest))[0]
 cell.owner=a
 Object.assign(a,{cell,manual:null,next:null,path:[],goal:null,leaving:false,action:'idle',wait:300,parked:true,angle:0})
 normalPose(a);a.root.quaternion.identity()
 const point=s?dest:cell
 a.root.position.set(point.x,deckY(point.x,point.z),point.z)
 if(a===mineActor()){
 stopCamera();chosen=null;targetPerson=a;if(m.jump&&a.pendingDrop&&dist(a.pendingDrop,m)<.01){render(0);return}cx=point.x;cy=(a.profile.giantBadge?2.8:1.4)-point.z*.6;zoom=68/Math.max(a.profile.giantBadge?Math.max(22,aspect*15):0,document.body.classList.contains('mobileWorld')?22:46);move(false);render(0)
 }
}

const rideActions={dino:'Ride',pool:'Swim',boat:'Board',tuk:'Ride',mystery:'Grab!',claw:'Grab!',disco:'Dance',run:'Walk',fans:'Cheer',king:'Sit',cannon:'Fire!',bounce:'Jump',space:'Float',cake:'Celebrate',keys:'Play',sumo:'Battle',ufo:'Fly'}
window.positionRide=s=>{
 const id=s.node.dataset.ride||s.node.dataset.play
 if(!id)return false
 if(!s.strip){
 const row=s.strip=add(world,'div','','rideStrip')
 row.dataset.facility=id
 row.append(s.node)
 s.startBtn=actionButton(row,rideActions[id]||'Start Ride',()=>directRide(id))
 s.startBtn.className='rideStart'
 s.more=actionButton(row,'···',()=>{activeGame=games[id]||classic[id];bar.hidden=!bar.hidden;drawBar()})
 s.more.setAttribute('aria-label','Ride options')
 s.more.className='rideOptions'
 }
 const row=s.strip,on=mineActor()?.liveRoom===id
 if(s.on!==on){
 s.on=on;row.classList.toggle('inRide',on);s.more.hidden=!on;s.startBtn.hidden=on
 if(on){row.insertBefore(quit,s.more);quit.hidden=false}
 }
 const site=classic[id]||games[id]
 if(site){
  const count=site.players.length+'/'+site.cap
  if(s.count!==count){s.count=count;s.node.title=site.title+' · '+count;s.node.dataset.seats=count}
 }
 place(row,s.x,s.y,s.z)
 if(on){
 const [x,y]=project(s.x,s.y,s.z)
 row.style.left='clamp(min(48%, 144px), '+x+'%, max(52%, 100% - 144px))'
 row.style.top='clamp(34px, '+y+'%, 100% - 82px)'
 }
 return true
}
refreshSigns()
