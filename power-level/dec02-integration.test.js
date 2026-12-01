const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('./questions'),B=require('./descent-questions'),R=require('./run'),D=require('./descent'),C=require('./core');
const report=require('./dec02-integration-report.json'),all=[...A,...B],date='2026-12-02';
test('December 2 question order and owner-approved counts',()=>{
 assert.deepEqual(R.select(A,date),report.filter(x=>x.mode==='ascent').map(x=>x.id));
 assert.deepEqual(D.select(all,date),report.filter(x=>x.mode==='descent').map(x=>x.id));
 assert.equal(report.reduce((n,x)=>n+x.final,0),6292);
 for(const x of report){const q=all.find(q=>q.id===x.id);assert.equal(q.answers.length,x.final);assert.equal(x.original+x.added,x.final);}
});
test('new canonical names and aliases resolve without collisions at existing game scores',()=>{
 const playable=D.bank(all);
 for(const x of report){const q=all.find(q=>q.id===x.id),p=x.mode==='descent'?playable.find(y=>y.id===x.id):q,seen=new Map();
  for(const a of q.answers){assert.ok(Number.isInteger(a.rarity)&&a.rarity>=0&&a.rarity<=100);
   for(const form of [a.name,...a.aliases||[]]){const key=C.normalize(form);assert.ok(key);assert.ok(!seen.has(key)||seen.get(key)===a.name,x.id+': '+form);seen.set(key,a.name);}}
  for(const a of q.answers.slice(x.original))for(const form of [a.name,...a.aliases||[]]){const resolved=C.validate(p,form);assert.equal(resolved.answer?.name,a.name);assert.equal(C.points(resolved.answer),C.points(p.answers.find(y=>y.name===a.name)));}
  if(x.mode==='descent')assert.deepEqual(p.answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
  else assert.equal(q.answers.filter(a=>a.rarity===100).length,1);
 }
});
