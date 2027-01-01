import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('Street wear only removes conflicting equipment for its owner, preserving bags and pets',async()=>{
 let w
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(w),put:(_,v)=>w=structuredClone(v),setAlarm(){}}}}
 const call=(me,action,d={},id='')=>world(self,{me,action,d,id})
 for(const me of ['a','b']){
 await call(me,'bali',{key:'claim',item:5})
 await call(me,'bali',{key:'equip',item:5})
 await call(me,'equipMagic',{slot:1,item:3},'w1')
 }
 w.magic.pets.a={type:2,at:Date.now()}
 w.tw.gear.a=4
 assert.ok((await call(null,'streetWear',{slot:'top'})).error)
 await call('a','streetWear',{slot:'top'})
 assert.equal(w.magic.gear.a[1],-1)
 assert.equal(w.magic.gear.b[1],3)
 assert.equal(w.bali.gear.a.suit,undefined)
 assert.equal(w.bali.gear.b.suit,5)
 assert.deepEqual(w.bali.bag.a,[5])
 assert.equal(w.tw.gear.a,undefined)
 assert.equal(w.magic.pets.a.type,2)
})

test('Beach visit, street wardrobe override, persistent swimwear and owner-only recovery',async()=>{
 let w
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(w),put:(_,v)=>w=structuredClone(v),setAlarm(){}}}}
 const call=(me,action,d={})=>world(self,{me,action,d,id:''})
 const beach=(key,item)=>call('a','bali',{key,item})
 for(const me of ['a','b'])await call(me,'bali',{key:'claim',item:5})
 await call('b','bali',{key:'equip',item:5})
 await call('a','jump',{x:-306,z:9})
 await beach('claim',6);await beach('equip',6)
 assert.equal(w.bali.style.a,6);assert.equal(w.bali.gear.a.suit,undefined)
 await call('a','streetWear',{slot:'top'})
 assert.equal(w.bali.style.a,-1)
 await call('a','jump',{x:0,z:0})
 assert.equal(w.bali.style.a,undefined)
 await beach('equip',5);await call('a','streetWear',{slot:'shoes'})
 assert.equal(w.bali.gear.a.suit,5)
 await beach('street')
 assert.equal(w.bali.gear.a.suit,undefined)
 assert.equal(w.bali.gear.b.suit,5)
 assert.deepEqual(w.bali.bag.a,[5,6])
})
