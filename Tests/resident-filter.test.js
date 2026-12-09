'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {residentTypeSet}=require('../Aquarium/search.js');

test('resident filter includes fish and invertebrates across both fish life stages',()=>{
  const residents=residentTypeSet(
    [{type:'blue-tang',stage:'young'},{type:'blue-tang',stage:'mature'},{type:'chromis',stage:'young'}],
    [{type:'haddons-carpet'}]
  );
  assert.deepEqual([...residents].sort(),['blue-tang','chromis','haddons-carpet']);
});

test('resident filter keeps a species until its last individual is removed',()=>{
  const fish=[{type:'blue-tang'},{type:'blue-tang'}];
  const inverts=[{type:'haddons-carpet'}];
  assert.equal(residentTypeSet(fish,inverts).has('blue-tang'),true);
  assert.equal(residentTypeSet(fish.slice(1),inverts).has('blue-tang'),true);
  assert.equal(residentTypeSet([],inverts).has('blue-tang'),false);
  assert.equal(residentTypeSet([],[]).has('haddons-carpet'),false);
});

test('resident filter handles empty and missing inputs safely',()=>{
  assert.deepEqual([...residentTypeSet()],[]);
  assert.deepEqual([...residentTypeSet([{},{type:'chromis'}],[])],['chromis']);
});
