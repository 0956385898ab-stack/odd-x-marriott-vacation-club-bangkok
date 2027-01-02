{
const stops=[[0,0],[60,0],[136,9],[211.5,3],[219,111],[96,105],[0,118.5],[-135,118.5],[-306,12],[-240,25.5],[-135,0],[-69,0],[0,31.5]]
let districts,previous=''
window.population=data=>{
 const busy=new Set([...data.online,myUid(),...data.rooms.flatMap(r=>r.seats.map(p=>p.uid)),...(data.pairs||[]).flatMap(p=>[p.host,p.guest]),...Object.keys(data.bali?.play||{}),...Object.keys(data.hk||{})])
 const sig=[...busy].sort().join('/')+!!data.tw+':'+people.length
 if(sig===previous)return
 previous=sig
 if(!districts||data.tw&&!districts[5].length)districts=stops.map(([x,z],i)=>cells.filter(c=>!c.station&&c.links?.length&&Math.abs(c.x-x)<(i===7?104:23)&&Math.abs(c.z-z)<(i===12?2:i===8?3:i===0?21:9)&& (i!==7||c.x< -72)))
 for(const a of people)if(a.district&&busy.has(club.uid(a))){
 a.district=null
 if(!a.manual&&!a.liveRoom&&!a.parked){if(a.next)a.next.owner=null
 Object.assign(a,{next:null,path:[],goal:null,wait:300,parked:true,action:'idle'})}
 }
 const free=people.filter(a=>!busy.has(club.uid(a))&&!a.district&&!a.liveRoom&&!a.play&&!a.manual&&!a.sharedSeat&&!a.liveGate).sort((a,b)=>Number(!!a.seat)-Number(!!b.seat))
 for(let n=1;n<=people.length&&free.length;n++)for(const [i,zone] of districts.entries()){
 if(i===5&&!data.tw||!free.length||people.filter(a=>a.district?.[0]===zone[0]).length>=n)continue
 const available=zone.filter(c=>!c.owner&&people.every(a=>dist(a.cell,c)>3))
 const cell=rand(available.length?available:zone.filter(c=>!c.owner));if(!cell)continue
 const a=free.shift()
 if(a.next)a.next.owner=null
 if(a.cell.owner===a)a.cell.owner=null
 release(a);normalPose(a);cell.owner=a
 Object.assign(a,{cell,district:zone,next:null,path:[],goal:null,leaving:false,action:'idle',wait:Math.random()*14,parked:false})
 a.root.position.set(cell.x,deckY(cell.x,cell.z),cell.z)
 }
}
const path=new T.CatmullRomCurve3([...stops.slice(0,4),[235,48],...stops.slice(4,8),[-264,118],[-319,94],[-320,46],...stops.slice(8,12),[-45,30],stops[12],[23,23]].map(([x,z])=>new T.Vector3(x,8,z)),true)
path.arcLengthDivisions=2400
const length=path.getLength(),green=0x087362,jade=0x23ce9b,gold=0xffc04e,red=0xb42b31,cream=0xffefc2
const train=Array.from({length:10},(_,i)=>{
 const g=group(scene,0,0,0)
 box(g,0,0,0,2.7,.68,3.62,green,.23)
 box(g,0,.33,0,2.82,.14,3.7,gold)
 if(!i){
 box(g,0,1,0,3.6,2.6,3.4,jade,.55)
 box(g,0,.56,2,3.2,1.2,2.5,green,.4)
 box(g,0,-.14,2,3.1,.34,2.6,gold)
 box(g,0,.17,2,3.15,.25,2.55,red)
 for(let d of [-1,1]){
 for(let j=0;j<4;j++)box(g,d*(1.62+j*.17),1.28,-1-j*.41,.55,2.4-j*.3,1,red).rotation.x=-.55
 box(g,d*1.16,2.86,-.62,.36,2.1,.36,gold).rotation.z=-d*.36
 box(g,d*1.62,3.24,-.62,.86,.24,.3,gold)
 orb(g,d*1.12,1.57,1.55,.58,cream);orb(g,d*1.12,1.55,2,.28,0x1c2036)
 orb(g,d*.82,1.17,2.82,.24,gold)
 box(g,d*2,.58,2.74,2.3,.1,.12,gold).rotation.z=d*.32
 box(g,d*1.13,.12,3.27,.26,.5,.2,cream)
 }
 orb(g,0,2.38,.82,.43,gold)
 }else if(i===9){
 for(let j=0;j<6;j++)box(g,0,.5+j*.13,-j*.63,2.6-j*.39,.68,.8,j%2?gold:jade)
 }else{
 box(g,0,.58,-.85,2.2,.76,.42,red)
 for(let d of [-1,1]){
 box(g,d*1.25,.71,0,.16,.66,3.4,red)
 box(g,d*1.25,1.07,0,.2,.14,3.5,gold)
 orb(g,d*1.23,1.22,-1.4,.26,gold)
 box(g,d*1.39,.02,0,.12,.48,.48,cream).rotation.x=.785
 }
 const st={kind:'skyrail',ride:{g,h:.58},gate:{x:0,z:0},x:0,z:0,height:8.58}
 stations.push(st);g.userData.stop=st
 }
 return g
})
classic.skyrail={id:'skyrail',title:'Dragon Express',players:[],classic:true,cap:8}
fronts.skyrail=[0,0]
const names=['Our Office','Zoo','Chinatown','Hong Kong','Forbidden Zone','Little Taiwan','Little Japan','Witching World','Bali Beach Club','Playground','Shopping','Fun Park','Riverside']
let selected=-1
window.pickRail=(x,z)=>{
 if(mineActor()?.liveRoom!=='skyrail')return false
 selected=stops.map(([a,b],i)=>({i,d:Math.hypot(x-a,z-b)})).sort((a,b)=>a.d-b.d)[0].i
 club.toast('Selected · '+names[selected]);return true
}
window.nearestRailStop=()=>{
 if(selected>=0)return selected
 const p=mineActor()?.root.position||train[0].position
 return stops.map(([x,z],i)=>({i,d:dist(p,{x,z})})).sort((a,b)=>a.d-b.d)[0].i
}
window.boardDragon=()=>mineActor()?.liveRoom==='skyrail'?command('leave','skyrail'):directRide('skyrail')
const btn=actionButton(world,'Ride Dragon Express',window.boardDragon)
btn.className='baliPin';btn.id='dragonExpress'
// Elevated roadside stops keep the pedestrian grid and attraction entrances clear.
const platforms=stops.map(([x,z],i)=>{
 const g=group(scene,x-6,0,z+2.5)
 box(g,0,.14,0,4.7,.27,2.1,green)
 for(let d of [-1,1]){
  box(g,d*1.83,1.66,0,.22,3.25,.25,red)
  box(g,d*1.83,.4,0,.46,.4,.51,gold)
  orb(g,d*1.47,2.58,.48,.28,red)
  box(g,d*1.47,2.3,.48,.1,.21,.1,gold)
  box(g,d*2.14,3.4,0,.82,.19,2.2,gold).rotation.z=d*.32
 }
 box(g,0,3.22,0,4.45,.23,2.35,gold)
 box(g,0,3.45,0,4,.28,1.87,green)
 box(g,0,3.68,0,3.5,.23,1.15,green)
 box(g,0,3.85,0,3.08,.14,.5,gold)
 box(g,0,.68,-.46,2.65,.22,.72,red)
 box(g,0,1,-.79,2.65,.7,.14,red)
 const pin=actionButton(world,'🐉 Board Express',window.boardDragon)
 pin.className='baliPin railStation';pin.hidden=true;pin.dataset.stop=i
 pin.style.cssText='background:#154c45;border:2px solid #f2c46e;min-height:44px;max-width:128px;border-radius:22px'
 pin.title='Dragon Express · Board now'
 return {g,pin}
})
window.dragonFrame=()=>{
 const t=nowLive()/1000
 for(let [i,g] of train.entries()){
 const u=((t/150-i*3.96/length)%1+1)%1,v=path.getTangentAt(u)
 g.position.copy(path.getPointAt(u));g.position.y+=.46*Math.sin(t*1.9-i*.55)
 g.rotation.y=Math.atan2(v.x,v.z)
 const st=g.userData.stop
 if(st){Object.assign(st,{x:g.position.x,z:g.position.z,height:g.position.y+.58,angle:g.rotation.y})}
 }
 const riding=mineActor()?.liveRoom==='skyrail',p=train[0].position
 if(!riding)selected=-1
 for(const {g,pin} of platforms){
  const {x,z}=g.position,[u,v]=project(x,4.8,z)
  g.visible=u>-15&&u<115&&v>-25&&v<115
  pin.hidden=riding||u<6||u>94||v<6||v>92
  if(!pin.hidden)place(pin,x,4.8,z)
 }
 if(btn.dataset.riding!==String(riding)){
 btn.dataset.riding=String(riding);btn.textContent=riding?'Leave Express':'Ride Dragon Express'
 }
 if(riding){const text='LEAVE · '+names[window.nearestRailStop()];if(btn.textContent!==text)btn.textContent=text;btn.hidden=false;btn.style.left='50%';btn.style.top='75%'}
 else{const [x,y]=project(p.x,p.y+5,p.z);btn.hidden=x<4||x>96||y<5||y>95;if(!btn.hidden)place(btn,p.x,p.y+5,p.z)}
}
}
