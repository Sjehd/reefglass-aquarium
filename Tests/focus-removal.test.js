'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {handleRemoveClick}=require('../Aquarium/focus.js');
function fixture({focused=true,keyboard=true,removed=true,disabled=false}={}) {
  const calls=[],button={isConnected:!removed,disabled},target={focus:options=>calls.push(options)};
  const result=handleRemoveClick(button,focused?button:{},keyboard,target,()=>{});
  return {calls,result};
}
test('keyboard removal of a focused button restores focus when it is removed',()=>{
  const {calls,result}=fixture(); assert.equal(result,true); assert.deepEqual(calls,[{preventScroll:true}]);
});
test('keyboard removal restores focus when the connected Remove button becomes disabled',()=>{
  const {calls,result}=fixture({removed:false,disabled:true}); assert.equal(result,true); assert.deepEqual(calls,[{preventScroll:true}]);
});
test('focus stays on a connected and usable button when other residents remain',()=>{
  const {calls,result}=fixture({removed:false}); assert.equal(result,false); assert.deepEqual(calls,[]);
});
test('pointer activation and an unfocused button do not steal focus',()=>{
  assert.equal(fixture({keyboard:false}).result,false); assert.equal(fixture({focused:false}).result,false);
});
test('browser loads both required scripts in the correct order',()=>{
  const html=fs.readFileSync(path.join(__dirname,'..','Aquarium','index.html'),'utf8');
  const focusIndex=html.indexOf('src="focus.js"'),appIndex=html.indexOf('src="app.js"');
  assert.notEqual(focusIndex,-1,'focus.js must be present'); assert.notEqual(appIndex,-1,'app.js must be present');
  assert.ok(focusIndex<appIndex,'focus.js must load before app.js');
  const app=fs.readFileSync(path.join(__dirname,'..','Aquarium','app.js'),'utf8');
  assert.match(app,/ReefFocus\.handleRemoveClick\(button,document\.activeElement,e\.detail===0,\$\('show-residents'\),\(\)=>change\(type,false\)\)/);
});
