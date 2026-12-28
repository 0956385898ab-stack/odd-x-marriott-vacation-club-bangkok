import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const $=id=>document.getElementById(id),world=$('world'),view=$('view'),scene=new T.Scene(),camera=new T.OrthographicCamera(-18.7,18.7,12.1,-12.1,.1,130),renderer=new T.WebGLRenderer({preserveDrawingBuffer:false,alpha:true,antialias:true});
renderer.setPixelRatio(1);world.prepend(renderer.domElement);
camera.position.set(4,23,65);camera.lookAt(0,9.8,0);scene.add(new T.HemisphereLight(0xfff6e4,0xb5a599,2.1));const sun=new T.DirectionalLight(0xffefd7,2.05);sun.position.set(-12,24,14);scene.add(sun);
const mats={},geo={},ink=0x302635,wood=0xc48a5c,cream=0xffefd2,green=0x286657;
function group(parent,x,y,z){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function box(p,x,y,z,w,h,d,c,r=.04){let k=[w,h,d,r].join(),g=geo[k]??=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m=mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.58}),o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);return o}
function plant(p,x,z){box(p,x,.32,z,.65,.64,.65,0xd77651,.1);for(let j=-2;j<=2;j++)box(p,x+j*.14,1.15-Math.abs(j)*.1,z,.23,1.22,.29,j%2?0x427b51:0x739f55,.1).rotation.z=-j*.34}
const people=[],shirts=[0x46918d,0xf39346,0xc55e63,0x6384be,0xce98bb,0xe5b544,0x547763],hair=[0x392322,0x201e24,0x7e452c,0x54342b];
function person(name,i){
 const hero=details[i].special,f=3-Math.floor(i/7),col=i%7,x=-11.7+col*3.86,y=f*4.32,root=group(scene,x,y,1.48),body=group(root,0,0,0),styleIndex=details[i].look??i,color=hero?0x63209c:shirts[styleIndex%7],skin=0xfff7ed,hc=hero?0x472055:hair[styleIndex%4];
 const profile=details[people.length];const legs=[],arms=[];for(let s of [-1,1]){
 let leg=group(body,s*.17,.6,0);legs.push(leg);box(leg,0,-.23,0,.3,.48,.36,hero?0xd72d44:0x33475d);box(leg,0,-.49,.04,.32,.2,.46,hero?0xd72d44:ink);
 let arm=group(body,s*.41,1.12,0);arms.push(arm);box(arm,0,-.18,0,.22,.46,.32,color,.09);box(arm,0,-.46,.04,.23,.24,.27,skin,.1);
 }
 box(body,0,.88,0,.69,.68,.46,color,.1);box(body,0,1.04,.245,.15,.18,.05,hero?0xffd454:cream);
 box(body,0,1.57,0,.91,.78,.77,skin,.18);box(body,0,1.93,-.03,1,.35,.87,hc,.16);
 if(!hero&&(profile?(profile.hair?profile.hair!=="short":profile.gender==="F")&&people.length%2===0:styleIndex%4===2))box(body,0,2.18,-.14,.45,.39,.45,hc,.18);if(!hero&&(profile?(profile.hair?profile.hair!=="short":profile.gender==="F")&&people.length%2===1:styleIndex%4===3))for(let side of [-1,1])box(body,side*.43,1.53,0,.2,.84,.66,hc,.1);box(body,-.27,1.81,.34,.44,.2,.18,hc,.09).rotation.z=.24;
 if((profile?(profile.hair?profile.hair!=="short":profile.gender==="F"):styleIndex%3===1)||hero)box(body,0,1.51,-.33,1,.88,.32,hc,.15);
 for(let s of [-1,1]){box(body,s*.18,1.57,.393,.074,.104,.04,ink,.03);if(!hero&&styleIndex%5===1)box(body,s*.18,1.58,.413,.25,.026,.035,ink);if(hero)box(body,s*.51,1.81,-.13,.33,.72,.41,0xffcd25,.16).rotation.z=s*.34}
 box(body,0,1.4,.39,.15,.038,.03,ink);
 if(hero){box(body,0,.61,0,.9,.23,.65,0x772499);box(body,.5,1.93,-.23,.35,.7,.36,hc);box(body,0,1.8,.42,.14,.14,.05,0xffbc35).rotation.z=.785}
 const tag=document.createElement('button');tag.className=profile.manager?'tag manager':'tag';tag.title=name;tag.textContent=name;world.append(tag);
 const a={root,body,legs,arms,tag,name,x,y,i,hero};people.push(a);tag.onclick=()=>select(a);
}
