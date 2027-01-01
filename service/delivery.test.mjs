import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {openDelivery,interval,prizeById} from './delivery.mjs'
test('Delivery · concurrent opens, rolling clock, unique inventory, independent players',async()=>{
 const store=new DatabaseSync(':memory:')
 store.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
 const db={prepare(q){return {bind(...v){const s=store.prepare(q);return {all:()=>({results:s.all(...v)}),run:()=>({meta:s.run(...v)}),q}}}},batch(commands){return commands.map(c=>c.q.startsWith('SELECT')?c.all():c.run())}}
 const now=1900000000000
 const first=await Promise.all(Array.from({length:6},()=>openDelivery(db,'a',now)))
 assert.equal(new Set(first.map(v=>v.item)).size,1)
 assert.equal(first.filter(v=>v.awarded).length,1)
 assert.ok((await openDelivery(db,'b',now)).awarded)
 assert.equal((await openDelivery(db,'a',now+interval-1)).awarded,false)
 const got=new Set([first[0].item])
 for(let n=1;n<prizeById.size;n++)got.add((await openDelivery(db,'a',now+interval*n)).item)
 assert.equal(got.size,prizeById.size);assert.equal(prizeById.size,70)
 assert.equal((await openDelivery(db,'a',now+interval*prizeById.size)).repeat,true)
 assert.equal(store.prepare("SELECT COUNT(*) AS n FROM records WHERE kind='claim' AND recipient='a'").get().n,prizeById.size)
 store.close()
})
