'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');

const css=fs.readFileSync(path.join(__dirname,'..','Aquarium','style.css'),'utf8');

test('active press rule is limited to enabled buttons',()=>{
  // Every rule whose selector mentions button:active must also require :enabled,
  // so disabled buttons do not shift down when clicked.
  const selectors=[...css.matchAll(/([^{}]*)\{[^{}]*\}/g)]
    .map(match=>match[1].trim())
    .filter(selector=>/button:active/.test(selector));
  assert.ok(selectors.length>0,'Missing button:active rule');
  const unscoped=selectors.filter(selector=>!/button:active:enabled\b/.test(selector));
  assert.deepEqual(unscoped,[],'unscoped press rule(s) would move disabled buttons');
});
