function footwear(body,rig,index,color,fx){
 const i=index<7?[20,8,13,12,15,7,11][index]:index
 const lift=({7:.46,8:.32,9:.36,10:.37,11:.42,12:.22,13:.17,14:.3,19:.23,20:.085})[i]??.14
 body.userData.lift=lift;body.userData.shoe=i
 const bright=[0xf63464,0xff9423,0xffe65a,0x54db91,0x34bafe,0x9f68f6]
 for(let side of [-1,1]){
 const leg=body.children[side===1?2:0];leg.children[1].visible=false
 const g=rig(leg);g.userData.footwear=true;g.position.x=side*.055
 const sole=-.6-lift,w=i===8?.382:i===11?.5:i===15?.53:.44,d=i===15?.95:i===20?.73:.84
 function piece(x,y,z,W,H,D,c,r=.03){return box(g,x,y,z,W,H,D,c,r)}
 function glow(m,c){let mat=m.material.clone();mat.emissive.setHex(c);mat.emissiveIntensity=.9;m.material=mat;fx.push(t=>mat.emissiveIntensity=.8+.4*Math.cos(4*t));return m}
 if(i<=10){
 let heel=i===7?.235:.068,platform=i===7?.24:.075
 piece(0,-.46,-.11,w,.26,.32,color,.09)
 piece(0,sole+(-.48-sole)/2,-.17,heel,-.48-sole,.103,i===9?gold:ink)
 piece(0,sole+.03,-.17,heel+.038,.06,.14,gold)
 piece(0,sole+platform/2,.34,w+.032,platform,.43,i===7?ink:color)
 piece(0,sole+platform+.075,.32,w,.17,.44,color,.08)
 piece(0,(sole+platform-.48)/2,.075,w,.125,.51,color).rotation.x=.56
 piece(0,-.29,-.015,.375,.075,.43,color)
 if(i>=9)for(let j=-1;j<=1;j++)glow(piece(j*.12,sole+.28,.41,.107,.129,.13,i===9?gold:0xbdfbff,0),i===9?0xffc54a:0x9decff).rotation.z=.78
 }else{
 const thick=i===11?.35:i===14?.23:i===19?.09:.105
 let y=sole+thick
 piece(0,sole+thick/2,.13,w,thick,d,i===17?bright[4]:i===18?cream:ink,.05)
 piece(0,y+(-.34-y)/2,.11,w,-.34-y,d-.03,color,.09)
 if([11,12,14,19].includes(i)){
 let h=i===12?.94:i===19?.43:.71
 piece(0,-.46+h/2,0,.382,h,.446,color)
 piece(0,-.46+h,0,.402,.1,.48,i===12?ink:gold)
 }
 if(i===14||i===13)for(let j=0;j<2;j++)glow(piece(0,y+j*.15,.13,w+.024,.055,d+.02,j?0xff49fd:0x46ffff),j?0xff22ef:0x00faff)
 if(i===17)for(let j=0;j<6;j++)piece(0,y+.045+j*.053,.13,w+.02,.055,d+.02,bright[j])
 if(i===15||i===16||i>20){
 piece(0,-.32,.405,w,.355,.39,color,.13)
 for(let k of [-1,1]){
 piece(.103*k,-.31,.607,.065,.086,.05,ink)
 if(i!==15)piece(k*.17,-.146,.39,.145,i===21?.42:.16,.14,i===21?color:ink,.065)
 }
 piece(0,-.425,.65,i===15?.38:.13,.096,.16,i===15?0xff721c:ink)
 if(i===22)for(let k=-1;k<=1;k++)piece(.12*k,-.134,.39,.045,.042,.19,ink)
 }
 if(i===18)for(let j=0;j<5;j++)piece(Math.sin(j*2)*.148,-.39,.11+j*.18-.31,.37,.36,.36,0xf5ffff,.17)
 if(i===19){g.children.forEach(m=>m.position.y+=.14);for(let k of [-1,1])for(let j of [-1,1])piece(k*.18,sole+.108,.12+j*.245,.13,.216,.216,gold,.06)}
 if([13,19,20].includes(i))for(let j=0;j<3;j++)piece(0,-.332,.035+j*.096,.29,.035,.032,i===20?0xaf8856:cream)
 if(i===20)piece(0,-.495,.45,.405,.19,.09,0x2d1714,.05)
 }
 }
}
