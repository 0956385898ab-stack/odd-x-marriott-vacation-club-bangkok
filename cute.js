// Ten coordinated themes. All parts attach to the standard dress rig.
function cuteWear(body,layer,rig,limbs,shop,i,c,fx){
 const white=0xfff7e6,black=0x292035,pink=0xff7398,blue=0x6beaff,yellow=0xffd452
 const trim=[0xb52961,0x78432c,0xffbeda,0xf5ff95,0xfa7622,0x81332b,black,0x90513b,0x74dcff,0xff95d6][i]
 const sides=[-1,1],b=(...a)=>box(layer,...a)
 function bow(p,x,y,z,w,col){
 for(const d of sides)box(p,x+d*w*.28,y,z,w*.54,w*.45,.09,col,.05).rotation.z=d*.28
 box(p,x,y,z+.05,w*.26,w*.26,.09,yellow)
 }
 function ears(p,x,y,z,k){
 const h=[.68,.36,.42,.29,.24,.57,.4,.71,.22,.41][i]*k
 for(let d of sides){
 const col=i===6||i===7?trim:c
 const a=x+d*.365*k,u=y+(i===7?-.28:.28)*h
 box(p,a,u,z,.31*k,h,.27*k,col,.13*k).rotation.z=d*(i===7?.2:-.23)
 if(i===3){box(p,a,u,z+.115*k,.24*k,.24*k,.08*k,white,.04);box(p,a,u,z+.17*k,.105*k,.13*k,.04*k,black)}
 else if(i!==6&&i!==7)box(p,a,u,z+.135*k,.12*k,h*.65,.04*k,i===4?yellow:pink).rotation.z=-d*.23
 if([2,5,9].includes(i))box(p,a+d*.06*k,u+h*.45,z,.19*k,.19*k,.2*k,col).rotation.z=.78
 }
 if(i===9)for(let j=0;j<4;j++)box(p,x,y+k*(.12+j*.13),z+.12*k,(.27-j*.052)*k,.16*k,.23*k,j%2?yellow:blue)
 }
 function buddy(p,x,y,z,k){
 box(p,x,y,z,k,.76*k,.52*k,c,.19*k)
 ears(p,x,y+.29*k,z,k)
 for(let d of sides){
 if(i===6)box(p,x+d*.23*k,y+.04*k,z+.24*k,.32*k,.35*k,.11*k,black,.1*k)
 box(p,x+d*.22*k,y+.05*k,z+.31*k,.1*k,.14*k,.06*k,i===6?white:black)
 }
 box(p,x,y-.12*k,z+.32*k,(i===4?.45:.18)*k,.12*k,.13*k,i===4||i===8?0xff8915:pink)
 }
 if(shop===0||shop===7){
 const suit=shop===7
 b(0,.9,0,.78,.72,.56,c,.1)
 for(let d of sides){
 const arm=rig(limbs[d<0?1:3]),h=suit?.5:[.34,.48,.28,.49,.49,.5,.29,.47,.32,.37][i]
 box(arm,0,-.15,0,.29,h,.39,i===7?white:c,.08)
 box(arm,0,h*.5-.18,0,.29,.08,.4,trim)
 if(suit){const leg=rig(limbs[d<0?0:2]);box(leg,0,-.21,0,.34,.49,.4,c)}
 }
 if(suit){
 b(0,1.72,-.32,1.32,1.29,.81,c,.24)
 for(let d of sides)b(d*.578,1.66,.16,.225,.97,.53,c,.1)
 b(0,2.14,.28,1.19,.38,.6,c,.14)
 ears(layer,0,2.28,.24,1.21)
 b(0,.86,.274,.57,.57,.17,white,.19)
 b(0,.66,-.41,.38,i===5?.89:.41,.45,i===6?black:trim,.18).rotation.x=-.55
 if(i===4||i===8)b(0,1.97,.59,.59,.13,.32,0xff9620)
 if(i===0||i===8||i===2)bow(layer,0,1.17,.39,.53,trim)
 if(i===9)for(let d of sides)for(let j=0;j<3;j++)b(d*(.58+j*.17),1.07+j*.09,-.26,.24,.68-j*.11,.18,j%2?blue:pink,.08).rotation.z=-d*.57
 }else{
 if([0,2,8,9].includes(i))bow(layer,0,1.09,.33,.47,trim)
 if(i===1||i===4||i===7){b(0,.9,.29,.06,.66,.05,white);for(let j=0;j<3;j++)b(.053,.7+j*.16,.33,.055,.055,.052,yellow)}
 if(i===3||i===4)b(0,1.15,-.22,.95,.48,.63,c,.18)
 if(i===5){b(0,1.2,.09,.92,.21,.64,white);b(.19,.9,.33,.16,.56,.14,white).rotation.z=.16}
 if(i===2)for(let d of sides)b(d*.19,1.13,.31,.13,.3,.07,white).rotation.z=-d*.64
 b(0,.61,0,.79,.1,.57,trim)
 buddy(layer,i===1||i===7||i===4?-.19:0,.84,.31,i===6?.42:.24)
 }
 }else if(shop===1){
 if([0,2,8,9].includes(i)){
 for(let j=0;j<4;j++)b(0,.68-j*.112,0,.8+j*.12,.16,.63+j*.08,i===9?[pink,yellow,blue,c][j]:j===3?trim:c,.065)
 if(i===2)for(let j=-2;j<=2;j++)b(.19*j,.51,.411,.07,.32,.04,trim).rotation.z=j*.09
 bow(layer,.28,.67,.37,.31,white)
 }else for(let d of sides){
 const leg=rig(limbs[d<0?0:2]),short=i===3||i===4,w=i===4?.44:.37
 box(leg,0,short?-.12:-.22,0,w,short?.34:.52,.44,c,.08)
 box(leg,0,short?-.25:-.43,0,i===5?.51:w+.02,i===5?.23:.09,i===5?.54:.45,trim)
 if(i===1||i===7)box(leg,0,-.19,.24,.22,.2,.04,white)
 if(i===6)box(leg,d*.183,-.23,0,.05,.4,.39,black)
 }
 b(0,.63,0,.76,.11,.53,trim)
 }else if(shop===2){
 const lift=[.06,.13,.1,.12,.08,.11,.16,.23,.19,.32][i]
 body.userData.lift=lift;body.userData.shoe=100+i
 for(let d of sides){
 const foot=rig(limbs[d<0?0:2]);foot.userData.footwear=true;foot.position.x=.044*d
 box(foot,0,-.46,.12,.42,.29,.69,c,.09)
 box(foot,0,-.59-lift/2,.12,.43,lift+.026,.71,trim)
 if([1,3,6].includes(i))box(foot,0,-.27,0,.4,.44,.47,c)
 if(i===7)for(let z of [-.12,.35])box(foot,0,-.74,z,.45,.17,.17,white,.07)
 if(i===8)box(foot,0,-.73,.14,.09,.12,.83,0xc9daef)
 if(i===9)for(let j=0;j<3;j++)box(foot,0,-.64-j*.1,.12,.44,.09,.72,[blue,pink,yellow][j])
 buddy(foot,0,-.363,.39,.35)
 if(i===2)bow(foot,0,-.26,.21,.36,pink)
 }
 }else if(shop===3){
 ears(layer,0,2.02,.18,1.14)
 for(let d of sides){
 b(d*.239,1.61,.48,.51,.36,.16,i===6?black:c,.12).rotation.z=d*.16
 b(d*.22,1.61,.574,.234,.2,.06,white,.08);b(d*.22,1.6,.613,.127,.155,.04,black)
 }
 b(0,1.46,.58,i===4?.56:.2,.139,.16,i===4||i===8?0xff9722:pink,.06)
 }else if(shop===4){
 if(i===0||i===9){b(0,2,0,1.06,.15,.93,trim);ears(layer,0,2.13,.1,1.2)}
 if(i===1||i===3){b(0,2.06,0,i===3?1.53:1.22,.16,1.2,c,.08);b(0,2.23,0,1.09,.36,1,c,.16);ears(layer,0,2.34,.13,.91)}
 if(i===2){b(0,.9,.31,.089,1,.086,trim).rotation.z=.71;buddy(layer,-.45,.59,.33,.48)}
 if(i===4)buddy(layer,.59,1.28,.19,.42)
 if(i===5)for(let j=0;j<5;j++)b(.22*j,.57+j*j*.046,-.43,.41,.44,.43,j===4?white:c,.15)
 if(i===6){b(0,.92,-.49,.86,.91,.49,black);buddy(layer,0,1.29,-.77,.82)}
 if(i===7)buddy(rig(limbs[3]),.27,-.41,.32,.62)
 if(i===8)for(let d of sides)b(d*.52,1.55,0,.32,.51,.55,blue,.14)
 }else if(shop===5){
 if(i===0||i===8){for(let d of sides)b(d*.56,1.61,.04,.29,.48,.52,c,.11);b(0,2.1,0,1.15,.14,.45,trim);if(!i)ears(layer,0,2.19,0,1)}
 else if(i===6){b(0,1.61,.52,1.13,.49,.4,black,.14);for(let d of sides)b(d*.24,1.62,.73,.29,.16,.05,blue)}
 else if(i===7){buddy(layer,0,1.3,-.6,.97);b(.54,1.8,-.58,.07,.85,.09,trim);b(.54,2.23,-.58,.21,.21,.21,blue)}
 else{
 const hand=rig(limbs[3]),w=[0,.56,.85,.72,.34,.42,0,0,0,.62][i],h=i===3||i===4?.69:.43
 box(hand,.27,-.43,.34,w,h,.22,c,.07)
 const screen=box(hand,.27,-.43,.47,w*.68,h*.68,.06,blue)
 ears(hand,.27,-.43+h*.5,.34,.55)
 if(i===1||i===9)box(hand,.27,-.43,.55,.27,.27,.16,black,.11)
 else for(let d of sides)box(hand,.27+d*w*.38,-.43,.49,.076,.076,.08,white)
 fx.push(t=>screen.scale.x=.92+.08*Math.sin(t*4))
 }
 }else if(shop===6){
 const color=[0xee8ca8,0xad693b,0x4e426b,0x74a471,0xf5c550,0xa44d2b,0x312940,0xf69673,0x5785c2,0xc094f2][i]
 b(0,2,-.04,1.15,.52,1.03,color,.19)
 for(let d of sides){
 b(d*.26,1.88,.4,.57,.28,.26,color,.11).rotation.z=d*.17
 if(i===1)b(d*.53,2.27,0,.55,.57,.57,color,.25)
 if(i===0||i===2||i===5||i===6||i===7||i===9){
 const n=[4,0,2,0,0,5,5,3,0,5][i]
 for(let j=0;j<n;j++)b(d*(.53+(i===0?.17:i===5||i===7?.095*Math.sin(j*2):0)),1.86-j*.26,-.08,i===2?.27:.37,.43,.59,i===9?[pink,blue,color][j%3]:color,.16)
 if(i===0||i===6)bow(layer,d*.6,i===0?1.89:.86,.19,.38,trim)
 }
 }
 if(i===4)b(0,2.32,-.38,.77,.81,.83,color,.33)
 if(i===3||i===8)for(let j=0;j<3;j++)b(.24*j-.26,2.17,.01,.31,.28+j*(i===8?.18:.06),.61,color,.12).rotation.z=-.49
 }
}
