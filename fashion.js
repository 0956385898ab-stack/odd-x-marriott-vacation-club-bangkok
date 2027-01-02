// Clothing is attached to the moving body, hands and feet. Previews use detached clones.
window.cast=people
const club=window.club
function clearDress(body){for(const o of body.children)if(o.userData.beforeAnimal!==undefined){o.visible=o.userData.beforeAnimal;delete o.userData.beforeAnimal}
for(const j of [1,3]){const sleeve=body.children[j].children[0];if(sleeve.userData.bare){sleeve.material=mats[sleeve.userData.bare];delete sleeve.userData.bare}}body.getObjectByName("skyCloud")?.removeFromParent();body.userData.lift=0;body.userData.shoe=-1;for(let j of [0,2])body.children[j].children[1].visible=!body.children[j].getObjectByName("moonBoot");
 let old=[];body.traverse(o=>{if(o.name==='garment')old.push(o)})
 for(let o of old)o.removeFromParent()
}
function dress(body,look,birthday){
 clearDress(body)
 for(const part of body.children)if(part.name==='baseHair')part.visible=!Object.values(look).some(i=>i?.slot==='hair'&&(i.edition!=null||i.shop===6&&Number(i.id.split('-')[1])>=110))
 if(body.getObjectByName('moonSkirt')){
 const shops=Object.values(look).filter(Boolean).map(o=>o.edition!=null?({hair:6,top:0,bottom:1,shoes:2,suit:7})[o.slot]:Number((o.base||o.id).slice(1).split('-')[0]))
 body.getObjectByName('moonBow').visible=!shops.includes(0)&&!shops.includes(7)
 body.getObjectByName('moonSkirt').visible=!shops.includes(1)&&!shops.includes(7)
 body.getObjectByName('moonPony').visible=!shops.includes(6)
 for(const j of [0,2]){
  const leg=body.children[j]
  leg.getObjectByName('moonBoot').visible=!shops.includes(2)
  for(const name of ['moonShaft','moonTrim'])leg.getObjectByName(name).visible=!shops.includes(2)&&!shops.includes(1)&&!shops.includes(7)
  body.children[j+1].getObjectByName('moonCuff').visible=body.getObjectByName('moonBow').visible
 }
 }
 const rig=p=>{let g=group(p,0,0,0);g.name='garment';return g}
 const clothes=rig(body);let layer=clothes,part=(...args)=>box(layer,...args),fx=[]
 const limbs=body.children.slice(0,4)
 const wings=(col)=>{for(let s of [-1,1]){
 let wing=group(layer,s*.32,1.1,-.39)
 for(let j=0;j<6;j++)box(wing,s*(.27+j*.14),.04+j*.115,0,.2,1.14-j*.075,.14,j%2?col:0xffeab6).rotation.z=-s*.48
 fx.push(t=>wing.rotation.y=s*(.24+Math.sin(t*4)*.45))
 }}
 function crown(c){part(0,2.16,0,1.13,.24,.93,c);for(let j=-2;j<=2;j++)part(j*.22,2.34,.38,.14,j%2?.25:.46,.13,c);part(0,2.26,.5,.18,.18,.12,0x83e9ff).rotation.z=.78}
 function skirt(c,h){for(let j=0;j<4;j++)part(0,.68-h*j/4,0,.82+j*.12,h/4+.04,.64+.09*j,j===3?gold:c)}
 function cape(c){part(0,.69,-.53,1.2,1.5,.12,c).rotation.x=.19;part(0,1.26,-.35,1.21,.24,.44,gold)}
 for(let it of Object.values(look)){
 if(!it)continue
 layer=clothes;if(it.slot==='hair'){layer=rig(body);layer.userData.hairstyle=true}
 if(it.sw!=null){southWear(layer,it.sw,limbs,rig);continue}
 if(it.special!=null){worldSpecial(body,layer,limbs,rig,it,fx);continue}
 if(it.fzLook!=null){
 const n=it.fzLook,c=parseInt(it.color.slice(1),16),trim=[0x241f29,0xda96ff,0x181926,0xffffff,0xfac970,0xfbd7b2,0x81ffcf,0xc5ef42,0xf4bb6d,0xa6ccfc,0xb6ed7c][n]
 part(0,.92,0,.8,.72,.61,c)
 for(const k of [-1,1]){
  const arm=rig(limbs[k===1?3:1]),leg=rig(limbs[k===1?2:0])
  box(arm,0,-.21,0,.29,.49,.42,c)
  box(arm,0,-.37,0,.31,.08,.44,trim)
  box(leg,0,-.2,0,.37,.46,.49,n===4||n===8?0x2b202a:c)
  if(n===6)box(leg,0,-.2,.25,.095,.39,.035,trim)
  if([4,9].includes(n))box(arm,0,0,0,.4,.15,.48,trim)
  if(n===1||n===5||n===9){part(k*.46,1.17,-.16,.21,.71,.42,c).rotation.z=-k*.53;part(k*.39,.69,-.49,.61,1.08,.13,c).rotation.z=k*.27}
  if(n===5||n===8)part(k*.135,1.09,.34,.11,.45,.06,trim).rotation.z=-k*.6
 }
 part(0,.68,0,.84,.11,.65,trim)
 if([1,3,8].includes(n))for(let j=0;j<5;j++)part(0,.6-j*.11,0,.93+j*(n===8?.065:.15),.13,.65+j*.067,j%2===1?trim:c)
 if(n===10){part(0,1.54,.42,.83,.49,.09,trim);for(let k of [-1,1]){part(k*.2,1.62,.48,.14,.13,.05,0x202530);part(k*.19,.94,.34,.11,.49,.06,0x292b31).rotation.z=.65*k}part(0,1.42,.48,.31,.05,.04,0x332337)}
 if(n===0||n===6)for(let j=0;j<4;j++)part(0,.79+j*.125,.321,n===0?.79:.43+j*.075,.056,.041,trim)
 if(n===6)part(0,.98,.33,.075,.55,.04,trim)
 if(n===3)for(let j=-3;j<=3;j++)part(j*.117,.94,.33,.045,.48,.05,trim)
 if(n===2||n===7){part(0,.96,.33,.62,.42,.09,0x272934);for(let k of [-1,1])part(k*.13,.96,.395,.12,.34,.04,trim).rotation.z=k*.54;part(0,.99,-.46,.66,.78,.38,c)}
 if([4,9].includes(n))for(let j=0;j<6;j++)part(j%2?.15:-.15,.81+Math.floor(j/2)*.146,.33,.075,.075,.05,trim)
 if(n===1||n===8||n===5)part(0,.98,.38,.18,.18,.09,trim).rotation.z=.785
 continue
 }
 if(it.hkLook!=null){
 const white=0xfff7e9,red=0xd63346,n=it.hkLook,c=parseInt(it.color.slice(1),16),trim=[0xffcc54,0xffffff,0x5cfff2,0xfff1c9,0x151325,0xffc951,0x122d54,0xffecb7,0xffedce,0xe5b4ff][n]
 part(0,.92,0,.79,.69,.58,c)
 for(let k of [-1,1]){
 box(rig(limbs[k<0?1:3]),0,-.19,0,.29,.44,.42,c)
 if([1,4,5,6].includes(n))part(k*.117,1.09,.31,.13,.43,.036,trim).rotation.z=-k*.57
 if(n===2||n===7)part(k*.28,.92,.31,.084,.64,.04,trim).rotation.z=k*(n===2?.26:0)
 }
 part(0,.66,0,.82,.1,.62,trim)
 if([0,3,5,8,9].includes(n)){
 const len=[.53,0,0,.38,0,.59,0,0,.46,.64][n]
 for(let j=0;j<5;j++)part(0,.63-len*(j+.5)/5,0,.83+(n===3?.47*Math.sin((j+1)*.58):j*(n===9?.18:n===0?.015:.065)),len/5+.015,.63+j*.038,j===4?trim:c)
 }else for(let j of [0,2])box(rig(limbs[j]),0,-.19,0,.365,.46,.48,n===6?trim:0x21233b)
 if(n===0||n===9){
 for(let j=0;j<5;j++)roundJP(layer,.42+.116*Math.sin(j*1.257),1.95+.116*Math.cos(j*1.257),.45,.082,.082,.045,n===0?0xff649e:0xd1aaff)
 part(.42,1.95,.51,.09,.09,.04,0xffce49)
 }
 if(n===1||n===6){
 part(0,2.05,0,1.04,.24,.98,white)
 part(0,1.97,.5,.93,.078,.36,0x142645)
 part(0,2.06,.504,.15,.128,.046,0xffbd44)
 }
 if(n===2||n===7){
 for(const k of [-1,1])part(k*.23,1.59,.485,.4,.22,.065,n===2?0x31f8fe:0x202338)
 part(0,1.62,.5,.19,.049,.04,trim)
 }
 if(n===8){const cup=rig(limbs[3]);box(cup,.15,-.51,.15,.32,.4,.32,0xbd7452);box(cup,.15,-.29,.15,.37,.08,.37,white);box(cup,.16,-.19,.15,.046,.24,.047,red)}
 if(n===0||n===5)for(let j=0;j<5;j++)part(.22,.81+j*.086,.321,.135,.042,.04,trim)
 if(n===1)part(0,.93,.34,.11,.4,.07,0xec2344)
 if(n===3)for(let j=-3;j<=3;j++)part(j*.14,.44,.4,.052,.24,.04,trim)
 if(n===4)for(let k of [-1,1])part(k*.09,1.17,.36,.17,.13,.08,0xd82b4c).rotation.z=k*.35
 if(n===6)for(let j=0;j<6;j++)part(j%2?.16:-.16,.79+Math.floor(j/2)*.106,.32,.05,.05,.04,0xffbd33)
 if(n===7)part(0,1.04,.35,.76,.13,.04,0x232034)
 if(n===8){part(0,.77,.35,.45,.72,.08,trim);part(0,.62,.41,.33,.19,.03,c)}
 if(n===9)for(let j=0;j<12;j++)part(Math.sin(j*4)*.41,.15+j*.075,.425,.066,.066,.04,trim).rotation.z=.78
 continue
 }
 if(it.yao!=null){
 const y=it.yao,c=0xffbf16
 if(y===0)for(let j=-5;j<=5;j++)roundJP(layer,j*.073,.84+.013*j*j,.36,j?.068:.15,j?.078:.15,.055,c)
 if(y===1||y===2)for(let k of y===1?[1,3]:[3]){
 const hand=rig(limbs[k]);box(hand,0,y===1?-.33:-.55,0,.39,.19,.41,c)
 roundJP(hand,0,y===1?-.33:-.55,.21,.145,.14,.08,y===1?0xffdf74:0xed1358)}
 if(y===3)crown(c)
 if(y===4){part(0,1.62,.49,1.22,.08,.08,c);for(let k of [-1,1]){
 roundJP(layer,k*.28,1.59,.5,.306,.25,.05,c);roundJP(layer,k*.28,1.59,.54,.24,.19,.03,0x342032)}}
 continue
 }
 if(it.jp!=null){japanWear(it.jp,layer,limbs,rig,fx);continue}
 if(it.pollyDress){buttercream(body,layer,rig,limbs,fx);continue}
 if(it.polly){partyGift(it.slot,body,layer,fx);continue}
 if(it.animal){animalForm(body,layer,it,fx);continue}
 if(it.china!=null){chinaGear(body,layer,rig,limbs,it.china,fx);continue}
 if(it.coin){coinCostume(layer,rig,limbs,it,fx);continue}
 if(it.dusk){
 const black=0x141628,steel=0x343b58,trim=0x8574c4,brass=0xffbf49
 if(it.slot==='mask'){
 part(0,1.91,-.02,1.12,.56,.99,black,.16)
 part(0,1.65,.42,1.05,.32,.17,black,.08)
 part(0,1.51,.49,.17,.2,.09,steel).rotation.z=.78
 for(const s of [-1,1]){
 part(.46*s,1.64,0,.17,.61,.87,black)
 for(let j=0;j<4;j++)part(s*(.39+j*.03),2.17+j*.1,.02,.29-j*.061,.16,.4-j*.08,black)
 part(.237*s,1.645,.519,.27,.07,.04,0x8ee4ff).rotation.z=s*.24
 }
 }
 if(it.slot==='top'){
 part(0,.94,0,.78,.73,.59,black,.1)
 for(let s of [-1,1]){
 const arm=rig(limbs[s<0?1:3])
 box(arm,0,-.13,0,.306,.64,.44,black,.09)
 box(arm,0,.01,0,.37,.26,.54,steel,.08)
 box(arm,0,-.42,0,.31,.33,.4,steel)
 part(.18*s,1.09,.31,.38,.3,.12,steel).rotation.z=s*.17
 for(let j=0;j<3;j++)part(s*(.08+.087*j),1.05+.038*j,.39,.093,.12-j*.021,.04,trim).rotation.z=.44*s
 }
 part(0,1.05,.41,.112,.112,.05,0x80e7ff).rotation.z=.78
 }
 if(it.slot==='belt'){
 part(0,.676,0,.85,.16,.71,brass)
 for(let j=-2;j<=2;j++)part(j*.166,.68,.366,.14,.185,.088,j===0?brass:0xb77c28)
 part(0,.68,.427,.09,.09,.03,black).rotation.z=.785
 }
 if(it.slot==='bottom'||it.slot==='shoes')for(const n of [0,2]){
 const leg=rig(limbs[n])
 if(it.slot==='bottom'){box(leg,0,-.2,0,.338,.46,.41,black);box(leg,0,-.236,.19,.275,.18,.09,steel)}
 else{box(leg,0,-.475,.078,.353,.245,.57,black);box(leg,0,-.35,0,.36,.13,.45,steel);box(leg,0,-.56,.08,.357,.06,.58,trim)}
 }
 if(it.slot==='back'){
 for(let s of [-1,1])for(let j=0;j<7;j++){
 let rib=group(layer,s*(.058+j*.072),1.31,-.38),h=1.26-.22*Math.sin(j%3*Math.PI/3)
 box(rib,0,-h/2,0,.21,h,.11,j%3===0?steel:black)
 box(rib,0,-h,.01,.18,.07,.115,trim)
 rib.rotation.z=s*j*.099;rib.rotation.x=.35
 fx.push(t=>rib.rotation.x=.38+.16*Math.sin(t*4-j*.55))
 }
 }
 continue
 }
 if(it.cloud){
  const cloud=group(body,0,-.11,0);cloud.name='skyCloud'
  const tint=parseInt(it.color.slice(1),16),light=new T.Color(tint).lerp(new T.Color(0xffffff),.43).getHex()
  roundJP(cloud,0,-.06,0,1.08,.24,.68,tint)
  for(let j=0;j<9;j++){
   const ang=j*Math.PI*2/9,r=.27+.08*Math.sin(ang*3)
   roundJP(cloud,.81*Math.cos(ang),-.01,.48*Math.sin(ang),r+.08,r*.74,r,j%3?tint:light)
  }
  for(let j=0;j<3;j++)roundJP(cloud,.14*(j%2),-.12,-.87-j*.29,.19-j*.045,.12-j*.025,.19-j*.045,light)
  continue
 }
 if(it.delivery&&it.edition!=null){parcelFashion(body,layer,rig,limbs,fx,it);continue}
 if(it.delivery){deliveryRig(layer,limbs,rig,fx,it);continue}
 let [shop,i]=(it.base||it.id).slice(1).split('-').map(Number),c=parseInt(it.color.slice(1),16),dark=0x24202a
 if(shop===2&&i===130){
  for(const leg of [limbs[0],limbs[2]]){
   leg.children[1].visible=false
   const shoe=rig(leg)
   box(shoe,0,-.55,.1,.37,.09,.68,c)
   box(shoe,0,-.445,.105,.31,.14,.56,0xfff7ed)
   for(const side of [-1,1])box(shoe,side*.08,-.373,.213,.055,.05,.32,0x242037).rotation.y=-side*.56
   box(shoe,0,-.43,.355,.055,.13,.053,0x242037)
  }
  continue
 }
 if(shop===4&&i===130){
  for(const side of [-1,1]){
   for(const d of [-1,1]){
    part(side*.219,1.59+d*.128,.464,.394,.045,.059,c)
    part(side*.219+d*.18,1.59,.464,.045,.263,.059,c)
   }
   part(side*.418,1.66,.25,.05,.047,.45,c)
  }
  part(0,1.61,.465,.105,.05,.061,c)
  continue
 }
 if(shop===6&&i>=110&&i<=121){salonHair(layer,i-110,c,fx);continue}
 if(shop<8&&i>=100&&i<110){cuteWear(body,layer,rig,limbs,shop,i-100,c,fx);continue}
 if(shop===0||shop===7){
 part(0,.91,0,.75,.7,.53,c)
 for(let s of [-1,1])box(rig(limbs[s<0?1:3]),0,-.14,0,.25,i===5?.25:.5,.36,c)
 if([0,1,4,7].includes(i)||shop===7){
 for(let s of [-1,1])part(s*.12,1.08,.3,.13,.36,.05,i===1?ink:cream).rotation.z=.47*s
 part(0,.94,.345,.075,.33,.06,wine);part(0,1.13,.36,.12,.11,.06,gold).rotation.z=.785
 for(let j=0;j<3;j++)part(.12,.68+j*.11,.29,.043,.043,.04,gold)
 }
 if(shop===0){
 if(i===1)part(0,.47,-.32,.8,.71,.12,c)
 if([3,9,10,11].includes(i))skirt(c,i===11?.36:.65)
 if(i===4)part(-.21,1.05,.31,.19,.07,.05,gold)
 if(i===2||i===5)part(.17,.94,.3,.2,.18,.05,cream)
 if(i===6||i===8)for(let j=-2;j<=2;j++)part(.13*j,.9,.3,.064,.62,.05,cream).rotation.z=i===8?.35:0
 if(i>=9)part(0,.8,.33,.83,.15,.09,0xf3bf6d)
 }else{
 if([0,1,7,10].includes(i))cape(i===7?wine:c)
 if(i<2)crown(gold)
 if([1,3,9,10].includes(i))skirt(c,.62)
 if(i===2){part(0,2.11,0,1.47,.23,1,ink);part(0,2.29,0,.84,.33,.72,ink);part(.19,1.58,.45,.28,.25,.1,ink)}
 if(i===3)for(let j=0;j<6;j++)part(0,2.14+.13*j,0,1.27-j*.2,.15,1.18-j*.19,c)
 if(i===4){part(0,2,0,1.15,.5,1.1,green);for(let j=0;j<5;j++)part(0,.7+j*.32,-.49,.26,.32,.46,gold).rotation.x=.6;part(0,1.78,.55,1,.23,.33,green)}
 if([5,8].includes(i)){part(0,1.7,0,1.17,1.08,1,cream);part(0,1.68,.52,1.04,.63,.15,i===5?0x34789a:ink);part(0,1.77,.61,.79,.08,.02,0x8be8ff)}
 if(i===6){wings(cream);part(0,2.48,0,.86,.08,.65,gold)}
 if(i===9)part(0,1.59,.47,1,.2,.1,gold)
 if(i===11){for(let j=0;j<6;j++)part(.026*j*j,2+j*.14,0,1-j*.15,.2,.85-j*.1,gold);part(0,.53,0,1,.84,.78,gold)}
 }
 }else if(shop===2){footwear(body,rig,i,c,fx)}else if(shop===1){
 if(shop===1&&(i===4||i===6))skirt(c,i===4?.56:.29)
 else for(let j of [0,2]){
 let leg=rig(limbs[j]),w=shop===1&&i>=3?.41:.337
 if(shop===1){box(leg,0,i===2?-.1:-.22,0,w,i===2?.29:.51,.41,c);if(i===5)box(leg,0,-.39,.03,.46,.19,.48,c);if(i===1)box(leg,0,-.25,.225,.26,.04,.02,cream)}
 else{box(leg,0,-.49,.06,.36,.23,.51,c);box(leg,0,-.58,.06,.37,i===5?.19:.063,.52,i===2?cream:ink)
 if(i===1)box(leg,0,-.65,-.1,.16,.21,.13,c)
 if(i===3)box(leg,0,-.31,0,.37,.46,.42,c)
 if(i>=2)box(leg,0,-.43,.23,.33,.085,.21,i===6?gold:cream)}
 }
 }else if(shop===3){
 for(let s of [-1,1]){part(s*.23,1.58,.457,.49,.31,.1,c).rotation.z=s*(i%3)*.22;part(.18*s,1.58,.53,.135,.105,.04,ink)
 if([1,2,6].includes(i))part(s*.48,2.09,.1,.32,i===1?.32:.65,.25,c,.12).rotation.z=-s*.34
 if(i===6||i===0)part(s*.56,1.74,.45,.2,.55,.1,gold).rotation.z=-s*.62}
 if(i===3)part(0,1.96,0,1.17,.61,1,c);if(i===4)part(.13,1.39,.47,.34,.22,.09,c)
 }else if(shop===4||shop===5){
 if(it.slot==='head'){if(i===6)crown(gold);else{part(0,2.07,0,i===8?1.65:1.33,.12,1.17,c);part(0,2.27,0,1,.38,.86,c);part(0,2.2,0,1.03,.11,.91,wine)}}
 if(it.slot==='mask')part(0,1.59,.47,1,i===5?.4:.22,.16,dark)
 if(it.slot==='ears')for(let s of [-1,1])part(s*.56,1.49,0,.18,shop===5?.46:.18,.3,c)
 if(it.slot==='neck')part(0,1.14,.33,.26,.21,.07,gold)
 if(it.slot==='hand'){
 let hand=rig(limbs[3]);box(hand,.22,-.52,.25,.54,.57,.18,c)
 if(shop===4&&i===5){box(hand,.45,.18,0,.06,1.86,.06,wood);box(hand,.45,1.2,0,1.79,.22,1.38,c)}
 if(shop===5){box(hand,.22,-.52,.355,.38,.34,.05,ink);if(i===0)box(hand,.22,-.79,.55,.8,.08,.61,c);if(i===3)box(hand,.22,-.52,.43,.28,.28,.2,chromeColor);if(i===4)for(let s of [-1,1])box(hand,.22+s*.31,-.52,.34,.15,.42,.13,red)}
 }
 if(it.slot==='back'){if(shop===4)wings(c);else part(0,.87,-.47,.83,1,.5,c)}
 }else if(shop===6){
 part(0,1.99,0,1.07,.46,.93,c,.16)
 if([0,1,2,6].includes(i))for(let s of [-1,1])part(s*.49,1.55,0,.24,i===2?1.44:.82,.73,c,.11)
 if(i===4)part(0,1.26,.36,.66,.35,.24,c)
 if(i===5)part(0,2.36,0,.22,.74,.9,c)
 }else if(shop===8){
 if(i===0)wings(gold);if(i===1)crown(0xa6eafa);if(i===4)cape(wine)
 if(i===2||i===5){let pet=group(layer,1,.48,0);for(let j=0;j<5;j++)box(pet,j*.18,.12*Math.sin(j),0,.32,.36,.4,i===2?gold:cream,.11);box(pet,0,.1,.21,.07,.07,.04,ink);fx.push(t=>pet.position.y=.52+.17*Math.sin(t*3))}
 if(i===3||i===6){if(i===6)cape(0x584dad);for(let j=0;j<9;j++){let star=part(0,0,0,.093,.1,.1,gold);fx.push(t=>star.position.set(Math.sin(t+j)*.89,(t+j*.32)%2.7,.65*Math.cos(t+j)))}}
 }
 }
 layer=clothes
 if(birthday){part(0,2.32,0,.65,.54,.61,red);part(0,2.71,0,.27,.28,.26,gold);part(.81,1.6,0,.036,2.3,.036,cream);part(.81,2.78,0,.62,.77,.6,wine,.25)}
 return fx
}
const chromeColor=0xbac5ce


function salonHair(layer,i,c,fx){
 const g=group(layer,0,0,0),gold=0xffd367,shine=new T.Color(c).lerp(new T.Color(0xffdfc4),.24).getHex()
 const bead=(p,x,y,z,r,h,d,color=c)=>roundJP(p,x,y,z,r,h,d,color)
 const palette=[0xff5a85,0xffaa39,0xffdc61,0x36cbad,0x57aafe,0xb474ff]
 box(g,0,1.99,-.035,1.13,.49,1.03,c,.19)
 box(g,0,1.63,-.37,1.06,.85,.34,c,.14)
 for(let s of [-1,1]){
  box(g,s*.245,1.885,.39,.57,.21,.18,c,.09).rotation.z=s*(i===7?0:.24)
  box(g,s*.49,1.63,.03,.18,.61,.7,c,.08)
  if(i===10||i===2){
   bead(g,s*.54,2.21,-.08,.29,.3,.29)
   bead(g,s*.59,2.19,.19,.115,.1,.08,gold)
  }
 }
 if(i===11){
  for(let n=0;n<18;n++)bead(g,.65*Math.cos(n*2.4),2.12-n*.086,-.27+.24*Math.sin(n*2.4),.32,.32,.33,n%4?c:shine)
  return
 }
 const count=i===5||i===8?1:i===2||i===3?2:7
 for(let k=0;k<count;k++){
  const s=count===1?1:k/(count-1)*2-1,braid=i===3||i===8
  const strand=group(g,i===5?0:s*(count===7?.54:.61),i===5?2.32:i===2?2.17:1.85,count===7?-.49+.49*Math.pow(s,4):i===5?-.4:-.04)
  const col=i===4?palette[k%6]:k%3===1?shine:c
  const h=i===9&&k%2===0?.93:i===5?1.99:i===7&&Math.abs(s)>.85?.75:1.6-.17*Math.abs(s)
  const w=count===7?.15:i===5?.29:.21
  if(i===5)bead(g,0,2.24,-.36,.33,.21,.24,gold)
  for(let j=0;j<=8;j++){
   const f=j/8,phase=f*9+k*.5
   const x=i===5?.44*Math.sin(f*2.4):braid?s*.16*f+.07*(j%2?1:-1):i===2?s*.36*Math.sin(f*2.2):i===6?.125*Math.cos(phase*1.6):i===1?.105*Math.sin(phase):s*f*.15
   const z=i===5?-.39*Math.sin(f*2.5):braid?.49*f:i===6?.11*Math.sin(phase*1.6):.09*f*Math.abs(s)
   const r=w*(1-.28*f)
   if(i===0||i===7||i===4||i===10||i===9){
    if(!j)box(strand,s*.055,-h*.46,0,w*1.9,h,.27,col,.1).rotation.z=s*.08
    break
   }
   bead(strand,x,-h*f,z,r,.19,r,j===7&&braid?gold:col)
  }
  fx.push(t=>strand.rotation.z=.045*Math.sin(t*2+k*.28))
 }
}

const pearlColors=[0xff78c4,0x6deaff,0xbfa0ff,0xffcd55,0x8affc9,0xff9085]
const pearlGlass=new Map()
function partyGift(slot,body,layer,fx){
 const ball=roundJP,g=group(layer,0,0,0),yellow=0xffd620,brown=0x854224,cream=0xffcf94
 function pearl(p,x,y,z,r,i){
  const color=pearlColors[i%6],b=ball(p,x,y,z,r,r,r,color)
  if(!pearlGlass.has(color))pearlGlass.set(color,new T.MeshPhongMaterial({color,emissive:color,emissiveIntensity:.18,opacity:.46,transparent:true,depthWrite:false,shininess:95}))
  b.material=pearlGlass.get(color)
  ball(b,-.35,.58,.69,.22,.12,.12,0xffffff)
  ball(b,.49,-.48,.69,.11,.1,.1,0xfff7cf)
 }
 if(slot==='back'){
  for(let j=0;j<7;j++){
   const orb=group(g,0,0,0),a=j*6.283/7
   pearl(orb,0,0,0,.32+.095*(j%3),j)
   const tick=t=>orb.position.set(1.86*Math.cos(a+t*.68),1.62+.89*Math.sin(a*2+t*1.3),1.46*Math.sin(a+t*.68))
   tick(0);fx.push(tick)
  }
 }else if(slot==='top'){
  box(g,0,1.03,0,.9,.69,.67,0xf789be)
  for(let j=0;j<12;j++)pearl(g,(j%4-1.5)*.245,.84+.21*Math.floor(j/4),.36,.176,j)
  for(const d of [-1,1])pearl(g,d*.59,1.25,0,.32,d+1)
 }else if(slot==='bottom'){
  ball(g,0,.53,0,.87,.36,.72,yellow)
  for(let j=0;j<14;j++){
   const a=j*Math.PI/7
   ball(g,.72*Math.cos(a),.47,.62*Math.sin(a),.235,.29,.22,j%2?0xffed69:yellow)
  }
  ball(g,0,.758,0,.57,.094,.49,0xfca52f)
  for(const d of [-1,1])ball(g,d*.15,.74,.54,.17,.1,.085,0xff669f)
 }else if(slot==='cloud'){
  const ride=group(body,0,-.11,0);ride.name='skyCloud'
  for(let j=-11;j<=11;j++){
   const u=j/11,r=.42-.23*u*u
   ball(ride,u*1.74,.79*u*u-.16,0,.26,r,r,j%3?yellow:0xffe249)
   ball(ride,u*1.74,.79*u*u-.17,r*.92,.18,.04,.036,0xffac14)
  }
  for(const d of [-1,1])box(ride,d*1.89,.83,0,.2,.38,.24,d===1?0x76a73f:brown).rotation.z=-d*.66
 }else{
  const head=group(g,0,2.89,-.08)
  ball(head,0,0,0,.73,.65,.57,brown)
  for(const d of [-1,1]){
   ball(head,d*.69,.02,0,.29,.31,.17,brown)
   ball(head,d*.71,.02,.1,.19,.2,.1,0xffa880)
   ball(head,d*.227,.04,.42,.32,.36,.17,cream)
   ball(head,d*.22,.08,.581,.075,.11,.05,0x251324)
   ball(head,d*.22-.02,.12,.63,.025,.03,.02,0xffffff)
   ball(g,d*.605,2.12,-.08,.19,.53,.33,brown)
   ball(g,d*.515,2.02,.35,.19,.155,.145,cream)
  }
  ball(head,0,-.205,.49,.36,.225,.18,cream)
  ball(head,0,-.15,.66,.094,.055,.05,brown)
  for(let j=-3;j<=3;j++)ball(head,j*.042,-.30+j*j*.006,.646,.028,.022,.024,0x441621)
  ball(head,.08,.6,0,.14,.2,.13,brown).rotation.z=-.58
  fx.push(t=>head.rotation.z=.13*Math.sin(t*2))
 }
}

let gatheredHem
function buttercream(body,layer,rig,limbs,fx){
 const ivory=0xffefbf
 for(const d of [-1,1]){
  const arm=limbs[d===1?3:1],sleeve=arm.children[0]
  sleeve.userData.bare=sleeve.material.color.getHex();mats[sleeve.userData.bare]??=sleeve.material
  sleeve.material=arm.children[1].material
  box(layer,d*.311,1.18,.15,.068,.084,.51,ivory,.024).rotation.x=.41
 }
 box(layer,0,.962,0,.743,.537,.591,ivory,.11)
 box(layer,0,.771,0,.774,.104,.601,0xffe7ac,.045)
 if(!gatheredHem){
  const points=[],indices=[],colors=[],N=240
  const bands=[[.78,.377,.294,.005],[.735,.421,.34,.028],[.66,.505,.401,.048],[.47,.617,.49,.046],[.34,.65,.533,.033],[.284,.626,.504,.023],[.247,.564,.45,.017],[.27,.29,.236,0]]
  bands.forEach(([y,w,z,depth],j)=>{
   for(let i=0;i<N;i++){
    const a=i*2*Math.PI/N,fold=Math.cos(30*a+.52*Math.sin(6*a)+j*.045),r=depth*fold
    points.push((w+r)*Math.sin(a),y+(j>3?.018*Math.cos(10*a):0),(z+r)*Math.cos(a))
    const tint=1-(1-fold)*depth*1.53
    colors.push(tint,tint,tint)
    const u=j*N+i,v=j*N+(i+1)%N
    if(j)indices.push(u,v,u-N,v,v-N,u-N)
   }
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals()
  gatheredHem=new T.Mesh(geo,new T.MeshStandardMaterial({color:ivory,vertexColors:true,side:T.DoubleSide,roughness:.7}))
 }
 const hem=gatheredHem.clone();layer.add(hem);fx.push(t=>hem.rotation.y=.03*Math.sin(3*t))
}

function japanWear(i,g,limbs,rig,fx){
 const red=0xd62942,gold=0xffbf3e,white=0xfff5dc,dark=0x221935,pink=0xff80ac
 const bead=(...args)=>roundJP(g,...args)
 if([0,7,11].includes(i)){
  const p=group(g,1.14,.48,.28)
  box(p,0,0,0,.63,.65,.56,i===7?red:white,.15)
  for(let k of [-1,1]){
   if(i===0)box(p,k*.21,.34,0,.16,.23,.19,gold).rotation.z=-k*.28
   if(i===7)roundJP(p,k*.13,.05,.27,.13,.14,.04,white)
   box(p,k*.13,.04,.31,.06,.09,.04,dark)
  }
  if(!i){box(p,.36,.12,.2,.14,.31,.18,white);box(p,0,-.17,.29,.55,.07,.04,red)}
  if(i===11){box(p,0,.3,0,.78,.19,.67,0xff784a);box(p,0,.39,0,.17,.04,.71,dark)}
  box(p,0,-.1,.32,.11,.04,.03,gold)
  fx.push(t=>p.position.y=.51+.12*Math.sin(t*4));return
 }
 if(i===3||i===5){
  const c=i===3?0x334580:red
  box(g,0,.82,0,.79,.81,.58,c);box(g,0,.7,0,.84,.18,.63,gold)
  for(const k of [-1,1]){
   box(g,.1*k,1.07,.31,.09,.43,.04,white).rotation.z=-k*.59
   box(rig(limbs[k<0?1:3]),0,-.21,0,.32,.49,.52,c)
   box(g,k*.21,.49,0,.42,i===3?.66:.25,.6,c)
  }return
 }
 if(i===8){const p=rig(limbs[3]);box(p,.19,-.65,.16,.05,.48,.05,dark);roundJP(p,.19,-.83,.16,.23,.29,.23,red);box(p,.19,-.83,.39,.13,.25,.02,gold);return}
 if(i===10){for(let j=0;j<12;j++){const a=j*Math.PI/6;bead(.74*Math.cos(a),2.3,.62*Math.sin(a),.073,.073,.073,j%2?gold:0xcfff55)}return}
 if(i===9){for(let k of [-1,1])for(let j=0;j<4;j++)bead(k*(.77+j*.11),.76+j*.27,-.36,.59,.15,.1,j%2?pink:white).rotation.z=k*(j-1)*.33;return}
 if(i===2){box(g,0,1.56,.45,.86,.55,.14,white,.13);for(let k of [-1,1]){
 box(g,k*.32,1.89,.46,.2,.33,.13,red).rotation.z=-k*.4
 box(g,k*.19,1.59,.53,.22,.07,.04,dark).rotation.z=k*.35
 }box(g,0,1.4,.54,.12,.08,.04,red);return}
 box(g,0,2,0,1.05,.17,.95,[,pink,,,dark,,0x477fca][i]||red)
 if(i===1)for(let j=-2;j<=2;j++){bead(j*.22,2.12,.42,.15,.15,.1,pink);bead(j*.22,2.12,.53,.06,.06,.04,gold)}
 if(i===4)for(let k of [-1,1])box(g,k*.27,2.22,.41,.12,.86,.1,gold).rotation.z=-k*.83
 if(i===6){box(g,0,2.17,0,.73,.25,.68,0x477fca);box(g,0,2.34,0,.44,.16,.43,white)}
 if(i===12){bead(0,2.18,0,.59,.24,.51,red);bead(0,2.35,0,.55,.07,.48,gold);for(let k of [0,.12])box(g,.26+k,2.55,0,.04,.66,.04,dark).rotation.z=-.45}
}

function worldSpecial(body,g,limbs,rig,it,fx){
 const n=it.special,c=parseInt(it.color.slice(1),16),gold=0xffcf60,white=0xfff6e6,ink=0x201b32,red=0xdf2134
 const b=(...v)=>box(g,...v)
 if(n<2){
  for(const o of body.children)if(o!==g&&o.name!=='skyCloud'){o.userData.beforeAnimal=o.visible;o.visible=false}
  const bird=n===1,p=group(g,0,1.25,0),wings=[]
  p.name='animalForm'
  roundJP(p,0,0,0,.5,.55,.8,c)
  roundJP(p,0,-.05,.42,.36,.43,.41,bird?white:gold)
  box(p,0,.57,.5,.91,.77,.85,bird?white:c,.16)
  box(p,0,.42,1,bird?.38:.83,.27,.44,bird?gold:0x55bf88,.07)
  for(let k of [-1,1]){
   box(p,k*.21,.64,.93,.1,.14,.06,ink)
   box(p,k*.24,-.45,.31,.19,.19,.34,gold)
   if(!bird)box(p,k*.35,1.01,.37,.15,.46,.15,gold).rotation.z=-k*.45
   const w=group(p,k*.32,.19,0);wings.push(w)
   box(w,k*.69,.16,0,1.53,.15,.46,c).rotation.z=k*.23
   for(let j=0;j<6;j++){
    const h=bird?1.15-.09*j:.58+.55*Math.abs(Math.sin(j*1.18))
    box(w,k*(.23+j*.25),.06+j*.051,-.23,.29,.12,h,bird?(j>3?ink:0x885132):(j%2?0x38d7be:0x1d887f)).rotation.y=-k*j*.1
   }
  }
  for(let j=0;j<(bird?3:7);j++)box(p,0,.04*j,-.7-.19*j,.49-j*.054,.23,.37,bird?white:c)
  fx.push(t=>{p.position.y=1.28+.18*Math.sin(3*t);wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*(.18+.53*Math.sin((bird?4:6)*t)))})
  return
 }
 const female=n%2===1,region=Math.floor(n/2),trim=[0,0xffd39a,0xffcf57,white,gold,0xffcdec][region]
 b(0,.94,0,.78,.67,.58,c)
 for(let k of [-1,1]){
  const sleeve=rig(limbs[k<0?1:3]),leg=rig(limbs[k<0?0:2])
  box(sleeve,0,-.23,0,region===1?.43:.31,region===1?.67:.46,.48,c)
  box(sleeve,0,-.4,0,.35,.077,.5,trim)
  box(leg,0,-.2,0,.36,.47,.49,female?c:ink)
  if(region===1||region===5) b(.112*k,1.086,.306,.086,.45,.033,white).rotation.z=-k*.59
 }
 if(female||region===1)for(let j=0;j<6;j++){
  const width=.86+j*(region===5?.151:region===1?.028:.07)
  b(0,.689-j*.098,0,width,.12,.66+.027*j,j===5?trim:region===5?0xcf335d:region===1&&!female?ink:c)
 }
 b(0,.74,0,.86,.14,.66,region===1?gold:trim)
 if(region===1){
  b(0,.79,-.41,.65,.35,.28,0xce3b4e)
  for(let j=0;j<6;j++)b((j%3-1)*.29,.3+Math.floor(j/3)*.21,.42,.083,.085,.03,female?white:gold).rotation.z=.72
 }
 if(region===2){
  for(let j=0;j<12;j++)b((j%4-1.5)*.18,.85+Math.floor(j/4)*.153,.322,.102,.102,.04,j%2?gold:0xdb8853).rotation.z=.785
  b(0,2.06,0,.93,.26,.85,female?gold:ink)
  if(female)for(let j=-2;j<=2;j++)b(j*.18,2.25,0,.11,.41-.09*Math.abs(j),.17,gold)
 }
 if(region===3){
  b(0,.995,.323,.66,.37,.038,red);b(-.165,1.087,.351,.33,.188,.03,0x153a9d)
  for(let j=0;j<6;j++)b(-.165,1.087,.375,.031,.162,.02,white).rotation.z=j*Math.PI/6
  b(0,2.055,0,1,.19,.92,0x153a9d);b(0,2,.49,.95,.08,.39,red)
 }
 if(region===4){
  const label=neon(g,0,1,.337,.68,.4,['中国'],'#b51424','#ffe373');label.rotation.x=0
  b(0,2.07,0,1.01,.21,.94,c);b(0,2.19,0,.84,.09,.79,gold);b(0,2.05,.5,.17,.15,.08,gold)
  for(const k of [-1,1])b(k*.52,1.91,0,.09,.42,.12,red)
 }
 if(region===5){
  for(let k of [-1,1])b(k*.11,.91,.38,.23,.125,.1,0x941734).rotation.z=.41*k
  b(.14,.67,.401,.128,.47,.046,0xac1e45)
  if(!female){b(0,2,0,1.52,.076,1.27,ink);b(0,2.23,0,.77,.48,.75,ink)}
  else for(let k of [-1,1])b(k*.44,1.99,0,.26,.21,.39,0xda3567).rotation.z=.62*k
 }
}
