import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('HK accepts own bridge, city and harbour moves only within bounds',async()=>{
 let state
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,v)=>state=structuredClone(v),setAlarm(){}}}}
 const run=(me,x,z,action='jump')=>world(self,{me,action,to:'',id:'',d:{x,z}})
 for(const [x,z] of [[174,0],[193.5,4.5],[211.5,3],[232.5,4.5],[228,27],[255,-16]])assert.equal((await run('p1',x,z)).moves.p1.x,x)
 assert.equal((await run('p2',180,0,'move')).moves.p1.x,255)
 for(const [x,z] of [[174,10],[220,42],[300,0]])assert.ok((await run('p1',x,z)).error)
 assert.ok((await run('',211.5,3)).error)
})
