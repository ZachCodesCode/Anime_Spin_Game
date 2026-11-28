'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
const python=process.env.ASCENT_PYTHON||(process.platform==='win32'?'python':'python3');
function run(body){const r=cp.spawnSync(python,['-B','-c',setup+body,path.resolve(__dirname,'../universal')],{encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf-8:strict'},maxBuffer:8*1024*1024});assert.equal(r.status,0,r.stderr||r.error?.message);return JSON.parse(r.stdout);}
const setup=`import sys,pathlib,json,sqlite3,tempfile,hashlib,importlib.util\nsys.path.insert(0,sys.argv[1]);from engine import Engine,ROOT,TYPE,LABEL;from registry import Registry,Ambiguous;from language import translate\nsys.path.insert(0,str(ROOT/'catalogue/jvmg'));import trait_research as R\nspec=importlib.util.spec_from_file_location('existing_fixture_knowledge',ROOT/'catalogue/traits/importer/knowledge-store.py');K=importlib.util.module_from_spec(spec);spec.loader.exec_module(K)\nroot=ROOT/'catalogue/private';root.mkdir(exist_ok=True)\ndef fixture(p):\n knowledge=p/'knowledge.sqlite';stage=p/'staging.sqlite';d=K.connect(knowledge)\n identities=[{'id':'mal-character-'+str(i),'canonicalId':'mal-character-'+str(i),'name':'合成 Fixture '+str(i),'aliases':['Alias '+str(i)],'providerIds':['acdb-character-'+str(i)],'appearances':[{'title':'Synthetic Anime','media':'anime'}],'canonicalAppearances':[]} for i in [1,2]]\n rows=[]\n for i,c in enumerate(identities,1):\n  facts=[{'traitId':'appearance.hair_color','value':'white' if i==1 else 'black','sourceProvider':'ACDB','sourceType':'profile','trustStatus':'source_trusted','hold':None,'license':'ODbL-1.0 + DbCL-1.0','context':{'animeId':'fixture-anime','form':None,'persistence':'recurring'},'url':'https://example.invalid/source/'+str(i)}]\n  if i==1:\n   facts +=[{'traitId':trait,'value':value,'sourceProvider':'ACDB','sourceType':'profile','trustStatus':'source_trusted','hold':None,'context':{'animeId':'fixture-anime','form':form,'persistence':'transformation_specific'},'url':'https://example.invalid/source/1'} for trait,value,form in [('ability.element','fire','form-A'),('ability.named_power','flight','form-B')]]\n  rows.append({'providerId':'acdb-character-'+str(i),'identity':c,'hold':None,'sourceIdentity':{'id':str(i),'name':c['name']},'facts':facts,'profile':{}})\n prepared=p/'prepared.ndjson';prepared.write_text(json.dumps({'provider':'acdb','total':2,'hash':'synthetic-universal-fixture'})+'\\n'+'\\n'.join(json.dumps(r) for r in rows)+'\\n',encoding='utf8');K.ingest(d,prepared,2);d.close()\n d=sqlite3.connect(stage);R.schema(d);d.executescript('CREATE TABLE graph(name TEXT PRIMARY KEY,sha TEXT,complete INTEGER,stats TEXT);CREATE TABLE triple(graph TEXT,n INTEGER,s TEXT,p TEXT,o TEXT,kind TEXT,lang TEXT,datatype TEXT,PRIMARY KEY(graph,n));CREATE INDEX subject_idx ON triple(s,p);CREATE INDEX predicate_idx ON triple(p,o);')\n prefix='http://mediagraph.link/acdb/';tagp=prefix+'ont/characterTag';char=lambda i:prefix+'character/'+str(i);tag=lambda i:prefix+'charactertag/'+str(i);ordinals={'g1':0,'g2':0};predicates=set()\n def triple(s,p,o,kind='NamedNode',graph='g1'):\n  ordinals[graph]+=1;predicates.add(p);d.execute('INSERT INTO triple VALUES(?,?,?,?,?,?,?,?)',(graph,ordinals[graph],s,p,o,kind,'',''))\n tags=[(1,'gun','appearance','equipment.weapon','gun'),(2,'rifle','appearance','equipment.weapon','rifle'),(3,'flight','ability','ability.named_power','flight'),(4,'fire control','ability','ability.element','fire'),(5,'wings','appearance','appearance.physical_feature','wings'),(6,'no eyebrows','appearance','appearance.physical_feature','no_eyebrows')]\n for i,label,category,trait,value in tags:\n  body={'trait':trait,'value':value,'inspectedDefinition':{'nativeAliases':[],'parents':[]},'sourceReferenceURLs':['https://example.invalid/tag/'+str(i)]};d.execute('INSERT INTO research_definition VALUES(?,?,?,?,?,?,?,?,?)',('fixture',tag(i),label,category,'mapped_proposal',1,trait,json.dumps(value),json.dumps(body)));triple(tag(i),LABEL,label,'Literal')\n for i in [1,2,3]:triple(char(i),TYPE,prefix+'ont/Character');triple(char(i),LABEL,'合成 Native '+str(i),'Literal');d.execute('INSERT INTO research_character VALUES(?,?,?,?,?)',('fixture',char(i),'mal-character-'+str(i) if i<3 else None,'existing' if i<3 else 'unresolved','{}'))\n for i,t in [(1,1),(2,2),(3,1),(1,3),(1,4),(1,5),(1,6)]:triple(char(i),tagp,tag(t))\n triple(tag(99),LABEL,'Never Before Seen Power (engages in)','Literal');triple(char(3),tagp,tag(99))\n # The object is explicit; another character simply lacking the trait is unknown.\n neg='_:negative';owl='http://www.w3.org/2002/07/owl#';triple(neg,TYPE,owl+'NegativePropertyAssertion');triple(neg,owl+'sourceIndividual',char(2));triple(neg,owl+'assertionProperty',tagp);triple(neg,owl+'targetIndividual',tag(4))\n for graph in ['g1','g2']:d.execute('INSERT INTO graph VALUES(?,?,1,?)',(graph,'sha-'+graph,json.dumps({'predicates':{p:1 for p in predicates}})))\n d.execute('INSERT INTO research_build VALUES(?,?,?)',('fixture','complete',json.dumps({'sourceGraphs':{'g1':'sha-g1','g2':'sha-g2'}})));d.commit();d.close();return knowledge,stage\n`;
test('universal queries combine exact identities, aliases, firearm hierarchy, OR and pagination',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-test-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);e=Engine(k,s,'fixture');guns=e.query({'all':['guns'],'limit':2});combo=e.query({'all':['guns',{'trait':'appearance.hair_color','value':'white'}]});either=e.query({'any':['rifles','wings']});second=e.query({'all':['guns'],'limit':2,'offset':2});e.close();print(json.dumps({'guns':guns['total'],'combo':combo,'either':either['total'],'first':[r['character']['id'] for r in guns['results']],'second':[r['character']['id'] for r in second['results']]}))`);
 assert.equal(r.guns,3);assert.equal(r.combo.total,1);assert.equal(r.combo.results[0].character.id,'mal-character-1');assert.equal(r.combo.results[0].publicationEligible,false);assert.equal(r.either,2);assert.equal(new Set([...r.first,...r.second]).size,3);assert(r.combo.results[0].facts.some(f=>f.evidence?.graphSHA256==='sha-g1'));
});
test('explicit negative traits and OWL negatives never turn missing facts into false',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-negative-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);e=Engine(k,s,'fixture');fire=e.query({'not':['fire control']});eyebrows=e.query({'not':['eyebrows']});e.close();print(json.dumps({'fire':fire,'eyebrows':eyebrows}))`);assert.equal(r.fire.total,1);assert.equal(r.fire.results[0].character.id,'mal-character-2');assert.equal(r.fire.results[0].facts[0].evidence.targetIndividual,'http://mediagraph.link/acdb/charactertag/4');assert.equal(r.eyebrows.total,1);assert.equal(r.eyebrows.results[0].character.id,'mal-character-1');assert.equal(r.fire.missingIsNegative,false);
});
test('new source powers are discovered without a mapping build, importer or question category',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-dynamic-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);e=Engine(k,s,'fixture');query=e.query({'all':['Never Before Seen Power']});node=e.registry.nodes[e.registry.resolve('Never Before Seen Power')];e.close();print(json.dumps({'query':query,'node':node}))`);assert.equal(r.query.total,1);assert.equal(r.query.results[0].character.resolved,false);assert.equal(r.node.mappingStatus,'not_assessed');assert.equal(r.query.results[0].facts[0].rights,'held-per-graph');
});
test('strict evidence/publication/context filters keep research candidates from becoming approved answers',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-gates-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);e=Engine(k,s,'fixture');verified=e.query({'all':['guns'],'confidence':'verified'});published=e.query({'all':['guns'],'publicationEligible':True});incompatible=e.query({'all':['fire control','flight'],'confidence':'source_trusted'});strict=e.query({'all':['guns'],'requireKnownContext':True});e.close();print(json.dumps({'verified':verified['total'],'published':published['total'],'incompatible':incompatible['total'],'strict':strict['total']}))`);assert.deepEqual(r,{verified:0,published:0,incompatible:0,strict:0});
});
test('natural language uses deterministic resolution and rejects ambiguous mixed operators',()=>{
 const r=run(`r=Registry();q=translate('Find all anime characters who use a gun and have white hair',r);failed=False
try:translate('guns and swords or hats',r)
except ValueError:failed=True
cycle=False
try:Registry(curated=[{'id':'a','label':'A','category':'test','parents':['b']},{'id':'b','label':'B','category':'test','parents':['a']}])
except ValueError:cycle=True
print(json.dumps({'query':q['query'],'mixedRejected':failed,'cycleRejected':cycle}))`);assert.equal(r.query.all[0].concept,'weapon.firearm');assert.equal(r.query.all[1].value,'white');assert.equal(r.mixedRejected,true);assert.equal(r.cycleRejected,true);
});
test('source filters, stable value IDs and rejection decisions constrain all evidence layers',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-review-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);d=sqlite3.connect(k);d.execute("UPDATE observations SET body=json_set(body,'$.valueId','Q-fire') WHERE trait='ability.element'");d.commit();d.close()
 rejection={'id':'synthetic-rejection','claim':{'characterId':'mal-character-1','traitId':'ability.element','value':'fire'},'evidence':[],'status':'rejected','publicationEligible':False}
 e=Engine(k,s,'fixture',[rejection]);filtered=e.query({'all':['guns'],'sources':['JVMG/acdb']});excluded=e.query({'all':['fire control']});included=e.query({'all':['fire control'],'includeRejected':True});wrong=e.query({'all':[{'trait':'ability.element','value':'fire','valueId':'Q-other'}],'includeRejected':True});right=e.query({'all':[{'trait':'ability.element','value':'fire','valueId':'Q-fire'}],'includeRejected':True});e.close();print(json.dumps({'filtered':filtered['total'],'excluded':excluded['total'],'included':included['total'],'wrong':wrong['total'],'right':right['total']}))`);
 assert.deepEqual(r,{filtered:3,excluded:0,included:1,wrong:0,right:1});
});
test('source evidence uses exact graph coordinates and never inherits title-level traits',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-graphs-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);d=sqlite3.connect(s);prefix='http://mediagraph.link/acdb/';d.execute('INSERT INTO triple VALUES(?,?,?,?,?,?,?,?)',('g2',1,prefix+'character/1',prefix+'ont/characterTag',prefix+'charactertag/2','NamedNode','',''));d.execute('INSERT INTO triple VALUES(?,?,?,?,?,?,?,?)',('g2',2,prefix+'title/1',prefix+'ont/characterTag',prefix+'charactertag/1','NamedNode','',''));d.commit();d.close();e=Engine(k,s,'fixture');r=e.query({'all':['rifles'],'character':'mal-character-1'});guns=e.query({'all':['guns']});e.close();print(json.dumps({'rifles':r,'guns':guns['total']}))`);
 assert.equal(r.guns,3);assert.equal(r.rifles.total,1);assert.equal(r.rifles.results[0].facts[0].sourceLabel,'rifle');assert.equal(r.rifles.results[0].facts[0].evidence.graph,'g2');assert.equal(r.rifles.results[0].facts[0].evidence.ordinal,1);
});
test('positive absence assertions, metadata properties and identity collisions stay distinct',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-absence-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);d=sqlite3.connect(k);d.execute("UPDATE observations SET trait='appearance.physical_feature',value=?,body=json_set(body,'$.traitId','appearance.physical_feature','$.value','no_eyebrows') WHERE trait='appearance.hair_color' AND character_id='mal-character-2'",(json.dumps('no_eyebrows'),));d.commit();d.close();d=sqlite3.connect(s);d.execute('INSERT INTO triple VALUES(?,?,?,?,?,?,?,?)',('g2',1,'http://mediagraph.link/acdb/character/3','http://mediagraph.link/acdb/ont/height','172','Literal','',''));d.commit();d.close();e=Engine(k,s,'fixture');a=e.query({'not':['eyebrows'],'confidence':'source_trusted'});profile=e.query({'all':[{'predicate':'http://mediagraph.link/acdb/ont/height','value':'172'}]});e.close();r=Registry(definitions=[{'uri':'x:one','label':'Same','category':'occupation','body':{'trait':'occupation.role','value':'one'}},{'uri':'x:two','label':'Same','category':'identity','body':{'trait':'identity.species','value':'two'}}]);ambiguous=False
 try:r.resolve('Same')
 except Ambiguous:ambiguous=True
 print(json.dumps({'absence':a,'profile':profile,'ambiguous':ambiguous}))`);
 assert.equal(r.absence.total,1);assert.equal(r.absence.results[0].character.id,'mal-character-2');assert.equal(r.profile.total,1);assert.equal(r.profile.results[0].character.resolved,false);assert.equal(r.ambiguous,true);
});
test('private inventories retain Unicode and actual native definitions without treating targets as observed powers',()=>{
 const r=run(`from reports import inventory,cell
with tempfile.TemporaryDirectory(dir=root,prefix='universal-inventory-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);e=Engine(k,s,'fixture');report=inventory(e,p/'reports');e.close();import csv
 with (p/'reports'/'raw-trait-inventory.csv').open(encoding='utf8',newline='') as f:raw=list(csv.DictReader(f))
 with (p/'reports'/'character-power-associations.csv').open(encoding='utf8',newline='') as f:power=list(csv.DictReader(f))
 print(json.dumps({'summary':report,'raw':len(raw),'power':power,'cell':cell('=bad()'),'original':json.dumps('=bad()'),'encoding':sys.stdin.encoding},ensure_ascii=False))`);
 assert.equal(r.raw,7);assert.equal(r.summary.newTrustedAssociations,0);assert.equal(r.summary.publicationConceptsAtLeast150,0);assert(r.power.some(x=>x.display_name.includes('合成')));assert(r.power.every(x=>x.publication_eligible==='False'));assert.equal(r.cell,"'=bad()");assert.equal(JSON.parse(r.original),'=bad()');
});
test('worker reads strict UTF-8 input and emits multilingual JSON under a Windows-style cp1252 locale',()=>{
 const r=run(`import subprocess,os
with tempfile.TemporaryDirectory(dir=root,prefix='universal-encoding-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);packet={'action':'query','input':{'all':['guns'],'character':'合成 Fixture 1'},'options':{'knowledge':str(k),'stage':str(s),'build':'fixture'},'validatedReviews':[]};env={**os.environ,'PYTHONIOENCODING':'cp1252:strict','PYTHONUTF8':'0'};process=subprocess.run([sys.executable,'-B',str(ROOT/'catalogue/universal/worker.py')],input=json.dumps(packet,ensure_ascii=False).encode('utf8'),stdout=subprocess.PIPE,stderr=subprocess.PIPE,env=env);assert process.returncode==0,process.stderr.decode('utf8');result=json.loads(process.stdout.decode('utf8'));print(json.dumps(result,ensure_ascii=False))`);
 assert.equal(r.total,1);assert.equal(r.results[0].character.name,'合成 Fixture 1');assert.equal(r.results[0].character.aliases[0],'Alias 1');
});
test('weapon hierarchy excludes homonymous accessories and power meanings do not absorb contextual tags',()=>{
 const r=run(`definitions=[{'uri':'test:bow','label':'bow','category':'appearance','body':{'trait':'appearance.accessory','value':'bow'}},{'uri':'test:flight','label':'flying (engages in)','category':'identity','body':{'trait':'profile.activity','value':'flying','inspectedDefinition':{'nativeAliases':['flight']}}}];r=Registry(definitions=definitions);bow,_=r.expand(r.resolve('bows'));flight,_=r.expand(r.resolve('flight'));print(json.dumps({'bow':sorted(bow),'flight':sorted(flight),'powerRelatedContext':r.is_power(r.nodes['native:test:flight'])}))`);
 assert(!r.bow.includes('native:test:bow'));assert(!r.flight.includes('native:test:flight'));assert.equal(r.powerRelatedContext,true);
});
test('archive audits are checksummed, resumable and keep NSFW/quarantined fragments excluded',()=>{
 const r=run(`import tarfile,io
from archive_audit import run as audit
with tempfile.TemporaryDirectory(dir=root,prefix='universal-archive-') as tmp:
 p=pathlib.Path(tmp);archive=p/'sample.tar.gz';contents={'jvmg/acdb/new.ttl':b'<http://mediagraph.link/acdb/character/9> <http://example.invalid/ability> "Teleportation" .','jvmg/vndb/nsfw.ttl':b'not a graph','jvmg/acdb/publishers.ttl':b'broken'}
 with tarfile.open(archive,'w:gz') as tar:
  for name,data in contents.items():info=tarfile.TarInfo(name);info.size=len(data);tar.addfile(info,io.BytesIO(data))
 progress={'archiveSHA256':hashlib.sha256(archive.read_bytes()).hexdigest(),'members':[{'name':n,'sha256':hashlib.sha256(b).hexdigest(),'status':'quarantined' if 'publishers' in n else 'not-staged'} for n,b in contents.items()]};source=p/'progress.json';source.write_text(json.dumps(progress),encoding='utf8');first=audit(archive,source,p/'audit');second=audit(archive,source,p/'audit');checkpoint=json.loads((p/'audit'/'checkpoint.json').read_text(encoding='utf8'));changed=False
 with archive.open('ab') as f:f.write(b'changed')
 try:audit(archive,source,p/'audit')
 except ValueError:changed=True
 print(json.dumps({'first':first,'second':second,'statuses':[x['status'] for x in checkpoint['members']],'changedRejected':changed}))`);
 assert.equal(r.first.newlyAuditedGraphs,1);assert.equal(r.first.rawFragments,1);assert.deepEqual(r.first,r.second);assert.equal(r.first.admitted,0);assert(r.statuses.includes('excluded-nsfw'));assert(r.statuses.includes('previously-quarantined'));assert.equal(r.changedRejected,true);
});
test('full JSON and CSV query exports round-trip Unicode and include all pages',()=>{
 const r=run(`from worker import run as worker
import csv
with tempfile.TemporaryDirectory(dir=root,prefix='universal-export-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);base={'action':'export','input':{'all':['guns'],'limit':1},'options':{'knowledge':str(k),'stage':str(s),'build':'fixture'},'validatedReviews':[]};summaries=[]
 for format in ['csv','json']:
  output=p/('result.'+format);summaries.append(worker({**base,'options':{**base['options'],'output':str(output),'format':format}}))
 with (p/'result.csv').open(encoding='utf8',newline='') as f:c=list(csv.DictReader(f))
 j=json.loads((p/'result.json').read_text(encoding='utf8'));print(json.dumps({'totals':[x['exportRows'] for x in summaries],'csv':len(c),'json':len(j),'name':json.loads(c[0]['display_name_json']),'jsonName':j[0]['character']['name']}))`);
 assert.deepEqual(r.totals,[3,3]);assert.equal(r.csv,3);assert.equal(r.json,3);assert.equal(r.name,r.jsonName);assert(r.name.includes('合成'));
});
test('held knowledge without a canonical binding stays an unresolved source identity',()=>{
 const r=run(`with tempfile.TemporaryDirectory(dir=root,prefix='universal-unbound-') as tmp:
 p=pathlib.Path(tmp);k,s=fixture(p);d=sqlite3.connect(k);d.execute("UPDATE observations SET character_id=NULL,status='held',body=json_set(body,'$.characterId',NULL,'$.trustStatus','held') WHERE trait='ability.element'");d.commit();d.close();e=Engine(k,s,'fixture');r=e.query({'all':[{'trait':'ability.element','value':'fire'}],'sources':['ACDB']});e.close();print(json.dumps(r))`);
 assert.equal(r.total,1);assert.equal(r.results[0].character.resolved,false);assert.equal(r.results[0].character.id,'knowledge-source:acdb-character-1');assert.equal(r.results[0].publicationEligible,false);
});
test('possession and hypnotism actor concepts exclude victim and occupational context tags',()=>{
 const r=run(`prefix='http://mediagraph.link/vndb/trait/';defs=[{'uri':prefix+i,'label':label,'category':'identity' if 'engages' in label else 'plot_event','body':{'trait':'profile.activity','value':value}} for i,label,value in [('1288','possession (engages in)','possession'),('1289','benevolent possession (engages in)','benevolent_possession'),('817','possession (subject of)','possession_victim'),('266','hypnotism (engages in)','hypnotism'),('270','hypnotism (subject of)','hypnotism_victim')]];r=Registry(definitions=defs);pos,_=r.expand(r.resolve('possession'));hyp,_=r.expand(r.resolve('hypnosis'));print(json.dumps({'pos':sorted(pos),'hyp':sorted(hyp),'victimAudited':r.is_power(r.nodes['native:'+prefix+'817'])}))`);
 assert(r.pos.includes('native:http://mediagraph.link/vndb/trait/1288'));assert(r.pos.includes('native:http://mediagraph.link/vndb/trait/1289'));assert(!r.pos.includes('native:http://mediagraph.link/vndb/trait/817'));assert(r.hyp.includes('native:http://mediagraph.link/vndb/trait/266'));assert(!r.hyp.includes('native:http://mediagraph.link/vndb/trait/270'));assert.equal(r.victimAudited,true);
});
test('human-readable power synonyms include underscore values without changing stable value IDs',()=>{
 const r=run(`from registry import value_id
r=Registry(values=[('ability.named_power','time_manipulation')]);uid=value_id('ability.named_power','time_manipulation');expanded,_=r.expand(r.resolve('time manipulation'));print(json.dumps({'included':uid in expanded,'raw':r.nodes[uid]['value'],'mindDistinct':r.resolve('mind reading')!=r.resolve('telepathy'),'electricDistinct':r.resolve('electricity manipulation')!=r.resolve('lightning manipulation')}))`);
 assert.equal(r.included,true);assert.equal(r.raw,'time_manipulation');assert.equal(r.mindDistinct,true);assert.equal(r.electricDistinct,true);
});
