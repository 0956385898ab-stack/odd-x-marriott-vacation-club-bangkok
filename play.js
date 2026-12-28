// Local simulation only. A character keeps its return cell reserved while participating.
let activeGame=null,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,audioCtx,sound=false,photo=false,quality=innerWidth<750?'Medium':'High',clockPlay=0
const bar=$('arcade'),clamp01=n=>Math.max(0,Math.min(1,n)),ease=n=>clamp01(n)**2*(3-2*clamp01(n))
const inFrame=s=>s.x+s.w>camera.left&&s.x-s.w<camera.right&&-.6*(s.z+s.d)-1<camera.top&&-.6*(s.z-s.d)+8>camera.bottom
window.loadZones=(x,w)=>{if(x-w/2< -103)buildWest()}
function note(n=440,d=.12){
 if(!sound||!audioCtx||document.hidden||!visible)return
 let o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime
 o.type='sine';o.frequency.value=n;g.gain.setValueAtTime(.047,t);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(t+d)
}
function audioToggle(){
 sound=!sound;if(sound){audioCtx??=new AudioContext();audioCtx.resume();note()}else audioCtx?.suspend()
}
function actionButton(p,label,fn){let b=add(p,'button',label);b.onclick=fn;return b}
function performanceLevel(q){
 quality=q;window.detailRatio={High:1.65,Medium:1.1,Low:.78}[q];window.frameMS={High:33,Medium:50,Low:67}[q];layout()
}
$('settings').onclick=()=>{
 openPanel();add(content,'h2','Play settings')
 for(let q of ['High','Medium','Low'])actionButton(content,q,()=>{performanceLevel(q);dialog.close()},'chip').className='chip'
 actionButton(content,'Sound · '+(sound?'On':'Off'),()=>{audioToggle();dialog.close()}).className='chip'
 actionButton(content,'Reduce motion · '+(reduced?'On':'Off'),()=>{reduced=!reduced;dialog.close()}).className='chip'
}
function normalPose(a){
 a.body.rotation.set(0,0,0);a.body.scale.setScalar(a.profile.manager?1.78:1.5)
 for(let limb of [...a.legs,...a.arms])limb.rotation.set(0,0,0)
 a.poseY=0;a.body.position.set(0,0,0)
}
function releaseGame(a){
 if(!a.play)return
 let p=a.play,s=games[p.id];if(p.id==='run'&&s.players.indexOf(a)<Math.floor(s.t/8))s.t=Math.max(0,s.t-8);s.players=s.players.filter(b=>b!==a)
 if(p.id!=='space'&&s.x<-170){let next=cells.filter(c=>c.x< -168&&!c.owner).sort((l,r)=>Math.abs(l.x-s.x)-Math.abs(r.x-s.x))[0];if(next){a.cell.owner=null;a.cell=next;next.owner=a}}
 p.heart?.remove();p.props.removeFromParent();a.play=null;normalPose(a);a.action='idle';a.wait=22
 a.root.position.set(a.cell.x,deckY(a.cell.x,a.cell.z),a.cell.z)
 if(!s.players.length){s.running=false;s.t=0;s.selected=null}
 if(s.holding===a){s.holding=null;s.grabTime=null}
 if(activeGame===s)drawBar()
}
window.releasePlay=releaseGame
function exitGame(a){
 if(!a?.play)return
 a.play.from=a.root.position.clone();a.play.phase='Exiting';a.play.transition=0
 if(paused||reduced||!inFrame(games[a.play.id]))releaseGame(a)
}
function joinGame(a,id){
 buildWest()
 let s=games[id]
 if(a.play?.id===id){showGame(id);return}
 if(s.players.length>=s.cap){if(s.cap===1)releaseGame(s.players[0]);else{say('All places taken · Exit a player first');return}}
 releaseGame(a);release(a);if(a.next){a.next.owner=null;a.next=null}
 Object.assign(a,{manual:null,next:null,path:[],goal:null,leaving:false,action:'idle',wait:30})
 a.icon.textContent='';normalPose(a)
 let p=a.play={id,phase:'Entering',transition:0,props:group(a.root,0,0,0),from:a.root.position.clone(),velocity:new T.Vector3(),delay:s.t,rot:0}
 if(Math.abs(p.from.x-s.x)>s.w+6||Math.abs(p.from.z-s.z)>s.d+6)p.from.set(s.x,.2,s.z+Math.min(8,s.d))
 if(id==='sumo'){let suit=orb(p.props,0,1.18,0,1.36,0xeeb881);suit.scale.y=.89;hoop(p.props,0,.85,0,1.27,.19,s.players.length?red:navy).rotation.x=1.57}
 if(id==='pillow')p.pillow=box(p.props,0,0,0,1.86,1.08,.71,cream,.33)
 if(id==='splash'){p.splat=group(p.props,0,1.3,.45);for(let j=0;j<6;j++)orb(p.splat,Math.sin(j*3)*.35,.4*Math.cos(j),0,.21,playPalette[j])}
 if(id==='cannon'){
 p.chute=group(p.props,0,5,0)
 for(let j=-3;j<=3;j++){let a=j*.38;box(p.chute,Math.sin(a)*2,Math.cos(a)*2,0,.92,.49,2.2,playPalette[j+3]||red).rotation.z=-a}
 for(let k of [-1,1])beam(p.chute,V(k*2,.85,0),V(k*.48,-3,0),.057,cream)
 }
 if(id==='fans')p.heart=add(world,'span','♥','heart')
 if(!s.players.length){s.t=0;s.changed=0;s.blown=undefined;s.turn=0;s.mode=0;s.grabTime=null;s.hookX=0;s.caught=null}
 s.players.push(a);s.selected=a
 if(!['run','wash','claw','cannon'].includes(id))s.running=!paused
 chosen=null;lastPerson=null;view.classList.remove('choosing');stopCamera()
 showGame(id,!inFrame(s));note(530);say(a.name+' · '+s.title);render(0)
}
window.joinPlay=joinGame
function choosePlayer(s){
 openPanel();add(content,'small',s.title);add(content,'h2','Choose a colleague')
 let q=add(content,'input');q.placeholder='Search by name';let list=add(content,'div');list.id='results'
 q.oninput=()=>{list.replaceChildren();for(let a of people.filter(a=>a.play?.id!==s.id&&a.name.toLowerCase().includes(q.value.toLowerCase())))actionButton(list,a.name,()=>{dialog.close();joinGame(a,s.id)})};q.oninput();q.focus()
}
function begin(s,restart=false){
 if(!s.players.length)return choosePlayer(s)
 if(restart){s.t=0;s.changed=0;s.blown=undefined;s.turn=0;s.grabTime=null;s.holding=null;s.mode=0;s.hookX=0;for(let a of s.players){a.play.drift=null;a.play.origin=null;a.play.delay=0;a.play.rot=0;a.play.velocity.set(0,0,0)}}
 if(paused)$('pause').click()
 s.running=true;note(680);drawBar()
}
function showGame(id,center=false){
 buildWest();let s=activeGame=games[id];bar.hidden=false
 if(center||innerWidth<760&&s.players.length)travel(s.x,-.6*s.z+2,id==='space'?63:36)
 drawBar();if(!s.players.length)choosePlayer(s)
}
function mode(s,labels){
 let el=add(bar,'select');el.setAttribute('aria-label',s.title+' mode')
 labels.forEach((t,i)=>el.add(new Option(t,i)));el.value=s.mode
 el.onchange=()=>{s.mode=+el.value;s.changed=s.t;begin(s);if(s.id==='space')for(let a of s.players){a.play.origin=a.root.position.clone();a.play.velocity.set(0,0,0)}}
}
window.focusPlayerGame=a=>{if(a.play){let s=games[a.play.id];s.selected=a;showGame(s.id)}}
function drawBar(){
 let s=activeGame;if(!s)return
 bar.replaceChildren();bar.scrollLeft=0;add(bar,'strong',s.title)
 const btn=(label,fn)=>actionButton(bar,label,fn)
 if(s.players.length){
 let pick=add(bar,'select');pick.setAttribute('aria-label','Participant')
 for(let a of s.players)pick.add(new Option(a.name,a.i))
 if(!s.players.includes(s.selected))s.selected=s.players[0]
 pick.value=s.selected.i;pick.onchange=()=>{s.selected=people[+pick.value];drawBar()}
 if(s.id==='doll')add(bar,'small',Object.values(club.wardrobe(club.uid(s.selected))).filter(Boolean).map(i=>i.name).join(' · ')||'Original outfit')
 }
 btn('Focus',()=>travel(s.x,-.6*s.z+2,s.id==='space'?57:s.id==='run'?43:24))
 btn('+ Add',()=>choosePlayer(s))
 if(s.id==='space')mode(s,['Zero Gravity','Moon Gravity','Normal Gravity','Space Dance','Black Hole','Planet Orbit'])
 if(s.id==='noodle')mode(s,['Swim','Fish cake','Chopsticks'])
 if(s.id==='disco')mode(s,['Twist','Shuffle','Wave'])
 if(['doll','disco'].includes(s.id))btn('Palette',()=>{s.theme=(s.theme+1)%3;if(s.panel)s.panel.material=mats[[berry,aquaLight,butter][s.theme]]||new T.MeshStandardMaterial({color:[berry,aquaLight,butter][s.theme]});render(0)})
 if(s.id==='claw'){
 for(let k of [-1,1])btn(k<0?'←':'→',()=>{if(s.grabTime==null){s.hookX=limit((s.hookX||0)+k,4);render(0)}})
 btn('Grab',()=>{if(s.grabTime!=null)return;begin(s);s.grabTime=s.t;s.holding=null;s.hookStart=s.hookX||0})
 }
 if(s.id==='cake')btn('Blow candles',()=>{begin(s);s.blown=s.t;burst(s,0,6,0,38);note(890)})
 if(s.id==='fans'||s.id==='run')btn('♥ Cheer',()=>{burst(s,0,4,1,21);note(960)})
 btn(s.running?'Stop':s.id==='cannon'?'Launch':s.id==='run'?'Walk the Runway':'Start',()=>{if(s.running){s.running=false;drawBar()}else begin(s)}).className='startPlay'
 btn('Restart',()=>begin(s,true));btn('Exit',()=>{exitGame(s.selected);render(0)}).className='exitPlay'
 btn('Photo',()=>togglePhoto(s));btn(sound?'Mute':'Sound',()=>{audioToggle();drawBar()})
 btn('×',()=>{activeGame=null;bar.hidden=true}).className='closePlay'
}
function togglePhoto(s){
 photo=!photo;stage.classList.toggle('photo',photo)
 if(photo){
 const strip=add(stage,'div','','photoStrip');strip.id='cameraTools'
 let angle=0;for(let a of s.players)a.root.visible=true
 for(let k of [-1,1])actionButton(strip,k<0?'↶':'↷',()=>{angle+=k*.35;for(let a of s.players)a.root.rotation.y=angle;render(0)})
 actionButton(strip,'Solo',()=>{if(s.selected){let p=s.selected.root.position;travel(p.x,-p.z*.6+p.y*.8+1.6,14);for(let a of s.players)a.root.visible=a===s.selected}})
 actionButton(strip,'Group',()=>{for(let a of s.players)a.root.visible=true;travel(s.x,-s.z*.6+2,s.id==='space'?60:30)})
 actionButton(strip,'Save PNG',()=>{render(0);let link=document.createElement('a');link.download='ODD-'+s.id+'.png';link.href=renderer.domElement.toDataURL();link.click()})
 actionButton(strip,'Done',()=>togglePhoto(s));layout()
 travel(s.x,-s.z*.6+2,s.id==='space'?60:28)
 }else{$('cameraTools')?.remove();for(let a of people){a.root.visible=true;a.root.rotation.y=0}layout();render(0)}
}
window.changeZone=id=>{if(photo)togglePhoto(activeGame);activeGame=null;bar.hidden=true;if(id>=5)buildWest()}
function hitGame(x,z){
 if(x>-102||!built)return
 return Object.values(games).filter(s=>Math.abs(x-s.x)<=s.w+.5&&z>=s.z-s.d-3&&z<=s.z+s.d).sort((a,b)=>Math.hypot(x-a.x,z-a.z)-Math.hypot(x-b.x,z-b.z))[0]
}
window.dropPlay=(a,x,z,e)=>{if(e.dest)return false;let s=hitGame(x,z);if(s){joinGame(a,s.id);return true}return false}
window.inspectPlay=e=>{let b=world.getBoundingClientRect(),x=camera.left+(e.clientX-b.left)/b.width*(camera.right-camera.left),z=(-.8-camera.top+(e.clientY-b.top)/b.height*(camera.top-camera.bottom))/.6
 let s=hitGame(x,z);if(s)showGame(s.id)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&photo)togglePhoto(activeGame)})

const oldDestination=$('go').onchange
for(let s of Object.values(games))$('go').add(new Option(s.title,'play-'+s.id))
$('go').onchange=e=>{
 if(!e.target.value.startsWith('play-'))return oldDestination(e)
 let id=e.target.value.slice(5);e.target.selectedIndex=0
 if(chosen)joinGame(chosen,id);else showGame(id,true)
}
const localBirthdayKey=()=>people.filter(a=>club.born(club.uid(a))).map(a=>a.name).join(' & ')
const sparks=[]
function burst(s,x,y,z,n,color){
 if(reduced)return
 for(let i=0;i<n/(quality==='High'?1:quality==='Medium'?2:4)&&sparks.length<90;i++){
 let m=box(s.root,x,y,z,.18,.27,.1,color??playPalette[i%6],0)
 sparks.push({m,s,v:V(Math.random()*8-4,3+Math.random()*5,Math.random()*6-3),life:.9})
 }
}
function clawTick(s){
 let u=s.grabTime==null?-1:s.t-s.grabTime
 if(u>=1&&!s.holding&&u<1.6)s.holding=s.players.find((a,i)=>Math.abs(i*2-3-s.hookStart)<.85)
 let q=ease((u-2)/1.2),x=u<0?s.hookX||0:s.hookStart*(1-q)+4*q,z=4*q,y=6.5-2.08*(ease(u)-ease(u-1))+ease(u-1)-3.25*ease(u-3.2)
 s.hook.position.set(x,y,z);s.wire.position.set(x,(8+y)/2,z);s.wire.scale.y=8-y
 if(u>=4.22){let a=s.holding;s.holding=null;s.grabTime=null;if(a){burst(s,4,2,4,18);exitGame(a)}else say('Try lining up the claw above a colleague')}
}
window.animateZone=dt=>{
 clockPlay+=dt;tickTrails(dt)
 if(!built)return
 for(let s of Object.values(games)){
 if(!inFrame(s))continue
 let prev=s.t
 if(s.running)s.t+=dt*(reduced?.55:1)
 for(let f of s.anim)f(s.players.length?s.t:reduced?0:clockPlay)
 if(s.keys)for(let key of s.keys){key.position.y=.81;key.material=mats[cream]}
 if(s.flames&&(s.lastCheck==null||clockPlay-s.lastCheck>10)){s.lastBirthday=localBirthdayKey();s.lastCheck=clockPlay;s.label.textContent=s.lastBirthday?'Happy birthday · '+s.lastBirthday:s.title}
 if(s.flames)for(let f of s.flames)f.visible=!(s.t-s.blown<4)
 if(s.hook)clawTick(s)
 if(s.fish)s.fish.position.set(3*Math.sin(s.t*.55),2.62,3*Math.cos(s.t*.55))
 if(s.running&&['run','disco','space'].includes(s.id)&&Math.floor(prev*2)!==Math.floor(s.t*2))note([220,330,440,277,370,330,494,415][Math.floor(s.t*2)%8],.23)
 if(s.id==='run'&&s.t>=8*s.players.length&&s.running){s.t=0;s.running=false;if(activeGame===s)drawBar()}
 }
 for(let i=sparks.length-1;i>=0;i--){
 let f=sparks[i];if((f.life-=dt)<=0||!inFrame(f.s)){f.m.removeFromParent();sparks.splice(i,1);continue}
 f.v.y-=14*dt;f.m.position.addScaledVector(f.v,dt);f.m.rotation.z+=dt*7
 }
}
window.animatePlayer=(a,dt)=>{
 let p=a.play;if(!p)return
 let s=games[p.id],j=s.players.indexOf(a),b=a.body,pos=a.root.position
 if(p.phase==='Exiting'){
 let u=ease((p.transition+=dt)*2.8)
 pos.copy(p.from);pos.z+=u*2;pos.y+=Math.sin(u*Math.PI);p.size=1-u
 if(u>=1)releaseGame(a);return
 }
 if(p.heart&&!inFrame(s))p.heart.hidden=true;if(!inFrame(s)&&p.phase!=='Entering')return
 let t=s.t,v=t+j*1.47,k=j%2?1:-1,n=s.players.length,x=0,y=0,z=0,X=0,Y=0,Z=0,legs=0,hands=.15,side=0
 const {sin,cos,abs,PI}=Math
 p.size=1
 switch(s.id){
 case 'run':{
 let u=t-8*j;y=.82;z=-7;x=k*3.12;z+=Math.floor(j/2)*3.2
 if(u>=0&&u<8){let blend=ease(u/.48)-ease((u-7.52)/.48);x=x*(1-blend)+.24*sin(u*5);z=z*(1-blend)+blend*(-7+14*(ease(u/3)-ease((u-5)/3)));let posing=u>3&&u<5
 Y=PI*2*ease((u-3)/1.6)+PI*ease((u-4.7)/.45)-PI*ease((u-7.5)/.5)
 Z=posing?.21*sin(u*4):.09*sin(u*6);legs=posing?.18:.57*sin(u*9);hands=posing?1.28:.22;y+=.1*abs(sin(u*9))}
 break}
 case 'fans':z=j*3-6;y=1.14;Y=1.2;legs=1.35;hands=1.3;side=.42*sin(8*v)
 p.heart.hidden=sin(v*2)<.1;place(p.heart,s.x,5+sin(v*2),s.z+z);break
 case 'king':y=1.8;legs=1.32;z=.45;hands=.6;side=.52*sin(t*4);break
 case 'doll':y=1.36;Y=.35*sin(t);Z=.09;hands=.44;side=.32;break
 case 'disco':x=(j%5-(Math.min(n,5)-1)/2)*5;y=.55+.52*abs(sin(v*4));z=Math.floor(j/5)*4-2;Z=.27*sin(v*4);Y=s.mode===0?sin(v*3):.35;hands=1.7+sin(v*3);legs=.6*sin(v*5);if(s.mode===1)x+=sin(v*3);if(s.mode===2)side=sin(v*4);break
 case 'noodle':
 x=3.5*sin(v*.83);z=3.5*cos(v*.83);y=1.76+.18*sin(v*3);X=.78;hands=sin(v*4);legs=.53*sin(v*4)
 if(s.mode===1){x=s.fish.position.x+(j%3-1)*1.12;z=s.fish.position.z+Math.floor(j/3);y=2.75;X=0;legs=1.32}
 if(s.mode===2){let q=(1-cos(v*.95))*.5;x=-1+4*q+k*.45;y=2.4+5.6*q;z=-.5-2*q;X=-.22;hands=2+sin(v*4)}break
 case 'wash':{let q=j*PI*2/n-2*t;x=1.93*cos(q);y=3.38+1.93*sin(q);z=1;Z=q+PI*.5;hands=1.8
 if(s.running&&dt&&Math.floor(t*5)!==Math.floor((t-dt)*5))burst(s,x,y,1.4,3,0xb6ecff);if(t>7){exitGame(a);return}break}
 case 'claw':x=j*2-3;y=1.4;if(a===s.holding){x=s.hook.position.x;y=s.hook.position.y-3;z=s.hook.position.z;Z=.13*sin(t*6)}break
 case 'cake':{let q=(t*.48+j)%4;let h=1-cos(q*PI/2)
 y=2+1.63*h+abs(sin(q*PI))*.56;x=(4.8-h*1.63)*sin(v);z=(4.8-h*1.63)*cos(v);legs=.3*sin(t*6);hands=1;break}
 case 'keys':{let q=t*1.75+j*2,i=Math.floor(q)%12,f=q%1,o=s.keys[i],l=s.keys[(i+1)%12]
 x=o.position.x+(l.position.x-o.position.x)*ease(f);z=o.position.z+(l.position.z-o.position.z)*ease(f);y=1.04+2.24*sin(f*PI)
 if(f<.24){o.position.y=.62;o.material=mats[playPalette[i%6]]||mats[berry];if(p.key!==i){note(260*2**(i/12));p.key=i}}hands=1;break}
 case 'cannon':{let q=clamp01(t/5);x=-2+5*ease(q);y=2.7+9*sin(q*PI)-2.2*q;z=2-4*q;Z=q<.5?-2*PI*ease(q*2):.12*sin(t*5);p.chute.visible=q>.5&&q<.99;hands=2.3
 if(s.running&&q<.58&&dt)burst(s,x,y,z,2,playPalette[Math.floor(t*12)%6])
 if(q===1){exitGame(a);return}break}
 case 'pillow':x=k*(1.45+.65*cos(t*4));y=1.4+.3*abs(sin(v*4));z=j<2?-1.6:1.6;Y=-k*1.25+.5*sin(v*5);hands=1.4;Z=.32*sin(v*5);Y+=PI*2*ease((t%4-2.4)/.82)
 p.pillow.position.set(-k*(1.12+.8*sin(v*4)),2+.68*cos(v*4),.3);p.pillow.rotation.z=v*4
 if(dt&&n>1&&s.running&&abs(sin(t*4))<.18)burst(s,0,2,z,4,cream);break
 case 'bounce':{let q=(v*.65)%1,h=sin(q*PI);x=k*(2+2.8*(1-cos(v*.65*PI))/2);z=j>1?1.8:-2.6;y=1.72+(abs(x)-2)*.46+6*h;X=PI*2*ease((q-.17)/.64);hands=2*h;break}
 case 'sumo':{let q=t%3;x=k*(n===1?2:1.21+2*abs(cos(t*PI/3)));y=1.72;Y=-k*1.47;Z=n<2?0:-k*1.39*(ease((q-1.5)*3)-ease((q-2.1)*2));hands=1.35;if(n>1&&q>1.46&&q<1.55&&s.running&&dt)burst(s,0,3,0,4,butter);break}
 case 'splash':x=3.75*sin(v);z=3*cos(v);y=.5;Y=v+PI;hands=1.62;p.splat.rotation.z=v;p.splat.scale.setScalar(.84+.31*sin(6*v))
 if(dt&&s.running){burst(s,x*.56,2,z*.56,2,playPalette[j]);for(let f of sparks.slice(-2))if(f.s===s)f.v.set(-x*2,1,-z*2)};break
 case 'space':{
 let q=v*.39+j*2.31;x=15*sin(q*.79);z=8*cos(q);y=5+2.6*sin(q);Z=.54*sin(v)+v*.38;X=.33*cos(v);hands=1.24;Y=.48*sin(q)
 if(s.mode===1||s.mode===2){x=(j%6-(Math.min(n,6)-1)/2)*4;z=Math.floor(j/6)*5+5;Z=X=0;y=.45+(s.mode===1?5*abs(sin(v*.89)):0);legs=.28*sin(v*4)}
 if(s.mode===3){hands=1.5+sin(v*4);legs=.8*cos(v*4);Z=v*1.64;X=.44*sin(v*2)}
 if(s.mode===4){let u=(t-(s.changed||0)+j)%7,r=18*(1-ease(u/4));x=-19+r*cos(u*3);z=8+r*.35*sin(u*3);y=3+r*.46*sin(u*3)+r*.36;Z=u*4;p.size=1-ease(u-3)
 if(u>4){p.size=ease(u-4);x=19-20*ease((u-4)/3);z=8;y=3+6*sin((u-4)*PI/3)}}
 if(s.mode===5){let [u,h,w,r]=s.planets[j%3];x=u+(r+3)*cos(v);z=w+(r+3)*sin(v);y=h+1+2*sin(v);Z=v}
 if(p.origin){let u=ease((t-s.changed)/1.1);x=x*u+(p.origin.x-s.x)*(1-u);y=y*u+p.origin.y*(1-u);z=z*u+(p.origin.z-s.z)*(1-u);if(u===1)p.origin=null}
 if(!reduced&&s.running&&dt){let target=V(x,y,z);p.drift??=target.clone();let d=Math.min(dt,.05);p.velocity.addScaledVector(target.sub(p.drift),d*92).multiplyScalar(Math.exp(-14*d));p.drift.addScaledVector(p.velocity,d);if(s.mode!==4){x=p.drift.x;y=p.drift.y;z=p.drift.z}else p.drift.set(x,y,z)}else if(p.drift&&!reduced&&s.mode!==4){x=p.drift.x;y=p.drift.y;z=p.drift.z}
 break}
 }
 let pct=paused||reduced?1:ease((p.transition+=dt)*2)
 p.phase=pct<1?'Entering':s.running?'Playing':'Ready'
 pos.set(s.x+x,y,s.z+z);if(pct<1){pos.lerp(p.from,1-pct);pos.y+=sin(PI*pct)*1.3}
 b.position.y=(b.userData.lift||0)*(a.profile.manager?1.78:1.5);b.rotation.set(reduced?0:X,Y,reduced?0:Z)
 for(let i=0;i<2;i++){let d=i?-1:1;a.legs[i].rotation.x=legs*(s.id==='fans'||s.id==='king'||s.id==='noodle'&&s.mode===1?-1:d);a.arms[i].rotation.x=-hands+d*legs*.36;a.arms[i].rotation.z=d*(.16+side)}
}

// Footprints stay in world coordinates and fade independently of the moving leg.
const prints=[]
function tickTrails(dt){
 if(!dt)return
 for(let i=prints.length-1;i>=0;i--){
 let m=prints[i];m.scale.multiplyScalar(Math.exp(-3.5*dt))
 if(m.scale.x<.09){m.removeFromParent();prints.splice(i,1)}
 }
 if(reduced||quality==='Low'||prints.length>45)return
 for(let a of people){
 let i=a.body.userData.shoe
 if(![9,10,14,17,19].includes(i)||a.hit.hidden||(!a.next&&!(a.play?.id==='run'&&games.run.running)))continue
 let p=a.root.position
 if(a.lastPrint&&a.lastPrint.distanceTo(p)<.39)continue
 a.lastPrint=p.clone()
 for(let k of [-1,1]){
 let c=i===17?playPalette[Math.floor(clockPlay*7)%6]:i===9?butter:aquaLight
 let m=box(scene,p.x+k*.28,p.y+.04,p.z,.21,.042,.34,c,0)
 m.rotation.y=a.body.rotation.y;prints.push(m)
 }
 }
}
