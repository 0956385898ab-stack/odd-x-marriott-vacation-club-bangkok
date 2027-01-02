{
const stalls=[['Golden Fortune',118,'OPEN CHEST'],['Dim Sum Madness',145,'CATCH!'],['Wok Master',154,'COOK!']]
let busy=false
const pins=stalls.map(([title,x,label],i)=>{
 const b=actionButton(world,title+'\n'+label,()=>playStall(i))
 b.className='baliPin yaoPin';b.dataset.stall=i;b.hidden=true
 return b
})
window.marketFrame=()=>{
 let last=-Infinity
 pins.forEach((b,i)=>{
  const [u,v]=project(stalls[i][1],2,-9)
  b.hidden=u<3||u>97||v<4||v>95
  if(b.hidden)return
  const px=Math.min(world.clientWidth-65,Math.max(65,u*world.clientWidth/100))
  b.style.left=px+'px';b.style.top='calc('+v+'% + '+(Math.abs(px-last)<132?55:0)+'px)'
  last=px
 })
}
async function playStall(i){
 const a=mineActor(),uid=myUid()
 if(!a)return club.toast('Open your personal link to play.')
 if(busy||dialog.open)return
 if(a.liveRoom&&!confirm('Leave your current ride?'))return
 const [title,x]=stalls[i]
 busy=true
 try{
 if(!await command('jump','',{x,z:-7.5,activity:['','dimsum','wok'][i]})||uid!==myUid())return
 window.deferLetter?.();window.locatePerson(a)
 openPanel();dialog.className='yaoGame'
 add(content,'small','YAOWARAT   /   CHINATOWN')
 add(content,'h2',title)
 const msg=add(content,'p',['Unlocking your treasure…','Tap the falling snacks!','Keep tapping the wok!'][i])
 const field=add(content,'div','','yaoField'),player=add(field,'div','','yaoChef')
 window.paintAvatar(player,a,club.wardrobe(uid),156)
 const prop=add(field,'div',['🎁','🧺','🍳'][i],'yaoProp')
 const controls=add(content,'div','','yaoActions')
 actionButton(controls,'EXIT',()=>dialog.close()).className='chip'
 const alive=()=>dialog.open&&field.isConnected&&myUid()===uid
 const again=()=>actionButton(controls,'PLAY AGAIN',()=>{dialog.close();playStall(i)}).className='primary'
 if(!i){
 const result=await club.rpc('yaoGold')
 await club.sync()
 if(!alive())return
 const it=window.goods.find(k=>k.id===result.item)
 prop.textContent='✨';prop.style.left='80%';msg.textContent=it.name+' · Saved in Backpack'
 player.replaceChildren();const look={...club.wardrobe(uid),[it.slot]:it};delete look.regalia
 window.paintAvatar(player,a,look,156)
 const wear=actionButton(controls,club.isOn(it)?'Wearing':'WEAR NOW',async()=>{
 if(club.isOn(it)||uid!==myUid())return
 wear.disabled=true
 try{await club.togglePin(it);wear.textContent='Wearing'}catch(e){club.toast(e.message);wear.disabled=false}
 });wear.className='primary';again();return
 }
 const duration=i===1?15000:10000,start=performance.now()
 let next=0,n=0,score=0
 const count=add(field,'b','','yaoCount')
 if(i===2){
 prop.style.pointerEvents='auto';prop.style.cursor='pointer'
 field.onclick=()=>{
 score++;prop.getAnimations().forEach(a=>a.cancel())
 prop.animate([{transform:'rotate(-18deg)'},{transform:'rotate(25deg) translateY(-25px)'},{transform:'none'}],260)
 const f=add(field,'span',['🍤','🥬','🍜','🌶️'][score%4],'yaoFood')
 f.animate([{transform:'translateY(0)'},{transform:'translate('+ (Math.random()*140-70)+'px,-'+Math.min(210,65+score*12)+'px) rotate(300deg)'},{transform:'translateY(0)'}],600).onfinish=()=>f.remove()
 }}
 function frame(now){
 if(!alive())return
 const t=now-start
 count.textContent=Math.max(0,Math.ceil((duration-t)/1000))+'s  ·  '+score
 if(t>=duration){
 field.onclick=null;field.querySelectorAll('button').forEach(b=>b.remove())
 msg.textContent=(i===1?'Snacks caught · ':'Wok flips · ')+score+'   🎉'
 prop.textContent=i===1?'🥟':'🔥'
 player.animate(i===1?[{transform:'none'},{transform:'scaleY(.4) rotate(30deg)'},{transform:'none'}]:[{transform:'none'},{transform:'translateY(-145px) rotate(360deg)'},{transform:'none'}],1200)
 prop.animate([{transform:'none'},{transform:'scale(2) rotate(120deg)'},{transform:'none'}],1000)
 again();return
 }
 if(i===1&&t>=next){
 next=t+730
 const snack=actionButton(field,['🥟','🍤','🥮','🍥'][n++%4],()=>{
 if(!snack.isConnected)return;snack.remove();score++
 const f=add(field,'span',snack.textContent,'yaoFood')
 f.style.bottom=65+Math.min(17,score)*11+'px'
 })
 snack.onpointerdown=e=>{e.preventDefault();snack.click()}
 snack.style.left=5+Math.random()*73+'%'
 snack.animate([{top:'1%'},{top:'14%',offset:.28},{top:'100%'}],3100).onfinish=()=>snack.remove()
 }
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 }catch(e){club.toast(e.message);if(dialog.classList.contains('yaoGame'))dialog.close()}finally{busy=false}
}
}