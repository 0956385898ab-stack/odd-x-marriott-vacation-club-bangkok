{
function mannequin(a,i,mode){
 const look={...club.wardrobe(club.uid(a))}
 if(mode!=='Current outfit')for(const k in look)if(k!=='hair'||mode==='Item only')delete look[k]
 const custom=i&&(i.magic||i.bali!=null||i.taiwan!=null||i.claw!=null)
 if(i){
 if(!i.coin||i.china!=null&&i.slot!=='cloud')delete look.regalia
 if(i.slot==='suit'){delete look.top;delete look.bottom}
 if(['top','bottom'].includes(i.slot))delete look.suit
 if(!custom)look[i.slot]=i
 }
 const animation=[],b=model(a,look,!!i||mode!=='Current outfit',i?.china!=null?animation:null)
 if(mode!=='Current outfit'){
 const plain=(o,c)=>o.material=mats[c]??=new T.MeshStandardMaterial({color:c})
 plain(b.children[4],0xffffff);b.children[5].visible=false
 for(const j of [0,2]){
 const leg=b.children[j],arm=b.children[j+1]
 plain(leg.children[0],0xd7e1ec);plain(leg.children[1],0xffffff)
 if(!look.top&&!look.suit&&!look.regalia)arm.children[0].material=arm.children[1].material
 if(!look.bottom&&!look.suit&&!look.regalia)box(leg,0,-.14,0,.316,.32,.38,0x8798ad)
 }
 }
 if(i?.magic)window.fitMagic(b,i)
 if(i?.bali!=null)window.fitBali(b,i.bali)
 if(i?.taiwan!=null)window.fitTaiwan(b,i.taiwan)
 if(i?.claw!=null){const temp={body:b,previewMagic:i.claw,lookKey:1};window.magicTick(temp);b.scale.setScalar(temp.magicScale)}
 window.niuPortrait?.(b,a)
 const scene=studio();scene.add(b);b.updateMatrixWorld(true)
 const bounds=new T.Box3(),piece=new T.Box3()
 b.traverseVisible(o=>{if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bounds.union(piece.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))}})
 const mid=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
 return (canvas,yaw,zoom)=>{
 if(!reduced)for(const animate of animation)animate(performance.now()/1000)
 let r=Math.max(size.x,size.z,size.y+.12*size.z,1)*.57
 if(i?.claw===0)r=Math.max(r,3);if(i?.claw===1)r=Math.max(r,1.6)
 const target=mid.clone()
 if(zoom){r*=.55;target.y+=size.y*({'shoes':-.32,feet:-.32,bottom:-.2,head:.29,hair:.29,mask:.22}[i?.slot]||0)}
 const cam=new T.OrthographicCamera(-r,r,r,-r,.01,80)
 cam.position.copy(target).add(new T.Vector3(16*Math.sin(yaw),1.6,16*Math.cos(yaw)));cam.lookAt(target)
 portrait.setSize(canvas.width,canvas.height,false);portrait.render(scene,cam)
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(portrait.domElement,0,0)
 }
}
window.fitShop=(parent,entries,a=mineActor()||people[0])=>{
 const owner=club.current(),dialog=document.getElementById('modal')
 const el=(p,tag,label='',cls='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=label;p.append(n);return n}
 const button=(p,t,f)=>{const n=el(p,'button',t,'chip');n.onclick=f;return n}
 if(!entries.length)return el(parent,'p','No items collected yet.')
 const grid=el(parent,'div','','fitGrid'),stage=el(grid,'div','','fitStage'),rack=el(grid,'div','','fitRack')
 const title=el(stage,'strong'),canvas=el(stage,'canvas'),controls=el(stage,'div','','fitControls'),mode=el(controls,'select')
 canvas.width=canvas.height=480;canvas.title='Drag to rotate'
 for(const m of ['Basic outfit','Current outfit','Item only'])mode.add(new Option(m,m))
 let yaw=0,zoom=false,render,selected,drag,original=false
 const paint=()=>render(canvas,yaw,zoom)
 const refresh=()=>{render=mannequin(a,original?null:selected.item,mode.value);paint()}
 mode.onchange=refresh
 for(const [n,v] of [['Front',0],['Side',1.57],['Back',Math.PI]])button(controls,n,()=>{yaw=v;paint()})
 button(controls,'Zoom',()=>{zoom=!zoom;paint()})
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
 canvas.onpointermove=e=>{if(drag!=null){yaw+=(e.clientX-drag)*.024;drag=e.clientX;paint()}}
 canvas.onlostpointercapture=()=>drag=null
 const actions=el(stage,'div','','fitControls'),note=el(stage,'small')
 const apply=button(actions,'',async()=>{
 if(grid.inert||original||!club.member()||club.current()!==owner)return
 const e=selected
 grid.inert=true;note.textContent='Saving…'
 try{await e.commit();if(grid.isConnected&&dialog.open){choose(e);note.textContent=e.worn()?'✓ Wearing now':'Saved · In Backpack'}}
 catch(err){note.textContent=err.message}finally{grid.inert=false}
 })
 button(actions,'Back to original',()=>{original=true;mode.value='Current outfit';zoom=false;title.textContent='Current outfit';apply.disabled=true;note.textContent='Select an item to try it on.';refresh()})
 const rows=new Map()
 function choose(e){
 original=false;selected=e;const i=e.item
 for(const [entry,row] of rows){row.setAttribute('aria-pressed',String(entry===e));row.lastChild.textContent=entry.worn()?'Wearing':entry.owned()?'Owned':entry.price?entry.price+' Coins':entry.lock?.()?'Limited':'Free'}
 title.textContent=i.name;yaw=i.slot==='back'?2.8:i.slot==='shoes'?.85:.26;zoom=false
 const lock=!club.member()?'Preview only · Open your personal link to wear.':e.lock?.()
 apply.disabled=!!lock
 apply.textContent=i.china!=null?(e.worn()?'UNEQUIP':e.owned()?'EQUIP':'BUY · '+e.price+' Coins'):e.worn()?'REMOVE':e.price&&!e.owned()?'Redeem · '+e.price+' Coins':'WEAR NOW'
 note.textContent=lock||(i.china!=null?'PREVIEW · RARE':'Preview only'+(i.move?' · '+i.move:' · Drag to rotate'))
 refresh()
 }
 const observer=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){observer.unobserve(x.target);x.target.draw()}},{root:rack})
 const timer=entries.some(e=>e.item.china!=null)&&!reduced?setInterval(()=>{
 if(!document.hidden&&dialog.open&&grid.isConnected&&!original&&selected?.item.china!=null&&render)paint()
 },100):null
 const cleanup=()=>{clearInterval(timer);observer.disconnect();watch.disconnect();dialog.removeEventListener('close',cleanup)}
 const watch=new MutationObserver(()=>{if(!grid.isConnected)cleanup()})
 watch.observe(document.getElementById('panel'),{childList:true,subtree:true})
 dialog.addEventListener('close',cleanup,{once:true})
 for(const e of entries){
 const row=button(rack,'',()=>choose(e));rows.set(e,row);row.dataset.item=e.item.id
 const pic=el(row,'canvas');pic.width=pic.height=104
 el(row,'span',e.item.name);el(row,'b','TRY ON');el(row,'small')
 row.draw=()=>{if(row.isConnected)mannequin(a,e.item,'Basic outfit')(pic,e.item.slot==='back'?2.8:.32,false)}
 observer.observe(row)
 }
 choose(entries.find(e=>e.worn())||entries[0])
}
}
