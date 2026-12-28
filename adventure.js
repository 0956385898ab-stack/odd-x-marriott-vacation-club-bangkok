const waterIds=['racer','spiral','raft']
function tubeAt(parent,path,r,color,opacity=1){
 return meshAt(parent,new T.TubeGeometry(path,144,r,10,path.closed),color,0,0,0,opacity)
}
function buildAdventure(s,g,f){
 const block=(...a)=>box(f,...a),circle=(...a)=>disc(f,...a),path=(points,closed=false)=>new T.CatmullRomCurve3(points.map(p=>V(...p)),closed)
 if(s.id==='mega'){
 s.track=path([[-15,2,16],[14,2,16],[26,4,12],[28,7,2],[22,13,-13],[11,17,-16],[6,16,-15],[1,3,-13],[-4,2,-12],[-9,7,-11],[-4,12,-10],[1,7,-9],[-4,2,-8],[-21,3,-8],[-27,7,-3],[-24,9,6],[-15,8,8],[-11,6,3],[-16,4,-2],[-23,3,1],[-26,2,11]],true)
 tubeAt(f,s.track,.48,navy);tubeAt(f,s.track,.26,red)
 for(let i=0;i<112;i++){let p=s.track.getPointAt(i/112),d=s.track.getTangentAt(i/112),l=V(-d.z,0,d.x).normalize()
 beam(f,p.clone().addScaledVector(l,-1.45),p.clone().addScaledVector(l,1.45),.24,butter)
 if(i%4===0)beam(f,p,V(p.x,.01,p.z),.32,0x397678)
 if(i>=96&&i<=102){let ring=hoop(f,...p.clone().add(V(0,1.87,0)).toArray(),3.35,.28,i%2?berry:aquaLight);ring.lookAt(ring.position.clone().add(d))}
 }
 for(let i=0;i<18;i++){let q=i*tau/18,x=10+9*Math.cos(q),z=3+5*Math.sin(q);block(x,1.65,z,.42,3.3,.42,wood);orb(f,x,3.7,z,1.44,i%2?green:0x659451)}
 circle(10,.1,3,8,.24,0x5ccad3);circle(10,.3,3,3.2,.3,green)
 for(let k of [-1,1]){block(k*17,2.32,18,.67,4.32,.67,navy);block(k*17,4.44,18,2,.44,2,butter)}
 block(0,.48,17,37,1,6,wood);neon(g,0,1.3,19.94,14,1.8,['SKYLINE   EXPRESS'],'#32253e','#ffdc9a')
 s.cars=Array.from({length:8},(_,i)=>{
 let car=group(g,0,0,0);box(car,0,.62,0,4,.65,3.21,i%2?berry:red,.22);box(car,0,1.19,-1.34,4,1.25,.39,navy,.12)
 for(let x of [-1.85,1.85])box(car,x,1.18,0,.32,1.14,3.15,butter)
 car.bar=box(car,0,2.4,1,3.74,.19,.2,ink);return car})
 }else if(s.id==='ufo'){
 circle(0,.15,0,22,.4,0x413967,48)
 for(let r of [10,12,19,21])hoop(f,0,.43,0,r,.14,r>13?violet:aquaLight).rotation.x=1.57
 for(let i=0;i<12;i++){let q=i*tau/12;block(20*Math.cos(q),1.3,20*Math.sin(q),2.2,2.6,2.2,navy);block(20*Math.cos(q),2.7,20*Math.sin(q),1.88,.3,1.88,aquaLight)}
 s.ship=group(g,0,10,0);disc(s.ship,0,0,0,16,.8,0x787dbc,64)
 let dome=orb(s.ship,0,.3,0,1,0x7eeaff,.32);dome.scale.set(12,6,12)
 for(let r of [11,15,16])hoop(s.ship,0,.6,0,r,.23,aquaLight).rotation.x=1.57
 for(let i=0;i<24;i++)orb(s.ship,14*Math.cos(i*tau/24),.6,14*Math.sin(i*tau/24),.5,i%2?butter:violet)
 for(let j=0;j<8;j++){let q=j*tau/8,b=box(s.ship,7*Math.cos(q),1,7*Math.sin(q),2,1,1,navy);b.rotation.y=-q;box(s.ship,b.position.x,1.6,b.position.z,1.4,.2,.88,aquaLight).rotation.y=-q}
 s.ray=meshAt(g,new T.CylinderGeometry(5,10,1,32),aquaLight,0,5,0,.2)
 for(let i=0;i<3;i++)hoop(f,-25,5,-6+i,5,.35,i%2?violet:aquaLight)
 dotField(g,260,[46,19,36],aquaLight,.18)
 }else{
 let race=s.id==='racer',spiral=s.id==='spiral'
 block(0,.06,0,s.w*2,.1,43,0xf7d199);block(0,.26,12,s.w*2-.4,.42,15,0x49cbd5,.18)
 block(0,11,-14,16,.8,5,0xff904b);for(let x of [-7,7])for(let z of [-15,-12])block(x,5.5,z,.55,11,.55,navy)
 for(let x of [-8,8]){block(x,3,16,.44,5.6,.48,wood);for(let i=0;i<6;i++){let q=i*tau/6;beam(f,V(x,6,16),V(x+2.5*Math.sin(q),5,16+2.5*Math.cos(q)),.63,green)}}
 block(-8,3.1,4,2,6,1,0x7ce3ef)
 for(let i=0;i<6;i++){let water=box(g,-8,3,4.6,1.95,.18,.16,cream);s.anim.push(t=>water.position.y=6-(t*4+i)%6)}
 s.paths=Array.from({length:race?4:1},(_,i)=>{
 let x=(i-1.5)*4.2,points=race?[[x,11,-12],[x,10,-7],[x,5,-2],[x,4,3],[x,1,8],[x,.5,13]]:spiral?[[0,11,-12],...Array.from({length:30},(_,i)=>[6*Math.sin(i*.43),10-i*.26,-3-6*Math.cos(i*.43)]),[6,2,4],[0,.5,13]]:[[0,11,-12],[-4,9,-7],[4,6,-1],[-4,3,6],[0,.5,13]]
 let c=path(points);tubeAt(spiral?g:f,c,spiral?1.95:race?1.43:3.3,spiral?aquaLight:playPalette[i],spiral?.26:1)
 tubeAt(f,c,.63,0x5bcee5)
 for(let j=0;j<9;j++){let m=orb(g,0,0,0,.19,cream);s.anim.push(t=>{m.position.copy(c.getPointAt((j/9+t*.29)%1));m.position.y+=spiral?.68:race?1.45:3.3})}
 return c})
 s.float=hoop(g,4,.75,15,race?1.3:3.36,.64,butter);s.float.rotation.x=1.57
 }
}
function motionRide(s){
 let t=s.t
 if(s.cars){
 let u=t<11?.24*ease((t-1)/10):.24+.76*ease((t-12)/21)
 s.cars.forEach((car,i)=>{let q=(1+u+(13-i*3.65)/s.track.getLength())%1,d=s.track.getTangentAt(q)
 car.position.copy(s.track.getPointAt(q))
 let up=V(0,1,0),side=V().crossVectors(up,d).normalize()
 if(car.position.z<-7&&car.position.x<2&&car.position.x>-10)side=V(0,0,1).cross(d).cross(d).normalize().negate()
 car.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side,V().crossVectors(d,side),d))
 car.bar.position.y=2.94-1.18*(ease(t)-ease(t-33))})
 }
 if(s.ship){
 let fly=ease((t-5)/3)-ease((t-12)/3),ab=ease(t/4)-ease((t-15)/4)
 s.ship.position.set(10*fly*Math.sin(t*.65),10+fly*5,6*fly*Math.cos(t*.65))
 s.ship.rotation.y=t*.45;s.ray.visible=s.running&&fly<.1;s.ray.scale.y=10;s.ray.rotation.y=t
 s.ship.children[0].visible=!s.inside&&(!s.players.length||ab>.94);s.ship.children[1].visible=!s.inside
 s.lift=ab
 }
 if(s.id==='raft'){let u=ease((t-3)/6),p=s.paths[0].getPointAt(u);s.float.position.copy(p);s.float.position.y+=3.56-2.5*ease((u-.86)/.14)}
}
function ridePosition(s,a,j){
 let t=s.t,p=a.play,slot=p.slot,x=(slot%4-1.5)*3,z=14+Math.floor(slot/4)*2,y=.6,rx=0,ry=0,rz=0,hands=.25,legs=0
 if(s.cars){
 let car=s.cars[slot>>1],pt=V(slot%2?1:-1,1.13,0).applyQuaternion(car.quaternion).add(car.position),u=ease(t)-ease(t-34)
 x=pt.x;y=.99+(pt.y-.99)*u;z=pt.z+3*(1-u);legs=1.42*u;hands=t>12&&t<30?2.65:.6
 a.root.quaternion.copy(car.quaternion);p.size=.8
 }else if(s.ship){
 let q=slot*2.4,r=2+Math.sqrt(slot)*1.85,u=s.lift||0
 x=r*Math.sin(q+t*.35*u)+s.ship.position.x;z=r*Math.cos(q+t*.35*u)+s.ship.position.z;y=.55+u*(s.ship.position.y+1.6+Math.sin(q+t));rz=u*.45*Math.sin(t+q);ry=t*u;hands=u*1.91
 if(!p.alien){p.alien=group(p.props,0,3.65,0);for(let k of [-1,1]){box(p.alien,.34*k,.33,0,.1,.72,.1,green);orb(p.alien,.34*k,.75,0,.22,0x92ff30)}}
 p.alien.visible=!!p.alienMode
 }else{
 let race=s.id==='racer',raft=s.id==='raft',q=slot*tau/6,u=ease((t-3-(race?slot*.12:raft?0:slot*.6))/6)
 let v=s.paths[race?slot:0].getPointAt(u),offset=raft?3.64:race?1.44:.72
 let w=ease((t-10.9)/1.9)
 x=v.x+(raft?2.08*Math.cos(q):0);z=v.z+(raft?2.08*Math.sin(q):0);y=v.y+offset
 if(!race&&!raft)x+=(slot-1.5)*2.4*(1-ease(u*6))
 if(!race&&!raft)x+=(slot-1.5)*2.4*ease((u-.8)*5)
 if(raft&&u>.86)y-=2.5*ease((u-.86)/.14)
 y=.55+(y-.55)*(1-w)*ease(p.transition/1.1+t);z-=w*25;if(w>.8)y+=offset*ease((w-.8)*5)+10.95*ease((w-.8)*5);legs=1.3*(1-w);hands=u>0&&u<1?2.4:.5
 if(u===1&&!p.splashed){burst(s,x,1,z,32,0xc2faff);p.splashed=true}
 }
 return [x,y,z,rx,ry,rz,hands,legs]
}
