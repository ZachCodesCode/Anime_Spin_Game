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

const ascentIds=['purple-eyes','shut-ins','shonen-sunday','rabbits','adventurers','making-anime-manga-games','haikyu-characters'].map(s=>'timed-v4-wide-ascent-36-'+s);
const descentIds=['espada-arrancar','pro-heroes','revenge','fate-servants','tokyo-revengers-characters','gainax','racket-sports'].map(s=>'timed-v4-descent-27-'+s);
const ids=[...ascentIds,...descentIds];
const counts=[4241,66,52,286,573,34,109,50,67,453,93,84,93,62];

test('December 16 schedules the approved seven questions in each mode',()=>{
 assert.deepEqual(R.select(ascent,'2026-12-16'),ascentIds);
 assert.deepEqual(D.select([...ascent,...descent],'2026-12-16'),descentIds);
});

test('December 16 answers resolve in browser and server with identical scoring and no collisions',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,filename),'utf8'),context,{filename});
 const browserAscent=vm.runInContext('POWER_LEVEL_QUESTIONS',context);
 const browserDescent=context.globalThis.PowerLevelDescentQuestions;
 for(const [index,id] of ids.entries()){
  const q=[...ascent,...descent].find(item=>item.id===id);
  const browser=[...browserAscent,...browserDescent].find(item=>item.id===id);
  assert.equal(q.answers.length,counts[index],id);
  assert.equal(browser.answers.length,counts[index],id);
  const seen=new Set();
  const serverPlayable=q.descent?D.bank([q])[0]:q;
  const browserPlayable=q.descent?context.globalThis.PowerLevelDescent.bank([browser])[0]:browser;
  for(const answer of q.answers){
   assert(Number.isInteger(answer.rarity)&&answer.rarity>=0&&answer.rarity<=100,id+': '+answer.name);
   for(const form of [answer.name,...(answer.aliases||[])]){
    const key=C.normalize(form);
    assert(key,id+': empty answer form');
    assert(!seen.has(key),id+': alias collision on '+form);
    seen.add(key);
    const server=C.validate(serverPlayable,form);
    const client=context.globalThis.PowerLevelCore.validate(browserPlayable,form);
    assert.equal(server.status,'valid',id+': '+form);
    assert.equal(client.status,'valid',id+': '+form);
    assert.equal(server.answer.name,answer.name,id+': '+form);
    assert.equal(client.answer.name,answer.name,id+': '+form);
    assert.equal(C.points(server.answer),context.globalThis.PowerLevelCore.points(client.answer),id+': '+form);
   }
  }
  if(q.descent)assert.equal(D.bank([q])[0].answers.find(a=>a.name===q.top).rarity,100,id);
  else assert.equal(q.answers.filter(a=>a.rarity===100).length,1,id);
 }
});
