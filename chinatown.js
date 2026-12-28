// Yaowarat: raised pavements, painted kerbs and a two-way taxi lane.
tile(136,-.55,25,68,1.1,100,0xab8870);
tile(136,.025,0,68,.06,7.6,0x43464d);
for(let z=-3;z<=3;z++)tile(136,.085,z,3.8,.05,.52,cream);
for(let x=103;x<170;x+=2){
 for(let k of [-1,1]){
 tile(x,.11,k*3.84,2,.21,.35,x%4===1?red:cream);
 tile(x,.074,k*4.48,1.92,.09,.8,0xdbc9ae);
 }
 if(x%4===1)tile(x,.07,0,2,.04,.12,0xffc354)
}
function lantern(x,y,z){
 tile(x,y,z,.78,1,.77,0xe53720,.24);
 for(let k of [-1,1])tile(x,y+k*.5,z,.43,.13,.4,gold);
 tile(x,y-.76,z,.11,.45,.11,gold)
}
// Lettering remains in perspective and scales with the street.
function neon(parent,x,y,z,w,h,lines,bg,fg){
 let cv=document.createElement('canvas');cv.width=Math.ceil(w*70);cv.height=Math.ceil(h*70);
 let ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.strokeStyle=fg;ctx.lineWidth=4;ctx.strokeRect(6,6,W-12,H-12);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ctx.shadowColor=fg;ctx.shadowBlur=5;
 lines.forEach((line,i)=>{ctx.font='bold '+Math.min(H/lines.length*.77,W*.75)+'px "Leelawadee UI","Microsoft JhengHei",sans-serif';ctx.fillText(line,W/2,H*(i+.54)/lines.length,W*.92)});
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));
 m.position.set(x,y,z);m.rotation.x=-.38;parent.add(m);return m
}
const shops=[
 ['น้ำชา','茶莊','茶葉行','#096353','#faffbb'],
 ['ห้างทอง','金行','金銀樓','#a41217','#ffe269'],
 ['ร้านยา','藥房','中藥行','#15504f','#83ffe4'],
 ['Wacoal','華歌爾內衣專賣店','華歌爾','#9b254e','#fff1ee'],
 ['ติ่มซำ','點心','大酒樓','#b62316','#ffebb0'],
 ['ก๋วยจั๊บ','粿汁','老字號','#163661','#ffe698'],
 ['กาแฟ','咖啡','咖啡店','#7b1717','#ffe994']
];
for(let [i,[thai,han,vertical,bg,fg]] of shops.entries()){
 let x=109+i*9,h=[10,14,11,12,14,10,13][i],c=[0x9e483d,0x266960,0xb77c47,0xa45068][i%4];
 tile(x,h/2,-17,8.94,h,8,[0xdec7a5,0xc88b69,0x95afa3,0xe7cdb8][i%4]);solid(x,-16,9,10);
 for(let y=6.4;y<h-.6;y+=3.25){
  for(let j of [-2.7,0,2.7]){
   tile(x+j,y,-12.91,2.18,2.4,.22,0x443836);
   tile(x+j,y,-12.75,1.9,2,.1,(i+j)>3?0xffca74:0x476068);
   tile(x+j,y,-12.61,.11,2.2,.15,cream);
   if(j&&i%2===0)for(let k of [-1,1])tile(x+j+k*.95,y,-12.57,.43,2.22,.22,c)
  }
  tile(x,y-1.19,-12.48,9,.22,1.5,cream);
  for(let j=-4;j<=4;j++)tile(x+j,y-.7,-11.8,.08,.96,.1,ink);
  tile(x,y-.24,-11.8,8.6,.09,.1,ink)
 }
 tile(x,h,-17,9.05,.38,8.6,cream);
 for(let j of [-3,-1,1,3]){
 tile(x+j,2,-12.85,1.91,3.9,.43,j===1?ink:0xffb351);
 tile(x+j,3.76,-11.4,2.04,.25,2.7,j===1||j===-3?c:cream).rotation.x=.26;
 for(let k=0;k<3;k++)tile(x+j,.65+k*.62,-12.52,1.89,.12,.3,wood)
 }
 for(let k of [-4,4])tile(x+k,2,-10.32,.36,4,.41,cream);
 neon(scene,x,4.88,-10.2,8.45,1.93,[thai+'  '+han],bg,fg);
 let u=x-3.16,v=8.8+(i%3)*.66;
 tile(u,v,-10.56,1.65,6,.42,c);
 neon(scene,u,v,-9.26,1.7,6,[...vertical],bg,fg);
 for(let k of [-3,3])lantern(x+k,3,-9.7)
}
for(let x of [106,125,147,167]){
 tile(x,3.4,-6,.23,6.8,.25,ink);
 tile(x,6.75,-5,.22,.17,2.3,ink);tile(x,6.65,-4,.78,.2,.69,0xffda8c);
 if(x<167)for(let k of [0,.3,.51])for(let j=0;j<8;j++){
 let p=t=>V(x+t*(x===125?22:20),6+k-.75*Math.sin(t*Math.PI),-6);
 beam(staticPark,p(j/8),p((j+1)/8),.055,ink)
 }
}
// Street food carts, glass displays and red plastic stools.
for(let [i,x] of [113,129,145,161].entries()){
 let z=-6.5;
 solid(x,z,3.8,1.6);
 tile(x,.84,z,3.8,1.23,1.52,0xa8acaa);
 for(let k of [-1,1]){
  tile(x+k*1.37,.42,z+.73,.83,.83,.24,ink,.32);
  tile(x+k*1.37,.42,z+.88,.46,.46,.08,cream,.17);
  tile(x+k*1.74,2,z,.09,2.8,.09,ink);
 }
 tile(x,3.26,z,4.23,.2,2,i%2?0x168780:0xb13223);
 tile(x,3.1,z+.85,3.25,.13,.12,0xffeda9);
 for(let j=-2;j<=2;j++){
  tile(x+j*.61,1.61,z,.53,.36,.74,cream,.12);
  tile(x+j*.61,1.84,z,.42,.18,.5,j%2?gold:red,.08)
 }
 neon(scene,x,1.02,z+.82,3.52,.9,[[ 'ข้าวมันไก่','หมูปิ้ง','ผัดไทย','บัวลอย'][i]],'#8d1e20','#fff5b5')
}
for(let x of [115,157])for(let z of [12,19]){
 tile(x,1,z,3,.25,2,0xc1c3bb);tile(x,.5,z,.22,1,.22,ink);
 for(let k of [-1,1]){
 tile(x+k*2,.44,z,.88,.84,.85,0xc53028);
 tile(x+k*.7,1.23,z,.65,.24,.62,cream,.1)
 }
 solid(x,z,4.8,2)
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
neon(scene,136,5.15,20,10,2,['เยาวราช  •  耀華力路'],'#942320','#ffdb83');
for(let x=108;x<=164;x+=4){
 beam(staticPark,V(x,5.7+Math.cos(x*.21),24),V(x+4,5.7+Math.cos((x+4)*.21),24),.065,ink)
}
for(let x=108;x<=164;x+=4)lantern(x,5+Math.cos(x*.21),24);
// Shared clock and seeded junction choices keep each cab on the same street on every device.
const taxiRoutes=new Map()
function taxiPath(lap,car){
 const key=lap+':'+car
 if(taxiRoutes.has(key))return taxiRoutes.get(key)
 let seed=(Math.imul(lap,2654435761)^Math.imul(car+1,2246822519))>>>0
 function choose(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>.5*4294967296}
 const east=choose(),west=choose(),turn=choose()?-335:-283
 const points=[[150,1.65],[136,1.65],
 ...(east?[[68,0],[68,31.5]]:[[136,31.5]]),
 [0,31.5],[-68,31.5],
 ...(west?[[-68,0],[-135.75,0],[-135.75,31.5]]:[]),
 [-138,31.5],[-149,25.5],[-170,25.5],[-184,26.9],[turn,26.9],
 [turn-2.2,25.4],[turn,23.75],[-184,23.75],[-170,25.5],[-149,25.5],[-138,31.5],
 ...(!west?[[-135.75,31.5],[-135.75,0],[-68,0],[-68,31.5]]:[]),
 [0,31.5],...(!east?[[68,31.5],[68,0],[127,0]]:[[136,31.5]]),
 [136,-1.65],[162,-1.65],[164,0],[162,1.65],[150,1.65]]
 // Cut only the corners, retaining straight approaches to the narrow bridges.
 const path=new T.CurvePath(),v=p=>V(p[0],0,p[1])
 let last=v(points[0])
 for(let j=1;j<points.length-1;j++){
  const a=v(points[j-1]),p=v(points[j]),b=v(points[j+1])
  const r=Math.min(3.1,p.distanceTo(a)*.42,p.distanceTo(b)*.42)
  const start=p.clone().lerp(a,r/p.distanceTo(a)),end=p.clone().lerp(b,r/p.distanceTo(b))
  path.add(new T.LineCurve3(last,start));path.add(new T.QuadraticBezierCurve3(start,p,end));last=end
 }
 path.add(new T.LineCurve3(last,v(points.at(-1))))
 path.getLength()
 if(taxiRoutes.size>8)taxiRoutes.delete(taxiRoutes.keys().next().value)
 taxiRoutes.set(key,path);return path
}
function driveTaxi(cab,t,i){
 const phase=t/174+i/3,lap=Math.floor(phase),f=phase-lap,road=taxiPath(lap,i)
 const p=road.getPoint(f),q=road.getPoint(Math.min(.99999999,f+.00042))
 const ang=Math.atan2(p.z-q.z,q.x-p.x),dx=Math.cos(ang)*2,dz=-Math.sin(ang)*2
 if(p.x>-135&&p.x<99&&p.z>30)p.z+=1.24*Math.cos(ang)*Math.min(1,(p.x+135)/6,(99-p.x)/6,(p.z-30)/1.5)
 const front=deckY(p.x+dx,p.z+dz),rear=deckY(p.x-dx,p.z-dz)
 cab.position.set(p.x,Math.max(deckY(p.x,p.z),(front+rear)*.5)+.055,p.z)
 cab.rotation.set(0,ang,Math.atan2(front-rear,4),'YXZ')
}
// Three-wheeled Bangkok taxis. Cut away the near roof edge while occupied.
const chrome=0xdce7e4,blue=0x1457ad;
for(let i=0;i<3;i++){
 const cab=group(scene,0,0,0),roof=group(cab,0,0,0),c=[blue,0x167658,0xbd3138][i];
 const part=(...p)=>box(cab,...p),bar=(a,b,w=.09,col=chrome)=>beam(cab,V(...a),V(...b),w,col);
 function round(x,y,z,r,d,col){
 let m=new T.Mesh(new T.CylinderGeometry(r,r,d,16),mats[col]??=new T.MeshStandardMaterial({color:col}));
 m.rotation.x=Math.PI/2;m.position.set(x,y,z);cab.add(m);return m
 }
 for(let [x,z] of [[-1.65,-1.07],[-1.65,1.07],[2.47,0]]){
  round(x,.58,z,.59,.45,0x191c27);round(x,.58,z+.24,.35,.04,chrome);round(x,.58,z+.27,.19,.06,c);
  for(let j=0;j<7;j++){let a=.1+j*.48;part(x+.68*Math.cos(a),.58+.68*Math.sin(a),z,.36,.1,.62,c).rotation.z=a-Math.PI/2}
 }
 part(-.53,.67,0,4.19,.2,2.36,chrome);
 part(-1.56,1.11,0,2.24,.76,2.55,c,.15);
 for(let k of [-1,1]){
  for(let j=0;j<3;j++)part(-1.57,1.16+.13*j,k*1.29,2.1,.104,.07,[red,cream,gold][j]);
  bar([-2.6,.75,k*1.22],[-2.6,3.55,k*1.18]);
  bar([1.96,1.65,k*.85],[1.38,3.5,k*1.12],.13);
  bar([-2.58,1.67,k*1.22],[-.52,1.67,k*1.22]);
  bar([-.52,1.67,k*1.22],[-.52,.7,k*1.22]);
  part(-2.62,1.19,k*1.06,.2,.38,.25,0xff4325)
 }
 part(-2.39,1.89,0,.42,1.17,2.28,0xbe312d,.16);
 part(-1.64,1.48,0,1.6,.24,2.22,0xf4bd37);
 part(.48,1.12,0,1.01,.91,1.1,ink);part(.48,1.64,0,1.18,.21,1.23,0xae3930);
 part(1.77,1.58,0,.97,1.24,1.86,c,.22).rotation.z=.26;
 part(2.24,1.78,0,.26,.31,1.78,gold);
 for(let k of [-1,1])part(2.34,1.75,k*.67,.23,.34,.38,0xfff5bf,.11);
 round(2.02,1.77,.97,.25,.08,0xffed94);
 bar([2.47,.55,.25],[1.58,2.28,.25],.13);
 bar([1.62,2.22,-.74],[1.62,2.22,.74],.12,ink);
 for(let k of [-1,1])bar([1.68,2,k*.78],[1.94,2.55,k*1.18]);
 round(1.94,2.58,1.18,.17,.1,chrome);
 for(let j=-3;j<=3;j++){
  let y=3.95-.05*j*j;
  box(roof,-.58,y,j*.37-.37,4.49,.18,.44,0x183770,.08);
  part(1.68,y,j*.37-.37,.09,.2,.43,gold);
 }
 for(let j=0;j<3;j++)box(roof,-.58,3.42+j*.097,.93,4.56,.097,.1,[red,cream,gold][j]);
 part(.84,4.21,-.12,1.12,.47,.55,0xffc02e);
 neon(cab,.84,4.22,.18,1.13,.47,['TAXI'],'#ffca32','#27190d');
 ticks.push(t=>{
 driveTaxi(cab,t,i);
 roof.scale.z=stations.some(s=>s.ride?.g?.parent===cab&&s.owner?.action==="tuk")?.48:1;
 roof.position.z=(cab.rotation.y>1.57||cab.rotation.y< -1.57?1:-1)*(1-roof.scale.z)*1.65;
 });
 passenger('tuk',group(cab,-1.48,1.59,.42),115+i*20,5,.04)
}
sign('Tuk-tuk',136,4);

