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
})