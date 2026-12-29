import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
import {sites} from './taiwan.mjs'

test('Taiwan private gate, consent, shared rides, five shots, equipment and privacy',async t=>{
 let data,now=Date.now()
 t.mock.method(Date,'now',()=>now)
 const self={env:{},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(data),put:(_,v)=>{data=structuredClone(v)},setAlarm:()=>{}}}}
 const req=(me,id,action='play',d={})=>world(self,{me,id,action,d})
 const snap=me=>req(me,'','snapshot')
 const tick=async ms=>{now+=ms;await world(self,null)}
 const alex='p49',other='p1'
 for(const uid of ['',other,'admin']){
  assert.equal((await snap(uid)).tw,null)
  for(const id of Object.keys(sites))assert.ok((await req(uid,id)).error)
  assert.ok((await req(uid,'','jump',{x:96,z:101})).error)
  assert.ok((await req(uid,'','twWear',{item:0})).error)
 }
 assert.ok((await req(alex,'','twWear',{item:1})).error)
 assert.equal((await req(alex,'pop')).rooms[0].seats[0].prize,undefined)
 assert.ok((await req(alex,'ali')).error)
 assert.equal((await snap(other)).rooms.length,0)
 for(let i=0;i<5;i++){
  const d={item:i,shot:i}
  assert.ok(!(await req(alex,'pop','interact',d)).error)
  assert.ok((await req(alex,'pop','interact',d)).error)
 }
 await tick(650);await tick(650)
 const bag=(await snap(alex)).tw.bag
 assert.equal(bag.length,1)
 assert.equal((await req(alex,'','twWear',{item:bag[0]})).tw.gear[alex],bag[0])
 // Opt in to a separate in-memory test world only. No deployment binding is modified.
 self.env.TAIWAN_RELEASE='members'
 for(let id of Object.keys(sites)){
  const d={item:0,message:0,text:'private text'}
  const one=await req(alex,id,'play',d)
  assert.equal(one.rooms[0].seats.length,1)
  const two=await req(other,id,'play',d)
  assert.equal(two.rooms[0].seats.length,2)
  assert.equal(new Set(two.rooms[0].seats.map(p=>p.slot)).size,2)
  assert.ok(!JSON.stringify(two).includes('private text'))
  assert.deepEqual(two.tw.bag,[])
  await req(alex,id,'leave')
  assert.equal((await snap(other)).rooms[0].seats[0].uid,other)
  await req(other,id,'leave')
  assert.equal((await snap(other)).rooms.length,0)
 }
 for(const [id,item,time] of [['pearl',0,30000],['pearl',1,30000],['pearl',2,30000],['tofu',0,24000],['cutlet',0,30000]]){
  await req(alex,id,'play',{item});await tick(sites[id][5])
  assert.equal((await snap(other)).tw.effects[alex].item,item)
  await tick(time);assert.equal((await snap(alex)).tw.effects[alex],undefined)
 }
})
