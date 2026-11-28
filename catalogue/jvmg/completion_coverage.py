"""Read-only Phase 7 trait/compound coverage; no source trust or answer approval."""
import argparse,collections,csv,gzip,json,pathlib,sys
from completion import ro,private,snapshot,BUILD,ROOT
from knowledge import load
from trait_research import query
QUERIES=[
 ('female-black-hair-glasses','Female characters with black hair and glasses',[('identity.gender','female'),('appearance.hair_color','black'),('appearance.eyewear','glasses')]),
 ('white-hair-swords','Characters with white hair and swords',[('appearance.hair_color','white'),('equipment.weapon','sword')]),
 ('uniform-twintails','Characters wearing school uniforms with twintails',[('appearance.clothing','school_uniform'),('appearance.hairstyle','twin_tails')]),
 ('pirates-green-hair','Pirates with green hair',[('occupation.role','pirate'),('appearance.hair_color','green')]),
 ('demon-horns','Demon characters with horns',[('identity.species','demon'),('appearance.ear_or_horn_feature','horns')]),
 ('fire-lightning','Characters who use both fire and lightning',[('ability.element','fire'),('ability.element','lightning')]),
 ('red-hair-scars','Characters with red hair and scars',[('appearance.hair_color','red'),('appearance.marking','scar')]),
 ('doctor-pirates','Characters who are both doctors and pirates',[('occupation.role','doctor'),('occupation.role','pirate')])]
THRESHOLDS=[50,100,150,250,500,1000,2500,5000]
def run(stage,file,output,build=BUILD):
 out=private(output);out.mkdir(parents=True,exist_ok=True);db=ro(stage);K=load('existing_knowledge_coverage',ROOT/'catalogue/traits/importer/knowledge-store.py');source=ro(file);source.row_factory=__import__('sqlite3').Row;source.execute('BEGIN')
 try:
  totals={'definitions':db.execute('SELECT count(*) FROM research_definition WHERE build=?',(build,)).fetchone()[0],'sourceAssociations':db.execute('SELECT count(*) FROM research_edge WHERE build=?',(build,)).fetchone()[0],'researchClaims':db.execute('SELECT count(*) FROM research_claim WHERE build=?',(build,)).fetchone()[0],'potentialNewMappedTriples':db.execute("SELECT count(*) FROM research_claim WHERE build=? AND existing_equivalent=0 AND trait!='source.tag'",(build,)).fetchone()[0]}
  disposition=dict(db.execute('SELECT disposition,count(*) FROM research_definition WHERE build=? GROUP BY disposition',(build,)));totals['definitionDispositions']=disposition
  native=[]
  for uri,label,category,status,useful,trait,value in db.execute('SELECT uri,label,category,disposition,useful,trait,value FROM research_definition WHERE build=? ORDER BY uri',(build,)):
   n,secure,matched=db.execute('SELECT count(DISTINCT e.character),count(DISTINCT c.canonical_id),count(DISTINCT CASE WHEN c.canonical_id IS NOT NULL THEN e.character END) FROM research_edge e JOIN research_character c ON c.build=e.build AND c.uri=e.character WHERE e.build=? AND e.definition=?',(build,uri)).fetchone()
   native.append({'conceptScope':'native_source_definition','conceptId':uri,'label':label,'category':category,'status':status,'useful':bool(useful),'trait':trait,'value':json.loads(value) if value else None,'rawSourceAssociations':n,'distinctNativeIdentities':n,'secureCanonicalMatches':secure,'matchedNativeIdentities':matched,'confirmedTraitAnimeEligibility':0,'rightsClearedCandidates':0,'heldSourceRecords':n,'publicationApprovedAnswers':0})
  canonical=[]
  for trait,value,count,new in db.execute('SELECT trait,value,count(DISTINCT canonical_id),count(DISTINCT CASE WHEN existing_equivalent=0 THEN canonical_id END) FROM research_claim WHERE build=? GROUP BY trait,value ORDER BY trait,value',(build,)):
   canonical.append({'conceptScope':'mapped_research_concept','trait':trait,'value':json.loads(value),'secureCanonicalMatches':count,'potentialNewCandidates':new,'confirmedTraitAnimeEligibility':0,'rightsClearedCandidates':0,'publicationApprovedAnswers':0})
  # Every proposed triple receives an explicit disposition, with its immutable
  # existing claim key as a provenance lookup; source edges stay in staging.
  with gzip.open(out/'triple-assessments.jsonl.gz','xt',encoding='utf8') as stream:
   for key,cid,trait,value in db.execute("SELECT key,canonical_id,trait,value FROM research_claim WHERE build=? AND existing_equivalent=0 AND trait!='source.tag' ORDER BY key",(build,)):
    stream.write(json.dumps({'buildId':build,'claimKey':key,'characterId':cid,'trait':trait,'value':json.loads(value),'sourceEvidenceLookup':'research_edge.claim_key in this immutable build','identityStatus':'established binding','mappingStatus':'proposal_not_approved','adaptationContext':'unconfirmed','rights':'held-per-graph','decision':'requires_mapping_context_and_source_permission_review','approved':False})+'\n')
  compounds=[]
  for slug,text,conditions in QUERIES:
   spec={'all':[{'trait':t,'value':v} for t,v in conditions]};trusted=K.search(source,spec);raw=query(stage,build,spec,30);strict=query(stage,build,{**spec,'requireKnownContext':True},1)
   snapshot(out/(slug+'.private-research.json'),raw)
   # Unknown form/adaptation scope is retained as a lead, never called an answer.
   samples=[]
   for row in trusted[:50]:
    evidence=[e for f in row['matches'] for e in f.get('sourceEvidence',[f])];samples.append({'question':text,'character_id':row['character']['id'],'name':row['character']['name'],'sources':sorted({e.get('url','') for e in evidence}),'licenses':sorted({e.get('license','unknown') for e in evidence}),'context_unresolved':row.get('contextUnresolved',True),'status':'source_supported_candidate_needs_question_context_and_editorial_review','rarity_proposal':None,'publication_approved':False})
   snapshot(out/(slug+'.trusted-candidates.json'),samples)
   compounds.append({'concept':slug,'question':text,'trustedContextCompatibleCandidates':len(trusted),'trustedKnownAnimeContextCandidates':sum(not r.get('contextUnresolved',True) for r in trusted),'researchNativeCandidates':raw['totalSourceRecords'],'researchSecureCanonicalMatches':raw['secureCanonicalMatches'],'researchKnownContextCandidates':strict['totalSourceRecords'],'publicationApprovedAnswers':0,'samples':len(samples)})
  values=collections.defaultdict(set);trait_evidence=collections.defaultdict(set)
  for cid,trait,value in source.execute('SELECT o.character_id,o.trait,o.value'+K.active(source)):values[(trait,value)].add(cid)
  trusted_concepts=[{'trait':t,'value':json.loads(v),'sourceTrustedCandidates':len(ids),'questionEligibilityApproved':False} for (t,v),ids in sorted(values.items())]
  thresholds={str(n):{'sourceTrustedConcepts':sum(x['sourceTrustedCandidates']>=n for x in trusted_concepts),'mappedResearchConcepts':sum(x['trait']!='source.tag' and x['secureCanonicalMatches']>=n for x in canonical),'nativeUsefulDefinitions':sum(x['status']=='native_searchable' and x['trait'] is None and x['distinctNativeIdentities']>=n for x in native),'publicationApprovedAnswerPools':0} for n in THRESHOLDS}
  snapshot(out/'native-concepts.json',native);snapshot(out/'mapped-concepts.json',canonical);snapshot(out/'trusted-concepts.json',trusted_concepts);snapshot(out/'compound-queries.json',compounds);snapshot(out/'thresholds.json',thresholds);snapshot(out/'summary.json',totals);return {'counts':totals,'thresholds':thresholds,'compounds':compounds}
 finally:db.close();source.close()
if __name__=='__main__':
 for stream in [sys.stdout,sys.stderr]:
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf-8',errors='strict')
 p=argparse.ArgumentParser();p.add_argument('--stage',required=True);p.add_argument('--knowledge',required=True);p.add_argument('--output',required=True);a=p.parse_args();print(json.dumps(run(a.stage,a.knowledge,a.output)))
