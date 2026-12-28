// View-space decoration shares the game's visibility, pause and frame limits.
{
 const sky=add(view,'div','','festiveSky'),canvas=add(sky,'canvas')
 canvas.setAttribute('aria-hidden','true')
 const title=add(sky,'div','','yearRibbon')
 title.innerHTML='<i aria-hidden="true">✦</i> Happy New Year <b>2027</b> <i aria-hidden="true">✦</i>'
 const ctx=canvas.getContext('2d')
 let w=0,h=0,time=0,still=false
 new ResizeObserver(()=>{
  w=canvas.clientWidth;h=canvas.clientHeight
  const d=Math.min(1.6,devicePixelRatio)
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  ctx.setTransform(d,0,0,d,0,0);still=false
  paint(0)
 }).observe(canvas)
 const colors=['#ffc242','#ff547c','#4dfaea','#ffa041','#b995ff']
 function paint(dt){
  if(!w||!h||still&&reduced)return
  still=reduced
  time+=dt
  ctx.clearRect(0,0,w,h)
  ctx.lineCap='round'
  const size=Math.min(76,h*.32,w*.125)
  for(let side=0;side<2;side++){
   const t=still?.68:time+(side?1.94:.38),n=Math.floor(t/3.1),u=t%3.1
   if(u>2.48)continue
   const edge=.14+.065*(1+Math.sin(n*4.1+side)),x=w*(side?1-edge:edge),y=h*(.39+.065*Math.cos(n*3+side))
   const color=colors[(n*3+side)%colors.length]
   ctx.shadowColor='#572323';ctx.shadowBlur=2
   if(u<.42){
    const v=u/.42
    ctx.strokeStyle='#fff0a3';ctx.lineWidth=2;ctx.beginPath()
    ctx.moveTo(x,y+(1-v)*h*.54);ctx.lineTo(x,y+(1-v)*h*.54+12);ctx.stroke()
    continue
   }
   const f=(u-.42)/2.06,r=size*(1-(1-f)**3),count=quality==='Low'?18:32
   for(let i=0;i<count;i++){
    const a=i*Math.PI*2/count+n*.56,b=i%2?1:.68
    const dx=Math.cos(a)*b,dy=Math.sin(a)*b
    const px=x+r*dx,py=y+r*dy+f*f*size*.62
    ctx.globalAlpha=Math.min(1,(1-f)*1.65)
    ctx.strokeStyle=i%3?color:'#fff3bc';ctx.lineWidth=i%2?2.5:1.7
    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-dx*r*.22,py-dy*r*.22-f*4);ctx.stroke()
    ctx.fillStyle='#fff9d9';ctx.fillRect(px-1,py-1,2.6,2.6)
    if(i%4===0&&f>.18){
     ctx.globalAlpha*=(.6+.4*Math.sin(i+f*19))
     ctx.fillRect(px-4,py,9,1.5);ctx.fillRect(px,py-4,1.5,9)
    }
   }
   ctx.globalAlpha=1
  }
 }
 window.newYearFrame=paint
}
