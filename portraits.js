const portrait=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
function studio(){
 let room=new T.Scene(),light=new T.DirectionalLight(0xffedd4,2.2)
 light.position.set(-3,6,7);room.add(light,new T.HemisphereLight(0xfff3e3,0xbca296,2.15));return room
}
function model(a,look,street=false,previewFx=null){
 let b=a.body.clone();b.visible=true;b.position.set(0,0,0);b.scale.setScalar(1);b.rotation.set(0,0,0)
 for(let j=0;j<4;j++)b.children[j].rotation.set(0,0,0)
 const effects=dress(b,look,club.born(club.uid(a)));if(previewFx)previewFx.push(...effects);b.position.y=b.userData.lift
 b.getObjectByName('baliLook')?.removeFromParent()
 for(const leg of [b.children[0],b.children[2]])leg.getObjectByName('baliShoe')?.removeFromParent()

 const bali=street?null:window.beachPortrait?.(a,b)
 if(bali?.userData.swim){for(const o of b.children.slice(0,6))o.visible=false;for(const o of b.children)if(!o.userData.hairstyle&&o.name==='garment')o.visible=false}
 return b
}
window.paintAvatar=(p,a,look,size,street=false)=>{
 let room=studio(),b=model(a,look,street);window.niuPortrait?.(b,a);room.add(b);b.rotation.y=-.43
 let cam=new T.OrthographicCamera(-1.82,1.82,1.72,-1.72,.1,50);cam.position.set(0,2.4,8);cam.lookAt(0,1.32,0)
 if(b.userData.rabbit){cam.zoom=.73;cam.position.y=3;cam.lookAt(0,1.94,0);cam.updateProjectionMatrix()}
 if(size>=150){
  b.visible=true;b.updateMatrixWorld(true)
  const bounds=new T.Box3(),piece=new T.Box3()
  b.traverseVisible(o=>{if(!o.isMesh)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bounds.union(piece.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))})
  if(!bounds.isEmpty()){
   const mid=bounds.getCenter(new T.Vector3()),extent=bounds.getSize(new T.Vector3())
   const width=Math.max(3.48,extent.x*1.13,(extent.y+.18*extent.z)*1.15)
   cam.zoom=3.44/width;cam.position.copy(mid).add(new T.Vector3(0,1.15,9));cam.lookAt(mid);cam.updateProjectionMatrix()
  }
 }
 portrait.setSize(size*2,size*2,false);portrait.render(room,cam)
 let c=add(p,'canvas','','portrait');c.width=c.height=size*2;c.style.width=size+'px';c.setAttribute('aria-label',a.name);c.getContext('2d').drawImage(portrait.domElement,0,0)
}
window.partyRoom=(p,guests,event)=>{
 for(let k=0;k<guests.length;k+=6){
 const room=studio(),stage=add(p,'div','','restaurant'),canvas=add(stage,'canvas'),team=guests.slice(k,k+6),players=[]
 canvas.width=960;canvas.height=486
 let cam=new T.OrthographicCamera(-7,7,3.7,-3.7,.1,60);cam.position.set(0,8,14);cam.lookAt(0,1.5,0)
 const bg=({'Beach':aqua,'Birthday':0xa54b68,'Garden':green})[event.theme]||wine
 box(room,0,-.18,0,24,.36,18,0xc39568);box(room,0,3,-3.6,22,7,.2,bg)
 neon(room,0,3.23,-3.3,5.7,1.1,event.id==='china-2027'?['321 烧烤']: [event.title],'#52121a','#ffde89')
 for(let x of [-6,-4,4,6]){box(room,x,3.5,-2.9,.85,1.09,.85,red,.3);for(let s of [-1,1])box(room,x,3.5+s*.54,-2.9,.45,.16,.45,gold)}
 box(room,0,.86,0,6.6,.25,2.14,0x87332a,.12)
 for(let j=-3;j<=3;j++){box(room,j,1,0,.89,.09,1.14,cream,.04);for(let n=-1;n<=1;n++){box(room,j+n*.22,1.13,0,.2,.2,.57,[green,red,gold,wood][(j+3)%4]);if(j<0)box(room,j+n*.22,1.15,.3,.032,.04,.8,wood)}}
 team.forEach((a,i)=>{
 let b=model(a,club.wardrobe(club.uid(a))),x=[-2,0,2,-4.25,4.25,0][i],z=i<3?-1.46:i===5?2:0
 b.position.set(x,b.userData.lift,z);b.rotation.y=-x*.18;room.add(b);players.push(b);box(room,x,.3,z,.96,.6,.87,ink)
 })
 let label=add(stage,'div','','names');for(let a of team)btn(label,a.name,()=>club.profile(a))
 function draw(t){
 if(!canvas.isConnected||!dialog.open)return
 players.forEach((b,i)=>{let seated=paused||Math.sin(t*.00046+i*4)<.72;b.position.y=seated?.46:.03+b.userData.lift;b.children[0].rotation.x=b.children[2].rotation.x=seated?-1.47:0;b.children[3].rotation.z=paused?0:.3+.31*Math.sin(t*.002+i)})
 portrait.setSize(960,486,false);portrait.render(room,cam);canvas.getContext('2d').drawImage(portrait.domElement,0,0)
 if(!paused&&dialog.open)setTimeout(()=>draw(performance.now()),230)
 }
 draw(0)
 }
}
window.greet=(a,label)=>{focus(a);a.tag.textContent=a.name+' · '+label;setTimeout(()=>a.tag.textContent=a.name,2600)}
$('reset').onclick=()=>{clearPick();switchTo(0)}
window.dressTick=a=>{
 if(a.hero){const pony=a.body.getObjectByName('moonPony');if(pony)pony.rotation.z=.014*Math.sin(elapsed*3)}
 const giant=a.profile.giantBadge&&!a.play&&!a.seat&&!a.jpSuit&&!a.twHide
 if(a.profile.giantBadge)a.hit.classList.toggle('giantHit',!!giant)
 const riding=a.action!=='idle'&&!!a.seat,scale=giant?2.075:riding?(a.action==='tuk'?1.02:1.22):a.profile.manager?1.78:1.5
 window.magicTick?.(a);if(a.play)a.body.position.y=(a.body.userData.lift||0)*scale*(a.play.size??1)*(a.magicScale||1);a.body.scale.setScalar(scale*(a.play?.size??1)*(a.magicScale||1));if(!a.play)a.body.position.y=(a.poseY||0)+(riding||a.action==="sleep"?0:(a.body.userData.lift||0)*a.body.scale.x);a.fx?.forEach(f=>f(elapsed))
 if(a.cloud){
  a.cloud.visible=!a.liveRoom&&!a.seat&&!a.play&&!a.jpSuit&&!a.twHide&&a.action==='idle'&&!a.leaving
  if(a.cloud.visible){
   const ride=a.cloud.userData.china,bob=ride===14?Math.abs(Math.sin(elapsed*4))*1.6:Math.sin(elapsed*(ride===13?1.4:2.4)+a.i)
   a.cloud.position.y=-.11-(a.body.userData.lift||0)
   a.body.position.y+=a.body.scale.x*(.59+.105*bob)
   a.cloud.rotation.z=.04*bob
   for(const leg of a.legs)leg.rotation.x=0
  }
 }
 if(a.envelope){a.envelope.hidden=a.hit.hidden;place(a.envelope,a.root.position.x+1.4,a.root.position.y+scale*2.74,a.root.position.z)}
 if(a.bubble){a.bubble.hidden=a.hit.hidden||!(a.tag.classList.contains('active')||a===chosen);place(a.bubble,a.root.position.x,a.root.position.y+scale*2.75+.94,a.root.position.z)}
}
window.updateCast=()=>{
 for(let r of club.all('person').reverse()){
 let a=people.find(a=>club.uid(a)===r.id)
 if(!a){let p={...r.data,id:r.id,look:details.length,scale:1};details.push(p);spawn(details.length-1,p);a=people.at(-1)}
 Object.assign(a.profile,r.data);a.name=a.tag.title=a.tag.textContent=r.data.name;a.tag.classList.toggle('manager',r.data.manager);a.tag.classList.toggle('giantBadge',!!r.data.giantBadge);a.hit.setAttribute('aria-label',a.name)
 if(![...dept.options].some(o=>o.value===r.data.department))dept.add(new Option(r.data.department,r.data.department))
 }
 for(let a of people){
 let id=club.uid(a),look=club.wardrobe(id);a.monkeyHat=look.head?.polly;a.coinSet=look.regalia;a.coinEvent=club.all('coinMove').find(r=>r.id===id);let birthday=club.born(id),key=JSON.stringify([look,birthday])
 changeFace(a,club.one('expression',id)?.mood||'')
 if(a.lookKey!==key){a.fx=dress(a.body,look,birthday);a.cloud=a.body.getObjectByName("skyCloud");a.lookKey=key}
 if(id===club.current()&&club.unread()){a.envelope??=add(world,'button','','letter');a.envelope.textContent='✉ '+club.unread();a.envelope.onclick=()=>document.getElementById('mail').click()}else{a.envelope?.remove();a.envelope=null}
 let status=club.one('profile',id)?.status
 if(status){a.bubble??=add(world,'span','','bubble');a.bubble.textContent=status}
 else if(a.bubble){a.bubble.remove();a.bubble=null}
 }
 render(0)
}
window.updateCast();window.startClub()

