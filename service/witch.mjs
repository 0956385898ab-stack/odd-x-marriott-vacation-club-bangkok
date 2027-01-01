import cfg from '../witch.json' with {type:'json'}
const {sites,goods}=cfg
export const wCaps=Object.fromEntries(Object.keys(sites).map(k=>[k,12]))
const pick=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
function check(ok,msg='Unavailable'){if(!ok)throw Error(msg)}
const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
function earn(bag,k){if(!bag.includes(k))bag.push(k)}
export function magic(w,me,action,id,d,now,r,add,remove){
 const m=w.magic,bag=m.bags[me]??=[],slot=d.petSlot??0
 check(valid(slot,2))
 const second=m.secondPets??={},pet=slot?second[me]:m.pets[me]
 if(action==='namePet'){
  check(pet&&typeof d.name==='string'&&d.name.trim()&&d.name.length<=24)
  pet.name=d.name.trim();return
 }
 if(action==='petCare'){
  check(pet&&valid(d.item,9))
  if(d.item===4){check(valid(d.hat,4));pet.hat=d.hat;return}
  if(d.item===7){delete pet.act;return}
  check(!r,'Leave your ride first')
  if(d.item===6){w.moves[me]={x:-175.5,z:118.5,jump:true,stamp:now};return}
  if(d.item===8){check(pet.at+86400000<=now);pet.evolved=true;return}
  if(d.item===5){delete m.fx[me];const other=(slot?m.pets:second)[me];if(other?.act?.i===5)delete other.act}
  pet.act={i:d.item,at:now,end:now+(d.item===5?120000:15000)};return
 }
 if(action==='restoreW'){delete m.fx[me];return}
 if(action==='cloneMode'){const f=m.fx[me];check(f?.kind==='wcl'&&valid(d.item,5));f.mode=d.item;return}
 if(action==='hour'){
  check(now%900000<60000,'The next hour starts every 15 minutes')
  earn(bag,'3:9');return
 }
 if(action==='equipMagic'){
  const {slot,item}=d
  check(valid(slot,5)&&(item===-1||valid(item,goods[slot].length)))
  if(item!==-1&&!bag.includes(slot+':'+item)){
   check(slot<4&&(item<8||slot!==3))
   check(id==='w'+slot)
   earn(bag,slot+':'+item)
  }
  ;(m.gear[me]??={})[slot]=item;return
 }
 check(Object.hasOwn(wCaps,id))
 if(action==='play'){
  check(!r,'Leave your current game first')
  if(id==='wt'){
   const day=Math.floor((now+25200000)/86400000)
   check(m.spins[me]?.day!==day,'Already spun today · resets at midnight in Bangkok')
   const free=goods[4].map((_,i)=>i).filter(i=>!bag.includes('4:'+i))
   const i=free.length?free[pick(free.length)]:pick(goods[4].length)
   m.spins[me]={day,i,at:now};earn(bag,'4:'+i);return
  }
  if(['wk','wg','wcl','wp'].includes(id)){
   if(id==='wk')check(Array.isArray(d.recipe)&&new Set(d.recipe).size===3&&d.recipe.length===3&&d.recipe.every(i=>valid(i,8)))
   if(id==='wp'){
    const pool=cfg.dest.filter(v=>v[0]!=='Little Taiwan'||d.allowTaiwan)
    const [name,x,z]=pool[pick(pool.length)]
    w.moves[me]={x,z,jump:true,stamp:now};delete m.fx[me];m.portal[me]=name;return
   }
   for(const p of [m.pets[me],second[me]])if(p?.act?.i===5)delete p.act
   const type=id==='wk'?(pick(100)<13?20+pick(8):pick(20)):id==='wg'?pick(18):5+pick(6)
   m.fx[me]={kind:id,type,at:now,end:now+(id==='wk'?180000:120000),mode:0}
   w.moves[me]={x:sites[id][2],z:sites[id][3]+4,jump:true,stamp:now};return
  }
  check(sites[id][4])
  let type=0
  if(id==='we'){check(!pet&&(!slot||m.pets[me]),'This egg slot is already filled or unavailable');check(valid(d.item,3));type=pick(cfg.pets.length-(slot?1:0));if(slot&&type>=m.pets[me].type)type++}
  if(id==='wd'){check(valid(d.item,6));type=d.item}
  if(id==='wb')check(d.consent===true,'Confirm battle participation')
  add(w,me,id)
  const room=w.rooms[id];room.start||=now
  const seat=room.seats.at(-1)
  Object.assign(seat,{at:now,until:now+sites[id][4]*1000,type})
  if(id==='we'){seat.egg=d.item;seat.petSlot=slot;(slot?second:m.pets)[me]={type,at:now,since:now,name:''}}
  return
 }
 check(r?.id===id)
 if(action==='leave'){remove(w,me);w.moves[me]={exit:true,ride:id,stamp:now};return}
 check(action==='interact')
 const p=r.seats.find(s=>s.uid===me),i=d.item
 check(!p.tap||now-p.tap>=250)
 if(id==='wb'){
  check(valid(i,9))
  const others=r.seats.filter(s=>s!==p),target=others[pick(others.length||1)]
  if(target)target.spell={i,until:now+4000}
  else p.dummy={i,until:now+4000}
 }else if(id==='wd'){check([-1,0,1].includes(i));p.lane=Math.max(-2,Math.min(2,(p.lane||0)+i));if(!i)p.boost=now}
 else check(false)
 p.tap=now
}

