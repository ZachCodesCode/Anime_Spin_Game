"""Select additive CC0 source refreshes; existing adapter/writer perform ingestion.

Never changes the database. Changed/removed facts remain in a private review queue
instead of silently reducing existing knowledge. No source/factual approval granted.
"""
import argparse,json,pathlib,sqlite3,hashlib,collections,sys
ROOT=pathlib.Path(__file__).resolve().parents[2]
def canon(v):return json.dumps(v,sort_keys=True,ensure_ascii=False,separators=(',',':'))
def private(file):
 p=pathlib.Path(file).resolve()
 if (ROOT/'catalogue/private').resolve() not in p.parents:raise ValueError('Private output/input required')
 return p
def select(database,prepared,snapshot,output):
 output=private(output);output.mkdir(parents=True,exist_ok=True)
 selected=[];held=[];unchanged=[];summary=collections.Counter();raw_source=private(snapshot).read_bytes();source=json.loads(raw_source)
 if source.get('provider')!='Wikidata' or source.get('license')!='CC0-1.0':raise ValueError('Official CC0 Wikidata snapshot required')
 db=sqlite3.connect(pathlib.Path(database).resolve().as_uri()+'?mode=ro',uri=True)
 try:
  db.execute('BEGIN')
  with private(prepared).open(encoding='utf8') as f:
   header=json.loads(next(f))
   if header['provider']!='wikidata' or header.get('inputSha256')!=hashlib.sha256(raw_source).hexdigest():raise ValueError('Official Wikidata preparation and matching input checksum required')
   for line in f:
    row=json.loads(line);pid=row['providerId'];qid=pid.removeprefix('wikidata-character-');binding=db.execute('SELECT character_id FROM bindings WHERE provider_id=?',(pid,)).fetchone();identity=row.get('identity')
    if row.get('hold') or not identity or not binding or identity['id']!=binding[0]:held.append({'qid':qid,'reason':row.get('hold') or 'Missing or changed established binding'});continue
    old=db.execute('SELECT r.body FROM current_records c JOIN records r ON r.provider_id=c.provider_id AND r.version=c.version WHERE c.provider_id=?',(pid,)).fetchone();old=json.loads(old[0]) if old else {}
    old_facts={(t,v,canon(json.loads(body).get('context'))) for t,v,body in db.execute("SELECT o.trait,o.value,o.body FROM observations o JOIN current_fields c ON c.provider_id=o.provider_id AND c.version=o.version AND c.facet=json_extract(o.body,'$.facet') WHERE o.provider_id=? AND o.status='wikidata_source_trusted'",(pid,))}
    new_facts={(x['traitId'],canon(x['value']),canon(x.get('context'))) for x in row['facts'] if x['trustStatus']=='wikidata_source_trusted'}
    old_normal={(t,canon(json.loads(v)),ctx) for t,v,ctx in old_facts}
    lost=old_normal-new_facts
    if lost:held.append({'qid':qid,'reason':'Current trusted facts missing or context-changed in refreshed source; individual review before replacing projection','lostFacts':[{'trait':t,'value':json.loads(v),'context':json.loads(ctx)} for t,v,ctx in sorted(lost)]});summary['recordsWithPossibleFactLoss']+=1;continue
    new_works={x.get('wikidataId') for x in row.get('profile',{}).get('appearances',[]) if x.get('media')=='anime'};old_apps=old.get('profile',{}).get('appearances');old_apps=old_apps if isinstance(old_apps,list) else old.get('identity',{}).get('appearances',[]) if old.get('identity',{}).get('sourceProvider')=='Wikidata' else [];old_works={x.get('wikidataId') for x in old_apps if x.get('media')=='anime'}
    if old_works-new_works:held.append({'qid':qid,'reason':'Source anime-assignment removal requires review before replacing projection','removedWorks':sorted(old_works-new_works)});summary['recordsWithPossibleAnimeAssignmentLoss']+=1;continue
    old_aliases=set(old.get('profile',{}).get('identifiers',{}).get('aliases',[]));new_aliases=set(row.get('profile',{}).get('identifiers',{}).get('aliases',[]));added=new_facts-old_normal
    if old_aliases-new_aliases:held.append({'qid':qid,'reason':'Source alias removal or renaming requires review before replacing projection','removedAliases':sorted(old_aliases-new_aliases)});summary['recordsWithPossibleAliasLoss']+=1;continue
    if added or new_works-old_works or new_aliases-old_aliases:
     selected.append(qid);summary['newSourceFactKeys']+=len(added);summary['newSourceAnimeAssociations']+=len(new_works-old_works);summary['newSourceAliases']+=len(new_aliases-old_aliases)
    else:unchanged.append(qid)
  source['characterIds']=selected;source['phase7Selection']={'basis':'Additive established-identity updates only; fact-loss cases remain pending','preparedHeaderHash':header['hash'],'publicationAuthorized':False}
  result={'assessed':len(selected)+len(held)+len(unchanged),'selectedAdditiveRecords':len(selected),'heldRecords':len(held),'unchangedRecords':len(unchanged),**summary,'approvedClaims':0,'sourceTrustIsFactualApproval':False}
  for name,data in [('selected-snapshot.json',source),('held-refreshes.json',held),('summary.json',result)]:
   target=output/name;data=canon(data)+'\n'
   if target.exists() and target.read_text(encoding='utf8')!=data:raise ValueError('Immutable delta changed; use new output')
   if not target.exists():target.write_text(data,encoding='utf8')
  return result
 finally:db.close()
if __name__=='__main__':
 for stream in [sys.stdout,sys.stderr]:
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf-8',errors='strict')
 p=argparse.ArgumentParser();p.add_argument('--knowledge',required=True);p.add_argument('--prepared',required=True);p.add_argument('--snapshot',required=True);p.add_argument('--output',required=True);a=p.parse_args();print(json.dumps(select(a.knowledge,a.prepared,a.snapshot,a.output)))
