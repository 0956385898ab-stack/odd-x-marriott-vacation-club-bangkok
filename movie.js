// Live, server-timed vignettes. Each rig is owned by its round and removed on exit.
function filmRig(root,h){
 const m=h.mode,ivory=0xfff0cb,blue=0x203458,red=0xff4941,gold=0xffbd32,teal=0x4deac8,dark=0x19132c
 const B=(...args)=>box(...args),O=(...args)=>roundJP(...args),G=(p,x=0,y=0,z=0)=>group(p,x,y,z)
 const {sin,cos,PI}=Math,clamp=x=>Math.max(0,Math.min(1,x)),loop=x=>x-Math.floor(x)
 const at=G(root),bits=[],actors=[]
 function car(cop){
  const g=G(root),paint=cop?ivory:red
  B(g,0,.78,0,5.3,1.01,2.58,paint,.24);B(g,0,1.28,0,3,.33,2.35,cop?blue:dark)
  B(g,1.31,1.7,0,.13,.79,2.21,teal).rotation.z=.32
  B(g,-2.28,1.47,0,.57,.18,2.74,dark)
  for(const d of [-1,1]){
   B(g,2.65,.88,d*.76,.1,.34,.56,gold)
   for(const j of [-1,1]){O(g,j*1.65,.55,1.27*d,.61,.61,.22,dark);O(g,j*1.65,.55,1.48*d,.29,.29,.06,ivory)}
   if(cop)B(g,-1.27,1.74,d*.48,.47,.51,.81,d<0?red:0x468bff)
  }
  return g
 }
 function umbrella(p){
  const g=G(p)
  for(let j=-5;j<=5;j++)B(g,j*.59,5.3-j*j*.042,0,.68,.51,2.05,[red,gold,teal,ivory][(j+5)%4],.18)
  for(const d of [-1,1])B(g,d*1.54,3.26,0,.075,3.6,.07,ivory).rotation.z=-d*.74
  return g
 }
 const canopy=umbrella(at);canopy.visible=false
 const rotor=G(at),hat=G(at)
 if(m===5||m===6){
  for(let i=0;i<4;i++)actors.push(car(m===5?i!==1:i!==0))
  for(let d of [-1,1])B(at,-2.83,.73,d*.75,2.4,.36,.39,gold).name='exhaust'
  if(m===6){
   const rescue=G(root);bits.push(rescue)
   O(rescue,0,0,0,2.4,.94,1,red);B(rescue,-2.7,0,0,3.1,.31,.36,ivory)
   B(rescue,1.36,.18,.75,1,.72,.47,teal)
   B(rescue,0,-1.7,0,.12,3.4,.12,gold)
   bits.push(B(rescue,0,1,0,7,.13,.21,dark))
   const bars=G(root);bits.push(bars)
   for(let i=-3;i<=3;i++)B(bars,i*.85,2.7,0,.16,5.4,.21,blue)
   for(const j of [.22,5.12])B(bars,0,j,0,5.52,.35,.26,blue)
  }
  if(m===5){B(hat,0,.11,0,1.9,.35,1.78,blue);B(hat,0,0,.85,1.8,.12,.93,dark);B(hat,0,.12,.91,.33,.33,.08,gold).rotation.z=.78}
  else{O(at,1.2,2,.56,.63,.76,.6,0xa5642f);B(at,1.2,2.8,.56,.65,.23,.5,gold)}
 }
 if(m===7){
  const cow=G(root);actors.push(cow)
  B(cow,0,0,0,2.6,1.5,1.25,ivory,.31);B(cow,1,.6,0,1.2,1.18,1.4,ivory,.2);B(cow,1.28,.4,.68,1,.54,.37,0xff99aa)
  for(const d of [-1,1]){
   B(cow,d*.71,.24,.62,.61,.87,.16,dark);B(cow,1+d*.32,.9,.71,.14,.19,.07,dark)
   for(const j of [-1,1])B(cow,d*.83,-.88,j*.4,.35,.79,.36,dark)
  }
 }
 if(m===8){
  for(const dx of [-1,1]){
   const trash=G(root,219+dx*15,.21,111)
   B(trash,0,.65,0,1.62,1.34,1.24,0x567964);B(trash,0,1.42,0,1.77,.19,1.4,teal)
   for(const v of [-1,1])O(trash,v*.58,0,.42,.22,.22,.22,dark)
  }
  for(let j=0;j<20;j++){
   const g=G(root);actors.push(g)
   B(g,0,1.02,0,.96,1.24,.6,[blue,0x9c4b40,0x63496d][j%3])
   B(g,0,2.02,0,1.13,.99,.95,0x9bd591,.14)
   for(const d of [-1,1]){
    B(g,.25*d,2,.49,.19,.18,.08,red);B(g,d*.25,.34,0,.31,.69,.41,dark)
    B(g,.55*d,1.32,.51,.29,.32,1.21,0x73b684)
   }
   B(g,0,1.79,.5,.4,.11,.08,dark)
  }
  O(rotor,0,0,0,.92,.67,.69,0xc66e20)
  for(const d of [-1,1]){O(rotor,d*.72,0,.3,.38,.38,.36,gold);B(rotor,d*1.14,0,.3,.57,.15,.16,ivory)}
 }
 if(m===9){
  B(at,0,0,0,17,.44,9,0x5f244b);B(at,0,4,-3.8,17,8,.42,dark)
  for(let j=-4;j<=4;j++){B(at,j*2,4,-3.55,1.78,7.25,.12,j%2?0x413153:0x721f49);B(at,j*2,6.3,-3.36,.22,1.09,.32,gold)}
  for(let d of [-1,1]){B(at,6*d,3.1,-2,1,6,1,0x98532f);O(at,6*d,6.3,-2,.76,.82,.7,gold)}
  for(let j=0;j<6;j++){
   const g=G(at);actors.push(g)
   O(g,0,.59,0,.85,1,.75,ivory);B(g,0,.1,0,1.62,.8,1.37,ivory,.21)
   for(const d of [-1,1])O(g,.28*d,.68,.72,.13,.22,.07,dark)
  }
  for(let j=0;j<5;j++){
   const g=G(at);bits.push(g)
   if(j===0)for(const d of [-1,1]){B(g,d*3,1,0,2,.45,2,gold);B(g,d*3,2,-.86,2,2,.42,red)}
   if(j===1){O(g,0,0,0,1.45,1.15,1.1,dark);for(let i=-4;i<=4;i++)if(i){B(g,i*.62,0,0,.19,3,.21,dark).rotation.z=i*.38;O(g,i*.22,.14,1,.09,.13,.09,red)}}
   if(j===3)B(g,0,0,0,12,.49,4,0x9e416c)
   if(j===4){O(g,0,0,0,4,3,2,0x448b7f);for(const d of [-1,1])O(g,d*1.5,1,1.8,.5,.5,.2,gold);for(let i=-3;i<=3;i++)B(g,i*.6,-.8,1.9,.45,.64,.28,ivory)}
  }
 }
 if(m>=10&&m<=12){
  if(m===10){B(at,1,1.38,0,.22,2.5,.19,ivory);O(at,1,2.88,0,.66,.87,.19,ivory)}
  if(m===11){B(at,0,1,-1.25,3,2.33,.81,ivory);O(at,0,.43,0,1.85,.76,1.61,ivory);O(at,0,.96,0,1.42,.35,1.32,teal)}
  if(m===12){B(at,0,.86,0,3,1.46,2.6,0xb78242);for(let j=0;j<4;j++)B(at,0,.35+j*.4,0,3.13,.12,2.71,gold);for(let j=-1;j<=1;j++)O(at,j*.88,1.64,.7,.75,.45,.74,j?ivory:teal)}
 }
 if(m===13)for(let i=0;i<13;i++)B(root,230,1+i*1.6,-5.05,7.7,.15,.8,i%2?gold:teal)
 if(m===14){
  B(rotor,0,.28,0,5.4,1.21,2.4,red,.48);B(rotor,-3.6,.94,0,4.6,.54,.57,ivory)
  B(rotor,-5.65,1.47,0,.47,1.96,.35,red);B(rotor,-1.46,2.13,0,.39,3.8,.36,blue)
  B(rotor,1.95,1.67,0,.35,2.03,2.17,teal).rotation.z=.33
  B(rotor,0,3.75,0,4,.3,2.3,red)
  bits.push(B(rotor,0,4.24,0,10,.13,.36,dark))
  for(const d of [-1,1])B(rotor,0,-.43,d,4.94,.18,.26,dark)
 }
 if(m===15){
  B(at,0,.3,0,5,.6,2.8,0x9f552a)
  for(const d of [-1,1])B(at,0,.7,d*1.34,5.1,.75,.23,0xe8ad51)
  O(rotor,0,0,0,3,1,1.4,0x417452);B(rotor,2,.1,0,3,.85,1.81,0x77a948)
  for(const d of [-1,1]){O(rotor,.82,.72,d*.76,.32,.37,.33,gold);for(let j=0;j<7;j++)B(rotor,1+j*.39,.07,d*.93,.24,.31,.11,ivory)}
 }
 const sparks=Array.from({length:24},(_,i)=>B(root,0,0,0,m===7?1.1:.32,.22,.14,[gold,teal,ivory,red][i%4]))
 return (state,now,a)=>{
  const t=(now-state.start)/1000,u=clamp(t*1000/(state.end-state.start)),phase=2*PI*u,age=state.at?(now-state.at)/1000:99,k=clamp(1-age/3),jump=Math.abs(sin(PI*4*u)),floor=state.floor??state.seed%5
  let [x,z]=state.site,y=.18,dy=0,angle=0
  canopy.visible=false
  if(m<7){
   const turn=phase+.29*sin(PI*k),dir=cos(turn)>0?1:-1
   x=214+26*sin(turn);z=2.8*cos(turn);dy=.93
   actors.forEach((g,i)=>{g.position.set(x+(i?dir*((m===5?1:-1)*(5.7+i*3)+(m===5?-1:1)*k*2):0),.12,i?z*.32+(i%2?1:-1)*1.6:z);g.rotation.y=dir>0?0:PI})
   at.rotation.y=dir>0?0:PI
   hat.position.y=dy+a.body.position.y+2.04*a.body.scale.y*(a.niuHeight||1)
   hat.scale.setScalar(a.body.scale.y/1.6);hat.rotation.y=-at.rotation.y
   for(const o of at.children)if(o.name==='exhaust'){o.visible=k>0;o.scale.x=1+sin(t*24)*.29}
   if(m===6){
    const finale=state.steps?0:state.seed%4,f=clamp((u-.76)/.24)
    bits[0].visible=finale===3&&f>0;bits[1].rotation.y=t*24
    bits[2].visible=finale===1&&f>0
    if(finale===3){dy+=f*10;bits[0].position.set(x,y+dy+5+(1-f)*4,z)}
    if(finale===2){z+=f*42;y+=sin(f*PI)*4;actors[0].position.set(x,y,z);angle=sin(f*PI)*.55}
    if(finale===1)bits[2].position.set(x,10*(1-f),z+1.55)
   }
  }else if(m===7){
   const lift=sin(PI*u)
   x=252-23*lift+5*sin(phase*3);z=4.5+35*u;y+=lift*(state.at?13:18)+jump
   canopy.visible=!!state.at;angle=state.at?.16*sin(t*3):sin(phase*4)*1.34
   actors[0].position.set(x+4*cos(t),y+3,z-2);actors[0].rotation.z=sin(t*2)
  }else if(m===8){
   x=219+27*sin(phase);z=111;y+=jump*.8+2*clamp(1-Math.abs(Math.abs(x-219)-15)/3);angle=.15*sin(t*10)
   const dir=cos(phase)>0?1:-1
   rotor.visible=k>0;rotor.position.set(-dir*(3+age*2),3*sin(PI*k)+1,0)
   actors.forEach((g,j)=>{g.position.set(x-dir*(3+j%5*1.8+2*sin(t+j)+5*k),.15+.47*Math.abs(sin(7*t+j)),z+Math.floor(j/5)*1.3-2);g.rotation.z=.19*sin(t*8+j)})
   if(u>.81&&!state.steps)y+=3*sin((u-.81)/.19*PI)
  }else if(m===9){
   y=11;dy=1+.6*sin(t*3);angle=floor===3?PI:.12*sin(t*5)
   if(floor===3)dy=5
   bits.forEach((g,j)=>{g.visible=j===floor;g.position.set(0,j===3?6:3+sin(t*2),-1.6);g.rotation.z=j===0?t:0})
   actors.forEach((g,j)=>{g.visible=floor===2;g.position.set((j-2.5)*2.2,1.3+sin(t*4+j),-1);g.rotation.z=sin(t*3+j)*.45})
  }else if(m<=12){
   z=153+18*u;x=222+sin(phase)*1.5;y=3.8+jump*.5
   if(m===10){at.rotation.z=sin(t*6)*.7;angle=.4*sin(t*6)}
   if(m===11){dy=.6;angle=phase*4}
   if(m===12){dy=.4;angle=.22*sin(t*5)}
   dy+=k*2
  }else if(m===13){
   const top=state.at?clamp((state.at-state.start)/13500):1
   const start=Math.min(13.5,state.at?(state.at-state.start)/1000:13.5),down=clamp((t-start)/Math.min(9,24-start))
   x=230+5*down;z=-3.6+9*down;y+=21*Math.min(top,t/13.5)*(1-down)+2*sin(PI*down)
   canopy.visible=down>0&&down<1;angle=.15*sin(t*6)
  }else if(m===14){
   const drop=state.at?clamp(age/6):0
   const flightTime=state.at?(state.at-state.start)/30000:u
   x=223+29*cos(2*PI*flightTime);z=27+16*sin(2*PI*flightTime)*(1-drop);y+=(sin(PI*flightTime)*19+1)*(1-drop)
   bits[0].rotation.y=t*27;rotor.visible=!state.at;canopy.visible=!!state.at&&drop<1
  }else{
   x=213+32*sin(phase+.32*sin(PI*k));z=132-7*cos(phase+.32*sin(PI*k));y=.45+.4*jump;dy=.47
   rotor.position.set(-(cos(phase)>0?1:-1)*(6+k*6),.15,0);rotor.rotation.y=cos(phase)>0?0:PI
  }
  at.position.set(x,y,z)
  sparks.forEach((o,j)=>{
   const v=loop(t*.63+j*.618)
   o.visible=!reduced&&(m===7||m===15||k>0||u>.86||m===10)
   o.position.set(x+(m===7?13*(.5-v):v*5*sin(j*5)),y+(m===7?j%8:5*sin(v*PI)),z+cos(j)*v*3)
   o.rotation.z=t*4+j
  })
  return [x,y+dy,z,reduced?0:angle]
 }
}
