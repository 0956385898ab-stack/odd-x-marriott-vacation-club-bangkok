import {stopsF,insideF} from './service/forbidden.mjs'
{
for(const parent of [stage.querySelector('.districts'),quick]){
 const b=actionButton(parent,'☣ Forbidden Zone',()=>visitCountry(quickCountries.find(s=>s[0]==='Forbidden Zone')))
 b.className='hkShortcut fzLink';b.title='Forbidden Zone';parent.querySelector('.hkShortcut').after(b)
}
const ruins=[[187.5,91,15,'HAUNTED HOTEL'],[219,89,19,'QUARANTINE'],[249,92,18,'BIO LAB'],[184,147,12,'CRYPT'],[254,149,15,'ASYLUM']]
for(let x=174;x<=267;x+=1.5)for(let z=33;z<=186;z+=1.5){
 if(z<78&&x<264||z>120&&z<144&&Math.min(Math.abs(x-199.5),Math.abs(x-241.5))>2||ruins.some(([u,v,w])=>Math.abs(u-x)<w/2+.6&&Math.abs(v-z)<5.8))continue
 if(x>=207&&x<=237&&z>=148&&z<=168&&(z<150||x===207||x===237||z===168&&Math.abs(x-222)>3))continue
 const c={x,z,hk:true};grid.set(key(x,z),c);cells.push(c)
}
for(const c of cells)if(c.x>=174&&c.z>=31.5)c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean)
const bats=[],mist=[],worms=[];const land=group(scene,0,0,0),pins=[],mob=[],water=[],undo=[],models=new Map(),ink=0x18232b,rock=0x465054,lime=0xc1ff72,red=0xf25342
let guard,data={},built=false,t=0,last='',busy=false
window.fzSync=s=>data=s
const block=(x,y,z,w,h,d,c)=>box(land,x,y,z,w,h,d,c,0)
function critter(g,i){
 const c=[0x626477,0x713052,0xd9c497,0xdddacc,0x352843,0x699842,0x392f49,0xff8021,0x84aa70,0x9ed7df,0xb562bd,0x654386,0x79955b][i],b=(...p)=>box(g,...p)
 b(0,1.25,0,1.25,1.48,.82,c)
 if(i!==6)b(0,2.48,0,1.62,1.32,1.15,c)
 for(let s of [-1,1]){
 b(s*.36,.39,0,.48,.75,.59,ink);b(s*.83,1.56,i===12?.65:0,.39,.48,i===12?1.8:.66,c)
 if(i!==6)b(s*.36,2.58,.59,.28,.26,.1,i===3?ink:lime)
 if([0,11].includes(i))b(s*.58,3.36,0,.41,.68,.46,c)
 if([1,11].includes(i))b(s*1.31,1.85,-.4,1.4,1.84,.24,c).rotation.z=s*.45
 if(i===4)for(let j=0;j<4;j++)b(s*1.29,.6+j*.39,0,1.55,.13,.22,ink).rotation.z=s*(j-2)*.35
 if(i===8)b(s*.9,2.4,0,.3,.25,.34,rock)
 }
 if(i===0)b(0,2.2,.73,.8,.45,.58,ink)
 if(i===2||i===3)for(let j=0;j<4;j++)b(0,.86+j*.32,.43,1.3,.15,.1,i===2?0xfff6df:ink)
 if(i===5)for(let j=0;j<5;j++)b(Math.sin(j),.25,-j*.56,.78,.5,.72,c)
 if(i===6)b(0,1.38,-.55,1.7,2.1,.26,red)
 if(i===7)b(0,3.28,0,.32,.52,.32,0x528037)
 if(i===9)b(0,2,-.62,2,2.9,.25,0xffffff)
 if(i===10)b(0,2.94,.59,.35,.3,.12,lime)
 if(i!==6)b(0,2.14,.58,.58,.13,.1,ink)
}
async function use(k){
 if(!mineActor())return club.toast('Open your personal link to play')
 if(busy)return
 busy=true
 try{if(await command('forbidden','',{key:k})){stopCamera();if(stopsF[k]&&k!=='boat')travel(stopsF[k][0],1-stopsF[k][1]*.6,view.clientWidth<700?24:42)}}finally{busy=false}
}
function pin(k,label,x,z){
 const el=actionButton(world,label,()=>k.startsWith('film')?window.openFilm(+k.slice(4)):use(k));el.className='fzBtn';el.hidden=true;el.dataset.f=k
 pins.push({el,x,z});return pins.at(-1)
}
const hud=add(view,'div','','fzHud'),msg=add(hud,'span',''),exit=actionButton(hud,'LEAVE',()=>use('leave'));hud.hidden=true
const escapeMovie=actionButton(hud,'BREAK OUT',()=>window.openFilm(10))
hud.onpointerdown=e=>e.stopPropagation()
function build(){
 built=true
 guard=group(land,218,0,156)
 box(guard,0,1.5,0,1.6,2.7,1,0x172234)
 box(guard,0,3.2,0,1.65,1.4,1.1,0x727f77)
 box(guard,0,4,0,2,.5,1.5,ink)
 for(let d of [-1,1])box(guard,d*.38,3.3,.59,.37,.18,.13,red)
 box(guard,0,1.6,.56,.5,.52,.12,0xffbf40)
 block(220.5,-.48,132,95,.85,110,0x37413d)
 block(265.5,-.06,55,5,.44,48,rock)
 for(let x of [263.2,267.8])for(let z=34;z<78;z+=4){block(x,.6,z,.4,1.4,.4,ink);block(x,1.4,z,.48,.3,.48,red)}
 for(let z of [111,174]){block(220.5,0,z,94,.13,6,ink);for(let x=177;x<267;x+=5)block(x,.09,z,2,.04,.16,0xb8a46a)}
 for(let x of [199.5,241.5])block(x,.01,131,5,.18,103,rock)
 for(let [x,z,w,name] of ruins){
 block(x,4,z,w,8,10,rock);block(x,8,z,w+.5,.6,10.5,ink)
 for(let j=1;j<w;j+=3){
 block(x-w/2+j,8.4,z,2,j%4+1,6,0x353938)
 for(let y of [2,5.4])block(x-w/2+j,y,z+5.1,1.68,2,.2,(j+y)%3<1?0xda9a54:ink)
 }
 neon(land,x,8,z+5.4,w*.88,2,[name],'#291c29','#ffad75')
 }
 block(220.5,.14,132,94,.22,22,0x326756)
 for(let i=0;i<60;i++)water.push(block(176+i*31%90,.28,123+i*7%19,1+i%4,.08,.19,i%3?0x749655:0xadd578))
 for(let x of [199.5,241.5]){
 block(x,.38,132,5,.42,23,0x836144)
 for(let z=121;z<144;z+=2)block(x,.61,z,5,.08,.15,ink)
 }
 for(let x of [178,263]){block(x,4,132,7,1,20,ink);for(let z of [123,141])block(x,2,z,7,4,2,rock)}
 for(let x of [189,231,249]){
 block(x,.6,128,5,.65,1.6,0x233c29)
 for(let s of [-1,1])block(x+1.6,1,128+s*.4,.3,.27,.25,lime)
 }
 block(213,.4,120,9,.6,4,0x926043)
 neon(land,213,3.8,119,11,1.8,['DEATH RIVER'],'#101c20','#baff84')
 for(let x of [207,237])block(x,2.5,158,.7,5,20,rock)
 block(222,2.5,148,30,5,.8,rock)
 for(let i=0;i<=30;i++)if(Math.abs(i-15)>3)block(207+i,2,168,.22,4,.3,ink)
 neon(land,222,6,148,16,2,['BLACKGATE PRISON'],'#192330','#ff835f')
 neon(land,222,1,169,6,1.6,['EXIT ↓'],'#113a31','#97ffab')
 for(let j=0;j<15;j++){
 let x=178+j%5*4,z=163+Math.floor(j/5)*7
 block(x,1,z,1.6,2,.7,rock);block(x,1.32,z+.4,.94,.17,.1,ink);block(x,1.2,z+.4,.17,.96,.1,ink)
 }
 for(let j=0;j<24;j++){
 const x=176+j*17%88,z=[81,183,116,145][j%4]
 block(x,2,z,.55,4,.5,ink);for(let s of [-1,1])block(x+s*.68,3.4,z,.3,2,.4,ink).rotation.z=-s*.64
 if(j%2)block(x,4.7,z,3.6,2,2.6,0x26372d)
 }
 pin('film8','Zombie Escape · RUN!',219,105)
 pin('film9','Haunted Hotel · CHECK IN',187.5,94)
 pin('film10','Prison Break · ESCAPE',222,162)
 for(const [k,[x,z]] of Object.entries(stopsF)){
 if(k==='boat'){pin('film15','Death River · BOARD',x,z);pin(k,'SLOW CRUISE',228,118.5)}else pin(k,k.toUpperCase(),x,z)
 if(k!=='boat'){block(x,.54,z,2.8,1,1.6,k==='bed'?0xddd3ac:ink);neon(land,x,2,z,2.5,2,[{bed:'✚',eye:'◉',coffin:'†',snake:'蛇',ghost:'幽',web:'蛛',grave:'RIP',trash:'☣',manhole:'↓'}[k]],'#192126','#e5dd9b')}
 }

 for(let i=0;i<10;i++){
 const g=group(land,0,0,0)
 box(g,0,0,0,.54,.62,.49,ink)
 for(let d of [-1,1]){box(g,d*.72,.2,0,1.03,.42,.19,0x251930).rotation.z=d*.43;box(g,d*.13,.1,.27,.1,.14,.09,red)}
 bats.push(g)
 const m=block(0,.7,0,8+i%5,1.3,1.8,0xa1bfa3);m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.09;m.material.depthWrite=false;mist.push(m)
 worms.push(block(0,.53,0,.5,.5,.58,0x96b637))
 }
 for(let x of [182,204,231,256]){
 for(let z of [107,115,171]){
 block(x,2,z,.19,4,.2,ink);block(x,4,z,1.3,.28,.4,ink);block(x+.5,3.57,z,.56,.69,.57,0xffbb46)
 block(x,.42,z,1.1,.82,.8,rock)
 }
 }
 for(let x of [201,239]){
 block(x,3,98,1,6,1,rock)
 block(x,6,98,4,.32,.5,ink)
 for(let j=0;j<4;j++)block(x-1.6+j,5.6,98,.5,.6,.5,red)
 }
 for(let j=0;j<22;j++){
 let x=176+j*4.15;block(x,.36,120,3.7,.54,.58,rock);block(x,.36,144,3.7,.54,.58,rock)
 if(j%3===0){block(x,1,119,1.4,1.8,1.4,0x74512c);block(x,1.15,119,1.47,.55,1.47,lime)}
 }
 for(let j=0;j<22;j++)block(208+j,.16,103,.64,.12,1.3,j%2?ink:0xc69236).rotation.y=.36
 neon(land,219,3,101,12,1.65,['☣ FORBIDDEN ZONE'],'#152326','#d8ff81')
 for(let [x,z] of [[211,108],[192,114],[230,114],[244,103],[202,158],[233,174],[255,170]]){
 block(x,.53,z,.9,1,.9,0xb059ff);block(x,1.25,z,.46,.56,.46,lime);pin('potion','⚗ DRINK',x,z)
 }
 for(let [x,z] of [[225,109],[194,103],[253,176],[203,177],[236,101]]){
 let g=group(land,x,0,z);critter(g,12);mob.push({g,x,z,p:pin('bite','BITE',x,z)})
 }
}
const names=['Werewolf','Vampire','Mummy','Skeleton','Spider','Serpent','Headless knight','Pumpkin','Frankenstein','Ghost bride','Three eyes','Bat','Zombie']
window.fzTick=()=>{
 const now=nowLive(),f=data[myUid()],visible=camera.right>170&&camera.bottom< -17
 if(visible&&!built)build()
 land.visible=visible;t=now/1000
 if(last!==(f?.act||'')||!!f?.jail!==hud.classList.contains('locked')){
 if(last==='boat'&&!f?.act&&!f?.jail&&f)requestAnimationFrame(()=>travel(213,1-118.5*.6,38))
 if(f?.jail)requestAnimationFrame(()=>travel(222,1-161*.6,view.clientWidth<700?22:40))
 last=f?.act||'';hud.classList.toggle('locked',!!f?.jail)
 }
 hud.hidden=!f||!visible
 if(!hud.hidden){
 const seconds=n=>Math.max(0,Math.ceil((n-now)/1000))+'s'
 msg.textContent=(f.fxEnd?names[f.fx]+' '+seconds(f.fxEnd)+' · ':'')+(f.jail?'Jail · Walk through the gate or':f.act?(f.act==='grave'?mineActor()?.name+' · RIP':f.act.toUpperCase())+' '+seconds(f.until):'☣ 巡警倒數 '+seconds(f.due))
 exit.hidden=!f.act;escapeMovie.hidden=!f.jail
 }
 if(visible){

 guard.position.x=222+7*Math.sin(t*.7);guard.position.z=165;guard.rotation.z=.06*Math.sin(6*t);bats.forEach((g,i)=>{g.position.set(185+i*7+5*Math.sin(t+i),4+Math.sin(t*3+i),110+i%3*12+4*Math.cos(t+i));g.scale.y=.7+.5*Math.sin(9*t+i)
 mist[i].position.set(181+i*8+4*Math.cos(t*.35+i),1,106+i%4*12)
 worms[i].position.set(251+Math.sin(t+i*.69),.55,111+i*.46+Math.cos(t))})
 water.forEach((b,i)=>b.position.x=175+(i*31+t*1.2)%91)
 mob.forEach(({g,x,z,p},i)=>{
 const king=i===0&&t%900<60
 g.scale.setScalar(king?1.8:1);g.position.set(p.x=x+3*Math.sin(t*.56+i),.15+Math.abs(Math.sin(4*t))*.17,p.z=z+Math.cos(t*.7+i));g.rotation.z=.12*Math.sin(3*t+i)
 })
 }
 for(const {el,x,z} of pins){
 const [u,v]=project(x,.25,z)
 el.hidden=!visible||u<0||u>100||v<0||v>100||!!f?.act||!!f?.jail
 if(!el.hidden)place(el,x,.25,z)
 }
}
window.fzPose=a=>{
 const id=club.uid(a),f=data[id];if(!f||!a.root.visible)return
 let r=a.root,b=a.body,pos=r.position.clone(),q=r.quaternion.clone(),old=b.visible,act=f.act,left=f.until/1000-t
 const draw=(i,make)=>{
 const key=id+':'+i;let g=models.get(key)
 if(!g){g=group(r,0,0,0);make(g);models.set(key,g)}
 g.visible=true;undo.push(()=>g.visible=false);return g
 }
 undo.push(()=>{r.position.copy(pos);r.quaternion.copy(q);b.visible=old})
 if(act==='boat'){
 const v=2*Math.PI*(1-left/60),x=213+34*Math.sin(v)+7*(1-Math.cos(v)),z=131.6-7.4*Math.cos(v)-5.7*Math.pow(Math.max(0,Math.cos(v)),16)
 r.position.set(x,1.12+.11*Math.sin(t*3),z);r.rotation.y=Math.atan2(7.4*Math.sin(v),34*Math.cos(v)+7*Math.sin(v))*-1
 draw('boat',g=>{box(g,0,-.24,0,5.3,.5,2.6,0x70432b);for(let s of [-1,1]){box(g,0,.1,s*1.22,5.4,.6,.23,0xa76c39);box(g,s*2.65,.14,0,.36,.7,2.55,0x59362a)}box(g,2,1,0,.48,.83,.48,lime)})
 if(id===myUid()){cx+=(x-cx)*.18;cy+=(1-z*.6-cy)*.18;move(false)}
 }
 if(act==='bite'){
 const g=draw('bite',g=>critter(g,12));g.position.x=.9+4*Math.max(0,left-.9);g.rotation.z=.48
 }else if(f.fxEnd>t*1000){
 b.visible=false;const g=draw(f.fx,g=>critter(g,f.fx));g.rotation.z=.13*Math.sin(t*4);g.position.y=.15*Math.abs(Math.sin(t*4))
 }
 if(act==='bed'||act==='coffin'){r.position.y=1.7;r.rotation.z=1.53}
 if(act==='manhole')r.position.y-=3*Math.sin(Math.PI*left/3)
 if(act==='ghost'||act==='eye'){r.position.y+=1+Math.sin(t*3);r.rotation.y=t*3}
 if(act==='web'||act==='snake'||act==='trash'){
 const g=draw(act,g=>{for(let i=0;i<14;i++)box(g,Math.sin(i*2)*1.1,act==='trash'?.18:i*.19,Math.cos(i*2)*1.1,act==='trash'?.35:1.6,.19,.3,act==='web'?0xffffff:act==='snake'?lime:ink).rotation.y=i*2})
 g.rotation.y=t*3
 }
}
window.fzRestore=()=>{while(undo.length)undo.pop()()}
}
