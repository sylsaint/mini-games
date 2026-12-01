import {test} from 'node:test';
import assert from 'node:assert/strict';
import {worlds,names} from './tide-worlds/levels.js';
import {action,start} from './tide-worlds/engine.js';
import {picture} from './tide-worlds/world-art.js';
import {solutions} from './tide-worlds/solutions.fixture.js';

test('seven distinct worlds, 28 reachable illustrated puzzles, no premature wins',()=>{
 assert.equal(new Set(worlds.map(w=>w.id)).size,7);
 assert.equal(worlds.flatMap(w=>w.pages).length,28);
 assert.ok(worlds.every(w=>w.pages.length===4));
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

test('paired gears cannot turn before contact and spin opposite after contact',()=>{
 const p=worlds.find(w=>w.id==='clock').pages[2], s=start(p);
 const tryDriver={kind:'tap',i:0,x:128,y:128};
 assert.equal(action(p,s,tryDriver).changed,false);
 const setup=solutions.clock[2].slice(0,2).reduce((state,e)=>action(p,state,e).state,s);
 const moved=action(p,setup,tryDriver);
 assert.equal(moved.state.phase.driver,1);
 assert.equal(moved.state.phase.pinion,3);
 assert.equal(moved.state.solved,false);
 assert.equal(action(p,moved.state,solutions.clock[2].at(-1)).state.solved,true);
});

test('the new four-frame sonar chain needs a deliberate pulse; a bad bend cannot emit',()=>{
 const p=worlds.find(w=>w.id==='deep').pages[2];
 const commands=solutions.deep[2];
 const invalid=commands.slice(0,-2).reduce((state,e)=>action(p,state,e).state,start(p));
 const bad=action(p,invalid,commands.at(-1));
 assert.equal(bad.changed,false);
 assert.ok(invalid.tiles.includes('pulseSource'));
 const connected=action(p,invalid,commands.at(-2)).state;
 assert.equal(connected.solved,false);
 assert.equal(action(p,connected,commands.at(-1)).state.solved,true);
});
