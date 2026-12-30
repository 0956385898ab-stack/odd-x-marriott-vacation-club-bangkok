import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('New arrivals spread across safe maps, reconnect in place and respect Taiwan access',async t=>{
 let db,now=90000000
 t.mock.method(Date,'now',()=>now)
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(db),put:(_,v)=>{db=structuredClone(v)},setAlarm(){}}}}
 const pulse=async me=>(await world(self,{me,action:'pulse',d:{}})).moves[me]
 const arrivals=new Set()
 for(let i=1;i<=12;i++){
 const m=await pulse('p'+i);assert.ok(m.jump);arrivals.add(m.x+','+m.z)
 now+=100;assert.deepEqual(await pulse('p'+i),m)
 }
 assert.equal(arrivals.size,12);assert.ok(!arrivals.has('219,111'))
 now+=95000;self.env.TAIWAN_RELEASE='private'
 for(let i=1;i<=11;i++){const m=await pulse('p'+i);assert.notEqual(m.x,96);assert.equal(m.stamp,now)}
})
