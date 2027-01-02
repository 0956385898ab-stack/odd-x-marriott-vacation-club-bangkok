import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
import {rewardKey} from './coins.mjs'
test('Southwest • independent seats, retired rides, clocks, rewards and cancellations',async t=>{
 let state,now=Date.now()
 t.mock.method(Date,'now',()=>now)
 const sql=new DatabaseSync(':memory:')
 sql.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
 const db={prepare:q=>({bind:(...args)=>({all:()=>({results:sql.prepare(q).all(...args)}),run:()=>q.startsWith('SELECT')?{results:sql.prepare(q).all(...args)}:{meta:sql.prepare(q).run(...args)}})}),batch:xs=>xs.map(x=>x.run())}
 const claims={get size(){return sql.prepare("SELECT count(*) n FROM records WHERE kind='claim'").get().n},has:id=>!!sql.prepare("SELECT 1 FROM records WHERE kind='claim' AND id=?").get(id)}
 const balance=u=>sql.prepare("SELECT json_extract(body,'$.balance') b FROM records WHERE kind='wallet' AND id=?").get(u)?.b
 const self={ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,w)=>state=structuredClone(w),setAlarm(){}}},env:{DB:db}}
 const play=(me,id,action='play',d={})=>world(self,{me,id,action,d})
 const step=async ms=>{now+=ms;await world(self,null)}
 for(const id of ['space','ufo'])assert.ok((await play('p1',id)).error)
 assert.ok((await play('','operaCN')).error)
 await play('p1','jade');await play('p2','bamboo');await play('p3','jade')
 assert.equal(state.rooms.jade.seats[1].slot,1)
 assert.equal(state.rooms.jade.seats[1].at,state.rooms.jade.seats[0].at)
 assert.equal(state.rooms.jade.depart,now+10000)
 assert.ok((await play('p1','operaCN')).error)
 await play('p3','jade','leave');await step(56000)
 assert.equal(balance('p1'),40);assert.equal(balance('p2'),40);assert.equal(balance('p3'),undefined)
 await play('p2','','pulse');await play('p1','bamboo');await step(56000);assert.equal(balance('p1'),40)
 assert.equal(state.moves.p1.x,-309);assert.equal(state.moves.p2.x,-309)
 await play('p1','operaCN');await step(14999);await play('p1','operaCN','leave');await step(50)
 assert.equal(claims.size,0)
 for(let j=0;j<7;j++){await play('p1','operaCN');await step(15000);assert.equal(claims.size,j<5?j+1:7)}
 assert.equal(balance('p1'),50)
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
 assert.equal(balance('p1'),50)
 for(const id of ['fungi','chili','pandas','trainCN','erhai','gardenCN','puer']){
 const b=balance('p1')
 await play('p1',id);await step(60000);assert.equal(balance('p1'),b+10)
 await play('p1',id);await step(60000);assert.equal(balance('p1'),b+10)
 }
 const b=balance('p1')
 await play('p1','tilesCN')
 const deck=state.rooms.tilesCN.seats[0].deck
 assert.ok((await play('p1','tilesCN','interact',{left:1,right:1})).error)
 for(let v=0;v<6;v++)await play('p1','tilesCN','interact',{left:deck.indexOf(v),right:deck.lastIndexOf(v)})
 await step(550);assert.equal(balance('p1'),b+10)
 await step(86400000);await play('p1','chili');await step(30000);assert.equal(balance('p1'),b+20)
 assert.equal(state.cnWin.p1.complete,true)
 for(const id of ['jade','erhai','bamboo']){
 await play('p1',id);await step(6500);await play('p2',id)
 const room=state.rooms[id];assert.equal(room.seats[0].at,room.seats[1].at)
 for(let j=3;j<=6;j++)await play('p'+j,id)
 assert.ok((await play('p7',id)).error)
 await play('p3',id,'leave');await step(3500);assert.ok((await play('p7',id)).error)
 const snap=await play('p2','','snapshot')
 assert.equal(snap.rooms.find(r=>r.id===id).round,room.round)
 await step(46000);assert.ok(!state.rooms[id])
 }
 await play('p1','flowers')
 for(let pick=0;pick<3;pick++)await play('p1','flowers','interact',{pick})
 await step(1300);assert.ok(claims.has('p1_sw-2'))
 await play('p1','fungi');const animal=state.cnForms.p1
 await play('p1','','move',{x:-310,z:54})
 assert.deepEqual((await play('p2','','snapshot')).cnForms.p1,animal)
 await step(52000);assert.ok(!state.cnForms.p1)
 sql.close()
})
