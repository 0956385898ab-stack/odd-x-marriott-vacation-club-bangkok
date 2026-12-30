WITH RECURSIVE roster(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM roster WHERE n<73),
members(uid) AS (SELECT 'p'||n FROM roster UNION SELECT id FROM records WHERE kind='person' AND id LIKE 'u-%'),
gifts AS (SELECT uid, 'cloud-'||((row_number() OVER (ORDER BY uid)-1)%10) AS item FROM members)
INSERT OR IGNORE INTO records(kind,id,author,recipient,body,stamp)
SELECT 'claim',uid||'_'||item,'club',uid,json_object('item',item),unixepoch()*1000 FROM gifts
WHERE NOT EXISTS(SELECT 1 FROM records r WHERE r.kind='claim' AND r.recipient=uid AND json_extract(r.body,'$.item') LIKE 'cloud-%');
