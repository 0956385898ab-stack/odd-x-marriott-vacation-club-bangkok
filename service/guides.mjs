// Shared path, seconds since UTC epoch. No simulated player identities or wardrobe rows.
const stops=[
[0,-257,54],[10,-293,54],[15,-309,54],[18,-309,46],[21,-309,46],
[67,-201,46],[70,-201,46],[73,-201,54],[78,-182,54],[79,-182,54],[80,-179,54],
[81,-174,54],[84,-174,69],[85,-179,69],[86,-179,69],[87,-174,69],[90,-174,54],[109,-257,54],[112,-257,54],
[116,-257,46],[119,-257,46],[123,-257,54],[142,-331,54],[146,-331,54],
[158,-279,54],[161,-279,69],[163,-273,69],[165,-273,69],[167,-279,69],[171,-279,54],[175,-257,54],[195,-257,54]]
const cycle=195
export function hostRoute(ms,i){
 const n=Math.floor(ms/1000/cycle),t=ms/1000-n*cycle,d=i?1:-1
 // The two hosts run in opposite directions, then meet for a comic chase.
 if(t>=175){
 const u=t-175,k=u<9?0:1,l=k?u-9:u,attacker=(Math.floor(1000*Math.abs(Math.sin(n*731.43)))+k)%2===i
 const q=Math.min(1,l/6),side=(k?-1:1)*(Math.cos(n*73)>0?1:-1)
 const base=-257+side*(-6+12*q)
 const offset=attacker?-side*(5-3*q):side*1.1
 const blend=Math.max(0,Math.min(1,l, (k?11:9)-l))
 return {x:-257+(base+offset+257)*blend,z:54+d*(1.3-.88*blend),y:0,mode:attacker?l<5.55?'run':l<6.3?'swing':'laugh':l<6?'escape':l<7?'jump':'wave',face:side,beat:l,phase:t}
 }
 const v=i?175-t:t
 const j=stops.findIndex(([at])=>at>v),[a,x,z]=stops[j-1],[b,X,Z]=stops[j],f=(v-a)/(b-a)
 if(a===18||a===67){const u=a===18?f:1-f;return {x,y:5*u,z:46+(-5-d*2.85)*u,mode:"lift",face:0,phase:t}}
 if(a===21)return {x:-309+108*f,z:41+(i?-1:1)*2.85,y:5+6*Math.sin(Math.PI*f),mode:'ride',face:0,phase:t}
 // Deterministic per-lap detours keep connected viewers on the same path.
 const pause=x===X&&z===Z
 const wander=(a===123||a===146||a===90)?Math.sin(f*Math.PI)*Math.sin(n*91.7+a+i*12.8)*1.35:0
 const lane=Z===54&&z===54?1:Math.min(1,(Math.min(z,Z)+Math.abs(Z-z)*(Z>z?f:1-f)-46)/8)
 return {x:x+(X-x)*f,z:z+(Z-z)*f+d*1.3*lane+wander,y:0,mode:pause?Math.sin(n*7+a)>0?'wave':'rest':'walk',face:pause?0:Math.atan2((X-x)*-d,(Z-z)*-d),phase:t}
}
export function sceneHost(ms,i,event){
 const p=hostRoute(ms,i)
 if(!event||event.i!==i||ms<event.start||ms>=event.end)return p
 const t=(ms-event.start)/1000,u=Math.min(1,t/3.5),back=Math.max(0,(ms-event.end+3300)/3300)
 const x=event.x+(event.from.x>event.x?2.7:-2.7),z=Math.min(56.9,event.z+1.15)
 const mix=(a,b,k)=>a+(b-a)*k
 return {...p,x:mix(mix(event.from.x,x,u),p.x,back),z:mix(mix(event.from.z,z,u),p.z,back),mode:back?'run':t<3.32?'run':t<4.2?'swing':'laugh',beat:t+2.3,face:back?Math.atan2(p.x-x,p.z-z):Math.atan2(event.x-x,-1.15)}
}
export function hostUpdate(w,now,busy){
 const h=w.guides??={allowed:{},ready:{},cool:{},next:0}
 const eligible=uid=>{
 const m=w.moves[uid]
 return h.allowed[uid]&&h.ready[uid]>now&&w.seen[uid]&&m&&m.x>=-335&&m.x<=-178&&m.z>=51&&m.z<=57&&!busy(uid)
 }
 let dirty=false
 if(h.event){
 const e=h.event,m=w.moves[e.uid]
 if(now>=e.end||!eligible(e.uid)||Math.hypot(m.x-e.x,m.z-e.z)>1.2){
 if(now<e.end){h.recall={...sceneHost(now,e.i,e),i:e.i,at:now}}
 delete h.event;dirty=true
 }
 }
 if(h.recall&&now>=h.recall.at+3400){delete h.recall;dirty=true}
 if(!h.event&&!h.recall&&now>=h.next&&Object.keys(h.ready).some(eligible)){
 h.next=now+3500;dirty=true
 const possible=[]
 for(let i=0;i<2;i++){
 const from=hostRoute(now,i),dest=hostRoute(now+9500,i)
 if(Math.abs(from.x-dest.x)>43||from.mode!=='walk'||from.z<51||from.z>57||dest.mode!=='walk'||dest.z<51||dest.z>57||from.phase>165)continue
 for(const uid of Object.keys(h.ready)){
 if(!eligible(uid)||h.cool[uid]>now)continue
 const {x,z}=w.moves[uid]
 if(Math.hypot(from.x-x,from.z-z)<19)possible.push({i,uid,x,z,from})
 }}
 if(possible.length){
 h.next=now+30000+Math.floor(Math.random()*60001)
 const e=possible[Math.floor(Math.random()*possible.length)]
 h.event={...e,start:now,end:now+9500,line:['OUCH!!!','RUN!!!','OH NO!!!','HAHAHA!!!','HELP!!!','NOT AGAIN!!!'][Math.floor(Math.random()*6)]}
 h.cool[e.uid]=now+120000
 }
 }
 return dirty
}
