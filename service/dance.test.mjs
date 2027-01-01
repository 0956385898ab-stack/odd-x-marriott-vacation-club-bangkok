import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('Dancers alternate, reserve separate partners, respect rides, expire and enforce 5 min',async t=>{
 let db,now=90000000
 t.mock.method(Date,'now',()=>now)
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(db),put:(_,v)=>{db=structuredClone(v)},setAlarm(){}}}}
 const act=(me,action='danceStart',d={},id='')=>world(self,{me,id,action,d})
 assert.ok((await act('')).error)
 const a=(await act('p1')).dances.p1
 assert.equal(a.until-a.start,12000)
 assert.notEqual((await act('p2')).dances.p2.host,a.host)
 assert.ok(!(await act('p3')).dances.p3)
 assert.ok((await act('p3','danceEnd',{start:a.start})).dances.p1)
 assert.ok(!(await act('p1','danceEnd',{start:a.start})).dances.p1)
 assert.ok(!(await act('p1')).dances.p1)
 now+=12001
 assert.ok(!(await act('p2','snapshot')).dances.p2)
 now=a.start+299999
 assert.ok(!(await act('p1')).dances.p1)
 now++
 assert.ok((await act('p1')).dances.p1)
 await act('p4','play',{item:0},'wd')
 assert.ok(!(await act('p4')).dances.p4)
})
