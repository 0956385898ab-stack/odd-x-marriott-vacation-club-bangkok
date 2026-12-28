// Local coordinates per attraction. Geometry is built only when the western extension is in view.
const games={},aquaLight=0x51efee,violet=0x7751e2,berry=0xd94473,butter=0xffcc52,navy=0x222038
const playPalette=[berry,butter,aquaLight,violet,0x80c856,0xff8145]
const defines=[
 ['run','Fashion Runway',-152,56,8,16,8],['fans','Front Row',-163,56,3,14,7],
 ['mystery','The Mystery Claw',-134,49,9,9,6],['king','Royal Throne',-114,49,8,9,1],['disco','Disco Plaza',-125,67,18,8,15],
 ['racer','Rainbow Racer',-329,-3,12,22,4],['spiral','Extreme Spiral',-306,-3,10,22,4],['raft','Family Raft',-285,-3,10,22,6],
 ['mega','Mega Roller Coaster',-242,-3,32,22,16],
 ['claw','Human Claw',-202,-14,7,10,4],['cake','Birthday Cake',-190,-14,7,10,5],['keys','Giant Keyboard',-177,9,7,10,6],
 ['cannon','Human Cannon',-202,9,7,10,6],['bounce','Trampoline',-190,9,6,10,4],['sumo','Sumo Arena',-177,-14,5,10,2],
 ['ufo','UFO Invasion',-308,54,33,23,16],['space','Zero Gravity',-222,54,51,23,30]]
for(let [id,title,x,z,w,d,cap] of defines)games[id]={id,title,x,z,w,d,cap,players:[],t:0,running:false,mode:0,anim:[],theme:0}
const playMats=new Map()
function meshAt(parent,geo,col,x,y,z,opacity=1){
 const key=col+'-'+opacity
 if(!playMats.has(key))playMats.set(key,new T.MeshStandardMaterial({color:col,transparent:opacity<1,opacity,depthWrite:opacity===1,roughness:.39,side:T.DoubleSide}))
 let m=new T.Mesh(geo,playMats.get(key));parent.add(m);m.position.set(x,y,z);return m
}
function disc(g,x,y,z,r,h,c,n=24){return meshAt(g,new T.CylinderGeometry(r,r,h,n),c,x,y,z)}
function orb(g,x,y,z,r,c,op=1){return meshAt(g,new T.SphereGeometry(r,16,12),c,x,y,z,op)}
function hoop(g,x,y,z,r,w,c){return meshAt(g,new T.TorusGeometry(r,w,7,44),c,x,y,z)}
function dotField(g,n,ranges,c,size){
 let coords=[]
 for(let i=0;i<n;i++)coords.push(...ranges.map(v=>(Math.random()-.5)*v))
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 let obj=new T.Points(geo,new T.PointsMaterial({size,color:c,transparent:true,opacity:.87}));g.add(obj);return obj
}
function makeAttraction(s,base){
 const {id,x,z,w,d}=s,root=s.root=group(scene,x,0,z),fixed=group(base,x,0,z)
 const b=(...a)=>box(fixed,...a),disk=(...a)=>disc(fixed,...a),ball=(...a)=>orb(fixed,...a),ringAt=(...a)=>hoop(fixed,...a)
 function ticker(fn){s.anim.push(fn)}
 function glass(X,Y,Z,W,H,D){return meshAt(root,new T.BoxGeometry(W,H,D),0x94eeff,X,Y,Z,.135)}
 function lamps(y,z,n,c){for(let i=-n;i<=n;i++)b(i*.85,y,z,.29,.29,.27,i%2?c:cream)}
 if(id==='run'){
 root.scale.x=fixed.scale.x=1.28;root.scale.z=fixed.scale.z=1.18; b(0,.37,0,10,.74,26,ink);b(0,.76,0,6,.08,26,wine)
 b(0,4,-11,12,8,.6,navy);neon(root,0,6,-10.4,9.3,2.1,['FASHION WEEK'],'#281623','#ffdeb1')
 for(let k of [-1,1]){
 b(k*3,.81,0,.13,.07,26,gold);b(k*5,4,-10,1.2,8,.32,wine)
 for(let j=-8;j<=10;j+=3)ball(k*4.4,.92,j,.19,butter)
 let light=meshAt(root,new T.ConeGeometry(2.17,9,16),0xffe3a0,k*2,5,-2,.13)
 ticker(t=>{light.position.z=-7+14*(ease(t%8/3)-ease((t%8-5)/3));light.rotation.z=k*.35+.24*Math.sin(t)})
 b(k*4.4,8,-2,.75,.78,1,ink);b(k*4.4,7.6,-2,.68,.16,.85,butter)
 }
 b(0,8,-10,9,.18,.23,ink)
 for(let k of [-1,1]){let u=k*3.9
 b(u,1.45,11,.88,1.45,.79,ink);b(u,2.54,11,1,1,.9,cream);b(u,3,11,1.13,.42,1,ink)
 b(u,2.48,10.46,1,.67,.36,ink);let flash=orb(root,u,2.91,10.25,.45,0xfffced);ticker(t=>flash.visible=s.running&&!reduced&&t%8>4&&t%8<4.18)}
 }else if(id==='fans'){
 for(let i=-3;i<=3;i++){b(0,.58,i*3,2.8,1.1,2.2,wine);b(-1.24,1.57,i*3,.4,1.66,2.22,navy)}
 }else if(id==='mystery'){prizeCabinet(s,root,fixed)
 }else if(id==='king'){
 b(0,.15,1,10,.3,10,wine)
 for(let i=0;i<3;i++)b(0,.3+i*.31,0,9-i*1.2,.32,7-i,gold)
 b(0,3.7,-1.7,5,6,1,gold);b(0,3.75,-1.2,4.36,5,.8,wine);b(0,1.32,0,5,1,3.5,wine)
 for(let k of [-1,1]){b(k*2.35,1.87,0,.74,1.77,4,gold);ball(k*2.35,2.88,1.63,.51,butter);b(k*4,4,-3,2,8,.4,wine)}
 for(let j=-2;j<=2;j++){let y=7+Math.abs(j%2)*.44;b(j,y,-1.72,.82,1,.5,butter).rotation.z=.78;ball(j,y+.72,-1.72,.21,red)}
 meshAt(root,new T.ConeGeometry(3,10,12),butter,0,5,0,.095)
 }else if(id==='disco'){
 b(0,.23,0,33,.46,12,ink)
 for(let i=-7;i<=7;i++)for(let k=-2;k<=2;k++){
 let tile=box(root,i*2,.49,k*2,1.92,.1,1.92,berry)
 ticker(t=>tile.material=mats[playPalette[(Math.floor(t*2)+i+10+k+s.theme*2)%6]]||tile.material)
 }
 for(let c of playPalette)b(0,.16,0,.1,.1,.1,c)
 let globe=group(root,0,6.4,-2);orb(globe,0,0,0,1.45,0xb0cced)
 for(let i=0;i<48;i++){let u=i*tau/12,v=Math.floor(i/12)*.58-.9;box(globe,1.46*Math.cos(u)*Math.cos(v),1.45*Math.sin(v),1.46*Math.sin(u)*Math.cos(v),.39,.39,.39,playPalette[i%6])}
 ticker(t=>globe.rotation.y=t)
 for(let k of [-1,1]){b(k*15,2,-4,2.2,4,2,ink);for(let y of [1.1,2.8])ringAt(k*15,y,-2.98,.61,.14,cream)}
 }else if(id==='claw'){
 b(0,.7,0,11,1.4,7,berry);b(0,4,-3.46,10,7,.3,0x4a2d61)
 for(let k of [-1,1])b(k*5,4,0,.38,7.4,7,butter)
 b(0,8,-3,11,.8,1,berry);lamps(8,3.52,5,gold);glass(0,4,3.31,10,6,.1)
 s.hook=group(root,0,6.5,0);s.wire=box(root,0,7,0,.13,1,.13,cream)
 for(let k of [-1,1])box(s.hook,k*.53,-.52,0,.19,1.27,.28,cream).rotation.z=k*.55
 b(4,.5,4,2.2,1,2,ink)
 }else if(id==='cake'){
 for(let j=0;j<3;j++){let r=5.66-j*1.62;disk(0,1+j*1.63,0,r,1.87,0xf4979c);disk(0,1.89+j*1.63,0,r+.1,.34,cream)
 for(let i=0;i<12;i++)ball(r*.94*Math.cos(i*tau/12),2.15+j*1.63,r*.94*Math.sin(i*tau/12),.26,red)}
 s.flames=[];for(let i=-1;i<=1;i++){b(i,6,0,.34,1.56,.34,playPalette[i+2]);s.flames.push(orb(root,i,6.98,0,.31,butter))}
 }else if(id==='keys'){
 s.keys=[];b(0,.25,0,11.8,.5,10,navy)
 for(let j=0;j<12;j++){let u=(j%4-1.5)*2.78,v=(Math.floor(j/4)-1)*3
 let key=box(root,u,.81,v,2.61,.86,2.79,cream);s.keys.push(key)
 let label=neon(key,0,.46,0,1.27,1.2,['QWERASDFZXCV'[j]],'#fff0cf','#31284a');label.rotation.x=-1.57}
 }else if(id==='cannon'){
 for(let k of [-1,1]){let wheel=disk(-2,1.45,2+k*1.25,1.4,.4,gold);wheel.rotation.x=1.57}
 let tube=disk(-2,2.63,2,1.51,5,navy);tube.rotation.z=-.58
 disk(-.62,4.75,2,1.78,.6,red).rotation.z=-.58
 for(let i=0;i<3;i++)disk(3,.23+i*.09,-2,2.5-i*.68,.14,i%2?cream:red)
 }else if(id==='bounce'||id==='sumo'){
 disk(0,.8,0,5.55,1.4,id==='sumo'?red:aqua);disk(0,1.56,0,5.1,.24,id==='sumo'?0xeab567:navy)
 ringAt(0,1.64,0,5.22,.43,id==='sumo'?gold:aquaLight).rotation.x=1.57
 ringAt(0,1.7,0,3.55,.08,cream).rotation.x=1.57
 if(id==='bounce')for(let k of [-1,1])disk(k*4.8,1.63,-3,1.4,2.54,berry)
 }else if(id==='space'){buildGalaxy(s,root,fixed);root.scale.x=fixed.scale.x=1.48}else buildAdventure(s,root,fixed)
 const labelZ=id==='mega'?z+22:id==='space'?z+15:id==='run'?z+15:id==='fans'?z+10:id==='disco'?z+6:z+d*.73
 sign(s.title,x,labelZ,.45,()=>chosen?window.joinPlay(chosen,id):showGame(id))
 let node=signs.at(-1).node;node.dataset.play=id;node.classList.add('playSign')
 s.label=node
}

function buildGalaxy(s,root,fixed){
 const sky=box(root,0,-.28,0,69,.55,48,0x100e2c)
 sky.material=new T.ShaderMaterial({uniforms:{phase:{value:0}},vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec2 v;uniform float phase;
 float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
 void main(){vec2 p=v-.5;float wave=p.y+.54*p.x+.044*sin(p.x*13.+phase);
 float f=exp(-7.*abs(wave))*(.5+.5*noise(floor(v*260.)));
 vec3 c=mix(vec3(.043,.047,.155),vec3(.295,.12,.54),f);
 c+=vec3(.025,.19,.36)*exp(-13.*abs(wave+.12));
 if(noise(floor(v*vec2(310.,190.)))>.993)c+=vec3(.6);
 gl_FragColor=vec4(c,1.);}`})
 s.sky=sky
 let dome=orb(root,0,0,0,1,0x8274e5,.066);dome.scale.set(26,10,18)
 for(let i=0;i<3;i++){let rim=hoop(root,0,.25,0,25+i*.77,.12,i===0?aquaLight:violet);rim.rotation.x=1.57;rim.scale.y=.73}
 for(let k of [-1,1]){
 let arc=meshAt(root,new T.TorusGeometry(25,.115,8,72,Math.PI),0x807acc,0,.3,0);arc.scale.y=.39;arc.rotation.x=k*.56
 for(let i=-2;i<=2;i++){let u=i*.41;box(fixed,k*26*Math.cos(u),.51,18.4*Math.sin(u),1.72,.94,2.7,0x4e5283).rotation.y=-k*u;box(fixed,k*26*Math.cos(u),1,18.4*Math.sin(u),1.06,.12,2,aquaLight).rotation.y=-k*u}
 }
 s.planets=[[-14,3,-5,3.33,0x7845dd],[0,3,3,2.28,0x1689c3],[14,4,-4,3.03,0xed8351]]
 for(let [x,y,z,r,c] of s.planets){
 let p=group(root,x,y,z);orb(p,0,0,0,r,c)
 for(let i=0;i<3;i++){let m=hoop(p,0,0,0,r*(1.26+i*.11),.084,i===1?cream:aquaLight);m.rotation.set(1.22,.32,.17)}
 for(let j=0;j<10;j++)orb(p,Math.cos(j*2.4)*r*.91,Math.sin(j*1.3)*r*.65,.51*r,.12+j%3*.1,cream,.54)
 s.anim.push(t=>{p.position.y=y+.35*Math.sin(t*.53+x);p.rotation.z=.25*Math.sin(t*.3+x)})
 }
 s.hole=group(root,-19,2.5,8);orb(s.hole,0,0,0,2.03,0x060019)
 for(let i=0;i<6;i++){let h=hoop(s.hole,.18*Math.sin(i),0,0,2.19+i*.26,.09,i%2?0xaa73ff:0x54ccff);h.rotation.x=.5+i*.16}
 let spark=dotField(s.hole,260,[8,7,2],0xbecaff,.12)
 const dust=dotField(root,innerWidth<700?290:870,[66,13,39],0xffe3fe,.081)
 s.props=[];for(let i=0;i<7;i++){
 let obj=group(root,-24+i*8,2,11*(i%2?1:-1)),p=(...v)=>box(obj,...v)
 if(i===0){p(0,0,0,1.55,.16,1.5,ink);p(0,.8,-.67,1.52,1.57,.18,violet);p(0,-.45,0,.2,1,.2,cream);p(0,-1,0,1.58,.16,.35,cream)}
 if(i===1){p(0,0,0,1.82,.12,1.32,cream);p(0,.72,-.6,1.79,1.36,.13,navy);p(0,.71,-.51,1.59,1.14,.04,aquaLight)}
 if(i===2){disc(obj,0,0,0,.56,1.08,cream);hoop(obj,.58,0,0,.37,.083,cream);disc(obj,0,.55,0,.45,.04,wood)}
 if(i===3)for(let j=0;j<3;j++)p(j*.5,0,0,1,.05,1.48,cream).rotation.z=j*.47
 if(i===4){orb(obj,0,0,0,.98,cream);p(0,0,.56,1.68,1.05,.88,navy,.32)}
 if(i===5){p(0,0,0,1.28,1.38,.56,berry);p(0,.42,0,2.26,.56,.62,berry)}
 if(i===6)orb(obj,0,0,0,1.23,0x74d3c7)
 s.props.push(obj);let home=obj.position.clone()
 s.anim.push(t=>{let {fly,until}=obj.userData
 if(fly?.play?.id==='space'&&t<until&&s.running){let p=fly.root.position;obj.position.lerp(V((p.x-s.x+2)/1.48,p.y+1.2,p.z-s.z),.15);obj.rotation.y=t;return}
 obj.userData.fly=null;obj.position.lerp(home,.14);obj.position.y=2.72+1.04*Math.sin(t*.63+i);obj.rotation.set(.22*t,.42*Math.sin(t),t*.37+i)})
 }
 s.anim.push(t=>{s.hole.rotation.z=t;spark.rotation.z=t;dust.rotation.y=.085*Math.sin(t*.2);sky.material.uniforms.phase.value=t*.17})
}
let built=false
function buildWest(){
 if(built)return;built=true
 let base=group(scene,0,0,0)
 box(base,-256,-.7,26,172,1,104,0x1e2240)
 box(base,-256,-.13,-12,172,.24,64,0xe9d9ca)
 box(base,-256,-.06,25,172,.14,10,0x474659)
 for(let i=0;i<43;i++)box(base,-340+i*4,.05,25,2,.04,.17,cream)
 for(let z of [20,30])box(base,-256,.06,z,172,.12,.51,butter)
 for(let x of [-209,-195,-183,-171])box(base,x,.01,-3,.3,.1,45,0xd1b89e)
 for(let x of [-201,-188,-177])box(base,x,.02,-2,10,.11,.34,0xd1b89e)
 box(base,-136,-.11,58,68,.29,34,0x514047);box(base,-136,.06,55,68,.11,29,0x46353e)
 for(let x=-168;x<-102;x+=4)box(base,x,.135,42,3.76,.05,.33,gold)
 for(let s of Object.values(games))makeAttraction(s,base)
 consolidate(base)
 sign('ADVENTURE WORLD',-307,22,.4);sign('COSMIC WORLD',-265,29,.4)
 sign('Fashion Plaza ↓',-158,28,.6,()=>switchTo(6));sign('Shopping ↑',-164,38,.6,()=>switchTo(5))
 sign('Zero Gravity ↓',-230,28,.6,()=>switchTo(8));sign('Adventure ↑',-245,32,.6,()=>switchTo(7))
 refreshSigns()
}
