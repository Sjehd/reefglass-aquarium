'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {handleRemoveClick}=require('../Aquarium/focus.js');
function fixture({focused=true,keyboard=true,outcome='removed'}={}) {
  const calls=[]; let removeCalls=0;
  const button={isConnected:true,disabled:false};
  const target={focus:options=>{assert.equal(removeCalls,1,'removal must run before focus is restored');calls.push(options);}};
  const remove=()=>{removeCalls++;if(outcome==='removed')button.isConnected=false;if(outcome==='disabled')button.disabled=true;};
  const result=handleRemoveClick(button,focused?button:{},keyboard,target,remove);
  return {calls,result,button,removeCalls};
}
test('keyboard removal of the focused button restores focus after the remove callback runs',()=>{
  const {calls,result,removeCalls}=fixture(); assert.equal(removeCalls,1); assert.equal(result,true); assert.deepEqual(calls,[{preventScroll:true}]);
});
test('keyboard removal restores focus when the connected Remove button becomes disabled',()=>{
  const {calls,result,button}=fixture({outcome:'disabled'}); assert.equal(button.disabled,true); assert.equal(result,true); assert.deepEqual(calls,[{preventScroll:true}]);
});
test('focus stays on a connected and usable button when other residents remain',()=>{
  const {calls,result,button,removeCalls}=fixture({outcome:'unchanged'}); assert.equal(removeCalls,1); assert.equal(result,false); assert.equal(button.isConnected,true); assert.deepEqual(calls,[]);
});
test('pointer activation and an unfocused button do not steal focus',()=>{
  const pointer=fixture({keyboard:false}),unfocused=fixture({focused:false});
  assert.equal(pointer.removeCalls,1); assert.equal(unfocused.removeCalls,1);
  assert.equal(pointer.result,false); assert.equal(unfocused.result,false);
  assert.deepEqual(pointer.calls,[]); assert.deepEqual(unfocused.calls,[]);
});
test('focus restoration runs after a removal callback throws and preserves its error',()=>{
  const calls=[],button={isConnected:true,disabled:false};let removeCalls=0;
  assert.throws(()=>handleRemoveClick(button,button,true,{focus:options=>{assert.equal(removeCalls,1);calls.push(options);}},()=>{removeCalls++;button.disabled=true;throw new Error('redraw failed');}),/redraw failed/);
  assert.deepEqual(calls,[{preventScroll:true}]);
});
test('browser loads both required scripts in the correct order',()=>{
  const html=fs.readFileSync(path.join(__dirname,'..','Aquarium','index.html'),'utf8');
  const focusIndex=html.indexOf('src="focus.js"'),appIndex=html.indexOf('src="app.js"');
  assert.notEqual(focusIndex,-1,'focus.js must be present'); assert.notEqual(appIndex,-1,'app.js must be present');
  assert.ok(focusIndex<appIndex,'focus.js must load before app.js');
  const app=fs.readFileSync(path.join(__dirname,'..','Aquarium','app.js'),'utf8');
  assert.match(app,/ReefFocus\.handleRemoveClick\(button,document\.activeElement,e\.detail===0,\$\('show-residents'\),\(\)=>change\(type,false\)\)/);
});
