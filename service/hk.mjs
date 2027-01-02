const entries=[[211.5,4.5],[211.5,4.5],[229.5,4.5],[228,27],[252,4.5],[211.5,4.5],[211.5,4.5],[252,4.5],[219,108],[187.5,97.5],[222,169.5],[222,169.5],[222,169.5],[229.5,4.5],[252,27],[213,118.5]]
export function hkStart(mode,now){
 const site=entries[mode]
 if(!Number.isInteger(mode)||!site)throw Error('Choose a game')
 return {mode,start:now,end:now+[45000,45000,60000,55000,35000,24000,24000,23000,24000,32000,20000,20000,20000,24000,30000,26000][mode],round:crypto.randomUUID(),seed:Math.floor(Math.random()*17),lane:0,steps:0,score:0,miss:0,beat:-1,site}
}
export function hkBeat(h,now){
 if(h.mode>=5)return {n:0,u:0,side:0}
 const ms=now-h.start,period=[3000,3000,2100,2500,2900][h.mode],n=Math.floor(ms/period)
 return {n,u:ms/period-n,side:((h.seed+n*7+Math.floor(n/3))%3)-1}
}
export function hkInput(h,key,now){
 if(!h||h.finish||now>=h.end)throw Error('Round finished')
 if(h.mode>=5){
  if(key!=='act')throw Error('Use the action button')
  if(h.at&&now-h.at<650)return
  if(h.mode===9)h.floor=((h.floor??h.seed)+1)%5
  else if([7,13,14].includes(h.mode)&&h.at)return
  if(h.mode===14)h.end=Math.min(h.end,now+6200)
  if(h.mode===13)h.end=Math.min(h.end,now+9200)
  h.at=now;h.steps++
  return
 }
 if(h.mode===3)throw Error('Sightseeing only')
 const {n,u,side}=hkBeat(h,now)
 if(key==='left'||key==='right'){
 h.lane=Math.max(-1,Math.min(1,h.lane+(key==='left'?-1:1)))
 }else if(key==='act'){
 if(h.beat===n&&h.mode!==2)return
 if(h.mode===2&&h.at&&now-h.at<280)return
 h.at=now;h.beat=n
 const good=h.mode===2?side!==h.lane:h.mode===4?u>=.35&&u<=.92:h.mode===0?side===h.lane:side!==h.lane
 h.good=good
 if(good){h.score++;h.steps++}else{h.miss++;h.steps=Math.max(0,h.steps-1)}
 if(h.mode===2&&h.steps===12){h.finish=now;h.end=now+5200}
 }else throw Error('Invalid control')
}
