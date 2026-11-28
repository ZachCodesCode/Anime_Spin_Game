"""Internal strict-UTF-8 worker for the validated, local offline interface."""
import csv,json,pathlib,sys,time,traceback
from engine import Engine
from registry import Ambiguous
from language import translate
from reports import cell
ROOT=pathlib.Path(__file__).resolve().parents[2]
def output_path(value):
 p=pathlib.Path(value).resolve()
 if (ROOT/'catalogue/private').resolve() not in p.parents:raise ValueError('Research exports must remain under catalogue/private')
 p.parent.mkdir(parents=True,exist_ok=True);return p

def run(packet):
 options=packet['options'];engine=Engine(options['knowledge'],options.get('stage'),options.get('build'),packet.get('validatedReviews',[]));action=packet['action'];spec=packet.get('input',{})
 try:
  if action=='translate':return translate(spec['text'],engine.registry)
  if action in ['query','export'] and 'text' in spec:
   result=translate(spec['text'],engine.registry);spec={**result['query'],**{k:v for k,v in spec.items() if k!='text'}}
  if action=='query':return engine.query(spec)
  if action=='batch':return [engine.query(translate(x['text'],engine.registry)['query'] if 'text' in x else x) for x in spec]
  if action=='export':
   dest=output_path(options['output']);temporary=dest.with_suffix(dest.suffix+'.incomplete')
   if dest.exists():raise ValueError('Never overwrite a previous research export; choose a new path')
   format=options.get('format','csv')
   if format not in ['csv','json']:raise ValueError('Export format must be csv or json')
   with temporary.open('x',encoding='utf-8',newline='') as stream:
    if format=='csv':
     writer=csv.DictWriter(stream,fieldnames=['character_id','display_name','display_name_json','aliases_json','anime_associations_json','facts_json','context_unresolved','publication_eligible']);writer.writeheader()
     def emit(row):
      c=row['character'];writer.writerow({k:cell(v) for k,v in {'character_id':c['id'],'display_name':c['name'],'display_name_json':json.dumps(c['name'],ensure_ascii=False),'aliases_json':json.dumps(c.get('aliases',[]),ensure_ascii=False),'anime_associations_json':json.dumps(c.get('appearances',[]),ensure_ascii=False),'facts_json':json.dumps(row['facts'],ensure_ascii=False),'context_unresolved':row['contextUnresolved'],'publication_eligible':row['publicationEligible']}.items()})
    else:
     stream.write('[');count=0
     def emit(row):
      nonlocal count
      if count:stream.write(',\n')
      stream.write(json.dumps(row,ensure_ascii=False));count+=1
    result=engine.query(spec,on_result=emit)
    if format=='json':stream.write(']\n')
   temporary.replace(dest);return {k:v for k,v in result.items() if k!='results'}|{'output':str(dest),'exportRows':result['total'],'private':True}
  if action in ['inventory','associations','audit']:
   from reports import execute
   return execute(engine,action,options)
  raise ValueError('Unknown universal query command')
 finally:engine.close()
if __name__=='__main__':
 for stream in [sys.stdin,sys.stdout,sys.stderr]:
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf8',errors='strict')
 try:print(json.dumps(run(json.load(sys.stdin)),ensure_ascii=False))
 except Ambiguous as error:print(json.dumps({'error':str(error),'code':'AMBIGUOUS_CONCEPT','choices':error.choices},ensure_ascii=False));sys.exit(2)
 except Exception as error:print(json.dumps({'error':str(error),'code':'QUERY_FAILED'},ensure_ascii=False));sys.exit(1)
