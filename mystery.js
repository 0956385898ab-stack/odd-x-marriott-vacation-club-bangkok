const prizes=['Giant Potion','Mini Potion','Dinosaur','Alien','Robot','Ghost','Giant Head','Rainbow','Angel Wings','Mystery Crown','Floating Cloud','Mini UFO','Rainbow Halo','Galaxy Halo','Flower Hat','Dinosaur Pet','Mystery Pet','Giant Balloon','Magic Cape']
function prizeCabinet(s,g,f){
 box(f,0,.1,0,17,.28,15,navy);box(f,0,2,0,15,3.6,9,berry)
 box(f,0,6,-4.5,15,10,.55,0x39234d)
 for(let k of [-1,1])for(let z of [-4,4])box(f,k*7.2,6,z,.5,11,.54,butter)
 meshAt(g,new T.BoxGeometry(14,7,.12),aquaLight,0,7,4,.1)
 neon(g,0,11,-3.95,14,2,['THE MYSTERY CLAW'],'#3d1438','#ffe8ad')
 box(f,5,1.8,4.5,3,2.3,.35,ink)
 s.boxes=[]
 for(let i=0;i<15;i++){let x=(i%5-2)*2.5,z=(Math.floor(i/5)-1)*2.5,c=playPalette[i%6],b=group(g,x,4.25,z);s.boxes.push(b)
 if(i%2)orb(b,0,0,0,.77,c);else{box(b,0,0,0,1.44,1.24,1.4,c);box(b,0,0,0,.23,1.36,1.44,butter);box(b,0,.52,0,1.57,.28,1.56,cream)}
 }
 s.grip=group(g,0,9,0);disc(s.grip,0,0,0,.6,.55,butter)
 for(let k of [-1,1])box(s.grip,k*.68,-.64,0,.22,1.46,.28,cream).rotation.z=k*.44
 for(let i=-6;i<=6;i++){let lamp=orb(g,i,3.28,4.54,.18,aquaLight);s.anim.push(t=>lamp.visible=Math.sin(i+t*6)>-.45)}
 s.col=s.row=0
}
function mysteryMotion(s){
 let t=s.t,b=s.boxes[s.col+2+5*(s.row+1)],x=s.col*2.5,z=s.row*2.5,u=ease((t-2.6)/1.5),v=ease((t-4.8)/1.1)
 let h=ease(t/1.35)-ease((t-1.35)/1.25)
 s.grip.position.set(x+(5-x)*(u-v),9-3.45*h,z+(4-z)*(u-v))
 if(t>1.35&&t<5.95)b.position.set(x+(5-x)*u,7.7-3.45*h-6*ease((t-4.1)/.7),z+(5-z)*u)
 else b.position.set(x,4.25,z)
 if(t>=4.8&&s.winner){let a=s.winner;s.winner=null;burst(s,5,2,5,44);awardPrize(a)}
}
async function awardPrize(a){
 const mine=club.member()&&club.uid(a)===club.current()
 try{
 let pick=mine?(await club.save('draw',{})).pick:Math.floor(Math.random()*19)
 if(!mine)(a.demoPrizes??=new Set()).add(pick)
 club.toast(a.name+' · '+prizes[pick]+(mine?' · Saved':' · Temporary'))
 if(activeGame===games.mystery&&!dialog.open)window.mysteryShelf(a,pick)
 }catch(e){club.toast(e.message)}
}
window.mysteryShelf=(a,fresh)=>{
 const id=club.uid(a),mine=club.member()&&id===club.current()
 openPanel();add(content,'small',mine?'MY MYSTERY COLLECTION':'TEMPORARY · THIS VISIT')
 add(content,'h2',fresh!=null?'★ '+prizes[fresh]:'Mystery Collection')
 const equip=async i=>{if(mine){try{await club.save('magic',{id:i})}catch(e){club.toast(e.message);return}}else a.previewMagic=i;dialog.close();render(0)}
 for(let i of mine?club.all('mystery').filter(r=>r.author===id).map(r=>r.data.pick):a.demoPrizes||[]){
 actionButton(content,(i<8?'Transform · ':'Equip · ')+prizes[i],()=>equip(i)).className='chip'}
 actionButton(content,'Unequip · Restore Original',()=>{if(!mine)delete a.previewMagic;if(mine)equip(-1);else{dialog.close();render(0)}}).className='chip'
}
window.magicTick=a=>{
 let i=a.previewMagic??club.one('magic',club.uid(a))?.pick??-1
 a.magicScale=i===0?(a.seat||['mega','claw','mystery','racer','raft','king','fans'].includes(a.play?.id)?1.14:2):i===1?.5:1
 if(i===a.magicId&&a.magicLook===a.lookKey){if(a.charm)a.charm.position.y=.06*Math.sin(elapsed*3);return}
 a.magicId=i;a.magicLook=a.lookKey;a.charm?.removeFromParent();a.charm=null
 for(let [m,mat] of a.oldMaterials||[]){m.material.dispose();m.material=mat}
 a.oldMaterials=[]
 if(i<0)return
 if([5,7].includes(i))a.body.traverse(m=>{if(!m.isMesh)return;a.oldMaterials.push([m,m.material]);m.material=m.material.clone();if(i===5){m.material.transparent=true;m.material.opacity=.42}else m.material.color.setHex(playPalette[a.oldMaterials.length%6])})
 let g=a.charm=group(a.body,0,0,0),b=(...p)=>box(g,...p),o=(...p)=>orb(g,...p)
 g.name='garment';if([2,3,4,6].includes(i)){
 let c=i===2?green:i===3?0x94ef71:i===4?0x8191b6:0xfff7ed,w=i===6?1.58:1.15
 b(0,1.8,0,w,w,w,c,.16)
 for(let k of [-1,1]){b(k*w*.22,1.88,w*.51,.145,i===3?.31:.17,.07,ink);if(i===3){b(k*.38,2.57,0,.08,.59,.08,c);o(k*.38,2.9,0,.13,berry)}}
 if(i===2){b(0,1.52,.68,.95,.38,.63,c);for(let j=0;j<5;j++)b(0,2.41-j*.39,-.46-j*.14,.27,.29,.32,butter).rotation.x=.7;b(0,.62,-.8,.44,.42,1.16,c)}
 if(i===4){b(0,1,0,.84,.7,.71,c);b(0,1,.39,.38,.22,.09,aquaLight)}
 }
 if(i===8)for(let k of [-1,1])for(let j=0;j<6;j++)b(k*(.52+j*.2),1.1+j*.16,-.39,.28,1.5-j*.14,.23,j%2?cream:butter).rotation.z=-k*.56
 if(i===9)for(let j=-2;j<=2;j++)b(j*.23,2.42,0,.23,j%2?.42:.67,.82,butter)
 if(i===10)for(let j=-2;j<=2;j++)o(j*.31,0,0,.43,cream)
 if(i===11){disc(g,0,2.77,0,.77,.18,violet);o(0,2.85,0,.39,aquaLight)}
 if(i===12||i===13||i===14)for(let j=0;j<14;j++)o(.69*Math.sin(j*tau/14),2.64,.69*Math.cos(j*tau/14),i===14?.28:.105,i===13?0xa79cff:playPalette[j%6])
 if(i===15||i===16){b(1,.46,0,.74,.8,.67,i===15?green:berry);for(let k of [-1,1])b(1+.15*k,.58,.35,.09,.12,.08,ink);for(let j=0;j<3;j++)b(1,.91-j*.2,-.25*j,.2,.22,.23,butter)}
 if(i===17){b(.69,2.3,0,.035,3,.035,cream);o(.69,3.85,0,.84,berry)}
 if(i===18)for(let j=0;j<7;j++)b(0,1.28-j*.19,-.42-j*.05,.82+j*.12,.24,.13,j===6?butter:violet)
}
