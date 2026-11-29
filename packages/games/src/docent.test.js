import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {artifacts, finale} from './docent/bank.js';
import {blank, recover, same} from './docent/engine.js';

test('ten sourced artifacts have usable photo clues, tasks and oral cards', () => {
  assert.equal(artifacts.length, 10);
  assert.equal(new Set(artifacts.map(a=>a.name)).size,10);
  assert.equal(new Set(artifacts.map(a=>a.gallery)).size,4);
  artifacts.forEach((a,i)=>{
    assert.match(a.url,/^https:\/\/www\.chnmuseum\.cn\//);
    assert.ok(a.talk && a.evidence && a.place && a.note);
    assert.equal(a.points.length,3);
    assert.ok(a.points[a.point]);
    for(const xy of a.points) assert.ok(xy.every(n=>Number.isFinite(n)&&n>6&&n<=95));
    const bytes=readFileSync(new URL('./docent/photos/'+(i+1)+'.webp',import.meta.url));
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
    assert.ok(bytes.length<60_000);
  });
  for(const q of [...artifacts.map(a=>a.task),...finale]){
    assert.equal(q.options.length,3);
    assert.ok(q.why && q.prompt);
    assert.ok(q.answer.length===1||q.answer.length===q.options.length);
    assert.equal(new Set(q.answer).size,q.answer.length);
    assert.ok(q.answer.every(n=>q.options[n]));
  }
});
test('sort order matters and malformed saved progress cannot award badges',()=>{
  assert.ok(same([1,2,0],[1,2,0]));
  assert.ok(!same([2,1,0],[1,2,0]));
  assert.ok(!same([1,2],[1,2,0]));
  assert.ok(!same(null,[1]));
  assert.deepEqual(recover(null),blank());
  assert.deepEqual(recover({stamps:[2,2,-1,10,'1',9],solved:[5,0,0,3]}),{stamps:[2,9],solved:[0,3]});
});
