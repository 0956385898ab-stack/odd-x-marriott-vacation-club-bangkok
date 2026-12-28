// Stylised Chao Phraya bend. The same curve sets the quay, water, route and wakes.
function bend(x){return 2.12*Math.sin((x-41)*.116)+.64*Math.sin((x-51)*.218)}
function river(x){return 18.5+bend(x)}
function quai(x){return river(x)-6.2}
for(let i=0;i<136;i++){
 let x=34.25+i*.5,z=river(x);
 tile(x,.095,z,.51,.16,12.5,0x487f85);
 tile(x,.187,z-.45,.52,.025,8.5,0x40767e);
 tile(x,.21,z-6.34,.52,.44,.46,0xbd9668);
 tile(x,.095,z-7.65,.52,.17,2.28,0xe3caa1);
 tile(x,.14,z+6.23,.52,.32,.4,0xe4c598);
 for(let k of [-4.8,4.85])tile(x,.206,z+k,.51,.02,.14,0x67979a);
 if(i%3===0){let d=(i*7.21)%10-5;tile(x,.221,z+d,1.15,.025,.1,0x92b9b3).rotation.y=-.16*Math.cos(x*.116)}
}
for(let x=35;x<102;x+=1.5)solid(x,quai(x)+9,1.55,18);
for(let x of [51,62,84,93]){
 let z=quai(x);tile(x,.18,(z+1)/2,2.4,.12,z-1,0xdec39b);
 tile(x,.37,z+1,4.3,.49,3.36,wood);
 for(let k of [-1.75,1.75]){tile(x+k,.93,z+2.35,.33,1.47,.33,ink);tile(x+k,1.69,z+2.35,.38,.19,.38,cream)}
}
for(let x of [46,57,75,89]){
 let z=quai(x)-.48;tile(x,1.55,z,.16,3,.16,ink);tile(x,3.07,z,.64,.79,.64,0xffd797,.16);tile(x,3.53,z,.9,.19,.9,ink);solid(x,z,.2,.2)
}
for(let i=0;i<2;i++){
 let boat=group(scene,0,0,0);
 box(boat,0,.51,0,7.4,.72,1.92,0x91412c);box(boat,0,.9,0,7.55,.14,1.97,gold);
 for(let k of [-1,1]){box(boat,k*4,.89,0,1.44,.45,1.6,wood).rotation.z=.41*k;box(boat,k*2.4,1.84,-.66,.12,2,.12,cream)}
 box(boat,0,2.99,-.68,5.75,.2,1.45,i?red:aqua);
 for(let k of [-1,1])box(boat,-5.3,.11,k*1.24,3,.06,.13,0xc4d9cc).rotation.y=k*.24;
 ticks.push(t=>{
  const u=t*.076+1.15+i*Math.PI,x=68+26.6*Math.sin(u),z=river(x)+2.38*Math.cos(u);
  boat.position.set(x,.17+.08*Math.cos(t*2),z);
  boat.rotation.y=-Math.atan2((river(x+.1)-river(x-.1))*5*26.6*Math.cos(u)-2.38*Math.sin(u),26.6*Math.cos(u))
 });
 for(let k of [-1,1])passenger('boat',group(boat,k*1.26,1,.52),51+i*33+k*1.5,quai(51+i*33)-1.7,.21)
}
sign('Chao Phraya',51,12);sign('แม่น้ำเจ้าพระยา',84,18,.6);
// Two different towers. Blue-glass terraces spiral around the pixel tower.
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
 }else{
  for(let k=-2;k<=2;k++){let h=height-Math.abs(k)*.83;tile(x+k*.93,h/2,z+Math.cos(k)*.35,.94,h,3.38,0x7d98a0);tile(x+k*.93,h/2,z+Math.cos(k)*.35+1.7,.13,h,.12,0xf3e3c4)}
  for(let j=1;j<=33;j++)tile(x,j*.52,z+.32,4.73,.093,3.63,0xcecbc0,0);
  tile(x,19.3,z,2.8,.51,3.63,cream);tile(x,19.86,z,.25,1.4,.25,gold)
 }
}
towerBlock(41,7,true);towerBlock(97,7,false);
sign('MahaNakhon',41,10,1.4);sign('Magnolias',97,10,1.4);
