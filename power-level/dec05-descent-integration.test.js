'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const ascent=require('./questions');
const raw=require('./descent-questions');
const descent=require('./descent');
const core=require('./core');
const report=require('./dec05-descent-integration-report.json');
const originals={
 'timed-v4-descent-16-big-eaters':'08138a009b747511695e3780b8eb4eb224a4cc43e5b7c9e1a0dd941ced9cf28b',
 'timed-v4-descent-16-geniuses':'3f75f92bfccbcab3202c39d7bd2e884825179ef9b5676ba2a78319f14d6ec330',
 'timed-v4-descent-16-seinen':'418d19fec782f6263bac120d810c69e1a76cf0f81f5b69f23be9df2c8a5dd876',
 'timed-v4-descent-16-merfolk':'38f73c742423ed19695b87b7f16b3168ea55598f30c8e42cc1fa760eb8930a27',
 'timed-v4-descent-16-kingdoms':'cb2404f74f5e329bac4d20295d4f906a62e5bc34190c0b50de133c36bf75f04c',
 'timed-v4-descent-16-magic-schools':'25475a253ffc59f6696aa21ddfb18e6700268e7f3abaf3a74c2528cc0e5cfbf1',
 'timed-v4-descent-16-split-personality':'b6fb27a29e8066af6907a6e4f46096b87b4a12bb566777a8282b0538357dddee',
};
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');

test('December 5 Descent preserves schedule, originals and all Top Answers',()=>{
 assert.deepEqual(descent.select([...ascent,...raw],'2026-12-05'),report.questions.map(x=>x.id));
 assert.equal(report.source_approved_rows,1628);
 assert.equal(report.questions.reduce((n,x)=>n+x.added,0),1466);
 for(const item of report.questions){
  const q=raw.find(q=>q.id===item.id);
  assert.ok(q,item.id);
  assert.equal(q.answers.length,item.final);
  assert.equal(item.approved_rows,item.existing_matches+item.added+item.excluded);
  assert.equal(digest(q.answers.slice(0,item.original)),originals[item.id]);
  assert.equal(q.top,item.top_answer);
  const forms=new Map();
  for(const answer of q.answers)for(const form of [answer.name,...answer.aliases||[]]){
   const key=core.normalize(form);assert.ok(key,item.id+': '+form);
   assert.ok(!forms.has(key)||forms.get(key)===answer.name,item.id+': '+form);
   forms.set(key,answer.name);
  }
  const playable=descent.bank([...ascent,...raw]).find(x=>x.id===item.id);
  assert.deepEqual(playable.answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
 }
});

test('browser and Node Descent accept new names with the same inverted points',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,filename),'utf8'),context,{filename});
 const browser=context.globalThis;
 const browserAscent=vm.runInContext('POWER_LEVEL_QUESTIONS',context);
 const browserRaw=browser.PowerLevelDescentQuestions;
 const nodePlayable=descent.bank([...ascent,...raw]);
 const browserPlayable=browser.PowerLevelDescent.bank([...browserAscent,...browserRaw]);
 assert.deepEqual(Array.from(browser.PowerLevelDescent.select([...browserAscent,...browserRaw],'2026-12-05')),report.questions.map(x=>x.id));
 for(const item of report.questions){
  const n=nodePlayable.find(q=>q.id===item.id),b=browserPlayable.find(q=>q.id===item.id);
  assert.equal(n.answers.length,b.answers.length);
  for(let index=item.original;index<item.final;index++){
   const answer=n.answers[index];assert.equal(b.answers[index].name,answer.name);
   for(const form of [answer.name]){
    for(const [engine,q] of [[core,n],[browser.PowerLevelCore,b]]){
     const result=engine.validate(q,form).answer;
     assert.equal(result?.name,answer.name);
     assert.equal(engine.points(result),core.points(answer));
    }
   }
  }
 }
});

test('Descent API scores canonicalized new answers through the existing inversion',async()=>{
 const day='2026-12-05',ids=descent.select([...ascent,...raw],day),playable=descent.bank([...ascent,...raw]);
 const apiCore={...core,dateKey:date=>core.dateKey(date||new Date('2026-12-05T17:00:00Z'))};
 const context={module:{exports:{}},console,Date:class extends Date{static now(){return +new Date('2026-12-05T17:00:00Z');}},
  require(name){name=name.replace(/\.js$/,'');
   if(name==='./_db')return {db:{execute:async statement=>String(statement.sql||'').startsWith('SELECT')?{rows:[]}:{rowsAffected:1}},ensureDescent:async()=>{},cors:()=>{}};
   if(name==='./_guest')return {guest:()=> 'dec05-descent-test-player'};
   if(name==='../power-level/core')return apiCore;
   if(name==='../power-level/descent')return descent;
   if(name==='../power-level/questions')return ascent;
   if(name==='../power-level/descent-questions')return raw;
   throw Error('Unexpected API dependency '+name);
  }};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../api/descent.js'),'utf8'),context);
 for(let i=0;i<ids.length;i++){
  const q=playable.find(q=>q.id===ids[i]),item=report.questions.find(x=>x.id===ids[i]),a=q.answers[item.original];
  const given=core.validate(q,(a.aliases||[])[0]||a.name).answer?.name;
  assert.equal(given,a.name);
  const answers=ids.map((_,j)=>j===i?given:null);
  const res={code:0,setHeader(){},status(code){this.code=code;return this;},json(value){this.value=value;return this;}};
  await context.module.exports({method:'POST',body:{date:day,answers}},res);
  assert.equal(res.code,200,ids[i]);
  assert.equal(res.value.score,core.points(a),ids[i]);
 }
});
