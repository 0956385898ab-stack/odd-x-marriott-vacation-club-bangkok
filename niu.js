import {names as beautyNames,exclusions} from './service/niu.mjs'
{
let data={},undo=[],blank=()=>beautyNames.map(()=>0)
window.niuSync=v=>{
 const previous=data.beauty?.looks
 data=v
 const panel=document.querySelector('#panel [data-portrait-owner]')
 if(panel&&dialog.open){
 const id=panel.dataset.portraitOwner
 if(JSON.stringify(previous?.[id])!==JSON.stringify(v.beauty?.looks?.[id]))window.refreshPanel?.()
 }
}
window.appliedBeauty=id=>(data.beauty?.looks?.[id]||[]).flatMap((n,i)=>n?[beautyNames[i]+' · '+['','Natural','Extreme','Ridiculous'][n]]:[])
window.niuBuilding=p=>{
 const g=group(p,-311,.2,1),gold=0xe5ab56,rose=0xfa98ab,white=0xfff4ec
 const b=(...v)=>box(g,...v)
 b(0,2,0,7.6,4,4,white,.25);b(0,4,0,8,.26,4.4,gold)
 b(0,.08,4,2.3,.13,4,rose)
 for(let k of [-1,1]){
  b(3.77*k,2.08,0,.24,3.48,3.36,rose)
  for(let z of [-1.6,-.8,0,.8,1.6])b(k*3.93,2.1,z,.11,3.67,.11,gold)
  b(2.84*k,4.73,-.58,1.85,1.55,2.8,white,.22)
  b(2.84*k,5.5,-.58,2,.2,3,gold)
 }

 for(let s of [-1,1]){
 b(s*2.45,1.6,2,2.4,2.9,.18,rose)
 for(let i of [1.3,2.5,3.6])b(s*i,1.6,2.11,.1,3,.1,gold)
 b(s*1.06,1,2.22,.18,2,.25,gold)
 plant(g,s*3.55,2.6)
 b(s*.39,5.95,2,1.16,.58,.65,0xdf3564,.27).rotation.z=-s*.22
 }
 b(0,5.64,2,1.6,.48,.65,0xe34863,.23)
 b(0,1.2,2.12,2,2.4,.1,0x7a374e)
 for(let i=0;i<=16;i++)b(1.06*Math.cos(i*Math.PI/16),2+1.06*Math.sin(i*Math.PI/16),2.22,.25,.22,.22,gold)
 b(0,4.33,2.1,7.9,2.05,.6,0x82314f)
 neon(g,0,4.64,2.46,7.6,1.28,['NIU NIU'],'#82314f','#ffe19e')
 neon(g,0,3.75,2.46,7.8,.55,['AESTHETIC & PLASTIC SURGERY HOSPITAL'],'#82314f','#fff2d2')
 neon(g,-2.45,1.6,2.27,2.27,1.1,['BEFORE','•   ‿   •'],'#fff3ea','#8b2848')
 neon(g,2.45,1.6,2.27,2.27,1.1,['AFTER','★   ∇   ★'],'#fff3ea','#8b2848')
 for(let i=0;i<12;i++)box(g,3+Math.cos(i*.524)*.75,5.4+Math.sin(i*.524)*.84,2.65,.22,.22,.22,gold,.1)
 b(3,5.4,2.61,1.4,1.55,.13,0xd5eeff,.64)
}
const cache=new WeakMap(),skin=0xfff7ed
function decorate(b,l,t){
 let key=l.join('')+String(b.getObjectByName("baliLook")?.uuid||"")+String(b.getObjectByName("garment")?.uuid||""),v=cache.get(b)
 if(v?.key===key)return v
 const g=new T.Group(),eyes=[],pink=0xe32254
 const part=(...a)=>box(g,...a)
 for(let d of [-1,1]){
 if(l[0])part(d*.087,1.39,.45,.24+.086*l[0],.1+.061*l[0],.13+.06*l[0],pink,.14).rotation.z=-d*.17
 if(l[3]&&d===1){part(0,1.38,.41,.4+.126*l[3],.09+.05*l[3],.12,pink,.07);part(0,1.4,.47,.34+.12*l[3],.064+.036*l[3],.06,0xffffff)}
 let e=l[1]+.8*l[9];e=Math.min(3.6,e)
 if(e){
 const eye=group(g,d*.203,1.62,.44);eyes.push(eye);eye.scale.setScalar(.68+.27*e)
 box(eye,0,0,0,.245,.274,.09,0xffffff,.09);box(eye,0,0,.055,.18,.23,.07,0x381d53,.08);box(eye,-.035,.053,.096,.072,.079,.03,0xffffff)
 }
 if(l[4])for(let j=0;j<4;j++)part(d*(.14+.073*j),1.76,.5,.045,.09+.075*l[4],.045,ink).rotation.z=-d*(.1+j*.24)
 if(l[5])part(.36*d,1.55,.22,.2+.09*l[5],.19,.36,skin,.09);if(l[9])part(.36*d,1.43,.22,.2+.09*l[9],.4,.36,0xffc7b6,.16)
 if(l[8])part(.47*d,1.57,0,.2+.14*l[8],.27+.2*l[8],.26,0xffccae,.13)
 }
 if(l[6]||l[7]){let n=l[7]?.14*l[7]:.036*l[6];part(0,1.51,.43+n*.3,.09+n,.08+n,.09+n,0xffb79a,.14)}
 const flash=group(g,.22,1.44,.53);if(l[3]){box(flash,0,0,0,.024,.19,.025,0xffdb65);box(flash,0,0,0,.16,.024,.025,0xffdb65)}v={g,key,eyes,flash};cache.set(b,v);return v
}
const tapered=new WeakMap()
function shape(b,l,t,rev=0){
 const extras=[],changes=[],save=o=>{changes.push([o,o.position.clone(),o.scale.clone(),o.rotation.clone(),o.geometry])}
 save(b)
 const head=1+.34*l[10]-.21*l[11],leg=1+.33*l[15]-.21*l[22],lift=.6*(leg-1),height=1+.26*l[23]-.18*l[24],size=1+.2*l[25],width=1+.22*l[14]+.22*l[17],waist=1-.18*l[16]
 b.scale.multiply(V(size,height,size))
 const {g,eyes,flash}=decorate(b,l,t);flash.visible=t%3.5<.32;flash.rotation.z=t*4
 for(let e of eyes)e.scale.y=e.scale.x*(t%3<.105?.12:1)
 b.add(g)
 function fit(o){
 let {x,y,z}=o.position
 if(['garment','baliLook'].includes(o.name)&&!x&&!y&&!z){o.children.forEach(fit);return}
 save(o)
 if(o===g||o.name==='moonPony'||o.name==='expression'||y>=1.32||o===b.children[6]){
 o.scale.multiplyScalar(head);o.position.multiplyScalar(head);o.position.y+=1.18*(1-head)+lift
 if((o===b.children[6]||o.name==="customFace")&&l[2]){
 let shapes=tapered.get(o.geometry)||[];tapered.set(o.geometry,shapes)
 if(!shapes[l[2]]){
 let geom=o.geometry.clone(),p=geom.attributes.position
 for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*(1-Math.max(0,-p.getY(i)/(o.name==="customFace"?1:.39))*.28*l[2]))
 geom.computeVertexNormals();geom.computeBoundingBox();geom.computeBoundingSphere();shapes[l[2]]=geom}
 o.geometry=shapes[l[2]]
 }
 return}
 o.position.y+=lift
 if(o.isGroup&&Math.abs(x)===.17&&y===.6){
 o.scale.y*=leg
 if(l[20]&&o.parent.name==='baliLook'&&!o.getObjectByName('baliShoe'))extras.push(box(o,0,-.48,.09,.33,.22,.42,0xfff2df,.09))
 for(let j of o.children)if(j.position.y<-.38||j.name==='moonBoot'||j.userData.footwear){save(j);j.scale.multiply(V(1+l[20]*.48,1/leg,1+.55*l[20]));j.position.y=-.6+(j.position.y+.6)/leg}
 return}
 if(o.isGroup&&y===1.12&&Math.abs(x)>.39){
 if(l[19]&&o.parent.name==='baliLook')extras.push(box(o,0,-.51,.04,.22,.22,.23,skin,.1))
 o.position.x*=width*(1-.09*l[16]);o.scale.multiply(V(1+.32*(l[14]+l[18]),1+.19*l[18],1+.28*(l[14]+l[18])))
 for(const j of o.children)if(j.position.y<-.39){save(j);j.scale.multiplyScalar(1+.53*l[19])}
 return}
 if(y>.4&&y<1.32&&Math.abs(x)<.4&&z>-.4){
 const w=y<.77?1+.2*l[13]:width*waist
 o.scale.x*=w;o.position.x*=w
 if(y<.77){o.scale.z*=1+.4*l[13];o.position.z-=.09*l[13]}
 else{o.scale.z*=1+.23*l[14];o.position.z+=l[12]*.04+l[21]*.045}
 }
 }
 b.children.forEach(fit)
 const beachLayer=b.getObjectByName('baliLook'),cloth=b.getObjectByName('garment')
 const color=(y,defaultColor)=>[beachLayer,cloth,b].flatMap(o=>o?.children||[]).find(o=>o.visible&&o.isMesh&&Math.abs(o.position.y-lift-y)<.16&&o.material.color.getHex()!==0xfff2df)?.material.color.getHex()??defaultColor
 const torso=cache.get(b).torso??=new T.Group();const reuse=torso.children.length>0;b.add(torso);torso.position.y=lift
 const top=color(1,b.children[4].material.color.getHex()),pants=color(.65,0x33475d)
 
 if(!reuse)for(let d of [-1,1]){
 if(l[12])box(torso,d*(.15+.055*l[12]),1,.21+.071*l[12],.32+.18*l[12],.25+.1*l[12],.29+.23*l[12],top,.25)
 if(l[13])box(torso,d*.23,.65,-.2-.065*l[13],.39+.13*l[13],.3+.13*l[13],.35+.22*l[13],pants,.23)
 if(l[17]||l[14])box(torso,d*.37*width,1.1,0,.28+.11*(l[17]+l[14]),.38,.5,top,.14)
 }
 if(!reuse&&l[21])box(torso,0,.78,.2,.65+.19*l[21],.56+.12*l[21],.45+.31*l[21],top,.41)
 if(rev){for(const j of [1,3]){b.children[j].rotation.x=-.9+Math.sin(rev*30)*.8}
 b.rotation.z=.13*Math.sin(rev*24);b.rotation.y+=rev*6.28;b.position.z+=Math.sin(rev*Math.PI)*2.6;b.position.y+=.22*Math.abs(Math.sin(rev*19))
 for(let j=0;j<14;j++)extras.push(box(torso,Math.cos(j*2.4)*(.3+2*(rev*4%1)),1.7+Math.sin(j*2.4)*(.3+2*(rev*4%1)),.5,.11,.11,.1,0xffbe38))}
 return ()=>{extras.forEach(e=>e.removeFromParent());g.removeFromParent();torso.removeFromParent();for(const [o,p,s,r,geo] of changes){o.position.copy(p);o.scale.copy(s);o.rotation.copy(r);if(geo)o.geometry=geo}}
}
window.niuPortrait=(b,a)=>{
 const l=data.beauty?.looks[club.uid(a)]
 if(l?.some(Boolean))shape(b,l,1)
}
window.niuPose=a=>{
 const id=club.uid(a),l=data.beauty?.looks[id]||[],p=data.play?.[id],r=p?.key==='reveal'?(nowLive()-p.start)/8000:0
 a.niuHeight=1
 if(!l.some(Boolean)&&!(r>0&&r<1))return
 const vals=l.length?l:blank()
 a.niuHeight=(1+.26*vals[23]-.18*vals[24])*(1+.17*vals[10]+.078*vals[15])/(1+.2*vals[25])
 undo.push(shape(a.body,vals,reduced?1:nowLive()/1000,r<1?r:0))
}
window.undoNiu=()=>{while(undo.length)undo.pop()()}
window.niuStudio=atBeach=>{
 const a=mineActor(),id=myUid()
 if(!a||!data.beauty)return club.toast('Open your personal link and connect first.')
 if(dialog.open)dialog.close()
 const modal=add(document.body,'dialog','','niu'),mine=data.beauty.mine||{slots:{},rev:0}
 let base=mine.look||blank(),draft=base.slice(),angle=0,scale=1,before=false,selected=0,mode=0,busy=false,timer,audio
 const ui=(p,text,fn)=>{let b=actionButton(p,text,fn);b.type='button';return b}
 const header=add(modal,'header');add(header,'b','NIU NIU   ✦   BEAUTY STUDIO');add(header,'em','AESTHETIC & PLASTIC SURGERY HOSPITAL')
 const sound=add(header,'label','Sound '),toggle=add(sound,'input');toggle.type='checkbox';toggle.id='niuSound'
 const dirty=()=>draft.some((v,i)=>v!==base[i])
 const leave=()=>{if(!busy)modal.close()}
 function requestLeave(){
 if(busy)return
 if(!dirty())return leave()
 if(!confirm('Leave without saving your changes? Choose Cancel to keep editing.'))return
 leave()
 }
 modal.oncancel=e=>{e.preventDefault();requestLeave()}
 ui(header,'LEAVE HOSPITAL',requestLeave)
 const grid=add(modal,'div','','niuGrid'),left=add(grid,'section'),stage=add(grid,'article'),right=add(grid,'section')
 const mirror=add(stage,'div','','mirror'),canvas=add(mirror,'canvas'),context=canvas.getContext('2d')
 canvas.width=560;canvas.height=640
 const dr=add(mirror,'div','','doctor')
 dr.innerHTML='<svg viewBox="0 0 100 130"><path fill="white" stroke="#ddac71" d="M10 128Q5 72 50 79Q98 74 91 128Z"/><rect x="17" y="19" width="66" height="65" rx="25" fill="#ffdebb"/><path fill="#512944" d="M15 54Q-7 2 30 13L33 0L52 10L85 2Q100 56 73 42L66 25Q43 48 15 36"/><g stroke="#ca8c31" stroke-width="4" fill="#fff"><circle cx="33" cy="51" r="14"/><circle cx="67" cy="51" r="14"/></g><circle cx="34" cy="51" r="4"/><circle cx="66" cy="51" r="4"/><path fill="white" stroke="#94214f" d="M32 67H68Q50 90 32 67"/><path fill="#f46893" d="M29 85L71 103V85L29 103Z"/></svg>Dr. Niu Niu'
 const hint=add(stage,'strong','Ready for your next iconic look?'),nav=add(stage,'div','','niuNav')
 const footer=add(modal,'footer')
 const preview=model(a,club.wardrobe(id)),room=studio();room.add(preview)
 const chair=group(room,0,0,0)
 box(chair,0,.43,0,1.65,.32,1.17,0xe48ba4,.15)
 box(chair,0,1.18,-.56,1.62,1.73,.26,0xf7abbd,.13)
 box(chair,0,.23,0,.24,.45,.24,0xd2a259)
 box(chair,0,.04,0,1.18,.08,.75,0xd2a259)
 for(let s of [-1,1])box(chair,s*.76,.72,.02,.18,.38,1,0xffc8ce,.09)
 let seated=false,reveal
 function sit(on){
 seated=on
 for(let parent of [preview,preview.getObjectByName('baliLook')]){
 if(!parent)continue
 for(let o of parent.children)if(o.isGroup&&Math.abs(o.position.x)===.17&&o.position.y===.6)o.rotation.x=on?-1.22:0
 }
 }
 let pointer=null,frame=0
 canvas.style.touchAction='none'
 canvas.onpointerdown=e=>{pointer=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
 if(pointer===null)return
 angle+=(e.clientX-pointer)*.017;pointer=e.clientX
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(modal.open)paint()})
 }
 canvas.onlostpointercapture=()=>pointer=null
 const caption=add(mirror,'span','AFTER • Drag to rotate','niuCaption')
 function paint(){
 const b=preview
 const l=before?base:draft
 const restore=shape(b,l,1);b.rotation.y=angle;chair.visible=seated;chair.rotation.y=angle
 b.updateMatrixWorld(true)
 const bounds=new T.Box3(),tmp=new T.Box3()
 b.traverseVisible(o=>{if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bounds.union(tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))}})
 if(seated)bounds.expandByObject(chair);const center=bounds.getCenter(new T.Vector3()),sz=bounds.getSize(new T.Vector3()),h=Math.max(2.85,sz.y,sz.x*1.15)*.56/scale
 const cam=new T.OrthographicCamera(-h*.875,h*.875,h,-h,.01,80)
 cam.position.copy(center);cam.position.z+=20;cam.lookAt(center)
 caption.textContent=(before?"BEFORE":"AFTER")+" • Drag to rotate";portrait.setSize(560,640);portrait.render(room,cam);context.clearRect(0,0,560,640);context.drawImage(portrait.domElement,0,0,560,640);restore()
 }
 for(const [i,n] of ['Front','Side','Back'].entries())ui(nav,n,()=>{angle=i*Math.PI/2;paint()})
 for(const n of ['Before','After'])ui(nav,n,()=>{before=n==='Before';paint()})
 for(const d of [-1,1])ui(nav,d<0?'Zoom −':'Zoom +',()=>{scale=Math.max(.6,Math.min(2,scale+d*.2));paint()})
 const levels=['Remove effect','Natural','Extreme','Ridiculous']
 function set(i,k){for(let pair of exclusions)if(pair.includes(i))for(let j of pair)draft[j]=0;draft[i]=k;before=false}
 function reset(){draft=base.slice();before=false;draw()}
 async function save(slot,label,exit=false){
 if(busy||myUid()!==id)return
 const intended=draft.slice();busy=true;hint.textContent='Saving…'
 left.inert=right.inert=footer.inert=true;const ok=await command('beauty','',{look:intended,slot,label,rev:mine.rev})
 left.inert=right.inert=footer.inert=false;busy=false;if(!modal.open)return
 if(ok&&(!data.beauty.mine||data.beauty.mine.rev<=mine.rev))await window.pullWorld()
 if(!ok||!data.beauty.mine||!intended.every((n,i)=>data.beauty.mine.look[i]===n&&data.beauty.looks[id]?.[i]===n)){
 left.inert=false;draw();hint.textContent='Not confirmed. Reopen to check your saved look.';return
 }
 Object.assign(mine,data.beauty.mine);base=mine.look;draft=base.slice();before=false;render(0);if(exit){leave();club.toast('Look saved • Now wearing it on every map');return}draw();hint.textContent='Saved • Your look is live!'
 }
 function original(){if(confirm('Would you like to restore your original appearance?')){draft=blank();save()}}
 function previous(){if(mine.previous){draft=mine.previous.slice();save()}else reset()}
 function run(random){
 if(random){
 draft=blank();const count=3+Math.floor(Math.random()*4)
 while(draft.filter(Boolean).length<count)set(Math.floor(Math.random()*26),1+Math.floor(Math.random()*3))
 }
 before=!reduced;sit(!reduced);paint();modal.classList.add('doing')
 reveal=setTimeout(()=>{sit(false);before=false;paint()},2700)
 modal.classList.toggle('mystery',random)
 if(!reduced&&window.AudioContext&&$('niuSound')?.checked){
 audio??=new AudioContext()
 ;[392,523,659,784,1046].forEach((hz,i)=>{
 const note=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+.12*i
 note.frequency.value=hz;gain.gain.setValueAtTime(.045,start);gain.gain.exponentialRampToValueAtTime(.0001,start+.45)
 note.connect(gain).connect(audio.destination);note.start(start);note.stop(start+.48)})
 }
 for(let j=0;j<(random?32:16)&&!reduced;j++){
 let star=add(mirror,'i',j%2?'✦':'✧','niuStar')
 star.style.left=Math.random()*95+'%';star.style.top=Math.random()*90+'%';star.style.animationDelay=Math.random()*.6+'s'
 }
 hint.textContent='A little magic…';footer.replaceChildren()
 const finish=()=>{
 clearTimeout(reveal);sit(false);clearTimeout(timer);mirror.querySelectorAll('.niuStar').forEach(e=>e.remove());modal.classList.remove('doing');footer.replaceChildren()
 hint.textContent=random?'OH MY NIU NIU!':'YOUR NEW LOOK IS READY!'
 confirmLook();ui(footer,random?'KEEP THIS LOOK':'SAVE MY LOOK',()=>save())
 ui(footer,random?'TRY AGAIN':'TRY ANOTHER LOOK',()=>random?run(true):draw())
 ui(footer,'RESTORE PREVIOUS LOOK',reset);right.replaceChildren();add(right,'h2',random?'OH MY NIU NIU!':'Before & After');const pair=add(right,'div','','niuPair')
 for(const old of [true,false]){
 before=old;paint()
 const card=add(pair,'div'),copy=add(card,'canvas')
 copy.width=280;copy.height=320;copy.getContext('2d').drawImage(canvas,0,0,280,320);add(card,'b',old?'Before':'After')
 }
 add(right,'p','Only saved looks are visible to others.');left.inert=true
 }
 ui(footer,'CONFIRM & EXIT',()=>{finish();save(undefined,undefined,true)}).className='niuConfirm';ui(footer,'SKIP ANIMATION',finish)
 timer=setTimeout(finish,reduced?80:5200)
 }
 function confirmLook(){ui(footer,'CONFIRM & EXIT',()=>save(undefined,undefined,true)).className='niuConfirm'}
 function draw(){
 if(busy)return
 hint.textContent='Your Face. Your Body. Your Rules.';right.style.visibility="visible";left.inert=false;left.replaceChildren();
 right.replaceChildren();footer.replaceChildren()
 const tabs=add(left,'div','','niuNav')
 ;['Face Makeover','Body Makeover','Full Body Makeover','My Saved Looks'].forEach((n,i)=>{
 ui(tabs,n,()=>{mode=i;selected=i===1?12:0;draw()}).classList.toggle('picked',i===mode)})
 tabs.querySelector('.picked')?.scrollIntoView({block:'nearest',inline:'nearest'});const list=add(left,'div','','niuList')
 if(mode===3){
 for(let i=0;i<5;i++){
 const slot=mine.slots[i],inp=add(list,'input');inp.maxLength=32;inp.value=slot?.label||['Office Look','Beach Look','Party Look','Supermodel Look','Crazy Look'][i]
 ui(list,'Save & wear • '+(i+1),()=>inp.value.trim()?save(i,inp.value):inp.focus())
 if(slot)ui(list,'Preview • '+slot.label,()=>{draft=slot.look.slice();before=false;draw()});if(slot)ui(list,'Wear • '+slot.label,()=>{draft=slot.look.slice();save()})
 }
 }else beautyNames.forEach((n,i)=>{
 if(mode===0&&i>=12||mode===1&&i<12)return
 ui(list,n+(draft[i]?' · '+draft[i]:''),()=>{let y=list.scrollTop,x=list.scrollLeft;selected=i;draw();left.lastChild.scrollTop=y;left.lastChild.scrollLeft=x}).classList.toggle('picked',selected===i)
 })
 add(right,'h2',beautyNames[selected])
 const levelsBar=add(right,'div','','niuNav')
 levels.forEach((n,i)=>ui(levelsBar,n,()=>{let y=list.scrollTop,x=list.scrollLeft;set(selected,i);draw();left.lastChild.scrollTop=y;left.lastChild.scrollLeft=x}).classList.toggle('picked',draft[selected]===i))
 const checks=add(right,'div','','niuChanges')
 draft.forEach((v,i)=>{if(v)ui(checks,beautyNames[i]+' · '+levels[v]+' ×',()=>{set(i,0);draw()})})
 ui(right,'RESTORE PREVIOUS LOOK',previous)
 ui(right,'RESTORE ORIGINAL LOOK',original)
 if(atBeach)ui(right,'SHOW OFF MY NEW LOOK',async()=>{if(dirty()){await save();if(dirty())return}if(await command('bali','',{key:'reveal'})){atBeach=false;leave()}})
 confirmLook();ui(footer,'PREVIEW ANIMATION',()=>run(false));ui(footer,'SURPRISE ME!',()=>run(true))
 ui(footer,'RESET PREVIEW',reset);ui(footer,'CANCEL',requestLeave)
 paint()
 }
 modal.onclose=()=>{cancelAnimationFrame(frame);clearTimeout(reveal);clearTimeout(timer);audio?.close();modal.remove();if(atBeach&&data.play?.[id]?.key==='niu'&&id===myUid())command('bali','',{key:'leave'})}
 modal.showModal();draw()
}
}
