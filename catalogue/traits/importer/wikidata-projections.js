'use strict';
// Additional queryable views of explicit character statements, never genre/prop inference.
// Stable value IDs are intentional: labels alone cannot authorize these projections.
const powers={
 Q2069787:['ability.element','fire'],Q2649737:['ability.element','ice'],
 Q3143749:['ability.element','water'],Q1879366:['ability.element','electricity'],
 Q2825626:['ability.element','wind'],Q170612:['ability.effect','telepathy'],
 Q11032077:['ability.effect','teleportation'],Q4386945:['ability.effect','superhuman_strength'],
 Q18386464:['ability.effect','healing']
};
const classifications={
 Q3050815:['identity.species','elf'],Q89048962:['identity.species','half_elf'],
 Q22074477:['identity.species','cyborg'],Q30061299:['identity.species','ghost'],
 Q100891938:['identity.species','catlike_humanoid'],Q30170627:['identity.creature','dragon'],
 Q22074483:['identity.synthetic','android']
};
function projections(property,target){
 const rule=(property==='P2563'?powers:property==='P31'?classifications:null)?.[target?.id];
 if(rule)return [rule];
 // P520 explicitly denotes armament; generic P2283 uses does not prove a weapon.
 if(property==='P520'){
  const name=target?.labels?.en?.value||target?.labels?.mul?.value||target?.labels?.ja?.value;
  if(name?.trim())return [['equipment.weapon',name.toLowerCase()]];
 }
 return [];
}
module.exports={projections};
