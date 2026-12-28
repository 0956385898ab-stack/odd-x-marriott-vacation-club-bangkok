// A roaming, two-seat parade mount. All clients use the same street clock.
const rex=group(scene,0,0,0)
{
 const trunk=group(rex,0,4,0),jade=0x168877,mint=0x51bc91,ivory=0xffe3a5,orange=0xff7640
 const cube=(g,x,y,z,w,h,d,c,r=.12)=>box(g,x,y,z,w,h,d,c,r)
 cube(trunk,0,0,0,5,3.65,3.1,jade,.48)
 cube(trunk,.55,-1.15,0,3.94,1.65,2.92,ivory,.4)
 cube(trunk,1.84,1.53,0,2.38,3.9,2.42,mint,.38).rotation.z=.25
 cube(trunk,2.75,1.42,0,.77,3,2.12,ivory,.29).rotation.z=.25
 const head=group(trunk,2.35,3.43,0)
 cube(head,0,.17,0,3.29,2.88,3.45,jade,.43)
 cube(head,1.81,-.05,0,2.55,1.57,3.17,mint,.3)
 cube(head,1.39,-1.05,0,3.2,.59,2.95,ink)
 cube(head,1.28,-1.49,0,3.36,.62,3.04,ivory,.23)
 const legs=[],arms=[]
 for(let k of [-1,1]){
  cube(head,.56,.58,1.71*k,1.17,1.22,.23,cream,.11)
  cube(head,.74,.57,1.85*k,.63,.83,.12,ink)
  cube(head,.89,.79,1.93*k,.21,.23,.06,0xffffff)
  cube(head,.4,1.29,1.69*k,1.41,.26,.39,mint).rotation.z=-.14
  cube(head,2.7,.66,k, .44,.27,.4,green)
  cube(head,-.62,-.3,k*1.73,.61,.29,.12,0xff9565)
  for(let i=0;i<4;i++)cube(head,.67+i*.67,-.91,k*1.47,.33,.43,.25,cream,.05)
  const leg=group(trunk,-.7,-.47,k*1.39);legs.push(leg)
  cube(leg,0,-.49,0,1.87,2.5,1.08,jade,.29)
  cube(leg,-.32,-2,0,1.1,1.97,.92,mint)
  cube(leg,.23,-3.02,0,2.37,.86,1.21,jade)
  for(let i=-1;i<=1;i++)cube(leg,1.48,-3.12,i*.4,.52,.44,.31,ivory)
  const arm=group(trunk,1.94,.14,k*1.45);arms.push(arm)
  cube(arm,.21,-.44,0,.62,1.34,.58,jade)
  cube(arm,.82,-.84,0,1.21,.51,.6,mint)
  for(let j=0;j<2;j++)cube(arm,1.46,-.8,.31*j-.15,.34,.33,.22,ivory)
  for(let j=0;j<3;j++)cube(trunk,-1.72+j*.84,.81,k*1.56,.49,.59,.1,mint)
 }
 for(let i=0;i<3;i++)cube(head,-1.25+i*.77,1.57,0,.76,.79,.6,i===1?gold:orange).rotation.z=.78
 const tail=group(trunk,-2,.16,0)
 for(let i=0;i<6;i++){
  const h=2.4-i*.37,y=-.46*i+.088*i*i
  cube(tail,-i*.88,y,0,1.2,h,h,jade)
  cube(tail,-i*.88,y+h*.5,0,.71,.71,.54,i%2?orange:gold).rotation.z=.78
 }
 cube(trunk,-.71,1.85,0,3.24,.4,3.4,gold)
 cube(trunk,-.71,2.1,0,3.13,.36,3.21,0x982e47)
 for(let k of [-1,1]){
  cube(trunk,-.74,1.46,k*1.66,2.58,.97,.18,0x982e47)
  cube(trunk,-.74,1.4,k*1.78,.56,.56,.15,gold).rotation.z=.785
  passenger('dino',group(trunk,-.69+k*.91,1.57,k*.42),136+k*2,0,0)
 }
 sign('Dino Express',136,0)
 const label=signs.at(-1),bursts=[]
 for(let i=0;i<3;i++){
  const g=group(scene,0,0,0),mat=new T.MeshBasicMaterial({color:[0xffc633,0xff467b,0x57f6ff][i]})
  for(let j=0;j<24;j++){
   const p=cube(g,0,0,0,.145,.44,.15,cream,0);p.material=mat
   p.rotation.z=j*tau/24
  }
  bursts.push(g)
 }
 ticks.push(t=>{
  driveTaxi(rex,t*.54+23,4)
  const phase=t*4.25,s=Math.sin(phase)
  trunk.position.y=4+.13*Math.abs(s)
  head.rotation.z=.065*Math.sin(phase*.5)
  tail.rotation.y=.26*s
  legs.forEach((l,i)=>{const v=i?1:-1;l.rotation.z=v*.38*s;l.position.y=-.47+.46*Math.max(0,v*Math.cos(phase));arms[i].rotation.z=-v*.27*s})
  const {x,y,z}=rex.position
  label.x=x;label.y=y-.73;label.z=z+1.1
  window.positionRide?.(label)
  const riders=stations.filter(st=>st.kind==='dino'&&st.owner?.action==='dino')
  bursts.forEach((g,i)=>{
   g.visible=riders.length>0;if(!g.visible)return
   let u=(t/1.95+i/3)%1,seat=riders[i%riders.length]
   seat.ride.g.getWorldPosition(g.position)
   g.position.y+=3.4+Math.min(1,u*4)*2.85
   g.position.x+=(i-1)*2.38*Math.min(1,u*4)
   const f=Math.max(0,(u-.25)/.75)
   g.scale.setScalar(1-f*f)
   g.children.forEach((p,j)=>{
    p.visible=f>0||j===0
    const r=(j%2?2.55:1.65)*Math.sqrt(f)
    p.position.set(-Math.sin(p.rotation.z)*r,Math.cos(p.rotation.z)*r-1.55*f*f,0)
   })
  })
 })
}
function hitsRex(e){
 const b=world.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera)
 return ray.intersectObject(rex,true).length>0
}
