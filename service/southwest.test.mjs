import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
import {rewardKey} from './coins.mjs'
test('Southwest • independent seats, retired rides, clocks, rewards and cancellations',async t=>{
 let state,now=Date.now()
 t.mock.method(Date,'now',()=>now)
 const claims=new Set()
 const db={prepare:()=>({bind:id=>({id,all:async()=>({results:[...claims].map(id=>({id}))})})}),batch:async xs=>xs.forEach(x=>claims.add(x.id))}
 const self={ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,w)=>state=structuredClone(w),setAlarm(){}}},env:{DB:db}}
 const play=(me,id,action='play',d={})=>world(self,{me,id,action,d})
 const step=async ms=>{now+=ms;await world(self,null)}
 for(const id of ['space','ufo'])assert.ok((await play('p1',id)).error)
 assert.ok((await play('','operaCN')).error)
 await play('p1','jade');await play('p2','bamboo');await play('p3','jade')
 assert.equal(state.rooms.jade.seats[1].slot,1)
 assert.ok((await play('p1','operaCN')).error)
 await play('p3','jade','leave');await step(35000)
 assert.equal(state.moves.p1.x,-201);assert.equal(state.moves.p2.x,-309)
 await play('p1','operaCN');await step(14999);await play('p1','operaCN','leave');await step(50)
 assert.equal(claims.size,0)
 for(let j=0;j<7;j++){await play('p1','operaCN');await step(15000);assert.equal(claims.size,j<5?j+1:7)}
 assert.ok(claims.has('p1_sw-22'));assert.ok(!claims.has('p2_sw-22'))
 for(const id of ['huntY','huntC']){
 await play('p2',id)
 for(let pick=0;pick<3;pick++){
 const data=await play('p2',id,'interact',{pick})
 assert.equal(rewardKey('interact',id,{},data,'p2'),pick===2?id:undefined)
 assert.ok((await play('p2',id,'interact',{pick})).error)
 }
 await step(1300)
 }
 for(const id of ['fungi','chili','pandas','trainCN','erhai','gardenCN','puer','tilesCN']){
 assert.ok(!(await play('p1',id)).error);await step(3000);await play('p1',id,'leave');assert.ok(!state.rooms[id])
 }
})
