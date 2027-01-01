export const baliItems=['Oversized Sunglasses','Heart-Shaped Sunglasses','Luxury Sunglasses','Rainbow Sunglasses','Funny Giant Sunglasses','Bikini Set','Tropical Swimwear','Floral Swim Shorts','Luxury Beachwear','Funny Swimwear','Straw Hat','Tropical Flower Crown','Beach Bag','Coconut Drink','Beach Slippers','Rubber Duck Float','Flamingo Float','Unicorn Float','Donut Float','Watermelon Float','Giant Pineapple Float','Mini Tropical Boat','Swimming Trunks','Beach Shorts','Pink Duck','Golden Duck','Rainbow Duck']
export const baliSlot=i=>i<5?'eyes':i<10||i===22||i===23?'suit':i<=11?'hat':i===12?'bag':i===13?'drink':i===14?'feet':'float'
export const baliSpots={niu:[-311,5],reveal:[-311,5],ride:[-319.5,-12],relax:[-324,3],shop:[-333,12],drink:[-282,12],castle:[-291,0],party:[-293,12],wear:[-306,9]}
export const beach=(x,z)=>x>=-341&&x<=-275&&z>=-24&&z<=18
export const shore=x=>-5+1.6*Math.sin((x+310)*.23)
export function resetBali(w){
 w.bali??={bag:{},gear:{},play:{}}
 let changed=false
 for(const id of ['racer','spiral','raft']){
 if(w.rooms[id]){for(const p of w.rooms[id].seats)w.moves[p.uid]={x:-306,z:12,stamp:Date.now(),jump:true};delete w.rooms[id];changed=true}
 for(const m of Object.values(w.moves))if(m.ride===id){delete m.ride;Object.assign(m,{x:-306,z:12,jump:true});changed=true}
 }
 return changed
}
export function baliAction(w,id,d,now){
 const {bag,gear,play}=w.bali,i=d.item,k=d.key
 const check=(v,msg='Invalid beach choice')=>{if(!v)throw Error(msg)}
 if(k==='street'){
  if(gear[id])delete gear[id].suit
  if(beach(w.moves[id]?.x,w.moves[id]?.z))(w.bali.style??={})[id]=-1
  return
 }
 if(k==='equip'||k==='claim'){
 check(Number.isInteger(i)&&!!baliItems[i])
 if(k==='claim'){bag[id]??=[];if(!bag[id].includes(i))bag[id].push(i);return}
 check(bag[id]?.includes(i))
 const slot=baliSlot(i),g=gear[id]??={}
 if(slot==='suit'&&beach(w.moves[id]?.x,w.moves[id]?.z)){
  const styles=w.bali.style??={}
  styles[id]=(styles[id]??5)===i?-1:i
  return
 }
 if(k==='equip'&&g[slot]===i)delete g[slot];else g[slot]=i
 return
 }
 if(k==='style'){
 check([5,6,7,8,9,22,23].includes(i)&&beach(w.moves[id]?.x,w.moves[id]?.z))
 ;(w.bali.style??={})[id]=i;return
 }
 if(k==='leave'){
 const p=play[id]
 if(p&&p.key!=='drink'){const [x,z]=baliSpots[p.key];w.moves[id]={jump:true,x:['niu','reveal'].includes(p.key)?-305:p.key==='relax'?-328.5+3*p.seat:x,z:p.key==='relax'?6:p.key==='ride'?0:z+1.5,stamp:now}}
 delete play[id];return
 }
 check(Object.hasOwn(baliSpots,k))
 let [x,z]=baliSpots[k],seat=0
 const occupied=new Set(Object.entries(play).filter(([u,p])=>u!==id&&p.key===k).map(([,p])=>p.seat))
 while(occupied.has(seat))seat++
 if(k==='relax'){if(i!=null){check(Number.isInteger(i)&&i>=0&&i<6);check(!occupied.has(i),'This lounger is taken. Choose another.');seat=i}check(seat<6,'All loungers are taken');x=-328.5+3*seat}
 if(k==='party'||k==='ride'){check(seat<(k==='party'?10:20),'Please wait for a free spot');x+=((seat+2)%5-2)*(k==='party'?2:3);z+=(k==='ride'?-1:1)*Math.floor(seat/5)*2}
 if(k==='ride')check([15,16,17,18,19,20,21,24,25,26].includes(i))
 const m=w.moves[id],walk=i==null&&k==='relax'&&m&&beach(m.x,m.z)
 play[id]={key:k,seat,item:k==='ride'?i:null,start:now,variant:Math.floor(Math.random()*5)}
 w.moves[id]={x,z,stamp:now,jump:!walk}
}
export function baliMove(w,id){
 const m=w.moves[id],p=w.bali.play[id]
 if(!p||!m||!beach(m.x,m.z)||!(p.key==='drink'||p.key==='ride'&&m.z<shore(m.x)))delete w.bali.play[id]
}
