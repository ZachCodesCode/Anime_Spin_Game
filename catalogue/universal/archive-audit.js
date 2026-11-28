'use strict';
// Streaming inventory only: reuse N3, never extract archive paths or admit source claims.
const fs=require('node:fs'),crypto=require('node:crypto'),{StreamParser}=require('n3'),{Writable}=require('node:stream'),{pipeline}=require('node:stream/promises');
async function audit(input,output){
 const fd=fs.openSync(output,'wx',0o600),predicates={},types={},characterPredicates={},characters=new Set();let triples=0,fragments=0;
 try{await pipeline(input,new StreamParser({format:'text/turtle',blankNodePrefix:'audit_'}),new Writable({objectMode:true,write(q,enc,next){
  triples++;predicates[q.predicate.value]=(predicates[q.predicate.value]||0)+1;
  if(q.predicate.value==='http://www.w3.org/1999/02/22-rdf-syntax-ns#type'){types[q.object.value]=(types[q.object.value]||0)+1;if(/(?:\/|#)Character$/.test(q.object.value))characters.add(q.subject.value);}
  const character=characters.has(q.subject.value)||/\/(?:character|characters)\//i.test(q.subject.value);
  const powerPredicate=/(?:\/|#)(?:power|ability|abilities|superpower|weapon|skill|technique|transformation|trait|characterTag)$/i.test(q.predicate.value);
  if(character){characterPredicates[q.predicate.value]=(characterPredicates[q.predicate.value]||0)+1;}
  if(character||powerPredicate){let value=q.object.value,kind=q.object.termType;if(kind==='Literal'&&value.length>500){value='sha256:'+crypto.createHash('sha256').update(value).digest('hex');kind='WithheldLongLiteral';}fs.writeSync(fd,JSON.stringify({subject:q.subject.value,predicate:q.predicate.value,object:value,kind,language:q.object.language||'',datatype:q.object.datatype?.value||'',characterSpecific:character,ordinal:triples,rights:'held-per-graph',verified:false,publicationEligible:false})+'\n');fragments++;}
  next();
 }}));return {triples,predicates,types,characterPredicates,explicitCharacterSubjects:characters.size,fragments,permission:'held-per-graph',admitted:0};}
 finally{fs.closeSync(fd);}
}
if(require.main===module)audit(process.stdin,process.argv[2]).then(x=>process.stdout.write(JSON.stringify(x))).catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={audit};
