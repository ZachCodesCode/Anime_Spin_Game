"""Read-only federation of the existing knowledge, RDF staging and validated reviews.

No source import, schema migration, factual approval or publication occurs here.
"""
import collections,functools,hashlib,importlib.util,itertools,json,pathlib,re,sqlite3,sys,time
from registry import Registry,Ambiguous,dump,key,base_label,value_id
ROOT=pathlib.Path(__file__).resolve().parents[2];sys.path.insert(0,str(ROOT/'catalogue/jvmg'))
from trait_research import norm
TYPE='http://www.w3.org/1999/02/22-rdf-syntax-ns#type';LABEL='http://www.w3.org/2000/01/rdf-schema#label'
CHAR_TYPES=['http://mediagraph.link/'+p+'/ont/Character' for p in ['acdb','vndb','aclick']]
PROFILE={'hairColor':'appearance.hair_color','hairColour':'appearance.hair_color','eyeColor':'appearance.eye_color','eyeColour':'appearance.eye_color','hairLength':'appearance.hair_length','gender':'identity.gender','sex':'identity.gender','species':'identity.species','occupation':'occupation.role','weapon':'equipment.weapon','birthday':'profile.birthday','height':'profile.height_cm'}
ACTIVE=" FROM observations o JOIN current_fields f ON f.provider_id=o.provider_id AND f.version=o.version AND f.facet=json_extract(o.body,'$.facet') "
def file_stamp(file):
 if not file:return None
 p=pathlib.Path(file).resolve();wal=pathlib.Path(str(p)+'-wal');info=p.stat();w=wal.stat() if wal.exists() else None
 return [str(p),info.st_size,info.st_mtime_ns,w.st_size if w else 0,w.st_mtime_ns if w and w.st_size else 0]
def ro(file):
 p=pathlib.Path(file).resolve()
 if not p.is_file():raise ValueError('Existing database required')
 return sqlite3.connect(p.as_uri()+'?mode=ro',uri=True,timeout=60)
def placeholders(items):return ','.join('?' for _ in items)
def provider(uri):
 m=re.match(r'https?://mediagraph.link/(acdb|vndb|aclick)/character/([^/#]+)$',str(uri))
 return ({'acdb':'acdb-character-','vndb':'vndb-character-','aclick':'animeclick-character-'}[m[1]]+m[2],m[1]) if m else (None,'unknown')
def load_context_engine():
 spec=importlib.util.spec_from_file_location('universal_existing_context',ROOT/'catalogue/traits/importer/knowledge-store.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
class Engine:
 def __init__(self,knowledge,stage=None,build=None,reviews=()):
  self.source_stamps=[file_stamp(knowledge),file_stamp(stage)]
  if stage and (pathlib.Path(stage).parent/'stage.lock').exists():raise ValueError('Finish the active RDF writer before querying')
  self.db=ro(knowledge);self.db.row_factory=sqlite3.Row;self.db.execute('PRAGMA cache_size=-65536');self.db.execute('PRAGMA temp_store=MEMORY');self.db.execute('BEGIN');self.knowledge=str(pathlib.Path(knowledge).resolve());self.stage=str(pathlib.Path(stage).resolve()) if stage else None;self.build=build;self.K=load_context_engine();self.bindings=dict(self.db.execute('SELECT provider_id,character_id FROM bindings'));self.overlay={};self.existing_ids={r[0] for r in self.db.execute('SELECT id FROM identities')};self.graphs={};self.predicates=[];self.definitions=[]
  self.cache_file=None;cached=None
  if pathlib.Path(knowledge).stat().st_size>50*1024*1024:
   fingerprint=hashlib.sha256(dump([*self.source_stamps,build,'registry-extraction-v1']).encode('utf8')).hexdigest();directory=ROOT/'catalogue/private/universal-cache';directory.mkdir(parents=True,exist_ok=True,mode=0o700);self.cache_file=directory/(fingerprint+'.json')
   if self.cache_file.exists():
    cached=json.loads(self.cache_file.read_text(encoding='utf8'))
    if cached['checksum']!=hashlib.sha256(dump(cached['data']).encode('utf8')).hexdigest():raise ValueError('Derived registry cache checksum mismatch; preserve it for inspection')
  extra_definitions=[]
  self.db.create_function('source_provider',1,lambda uri:'JVMG/'+provider(uri)[1],deterministic=True);self.db.create_function('canonical_key',1,self.identity_key,deterministic=True);self.db.create_function('normed',1,key,deterministic=True)
  self.rejections={dump([r['claim']['characterId'],r['claim']['traitId'],r['claim']['value']]) for r in reviews if r['status']=='rejected'}
  self.db.execute('CREATE TEMP TABLE validated_review(id TEXT PRIMARY KEY,character_id TEXT,trait TEXT,value TEXT,status TEXT,publication INTEGER,body TEXT)')
  # Only the JS wrapper supplies records obtained from the existing validated review model.
  for r in reviews:
   c=r['claim'];self.db.execute('INSERT INTO validated_review VALUES(?,?,?,?,?,?,?)',(r['id'],c['characterId'],c['traitId'],dump(c['value']),r['status'],int(r.get('publicationEligible') is True),dump(r)))
  if stage:
   self.db.execute('ATTACH DATABASE ? AS staged',(pathlib.Path(stage).resolve().as_uri()+'?mode=ro',));self.graphs={r['name']:r['sha'] for r in self.db.execute('SELECT name,sha FROM staged.graph WHERE complete=1')}
   if not build:
    row=self.db.execute("SELECT id FROM staged.research_build WHERE status='complete' ORDER BY rowid DESC LIMIT 1").fetchone();self.build=row[0] if row else None
   if self.build:
    row=self.db.execute("SELECT body FROM staged.research_build WHERE id=? AND status='complete'",(self.build,)).fetchone()
    if not row:raise ValueError('Completed research build required')
    manifest=json.loads(row[0]);
    if any(self.graphs.get(g)!=sha for g,sha in manifest.get('sourceGraphs',{}).items()):raise ValueError('Research source graph checksum mismatch')
    self.definitions=[{'uri':u,'label':l,'category':c,'body':json.loads(b)} for u,l,c,b in self.db.execute('SELECT uri,label,category,body FROM staged.research_definition WHERE build=?',(self.build,))]
   ps=set()
   for body, in self.db.execute('SELECT stats FROM staged.graph WHERE complete=1'):ps.update(json.loads(body).get('predicates',{}))
   self.predicates=sorted(ps)
   # New native terms are discoverable directly from complete source edges, even
   # before another mapping-proposal build exists.
   known={r['uri'] for r in self.definitions}
   for uri, in ([] if cached else self.db.execute('SELECT DISTINCT t.o FROM staged.triple t JOIN staged.graph g ON g.name=t.graph AND g.complete=1 WHERE t.p IN (?,?)',('http://mediagraph.link/acdb/ont/characterTag','http://mediagraph.link/vndb/ont/trait'))):
    if uri in known:continue
    labels=[x[0] for x in self.db.execute('SELECT DISTINCT t.o FROM staged.triple t JOIN staged.graph g ON g.name=t.graph AND g.complete=1 WHERE t.s=? AND t.kind=? AND (t.p=? OR t.p LIKE ?) LIMIT 10',(uri,'Literal',LABEL,'%/name'))]
    extra_definitions.append({'uri':uri,'label':labels[0] if labels else uri,'category':'unclassified_native','body':{'inspectedDefinition':{'nativeAliases':labels[1:],'parents':[]},'mappingApproval':'not_assessed','permission':'held-per-graph'}})
   if cached:extra_definitions=cached['data']['extraDefinitions']
   self.definitions.extend(extra_definitions)
  values=cached['data']['values'] if cached else [(t,json.loads(v)) for t,v in self.db.execute('SELECT DISTINCT o.trait,o.value'+ACTIVE.replace('observations o','observations o NOT INDEXED')+" WHERE o.status IN ('source_trusted','wikidata_source_trusted','held','proposal')")]
  if self.source_stamps!=[file_stamp(knowledge),file_stamp(stage)]:raise ValueError('Source changed during registry construction; retry from a stable snapshot')
  if self.cache_file and not cached:
   data={'values':values,'extraDefinitions':extra_definitions};packet={'data':data,'checksum':hashlib.sha256(dump(data).encode('utf8')).hexdigest()};temporary=self.cache_file.with_suffix('.incomplete-'+str(__import__('os').getpid()));temporary.write_text(dump(packet),encoding='utf8');temporary.replace(self.cache_file)
  self._load_identity_refinements()
  values=list(values);values.extend((t,json.loads(v)) for t,v in self.db.execute('SELECT DISTINCT trait,value FROM validated_review'));values=list({dump([t,v]):(t,v) for t,v in values}.values());self.registry=Registry(self.definitions,values,self.predicates)
  if self.source_stamps!=[file_stamp(knowledge),file_stamp(stage)]:raise ValueError('Source changed during registry construction; retry from a stable snapshot')
 def _load_identity_refinements(self):
  """Recheck existing evidence; research-only matches never become DB bindings."""
  self.identity_refinement_report={'accepted':0,'held':0,'source':'existing Phase 7 evidence'}
  path=ROOT/'catalogue/private/phase7/identity-refinements-final/refinements.json'
  if not self.stage or not self.build or not path.is_file():return
  for row in json.loads(path.read_text(encoding='utf8')):
   uri=row.get('sourceURI');cid=row.get('canonicalId');pid,source=provider(uri)
   if row.get('identityDisposition')!='secure_match_existing' or source!='acdb' or cid not in self.existing_ids or pid in self.bindings:
    continue
   names={norm(x[0]) for x in self.db.execute('SELECT display FROM staged.research_name WHERE build=? AND character=?',(self.build,uri))}
   identity=json.loads(self.db.execute('SELECT body FROM identities WHERE id=?',(cid,)).fetchone()[0]);canonical={norm(x) for x in [identity['name'],*identity.get('aliases',[])]}
   authorized=False
   for ev in row.get('authorizedIdentityEvidence',[]):
    if ev.get('property')!='P7013' or ev.get('sourceId')!=row.get('sourceId') or ev.get('canonicalId')!=cid or ev.get('license')!='CC0-1.0' or not ev.get('statementId') or not ev.get('entityRevision'):continue
    qid=ev.get('qid','');bound=self.bindings.get('wikidata-character-'+qid)
    if bound!=cid:continue
    records=self.db.execute('SELECT r.body FROM records r JOIN current_records c ON c.provider_id=r.provider_id AND c.version=r.version WHERE r.provider_id=?',('wikidata-character-'+qid,))
    for record, in records:
     r=json.loads(record);ids=r.get('sourceIdentity',{}).get('acdbIds',[])
     if not r.get('hold') and str(row.get('sourceId')) in {str(x) for x in ids}:authorized=True
   if authorized and names&canonical:self.overlay[uri]=cid;self.identity_refinement_report['accepted']+=1
   else:self.identity_refinement_report['held']+=1
 def close(self):self.db.close()
 @functools.lru_cache(maxsize=400000)
 def identity_key(self,uri):
  pid,_=provider(uri);bound=self.bindings.get(pid)
  if bound:return bound
  proposed=self.overlay.get(uri)
  if proposed and proposed in self.existing_ids:return proposed
  return 'source:'+str(uri)
 def condition(self,c):
  if isinstance(c,str):c={'concept':self.registry.resolve(c)}
  if not isinstance(c,dict) or set(c)-{'concept','trait','value','valueId','predicate','hierarchy','polarity'}:raise ValueError('Unknown condition field')
  if 'hierarchy' in c and not isinstance(c['hierarchy'],bool):raise ValueError('hierarchy must be boolean')
  if sum(x in c for x in ['concept','trait','predicate'])!=1:raise ValueError('Choose one concept, trait or predicate per condition')
  if 'valueId' in c and not isinstance(c['valueId'],str):raise ValueError('valueId must be a stable identifier')
  polarity=c.get('polarity','positive')
  if polarity not in ['positive','negative']:raise ValueError('Polarity must be positive or explicit negative')
  uid=c.get('concept');ids=set();negative=set()
  if uid:
   uid=self.registry.resolve(uid);ids,negative=self.registry.expand(uid,c.get('hierarchy',True),polarity=='negative')
  elif 'trait' in c and isinstance(c['trait'],str):
   ids=self.registry.matching_pair(c['trait'],c['value']) if 'value' in c else {n['id'] for n in self.registry.nodes.values() if n.get('trait')==c['trait']}
  elif 'predicate' in c and isinstance(c['predicate'],str):ids={'predicate:'+c['predicate']}
  else:raise ValueError('Condition needs a concept, trait or predicate')
  return {**c,'concept':uid,'ids':ids,'negativeIds':negative,'polarity':polarity}
 def clauses(self,spec):
  allowed={'all','any','not','anime','sources','confidence','animeEligibility','publicationEligible','offset','limit','requireKnownContext','requireUsage','character','includeRejected'}
  if not isinstance(spec,dict) or set(spec)-allowed:raise ValueError('Unknown query field')
  for name in ['all','any','not']:
   if name in spec and not isinstance(spec[name],list):raise ValueError(name+' must be an array')
  for name in ['anime','character']:
   if name in spec and not isinstance(spec[name],str):raise ValueError(name+' must be text')
  allc=[self.condition(x) for x in spec.get('all',[])];anyc=[self.condition(x) for x in spec.get('any',[])];negative=[self.condition({**({'concept':x} if isinstance(x,str) else x),'polarity':'negative'}) for x in spec.get('not',[])]
  if not allc and not anyc and not negative:raise ValueError('At least one explicit condition required')
  if len(allc)+len(anyc)+len(negative)>12:raise ValueError('At most twelve conditions')
  if spec.get('confidence') not in [None,'staged','source_trusted','verified']:raise ValueError('Use staged, source_trusted or verified evidence state; AI confidence is not verification')
  if spec.get('animeEligibility') not in [None,'identity_known','trait_confirmed','unknown']:raise ValueError('Unknown anime eligibility filter')
  for n in ['requireKnownContext','publicationEligible','requireUsage','includeRejected']:
   if n in spec and not isinstance(spec[n],bool):raise ValueError(n+' must be boolean')
  if 'sources' in spec and (not isinstance(spec['sources'],list) or not all(isinstance(x,str) for x in spec['sources'])):raise ValueError('Sources must be a list')
  return allc+negative,anyc
 def _source_filter(self,expression,spec,args):
  sources=spec.get('sources',[])
  if not sources:return ''
  checks=[]
  for s in sources:
   if s.endswith('/*'):checks.append(expression+' LIKE ?');args.append(s[:-1]+'%')
   else:checks.append(expression+'=?');args.append(s)
  return ' AND ('+' OR '.join(checks)+')'
 @functools.lru_cache(maxsize=256)
 def _native_objects(self,predicates,value):
  objects=set()
  for p in predicates:
   for obj, in self.db.execute('SELECT DISTINCT o FROM staged.triple WHERE p=?',(p,)):
    objects.add(obj)
    if len(objects)>5000:return None
  matched=[]
  for obj in sorted(objects):
   if key(obj)==key(value):matched.append(obj);continue
   if obj.startswith(('http://','https://')) and self.db.execute('SELECT 1 FROM staged.triple l JOIN staged.graph g ON g.name=l.graph AND g.complete=1 WHERE l.s=? AND l.p=? AND normed(l.o)=? LIMIT 1',(obj,LABEL,key(value))).fetchone():matched.append(obj)
  return tuple(matched)
 def selections(self,c,spec):
  """Each SELECT returns key, layer, ref, source URI. All values are parameters."""
  queries=[];args=[];nodes=[self.registry.nodes[x] for x in c['ids'] if x in self.registry.nodes];pairs={(n['trait'],dump(n['value'])) for n in nodes if n['kind']=='knowledge'}
  if 'trait' in c:
   pair_sql='o.trait=?'+(' AND o.value=?' if 'value' in c else '');pair_args=[c['trait']]+([dump(c['value'])] if 'value' in c else [])
  elif pairs:pair_sql="(o.trait,o.value) IN (SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]') FROM json_each(?))";pair_args=[dump(sorted(pairs))]
  else:pair_sql='0';pair_args=[]
  if spec.get('confidence')!='verified' and not spec.get('publicationEligible'):
   a=list(pair_args);q="SELECT COALESCE(o.character_id,'knowledge-source:'||o.provider_id) AS key,'knowledge' AS layer,o.id AS ref,'' AS uri"+ACTIVE+" WHERE "+pair_sql+" AND o.status IN ('source_trusted','wikidata_source_trusted','held','proposal') AND COALESCE(json_extract(o.body,'$.polarity'),'positive')=?";a.append(c['polarity'])
   if 'valueId' in c:q+=" AND json_extract(o.body,'$.valueId')=?";a.append(c['valueId'])
   if spec.get('confidence')=='source_trusted':q+=" AND o.status IN ('source_trusted','wikidata_source_trusted')"
   q+=self._source_filter("json_extract(o.body,'$.sourceProvider')",spec,a);queries.append(q);args+=a
  absence_pairs={(self.registry.nodes[x]['trait'],dump(self.registry.nodes[x]['value'])) for x in c['negativeIds'] if self.registry.nodes[x]['kind']=='knowledge'}
  if absence_pairs and spec.get('confidence')!='verified' and not spec.get('publicationEligible'):
   a=[dump(sorted(absence_pairs))];q="SELECT COALESCE(o.character_id,'knowledge-source:'||o.provider_id) AS key,'knowledge' AS layer,o.id AS ref,'' AS uri"+ACTIVE+" WHERE (o.trait,o.value) IN (SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]') FROM json_each(?)) AND o.status IN ('source_trusted','wikidata_source_trusted','held','proposal') AND COALESCE(json_extract(o.body,'$.polarity'),'positive')='positive'"
   if spec.get('confidence')=='source_trusted':q+=" AND o.status IN ('source_trusted','wikidata_source_trusted')"
   q+=self._source_filter("json_extract(o.body,'$.sourceProvider')",spec,a);queries.append(q);args+=a
  # Manual review is a separate evidence layer, never taken from an importer flag.
  if 'trait' in c:rq='r.trait=?'+(' AND r.value=?' if 'value' in c else '');ra=[c['trait']]+([dump(c['value'])] if 'value' in c else [])
  elif pairs:rq="(r.trait,r.value) IN (SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]') FROM json_each(?))";ra=[dump(sorted(pairs))]
  else:rq='0';ra=[]
  q="SELECT r.character_id AS key,'review' AS layer,r.id AS ref,'' AS uri FROM validated_review r WHERE "+rq+" AND COALESCE(json_extract(r.body,'$.claim.polarity'),'positive')=?";ra.append(c['polarity'])
  if spec.get('confidence') in ['source_trusted','verified']:q+=" AND r.status='verified'"
  if spec.get('publicationEligible'):q+=' AND r.publication=1'
  if 'valueId' in c:q+=" AND EXISTS(SELECT 1 FROM json_each(r.body,'$.evidence') ev WHERE json_extract(ev.value,'$.valueId')=?)";ra.append(c['valueId'])
  if not spec.get('includeRejected'):q+=" AND r.status!='rejected'"
  q+=self._source_filter("'maintainer_review'",spec,ra);queries.append(q);args+=ra
  if self.stage and spec.get('confidence') not in ['source_trusted','verified'] and not spec.get('publicationEligible') and 'valueId' not in c:
   native=[n['uri'] for n in nodes if n['kind']=='native'];negative_native=[self.registry.nodes[x]['uri'] for x in c['negativeIds'] if self.registry.nodes[x]['kind']=='native'];native_all=native if c['polarity']=='positive' else negative_native
   if native_all:
    a=['http://mediagraph.link/acdb/ont/characterTag','http://mediagraph.link/vndb/ont/trait',*sorted(native_all)];q="SELECT canonical_key(e.s) AS key,'native' AS layer,json_array(e.graph,e.n) AS ref,e.s AS uri FROM staged.triple e JOIN staged.graph g ON g.name=e.graph AND g.complete=1 WHERE e.p IN (?,?) AND e.o IN ("+placeholders(native_all)+')';q+=" AND EXISTS(SELECT 1 FROM staged.triple ty JOIN staged.graph cg ON cg.name=ty.graph AND cg.complete=1 WHERE ty.s=e.s AND ty.p=? AND ty.o IN (?,?,?))";a +=[TYPE,*CHAR_TYPES];q+=self._source_filter('source_provider(e.s)',spec,a);queries.append(q);args+=a
   # Explicit OWL negation, not absence of a positive tag.
   if c['polarity']=='negative' and native:
    a=['http://www.w3.org/2002/07/owl#sourceIndividual','http://www.w3.org/2002/07/owl#targetIndividual',*sorted(native)];q="SELECT canonical_key(s.o) AS key,'negative' AS layer,json_array(s.graph,s.n) AS ref,s.o AS uri FROM staged.triple s JOIN staged.graph g ON g.name=s.graph AND g.complete=1 JOIN staged.triple v ON v.graph=s.graph AND v.s=s.s AND v.p=? WHERE s.p=? AND v.o IN ("+placeholders(native)+')';a=[a[1],a[0],*a[2:]]
    q+=" AND EXISTS(SELECT 1 FROM staged.triple ty WHERE ty.graph=s.graph AND ty.s=s.s AND ty.p=? AND ty.o=?) AND EXISTS(SELECT 1 FROM staged.triple ap WHERE ap.graph=s.graph AND ap.s=s.s AND ap.p=? AND ap.o IN (?,?))";a +=[TYPE,'http://www.w3.org/2002/07/owl#NegativePropertyAssertion','http://www.w3.org/2002/07/owl#assertionProperty','http://mediagraph.link/acdb/ont/characterTag','http://mediagraph.link/vndb/ont/trait'];q+=' AND EXISTS(SELECT 1 FROM staged.triple ty JOIN staged.graph cg ON cg.name=ty.graph AND cg.complete=1 WHERE ty.s=s.o AND ty.p=? AND ty.o IN (?,?,?))';a +=[TYPE,*CHAR_TYPES];q+=self._source_filter('source_provider(s.o)',spec,a);queries.append(q);args+=a
   predicates=[n['uri'] for n in nodes if n['kind']=='predicate']
   if 'predicate' in c:predicates=[c['predicate']]
   elif 'trait' in c:predicates+=[p for p in self.predicates if PROFILE.get(re.split(r'[/#]',p)[-1])==c['trait']]
   if predicates and c['polarity']=='positive':
    a=sorted(set(predicates));q="SELECT canonical_key(t.s) AS key,'profile' AS layer,json_array(t.graph,t.n) AS ref,t.s AS uri FROM staged.triple t JOIN staged.graph g ON g.name=t.graph AND g.complete=1 WHERE t.p IN ("+placeholders(a)+')';q+=' AND EXISTS(SELECT 1 FROM staged.triple ty JOIN staged.graph cg ON cg.name=ty.graph AND cg.complete=1 WHERE ty.s=t.s AND ty.p=? AND ty.o IN (?,?,?))';a +=[TYPE,*CHAR_TYPES]
    if 'value' in c:
     objects=self._native_objects(tuple(sorted(set(predicates))),str(c['value']))
     if objects is None:q+=' AND (normed(t.o)=? OR EXISTS(SELECT 1 FROM staged.triple l JOIN staged.graph lg ON lg.name=l.graph AND lg.complete=1 WHERE l.s=t.o AND l.p=? AND normed(l.o)=?))';a +=[key(c['value']),LABEL,key(c['value'])]
     elif objects:q+=' AND t.o IN ('+placeholders(objects)+')';a+=list(objects)
     else:q+=' AND 0'

    q+=self._source_filter('source_provider(t.s)',spec,a);queries.append(q);args+=a
  return ' UNION ALL '.join(queries) or "SELECT '' AS key,'' AS layer,'' AS ref,'' AS uri WHERE 0",args
 def _refs(self,condition,spec,keys=None):
  sql,args=self.selections(condition,spec)
  if keys:sql='SELECT * FROM ('+sql+') WHERE key IN ('+placeholders(keys)+')';args+=list(keys)
  return self.db.execute(sql,args)
 def _fact(self,row,c):
  layer=row['layer']
  if layer=='knowledge':
   f=json.loads(self.db.execute('SELECT body FROM observations WHERE id=?',(row['ref'],)).fetchone()[0]);f['assertedPolarity']=f.get('polarity','positive');f.update(layer=layer,evidenceState='source_trusted' if f['trustStatus'] in ['source_trusted','wikidata_source_trusted'] else 'staged',verified=False,publicationEligible=False,polarity=c['polarity']);return f
  if layer=='review':
   r=json.loads(self.db.execute('SELECT body FROM validated_review WHERE id=?',(row['ref'],)).fetchone()[0]);return {**r['claim'],'layer':layer,'evidence':r.get('evidence',[]),'evidenceState':r['status'],'verified':r['status']=='verified','publicationEligible':r.get('publicationEligible') is True,'reviewRecordId':r['id'],'polarity':c['polarity']}
  if layer=='native':
   graph,ordinal=json.loads(row['ref']);e=self.db.execute('SELECT * FROM staged.triple WHERE graph=? AND n=? AND s=?',(graph,ordinal,row['uri'])).fetchone();node=self.registry.nodes['native:'+e['o']];body=node.get('sourceBody',{});return {'layer':layer,'traitId':body.get('trait') or 'source.tag','value':body.get('value') if body.get('trait') else node['label'],'sourceTraitId':e['o'],'sourceLabel':node['label'],'category':node['category'],'sourceProvider':'JVMG/'+provider(e['s'])[1],'evidenceState':'staged','context':{'animeId':None,'form':None,'persistence':'unknown','scope':'Same native source record only; adaptation/form/period not confirmed'},'relation':'associated_tag','abilityAcquisition':'unknown','polarity':c['polarity'],'evidence':{'subject':e['s'],'predicate':e['p'],'object':e['o'],'graph':e['graph'],'graphSHA256':self.graphs[e['graph']],'ordinal':e['n'],'sourceURLs':body.get('sourceReferenceURLs',[])},'rights':'held-per-graph','verified':False,'publicationEligible':False}
  if layer=='negative':
   graph,ordinal=json.loads(row['ref']);source=self.db.execute('SELECT * FROM staged.triple WHERE graph=? AND n=?',(graph,ordinal)).fetchone();links=[dict(x) for x in self.db.execute('SELECT s,p,o,kind,n FROM staged.triple WHERE graph=? AND s=?',(graph,source['s']))];target=next((x['o'] for x in links if x['p']=='http://www.w3.org/2002/07/owl#targetIndividual'),None);return {'layer':'negative','traitId':'source.tag','value':target,'sourceProvider':'JVMG/'+provider(row['uri'])[1],'evidenceState':'staged','context':{'animeId':None,'form':None,'persistence':'unknown'},'relation':'explicit_negative','polarity':'negative','evidence':{'assertionNode':source['s'],'sourceIndividual':row['uri'],'targetIndividual':target,'triples':links,'graph':graph,'graphSHA256':self.graphs[graph]},'rights':'held-per-graph','verified':False,'publicationEligible':False}
  column='s' if layer=='profile' else 'o';graph,ordinal=json.loads(row['ref']);e=self.db.execute('SELECT t.* FROM staged.triple t JOIN staged.graph g ON g.name=t.graph AND g.complete=1 WHERE t.graph=? AND t.n=? AND t.'+column+'=?',(graph,ordinal,row['uri'])).fetchone();return {'layer':layer,'traitId':PROFILE.get(re.split(r'[/#]',e['p'])[-1],'native:'+e['p']),'value':c.get('value',e['o']),'rawValue':e['o'],'sourceProvider':'JVMG/'+provider(row['uri'])[1],'evidenceState':'staged','context':{'animeId':None,'form':None,'persistence':'unknown'},'relation':'explicit_negative' if layer=='negative' else 'source_profile','polarity':c['polarity'],'evidence':{'subject':e['s'],'predicate':e['p'],'object':e['o'],'graph':e['graph'],'graphSHA256':self.graphs[e['graph']],'ordinal':e['n']},'rights':'held-per-graph','verified':False,'publicationEligible':False}
 def _identity(self,k,uris):
  row=self.db.execute('SELECT body FROM identities WHERE id=?',(k,)).fetchone()
  if row:return {**json.loads(row[0]),'resolved':True}
  if k.startswith('knowledge-source:'):
   pid=k.removeprefix('knowledge-source:');record=self.db.execute('SELECT r.body FROM records r JOIN current_records c ON c.provider_id=r.provider_id AND c.version=r.version WHERE r.provider_id=?',(pid,)).fetchone();record=json.loads(record[0]) if record else {};source=record.get('sourceIdentity',{});return {'id':k,'name':source.get('name') or pid,'aliases':source.get('aliases',[]),'appearances':[],'canonicalAppearances':[],'resolved':False,'providerId':pid,'identityHold':record.get('hold'),'sourceIdentity':source}
  uri=next(iter(uris),k.removeprefix('source:'));names=[];anime=[];works=[]
  if self.stage:
   names=[r[0] for r in self.db.execute('SELECT DISTINCT t.o FROM staged.triple t JOIN staged.graph g ON g.name=t.graph AND g.complete=1 WHERE t.s=? AND t.kind=? AND (t.p=? OR t.p LIKE ? OR t.p LIKE ? OR t.p LIKE ? OR t.p LIKE ? OR t.p LIKE ?) LIMIT 30',(uri,'Literal',LABEL,'%/name','%/japanese','%/romji','%/original','%/alias'))]
   if self.build:
    names += [r[0] for r in self.db.execute('SELECT DISTINCT display FROM staged.research_name WHERE build=? AND character=? LIMIT 30',(self.build,uri))];anime=[json.loads(r[0]).get('association',{}) for r in self.db.execute('SELECT body FROM staged.research_anime WHERE build=? AND character=?',(self.build,uri))]
   if self.build:
    for work,g,p in self.db.execute('SELECT uri,graph,predicate FROM staged.research_work WHERE build=? AND character=?',(self.build,uri)):
     if g not in self.graphs:continue
     works.append({'workURI':work,'sourcePredicate':p,'graph':g,'graphSHA256':self.graphs[g],'evidenceState':'staged','animeEligibility':'unconfirmed','rights':'held-per-graph'})
  return {'id':k,'name':names[0] if names else uri,'aliases':list(dict.fromkeys(names[1:])),'appearances':anime,'canonicalAppearances':[],'workAssociations':works,'resolved':False,'sourceURI':uri,'sourceMedium':'visual_novel' if provider(uri)[1]=='vndb' else 'mixed_or_unknown'}
 def _context(self,facts,clauses,spec):
  options=[]
  for rows in facts:
   filtered=[f for f in rows if not (spec.get('requireKnownContext') or spec.get('animeEligibility')=='trait_confirmed') or f.get('context',{}).get('animeId') and f.get('context',{}).get('persistence')!='unknown']
   if spec.get('requireUsage'):filtered=[f for f in filtered if f.get('property') in ['P2283','P520'] or f.get('relation') in ['uses','equipped']]
   if not filtered:return None
   options.append(filtered)
  chosen=[];attempts=0
  def visit(n):
   nonlocal attempts
   if n==len(options):return True
   for f in options[n]:
    attempts+=1
    if attempts>100000:raise ValueError('Context combinations too ambiguous; narrow the query')
    if all(self.K.compatible(f.get('context',{}),g.get('context',{})) for g in chosen):
     chosen.append(f)
     if visit(n+1):return True
     chosen.pop()
   return False
  return chosen if visit(0) else None
 def query(self,spec,on_result=None):
  if spec.get('publicationEligible'):spec={**spec,'requireKnownContext':True,'animeEligibility':'trait_confirmed'}
  started=time.monotonic();allc,anyc=self.clauses(spec);conditions=allc+anyc;ctes=[];args=[]
  for i,c in enumerate(conditions):sql,a=self.selections(c,spec);ctes.append('c'+str(i)+' AS ('+sql+')');args+=a
  sets=['SELECT key FROM c'+str(i) for i in range(len(allc))]
  if anyc:sets.append('SELECT key FROM ('+' UNION '.join('SELECT key FROM c'+str(i) for i in range(len(allc),len(conditions)))+')')
  sql='WITH '+','.join(ctes)+' SELECT DISTINCT key FROM ('+' INTERSECT '.join(sets)+') ORDER BY key';keys=[row[0] for row in self.db.execute(sql,args)];limit=spec.get('limit',50);offset=spec.get('offset',0)
  if not isinstance(limit,int) or isinstance(limit,bool) or not 1<=limit<=1000 or not isinstance(offset,int) or isinstance(offset,bool) or offset<0:raise ValueError('Pagination requires limit 1–1000 and nonnegative offset')
  accepted=[];page=[]
  # Batch proof hydration keeps memory bounded; unknown context is never called confirmed.
  for start in range(0,len(keys),200):
   batch=keys[start:start+200];groups=[collections.defaultdict(list) for _ in conditions];uris=collections.defaultdict(set)
   for i,c in enumerate(conditions):
    for row in self._refs(c,spec,batch):
     fact=self._fact(row,c)
     if dump([row['key'],fact['traitId'],fact['value']]) in self.rejections:
      fact['rejectedByReview']=True;fact['evidenceState']='rejected'
      if not spec.get('includeRejected'):continue
     groups[i][row['key']].append(fact);uris[row['key']].add(row['uri'])
   for k in batch:
    identity=self._identity(k,{u for u in uris[k] if u});apps=identity.get('appearances',[]);anime_known=bool(identity.get('canonicalAppearances') or any(a.get('media')=='anime' for a in apps));names=[str(a.get('title') or a.get('name') or a.get('animeId') or '') for a in apps]+[str(a.get('animeId','')) for a in identity.get('canonicalAppearances',[])]
    if spec.get('anime') and not any(key(spec['anime']) in key(n) for n in names):continue
    if spec.get('character') and key(spec['character']) not in [key(identity['id']),key(identity['name']),*[key(n) for n in identity.get('aliases',[])]]:continue
    if spec.get('publicationEligible') and not anime_known:continue
    if spec.get('animeEligibility')=='identity_known' and not anime_known or spec.get('animeEligibility')=='unknown' and anime_known:continue
    options=[groups[i][k] for i in range(len(allc))]
    if anyc:options.append([f for i in range(len(allc),len(conditions)) for f in groups[i][k]])
    chosen=self._context(options,conditions,spec)
    if chosen is None:continue
    idx=len(accepted);accepted.append(k)
    if on_result or offset<=idx<offset+limit:
     result=({'character':identity,'sourceURIs':sorted(u for u in uris[k] if u),'animeIdentityKnown':anime_known,'traitAnimeConfirmed':all(f.get('context',{}).get('animeId') and f.get('context',{}).get('persistence')!='unknown' for f in chosen),'contextUnresolved':any(not f.get('context',{}).get('animeId') or f.get('context',{}).get('persistence')=='unknown' for f in chosen),'facts':chosen,'publicationEligible':all(f.get('publicationEligible') is True for f in chosen),'abilityAcquisition':'unknown unless explicitly provided in evidence'})
     if on_result:on_result(result)
     if offset<=idx<offset+limit:page.append(result)
  return {'total':len(accepted),'candidateKeysBeforeContextFilters':len(keys),'offset':offset,'limit':limit,'results':page,'queryMs':round((time.monotonic()-started)*1000,3),'missingIsNegative':False,'publicationIsNotAutomatic':True,'sourceBuild':self.build,'identityRefinements':self.identity_refinement_report}
