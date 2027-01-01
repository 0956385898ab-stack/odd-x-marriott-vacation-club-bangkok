import catalog from '../catalog.json' with {type:'json'}
export const coinSets=catalog.filter(i=>i.coin)
export async function wallet(db,me,op,id,now=Date.now()){
 const q=(s,...v)=>db.prepare(s).bind(...v)
 const batch=[q("INSERT OR IGNORE INTO records VALUES('wallet',?,?,?,'{\"balance\":30,\"last\":0}',?)",me,me,me,now)]
 if(op==='collectCoins'){
 batch.push(q("UPDATE records SET body=json_set(body,'$.balance',json_extract(body,'$.balance')+10,'$.last',?),stamp=? WHERE kind='wallet' AND id=? AND (json_extract(body,'$.last')=0 OR json_extract(body,'$.last')<=?)",now,now,me,now-86400000))
 }else if(op==='redeemCoins'){
 const item=coinSets.find(v=>v.id===id)
 if(!item)throw Error('Unknown set')
 const key=me+'_'+id,nonce=crypto.randomUUID()
 batch.push(q("UPDATE records SET body=json_set(body,'$.balance',json_extract(body,'$.balance')-?,'$.receipt',?),stamp=? WHERE kind='wallet' AND id=? AND json_extract(body,'$.balance')>=? AND NOT EXISTS(SELECT 1 FROM records WHERE kind='claim' AND id=?)",item.price,nonce,now,me,item.price,key))
 batch.push(q("INSERT INTO records SELECT 'claim',?,?,?,?,? WHERE EXISTS(SELECT 1 FROM records WHERE kind='wallet' AND id=? AND json_extract(body,'$.receipt')=?)",key,me,me,JSON.stringify({item:id}),now,me,nonce))
 }
 batch.push(q("SELECT body FROM records WHERE kind='wallet' AND id=?",me))
 const out=await db.batch(batch)
 const {balance,last}=JSON.parse(out.at(-1).results[0].body)
 return {balance,last,now,changed:!!out[1]?.meta?.changes}
}
