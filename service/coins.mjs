import catalog from '../catalog.json' with {type:'json'}
export const coinSets=catalog.filter(i=>i.coin&&i.china==null)
const chinaStock=catalog.filter(i=>i.coin&&i.china!=null)
export async function wallet(db,me,op,id,now=Date.now()){
 const q=(s,...v)=>db.prepare(s).bind(...v)
 const batch=[q("INSERT OR IGNORE INTO records VALUES('wallet',?,?,?,'{\"balance\":30,\"last\":0}',?)",me,me,me,now)]
 if(op==='collectCoins'){
 batch.push(q("UPDATE records SET body=json_set(body,'$.balance',json_extract(body,'$.balance')+10,'$.last',?),stamp=? WHERE kind='wallet' AND id=? AND (json_extract(body,'$.last')=0 OR json_extract(body,'$.last')<=?)",now,now,me,now-86400000))
 }else if(op==='redeemCoins'){
 const item=coinSets.concat(chinaStock).find(v=>v.id===id)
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

// Use canonical activity keys only after the world accepted the player's action.
const completionGames={flowers:'Yunnan Flower Market',village:'Yak Ride',skywayCN:'Yunnan–Chengdu Skyway',erhai:'Erhai Lake',fungi:'Wild Mushroom Hotpot',puer:'Pu’er Tea House',pandas:'Panda Sanctuary',operaCN:'Sichuan Opera Theatre',chili:'Sichuan Hotpot House',gardenCN:'Chengdu Tea Garden',trainCN:'Panda Express',tilesCN:'Mahjong House'}
const games={...completionGames,
 skyrail:'Dragon Express',dino:'Dino Express',run:'Fashion Runway',fans:'Runway Audience',mystery:'Mystery Claw',king:'Royal Throne',disco:'Disco Plaza',mega:'Mega Roller Coaster',claw:'Human Claw',cake:'Birthday Cake',keys:'Giant Keyboard',cannon:'Human Cannon',bounce:'Trampoline',sumo:'Sumo Arena',huntY:'Mushroom Forest',huntC:'Bamboo Forest',boat:'River Boat',ship:'Pirate Ship',pool:'Swimming Pool',cars:'Bumper Cars',tuk:'Tuk-tuk',coaster:'Roller Coaster',
 ramen:'Magical Ramen',onsen:'Japanese Onsen',fortune:'Lucky Shrine',sushi:'Sushi Express',picnic:'Sakura Garden',taiko:'Taiko Festival',dohyo:'Sumo Championship',capsule:'Gachapon Station',bullet:'Shinkansen Express',
 pearl:'Bubble Tea Factory',tofu:'Stinky Tofu Challenge',cutlet:'Giant Fried Chicken',sky101:'Taipei 101',scoot:'Scooter Madness',wish:'Sky Lantern Festival',temple:'Taiwanese Temple',lion:'Dragon Dance',ali:'Alishan Railway',
 wd:'Dragon Rider',wk:'Witch’s Kitchen',we:'Creature Hatchery',ww:'Sky Whale',wg:'Mutation Lab',wb:'Magic Battle',wp:'Mystery Portal',wt:'Fortune Wheel',wmc:'Magic Carpet',wcl:'Clone Factory',
 taxi:'Crazy Taxi',dimsum:'Dim Sum Madness',wok:'Wok Master',yaoGold:'Golden Fortune',tower:'Tower Climb',cruise:'Harbour Cruise',typhoon:'Typhoon 10',helicopter:'Harbour Helicopter',zombie:'Zombie Escape',prison:'Prison Break',river:'Death River',hour:'Witching Hour',
 'b-ride':'Duck Ride','b-party':'Beach Party','b-castle':'Sandcastle','b-drink':'Coconut Bar','b-relax':'Beach Relaxation','b-reveal':'Grand Reveal','b-niu':'NIU NIU'
}
for(const k of ['boat','coffin','web','bed','eye','snake','ghost','grave','trash','manhole','potion','bite'])games['f-'+k]='Blackgate · '+k
export function rewardKey(action,id,d,data,me){
 if(!me||data.error)return
 let k
 if(Object.hasOwn(completionGames,id))return
 if(['huntY','huntC'].includes(id))return action==='interact'&&data.rooms?.find(r=>r.id===id)?.seats.find(p=>p.uid===me)?.found.length===3?id:undefined
 if(action==='play'||action==='start')k=id
 if(action==='accept'||action==='join')k=data.rooms?.find(r=>r.start&&r.seats.some(p=>p.uid===me))?.id
 if(action==='hkStart')k=({2:'tower',3:'cruise',4:'typhoon',7:'typhoon',8:'zombie',10:'prison',11:'prison',12:'prison',13:'tower',14:'helicopter',15:'river'})[data.hk?.[me]?.mode]
 if(action==='bali')k='b-'+d.key
 if(action==='forbidden')k='f-'+d.key
 if(action==='hour')k='hour'
 if(action==='jump'&&data.moves?.[me]?.jump){
  const {x,z}=data.moves[me]
  if(d.activity==='taxi'&&x===193.5&&z===4.5)k='taxi'
  if(d.activity==='dimsum'&&x===145&&z===-7.5)k='dimsum'
  if(d.activity==='wok'&&x===154&&z===-7.5)k='wok'
 }
 if(typeof k==='string'&&Object.hasOwn(games,k))return k
}
export async function gameCoins(db,me,key,now=Date.now()){
 if(!Object.hasOwn(games,key))throw Error('Unknown game')
 const q=(s,...v)=>db.prepare(s).bind(...v),id=me+':'+key,nonce=crypto.randomUUID()
 const out=await db.batch([
 q("INSERT OR IGNORE INTO records VALUES('wallet',?,?,?,? ,?)",me,me,me,JSON.stringify({balance:30,last:0}),now),
 q("INSERT INTO records VALUES('gameCoin',?,?,?,?,?) ON CONFLICT(kind,id) DO UPDATE SET stamp=excluded.stamp,body=excluded.body WHERE records.stamp<=?",id,me,me,JSON.stringify({nonce}),now,now-86400000),
 q("UPDATE records SET body=json_set(body,'$.balance',json_extract(body,'$.balance')+10),stamp=? WHERE kind='wallet' AND id=? AND EXISTS(SELECT 1 FROM records WHERE kind='gameCoin' AND id=? AND json_extract(body,'$.nonce')=?)",now,me,id,nonce),
 q("SELECT stamp FROM records WHERE kind='gameCoin' AND id=?",id)
 ])
 return {name:games[key],amount:out[2].meta.changes?10:0,next:out[3].results[0].stamp+86400000}
}
