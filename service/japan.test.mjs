import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'

test('Little Japan • isolation, departure, server clock, daily draws and retry-safe awards',async t=>{
 let data,now=Date.parse('2026-12-28T16:58:00Z')
 t.mock.method(Date,'now',()=>now)
 const awards=new Set()
 const self={ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(data),put:(_,v)=>{data=structuredClone(v)},setAlarm:()=>{}}},env:{DB:{prepare:()=>({bind:(key)=>({run:()=>awards.add(key)})})}}}
 const play=(me,id,action='play',d={})=>world(self,{me,id,action,d}).then(r=>{if(r.error)throw Error(r.error);return r})
 const step=async ms=>{now+=ms;await world(self,null)}
 await assert.rejects(play('', 'onsen'))
 await play('p1','onsen','play',{uid:'p2'})
 assert.equal(data.rooms.onsen.seats[0].uid,'p1')
 await assert.rejects(play('p2','onsen','leave'))
 await assert.rejects(play('p1','sushi'))
 await play('p1','onsen','leave')

 for(let i=0;i<3;i++)await play('p'+(i+1),'ramen','play',{item:i})
 await step(6000)
 assert.deepEqual(Object.values(data.forms).map(v=>v.flavour),[0,1,2])
 await step(29999)
 assert.equal(data.forms.p1.end,now+1)
 await step(1)
 assert.deepEqual(data.forms,{})
 await play('p1','fortune');await step(5200)
 const first=data.fortunes.p1
 await play('p1','fortune');await step(5200)
 assert.deepEqual(data.fortunes.p1,first)
 await step(74000)
 await play('p1','fortune');await step(5200)
 assert.notEqual(data.fortunes.p1.day,first.day)
 await play('p2','capsule')
 const before=structuredClone(data)
 await step(5300)
 data=before
 await step(0)
 assert.equal(awards.size,1)
 assert.ok([...awards][0].startsWith('p2_'))
 await assert.rejects(play('p2','capsule'))
 await play('p2','capsule','play',{turn:'a'})
 await step(3500)
 await assert.rejects(play('p2','capsule','play',{turn:'a'}))
 await play('p2','capsule','play',{turn:'b'})
 await step(3500)
 await play('p1','bullet');assert.equal(data.rooms.bullet.depart,now);await play('p3','bullet')
 await step(7000)
 await play('p2','bullet');assert.equal(data.rooms.bullet.seats.length,3)
 await step(38000)
 assert.equal(data.rooms.bullet,undefined)
 for(const id of ['mega','jade','taiko','onsen','picnic','sushi','dohyo']){
  await play('p1',id);assert.equal(data.rooms[id].start,now)
  await step(200);await play('p2',id);assert.equal(data.rooms[id].seats.length,2)
  if(id==='dohyo')assert.equal(data.rooms[id].bell,now)
  for(const who of ['p1','p2'])await play(who,id,'leave')
  assert.equal(data.rooms[id],undefined)
 }
})

test('Sushi Express: five flights, one per seat, no retrigger during flight',async()=>{
 const {japanAction}=await import('./japan.mjs')
 const r={id:'sushi'},now=100000
 for(let item=0;item<5;item++){
  const p={at:now}
  japanAction({},r,p,{item},now)
  japanAction({},r,p,{item:(item+1)%5},now+10549)
  assert.deepEqual([p.food,p.bite],[item,now])
  japanAction({},r,p,{item:(item+1)%5},now+10550)
  assert.equal(p.bite,now+10550)
 }
 for(const item of [5,6,-1,1.5])assert.throws(()=>japanAction({},r,{at:now},{item},now))
})
