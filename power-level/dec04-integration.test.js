'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),vm=require('node:vm');
const A=require('./questions'),B=require('./descent-questions'),R=require('./run'),D=require('./descent'),C=require('./core');
const report=require('./dec04-integration-report.json'),all=[...A,...B];
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');

test('December 4 scheduled banks reconcile, preserve baselines and retain scoring',()=>{
 assert.deepEqual(R.select(A,'2026-12-04'),report.filter(x=>x.mode==='ascent').map(x=>x.id));
 assert.deepEqual(D.select(all,'2026-12-04'),report.filter(x=>x.mode==='descent').map(x=>x.id));
 assert.equal(report.reduce((n,x)=>n+x.final,0),21064);
 assert.equal(report.reduce((n,x)=>n+x.owner_reviewed_additions,0),953);
 for(const x of report){const q=all.find(q=>q.id===x.id);assert.ok(q);assert.equal(q.answers.length,x.final);assert.equal(x.original+x.added,x.final);assert.equal(x.incoming,x.added+x.production_holds);assert.equal(digest(q.answers.slice(0,x.original).map(a=>[a.name,a.rarity])),x.baseline_hash);
  const forms=new Map();for(const a of q.answers){assert.ok(Number.isInteger(a.rarity)&&a.rarity>=0&&a.rarity<=100,x.id+': '+a.name);for(const form of [a.name,...a.aliases||[]]){const key=C.normalize(form);assert.ok(key,x.id+': '+form);assert.ok(!forms.has(key)||forms.get(key)===a.name,x.id+': '+form);forms.set(key,a.name);}}
  const playable=x.mode==='descent'?D.bank(all).find(y=>y.id===x.id):q;
  if(x.mode==='descent')assert.deepEqual(playable.answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
  else assert.equal(q.answers.filter(a=>a.rarity===100).length,1);
  for(const a of [q.answers[x.original],q.answers.at(-1)].filter(Boolean)){
   const found=C.validate(playable,a.name).answer;assert.equal(found?.name,a.name);assert.equal(C.points(found),C.points(playable.answers.find(y=>y.name===a.name)));
  }
 }
});

test('artist scope, corrected baseline aliases and distinct sequel title resolve',()=>{
 const artist=A.find(q=>q.id==='timed-v4-wide-ascent-24-artists');
 assert.equal(artist.text,'Name any anime character who is an artist or manga artist, or any real-life manga artist.');
 assert.equal(C.validate(artist,'Junji Ito').answer?.name,'Junji Ito');
 const crime=B.find(q=>q.id==='timed-v4-descent-15-crime');
 assert.equal(C.validate(crime,'Tutor Hitman Reborn!').answer?.name,'Katekyo Hitman Reborn!');
 assert.equal(C.validate(crime,'Bungou Stray Dogs').answer?.name,'Bungo Stray Dogs');
 const yokai=A.find(q=>q.id==='timed-v4-wide-ascent-24-yokai');
 assert.notEqual(C.validate(yokai,'How Not to Summon a Demon Lord').answer?.name,C.validate(yokai,'How Not to Summon a Demon Lord Omega').answer?.name);
});

test('browser banks and Toronto midnight rollover use December 4 without altering December 3',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,filename),'utf8'),context,{filename});
 const browser=context.globalThis,ascent=vm.runInContext('POWER_LEVEL_QUESTIONS',context),descent=browser.PowerLevelDescentQuestions;
 for(const x of report)assert.equal((x.mode==='ascent'?ascent:descent).find(q=>q.id===x.id).answers.length,x.final);
 for(const [time,date] of [['2026-12-04T04:59:59Z','2026-12-03'],['2026-12-04T05:00:00Z','2026-12-04'],['2026-12-04T05:00:01Z','2026-12-04']])assert.equal(browser.PowerLevelCore.dateKey(new Date(time)),date);
 const prior=require('./dec03-integration-report.json');assert.deepEqual(R.select(A,'2026-12-03'),prior.filter(x=>x.mode==='ascent').map(x=>x.id));assert.deepEqual(D.select(all,'2026-12-03'),prior.filter(x=>x.mode==='descent').map(x=>x.id));
});

test('December 4 popularity pilot uses the same accepted answers and points in browser and server',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,filename),'utf8'),context,{filename});
 const browser=context.globalThis,ascent=vm.runInContext('POWER_LEVEL_QUESTIONS',context),descent=browser.PowerLevelDescentQuestions;
 const checks=[
  ['ascent','timed-v4-wide-ascent-24-riders','Ryuuko Matoi',20,30],
  ['ascent','timed-v4-wide-ascent-24-riders','Minene Uryuu',20,30],
  ['ascent','timed-v4-wide-ascent-24-riders','Madoka Akimoto',85,85],
  ['descent','timed-v4-descent-15-immortals','Adolf K. Weismann',30,60],
  ['descent','timed-v4-descent-15-immortals','Ackman',75,10],
 ];
 for(const [mode,id,name,rawRarity,expectedPoints] of checks){
  const serverRaw=(mode==='ascent'?A:B).find(q=>q.id===id);
  const browserRaw=(mode==='ascent'?ascent:descent).find(q=>q.id===id);
  assert.equal(serverRaw.answers.find(a=>a.name===name)?.rarity,rawRarity);
  assert.equal(browserRaw.answers.find(a=>a.name===name)?.rarity,rawRarity);
  const serverPlayable=mode==='descent'?D.bank(all).find(q=>q.id===id):serverRaw;
  const browserPlayable=mode==='descent'?browser.PowerLevelDescent.bank([...ascent,...descent]).find(q=>q.id===id):browserRaw;
  for(const [core,question] of [[C,serverPlayable],[browser.PowerLevelCore,browserPlayable]]){
   const answer=core.validate(question,name).answer;
   assert.equal(answer?.name,name);
   assert.equal(core.points(answer),expectedPoints);
  }
 }
});
