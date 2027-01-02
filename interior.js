const B=(...args)=>box(scene,...args),obs=[],greenery=0x777c65,wine=0x812b3d;
camera.far=300;camera.position.set(0,136,180);camera.lookAt(0,1,0);Object.assign(camera,{left:-34,right:34,top:16,bottom:-18});camera.updateProjectionMatrix();camera.updateMatrixWorld();
function project(x,y,z){let p=new T.Vector3(x,y,z).project(camera);return [(p.x+1)*50,(1-p.y)*50]}
function place(node,x,y,z){let [u,v]=project(x,y,z);node.style.left=u+'%';node.style.top=v+'%'}
function solid(x,z,w,d){obs.push([x,z,w/2,d/2])}
B(0,-.5,4,68,1,56,wood);
for(let i=0;i<48;i++)B(0,0,i-23.5,60,.05,.995,[0xe5c5a1,0xe9cba9,0xe2bf97][i%3],0);
solid(7,-10,7.2,4);solid(-1.5,-10,7.2,4);
const hour=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',timeZone:'Asia/Bangkok'}).format(new Date()),night=hour>=19||hour<6;
B(0,2,-22,68,5,.5,0x564033);
for(let x=-32.5;x<34;x+=5){B(x,2.45,-21.65,4.8,4.3,.15,night?0x34394a:hour>16?0xf2bc94:0xb7d9dc);
for(let k=-3;k<4;k++){let h=.8+Math.abs(Math.sin(x*k+3))*1.7;B(x+k*.67,.35+h/2,-21.52,.62,h,.1,night?0x192037:0x839b9c);if(night)B(x+k*.67,.96,-21.44,.23,.14,.03,0xffde85)}
B(x,2.4,-21.3,.09,4.35,.12,cream)}
for(let [x,z,w,d,c] of [[-21,14,13,10,0xb67d65],[21,14,14,11,0x9ea488],[21,-14,14,11,0xb7aa97],[11,2,10,9,0xceb89d],[-4,-15,11,9,0xa7ae9a],[0,17,12,6,0xb76d62]])B(x,.04,z,w,.06,d,c);
for(let [x,z,w,d] of [[14,-15,.3,11],[23,-8,10,.3],[19,0,.3,7],[-16,-17,.3,7],[21,5,4,.3]]){
solid(x,z,w,d);B(x,.4,z,w,.8,d,0x84614d);B(x,.85,z,w+.15,.12,d+.15,cream);
for(let i=-4;i<=4;i+=2)B(x+(w>d?i:0),1.15,z+(w<d?i:0),.65,.58,.6,greenery,.19)}
for(let [type,x,z] of furnishings){
if(type==='plant'){plant(scene,x,z);solid(x,z,1.6,1);continue}
if(type==='sofa'){solid(x,z,7,1.5);B(x,.45,z,7,.85,1.5,greenery,.18);B(x,1,z-.65,7,1,.4,0x525f47,.18);for(let k of [-2.25,0,2.25])B(x+k,.89,z,2.18,.2,1.1,0xacb299,.09);continue}
let w={desk:4,bar:8,game:5,low:4,table:6}[type],h=type==='low'?.55:1.1,d=type==='desk'?1.5:2.4;solid(x,z,w,d);
B(x,h/2,z,w-.4,h,d-.4,0x96674b);B(x,h,z,w,.19,d,type==='game'?0x427364:cream,.1);
if(type==='bar'){B(x,.6,z+1.04,w-.6,.78,.09,wine);for(let i of [-2.5,2.5])B(x+i,1.6,z,.85,1,.7,ink)}
if(type==='desk')for(let k of [-1,1]){B(x+k,1.6,z-.3,1.1,.83,.15,ink);B(x+k,1.6,z-.2,.94,.66,.05,0x709299);B(x+k,1.23,z+.35,.84,.06,.35,0x745746)}
if(type==='game')B(x,1.36,z,.08,.5,d,cream);
if(type==='table')for(let k of [-2,0,2])for(let side of [-1,1]){B(x+k,.44,z+side*1.9,1,.85,1,greenery,.13);solid(x+k,z+side*1.9,1,1)}
}
for(let [label,x,z] of areas){let n=add(world,'span',label,'zone');place(n,x,.15,z+2.2)}
for(let [kind,x,z] of furnishings){
 if(kind==='bar'){
  for(let k of [-1.1,-.55,0,.55,1.1])B(x+k,1.36,z+.42,.33,.36,.33,k===0?wine:0xe4d5c5,.08);
  for(let k of [-2.5,2.5]){B(x+k,1.78,z+.38,.65,.1,.08,0xceaf7c);B(x+k,1.47,z+.38,.42,.23,.07,0xaebaba)}
 }
 if(kind==='table'||kind==='low'){let h=kind==='low'?.55:1.1;B(x,h+.32,z,.58,.54,.58,0xbf7652,.12);for(let k of [-1,0,1])B(x+k*.27,h+.71,z,.34,.53,.35,0x687751,.13)}
 if(kind==='sofa')for(let k of [-3,3]){B(x+k,1.15,z,.49,.54,1.42,0x555f47,.13);B(x+k*.76,1.29,z-.2,.8,.75,.39,k>0?wine:cream,.13).rotation.z=k*.08}
 if(kind==='game'){for(let k of [-1,1])B(x+k*1.7,1.24,z+.4,.58,.09,.47,k>0?wine:cream,.04);B(x+.87,1.29,z-.41,.21,.21,.21,cream,.1)}
}
for(let x of [-27,-11,8,27]){B(x,3.22,-21,.13,2.9,.13,ink);B(x,1.88,-21,.98,.58,.98,0xbd8c57,.14);B(x,1.53,-21,.58,.19,.58,0xffde94)}
for(let x of [17,21,25])for(let z of [16,18])B(x,.072,z,2.65,.01,1.15,0xd5c7ad,0);
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
function consolidate(group){
 group.updateWorldMatrix(true,true);
 const batches=new Map(),meshes=[];
 group.traverse(m=>{if(!m.isMesh)return;let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);if(!batches.has(m.material))batches.set(m.material,[]);batches.get(m.material).push(g);meshes.push(m)});
 meshes.forEach(m=>m.removeFromParent());
 batches.forEach((parts,mat)=>{const merged=new T.Mesh(mergeGeometries(parts),mat);merged.castShadow=merged.receiveShadow=!!mat.isMeshStandardMaterial;group.add(merged);parts.forEach(g=>g.dispose())})
}
consolidate(scene);

