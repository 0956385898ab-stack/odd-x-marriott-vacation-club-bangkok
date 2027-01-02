import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
test('HK accepts own bridge, city and harbour moves only within bounds',async()=>{
 let state
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,v)=>state=structuredClone(v),setAlarm(){}}}}
 const run=(me,x,z,action='jump')=>world(self,{me,action,to:'',id:'',d:{x,z}})
 for(const [x,z] of [[174,0],[193.5,4.5],[211.5,3],[232.5,4.5],[228,27],[255,-16]])assert.equal((await run('p1',x,z)).moves.p1.x,x)
 for(const x of [166.5,168,169.5,171,172.5,174,175.5])assert.equal((await run('p1',x,111,'move')).moves.p1.x,x)
 assert.ok((await run('p1',171,115.5)).error)
 assert.equal((await run('p2',180,0,'move')).moves.p1.x,175.5)
 for(const [x,z] of [[174,10],[220,42],[300,0]])assert.ok((await run('p1',x,z)).error)
 assert.ok((await run('',211.5,3)).error)
})
import {hkBeat,hkStart,hkInput} from './hk.mjs'
test('Street rounds: spectator view, own controls, simultaneous play, stale input, timeout',async()=>{
 let state
 const self={env:{TAIWAN_RELEASE:'members'},ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(state),put:(_,v)=>state=structuredClone(v),setAlarm(){}}}}
 const run=(me,action,d={})=>world(self,{me,action,to:'',id:'',d})
 for(let mode=0;mode<16;mode++){
 if([0,1,5,6,9].includes(mode)){assert.ok((await run('p1','hkStart',{mode})).error);continue}
 const h=(await run('p1','hkStart',{mode})).hk.p1
 assert.equal(h.mode,mode)
 assert.ok((await run('p1','hkStart',{mode})).error)
 assert.equal((await run('p2','snapshot')).hk.p1.round,h.round)
 assert.ok((await run('p2','hkEnd',{round:h.round})).error)
 if(mode===3){assert.equal(h.end-h.start,55000);assert.ok((await run('p1','hkInput',{key:'act',round:h.round})).error)}
 else if(mode>=5){
   const press=()=>run('p1','hkInput',{key:'act',round:h.round})
   assert.equal((await press()).hk.p1.steps,1)
   assert.equal((await press()).hk.p1.steps,1)
   assert.ok((await run('p2','hkInput',{key:'act',round:h.round})).error)
   assert.ok(h.end-h.start>=20000&&h.end-h.start<=40000)
 }
 else assert.equal((await run('p1','hkInput',{key:'left',round:h.round})).hk.p1.lane,-1)
 assert.equal((await run('p1','hkEnd',{round:h.round})).hk.p1,undefined)
 assert.ok((await run('p1','hkInput',{key:'act',round:h.round})).error)
 }
 await run('p1','hkStart',{mode:3});await run('p2','hkStart',{mode:4})
 state.hk.p1.end=Date.now()-1
 const view=await run('p3','snapshot')
 assert.equal(view.hk.p1,undefined);assert.equal(view.hk.p2.mode,4)
 assert.ok((await run('','hkStart',{mode:1})).error)
})
test('Twelve tower moves trigger the parachute, other games score once per beat',()=>{
 for(let m=0;m<5;m++){
 if(m===3)continue
 const h=hkStart(m,0)
 for(let k=0;k<12;k++){
 const t=1100+400*k,{side}=hkBeat(h,t)
 h.lane=m===0?side:side===0?1:0
 hkInput(h,'act',t)
 if(m!==2){hkInput(h,'act',t);assert.equal(h.score,1);break}
 }
 if(m===2){assert.equal(h.steps,12);assert.equal(h.end,h.finish+5200)}
 }
})
