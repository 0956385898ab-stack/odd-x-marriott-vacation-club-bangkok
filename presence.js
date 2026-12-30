// The owner supplies motion between authoritative game events. Never stream inventory or identity.
{
const packets=new Map(),undo=[]
let ready=false,moves={},last='',sent=-Infinity,seenAt=0
window.poseSnapshot=data=>{
 ready=true;moves=data.moves
 for(const [id,p] of packets)if(p.v[0]<(moves[id]?.stamp||0))packets.delete(id)
}
window.readPose=([id,at,v])=>{
 if(id===myUid()||!Array.isArray(v)||v.length!==22)return
 const old=packets.get(id)
 if(old&&old.at>=at)return
 packets.set(id,{v,at,received:performance.now(),prev:old?.v,prevTime:old?.at})
}
const parts=a=>[a.root.position.x,a.root.position.y,a.root.position.z,...a.root.rotation.toArray().slice(0,3),a.body.position.x,a.body.position.y,a.body.position.z,...a.body.rotation.toArray().slice(0,3),a.body.scale.x,...[...a.legs,...a.arms].flatMap(l=>[l.rotation.x,l.rotation.z])]
function poseAt(a,v){
 a.root.position.set(...v.slice(0,3));a.root.rotation.set(...v.slice(3,6))
 a.body.position.set(...v.slice(6,9));a.body.rotation.set(...v.slice(9,12));a.body.scale.setScalar(v[12])
 ;[...a.legs,...a.arms].forEach((l,i)=>{l.rotation.x=v[13+2*i];l.rotation.z=v[14+2*i]})
}
window.livePose=a=>{
 if(!ready||!club.member())return
 const id=club.uid(a),now=performance.now(),stamp=moves[id]?.stamp||0
 if(id===myUid()){
  if(now-sent<105||document.hidden||window.carryHost?.(a)!==a)return
  const v=[stamp,...parts(a).map(n=>Math.round(n*100)/100)]
  const code=v.join()
  if(code===last&&now-seenAt<1600)return
  last=code;sent=seenAt=now;window.sendPose?.(v);return
 }
 const p=packets.get(id)
 if(!p||p.v[0]!==stamp||now-p.received>4200||window.carryHost?.(a)!==a)return
 const before=parts(a),v=p.v.slice(1),old=p.prev
 if(old&&p.at-p.prevTime<400&&old[0]===stamp&&Math.hypot(old[1]-v[0],old[3]-v[2])<5){
  const k=Math.min(1,(now-p.received)/90)
  for(let i=0;i<v.length;i++)if(Math.abs(v[i]-old[i+1])<3)v[i]=old[i+1]+(v[i]-old[i+1])*k
 }
 poseAt(a,v)
 undo.push(()=>poseAt(a,before))
}
window.remotePosition=a=>{
 const id=club.uid(a),p=packets.get(id)
 return id!==myUid()&&p&&p.v[0]===(moves[id]?.stamp||0)&&performance.now()-p.received<4200?{x:p.v[1],y:p.v[2],z:p.v[3]}:a.root.position
}
window.restorePose=()=>{while(undo.length)undo.pop()()}
}
