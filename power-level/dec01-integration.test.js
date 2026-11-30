const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('./questions'),B=require('./descent-questions'),R=require('./run'),D=require('./descent'),C=require('./core');
const report=require('./dec01-integration-report.json'),all=[...A,...B],date='2026-12-01';
test('December 1 assignments and approved answer counts',()=>{
 assert.deepEqual(R.select(A,date),report.filter(x=>x.mode==='ascent').map(x=>x.id));
 assert.deepEqual(D.select(all,date),report.filter(x=>x.mode==='descent').map(x=>x.id));
 for(const x of report){const q=all.find(q=>q.id===x.id);assert.equal(q.answers.length,x.final);assert.equal(x.original+x.added,x.final);}
});
test('new answer forms are unambiguous and keep existing score mechanics',()=>{
 const playable=D.bank(all);
 for(const x of report){const q=all.find(q=>q.id===x.id),p=x.mode==='descent'?playable.find(v=>v.id===x.id):q,seen=new Map();
  for(const a of q.answers){assert.ok(Number.isInteger(a.rarity)&&a.rarity>=0&&a.rarity<=100);
   for(const f of [a.name,...a.aliases||[]]){const k=C.normalize(f);assert.ok(k);assert.ok(!seen.has(k)||seen.get(k)===a.name,x.id+': '+f);seen.set(k,a.name);}}
  for(const a of q.answers.slice(x.original))for(const f of [a.name,...a.aliases||[]]){const resolved=C.validate(p,f);assert.equal(resolved.answer?.name,a.name);assert.equal(C.points(resolved.answer),C.points(p.answers.find(v=>v.name===a.name)));}
  if(x.mode==='descent')assert.deepEqual(p.answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
  else assert.equal(q.answers.filter(a=>a.rarity===100).length,1);
 }
});
