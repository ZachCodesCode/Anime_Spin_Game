"""Resumable audit of unstaged archive members; never writes either SQLite store."""
import argparse,pathlib,json,hashlib,tarfile,subprocess,sys,os
ROOT=pathlib.Path(__file__).resolve().parents[2];sys.path.insert(0,str(ROOT/'catalogue/jvmg'));from stage import safe,private

def run(archive,progress,out):
 archive=pathlib.Path(archive).resolve();out=private(out);out.mkdir(parents=True,exist_ok=True);prior=json.loads(pathlib.Path(progress).read_text(encoding='utf8'));expected={x['name']:x for x in prior['members']};receipt=out/'checkpoint.json';state=json.loads(receipt.read_text(encoding='utf8')) if receipt.exists() else {'format':'universal-archive-audit-v1','archiveSHA256':prior['archiveSHA256'],'members':[],'admitted':0}
 h=hashlib.sha256()
 with archive.open('rb') as f:
  for b in iter(lambda:f.read(4*1024*1024),b''):h.update(b)
 if h.hexdigest()!=state['archiveSHA256'] or state['archiveSHA256']!=prior['archiveSHA256']:raise ValueError('Archive changed; preserve audit and choose new output')
 done={x['name']:x for x in state['members']};seen=set()
 with tarfile.open(archive,'r|gz') as tar:
  for member in tar:
   name=safe(member)
   if name in seen or name not in expected:raise ValueError('Archive member inventory changed')
   seen.add(name);entry=expected[name];stream=tar.extractfile(member);digest=hashlib.sha256();record={'name':name,'bytes':member.size,'sourceRights':'held-per-graph; private inventory only','admitted':0};proc=None;fragment=out/(hashlib.sha256(name.encode()).hexdigest()+'.jsonl')
   parse=entry.get('status')=='not-staged' and 'nsfw' not in name.lower() and name not in done
   if parse:
    attempt=0
    while fragment.exists():
     attempt+=1;fragment=out/(hashlib.sha256(name.encode()).hexdigest()+'.attempt-'+str(attempt)+'.jsonl')
    print('Auditing '+name,file=sys.stderr,flush=True);proc=subprocess.Popen(['node',str(ROOT/'catalogue/universal/archive-audit.js'),str(fragment)],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
   broken=False
   for chunk in iter(lambda:stream.read(1024*1024),b''):
    digest.update(chunk)
    if proc and not broken:
     try:proc.stdin.write(chunk)
     except BrokenPipeError:broken=True
   if digest.hexdigest()!=entry['sha256']:raise ValueError('Member checksum mismatch: '+name)
   record['sha256']=digest.hexdigest()
   if proc:
    try:proc.stdin.close()
    except BrokenPipeError:pass
    result=proc.stdout.read();error=proc.stderr.read();rc=proc.wait();proc.stdout.close();proc.stderr.close()
    if rc:record.update(status='quarantined-audit',error=error.decode('utf8',errors='strict'),fragment=str(fragment),partialFragmentsNotUsable=True)
    else:record.update(status='audited-not-admitted',summary=json.loads(result),fragment=str(fragment),fragmentSHA256=hashlib.sha256(fragment.read_bytes()).hexdigest())
   elif name in done:
    record=done[name]
    if record.get('fragmentSHA256') and hashlib.sha256(pathlib.Path(record['fragment']).read_bytes()).hexdigest()!=record['fragmentSHA256']:raise ValueError('Audit fragment changed')
   else:record['status']='previously-staged' if entry.get('status') in ['complete','reused'] else 'excluded-nsfw' if 'nsfw' in name.lower() else 'previously-quarantined'
   if name not in done:state['members'].append(record)
   temporary=receipt.with_suffix('.incomplete');temporary.write_text(json.dumps(state,indent=2),encoding='utf8');os.replace(temporary,receipt)
 if seen!=set(expected):raise ValueError('Archive incomplete')
 state['complete']=True;state['newTrustedAssociations']=0;state['allOriginalBytesPreserved']=True;temporary=receipt.with_suffix('.incomplete');temporary.write_text(json.dumps(state,indent=2),encoding='utf8');os.replace(temporary,receipt);return {'members':len(seen),'newlyAuditedGraphs':sum(x['status']=='audited-not-admitted' for x in state['members']),'rawFragments':sum(x.get('summary',{}).get('fragments',0) for x in state['members']),'admitted':0}
if __name__=='__main__':
 for stream in [sys.stdout,sys.stderr]:
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf8',errors='strict')
 p=argparse.ArgumentParser();p.add_argument('--archive',required=True);p.add_argument('--progress',required=True);p.add_argument('--output',required=True);a=p.parse_args();print(json.dumps(run(a.archive,a.progress,a.output)))
