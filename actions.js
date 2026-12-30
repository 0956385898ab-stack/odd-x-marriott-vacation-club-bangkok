const stations=[];
function station(x,z,kind,gateX,gateZ,height=.65,angle=0){
 const gate=cells.filter(c=>!c.station).sort((a,b)=>dist(a,{x:gateX,z:gateZ})-dist(b,{x:gateX,z:gateZ}))[0];
 if(!gate||dist(gate,{x:gateX,z:gateZ})>2)return;
 const s={x,z,kind,gate,height,angle};gate.station=s;stations.push(s)
}
for(let b of beds)station(b.x,b.z+1,'sleep',b.x+3,b.z,1.54);
for(let [x,z] of [[15,22.5],[21,22.5],[18,25.5],[24,25.5]])station(x,z,x===21||x===24?'sing':'dance',x,z,.13);
for(let [kind,x,z] of furnishings){
 if(kind==='sofa')for(let k of [-2,0,2])station(x+k,z+.54,'sit',x+k,z+1.8,.74);
 if(kind==='table')for(let k of [-2,0,2])for(let side of [-1,1])station(x+k,z+side*1.9,'sit',x+k,z+side*3.65,.61,side>0?Math.PI:0);
 if(kind==='desk')for(let k of [-1,1]){
  let q=x+k;B(q,.36,z+1.55,.96,.7,.92,greenery,.12);station(q,z+1.55,'sit',q,z+2.7,.53,Math.PI)
 }
}
for(let x of [-7.5,-4.5,-1.5,1.5,4.5,7.5]){B(x,.4,26.8,1,.8,.9,greenery);station(x,26.8,'sit',x,27,.57,Math.PI)}
for(let ride of rides){
 let gate=cells.filter(c=>!c.station&&districtOf(c.x)===districtOf(ride.x)).sort((a,b)=>dist(a,ride)-dist(b,ride))[0];
 let s={kind:ride.kind,ride,gate,x:ride.bench?.[0]??ride.x,z:ride.bench?.[1]??ride.z,height:1,angle:0};
 stations.push(s);gate.station=s
}
animateParks();
function reserve(a,s){a.seat=s;s.owner=a}
function release(a){a.boarded=false;if(a.seat){a.seat.owner=null;a.seat=null}}
function arrive(a){
 if(a.manual&&!chosen)say(a.name+" · Arrived");
 a.action=a.seat?.kind||(a.cell.x>11&&a.cell.x<27&&a.cell.z>=21&&a.cell.z<28?rand(["dance","sing"]):"idle");a.wait=a.manual?300:(a.action==="sit"?90:30)+Math.random()*65;a.manual=null;
 if(a.district&&!a.manual)a.wait=4+Math.random()*19; a.angle=a.seat?.angle??(Math.random()-.5);a.goal=null;
}
const moving=()=>people.filter(a=>a.next||a.path.length).length;
function plan(a){
 if(a.district){
 const local=a.district.filter(c=>!c.owner&&!c.station&&dist(c,a.cell)<13)
 a.goal=rand(local);a.path=route(a.cell,a.goal)
 if(!a.path.length||a.path.length>14){a.path=[];a.wait=2+Math.random()*5}
 return
 }
 if(moving()>=7){a.wait=2+Math.random()*6;return}
 const open=stations.filter(s=>!s.ride?.g&&!s.owner&&!s.gate.owner),special=open.filter(s=>s.kind!=='sit');
 const s=rand(Math.random()<.6&&special.length?special:open);
 let wander=Math.random()<.53,zone=rand([0,1,2,3,5,4,6]);let target=wander?rand(cells.filter(c=>districtWalk(c,zone))):s?s.gate:rand(rand(zones).cells);
 if(!target)return;
 a.path=route(a.cell,target);
 if(!a.path.length){a.wait=2+Math.random()*7;return}
 if(s&&!wander)reserve(a,s);a.goal=target
}
function pose(a,dt){
 let p=a.root.position,t=a.phase+elapsed*(a.i%3*.34+2.9),s=a.seat,act=a.action;
 const swim=act==="pool",sleep=act==='sleep',dance=act==='dance',sing=act==='sing',sit=act==='sit'||(act!=='idle'&&!!s?.ride);
 if(act==='skyrail'&&s)a.angle=s.angle; if((act==='tuk'||act==='dino')&&s?.ride?.g)a.angle=Math.PI/2+(act==='dino'?rex:s.ride.g.parent).rotation.y
 let b=a.body,lerp=s?.ride?1:Math.min(1,dt*4),step=a.next?(b.userData.shoe===19?.19:.49)*Math.sin(a.phase):0;
 if(act==='idle'&&!a.leaving)p.y=deckY(p.x,p.z);
 if(s&&act!=='idle'&&!a.next&&!a.path.length)p.lerp(new T.Vector3(s.x,s.height,s.z),lerp);
 b.rotation.x+=((swim?1.24*Math.cos(elapsed*.54+a.i):sleep?-Math.PI/2:0)-b.rotation.x)*lerp;
 b.rotation.y+=Math.atan2(Math.sin(a.angle-b.rotation.y),Math.cos(a.angle-b.rotation.y))*lerp;
 b.rotation.z=dance?.24*Math.sin(t):sing?.08*Math.sin(t):0;
 a.poseY=b.position.y=dance?.32*Math.abs(Math.sin(t)):sleep?.025*Math.sin(t):Math.abs(step)*.12;
 for(let i=0;i<2;i++){
  let d=i?1:-1;a.legs[i].rotation.x=swim?.28*d*Math.sin(t*3):sit?-1.46:dance?.48*Math.sin(t)*d:step*d;
  a.arms[i].rotation.x=swim?t*2+i*Math.PI:sing&&i?-1.96:sit?-.54+.14*Math.sin(t):dance?-.72:-step*d;
  a.arms[i].rotation.z=dance?d*(1.44+.97*Math.sin(t+d)):0
 }
 if(a.wave>performance.now())a.arms[1].rotation.z=2.3+.42*Math.sin(performance.now()/90);
 const icon=sleep?'Zᶻ ᶻ':sing?'♫':dance?'♪':'';
 if(a.icon.textContent!==icon)a.icon.textContent=icon;
 if(icon)place(a.icon,p.x+1.15,p.y+(sleep?1:1.96)+.22*Math.sin(t),p.z);
}
function advance(a,dt){
 if(a.manual&&a.cell.witch)dt*=2.3
 let p=a.root.position;if(chosen===a){if(a.seat?.ride)pose(a,dt);return};a.wait-=dt;
 if(a.leaving){if(a.seat?.ride)p.set(a.cell.x,.09,a.cell.z);p.lerp(new T.Vector3(a.cell.x,.09,a.cell.z),Math.min(1,dt*4));if(dist(p,a.cell)<.05){a.leaving=false;release(a);a.wait=a.manual?0:4+Math.random()*14}}
 else if(a.wait<=0){
  if(a.action!=='idle'){a.action='idle';a.leaving=true}
  else{
   if(!a.next&&!a.path.length){if(a.manual)direct(a);else plan(a)}
   if(!a.next&&a.path.length){
    let c=a.path.shift();
    if(c.owner||c.station?.owner&&c.station.owner!==a){a.path=route(a.cell,a.goal);if(!a.path.length){release(a);a.wait=a.manual?1:4+Math.random()*10}}
    else{a.next=c;c.owner=a}
   }
   if(a.next){
    let c=a.next,d=dist(c,p),f=Math.min(1,dt*(a.manual?6.5:a.speed)/Math.max(d,.001));a.angle=Math.atan2(c.x-p.x,c.z-p.z);
    p.x+=(c.x-p.x)*f;p.z+=(c.z-p.z)*f;a.phase+=dt*a.speed*4;
    if(f===1){a.cell.owner=null;a.cell=c;a.next=null;if(!a.path.length){if(a.manual&&!a.goal)a.wait=0;else arrive(a)}}
   }
  }
 }
 pose(a,dt)
}
