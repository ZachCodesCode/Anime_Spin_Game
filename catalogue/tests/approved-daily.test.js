'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process');
const python=process.platform==='win32'?'python':'python3',script=path.join(__dirname,'../traits/importer/approved-daily.py');
const run=(args)=>{const p=spawnSync(python,args,{encoding:'utf8'});assert.equal(p.status,0,p.stderr||p.stdout);return JSON.parse(p.stdout||'null');};
test('approved daily knowledge import is typed, queryable and idempotent',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'dec04-knowledge-'));
 try{
  const db=path.join(dir,'knowledge.sqlite'),csv=path.join(dir,'approved.csv');
  const bootstrap=spawnSync(python,['-c','import sqlite3,sys; d=sqlite3.connect(sys.argv[1]); d.execute("CREATE TABLE identities(id TEXT PRIMARY KEY)"); d.execute("CREATE TABLE bindings(provider_id TEXT PRIMARY KEY,character_id TEXT NOT NULL)"); d.execute("INSERT INTO bindings VALUES (?,?)",("acdb-character-42","canonical-42")); d.commit()',db],{encoding:'utf8'});assert.equal(bootstrap.status,0,bootstrap.stderr);
  const columns=['answer_type','answer_candidate','alias_candidates','baseline_alias_additions','anime_planet_profile_urls','source_urls','jvmg_source_character_uri','rights_review','integration_status','evidence_scope','question_id','source_kind','release_gate','import_action','topic','anime_titles','manga_titles','artist_credit_evidence','production_review_resolution'];
  const lines=[columns.join(','),['character','Example Hero','Hero','', '', '', 'http://mediagraph.link/acdb/character/42','PENDING','production_hold','DIRECT','question-1','ACDB','REVIEW','UPSERT_APPROVED_EXPANSION','mind-readers','Example Anime','','',''].join(','),['real_manga_artist','Example Artist','Artist','', 'https://www.anime-planet.com/people/example-artist','','','PENDING','added','DIRECT','question-2','ANIME_PLANET_STAFF','REVIEW','UPSERT_APPROVED_EXPANSION','artists','Example Anime','Example Manga','VISIBLE_MANGA_ARTIST_CREDIT',''].join(',')];
  fs.writeFileSync(csv,lines.join('\n')+'\n');
  const first=run([script,'--csv',csv,'--database',db]),second=run([script,'--csv',csv,'--database',db]);
  assert.equal(first.new_entities,2);assert.equal(first.new_existing_identity_links,1);assert.ok(first.new_assertions>=6);assert.equal(first.new_evidence_records,2);
  assert.deepEqual(second,{new_aliases:0,new_assertions:0,new_entities:0,new_evidence_records:0,new_existing_identity_links:0,new_review_events:0});
  lines[1]=lines[1].replace(',production_hold,',',added,').replace(/,$/,',Owner reviewed candidate; rights unchanged');fs.writeFileSync(csv,lines.join('\n')+'\n');
  const updated=run([script,'--csv',csv,'--database',db]);assert.equal(updated.new_entities,0);assert.equal(updated.new_review_events,1);
  const query=spawnSync(python,['-c','import sqlite3,sys; d=sqlite3.connect(sys.argv[1]); print(d.execute("SELECT count(*) FROM approved_daily_assertions WHERE predicate=? AND value=?",("manga_credit","Example Manga")).fetchone()[0])',db],{encoding:'utf8'});
  assert.equal(query.status,0,query.stderr);assert.equal(query.stdout.trim(),'1');
  const rights=spawnSync(python,['-c','import sqlite3,sys; d=sqlite3.connect(sys.argv[1]); print(*d.execute("SELECT status,rights_review FROM approved_daily_evidence WHERE question_id=?",("question-1",)).fetchone())',db],{encoding:'utf8'});
  assert.equal(rights.status,0,rights.stderr);assert.equal(rights.stdout.trim(),'added PENDING');
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
