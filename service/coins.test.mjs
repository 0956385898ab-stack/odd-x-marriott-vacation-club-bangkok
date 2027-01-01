import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {wallet,coinSets} from './coins.mjs'
test('Coin club: server clock, balance, member isolation, duplicate and overdraft protection',async()=>{
 const s=new DatabaseSync(':memory:')
 s.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
 const db={prepare:q=>({bind:(...args)=>()=>q.startsWith('SELECT')?{results:s.prepare(q).all(...args)}:{meta:s.prepare(q).run(...args)}}),batch:xs=>xs.map(x=>x())}
 const t=1900000000000
 assert.equal(coinSets.length,20)
 assert.equal((await wallet(db,'a','wallet','',t)).balance,30)
 const claim=now=>wallet(db,'a','collectCoins','',now)
 assert.equal((await claim(t)).balance,40)
 assert.equal((await claim(t+86399999)).changed,false)
 const redeem=()=>wallet(db,'a','redeemCoins','coin-15',t+86400000)
 assert.equal((await redeem()).changed,false)
 assert.equal((await claim(t+86400000)).balance,50)
 assert.equal((await redeem()).balance,0)
 assert.equal((await wallet(db,'b','wallet','',t)).balance,30)
 for(let j=2;j<=6;j++)await claim(t+j*86400000)
 assert.equal((await redeem()).balance,50)
 assert.equal(s.prepare("SELECT count(*) n FROM records WHERE kind='claim'").get().n,1)
 await assert.rejects(wallet(db,'a','redeemCoins','i0-1',t))
 s.close()
})
