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
 'timed-v4-descent-16-big-eaters':'5976ec32063f04bb7262d6f56e1ebd2565d8156bb91c56a8314db83984b6536d',
 'timed-v4-descent-16-geniuses':'88cbc79d2ced981b51acdf2d27d75138982863106bdd4ffdc60fdf9a006ba7a4',
 'timed-v4-descent-16-seinen':'71926760f582147f4fabae6f4102cc2af521f3a1113e25a1d4993f88d05ac5f1',
 'timed-v4-descent-16-merfolk':'34cd260ff1e697e7f9d05f44e2e71266d9d761a70dde6853ad2d11e30e3bcbde',
 'timed-v4-descent-16-kingdoms':'2e3d3bdb38e38b54b024e05cee9cfff025987dbc60417c49d684eed803ed426b',
 'timed-v4-descent-16-magic-schools':'1794088d36edd1374fcbd609f61c2eb490b2b477bdec30fd70aa6920feb6c89b',
 'timed-v4-descent-16-split-personality':'0b85f8b1021754882037db89fa3513ecc35671758e668a01ccbb3a7c79fce0b1',
};
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');

test('December 5 Descent preserves schedule, originals and all Top Answers',()=>{
 assert.deepEqual(descent.select([...ascent,...raw],'2026-12-05'),report.questions.map(x=>x.id));
 assert.equal(report.source_approved_rows,1628);
 assert.equal(report.csv_rows_retained,1628);
 assert.equal(report.main_only_answers_preserved,182);
 assert.equal(report.questions.reduce((n,x)=>n+x.added,0),1466);
 for(const item of report.questions){
  const q=raw.find(q=>q.id===item.id);
  assert.ok(q,item.id);
  assert.equal(q.answers.length,item.final);
  assert.equal(item.approved_rows,item.existing_matches+item.added+item.excluded);
  assert.equal(item.final,item.original+item.added+item.additional_main_only_answers);
  assert.equal(digest(q.answers.slice(0,item.original).map(a=>[a.name,a.rarity])),originals[item.id]);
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
