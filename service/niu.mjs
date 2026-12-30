export const names='XXL Lips|Mega Anime Eyes|Extreme V-Line|Hollywood Smile|Giant Eyelashes|Extreme Cheekbones|Button Nose|Mega Nose|Giant Ears|Baby Face|Giant Head|Tiny Head|Mega Bust|Mega Booty|Mega Muscle|Supermodel Legs|Tiny Waist|Giant Shoulders|Giant Arms|Giant Hands|Giant Feet|Round Belly|Mini Legs|Super Tall|Super Tiny|Giant Body'.split('|')
export const exclusions=[[0,3],[6,7],[10,11],[15,22],[23,24],[2,9]]
export function changeLook(w,me,d){
 const {look,slot,label}=d
 if(!Array.isArray(look)||look.length!==names.length||!look.every(v=>Number.isInteger(v)&&v>=0&&v<=3)||exclusions.some(([a,b])=>look[a]&&look[b]))throw Error('Invalid combination')
 if(slot!=null&&(!Number.isInteger(slot)||slot<0||slot>4||typeof label!=='string'||!label.trim()||label.length>32))throw Error('Choose a name and slot')
 const record=(w.beauty??={})[me]??={slots:{},rev:0}
 if(record.rev!==d.rev)throw Error('Your look changed. Reopen the studio.')
 if(slot!=null)record.slots[slot]={label:label.trim(),look}
 if(JSON.stringify(record.look)!==JSON.stringify(look)){record.previous=record.look||names.map(()=>0);record.look=look}
 record.rev++
}
export function beautyView(w,me){
 return {mine:w.beauty?.[me],looks:Object.fromEntries(Object.entries(w.beauty||{}).map(([id,r])=>[id,r.look]))}
}
