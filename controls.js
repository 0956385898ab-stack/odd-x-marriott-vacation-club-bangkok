const stage=$('stage'),dept=$('dept');
if(!details.some(p=>p.name)){for(let id of ["find","names","dept"])$(id).hidden=true}
let zoom=1,ox=0,oy=0,base=0;
function move(){let w=base*zoom;ox=Math.max(Math.min(0,view.clientWidth-w),Math.min(0,ox));oy=Math.max(Math.min(0,view.clientHeight-w/2),Math.min(0,oy));
world.style.width=w+'px';world.style.height=w/2+'px';world.style.transform='translate('+(w<view.clientWidth?(view.clientWidth-w)/2:ox)+'px,'+(w/2<view.clientHeight?(view.clientHeight-w/2)/2:oy)+'px)';prevLabel=-200;positionLabels()}
function fit(){zoom=1;ox=oy=0;move()}
function layout(){
 let fullscreen=document.fullscreenElement||stage.classList.contains('expanded'),available=innerHeight-stage.querySelector('.tools').offsetHeight-stage.querySelector('.caption').offsetHeight-4;
 let w=view.clientWidth,h=w/2;
 if(w<760)h=Math.min(available,innerHeight*.63);
 view.style.height=(fullscreen?available:h)+'px';base=Math.min(w,view.clientHeight*2);fit();
 if(w<760&&!fullscreen){zoom=Math.max(1,view.clientHeight*2/base);ox=(w-zoom*base)/2;move()}
}
new ResizeObserver(layout).observe(stage);window.addEventListener('resize',layout);layout();
function scale(v,x=view.clientWidth/2,y=view.clientHeight/2){let r=world.getBoundingClientRect(),b=view.getBoundingClientRect(),old=zoom;zoom=Math.min(Math.max(5,2200/base),Math.max(1,v));ox=x-(x+b.left-r.left)*zoom/old;oy=y-(y+b.top-r.top)*zoom/old;move()}
$('fit').onclick=fit;$('plus').onclick=()=>scale(zoom*1.35);$('minus').onclick=()=>scale(zoom/1.35);
$('names').onclick=()=>$('names').setAttribute('aria-pressed',world.classList.toggle('labels'));$('names').addEventListener('click',()=>{prevLabel=-200;for(let a of people)a.tag.style.transform='';positionLabels()});
function play(){ $('pause').textContent=paused?'Play':'Pause'}play();$('pause').onclick=()=>{paused=!paused;play()};
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else{stage.classList.toggle('expanded');$('full').textContent=stage.classList.contains('expanded')?'Exit':'Fullscreen'}layout()};
document.onfullscreenchange=()=>{layout();$('full').textContent=document.fullscreenElement?'Exit':'Fullscreen'};
const fingers=new Map();let dragged=false;
view.onpointerdown=e=>{dragged=false;fingers.set(e.pointerId,e);e.target.setPointerCapture(e.pointerId)};
view.onpointermove=e=>{let prev=fingers.get(e.pointerId);if(!prev)return;let dx=e.clientX-prev.clientX,dy=e.clientY-prev.clientY;
 if(!dragged&&Math.hypot(dx,dy)<4)return;dragged=true;if(grab&&fingers.size===1){let r=world.getBoundingClientRect();marker.hidden=false;marker.style.left=e.clientX-r.left+'px';marker.style.top=e.clientY-r.top+'px';marker.textContent=grab.name;return}let other=[...fingers.values()].find(a=>a!==prev);
 if(other){let d=p=>Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY),b=view.getBoundingClientRect();scale(zoom*d(e)/Math.max(1,d(prev)),(e.clientX+other.clientX)/2-b.left,(e.clientY+other.clientY)/2-b.top)}
 else{ox+=dx;oy+=dy;move()}fingers.set(e.pointerId,e)};
view.onpointerup=view.onpointercancel=e=>fingers.delete(e.pointerId);
view.addEventListener('click',e=>{if(dragged&&e.detail)e.stopPropagation()},true);
function focus(a){let p=a.root.position,[x,y]=project(p.x,1,p.z);zoom=Math.max(1.5,1650/base);ox=view.clientWidth/2-base*zoom*x/100;oy=view.clientHeight/2-base*zoom*y/200;move();a.hit.focus({preventScroll:true});a.wave=performance.now()+3200}
function select(a){openPanel();let p=a.profile;add(content,'small',p.department||'Virtual Office');add(content,'h2',p.name||'Office character');
 if(p.avatar)add(content,'img').src=p.avatar;
 for(let k of ['role','introduction','interests','message','favourites','languages'])if(p[k]){add(content,'small',k.toUpperCase());add(content,'p',p[k])}
 let mover=add(content,'button','Move here ↗','move-person');mover.onclick=()=>{dialog.close();chosen=a;view.classList.add('choosing');hint.textContent='Choose a spot for '+a.name+' · Esc to cancel'};
 let reactions=add(content,'div','','reactions');for(let label of ['Wave hello','Coffee','Thank you']){let btn=add(reactions,'button',label);btn.onclick=()=>{dialog.close();focus(a);a.tag.textContent=(a.name||'')+' · '+label;clearTimeout(a.reset);a.reset=setTimeout(()=>a.tag.textContent=a.name,2700)}};add(content,'p','Local animation only. No message will be sent.')}
function directory(){openPanel();add(content,'h2','Find a colleague');let q=add(content,'input');q.placeholder='Search by name';let list=add(content,'div');list.id='results';q.oninput=()=>{list.replaceChildren();for(let a of people.filter(a=>a.name&&(!dept.value||a.profile.department===dept.value)&&a.name.toLowerCase().includes(q.value.toLowerCase()))){let b=add(list,'button',a.name);b.onclick=()=>{dialog.close();focus(a)}}if(!list.children.length)add(list,'p','No matching published profiles.')};q.oninput();q.focus()}
dept.append(new Option('All departments',''));for(let d of hubData.departments)dept.append(new Option(d,d));dept.onchange=()=>dept.value?directory():fit();$('find').onclick=directory;



if(!details.some(p=>p.name)){
 dept.hidden=false;dept.setAttribute('aria-label','Explore the office');dept.replaceChildren(new Option('Explore the office',''));
 areas.forEach(([title],i)=>dept.add(new Option(title,i)));
 dept.onchange=()=>{if(!dept.value)return fit();let [,x,z]=areas[+dept.value],[u,v]=project(x,0,z);zoom=Math.max(2.2,1500/base);ox=view.clientWidth/2-u*base*zoom/100;oy=view.clientHeight/2-v*base*zoom/200;move()};
 $('fit').onclick=()=>{dept.value='';fit()};
}
