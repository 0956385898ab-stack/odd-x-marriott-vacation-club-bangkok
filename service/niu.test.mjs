import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
import {names,exclusions} from './niu.mjs'
test('NIU NIU validates parts, separates saved slots and shares only applied proportions',async()=>{
 let w
 const self={env:{},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(w),put:(_,v)=>w=structuredClone(v),setAlarm(){}}}}
 const call=(me,d)=>world(self,{me,action:d?'beauty':'snapshot',d:d||{}})
 let rev=0
 const blank=()=>names.map(()=>0)
 for(let i=0;i<26;i++)for(let n=1;n<=3;n++){
 const look=blank();look[i]=n
 const r=await call('a',{look,slot:i%5,label:'Test '+i,rev:rev++})
 assert.deepEqual(r.bali.beauty.mine.look,look)
 }
 const other=(await call('b')).bali.beauty
 assert.equal(other.mine,undefined);assert.equal(other.looks.a[25],3)
 for(const [i,j] of exclusions){let look=blank();look[i]=look[j]=1;assert.ok((await call('a',{look,rev})).error)}
 assert.ok((await call('a',{look:blank(),rev:0})).error)
 assert.ok((await call('a',{look:[99],rev})).error)
 assert.ok((await call(null,{look:blank(),rev:0})).error)
 const saved=(await call('a',{look:blank(),rev})).bali.beauty.mine
 assert.equal(Object.keys(saved.slots).length,5);assert.equal(saved.previous[25],3)
})
