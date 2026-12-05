const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const C=require('./core');
const R=require('./run');
const D=require('./descent');
const ascent=require('./questions');
const descent=require('./descent-questions');

const ascentIds=['spies','heterochromia','twelve-episodes','scythes','instruments','ova','scarves'].map(x=>'timed-v4-wide-ascent-26-'+x);
const descentIds=['gloves','twin-tails','adult-cast','shields','merchants','question-mark','tails'].map(x=>'timed-v4-descent-17-'+x);
const counts=[218,451,1924,200,1950,3474,1838,2523,2006,1630,200,1073,87,354];

test('December 6 selects seven approved questions in each mode without changing December 5',()=>{
 assert.deepEqual(R.select(ascent,'2026-12-06'),ascentIds);
 assert.deepEqual(D.select([...ascent,...descent],'2026-12-06'),descentIds);
 assert.deepEqual(R.select(ascent,'2026-12-05'),['size-change','fangs','sci-fi','knives','ships-vehicles','novel-adaptations','pointed-ears'].map(x=>'timed-v4-wide-ascent-25-'+x));
 assert.deepEqual(D.select([...ascent,...descent],'2026-12-05'),['big-eaters','geniuses','seinen','merfolk','kingdoms','magic-schools','split-personality'].map(x=>'timed-v4-descent-16-'+x));
});

test('December 6 answer pools have unique playable forms and required special answers',()=>{
 for(const [i,id] of [...ascentIds,...descentIds].entries()){
  const q=[...ascent,...descent].find(x=>x.id===id);
  assert(q,id);
  assert.equal(q.answers.length,counts[i],id);
  const forms=new Set();
  for(const answer of q.answers){
   assert([10,30,60,85,100].includes(answer.rarity),id+': '+answer.name);
   for(const form of [answer.name,...(answer.aliases||[])]){
    const key=C.normalize(form);
    assert(key,id+': empty playable form');
    assert(!forms.has(key),id+': collision on '+form);
    forms.add(key);
   }
  }
  if(i<7)assert.equal(q.answers.filter(a=>a.rarity===100).length,1,id);
  else{
   assert.equal(q.answers.filter(a=>a.name===q.top).length,1,id);
   assert.deepEqual(D.bank([q])[0].answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top]);
  }
 }
});

test('browser and server accept canonical names and aliases with matching scores',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,filename),'utf8'),context,{filename});
 const browserAscent=vm.runInContext('POWER_LEVEL_QUESTIONS',context);
 const browserDescent=context.globalThis.PowerLevelDescentQuestions;
 for(const id of [...ascentIds,...descentIds]){
  const q=[...ascent,...descent].find(x=>x.id===id);
  const browser=[...browserAscent,...browserDescent].find(x=>x.id===id);
  const serverPlayable=q.descent?D.bank([q])[0]:q;
  const browserPlayable=q.descent?context.globalThis.PowerLevelDescent.bank([browser])[0]:browser;
  for(const rarity of [10,30,60,85,100]){
   const answer=q.answers.find(a=>a.rarity===rarity);
   if(!answer)continue;
   for(const form of [answer.name,...(answer.aliases||[]).slice(0,1)]){
    const server=C.validate(serverPlayable,form);
    const client=context.globalThis.PowerLevelCore.validate(browserPlayable,form);
    assert.equal(server.answer?.name,answer.name,id+': '+form);
    assert.equal(client.answer?.name,answer.name,id+': '+form);
    assert.equal(C.points(server.answer),context.globalThis.PowerLevelCore.points(client.answer),id+': '+form);
   }
  }
 }
});
