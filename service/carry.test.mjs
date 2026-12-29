import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('Piggyback: immediate, exclusive, either player can drop, no forced ride exit',async()=>{
 let state
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,v)=>state=structuredClone(v),setAlarm(){}}}}
 const run=(me,action,to='',id='',d={})=>world(self,{me,action,to,id,d})
 assert.ok((await run('','carry','p1')).error)
 assert.ok((await run('p1','carry','p1')).error)
 assert.equal((await run('p1','carry','p2')).pairs.length,1)
 assert.ok((await run('p3','carry','p2')).error)
 assert.ok((await run('p3','drop')).error)
 assert.equal((await run('p1','move','','',{x:3,z:0})).pairs.length,1)
 assert.equal((await run('p1','drop')).pairs.length,0)
 await run('p1','carry','p2')
 assert.equal((await run('p2','drop')).pairs.length,0)
 assert.ok((await run('p1','carry','p2')).error)
 await run('p2','carry','p3')
 assert.equal((await run('p3','move','','',{x:1,z:0})).pairs.length,0)
 await run('p1','play','','wd',{item:0})
 assert.ok((await run('p3','carry','p1')).error)
 assert.equal((await run('p1','snapshot')).rooms[0].id,'wd')
})
