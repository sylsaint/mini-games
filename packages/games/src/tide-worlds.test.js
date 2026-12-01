import {test} from 'node:test';
import assert from 'node:assert/strict';
import {worlds,names} from './tide-worlds/levels.js';
import {action,start} from './tide-worlds/engine.js';
import {picture} from './tide-worlds/world-art.js';
import {solutions} from './tide-worlds/solutions.fixture.js';

test('seven distinct worlds, sixteen reachable illustrated puzzles, no premature wins',()=>{
 assert.equal(new Set(worlds.map(w=>w.id)).size,7);
 assert.equal(worlds.flatMap(w=>w.pages).length,16);
 for(const w of worlds)for(const [i,page] of w.pages.entries()){
  const commands=solutions[w.id][i];
  for(const id of [...page.tiles,...Object.values(page.peels),...Object.values(page.actions).map(a=>a.to)].filter(Boolean)){
   assert.ok(names[id],id);assert.match(picture(id),/<svg/);assert.ok(picture(id).length>180,id);
  }
  let state=start(page);
  for(const [step,e] of commands.entries()){
   const prior=JSON.stringify(state),result=action(page,state,e);
   assert.equal(JSON.stringify(state),prior);
   assert.ok(result.changed,w.id+':'+page.id+':'+step);
   assert.equal(result.state.solved,step===commands.length-1,w.id+':'+page.id+':'+step);
   state=result.state;
  }
 }
});
test('a wrongly rotated shadow and prematurely aligned moon cannot be lost',()=>{
 const p=worlds[4].pages[0],s=action(p,start(p),{kind:'move',i:0,j:1}).state;
 const wrong=action(p,s,{kind:'move',i:1,j:3});
 assert.equal(wrong.changed,false);assert.equal(wrong.state.tiles[1],'cutBird');
 assert.match(wrong.message,/轮廓/);
 const moon=worlds[0].pages[3];
 const half=solutions.tide[3].slice(0,3).reduce((state,e)=>action(moon,state,e).state,start(moon));
 const result=action(moon,half,{kind:'move',i:0,j:2});
 assert.equal(result.changed,false);assert.equal(result.state.tiles[0],'moon');
 assert.match(result.message,/空间/);
});
