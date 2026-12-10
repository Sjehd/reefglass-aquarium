'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {Reef}=require('../Aquarium/tank.js');

test('two fresh reefs do not share tank state',()=>{
  const a=Reef.fresh(),b=Reef.fresh();

  // The containers and resident objects must be independent.
  assert.notEqual(a.fish,b.fish);
  assert.notEqual(a.inverts,b.inverts);
  const residentsA=[...a.fish,...a.inverts];
  const residentsB=[...b.fish,...b.inverts];
  assert.equal(new Set([...residentsA,...residentsB]).size,residentsA.length+residentsB.length,
    'no fish or invertebrate object may be shared between reefs');

  // Remember the second tank's values before touching the first.
  const fishB=b.fish.map(f=>({...f}));
  const invertsB=b.inverts.map(f=>({...f}));

  // Edit every resident in the first reef, then remove a fish and add an invert.
  for(const [index,fish] of a.fish.entries())fish.born=99999+index;
  for(const [index,invert] of a.inverts.entries())invert.born=99999+index;
  assert.equal(Reef.remove(a,'blue-tang'),true);
  assert.equal(Reef.add(a,'tuxedo-urchin'),true);
  assert.equal(a.fish.length,5);
  assert.equal(a.inverts.length,4);

  // The second tank keeps its own arrays and resident values.
  assert.equal(b.fish.length,6);
  assert.equal(b.inverts.length,3);
  assert.deepEqual(b.fish,fishB);
  assert.deepEqual(b.inverts,invertsB);
});
