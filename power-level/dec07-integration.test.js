'use strict';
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

const ascentIds=['tsundere','catchphrases','kyoani','invisibility','food-names','voice-actors','silent'].map(x=>'timed-v4-wide-ascent-27-'+x);
const descentIds=['yandere','sweet-tooth','alchemists','trigger','shops','japan-cities','copy-powers'].map(x=>'timed-v4-descent-18-'+x);
const ascentCounts=[392,117,180,90,100,5951,156];
const descentCounts=[83,112,27,58,23,33,25];
const originalDescentCounts=[17,25,20,16,23,31,25];

test('December 7 schedule, approved counts and Descent Top Answers',()=>{
 assert.deepEqual(R.select(ascent,'2026-12-07'),ascentIds);
 assert.deepEqual(D.select([...ascent,...descent],'2026-12-07'),descentIds);
 for(const [index,id] of ascentIds.entries())assert.equal(ascent.find(q=>q.id===id)?.answers.length,ascentCounts[index],id);
 for(const [index,id] of descentIds.entries()){
  const q=descent.find(q=>q.id===id);
  assert(q,id);
  assert.equal(q.answers.length,descentCounts[index],id);
  assert.equal(q.answers.length-originalDescentCounts[index],[66,87,7,42,0,2,0][index],id);
  assert.deepEqual(D.bank([q])[0].answers.filter(a=>a.rarity===100).map(a=>a.name),[q.top],id);
 }
 const newScores=descentIds.flatMap((id,index)=>descent.find(q=>q.id===id).answers.slice(originalDescentCounts[index]).map(a=>a.rarity));
 assert.deepEqual(Object.fromEntries([10,30,60,85].map(score=>[score,newScores.filter(value=>value===score).length])),{10:3,30:35,60:88,85:78});
 for(const [id,name,rarity] of [
  [descentIds[0],'Mikasa Ackerman',30],
  [descentIds[1],'Chelsea',10],
  [descentIds[1],'Mephisto Pheles',10],
  [descentIds[3],'Little Witch Academia (TV)',10],
  [descentIds[3],'Bureau of Proto Society',60],
 ])assert.equal(descent.find(q=>q.id===id).answers.find(a=>a.name===name)?.rarity,rarity,id+': '+name);
});

test('December 7 Descent forms resolve uniquely with matching browser and server scores',()=>{
 const context=vm.createContext({globalThis:{}});
 for(const filename of ['core.js','run.js','descent-assignments.js','descent.js','questions.js','descent-questions.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,filename),'utf8'),context,{filename});
 const browser=context.globalThis.PowerLevelDescentQuestions;
 for(const id of descentIds){
  const q=descent.find(q=>q.id===id),bq=browser.find(q=>q.id===id);
  const serverPlayable=D.bank([q])[0],browserPlayable=context.globalThis.PowerLevelDescent.bank([bq])[0];
  const owners=new Map();
  for(const answer of q.answers){
   assert(Number.isFinite(answer.rarity)&&answer.rarity>=0&&answer.rarity<=100,id+': '+answer.name);
   for(const form of [answer.name,...(answer.aliases||[])]){
    const key=C.normalize(form);
    assert(key,id+': empty form');
    assert(!owners.has(key)||owners.get(key)===answer.name,id+': collision '+form);
    owners.set(key,answer.name);
    const server=C.validate(serverPlayable,form),client=context.globalThis.PowerLevelCore.validate(browserPlayable,form);
    assert.equal(server.answer?.name,answer.name,id+': server '+form);
    assert.equal(client.answer?.name,answer.name,id+': browser '+form);
    assert.equal(C.points(server.answer),context.globalThis.PowerLevelCore.points(client.answer),id+': points '+form);
   }
  }
 }
});
