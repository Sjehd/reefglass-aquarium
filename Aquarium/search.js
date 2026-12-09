'use strict';
const normalizeAnimalSearch=text=>text.toLowerCase().normalize('NFD')
  .replace(/(\p{Script=Latin})\p{M}+/gu,'$1')
  .replace(/['’]/g,'').replace(/[-‐‑–—]/g,' ').replace(/\s+/g,' ').trim();
const residentTypeSet=(fish=[],inverts=[])=>new Set(
  [...fish,...inverts].map(animal=>animal.type).filter(Boolean)
);
if(typeof module!=='undefined'){
  module.exports=normalizeAnimalSearch;
  module.exports.residentTypeSet=residentTypeSet;
}
