const calls={run:'LET’S WALK!',fans:'CHEER!',disco:'DANCE!',king:'WAVE!',mystery:'GRAB!',claw:'GRAB!',keys:'PLAY!',cake:'CELEBRATE!',sumo:'BATTLE!',bounce:'JUMP!',space:'GRAVITY OFF!',mega:'ALL ABOARD!',ufo:'ABDUCT!',cannon:'FIRE!',racer:'LET’S SLIDE!',spiral:'LET’S SLIDE!',raft:'LET’S SLIDE!'}
let volume=.65,lens=null
function showGame(id,center=false){
 buildWest();let s=games[id];if(activeGame!==s)lens=null;activeGame=s;bar.hidden=false
 if(s.running&&center)aim(s);else if(center){if(document.body.classList.contains('mobileWorld'))travel(s.x,2-s.z*.6,23);else overview(s)}
 drawBar()
}
function overview(s){travel(s.x,(s.id==="mega"?6:3)-s.z*.6,Math.max(s.w*2.18,aspect*(s.d*1.32+10)),true)}
window.focusPlayerGame=a=>{if(a.play){let s=games[a.play.id];s.selected=a;showGame(s.id)}}
window.changeZone=id=>{lens=null;activeGame=null;bar.hidden=true;if(id>=5&&id!==12)buildWest()}
window.unhookRide=()=>lens=null
function aim(s){stopCamera();if(s.view==='Overview')overview(s);else lens=s}
window.rideLens=dt=>{
 if(!lens?.selected?.play||!dt)return
 let p=lens.selected.root.position,k=reduced?1:1-Math.exp(-dt*5)
 cx+=(p.x-cx)*k;cy+=(-.6*p.z+.8*p.y+1-cy)*k
 zoom+=(68/Math.max(lens.view==='Rider View'?11:19,aspect*(lens.view==='Rider View'?8:13))-zoom)*k;move(false)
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
 openPanel();add(content,'h2','Explore')
 for(const stop of quickCountries)actionButton(content,stop[0],()=>{dialog.close();$('office').scrollIntoView();visitCountry(stop)}).className='chip'
 add(content,'h3','Map views')
 actionButton(content,'Reset to Office',()=>{dialog.close();$('reset').click();$('office').scrollIntoView()}).className='chip'
 for(let b of stage.querySelectorAll('.districts button'))actionButton(content,b.textContent,()=>{dialog.close();b.click();if(b.dataset.zone!=null){$('office').scrollIntoView();}}).className='chip'
 add(content,'h3','Little Japan')
 for(const [id,[title,,x,z]] of Object.entries(jpSites))actionButton(content,title,()=>{dialog.close();$('office').scrollIntoView();travel(x,1-z*.6,27,true)}).className='chip'
 for(let [name,x,z] of stops.filter(([,x])=>typeof x==="number").slice(-9))actionButton(content,name,()=>{dialog.close();let a=mineActor();if(a)sendTo(a,{dest:{x,z}});else travel(x,-z*.6,52)}).className='chip'
 actionButton(content,'Shops',shopMenu).className='chip';add(content,'h3','Play together')
 for(let id of Object.keys(rideLabels))actionButton(content,rideLabels[id],()=>{dialog.close();pickRide(id)}).className='chip'
 for(let s of Object.values(games))actionButton(content,s.title,()=>{dialog.close();$('office').scrollIntoView();directRide(s.id)}).className='chip'
}
let dock=add(stage,'div','','worldDock'),quick=add(stage,'div','','worldQuick')
stage.prepend(quick)
for(let [txt,fn] of [['World',destinations],['Profile',()=>$('mine').click()],['Backpack',()=>club.backpack()],['Chat',()=>$('mail').click()],['Feed',()=>$('feedBtn').click()]])actionButton(dock,txt,fn)
function resetMobile(){
 stopCamera();clearPick();zoom=68/23;move()
}
for(let [txt,fn] of [['Reset',resetMobile],['Shops',shopMenu],['Follow Me',()=>ownCharacter(true)],['Find',()=>$('find').click()],['Options',()=>$('settings').click()]])actionButton(quick,txt,fn)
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
