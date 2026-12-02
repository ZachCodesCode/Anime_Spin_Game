"""Idempotent, private typed-entity extension of the existing knowledge SQLite.

The input is a scored daily integration CSV kept outside the production repository.
Editorial approval and source evidence remain distinct from publication permission.
"""
import argparse
import csv
import hashlib
import json
import re
import sqlite3
import unicodedata
from pathlib import Path

SCHEMA = '''
CREATE TABLE IF NOT EXISTS approved_daily_entities(
 id TEXT PRIMARY KEY, entity_type TEXT NOT NULL, canonical_name TEXT NOT NULL,
 normalized_name TEXT NOT NULL, source_key TEXT NOT NULL UNIQUE,
 rights_status TEXT NOT NULL, publication_authorized INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS approved_daily_entities_lookup ON approved_daily_entities(entity_type,normalized_name);
CREATE TABLE IF NOT EXISTS approved_daily_aliases(
 entity_id TEXT NOT NULL, normalized_alias TEXT NOT NULL, alias TEXT NOT NULL,
 PRIMARY KEY(entity_id,normalized_alias));
CREATE TABLE IF NOT EXISTS approved_daily_links(
 entity_id TEXT NOT NULL, existing_identity_id TEXT NOT NULL,
 PRIMARY KEY(entity_id,existing_identity_id));
CREATE TABLE IF NOT EXISTS approved_daily_assertions(
 id TEXT PRIMARY KEY, entity_id TEXT NOT NULL, predicate TEXT NOT NULL,
 value TEXT NOT NULL, evidence_scope TEXT NOT NULL, review_status TEXT NOT NULL,
 publication_authorized INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS approved_daily_assertions_query ON approved_daily_assertions(predicate,value,entity_id);
CREATE TABLE IF NOT EXISTS approved_daily_evidence(
 id TEXT PRIMARY KEY, entity_id TEXT NOT NULL, question_id TEXT NOT NULL,
 source_kind TEXT NOT NULL, rights_review TEXT NOT NULL, release_gate TEXT NOT NULL,
 status TEXT NOT NULL, source_payload TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS approved_daily_review_events(
 id TEXT PRIMARY KEY, entity_id TEXT NOT NULL, question_id TEXT NOT NULL,
 candidate TEXT NOT NULL, decision TEXT NOT NULL, basis TEXT NOT NULL,
 recorded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
'''

def norm(value):
 return ''.join(c for c in unicodedata.normalize('NFKD',value).lower() if c.isascii() and c.isalnum())

def split(value):return [x.strip() for x in (value or '').split(' | ') if x.strip()]

def ident(value):return hashlib.sha256(json.dumps(value,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()

KINDS={'real_manga_artist':'person','character':'character','anime_title':'anime_work','species':'species','power_system':'power_system','fictional_business':'organization'}

def source_key(row):
 kind=KINDS[row['answer_type']]
 if kind=='character' and row['jvmg_source_character_uri']:
  uri=split(row['jvmg_source_character_uri'])[0]
  return kind+':source:'+uri
 if kind=='person':
  uri=next((x for x in split(row['anime_planet_profile_urls']) if '/people/' in x),None)
  if not uri:uri=next((x for x in split(row['source_urls']) if '/people/' in x),None)
  if uri:return kind+':source:'+uri
 if kind=='anime_work':
  uri=next((x for x in split(row['source_urls']) if re.search(r'/work/\w+',x)),None)
  if uri:return kind+':source:'+uri
 context=split(row['anime_titles'])
 return 'name:'+ident([kind,norm(row['answer_candidate']),sorted(map(norm,context))[:3]])

def fact(db,entity,predicate,value,scope,status):
 value=str(value).strip()
 if not value:return
 fid=ident([entity,predicate,value,scope])
 db.execute('INSERT INTO approved_daily_assertions VALUES(?,?,?,?,?,?,0) ON CONFLICT(id) DO UPDATE SET review_status=excluded.review_status',(fid,entity,predicate,value,scope,status))

def import_rows(db,rows):
 old={t:db.execute('SELECT count(*) FROM '+t).fetchone()[0] for t in ['approved_daily_entities','approved_daily_aliases','approved_daily_links','approved_daily_assertions','approved_daily_evidence','approved_daily_review_events']}
 existing_binding=dict(db.execute('SELECT provider_id,character_id FROM bindings'))
 for row in rows:
  kind=KINDS[row['answer_type']];name=row['answer_candidate'].strip();key=source_key(row);entity='daily-'+ident([kind,key])[:32]
  rights=row['rights_review'];status=row['integration_status'];scope=row['evidence_scope'];qid=row['question_id']
  db.execute('INSERT OR IGNORE INTO approved_daily_entities VALUES(?,?,?,?,?,?,0)',(entity,kind,name,norm(name),key,rights))
  canonical=db.execute('SELECT canonical_name FROM approved_daily_entities WHERE id=?',(entity,)).fetchone()[0]
  for alias in [name,*split(row['alias_candidates']),*split(row['baseline_alias_additions'])]:
   normalized=norm(alias)
   if normalized and normalized!=norm(canonical):db.execute('INSERT OR IGNORE INTO approved_daily_aliases VALUES(?,?,?)',(entity,normalized,alias))
  for uri in split(row['jvmg_source_character_uri']):
   match=re.search(r'/acdb/character/(\d+)',uri)
   if kind=='character' and match:
    canonical=existing_binding.get('acdb-character-'+match.group(1))
    if canonical:db.execute('INSERT OR IGNORE INTO approved_daily_links VALUES(?,?)',(entity,canonical))
  fact(db,entity,'scheduled_question',qid,scope,status)
  fact(db,entity,'approved_trait',row['topic'],scope,status)
  for title in split(row['anime_titles']):
   if kind=='character':fact(db,entity,'appears_in_anime',title,scope,status)
   elif kind=='person':fact(db,entity,'associated_anime_work',title,scope,status)
   elif kind in {'species','power_system','organization'}:fact(db,entity,'present_in_anime',title,scope,status)
  if kind=='person':
   if 'VISIBLE_MANGA_ARTIST_CREDIT' in row['artist_credit_evidence']:
    fact(db,entity,'verified_role','manga_artist',scope,status)
    for title in split(row['manga_titles']):fact(db,entity,'manga_credit',title,scope,status)
   else:fact(db,entity,'unverified_role','artist_filter_only',scope,'production_hold')
  if kind=='anime_work':fact(db,entity,'anime_classification',row['topic'],scope,status)
  if kind=='species':fact(db,entity,'species_classification',name,scope,status)
  if kind=='power_system':fact(db,entity,'power_system_name',name,scope,status)
  if kind=='organization':fact(db,entity,'fictional_business_name',name,scope,status)
  payload=json.dumps(row,ensure_ascii=False,sort_keys=True,separators=(',',':'))
  eid=ident([entity,qid,row['answer_candidate'],row['source_urls'],row['import_action']])
  db.execute('INSERT INTO approved_daily_evidence VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,source_payload=excluded.source_payload',(eid,entity,qid,row['source_kind'],rights,row['release_gate'],status,payload))
  basis=row.get('production_review_resolution','').strip()
  if basis:
   event_id=ident([entity,qid,name,'owner_approved_added',basis])
   db.execute('INSERT OR IGNORE INTO approved_daily_review_events(id,entity_id,question_id,candidate,decision,basis) VALUES(?,?,?,?,?,?)',(event_id,entity,qid,name,'owner_approved_added',basis))
 new={t:db.execute('SELECT count(*) FROM '+t).fetchone()[0]-old[t] for t in old}
 return {'new_entities':new['approved_daily_entities'],'new_aliases':new['approved_daily_aliases'],'new_existing_identity_links':new['approved_daily_links'],'new_assertions':new['approved_daily_assertions'],'new_evidence_records':new['approved_daily_evidence'],'new_review_events':new['approved_daily_review_events']}

def run(path,database):
 db=sqlite3.connect(database,timeout=60)
 try:
  if not db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='identities'").fetchone():raise ValueError('Expected the existing knowledge database, not a new database')
  db.execute('PRAGMA busy_timeout=60000')
  with db:
   db.executescript(SCHEMA)
   with open(path,encoding='utf-8',newline='') as file:result=import_rows(db,csv.DictReader(file))
  return result
 finally:db.close()

if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--csv',required=True);parser.add_argument('--database',required=True)
 args=parser.parse_args();print(json.dumps(run(Path(args.csv),Path(args.database)),sort_keys=True))
