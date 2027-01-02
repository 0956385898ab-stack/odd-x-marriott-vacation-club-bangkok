function animalForm(body,layer,it,fx){
 const n=Number(it.id.slice(5))-20,c=parseInt(it.color.slice(1),16),white=0xfff6e7,ink=0x241e32,pink=0xff87a3,gold=0xffab25
 for(const o of body.children)if(o!==layer&&o.name!=='skyCloud'){o.userData.beforeAnimal=o.visible;o.visible=false}
 const g=group(layer,0,0,0),head=group(g,0,n===0?1.57:n===7?1.62:1.27,n===0?0:.38)
 g.name='animalForm'
 const oval=(p,x,y,z,w,h,d,k)=>roundJP(p,x,y,z,w,h,d,k)
 const part=(p,x,y,z,w,h,d,k)=>box(p,x,y,z,w,h,d,k,.06)
 const legs=[],coils=[]
 if(n===0){
  for(let j=0;j<15;j++)coils.push(oval(g,0,.24,0,.29,.245,.29,j%3?c:0xd6ef67))
  part(head,0,-.24,.67,.064,.05,.41,0xf24662)
 }else{
  oval(g,0,n===7?.81:.72,-.13,.62,n===7?.78:.52,.79,c)
  oval(g,0,.73,.39,.49,.49,.32,white)
  for(const d of [-1,1]){
   for(const z of n===7?[.36]:[-.58,.42])legs.push(part(g,d*.34,.24,z,.32,.46,.4,n===7?gold:n===4?ink:white))
   if(n===7)oval(g,d*.64,.91,0,.16,.54,.23,c).rotation.z=d*.38
  }
  if(n!==7){
   const tail=group(g,0,.76,-.76)
   for(let j=0;j<5;j++)oval(tail,0,j*.13,-j*.14,n===3?.24:n===9?.3:.16,.19,.21,n===4||n===5?j%2?ink:c:j===4?white:c)
   fx.push(t=>tail.rotation.y=.48*Math.sin(t*5))
  }
 }
 part(head,0,0,0,1.24,.91,.94,c)
 oval(head,0,-.2,.405,.49,.253,.177,n===0?0xbef381:white)
 for(const d of [-1,1]){
  if(n===6){
   oval(head,d*.72,.04,0,.43,.51,.16,c)
   oval(head,d*.78,.04,.14,.29,.38,.07,pink)
  }else if(n===8){
   for(let j=-1;j<=1;j++)part(head,d*.74,.26*j,0,.49,.12,.16,0xef447e).rotation.z=d*j*.52
  }else if(n!==0&&n!==7){
   const h=n===3?.85:n===4||n===5?.33:.5
   const ear=group(head,d*.415,.4,0);ear.rotation.z=-d*(n===1?.47:.19)
   oval(ear,0,h*.36,0,.205,h*.68,.16,c)
   oval(ear,0,h*.36,.117,.113,h*.46,.064,pink)
  }
  if(n===4||n===7)oval(head,d*.276,.03,.46,.24,.28,.054,white)
  if(n===5)for(let j=0;j<3;j++)part(head,d*.54,.34-j*.21,.48,.19,.069,.055,ink).rotation.z=d*.3
  if(n===2||n===9)for(let j=0;j<2;j++)part(head,d*.54,-.17-j*.1,.51,.47,.025,.036,n===2?white:ink).rotation.z=d*(.15-j*.32)
  oval(head,d*.285,.025,.522,.09,.126,.065,ink)
  oval(head,d*.26,.069,.579,.03,.04,.02,white)
 }
 if(n===6)for(let j=0;j<6;j++)oval(head,0,-.16-j*.11,.58+j*j*.013,.145,.15,.14,c)
 else if(n===7)part(head,0,-.13,.62,.39,.16,.32,gold)
 else if(n!==0)oval(head,0,-.13,.583,.115,.076,.065,[2,3,8].includes(n)?pink:ink)
 fx.push(t=>{
  head.rotation.z=.07*Math.sin(t*3+n)
  g.position.y=Math.abs(Math.sin(t*(n===3?5:3)))*(n===3?.24:.052)
  legs.forEach((l,j)=>l.rotation.x=.23*Math.sin(t*6+j*3))
  coils.forEach((o,j)=>o.position.set(j<9?.61*Math.sin(j*.68+t*.46):.12*Math.sin(t*3+j*.7),j<9?.25:.26+(j-8)*.19,j<9?.46*Math.cos(j*.68+t*.46):0))
 })
 fx.at(-1)(0)
}
function coinCostume(layer,rig,limbs,it,fx){
 const n=Number(it.id.slice(5)),c=parseInt(it.color.slice(1),16),gold=0xffcd52,white=0xfff7df,black=0x211e32,red=0xcf2535,ice=0x81edff
 const sides=[-1,1],b=(...p)=>box(layer,...p),ball=(x,y,z,r,col)=>roundJP(layer,x,y,z,r,r,r,col)
 const trim=[7,9,12,13].includes(n)?ice:n===11?white:gold
 b(0,.92,0,.8,.72,.61,c,.09)
 b(0,.65,0,.83,.12,.64,trim)
 for(const d of sides){
  const leg=rig(limbs[d<0?0:2]),arm=rig(limbs[d<0?1:3])
  box(leg,0,-.22,0,.35,.51,.42,[5,11,15].includes(n)?black:c)
  box(leg,0,-.49,.07,.36,.22,.58,trim)
  box(arm,0,-.14,0,.285,.5,.41,c)
  box(arm,0,-.35,0,.31,.11,.43,trim)
  b(.13*d,1.11,.33,.1,.33,.08,trim).rotation.z=-d*.63
 }
 ball(0,1,.39,.09,trim)
 if([0,1,2,3,7,9,10,12,13,14,17].includes(n)){
  for(let j=0;j<5;j++)b(0,.61-j*.12,0,.83+j*(n===12?.071:.139),.155,.69+j*.065,j===4?trim:c,.065)
  b(0,.38,-.56,1.24,.23,1.05,c).rotation.x=-.38
 }
 if([0,2,4,7,8,12,14,19].includes(n)){
  b(0,2.19,0,1.16,.21,1,trim)
  for(let j=-2;j<=2;j++){
   const h=(n===14?.95:.57)-Math.abs(j)*.18
   b(j*.21,2.27+h/2,.29,.15,h,.19,trim)
   ball(j*.21,2.28+h,.29,.09,n===0?red:c)
  }
 }
 function cape(col){b(0,.91,-.56,1.45,1.54,.14,col).rotation.x=.21}
 function staff(col){b(.72,1,.24,.088,2.04,.088,col)}
 function wing(d,y,col,k){
  const w=group(layer,d*.33,y,-.46);w.name='coinWing'
  for(let j=0;j<5;j++)box(w,d*(.24+j*.235),j*.12,0,.29,.97-j*.09,.14,j%2?col:trim,.07).rotation.z=-d*.48
  fx.push(t=>w.rotation.y=d*(.22+.15*Math.sin(2*t+k)))
 }
 if(n===0){
  b(0,2.54,0,1.78,.13,1.15,gold)
  for(let j=-4;j<=4;j++)for(let k=0;k<(Math.abs(j)>2?6:2);k++)ball(j*.19,2.48-k*.14,.54,.069,k%2?red:gold)
  for(const d of sides)b(.68*d,.84,-.12,.19,1.46,.12,red).rotation.z=d*.23
 }
 if(n===1||n===2||n===9){
  for(let j=0;j<22;j++)ball(Math.sin(j*.286)*.84,1.82+Math.cos(j*.286)*.84,-.55,.091,trim)
  if(n!==9)for(let j=0;j<10;j++)roundJP(layer,.7*Math.cos(j*.628),.09,.65*Math.sin(j*.628),.23,.16,.24,0xff99b6)
  if(n===1)for(let j=-2;j<=2;j++)ball(j*.2,2.12+.24*Math.cos(j*.72),0,.19,0x372537)
  if(n===2){cape(white);ball(.61,.8,.41,.2,white);b(.61,1,.41,.13,.26,.15,white)}
 }
 if(n===3||n===11||n===15){
  b(0,2.16,0,1.38,.13,1.07,black);b(0,2.36,0,1,n===11?.67:.37,.92,n===15?white:black)
  b(0,2.25,0,1.03,.08,.94,trim)
  if(n===3){b(0,2.31,0,2.2,.18,.28,black);b(0,.87,.61,.84,.31,.45,gold);for(let d of sides)ball(.38*d,1,.63,.18,gold)}
  if(n===11){staff(black);ball(.72,1.98,.24,.12,gold);cape(black)}
  if(n===15){b(-.62,.9,.3,.12,.91,.13,red).rotation.z=.55;b(0,.86,.32,.96,.11,.08,white).rotation.z=.48}
 }
 if(n===4){staff(gold);for(let d of sides){ball(d*.54,1.6,0,.22,0xba7137);b(d*.72,2.79,-.13,.14,1.28,.18,red).rotation.z=-d*.51}}
 if([5,8,9].includes(n))for(let d of sides){
  for(let k=0;k<(n===9?3:1);k++)wing(d,1.18-k*.43,n===8?red:c,k)
  if(n!==9)b(d*.46,2.35,.07,.23,n===8?1.15:.69,.32,n===8?red:black).rotation.z=-d*.28
 }
 if(n===5){cape(black);b(0,1.61,.42,1.06,.28,.14,black);for(let d of sides)b(d*.22,1.61,.5,.22,.063,.06,ice)}
 if(n===6){cape(red);staff(0x855439);b(.73,1.77,.21,.95,.57,.65,0x9baac6);for(let d of sides)b(.73+d*.42,1.77,.21,.09,.62,.68,ice)}
 if(n===7){cape(ice);staff(ice);ball(.72,2.06,.24,.23,white)}
 if(n===10||n===13||n===14){for(let j=-3;j<=3;j++)ball(j*.11,1.24+.016*j*j,.34,.064,white)
 if(n===13){b(0,1.34,-.63,1.48,2.12,.13,white);for(let j=0;j<6;j++)ball(.51+.15*Math.sin(j),.96+.16*Math.cos(j),.45,.12,0xff8ba5)}
 if(n===10)for(let d of sides)b(d*.59,.35,-.54,.44,.75,.75,c)
 if(n===14)b(0,.94,.355,.17,.91,.06,gold).rotation.z=.78}
 if(n===12)for(let j=0;j<15;j++)b((j%5-2)*.155,.27+Math.floor(j/5)*.32,.46,.11,.11,.1,j%2?white:ice).rotation.z=.78
 if(n===16){roundJP(layer,0,.93,-.26,.94,1,.74,c);b(0,2.29,0,.21,.64,.22,0x665329).rotation.z=.28
 for(let j=0;j<18;j++){let t=j*Math.PI/9;b(.89*Math.sin(t),1.21+Math.cos(t),-.12,.29,.3,.44,0xafca37).rotation.z=.77-t}}
 if(n===17){for(let d of sides){b(.25*d,1.6,.48,.52,.36,.11,black,.1);ball(.55*d,1.39,.26,.115,gold)}
 for(let j=0;j<9;j++)ball(.27*(j%3-1),.29+Math.floor(j/3)*.235,.45,.075,black)
 b(.76,.53,.05,.54,.48,.33,0x572942)}
 if(n===18){b(0,1,-.41,1.52,2.12,.62,c);b(0,.82,.23,1.46,.91,.64,0x295360);b(0,.92,.56,1.09,.14,.08,black);b(0,.79,.69,.76,.05,.38,0x95e09d);for(let j=0;j<4;j++)b(.23*j-.34,.56,.57,.14,.12,.07,gold)}
 if(n===19){b(0,.91,-.65,1.49,1.35,.52,gold);roundJP(layer,0,.32,.12,.93,.4,.81,gold);roundJP(layer,0,.51,.12,.81,.12,.7,white);b(.78,1,.29,.19,1.46,.15,gold);ball(.78,1.75,.29,.25,white)}
}

{
const bank=group(scene,7,0,-10),brass=0xffc445,inkBlue=0x173431
const slab=(...v)=>box(bank,...v)
slab(0,.2,0,7.6,.38,4.55,brass)
slab(0,1.87,0,7.1,3.3,4,inkBlue)
slab(0,3.6,0,7.65,.32,4.4,brass)
slab(0,3.94,0,6.95,.37,4,inkBlue)
for(let i=-3;i<=3;i++){
 slab(i,1.83,2.06,.16,3.1,.23,brass)
 if(i!==3)slab(i+.5,2.12,2.04,.74,1.77,.1,0xffe2a1)
}
slab(0,1.07,2.22,7.2,.26,.56,brass)
const coin=group(scene,7,6.58,-10)
disc(coin,0,0,0,2.33,.5,brass,36).rotation.x=Math.PI/2
for(const d of [-1,1]){
 disc(coin,0,0,d*.27,1.97,.1,0xb96613,36).rotation.x=Math.PI/2
 for(let j=1;j<12;j++){let t=j*.524;box(coin,-d*1.13*Math.cos(t),1.13*Math.sin(t),d*.37,.57,.48,.17,0xffeb85,.12)}
}
// Office boutique shares the district catalogue and server wallet.
const boutique=group(scene,-1.5,0,-10),rose=0x8c2844,silk=0xffebcf
const tile=(...args)=>box(boutique,...args)
tile(0,.2,0,7.6,.38,4.5,brass)
tile(0,2,-.4,7.1,3.6,3.1,rose)
tile(0,3.88,0,7.55,.31,4.5,brass)
tile(0,4.12,0,7.32,.26,4.25,rose)
tile(0,1.76,1.19,1.82,3.04,.17,inkBlue)
for(const side of [-1,1]){
 tile(side*2.2,1.86,1.24,2.14,2.8,.19,silk)
 tile(side*3.44,1.91,1.95,.22,3.3,.26,brass)
 tile(side*.22,1.8,1.38,.09,.55,.09,brass)
 const rack=group(boutique,side*2.2,.58,1.68)
 box(rack,0,.09,0,1.84,.16,.79,brass)
 box(rack,0,1,0,.14,1.82,.15,inkBlue)
 box(rack,0,1.63,0,1.02,.94,.47,side<0?inkBlue:rose,.12)
 for(const d of [-1,1]){
  box(rack,d*.58,1.62,0,.35,.66,.46,side<0?inkBlue:rose).rotation.z=d*.4
  box(rack,d*.14,1.89,.25,.16,.51,.08,side<0?silk:brass).rotation.z=d*.46
 }
 if(side>0)for(let j=0;j<4;j++)box(rack,0,1.23-j*.25,0,1.06+j*.24,.29,.6,j===3?brass:rose)
}
for(let j=-5;j<=5;j++)tile(j*.66,3.51,2.05,.67,.22,1.58,j%2?rose:silk).rotation.x=.38
const crest=group(boutique,0,4.39,0)
box(crest,0,.42,0,3,.68,.88,brass)
for(let j=-1;j<=1;j++)box(crest,j*1.04,1,0,.8,.8,.78,brass).rotation.z=.785
box(crest,0,.6,.49,.51,.51,.18,rose).rotation.z=.785
const outlet=actionButton(world,'◉ Coin Shop',()=>window.coinShop())
outlet.className='baliPin coinStore officeBoutique'
const station=actionButton(world,'TAKE COIN HERE',()=>window.coinOffice())
station.className='baliPin coinStation'
const shop=actionButton(world,'◉ Coin Shop',()=>window.coinShop())
shop.className='baliPin coinStore'
const act=actionButton(world,'',async()=>{
 const a=mineActor(),it=club.wardrobe(myUid()).regalia
 if(!it||!a||a.liveRoom)return
 try{await club.rpc('coinMove',{id:it.id});await club.sync()}catch(e){club.toast(e.message)}
})
act.className='baliPin coinAction';act.hidden=true
window.coinTravel=()=>command('jump','',{x:-109.5,z:27})
function pin(el,x,y,z){
 const [u,v]=project(x,y,z)
 el.hidden=u<0||u>100||v<0||v>100
 if(!el.hidden){el.style.left='clamp(76px,'+u+'%,calc(100% - 76px))';el.style.top='clamp(24px,'+v+'%,calc(100% - 24px))'}
}
window.coinFrame=()=>{
 coin.rotation.y=elapsed*1.25;coin.position.y=6.58+Math.sin(elapsed*2)*.23
 pin(outlet,-1.5,1.1,-5.1);pin(station,7,1.1,-5.1);
 if(!station.hidden&&!outlet.hidden){
  const gap=8.5*view.clientWidth*zoom/68
  const mid=Math.max(68,Math.min(view.clientWidth-80,project(2.75,1.1,-5.1)[0]*view.clientWidth/100))
  if(gap<166||mid+gap/2>view.clientWidth-80||mid-gap/2<62){
   const x=Math.max(110,Math.min(view.clientWidth-150,mid))
   outlet.style.left=(x-54)+'px';station.style.left=(x+76)+'px'
  }
 }
 pin(shop,-116.5,1.45,21)
 act.hidden=true
}
window.coinPreview=(p,a,i)=>{
 const b=model(a,{regalia:i},true),room=studio()
 window.niuPortrait?.(b,a);room.add(b)
 const cam=new T.OrthographicCamera(-2.23,2.23,2.18,-2.18,.1,50)
 cam.position.set(0,2.3,8);cam.lookAt(0,1.42,0)
 const cv=add(p,'canvas');cv.width=cv.height=440;let start=performance.now(),last=0
 function draw(now){
  if(!cv.isConnected||!dialog.open)return
  if(now-last>70){last=now;b.rotation.y=-.32+(paused?0:Math.max(0,now-start-1500)*.00067);portrait.setSize(440,440,false);portrait.render(room,cam);cv.getContext('2d').drawImage(portrait.domElement,0,0)}
  if(!paused)requestAnimationFrame(draw)
 }
 draw(start+80)
}
const colors=[0xffd384,0xff8abd,0xffb9ea,brass,0xffe9a3,0x6b46c3,0x67dcff,0xcef6ff,0xff4722,0xfff4ad,0xff285c,brass,0x66ffff,0xff89c4,brass,0xff5730,0xbacf42,0xff71b5,0x75e88a,brass]
window.coinPose=a=>{
 const it=a.coinSet,p=a.root.position,move=a.coinEvent
 if(a===mineActor()&&it&&!a.liveRoom&&a.root.visible&&!window.beachSuitName(a)){
  if(act.textContent!==it.move)act.textContent=it.move
  pin(act,p.x+4.9,p.y+.65,p.z+2.1)
 }
 const age=(nowLive()-(move?.stamp||0))/1000
 if(!it||move?.data.item!==it.id||age<0||age>=4||a.liveRoom||window.beachSuitName(a)){
  if(a.showFx){a.showFx.removeFromParent();a.showFx=null}
  return
 }
 const n=+it.id.slice(5),t=age/4,c=colors[n]??parseInt(it.color.slice(1),16)
 if(!a.showFx){
  const g=a.showFx=group(a.root,0,0,0)
  for(let j=0;j<(it.price===100?30:17);j++){
   const col=j%4?c:0xffffff
   if(n===3||n===19)disc(g,0,0,0,.18,.065,col,10)
   else if(n===18)box(g,0,0,0,.48,.27,.04,c)
   else if(n===6)box(g,0,0,0,.1,1.23,.11,col)
   else box(g,0,0,0,.19,n===2||n===13?.35:.19,.14,col)
  }
 }
 const parts=a.showFx.children,amp=Math.sin(Math.PI*t),f=age*5
 for(const [j,o] of parts.entries()){
  const u=j/parts.length*6.283,v=(t+j*.618)%1,r=(it.price===100?3:2.2)*amp
  let x=r*Math.sin(u+f),y=1.7+1.6*Math.cos(u+f),z=r*Math.cos(u+f)
  if(n===0){x=r*Math.sin(u);y=2.2+Math.cos(u)*r;z=.4*Math.sin(f)}
  if(n===2){x=Math.cos(u)*r+.47*Math.sin(f);y=5*(1-v);z=r*Math.sin(u)}
  if(n===8){x=r*v*Math.sin(u+v*5);y=v*5;z=r*v*Math.cos(u+v*5)}
  if(n===14){x=r*Math.sin(u+f);y=2+Math.sin(u*3+f);z=r*Math.cos(u+f)}
  if(n===1){x=r*Math.sin(u);z=r*Math.cos(u);y=.36+amp*Math.abs(Math.sin(u*5))}
  if(n===19){x=r*v*Math.sin(u+f);z=r*v*Math.cos(u+f);y=.25+v*4}
  if([3,6,7,17,18].includes(n)){x=r*Math.sin(u);y=(1-v)*6;z=r*Math.cos(u)}
  if(n===5||n===9){x=(j%2?1:-1)*r*v;y=2+v*Math.sin(f)*1.6;z=.2}
  if(n===11){x=r*.54*Math.sin(u);z=.5*Math.cos(u);y=3.96+Math.cos(u)*.54+amp}
  if(n===15){x=(j%2?1:-1)*v*r;y=2.5+v*Math.sin(f);z=.65}
  if(n===10){x=1.8*Math.pow(Math.sin(u),3)*amp;y=2.7+amp*(1.4*Math.cos(u)-.6*Math.cos(2*u)-.26*Math.cos(3*u));z=1.1}
  if(n===17){x=r*Math.sin(u+f);y=2.3+Math.cos(2*u)*.4;z=r*Math.cos(u+f)}
  if(n===12||n===13){x=Math.cos(u)*v*r;y=1.5+Math.sin(u)*v*r+(n===13?2*amp:0);z=v}
  o.position.set(x,y,z);o.rotation.z=u+f;o.rotation.x=f;o.scale.setScalar(amp)
 }
 if(n===5||n===9)a.body.traverse(o=>{if(o.name==='coinWing'){const old=o.rotation.y;o.rotation.y=amp*Math.sin(f)*.98;coinUndo.push(()=>o.rotation.y=old)}})
 const b=a.body,rot=b.rotation.clone(),pos=b.position.clone(),arm=a.arms[1],old=arm.rotation.clone()
 if(it.special!=null){
 const k=it.special
 if(k<2){b.position.y+=amp*(k?2.35:3.3);b.rotation.z+=amp*Math.sin(f)*.44;b.rotation.x+=amp*(k?.58:-.37)}
 else if(k%2){b.rotation.y+=Math.PI*t*2;b.position.y+=amp*.47;arm.rotation.z+=amp}
 else if(k===2||k===10)b.rotation.x+=amp*.83
 else{arm.rotation.x=-2.3*amp;b.rotation.z+=.15*amp*Math.sin(f)}
 }else if(it.animal){
  const k=n-20
  b.rotation.y+=k===0||k===4?t*6.283:Math.sin(f)*amp*.39
  b.rotation.z+=amp*Math.sin(f*(1+k*.13))*(k===7?.48:.18)
  b.position.y+=amp*(k===3||k===9?3.4:1.2)*Math.abs(Math.sin(t*Math.PI*(1+k%3)))
  b.rotation.x+=amp*[.3,-.36,.55,.1,.12,-.75,-.5,.1,.3,-.25][k]
 }
 else if(n===4||n===16){b.rotation[n===4?'x':'y']+=t*Math.PI*(n===4?2:6);b.position.y+=amp*(n===4?4.5:.8)}
 else if(n===11){b.rotation.x+=.62*amp;arm.rotation.x=-2.6*amp}
 else if(n===15){arm.rotation.x=-1.5;arm.rotation.z=Math.sin(f)}
 else if(n===14||n===17){b.rotation.y+=Math.sin(f)*.8;arm.rotation.z=1.8}
 else{arm.rotation.x=-2*amp;b.position.y+=amp*.34}
 coinUndo.push(()=>{b.rotation.copy(rot);b.position.copy(pos);arm.rotation.copy(old)})
}
const coinUndo=[]
window.restoreCoinPose=()=>{while(coinUndo.length)coinUndo.pop()()}
}
