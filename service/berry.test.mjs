import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('Berry ownership, refresh, shared expiry and duplicate tap',async()=>{
 let state
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,v)=>state=structuredClone(v),setAlarm(){}}}}
 const run=(me,action)=>world(self,{me,action,to:'',id:'',d:{}})
 assert.ok((await run('','berry')).error)
 const a=await run('p1','berry')
 assert.equal(a.berries.p1.end-a.now,120000)
 assert.ok((await run('p1','berry')).error)
 assert.deepEqual((await run('p2','snapshot')).berries,a.berries)
 state.berries.p1.end=Date.now()-1
 assert.deepEqual((await run('p1','snapshot')).berries,{})
})
