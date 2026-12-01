import {test} from 'node:test';
import assert from 'node:assert/strict';
import {worlds} from './tide-worlds/levels.js';
import {soundtrack,effectNames} from './tide-worlds/sound.js';
test('all seven worlds have distinct authored cues and every puzzle has a sound accent',async()=>{
 assert.deepEqual(Object.keys(soundtrack),worlds.map(w=>w.id));
 assert.deepEqual([...effectNames].sort(),worlds.flatMap(w=>w.pages.map(p=>p.id)).sort());
 const signatures=new Set();
 for(const [id,info] of Object.entries(soundtrack)){
  const {notes,length}=(await info.load()).default;
  assert.ok(length>=25&&length<65,id);assert.ok(notes.length>=50,id);
  let prior=-1;
  for(const [at,n,dur,velocity,c] of notes){
   assert.ok(at>=prior&&at<100*length&&n>=24&&n<102&&dur>0&&velocity>0&&velocity<=127&&c>=0&&c<16,id);
   prior=at;
  }
  signatures.add(notes.slice(0,20).map(n=>n[1]).join(','));
  assert.match(info.source,/^https:\/\/www\.mutopiaproject\.org\//);
 }
 assert.equal(signatures.size,7);
});
