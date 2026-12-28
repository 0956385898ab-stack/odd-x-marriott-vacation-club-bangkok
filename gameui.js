const calls={run:'LET’S WALK!',fans:'CHEER!',disco:'DANCE!',king:'WAVE!',mystery:'GRAB!',claw:'GRAB!',keys:'PLAY!',cake:'CELEBRATE!',sumo:'BATTLE!',bounce:'JUMP!',space:'GRAVITY OFF!',mega:'ALL ABOARD!',ufo:'ABDUCT!',cannon:'FIRE!',racer:'LET’S SLIDE!',spiral:'LET’S SLIDE!',raft:'LET’S SLIDE!'}
let volume=.65,lens=null
const lockedRound=s=>s.running&&['mega','ufo','racer','raft','spiral'].includes(s.id)
function choosePlayer(s,legacy=false){
 if(lockedRound(s))return say('Boarding opens after this ride')
 openPanel();add(content,'small',s.title);add(content,'h2','Choose your group')
 let left=s.cap-s.players.length,selected=new Set(),q=add(content,'input');q.placeholder='Search by name'
 let choices=()=>people.filter(a=>(legacy?!s.players.includes(a):a.play?.id!==s.id)&&a.name.toLowerCase().includes(q.value.toLowerCase()))
 for(let [label,rand] of [['Select all',false],['Random',true],['Clear',null]])actionButton(content,label,()=>{
 selected.clear();let pool=choices();if(rand)pool.sort(()=>Math.random()-.5)
 if(rand!==null)for(let a of pool.slice(0,left))selected.add(a);list()}).className='chip'
 let submit=actionButton(content,'',()=>{dialog.close();if(legacy){for(let a of selected)rideRequest(a,s.id);rideBar(s.id);return}clearPick();for(let a of selected)joinGame(a,s.id,true);showGame(s.id,true);render(0)})
 submit.className='primary';let wrap=add(content,'div');wrap.id='results'
 function update(){submit.disabled=!selected.size;submit.textContent='Join · '+selected.size+' / '+left+' available';for(let b of wrap.children)b.disabled=selected.size>=left&&b.getAttribute('aria-pressed')!=='true'}
 function list(){wrap.replaceChildren();for(let a of choices()){let b=actionButton(wrap,a.name,()=>{if(selected.has(a))selected.delete(a);else if(selected.size<left)selected.add(a);b.setAttribute('aria-pressed',selected.has(a));update()});b.setAttribute('aria-pressed',selected.has(a))}update()}
 q.oninput=list;list()
}
function showGame(id,center=false){
 buildWest();let s=games[id];if(activeGame!==s)lens=null;activeGame=s;bar.hidden=false
 if(s.running&&center)aim(s);else if(center){if(document.body.classList.contains('mobileWorld'))travel(s.x,2-s.z*.6,23);else overview(s)}
 drawBar();if(!s.players.length)choosePlayer(s)
}
function overview(s){travel(s.x,(s.id==="mega"?6:3)-s.z*.6,Math.max(s.w*2.18,aspect*(s.d*1.32+10)),true)}
window.focusPlayerGame=a=>{if(a.play){let s=games[a.play.id];s.selected=a;showGame(s.id)}}
window.changeZone=id=>{lens=null;activeGame=null;bar.hidden=true;if(id>=5)buildWest()}
window.unhookRide=()=>lens=null
function aim(s){stopCamera();if(s.view==='Overview')overview(s);else lens=s}
window.rideLens=dt=>{
 if(!lens?.selected?.play||!dt)return
 let p=lens.selected.root.position,k=reduced?1:1-Math.exp(-dt*5)
 cx+=(p.x-cx)*k;cy+=(-.6*p.z+.8*p.y+1-cy)*k
 zoom+=(68/Math.max(lens.view==='Rider View'?11:19,aspect*(lens.view==='Rider View'?8:13))-zoom)*k;move(false)
}
function startRound(s){
 if(!s.players.length)return choosePlayer(s)
 if(s.running)return
 if(paused)$('pause').click()
 s.saved=[cx,cy,68/zoom];s.t=0;s.running=true;s.changed=0;s.blown=undefined
 for(let a of s.players){a.play.splashed=false;a.play.drift=null;a.play.origin=null}
 if(s.id==='claw'){s.grabTime=0;s.hookStart=s.hookX||0;s.holding=null}
 if(s.id==='mystery')s.winner=s.selected
 if(s.id==='cake'){s.blown=0;burst(s,0,6,0,40)}
 if(s.id==='fans')burst(s,0,4,1,21)
 if(s.id==='space'){s.mode=0;for(let a of s.players)a.play.origin=a.root.position.clone()}
 if(['run','cannon'].includes(s.id))s.selected=s.players[0]
 if(s.id==='claw'&&!s.hookX)s.hookX=s.players.indexOf(s.selected)*2-3; if(s.id==='claw')s.hookStart=s.hookX
 if(s.id==='mega')s.players.forEach((a,j)=>a.play.slot=(j+(s.seat||0))%16)
 aim(s)
 note(550);drawBar()
}
function finishRound(s){
 let transfer=s.id==='ufo'&&s.destination
 s.running=false;s.t=0;s.grabTime=null;s.holding=null
 if(s.id==='space')s.mode=2
 if(lens===s||activeGame===s&&s.view==="Overview"){lens=null;if(s.saved)travel(...s.saved,true)}
 if(transfer){s.destination=false;let dest=games.space;for(let a of [...s.players])if(dest.players.length<dest.cap)joinGame(a,'space',true)
 if(activeGame===s&&dest.players.length){showGame('space',true);if(!dest.running)startRound(dest)}}
 if(activeGame===s)drawBar()
}
function updateRound(s,prev){
 let t=s.t
 if(s.id==='mystery')mysteryMotion(s)
 if(s.ship||s.cars||s.paths)motionRide(s)
 if(!s.running)return
 if(s.id==='cannon'&&Math.floor(t/5)!==Math.floor(prev/5)&&s.players[Math.floor(t/5)]){s.selected=s.players[Math.floor(t/5)];if(activeGame===s)drawBar()}
 if(s.id==='run'){
 let idx=Math.floor(t/8)
 if(idx<s.players.length&&t%8>=3&&prev%8<3){for(let k of [-1,1])burst(s,k*3,2,8,25,butter)}
 if(idx<s.players.length&&Math.floor(prev/8)!==idx){s.selected=s.players[idx];if(activeGame===s)drawBar()}
 }
 if(activeGame===s&&s.running&&prev<.4&&t>=.4)note(330,.18)
 if(activeGame===s&&waterIds.includes(s.id)&&Math.floor(prev)!==Math.floor(t)&&t<=4)note(360+t*115)
 let duration=({run:s.players.length*8+4.5,cannon:s.players.length*5+1,mystery:6.1,claw:4.6,ufo:19.2,mega:35,space:Infinity,disco:30,racer:13,raft:13,spiral:13})[s.id]||10
 if(activeGame===s&&s.main&&Math.floor(prev)!==Math.floor(t))s.main.textContent=waterIds.includes(s.id)&&t<3?String(3-Math.floor(t)):s.id==='space'?'LAND':'Playing · '+Math.ceil(duration-t)+'s'
 if(t>=duration)finishRound(s)
}
function drawBar(){
 let s=activeGame;if(!s)return
 bar.replaceChildren();add(bar,'strong',s.title+' · '+s.players.length+'/'+s.cap)
 const btn=(t,f)=>actionButton(bar,t,f)
 function dropdown(title,arr,value,fn){let e=add(bar,'select');e.setAttribute('aria-label',title);arr.forEach((t,i)=>e.add(new Option(t,i)));e.value=value;e.onchange=()=>fn(+e.value);return e}
 if(s.players.length){
 if(!s.players.includes(s.selected))s.selected=s.players[0]
 dropdown('Participant',s.players.map(a=>a.name),s.players.indexOf(s.selected),i=>{s.selected=s.players[i];aim(s);drawBar()})
 }
 if(s.players.length<s.cap&&!lockedRound(s))btn('+ Players',()=>choosePlayer(s))
 s.main=btn(s.running?(s.id==='space'?'LAND':'Playing…'):calls[s.id],()=>s.running?finishRound(s):startRound(s))
 s.main.disabled=s.running&&s.id!=='space';s.main.className='startPlay'
 let views=['Follow','Overview','Rider View'];dropdown('Camera',views,Math.max(0,views.indexOf(s.view)),i=>{s.view=views[i];aim(s)})
 if(s.id==='run'&&!s.running&&s.players.length>1)btn('Move first',()=>{s.players.splice(s.players.indexOf(s.selected),1);s.players.unshift(s.selected);drawBar()})
 if(s.id==='mega'&&!s.running)dropdown('Seat',['Front','Middle','Rear'],[0,6,14].indexOf(s.seat||0),i=>s.seat=[0,6,14][i])
 if(s.id==='space'||s.id==='disco')dropdown('Movement',s.id==='space'?['Zero Gravity','Moon Gravity','Normal Gravity','Space Dance','Black Hole','Planet Orbit']:['Twist','Shuffle','Wave'],s.mode,i=>{if(!s.running&&s.players.length)startRound(s);s.mode=i;s.changed=s.t;for(let a of s.players)a.play.origin=a.root.position.clone();drawBar()})
 if(s.id==='ufo'){
 btn(s.inside?'Exterior':'Interior',()=>{s.inside=!s.inside;drawBar();render(0)})
 btn('Alien '+(s.alien?'✓':''),()=>{s.alien=!s.alien;drawBar();render(0)})
 btn(s.destination?'Return to ground':'To Zero Gravity',()=>{s.destination=!s.destination;drawBar()})}
 if(s.id==='space')btn('Catch a prop',()=>{if(s.selected&&s.props){let m=s.props[s.selected.play.slot%s.props.length];m.userData.fly=s.selected;m.userData.until=s.t+3}})
 if(s.id==='disco')btn('Lights',()=>{s.theme=(s.theme+1)%3;render(0)})
 if(s.id==='mystery'&&s.selected)btn('Collection',()=>window.mysteryShelf(s.selected))
 if(['claw','mystery'].includes(s.id)&&!s.running)for(let [txt,x,z] of [['←',-1,0],['→',1,0],['↑',0,-1],['↓',0,1]]){
 if(z&&s.id==='claw')continue
 btn(txt,()=>{s.col=limit((s.col||0)+x,2);s.row=limit((s.row||0)+z,1);s.hookX=limit((s.hookX||0)+x,4);render(0)})}
 if(s.players.length){btn('Exit',()=>{exitGame(s.selected);render(0)});btn('Exit all',()=>{for(let a of [...s.players])releaseGame(a);lens=null;render(0)})}
 btn(sound?'Mute':'Sound',()=>{audioToggle();drawBar()});btn('×',()=>{activeGame=null;lens=null;bar.hidden=true})
}

const mediaWorld=matchMedia('(max-width: 780px), (max-width: 990px) and (max-height: 550px)')
let displayChoice=localStorage.getItem('odd.layout')||'Auto Detect'
function displaySettings(p){
 let v=add(p,'input');v.type='range';v.min=0;v.max=100;v.value=volume*100;v.setAttribute('aria-label','Volume');v.oninput=()=>volume=v.value/100
 add(p,'h3','Display')
 for(let t of ['Auto Detect','Desktop Mode','Mobile Mode'])actionButton(p,(t===displayChoice?'✓ ':'')+t,()=>{displayChoice=t;localStorage.setItem('odd.layout',t);dialog.close();adaptWorld()}).className='chip'
}
function adaptWorld(){
 let mobile=displayChoice==='Mobile Mode'||displayChoice==='Auto Detect'&&mediaWorld.matches
 document.body.classList.toggle('mobileWorld',mobile)
 if(mobile&&!activeGame)zoom=68/23
 layout()
}
function ownCharacter(follow){
 let a=people.find(a=>club.uid(a)===club.current())
 if(!a)return $('mine').click()
 let p=a.root.position
 stopCamera();targetPerson=a;travel(p.x,-.6*p.z+.8*p.y+1.4,18);if(follow){flight++;tracking=a;zoom=68/18;trackCamera(1);render(0)}
}
function destinations(){
 openPanel();add(content,'h2','Explore');actionButton(content,'Reset to Office',()=>{dialog.close();$('reset').click();$('office').scrollIntoView()}).className='chip'
 for(let b of stage.querySelectorAll('.districts button'))actionButton(content,b.textContent,()=>{dialog.close();b.click();if(b.dataset.zone!=null){$('office').scrollIntoView();}}).className='chip'
 add(content,'h3','Play together')
 for(let id of Object.keys(rideLabels))actionButton(content,rideLabels[id],()=>{dialog.close();pickRide(id)}).className='chip'
 for(let s of Object.values(games))actionButton(content,s.title,()=>{dialog.close();$('office').scrollIntoView();showGame(s.id,true)}).className='chip'
}
let dock=add(stage,'div','','worldDock'),quick=add(stage,'div','','worldQuick')
stage.prepend(quick)
for(let [txt,fn] of [['World',destinations],['Profile',()=>$('mine').click()],['Backpack',()=>club.backpack()],['Chat',()=>$('mail').click()],['Feed',()=>$('feedBtn').click()]])actionButton(dock,txt,fn)
function resetMobile(){
 stopCamera();clearPick();zoom=68/23;move()
}
for(let [txt,fn] of [['Reset',resetMobile],['Find Myself',()=>ownCharacter(false)],['Follow Me',()=>ownCharacter(true)],['Find',()=>$('find').click()],['Options',()=>$('settings').click()]])actionButton(quick,txt,fn)
mediaWorld.onchange=adaptWorld
adaptWorld()


// A browser can suppress the next synthetic click after a pinch. Dispatch a single tap instead.
for(let surface of [bar,dock,quick]){
 let start
 surface.addEventListener('touchstart',e=>{let t=e.touches[0];start=e.touches.length===1&&e.target.closest('button')?{x:t.clientX,y:t.clientY,b:e.target.closest('button')}:null},{passive:true})
 surface.addEventListener('touchend',e=>{let t=e.changedTouches[0],p=start;start=null
 if(!p||e.touches.length||Math.hypot(p.x-t.clientX,p.y-t.clientY)>9||!p.b.isConnected)return
 e.preventDefault();p.b.click()
 },{passive:false})
}
function rideBar(kind){
 activeGame=null;bar.hidden=false;bar.replaceChildren()
 let riders=people.filter(a=>a.boarded&&a.action===kind)
 add(bar,'strong',rideLabels[kind])
 let select=add(bar,'select');select.setAttribute('aria-label','Participant')
 for(let a of riders)select.add(new Option(a.name,a.i))
 actionButton(bar,'+ Players',()=>pickRide(kind))
 function leave(a){release(a);a.action='idle';a.leaving=false;a.wait=18;a.root.position.set(a.cell.x,.12,a.cell.z);pose(a,1);render(0)}
 if(riders.length){
 actionButton(bar,'Exit',()=>{leave(people[+select.value]);rideBar(kind)})
 actionButton(bar,'Exit all',()=>{riders.forEach(leave);bar.hidden=true})}
 actionButton(bar,'×',()=>bar.hidden=true)
}
