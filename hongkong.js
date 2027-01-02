import {hkBeat} from './service/hk.mjs'
{
const air=group(scene,0,0,0),peopleHK=[];const land=group(scene,0,0,0),blocks=[],traffic=[],pins=[],beams=[]
const night=0x17283f,coral=0xff5366,tea=0xffc468,cyan=0x51dfda
const sites=[['Crazy Taxi','DRIVE',193.5,4.5],['HK Exclusive','SHOP',211.5,4.5],['Tower Climb','CLIMB',229.5,4.5],['Harbour Cruise','BOARD',228,27],['Typhoon 10','FLY!',252,4.5],['Helicopter','TAKE OFF',252,27]]
for(let x=185;x<=257;x+=9)blocks.push([x,-12,7.6,12])
for(let x of [187,199,217,235,248,260])blocks.push([x,15,8,8])
const hkStop=quickCountries.find(([name])=>name==='Little Hong Kong')
for(const [parent,label] of [[stage.querySelector('.districts'),'🇭🇰 Hong Kong'],[quick,'🇭🇰 Hong Kong']]){
 const link=actionButton(parent,label,()=>visitCountry(hkStop))
 link.className='hkShortcut'
 link.setAttribute('aria-label','Hong Kong')
 if(parent===quick)quick.prepend(link)
 else parent.querySelector('[data-zone="0"]').after(link)
}
const flotilla=[]
function boat(g,type){
 const paint=[0x0b5265,0x942f38,0x213359,0x176e65][type],ivory=0xfff2cf,oak=0xa75532
 const b=(...v)=>box(g,...v)
 b(-.25,-.56,0,6.7,.85,2.42,paint,.36)
 b(-.14,-.23,0,6.92,.12,2.5,tea)
 b(-.17,-.09,0,6.99,.23,2.56,ivory,.1)
 b(-.1,.04,0,6.67,.1,2.27,oak)
 for(let j=0;j<4;j++)b(3.17+j*.28,-.26+j*.055,0,.48,.72-j*.08,2.35-j*.52,paint,.13)
 for(const s of [-1,1]){
  for(let j=-3;j<=3;j++)b(j,.33,s*1.18,.055,.64,.055,tea)
  b(0,.65,s*1.18,6.38,.066,.066,ivory)
  for(let j=0;j<6;j++)b(j-2.6,-.52,s*1.21,.24,.18,.07,0xa9ffea,.06)
  b(2.12,.62,s*.9,.18,.18,.22,s>0?coral:cyan)
 }
 if(type===1){
  for(const [x,h] of [[-.9,5.6],[1.65,3.8]]){
   b(x,h/2,0,.1,h,.1,oak)
   for(let j=0;j<6;j++){
    const w=h*(.33+.09*Math.sin(j*.66))
    b(x-.13*j,h*(.26+.112*j),0,w,h*.113,.16,0xd83035)
    b(x-.13*j,h*(.31+.112*j),0,w+.12,.06,.2,0x712129)
   }
  }
 }else{
  const cab=type===0?-2.23:-.42,w=type===0?2.02:4.28
  b(cab,.65,0,w,1.18,1.92,ivory,.15)
  b(cab,1.52,0,w-.12,.8,1.83,0x19516a,.12)
  b(cab,1.99,0,w+.4,.17,2.21,ivory)
  for(let j=-1;j<=1;j++)b(cab+j*w*.32,1.51,.92,.068,.78,.055,tea)
  b(cab,2.34,0,.08,.75,.08,ivory)
  b(cab-.27,2.61,0,.59,.31,.09,coral)
  b(1.46,.53,0,.45,.95,1.76,0x7ad5db,.12).rotation.z=.26
  b(-.65,.37,0,.47,.76,1.34,paint,.12)
 }
}
const paths=[]
for(let x=163.5;x<=168;x+=1.5)for(let z=-3;z<=3;z+=1.5){
 if(grid.has(key(x,z)))continue
 const c={x,z,hk:true};grid.set(key(x,z),c);cells.push(c);paths.push(c)
}
for(let x=169.5;x<=267;x+=1.5)for(let z=-24;z<=31.5;z+=1.5){
 if(x<180&&Math.abs(z)>1.5||blocks.some(([u,v,w,d])=>Math.abs(x-u)<w/2+.54&&Math.abs(z-v)<d/2+.54))continue
 const c={x,z,hk:true};grid.set(key(x,z),c);cells.push(c);paths.push(c)
}
for(const c of [...paths,...cells.filter(c=>c.x>=162&&c.x<=168&&Math.abs(c.z)<=4.5)])c.links=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].map(([x,z])=>grid.get(key(c.x+x,c.z+z))).filter(Boolean)
let built=false
function city(){
 built=true
 const b=(...args)=>box(land,...args,0)
 const sign=(x,y,z,w,h,t,c='#ffdf9d',bg='#591431')=>neon(land,x,y,z,w,h,[t],bg,c)
 b(220,-1.2,24,100,1,100,0x124164);b(224,-.42,4,91,.84,57,0x58606a)
 b(174,.01,0,10,.12,5,0x635451)
 for(let side of [-1,1]){
 b(174,.65,side*2.5,10,.15,.15,tea)
 for(let x=170;x<180;x+=2){b(x,.52,side*2.5,.22,1,.22,coral);b(x,1.11,side*2.5,.42,.42,.42,tea)}
 }
 b(224,.025,0,90,.05,6,night)
 for(let x=181;x<268;x+=3)b(x,.07,0,1.45,.035,.1,cream)
 for(let x of [190,206,225,241,255])for(let j=-3;j<=3;j++)b(x,.08,j*.75,2.4,.05,.32,cream)
 const names=['旺角冰室','的士站','彌敦道','金龍茶樓','霓虹戲院','中環','雲頂天台','港灣中心','國際金融','金魚街','花墟','廟街','茶餐廳','海味行','山頂纜車']
 blocks.forEach(([x,z,w,d],i)=>{
  const h=[9,14,10,12,16,21,12,24,18,4,5,4,5,4,5][i],front=z+d/2
  b(x,h/2,z,w,h,d,[0xad7161,0x527679,0x446079,0x967765][i%4])
  b(x,h+.14,z,w+.4,.28,d+.3,i%2?cyan:coral)
  b(x,h+.7,z,3,1.2,3,night)
  for(let j=4;j<h-.3;j+=1.65)for(let s=-2;s<=2;s++)b(x+s*1.32,j,front+.06,.86,.88,.14,[tea,night,cyan,cream,night][(i+s+Math.floor(j))%5])
  for(let j=-2;j<=2;j++)b(x+j*1.34,1.26,front+.04,1.14,2.35,.16,j===0?night:0xef9c57)
  sign(x,2.94,front+.27,7.5,1.5,names[i],i%2?'#ffdf84':'#b1fffb',i%2?'#911a34':'#055152')
  if(i<9&&i!==3&&i!==4)neon(land,x-3.4,6.65,front+.7,1.45,5.5,[...names[i]],'#300d39',i%2?'#ff77b2':'#65ffef')
  if(i===5||i===7){b(x,h+3,z,.16,6,.16,tea);for(let j=0;j<3;j++)b(x,6+j*4,front+.2,.14,8,.1,cyan).rotation.z=j%2?.92:-.92}
 })
 // Scalloped shop canopies, fluted columns and rooftop plant rooms.
 for(const [i,[x,z,w,d]] of blocks.entries()){
 const f=z+d/2
 for(let j=-4;j<=4;j++){
 b(x+j*.82,2.15,f+.56,.82,.18,1.23,j%2?cream:i%2?0xe54f55:0x14877e).rotation.x=.18
 b(x+j*.82,2,f+1.12,.82,.28,.12,j%2?cream:i%2?0xe54f55:0x14877e)
 }
 for(let s of [-1,1]){
 b(x+3.49*s,1.12,f+.15,.32,2.2,.4,night)
 b(x+2.86*s,1.62,f+.84,.42,.62,.43,coral)
 b(x+2.86*s,1.25,f+.84,.28,.12,.25,tea)
 b(x+2.45*s,4.29,f+.45,1.25,.63,.59,0xc4b9b6)
 for(let n=-2;n<=2;n++)b(x+2.45*s+n*.18,4.32,f+.76,.08,.43,.04,night)
 }
 if(i>8){for(let j=-2;j<=2;j++)b(x+j*1.48,5.38,z,.18,.16,7,0x785158)}
 }
 for(let x=182;x<267;x+=6){
 b(x,.06,5.63,5.95,.07,.15,0xc7ab7c)
 b(x,.06,-3.36,5.95,.07,.12,tea)
 for(let z of [-4,6,22,27])b(x,.053,z,.05,.04,1.87,0x344358)
 }
 for(let i=0;i<18;i++){
 const g=group(land,0,.1,i%2?7.5:25)
 box(g,0,.81,0,.55,.76,.43,[coral,tea,cyan,cream][i%4])
 box(g,0,1.47,0,.73,.66,.63,0xffdbbb,.14)
 box(g,0,1.77,0,.76,.23,.65,night)
 for(let s of [-1,1]){box(g,s*.16,.25,0,.23,.49,.28,night);box(g,s*.15,1.51,.33,.08,.09,.05,ink)}
 peopleHK.push(g)
 }
 // A hillside tram, stepped lookout and working double-decker tram.
 for(let j=0;j<12;j++){
  b(243+j*1.22,.22+j*.29,-18,1.25,.22,2.5,0x756279)
  for(let side of [-1,1])b(243+j*1.22,.4+j*.29,-18+side*.72,1.28,.13,.11,tea)
 }
 const tram=group(land,0,0,-18);traffic.tram=tram
 box(tram,0,.85,0,4,1.6,2,0xc11c35);box(tram,0,1.76,0,4.25,.23,2.23,cream)
 for(let q=-1;q<=1;q++)box(tram,q*1.15,1.13,1.02,.98,.77,.12,tea)
 for(let j=0;j<22;j++)plant(land,182+j*4,29)
 for(let j=0;j<4;j++){
 let x=242+j*5
 b(x,1.5,26,.16,3,.16,night);b(x,3,26,1,.25,.65,tea)
 b(x,.52,27,2.7,.22,.86,wood);b(x,.89,26.6,2.7,.78,.16,wood)
 }
 box(air,0,0,0,7,.72,.98,cream,.35);box(air,0,0,0,1.23,.15,7,0xdee7ec)
 box(air,-2.76,.56,0,.86,1.27,.24,0x007979)
 for(let j=-2;j<=2;j++)box(air,j*.72,.05,.5,.33,.21,.09,night)
 for(let i=0;i<3;i++)b(256,1+i*1.6,-21,25-i*6,2.5,7-i,0x21534c)
 sign(254,6,-18,11,2,'太平山  THE PEAK')
 sign(211,3.85,-4.7,10.6,1.55,'霓裳   HK EXCLUSIVE','#ffdc81','#601138')
 for(let j=-1;j<=1;j++){
  const x=211+j*3.05
  b(x,1.65,-5.6,2.93,3.2,.4,0x251330)
  b(x,2.65,-5.31,2.66,.09,.15,tea)
  b(x,1.85,-5.22,.86,.97,.38,[coral,tea,cyan][j+1])
  b(x,1.1,-5.22,1.33,.68,.43,[coral,tea,cyan][j+1])
  b(x,1.44,-4.96,1.11,.14,.07,cream)
 }
 sign(211,5.9,-4.8,12,1.65,'香港   LITTLE HONG KONG','#ffdd88','#171531')
 sign(227,2,31,16,1.6,'維多利亞港  VICTORIA HARBOUR','#74fff2','#142646')
 for(let x=181;x<268;x+=4){
  b(x,.55,31,.15,1.1,.15,tea);b(x,.9,30.9,4,.12,.1,cyan)
  if(x%8===5){plant(land,x,24);b(x,1.6,8,.15,3.2,.15,night);b(x,3.2,8,.6,.85,.6,tea)}
 }
 for(let i=0;i<13;i++){
  const x=182+i*7,h=4+i*7%12
  b(x,h/2,69,6,h,5,[0x375675,0x214e6a,0x384867,0x31526a][i%4])
  for(let r=0;r<Math.floor(h/1.15);r++){
   b(x,.66+r*1.15,66.41,5.96,.19,.24,0x7a99ac)
   for(let q=-2;q<=2;q++)b(x+q*1.13,.94+r*1.15,66.32,.81,.4,.15,[0x26344b,tea,0x88b9ce,0x4388ad,0xffdca1,0x244161][(q+2+i+r*r+i*r)%6])
  }
  for(let q=-2;q<=2;q++)b(x+q*1.11,h/2,71.56,.095,h,.11,0x60869a)
  b(x,h+.13,69,6.22,.26,5.25,i%3?0x91cde0:tea)
  if(i===4||i===8)for(let j=0;j<3;j++)for(const k of [-1,1])b(x,(j+.5)*h/3,66.09,.14,Math.hypot(h/3,5.4),.14,0xc4faff).rotation.z=k*Math.atan(16.2/h)
  for(let j=1;j<h;j+=2)b(x,j,71.57,4.5,.23,.2,i%2?tea:cyan)
  let o=b(x,h+5,68,.12,12,.12,i%2?cyan:coral);beams.push(o)
 }
 // Two IFC-inspired stepped crowns and the triangulated Central skyline.
 for(const [x,h,w] of [[196,15,5],[210,18,5.4],[238,16,5],[252,11,5]]){
  for(let k=-2;k<=2;k++)b(x+k*1.05,h/2,71.16,.13,h,.16,0x99cbd0)
  for(let j=0;j<3;j++)b(x,h+.6+j*1.14,68.8,w-.81*j,1.14,4.1-j*.6,j===2?tea:0x497985)
  if(x===210||x===238){
   for(let k of [-1,1])b(x+k*1.2,h+4,68.8,.12,3.6,.12,cream)
   for(let j=0;j<3;j++)for(let k of [-1,1])b(x,(j+.5)*h/3,71.41,.14,Math.hypot(h/3,w),.15,0xc4faff).rotation.z=k*Math.atan(w*3/h)
  }
 }
 // Tong lau balconies and a continuous waterfront arcade.
 for(let i=0;i<9;i++){
  const x=185+i*9,h=[9,14,10,12,16,21,12,24,18][i]
  if(i<5){
   for(let y=4.72;y<h-.32;y+=3.3){
    b(x,y,-5.47,7.72,.21,1.31,0xddd3bc)
    b(x,y+.76,-4.89,7.62,.09,.1,night)
    for(let j=-5;j<=5;j++)b(x+j*.7,y+.4,-4.89,.059,.77,.1,night)
    for(let k of [-1,1])b(x+k*2.57,y+.42,-5.24,1.47,.71,.54,0xc7bfaa)
   }
   for(let k of [-1,1])b(x+k*3.68,h/2,-5.76,.14,h,.24,0xbab5a2)
  }else{
   for(let j=-3;j<=3;j++)b(x+j*1.13,h/2+1.6,-5.75,.17,h-3,.17,0xbcd4dc)
   for(let j=0;j<3;j++)b(x,h+.66+j*1.3,-12,7-j*1.2,1.3,10-j*1.43,j===2?tea:0x345979)
  }
 }
 for(const [x,text] of [[191,'茶餐廳'],[201,'麻雀館'],[223,'大押'],[241,'冰室']]){
  b(x,8.14,-4.65,.16,.14,3.4,night)
  neon(land,x,5.66,-3.09,1.93,5.48,[...text],'#60192b','#ffdd86')
 }
 for(let x=183;x<264;x+=7){
  b(x,1.2,65.8,6.93,2.4,2.4,0x325665)
  b(x,2.46,65.8,7,.17,2.75,tea)
  for(let j=-2;j<=2;j++)b(x+j*1.29,1.23,64.51,.92,1.6,.1,j%2?0xffbc78:0x74ccd2)
 }
 for(let i=0;i<7;i++){
  const g=group(land,0,.18,i===6?35:i%2?1.56:-1.56),bus=i===1||i===4,boat=i===6
  const w=boat?10:bus?5.8:3.2
  box(g,0,.65,0,w,1.1,1.58,boat?0x107566:bus?tea:0xe53547,.14)
  if(!boat&&!bus){box(g,0,2.18,0,.97,.35,.44,cream);neon(g,0,2.2,.27,1,.42,["TAXI"],"#ffedbd","#79151c")}
  box(g,0,1.48,0,w*.82,.86,1.46,night)
  if(bus||boat)box(g,0,2.36,0,w*.85,.8,1.49,0x458294);if(bus||boat)for(let n=-2;n<=2;n++)box(g,n*w*.163,2.36,.76,.11,.82,.09,cream)
  box(g,0,bus||boat?2.84:1.94,0,w*.87,.17,1.56,cream)
  for(let s of [-1,1])if(!boat)box(g,s*w*.31,.27,.74,.62,.62,.26,ink,.19)
  for(let j=-1;j<=1;j++)box(g,j*w*.2,1.55,.76,.1,.79,.08,cream)
  traffic.push(g)
 }
 for(const [i,[title,verb,x]] of sites.entries()){
  const el=actionButton(world,'',()=>launch(i));el.className='hkPin';if(i===1)el.dataset.shop='hk'
  add(el,'small',title);add(el,'strong',verb+'  ›');pins.push(el)
 }
 // Batch the fixed city blocks by material.
 const batches=new Map()
 for(const o of [...land.children])if(o.isMesh&&!o.material.map){
  const list=batches.get(o.material)||[];list.push(o);batches.set(o.material,list)
 }
 for(const [mat,list] of batches){
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,list.length)
  list.forEach((o,i)=>{o.updateMatrix();const {width,height,depth}=o.geometry.parameters;mesh.setMatrixAt(i,o.matrix.clone().scale(new T.Vector3(width,height,depth)));land.remove(o)})
  land.add(mesh)
 }
 for(let j=0;j<3;j++){const vessel=group(land,0,0,0);boat(vessel,j+1);vessel.scale.setScalar(.78);flotilla.push(vessel)}
 // One water surface. All highlights are drawn below gameplay geometry.
 const water=new T.Mesh(new T.PlaneGeometry(100,41.5),new T.ShaderMaterial({
 uniforms:{clock:{value:0},ferry:{value:180}},
 vertexShader:`varying vec2 sea;
 void main(){sea=vec2(170.+uv.x*100.,32.5+(1.-uv.y)*41.5);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 sea;
 uniform float clock,ferry;
 float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float swell(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 float t=clock,x=sea.x-180.,z=sea.y-32.5;
 float a=swell(vec2(.37*x+t*.22,z*1.65-t*.36));
 float b=swell(vec2(x*.95-t*.35,z*4.2+t*.36));
 float c=swell(vec2(x*1.8+t*.55,z*8.2-t*.66));
 float rip=a*.46+b*.36+c*.18;
 float bend=(a-.5)*2.9+(b-.5)*1.6+.24*sin(z*2.+t);
 vec3 deep=vec3(.046,.15,.25),blue=vec3(.055,.39,.46);
 vec3 col=mix(deep,blue,.38+.29*sin(.17*x+.31*z+a)+.28*a);
 col+=vec3(.014,.085,.11)*(rip-.27)+vec3(.0,.125,.125)*exp(-z*.36);
 float glint=smoothstep(.53,.79,rip)*(.44+.56*c);
 col+=vec3(.08,.21,.28)*glint;
 // Broken reflections line up with the illuminated windows on the far shore.
 float pier=max(0.,34.-z),u=(x-2.+bend)/7.;
 float line=abs(fract(u+.5)-.5)*7.;
 float tower=floor(u+.5);
 vec3 light=mix(vec3(.19,.86,1.),vec3(1.,.62,.22),mod(tower,2.));
 float shards=smoothstep(.42,.73,b*.65+c*.35);
 col+=light*exp(-line*.94-pier*.106)*(.26+1.62*shards);
 // Close neon signs and amber pier lights, reflected in narrow moving bands.
 float k=(x+1.+bend*.87)/6.;
 vec3 neon=mix(vec3(1.,.22,.41),vec3(1.,.68,.27),mod(floor(k+.5),2.));
 if(mod(floor(k+.5),3.)<.5)neon=vec3(.12,.91,.91);
 float edge=abs(fract(k+.5)-.5)*6.;
 col+=neon*exp(-edge*1.23-z*.14)*(.26+1.45*shards);
 col+=vec3(.12,.63,.65)*exp(-z*2.5)*(.5+b);
 float dx=ferry-sea.x,dz=abs(z-2.5);
 float wave=abs(dz-.78-max(0.,dx)*.23+.25*(a-.5));
 float wake=(1.-smoothstep(.03,.38,wave))*smoothstep(-4.,-1.,dx)*(1.-smoothstep(2.,15.,dx));
 float hull=(1.-smoothstep(4.,5.7,abs(dx)))*(1.-smoothstep(.4,1.65,dz));
 col=mix(col,vec3(.01,.10,.16),.8*hull);
 col+=vec3(.57,.87,.86)*wake*(.25+.75*b);
 col+=vec3(.15,.29,.35)*smoothstep(.81,.93,c)*smoothstep(.42,.66,a);
 gl_FragColor=vec4(col,1.);
 }`
 }))
 water.rotation.x=-Math.PI/2;water.position.set(220,-.675,53.25);land.add(water)
 land.tide=water.material.uniforms

}
window.hkFrame=()=>{
 const visible=camera.right>169&&camera.top>-49
 land.visible=visible;air.visible=false
 if(visible&&!built)city()
 const t=nowLive()/1000
 pins.forEach((el,i)=>{
  const x=sites[i][2],[u,v]=project(x,.4,sites[i][3])
  el.hidden=!!current||!visible||u<0||u>100||v<0||v>100||i!==1&&68/zoom>view.clientWidth*.165
  if(!el.hidden){place(el,x,.4,sites[i][3]);el.style.left="clamp(55px,"+u+"%,calc(100% - 55px))"}
 })
 if(!visible)return
 air.visible=t%95<20;air.position.set(171+t%95*5,11,22)
 peopleHK.forEach((g,i)=>{g.position.x=182+(i*13+t*1.4)%82;g.position.y=.11+.07*Math.sin(t*6+i);g.rotation.z=.06*Math.sin(t*5+i)})
 const hill=(1+Math.sin(t*.27))/2;traffic.tram.position.set(243+13*hill,.5+hill*3.15,-18);traffic.tram.rotation.z=.23;traffic.forEach((g,i)=>{const u=(t*(i===6?2:4)+Math.floor(i/2)*29)%87;g.position.x=i%2?267-u:180+u})
 flotilla.forEach((v,j)=>{
  const u=t*(.053+j*.007)+j*2.094
  v.position.set(222+(j===1?20:37)*Math.sin(u),-.03+.072*Math.sin(t*1.6+j),j===1?37.6:55.5+j*.95+Math.cos(u))
  v.rotation.y=Math.atan2(Math.sin(u),37*Math.cos(u));v.rotation.z=.026*Math.sin(t*1.6+j)
 })
 land.tide.ferry.value=traffic[6].position.x
 if(!reduced&&!paused)land.tide.clock.value=t%4096
 beams.forEach((o,i)=>{o.visible=t%900<45;o.rotation.z=.72*Math.sin(t+i)})
}
let opening=false
async function launch(i){
 const a=mineActor()
 if(!a)return club.toast('Open your personal link to play')
 if(i)return openHK(i)
 if(choice){choice=false;hud.hidden=true}
 if(opening||dialog.open||a.liveRoom&&!confirm('Leave your current ride to play?'))return
 opening=true
 try{if(await command('jump','',{x:sites[i][2],z:4.5,activity:'taxi'}))game(i,a)}finally{opening=false}
}
function game(i,a){
 openPanel();dialog.className='hkGame'
 const host=add(content,'div','','hkPlay'),key='hk.best.'+myUid()+'.'+i
 let score=0,best=0,done=false,elapsed=0,frame,last=performance.now(),duration=120,tick=()=>{},keyfn=()=>{}
 try{best=Number(localStorage.getItem(key))||0}catch{}
 const head=add(host,'div','','hkHead');add(head,'strong',sites[i][0]);actionButton(head,'EXIT ×',()=>dialog.close())
 const stats=add(host,'div','','hkStats'),status=add(host,'div','','hkStatus')
 const canvas=add(host,'canvas'),c=canvas.getContext('2d'),tools=add(host,'div','','hkTools')
 canvas.width=960;canvas.height=560;c.scale(2,2)
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const text=(s,x,y,size,color='#ffe5ac')=>{c.fillStyle=color;c.font='bold '+size+'px sans-serif';c.textAlign='center';c.fillText(s,x,y)}
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function finish(){
  done=true;tools.replaceChildren();status.textContent='Round complete · '+score+' points';tools.classList.remove('hkMenu')
  actionButton(tools,'PLAY AGAIN',()=>{cleanup();game(i,a)});actionButton(tools,'EXIT',()=>dialog.close())
 }
 function cleanup(){cancelAnimationFrame(frame);document.removeEventListener('keydown',onkey);document.removeEventListener('keyup',onkey);dialog.removeEventListener('close',cleanup)}
 function onkey(e){if(!host.isConnected)return;if(e.code.startsWith('Arrow')||e.code==='Space'){e.preventDefault();if(!done&&!e.repeat)keyfn(e.code,e.type==='keydown')}}
 document.addEventListener('keydown',onkey);document.addEventListener('keyup',onkey);dialog.addEventListener('close',cleanup)
 function hold(label,fn){
  const el=actionButton(tools,label,()=>{})
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);fn(true)}
  el.onlostpointercapture=()=>fn(false);el.oncontextmenu=e=>e.preventDefault()
 }
 if(i===0){
  let x=1,y=2,dx=0,dy=0,speed=0,boost=false,brake=false,trip=false,target=[2,2],delay=0,honk=0
  const turn=(u,v)=>{dx=u;dy=v}
  const controls=[['←',-1,0,'ArrowLeft'],['↑',0,-1,'ArrowUp'],['↓',0,1,'ArrowDown'],['→',1,0,'ArrowRight']]
  for(const [label,u,v] of controls)actionButton(tools,label,()=>turn(u,v))
  hold('GAS',v=>boost=v);hold('BRAKE',v=>brake=v)
  actionButton(tools,'📣',()=>{honk=elapsed+2;delay=0});actionButton(tools,'EXIT',()=>dialog.close())
  keyfn=(code,on)=>{if(code==='Space')boost=on;else if(on){const q=controls.find(t=>t[3]===code);if(q)turn(q[1],q[2])}}
  let heading=[0,0]
  tick=dt=>{
   const roundX=Math.round(x),roundY=Math.round(y)
   if(Math.abs(x-roundX)<.055&&Math.abs(y-roundY)<.055&&(dx!==heading[0]||dy!==heading[1])){
    x=roundX;y=roundY;heading=[dx,dy]
   }
   speed=brake||elapsed<delay?0:boost?2.25:1.26
   const [u,v]=heading
   x=Math.max(0,Math.min(5,x+u*speed*dt));y=Math.max(0,Math.min(3,y+v*speed*dt))
   if(Math.hypot(x-target[0],y-target[1])<.19){
    if(trip)score++
    trip=!trip
    do target=[Math.floor(Math.random()*6),Math.floor(Math.random()*4)];while(Math.hypot(x-target[0],y-target[1])<2)
   }
   const names=['Mong Kok','Jordan','Central','Wan Chai','Causeway Bay','The Peak']
   status.textContent=elapsed<delay?'Traffic! Tap 📣 to clear':(trip?'Drop off at ':'Pick up in ')+names[target[0]]+' · Arrows to steer at crossings'
   rect(0,0,480,280,'#343454')
   for(let j=0;j<6;j++)rect(24+j*80,0,32,280,'#151833')
   for(let j=0;j<4;j++)rect(0,18+j*70,480,32,'#151833')
   for(let n=0;n<5;n++)for(let j=0;j<3;j++){
    rect(62+n*80,55+j*70,36,26,'#5f5573');rect(62+n*80,55+j*70,36,3,j%2?'#fc87a2':'#68d7ce')
   }
   for(let j=0;j<4;j++){
    const bx=(elapsed*(j+1)*.32+j*1.3)%6-.5
    if(elapsed>honk&&Math.hypot(bx-x,j-y)<.27)delay=elapsed+.35
    text(j%2?'🚌':'🚶',40+bx*80,42+j*70,20)
   }

   const tx=40+80*target[0],ty=34+70*target[1]
   dot(tx,ty,19+2*Math.sin(elapsed*5),'#ffbe50');text(trip?'🏁':'🙋',tx,ty+8,21)
   const px=40+x*80,py=34+y*70
   rect(px-15,py-10,30,20,'#f84252');rect(px-9,py-7,18,14,'#fff8dc');text('的士',px,py+4,10,'#93243c')
   if(elapsed<honk)text('BEEP!',px,py-12,12)
  }
 }
 function loop(now){
  if(!host.isConnected||!dialog.open)return cleanup()
  const delta=Math.max(0,(now-last)/1000),dt=Math.min(.04,delta);last=now;elapsed+=delta
  tick(dt)
  if(score>best){best=score;try{localStorage.setItem(key,String(best))}catch{}}
  stats.textContent=(i===2?'':Math.max(0,Math.ceil(duration-elapsed))+'s   ·   ')+'Score '+score+'   /   Best '+best
  if(elapsed>=duration)finish()
  if(!done)frame=requestAnimationFrame(loop)
 }
 frame=requestAnimationFrame(loop)
}
const hud=add(view,'div','','hkHud'),info=add(hud,'div'),buttons=add(hud,'div')
hud.hidden=true
for(const e of ['pointerdown','pointerup','click','dblclick','wheel','touchstart'])hud.addEventListener(e,v=>v.stopPropagation())
const hiddenCast=[]
let current=null,choice=false,rounds={},visuals=new Map(),restoreHK=[],lastRound='',ending=false
const verbs=['CATCH','DODGE','CLIMB','','GRAB']
const modes=['Police','Fugitive','Tower Climb','Harbour Cruise','Typhoon 10']
function control(text,fn){return actionButton(buttons,text,fn)}
const films=['Police','Robber','Typhoon No. 10','Zombie Escape','Haunted Hotel','Spoon Tunnel','Toilet Express','Laundry Escape','Sky High','Harbour Helicopter','Death River']
const moves=['TURBO!','TURBO!','OPEN UMBRELLA!','THROW A CHICKEN!','NEXT FLOOR','DIG!','FLUSH!','HIDE!','JUMP!','PARACHUTE!','SPEED UP!']
let actionKey
function resetFilm(){
 choice=false;hud.hidden=true;view.classList.remove('cinema','hkActive');hud.classList.remove('film')
}
function filmPanel(title){
 choice=true;hud.hidden=false;info.textContent=title;buttons.replaceChildren();hud.classList.add('film');view.classList.add('cinema')
}
function filmEnd(h){
 const m=h.mode
 const results=['Case closed!',h.steps?'You escaped!':['You escaped!','Caught! Try Prison Break','Harbour splash!','Air rescue!'][h.seed%4],'Splashdown!',h.steps?'The chickens saved you!':'Zombie parade!','Checked out!','Tunnel complete!','Flushed to freedom!','Fresh and free!','Safe landing!','Back at the harbour!','You made it!']
 filmPanel(results[m-5])
 const jailed=m===6&&!h.steps&&h.seed%4===1
 control(jailed?'BREAK OUT':'PLAY AGAIN',()=>{resetFilm();window.openFilm(jailed||[10,11,12].includes(m)?10:m)})
 control('LEAVE',resetFilm)
}
window.openFilm=m=>{
 if(!mineActor())return club.toast('Open your personal link to play')
 if(current||opening)return
 if(m===10){
  filmPanel('Prison Break · Pick an escape')
  for(const [i,label] of ['SPOON','TOILET','LAUNDRY'].entries())control(label,()=>startHK(10+i))
  control('EXIT',resetFilm);return
 }
 return startHK(m)
}
async function hkBoutique(){
 if(opening||dialog.open)return
 const a=mineActor()
 if(!a||a.liveRoom&&!confirm('Leave your current activity to shop?'))return
 opening=true
 try{if(await command('jump','',{x:211.5,z:4.5})&&a===mineActor()){window.deferLetter?.();club.storeView(96)}}finally{opening=false}
}
async function openHK(i){
 if(opening||current)return
 if(i===1)return hkBoutique()
 await startHK(({2:13,4:7,5:14})[i]??i)
}
async function startHK(mode){
 if(opening||current)return
 opening=true
 try{
 const a=mineActor()
 if(!a)return
 if(a.liveRoom&&(!confirm('Leave your current activity?')||!await command('leave',a.liveRoom)))return
 resetFilm()
 if(await command('hkStart','',{mode})){if(paused)$('pause').click();render(0)}
 }finally{opening=false}
}
function input(key){
 if(!current||current.mode===3||ending||current.finish)return
 command('hkInput','',{round:current.round,key})
}
function leaveHK(){
 if(!current||ending)return
 ending=true
 command('hkEnd','',{round:current.round}).finally(()=>ending=false)
}
document.addEventListener('keydown',e=>{
 if(choice&&e.key==='Escape'){resetFilm();return}
 if(!current||e.repeat||dialog.open||e.target.closest('input,textarea,select,[contenteditable]'))return
 const key={ArrowLeft:'left',ArrowRight:'right',Space:'act',Escape:'exit'}[e.code]
 if(current.mode>=5&&(key==='left'||key==='right'))return
 if(key){e.preventDefault();key==='exit'?leaveHK():input(key)}
})
window.hkSync=data=>{rounds=data}
function makeScene(h){
 const root=group(scene,0,0,0),rig=group(root,0,0,0),npc=group(root,0,0,0),bits=[]
 const b=(...p)=>box(...p),m=h.mode
 if(m>=5)return {root,rig,npc,bits,round:h.round,play:filmRig(root,h)}
 if(m<2){
  const person=(g,cop,extra)=>{
   if(extra){b(g,0,2.18,0,1.29,1.13,1.2,0xffd1a6,.25)
    for(let s of [-1,1]){b(g,s*.26,2.26,.61,.11,.16,.08,ink);b(g,s*.26,.44,0,.44,.89,.59,night)}}
   b(g,0,1.26,0,1.23,1.02,.94,cop?0x234984:0x312335,.13)
   if(cop){b(g,0,2.96,0,1.74,.45,1.52,night,.18);b(g,0,2.79,.72,1.64,.13,.72,ink);b(g,0,2.98,.79,.31,.31,.08,tea).rotation.z=.78;b(g,.29,1.42,.52,.2,.24,.07,tea)}
   else{b(g,0,2.32,.62,1.49,.38,.19,ink)
    for(let s of [-1,1])b(g,s*.29,2.34,.73,.21,.09,.06,cream)
    for(let j=0;j<3;j++)b(g,0,.91+j*.31,.49,1.21,.12,.08,cream)
    b(g,1,.85,.08,.78,.67,.56,0xae6031);b(g,1,1.17,.09,.32,.22,.18,tea)}
  }
  person(rig,m===0,false);person(npc,m===1,true)
  const heli=group(root,0,0,0);b(heli,0,0,0,3.4,1.62,1.6,night,.57);b(heli,1,.18,.54,1,.78,.66,cyan);b(heli,-2,0,0,2.8,.33,.36,cream);b(heli,-3,.29,0,.28,1.1,.29,coral)
  bits.push(heli,b(heli,0,1,0,6.4,.12,.25,ink),b(heli,0,-.77,.65,.38,.24,.38,coral))
 }else if(m===2){
  for(let j=0;j<12;j++)b(root,230,1+j*1.65,-5.05,7.7,.15,.8,j%2?tea:cyan)
  b(npc,0,0,0,2.1,1.06,1.6,cream);for(let j=-3;j<=3;j++)b(npc,j*.23,0,.82,.12,.78,.1,night)
  const chute=group(root,0,0,0);bits.push(chute)
  for(let j=-4;j<=4;j++)b(chute,j*.75,5.3-j*j*.065,0,.85,.66,2.3,[coral,tea,cyan,cream][(j+4)%4],.25)
  for(let s of [-1,1])b(chute,s*1.64,3,0,.06,3.8,.06,cream).rotation.z=-s*.67
 }else if(m===3){
  boat(rig,0)
  b(npc,0,0,0,5.9,1.65,2,0x507693,.78);b(npc,.63,-.44,.13,4.5,.94,2,cream,.42)
  b(npc,-.44,1,0,1.14,1.85,.29,0x36536d).rotation.z=.49
  for(let s of [-1,1]){b(npc,-3,s*.6,0,.72,1.95,.35,0x446681).rotation.z=s*.69;b(npc,1.71,.29,s*.85,.29,.29,.18,ink)}
  b(npc,1.91,-.12,.97,1.82,.39,.13,0x86263c)
  for(let j=0;j<6;j++)b(npc,1.14+j*.26,-.09,1.06,.18,.17,.07,cream).rotation.z=.78
  for(let j=0;j<16;j++)bits.push(b(root,0,0,0,.43,.13,.32,j%2?cyan:cream))
 }else{
  b(npc,0,2.65,0,.29,5.3,.32,night);b(npc,0,5.38,0,.95,1.16,.95,tea,.26);b(npc,0,6,0,1.16,.22,1.16,night)
  for(let j=0;j<28;j++){
   const g=group(root,0,0,0);bits.push(g)
   if(j%6===0){b(g,0,.44,0,1.84,.54,1.33,j%4?coral:cyan,.26);b(g,0,-.25,0,.11,1.13,.12,ink)}
   else b(g,0,0,0,j%3?1.8:.85,j%3?.043:.53,.08,j%3?0x9de5ff:cream)
  }
 }
 return {root,rig,npc,bits,round:h.round,lane:0}
}
function endLocal(){
 const a=mineActor(),site=current.site
 if(a&&!a.liveRoom&&!a.manual&&!a.path?.length){cx=site[0];cy=1.4-site[1]*.6;zoom=68/(view.clientWidth<700?22:46);move(false)}
 if(current.mode>=5){
  const old=current;current=null;resetFilm()
  if(nowLive()>=old.end-250&&!ending&&!a?.liveRoom)filmEnd(old)
  return
 }
 club.toast(current.mode===3?'Welcome back · Victoria Harbour':modes[current.mode]+' · '+current.score+' points')
 hud.classList.remove('cruise');current=null;hud.hidden=true;view.classList.remove('hkActive')
}
window.hkTick=dt=>{
 const now=nowLive(),uid=myUid()
 for(const [id,g] of visuals)if(rounds[id]?.round!==g.round||now>=rounds[id].end){g.root.removeFromParent();visuals.delete(id)}
 if(choice&&!hud.classList.contains('film')&&(cx<170||cx>249||cy< -18)){choice=false;hud.hidden=true}
 const next=rounds[uid]
 if(current&&(!next||next.round!==current.round||now>=next.end))endLocal()
 if(!next||now>=next.end)return
 current=next
 const h=current,m=h.mode,{n,u,side}=hkBeat(h,now)
 if(lastRound!==h.round){
  stopCamera();lastRound=h.round;choice=false;hud.hidden=false;view.classList.add('hkActive')
  buttons.replaceChildren()
  hud.classList.toggle('cruise',m===3)
  if(m>=5){
   view.classList.add('cinema');hud.classList.add('film')
   actionKey=control(moves[m-5],()=>input('act'));control('EXIT',leaveHK)
  }else if(m===3){info.textContent='維港 · Harbour Cruise';control('LEAVE 離船',leaveHK);return}
  if(m<5){if(m!==4)control('◀',()=>input('left'))
  control(verbs[m],()=>input('act'))
  if(m!==4)control('▶',()=>input('right'))
  control('EXIT',leaveHK)}
 }
 if(m>=5){
  const floor=['3F · Floating furniture','7F · Spider suite','9F · Ghost disco','13F · Upside down','B1 · Monster den'][h.floor??h.seed%5]
  const label=(m===9?floor:films[m-5])+'  ·  '+Math.ceil((h.end-now)/1000)+'s'
  if(info.textContent!==label)info.textContent=label
  actionKey.hidden=!!h.at&&[7,13,14].includes(m)
  return
 }
 if(m===3)return
 let lane=['LEFT','MID','RIGHT'][side+1],hint=[
 'Catch in '+lane,'Avoid '+lane,'Avoid '+lane+' · '+h.steps+'/12','',u<.35?'Wait for gust':u<=.92?'GRAB NOW!':'Gust passing'][m]
 if(m!==2&&h.beat===n)hint=h.good?'✓ Nice!':'Missed!'
 if(m!==4)hint=['L','M','R'][h.lane+1]+'  ·  '+hint
 if(h.finish)hint='Summit! Parachuting…'
 info.textContent=modes[m]+' · '+Math.ceil((h.end-now)/1000)+'s · '+h.score+' ★  '+hint
}
window.hkPose=a=>{
 const id=club.uid(a),h=rounds[id],now=nowLive()
 if(!h||h.end<=now||a.liveRoom||!a.root.visible)return
 let g=visuals.get(id)
 if(!g){g=makeScene(h);visuals.set(id,g)}
 g.root.visible=!(current?.mode>=5&&id!==myUid())
 if(!g.root.visible){hiddenCast.push(a.root);a.root.visible=false;return}
 const {rig,npc,bits}=g,m=h.mode,{n,u,side}=hkBeat(h,now),t=(now-h.start)/1000
 const hit=h.beat===n&&h.good,kick=Math.max(0,1-(now-(h.at||0))/650)
 g.lane+=(h.lane-g.lane)*.32
 let x,y=.12,z,angle=0
 if(m>=5){[x,y,z,angle]=g.play(h,now,a)}else if(m<2){
  x=217+27*Math.sin(t*.36);z=g.lane*2.05;y+=Math.abs(Math.sin(t*10))*.36
  const dir=Math.cos(t*.36)>0?1:-1
  npc.position.set(x+(m===0?dir:-dir)*(hit&&m===0?1.3:4.4+1.5*Math.sin(t*2)),.2,side*2.05)
  bits[0].position.set(x-4,6.3+.6*Math.sin(t*2),-2);bits[1].rotation.y=t*25;bits[2].visible=Math.sin(t*12)>0
  if(m===1&&hit)y+=2*Math.sin(kick*Math.PI)
 }else if(m===2){
  const p=h.finish?Math.min(1,(now-h.finish)/5200):0
  x=230+g.lane*2.45+6*p;z=-3.65+12*p;y=1+1.65*h.steps-(h.good?1.65:0)*kick
  if(h.finish)y=20.8*(1-p)+2*Math.sin(p*Math.PI)
  npc.position.set(230+side*2.45,Math.min(20,2.4+h.steps*1.65),-4.4+u*.7)
  bits[0].visible=!!h.finish;bits[0].position.set(x,y,z)
 }else if(m===3){
  const phase=2*Math.PI*t/((h.end-h.start)/1000)
  const path=p=>[228+30*Math.sin(p),46-6*Math.cos(p)]
  const heading=p=>Math.atan2(-6*Math.sin(p),30*Math.cos(p))
  ;[x,z]=path(phase);y=.17+.085*Math.sin(t*2)
  rig.rotation.y=heading(phase)
  const q=phase-.11,dir=heading(q),[sx,sz]=path(q)
  const gap=7.1+.28*Math.sin(t*1.8)
  npc.position.set(sx-gap*Math.cos(dir),-.13+.19*Math.sin(t*2.35),sz+gap*Math.sin(dir)+0.56*Math.cos(t*.95))
  npc.rotation.y=dir+.14*Math.sin(t*3.4);npc.rotation.z=.04*Math.sin(t*2)
  bits.forEach((b,j)=>{
   const d=(t*3+j*.42)%6,off=(j%2?1:-1)*(1+d*.24),a=rig.rotation.y
   b.position.set(x-(3+d)*Math.cos(a)+off*Math.sin(a),-.49+.08*Math.sin(d*4),z+(3+d)*Math.sin(a)+off*Math.cos(a))
   b.scale.setScalar(1-d/6)
  })
 }else{
  const wind=(n%2?1:-1)*(hit?0:Math.sin(Math.PI*u)*5)
  x=252+wind;z=4.5;y+=Math.abs(wind)*.5;angle=-wind*.21
  npc.position.set(251,.1,z)
  bits.forEach((o,j)=>{o.position.set(252+(n%2?1:-1)*((t*14+j*5.71)%26-13),.4+j%8,2+j%6);o.rotation.z=j%3?.17:t*6})
 }
 rig.position.set(x,y,z)

 if(m===4&&hit)npc.rotation.z=.035*Math.sin(t*9)
 const r=a.root;restoreHK.push([r,r.position.clone(),r.quaternion.clone(),a.body,a.body.quaternion.clone(),a.body.position.y,a.legs.map(l=>l.rotation.x)]);r.position.set(x,y,z);r.rotation.set(0,0,angle);a.body.rotation.set(0,0,0)
 if(m>=5){
  if(m===5||m===6||m===14||m===15)a.legs.forEach(l=>l.rotation.x=-1.24)
  if(m===8||m===13)a.legs.forEach((l,i)=>l.rotation.x=(i?-1:1)*Math.sin(t*12)*.73)
 }
 if(m===3){a.body.position.y-=.18*a.body.scale.y;a.legs.forEach(l=>l.rotation.x=-1.28);rig.rotation.z=.018*Math.sin(t*2);rig.position.y-=.08}
 if(m<2)rig.position.y+=.045
 if(id===myUid()){
 const f=m>=5?.48:.24;cx+=(x-(m===3?3.8*Math.cos(rig.rotation.y):0)-cx)*f;cy+=((m===3?-z*.6-.2:y*.8-z*.6+1.6)-cy)*f;zoom+=(68/(m>=5?Math.max(m===9?17:19,aspect*14):view.clientWidth<700?(m===3?26:23):Math.max(30,aspect*18))-zoom)*f;move(false)
 }
}
window.hkRestore=()=>{while(hiddenCast.length)hiddenCast.pop().visible=true;for(const [r,p,q,b,bq,by,angles] of restoreHK){r.position.copy(p);r.quaternion.copy(q);b.quaternion.copy(bq);b.position.y=by;angles.forEach((v,i)=>b.children[i*2].rotation.x=v)}restoreHK=[]}
}

