"""Data-driven concepts over existing native definitions and current observations."""
import collections,hashlib,json,pathlib,re,unicodedata
ROOT=pathlib.Path(__file__).resolve().parents[2]
def key(value):return re.sub(r'[^\w]+',' ',unicodedata.normalize('NFKC',str(value)).casefold().replace('_',' ')).strip()
def dump(value):return json.dumps(value,sort_keys=True,ensure_ascii=False,separators=(',',':'))
def value_id(trait,value):return 'knowledge:'+hashlib.sha256(dump([trait,value]).encode('utf8')).hexdigest()[:24]
def base_label(label):return re.sub(r'\s+\([^()]+\)$','',label).strip()
class Ambiguous(ValueError):
 def __init__(self,text,choices):self.text=text;self.choices=choices;super().__init__('Ambiguous concept: '+text)
class Registry:
 def __init__(self,definitions=(),values=(),predicates=(),curated=None):
  self.nodes={};self.aliases=collections.defaultdict(set);self.children=collections.defaultdict(set);self.bindings=collections.defaultdict(set);self.negative=collections.defaultdict(set)
  curated=curated if curated is not None else json.loads((ROOT/'catalogue/universal/concepts.json').read_text(encoding='utf8'))
  for row in curated:self.add({**row,'kind':'canonical','nativeIds':[],'mappingStatus':'query_semantics_not_factual_approval'})
  semantic=collections.defaultdict(set);explicit=collections.defaultdict(set)
  for row in curated:
   for word in [row['label'],*row.get('aliases',[])]:semantic[key(word)].add(row['id'])
   for pair in row.get('knowledge',[]):explicit[dump(pair)].add(row['id'])
  for raw in definitions:
   uid='native:'+raw['uri'];body=raw.get('body',{});details=body.get('inspectedDefinition',{});row={'id':uid,'kind':'native','label':raw['label'],'category':raw.get('category','unknown'),'uri':raw['uri'],'aliases':list(dict.fromkeys([*details.get('nativeAliases',[]),base_label(raw['label'])])),'parents':['native:'+p for p in details.get('parents',[])],'nativeIds':[raw['uri']],'trait':body.get('trait'),'value':body.get('value'),'sourceBody':body,'mappingStatus':body.get('mappingApproval','unreviewed')};self.add(row)
   normalized=key(base_label(row['label']))
   for cid in semantic.get(normalized,[]):
    c=self.nodes[cid]
    if c['category']=='power' and row['category'] not in ['ability','native_context','classification']:continue
    if c['category']=='weapon' and row.get('trait') not in ['equipment.weapon','equipment.used_item']:continue
    if c['category'] in ['physical','accessory'] and row['category'] not in ['appearance','native_context']:continue
    self.bindings[cid].add(uid)
   for c in curated:
    if normalized in {key(x) for x in c.get('explicitNegativeLabels',[])}:self.negative[c['id']].add(uid)
  # Proposed native pairs remain query semantics, never admitted facts.
  values=list({dump([t,v]):(t,v) for t,v in [*values,*[(n["trait"],n["value"]) for n in self.nodes.values() if n["kind"]=="native" and n.get("trait")]]}.values())
  native_pairs=collections.defaultdict(set)
  for n in self.nodes.values():
   if n['kind']=='native' and n.get('trait'):native_pairs[dump([n['trait'],n.get('value')])].add(n['id'])
  for c in curated:
   for native in c.get('sourceBindings',[]):
    if 'native:'+native in self.nodes:self.bindings[c['id']].add('native:'+native)
  for trait,value in values:
   uid=value_id(trait,value);category='power' if trait.startswith('ability.') else 'weapon' if trait in ['equipment.weapon','equipment.used_item'] else trait.split('.')[0];row={'id':uid,'kind':'knowledge','label':str(value),'category':category,'trait':trait,'value':value,'aliases':[],'parents':[],'nativeIds':[]};self.add(row)
   self.bindings[uid].update(native_pairs.get(dump([trait,value]),()))
   for cid in explicit.get(dump([trait,value]),[]):self.bindings[cid].add(uid)
   for cid in semantic.get(key(value),[]):
    c=self.nodes[cid];allowed=c['category']=='power' and trait.startswith('ability.') or c['category']=='weapon' and trait in ['equipment.weapon','equipment.used_item'] or c['category'] in ['physical','accessory'] and trait.startswith('appearance.')
    if allowed:self.bindings[cid].add(uid)
   for c in curated:
    if trait=='appearance.physical_feature' and key(value).replace('_',' ') in {key(x) for x in c.get('explicitNegativeLabels',[])}:self.negative[c['id']].add(uid)
  for uri in predicates:self.add({'id':'predicate:'+uri,'kind':'predicate','label':re.split(r'[/#]',uri)[-1],'category':'native_property','uri':uri,'aliases':[],'parents':[],'nativeIds':[uri]})
  for node in self.nodes.values():
   for parent in node.get('parents',[]):
    if parent in self.nodes:self.children[parent].add(node['id'])
  # Reject hierarchy cycles; source relationships never become factual character claims.
  visited=set();active=set()
  def visit(uid):
   if uid in active:raise ValueError('Trait hierarchy cycle: '+uid)
   if uid in visited:return
   active.add(uid)
   for child in self.children[uid]:visit(child)
   active.remove(uid);visited.add(uid)
  for uid in list(self.nodes):visit(uid)
  self.reverse=collections.defaultdict(set)
  for canonical,nodes in self.bindings.items():
   for uid in nodes:self.reverse[uid].add(canonical)
 def add(self,row):
  if row['id'] in self.nodes:raise ValueError('Duplicate concept identifier')
  self.nodes[row['id']]=row
  for word in [row['id'],row['label'],*row.get('aliases',[])]:
   if word:self.aliases[key(word)].add(row['id'])
 def resolve(self,text):
  if text in self.nodes:return text
  choices=set(self.aliases.get(key(text),set()))
  if not choices and key(text).endswith('s'):choices=set(self.aliases.get(key(text)[:-1],set()))
  canonical={x for x in choices if self.nodes[x]['kind']=='canonical'}
  # Explicitly authored canonical meanings take precedence over homonymous native
  # labels; only semantically compatible source nodes are bound to that meaning.
  if len(canonical)==1:return next(iter(canonical))
  semantic_pairs={dump([self.nodes[x].get('trait'),self.nodes[x].get('value')]) for x in choices}
  if len(choices)>1 and len(semantic_pairs)==1 and all(self.nodes[x].get('trait') for x in choices):
   pair=json.loads(next(iter(semantic_pairs)));return value_id(*pair)
  if len(choices)==1:return next(iter(choices))
  if not choices:raise ValueError('Unknown concept: '+str(text)+'; use inventory/native ID or an explicit trait/value')
  raise Ambiguous(str(text),[{'id':x,'label':self.nodes[x]['label'],'category':self.nodes[x]['category']} for x in sorted(choices)])
 def expand(self,uid,hierarchy=True,negative=False):
  if uid not in self.nodes:raise ValueError('Unknown concept ID')
  if negative:return {uid,*self.bindings.get(uid,())},set(self.negative.get(uid,set()))
  todo=[uid];out=set()
  while todo:
   item=todo.pop()
   if item in out:continue
   out.add(item);todo.extend(self.bindings.get(item,()))
   if hierarchy:todo.extend(self.children.get(item,()))
  return out,set()
 def matching_pair(self,trait,value):
  ids={value_id(trait,value)} if value_id(trait,value) in self.nodes else set()
  ids.update(n['id'] for n in self.nodes.values() if n['kind']=='native' and n.get('trait')==trait and n.get('value')==value)
  return ids
 def is_power(self,row):
  # Inventory scope includes power-related roles/events/containers for review,
  # without equating a victim of mind control with a mind controller.
  if row.get('category') in ['power','ability'] or (row.get('trait') or '').startswith('ability.'):return True
  if row['kind']=='knowledge':return any(self.is_power(self.nodes[x]) for x in self.bindings.get(row['id'],()) if self.nodes[x]['kind']=='native')
  if row['kind']!='native':return False
  words=key(row['label'])
  return bool(re.search(r'\b(psychic|superpower|superpowers|superhuman|magic esp combat|flying|fighting|martial arts|transformer|transformation|reincarnation|necromancer|magician|magical girl|mind control|mind reading|invisibility|invisible|possession|hypnotism|blessing|wizard|alchemist|mages organization|mahou shoujo|mahou shounen|kinesis)\b',words))
