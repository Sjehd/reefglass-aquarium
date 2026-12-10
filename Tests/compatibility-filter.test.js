'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {species,invertebrates}=require('../Aquarium/tank.js');
const {matchesRating}=require('../Aquarium/search.js');

test('Unrated selects catalog entries already labeled Unrated, without treating them as reef-safe',()=>{
  assert.equal(matchesRating(species['green-mandarin'],'Unrated'),true);
  assert.equal(matchesRating(species['blue-tang'],'Unrated'),false);
  assert.equal(matchesRating(species.flame,'Unrated'),false);
  assert.equal(matchesRating(species['blue-tang'],'Yes'),true);
  assert.equal(matchesRating(species.flame,'With Caution'),true);
  assert.equal(matchesRating(species['green-mandarin'],'Yes'),false);
});

test('the Unrated predicate also applies to invertebrates and All still includes every rating',()=>{
  assert.equal(matchesRating(invertebrates.condy,'Unrated'),true);
  assert.equal(matchesRating(invertebrates['porcelain-crab'],'Unrated'),false);
  assert.equal(matchesRating(invertebrates['maxima-clam'],'Yes'),true);
  assert.equal(matchesRating(invertebrates.condy,''),true);
});

test('the browser dropdown exposes Unrated and the collection filter uses the shared predicate',()=>{
  const html=fs.readFileSync(path.join(__dirname,'..','Aquarium','index.html'),'utf8');
  const app=fs.readFileSync(path.join(__dirname,'..','Aquarium','app.js'),'utf8');
  assert.match(html,/<option value="Unrated">Unrated<\/option>/);
  assert.match(app,/matchesRating\(animal,\$\('reef-rating'\)\.value\)/);
});
