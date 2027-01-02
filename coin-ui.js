{
const sets=goods.filter(i=>i.coin&&i.china==null).sort((a,b)=>b.price-a.price)
let timer
function page(title){
 clearInterval(timer)
 const p=panel(title,'ODD.   /   COIN CLUB','coinPage')
 dialog.addEventListener("close",()=>window.deferLetter?.(),{once:true})
 const bal=add(p,'div','Checking balance…','coinBalance')
 btn(p,'Exit',()=>dialog.close())
 return {p,bal}
}
function balance(el,w){el.textContent='◉  '+w.balance+' Coins'}
window.coinOffice=async()=>{
 const id=me,{p,bal}=page('Take Coin Here')
 const rules=add(p,'div','','coinRules')
 add(rules,'div','10','coinSeal')
 add(rules,'h3','10 free Coins every 24 hours')
 add(rules,'p','Start with 30 welcome Coins, once per player. Each time you collect 10 Coins, the next 24-hour countdown begins. Your balance never expires.')
 add(rules,'p','Choose Coin Shop next door in the Office or at The Elite Collection in the Shopping District. Each game also gives 10 Coins once every 24 hours. Each game has its own clock. Redeem 42 sets for 50–150 Coins. Performance awards have separate eligibility rules.')
 if(!member()){bal.textContent='Visitor preview';locked(p);return}
 const claim=btn(p,'Collect 10 Coins',async()=>{
  if(id!==me)return
  const w=await rpc('collectCoins')
  if(id!==me||!bal.isConnected)return
  show(w);setTimeout(()=>{if(w.last)claim.disabled=true},0);toast(w.changed?'10 Coins added!':'Already collected.')
 },'primary')
 claim.disabled=true
 const line=add(p,'p','','coinTime')
 btn(p,'Open Office Coin Shop',()=>window.coinShop(),'primary')
 btn(p,'Go to Elite · Coin Shop →',async()=>{
  if(id!==me)return
  const a=human(id)
  if(a.liveRoom&&!confirm('Leave your current activity to visit the Coin Shop?'))return
  if(!await window.coinTravel())return
  if(id===me&&bal.isConnected)window.coinShop()
 })
 function show(w){
  balance(bal,w);clearInterval(timer)
  const offset=w.now-Date.now()
  function tick(){
   if(!bal.isConnected||!dialog.open||id!==me){clearInterval(timer);return}
   const n=Math.max(0,Math.ceil((w.last+86400000-Date.now()-offset)/1000))
   claim.disabled=n>0
   line.textContent=n?'Next collection in '+[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':'):'Ready to collect'
  }
  tick();timer=setInterval(tick,1000)
 }
 try{const w=await rpc('wallet');if(id===me&&bal.isConnected)show(w)}catch(e){bal.textContent=e.message}
}
window.coinShop=async(mode)=>{
 const china=mode==='china'
 const id=me,{p,bal}=page(china?'CHINA COIN SHOP':'Coin Shop')
 if(member())btn(p,'My purchased sets',()=>backpack('Coin Shop'))
 if(china)add(p,'strong','CHINA EXCLUSIVE COLLECTION · RARITY: RARE')
 else btn(p,'Elite Awards',()=>storeView(8))
 let w={balance:0},busy=false
 if(member()){
 try{w=await rpc('wallet')}catch(e){bal.textContent=e.message;return}
 if(!bal.isConnected||me!==id)return
 balance(bal,w)
 }else bal.textContent='Visitor preview'
 window.fitShop(p,(china?goods.filter(i=>i.china!=null):sets).map(i=>{
 const have=()=>!!one('claim',id+'_'+i.id)
 return {item:i,price:i.price,owned:have,worn:()=>member()&&isOn(i),lock:()=>!have()&&w.balance<i.price?china?'NOT ENOUGH COINS':'Collect '+(i.price-w.balance)+' more Coins.':'',commit:async()=>{
 if(have())return togglePin(i)
 w=await rpc('redeemCoins',{id:i.id});balance(bal,w);await sync();if(!have())throw Error(w.balance<i.price?'NOT ENOUGH COINS':'Purchase not confirmed. Try again.')
 }}
 }))
}
}
