'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),S=require('../traits/importer/store'),D=require('../team-data');
function validatedReviews(){
 const store=require('../verification/store');if(!fs.existsSync(store.file))return [];
 const model=require('../verification/model'),view=model.view(store.read(),store.deps);
 // The established review ledger approves facts/question eligibility, but its
 // schema has no authenticated publication-rights decision. Fail closed rather
 // than treating extra JSON flags, AI confidence or source access as permission.
 return view.records.map(r=>({id:r.id,claim:r.claim,evidence:r.evidence,status:r.status,eligibility:r.eligibility,reviewHistory:r.history,publicationEligible:false,publicationHoldReason:'Existing factual review is not publication-rights authorization; complete the established release review separately.'}));
}
function execute(action,input={},options={}){
 const allowed=['knowledge','stage','build','output','scope','format'];if(Object.keys(options).some(k=>!allowed.includes(k)))throw Error('Unknown universal query option');
 const knowledge=S.privateFile(options.knowledge||process.env.ASCENT_KNOWLEDGE_DATABASE||path.join(D.directory(),'knowledge.sqlite')),fallback=path.resolve(__dirname,'../private/phase6/rdf-stage/staging.sqlite'),stage=options.stage?S.privateFile(options.stage):fs.existsSync(fallback)?fallback:null;
 const packet={action,input,options:{...options,knowledge,stage,output:options.output?S.privateFile(options.output):undefined},validatedReviews:validatedReviews()};
 const result=cp.spawnSync(process.env.ASCENT_PYTHON||(process.platform==='win32'?'python':'python3'),['-B',path.join(__dirname,'worker.py')],{input:JSON.stringify(packet),encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf-8:strict'},maxBuffer:128*1024*1024});if(result.error)throw result.error;let output;try{output=JSON.parse(result.stdout);}catch{throw Error(result.stderr.trim()||'Invalid query worker response');}if(result.status){const error=new Error(output.error||result.stderr.trim());error.details=output;throw error;}return output;
}
module.exports={execute,query:(spec,options)=>execute('query',spec,options),translate:(text,options)=>execute('translate',{text},options),inventory:(options)=>execute('inventory',{},options),exportQuery:(spec,output,options)=>execute('export',spec,{...options,output}),batch:(specs,options)=>execute('batch',specs,options)};
