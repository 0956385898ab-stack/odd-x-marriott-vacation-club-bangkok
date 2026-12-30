import prizes from '../delivery.json' with {type:'json'}
export const interval=86400000
export const prizeById=new Map(prizes.map(p=>[p.id,p]))
// The envelope and the inventory claim are committed in one D1 transaction.
// A concurrent request can read the winning envelope but cannot award a second item.
export async function openDelivery(db,me,now=Date.now()){
 const sql=(q,...args)=>db.prepare(q).bind(...args)
 const {results}=await sql("SELECT body FROM records WHERE kind='claim' AND recipient=?",me).all()
 const have=new Set(results.map(r=>JSON.parse(r.body).item))
 const fresh=prizes.filter(p=>!have.has(p.id))
 const pool=fresh.length?fresh:prizes
 const tiers=Object.entries({Common:50,Rare:30,Epic:15,Legendary:5}).filter(([tier])=>pool.some(p=>p.rarity===tier))
 const random=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296
 let roll=random()*tiers.reduce((n,[,weight])=>n+weight,0)
 const [tier]=tiers.find(([,w])=>(roll-=w)<0)
 const choices=pool.filter(p=>p.rarity===tier)
 const item=choices[Math.floor(random()*choices.length)].id
 const body=JSON.stringify({item,repeat:!fresh.length,nonce:crypto.randomUUID()})
 const [result,,read]=await db.batch([
  sql("INSERT INTO records(kind,id,author,recipient,body,stamp) VALUES('delivery',?,?,?,?,?) ON CONFLICT(kind,id) DO UPDATE SET body=excluded.body,stamp=excluded.stamp WHERE records.stamp<=?",me,me,me,body,now,now-interval),
  sql("INSERT OR IGNORE INTO records(kind,id,author,recipient,body,stamp) SELECT 'claim',?,?,?,?,? WHERE EXISTS(SELECT 1 FROM records WHERE kind='delivery' AND id=? AND body=?)",me+'_'+item,me,me,JSON.stringify({item}),now,me,body),
  sql("SELECT body,stamp FROM records WHERE kind='delivery' AND id=?",me)
 ])
 const row=read.results[0]
 return {...JSON.parse(row.body),stamp:row.stamp,awarded:!!result.meta.changes}
}
