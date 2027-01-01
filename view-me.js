{
const lens=new T.OrthographicCamera(-5,5,5,-5,.1,110)
const hud=add(view,'div','','orbitHUD'),pad=add(hud,'div','','orbitPad'),nav=add(hud,'div','','orbitNav')
hud.hidden=true
const pointers=new Map(),center=new T.Vector3(),axis=new T.Vector3(),dir=new T.Vector3(),sphere=new T.Sphere()
let faceMode=false,tap=null,start=null,actor=null,yaw=0,pitch=.24,mag=1,spin=false,last=0,fadeAt=0
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),faded=new Set(),glass=new Map()
function fade(a,unit){
 faded.clear()
 scene.updateMatrixWorld()
 function visit(o){
  if(!o.visible||o===window.duoFocus?.host||o===a.root||o===a.familiar||o===a.twinFamiliar)return
  if(o.isMesh&&o.material?.isMaterial&&!o.material.transparent){
   if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
   sphere.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld)
   const v=sphere.center.sub(center),r=sphere.radius,d=v.dot(axis)
   if(d>(window.duoFocus ? .04 : .24)*unit&&d<unit*3.6+r&&v.lengthSq()-d*d<(r+unit*.83)**2)faded.add(o)
  }
  for(const child of o.children)visit(child)
 }
 visit(scene)
 for(const other of people){if(other===a||!other.root.visible)continue;const v=other.body.getWorldPosition(new T.Vector3()).sub(center);v.y+=other.body.scale.x;const d=v.dot(axis);if(d>-.25*unit&&v.lengthSq()-d*d<(1.21*unit)**2)other.root.traverseVisible(o=>{if(o.isMesh&&!o.material?.transparent)faded.add(o)})}
}
let free=false
function heading(){
 if(!actor)return 0
 actor.body.getWorldDirection(dir)
 return Math.atan2(dir.x,dir.z)
}
function unlock(){
 if(!free){yaw+=heading();free=true}
}
function clearGesture(){pointers.clear();start=null;tap=null}
pad.addEventListener('lostpointercapture',e=>{if(pointers.delete(e.pointerId)){tap=null;start=null}})
window.addEventListener('blur',clearGesture)
document.addEventListener('visibilitychange',clearGesture)
function update(){
 spinBtn.textContent=spin?'Stop':'360°'
 spinBtn.setAttribute('aria-pressed',String(spin))
 for(const b of nav.querySelectorAll('[data-angle]'))b.setAttribute('aria-pressed',String(!free&&!spin&&Math.cos(yaw-Number(b.dataset.angle))>.999))
 if(paused&&actor)render(0)
}
function leave(){
 if(!actor)return
 actor=null;clearGesture();hud.hidden=true;view.classList.remove('inOrbit')
 faded.clear();for(const m of glass.values())m.dispose();glass.clear()
 prevLabel=-200
}
window.viewSelf=()=>{
 if(actor&&!hud.hidden)return
 const a=mineActor()
 if(!a)return club.toast('Open your personal link to use View Me.')
 resetMapPointers();faceMode=false;faceBtn.textContent="Face";actor=a;free=false;yaw=0;pitch=.24;mag=1;spin=false;last=performance.now();fadeAt=0
 hud.hidden=false;view.classList.add('inOrbit');window.deferLetter?.();update()
 if(!paused)render(0)
}
actionButton(hud,'Reset · Exit',()=>{leave();render(0)}).className='orbitExit'
for(const [name,angle] of [['Front',0],['Left',Math.PI/2],['Back',Math.PI],['Right',-Math.PI/2]]){
 const b=actionButton(nav,name,()=>{spin=false;free=false;yaw=angle;pitch=.24;fadeAt=0;update()});b.dataset.angle=angle
}
const spinBtn=actionButton(nav,'360°',()=>{unlock();spin=!spin;last=performance.now();if(spin&&paused)$('pause').click();update()})
function zoomBy(k){mag=clamp(mag*k,.36,3.5);update()}
for(const [label,k] of [['−',.8],['+',1.25]])actionButton(nav,label,()=>zoomBy(k)).setAttribute('aria-label',k>1?'View closer':'View wider')
const faceBtn=actionButton(hud,'Face',()=>{faceMode=!faceMode;faceBtn.textContent=faceMode?'Full body':'Face';mag=1;pitch=.16;fadeAt=0;update()})
faceBtn.className='orbitFace'
add(hud,'div','Drag to rotate · Tap to walk','orbitNote')
function walkAt(e){
 if(!actor||actor!==mineActor())return
 if(actor.liveRoom||actor.play)return club.toast('Leave your activity before walking')
 const rect=pad.getBoundingClientRect(),p=new T.Vector3((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2,0).unproject(lens)
 const origin=actor.root.position
 p.addScaledVector(axis,(origin.y-p.y)/axis.y)
 // Keep near-horizontal taps within the visible neighbourhood.
 const range=Math.hypot(p.x-origin.x,p.z-origin.z)
 if(range>14)p.lerp(origin,1-14/range)
 const cell=walkTargets(p)[0]
 if(!cell||Math.hypot(p.x-cell.x,p.z-cell.z)>5)return club.toast('Choose an open path')
 if(paused)$('pause').click()
 queueWalk(actor,{x:cell.x,z:cell.z})
}
let pressed=null,lastTouch=null
for(const ev of ['pointerdown','pointermove','pointerup','pointercancel','dblclick','click','contextmenu','wheel']){
 view.addEventListener(ev,e=>{
  if(!actor||!hud.contains(e.target))return
  e.stopImmediatePropagation()
  const b=e.target.closest('button')
  if(b){
   if(ev==='pointerdown'&&e.pointerType==='touch'&&e.isPrimary){pressed={b,x:e.clientX,y:e.clientY};return}
   if(ev==='pointercancel')pressed=null
   if(ev==='pointerup'&&e.pointerType==='touch'&&pressed?.b===b){
    const ok=Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<18
    pressed=null;lastTouch={b,at:performance.now()}
    if(ok)b.onclick?.(e)
   }
   if(ev==='click'&&(!e.detail||lastTouch?.b!==b||performance.now()-lastTouch.at>650))b.onclick?.(e)
   return
  }
  e.preventDefault()
  if(ev==='wheel'){zoomBy(Math.exp(-e.deltaY*.0015));return}
  if(ev==='pointerdown'){if(pointers.size>=2)return;try{pad.setPointerCapture(e.pointerId)}catch{};pointers.set(e.pointerId,e);start=pointers.size===1?e:null;if(!start)tap=null;return}
  const old=pointers.get(e.pointerId)
  if(!old)return
  if(ev==='pointerup'||ev==='pointercancel'){if(start&&ev==='pointerup'&&e.button===0&&e.timeStamp-start.timeStamp<750){
    if(repeatGroundTap(tap,e))tap=null
    else{tap=e;walkAt(e)}
   }
   start=null;pointers.delete(e.pointerId);return}
  if(ev!=='pointermove')return
  if(start&&Math.hypot(start.clientX-e.clientX,start.clientY-e.clientY)<(e.pointerType==="touch"?11:5))return
  if(!e.buttons&&e.pointerType==='mouse'){clearGesture();return}
  start=null;tap=null
  unlock();spin=false
  const other=[...pointers.values()].find(p=>p!==old)
  if(other){
   const angle=p=>Math.atan2(p.clientY-other.clientY,p.clientX-other.clientX)
   const distance=p=>Math.max(5,Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY))
   const turn=angle(e)-angle(old)
   if(Math.min(distance(e),distance(old))>16){
    yaw+=Math.atan2(Math.sin(turn),Math.cos(turn))
    mag=clamp(mag*distance(e)/distance(old),.36,3.5)
   }
  }else{
   yaw-=(e.clientX-old.clientX)*.013
   pitch=clamp(pitch+(e.clientY-old.clientY)*.009,.045,1.46)
  }
  yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw));pointers.set(e.pointerId,e);update()
 },{capture:true,passive:false})
}
document.addEventListener('keydown',e=>{
 if(!actor||dialog.open)return
 if(e.key==='Escape'){leave();render(0);return}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 unlock();spin=false
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?.13:-.13
 else pitch=clamp(pitch+(e.key==='ArrowUp'?.08:-.08),.045,1.46)
 update()
},true)
for(const id of ['fit','go','quickRegions','plus','minus','findMeNow'])$(id)?.addEventListener(id==='go'||id==='quickRegions'?'change':'click',leave,true)
stage.addEventListener('click',e=>{if(actor&&!view.contains(e.target)&&e.target.closest('button:not(#full):not(#pause)'))leave()},true)
window.orbitDraw=()=>{
 const dance=window.duoFocus,a=dance?.player||actor
 if(!a||a!==mineActor()){leave();renderer.render(scene,camera);return}
 const now=performance.now()
 if(spin&&!paused)yaw+=Math.min(.1,(now-last)/1000)*.64
 last=now
 const unit=Math.max(.5,a.body.scale.x*(a.niuHeight||1)),h=unit*(a.monkeyHat||a.body.userData.rabbit?3.95:2.52)
 a.body.getWorldPosition(center);center.y+=faceMode?unit*1.57:h*.47
 const angle=dance?.angle??(free?yaw:yaw+heading())
 const width=dance?Math.max(12,aspect*13):(faceMode?unit*Math.max(1.95,1.7*aspect):Math.max(h*aspect*1.52,h*1.4,7.5))/mag,height=width/aspect
 if(dance)center.copy(dance.center)
 const tilt=dance?.tilt??pitch
 axis.set(Math.sin(angle)*Math.cos(tilt),Math.sin(tilt),Math.cos(angle)*Math.cos(tilt))
 center.y-=height*.045
 lens.position.copy(center).addScaledVector(axis,40)
 lens.lookAt(center);Object.assign(lens,{left:-width/2,right:width/2,top:height/2,bottom:-height/2,near:Math.max(.1,40-3.6*unit)})
 lens.updateProjectionMatrix();lens.updateMatrixWorld()
 if(now>=fadeAt){fade(a,unit);fadeAt=now+180}
 const saved=[]
 for(const o of faded){
  const m=o.material
  if(!m?.isMaterial)continue
  if(!glass.has(m)){const mat=m.clone();mat.transparent=true;mat.opacity=.14;mat.depthWrite=false;glass.set(m,mat)}
  saved.push([o,m]);o.material=glass.get(m)
 }
 try{renderer.render(scene,lens)}finally{for(const [o,m] of saved)o.material=m}
}
}
