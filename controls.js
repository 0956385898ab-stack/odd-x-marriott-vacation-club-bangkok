const stage=$('stage'),dept=$('dept');
if(!details.some(p=>p.name)){for(let id of ["find","names","dept"])$(id).hidden=true}

let cx=0,cy=-1,zoom=1,aspect=2,tracking=null,following=true,flight=0;
const limit=(v,r)=>Math.max(-Math.max(0,r),Math.min(Math.max(0,r),v));
function move(draw=true){
 let w=68/zoom,h=w/aspect;
 cx=34+limit(cx-34,136-w/2);cy=limit(cy+15,31-h/2)-15;
 Object.assign(camera,{left:cx-w/2,right:cx+w/2,top:cy+h/2,bottom:cy-h/2});
 camera.updateProjectionMatrix();refreshSigns();prevLabel=-200;
 world.style.setProperty('--unit',view.clientWidth/w+'px');world.classList.toggle('far',w>108);
 let id=cy<-19?cx>102?4:2:cx>102?3:districtOf(cx);
 for(let b of document.querySelectorAll('[data-zone]'))b.setAttribute('aria-pressed',w<150&&+b.dataset.zone===id);
 if(draw)render(0)
}
function stopCamera(){flight++;tracking=null}
function travel(x,y,width){
 stopCamera();let n=flight,start=performance.now(),X=cx,Y=cy,Z=zoom,end=68/Math.min(width,Math.max(30,aspect*35));
 function go(t){if(n!==flight)return;let u=Math.min(1,(t-start)/Math.min(1900,500+Math.hypot(x-X,y-Y)*10)),k=paused?1:u*u*(3-2*u);cx=X+(x-X)*k;cy=Y+(y-Y)*k;zoom=Z+(end-Z)*k;move();if(k<1)requestAnimationFrame(go)}
 go(start)
}
function fit(){stopCamera();cx=34;cy=-15;zoom=68/Math.max(272,62*aspect);move()}
function layout(){
 let available=innerHeight-['.districts','.tools','.caption'].reduce((h,k)=>h+stage.querySelector(k).offsetHeight,4);
 let w=view.clientWidth,h=document.fullscreenElement||stage.classList.contains('expanded')?available:w<760?Math.min(available,innerHeight*.58):w/2;
 view.style.height=Math.max(170,h)+'px';h=view.clientHeight;aspect=w/h;
 let ratio=Math.min(1.55,1900/w,1100/h);renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
 if(!world.style.width){world.style.width=world.style.height='100%';zoom=Math.max(1,68/(35*aspect))}
 move()
}
new ResizeObserver(layout).observe(view);window.addEventListener('resize',layout);layout();
function scale(v,x=view.clientWidth/2,y=view.clientHeight/2){
 stopCamera();let old=zoom;zoom=Math.min(5,Math.max(68/Math.max(272,62*aspect),v));
 let d=68/old-68/zoom;cx+=d*(x/view.clientWidth-.5);cy-=d*(y/view.clientHeight-.5)/aspect;move()
}
view.addEventListener('wheel',e=>{e.preventDefault();let b=view.getBoundingClientRect();scale(zoom*Math.exp(-e.deltaY*.0016),e.clientX-b.left,e.clientY-b.top)},{passive:false});
$('fit').onclick=fit;$('plus').onclick=()=>scale(zoom*1.35);$('minus').onclick=()=>scale(zoom/1.35);
$('names').onclick=()=>$('names').setAttribute('aria-pressed',world.classList.toggle('labels'));$('names').addEventListener('click',()=>{prevLabel=-200;for(let a of people)a.tag.style.transform='';positionLabels()});
function play(){ $('pause').textContent=paused?'Play':'Pause'}play();$('pause').onclick=()=>{paused=!paused;play()};
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else{stage.classList.toggle('expanded');$('full').textContent=stage.classList.contains('expanded')?'Exit':'Fullscreen'}layout()};
document.onfullscreenchange=()=>{layout();$('full').textContent=document.fullscreenElement?'Exit':'Fullscreen'};
const fingers=new Map();let dragged=false;
view.onpointerdown=e=>{dragged=false;fingers.set(e.pointerId,e);e.target.setPointerCapture(e.pointerId)};
view.onpointermove=e=>{let prev=fingers.get(e.pointerId);if(!prev)return;let dx=e.clientX-prev.clientX,dy=e.clientY-prev.clientY;
 if(!dragged&&Math.hypot(dx,dy)<4)return;dragged=true;if(grab&&fingers.size===1){stopCamera();let r=world.getBoundingClientRect();marker.hidden=false;marker.style.left=e.clientX-r.left+'px';marker.style.top=e.clientY-r.top+'px';marker.textContent=grab.name;return}let other=[...fingers.values()].find(a=>a!==prev);
 if(other){let d=p=>Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY),b=view.getBoundingClientRect();scale(zoom*d(e)/Math.max(1,d(prev)),(e.clientX+other.clientX)/2-b.left,(e.clientY+other.clientY)/2-b.top)}
 else{stopCamera();cx-=dx*68/zoom/view.clientWidth;cy+=dy*68/zoom/view.clientWidth;move()}fingers.set(e.pointerId,e)};
view.onpointerup=view.onpointercancel=e=>fingers.delete(e.pointerId);
view.addEventListener('click',e=>{if(dragged&&e.detail)e.stopPropagation()},true);
function focus(a){let p=a.root.position;travel(p.x,-.6*p.z,43);choose(a);a.hit.focus({preventScroll:true});a.wave=performance.now()+3200}
function select(a){openPanel();let p=a.profile;add(content,'small',p.department||'Virtual Office');add(content,'h2',p.name||'Office character');
 if(p.avatar)add(content,'img').src=p.avatar;
 for(let k of ['role','introduction','interests','message','favourites','languages'])if(p[k]){add(content,'small',k.toUpperCase());add(content,'p',p[k])}
 let reactions=add(content,'div','','reactions');for(let label of ['Wave hello','Coffee','Thank you']){let btn=add(reactions,'button',label);btn.onclick=()=>{dialog.close();focus(a);a.tag.textContent=(a.name||'')+' · '+label;clearTimeout(a.reset);a.reset=setTimeout(()=>a.tag.textContent=a.name,2700)}};add(content,'p','Local animation only. No message will be sent.')}
function directory(){openPanel();add(content,'h2','Find a colleague');let q=add(content,'input');q.placeholder='Search by name';let list=add(content,'div');list.id='results';q.oninput=()=>{list.replaceChildren();for(let a of people.filter(a=>a.name&&(!dept.value||a.profile.department===dept.value)&&a.name.toLowerCase().includes(q.value.toLowerCase()))){let b=add(list,'button',a.name);b.onclick=()=>{dialog.close();focus(a)}}if(!list.children.length)add(list,'p','No matching published profiles.')};q.oninput();q.focus()}
dept.append(new Option('All departments',''));for(let d of hubData.departments)dept.append(new Option(d,d));dept.onchange=()=>dept.value?directory():fit();$('find').onclick=directory;



