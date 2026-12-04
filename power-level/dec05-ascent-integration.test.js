'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const bank=require('./questions');
const core=require('./core');
const run=require('./run');
const report=require('./dec05-ascent-integration-report.json');

const originals={
 'timed-v4-wide-ascent-25-size-change':'77fdb4e530d97bc41d4bb25f1bd6d7cd9644e56ae77b180a00e3d5134dcb922e',
 'timed-v4-wide-ascent-25-fangs':'a4ee2b0521708416b8695990d738db81b4c86ffdc4422ff475232eecef8f5e18',
 'timed-v4-wide-ascent-25-sci-fi':'68a6b24ea5c5b6445317e3ed34138d17e272c8d26f7ab61def8e8cac4f15748f',
 'timed-v4-wide-ascent-25-knives':'9ece7a40a3dde1bc938be9c10b8fe0b2b7899d56f7e342e30702e78c92f78f34',
 'timed-v4-wide-ascent-25-ships-vehicles':'f3ed0f822fd431dc319db4df162b24eae3b44aec81420be3f9161a2c5a96e56c',
 'timed-v4-wide-ascent-25-novel-adaptations':'8660479383ebca53838a2d267b7889714d3812741d1b569e055678820f090b1d',
 'timed-v4-wide-ascent-25-pointed-ears':'d192298c79713c3272d69846791f2f9b37f96db75a42791dec44093ecca781f2',
};
const digest=value=>crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('December 5 Ascent schedule, originals, and approved source accounting',()=>{
 assert.deepEqual(run.select(bank,'2026-12-05'),Object.keys(report.questions));
 assert.equal(report.source_master_records,10740);
 assert.equal(report.new_playable_answers,10982);
 for(const [id,x] of Object.entries(report.questions)){
  const q=bank.find(q=>q.id===id);
  assert.ok(q,id);
  assert.equal(q.answers.length,x.final_playable_answers);
  assert.equal(x.original_answers+x.new_playable_answers,x.final_playable_answers);
  assert.equal(x.approved_source_associations,x.existing_form_matches+x.same_name_same_franchise_duplicates+x.demonstrably_ineligible+x.new_playable_answers);
  assert.equal(digest(q.answers.slice(0,x.original_answers)),originals[id]);
  assert.equal(q.answers.filter(a=>a.rarity===100).length,1,id);
  const owners=new Map();
  for(const a of q.answers)for(const form of [a.name,...a.aliases||[]]){
   const key=core.normalize(form);
   assert.ok(key,id+': '+form);
   assert.ok(!owners.has(key)||owners.get(key)===a.name,id+': '+form);
   owners.set(key,a.name);
  }
 }
 assert.equal(report.questions['timed-v4-wide-ascent-25-ships-vehicles'].demonstrably_ineligible,2);
 const vehicles=bank.find(q=>q.id==='timed-v4-wide-ascent-25-ships-vehicles');
 assert.ok(!vehicles.answers.some(a=>['Adaleigh','Skuttlebutt'].includes(a.name)));
});

test('browser and server resolve December 5 additions at the same rarity and points',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','questions.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,filename),'utf8'),context,{filename});
 const browserBank=vm.runInContext('POWER_LEVEL_QUESTIONS',context);
 const browserCore=context.globalThis.PowerLevelCore;
 assert.deepEqual(Array.from(context.globalThis.PowerLevelRun.select(browserBank,'2026-12-05')),Object.keys(report.questions));
 for(const [id,x] of Object.entries(report.questions)){
  const server=bank.find(q=>q.id===id),browser=browserBank.find(q=>q.id===id);
  assert.equal(browser.answers.length,server.answers.length);
  const positions=[x.original_answers,Math.floor((x.original_answers+x.final_playable_answers)/2),x.final_playable_answers-1];
  for(const i of positions){
   const answer=server.answers[i],browserAnswer=browser.answers[i];
   assert.equal(browserAnswer.name,answer.name);
   assert.equal(browserAnswer.rarity,answer.rarity);
   for(const [engine,q] of [[core,server],[browserCore,browser]]){
    const accepted=engine.validate(q,answer.name).answer;
    assert.equal(accepted?.name,answer.name);
    assert.equal(engine.points(accepted),core.points(answer));
   }
  }
 }
});

test('the Ascent API accepts canonicalized December 5 answers and awards engine points',async()=>{
 const day='2026-12-05',ids=run.select(bank,day);
 const context={module:{exports:{}},console,Date:class extends Date{static now(){return +new Date('2026-12-05T17:00:00Z');}},
  require(name){
   name=name.replace(/\.js$/,'');
   if(name==='./_db')return {db:{execute:async statement=>String(statement.sql||'').startsWith('SELECT')?{rows:[]}:{rowsAffected:1}},ensureAscent:async()=>{},cors:()=>{}};
   if(name==='./_guest')return {guest:()=> 'dec05-test-player'};
   if(name==='../power-level/core')return core;
   if(name==='../power-level/run')return run;
   if(name==='../power-level/questions')return bank;
   throw Error('Unexpected API dependency '+name);
  }};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../api/ascent.js'),'utf8'),context);
 const handler=context.module.exports;
 for(let i=0;i<ids.length;i++){
  const q=bank.find(q=>q.id===ids[i]),a=q.answers[report.questions[q.id].original_answers];
  const alias=(a.aliases||[])[0]||a.name,accepted=core.validate(q,alias).answer;
  assert.equal(accepted?.name,a.name);
  const answers=ids.map((_,j)=>j===i?accepted.name:null);
  const res={code:0,setHeader(){},status(code){this.code=code;return this;},json(value){this.value=value;return this;}};
  await handler({method:'POST',body:{date:day,answers}},res);
  assert.equal(res.code,200,q.id);
  assert.equal(res.value.score,core.points(a),q.id);
 }
});
