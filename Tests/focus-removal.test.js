'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {restoreAfterRemoval}=require('../Aquarium/focus.js');

test('keyboard removal moves focus to the resident filter only when the focused button is removed',()=>{
  const calls=[];
  const target={focus:options=>calls.push(options)};
  const removedButton={isConnected:false};
  assert.equal(restoreAfterRemoval(removedButton,true,true,target),true);
  assert.deepEqual(calls,[{preventScroll:true}]);
});

test('removing one of several residents keeps focus on the still-connected button',()=>{
  const target={focus(){assert.fail('focus must remain on the existing button');}};
  assert.equal(restoreAfterRemoval({isConnected:true},true,true,target),false);
});

test('pointer clicks and removals from an unfocused control do not steal focus',()=>{
  const target={focus(){assert.fail('focus must not move');}};
  assert.equal(restoreAfterRemoval({isConnected:false},true,false,target),false);
  assert.equal(restoreAfterRemoval({isConnected:false},false,true,target),false);
});

test('browser loads the focus helper before the aquarium click handler uses it',()=>{
  const html=fs.readFileSync(path.join(__dirname,'..','Aquarium','index.html'),'utf8');
  const app=fs.readFileSync(path.join(__dirname,'..','Aquarium','app.js'),'utf8');
  assert.ok(html.indexOf('focus.js')<html.indexOf('app.js'));
  assert.match(app,/ReefFocus\.restoreAfterRemoval\(button,wasFocused,e\.detail===0,\$\('show-residents'\)\)/);
});
