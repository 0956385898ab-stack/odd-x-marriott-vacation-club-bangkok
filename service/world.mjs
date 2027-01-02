import {hostUpdate} from './guides.mjs'
import {gameCoins} from './coins.mjs'
import southwest from '../southwest.json' with {type:'json'}
import {changeLook,beautyView} from './niu.mjs'
import {beach,resetBali,baliAction,baliMove} from './bali.mjs'
import {advanceF,movedF,touchF,insideF} from './forbidden.mjs'
import {hkStart,hkInput} from './hk.mjs'
import {wCaps,magic} from './witch.mjs'
import {taiwanAccess,sites,tcaps,prepareTW,validateTW,beginTW,doTW,finishTW,publicSky,twView} from './taiwan.mjs'
import {japan,japanAction,arriveJapan,completeJapan} from './japan.mjs'
const stops=[[0,0],[60,0],[136,9],[211.5,3],[219,111],[96,105],[0,118.5],[-135,118.5],[-306,12],[-240,25.5],[-135,0],[-69,0],[0,31.5]]
function railExit(index,twOK,stamp){const [x,z]=Number.isInteger(index)&&(index!==5||twOK)&&stops[index]||stops[0];return {jump:true,x,z,stamp}}
const caps={skyrail:8,...wCaps,...tcaps,...japan,dino:2,run:8,fans:7,mystery:6,king:1,disco:15,mega:16,claw:4,cake:5,keys:6,cannon:6,bounce:4,sumo:2,boat:10,ship:5,pool:3,cars:5,tuk:3,coaster:3}
const durations={skyrail:0,dino:90000,mystery:6100,mega:35000,ufo:19200,claw:4600,disco:30000,space:0,boat:45000,ship:30000,pool:60000,cars:30000,tuk:90000,coaster:30000}
function requireOK(v,msg='Not permitted'){if(!v)throw Error(msg)}
function find(w,user){return Object.values(w.rooms).find(r=>r.seats.some(p=>p.uid===user))}
function add(w,user,id,preferred){
 requireOK(!find(w,user),'Leave your current ride first.')
 const r=w.rooms[id]??={id,seats:[],start:0,end:0,round:crypto.randomUUID()}

 requireOK(r.seats.length<caps[id],'Ride is full')
 let slot=preferred??0;while(r.seats.some(p=>p.slot===slot))slot++
 let order=r.count||0
 if(r.start&&['run','cannon'].includes(id)){r.count=order+1;r.end+=id==='run'?8000:5000}
 r.seats.push({uid:user,slot,mode:0,order});delete w.moves[user]
}
function remove(w,user){
 let r=find(w,user);if(!r)return
 if(r.id==='mystery'&&r.owner===user)delete r.owner
 r.seats=r.seats.filter(p=>p.uid!==user)
 if(r.id==='dohyo'&&!r.winner){r.score=0;r.bell=0;r.end=0}
 if(!r.seats.length)delete w.rooms[r.id]
}
function signal(self,kind,users){
 for(let socket of self.ctx.getWebSockets())try{let id=socket.deserializeAttachment();if(id&&(!users||users.includes(id)))socket.send(kind)}catch{}
}
export async function world(self,input){
 const storage=self.ctx.storage
 let w=await storage.get('arena')||{rooms:{},moves:{},seen:{},invites:[],wins:{}},now=Date.now(),changed=false
 if(resetBali(w))changed=true
 for(const [id,p] of Object.entries(w.bali.play))if(p.key==='reveal'&&now>=p.start+8000){baliAction(w,id,{key:'leave'},now);changed=true}
 prepareTW(w)
 w.magic??={pets:{},bags:{},gear:{},fx:{}}
 w.magic.spins??={};w.magic.portal??={}
 if(!w.magic.town){
  for(const uid in w.magic.fx)delete w.magic.fx[uid]
  for(const id of ['wc','wk','wm','wr','wf','wh','wp','ws'])if(w.rooms[id]){
   for(const p of w.rooms[id].seats)w.moves[p.uid]={x:-135,z:118.5,jump:true,stamp:now}
   delete w.rooms[id]
  }
  for(const [uid,p] of Object.entries(w.moves))if(['wc','wk','wm','wr','wf','wh','wp','ws'].includes(p.ride)||p.x< -58&&p.z>144)w.moves[uid]={x:-135,z:118.5,jump:true,stamp:now}
  w.magic.town=true;changed=true
 }
 for(const [k,v] of Object.entries(w.magic.fx))if(v.end<=now){delete w.magic.fx[k];changed=true}
 if(w.tw.lanterns.some(v=>v.end<=now)){w.tw.lanterns=w.tw.lanterns.filter(v=>v.end>now);changed=true}
 for(const [uid,m] of Object.entries(w.moves))if(m?.ride==='pop'){w.moves[uid]={x:90,z:100,jump:true,stamp:now};changed=true}
 if(w.rooms.pop){for(const p of w.rooms.pop.seats)w.moves[p.uid]={x:90,z:100,jump:true,stamp:now};delete w.rooms.pop;changed=true}
 w.guides??={allowed:{},ready:{},cool:{},next:0};w.cnWin??={};w.cnRewards??={};w.cnForms??={}
 for(const [uid,p] of Object.entries(w.cnForms))if(p.until<=now){
 w.cnRewards[uid]={...await gameCoins(self.env.DB,uid,'fungi',now),at:now}
 delete w.cnForms[uid];changed=true
 }
 for(const id of ['space','ufo']){
 for(const p of w.rooms[id]?.seats||[]){w.moves[p.uid]={jump:true,x:-240,z:25.5,stamp:now};changed=true}
 delete w.rooms[id]
 }
 w.invites=w.invites.filter(i=>!['space','ufo'].includes(i.game))
 w.forms??={};w.fortunes??={};w.japanWins??={}
 for(const [uid,f] of Object.entries(w.forms))if(f.end<=now)delete w.forms[uid]
 for(let [user,time] of Object.entries(w.seen))if(now-time>90000){let old=find(w,user);remove(w,user);delete w.bali.play[user];delete w.seen[user];if(old)w.moves[user]={exit:true,ride:old.id,stamp:now};else delete w.moves[user];changed=true}
 for(let [id,r] of Object.entries(w.rooms)){
 if(Object.hasOwn(southwest,id))for(const p of [...r.seats])if(now>=p.until){
 if(id==='operaCN'){
 const db=self.env.DB,u=p.uid
 const owned=(await db.prepare("SELECT id FROM records WHERE kind='claim' AND recipient=?").bind(u).all()).results
 const missing=Array.from({length:6},(_,n)=>n).filter(n=>!owned.some(row=>row.id===u+'_sw-'+(16+n)))
 const n=missing[0]??5
 const claims=[...(missing.length?[16+n]:[]),...(missing.length<=1&&!owned.some(row=>row.id===u+'_sw-22')?[22]:[])]
 if(claims.length)await db.batch(claims.map(i=>db.prepare("INSERT OR IGNORE INTO records VALUES('claim',?,?,?,?,?)").bind(u+'_sw-'+i,u,u,JSON.stringify({item:'sw-'+i}),now)))
 w.cnWin[u]={at:now,complete:!missing.length,n:missing.length?16+n:22,master:missing.length<=1}
 }
 if(id==='flowers'&&p.found.length===3)await self.env.DB.prepare("INSERT OR IGNORE INTO records VALUES('claim',?,?,?,?,?)").bind(p.uid+'_sw-2',p.uid,p.uid,JSON.stringify({item:'sw-2'}),now).run()
 if((id!=='flowers'||p.found.length===3)&&!['huntY','huntC'].includes(id)&&(id!=='tilesCN'||p.found.length===12)){
 const reward=await gameCoins(self.env.DB,p.uid,id==='jade'||id==='bamboo'?'skywayCN':id,now)
 w.cnRewards[p.uid]={...reward,at:now}
 }
 const dest=southwest[id==='jade'?'bamboo':id==='bamboo'?'jade':id]
 remove(w,p.uid);w.moves[p.uid]={jump:true,x:dest[2],z:id==="erhai"?51:id==="chili"?58.5:Math.min(73.5,dest[3]+5),stamp:now};changed=true
 }
 if(Object.hasOwn(wCaps,id))for(const p of [...r.seats])if(p.until<=now){
  remove(w,p.uid);w.moves[p.uid]={exit:true,ride:id,stamp:now};changed=true
 }
 if(Object.hasOwn(sites,id))for(const p of [...r.seats])if(p.until&&now>=p.until){
  finishTW(w,r,p);remove(w,p.uid);w.moves[p.uid]={exit:true,ride:id,stamp:now,...(p.glide?{landing:true}:{})};changed=true
 }
 if(Object.hasOwn(japan,id))for(const p of [...r.seats])if(p.until&&now>=p.until){
  await completeJapan(self,w,r,p,now)
  remove(w,p.uid);w.moves[p.uid]={exit:true,ride:id,stamp:now};changed=true
 }
 if(id==='mystery'&&r.start&&!r.awarded&&now>=r.start+4800){
 if(r.seats.some(p=>p.uid===r.owner)){
 let uid=r.owner,pick=r.pick
 await self.env.DB.prepare("INSERT OR IGNORE INTO records VALUES('mystery',?,?,?,?,?)").bind(uid+'_'+pick,uid,uid,JSON.stringify({pick}),now).run()
 w.wins[uid]={pick,round:r.round,stamp:now};signal(self,'refresh',[uid])
 }
 r.awarded=true;changed=true
 }
 if(r.end&&now>=r.end){
 if(id==='ali')for(const p of r.seats)if(r.end-p.at>=45000)finishTW(w,r,p)

 for(const p of [...r.seats])if(id!=='mystery'||p.uid===r.owner){remove(w,p.uid);w.moves[p.uid]={exit:true,ride:id,stamp:now}}
 r.start=r.end=0;r.round=crypto.randomUUID();delete r.owner;changed=true
 if(id==='mystery'&&r.seats.length){r.owner=r.seats[0].uid;r.awarded=false;r.pick=crypto.getRandomValues(new Uint32Array(1))[0]%19;r.start=now;r.end=now+6100}
 }
 }
 w.invites=w.invites.filter(i=>i.until>now)
 let {me,action,id,to,d}=input||{}
 w.hk??={}
 for(const [who,h] of Object.entries(w.hk))if(now>=h.end||find(w,who)){
  delete w.hk[who]
  if(w.seen[who]&&!find(w,who)&&h.mode>=5){
   if(h.mode===6&&h.seed%4===1&&!h.steps)w.moves[who]={x:222,z:153,jump:true,stamp:now}
   movedF(w,who,now)
   if(h.mode===6&&h.seed%4===1&&!h.steps)w.fz[who]={jail:true}
  }
  changed=true
 }
 w.pairs??=[]
 if(advanceF(w,now))changed=true
 w.dances??={}
 w.danceDue??={}
 if(me&&me!=='admin'&&action!=='snapshot'&&(!w.seen[me]||w.danceDue[me]==null||w.danceDue[me]>now+60000))w.danceDue[me]=now+60000
 for(const [uid,v] of Object.entries(w.dances)){
  if(v.until<=now||find(w,uid)||!w.seen[uid]||w.pairs.some(p=>p.host===uid||p.guest===uid)){delete w.dances[uid];changed=true}
 }
 const oldPairs=w.pairs.slice()
 const before=w.pairs.length
 w.pairs=w.pairs.filter(p=>w.seen[p.host]&&p.until>now&&!find(w,p.host)&&!find(w,p.guest))
 if(w.pairs.length!==before)changed=true
 const twOK=taiwanAccess(self.env,me)
 let fault
 try{
 // Only a fresh signed-in session receives a new arrival point.
 if(action==='pulse'&&me&&me!=='admin'&&!Object.hasOwn(w.seen,me)&&!find(w,me)&&!w.pairs.some(p=>p.host===me||p.guest===me)&&!w.hk[me]&&!w.bali.play[me]){
  const choices=stops.map(([x,z],i)=>({x,z,i,count:0})).filter(p=>p.i!==4&&(p.i!==5||twOK))
  for(const uid of Object.keys(w.seen)){
   const m=w.moves[uid]
   if(!Number.isFinite(m?.x)||!Number.isFinite(m.z))continue
   const distance=p=>Math.hypot(p.x-m.x,p.z-m.z)
   choices.reduce((a,b)=>distance(a)<distance(b)?a:b).count++
  }
  const min=Math.min(...choices.map(p=>p.count))
  const pool=choices.filter(p=>p.count===min)
  const {x,z}=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length]
  w.moves[me]={x,z,jump:true,stamp:now};changed=true
 }
 if(me&&me!=='admin'&&action!=='snapshot')w.seen[me]=now
 if(action&&!['snapshot','pulse'].includes(action)){
 requireOK(me&&me!=='admin')
 let r=find(w,me)
 const pairOf=u=>w.pairs.find(p=>p.host===u||p.guest===u)
 if(action==='guideConsent'||action==='guideReady'){
 const h=w.guides
 if(action==='guideConsent'){
 h.allowed[me]=d.on===true
 if(h.allowed[me]&&!h.next)h.next=now+30000+Math.floor(Math.random()*60001)
 }
 if(h.allowed[me]&&d.ready===true)h.ready[me]=now+11500
 else delete h.ready[me]
 }else if(action==='danceEnd'){
  if(w.dances[me]?.start===d.start)delete w.dances[me]
 }else if(action==='danceStart'){
  const due=w.danceDue[me]||0
  const taken=Object.values(w.dances).map(v=>v.host)
  const manual=d.partner===0||d.partner===1,first=w.nextDancer||0,host=manual?d.partner:taken.includes(first)?1-first:first
  if(!r&&!pairOf(me)&&!w.hk[me]&&!w.bali.play[me]&&!w.fz[me]?.jail&&!w.dances[me]&&(manual||due>0&&now>=due)&&!taken.includes(host)){
   w.dances[me]={host,start:now,until:now+12000}
   w.nextDancer=1-host;w.danceDue[me]=-1
  }
 }else if(action==='streetWear'){
 const slot=d.slot,g=w.bali.gear[me],m=w.magic.gear[me]
 const tw=w.tw.gear[me]
 if(tw===4&&['suit','top','bottom'].includes(slot)||tw===5&&slot==='shoes'||[2,6,7].includes(tw)&&['hair','head'].includes(slot))delete w.tw.gear[me]
 const clothes=['top','bottom','suit'].includes(slot)
 if(clothes&&beach(w.moves[me]?.x,w.moves[me]?.z))(w.bali.style??={})[me]=-1
 if(g){
 if(clothes)delete g.suit
 if(slot==='cloud')delete g.float
 if(slot==='shoes')delete g.feet
 if(slot==='mask')delete g.eyes
 if(slot==='head'||slot==='hair')delete g.hat
 if(slot==='hand')delete g.drink
 }
 if(m){
 if(clothes&&[1,3,4,5,7].includes(m[1])||slot==='shoes'&&m[1]===8||['head','hair'].includes(slot)&&[0,6].includes(m[1]))m[1]=-1
 if(slot==='hand')m[2]=-1
 }
 }else if(action==='beauty'){changeLook(w,me,d)}else if(action==='bali'){
 if(d.key==='niu'||d.key==='reveal')requireOK(!w.bali.play[me]||w.bali.play[me].key==='niu','Leave your beach activity first')
 if(!['equip','claim','leave','street'].includes(d.key))requireOK(!r&&!w.hk[me]&&!pairOf(me),'Leave your activity before going to Bali')
 baliAction(w,me,d,now)
 if(w.moves[me]?.stamp===now)delete w.fz[me]
 }else if(action==='forbidden'){
 requireOK(!r&&!w.hk[me]&&!pairOf(me),'Leave your current ride first')
 touchF(w,me,d.key,now)
 }else if(action==='hkStart'){
 requireOK(![0,1,5,6,9].includes(d.mode),'This ride has retired. Visit the fashion shop instead.')
 requireOK(!w.fz[me]?.jail||[10,11,12].includes(d.mode),'Choose an escape route first')
 requireOK(!w.bali.play[me]&&!w.fz[me]?.act&&!r&&!pairOf(me)&&!w.hk[me],'Leave your current activity first')
 const h=hkStart(d.mode,now)
 delete w.fz[me];delete w.dances?.[me]
 w.hk[me]=h
 w.moves[me]={x:h.site[0],z:h.site[1],jump:true,stamp:now}
 }else if(action==='hkInput'||action==='hkEnd'){
 const h=w.hk[me];requireOK(h&&h.round===d.round,'Round finished')
 if(action==='hkEnd'){delete w.hk[me];movedF(w,me,now)}
 else hkInput(h,d.key,now)
 }else if(action==='berry'){
 requireOK(!r,'Leave the ride before picking a strawberry')
 w.berries??={}
 const prev=w.berries[me]
 requireOK(!prev||prev.end<=now+119000,'Already picked')
 const type=prev?(prev.type+1+Math.floor(Math.random()*5))%6:Math.floor(Math.random()*6)
 w.berries[me]={type,end:now+120000}
 }else if(action==='carry'){
  requireOK(typeof to==='string'&&to&&to!==me&&to!=='admin'&&!r&&!find(w,to),'Finish the current game first')
  requireOK(!w.hk[me]&&!w.hk[to]&&!pairOf(me)&&!pairOf(to),'Already on a piggyback ride')
  requireOK(!(w.noCarry?.[to]>now),'Taking a short break')
  requireOK(!w.fz[me]?.act&&!w.fz[to]?.act&&!w.fz[me]?.jail&&!w.fz[to]?.jail&&!w.bali.play[me]&&!w.bali.play[to],'Leave the current activity first')
  const hostFrame=self.frames?.get(me)
  if(!w.moves[me]&&hostFrame&&now-hostFrame.time<4500)w.moves[me]={x:hostFrame.v[1],z:hostFrame.v[3],jump:true,stamp:now}
  w.pairs.push({host:me,guest:to,until:now+600000})
 }else if(action==='drop'){
  const pair=pairOf(me);requireOK(pair)
  if(me===pair.guest)(w.noCarry??={})[me]=now+60000
  w.pairs=w.pairs.filter(p=>p!==pair)
 }else if(['namePet','petCare','restoreW','cloneMode','equipMagic','hour'].includes(action)||Object.hasOwn(wCaps,id)){
  magic(w,me,action,id,{...d,allowTaiwan:twOK},now,r,add,remove)
 }else if(action==='twWear'){
  requireOK(twOK&&(d.item===-1||w.tw.bag[me]?.includes(d.item)))
  if(d.item===-1)delete w.tw.gear[me];else w.tw.gear[me]=d.item
 }else if(Object.hasOwn(southwest,id)&&southwest[id][4]){
 const site=southwest[id]
 if(id==='fungi'&&action==='leave'&&w.cnForms[me])delete w.cnForms[me]
 else if(action==='play'){
 requireOK(!r&&!w.bali.play[me]&&!w.hk[me]&&!w.cnForms[me],'Leave your current activity or restore your character first.')
 if(id==='fungi'){
 w.cnForms[me]={at:now,until:now+52000,choice:Math.floor(Math.random()*6)}
 w.moves[me]={jump:true,x:-316.5,z:54,stamp:now}
 }else{
 const ride=['jade','bamboo','erhai'].includes(id)
 const room=w.rooms[id]??={id,seats:[],start:now,end:0,round:crypto.randomUUID()}
 if(ride){room.depart??=room.start+10000;requireOK(now<room.depart,'Already departed. Please board the next ride.')}
 let slot=0;while(room.seats.some(p=>p.slot===slot))slot++
 requireOK(slot<(ride?6:8),'All seats occupied')
 const choice=id==='gardenCN'?Math.floor(Math.random()*3):[0,1,2,3,4].includes(d.choice)?d.choice:0
 room.seats.push({uid:me,slot,at:ride?room.depart:now,until:(ride?room.depart:now)+(id==='chili'?10+choice*5:site[4])*1000,choice,found:[]})
 if(id==='tilesCN'){const deck=[0,0,1,1,2,2,3,3,4,4,5,5];for(let j=11;j;j--){const k=Math.floor(Math.random()*(j+1));[deck[j],deck[k]]=[deck[k],deck[j]]}room.seats.at(-1).deck=deck}
 delete w.moves[me]
 }
 }else{
 requireOK(r?.id===id)
 const p=r.seats.find(p=>p.uid===me)
 if(action==='interact'){
 if(id==='tilesCN'){
 const pair=[d.left,d.right]
 requireOK(p.deck&&d.left!==d.right&&pair.every(n=>Number.isInteger(n)&&n>=0&&n<12&&!p.found.includes(n))&&p.deck[d.left]===p.deck[d.right])
 p.found.push(...pair)
 if(p.found.length===12)p.until=now+500
 }else{
 requireOK(['flowers','huntY','huntC'].includes(id)&&Number.isInteger(d.pick)&&d.pick>=0&&d.pick<3&&!p.found.includes(d.pick))
 p.found.push(d.pick)
 if(p.found.length===3)p.until=now+1200
 }
 }else{
 requireOK(action==='leave')
 remove(w,me);w.moves[me]={jump:true,x:site[2],z:id==="erhai"?51:id==="chili"?58.5:Math.min(73.5,site[3]+5),stamp:now}
 }
 }
 }else if(action==='move'||action==='jump'){
 const eastBridge=twOK&&d.x>=168&&d.x<174&&Math.abs(d.z-111)<=1.5
 requireOK(Number.isFinite(d.x)&&Number.isFinite(d.z)&&d.x>=-342&&(eastBridge||d.x<=170||insideF(d.x,d.z)||d.x>=264&&d.x<=267&&d.z<=78||d.x<=267&&d.z<=31.5&&(d.x>=180||Math.abs(d.z)<=2))&&d.z>=-26&&(eastBridge||insideF(d.x,d.z)||d.z<=78||d.x<=-69&&d.x>=-339&&d.z<=144||d.x<=-55&&d.x>=-69&&Math.abs(d.z-118.5)<=3||Math.abs(d.x)<=58&&d.z<=144||twOK&&d.x>55&&d.x<=168&&d.z<=187.5))
 requireOK(!(action==='jump'&&w.fz[me]?.jail&&insideF(d.x,d.z)),'Walk out through the green gate first');if(r)remove(w,me);w.moves[me]={jump:action==='jump',from:r?.id,x:d.x,z:d.z,stamp:now}
 }else if(action==='accept'||action==='decline'){
 const inv=w.invites.find(i=>i.id===id&&i.to===me);requireOK(inv,'Invitation expired')
 if(action==='accept'){requireOK(find(w,inv.from)?.id===inv.game,'Host has left');add(w,me,inv.game)}
 w.invites=w.invites.filter(i=>i!==inv)
 }else{
 requireOK(typeof id==='string'&&Object.hasOwn(caps,id))
 if(Object.hasOwn(sites,id)){
  requireOK(twOK)
  if(action==='play'){
   requireOK(!r,'Leave your current activity first.');validateTW(id,d,w,me,now);add(w,me,id)
   const room=w.rooms[id];room.start||=now
   beginTW(w,room,room.seats.find(p=>p.uid===me),d,now)
  }else{
   requireOK(r?.id===id)
   if(action==='leave'){remove(w,me);w.moves[me]={exit:true,ride:id,stamp:now}}
   else{requireOK(action==='interact');doTW(w,r,r.seats.find(p=>p.uid===me),d,now)}
  }
 }else if(Object.hasOwn(japan,id)){
  if(action==='play'){
   requireOK(!r,'Leave your current ride first.')
   if(id==='ramen')requireOK([0,1,2].includes(d.item),'Choose a ramen flavour.')
   if(id==='capsule')requireOK(d.turn?typeof d.turn==='string'&&d.turn.length<=48&&!w.recentTurns?.[me]?.includes(d.turn):!(w.japanWins[me]?.at+8000>now),'Turn already processed.')

   add(w,me,id)
   if(id==='ramen')delete w.tw.effects[me]
   const room=w.rooms[id];room.start||=now
   arriveJapan(w,room,room.seats.find(s=>s.uid===me),d,now)
  }else{
   requireOK(r?.id===id)
   if(action==='leave'){remove(w,me);w.moves[me]={exit:true,ride:id,stamp:now}}
   else{requireOK(action==='interact');japanAction(w,r,r.seats.find(p=>p.uid===me),d,now)}
  }
 }else if(action==='play'){
 let preferred
 if(Number.isInteger(d.slot)){requireOK(d.slot>=0&&d.slot<caps[id]);preferred=d.slot;const taken=i=>w.rooms[id]?.seats.some(p=>p.slot===i&&p.uid!==me);if(taken(preferred)&&id==='boat')preferred^=1;requireOK(!taken(preferred),'That seat is occupied. Try another vehicle.')}
 if(r?.id===id&&preferred!=null)r.seats.find(p=>p.uid===me).slot=preferred
 if(r?.id!==id){
 const dest=w.rooms[id]
 requireOK(!dest||dest.seats.length<caps[id],'Ride is full')

 if(r)remove(w,me)
 add(w,me,id,preferred)
 }
 let game=w.rooms[id]
 if(!game.start){
 game.seats.forEach((p,i)=>p.order=i);game.count=game.seats.length;game.owner=game.seats[0].uid
 if(id==='mystery'){game.pick=crypto.getRandomValues(new Uint32Array(1))[0]%19;game.awarded=false;game.col=game.row=0}
 if(id==='claw')game.hook=-3
 game.start=now
 let duration=id==='run'?game.count*8000+4500:id==='cannon'?game.count*5000+1000:durations[id]??10000
 game.end=duration?game.start+duration:0
 }
 }else if(action==='join')add(w,me,id)
 else{
 requireOK(r?.id===id,'Join this ride first')
 let p=r.seats.find(p=>p.uid===me)
 if(action==='leave'){remove(w,me);w.invites=w.invites.filter(i=>i.from!==me);w.moves[me]=id==='skyrail'?railExit(d.stop,twOK,now):{exit:true,ride:id,stamp:now}}
 else if(action==='invite'){
 requireOK(to&&to!==me&&!find(w,to),'Colleague already playing')
 requireOK(!w.invites.some(i=>i.from===me&&i.to===to),'Invitation already sent')
 w.invites.push({game:id,from:me,to,id:crypto.randomUUID(),until:now+120000})
 }else if(action==='mode'){
 requireOK(Number.isInteger(d.mode)&&d.mode>=0&&d.mode<=5);p.mode=d.mode;p.transfer=!!d.transfer;p.alien=!!d.alien
 }else if(action==='start'){
 requireOK(r.seats[0].uid===me&&!r.start&&r.round===d.round,'Only the host can start the current round')
 let duration=id==='run'?r.seats.length*8000+4500:id==='cannon'?r.seats.length*5000+1000:durations[id]??10000
 r.seats.forEach((p,i)=>p.order=i);r.count=r.seats.length;r.owner=me;r.start=now;r.end=duration?r.start+duration:0;r.awarded=false
 r.col=Math.min(2,Math.max(-2,Math.round(+d.col||0)));r.row=Math.min(1,Math.max(-1,Math.round(+d.row||0)));r.hook=Math.min(4,Math.max(-4,Math.round(+d.hook||0)))
 if(id==='mystery')r.pick=crypto.getRandomValues(new Uint32Array(1))[0]%19
 }else requireOK(false)
 }
 }
 if(action!=='guideReady')changed=true
 }
 }catch(e){fault=e.message}
 if(!fault&&['move','jump','play','join','accept'].includes(action)){
  delete w.dances[me];delete w.hk[me]
  if(['move','jump'].includes(action))movedF(w,me,now);else delete w.fz[me]
  if(w.pairs.some(p=>p.guest===me))(w.noCarry??={})[me]=now+60000
  w.pairs=w.pairs.filter(p=>p.guest!==me&&(p.host!==me||['move','jump'].includes(action)))
 }
 // Store a shared landing point even if a peer refreshes immediately after dismounting.
 for(const pair of oldPairs){
  if(w.pairs.includes(pair)||find(w,pair.guest)||w.moves[pair.guest]?.stamp===now)continue
  const frame=self.frames?.get(pair.host),move=w.moves[pair.host]
  const pos=frame&&now-frame.time<4500&&frame.v[0]===(move?.stamp||0)?{x:frame.v[1],z:frame.v[3]}:move
  if(pos&&Number.isFinite(pos.x)&&Number.isFinite(pos.z)){
   w.moves[pair.guest]={x:pos.x+(pos.x>265?-1.5:1.5),z:pos.z,stamp:now,jump:true}
   movedF(w,pair.guest,now)
  }
 }
 for(const id of Object.keys(w.bali.style||{}))if(!beach(w.moves[id]?.x,w.moves[id]?.z))delete w.bali.style[id]
 for(const id of Object.keys(w.bali.play))if(find(w,id)||w.hk[id])delete w.bali.play[id];else if(id===me&&!fault&&['move','jump'].includes(action)||!beach(w.moves[id]?.x,w.moves[id]?.z))baliMove(w,id)
 if(hostUpdate(w,now,u=>!!(find(w,u)||w.dances[u]||w.bali.play[u]||w.hk[u]||w.cnForms[u]||w.pairs.some(p=>p.host===u||p.guest===u))))changed=true
 if(changed||action==='pulse'||action==='guideReady'||!input){
 await storage.put('arena',w)
 const timers=[...(w.guides.event?[w.guides.event.end]:[]),...Object.values(w.cnForms).map(p=>p.until),...Object.values(w.dances).map(v=>v.until),...Object.values(w.bali.play).filter(p=>p.key==="reveal").map(p=>p.start+8000),...Object.values(w.fz).flatMap(f=>[f.due,f.until,f.fxEnd].filter(Boolean)),...Object.values(w.hk).map(h=>h.end),...w.pairs.map(p=>p.until),...Object.values(w.magic.fx).map(p=>p.end),...w.tw.lanterns.map(v=>v.end),...Object.values(w.seen).map(t=>t+90050)]
 for(let r of Object.values(w.rooms)){for(const p of r.seats)if(p.until)timers.push(p.until);if(r.end)timers.push(r.end);if(r.id==='mystery'&&r.start&&!r.awarded)timers.push(r.start+4800)}
 if(timers.length)await storage.setAlarm(Math.max(now+50,Math.min(...timers)))
 if(changed)signal(self,'world')
 }
 if(fault)return {error:fault}
 const rooms=Object.values(w.rooms).filter(r=>twOK||!Object.hasOwn(sites,r.id)).map(({pick,...r})=>({...r,seats:r.seats.map(seat=>seat)}))
 return {now,rooms,guideAllowed:!!w.guides.allowed[me],guideEvent:w.guides.event,guideRecall:w.guides.recall,cnForms:w.cnForms,cnReward:w.cnRewards[me],cnWin:w.cnWin[me],dances:me?w.dances:{},danceDue:w.danceDue[me]||0,bali:{beauty:beautyView(w,me),style:w.bali.style||{},bag:w.bali.bag[me]||[],gear:w.bali.gear,play:w.bali.play},fz:w.fz,hk:w.hk,berries:Object.fromEntries(Object.entries(w.berries||{}).filter(([,v])=>v.end>now)),pairs:w.pairs,magic:{spin:w.magic.spins[me],destination:w.magic.portal[me],secondPets:me?w.magic.secondPets||{}:Object.fromEntries(Object.entries(w.magic.secondPets||{}).map(([k,p])=>[k,{type:p.type}])),pets:me?w.magic.pets:Object.fromEntries(Object.entries(w.magic.pets).map(([k,p])=>[k,{type:p.type}])),gear:w.magic.gear,fx:w.magic.fx,bag:w.magic.bags[me]||[]},tw:twOK?{...twView(w,me,now),private:self.env.TAIWAN_RELEASE!=='members'}:self.env.TAIWAN_RELEASE==='members'?{sites,lanterns:publicSky(w),gear:{},bag:[],effects:{},private:false}:null,forms:w.forms,storm:w.storm,fortune:w.fortunes[me],japanWin:w.japanWins[me],moves:twOK?w.moves:Object.fromEntries(Object.entries(w.moves).filter(([,m])=>!Object.hasOwn(sites,m.ride)&&!Object.hasOwn(sites,m.from)&&!(m.x>58&&m.x<174&&m.z>78))),invites:w.invites.filter(i=>i.to===me),win:w.wins[me],online:me?Object.keys(w.seen):[]}
}
