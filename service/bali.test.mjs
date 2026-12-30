import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
import {baliItems} from './bali.mjs'
test('Bali companions, shared seats, temporary looks, private bags and cross-map gear',async()=>{
 let w
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(w),put:(_,v)=>w=structuredClone(v),setAlarm(){}}}}
 const act=(me,key,item)=>world(self,{me,action:'bali',d:{key,item}})
 const jump=(me,x,z)=>world(self,{me,action:'jump',d:{x,z}})
 await jump('a',-306,1.5);await jump('b',-306,3)
 await act('a','style',9);assert.equal(w.bali.style.a,9)
 await act('a','relax');await act('b','relax');assert.notEqual(w.moves.a.x,w.moves.b.x)
 await act('a','leave');assert.equal(w.bali.play.b.key,'relax')
 for(let i=0;i<6;i++){
 if(i===w.bali.play.b.seat){assert.ok((await act('a','relax',i)).error);continue}
 await act('a','relax',i);assert.equal(w.moves.a.x,-328.5+3*i);assert.ok(w.moves.a.jump)
 await act('a','leave');assert.equal(w.moves.a.z,6)
 }
 assert.ok((await act('a','relax',6)).error)
 await act('a','ride',15);await jump('a',-322,-14);assert.equal(w.bali.play.a.key,'ride')
 await jump('a',-322,0);assert.ok(!w.bali.play.a)
 for(let i=0;i<baliItems.length;i++){
  await act('a','claim',i);await act('a','claim',i);await act('a','equip',i)
 }
 assert.equal(w.bali.bag.a.length,baliItems.length)
 assert.ok((await act('b','equip',15)).error)
 const snapshot=await jump('a',0,0)
 assert.equal(snapshot.bali.style.a,undefined);assert.equal(snapshot.bali.gear.a.float,26)
 const b=await world(self,{me:'b',action:'snapshot',d:{}})
 assert.deepEqual(b.bali.bag,[]);assert.equal(b.bali.gear.a.float,26)
 await act('a','equip',26);assert.equal(w.bali.gear.a.float,undefined)
 assert.equal((await world(self,{me:'a',action:'snapshot',d:{}})).bali.bag.length,baliItems.length)
 for(const id of ['racer','spiral','raft'])assert.ok((await world(self,{me:'a',action:'play',id,d:{}})).error)
})
