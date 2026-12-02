'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const A=require('./questions'),B=require('./descent-questions'),R=require('./run'),D=require('./descent'),C=require('./core');
const report=require('./dec03-integration-report.json');
const all=[...A,...B];

test('December 3 schedule and all approved answer counts',()=>{
 assert.deepEqual(R.select(A,'2026-12-03'),report.filter(x=>x.mode==='ascent').map(x=>x.id));
 assert.deepEqual(D.select(all,'2026-12-03'),report.filter(x=>x.mode==='descent').map(x=>x.id));
 assert.equal(report.reduce((n,x)=>n+x.final,0),8010);
 for(const x of report){const q=all.find(y=>y.id===x.id);assert.ok(q,x.id);assert.equal(q.answers.length,x.final);assert.equal(x.original+x.added,x.final);assert.equal(x.incoming,x.added+x.duplicates+x.other_exclusions);}
});

test('all December 3 canonical forms and aliases uniquely resolve at valid scores',()=>{
 for(const x of report){const q=all.find(y=>y.id===x.id),forms=new Map();
  for(const a of q.answers){assert.ok(Number.isInteger(a.rarity)&&a.rarity>=0&&a.rarity<=100,x.id+': '+a.name);
   for(const form of [a.name,...a.aliases||[]]){const key=C.normalize(form);assert.ok(key);assert.ok(!forms.has(key)||forms.get(key)===a.name,x.id+': '+form);forms.set(key,a.name);}}
  for(const a of q.answers.slice(x.original)){assert.equal(forms.get(C.normalize(a.name)),a.name);assert.equal(C.points(a),C.grade(a).points);}
  const playable=x.mode==='descent'?D.bank(all).find(y=>y.id===x.id):q;
  if(x.mode==='descent')assert.deepEqual(playable.answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
  else assert.equal(q.answers.filter(a=>a.rarity===100).length,1);
  for(const a of [q.answers[x.original],q.answers.at(-1)]){const found=C.validate(playable,a.name).answer;assert.equal(found?.name,a.name);assert.equal(C.points(found),C.points(playable.answers.find(y=>y.name===a.name)));}
 }
});

test('browser scripts consume December 3 additions and Toronto midnight changes the day',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js']){
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,filename),'utf8'),context,{filename});
 }
 const browser=context.globalThis,ascent=vm.runInContext('POWER_LEVEL_QUESTIONS',context),descent=browser.PowerLevelDescentQuestions;
 for(const x of report){const bank=x.mode==='ascent'?ascent:descent;assert.equal(bank.find(q=>q.id===x.id).answers.length,x.final);}
 for(const [time,date] of [['2026-12-03T04:59:59Z','2026-12-02'],['2026-12-03T05:00:00Z','2026-12-03'],['2026-12-03T05:00:01Z','2026-12-03']]){
  assert.equal(C.dateKey(new Date(time)),date);
  assert.equal(browser.PowerLevelCore.dateKey(new Date(time)),date);
 }
 assert.deepEqual(R.select(A,'2026-12-02'),require('./dec02-integration-report.json').filter(x=>x.mode==='ascent').map(x=>x.id));
 assert.deepEqual(D.select(all,'2026-12-02'),require('./dec02-integration-report.json').filter(x=>x.mode==='descent').map(x=>x.id));
});
