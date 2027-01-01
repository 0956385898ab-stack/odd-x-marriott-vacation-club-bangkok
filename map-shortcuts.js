addEventListener('DOMContentLoaded',()=>{
 const find=document.getElementById('findMeNow')
 if(!find)return
 const bar=document.createElement('div')
 bar.id='mapShortcuts'
 find.before(bar)
 bar.append(find)
 for(const [id,label] of [['mail','Messages'],['parcelBtn','Mystery Delivery']]){
  const src=document.getElementById(id),b=document.createElement('button')
  b.type='button'
  b.onclick=()=>src.click()
  bar.append(b)
  function update(){
   b.hidden=src.hidden
   b.title=src.title||'Private Messages'
   b.textContent=label+(src.textContent.match(/\d+/)?' · '+src.textContent.match(/\d+/)[0]:'')
  }
  new MutationObserver(update).observe(src,{childList:true,attributes:true,attributeFilter:['hidden','title']})
  update()
 }
 const pack=document.createElement('button')
 pack.type='button';pack.id='quickPack';pack.textContent='Backpack'
 pack.onclick=()=>window.club.backpack()
 bar.append(pack)
 const search=document.createElement('button')
 search.id='quickColleague';search.textContent='Find Colleague'
 search.onclick=()=>{document.getElementById('dept').value='';document.getElementById('find').click()}
 bar.append(search)
 const orbit=document.createElement('button')
 orbit.type='button';orbit.id='viewMe';orbit.textContent='View Me';orbit.onclick=()=>window.viewSelf()
 bar.append(orbit)
 // Keep shortcut taps out of both the map pan and character drag listeners.
 for(const event of ['pointerdown','pointermove','pointerup','pointercancel','dblclick']){
  bar.addEventListener(event,e=>e.stopPropagation())
 }
 let tap
 orbit.addEventListener('pointerdown',e=>{
  tap=e.isPrimary&&e.button===0?e:null
 })
 orbit.addEventListener('pointercancel',()=>{tap=null})
 orbit.addEventListener('pointerup',e=>{
  const start=tap;tap=null
  if(!start||start.pointerId!==e.pointerId||Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>19)return
  const rect=orbit.getBoundingClientRect()
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)return
  if(e.pointerType==='touch')window.viewSelf()
 })
 window.refreshCheck=()=>{
  document.getElementById('alexCheck')?.remove()
  if(window.club?.current()!=='p49')return
  const b=document.createElement('button')
  b.id='alexCheck';b.textContent='Check';b.onclick=window.club.showVisits
  bar.append(b)
 }
 window.refreshCheck()
})