// China exclusive pieces share the existing animated garment and cloud rigs.
function chinaGear(body,layer,rig,limbs,n,fx){
 const gold=0xffc13c,pale=0xffe59a,green=0x16aa88,mint=0x96ffe1,red=0xd32d2f,dark=0x402336,white=0xfff4dc
 const mount=n>=12&&n<=14
 const g=group(mount?body:layer,0,0,0)
 const B=(...v)=>box(g,...v),J=(x,y,z,w,h,d,c)=>roundJP(g,x,y,z,w,h,d,c)
 if(mount){g.name='skyCloud';g.userData.china=n;g.position.y=-.15}
 const sides=[-1,1]
 if(n<2){
 B(0,2.13,0,1.25,.28,1,gold,.08);B(0,2.13,.52,1.22,.083,.05,red)
 for(let j=-3;j<=3;j++){
 const h=n?.29+Math.abs(j)*.18:.82-.16*Math.abs(j)
 B(j*.18,2.21+h/2,0,.15,h,.47,j%2?pale:gold).rotation.z=-j*.13
 J(j*.21,2.24+h,.13,.09,.13,.1,n?red:green)
 }
 for(const d of sides){
 for(let j=0;j<5;j++)J(d*(.52+j*.108),2.26+.071*j,.21,.16,.075+j*.02,.12,n&&j%2?red:gold).rotation.z=d*.56
 for(let j=0;j<5;j++)J(d*.596,2.06-j*.113,.41,.055,.07,.055,j%2?gold:red)
 }
 J(0,2.29,.56,.17,.22,.09,n?red:green)
 }else if(n<4){
 for(const d of sides){
 const wing=group(g,d*.25,1.07,-.52)
 for(let j=0;j<9;j++){
 const x=d*(.28+.2*j),y=.36+j*.111
 box(wing,x,y,0,.31,1.52-j*.071,.16,j%3===0?gold:n===2?green:red,.08).rotation.z=-d*(.38+j*.046)
 box(wing,x+d*.28,y+.54,0,.17,.73,.18,n===2?mint:0xff8738).rotation.z=-d*.83
 }
 fx.push(t=>wing.rotation.y=d*(.29+.44*Math.sin(t*3.5)))
 }
 }else if(n<8){
 const c=[gold,red,0x62c7cc,pale][n-4],trim=n===7?dark:n===6?white:gold
 B(0,.92,0,.82,.76,.62,c,.07)
 for(const d of sides){
 const a=rig(limbs[d<0?1:3]);box(a,0,-.22,0,n===6?.52:.36,.61,.52,n===7?dark:c,.082)
 box(a,0,-.48,0,n===6?.53:.38,.09,.54,trim)
 B(.15*d,1.08,.34,.1,.55,.07,n===4?red:trim).rotation.z=d*.63
 if(n===7){J(d*.48,2.29,0,.24,.24,.25,dark);J(d*.24,1.63,.45,.17,.15,.063,dark);J(d*.24,1.66,.51,.05,.05,.033,white)}
 }
 if(n===7){B(0,2.04,0,1.24,.46,1.09,gold,.18);J(0,1.43,.47,.12,.08,.08,dark)}
 for(let j=0;j<5;j++)B(0,.707-j*.136,0,.86+j*[.061,.175,.123,.027][n-4],.16,.7+.052*j,j===4?trim:c)
 B(0,.79,.02,.92,.132,.72,n===4?red:trim)
 for(let j=-2;j<=2;j++)B(j*.15,.45,.45,.1,.1,.07,j%2?trim:green).rotation.z=.785
 if(n===5||n===4)B(0,.88,-.5,1.29,1.52,.15,n===5?red:0xa21b24).rotation.x=.24
 }else if(n===8||n===10||n===11){
 const halo=n===8
 for(let j=0;j<12;j++){
 const u=j*Math.PI/6,r=halo?.76:1.25,x=r*Math.sin(u),z=r*Math.cos(u),y=halo?2.6:1+.69*Math.sin(u*3)
 if(n===11){if(j%2)continue;B(x,y,z,.28,.416,.28,red,.07);for(const d of sides)B(x,y+.21*d,z,.31,.075,.31,gold);B(x,y-.31,z,.04,.21,.04,gold)}
 else{J(x,y,z,.106,halo?.24:.149,.105,j%2?halo?green:mint:halo?gold:white).rotation.z=.49;J(x,y+.2,z,.049,.053,.05,white)}
 }
 fx.push(t=>{g.rotation.y=t*(halo?.7:n===10?1.19:.49);g.position.y=.113*Math.sin(t*2.4)})
 }else if(n===9){
 for(let j=0;j<15;j++){const r=.26-j*.013,m=J(0,.69+.018*j*j/3,-.48-j*.147,r,r,r*1.25,j%3?gold:red)
 fx.push(t=>m.position.x=.049*j*Math.sin(t*3-j*.3))}
 }else if(n===12){
 for(let j=0;j<10;j++)J(1.06*Math.sin(.628*j),0,.69*Math.cos(.628*j),.54,.31,.48,j%3?pale:white)
 J(0,.45,.89,.48,.43,.42,gold);B(0,.36,1.26,.69,.24,.43,gold,.09)
 for(let d of sides){B(.32*d,.85,.79,.13,.57,.15,red).rotation.z=-d*.55;J(d*.21,.56,1.21,.074,.087,.058,dark)}
 fx.push(t=>g.rotation.y=.16*Math.sin(2*t))
 }else if(n===13){
 for(let j=0;j<14;j++){let p=group(g,0,0,0);p.rotation.y=j*Math.PI/7;roundJP(p,0,.04,.86,.35,.18,.79,j%2?mint:green).rotation.x=-.36}
 J(0,0,0,.96,.24,.96,gold);fx.push(t=>g.rotation.y=t*.83)
 }else if(n===14){
 J(0,.08,0,1,.56,1.05,pale);J(0,.37,1,.75,.66,.56,gold)
 for(let d of sides){J(d*.53,.87,1,.26,.26,.23,dark);J(d*.31,.42,1.46,.18,.21,.1,dark);J(d*.31,.46,1.56,.05,.05,.05,white)
 for(let z of [-.6,.6]){let foot=J(.67*d,-.31,z,.29,.32,.32,dark);fx.push(t=>foot.position.y=-.32+.16*d*Math.sign(z)*Math.sin(6*t))}}
 J(0,.2,1.56,.11,.085,.08,dark);fx.push(t=>g.rotation.x=.13*Math.sin(t*4))
 }else if(n===15){
 B(0,2.15,0,.82,.37,.71,white);for(let j=0;j<4;j++)disc(g,0,2.34+j*.15,0,1-j*.2,.18,j%2?mint:0x8b85f2,8)
 for(let j=-2;j<=2;j++)B(j*.265,2.79,0,.2,.76-Math.abs(j)*.16,.22,j%2?white:mint).rotation.z=-j*.23
 }else if(n===16){
 const fan=rig(limbs[3])
 for(let j=-5;j<=5;j++){const f=group(fan,.09,-.53,.43);f.rotation.z=j*.222-.43;box(f,0,.53,0,.18,.65,.06,j%2?mint:green);box(f,0,.39,.04,.032,.9,.04,gold)}
 fx.push(t=>fan.rotation.z=.2*Math.sin(t*4))
 }else if(n===17){
 for(let j=-2;j<=2;j++){const h=1.25+.19*Math.cos(j);disc(g,j*.21,1,-.58,.115,h,gold,8);for(let y of [.55,1,1.43])disc(g,j*.21,y,-.58,.133,.064,green,8)}
 for(let d of sides)B(d*.38,1.71,-.58,.22,.63,.13,green).rotation.z=-d*.72
 }else if(n===18){
 for(let k of [0,2]){let shoe=rig(limbs[k]);box(shoe,0,-.42,.13,.411,.41,.75,red,.08);box(shoe,0,-.59,.15,.425,.11,.78,gold);for(let j=0;j<3;j++)box(shoe,0,-.35+j*.086,.45+j*.07,.34-j*.08,.085,.22,pale).rotation.x=-.55}
 }else{
 for(let j=-4;j<=4;j++){const panel=B(j*.19,.74,-.59,.213,1.79-.043*j*j,.127,Math.abs(j)===4?gold:j%2?0x728eef:0x596ac1)
 fx.push(t=>panel.rotation.x=.21+.126*Math.sin(t*3+j*.62))}
 }
}
function treasureHall(parent,x,z){
 const h=group(parent,x,0,z),B=(...v)=>box(h,...v),J=(...v)=>roundJP(h,...v)
 const gold=0xffb92b,light=0xffe28d,red=0xb41b21,jade=0x087460,stone=0xb5aaa0,inkCN=0x391b23
 B(0,.32,0,10.4,.64,6.5,stone);B(0,2.86,-.5,8.3,4.88,4.7,inkCN)
 for(let j=0;j<4;j++)B(0,.53-j*.135,3.43+j*.43,4.35,.24,.55,stone)
 B(0,.69,2.72,3.34,.08,1.53,red)
 for(const d of [-1,1]){
 B(d*.73,2.39,1.94,1.42,3.55,.16,red)
 for(let j=0;j<3;j++)for(let k=0;k<4;k++)J(d*(.3+.42*j),1.29+.68*k,2.05,.088,.088,.085,gold)
 for(const u of [1.62,4.23]){
 disc(h,u*d,2.92,2.56,.26,4.9,red,12)
 for(let k of [.81,1.14,4.52,4.88])disc(h,u*d,k,2.56,.35,.18,gold,12)
 }
 B(d*2.95,2.61,1.92,2.16,3.49,.33,jade)
 const glass=B(d*2.95,2.57,2.15,1.85,2.88,.17,light)
 glass.material=mats[0xffda85]??=new T.MeshStandardMaterial({color:light,emissive:0xd67a29,emissiveIntensity:.58})
 for(let j=-1;j<=1;j++)B(d*2.95+j*.57,2.57,2.26,.066,2.92,.09,gold)
 for(let k of [1.37,2.58,3.78])B(d*2.95,k,2.27,1.88,.08,.1,jade)
 J(d*4.75,4.11,3.14,.52,.74,.52,0xf13224)
 for(let k of [3.44,4.77])B(d*4.75,k,3.14,.64,.17,.64,gold)
 B(d*4.75,3.1,3.14,.13,.67,.12,red)
 const lion=group(h,d*3.1,0,4.61)
 box(lion,0,.42,0,1.45,.84,1.36,stone);box(lion,0,1.32,0,1.11,1.21,.92,stone,.15)
 for(let j=0;j<10;j++)roundJP(lion,.58*Math.sin(j*.628),2+.57*Math.cos(j*.628),.18,.23,.23,.23,0x89837e)
 box(lion,0,1.98,.52,1.03,.91,.65,stone,.15)
 for(let s of [-1,1])box(lion,.26*s,2.07,.86,.14,.12,.09,inkCN)
 box(lion,0,1.83,.91,.47,.24,.22,gold,.06)
 for(let j=0;j<15;j++){
 const a=4.84-j*.237,y=7.47+.46*Math.sin(j*.48)+j*.067
 J(d*a,y,.85,.31,.29,.36,gold);B(d*a,y+.33,.85,.14,.33,.16,light).rotation.z=d*.5
 }
 J(d*1.53,8.73,1,.59,.43,.48,gold);J(d*1.27,8.8,1.44,.106,.11,.09,inkCN)
 B(d*1.89,9.17,1,.13,.77,.17,gold).rotation.z=-d*.59
 }
 for(let k=0;k<2;k++){
 const y=5.1+1.96*k,w=11.34-k*3.83
 if(k)B(0,6.58,0,5.78,1.74,3.83,jade)
 for(let j=0;j<5;j++)B(0,y+.27*j,0,w-j*.91,.32,7.5-j*1.32-k*.7,j===1?jade:j%2?light:gold)
 for(let d of [-1,1])for(let s of [-1,1])B(d*(w/2-.23),y+.28,3.28*s,1.59,.31,.66,gold).rotation.z=d*.53
 }
 J(0,8.74,1,.57,.57,.57,0x36be92)
 const label=document.createElement('canvas');label.width=768;label.height=128
 const c=label.getContext('2d');c.fillStyle='#491824';c.fillRect(0,0,768,128);c.lineWidth=10;c.strokeStyle='#ffce65';c.strokeRect(6,6,756,116);c.font='bold 72px Georgia';c.textAlign='center';c.fillStyle='#ffe188';c.fillText('CHINA COIN SHOP',384,89,725)
 const tex=new T.CanvasTexture(label);tex.colorSpace=T.SRGBColorSpace
 const plaque=new T.Mesh(new T.BoxGeometry(7.4,1.24,.23),new T.MeshBasicMaterial({map:tex}));plaque.position.set(x,4.42,z+3.26);scene.add(plaque)
 const motes=group(scene,x,0,z+3.6)
 for(let j=0;j<22;j++)box(motes,4.72*Math.sin(j*2.37),j%5,1.1*Math.cos(j),.083,.16,.083,light)
 return (near,t)=>{plaque.visible=near;motes.visible=near&&!reduced;if(motes.visible)motes.children.forEach((m,j)=>{m.position.y=.8+(t*.71+j*.82)%4.41;m.rotation.z=t+j})}
}
