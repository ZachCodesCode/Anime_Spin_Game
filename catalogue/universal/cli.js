'use strict';
const fs=require('node:fs'),U=require('./index');
function main(args=process.argv.slice(2)){
 const action=args.shift()||'help',options={},input={};const names=new Set(['knowledge','stage','build','output','scope','query','text','limit','offset','format']);
 for(let i=0;i<args.length;i+=2){const name=args[i].replace(/^--/,'');if(!args[i].startsWith('--')||!names.has(name)||args[i+1]===undefined)throw Error('Unknown or missing query option');if(['query','text','limit','offset'].includes(name))input[name]=args[i+1];else options[name]=args[i+1];}
 if(action==='help')return {commands:['query --text "characters who use guns and have white hair"','query --query PRIVATE_QUERY.json','inventory --scope power --output PRIVATE.csv','associations --scope power --output PRIVATE.csv','audit --output PRIVATE_DIRECTORY','export --query PRIVATE_QUERY.json --output PRIVATE.csv [--format csv|json]','batch --query PRIVATE_QUERIES.json'],note:'All output is private. Missing facts are not explicit negatives; staged/source trust is not verification.'};
 let spec=input.query?JSON.parse(fs.readFileSync(input.query,'utf8')):input.text?{text:input.text}:{};
 if(input.limit!==undefined)spec.limit=Number(input.limit);if(input.offset!==undefined)spec.offset=Number(input.offset);
 return U.execute(action,spec,options);
}
if(require.main===module){try{console.log(JSON.stringify(main(),null,2));}catch(error){console.error(JSON.stringify(error.details||{error:error.message}));process.exitCode=1;}}
module.exports={main};
