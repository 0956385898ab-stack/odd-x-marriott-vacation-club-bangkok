import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('Dancers alternate, reserve separate partners, respect rides, expire and enforce one automatic dance per session',async t=>{
 let db,now=90000000
 t.mock.method(Date,'now',()=>now)
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(db),put:(_,v)=>{db=structuredClone(v)},setAlarm(){}}}}
 const act=(me,action='danceStart',d={},id='')=>world(self,{me,id,action,d})
 assert.ok((await act('')).error)
 for(const id of ['p1','p2','p3'])await act(id,'pulse')
 now+=59999
 assert.ok(!(await act('p1')).dances.p1)
 now++
 const a=(await act('p1')).dances.p1
 assert.equal(a.until-a.start,12000)
 assert.notEqual((await act('p2')).dances.p2.host,a.host)
 assert.ok(!(await act('p3')).dances.p3)
 assert.ok((await act('p3','danceEnd',{start:a.start})).dances.p1)
 assert.ok(!(await act('p1','danceEnd',{start:a.start})).dances.p1)
 assert.ok(!(await act('p1')).dances.p1)
 now+=12001
 assert.ok(!(await act('p2','snapshot')).dances.p2)
 const manual=(await act('p1','danceStart',{partner:1})).dances.p1
 assert.equal(manual.host,1)
 await act('p1','danceEnd',{start:manual.start})
 for(let j=0;j<6;j++){now+=60000;await act('p1','pulse')}
 assert.ok(!(await act('p1')).dances.p1)
 now+=91000
 await act('p1','pulse')
 now+=60000
 assert.ok((await act('p1')).dances.p1)
 await act('p4','play',{item:0},'wd')
 assert.ok(!(await act('p4')).dances.p4)
})
