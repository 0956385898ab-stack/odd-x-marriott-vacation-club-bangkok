// Yaowarat pedestrian arcade and tuk-tuk lane
tile(136,-.55,25,68,1.1,100,0xd6b38d);
tile(136,.025,0,68,.06,7,0x564f4e);
for(let z=-3;z<=3;z++)tile(136,.085,z,3.8,.05,.52,cream);
for(let x=104;x<170;x+=4)tile(x,.07,0,2,.04,.14,cream);
function lantern(x,y,z){
 tile(x,y,z,.78,1,.77,0xc4312e,.24);
 for(let k of [-1,1])tile(x,y+k*.5,z,.43,.13,.4,gold);
 tile(x,y-.76,z,.11,.45,.11,gold)
}
function shopSign(label,x,z,y,style){
 sign(label,x,z,y);signs.at(-1).node.classList.add('shop',style)
}
const shops=['茶樓','金行','藥房','Wacoal 華歌爾內衣專賣店','點心','麵家','咖啡'];
for(let [i,name] of shops.entries()){
 let x=109+i*9,h=[8,10,9,11,9,8,10][i],c=[0x9e483d,0x43776c,0xb77c47,0xa45068][i%4];
 tile(x,h/2,-16,8.94,h,9,[0xe7c79c,0xd49878,0xa5b9a1][i%3]);solid(x,-16,9,9);
 for(let y of [4.4,h])tile(x,y,-11.4,9,.34,1.3,cream);
 for(let j of [-3,-1,1,3]){
 tile(x+j,6.25,-11.41,1.48,2.32,.2,0x39494c);
 tile(x+j,6.25,-11.27,.1,2.32,.1,cream);
 tile(x+j,2,-11.26,1.86,3.81,.43,j===1?ink:0xf1bd70);
 tile(x+j,3.75,-10,2.04,.25,2.7,j===1||j===-3?c:cream).rotation.x=.26
 }
 tile(x,4.85,-10.6,8.35,1.65,.42,c);
 shopSign(name,x,-10.28,4.9,i===3?'rose':'jade');
 for(let k of [-3,3])lantern(x+k,3,-8.8)
}
for(let x of [108,122,150,164]){
 tree(x,21,3);tree(x,8,2);
 for(let k of [-1,1])tile(x+k*3.4,2,14,.25,4,.25,wood);
 for(let k=-3;k<=3;k++)tile(x+k,4,14,1,.4,4,k%2?cream:red);
 tile(x,.7,15,7,1.4,2,wood);solid(x,14,7,4);
 for(let k=-3;k<=3;k++)tile(x+k*.8,1.64,15,.67,.56,.71,[red,gold,grass][k+3>>1]||cream,.2);
}
for(let x of [129,143]){
 tile(x,4,18,.94,8,1,red);tile(x,.6,18,1.8,1.2,1.8,cream);solid(x,18,1.5,1.5)
}
for(let i=0;i<3;i++){
 tile(136,6+i*1.2,18,19-i*3,.51,4-i*.7,0x22645c);
 tile(136,5.7+i*1.2,18,19-i*3,.18,4-i*.7,gold);
 for(let k of [-1,1])tile(136+k*(9-i*1.5),6.42+i*1.2,18,2,.55,4-i*.7,0x22645c).rotation.z=.44*k
}
shopSign('耀華力路  ·  เยาวราช',136,20,5.1,'jade');
for(let x=108;x<=164;x+=4){
 beam(staticPark,V(x,5.7+Math.cos(x*.21),24),V(x+4,5.7+Math.cos((x+4)*.21),24),.065,ink)
}
for(let x=108;x<=164;x+=4)lantern(x,5+Math.cos(x*.21),24);
for(let i=0;i<3;i++){
 const cab=group(scene,0,0,0),c=[aqua,red,0x4356a1][i];
 box(cab,0,.59,0,4,.49,1.97,c);box(cab,1.54,1.04,0,.94,1.12,1.85,c);
 box(cab,-.65,1,-.66,2.44,.85,.4,cream);
 for(let k of [-1,1]){
 box(cab,-1.25,.48,k*.94,.89,.9,.31,ink,.35);
 box(cab,k*1.6,1.71,-.86,.11,2.5,.15,gold)
 }
 box(cab,1.79,.39,0,.76,.78,.53,ink,.29);
 box(cab,0,2.95,-.74,4.05,.24,1.15,c);
 ticks.push(t=>{let u=t*.105+i*tau/3;cab.position.set(136+29*Math.sin(u),.09,1.86*Math.cos(u));cab.rotation.y=Math.atan2(1.86*Math.sin(u),29*Math.cos(u))});
 passenger('tuk',group(cab,-.5,1,.32),115+i*20,5,.04)
}
sign('Tuk-tuk',136,4);
