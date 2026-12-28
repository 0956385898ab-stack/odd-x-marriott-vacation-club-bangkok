// Static scenery is batched with the rides. Keep the station aprons and avenue clear.
function gardenPark(base){
 const lawn=0x92ad71, dark=0x365e4b,leaf=0x557f50,light=0x8bae52, path=0xe3be92, edge=0xffe1ac, rose=0xc35449, blue=0x296a70
 const b=(x,y,z,w,h,d,c)=>box(base,x,y,z,w,h,d,c,0)
 const slab=(x,z,w,d,c,y=.022)=>b(x,y-.04,z,w,.08,d,c)
 function grove(x,z,h=4,c=leaf){
  slab(x+.38,z+.4,2.75,2.35,0x688551,.076)
  b(x,h*.43,z,.52,h*.86,.56,wood)
  b(x,h*.77,z,2.85,1.75,2.65,c)
  b(x-.42,h*.77+1.19,z-.16,1.95,.85,1.86,c===dark?leaf:light)
  b(x+.98,h*.77+.76,z+.55,1.2,.69,1.33,c)
 }
 function bed(x,z,n,vertical=false,c=rose){
  b(x,.24,z,vertical?1.24:n,.42,vertical?n:1.24,0xb97954)
  b(x,.58,z,vertical?1.12:n-.15,.42,vertical?n-.15:1.12,dark)
  for(let i=.5;i<n;i+=.85){
   let k=i-n/2;b(x+(vertical?0:k),.88+.12*Math.cos(i*5),z+(vertical?k:0),.52,.38,.5,Math.floor(i)%3?c:butter)
  }
 }
 function bench(x,z){
  for(let i of [-1,1])b(x+i*1.4,.38,z,.32,.72,1.36,ink)
  for(let k of [-1,0,1])b(x,.81,z+k*.43,4.25,.18,.37,wood)
  b(x,1.29,z-.58,4.25,.75,.24,0x99613f)
 }
 function lightpost(x,z,c=butter){
  b(x,1.67,z,.21,3.28,.21,ink);b(x,.27,z,.6,.52,.6,ink)
  b(x,3.28,z,.76,1.04,.76,c);b(x,3.91,z,1,.22,1,ink);b(x,4.14,z,.4,.26,.4,gold)
 }
 function stall(x,z,c){
  b(x,1,z,6,2,3.45,c);b(x,2.04,z,6.42,.2,3.88,edge)
  for(let k of [-1,1])b(x+k*2.67,3.1,z,.24,2.7,.25,wood)
  for(let i=-3;i<=3;i++){
   b(x+i*.94,4.69,z,.94,.26,4.43,i%2?c:cream).rotation.x=.16
   b(x+i*.94,4.06,z+2.12,.94,.59,.28,i%2?c:cream)
   b(x+i*.65,2.37,z+.83,.42,.53,.43,[rose,green,butter][(i+3)%3])
  }
  for(let s of [-1,1])plant(base,x+s*3.6,z+1)
 }
 function string(x,z,w){
  for(let k of [-1,1])b(x+k*w/2,3.25,z,.2,6.5,.2,wood)
  for(let i=0;i<w;i++){
   let y=6.52-1.53*Math.sin(Math.PI*i/w)
   b(x+i-w/2,y,z,1.1,.1,.1,ink).rotation.z=-.22*Math.cos(Math.PI*i/w)
   if(i%2)b(x+i-w/2,y-.38,z,.48,.69,.48,[rose,butter,cream,blue][(i>>1)%4])
  }
 }
 // The treeline wraps the entire northern edge.
 slab(-256,-33,171,21.95,lawn)
 for(let i=0;i<43;i++){
  let x=-340+i*3.92
  grove(x,-40+1.2*Math.sin(i*3.4),4.6+1.3*Math.sin(i),i%3?dark:leaf)
  if(i%3!==1)grove(x+1.45,-35+.83*Math.cos(i),3.75,i%2?leaf:dark)
 }
 slab(-256,-26,168,4.6,path,.064)
 for(let x=-338;x<-172;x+=12)lightpost(x,-28.8)
 // Pocket gardens, a central café walk and six separate play courts.
 slab(-190,-2,39,43,lawn)
 slab(-190,-2.6,42,5.2,path,.07)
 slab(-210,-2,2.6,45,path,.08)
 for(let x of [-202,-190,-177]){
  for(let z of [-14,9]){
   slab(x,z,11.8,14,edge,.048)
   slab(x,z,11.22,13.42,z<0?0xd6a77e:0xe2b986,.066)
   slab(x,z+8,4,4.3,path,.075)
   for(let k of [-1,1])bed(x+4.17*k,z+7.53,2.9,false,x===-190?0xed8a99:rose)
  }
  for(let j=0;j<6;j++)slab(x-5+j*2,-2.55,1.88,3.8,0xf3d8ac,.088)
  bed(x,-22.3,10,false,0xf4a660)
 }
 for(let x of [-208.4,-196,-183.5,-171.8]){
  for(let z of [-22,-8,1,15]){if(z===15||z===-8){bed(x,z-1,2.8,true,0xf5b4a5);continue}grove(x,z,z===1?3.45:4.3,x<-190?dark:leaf)}
  lightpost(x,-4.7)
 }
 for(let x of [-202,-190,-177])bench(x,-.36)
 for(let x of [-202,-177])stall(x,-31,x===-202?rose:blue)
 string(-190,-21,34)
 // Skyline Express: forest, river stones, timber station and ticket kiosks.
 slab(-242,-2,63,43,lawn)
 slab(-242,15,62,8,path,.059)
 for(let i=0;i<14;i++){
  let x=-272+i*4.65
  grove(x,-22+Math.sin(i*2),3.5+Math.sin(i),i%2?dark:leaf)
  if(i%3===1)grove(x,-17,3.1)
 }
 for(let x of [-273,-212.2])for(let z=-16;z<=13;z+=4.5)grove(x,z,4+Math.sin(z),dark)
 for(let i=0;i<7;i++)grove(-264+i*3,7+1.3*Math.sin(i),3.2,leaf)
 for(let side of [-1,1]){
  let x=-242+side*28
  stall(x,14,side===1?blue:rose)
  bed(x,18,9);lightpost(x-side*4,18)
  for(let j=0;j<4;j++)b(-242+side*(5+j*3.85),2.5,9.35,.31,5,.31,wood)
  for(let j=0;j<14;j++)b(-242+side*(4.2+j),5.2,9.35,.99,.28,2.4,j%2?blue:cream).rotation.x=.17
 }
 // Pool decks and striped cabanas.
 slab(-308,-2,67,43,0x84a76a)
 for(let [x,w] of [[-329,12],[-306,10],[-285,10]]){
  for(let k of [-1,1]){
   let xx=x+k*(w-1.15)
   for(let z of [-17,-11,-5,1]){if(z===1||z===-11)bed(xx,z,3.5,true,0xf49169);else grove(xx,z,3.4+Math.sin(z),z<0?dark:leaf)}
   for(let j=0;j<3;j++)b(x+k*(4.9+j*1.35),.48,18,1.13,.38,2.32,j%2?cream:blue)
   let u=x+k*6.32
   b(u,1.65,17,.14,3.1,.14,wood)
   for(let j=-2;j<=2;j++)b(u+j*.79,3.15-.16*Math.abs(j),17,.79,.34,3.14,j%2?cream:x===-306?blue:rose)
   lightpost(x+k*3.1,18.9)
  }
  for(let j=-8;j<=8;j++){
   b(x+j*.93,11.56,-16.4,.9,.47,.53,j%2?cream:blue)
   b(x+j*.93,.61,5,.8,.22,.35,cream)
  }
  for(let j=0;j<12;j++)slab(x+(j%2?-1:1)*(3+j%5),7+j*.76,1.17,.13,0xa8efef,.49)
  string(x,-22,18)
 }
 // Low planting on the roadside leaves boarding positions unobstructed.
 for(let x of [-339,-318,-295,-274,-227,-216,-196,-183]){
  bed(x,20.75,5);lightpost(x,20.57)
 }
 // Transition from the park promenade to the spaceport.
 for(let x of [-337,-331,-325,-291,-285,-279]){
  let h=2.5+1.2*Math.sin(x)
  b(x,.52,35,4.3,1.04,3,0x394873)
  for(let j=-1;j<=1;j++)b(x+j*.99,1+h*.5,35,.74,h+.66*Math.cos(x+j),.74,j?0x7771bc:0x72dadd).rotation.z=-j*.26
 }
 for(let k of [-1,1])for(let i=k<0?3:0;i<7;i++){
  let x=-308+k*(26+2*Math.sin(i)),z=47+i*4
  b(x,.48,z,2.35,.87,2.42,0x374572)
  b(x,1.03,z,1.66,.25,1.72,i%2?0x85dade:0xc29bff)
  b(x,1.71,z,1,1.3,1,0x594e8f)
 }
}