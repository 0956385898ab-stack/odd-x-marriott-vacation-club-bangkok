import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from './world.mjs'
import cfg from '../witch.json' with {type:'json'}
test('Witching World: ownership, persistence, timers and multiplayer',async t=>{
 let db,now=90000000
 t.mock.method(Date,'now',()=>now)
 const env={TAIWAN_RELEASE:'members'},self={env,ctx:{getWebSockets:()=>[],storage:{get:()=>structuredClone(db),put:(_,v)=>{db=structuredClone(v)},setAlarm(){}}}}
 const req=(me,id='',action='snapshot',d={})=>world(self,{me,id,action,d})
 const play=(me,id,d={})=>req(me,id,'play',d)
 const exit=(me,id)=>req(me,id,'leave')
 const [a,b,c]=['p1','p2','p3']
 assert.ok((await play('','we',{item:0})).error)
 let pet=(await play(a,'we',{item:0})).magic.pets[a]
 assert.ok(pet&&pet.type>=0&&pet.type<cfg.pets.length)
 assert.ok((await play(a,'we',{item:1})).error)
 await exit(a,'we')
 assert.ok((await play(a,'we',{item:2})).error)
 assert.ok((await req(b,'','namePet',{name:'fake'})).error)
 await req(a,'','namePet',{name:'星'})
 assert.deepEqual((await req(b)).magic.pets[a],{...pet,name:'星'})
 const twin=(await play(a,'we',{item:2,petSlot:1})).magic.secondPets[a]
 assert.notEqual(twin.type,pet.type)
 await exit(a,'we')
 assert.ok((await play(a,'we',{item:1,petSlot:1})).error)
 assert.ok((await play(a,'we',{item:1,petSlot:2})).error)
 assert.ok((await play(b,'we',{item:1,petSlot:1})).error)
 await req(a,'','namePet',{name:'Moon',petSlot:1})
 await req(a,'','petCare',{item:4,hat:2,petSlot:1})
 const buddies=(await req(b)).magic
 assert.equal(buddies.secondPets[a].name,'Moon')
 assert.equal(buddies.secondPets[a].hat,2)
 assert.equal(buddies.pets[a].name,'星')
 assert.ok((await play(a,'wb')).error)
 await play(a,'wb',{consent:true});await play(b,'wb',{consent:true});await play(c,'wd',{item:3})
 const rooms=(await req(a,'wb','interact',{item:6})).rooms
 assert.equal(rooms.find(r=>r.id==='wb').seats[1].spell.i,6)
 assert.equal(rooms.find(r=>r.id==='wd').seats[0].spell,undefined)
 assert.ok((await req(c,'wb','interact',{item:1})).error)
 assert.ok((await play(a,'wc')).error)
 const ev=await req(a,'','hour');assert.equal(ev.rooms.length,2);assert.ok(ev.magic.bag.includes('3:9'))
 assert.ok((await req(c,'w3','equipMagic',{slot:3,item:9})).error)
 await exit(a,'wb');await exit(b,'wb');await exit(c,'wd')
 for(let [id,site] of Object.entries(cfg.sites)){
  if(id==='we')continue
  if(/^w[0-3]$/.test(id)){const slot=+id[1];assert.equal((await req(a,id,'equipMagic',{slot,item:1})).magic.gear[a][slot],1);continue}
  const result=await play(a,id,{recipe:[1,2,3],item:2,consent:true})
  if(!site[4]){
   assert.ok(!result.error,result.error)
   if(id==='wp')assert.ok(result.magic.destination)
   else if(id==='wt'){assert.ok(result.magic.bag.includes('4:'+result.magic.spin.i));assert.ok((await play(a,id)).error)}
   else {assert.equal(result.magic.fx[a].kind,id);now+=id==='wk'?180000:120000;assert.equal((await req(a)).magic.fx[a],undefined)}
   continue
  }
  assert.ok(result.rooms.some(r=>r.id===id))
  now+=site[4]*1000
  const after=await req(a)
  assert.equal(after.rooms.length,0)
  if(id==='wk'){assert.equal(after.magic.fx[a].end,now+30000);now+=30000;assert.equal((await req(a)).magic.fx[a],undefined)}
 }
 assert.equal((await req(a)).magic.pets[a].name,'星')
 assert.equal((await req(a,'','petCare',{item:5})).magic.pets[a].act.i,5)
 assert.ok((await req(b,'','petCare',{item:5})).error)
 const seen=new Set()
 for(let i=0;i<24;i++){now+=86400000;seen.add((await play(b,'wt')).magic.spin.i)}
 assert.equal(seen.size,24)
})
