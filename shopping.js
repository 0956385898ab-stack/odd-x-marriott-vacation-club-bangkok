// The arcade extends west from Fun Park.
tile(-136,-.52,25,68,1,100,0xcab399)
tile(-136,.025,0,68,.06,6,0xeedcc2)
for(let i=0;i<9;i++){
 const back=i<5,x=back?-162+i*13:-158+(i-5)*15+(i<7?-1.5:1.5),z=back?-13:17
 const c=[wine,0x326461,0x845943,0x4d3b63,0xb47642,0x375669,0xb56e6b,0x654651,0x272631][i]
 const w=back?11.6:13,h=i===8?8:5.5+(i%3)*.55
 solid(x,z,w,8)
 tile(x,h/2,z,w,h,8,c)
 for(let k of [-1,1]){
 tile(x+k*w*.31,2.2,z+4,w*.31,3.9,.3,i===8?0x665134:0xffd99a)
 tile(x+k*w*.31,.53,z+4.5,w*.29,.73,1,cream)
 tile(x+k*w*.31,1.72,z+4.56,1.05,1.44,.62,k===1?c:gold)
 tile(x+k*w*.31,2.93,z+4.57,.87,.91,.72,cream,.2)
 tile(x+k*w*.46,2.4,z+4.23,.26,4.8,.55,gold)
 }
 tile(x,2,z+4.1,2.35,4,.28,ink);tile(x,2,z+4.3,.12,4,.1,gold)
 for(let j=-4;j<=4;j++)tile(x+j*w/9,4.46,z+4.8,w/9,.22,1.83,j%2?c:cream).rotation.x=.2
 tile(x,h,z,w+.38,.29,8.35,i===8?gold:cream)
 for(let j=-3;j<=3;j++)tile(x+j*w/8,h+.2,z,w/8-.09,.19,6.9,i===8?0x4f3325:c,0)
 for(let k of [-1,1]){
  for(let j=-1;j<=1;j++)tile(x+k*(w*.5-.55),h+.38,z+j*1.85,.82,.54,1.82,greenery,.14)
  tile(x+k*1.36,2.17,z+4.33,.15,4.34,.15,cream)
 }
 if(i===8)for(let k=-2;k<=2;k++)tile(x+k*.85,h+.84,z,1,.66,1,gold).rotation.y=.785
 else{
 let symbol=['01  /  ATELIER','02  /  DENIM','03  /  SOLES','04  /  MASKS','05  /  OBJECTS','06  /  TECH','07  /  HAIR','08  /  COSTUME'][i]
 let plaque=neon(scene,x,h+.39,z,7.8,2.4,[symbol],'#29221d','#f4dcac');plaque.rotation.x=-Math.PI/2
 }

 sign((i<8?"0"+(i+1)+" · ":"")+window.shopNames[i],x,z+4.46,5.65,()=>window.club.storeView(i))
 signs.at(-1).node.classList.add('boutique')
}
for(let x of [-159,-145,-127,-112]){
 tree(x,6);tile(x,.54,9,5,.95,1.19,wood);solid(x,9,5,1.2)
 rides.push({kind:'bench',x,z:10.5,bench:[x,9]})
}
for(let x=-164;x<-106;x+=4)tile(x,.082,0,2.7,.035,2.7,0xd0ae88).rotation.y=.785
tile(-102,.04,2,5,.13,49,0x477f83)
crossing(-102,0,false,5.5,wine)
sign('Shopping ←',-98,0,4,()=>switchTo(5))
sign('Fun Park →',-106,0,4,()=>switchTo(-1))
tile(-136,.02,45,68,.08,30,grass)
for(let x=-165;x<-106;x+=6)if(Math.abs(x+135)>3)tree(x,35,2.6)
solid(-136,39,20,1);tile(-136,2.8,39,20,5.6,1,wood);tile(-136,2.9,39.6,19,5,.3,cream)
for(let j=-6;j<=6;j++)tile(-136+j*1.34,2.4+Math.sin(j),39.85,1.1,1.4,.13,[wine,gold,aqua][(j+6)%3]).rotation.z=Math.sin(j)*.23
sign('Appreciation Wall',-136,40,5.3,()=>window.club.wall())
sign('Wall ↓',-136,26,.3,()=>travel(-136,-23,58));
sign('Event Room ↗',-136,4,.32,()=>document.getElementById('room').click())


{
 const x=-136,z=-6.5
 for(const side of [-1,1])tile(x+side*12,8,z,.41,5,.41,gold)
 tile(x,10.5,z,29,4,.49,0x4a1830)
 neon(scene,x,10.5,z+.44,28.6,3.8,['FREE SHOPPING HERE'],'#72133e','#fff1a3')
 for(let i=-14;i<=14;i++)for(const k of [-1,1])tile(x+i,10.5+k*2,z+.42,.22,.22,.23,i%2?0xffd780:cream)
}

neon(scene,-136,.16,1.9,16,1.84,['FREE SHOPPING HERE'],'#681637','#ffed94').rotation.x=-Math.PI/2
