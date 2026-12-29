// Release only on Alex's approval: set TAIWAN_RELEASE to "members".
export const taiwanAccess=(env,uid)=>!!uid&&uid!=='admin'&&(uid==='p49'||env.TAIWAN_RELEASE==='members')
export const sites={
 pearl:['Bubble Tea Factory','MAKE MY BUBBLE TEA',80,94,5,2400],
 tofu:['Stinky Tofu','DARE TO EAT?',103,94,4,1900],
 pop:['Balloon Pop','POP THE BALLOONS',80,115,4,0],
 cutlet:['Giant Fried Chicken','EAT & FLY',103,115,4,2200],
 sky101:['Taipei 101','GO TO THE TOP',128,98,6,0],
 scoot:['Scooter Madness','LET’S RIDE',153,96,6,18500],
 wish:['Pingxi Lanterns','MAKE A WISH',129,119,6,11000],
 temple:['Taiwanese Temple','ASK FOR A BLESSING',152,119,5,2900],
 lion:['Dragon Dance','JOIN THE FESTIVAL',104,135,8,0],
 ali:['Alishan Railway','ALL ABOARD',149,137,8,0]
}
export const tcaps=Object.fromEntries(Object.entries(sites).map(([k,v])=>[k,v[4]]))
const roll=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
export function prepareTW(w){
 w.tw??={effects:{},news:{},gear:{},bag:{}}
}
export function validateTW(id,d){
 const n={pearl:3,scoot:6,wish:4}[id]
 if(n&&(!Number.isInteger(d.item)||d.item<0||d.item>=n))throw Error('Choose an option')
 if(id==='wish'&&(!Number.isInteger(d.message)||d.message<0||d.message>4))throw Error('Choose a wish')
}
export function beginTW(w,r,p,d,now){
 const id=r.id
 p.at=now;p.item=d.item||0
 if(id==='wish')p.message=d.message
 if(id==='pop'){p.shots=0;p.hits=[];p.prize=roll(12)}
 if(id==='scoot'){p.lane=0;p.bonus=0}
 if(id==='ali'||id==='lion')r.end||=now+(id==='ali'?48000:18000)
 if(sites[id][5])p.until=now+sites[id][5]
 if(['pearl','tofu','cutlet'].includes(id)){delete w.tw.effects[p.uid];delete w.forms[p.uid]}
}
export function doTW(w,r,p,d,now){
 if(p.until&&now>=p.until)throw Error('Round complete')
 if(r.id==='pop'&&p.shots<5&&d.shot===p.shots&&Number.isInteger(d.item)&&d.item>=-1&&d.item<15){
  p.shots++;if(d.item>=0&&!p.hits.includes(d.item))p.hits.push(d.item)
  if(p.shots===5)p.until=now+600
 }else if(r.id==='sky101'&&!p.glide&&now>=p.at+3000){
  if(d.item===1){p.glide=now;p.until=now+9200}
  else p.view=true
 }else if(r.id==='scoot'&&[-1,0,1].includes(d.item)){
  if(d.item)p.lane=Math.min(1,Math.max(-1,p.lane+d.item))
  else if(!(now-p.boost<900)){p.boost=now;p.bonus=Math.min(6000,p.bonus+900);p.until=Math.max(now+650,p.at+18500-p.bonus)}
 }else throw Error('Action unavailable')
}
export function finishTW(w,r,p){
 const id=r.id,uid=p.uid,at=p.until
 if(['pearl','tofu','cutlet'].includes(id))w.tw.effects[uid]={id,item:p.item,end:at+(id==='tofu'?24000:30000)}
 if(id==='pop'){
  const score=p.hits.length,pick=score>=3?p.prize:-1
  const bag=w.tw.bag[uid]??=[]
  if(pick>=0&&!bag.includes(pick))bag.push(pick)
  w.tw.news[uid]={id,score,pick,at}
 }
 if(id==='temple')w.tw.news[uid]={id,at,pick:roll(4)}
}
export function twView(w,me,now){
 const {effects,gear,bag,news}=w.tw
 return {sites,gear,bag:bag[me]||[],news:news[me],effects:Object.fromEntries(Object.entries(effects).filter(([,v])=>v.end>now))}
}
