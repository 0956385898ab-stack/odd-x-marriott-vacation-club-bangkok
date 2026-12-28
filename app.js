const $=s=>document.querySelector(s);
function add(parent,tag,value,cls){
 const n=document.createElement(tag); n.textContent=value||'';if(cls)n.className=cls;parent.append(n);return n
}
function link(parent,label,url){
 if(!/^https:\/\//.test(url||''))return;
 const a=add(parent,'a',label,'pill');a.href=url;a.rel='noreferrer';a.target='_blank'
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
function card(parent,s){
 const a=add(parent,'article');
 if(s.image){const i=add(add(a,'figure'),'img');i.src='assets/'+s.image;i.alt=s.alt||''}
 add(a,'small',s.category||s.date);add(a,'h3',s.title);add(a,'p',s.description);
 if('price'in s)add(a,'p',[s.price,s.address].filter(Boolean).join(' · ')||'Price & address coming soon');
 if('until'in s)add(a,'p',s.until?'Valid through '+s.until:'Offer dates coming soon');
 link(a,'Google Maps ↗',s.maps);return a
}
function render(d){
 $('#news').textContent=d.news;
 for(const s of d.stories){
 if(s.until&&s.until<new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Bangkok'}))continue;
 const a=add($('#stories'),'article'),fig=add(a,'figure'),im=add(fig,'img');im.src='assets/'+s.image;im.alt=s.alt;add(fig,'figcaption',s.caption);const body=add(a,'div');add(body,'small',s.time+'　/　'+s.category);add(body,'h3',s.title);add(body,'b',s.thai);add(body,'p',s.description);add(body,'strong',s.price);add(body,'p',[s.address,s.hours].filter(Boolean).join('\n'),'info');link(body,'Google Maps ↗',s.maps);link(body,'Read source ↗',s.source);const id={'Food & Café':'food','Deals & Promotions':'deals'}[s.category];if(id&&!document.getElementById(id))a.id=id
 }
 for(const id of ['food','deals'])if(!document.getElementById(id))add($('#stories'),'p',id==='food'?'Food & Café · Coming soon':'Deals · Coming soon').id=id;
 for(const e of d.events){
 const a=add($('#calendar'),'article');add(a,'h2',e.title);add(a,'p',e.description);
 const date=e.date?new Date(e.date):null;
 add(a,'p',(date?date.toLocaleString('en-GB',{dateStyle:'full',timeStyle:'short',timeZone:'Asia/Bangkok'})+' ICT':'Date & time coming soon')+'　/　'+e.place);
 const count=add(a,'p'),full=e.capacity!=null&&e.joined!=null&&e.joined>=e.capacity;
 add(a,'p',e.joined!=null&&e.capacity!=null?e.joined+' registered · '+Math.max(0,e.capacity-e.joined)+' spots left':'Registration & capacity coming soon');
 const action=add(a,'div');
 if(full)add(action,'span','Full');else if(e.form)link(action,'Register ↗',e.form);else add(action,'a','Vote on our plans ↓','pill').href='#poll';
 if(date){function tick(){let t=Math.floor((date-Date.now())/1000);action.hidden=t<=0;count.textContent=t<=0?'Registration closed':Math.floor(t/85100)+' days  '+Math.floor(t/3600)%24+' h  '+Math.floor(t/60)%60+' min  '+t%60+' sec'}tick();setInterval(tick,1000)}
 }
 if(!d.events.length)add($('#calendar'),'h2','Coming soon');
 const select=$('select');
 for(const x of [...d.social,'Bangkok food','Travel','Deals','Other'])add(select,'option',x);
 for(const x of d.social){const a=add($('#groups'),'a',x);add(a,'span','Suggest ↗');a.href='#share';a.onclick=()=>select.value=x}
 for(const s of d.moments)card($('#album'),s);
 if(!d.moments.length)add($('#album'),'p','Photos and stories from our first gathering are coming soon.');
 $('#question').textContent=d.poll.question;
 if(d.poll.form)link($('#choices'),'Vote in the community poll ↗',d.poll.form);
 else{
 $('#status').textContent='Preview only. Your choice stays on this page and is not counted.';
 for(const x of d.poll.choices){const b=add($('#choices'),'button',x);add(b,'span','○');b.setAttribute('aria-pressed',false);b.onclick=()=>{
 for(const n of $('#choices').children){n.setAttribute('aria-pressed',n===b);n.lastChild.textContent=n===b?'✓':'○'}
 $('#status').textContent='Preview selection — '+x+'. No vote has been submitted.'}}
 }
 link($('#share'),'Submit an idea ↗',d.submissionForm);
 $('form').onsubmit=async ev=>{ev.preventDefault();const t=$('textarea'),v=select.value+' — '+t.value.trim();
 try{await navigator.clipboard.writeText(v);$('#note').textContent='Copied. Paste into your group chat when ready.'}catch{t.value=v;t.select();$('#note').textContent='Copy the selected draft manually.'}}
}
if(window.previewData)render(window.previewData);else fetch('content.json').then(r=>r.json()).then(render).catch(()=>$('#news').textContent='Please reload the page or open the offline preview.');
const strokes=[...document.querySelectorAll('#ink path')];
let frame;
function writeName(instant=false){
 cancelAnimationFrame(frame);
 const lengths=strokes.map(p=>p.getTotalLength()),total=lengths[0]+lengths[1],start=performance.now();
 function draw(now){
 let progress=instant?1:Math.min(1,(now-start)/6400),dist=progress*total;
 strokes.forEach((p,i)=>{p.style.strokeDasharray=lengths[i];p.style.strokeDashoffset=lengths[i]-Math.min(lengths[i],Math.max(0,dist-(i?lengths[0]:0)))});
 const i=dist>lengths[0]?1:0,p=strokes[i],pt=p.getPointAtLength(dist-(i?lengths[0]:0)).matrixTransform(p.getCTM()).matrixTransform(p.ownerSVGElement.getCTM().inverse());
 $('#artist').setAttribute('transform','translate('+pt.x+' '+pt.y+') scale(1.12)');
 if(progress<1)frame=requestAnimationFrame(draw)
 }
 draw(start)
}
writeName(true); if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){writeName();observer.disconnect()}},{threshold:.45});observer.observe(document.querySelector(".art"))}
$('#replay').onclick=()=>writeName();

const covers=[['YAOWARAT','Bangkok','After Hours','#edit','Explore the city'],['WAT ARUN','River','at Dusk','#stories article:last-child','Visit Wat Arun'],['SONG WAT','The Coffee','Stop','#food','Find the café']];
let current=0;
document.querySelectorAll('.turn button').forEach((b,k)=>b.onclick=()=>{
 current=(current+(k?1:2))%3;const [spot,line,ital,target,label]=covers[current];
 if($('#stories article:last-child'))$('#stories article:last-child').id='arun';$('.mosaic').className='mosaic scene'+current;
 $('h1').replaceChildren(line,document.createElement('br'));add($('h1'),'i',ital);
 $('.outline').href=target.startsWith('#stories')?'#arun':target;$('.outline').textContent=label+'　↓';
 $('.folio span').textContent='0'+(current+1)+'　━　03';$('.folio span:last-child').textContent=spot+'　 /　 BANGKOK';
});


