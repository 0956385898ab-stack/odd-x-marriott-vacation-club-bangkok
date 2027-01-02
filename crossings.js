// Khlong crossings and the Yaowarat night market share a walkable deck profile.
const canals=[-34,34,102];
const spanHeight=(u,r)=>Math.max(0,1-(u/r)**2);
function deckY(x,z){
 if(x>=163.5&&x<=178.5&&Math.abs(z-111)<=2.5)return .22+1.65*spanHeight(x-171,7.5)
 if(Math.abs(x+306)<2.5&&z>=15&&z<=22.5)return .42
 if(x<=-55&&x>=-70&&Math.abs(z-118.5)<4)return .4+2*Math.sin(Math.PI*(-55-x)/15)
 if(x>=51&&x<=70&&Math.abs(z-106.5)<2.5&&window.twSite?.("ali"))return .59+4.3*spanHeight(x-58,7);
 if(Math.abs(x-13.5)<3&&Math.abs(z-46.5)<13.5)return .14+1.95*spanHeight(z-46.5,13.5);
 if(Math.abs(x-135)<3.2&&Math.abs(z-45)<12)return .14+1.95*spanHeight(z-45,12);
 if(Math.abs(x+169.5)<5.5&&Math.abs(z-25.5)<2.7)return .17+.97*spanHeight(x+169.5,5.5);
 for(let u of [-102,...canals])if(Math.abs(x-u)<5.5&&(Math.abs(z)<2.7||Math.abs(z-31.5)<2.7||Math.abs(z+25.5)<2.7))return .17+.97*spanHeight(x-u,5.5);
 return .09
}
function crossing(x,z,long,r,paint){
 const pos=(u,y,v)=>long?V(x+v,y,z+u):V(x+u,y,z+v);
 const height=u=>long?.14+1.95*spanHeight(u,r):.17+.97*spanHeight(u,r);
 for(let j=-r;j<r;j+=.5){
  let y=height(j+.25);
  tile(...pos(j+.25,y-.13,0).toArray(),long?5.6:.485,.24,long?.485:5.6,Math.round(j*2)%2?0xc1885c:0xd7a26e,0);
  for(let k of [-1,1]){
   let v=k*2.62;
   for(let h of [.18,1])beam(staticPark,pos(j,height(j)+h,v),pos(j+.5,height(j+.5)+h,v),h===1?.15:.23,paint);
   if(Math.round((j+r)*2)%3===0){
    tile(...pos(j,height(j)+.57,v).toArray(),.18,1.22,.18,paint);
    tile(...pos(j,height(j)+1.21,v).toArray(),.26,.16,.26,gold)
   }
  }
 }
 for(let s of [-1,1])for(let k of [-1,1]){
  let p=pos(s*(r-1),height(r-1),k*2.65);
  tile(p.x,p.y+1.1,p.z,.28,2.3,.28,paint);
  tile(p.x,p.y+2.34,p.z,.66,.86,.66,long?0xff6338:0xffda89,.14);
  tile(p.x,p.y+2.83,p.z,.81,.16,.81,paint);
  tile(p.x,p.y+3,p.z,.24,.21,.24,gold)
 }
}
for(let x of canals){
 tile(x,.095,5,5.65,.16,59,0x40767e,0);
 for(let k of [-1,1])tile(x+k*2.92,.16,5,.28,.35,59,0xe0be8f,0);
 for(let i=0;i<50;i++){
  let z=i*1.16-23,u=x+1.76*Math.sin(i*4.8);
  tile(u,.189,z,.84,.016,.09,0x83b8b1,0);
  if(i%4===0&&Math.abs(z)>5&&z<27){
   tile(u,.205,z,.74,.045,.63,0x73945a,.17);
   tile(u,.29,z,.32,.13,.32,i%8?cream:0xffabb5,.06)
  }
 }
 crossing(x,0,false,5.5,x===102?wine:x>0?0x296252:0x884631);
 crossing(x,31.5,false,5.5,0x72513a)
}
crossing(135,45,true,12,0xa22c26);
tile(136,.013,31.5,67,.065,5,0xebc691);
tile(136,.02,64,67,.08,22,0x9c7359);
for(let i=0;i<34;i++)tile(103+i*2,.06,64,1.95,.05,22,i%2?0xbb8d65:0xbf946c,0);
for(let x of [109,118,126,144,152,161]){
 const c=[0xb8322a,0x196859,0xd18b27][x%3];
 for(let z of [29,60]){
  solid(x,z,5.5,3);
  tile(x,.72,z,5.4,1.44,2.6,wood);
  for(let k of [-1,1])tile(x+k*2.42,2,z,.18,4,.18,ink);
  for(let j=-3;j<=3;j++){
   tile(x+j*.82,3.56,z,.84,.25,3.38,j%2?c:cream).rotation.x=.17;
   tile(x+j*.82,3.1,z+1.62,.82,.49,.14,j%2?c:cream);
   for(let k of [-1,1])tile(x+j*.64,1.66,z+k*.46,.55,.51,.68,[0xf9ba43,0xdc5536,0x83ac56,cream][(x+j+k)%4],.14)
  }
  lantern(x-2,2.52,z+1.45);
  if(z===60)neon(scene,x,1,z+1.48,4.56,.98,[[ 'โรตี','ผลไม้','หมูสะเต๊ะ','ปาท่องโก๋','ขนมไทย','น้ำลำไย'][[109,118,126,144,152,161].indexOf(x)]],'#752023','#ffe792')
 }
}
for(let x of [109,121,149,161]){
 tree(x+4,72,2.5);tree(x+3,55,2.4);
 tile(x,1,68,4,.22,2,cream);tile(x,.52,68,.3,1,.3,ink);
 solid(x,68,4,2);
 for(let s of [-1,1]){
  tile(x+s*1.1,.43,69.6,1,.8,1,red);
  rides.push({kind:'bench',x:x+s*1.1,z:71,bench:[x+s*1.1,69.6]})
 }
}
for(let i=0;i<12;i++){
 let x=105+i*5;
 let p=u=>V(u,5.8+Math.cos(u*.31),66);
 beam(staticPark,p(x),p(x+5),.063,ink);
 lantern(x,p(x).y-.64,66)
}
// Floating lotus lanterns along the quiet bank
for(let j=0;j<16;j++){
 let x=143+j*1.55,z=river(x)+Math.sin(j*2.7)*3.6;
 tile(x,.28,z,1,.1,.84,0x426753,.12);
 for(let k=0;k<5;k++)tile(x+.29*Math.cos(k*tau/5),.41,z+.28*Math.sin(k*tau/5),.34,.26,.32,j%2?0xf08376:0xf3bf54,.1);
 tile(x,.67,z,.15,.38,.15,0xfff0a9);
 tile(x,.24,z+.91,.17,.025,.56,0xe4ae61)
}
for(let x of [111,121,149,159]){
 for(let side of [-1,1]){
 let u=x+side*3;
 tile(u,.7,35,4,.48,1.3,wood);tile(u,1.26,34.46,4,.84,.17,0x8c5137);
 solid(u,35,4,1.4)
 }
}
for(let x of [127,143]){
 tree(x,70,3);
 for(let k=0;k<5;k++)plant(staticPark,x+1.2*k-2.4,72)
}
neon(scene,135,3.6,62,9,2,['ตลาดกลางคืน','夜 市'],'#77202a','#ffda8b');
for(let k of [-1,1])tile(135+k*4.5,2.4,62,.19,4.8,.19,red);
sign('Night Market ↓',135,27,.45,()=>switchTo(4));
sign('↑ Chinatown',135,53,.5,()=>switchTo(3));
