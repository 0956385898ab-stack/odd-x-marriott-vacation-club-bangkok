CREATE TABLE IF NOT EXISTS access(hash TEXT PRIMARY KEY,uid TEXT UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS records(kind TEXT, id TEXT, author TEXT, recipient TEXT, body TEXT, stamp INTEGER, PRIMARY KEY(kind,id));
CREATE INDEX IF NOT EXISTS inbox ON records(kind,recipient,author);
CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY, author TEXT, src TEXT);
