"""Private, measured inventories over existing stores; no admission or approval.

Counts distinguish source records, reconciled identities and specific reviewed
claims. A licensed source assertion is not an editorially approved game answer.
"""
import collections,csv,functools,hashlib,json,pathlib,time
from engine import ACTIVE,TYPE,CHAR_TYPES,provider,placeholders
from registry import dump,key,value_id

def cell(value):
 text='' if value is None else str(value)
 return "'"+text if text.lstrip().startswith(('=','+','-','@')) or text.startswith(('\t','\r','\n')) else text

def write_csv(path,rows,fields=None):
 rows=iter(rows);first=next(rows,None)
 if fields is None:fields=list(first) if first else ['no_records']
 with pathlib.Path(path).open('x',encoding='utf-8',newline='') as stream:
  w=csv.DictWriter(stream,fieldnames=fields);w.writeheader()
  for row in ([] if first is None else [first]):w.writerow({k:cell(dump(v) if isinstance(v,(dict,list)) else v) for k,v in row.items()})
  for row in rows:w.writerow({k:cell(dump(v) if isinstance(v,(dict,list)) else v) for k,v in row.items()})
 return str(path)

def rows(engine):
 # Sequential table scan avoids millions of random body reads through trait_lookup.
 sql='SELECT o.character_id,o.trait,o.value,o.status,o.body'+ACTIVE.replace('observations o','observations o NOT INDEXED')+" WHERE o.status IN ('source_trusted','wikidata_source_trusted','held','proposal')"
 for cid,t,v,status,body in engine.db.execute(sql):
  fact=json.loads(body);yield cid or 'knowledge-source:'+fact['providerId'],t,json.loads(v),status,fact

def source_edges(engine):
 if not engine.stage:return
 # Consult raw edges, not the question-specific mapping build. Type membership
 # is read once so work-level tags cannot masquerade as character abilities.
 typed={s for s,g in engine.db.execute('SELECT s,graph FROM staged.triple WHERE p=? AND o IN (?,?,?)',[TYPE,*CHAR_TYPES]) if g in engine.graphs}
 for predicate in ['http://mediagraph.link/acdb/ont/characterTag','http://mediagraph.link/vndb/ont/trait']:
  for tag,subject,graph,p,ordinal in engine.db.execute('SELECT o,s,graph,p,n FROM staged.triple WHERE p=? AND kind=?',(predicate,'NamedNode')):
   if graph in engine.graphs and subject in typed:yield tag,subject,graph,p,ordinal

def power_claim_kind(trait,value):
 if isinstance(value,str) and key(value) in ['none','unknown','n a','unspecified','']:
  return 'source_placeholder_or_absence_not_a_capability'
 return 'source_ability_claim_requires_review' if trait.startswith('ability.') else 'contextual_role_event_activity_or_equipment'

@functools.lru_cache(maxsize=60000)
def association_identity(engine,cid,native):
 c=engine._identity(cid,{native} if native.startswith(('http://','https://')) else set())
 return {'display_name':c['name'],'display_name_json':dump(c['name']),'aliases_json':dump(c.get('aliases',[])),'anime_associations_json':dump(c.get('appearances',[])),'source_work_associations_json':dump(c.get('workAssociations',[])),'source_medium':c.get('sourceMedium','canonical_identity')}

def inventory(engine,directory):
 started=time.monotonic();directory=pathlib.Path(directory);directory.mkdir(parents=True,exist_ok=True)
 if (directory/'summary.json').exists():raise ValueError('Use a new inventory directory; previous audits remain immutable')
 registry=engine.registry;native={n['uri']:n for n in registry.nodes.values() if n['kind']=='native'};identity={cid:json.loads(b) for cid,b in engine.db.execute('SELECT id,body FROM identities')};identity_ids=set(identity);anime_ids={cid for cid,c in identity.items() if c.get('canonicalAppearances') or any(a.get('media')=='anime' for a in c.get('appearances',[]))}
 observed=set();stats=collections.defaultdict(lambda:{'keys':set(),'canonical':set(),'source':set(),'observations':0,'trusted':set(),'verified':set(),'published':set(),'rejected':set(),'net':set()});sources=collections.Counter();source_status=collections.Counter();by_native=collections.defaultdict(lambda:{'source':set(),'canonical':set(),'unresolved':set(),'raw':0,'net':set()})
 powers=directory/'character-power-associations.csv';weapons=directory/'character-weapon-associations.csv';fields=['character_id','canonical_identity_confirmed','display_name','display_name_json','aliases_json','anime_associations_json','source_work_associations_json','source_medium','native_character_id','source_trait_id','source_label','original_label_json','canonical_concepts_json','trait_id','value_json','layer','power_claim_kind','evidence_state','publication_eligible','relation','ability_acquisition','context_json','evidence_json','rights','anime_identity_known','trait_anime_confirmed']
 streams=[powers.open('x',encoding='utf8',newline=''),weapons.open('x',encoding='utf8',newline='')];writers=[csv.DictWriter(s,fieldnames=fields) for s in streams]
 for w in writers:w.writeheader()
 association_counts=collections.Counter();knowledge_inventory={};knowledge_trusted=set();knowledge_trusted_observations=0
 def emit(record,power,weapon):
  record.update(association_identity(engine,record['character_id'],record['native_character_id']));record['power_claim_kind']=power_claim_kind(record['trait_id'],json.loads(record['value_json']))
  for i,yes in enumerate([power,weapon]):
   if yes:writers[i].writerow({k:cell(v) for k,v in record.items()});association_counts['power' if i==0 else 'weapon']+=1
 @functools.lru_cache(maxsize=100000)
 def ancestry(uid):
  out={uid};todo=[uid]
  while todo:
   current=todo.pop()
   for parent in registry.reverse.get(current,()):
    if parent not in out:out.add(parent);todo.append(parent)
   for parent in registry.nodes[current].get('parents',[]):
    if parent in registry.nodes and parent not in out:out.add(parent);todo.append(parent)
  return out
 try:
  for cid,t,v,status,fact in rows(engine):
   uid=value_id(t,v);signature=dump([cid,t,v]);observed.add(signature);node=registry.nodes.get(uid)
   if not node:continue
   if status in ['source_trusted','wikidata_source_trusted']:
    knowledge_trusted.add(signature);knowledge_trusted_observations+=1
   source_id=fact.get('property') or fact.get('sourceTagId') or fact.get('rawField') or t
   field_key=dump([fact.get('sourceProvider','unknown'),source_id,t,fact.get('valueId'),v]);field=knowledge_inventory.setdefault(field_key,{'source':fact.get('sourceProvider','unknown'),'source_trait_id':source_id,'value_id':fact.get('valueId'),'trait_id':t,'value_json':dump(v),'original_label_json':dump(fact.get('rawLabel') or v),'characters':set(),'observations':0,'trusted':set(),'rights':set()});field['characters'].add(cid);field['observations']+=1;field['rights'].add(fact.get('license','unknown'))
   if status in ['source_trusted','wikidata_source_trusted']:field['trusted'].add(cid)
   st=stats[uid];st['keys'].add(cid);st['canonical'].update([cid] if cid in identity else []);st['observations']+=1;source=fact.get('sourceProvider','unknown');sources[source]+=1;source_status[status]+=1
   rejected=signature in engine.rejections
   if rejected:st['rejected'].add(cid)
   elif status in ['source_trusted','wikidata_source_trusted']:st['trusted'].add(cid)
   power=registry.is_power(node);weapon=t in ['equipment.weapon','equipment.used_item']
   if not power and not weapon:continue
   ctx=fact.get('context',{});record={'character_id':cid,'canonical_identity_confirmed':cid in identity,'display_name':identity.get(cid,{}).get('name',cid),'display_name_json':dump(identity.get(cid,{}).get('name',cid)),'native_character_id':fact.get('providerId',''),'source_trait_id':fact.get('property',t),'source_label':str(v),'original_label_json':dump(v),'canonical_concepts_json':dump(sorted(ancestry(uid))),'trait_id':t,'value_json':dump(v),'layer':'knowledge','evidence_state':'rejected' if rejected else status,'publication_eligible':False,'relation':{'P2283':'uses','P520':'equipped'}.get(fact.get('property'),'source_assertion'),'ability_acquisition':fact.get('abilityAcquisition','unknown'),'context_json':dump(ctx),'evidence_json':dump(fact),'rights':fact.get('license','unknown'),'anime_identity_known':cid in anime_ids,'trait_anime_confirmed':bool(ctx.get('animeId') and ctx.get('persistence')!='unknown')}
   emit(record,power,weapon)
  for tag,subject,graph,predicate,ordinal in source_edges(engine):
   if tag not in native:raise ValueError('Uninventoried native source definition: '+tag)
   n=native[tag];uid=n['id'];cid=engine.identity_key(subject);resolved=cid in identity;st=stats[uid];raw=by_native[tag];raw['raw']+=1;raw['source'].add(subject);st['source'].add(subject);st['keys'].add(cid);st['observations']+=1
   if resolved:raw['canonical'].add(cid);st['canonical'].add(cid)
   else:raw['unresolved'].add(subject)
   pair=[cid,n.get('trait'),n.get('value')];novel=resolved and n.get('trait') and dump(pair) not in observed
   if novel:raw['net'].add(cid);st['net'].add(cid)
   parents=ancestry(uid);power=registry.is_power(n) or any(registry.is_power(registry.nodes[p]) for p in parents if registry.nodes[p]['kind']=='canonical');weapon=any(registry.nodes[p]['category']=='weapon' for p in parents) or n.get('trait') in ['equipment.weapon','equipment.used_item']
   if not power and not weapon:continue
   t=n.get('trait') or 'source.tag';v=n.get('value') if n.get('trait') else tag;ctx={'animeId':None,'form':None,'persistence':'unknown'};record={'character_id':cid,'canonical_identity_confirmed':resolved,'display_name':identity.get(cid,{}).get('name',subject),'display_name_json':dump(identity.get(cid,{}).get('name',subject)),'native_character_id':subject,'source_trait_id':tag,'source_label':n['label'],'original_label_json':dump(n['label']),'canonical_concepts_json':dump(sorted(ancestry(uid))),'trait_id':t,'value_json':dump(v),'layer':'native','evidence_state':'staged_mapping_proposal' if n.get('trait') else 'staged_native','publication_eligible':False,'relation':'associated_tag','ability_acquisition':'unknown','context_json':dump(ctx),'evidence_json':dump({'subject':subject,'predicate':predicate,'object':tag,'graph':graph,'graphSHA256':engine.graphs[graph],'ordinal':ordinal,'sourceURLs':n.get('sourceBody',{}).get('sourceReferenceURLs',[])}),'rights':'held-per-graph','anime_identity_known':cid in anime_ids,'trait_anime_confirmed':False}
   emit(record,power,weapon)
  for uid,cid,t,v,status,publication in engine.db.execute('SELECT id,character_id,trait,value,status,publication FROM validated_review'):
   vid=value_id(t,json.loads(v));st=stats[vid]
   if status=='verified':st['verified'].add(cid);st['keys'].add(cid);st['canonical'].add(cid)
   if status=='rejected':st['rejected'].add(cid)
   if publication:st['published'].add(cid)
 finally:
  for s in streams:s.close()
 # Fold only justified semantic equivalences and parent relationships; exact
 # identity keys deduplicate cross-provider evidence instead of adding counts.
 normalized=[]
 for uid,n in sorted(registry.nodes.items()):
  if n['kind'] not in ['knowledge','canonical']:continue
  ids,_=registry.expand(uid);aggregate={k:set() for k in ['keys','canonical','source','trusted','verified','published','rejected','net']};count=0
  for child in ids:
   st=stats[child];count+=st['observations']
   for k in aggregate:aggregate[k].update(st[k])
  # A rejection remains visible but does not create publication eligibility.
  row={'concept_id':uid,'label':n['label'],'category':n['category'],'trait_id':n.get('trait'),'value_json':dump(n.get('value')),'source_concepts_json':sorted(x for x in ids if x.startswith('native:')),'private_identity_candidates':len(aggregate['keys']),'resolved_canonical_characters':len(aggregate['canonical']),'anime_identity_known':len(aggregate['canonical']&anime_ids),'trait_anime_approved':len(aggregate['published']),'source_trusted_characters':len(aggregate['trusted']),'verified_characters':len(aggregate['verified']),'rejected_characters':len(aggregate['rejected']),'publication_eligible_characters':len(aggregate['published']),'evidence_observations':count,'potential_net_new_mapped_characters':len(aggregate['net']),'unresolved_identity_candidates':len(aggregate['keys']-identity_ids),'new_admitted_associations':0,'normalization_status':'query_semantics_only; proposed mappings not admitted','power_scope':'specific_ability_or_technique' if (n.get('trait') or '').startswith('ability.') or uid.startswith('power.') else 'contextual_role_event_or_activity','power_related':registry.is_power(n),'weapon_related':n['category']=='weapon','rights_status':'source-specific; staging held; editorial approval is separate'};normalized.append(row)
 raw_rows=[]
 for tag,n in sorted(native.items()):
  r=by_native[tag];raw_rows.append({'source_trait_id':tag,'source_label':n['label'],'original_label_json':dump(n['label']),'category':n['category'],'proposed_trait':n.get('trait'),'proposed_value_json':dump(n.get('value')),'parents_json':n.get('parents',[]),'aliases_json':n.get('aliases',[]),'raw_associations':r['raw'],'unique_source_characters':len(r['source']),'resolved_canonical_characters':len(r['canonical']),'anime_identity_known':len(r['canonical']&anime_ids),'trait_anime_approved':0,'source_verified_characters':0,'publication_eligible_characters':0,'potential_net_new_mapped_characters':len(r['net']),'unresolved_source_characters':len(r['unresolved']),'new_admitted_associations':0,'rights':'held-per-graph','evidence_status':'source_association_not_factual_approval','source_definition_json':n.get('sourceBody',{})})
 write_csv(directory/'source-knowledge-inventory.csv',[{**{k:v for k,v in row.items() if k not in ['characters','trusted','rights']},'distinct_characters':len(row['characters']),'source_trusted_characters':len(row['trusted']),'rights_json':sorted(row['rights']),'verified_characters':0,'publication_eligible_characters':0} for _,row in sorted(knowledge_inventory.items())]);
 write_csv(directory/'raw-trait-inventory.csv',raw_rows);write_csv(directory/'normalized-trait-inventory.csv',normalized);write_csv(directory/'power-inventory.csv',[r for r in normalized if r['power_related']]);write_csv(directory/'raw-power-inventory.csv',[r for r in raw_rows if registry.is_power(native[r['source_trait_id']])]);write_csv(directory/'weapon-inventory.csv',[r for r in normalized if r['weapon_related']]);write_csv(directory/'threshold-150-private.csv',[r for r in normalized if r['private_identity_candidates']>=150]);write_csv(directory/'threshold-150-publication.csv',[r for r in normalized if r['publication_eligible_characters']>=150],list(normalized[0]) if normalized else None)
 categories=collections.defaultdict(lambda:{'native_definitions':0,'raw_associations':0,'native_characters':set(),'canonical_characters':set()})
 for tag,n in native.items():
  c=categories[n['category']];r=by_native[tag];c['native_definitions']+=1;c['raw_associations']+=r['raw'];c['native_characters'].update(r['source']);c['canonical_characters'].update(r['canonical'])
 write_csv(directory/'category-coverage.csv',[{'category':k,**{name:len(value) if isinstance(value,set) else value for name,value in v.items()},'publication_eligible':0} for k,v in sorted(categories.items())])
 source_properties=[]
 for name,body in engine.db.execute('SELECT name,stats FROM staged.graph WHERE complete=1') if engine.stage else []:
  stats_row=json.loads(body)
  for p,count in sorted(stats_row.get('predicates',{}).items()):source_properties.append({'graph':name,'graph_sha256':engine.graphs[name],'predicate_id':p,'statements':count,'scope':'source predicate; may describe works, people or metadata rather than characters','admitted':0,'rights':'held-per-graph'})
 audit_path=pathlib.Path(__file__).resolve().parents[1]/'private/universal-phase2/archive-audit/checkpoint.json'
 if audit_path.exists():
  for member in json.loads(audit_path.read_text(encoding='utf8')).get('members',[]):
   for p,count in member.get('summary',{}).get('predicates',{}).items():source_properties.append({'graph':member['name'],'graph_sha256':member['sha256'],'predicate_id':p,'statements':count,'scope':'audited non-character metadata; not admitted or queryable as a character fact','admitted':0,'rights':'held-per-graph'})
 write_csv(directory/'source-property-inventory.csv',source_properties)
 # Source-level unresolved identities are preserved rather than merged by name.
 unresolved=set().union(*(r['unresolved'] for r in by_native.values())) if by_native else set()
 write_csv(directory/'unresolved-identities.csv',({'native_character_id':u,'provider':provider(u)[1],'identity_status':'unresolved','admitted':False} for u in sorted(unresolved)))
 power_rows=[r for r in normalized if r['power_related']];observed_powers=[r for r in power_rows if r['private_identity_candidates']];requested=[r for r in power_rows if r['concept_id'].startswith('power.')]
 # Collapse synonym nodes covered by an explicit canonical concept, while
 # keeping distinct disciplines and real subtype meanings separate.
 semantic_power_pools=[]
 for row in power_rows:
  if row['power_scope']!='specific_ability_or_technique':continue
  uid=row['concept_id']
  if not uid.startswith('power.') and any(registry.nodes[x]['kind']=='canonical' and registry.nodes[x]['category']=='power' for x in registry.reverse.get(uid,())):continue
  semantic_power_pools.append(row)
 write_csv(directory/'power-pools-150.csv',[r for r in semantic_power_pools if r['private_identity_candidates']>=150],list(normalized[0]) if normalized else None)
 write_csv(directory/'requested-power-gaps.csv',[r for r in requested if not r['private_identity_candidates']])
 summary={'format':'universal-private-inventory-v1','sourceBuild':engine.build,'nativeDefinitions':len(native),'normalizedQueryConcepts':len(normalized),'rawSourceAssociationEdges':sum(r['raw'] for r in by_native.values()),'distinctSourceTagPairs':sum(len(r['source']) for r in by_native.values()),'nativeCharacters':len(set().union(*(r['source'] for r in by_native.values()))) if by_native else 0,'resolvedCanonicalNativeCharacters':len(set().union(*(r['canonical'] for r in by_native.values()))) if by_native else 0,'unresolvedNativeCharacters':len(unresolved),'knowledgeDistinctCurrentTriplesIncludingHeld':len(observed),'knowledgeDistinctTrustedTriples':len(knowledge_trusted),'knowledgeTrustedObservations':knowledge_trusted_observations,'knowledgeSourceValueDefinitions':len(knowledge_inventory),'currentKnowledgeObservationsBySource':dict(sources),'currentKnowledgeObservationsByStatus':dict(source_status),'powerQueryConceptsWithCandidates':len(observed_powers),'requestedCanonicalPowersWithCandidates':sum(bool(r['private_identity_candidates']) for r in requested),'requestedCanonicalPowersWithoutCandidates':sum(not r['private_identity_candidates'] for r in requested),'powerRelatedNativeDefinitions':sum(registry.is_power(n) for n in native.values()),'powerAssociationRows':association_counts['power'],'weaponAssociationRows':association_counts['weapon'],'privateConceptsAtLeast150':sum(r['private_identity_candidates']>=150 for r in normalized),'publicationConceptsAtLeast150':sum(r['publication_eligible_characters']>=150 for r in normalized),'powerConceptsAtLeast150Private':sum(r['private_identity_candidates']>=150 for r in power_rows),'distinctSemanticPowerPoolsAtLeast150Private':sum(r['private_identity_candidates']>=150 for r in semantic_power_pools),'powerConceptsAtLeast150Publication':sum(r['publication_eligible_characters']>=150 for r in power_rows),'newTrustedAssociations':0,'newCanonicalIdentities':0,'reviewStates':dict(engine.db.execute('SELECT status,count(*) FROM validated_review GROUP BY status')),'sourceRightsChanged':False,'registrySHA256':hashlib.sha256(dump(sorted(registry.nodes.values(),key=lambda n:n['id'])).encode('utf8')).hexdigest(),'schemaMigrations':0,'identityRefinements':engine.identity_refinement_report,'runtimeSeconds':round(time.monotonic()-started,3),'output':str(directory),'private':True}
 (directory/'summary.json').write_text(json.dumps(summary,indent=2,ensure_ascii=False)+'\n',encoding='utf8');return summary

def execute(engine,action,options):
 from worker import output_path
 if not options.get('output'):raise ValueError('Private output path required')
 scope=options.get('scope','all')
 if scope not in ['all','power','weapon']:raise ValueError('scope must be all, power or weapon')
 if action=='associations' and scope=='all':raise ValueError('Select power or weapon associations')
 dest=output_path(options['output'])
 if action=='audit':return inventory(engine,dest)
 # All measured inventories share one implementation, avoiding stale special-case
 # power counts or a second database/importer. Keep the supporting audit nearby.
 audit=dest.parent/(dest.stem+'-audit');result=inventory(engine,audit);scope=options.get('scope','all')
 if scope not in ['all','power','weapon']:raise ValueError('scope must be all, power or weapon')
 source=audit/({'power':'character-power-associations.csv','weapon':'character-weapon-associations.csv'}.get(scope,'character-power-associations.csv') if action=='associations' else {'all':'normalized-trait-inventory.csv','power':'power-inventory.csv','weapon':'weapon-inventory.csv'}[scope])
 if action=='associations' and scope=='all':raise ValueError('Select power or weapon associations; raw all-trait edges remain in existing staging')
 if dest.exists():raise ValueError('Do not overwrite prior research exports')
 # These are output artifacts, never an additional knowledge database.
 import shutil
 shutil.copyfile(source,dest);return {**result,'selectedOutput':str(dest)}
