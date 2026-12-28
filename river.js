// Stylised Chao Phraya bend. The same curve sets the quay, water, route and wakes.
function bend(x){return 2.12*Math.sin((x-41)*.116)+.64*Math.sin((x-51)*.218)}
function river(x){return 45+bend(x)}
function quai(x){return river(x)-6.2}
for(let i=0;i<544;i++){
 let x=-101.75+i*.5,z=river(x);
 tile(x,.095,z,.51,.16,12.5,0x487f85);
 tile(x,.187,z-.45,.52,.025,8.5,0x40767e);
 tile(x,.21,z-6.34,.52,.44,.46,0xbd9668);
 tile(x,.095,z-7.65,.52,.17,2.28,0xe3caa1);
 tile(x,.14,z+6.23,.52,.32,.4,0xe4c598);
 for(let k of [-4.8,4.85])tile(x,.206,z+k,.51,.02,.14,0x67979a);
 if(i%3===0){let d=(i*7.21)%10-5;tile(x,.221,z+d,1.15,.025,.1,0x92b9b3).rotation.y=-.16*Math.cos(x*.116)}
}
for(let x=-101;x<130;x+=1.5)if(Math.abs(x-13.5)>3.2)solid(x,quai(x)+9,1.55,18);
for(let x of [-76,-34,0,35,73,116]){
 let z=quai(x);tile(x,.18,(z+29)/2,2.4,.12,z-29,0xdec39b);
 tile(x,.37,z+1,4.3,.49,3.36,wood);
 for(let k of [-1.75,1.75]){tile(x+k,.93,z+2.35,.33,1.47,.33,ink);tile(x+k,1.69,z+2.35,.38,.19,.38,cream)}
}
for(let x of [-94,-63,-43,-18,-6,6,22,44,63,86,97]){
 let z=quai(x)-.48;tile(x,1.55,z,.16,3,.16,ink);tile(x,3.07,z,.64,.79,.64,0xffd797,.16);tile(x,3.53,z,.9,.19,.9,ink);solid(x,z,.2,.2)
}
for(let i=0;i<5;i++){
 let boat=group(scene,0,0,0);
 box(boat,0,.51,0,7.4,.72,1.92,0x91412c);box(boat,0,.9,0,7.55,.14,1.97,gold);
 for(let k of [-1,1]){box(boat,k*4,.89,0,1.44,.45,1.6,wood).rotation.z=.41*k;box(boat,k*2.4,1.84,-.66,.12,2,.12,cream)}
 box(boat,0,2.99,-.68,5.75,.2,1.45,i?red:aqua);
 for(let k of [-1,1])box(boat,-5.3,.11,k*1.24,3,.06,.13,0xc4d9cc).rotation.y=k*.24;
 ticks.push(t=>{
  const u=t*.076+1.15+i*Math.PI,x=i===4?116+11*Math.sin(u):(i-1.5)*48+20*Math.sin(u),z=river(x)+2.38*Math.cos(u);
  boat.position.set(x,.17+.08*Math.cos(t*2),z);
  boat.rotation.y=-Math.atan2((river(x+.1)-river(x-.1))*5*20*Math.cos(u)-2.38*Math.sin(u),20*Math.cos(u))
 });
 for(let k of [-1,1])passenger('boat',group(boat,k*1.26,1,.52),[-76,-34,0,73,116][i]+k*1.5,quai([-76,-34,0,73,116][i])-1.7,.21)
}
sign('Chao Phraya',0,39);sign('แม่น้ำเจ้าพระยา',-10,46,.6);
// Riverside skyline. Blue-glass terraces spiral around the pixel tower.
function towerBlock(x,z,pixel){
 let height=pixel?19:19.35;
 tile(x,.56,z,6.5,1.12,4.4,0xd5c9b5);solid(x,z,6.5,4.4);
 if(pixel){
  tile(x,9.6,z,3.28,18.4,3.2,0x405c69);
  for(let i=0;i<26;i++){
   let y=1+i*.68;
   for(let f=0;f<4;f++)for(let j=0;j<8;j++){
    let u=(j+8*f-i*1.56+64)%32;
    let notch=u<5+(i%3)||u>30;
    let a=f*Math.PI/2,w=(j-3.5)*.56,d=notch?1.64:2.18;
    let col=notch?(i%3===0?0xb2c8cd:0x496779):[0x7d9ca6,0x739098,0x91adb3,0xa1b7bc][(j+Math.floor(i/6))%4];
    let q=tile(x+w*Math.cos(a)+d*Math.sin(a),y,z+d*Math.cos(a)-w*Math.sin(a),.548,.65,.38,col,0);q.rotation.y=a;
    if(notch&&i%2===0)tile(q.position.x,y-.29,q.position.z,.69,.08,.68,cream,0)
   }
  }
  tile(x,18.68,z,4.52,.46,4.49,0xc9d3cc);tile(x-.78,19.35,z-.44,2.79,.93,2.92,0x718b96)
 }
}
towerBlock(19,71,true);sign('King Power Mahanakhon',19,74,1.5);
tile(0,-.6,51,204,1.18,48,0x92a776);
tile(0,.02,32,204,.06,4,0xe2ca9f);
for(let i=-99;i<100;i+=5){
 if(Math.abs(i%17)>4&&Math.abs(i-13.5)>4)tree(i,57+Math.sin(i)*2,2+Math.cos(i));
 if(Math.abs(i%12)>4&&Math.abs(Math.abs(i)-34)>5)tree(i,29,2);
}
for(let x of [-90,-74,-55,-36,36,56,75,91]){
 for(let j=-2;j<=2;j++){
 let h=3+Math.abs(Math.sin(x+j))*6,u=x+j*3.2;
 tile(u,h/2,68,3,h,5,j%2?0xa37a61:0xccb694);
 for(let k=1;k<h;k++)tile(u,k,70.55,2.44,.44,.12,k%3?0x516a70:0xe0bd84)
 }
}
for(let j=0;j<6;j++){
 tile(-14+j*.28,1+j*1.22,65,20-j*1.4,1.22,8,0x547982);
 tile(-14+j*.28,1.57+j*1.22,65,21-j*1.4,.24,8.6,cream)
}
sign('ICONSIAM',-14,71);
for(let x of [-35,-33]){
 beam(staticPark,V(x,.2,34),V(x,.2,56),.75,wood);
 beam(staticPark,V(x,0,54),V(-34,15,54),.47,cream);
 for(let k=0;k<8;k++)beam(staticPark,V(-34,15-k*.5,54),V(x,.55,35+2*k),.092,gold)
}
sign('Rama VIII Bridge',-34,56);
