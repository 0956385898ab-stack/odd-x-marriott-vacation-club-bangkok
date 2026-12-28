const get=id=>document.getElementById(id),content=get('panel'),dialog=get('modal');
function add(p,tag,text,cls){let a=document.createElement(tag);a.textContent=text||'';if(cls)a.className=cls;p.append(a);return a}
function openPanel(){if(document.fullscreenElement&&!document.fullscreenElement.contains(dialog))document.fullscreenElement.append(dialog);dialog.className='';window.refreshPanel=null;content.replaceChildren();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;content.scrollTop=0}
get('close').onclick=()=>dialog.close();
document.querySelector('nav').onclick=()=>{get('menu').setAttribute('aria-expanded',false);document.querySelector('nav').classList.remove('open')};
function detail(item){openPanel();add(content,'small',item.category);add(content,'h2',item.title);if(item.image)add(content,'img').src=item.image;
for(let field of ['date','time','location','description','details','validity'])if(item[field])add(content,'p',item[field]);
if(/^https:\/\//.test(item.link)){let a=add(content,'a','Open link ↗');a.href=item.link;a.target='_blank';a.rel='noopener noreferrer'}}
function rows(id,items,empty){let parent=get(id);if(!items.length)add(parent,'p',empty,'empty');
for(let item of items){let b=add(parent,'button','','entry');if(item.image){let img=add(b,'img');img.src=item.image;img.alt=item.title;img.loading='lazy'}let t=add(b,'span');add(t,'small',item.date||item.category);add(t,'strong',item.title+' ↗');if(item.location)add(t,'p',item.location);b.onclick=()=>detail(item)}}
let data=window.hubData;
rows('news',[...data.announcements,...data.community.introductions,...data.community.kudos],'No new announcements.');
rows('calendar',data.events,'No upcoming gatherings have been announced.');
rows('gallery',data.moments,'No photos yet.');
function clock(){get('time').textContent='BANGKOK　'+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit'}).format(new Date())}clock();setInterval(clock,30000);
const menuButton=get('menu');
let touchMenuAt=-Infinity;
function toggleMenu(){menuButton.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))}
menuButton.onpointerup=e=>{if(e.pointerType==='touch'){touchMenuAt=performance.now();toggleMenu()}};
menuButton.onclick=e=>{if(!e.detail||performance.now()-touchMenuAt>650)toggleMenu()};
