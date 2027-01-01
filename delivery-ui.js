// Delivery is private to the signed-in character. Server time controls eligibility.
{
 const entry=get('parcelBtn'),day=86400000
 let elapsedOffset=0,currentTimer,lastShown=''
 let welcomed='',worldReady='',away=0,holdUntil=0
 const guestInvite=new URLSearchParams(location.hash.slice(1)).has('rsvp')

 window.postArrival=(uid,data)=>{
  if(!uid||uid!==me)return
  worldReady=uid
  const a=data.moves[uid]
  if(a?.jump&&a.stamp===data.now&&away&&Date.now()-away>90000)welcomed=''
  away=0
  refresh()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now()})
 function welcome(){
  const owner=me
  welcomed=owner
  if(dressGift&&!pollyGift){
   const p=panel('For Polly, with love','SPECIAL DELIVERY   /   № 02','parcelView clubPost')
   p.prepend(add(p,'div','✉','postSeal'))
   add(p,'p','A little sunshine, just for you.','postHello')
   add(p,'p','Your buttercream halter dress has a softly gathered waist and a full skirt with tiny pleats. Your monkey hat, bubbles and banana ride will stay in Backpack.')
   btn(p,'Confirm & wear my dress',async()=>{
    if(owner!==me)return
    await save('openDress')
    if(owner!==me)return
    holdUntil=Date.now()+20000
    dialog.close();window.locatePerson(human(me));window.viewSelf()
   },'primary').id='acceptDress'
   return
  }
  if(pollyGift){
   const p=panel('A surprise for Polly','SPECIAL DELIVERY   /   2027','parcelView clubPost')
   p.prepend(add(p,'div','✉','postSeal'))
   add(p,'p','Happy New Year, Polly! A little monkey is here to give you a great big hug.','postHello')
   add(p,'p','Open your gift to put on a bubble top, a sunny yellow puff skirt, giant rainbow bubbles and a monkey hug hat. Your giant banana ride is waiting, too!')
   add(p,'p','All five pieces are yours forever. Change them separately in Backpack.')
   btn(p,'Confirm & wear all five',async()=>{
    if(owner!==me)return
    await save('openPolly')
    if(owner!==me)return
    window.pollyRevealUntil=performance.now()+15000;holdUntil=Date.now()+15000
    dialog.close();window.locatePerson(human(me));toast('All five gifts saved to Backpack!');if(dressGift)welcomed=''
   },'primary').id='acceptPolly'
   return
  }
  const p=panel('What’s new in our world?', 'ODD.   /   CLUB POST   ·   01','parcelView clubPost')
  const seal=add(p,'div','✉','postSeal')
  seal.setAttribute('aria-hidden','true')
  p.prepend(seal)
  add(p,'p','Hi '+nameOf(owner)+'! Here are a few things to try today.','postHello')
  const gift=inventory().find(it=>it.cloud)
  if(gift){
   const card=add(p,'div','','postGift')
   card.style.setProperty('--sky',gift.color)
   add(card,'span','☁')
   const copy=add(card,'div')
   add(copy,'strong',gift.name)
   add(copy,'p','Yours to keep · Backpack → Accessories')
   btn(card,isOn(gift)?'Keep riding':'Ride my cloud',async()=>{
    if(owner!==me)return
    if(!isOn(gift))await togglePin(gift)
    if(owner===me){dialog.close();window.locatePerson(human(me))}
   },'primary')
  }
  const list=add(p,'div','','postList')
  for(const [title,copy] of [
   ['New · ODD. Coin Club','Find TAKE COIN HERE in the Office. Collect 10 Coins every 24 hours and visit the Coin Shop at The Elite Collection for 20 full outfits with signature moves.'],
   ['A new look on Shopping Street','Try 12 new styles at the Hair Studio, from waist-length hair to twin braids. Pair white tails with black frames, tuxedo trousers and flip-flops.'],
   ['Mystery Delivery 2.0','20 new exclusives! Try hairstyles, tops, trousers, shoes and full outfits. Open My Delivery Collection to revisit past gifts.'],
   ['All aboard the Dragon Express','Board at any of the 13 stations. Choose Leave Express to get off near the closest stop.'],
   ['A different starting point','Your next visit may start in a different district. Tap Find Me to see where you landed.']
  ]){
   const line=add(list,'div')
   add(line,'strong',title);add(line,'p',copy)
  }
  const actions=add(p,'div','','postActions')
  btn(actions,'Try new hairstyles',()=>{if(owner===me)storeView(6)},'primary')
  btn(actions,'Visit Shopping District',()=>{if(owner!==me)return;dialog.close();const go=get('go');go.value='Shopping District';go.onchange()})
  btn(actions,'Back to the world',()=>dialog.close())
  dialog.addEventListener('close',()=>{holdUntil=Date.now()+6000},{once:true})
 }
 function current(){return all('delivery').find(r=>r.id===me)}
 function left(){return Math.max(0,(current()?.stamp||0)+day-(Date.now()+elapsedOffset))}
 function remaining(){
  const t=Math.ceil(left()/1000)
  return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')).join(':')
 }
 function refresh(){
  entry.hidden=!member()
  if(!member()){lastShown=worldReady=welcomed='';return}
  const ready=left()===0
  const label=ready?'✉ Mystery Delivery · 1':'✉ Delivery';if(entry.textContent!==label)entry.textContent=label
  entry.classList.toggle('parcelNew',ready)
  entry.title=ready?'Open your letter':'Next delivery in '+remaining()
  const key=me+'-'+(current()?.stamp||0)
  if(worldReady!==me||Date.now()<holdUntil)return
  if(welcomed!==me&&!guestInvite){
   if(!dialog.open&&!document.hidden&&!human(me)?.liveRoom&&human(me))welcome()
   return
  }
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
  letter.onclick=()=>open.click();btn(p,'My Delivery Collection',collection);btn(p,'Later',()=>dialog.close())
 }
 function reveal(r){
  const data=r?.data||r,i=product(data?.item)
  if(!i?.delivery)return
  const id=me,p=panel(i.name,'MYSTERY DELIVERY   /   '+i.slot.toUpperCase(),'parcelView')
  const badge=add(p,'strong',({Common:'◆',Rare:'◆◆',Epic:'◆◆◆',Legendary:'♛'})[i.rarity]+' '+i.rarity.toUpperCase())
  badge.style.cssText='display:inline-block;padding:6px 13px;border-radius:18px;color:white;letter-spacing:.12em;background:'+({Common:'#52675c',Rare:'#226695',Epic:'#8340aa',Legendary:'#9a5805'})[i.rarity]
  const art=add(p,'div','','parcelArt')
  previewGift(art,id,i)
  const total=inventory().filter(it=>it.delivery).length
  add(p,'p',(data.repeat?'Already collected. ':'Saved to Backpack. ')+'Delivery collection · '+total+' / '+window.deliveryGoods.length)
  btn(p,isOn(i)?'Put away':'Wear now',async()=>{
   if(id!==me)return
   const remove=isOn(i)
   await save('wear',{id:i.id,data:{remove}})
   dialog.close();toast((remove?'Stored · ':'Wearing · ')+i.name)
  },'primary')
  btn(p,'My Delivery Collection',collection)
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
 function previewGift(art,id,i){
  const look=wardrobe(id)
  if(i.slot==='suit'){delete look.top;delete look.bottom}
  if(['top','bottom'].includes(i.slot))delete look.suit
  look[i.slot]=i
  const a=human(id)
  if(a)window.paintAvatar(art,a,look,204,true)
 }
 function collection(){
  if(!member())return
  clearInterval(currentTimer)
  const owner=me,p=panel('My Delivery Collection','MYSTERY DELIVERY  /  YOUR GIFTS','parcelView giftArchive')
  const gifts=all('claim').filter(r=>r.recipient===owner&&product(r.data.item)?.delivery).sort((a,b)=>b.stamp-a.stamp)
  add(p,'p',gifts.length+' / '+window.deliveryGoods.length+' collected · Newest first')
  btn(p,'Back to Delivery',showLetter)
  btn(p,'Close',()=>dialog.close())
  if(!gifts.length){add(p,'p','Open your first letter to start your collection.');return}
  const main=add(p,'div','','giftLayout'),card=add(main,'div','','giftDetail'),list=add(main,'div','','giftList')
  const date=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',day:'numeric',month:'short',year:'numeric'})
  function choose(r){
   if(owner!==me)return
   const i=product(r.data.item)
   for(const el of list.children)el.setAttribute('aria-pressed',String(el.dataset.gift===i.id))
   card.replaceChildren()
   add(card,'small',i.rarity+' · '+i.slot)
   add(card,'h3',i.name)
   previewGift(add(card,'div','','parcelArt'),owner,i)
   btn(card,isOn(i)?'Put away':'Wear now',async()=>{
    if(owner!==me)return
    list.inert=true
    try{await togglePin(i);if(card.isConnected&&me===owner)choose(r)}finally{list.inert=false}
   },'primary')
  }
  for(const r of gifts){
   const i=product(r.data.item),b=btn(list,i.name,()=>choose(r),'giftItem')
   b.dataset.gift=i.id;b.style.borderLeft='5px solid '+i.color
   add(b,'span',i.rarity+' · '+date.format(r.stamp))
  }
  choose(gifts[0])
 }
 window.deferLetter=()=>{holdUntil=Date.now()+60000}
 entry.onclick=showLetter
}
