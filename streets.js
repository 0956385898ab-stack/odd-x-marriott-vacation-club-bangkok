// Streetscape modules share materials and batch by neighbourhood.
{
 const groups=[],lights=new T.MeshBasicMaterial({color:0xffdc91})
 function quarter(x,z,draw){
  const root=group(scene,0,0,0)
  const block=(...args)=>box(root,...args,0)
  const glow=(...args)=>{block(...args,0xffdb95).material=lights}
  const lantern=(x,z,c,h=3.1)=>{
   block(x,h/2,z,.15,h,.15,0x443238)
   block(x,h,z,.76,.18,.76,c)
   glow(x,h+.43,z,.56,.72,.56)
   block(x,h+.85,z,.91,.15,.91,c);block(x,h+1,z,.52,.18,.52,c)
  }
  const beds=(x,z,c)=>{
   block(x,.35,z,3,.65,1,0x795641)
   for(let i=-2;i<=2;i++){
    block(x+i*.54,.82,z,.55,.45+.21*Math.cos(i*2),.82,0x497650)
    block(x+i*.54,1.11+.14*Math.cos(i*2),z,.31,.29,.4,i%2?c:0xffe5bb)
   }
  }
  draw(block,glow,lantern,beds)
  consolidate(root);groups.push({root,x,z})
 }
 const oak=0x723d31,teal=0x294750,gold=0xe4ac59,ivory=0xffefd6
 quarter(0,109,(b,g,l,f)=>{
  for(let [x,z,h,k] of [[-42,84,10,1],[-28,104,8,-1],[-42,124,11,1],[7,83,9,-1]]){
   b(x,7,z,6,h-6,4,oak)
   for(let i=-2;i<=2;i++){
    g(x+i,7.33,z+2.06,.83,1.37,.12)
    b(x+i,7.33,z+2.16,.08,1.42,.09,oak)
   }
   for(let i=0;i<5;i++)b(x,h+i*.37,z,8-i*.21,.4,6-i*1.18,i===0?oak:teal)
   for(let i=0;i<3;i++)b(x+3*k,h+1+i*.57,z,1.6-i*.4,.48,1.6-i*.4,teal)
   f(x, z+7,0xff92ae);l(x+2*k,z+7,teal)
  }
  for(let [x,z] of [[-16,98],[17,118],[0,98],[-35,118]]){
   for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<12)
    b(x+1.38*i,.18,z+1.18*j,1.33,.04,1.13,(i+j)%2?0xbfa58c:0xd6bc9e)
   for(let k of [-1,1])l(x+k*5,z-2,oak,2.4)
  }
 })
 quarter(0,0,(b,g,l,f)=>{
  for(let [x,z,w,d] of [[14,-15,.3,11],[23,-8,10,.3],[-16,-17,.3,7]]){
   for(let i of [-.48,0,.48])b(x+i*w,2,z+i*d,.13,4,.13,teal)
   b(x,4,z,w,.17,d,oak);g(x,3.89,z,w*.95,.08,d*.95)
  }
  for(let [x,z] of [[-21,14],[21,14],[21,-14],[-4,-15]]){
   for(let k of [-1,1]){b(x+2*k,5,z,.07,2,.07,oak);g(x+2*k,4,z,1.55,.23,1.55)}
  }
  for(let x of [-26,-17,-9,9,18,26])f(x,-20.7,0xff9865)
 })
 quarter(-136,1,(b,g,l,f)=>{
  for(let i=0;i<9;i++){
   const x=i<5?-162+i*13:-158+(i-5)*15+(i<7?-1.5:1.5),z=i<5?-13:17,h=i===8?8:5.5+i%3*.55
   let w=i%2?6:9
   b(x,h+1,z-1,w,2,5,teal)
   for(let j=-2;j<=2;j++)g(x+j*w*.18,h+1,z+1.55,w*.14,1.28,.18)
   b(x,h+2,z-1,w+.6,.27,5.6,gold)
   for(let k of [-1,1]){b(x+k*5.2,2.3,z+4.29,.23,4.6,.48,gold);f(x+k*4,z+4.88,0xed86ac)}
   g(x,4.64,z+4.36,10.6,.11,.35)
  }
 })
 quarter(220,0,(b,g,l,f)=>{
  for(let i=0;i<9;i++){
   const x=185+i*9,h=[9,14,10,12,16,21,12,24,18][i]
   for(let j=3;j<h;j+=2.5)for(let k=-2;k<=2;k++)for(let d of [-1,1])
    b(x+d*3.84,j,-12+k*2,.17,1.56,1.34,(i+k+Math.floor(j))%3?0x46818e:0xffcb7c)
   if(i%2)l(x+3,-6,teal)
   if(i<5){b(x-1,h+.77,-13,4,1.58,5,0xb7a898);b(x,h+2.85,-13,.12,3,.12,teal)}
  }
 })
 quarter(220,145,(b,g,l,f)=>{
  for(let x of [207,237])for(let z of [149,168]){
   b(x,4,z,2.3,8,2.3,0x374048);g(x,8,z,3,1.51,3)
   for(let d of [-1,1])for(let k of [-1,1])b(x+d*1.52,8,z+k*1.52,.22,2,.22,teal)
   b(x,9,z,4,.6,4,0x242530)
  }
  for(let x of [187,219,249])for(let k of [-1,1])l(x+5*k,94,0x26363b,4)
 })
 quarter(135,0,(b,g,l,f)=>{
  for(let x=110;x<166;x+=9){
   let h=10+Math.abs(Math.sin(x))*4
   b(x,h/2,-19,7,h,4,0x975544)
   for(let j=0;j<4;j++)b(x,h+j*.45,-19,8.6-j*.89,.46,6-j*1.32,teal)
   for(let j=-2;j<=2;j++)g(x+j*1.3,h-1.4,-16.9,1,1.48,.16)
   l(x,-12,oak)
  }
 })
 quarter(-307,6,(b,g,l,f)=>{
  for(let x of [-333,-282]){
   for(let i=0;i<5;i++)b(x,5+i*.4,8,12-i*1.74,.47,6-i*.96,0xbb8650)
   for(let k of [-1,1]){l(x+4.6*k,10,oak);f(x+3*k,10.6,0xfa746d)}
  }
  for(let i=-4;i<=4;i++)g(-310+i, .22,14,.48,.05,.25)
 })
 quarter(-64,0,(b,g,l,f)=>{
  for(let x of [-95,-69,-39]){
   for(let k of [-1,1]){l(x,3.7*k,teal,4);b(x,3,k*3.7,.41,6,.41,teal)}
   b(x,6,0,.74,.46,8.3,0xb23746)
   for(let j=-4;j<=4;j++)g(x,6.4,j*.88,.39,.41,.41)
  }
 })
 quarter(-236,25,(b,g,l,f)=>{
  for(let x=-270;x<-176;x+=9)for(let d of [-1,1]){
   l(x,25+d*4.6,teal,2.5+Math.cos(x))
   for(let j=0;j<5;j++)b(x+j*1.8,.15,25+d*3,1.6,.04,.25,j%2?gold:ivory)
  }
 })

 quarter(135,63,(b,g,l,f)=>{
  for(let x of [109,118,126,144,152,161]){
   for(let j=0;j<3;j++)b(x,4+j*.39,60,6-j*1.6,.43,3.8-j*1.19,j===0?oak:teal)
   for(let k of [-1,1])g(x+k*2,3.3,61.7,.29,.39,.31)
  }
  for(let x of [109,121,149,161]){b(x,2.5,68,.11,3,.11,oak);b(x,4,68,4.6,.18,3.9,0xa33139);b(x,4.2,68,3.4,.25,2.9,0xe65b3d)}
 })
 quarter(0,36,(b,g,l,f)=>{
  for(let x of [-76,-34,0,35,73,116]){
   let z=quai(x)
   for(let k of [-1,1])b(x+k*1.75,2,z+2.35,.22,4,.22,oak)
   for(let j=0;j<4;j++)b(x,4+j*.32,z+2.35,5-j*.9,.37,3.2-j*.76,j===0?gold:teal)
   g(x,3.8,z+2.35,3,.16,.31)
  }
 })
 quarter(-139,52,(b,g,l,f)=>{
  for(let x of [-158,-146])for(let z of [44,52,60,68]){
   b(x,2.44,z,.21,4.88,.21,teal)
   for(let j=0;j<3;j++)g(x,4.8+j*.28,z,1.2-j*.3,.26,.92)
  }
  for(let z of [44,68]){b(-152,5,z,12,.21,.3,gold);for(let i=-4;i<=4;i++)g(-152+i,4.81,z,.3,.3,.3)}
 })
 // A local shadow frustum follows the camera in snapped steps.
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 sun.castShadow=true
 scene.add(sun.target)
 const sh=sun.shadow
 Object.assign(sh.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:210})
 sh.camera.updateProjectionMatrix()
 sh.mapSize.setScalar(mediaWorld.matches?768:1536)
 sh.bias=-.00028;sh.normalBias=.043;sh.radius=2;sh.intensity=.48
 let previousKey='',updated=0
 function sunFrame(){
  const low=quality==='Low';if(sun.castShadow===low){sun.castShadow=!low;renderer.shadowMap.enabled=!low}if(low){previousKey='';return}
  const x=Math.round(cx/15)*15,z=Math.round(-cy/9)*15,now=performance.now()
  const key=[x,z,window.vLight,quality].join('/')
  if(previousKey===key&&now-updated<(quality==='High'?450:2200))return
  const noon=window.vLight===1
  sun.position.set(x-48,noon?110:72,z+45);sun.target.position.set(x,0,z)
  sun.target.updateMatrixWorld()
  sh.intensity=quality==='Low'?0:noon?.42:.52
  renderer.shadowMap.needsUpdate=quality!=='Low'||previousKey!==key
  previousKey=key;updated=now
 }
 const pool=new T.InstancedMesh(new T.CircleGeometry(1,14),new T.MeshBasicMaterial({color:0x361e28,opacity:.19,transparent:true,depthWrite:false}),Math.max(128,people.length))
 const m=new T.Object3D();pool.frustumCulled=false;scene.add(pool)
 window.sceneryTick=()=>{
  sunFrame();const radius=50+42/zoom*(1+1/aspect)
  for(let q of groups)q.root.visible=Math.hypot(q.x-cx,q.z+cy/.6)<radius
  lights.color.setHex(window.vLight===4?0xffb257:0xffdf9c)
  let count=0
  for(let a of people){
   if(a.hit.hidden||a.liveRoom||count>=pool.instanceMatrix.count)continue
   let p=a.root.position;m.position.set(p.x+.22,p.y+.065,p.z-.16)
   m.rotation.x=-Math.PI/2;m.scale.set(.95,.59,1).multiplyScalar(a.body.scale.x);m.updateMatrix();pool.setMatrixAt(count++,m.matrix)
  }
  pool.count=count;pool.instanceMatrix.needsUpdate=true
 }
}