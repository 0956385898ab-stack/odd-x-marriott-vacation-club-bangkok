import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('Forbidden Zone: independent visitors, boat immunity, prison, exit and expiry',async t=>{
 t.mock.timers.enable({apis:['Date'],now:1798599710000})
 let state
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,v)=>state=structuredClone(v),setAlarm(){}}}}
 const doIt=async(me,action,key,x=219,z=111)=>world(self,{me,action,d:{x,z,key}})
 for(const id of ['a','b'])await doIt(id,'jump')
 await doIt('a','forbidden','boat')
 await doIt('b','forbidden','bite')
 t.mock.timers.tick(24000)
 await doIt('b','pulse')
 t.mock.timers.tick(6001)
 await world(self)
 assert.equal(state.fz.a.act,'boat')
 assert.equal(state.fz.b.jail,true)
 assert.equal(state.fz.b.fx,12)
 assert.ok((await doIt('b','forbidden','boat')).error)
 await doIt('b','move','',222,174)
 assert.ok(!state.fz.b.jail)
 await doIt('b','jump','',0,0)
 assert.ok(!state.fz.b)
 t.mock.timers.tick(30000)
 await doIt('a','pulse')
 assert.ok(!state.fz.a.act)
 await doIt('a','forbidden','potion')
 assert.ok(state.fz.a.fx<12)
})
