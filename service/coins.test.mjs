import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {wallet,coinSets,gameCoins,rewardKey} from './coins.mjs'
test('Coin club: server clock, balance, member isolation, duplicate and overdraft protection',async()=>{
 const s=new DatabaseSync(':memory:')
 s.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
 const db={prepare:q=>({bind:(...args)=>()=>q.startsWith('SELECT')?{results:s.prepare(q).all(...args)}:{meta:s.prepare(q).run(...args)}}),batch:xs=>xs.map(x=>x())}
 const t=1900000000000
 assert.equal(coinSets.length,42)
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
 assert.equal(coinSets.filter(i=>i.price===150).length,12)
 const play=(who,game,when=t)=>gameCoins(db,who,game,when)
 assert.equal((await play('b','mega')).amount,10)
 assert.equal((await play('b','mega',t+86399999)).amount,0)
 assert.equal((await play('b','mega',t+86400000)).amount,10)
 assert.equal((await play('a','mega')).amount,10)
 for(const key of ['sushi','mystery','huntY','wd','prison','taxi','wok','tower','dimsum','river'])assert.equal((await play('b',key)).amount,10)
 assert.equal((await wallet(db,'b','wallet','',t)).balance,150)
 assert.equal((await wallet(db,'b','redeemCoins','coin-30',t)).balance,0)
 assert.equal((await wallet(db,'b','redeemCoins','coin-30',t)).changed,false)
 assert.equal((await wallet(db,'b','collectCoins','',t)).balance,10)
 assert.equal(rewardKey('play','mega',{}, {error:'full'},'b'),undefined)
 assert.equal(rewardKey('play','mega',{}, {},'b'),'mega')
 assert.equal(rewardKey('jump','',{activity:'wok'},{moves:{b:{x:12,z:4,jump:true}}},'b'),undefined)
 assert.equal(rewardKey('hkStart','',{},{hk:{b:{mode:12}}},'b'),'prison')
 const stock=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url),'utf8')).filter(i=>i.china!=null)
 assert.equal(stock.length,20)
 for(const i of stock){
 const user='shop-'+i.id
 assert.equal((await wallet(db,user,'redeemCoins',i.id)).changed,false)
 s.prepare("UPDATE records SET body=json_set(body,'$.balance',200) WHERE kind='wallet' AND id=?").run(user)
 assert.equal((await wallet(db,user,'redeemCoins',i.id)).balance,200-i.price)
 assert.equal((await wallet(db,user,'redeemCoins',i.id)).changed,false)
 assert.equal((await wallet(db,user,'wallet')).balance,200-i.price)
 }
 s.close()
})

test('Local shop stock and world specials stay distinct',()=>{
 assert.ok(coinSets.every(i=>i.shop===98))
 assert.deepEqual(coinSets.filter(i=>i.price===150).map(i=>i.special),Array.from({length:12},(_,i)=>i))
 const catalog=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url),'utf8'))
 assert.equal(catalog.filter(i=>i.shop===96).length,10)
 assert.ok(catalog.filter(i=>i.shop===96).every(i=>i.hkLook!=null))
 assert.ok(catalog.filter(i=>i.shop===97).every(i=>i.fzLook!=null||i.cloud))
 assert.equal(catalog.filter(i=>i.cloud).length,10)
})
