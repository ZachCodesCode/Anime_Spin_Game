const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const C=require('./core'),R=require('./run'),D=require('./descent');
const ascent=require('./questions'),descent=require('./descent-questions');
const day='2026-11-28';
const aIds=['scar','ice','music','animal-companion','royalty','vampires','illusions'].map(x=>'timed-v4-wide-ascent-18-'+x);
const dIds=['hats','martial-arts','fantasy-world','medical-professionals','superhuman-strength','time-travel','robots-androids'].map(x=>'timed-v4-descent-9-'+x);

test('November 28 selections retain their seven-question order and unique answer forms',()=>{
 assert.deepEqual(R.select(ascent,day),aIds);
 assert.deepEqual(D.select([...ascent,...descent],day),dIds);
 for(const id of [...aIds,...dIds]){
  const q=[...ascent,...descent].find(q=>q.id===id),forms=new Map();
  assert(q&&q.answers.length>0,id);
  for(const a of q.answers){
   assert(Number.isInteger(a.rarity)&&a.rarity>=0&&a.rarity<=100,id+': '+a.name);
   for(const form of [a.name,...a.aliases||[]]){
    const key=C.normalize(form);
    assert(!forms.has(key),id+': '+form+' duplicates '+forms.get(key));
    forms.set(key,a.name);
    assert.equal(C.validate(q,form).answer?.name,a.name,id+': '+form);
   }
  }
  if(q.wide)assert.equal(q.answers.filter(a=>a.rarity===100).length,1,id);
  if(q.descent)assert.equal(q.answers.filter(a=>a.name===q.top).length,1,id);
 }
});

test('new November 28 entries are accepted by both browser and Node banks',()=>{
 const context=vm.createContext({});
 for(const name of ['core','questions','run','descent-questions','descent-assignments','descent'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,name+'.js'),'utf8'),context,{filename:name+'.js'});
 const examples=[
  [aIds[0],'Najenda'],[aIds[1],'Cirno'],[aIds[2],'Sound of the Sky'],[aIds[3],'Makoto Kowata'],
  [aIds[4],'Zanoba Shirone'],[aIds[5],'Carnival Phantasm'],[aIds[6],'Camie Utsushimi'],
  [dIds[0],'Elaina'],[dIds[1],'Domon Kasshu'],[dIds[2],'Gate'],[dIds[3],'Shouko Ieiri'],
  [dIds[4],'Seras Victoria'],[dIds[5],'IRODUKU: The World in Colors'],[dIds[6],'Melfina']
 ];
 for(const [id,name] of examples){
  const q=[...ascent,...descent].find(q=>q.id===id),server=C.validate(q,name).answer;
  assert(server,id+': '+name);
  const browser=vm.runInContext(`PowerLevelCore.validate([...POWER_LEVEL_QUESTIONS,...PowerLevelDescentQuestions].find(q=>q.id===${JSON.stringify(id)}),${JSON.stringify(name)})`,context);
  assert.equal(browser.answer?.name,server.name,id+': '+name);
 }
});
