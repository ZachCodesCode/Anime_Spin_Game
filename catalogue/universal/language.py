"""Small deterministic English grammar; unresolved meanings require explicit IDs."""
import re
COLORS={'blond':'blonde','grey':'gray'}
def translate(text,registry):
 if not isinstance(text,str) or not text.strip():raise ValueError('Query text required')
 original=text;text=re.sub(r'^[\s?.!]+|[\s?.!]+$','',text.casefold());text=re.sub(r'^(?:find|show|list|give me)\s+(?:all\s+)?(?:anime\s+)?characters?\s*(?:who|that)?\s*','',text);text=re.sub(r'^(?:characters?\s+)?with\s+','',text)
 has_and=bool(re.search(r'\s+and\s+',text));has_or=bool(re.search(r'\s+or\s+',text))
 if has_and and has_or:raise ValueError('Mixed AND/OR needs a structured query; precedence is ambiguous')
 clauses=[]
 for part in re.split(r'\s+(?:and|or)\s+',text):
  negative=bool(re.match(r'^(?:do not|does not|cannot|without|not)\s+',part));part=re.sub(r'^(?:do not|does not|cannot|without|not)\s+','',part);part=re.sub(r'^(?:who\s+)?(?:use|uses|wield|wields|wear|wears|have|has|can|are|with)\s+','',part);part=re.sub(r'^(?:a|an|the)\s+','',part)
  m=re.fullmatch(r'(red|white|silver|blonde|blond|pink|green|black|brown|orange|blue|purple|gray|grey|maroon)\s+hair',part)
  c={'trait':'appearance.hair_color','value':COLORS.get(m[1],m[1])} if m else {'concept':registry.resolve(part)}
  if negative:c['polarity']='negative'
  clauses.append(c)
 query={'any' if has_or else 'all':clauses}
 if re.search(r'\banime\s+characters?\b',original,re.I):query['animeEligibility']='identity_known'
 return {'query':query,'original':original,'translation':'deterministic; source states and explicit-negation semantics preserved','ambiguities':[]}
