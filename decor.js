// Material details and lighting are independent of the walkable floor grid.
function parquet(){
 const c=document.createElement('canvas');c.width=2048;c.height=1536;
 const g=c.getContext('2d');g.fillStyle='#957153';g.fillRect(0,0,c.width,c.height);
 let seed=99;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 g.translate(1024,768);g.rotate(Math.PI/4);
 function board(x,y,vertical){
 g.save();g.translate(x,y);if(vertical)g.rotate(Math.PI/2);
 g.fillStyle=['#cb9f76','#c89c73','#d1aa82','#cfa47c','#c19770','#d2a67d'][Math.floor(rnd()*6)];g.fillRect(0,0,95.4,23.4);
 for(let i=0;i<6;i++){g.fillStyle='rgba(98,61,31,.07)';g.fillRect(rnd()*35,rnd()*23,35+rnd()*26,.8)}g.restore()}
 for(let i=-72;i<72;i++)for(let j=-20;j<=20;j++){
 let x=i*24+j*96,y=i*24-j*96;board(x,y,false);board(x+120,y-72,true)}
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 let m=new T.Mesh(new T.PlaneGeometry(68,56),new T.MeshStandardMaterial({map:tex,roughness:.92}));m.rotation.x=-Math.PI/2;m.position.z=4;m.position.y=.03;scene.add(m)
}
parquet();
function clearBox(x,y,z,w,h,d,c,opacity){const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c,transparent:true,opacity,depthWrite:false}));m.position.set(x,y,z);scene.add(m);return m}
for(let x of [14,19]){let z=x===14?-15:0,d=x===14?11:7;clearBox(x,2,z,.11,2.52,d,0xc6e7e8,.32);B(x,3.24,z,.13,.13,d,ink);for(let k of [-.5,0,.5])B(x,2,z+d*k,.12,2.52,.1,ink)}
for(let x of [18,23,28])B(x,1.9,-8,.11,2.25,.12,ink);
B(23,3,-8,10,.12,.1,ink);clearBox(23,2,-8,10,2,.12,0xc8e5e7,.24);
for(let x of [-27.6,-18,-12.8,14.8,27.5])for(let z of [10,17]){
 if(Math.abs(x)<16&&z===10)continue;
 B(x,.61,z,1.25,1.2,1.25,0x8b5940,.23);solid(x,z,1.45,1.45);
 for(let i=-3;i<=3;i++)B(x+.25*i,1.9+.66*Math.cos(i*.6),z+.32*Math.sin(i),.48,1.8,.46,[0x476544,0x688458,0x385638][(i+3)%3],.2).rotation.z=-i*.34
}
for(let x of [-11,9]){
 B(x,1.45,-20,5.7,2.9,.7,0x583526);solid(x,-20,5.7,.7);
 for(let j=0;j<3;j++){B(x,j*.87+.24,-19.55,5.7,.13,.68,wood);for(let k=0;k<16;k++)if(k%6!==0)B(x-2.4+k*.32,.62+j*.87,-19.5,.27,.56+.16*Math.sin(k+j),.4,[cream,wine,greenery,0x936d4c][(k+j)%4])}}
for(let x of [8,14]){B(x,.52,5,1.8,.96,1.7,wine,.19);B(x,1,4.38,1.8,1.45,.46,wine,.19);solid(x,5,1.8,1.8)}
B(0,1.35,14,7.7,2.65,.4,0x664531);solid(0,14,7.7,.4);
for(let i=-18;i<=18;i++)B(i*.2,1.35,14.23,.11,2.64,.09,0x966b4c);
B(0,.69,17,8.2,1.3,2.42,0xe4d8bf,.11);
const mark=add(world,'span','ODD.','mark');place(mark,0,1.9,14.4);
for(let x of [-1,1]){B(x*.38,1.33,17,.02,.05,2.32,0xb7a08c)}
for(let k=0;k<5;k++)B(-25+k*.43,1.34,-18.5,.37,.25,.35,0xbd7640,.12);
// A sleeping cat on the lounge cushion.
B(-23,1.35,11,1.16,.66,.81,0xce813d,.24);B(-22.38,1.51,11,.69,.59,.59,0xe6a361,.16);
for(let s of [-1,1]){B(-22.38+s*.22,1.85,11,.17,.22,.2,0xd88944);B(-22.38+s*.14,1.54,11.31,.12,.03,.02,ink)}
const localMinute=()=>{let date=new Date(Date.now()+7*3600000);return date.getUTCHours()*60+date.getUTCMinutes()};
const panes=[];
for(let x=-27.5;x<30;x+=5){let beam=clearBox(x, .087,-15.5,4.6,.008,11,0xffdfaa,.19);beam.geometry.applyMatrix4(new T.Matrix4().makeShear(0,0,0,0,.29,0));panes.push(beam);
for(let k of [-2,0,2])clearBox(x+k,.094,-15.5,.075,.008,11,0x563e2c,.16).geometry.applyMatrix4(new T.Matrix4().makeShear(0,0,0,0,.29,0))}
function light(){
 let m=localMinute(),j=m<360||m>=1320?4:m<660?0:m<960?1:m<1110?2:3;
 j=window.vLight??j;
 const skyLight=scene.children.find(o=>o.isHemisphereLight)
 if(skyLight){skyLight.intensity=[2.1,2.28,2.03,1.94,1.66][j];skyLight.color.setHex([0xfff4dd,0xfffaf3,0xfff1ed,0xffebf1,0xcbdafa][j])}sun.color.set([0xffe4be,0xfff4df,0xffba81,0xffc589,0xb9caff][j]);sun.intensity=[1.87,1.95,2.1,1.33,1.03][j];
 mats[night?0x34394a:hour>16?0xf2bc94:0xb7d9dc].color.set([0xe0d9c9,0xb1d7df,0xf2af79,0x424052,0x19243e][j]);
 panes.forEach(b=>b.material.opacity=[.22,.15,.29,.025,0][j])
}
light();setInterval(light,60000);
const train=group(scene,-36,1.65,-21.05);
for(let j=0;j<3;j++){let x=j*4.7;box(train,x,0,0,4.55,1,.4,cream,.12);box(train,x,-.28,.22,4.48,.14,.06,wine);for(let k=-2;k<=2;k++)box(train,x+k*.81,.15,.23,.64,.41,.08,0x263540)}
let elapsed=0;const steam=Array.from({length:4},()=>clearBox(-23,2,-18,.14,.18,.14,0xffffff,.55));
function ambient(dt){elapsed+=dt;train.position.x=-39+(elapsed%42)*3.8;train.visible=train.position.x<35;steam.forEach((v,i)=>{let t=(elapsed*.55+i/4)%1;v.position.set(-23+.17*Math.sin(t*7),1.57+t*1.38,-17.6);v.material.opacity=.64*(1-t)})}
