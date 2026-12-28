// Continuous waterfront spine. The cell grid and the deck use the same bridge centres.
const westBridge=-169.5
function landscapedBanks(){
 const path=0xe8c99d,trim=0xb78154,sea=0x40767e
 function paving(x,z,w,d){
  tile(x,.073,z,w,.08,d,path,0)
  for(let k of [-1,1])tile(x,.121,z+k*(d/2-.19),w,.035,.21,trim,0)
 }
 function post(x,z){
  tile(x,1.26,z,.18,2.52,.18,ink);tile(x,2.64,z,.64,.87,.64,0xffdd86,.09)
  tile(x,3.14,z,.89,.17,.89,wine);tile(x,3.3,z,.28,.22,.28,gold)
 }
 function canal(x,z,d,w){
  tile(x,.154,z,w,.064,d,sea,0)
  for(let k of [-1,1])tile(x+k*w/2,.18,z,.38,.27,d,0xd5ad7b)
  for(let n=1;n<d;n+=2.4)tile(x+Math.sin(n)*w*.24,.195,z-d/2+n,1.12,.018,.13,0x86bec0,0)
 }
 // A row of garden terraces rounds out the short northern blocks.
 for(let x of [-136,-68,0,68,136]){
  tile(x,-.62,-33,68,1.18,22,0x83966b,0)
  paving(x,-25.5,68,4.5)
  for(let side of [-1,1]){
   let c=x+side*15
   tile(c,.015,-35.6,26,.15,10,0x657f58)
   const garden=x===0||x===136||x===-136&&side===1
   if(garden){
    tile(c,.12,-35.6,23,.1,7,x===136?0xa7583d:0xafbf78)
    for(let k of [-1,1]){
     tile(c+k*6,.36,-35,8,.5,2.9,0x43684d,.24)
     for(let h=-3;h<=3;h++)tile(c+k*6+h,.69,-35+.5*Math.sin(h),.76,.38,.78,[0xffd996,0xff9e85,cream][(h+3)%3],.11)
    }
    for(let i=-2;i<=2;i++)tile(c,.24,-35+i*1.65,2.45,.13,1.4,0xead8ae)
   }else tile(c,.12,-35.6,23,.1,7,sea)
   for(let j=-3;j<=3;j++){
    let u=c+j*3.3
    if(!garden)tile(u,.19,-35+Math.sin(j+c)*1.8,1.8,.026,.16,0x92b9b3)
    if(j%2===0){tree(u,-41,2.6+.64*Math.sin(u));tree(u,-30,2.35+.5*Math.cos(u))}
    if(!garden&&j%3===0){tile(u,.22,-34,1.2,.12,1,0x80a66a,.12);tile(u,.38,-34,.46,.26,.46,0xffbc9c)}
   }
   for(let i of [-1,1])post(c+i*8,-28.2)
  }
  for(let j=-1;j<=1;j++)tile(x+j*1.9,.14,-25.5,1.23,.07,1.23,trim).rotation.y=.785
 }
 for(let x of [...canals,-102]){
  canal(x,-33,22,5.65)
  crossing(x,-25.5,false,5.5,0x486252)
 }
 canal(-102,49,58,5.6)
 crossing(-102,31.5,false,5.5,wine)
 canal(westBridge,17,122,5.4)
 crossing(westBridge,25.5,false,5.5,0x35545b)
 tile(136,.042,17.8,5.6,.08,26.4,0x66574e)
 for(let x of [133.3,138.7])tile(x,.092,17.8,.15,.06,26.4,0xf0cb94)

 for(let z=7;z<30;z+=3)tile(136,.096,z,.13,.04,1.46,0xf3d79e)
 // River walk, gallery junction and games boulevard.
 for(let x of [-68,0,68,136])paving(x,31.5,59,5.2)
 paving(-130,31.5,47,5.2)
 paving(-155.5,25.5,19,5.2)
 for(let i=0;i<=11;i++){
  let x=-149+i,z=25.5+6*i/11
  tile(x,.088,z,1.1,.09,5.7,path,0)
  for(let k of [-1,1])tile(x,.15,z+k*2.65,1.18,.046,.19,trim).rotation.y=-.499
 }
 for(let x of [-135.75]){
  tile(x,.073,13,3.6,.08,26,path)
  tile(x,.08,28.5,3.6,.08,7,path)
 }
 tile(-135.75,.088,34,3.6,.1,6,path)
 for(let x of [-161,-153,-135,-124,-113,-91,-72,-49,-23,21,49,77,94,115,155])post(x,x<-145?28.5:34.25)
 for(let x of [-158,-120,-85,-58,52,86,119,151]){
  let z=x<-145?25.5:31.5
  for(let k of [-1,1]){
   let chevron=tile(x,.157,z+k*.54,1.67,.06,.25,0x8d4930,0)
   chevron.rotation.y=-k*.68
  }
 }
 for(let x of [-161,-110])tile(x,.12,36,3.4,.14,12,path)
 for(let x of [-329,-306,-285,-242,-202,-190,-177]){
  tile(x,.083,21.5,3.3,.11,6,path)
  for(let k of [-1,1])tile(x+k*1.7,.16,21.5,.17,.23,6,gold)
 }
 for(let x of [-308,-222])tile(x,.09,30,4,.12,7,path)
 sign('← Playground',-162,25.5,2.6,()=>travel(-186,-12,57))
 sign('Riverwalk →',-114,31.5,2.6,()=>travel(-80,-18,74))
 sign('← Shops',-92,31.5,2.6,()=>travel(-128,-14,72))
 sign('Shopping →',-181,25.5,2.6,()=>switchTo(5))
}
landscapedBanks()