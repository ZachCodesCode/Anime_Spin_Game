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

const ascentNames=['waist-length-hair','light-powers','angels','code-geass-characters','gyaru','animal-title','studio-deen'];
const descentNames=['dragon-ball-villains','breathing-styles','akatsuki','digimon','class-3e','hero-title','kaiju'];
const ascentIds=ascentNames.map(name=>'timed-v4-wide-ascent-37-'+name);
const descentIds=descentNames.map(name=>'timed-v4-descent-28-'+name);
const expected=new Map([
 [ascentIds[0],[7584,8530]], [ascentIds[1],[22,174]], [ascentIds[2],[44,387]],
 [ascentIds[3],[59,141]], [ascentIds[4],[11,179]], [ascentIds[5],[34,263]], [ascentIds[6],[24,323]],
 [descentIds[0],[71,80]], [descentIds[1],[15,15]], [descentIds[2],[14,17]],
 [descentIds[3],[140,144]], [descentIds[4],[28,28]], [descentIds[5],[17,76]], [descentIds[6],[9,40]],
]);

test('December 17 keeps the approved seven question schedule in each mode',()=>{
 assert.deepEqual(R.select(ascent,'2026-12-17'),[ascentIds[0],ascentIds[1],ascentIds[5],ascentIds[2],ascentIds[3],ascentIds[6],ascentIds[4]]);
 assert.deepEqual(D.select([...ascent,...descent],'2026-12-17'),descentIds);
});

test('December 17 expansion has unique answer forms and matching browser and server scores',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,filename),'utf8'),context,{filename});
 const browserAscent=vm.runInContext('POWER_LEVEL_QUESTIONS',context);
 const browserDescent=context.globalThis.PowerLevelDescentQuestions;
 for(const [id,[originalCount,finalCount]] of expected){
  const question=[...ascent,...descent].find(q=>q.id===id);
  const browser=[...browserAscent,...browserDescent].find(q=>q.id===id);
  assert.equal(question.answers.length,finalCount,id);
  assert.equal(browser.answers.length,finalCount,id);
  const seen=new Set();
  for(const answer of question.answers){
   assert(Number.isInteger(answer.rarity)&&answer.rarity>=0&&answer.rarity<=100,id+': '+answer.name);
   for(const form of [answer.name,...(answer.aliases||[])]){
    const key=C.normalize(form);
    assert(key,id+': empty answer form');
    assert(!seen.has(key),id+': duplicate form '+form);
    seen.add(key);
   }
  }
  const serverPlayable=question.descent?D.bank([question])[0]:question;
  const browserPlayable=question.descent?context.globalThis.PowerLevelDescent.bank([browser])[0]:browser;
  for(const answer of question.answers.slice(originalCount)){
   for(const form of [answer.name,...(answer.aliases||[])]){
    const server=C.validate(serverPlayable,form);
    const client=context.globalThis.PowerLevelCore.validate(browserPlayable,form);
    assert.equal(server.status,'valid',id+': '+form);
    assert.equal(client.status,'valid',id+': '+form);
    assert.equal(server.answer.name,answer.name,id+': '+form);
    assert.equal(client.answer.name,answer.name,id+': '+form);
    assert.equal(C.points(server.answer),context.globalThis.PowerLevelCore.points(client.answer),id+': '+form);
   }
  }
  if(question.descent)assert.equal(serverPlayable.answers.find(a=>a.name===question.top).rarity,100,id);
  else assert.equal(question.answers.filter(a=>a.rarity===100).length,1,id);
 }
});
