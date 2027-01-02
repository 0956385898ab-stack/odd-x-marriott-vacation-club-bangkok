// The original south bank, reached by the office bridge.
const jpSites={
 ramen:['Magical Ramen Shop','ORDER RAMEN!',-35,91,5],
 fortune:['Lucky Shrine','DRAW YOUR FORTUNE',0,91,3],
 onsen:['Japanese Onsen','SOAK & RELAX',35,91,6],
 sushi:['Sushi Express','LET’S EAT SUSHI!',-35,111,5],
 picnic:['Sakura Garden','RELAX UNDER THE SAKURA',0,111,6],
 taiko:['Taiko Festival','LET’S PLAY TAIKO!',35,111,4],
 capsule:['Gachapon Station','TURN & SURPRISE!',-35,131,3],
 bullet:['Shinkansen Express','BOARD SHINKANSEN!',0,131,8],
 dohyo:['Sumo Championship','JOIN SUMO!',35,131,2]
}
{
 crossing(13.5,46.5,true,13.5,0xb62a20)
 sign('Little Japan ↓',20,34,1,()=>switchTo(12))
 sign('Office ↑',20,60,.6,()=>switchTo(0))
 tile(13.5,.036,69,5.6,.12,18,0xd5b68c)
 for(const [id,[,,x,z]] of Object.entries(jpSites)){
  if(id!=='bullet')solid(x,z-3,22,10)
 }
 // Leave the avenues, paths and the bridge open.
}
const japanScene=group(scene,0,0,0),jpAnim=[],jpPlates=[],jpRail=[],jpDrums=[]
let jpBuilt=false,jpNight=false,jpClock=0,jpTrain,jpStorm=0
function buildJapan(){
 if(jpBuilt)return
 jpBuilt=true
 const stone=group(japanScene,0,0,0),B=(...args)=>box(stone,...args)
 const scarlet=0xb73528,navy=0x243650,cedar=0x87472e,rice=0xffefce,lime=0x78a264,clay=0xc56840
 const matLight=new T.MeshBasicMaterial({color:0xffbe67})
 const lamp=(x,y,z)=>{B(x,y,z,.76,1.12,.76,scarlet,.22).material=matLight;for(let k of [-1,1])B(x,y+k*.55,z,.66,.12,.66,ink)}
 const panel=(x,y,z,w,h,t,bg='#882922')=>neon(stone,x,y,z,w,h,[t],bg,'#fff2c4')
 const line=(a,b,w,c)=>beam(stone,V(...a),V(...b),w,c)
 function disk(g,x,y,z,r,h,c,n=24,top=r){
  const key='jp'+[r,h,n,top],m=new T.Mesh(geo[key]??=new T.CylinderGeometry(top,r,h,n),mats[c]??=new T.MeshStandardMaterial({color:c}))
  g.add(m);m.position.set(x,y,z);return m
 }
 const D=(...args)=>disk(stone,...args)
 B(0,-.6,109.5,116,1.18,69,0x90a678)
 for(let k of [-1,1]){
  B(k*60,-.25,109.5,4,.33,69,0x407e8c)
  B(k*64,-.44,109.5,4,.85,69,0x547756)
  B(k*17.5,.04,109,7,.12,68,0xe2c695)
  for(let i=0;i<28;i++)B(60*k+Math.sin(i),.03,76+i*2.41,1.36,.06,.16,0x97cdc1)
 }
 for(let z of [78,98,118,138]){
  B(0,.07,z,110,.11,5.2,0xd7bea3)
  for(let x=-54;x<=54;x+=2)B(x,.135,z,1.93,.035,4.6,0xe7cfaa,0)
  for(let x of [-50,-14,14,50]){B(x,1.64,z-2,.15,3.2,.15,ink);lamp(x,3.47,z-2);B(x,4.09,z-2,1.02,.17,1.02,navy)}
 }
 function sakura(x,z,h=5){
  B(x,h*.46,z,.6,h,.6,cedar)
  for(let j=0;j<9;j++){
   const u=x+2.15*Math.cos(j*2.4),v=z+1.85*Math.sin(j*2.4),y=h+Math.sin(j*4)
   line([x,h*.52,z],[u,y,v],.24,cedar)
   B(u,y,v,2.86,1.98,2.71,[0xffafbf,0xec829b,0xffd7d5][j%3],.5)
   B(u,.21,v,.35,.046,.24,0xffbed0)
  }
  B(x,h+1.74,z,3.83,2.1,3.6,0xffb9ca,.26)
  for(let i=0;i<44;i++){
   const a=i*2.4,r=1+2.65*Math.sqrt(i/44)
   B(x+Math.cos(a)*r,h+2.8-r*.63+.72*Math.sin(i*4),z+Math.sin(a)*r,.89,.81,.88,[0xffdae2,0xff92b2,0xe45d8f,0xffb3d2][i%4],0)
  }
 }
 for(let k of [-1,1]){
  for(let z of [86,106,126])sakura(48*k,z)
  for(let z of [85,106,129])sakura(13*k,z,4)
 }
 function roof(x,y,z,w){
  for(let j=0;j<5;j++)B(x,y+j*.43,z,w-j*1.2,.5,7-j*1.28,j===0?cedar:navy)
  for(let k of [-1,1])for(let j=0;j<3;j++)B(x+k*(w/2+j*.44-.7),y+.39+j*.19,z,1.2,.4,6.8,navy)
 }
 function building(x,z,title,color){
  B(x,.28,z,21,.47,8,cedar)
  B(x,2.9,z-2.85,20,5.7,1,wood)
  for(let j=-4;j<=4;j++){
   B(x+j*2.15,3,z-2.2,1.9,4.4,.19,rice).material=matLight
   for(let h of [2,3,4])B(x+j*2.15,h,z-2,2.1,.1,.18,cedar)
   B(x+j*2.15,5,z+3,2.08,1.7,.24,color)
  }
  for(let k of [-1,1]){B(x+9.67*k,3,z+2,.55,6,.55,cedar);lamp(x+8.6*k,4,z+3.4)}
  roof(x,6,z,21)
  for(let i=-9;i<=9;i++)for(let k of [-1,1])B(x+i,7.17,z+1.89*k,.13,.19,4.06,0x364461,0).rotation.x=k*.57
  for(let k of [-1,1])for(let i=-2;i<=2;i++){
   B(x+9.66*k,2.8,z+i, .26,4.88,.92,0xffc778)
   B(x+9.83*k,2.8,z+i-.5,.24,5.12,.12,cedar)
  }
  if(x!==0)panel(x,6.6,z+3.73,10,2,title,color===navy?'#253450':'#9d2926')
 }
 // Snow line and foothills.
 for(let j=0;j<11;j++)D(-25,j*1.13+.51,68,10.8-j*.84,1.3,j>6?rice:0x5579a1,12,10-j*.84)
 for(let j=0;j<10;j++)B(-36+j*2.5,1.3,80,3,2+Math.sin(j),3,0x456d54,.6)
 // Entrance and the twin torii.
 function torii(x,z,w,y){
  for(let k of [-1,1]){
   B(x+k*w*.38,y/2,z,.68,y,.68,scarlet)
   B(x+k*w*.38,.69,z,.92,1.35,.92,ink)
   lamp(x+k*w*.3,y-1.83,z)
  }
  B(x,y-1,z,w,.45,.54,scarlet);B(x,y,z,w+1,.59,.81,scarlet);B(x,y+.4,z,w+1.7,.36,1,ink)
 }
 torii(15,80,15,5.7);panel(16,5.35,81.6,11.4,1.69,'Welcome to Japan')
 B(23,5.65,80,.13,11.3,.13,ink)
 const flag=group(japanScene,23,9.4,80)
 for(let j=0;j<21;j++){
  const u=j/21,m=group(flag,j*.25,0,0)
  box(m,0,0,0,.265,3.5,.05,0xffffff,0)
  if(Math.abs(j-10)<=4)box(m,0,0,.04,.26,2.09*Math.sqrt(1-((j-10)/4.25)**2),.05,0xbc002d,0)
  jpAnim.push(t=>{m.position.z=.43*u*Math.sin(7*u-t*3);m.position.y=.23*u*Math.cos(7*u-t*3)})
 }
 building(-35,86,'魔法らーめん',scarlet);building(-35,106,'回転寿司',navy)
 building(-35,126,'ガチャポン',navy)
 function bowl(g,x,y,z,s){
  disk(g,x,y,z,s*.61,s*.77,rice,18,s)
  disk(g,x,y+s*.28,z,s,.14,scarlet)
  disk(g,x,y+s*.41,z,s*.91,.085,0xdf983c)
  for(let k of [-1,1]){disk(g,x+k*s*.36,y+s*.5,z,s*.24,.115,cream);disk(g,x+k*s*.36,y+s*.57,z,s*.12,.112,gold)}
  box(g,x,y+s*.72,z-s*.52,s*.6,s*.81,.14,green).rotation.z=.35
 }
 bowl(stone,-35,9.68,86,3.65)
 for(let k of [-1,1])line([-34+k*.6,11,86],[-31+k*.65,15,86],.2,wood)
 function steam(x,y,z,n){
  for(let i=0;i<n;i++){
   const mist=box(japanScene,0,0,0,.53,.58,.51,rice,.21)
   jpAnim.push(t=>{let f=(i/n+t*.41)%1;mist.position.set(x+Math.sin(i*4)*n*.28+Math.sin(t+i)*.52,y+f*3,z+Math.cos(i));mist.scale.setScalar(.12+Math.sin(f*Math.PI)*.92)})
  }
 }
 steam(-35,11.2,86,6)
 B(-35,1,92,20,1.9,1.6,wood)
 for(let j=-2;j<=2;j++){D(-35+j*3.6,.78,90,.76,1.56,scarlet);bowl(stone,-35+j*3.6,2.18,92,.51)}
 B(-35,1,112,21,1.6,3,cedar);B(-35,1.85,112,21.4,.19,2.96,ink)
 const toppings=[0xff9352,0xdc324a,0xffcc40,0xff9676,green,0x98ce3a,0x7fa466]
 for(let i=0;i<15;i++){
  let tray=group(japanScene,0,2.12,0)
  disk(tray,0,0,0,.79,.19,toppings[(i+3)%5])
  box(tray,0,.25,0,1,.38,.61,rice,.16);box(tray,0,.51,0,1.22,.23,.71,toppings[i%5])
  jpPlates.push(tray)
  jpAnim.push(t=>{let f=(t*.06+i/15)%1;tray.position.x=-35+9.6*(1-4*Math.abs(f-.5));tray.position.z=112+(f>.5?-.81:.81)})
 }
 // Shrine, hot springs, picnic lawn.
 for(let j=0;j<4;j++)B(0,.19+j*.29,87,18-j, .45,10-j,0xa4a097)
 building(0,85,'開運神社',scarlet);torii(0,90,16,4.6);roof(0,8,84,11);panel(0,7.6,89,8,2,'開運神社')
 for(let k of [-1,1]){B(k*9,1.24,91,1.2,2.5,1.2,stoneColor());lamp(k*9,2.83,91);B(k*9,3.6,91,2,.42,2,navy)}
 function stoneColor(){return 0x898680}
 D(35,.06,89,8,.21,0x57b9bf,30)
 for(let i=0;i<23;i++){
  let a=i*tau/23
  B(35+9*Math.sin(a),.47,89+6*Math.cos(a),2.7,1.52+.6*Math.sin(5*a),2.2,0x899092,.47)
 }
 B(35,.36,89,17,.36,11,0x77d2cb,.17);steam(35,1.6,89,20)
 for(let i=0;i<5;i++){B(33+i,2,82,1.4,4.6,3,0x68675d);B(33+i,2.2,83.7,.96,4.2,.63,0x9ae8dc)}
 roof(43,4,84,6);B(43,2,84,6,4,5,cedar);panel(43,3,86.8,4,2,'ゆ ♨')
 sakura(-7,105,7);sakura(6,105,6)
 D(0,.13,105,5.5,.31,0x439dba)
 for(let j=-6;j<=6;j++){let y=1.5-j*j*.033;B(j,y,105,.98,.3,3,wood);for(let k of [-1,1])B(j,y+.67,105+1.4*k,1.08,.23,.21,scarlet)}
 for(let j=-2;j<=2;j++)B(j*3,.23,111,2.96,.13,5,j%2?rice:0xe88272)
 for(let k of [-1,1]){B(k*9,.6,111,3,.4,1,wood);B(k*9,1,110.5,3,1,.22,cedar)}
 // Drums, championship ring, capsules.
 B(35,.47,109,22,.93,10,cedar);roof(35,6,104,22)
 for(let k of [-1,1])B(35+k*10,3,104,.6,6,.6,scarlet)
 for(let j=-5;j<=5;j++)lamp(35+j*1.82,4.93,106)
 panel(35,7,108,11,2,'太鼓祭り')
 for(let j=0;j<4;j++){
  let g=group(japanScene,35+(j-1.5)*4,2.2,111);jpDrums.push(g)
  disk(g,0,0,0,1.44,1.97,scarlet);disk(g,0,1,0,1.49,.18,rice)
  for(let l=0;l<12;l++)box(g,1.39*Math.cos(l*tau/12),1.1,1.39*Math.sin(l*tau/12),.14,.13,.14,ink)
 }
 D(35,.27,129,9,.58,cedar,40);D(35,.61,129,8,.17,cream,40);D(35,.74,129,7.53,.15,0xe1b471,40)
 for(let k of [-1,1]){for(let j=0;j<3;j++)B(35+k*(9+j),1+j*.55,129,1,1+j,11,navy);panel(35+k*9,4,126,2,5,'勝','#9b2924')}
 for(let i=0;i<5;i++){
  let x=-43+i*4
  if(!i){
   B(-35,2.42,127.6,21,4.84,2,navy)
   B(-35,4.52,129,21.6,.55,4.4,0xd63448)
   panel(-35,5.84,129.5,19,2.25,'GACHAPON STATION','#a51c3d')
   for(let n=-9;n<=9;n++)D(-35+n,4.93,130.85,.14,.23,0xffdb75,8)
   for(let k of [-1,1]){B(-35+k*10,2.2,129,.55,4.4,.55,cedar);B(-35+k*10,3.45,130,.92,1.47,.86,0xff5039)}
  }
  B(x,2,129,3.6,4,2,toppings[i]);B(x,2.8,130,3.2,2,.16,navy)
  for(let j=-1;j<=1;j++){
   let y=2.66+.43*Math.cos(j+i)
   roundJP(japanScene,x+j,y,130.16,.48,.47,.47,toppings[(j+i+4)%7])
   B(x+j,y,130.18,.96,.09,.94,rice)
  }
  roundJP(japanScene,x,1.2,130.48,.46,.46,.17,cream)
  B(x,1.2,130.68,.63,.15,.1,navy).rotation.z=.45
  B(x,1.18,130.21,1.45,.38,.47,rice);B(x,.46,130,1.88,.51,.25,ink)
 }
 panel(0,5,129,16,2.5,'新幹線 • EXPRESS','#20355b')
 for(let k of [-1,1])B(k*7,2.5,129,.35,5,.36,navy)
 B(0,.35,133,25,.61,7,0x9da4aa)
 const track=new T.CatmullRomCurve3([[0,136],[39,136],[50,134],[54,126],[54,89],[51,81],[42,79],[0,79],[-42,79],[-51,81],[-54,89],[-54,126],[-50,134],[-39,136]].map(([x,z])=>V(x,0,z)),true)
 for(let j=0;j<240;j++){
  const a=track.getPointAt(j/240),b=track.getPointAt((j+1)/240),d=b.clone().sub(a).normalize()
  const y=a.z<83?4.8:Math.max(.47,4.8-Math.max(0,a.z-83)*.14)
  B(a.x,y,a.z,1.61,.31,3.52,ink,0).rotation.y=Math.atan2(-d.z,d.x)
  if(j%5===0&&y>1&&Math.abs(a.x-13.5)>3)B(a.x,y/2,a.z,.58,y,.76,navy)
  for(let k of [-1,1])B(a.x+k*d.z,y+.2,a.z-k*d.x,1.61,.14,.14,0xb2b9bb,0).rotation.y=Math.atan2(-d.z,d.x)
 }
 for(let j=0;j<4;j++){
  const g=group(japanScene,0,0,0);jpRail.push(g)
  box(g,0,.73,0,6.48,1.19,3.24,0xf4fbfc,.34)
  box(g,0,.61,1.62,6.42,.3,.07,0x1c5797)
  box(g,0,1.82,-1.36,6.4,1.84,.4,0xd3ebf4)
  for(let k of [-1,1])box(g,k*1.55,1.9,-1.16,2.5,1.25,.08,navy).material=matLight
  if(!j)for(let i=0;i<6;i++)box(g,3.5+i*.57,1.21-i*.122,0,.87,2.1-i*.28,3.2-.32*i,i===1?navy:0xf7ffff,.24)
 }
 jpTrain=f=>jpRail.forEach((g,i)=>{
  const u=(1+f+(1.5-i)*6.68/track.getLength())%1,p=track.getPointAt(u),v=track.getTangentAt(u)
  g.position.set(p.x,Math.max(.47,4.8-Math.max(0,p.z-83)*.14)+.28,p.z);g.rotation.y=Math.atan2(-v.z,v.x)
 })

 // A through service runs outside the boarding loop, even with no riders.
 const local=jpRail.slice(0,3).map(g=>{
  const car=g.clone();japanScene.add(car)
  box(car,0,1.43,0,6.42,.21,3.21,0x267a96)
  for(let i=-2;i<=2;i++)box(car,i*1.17,1.55,0,.84,.12,1.95,0x294762)
  return car
 })
 const outer=new T.CatmullRomCurve3([[0,140],[41,140],[53,138],[58,127],[58,88],[54,77],[42,75],[0,75],[-42,75],[-54,77],[-58,88],[-58,127],[-53,138],[-41,140]].map(([x,z])=>V(x,0,z)),true)
 const elevation=z=>Math.max(.47,4.8-Math.max(0,z-83)*.14)
 const len=outer.getLength()
 for(let j=0;j<216;j++){
  const p=outer.getPointAt(j/216),v=outer.getTangentAt(j/216),y=elevation(p.z)
  B(p.x,y,p.z,len/216+.12,.29,3.15,0x384456,0).rotation.y=Math.atan2(-v.z,v.x)
  for(let k of [-1,1])B(p.x+k*v.z,y+.18,p.z-k*v.x,len/216+.12,.11,.11,0xb8c8c8,0).rotation.y=Math.atan2(-v.z,v.x)
  if(j%6===0&&y>1&&Math.abs(p.x-13.5)>3)B(p.x,y/2,p.z,.52,y,.7,navy)
 }
 jpAnim.push(()=>local.forEach((g,i)=>{
  const u=(1-(nowLive()%46000)/46000+i*6.68/len)%1,p=outer.getPointAt(u),v=outer.getTangentAt(u)
  g.position.set(p.x,elevation(p.z)+.28,p.z);g.rotation.y=Math.atan2(v.z,-v.x)
 }))
 // Two koi pools flanking the garden bridge.
 for(let side of [-1,1]){
  const x=side*7.8
  D(x,.17,107.5,3.25,.34,0x398a95,24)
  for(let i=0;i<9;i++)B(x+3.17*Math.sin(i*tau/9),.37,107.5+3.1*Math.cos(i*tau/9),1.24,.51,1.25,0x879787,.22)
  for(let j=0;j<3;j++){
   const fish=group(japanScene,0,0,0)
   box(fish,0,0,0,1.06,.24,.48,rice,.1);box(fish,.18,.12,0,.43,.13,.41,j===2?gold:scarlet)
   box(fish,-.61,0,0,.36,.14,.63,scarlet,.06)
   const crumb=box(japanScene,0,0,0,.18,.14,.18,gold)
   jpAnim.push(t=>{
    const age=(nowLive()-Math.max(0,...(classic.picnic.room?.seats||[]).map(p=>p.feed||0)))/1000
    const a=t*.8+j*2.1,rad=age<5?1.9-1.3*Math.sin(age*Math.PI/5):1.9
    fish.position.set(x+Math.sin(a)*rad,.48,107.5+Math.cos(a)*rad);fish.rotation.y=a
    crumb.visible=age<4;crumb.position.set(x+j*.42-.45,.64+Math.max(0,2-age*3),107.4)
   })
  }
  B(side*5,.47,111,2.3,.62,1.57,wood)
  for(let j=-1;j<=1;j++)D(side*5+j*.62,.92,111,.3,.37,[0x829764,rice,0xe88398][j+1])
 }
 const petals=[]
 for(let i=0;i<100;i++)petals.push(box(japanScene,0,0,0,.32,.14,.22,i%2?0xff87b5:0xffdfef))
 jpAnim.push(t=>{
  const storm=nowLive()<jpStorm
  petals.forEach((p,i)=>{
   p.visible=i<(storm?(quality==='Low'?40:100):14)
   if(!p.visible)return
   const f=(i*.341+t*.24)%1
   p.position.set(-12+(i*7.24+f*(storm?16:5))%24,9*(1-f),104+i%10);p.rotation.z=7*f+i
  })
  matLight.color.setHex(jpNight?0xffb13b:0xffdf9e)
 })

 // Shop signs, eaves and approach lanterns
 for(let [x,z] of [[-35,86],[-35,106],[-35,126],[0,85],[35,104]]){
  for(let j=-4;j<=4;j++)if(Math.abs(j)>2){
   let u=x+j*2.09
   B(u,4.42,z+3.9,.84,1.59,.85,scarlet,.28)
   B(u,4.42,z+4.36,.19,1.1,.07,rice)
   for(let k of [-1,1])B(u,4.42+k*.77,z+3.9,.72,.15,.74,ink)
  }
  for(let i=-9;i<=9;i++)B(x+i,6.26,z+3.25,.16,.23,.6,0x52617b)
 }
 B(-35,8.72,106,7.2,1.85,3.4,rice,.65)
 B(-35,9.93,106,8.7,.92,3.9,0xed6648,.38)
 for(let j=-3;j<=3;j++)B(-35+j,10.43,106,.25,.08,3.89,0xffbc8a).rotation.y=.21
 B(-35,9.45,106,1.51,2.3,4.03,0x1e3932)
 for(let j=-1;j<=1;j++){
  D(-35+3*j,8.94,126,1.52,1.7,toppings[j+2],12,1.65)
  D(-35+3*j,10.13,126,1.64,1,rice,12,.92)
  D(-35+3*j,9.69,126,1.72,.2,navy)
 }
 for(let k of [-1,1]){
  B(35+k*6,3.5,123,.16,7,.16,cedar);B(35+k*6,6,123,3.32,2.2,.12,rice)
  D(35+k*6,6,123.12,.77,.18,scarlet).rotation.x=Math.PI/2
  for(let j=0;j<5;j++)B(35+k*10,2.15,125+j*2,1.1,.3,1.35,j%2?scarlet:rice)
  for(let j=0;j<3;j++){
   const x=35+k*(4+j*1.1)
   B(x,1.26,83,.81,2.5+Math.sin(j*5),.88,green)
  }
  for(let z of [93,113,133]){
   for(let x of [13,22,48]){
    B(x*k,.44,z,2,.8,1.61,0x558655,.3)
    for(let j=-1;j<=1;j++)B(x*k+j*.61,1,z+.3*Math.sin(j),.58,.52,.61,j?0xffbcac:rice,.18)
   }
  }
 }
 for(let i=0;i<4;i++){
  const ring=new T.Mesh(geo.jpRipple??=new T.TorusGeometry(1,.046,4,24),mats[rice])
  japanScene.add(ring);ring.rotation.x=Math.PI/2;ring.position.set(30+i*3,.61,87+i%2*4)
  jpAnim.push(t=>ring.scale.setScalar(.45+1.28*((t*.46+i*.34)%1)))
 }

 // Two reusable bursts; no allocation in the animation loop.
 for(const x of [30,40]){
  const burst=group(japanScene,x,8,110)
  for(let j=0;j<18;j++){
   const a=j*tau/18
   box(burst,Math.sin(a)*3,Math.cos(a)*3,0,.2,.62,.22,[gold,rice,0xff6079][j%3]).rotation.z=-a
  }
  jpAnim.push(t=>{
   const end=classic.taiko.room?.seats.find(p=>p.beats>=8)?.until
   burst.visible=!!end&&nowLive()<end
   if(burst.visible){burst.scale.setScalar(reduced?1:.14+(t+x*.015)%1);burst.rotation.z=t*.3}
  })
 }
 consolidate(stone)
}
