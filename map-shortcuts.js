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
 window.refreshCheck=()=>{
  document.getElementById('alexCheck')?.remove()
  if(window.club?.current()!=='p49')return
  const b=document.createElement('button')
  b.id='alexCheck';b.textContent='Check';b.onclick=window.club.showVisits
  bar.append(b)
 }
 window.refreshCheck()
})