// Delivery equipment uses the same detachable garment nodes as the wardrobe.
function deliveryRig(root,limbs,rig,fx,it){
 const i=Number(it.id.slice(3)),j=i%10,c=parseInt(it.color.slice(1),16),cream=0xffefd9,gold=0xffcc43,ink=0x262034,pink=0xff75aa,red=0xe73546,mint=0x29c499,blue=0x4ce4ff
 const colors=[red,0xff914a,gold,mint,blue,0x7979ed,pink],ds=[-1,1],tau=2*Math.PI
 const g=group(root,0,0,0),b=(...p)=>box(g,...p),o=(...p)=>roundJP(g,...p),sin=Math.sin,cos=Math.cos
 function circle(x,y,z,r,n,fn){for(let k=0;k<n;k++){const a=tau*k/n;fn(x+r*sin(a),y+r*cos(a),z,k,a)}}
 function flower(x,y,z,r){circle(x,y,z,r,6,(x,y,z,k)=>o(x,y,z,r*.68,r*.68,.08,k%2?pink:c));o(x,y,z+.07,r*.83,r*.83,.08,gold)}
 function star(x,y,z,r,col){for(let k=0;k<4;k++)b(x,y,z,r*.35,r*2,.12,col).rotation.z=k*Math.PI/4}
 if(i<10){
  g.position.y=2.19;b(0,0,0,1.25,.14,1,c)
  if(j<2)for(let d of ds){const h=j?.46:.81;o(d*.44,h*.8,0,.24,h,.18,c).rotation.z=-d*.31;o(d*.44,h*.8,.14,.12,h*.77,.09,pink).rotation.z=-d*.31}
  if(j===2){o(0,.5,0,.56,.65,.54,c);for(let k=-2;k<=2;k++)b(.11*k,1.19,0,.17,.66,.23,mint).rotation.z=-k*.41;for(let k=-1;k<=1;k++)b(k*.25,.5,.53,.12,.12,.09,cream).rotation.z=.77}
  if(j===3)for(let k=-1;k<=1;k++)flower(k*.51,.29-.12*Math.abs(k),.32,.24)
  if(j===4){o(0,.5,0,.83,.21,.76,ink);o(0,.74,0,.44,.38,.43,c);circle(0,0,0,.72,8,(x,y,z,k)=>o(x,.54,y,.11,.11,.11,colors[k%7]));fx.push(t=>g.rotation.y=t*2)}
  if(j===5){for(let k=0;k<3;k++)b(0,.17+k*.26,0,1.1-k*.24,.26,.93-k*.21,k%2?c:cream);b(0,.94,0,.11,.36,.11,c);o(0,1.2,0,.1,.17,.1,gold)}
  if(j===6){b(0,.43,0,.75,.87,.68,c);b(0,.92,0,.9,.11,.81,cream);b(.16,1.12,0,.1,.57,.13,pink).rotation.z=-.32;for(let k=0;k<6;k++)o((k%3-1)*.23,.19+.17*(k%2),.35,.1,.1,.09,ink)}
  if(j===7||j===8)for(let d of ds){for(let k=0;k<4;k++){b(d*(.41+k*.18),.2+k*(j===7?.24:.08),0,.24,.32,.21,k%2&&j===8?ink:c);if(j===7)b(d*(.41+k*.18),.44+k*.24,0,.09,.46,.11,c)}if(j===8)o(d*1.03,.37,0,.2,.2,.2,gold)}
  if(j===9){for(let k=-2;k<=2;k++)o(k*.31,.58-.07*Math.abs(k),0,.4,.45,.42,cream);for(let k=-2;k<=2;k++)b(k*.36,.1,.4,.07,.25,.07,blue)}
 }else if(i<20){
  for(let d of ds){
   const wing=group(g,.23*d,1.16,-.34)
   fx.push(t=>wing.rotation.y=d*(.28+.42*sin(t*(2+j*.28))))
   for(let k=0;k<6;k++){
    const length=[1.45,1.77,1.42,1.57,1.28,1.17,1.68,1.86,1.5,1.28][j]*(1-.082*k)
    let h=group(wing,0,.12,0);h.rotation.z=-d*(.49+k*(j===9?.46:.34))
    let color=j===7?colors[k]:k%2?[gold,cream,ink,mint,ink,cream,ink,blue,cream,pink][j]:c
    if([2,5,8].includes(j))roundJP(h,0,length*.68,0,j===2?.45:.31,length*.71,.12,color)
    else box(h,0,length*.64,0,j===4?.3:.22,length*1.27,.17,color)
    if([1,2,3,4,6,8,9].includes(j))box(h,0,length*1.17,.1,.17,.21,.17,j===6?red:gold).rotation.z=.77
   }
  }
 }else if(i<30){
  g.position.set(0,1,-.63)
  if(j===0){for(let d of ds){b(d*.59,.3,0,.54,1.48,.64,cream);o(d*.59,1.1,0,.27,.37,.31,c);let flame=o(d*.59,-.62,0,.22,.44,.24,gold);fx.push(t=>flame.scale.y=.4+.16*sin(t*13))}}
  if(j===1||j===7){for(let k=-5;k<=5;k++){let a=k*.31,h=group(g,0,0,0);h.rotation.z=a;box(h,0,.91,0,.14,1.83,.13,gold);roundJP(h,0,1.45,0,.3,.64,.13,j===7?(k%2?cream:c):mint);roundJP(h,0,1.73,.14,.17,.24,.1,j===7?red:blue)}}
  if(j===2)for(let d of ds){b(d*.87,.36,0,.09,2.45,.1,gold);b(d*1.24,.87,0,.76,1.24,.1,c);o(d*1.24,.88,.09,.28,.28,.06,cream)}
  if(j===3){o(0,.27,0,1.02,1,.63,c);for(let k=-2;k<=2;k++){b(k*.26,1.26,0,.22,.59,.3,mint).rotation.z=-k*.52;o(k*.41,.3,.33,.07,.1,.09,gold)}}
  if(j===4||j===6){b(0,.21,0,1.97,1.58,.79,c);for(let d of ds){if(j===4)b(d*.65,.21,0,.16,1.69,.91,gold);else for(let z of [-.41,.41]){o(d*.6,.13,z,.35,.35,.09,ink);o(d*.6,.13,z*1.2,.16,.16,.09,blue)}}b(0,1.1,0,1.31,.16,.23,j===4?gold:ink)}
  if(j===5){b(0,.76,0,.21,1.71,.21,c);for(let d of ds)circle(d*.51,1.78,0,.48,12,(x,y,z)=>o(x,y,z,.15,.15,.16,c));fx.push(t=>g.rotation.y=t*2)}
  if(j===8){circle(0,.45,0,1.52,12,(x,y,z,k,a)=>{b(x,y,z,.39,.29,.27,colors[k%7]);b(x/2,(y+.45)/2,z,.06,1.51,.08,gold).rotation.z=-a});fx.push(t=>g.rotation.z=t*.55)}
  if(j===9){circle(0,.66,0,1.05,14,(x,y,z,k,a)=>o(x,y,z,.29,.59,.15,c).rotation.z=-a);o(0,.66,0,.84,.84,.23,wood)}
 }else if(i<40){
  g.position.y=1.31
  for(let k=0;k<9;k++){
   const a=k*tau/9,h=group(g,1.38*sin(a),.68,1.38*cos(a))
   if(j===0){for(let d of ds)roundJP(h,d*.08,0,0,.12,.11,.1,c);box(h,0,-.1,0,.17,.17,.12,c).rotation.z=.78}
   else if(j===1||j===9){roundJP(h,0,0,0,.22,.22,.22,k%2?cream:c);if(j===1)box(h,0,0,0,.68,.05,.54,gold).rotation.z=.32;else roundJP(h,.08,.07,.08,.18,.18,.18,ink)}
   else if(j===3){for(let l=0;l<5;l++)roundJP(h,.12*sin(l*tau/5),.12*cos(l*tau/5),0,.09,.08,.09,c)}
   else if(j===5){roundJP(h,0,0,0,.32,.17,.19,c);box(h,0,-.25,0,.1,.35,.09,gold).rotation.z=.45}
   else if(j===6||j===7)roundJP(h,0,0,0,j===6?.29:.12,j===6?.29:.14,.12,k%2?gold:c)
   else box(h,0,0,0,.19,j===4?.32+k%3*.19:.23,.19,j===8?colors[k%7]:c).rotation.z=j===4?0:.75
   fx.push(t=>{h.position.y=j===3?2-(t*.86+k*.39)%3:j===8?k*.29-1: j===5?1.66+.11*sin(t*4+k):j===6?1.35:.81+.57*sin(t*2+k)})
  }
  fx.push(t=>g.rotation.y=t*(.53+j*.083))
  if(j===4)for(let d of ds)b(d*.62,.43,0,.27,.52,.46,c)
 }else{
  const h=rig(limbs[3]);h.add(g);g.position.set(.56,-.36,.44)
  b(0,.27,0,.11,1.66,.12,j===4?wood:gold)
  if(j===0){circle(0,1.46,0,.44,15,(x,y,z)=>o(x,y,z,.105,.105,.105,c));for(let k=0;k<3;k++){let p=o(.12*k,1.77,0,.14,.14,.14,pink);fx.push(t=>p.position.y=1.75+(t+k*.47)%1.44)}}
  if(j===1){o(0,1.43,0,.52,.52,.19,c);circle(0,1.43,.2,.33,6,(x,y,z)=>o(x,y,z,.1,.1,.06,cream))}
  if(j===2){b(0,1.08,0,.84,.14,.14,c);for(let k=-1;k<=1;k++)b(k*.38,1.42,0,.13,.83-.15*Math.abs(k),.12,c)}
  if(j===3){o(0,1.27,0,.5,.61,.49,c);for(let d of ds)b(0,1.27+d*.54,0,.71,.16,.71,gold);b(0,.6,0,.19,.35,.21,gold)}
  if(j===4){b(0,1.25,0,.75,.43,.28,chromeColor);b(0,1.68,0,.79,.52,.28,cream);b(0,1.94,0,.8,.21,.3,c)}
  if(j===5){b(0,1.42,0,1.41,.79,.71,c);for(let d of ds)b(d*.66,1.42,0,.21,.92,.82,gold)}
  if(j===6){o(0,1.84,0,1.05,.5,1.05,cream);for(let d of ds){o(d*.59,2.22,0,.26,.26,.24,ink);o(d*.33,1.98,.86,.18,.2,.1,ink)}}
  if(j===7){b(0,.6,0,.24,1,.2,ink);o(0,1.39,0,.39,.47,.41,c);b(0,1.12,0,.72,.08,.74,ink)}
  if(j===8)star(0,1.41,0,.66,c)
  if(j===9){b(0,1.35,0,.71,1,.41,c);b(0,.91,0,.72,.15,.42,mint);for(let k=-1;k<=1;k++)b(k*.21,1.55-.22*Math.abs(k),.23,.08,.13,.06,ink)}
 }
}

function parcelFashion(body,layer,rig,limbs,fx,it){
 const k=it.edition,c=parseInt(it.color.slice(1),16),trim=[0xffc1df,0xffda76,0xafffea,0xffe072][k],white=0xfff4dd
 const b=(...p)=>box(layer,...p),both=[-1,1]
 function jewel(g,x,y,z,r){
  if(k===0)for(let j=0;j<5;j++)roundJP(g,x+Math.sin(1.257*j)*r,y+Math.cos(1.257*j)*r,z,r*.65,r*.65,.045,trim)
  else for(let j=0;j<k+1;j++)box(g,x,y,z,r*.54,r*2.8,.056,trim).rotation.z=Math.PI*j/(k+1)
  roundJP(g,x,y,z+.04,r*.54,r*.54,.05,white)
 }
 if(it.slot==='hair'){
  salonHair(layer,[3,1,5,2][k],c,fx)
  for(const d of both){
   jewel(layer,.47*d,2.03,.36,.14)
   if(k===3||k===0)b(.62*d,1.61,.32,.095,.71,.07,trim).rotation.z=d*.21
   if(k===1)for(let j=0;j<4;j++)roundJP(layer,d*(.08+.1*j),2.22-.02*j,.23,.068,.072,.07,white)
  }
  return
 }
 if(it.slot==='shoes'){
  cuteWear(body,layer,rig,limbs,2,[1,9,6,7][k],c,fx)
  for(let d of both)jewel(rig(limbs[d<0?0:2]),0,-.41,.49,.091)
  return
 }
 const suit=it.slot==='suit'
 if(it.slot==='bottom'||suit){
  for(let d of both){
   const leg=rig(limbs[d<0?0:2])
   box(leg,0,-.21,0,.352,.525,.425,c)
   box(leg,0,-.415,0,k===1?.51:.37,k===1?.22:.083,k===1?.54:.44,trim)
   if(k===2)box(leg,d*.14,-.17,.11,.21,.22,.26,trim)
   if(k===3)for(let j=0;j<2;j++)box(leg,d*.16,-.2,.18-j*.16,.06,.44,.07,white)
   if(!k)jewel(leg,0,-.23,.24,.08)
  }
  b(0,.63,0,.77,.1,.54,trim)
  if(!suit)return
 }
 b(0,.92,0,.78,.69,.57,c,.085)
 b(0,.639,0,.805,.092,.59,trim)
 for(let d of both){
  const arm=rig(limbs[d<0?1:3])
  box(arm,0,-.16,0,.28,.49,.402,k===3?white:c)
  box(arm,0,-.36,0,.3,.09,.413,trim)
  b(d*.16,1.11,.303,.087,.42,.06,trim).rotation.z=-d*(k===1?.96:.54)
 }
 jewel(layer,0,.91,.346,.105)
 if(k===2)b(0,1.19,-.29,.98,.46,.6,trim,.17)
 if(!suit)return
 for(const d of both){
  if(k===0||k===3){
   const wing=group(layer,d*.28,1,-.4)
   for(let j=0;j<5;j++)box(wing,d*(.31+j*.19),.05+j*.11,0,.27,1.05-j*.078,.16,j%2?trim:c,.08).rotation.z=d*(k===3?-.79:.6)
   fx.push(t=>wing.rotation.y=d*.48*Math.sin(t*4))
  }else if(k===1){
   b(d*.45,1.24,0,.4,.22,.56,trim,.08)
   b(d*.28,.84,-.42,.58,1.39,.14,c).rotation.z=d*.19
  }else{
   b(d*.57,1.8,0,.29,.64,.68,c,.12)
   b(d*.57,1.87,.34,.22,.24,.08,trim)
   b(d*.4,.86,-.45,.35,.82,.36,trim)
  }
 }
 b(0,2.21,0,1.17,.21,1.02,c)
 for(let j=-2;j<=2;j++)b(.215*j,2.37,.39,.13,.46-.11*Math.abs(j),.13,trim)
 jewel(layer,0,2.28,.53,.13)
}
