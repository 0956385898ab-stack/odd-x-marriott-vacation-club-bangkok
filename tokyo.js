// South bank: Tokyo promenade, Shiba plaza and the shopping streets.
{
 const vermilion=0xe84621,porcelain=0xfff2d7,slate=0x354154,stone=0xcac1b1
 const rod=(a,b,w,c)=>beam(staticPark,V(...a),V(...b),w,c)
 const sides=[-1,1]
 crossing(13.5,46.5,true,13.5,0xb62a20)
 sign('Tokyo ↓',13.5,34,1,()=>switchTo(12))
 sign('Office ↑',13.5,60,.6,()=>switchTo(0))
 tile(13.5,.036,69,6,.12,18,stone)
 for(let z=61;z<77;z+=2)tile(13.5,.12,z,5.6,.09,1.9,0xe5d5b7)
 tile(7,.123,101.6,18,.06,4,0xe6c8a0)
 tile(0,.124,107,4,.07,12,0xe6c8a0)
 for(let k of sides){
  tile(k*2.26,.158,107,.19,.08,12,wood)
  for(let z of [101,105,109]){
   tile(k*2.26,1.12,z,.16,2.17,.16,0xbb3825)
   lantern(k*2.26,2.23,z)
  }
 }
 // Narrow streams outside the two shopping lanes.
 tile(0,-.56,86.25,116,1.08,22.5,stone)
 tile(0,.091,95,115,.1,5.8,slate)
 for(let x=-56;x<57;x+=4)tile(x,.16,95,1.8,.03,.1,cream)
 for(let k of sides){
  tile(60.5*k,-.45,109.25,5,.76,68.5,0x437a82)
  tile(58*k,.02,109.25,.45,.5,68.5,0xa88762)
  tile(66*k,-.24,109.25,6,.47,68.5,0x768b62)
  for(let j=0;j<20;j++){
   const z=77+j*3.38
   tile(k*(60.5+.9*Math.sin(j*4)),0,z,1.47,.04,.14,0x88bbb5)
   if(j%2===0)tree(k*65,z,3+j%3)
   if(j%3===1)tile(k*58,.6,z,.65,1.52,.67,wood)
  }
  tile(k*35,.145,117,5.4,.06,44,slate)
  for(let z=98;z<141;z+=4)tile(35*k,.19,z,.1,.03,1.75,cream)
  for(let s of sides)tile(k*35+s*2.7,.18,117,.2,.08,44,porcelain)
  for(let z of [95,126.5])for(let j=-3;j<=3;j++)tile(35*k+j*.68,.23,z,.38,.035,4.3,porcelain)
 }
 // Bridge gateway with a rippling Japanese flag.
 tile(13.5,.065,84,6.2,.12,16,0xe6c8a0)
 for(let k of sides){
  let x=13.5+k*7.8
  solid(x,90,.85,.85)
  tile(x,3.15,90,.79,6.3,.81,0xc03924)
  tile(x,.66,90,1.16,1.31,1.16,ink)
  tile(x,5.81,90,1.14,.27,1.17,gold)
  lantern(x-k*.97,3.68,90)
  for(let j=0;j<3;j++)tile(13.5+k*(8.4+j*.59),6.74+j*.18,90,.8,.43,1.69,ink)
 }
 tile(13.5,6.26,90,19.3,.56,1.28,vermilion)
 tile(13.5,6.69,90,17.7,.42,1.68,ink)
 tile(13.5,4.81,90,18,.4,.65,vermilion)
 neon(staticPark,13.5,5.54,90.88,14.85,2.25,['Welcome to Japan'],'#981c24','#fff0ca')
 tile(21.3,8,90,.14,8,.14,ink)
 tile(21.3,12.1,90,.36,.36,.36,gold)
 const cv=document.createElement('canvas');cv.width=384;cv.height=256
 const pen=cv.getContext('2d');pen.fillStyle='white';pen.fillRect(0,0,384,256)
 pen.fillStyle='#bc002d';pen.beginPath();pen.arc(192,128,76.8,0,tau);pen.fill()
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 const flag=new T.Mesh(new T.PlaneGeometry(5.7,3.8,24,5),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}))
 flag.position.set(24.15,9.86,90);flag.rotation.x=-.32;scene.add(flag)
 const motionPref=matchMedia("(prefers-reduced-motion: reduce)")
 const pos=flag.geometry.attributes.position,base=pos.array.slice()
 ticks.push(t=>{
  const phase=motionPref.matches?0:t*3.6
  for(let i=0;i<pos.count;i++){
   const x=base[i*3],y=base[i*3+1],u=x/5.7+.5,v=7*u-phase+y*.17
   pos.setXYZ(i,x,y+u*(.26*Math.sin(v)-.19),u*.58*Math.sin(v+.8))
  }
  pos.needsUpdate=true
 })
 // Lantern alley and tea stalls on the approach.
 for(const [x,label,c] of [[-49,'焼鳥',0xae3227],[-40,'おでん',0x2a5262],[-27,'たこ焼き',0xac4323],[-17,'たい焼き',0xbc762f],[-7,'団子',0x4c7159],[33,'お茶',0x3c6757],[43,'天ぷら',0x283b53],[52,'そば',0x992f25]]){
  solid(x,85,7,4)
  tile(x,.97,85,7,1.94,4,wood)
  tile(x,2,85,7.55,.21,4.5,ink)
  for(let k of sides){tile(x+k*3.21,3,85,.26,3.66,.26,ink);lantern(x+2.91*k,3.19,86.98)}
  for(let j=-3;j<=3;j++)tile(x+j,4.43,85,1,.39,5.1,j%2?c:cream)
  for(let j=-2;j<=2;j++)tile(x+j,2.22,86.28,.81,.25,.74,j%2?gold:cream)
  neon(staticPark,x,4.14,87.7,4.64,1.53,[label],'#462b27','#ffdf9e')
 }
 for(let x of [-14,19])solid(x,x<0?65:71,x<0?21:6.5,x<0?9:4.4)
 const dz=22.5
 function town(tile,solid,neon,rod,lantern,plant){
 tile(0,-.6,98,116,1.18,46,stone)
 tile(0,.01,96,115,.1,43,stone)
 for(let j=0;j<57;j++)tile(-56+j*2,.06,96,1.94,.06,39,0xd9cfc1,0)
 tile(0,.093,104,115,.085,6.2,slate)
 for(let x=-56;x<57;x+=4)if(Math.abs(x)>4)tile(x,.15,104,2,.03,.13,porcelain,0)
 for(let k of sides){
  tile(0,.17,104+k*3.12,115,.18,.22,porcelain)
  tile(k*57,.045,96,.7,.25,40,slate)
  for(let j=-3;j<=3;j++)tile(j*.72,.16,104+k*1.46,.43,.04,2.67,porcelain,0)
 }
 function sakura(x,z,h){
  solid(x,z,1.1,1.1)
  tile(x,.27,z,2.2,.47,2.2,0x82604c)
  tile(x,.53,z,2,.13,2,green)
  tile(x,h*.49,z,.48,h,.48,0x633f37)
  for(let j=0;j<7;j++){
   let a=j*2.4,r=j===6?0:1.41,u=x+r*Math.cos(a),v=z+r*Math.sin(a),y=h+(j===6?1.48:.49*Math.sin(j*4))
   rod([x,h*.52,z],[u,y,v],.21,0x714936)
   tile(u,y,v,2.17,1.56,2.04,[0xffb2be,0xef839d,0xffd3ce][j%3],.42)
   tile(x+2.1*Math.cos(a),.158,z+2*Math.sin(a),.22,.045,.15,0xffbcca)
  }
 }
 for(let k of sides){
  for(let z of [80,90,99,111,117])sakura(56*k,z,3.9)
  for(let z of [84,96,113])sakura(8.5*k,z,3.3)
  for(let z of [66,70])sakura(13.5+k*10,z,3.2)
 }
 // Open lattice with tapering legs, two observation decks and a striped mast.
 const Z=92
 tile(0,.21,Z,13,.23,12,0x9e9489)
 tile(0,.36,Z,11.8,.17,11.3,0xe8dbc4)
 const levels=[[.4,5.1],[3.3,3.54],[6.3,2.37],[9.7,1.8],[11.4,1.53],[14.3,1.15],[17,.83],[19.6,.57],[21.8,.42]]
 for(let i=1;i<levels.length;i++){
  const [y,r]=levels[i-1],[v,q]=levels[i],c=i===5||i===7?porcelain:vermilion
  for(let k of sides)for(let l of sides){
   rod([k*r,y,Z+l*r],[k*q,v,Z+l*q],i<4?.47:.28,c)
   for(let axis of [0,1]){
    const pt=(a,b,d)=>axis?[k*b,d,Z+a*b]:[a*b,d,Z+k*b]
    rod(pt(l,r,y),pt(0,q,v),.15,c)
    if(i>1)rod(pt(0,r,y),pt(l,q,v),.13,c)
    if(l===1)rod(pt(-1,q,v),pt(1,q,v),.2,c)
   }
  }
 }
 for(let k of sides)for(let l of sides)solid(k*5,Z+l*5,1,1)
 for(let [y,r] of [[10,5.65],[20,2.61]]){
  tile(0,y,Z,r,1.21,r,slate)
  for(let k of sides)tile(0,y+k*.69,Z,r+.35,.29,r+.35,k<0?vermilion:porcelain)
  for(let j=-3;j<=3;j++)for(let k of sides){
   tile(j*r/7,y,Z+k*r*.505,r*.117,.77,.09,0xffcf6a)
   tile(k*r*.505,y,Z+j*r/7,.09,.77,r*.117,0xffcf6a)
  }
 }
 for(let j=0;j<8;j++)tile(0,22+j*.79,Z,.73-.065*j,.81,.73-.065*j,j%2?vermilion:porcelain)
 tile(0,28.16,Z,.42,.48,.42,0xffb32c)
 neon(staticPark,0,2.37,97.8,6.9,1.08,['東京  TOKYO'],'#ad271b','#fff4cd')
 for(let k of sides)tile(k*3.31,1.25,97.8,.19,2.5,.21,ink)
 function storefront(x,z,i){
  const [jp,en,bg,fg,h]=[
   ['らーめん','RAMEN','#a52e1f','#ffe4a9',8],['喫茶 花','KISSA','#28564e','#ffdf94',6],
   ['鮨 銀座','SUSHI','#16273c','#ffefd7',7],['本屋','BOOKS','#ae4930','#fff2d7',9],
   ['抹茶','MATCHA','#53623c','#ffefc8',5],['和菓子','WAGASHI','#9e435e','#fff3cb',5.5],
   ['居酒屋','IZAKAYA','#7d261c','#ffdfa6',6],['レコード','RECORDS','#2c365c','#ffdb6b',5],
   ['豚骨','RAMEN','#932321','#fff6cd',8],['古着','VINTAGE','#31515d','#ffdea0',6],
   ['花屋','FLOWERS','#a44961','#ffeee4',7],['銭湯','SENTO','#285479','#fff3d7',8],
   ['カレー','CURRY','#a35825','#fff6c4',5],['餃子','GYOZA','#752332','#fff5da',5],
   ['パン','BAKERY','#865137','#fff1bd',5],['玩具','TOYS','#2e6566','#fff0b7',5]
  ][i],paint=parseInt(bg.slice(1),16),wall=[0xbb8261,0xebe1c5,0x5f6873,0xe1ae81][i%4]
  solid(x,z,10,6)
  tile(x,h/2,z,10,h,6,wall)
  tile(x,2,z+3.07,9.55,3.75,.14,0x47332d)
  for(let j=-4;j<=4;j++){
   tile(x+j,1.76,z+3.18,.83,2.95,.1,j===0?0x43332a:j%3?0xffcd80:0xffe6a6)
   tile(x+j,1.04,z+3.3,.9,.11,.14,wood)
   if(h>=7)tile(x+j,5.95,z+3.05,.7,1.01,.1,j%3?slate:0xffcd70)
   tile(x+j,3.58,z+3.76,.995,.2,1.41,j%2&&i%2?porcelain:paint).rotation.x=.22
   tile(x+j,3.11,z+4.39,.95,.58,.13,j%2&&i%2?porcelain:paint)
  }
  for(let k of sides){
   tile(x+k*4.81,2,z+3.17,.28,4,.27,0x52332a)
   if(i%2===0)lantern(x+k*3.92,2.23,z+3.91)
   else plant(staticPark,x+k*4,z+3.9)
  }
  for(let j=0;j<3;j++)tile(x,h+.21+j*.33,z,10.65-j*.42,.38,7-j*1.29,slate)
  neon(staticPark,x,4.51,z+3.29,7.7,1.48,[jp+'  '+en],bg,fg)
  if(h>=7)neon(staticPark,x+4,6.47,z+3.59,1.25,4.11,[...jp],bg,fg)
 }
 for(let j=0;j<4;j++){let x=[-51,-41,41,51][j];storefront(x,89,8+j);storefront(x,112,12+j)}
 for(let k of sides){
  for(let x of [40,46,52]){
   const u=k*x
   tile(u,.63,97,2.73,.15,1.48,wood)
   tile(u,.33,97,.31,.68,.31,ink)
   tile(u,2,97,.12,4,.12,ink)
   for(let j=0;j<3;j++)tile(u,3.42+j*.23,97,3.6-j*.93,.25,2.8-j*.68,k<0?0xbd3c31:0x25695e)
   solid(u,97,2.8,1.6)
  }
 }
 for(let j=0;j<4;j++){let x=[-27,-15,15,27][j];storefront(x,89,j);storefront(x,112,j+4)}
 for(let k of sides){
  for(let x of [12,22,31]){
   tile(k*x,2,100,.16,4,.16,ink)
   tile(k*x,4,100,.85,1.04,.85,0xffdc8e)
   tile(k*x,4.65,100,1.1,.26,1.1,slate)
   solid(k*x,100,.2,.2)
  }
  for(let x of [15,26]){
   tile(k*x,.69,97,3.76,.27,1.02,wood)
   tile(k*x,1.11,96.52,3.76,.65,.19,wood)
   for(let l of sides)tile(k*x+l*1.48,.36,97,.21,.61,.88,ink)
   solid(k*x,97,3.76,1)
  }
 }
 }
 town((x,y,z,...a)=>tile(x,y,z+dz,...a),(x,z,...a)=>solid(x,z+dz,...a),
  (g,x,y,z,...a)=>neon(g,x,y,z+dz,...a),
  (a,b,w,c)=>rod([a[0],a[1],a[2]+dz],[b[0],b[1],b[2]+dz],w,c),
  (x,y,z)=>lantern(x,y,z+dz),(g,x,z)=>plant(g,x,z+dz))
}
