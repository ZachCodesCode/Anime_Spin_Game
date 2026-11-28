'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
function run(body){const code=`import sys,json,pathlib,tempfile,sqlite3\nsys.path.insert(0,sys.argv[1])\nimport completion as C\n${body}`;const r=cp.spawnSync(process.env.ASCENT_PYTHON||(process.platform==='win32'?'python':'python3'),['-B','-c',code,path.resolve(__dirname,'../jvmg')],{encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf-8:strict'},maxBuffer:4e6});assert.equal(r.status,0,r.stderr||r.error?.message);return JSON.parse(r.stdout);}
test('content identity assessment requires stable corroboration; cluster and franchise/name leads never auto-merge',()=>{
 const result=run(`b={'wikidata-character-Q1':'mal-character-1','wikidata-character-Q2':'mal-character-2'};names={'mal-character-1':{'合成'},'mal-character-2':{'other'}}
rows=[C.classify('uri',None,b,{'Q1'},set(),{'合成'},names),C.classify('uri',None,b,set(),{'mal-character-1'},{'合成'},names),C.classify('uri',None,b,{'Q1'},{'mal-character-2'},{'合成'},names),C.classify('uri',None,b,set(),set(),{'合成'},names),C.classify('uri',None,b,set(),set(),{'合成'},names,{'mal-character-1'})]
print(json.dumps(rows))`);assert.equal(result[0].identityDisposition,'secure_match_existing');assert.equal(result[1].canonicalId,null);assert.equal(result[2].identityDisposition,'conflicting_identity_evidence');assert.equal(result[3].identityDisposition,'insufficient_evidence');assert.equal(result[4].identityDisposition,'potential_match_review');
});
test('content reconciliation checkpoints resume idempotently and retain every unresolved record behind source holds',()=>{
 const result=run(`import trait_research as T
root=C.ROOT/'catalogue/private';root.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory(dir=root,prefix='phase7-fixture-') as tmp:
 p=pathlib.Path(tmp);stage=p/'stage.sqlite';knowledge=p/'knowledge.sqlite';db=sqlite3.connect(stage);T.schema(db);db.executescript('CREATE TABLE graph(name TEXT,sha TEXT,complete INTEGER,stats TEXT);CREATE TABLE triple(graph TEXT,n INTEGER,s TEXT,p TEXT,o TEXT,kind TEXT,lang TEXT,datatype TEXT);CREATE INDEX predicate_idx ON triple(p,o);');db.execute('INSERT INTO graph VALUES(?,?,1,?)',('test','hash','{}'));db.execute('INSERT INTO research_build VALUES(?,?,?)',('fixture','complete','{}'))
 for n in range(3):db.execute('INSERT INTO research_character VALUES(?,?,?,?,?)',('fixture','http://mediagraph.link/vndb/character/'+str(n),None,'unresolved_source_identity','{}'))
 db.commit();db.close();db=sqlite3.connect(knowledge);db.executescript('CREATE TABLE bindings(provider_id TEXT,character_id TEXT);CREATE TABLE identities(id TEXT,body TEXT);');db.commit();db.close()
 a=C.reconcile(stage,knowledge,p/'out','fixture',1,1);b=C.reconcile(stage,knowledge,p/'out','fixture',1);c=C.reconcile(stage,knowledge,p/'out','fixture',1);assert not a['complete'];assert b==c;assert b['assessed']==3;assert b['rightsDispositions']['restricted_or_permission_held_source_record']==3;assert b['newCanonicalIdentitiesAdmitted']==0
 checkpoint=json.loads((p/'out/checkpoint.json').read_text());part=p/'out'/checkpoint['batches'][0]['file'];part.write_bytes(b'tamper')
 try:C.reconcile(stage,knowledge,p/'out','fixture',1);raise AssertionError('Tampered checkpoint accepted')
 except ValueError:pass
 print(json.dumps({'complete':b['complete'],'records':b['assessed'],'rightsHeld':3,'tamperRejected':True}))`);assert.deepEqual(result,{complete:true,records:3,rightsHeld:3,tamperRejected:true});
});

test('additive Wikidata selection holds fact-loss and unbound identities instead of reducing existing knowledge',()=>{
 const result=run(`D=C.load('phase7_delta',C.ROOT/'catalogue/enrichment/wikidata-delta.py')
root=C.ROOT/'catalogue/private';root.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory(dir=root,prefix='phase7-delta-fixture-') as tmp:
 p=pathlib.Path(tmp);file=p/'known.sqlite';db=sqlite3.connect(file);db.executescript('CREATE TABLE bindings(provider_id TEXT,character_id TEXT);CREATE TABLE records(provider_id TEXT,version INTEGER,body TEXT);CREATE TABLE current_records(provider_id TEXT,version INTEGER);CREATE TABLE observations(provider_id TEXT,version INTEGER,trait TEXT,value TEXT,body TEXT,status TEXT);CREATE TABLE current_fields(provider_id TEXT,version INTEGER,facet TEXT);')
 fact=lambda v:{'traitId':'occupation.role','value':v,'trustStatus':'wikidata_source_trusted','context':{},'facet':'trait|occupation.role'}
 for n in [1,2,4,5,6]:
  pid='wikidata-character-Q'+str(n);db.execute('INSERT INTO bindings VALUES(?,?)',(pid,'mal-character-'+str(n)));db.execute('INSERT INTO records VALUES(?,1,?)',(pid,json.dumps({'profile':{'identifiers':{'aliases':['Old documented alias']}}}) if n==4 else json.dumps({'profile':{'appearances':[{'media':'anime','wikidataId':'Q100'}]}}) if n==5 else json.dumps({'identity':{'sourceProvider':'Wikidata','appearances':[{'media':'anime','wikidataId':'Q101'}]}}) if n==6 else '{}'));db.execute('INSERT INTO current_records VALUES(?,1)',(pid,));db.execute('INSERT INTO observations VALUES(?,1,?,?,?,?)',(pid,'occupation.role',json.dumps('pirate'),json.dumps(fact('pirate')),'wikidata_source_trusted'));db.execute('INSERT INTO current_fields VALUES(?,1,?)',(pid,'trait|occupation.role'))
 db.commit();db.close();source=p/'source.json';source.write_text(json.dumps({'provider':'Wikidata','license':'CC0-1.0','characterIds':['Q1','Q2','Q3','Q4','Q5','Q6'],'entities':{}}));prepared=p/'input.ndjson';header={'provider':'wikidata','hash':'fixture','inputSha256':C.sha(source)};rows=[{'providerId':'wikidata-character-Q'+str(n),'identity':{'id':'mal-character-'+str(n)},'hold':None,'profile':{},'facts':[fact('doctor')] if n==1 else [fact('pirate'),fact('doctor')]} for n in [1,2,3,4,5,6]];prepared.write_text(json.dumps(header)+'\\n'+'\\n'.join(json.dumps(r) for r in rows)+'\\n');a=D.select(file,prepared,source,p/'output');b=D.select(file,prepared,source,p/'output');assert a==b;assert a['selectedAdditiveRecords']==1;assert a['heldRecords']==5;assert a['recordsWithPossibleAnimeAssignmentLoss']==2;assert json.loads((p/'output/selected-snapshot.json').read_text())['characterIds']==['Q2'];print(json.dumps({'selected':1,'held':5,'idempotent':True}))`);assert.deepEqual(result,{selected:1,held:5,idempotent:true});
});

test('licensed identity refinements reuse completed batches but never clear trait permissions or merge conflicting IDs',()=>{
 const result=run(`import gzip
root=C.ROOT/'catalogue/private';root.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory(dir=root,prefix='phase7-refine-fixture-') as tmp:
 p=pathlib.Path(tmp);base=p/'base';base.mkdir();stage=p/'stage.sqlite';known=p/'known.sqlite';d=sqlite3.connect(stage);d.executescript('CREATE TABLE research_name(build TEXT,character TEXT,term TEXT);CREATE TABLE research_character(build TEXT,canonical_id TEXT);')
 for n,name in [(1,'合成一号'),(2,'Different Person')]:d.execute('INSERT INTO research_name VALUES(?,?,?)',('fixture','http://mediagraph.link/acdb/character/'+str(n),C.norm(name)))
 d.commit();d.close();d=sqlite3.connect(known);d.executescript('CREATE TABLE bindings(provider_id TEXT,character_id TEXT);CREATE TABLE identities(id TEXT,body TEXT);')
 for n,name in [(1,'合成一号'),(2,'Other Fixture')]:
  d.execute('INSERT INTO bindings VALUES(?,?)',('wikidata-character-Q'+str(n),'mal-character-'+str(n)));d.execute('INSERT INTO identities VALUES(?,?)',('mal-character-'+str(n),json.dumps({'id':'mal-character-'+str(n),'name':name,'aliases':[],'appearances':[{'media':'anime','title':'Fixture'}]})))
 d.commit();d.close();batch=base/'batch.jsonl.gz'
 with gzip.open(batch,'wt',encoding='utf8') as f:
  for n in [1,2]:f.write(json.dumps({'sourceURI':'http://mediagraph.link/acdb/character/'+str(n),'sourceProvider':'acdb','identityDisposition':'insufficient_evidence','basis':'no prior evidence','leads':[],'disposition':'restricted_or_permission_held_source_record'})+'\\n')
 (base/'checkpoint.json').write_text(json.dumps({'complete':True,'batches':[{'file':'batch.jsonl.gz','sha256':C.sha(batch)}]}));(base/'summary.json').write_text(json.dumps({'fingerprint':'fixture','identityDispositions':{'insufficient_evidence':2},'byProvider':{'acdb':{'insufficient_evidence':2}},'initialMatchedSourceRecords':0,'initialMatchedCanonicalCharacters':0,'rightsDispositions':{'restricted_or_permission_held_source_record':2},'assessed':2}));entities={}
 for n in [1,2]:entities['Q'+str(n)]={'id':'Q'+str(n),'lastrevid':10,'claims':{'P7013':[{'id':'Q'+str(n)+'$source','rank':'normal','mainsnak':{'snaktype':'value','datavalue':{'value':str(n)}}}]}}
 source=p/'wikidata.json';source.write_text(json.dumps({'provider':'Wikidata','license':'CC0-1.0','characterIds':['Q1','Q2'],'entities':entities}));a=C.refine(stage,known,base,source,None,p/'out','fixture');assert a['newSecureResearchMatches']==1;assert a['identityDispositions']['potential_match_review']==1;assert a['newCanonicalIdentitiesAdmitted']==0;assert a['rightsDispositions']['restricted_or_permission_held_source_record']==2
 entities['Q2']['claims']['P7013'][0]['mainsnak']['datavalue']['value']='1';source2=p/'conflict.json';source2.write_text(json.dumps({'provider':'Wikidata','license':'CC0-1.0','characterIds':['Q1','Q2'],'entities':entities}));b=C.refine(stage,known,base,source2,None,p/'conflict','fixture');assert b['newSecureResearchMatches']==0;assert b['identityDispositions']['conflicting_identity_evidence']==1
 print(json.dumps({'secureResearchMatch':1,'canonicalAdmissions':0,'rightsHeld':2,'conflictRejected':True}))`);assert.deepEqual(result,{secureResearchMatch:1,canonicalAdmissions:0,rightsHeld:2,conflictRejected:true});
});
