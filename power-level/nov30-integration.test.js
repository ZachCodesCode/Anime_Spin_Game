const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('./questions'),B=require('./descent-questions'),D=require('./descent'),R=require('./run'),C=require('./core');
const report=require('./nov30-integration-report.json');
test('November 30 assignments retain exact question order and reviewed answer counts',()=>{
 const all=[...A,...B];
 assert.deepEqual(R.select(A,'2026-11-30'),report.filter(x=>x.mode==='ascent').map(x=>x.id));
 assert.deepEqual(D.select(all,'2026-11-30'),report.filter(x=>x.mode==='descent').map(x=>x.id));
 for(const x of report){const q=all.find(q=>q.id===x.id);assert.ok(q);assert.equal(q.answers.length,x.final);assert.equal(x.original+x.added,x.final);assert.equal(x.added+x.excluded,[356,359,1499,206,2262,353,436,50,65,81,85,134,568,40][report.indexOf(x)]);}
});
test('new forms resolve uniquely and Descent retains one Top Answer',()=>{
 const all=[...A,...B],flipped=D.bank(all);
 for(const x of report){const q=all.find(q=>q.id===x.id),playable=x.mode==='descent'?flipped.find(y=>y.id===x.id):q,owner=new Map();
  for(const a of q.answers){assert.ok(Number.isInteger(a.rarity)&&a.rarity>=0&&a.rarity<=100);
   for(const f of [a.name,...a.aliases||[]]){const k=C.normalize(f);assert.ok(k);assert.ok(!owner.has(k)||owner.get(k)===a.name,x.id+': '+f);owner.set(k,a.name);}}
  for(const a of q.answers.slice(x.original))for(const f of [a.name,...a.aliases||[]])assert.equal(C.validate(playable,f).answer?.name,a.name,x.id+': '+f);
  if(x.mode==='descent')assert.deepEqual(playable.answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
  else assert.equal(q.answers.filter(a=>a.rarity===100).length,1);
 }
});
