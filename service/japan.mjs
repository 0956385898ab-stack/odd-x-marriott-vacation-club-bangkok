export const japan={ramen:5,onsen:6,fortune:3,sushi:5,picnic:6,taiko:4,dohyo:2,capsule:3,bullet:8}
const roll=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
export function japanAction(w,r,p,d,now){
 const id=r.id
 if(now<p.at)throw Error('Arriving…')
 if(id==='sushi'&&Number.isInteger(d.item)&&d.item>=0&&d.item<5){if(p.bite&&now-p.bite<10550)return;p.food=d.item;p.bite=now}
 else if(id==='picnic'&&d.item===1){p.feed=now}
 else if(id==='picnic'&&d.item===2){p.tea=now}
 else if(id==='picnic'){

  w.storm=now
 }else if(id==='taiko'){
  if(now-p.beat<160||p.beats>=8)return
  p.beat=now;p.beats=(p.beats||0)+1
  if(p.beats===8)p.until=now+1200
 }else if(id==='dohyo'){
  if(!r.bell||now<r.bell||r.winner||now-p.push<300)throw Error('Wait for the bell')
  p.push=now;r.score=(r.score||0)+(p.slot?-1:1)
  if(Math.abs(r.score)>=4){r.winner=p.uid;r.end=now+1200}
 }else throw Error('Invalid activity')
}
export function arriveJapan(w,r,p,d,now){
 const id=r.id
 p.at=now
 if(id==='ramen'){delete w.forms[p.uid];p.flavour=d.item;p.until=p.at+6000}
 if(id==='capsule'){if(d.turn){w.recentTurns??={};w.recentTurns[p.uid]=[d.turn,...(w.recentTurns[p.uid]||[]).slice(0,31)]}p.until=p.at+3500;w.pendingCapsules??={};w.pendingCapsules[p.uid]=roll(13)}
 if(id==='fortune')p.until=p.at+3400
 if(id==='dohyo'&&r.seats.length===2){r.bell=p.at;r.end=r.bell+45000;r.score=0}
 if(id==='bullet'&&!r.depart){r.depart=p.at;r.end=r.depart+38000}
}
export async function completeJapan(self,w,r,p,now){
 const uid=p.uid,t=p.until
 if(r.id==='ramen')w.forms[uid]={end:t+30000,flavour:p.flavour}
 if(r.id==='fortune'){
  const day=new Date(t+25200000).toISOString().slice(0,10)
  if(w.fortunes[uid]?.day!==day)w.fortunes[uid]={day,pick:roll(5),at:t}
 }
 if(r.id==='capsule'){
  const pick=w.pendingCapsules?.[uid]??roll(13)
  await self.env.DB.prepare("INSERT OR IGNORE INTO records VALUES('japan',?,?,?,?,?)").bind(uid+'_'+pick,uid,uid,JSON.stringify({pick}),t).run()
  w.japanWins[uid]={pick,at:t};if(w.pendingCapsules)delete w.pendingCapsules[uid]
 }
}