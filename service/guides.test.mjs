import {test} from 'node:test'
import assert from 'node:assert/strict'
import {hostRoute,hostUpdate,sceneHost} from './guides.mjs'
test('Hosts cross both districts without cuts, including station lifts and role reversal',()=>{
 for(const i of [0,1]){
 const modes=new Set()
 let prev=hostRoute(0,i)
 for(let t=10;t<=390000;t+=10){
 const p=hostRoute(t,i);modes.add(p.mode)
 assert.ok(Math.hypot(p.x-prev.x,p.z-prev.z,p.y-prev.y)<.24,'jump at '+t)
 prev=p
 }
 for(const mode of ['walk','rest','wave','lift','ride','swing','jump','escape','laugh'])assert.ok(modes.has(mode),mode)
 }
})
test('No pursuit by default, while busy or after leaving. Two hosts share one cooldown',()=>{
 const now=93000,w={seen:{a:1},moves:{a:{x:-200,z:54}}}
 const tick=(n=0,b=false)=>hostUpdate(w,now+n,()=>b)
 tick();const h=w.guides
 h.ready.a=now+200000;tick();assert.ok(!h.event)
 h.allowed.a=true;tick(0,true);assert.ok(!h.event)
 tick();assert.equal(h.event.uid,'a')
 const e=h.event
 assert.equal(sceneHost(now+3500,e.i,e).mode,'swing')
 assert.equal(sceneHost(now+5000,e.i,e).mode,'laugh')
 w.moves.a.z=62;tick(1800);assert.ok(!h.event);assert.ok(h.recall)
 w.moves.a.z=54;h.next=0;tick(6000);assert.ok(!h.event)
 h.cool.a=0;h.next=0;tick(6000);assert.ok(h.event)
 h.allowed.a=false;tick(6200);assert.ok(!h.event)
})
