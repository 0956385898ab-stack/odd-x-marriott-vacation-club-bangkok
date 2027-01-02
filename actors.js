import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const $=id=>document.getElementById(id),world=$('world'),view=$('view'),scene=new T.Scene(),camera=new T.OrthographicCamera(-18.7,18.7,12.1,-12.1,.1,130),renderer=new T.WebGLRenderer({preserveDrawingBuffer:false,alpha:true,antialias:true});
renderer.setPixelRatio(1);world.prepend(renderer.domElement);
camera.position.set(4,23,65);camera.lookAt(0,9.8,0);scene.add(new T.HemisphereLight(0xfff6e4,0xb5a599,2.1));const sun=new T.DirectionalLight(0xffefd7,2.05);sun.position.set(-12,24,14);scene.add(sun);
const mats={},geo={},ink=0x302635,wood=0xc48a5c,cream=0xffefd2,green=0x286657;
function group(parent,x,y,z){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function box(p,x,y,z,w,h,d,c,r=.04){let k=[w,h,d,r].join(),g=geo[k]??=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m=mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.58}),o=new T.Mesh(g,m);o.receiveShadow=true;o.castShadow=h>.32&&w<42&&d<42;p.add(o);o.position.set(x,y,z);return o}
function plant(p,x,z){box(p,x,.32,z,.65,.64,.65,0xd77651,.1);for(let j=-2;j<=2;j++)box(p,x+j*.14,1.15-Math.abs(j)*.1,z,.23,1.22,.29,j%2?0x427b51:0x739f55,.1).rotation.z=-j*.34}
const people=[],shirts=[0x46918d,0xf39346,0xc55e63,0x6384be,0xce98bb,0xe5b544,0x547763],hair=[0x392322,0x201e24,0x7e452c,0x54342b];
function person(name,i){
 const hero=details[i].special,f=3-Math.floor(i/7),col=i%7,x=-11.7+col*3.86,y=f*4.32,root=group(scene,x,y,1.48),body=group(root,0,0,0),styleIndex=details[i].look??i,color=hero?0x63209c:shirts[styleIndex%7],skin=0xfff7ed,hc=hero?0x472055:hair[styleIndex%4];
 const profile=details[people.length];const legs=[],arms=[];for(let s of [-1,1]){
 let leg=group(body,s*.17,.6,0);legs.push(leg);box(leg,0,-.23,0,.3,.48,.36,hero?0xd72d44:0x33475d);box(leg,0,-.49,.04,.32,.2,.46,hero?0xd72d44:ink);
 let arm=group(body,s*.41,1.12,0);arms.push(arm);box(arm,0,-.18,0,.22,.46,.32,color,.09);box(arm,0,-.46,.04,.23,.24,.27,skin,.1);
 }
 box(body,0,.88,0,.69,.68,.46,color,.1);box(body,0,1.04,.245,.15,.18,.05,hero?0xffd454:cream);
 box(body,0,1.57,0,.91,.78,.77,skin,.18);const hairStart=body.children.length;box(body,0,1.93,-.03,1,.35,.87,hc,.16);
 if(!hero&&(profile?(profile.hair?profile.hair!=="short":profile.gender==="F")&&people.length%2===0:styleIndex%4===2))box(body,0,2.18,-.14,.45,.39,.45,hc,.18);if(!hero&&(profile?(profile.hair?profile.hair!=="short":profile.gender==="F")&&people.length%2===1:styleIndex%4===3))for(let side of [-1,1])box(body,side*.43,1.53,0,.2,.84,.66,hc,.1);box(body,-.27,1.81,.34,.44,.2,.18,hc,.09).rotation.z=.24;
 if((profile?(profile.hair?profile.hair!=="short":profile.gender==="F"):styleIndex%3===1)||hero)box(body,0,1.51,-.33,1,.88,.32,hc,.15);
 for(const node of body.children.slice(hairStart))node.name="baseHair"
 const face=group(body,0,0,0);face.name='expression'
 if(hero)for(let s of [-1,1])box(body,s*.51,1.81,-.13,.33,.72,.41,0xffcd25,.16).rotation.z=s*.34
 if(hero){box(body,0,.61,0,.9,.23,.65,0x772499);box(body,.5,1.93,-.23,.35,.7,.36,hc);box(body,0,1.8,.42,.14,.14,.05,0xffbc35).rotation.z=.785}
 if(name==='Ikawa, Hanako')moonHero(body)
 if(name==='Lee, Jina'){
  body.userData.rabbit=true
  for(const side of [-1,1]){
   const ear=group(body,side*.23,1.98,-.06)
   ear.rotation.z=-side*(side<0?.29:.16)
   const length=side<0?1.39:1.56
   box(ear,0,length/2,0,.44,length,.27,0xfff8ef,.13)
   box(ear,0,length/2+.04,.135,.24,length-.29,.052,0xff90a5,.025)
   box(ear,0,length-.02,0,.32,.21,.235,0xfff8ef,.095)
  }
 }
 const tag=document.createElement('button');tag.className=profile.manager?'tag manager':'tag';tag.title=name;tag.textContent=name;world.append(tag);
 const a={root,body,legs,arms,tag,name,x,y,i,hero};a.styleIndex=styleIndex;changeFace(a,'');people.push(a);tag.onclick=()=>select(a);
}

// Face markings use the same small brick geometry as the original avatar.
function changeFace(a,mood){
 if(a.mood===mood)return
 a.mood=mood
 const face=a.body.getObjectByName('expression')
 face.clear()
 if(a.name==='Ikawa, Hanako'){face.position.z=.031;if(!mood){for(const k of [-1,1]){const eye=(x,y,z,w,h,c)=>{let o=new T.Mesh(geo.moonSphere,mats[c]??=new T.MeshStandardMaterial({color:c}));o.position.set(x,y,z);o.scale.set(w,h,.021);face.add(o)};eye(k*.172,1.59,.399,.079,.113,ink);eye(k*.172,1.57,.407,.059,.082,0x167789);eye(k*.172-.016,1.626,.427,.025,.031,cream);eye(k*.172,1.695,.392,.086,.016,ink)}for(let k of [-1,1])box(face,k*.033,1.44,.387,.078,.021,.023,0x963b5e).rotation.z=k*.3;delete a.tag.dataset.mood;return}}
 const mark=(x,y,w,h,color=ink,angle=0,z=.402)=>{
  const part=box(face,x,y,z,w,h,.022,color,.009);part.rotation.z=angle
 }
 for(const k of [-1,1]){
  const x=.176*k
  if(mood==='laugh'||mood==='cry'){
   for(const d of [-1,1])mark(x+d*.039,1.57,.104,.039,ink,-d*.73)
   if(mood==='cry'){
    mark(x,1.445,.067,.161,0x439ada,0,.41)
    mark(x-.012,1.47,.019,.098,0x9aeaff,0,.425)
   }else mark(k*.273,1.467,.105,.039,0xf59a8d)
  }else if(mood==='sleep'){
   for(const d of [-1,1])mark(x+d*.041,1.549,.094,.034,ink,d*.29)
  }else{
   const wide=mood==='wow'
   mark(x,1.567,wide?.111:.074,wide?.134:.104)
   if(wide||mood==='smirk')mark(x-.012,1.59,.026,.028,cream,0,.422)
   if(mood==='smirk')mark(x,1.66,.179,.046,ink,k*.41,.427)
   if(wide)mark(x,1.68,.12,.027,ink,k*.14)
  }
  if(!a.hero&&a.styleIndex%5===1)mark(x,1.58,.25,.026,ink,0,.43)
 }
 if(mood==='laugh'){
  mark(0,1.418,.277,.093);mark(0,1.368,.195,.058)
  mark(0,1.447,.23,.031,cream,0,.423);mark(0,1.37,.134,.037,0xef727c,0,.423)
 }else if(mood==='cry'){
  mark(0,1.407,.14,.104);mark(0,1.365,.2,.052)
  mark(0,1.37,.12,.043,0xe87879,0,.425)
 }else if(mood==='smirk'){
  mark(.012,1.4,.205,.041,ink,.12);mark(.136,1.438,.12,.04,ink,.54)
 }else if(mood==='sleep'){
  mark(0,1.403,.084,.062)
  for(let i=0;i<2;i++){
   const x=.31+i*.092,y=1.4+i*.127
   for(let k of [-1,1])mark(x,y+k*.036,.086,.021,0x5263a4,0,.45)
   mark(x,y,.097,.023,0x5263a4,.78,.45)
  }
 }else if(mood==='wow'){
  mark(0,1.405,.134,.14);mark(0,1.405,.072,.078,0x983e50,0,.423)
 }else mark(0,1.4,.15,.038)
 const icon={laugh:'😄',cry:'😭',smirk:'😏',sleep:'😴',wow:'😲'}[mood]
 if(icon)a.tag.dataset.mood=icon;else delete a.tag.dataset.mood
}// Hanako • 2016 reference, sharing the walking, riding and clothing rig.
function moonHero(body){
 const violet=0x203989,iris=0x3258b0,sea=0xfffaf5,light=0xc41a48,sun=0xffca32,skin=0xffe7d9
 const orb=(p,x,y,z,w,h,d,c)=>{
  const m=new T.Mesh(geo.moonSphere??=new T.SphereGeometry(1,24,16),mats[c]??=new T.MeshStandardMaterial({color:c}))
  m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m
 }
 for(const child of body.children.slice(4))if(child.name!=='expression')child.visible=false
 for(let k of [-1,1]){
  const leg=body.children[k<0?0:2],arm=body.children[k<0?1:3]
  leg.children[0].visible=false;leg.children[1].visible=false
  orb(leg,0,-.17,0,.104,.25,.104,skin)
  const boot=group(leg,0,0,0);boot.name="moonBoot"
  orb(leg,0,-.356,0,.115,.219,.118,light).name='moonShaft'
  orb(leg,0,-.174,0,.12,.03,.12,cream).name='moonTrim'
  orb(boot,0,-.518,.046,.119,.086,.18,light)
  arm.children.forEach(o=>o.visible=false)
  orb(arm,0,-.16,0,.084,.23,.09,skin)
  orb(arm,0,-.38,0,.09,.185,.089,sea)
  orb(arm,0,-.288,0,.099,.035,.1,light).name='moonCuff'
  orb(arm,0,-.516,0,.085,.093,.089,cream)
  orb(arm,0,-.036,0,.136,.117,.155,sea)
 }
 orb(body,0,.946,0,.303,.38,.219,sea)
 orb(body,0,1.27,0,.12,.18,.12,skin)
 orb(body,0,.788,0,.314,.069,.235,sea)
 const skirt=group(body,0,.76,0);skirt.name='moonSkirt'
 for(let j=0;j<16;j++){
  const panel=group(skirt,0,0,0);panel.rotation.y=j*Math.PI/8
  orb(panel,0,-.15,.315,.11,.235,.067,j%2?iris:violet).rotation.x=-.58
  orb(panel,0,-.31,.421,.096,.026,.056,iris)
 }
 const bow=group(body,0,0,0);bow.name='moonBow'
 for(const k of [-1,1]){
  orb(bow,k*.18,1.173,.147,.234,.065,.09,violet).rotation.z=k*.46
  orb(bow,k*.166,1.06,.224,.18,.126,.063,light).rotation.z=k*.31
  orb(bow,k*.108,.939,.226,.058,.15,.037,light).rotation.z=k*.48
  orb(bow,k*.232,.788,-.244,.248,.134,.093,light).rotation.z=k*.4
 }
 orb(bow,0,1.06,.286,.095,.095,.046,sun)
 orb(bow,0,1.06,.328,.06,.06,.024,0xfb3862)
 const hair=group(body,0,0,0);hair.name='moonPony'
 orb(hair,0,1.762,-.063,.535,.546,.479,sun)
 orb(body,0,1.636,.04,.461,.457,.407,skin).name='customFace'
 for(let k of [-1,1]){
  orb(hair,k*.426,2.167,-.067,.205,.205,.21,sun)
  orb(hair,k*.45,2.183,.087,.147,.147,.073,sea)
  orb(hair,k*.45,2.183,.122,.12,.12,.065,light)
  orb(hair,k*.425,2.23,.183,.036,.036,.016,cream)
  const points=[[.46,2.15,-.18],[.59,1.89,-.29],[.65,1.26,-.32],[.831,.61,-.31],[.82,.32,-.21],[.684,.263,-.157],[.625,.368,-.143]]
  for(const j of [0,1]){
   const curve=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x*k,y,z+j*.074)))
   hair.add(new T.Mesh(new T.TubeGeometry(curve,32,j?.022:.083,10,false),mats[j?cream:sun]))
  }
  orb(hair,k*.418,1.774,.16,.1,.32,.132,sun).rotation.z=k*.17
  orb(body,k*.45,1.366,.173,.043,.084,.044,sun)
  orb(hair,k*.222,1.996,.28,.26,.142,.136,sun).rotation.z=-k*.56
  orb(hair,k*.11,2.021,.316,.084,.175,.109,sun).rotation.z=k*.54
  orb(hair,k*.15,1.817,.391,.167,.025,.022,sun).rotation.z=k*.32
  orb(body,k*.284,1.483,.354,.063,.03,.022,0xfda1a1)
 }
 orb(hair,0,1.784,.425,.046,.059,.025,light)
}
