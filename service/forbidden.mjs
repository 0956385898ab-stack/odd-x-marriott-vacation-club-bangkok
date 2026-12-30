export const insideF=(x,z)=>x>=174&&x<=267&&z>=78&&z<=186
export const inJail=(x,z)=>x>=207&&x<=237&&z>=148&&z<168
export const stopsF={boat:[213,118.5,60],coffin:[186,156,14],web:[250.5,159,10],bed:[187.5,100.5,12],manhole:[204,111,3],grave:[195,171,9],snake:[252,114,9],ghost:[184.5,108,12],trash:[234,105,9],eye:[220.5,99,9]}
export function advanceF(w,now){
 let changed=false
 w.fz??={}
 for(const [id,f] of Object.entries(w.fz)){
  const m=w.moves[id]
  if(!m||!insideF(m.x,m.z)||!w.seen[id]){delete w.fz[id];changed=true;continue}
  if(f.until&&now>=f.until){
   if(f.act==='manhole')w.moves[id]={x:246,z:171,jump:true,stamp:now}
   delete f.act;delete f.until;changed=true
  }
  if(f.fxEnd&&now>=f.fxEnd){delete f.fx;delete f.fxEnd;changed=true}
  if(f.due&&now>=f.due){
   if(now-w.seen[id]>28000){delete w.fz[id];changed=true;continue}
   f.jail=true;delete f.due;delete f.act;delete f.until
   w.moves[id]={jump:true,x:222,z:153,stamp:now}
   w.pairs=w.pairs.filter(p=>p.host!==id&&p.guest!==id)
   changed=true
  }
 }
 return changed
}
export function movedF(w,id,now){
 const m=w.moves[id]
 if(!m||!insideF(m.x,m.z)){delete w.fz[id];return}
 const f=w.fz[id]??={due:now+30000}
 if(f.jail&&!inJail(m.x,m.z)){delete f.jail;f.due=now+30000}
 if(f.act==='boat')f.due=now+30000
 delete f.act;delete f.until
}
export function touchF(w,id,key,now){
 const m=w.moves[id]
 if(!m||!insideF(m.x,m.z))throw Error('Enter the Forbidden Zone first')
 const f=w.fz[id]??={due:now+30000}
 if(f.jail)throw Error('Walk out through the green gate first')
 if(key==='leave'){movedF(w,id,now);w.moves[id]={...m,stamp:now,jump:true};return}
 if(f.act)throw Error('Leave the current interaction first')
 if(key==='potion'||key==='bite'){
  f.fx=key==='bite'?12:Math.floor(Math.random()*12)
  f.fxEnd=now+120000+(key==='bite'?1900:0)
  if(w.berries)delete w.berries[id]
  if(key==='bite'){f.act='bite';f.until=now+1900}
  return
 }
 if(!Object.hasOwn(stopsF,key))throw Error('Unknown location')
 const [x,z,seconds]=stopsF[key]
 f.act=key;f.until=now+seconds*1000
 if(key==='boat')f.due=f.until+30000
 w.moves[id]={x,z,jump:true,stamp:now}
}
