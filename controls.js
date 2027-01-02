const stage=$('stage'),dept=$('dept');
if(!details.some(p=>p.name)){for(let id of ["find","names","dept"])$(id).hidden=true}

let cx=0,cy=-1,zoom=1,aspect=2,tracking=null,following=true,flight=0;
const limit=(v,r)=>Math.max(-Math.max(0,r),Math.min(Math.max(0,r),v));
// Fill the viewport up to the outer streets, then pan across the long axis.
const mapBounds={left:-342,right:270,top:26,bottom:-86.8}
function minimumZoom(){
 const {left,right,top,bottom}=mapBounds
 return 68/Math.min(right-left,(top-bottom)*aspect)
}

let azimuth=Math.PI/4,elevation=.71
function pointOnRoad(u,v){
 const p=new T.Vector3(2*u-1,1-2*v,0).unproject(camera),d=camera.getWorldDirection(new T.Vector3())
 return p.addScaledVector(d,-p.y/d.y)
}
function screenDelta(x,y){
 let c=Math.cos(azimuth),s=Math.sin(azimuth)
 return [x*c+y*s/Math.sin(elevation),y*c/Math.sin(elevation)-x*s]
}
let vista={left:-34,right:34,top:16,bottom:-18}
function move(draw=true){
 zoom=Math.max(minimumZoom(),zoom)

 let w=68/zoom,h=w/aspect;
 const {left,right,top,bottom}=mapBounds
 cx=Math.max(left+w/2,Math.min(right-w/2,cx))
 const lower=bottom-27*Math.min(1,Math.max(0,(cx-52)/17)),south=lower
 cy=Math.max(south+h/2,Math.min(top-h/2,cy))
 const [rx,rz]=screenDelta(w/2,h/2),[lx,lz]=screenDelta(w/2,-h/2)
 const vx=Math.max(Math.abs(rx),Math.abs(lx))+5,vy=.6*Math.max(Math.abs(rz),Math.abs(lz))+7
 Object.assign(vista,{left:cx-vx,right:cx+vx,top:cy+vy,bottom:cy-vy})
 window.loadZones?.(cx,vx*2)
 Object.assign(camera,{left:cx-w/2,right:cx+w/2,top:cy+h/2,bottom:cy-h/2});

 const focusZ=-cy/.6,flat=340*Math.cos(elevation)
 camera.position.set(cx+flat*Math.sin(azimuth),340*Math.sin(elevation),focusZ+flat*Math.cos(azimuth))
 camera.lookAt(cx,0,focusZ);camera.translateX(-cx);camera.translateY(-cy);camera.far=800
 camera.updateMatrixWorld();camera.updateProjectionMatrix();refreshSigns();prevLabel=-200;
 world.style.setProperty('--unit',view.clientWidth/w+'px');world.classList.toggle('far',w>108);
 let id=Math.abs(cx)<59&&cy<-44?12:cx< -170?(cy<-15?(cx< -274?10:8):cx<-274?7:cx<-209?9:11):cx< -102&&cy<-21?6:cy<-19?cx>102?4:2:cx>102?3:cx< -102?5:districtOf(cx);
 for(let b of document.querySelectorAll('[data-zone]'))b.setAttribute('aria-pressed',cx<170&&w<150&&+b.dataset.zone===id);
 if(draw)render(0)
}
function stopCamera(){window.unhookRide?.();flight++;tracking=null}
function travel(x,y,width,exact=false){
 stopCamera();let n=flight,start=performance.now(),X=cx,Y=cy,Z=zoom,end=68/(exact?width:document.body.classList.contains('mobileWorld')?Math.min(width,24):Math.min(width,Math.max(24,aspect*39)));
 function go(t){if(n!==flight)return;let u=Math.min(1,(t-start)/Math.min(1900,500+Math.hypot(x-X,y-Y)*10)),k=paused?1:u*u*(3-2*u);cx=X+(x-X)*k;cy=Y+(y-Y)*k;zoom=Z+(end-Z)*k;move();if(k<1)requestAnimationFrame(go)}
 go(start)
}
function fit(){stopCamera();zoom=minimumZoom();move()}
function layout(){
 let available=innerHeight-(stage.querySelector('.expRail')?.offsetHeight||0)-(document.body.classList.contains('mobileWorld')?55:0)-$('arcade').offsetHeight-['.districts','.tools','.caption'].reduce((h,k)=>h+stage.querySelector(k).offsetHeight,4);
 let w=view.clientWidth,h=document.fullscreenElement||stage.classList.contains('expanded')?available:w<760?Math.min(available,innerHeight*.58):Math.max(330,Math.min(w/2,innerHeight-295));
 view.style.height=Math.max(170,h)+'px';h=view.clientHeight;
 const atForestEnd=Math.abs(cx)>=69&&!tracking&&cy-34/(zoom*aspect)<=-113.7
 aspect=w/h;
 if(atForestEnd)cy=-113.8+34/(zoom*aspect)
 let ratio=Math.min(window.detailRatio||1.55,1900/w,1100/h);renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
 if(!world.style.width){world.style.width=world.style.height='100%';zoom=Math.max(1,68/(35*aspect))}
 if(typeof window.reframeJapan==='function')window.reframeJapan()
 move()
}
new ResizeObserver(layout).observe(view);new ResizeObserver(layout).observe($('arcade'));window.addEventListener('resize',layout);layout();
function scale(v,x=view.clientWidth/2,y=view.clientHeight/2){
 stopCamera();let old=zoom;zoom=Math.min(5,Math.max(minimumZoom(),v));
 let d=68/old-68/zoom;let [sx,sz]=screenDelta(d*(x/view.clientWidth-.5),d*(y/view.clientHeight-.5)/aspect);cx+=sx;cy-=sz*.6;move()
}
view.addEventListener('wheel',e=>{e.preventDefault();let b=view.getBoundingClientRect();scale(zoom*Math.exp(-e.deltaY*.0016),e.clientX-b.left,e.clientY-b.top)},{passive:false});
$('fit').onclick=fit;$('plus').onclick=()=>scale(zoom*1.35);$('minus').onclick=()=>scale(zoom/1.35);
$('names').onclick=()=>$('names').setAttribute('aria-pressed',world.classList.toggle('labels'));$('names').addEventListener('click',()=>{prevLabel=-200;for(let a of people)a.tag.style.transform='';positionLabels()});
function play(){ $('pause').textContent=paused?'Play':'Pause'}play();$('pause').onclick=()=>{paused=!paused;play()};
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else{stage.classList.toggle('expanded');$('full').textContent=stage.classList.contains('expanded')?'Exit':'Fullscreen'}layout()};
document.onfullscreenchange=()=>{layout();$('full').textContent=document.fullscreenElement?'Exit':'Fullscreen'};
const fingers=new Map();let dragged=false;
function resetMapPointers(){fingers.clear();grab=null;tapPoint=null;dragged=false;marker.hidden=true;hideLanding()}
window.addEventListener('blur',resetMapPointers)
document.addEventListener('visibilitychange',resetMapPointers)
view.oncontextmenu=e=>e.preventDefault();view.onpointerdown=e=>{if(e.target.closest(".vHUD,.vPin")){dragged=false;return}if(e.isPrimary&&fingers.size)resetMapPointers();if(e.target.closest('#mapShortcuts,select,option')){dragged=false;return}if(e.target.closest('.baliPin,.fzBtn,.hkPin,.twExplore,.jpRow,.jpTitle,.boutique,.rideStrip')){dragged=false;return}if(e.target.closest('#findMeNow,#quitRide')){dragged=false;return}dragged=fingers.size>0;if(dragged)grab=null;fingers.set(e.pointerId,e);e.target.setPointerCapture(e.pointerId)};
view.onpointermove=e=>{let prev=fingers.get(e.pointerId);if(!prev)return;let dx=e.clientX-prev.clientX,dy=e.clientY-prev.clientY;
 if(!dragged&&Math.hypot(dx,dy)<(e.pointerType==='touch'?11:6))return;dragged=true;if(grab&&fingers.size===1){stopCamera();let r=world.getBoundingClientRect();marker.hidden=false;marker.style.left=e.clientX-r.left+'px';marker.style.top=e.clientY-r.top+'px';marker.textContent=grab.name;return}let other=[...fingers.values()].find(a=>a!==prev);
 if(other){let angle=p=>Math.atan2(p.clientY-other.clientY,p.clientX-other.clientX);if(Math.hypot(prev.clientY-other.clientY,prev.clientX-other.clientX)>30)azimuth+=angle(e)-angle(prev);let d=p=>Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY),b=view.getBoundingClientRect();scale(zoom*d(e)/Math.max(1,d(prev)),(e.clientX+other.clientX)/2-b.left,(e.clientY+other.clientY)/2-b.top)}
 else{stopCamera();if(e.shiftKey||e.buttons===2){azimuth+=dx*.009;elevation=Math.max(.46,Math.min(1.36,elevation+dy*.006))}else{let [x,z]=screenDelta(dx,dy);cx-=x*68/zoom/view.clientWidth;cy+=z*.6*68/zoom/view.clientWidth;}move()}fingers.set(e.pointerId,e)};
view.onpointerup=e=>{
 const active=fingers.has(e.pointerId)
 fingers.delete(e.pointerId)
 if(!active||dragged||fingers.size||e.button!==0||e.target.closest('button,a,input,select,.tag,.jpRow,.twTools,.xpStick,.xpMini,.rideStrip,.magicTools')){tapPoint=null;return}
 if(window.pickSushi?.(e)){tapPoint=null;return}
 if(hitsRex(e)){tapPoint=null;directRide('dino');return}
 if(e.target===view||e.target===world||e.target===renderer.domElement)groundTap(e)
}
view.onpointercancel=e=>{fingers.delete(e.pointerId);tapPoint=null;dragged=true}
view.addEventListener('lostpointercapture',e=>{if(fingers.delete(e.pointerId)){grab=null;tapPoint=null;dragged=true}})
view.addEventListener('click',e=>{if(dragged&&e.detail&&!e.target.closest('#mapShortcuts,.vHUD,.vPin'))e.stopPropagation()},true);
function focus(a){let p=a.root.position;choose(a);travel(p.x,-.6*p.z,43);a.hit.focus({preventScroll:true});if(a===mineActor())a.wave=performance.now()+3200}
function select(a){window.club.profile(a)}
function directory(){openPanel();add(content,'h2','Find a colleague');let q=add(content,'input');q.placeholder='Search by name';let list=add(content,'div');list.id='results';q.oninput=()=>{list.replaceChildren();for(let a of people.filter(a=>a.name&&(!dept.value||a.profile.department===dept.value)&&a.name.toLowerCase().includes(q.value.toLowerCase()))){let b=add(list,'button',a.name);b.onclick=()=>{dialog.close();focus(a)}}if(!list.children.length)add(list,'p','No matching published profiles.')};q.oninput();q.focus()}
dept.append(new Option('All departments',''));for(let d of hubData.departments)dept.append(new Option(d,d));dept.onchange=()=>dept.value?directory():fit();$('find').onclick=directory;



