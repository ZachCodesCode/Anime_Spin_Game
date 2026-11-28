"""Phase 7 offline content audits using the existing stores; never grants admission.

All inputs are read-only. Private immutable batch files are the resumable audit,
not a competing character database. Existing identity and context engines remain
responsible for matching and compound-query interpretation.
"""
import argparse, collections, csv, gzip, hashlib, json, pathlib, re, sqlite3, statistics, sys, os, subprocess
from stage import private
from knowledge import native, load
from trait_mapping import norm
ROOT=pathlib.Path(__file__).resolve().parents[2]
BUILD='e7eda08adba87e136db3142925dab4af00af3e20b7fa1eff86a84958bf267bf8'
CREW={'mal-character-40':'Monkey D. Luffy','mal-character-62':'Roronoa Zoro','mal-character-723':'Nami','mal-character-724':'Usopp','mal-character-305':'Sanji','mal-character-309':'Tony Tony Chopper','mal-character-61':'Nico Robin','mal-character-64':'Franky','mal-character-5627':'Brook','mal-character-18938':'Jinbe'}
THRESHOLDS=[50,100,150,250,500,1000,2500,5000]
def ro(file):
 p=pathlib.Path(file).resolve()
 if not p.is_file():raise ValueError('Existing database required')
 d=sqlite3.connect(p.as_uri()+'?mode=ro',uri=True,timeout=60);d.execute('PRAGMA trusted_schema=OFF');d.execute('PRAGMA cache_size=-65536');return d
def digest(x):return hashlib.sha256(json.dumps(x,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode('utf8')).hexdigest()
def sha(p):
 h=hashlib.sha256()
 with open(p,'rb') as f:
  for b in iter(lambda:f.read(4*1024*1024),b''):h.update(b)
 return h.hexdigest()
def snapshot(p,x):
 p=private(p);p.parent.mkdir(parents=True,exist_ok=True);text=json.dumps(x,ensure_ascii=False,sort_keys=True,indent=2)+'\n'
 if p.exists():
  if p.read_text(encoding='utf8')!=text:raise ValueError('Immutable audit changed: choose a new output '+str(p))
 else:
  with p.open('x',encoding='utf8') as f:f.write(text)
def anime_known(c):return bool(c.get('canonicalAppearances') or any(a.get('media')=='anime' for a in c.get('appearances',[])))
def profiles(file,out):
 out=private(out);out.mkdir(parents=True,exist_ok=True);db=ro(file);K=load('existing_knowledge_store',ROOT/'catalogue/traits/importer/knowledge-store.py')
 try:
  identities={cid:json.loads(b) for cid,b in db.execute('SELECT id,body FROM identities')};groups=collections.defaultdict(dict);observations=0
  for cid,trait,value,body in db.execute('SELECT o.character_id,o.trait,o.value,o.body'+K.active(db)):
   f=json.loads(body);key=(trait,value);observations+=1
   entry=groups[cid].setdefault(key,{'trait':trait,'value':json.loads(value),'evidence':[]})
   evidence={k:f.get(k) for k in ['url','locator','sourceProvider','sourceEntityId','statementId','entityRevision','license','context','trustStatus','property'] if k in f}
   if evidence not in entry['evidence']:entry['evidence'].append(evidence)
  stats={'identities':len(identities),'searchableCharacters':len(groups),'positiveTraitTriples':sum(map(len,groups.values())),'positiveObservations':observations,'meanTraitTriples':statistics.mean(map(len,groups.values())),'medianTraitTriples':statistics.median(map(len,groups.values())),'missing':collections.Counter(),'byTrait':{},'sourceTrustIsFactualApproval':False}
  coverage=collections.defaultdict(set);counts=collections.Counter();crew={};target=out/'profiles.jsonl.gz'
  if target.exists():raise ValueError('Use a new profile audit output')
  with gzip.open(target,'xt',encoding='utf8') as f:
   for cid,facts in sorted(groups.items()):
    c=identities[cid];traits={t for t,v in facts};missing={'anime':not anime_known(c),'aliases':not c.get('aliases'),'appearance':not any(t.startswith('appearance.') for t in traits),'occupation':not any(t.startswith('occupation.') for t in traits),'equipment':not any(t.startswith('equipment.') for t in traits),'ability':not any(t.startswith('ability.') for t in traits)}
    for t in traits:coverage[t].add(cid)
    for k,v in missing.items():stats['missing'][k]+=v
    row={'characterId':cid,'name':c['name'],'aliases':c.get('aliases',[]),'animeIdentityKnown':anime_known(c),'appearances':c.get('appearances',[]),'canonicalAppearances':c.get('canonicalAppearances',[]),'providerIds':c.get('providerIds',[]),'traitTriples':len(facts),'missing':missing,'priorityScore':int(anime_known(c))*10+sum(missing[k] for k in ['appearance','occupation','equipment','ability'])*2,'facts':list(facts.values()),'publicationApproved':False}
    f.write(json.dumps(row,ensure_ascii=False,separators=(',',':'))+'\n');counts[len(facts)]+=1
    if cid in CREW:crew[cid]={**row,'requestedName':CREW[cid]}
  stats['byTrait']={t:len(c) for t,c in sorted(coverage.items())};stats['traitCountDistribution']=dict(sorted(counts.items()));stats['missing']=dict(stats['missing']);stats['profilesSHA256']=sha(target);stats['databaseBytes']=pathlib.Path(file).stat().st_size;stats['databaseMtimeNS']=pathlib.Path(file).stat().st_mtime_ns
  snapshot(out/'metrics.json',stats);snapshot(out/'straw-hats.json',crew);return {k:stats[k] for k in ['searchableCharacters','positiveTraitTriples','positiveObservations','meanTraitTriples','medianTraitTriples','missing']}
 finally:db.close()
def classify(uri,cid,bindings,links,clusters,names,identity_names,franchise_leads=()):
 if cid:return {'identityDisposition':'secure_match_existing','canonicalId':cid,'basis':'existing exact provider binding','leads':[]}
 stable={bindings['wikidata-character-'+q] for q in links if 'wikidata-character-'+q in bindings};cluster_ids=set(clusters)
 if len(stable)>1 or len(cluster_ids)>1 or stable and cluster_ids and not stable.issuperset(cluster_ids):return {'identityDisposition':'conflicting_identity_evidence','canonicalId':None,'basis':'contradictory documented stable-ID or cluster targets','leads':sorted(stable|cluster_ids)}
 if len(stable)==1:
  target=next(iter(stable));compatible=bool(set(names)&identity_names.get(target,set()))
  if compatible:return {'identityDisposition':'secure_match_existing','canonicalId':target,'basis':'explicit source Wikidata identifier plus exact documented name/alias corroboration; research only','leads':[target]}
  return {'identityDisposition':'potential_match_review','canonicalId':None,'basis':'explicit Wikidata link without compatible canonical name; form/adaptation reconciliation required','leads':[target]}
 if cluster_ids:return {'identityDisposition':'potential_match_review','canonicalId':None,'basis':'JVMG cluster is a documentary lead, never automatic equivalence','leads':sorted(cluster_ids)}
 if franchise_leads:return {'identityDisposition':'potential_match_review','canonicalId':None,'basis':'compatible documented names and shared explicit source work; possible form/adaptation requires review','leads':sorted(franchise_leads)}
 return {'identityDisposition':'insufficient_evidence','canonicalId':None,'basis':'no established stable crosswalk; matching names alone cannot merge characters','leads':[]}
def reconcile(stage,file,out,build=BUILD,batch_size=2000,stop=None):
 if not isinstance(batch_size,int) or not 1<=batch_size<=10000 or stop is not None and stop<1:raise ValueError('Invalid bounded batch/stop count')
 out=private(out);out.mkdir(parents=True,exist_ok=True);db=ro(stage);source=ro(file)
 try:
  manifest=db.execute('SELECT body FROM research_build WHERE id=? AND status=?',(build,'complete')).fetchone()
  if not manifest:raise ValueError('Select completed research build')
  bindings=dict(source.execute('SELECT provider_id,character_id FROM bindings'));identities={cid:json.loads(b) for cid,b in source.execute('SELECT id,body FROM identities')};identity_names={cid:{norm(x) for x in [c['name'],*c.get('aliases',[])] if x} for cid,c in identities.items()}
  catalogue_file=pathlib.Path(file).resolve().parent/'catalogue.json'
  if catalogue_file.exists():
   for c in json.loads(catalogue_file.read_text(encoding='utf8')).get('characters',[]):
    if c['id'] in identity_names:identity_names[c['id']].update(norm(n) for n in [c.get('name'),*c.get('aliases',[]),c.get('japaneseName')] if n)
  source_names={term for term, in db.execute('SELECT DISTINCT term FROM research_name WHERE build=?',(build,))};all_names=sorted(source_names|set().union(*identity_names.values()) if identity_names else source_names)
  # Reuse the project's actual name-order/long-vowel normalizer, never a second
  # gameplay matcher. These broaden REVIEW leads only; no identity is admitted.
  js="const fs=require('node:fs'),N=require('./catalogue/novelty');const names=JSON.parse(fs.readFileSync(0,'utf8'));console.log(JSON.stringify(Object.fromEntries(names.map(n=>[n,[N.key(n),N.tokens(n).length>=2?N.roman(n):null]]))));"
  packet=subprocess.run(['node','-e',js],cwd=ROOT,input=json.dumps(all_names,ensure_ascii=False),encoding='utf8',stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True);keys=json.loads(packet.stdout)
  name_index=collections.defaultdict(set);work_index=collections.defaultdict(set);work_titles=collections.defaultdict(set)
  for c in identities.values():
   for app in c.get('appearances',[]):
    if app.get('media')=='anime' and str(app.get('externalTitleId','')).isdecimal():work_titles[norm(app.get('title',''))].add('http://mediagraph.link/acdb/publisher/'+str(app['externalTitleId']))
  for cid,c in identities.items():
   for name in identity_names[cid]:
    for key in [name,*[('name:'+k if i==0 else 'roman:'+k) for i,k in enumerate(keys.get(name,[])) if k]]:name_index[key].add(cid)
   for app in c.get('appearances',[]):
    if app.get('media')=='anime':
     for work in work_titles.get(norm(app.get('title','')),[]):work_index[work].add(cid)
  complete=dict(db.execute('SELECT name,sha FROM graph WHERE complete=1'));links=collections.defaultdict(set);link_evidence=collections.defaultdict(list)
  for s,o,g,p in db.execute("SELECT s,o,graph,p FROM triple INDEXED BY predicate_idx WHERE p IN (?,?)",('http://mediagraph.link/vndb/ont/linkWikidata','http://www.w3.org/2002/07/owl#sameAs')):
   if native(s)[0] and g in complete and re.fullmatch(r'https?://(?:www\.)?wikidata.org/(?:entity|wiki)/(Q\d+)',o):
    q=o.rsplit('/',1)[-1];links[s].add(q);link_evidence[s].append({'graph':g,'graphSHA256':complete[g],'predicate':p,'target':o})
  members=collections.defaultdict(set);targets=collections.defaultdict(set)
  for cluster,uri,g in db.execute('SELECT s,o,graph FROM triple INDEXED BY predicate_idx WHERE p=?',('http://mediagraph.link/jvmg/ont/sourceURI',)):
   provider,external=native(uri)
   if g not in complete or not provider or '/jvmg/character/' not in cluster:continue
   members[uri].add(cluster);key={'acdb':'acdb-character-','vndb':'vndb-character-','aclick':'animeclick-character-'}[provider]+external
   if key in bindings:targets[cluster].add(bindings[key])
  identity_snapshot={cid:{'names':sorted(identity_names[cid]),'appearances':c.get('appearances',[]),'canonicalAppearances':c.get('canonicalAppearances',[])} for cid,c in identities.items()};manifest_hash=digest([build,manifest[0],bindings,identity_snapshot,complete,sha(__file__),sha(ROOT/'catalogue/novelty/index.js')]);checkpoint=out/'checkpoint.json';previous=json.loads(checkpoint.read_text(encoding='utf8')) if checkpoint.exists() else {'fingerprint':manifest_hash,'after':'','batches':[],'complete':False}
  if previous['fingerprint']!=manifest_hash:raise ValueError('Changed inputs; use a new immutable audit directory')
  for batch in previous['batches']:
   if sha(out/batch['file'])!=batch['sha256']:raise ValueError('Prior batch checksum mismatch')
  cursor=previous['after'];n=0
  while True:
   rows=db.execute('SELECT uri,canonical_id,body FROM research_character WHERE build=? AND canonical_id IS NULL AND uri>? ORDER BY uri LIMIT ?',(build,cursor,batch_size)).fetchall()
   if not rows:previous['complete']=True;break
   records=[]
   for uri,cid,body in rows:
    names={term for term, in db.execute('SELECT term FROM research_name WHERE build=? AND character=?',(build,uri))};leads=set().union(*(targets.get(c,set()) for c in members.get(uri,[])));query_keys={k for n in names for k in [n,*[('name:'+v if i==0 else 'roman:'+v) for i,v in enumerate(keys.get(n,[])) if v]]};name_leads=set().union(*(name_index.get(n,set()) for n in query_keys));work_leads=set().union(*(work_index.get(w,set()) for w, in db.execute('SELECT uri FROM research_work WHERE build=? AND character=?',(build,uri))));franchise_leads=name_leads&work_leads;r=classify(uri,cid,bindings,links.get(uri,set()),leads,names,identity_names,franchise_leads);provider,external=native(uri);matched=identities.get(r['canonicalId'],{})
    records.append({'sourceURI':uri,'sourceProvider':provider,'sourceId':external,**r,'disposition':'restricted_or_permission_held_source_record','rights':'held-per-graph; no gameplay/commercial/redistribution grant on file','animeIdentityKnown':anime_known(matched) if matched else None,'traitAdaptationConfirmed':False,'sourceMedium':json.loads(body).get('sourceMedium'),'sourceWikiLinks':link_evidence.get(uri,[]),'nameAndFranchiseLeads':sorted(franchise_leads),'clusterIds':sorted(members.get(uri,[])),'canonicalIdentityAdmitted':False})
   name='identity-batch-'+str(len(previous['batches'])).zfill(5)+'.jsonl.gz';target=out/name;temp=out/(name+'.incomplete')
   with gzip.open(temp,'wt',encoding='utf8') as stream:
    for r in records:stream.write(json.dumps(r,sort_keys=True,ensure_ascii=False,separators=(',',':'))+'\n')
   os.replace(temp,target);cursor=rows[-1][0];previous['after']=cursor;previous['batches'].append({'file':name,'rows':len(rows),'sha256':sha(target)});tmp=checkpoint.with_suffix('.incomplete');tmp.write_text(json.dumps(previous,indent=2)+'\n',encoding='utf8');os.replace(tmp,checkpoint);n+=1
   print('Assessed unresolved identities',sum(x['rows'] for x in previous['batches']),file=sys.stderr,flush=True)
   if stop and n>=stop:break
  tmp=checkpoint.with_suffix('.incomplete');tmp.write_text(json.dumps(previous,indent=2)+'\n',encoding='utf8');os.replace(tmp,checkpoint)
  counts=collections.Counter();rights=collections.Counter();resolved={};by_provider=collections.defaultdict(collections.Counter)
  for b in previous['batches']:
   with gzip.open(out/b['file'],'rt',encoding='utf8') as f:
    for line in f:
     row=json.loads(line);counts[row['identityDisposition']]+=1;rights[row['disposition']]+=1;by_provider[row['sourceProvider']][row['identityDisposition']]+=1
     if row['canonicalId']:resolved[row['sourceURI']]=row['canonicalId']
  initial=db.execute('SELECT count(*),count(canonical_id),count(DISTINCT canonical_id) FROM research_character WHERE build=?',(build,)).fetchone();result={'complete':previous['complete'],'sourceRecords':initial[0],'initialMatchedSourceRecords':initial[1],'initialMatchedCanonicalCharacters':initial[2],'unresolvedAtStart':initial[0]-initial[1],'assessed':sum(counts.values()),'identityDispositions':dict(counts),'rightsDispositions':dict(rights),'byProvider':{p:dict(c) for p,c in by_provider.items()},'newSecureResearchMatches':len(resolved),'newCanonicalIdentitiesAdmitted':0,'publicationApproved':0,'directIdentifierEvidenceRecords':sum(bool(v) for v in links.values()),'fingerprint':manifest_hash,'limitations':['No name-only merges','Clusters are leads, not proof','Source identifier/name corroboration is research identity confidence, not trait/adaptation approval','Rights holds remain independent of identity certainty']};
  if previous['complete']:
   snapshot(out/'resolved-research-crosswalk.json',resolved);snapshot(out/'summary.json',result)
  return result
 finally:db.close();source.close()
def refine(stage,file,base,snapshot_file,held_file,out,build=BUILD):
 """Overlay newly documented CC0 identifiers on completed immutable review batches."""
 base=private(base);out=private(out);out.mkdir(parents=True,exist_ok=True);cp=json.loads((base/'checkpoint.json').read_text(encoding='utf8'));prior=json.loads((base/'summary.json').read_text(encoding='utf8'))
 if not cp['complete']:raise ValueError('Completed identity baseline required')
 snap=json.loads(private(snapshot_file).read_text(encoding='utf8'))
 if snap.get('provider')!='Wikidata' or snap.get('license')!='CC0-1.0':raise ValueError('Original CC0 source snapshot required')
 held={r['qid'] for r in json.loads(private(held_file).read_text(encoding='utf8'))} if held_file else set();source=ro(file);db=ro(stage)
 try:
  bindings=dict(source.execute('SELECT provider_id,character_id FROM bindings'));identities={cid:json.loads(body) for cid,body in source.execute('SELECT id,body FROM identities')};proofs=collections.defaultdict(list)
  for qid in snap['characterIds']:
   e=snap['entities'].get(qid,{});cid=bindings.get('wikidata-character-'+qid)
   if qid in held or cid not in identities or not isinstance(e.get('lastrevid'),int):continue
   values=[r for r in e.get('claims',{}).get('P7013',[]) if r.get('rank')!='deprecated' and r.get('mainsnak',{}).get('snaktype')=='value']
   ids={r['mainsnak'].get('datavalue',{}).get('value') for r in values}
   if len(ids)!=1:continue
   for r in values:
    external=r['mainsnak'].get('datavalue',{}).get('value')
    if not isinstance(external,str) or not external.isdecimal() or r.get('qualifiers') or not r.get('id','').upper().startswith(qid+'$'):continue
    uri='http://mediagraph.link/acdb/character/'+external
    proofs[uri].append({'qid':qid,'canonicalId':cid,'property':'P7013','sourceId':external,'statementId':r['id'],'entityRevision':e['lastrevid'],'url':'https://www.wikidata.org/w/index.php?title='+qid+'&oldid='+str(e['lastrevid']),'license':'CC0-1.0','references':r.get('references',[])})
  relevant={};all_names=set()
  catalogue=pathlib.Path(file).resolve().parent/'catalogue.json';extras={c['id']:[c.get('name'),*c.get('aliases',[]),c.get('japaneseName')] for c in json.loads(catalogue.read_text(encoding='utf8')).get('characters',[])} if catalogue.exists() else {}
  for batch in cp['batches']:
   path=base/batch['file']
   if sha(path)!=batch['sha256']:raise ValueError('Baseline batch checksum mismatch')
   with gzip.open(path,'rt',encoding='utf8') as stream:
    for line in stream:
     row=json.loads(line);uri=row['sourceURI']
     if uri not in proofs:continue
     names={x for x, in db.execute('SELECT term FROM research_name WHERE build=? AND character=?',(build,uri))};relevant[uri]=(row,names);all_names.update(names)
     for proof in proofs[uri]:
      c=identities[proof['canonicalId']];all_names.update(norm(n) for n in [c['name'],*c.get('aliases',[]),*extras.get(c.get('canonicalId') or c['id'],[])] if n)
  js="const fs=require('node:fs'),N=require('./catalogue/novelty');console.log(JSON.stringify(Object.fromEntries(JSON.parse(fs.readFileSync(0,'utf8')).map(n=>[n,[N.key(n),N.tokens(n).length>=2?N.roman(n):null]]))));"
  packet=subprocess.run(['node','-e',js],cwd=ROOT,input=json.dumps(sorted(all_names),ensure_ascii=False),encoding='utf8',stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True);keys=json.loads(packet.stdout)
  def expanded(names):return {k for n in names for k in [n,*[('name:'+v if i==0 else 'roman:'+v) for i,v in enumerate(keys.get(n,[])) if v]]}
  counts=collections.Counter(prior['identityDispositions']);provider_counts={p:collections.Counter(c) for p,c in prior['byProvider'].items()};rows=[];resolved={}
  for uri,(previous,names) in sorted(relevant.items()):
   identity_names={}
   for proof in proofs[uri]:
    c=identities[proof['canonicalId']];identity_names[c['id']]=expanded({norm(n) for n in [c['name'],*c.get('aliases',[]),*extras.get(c.get('canonicalId') or c['id'],[])] if n})
   cluster_leads=previous.get('leads',[]) if 'cluster' in previous.get('basis','').lower() else []
   decision=classify(uri,None,bindings,{p['qid'] for p in proofs[uri]},cluster_leads,expanded(names),identity_names)
   counts[previous['identityDisposition']]-=1;counts[decision['identityDisposition']]+=1;provider_counts[previous['sourceProvider']][previous['identityDisposition']]-=1;provider_counts[previous['sourceProvider']][decision['identityDisposition']]+=1
   row={**previous,**decision,'previousIdentityDisposition':previous['identityDisposition'],'authorizedIdentityEvidence':proofs[uri],'traitRights':'JVMG graph permissions remain held; licensed identity corroboration does not license source traits','canonicalIdentityAdmitted':False,'traitAdaptationConfirmed':False}
   if decision['canonicalId']:resolved[uri]=decision['canonicalId'];row['animeIdentityKnown']=anime_known(identities[decision['canonicalId']])
   rows.append(row)
  result={**prior,'identityDispositions':{k:v for k,v in counts.items() if v},'newSecureResearchMatches':len(resolved),'distinctExistingCanonicalIdentitiesNewlyReferenced':len(set(resolved.values())),'totalMatchedSourceRecordsAfterResearch':prior['initialMatchedSourceRecords']+len(resolved),'totalMatchedCanonicalCharactersAfterResearch':len({c for c, in db.execute('SELECT DISTINCT canonical_id FROM research_character WHERE build=? AND canonical_id IS NOT NULL',(build,))}|set(resolved.values())),'byProvider':{p:{k:v for k,v in c.items() if v} for p,c in provider_counts.items()},'originalRDFCharacterIdentifierEvidenceRecords':prior.get('directIdentifierEvidenceRecords',0),'directIdentifierEvidenceRecords':len(rows),'refinedRecords':len(rows),'sourceIdentityEvidence':'Original official Wikidata P7013 claims, established QID bindings and documented name corroboration','baseAudit':str(base),'baseFingerprint':prior['fingerprint'],'sourceSnapshotSHA256':sha(snapshot_file),'newCanonicalIdentitiesAdmitted':0,'publicationApproved':0,'rightsDispositions':prior['rightsDispositions'],'excludedHeldSourceQIDs':len(held)}
  snapshot(out/'refinements.json',rows);snapshot(out/'resolved-research-crosswalk.json',resolved);snapshot(out/'summary.json',result);return result
 finally:source.close();db.close()

if __name__=='__main__':
 for stream in [sys.stdout,sys.stderr]:
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf-8',errors='strict')
 p=argparse.ArgumentParser();sub=p.add_subparsers(dest='command',required=True)
 for command in ['profiles','reconcile']:
  a=sub.add_parser(command);a.add_argument('--knowledge',required=True);a.add_argument('--output',required=True)
  if command=='reconcile':a.add_argument('--stage',required=True);a.add_argument('--build',default=BUILD);a.add_argument('--batch-size',type=int,default=2000);a.add_argument('--stop-after-batches',type=int)
 r=sub.add_parser('refine');r.add_argument('--knowledge',required=True);r.add_argument('--stage',required=True);r.add_argument('--base',required=True);r.add_argument('--snapshot',required=True);r.add_argument('--held');r.add_argument('--output',required=True);r.add_argument('--build',default=BUILD)
 a=p.parse_args()
 try:print(json.dumps(profiles(a.knowledge,a.output) if a.command=='profiles' else refine(a.stage,a.knowledge,a.base,a.snapshot,a.held,a.output,a.build) if a.command=='refine' else reconcile(a.stage,a.knowledge,a.output,a.build,a.batch_size,a.stop_after_batches),ensure_ascii=False))
 except Exception as e:print(str(e),file=sys.stderr);sys.exit(1)
