// Delivery is private to the signed-in character. Server time controls eligibility.
{
 const entry=get('parcelBtn'),day=86400000
 let elapsedOffset=0,currentTimer,lastShown=''
 function current(){return all('delivery').find(r=>r.id===me)}
 function left(){return Math.max(0,(current()?.stamp||0)+day-(Date.now()+elapsedOffset))}
 function remaining(){
  const t=Math.ceil(left()/1000)
  return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')).join(':')
 }
 function refresh(){
  entry.hidden=!member()
  if(!member()){lastShown='';return}
  const ready=left()===0
  const label=ready?'✉ Mystery Delivery · 1':'✉ Delivery';if(entry.textContent!==label)entry.textContent=label
  entry.classList.toggle('parcelNew',ready)
  entry.title=ready?'Open your letter':'Next delivery in '+remaining()
  const key=me+'-'+(current()?.stamp||0)
  if(ready&&!document.fullscreenElement&&key!==lastShown&&!dialog.open&&!human(me)?.liveRoom&&!document.hidden){
   lastShown=key
   showLetter()
  }

 }
 window.deliveryTime=now=>{if(now)elapsedOffset=now-Date.now();refresh()}
 setInterval(refresh,1000)
 function showLetter(){
  if(!member())return
  if(left()>0)return reveal(current())
  const id=me,p=panel('You’ve got mail!','ODD.  /  MYSTERY DELIVERY 2.0','parcelView')
  const letter=add(p,'div','✉','envelope')
  add(p,'p','A surprise for '+nameOf(id)+'. Open your letter to discover a new look.')
  add(p,'small','Common 50% · Rare 30% · Epic 15% · Legendary 5%')
  add(p,'p','New items first. Odds rebalance as each tier fills up.')
  const open=btn(p,'Open letter',async()=>{
   if(!member()||id!==me)return
   letter.classList.add('opening')
   try{
    const result=await rpc('openDelivery')
    await sync()
    if(id===me&&letter.isConnected&&dialog.open)reveal(result)
   }finally{letter.classList.remove('opening')}
  },'primary')
  letter.onclick=()=>open.click();btn(p,'Later',()=>dialog.close())
 }
 function reveal(r){
  const data=r?.data||r,i=product(data?.item)
  if(!i?.delivery)return
  const id=me,p=panel(i.name,'MYSTERY DELIVERY   /   '+i.slot.toUpperCase(),'parcelView')
  const badge=add(p,'strong',({Common:'◆',Rare:'◆◆',Epic:'◆◆◆',Legendary:'♛'})[i.rarity]+' '+i.rarity.toUpperCase())
  badge.style.cssText='display:inline-block;padding:6px 13px;border-radius:18px;color:white;letter-spacing:.12em;background:'+({Common:'#52675c',Rare:'#226695',Epic:'#8340aa',Legendary:'#9a5805'})[i.rarity]
  const art=add(p,'div','','parcelArt')
  avatar(art,id,{...wardrobe(id),[i.slot]:i},224)
  const total=inventory().filter(it=>it.delivery).length
  add(p,'p',(data.repeat?'Already collected. ':'Saved to Backpack. ')+'Delivery collection · '+total+' / 50')
  btn(p,isOn(i)?'Put away':'Wear now',async()=>{
   if(id!==me)return
   const remove=isOn(i)
   await save('wear',{id:i.id,data:{remove}})
   dialog.close();toast((remove?'Stored · ':'Wearing · ')+i.name)
  },'primary')
  btn(p,'Backpack',()=>backpack())
  btn(p,'Close',()=>dialog.close())
  const timer=add(p,'small','','parcelTime')
  clearInterval(currentTimer)
  function tick(){
   if(!timer.isConnected||!dialog.open){clearInterval(currentTimer);return}
   if(r.stamp+day<=Date.now()+elapsedOffset){clearInterval(currentTimer);if(current())showLetter();return}
   timer.textContent=left()?'Next letter in '+remaining():'Saved to your backpack'
  }
  currentTimer=setInterval(tick,1000);tick()
 }
 entry.onclick=showLetter
}
