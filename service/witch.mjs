import cfg from '../witch.json' with {type:'json'}
const {sites,goods}=cfg
export const wCaps=Object.fromEntries(Object.keys(sites).map(k=>[k,12]))
const pick=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
function check(ok,msg='Unavailable'){if(!ok)throw Error(msg)}
const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
function earn(bag,k){if(!bag.includes(k))bag.push(k)}
export function magic(w,me,action,id,d,now,r,add,remove){
 const m=w.magic,bag=m.bags[me]??=[],pet=m.pets[me]
 if(action==='namePet'){
  check(pet&&typeof d.name==='string'&&d.name.trim()&&d.name.length<=24)
  pet.name=d.name.trim();return
 }
 if(action==='hour'){
  check(now%900000<60000,'The next hour starts every 15 minutes')
  earn(bag,'3:9');return
 }
 if(action==='equipMagic'){
  const {slot,item}=d
  check(valid(slot,4)&& (item===-1||valid(item,goods[slot].length)))
  if(item!==-1&&!bag.includes(slot+':'+item)){
   check(item<8||slot!==3)
   check(id==='w'+slot)
   earn(bag,slot+':'+item)
  }
  ;(m.gear[me]??={})[slot]=item;return
 }
 check(Object.hasOwn(wCaps,id)&&sites[id][4])
 if(action==='play'){
  check(!r,'Leave your current game first')
  let type=0
  if(id==='we'){check(!pet,'Your companion has already hatched');check(valid(d.item,3));type=pick(16)}
  if(id==='wk'){check(Array.isArray(d.recipe)&&new Set(d.recipe).size===3&&d.recipe.length===3&&d.recipe.every(i=>valid(i,8)));type=pick(10)}
  if(id==='wd'){check(valid(d.item,6));type=d.item}
  if(id==='wb')check(d.consent===true,'Confirm battle participation')
  if(id==='wc'||id==='wp')type=pick(7)
  if(id==='ws')type=pick(12)
  add(w,me,id)
  const room=w.rooms[id];room.start||=now
  const seat=room.seats.at(-1)
  Object.assign(seat,{at:now,until:now+sites[id][4]*1000,type})
  if(id==='we'){seat.egg=d.item;m.pets[me]={type,at:now,name:''}}
  if(id==='wh'){seat.secret=pick(4);seat.zone=0}
  if(id==='wk'){seat.hue=d.recipe.reduce((a,b)=>a+b)%7}
  return
 }
 check(r?.id===id)
 if(action==='leave'){remove(w,me);w.moves[me]={exit:true,ride:id,stamp:now};return}
 check(action==='interact')
 const p=r.seats.find(s=>s.uid===me),i=d.item
 check(!p.tap||now-p.tap>=250)
 if(id==='wb'){
  check(valid(i,9))
  const others=r.seats.filter(s=>s!==p)
  const target=others[pick(others.length||1)]
  if(target)target.spell={i,until:now+4000}
  else p.dummy={i,until:now+4000}
 }else if(id==='wh'){
  check(valid(i,4));p.zone=i
  if(i===p.secret){earn(bag,'3:8');p.found=true}
 }else if(id==='wc')p.type=(p.type+1+pick(6))%7
 else if(id==='wf'){check(valid(i,7));p.type=i===6?pick(6):i}
 else if(id==='wd'||id==='wr'){check([-1,0,1].includes(i));p.lane=Math.max(-2,Math.min(2,(p.lane||0)+i));if(!i)p.boost=now}
 else check(false)
 p.tap=now
}


