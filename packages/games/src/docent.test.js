import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {artifacts, finale} from './docent/bank.js';
import {research, evidenceMatches} from './docent/research.js';
import {workshopBuilds, guardParts, paintCodes} from './docent/make.js';
import {detailPhotos} from './docent/media.js';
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
  assert.deepEqual(recover({stamps:[2,2,-1,10,'1',9],solved:[7,0,0,3]}),{stamps:[2,9],solved:[0,3],research:[]});
});

test('all ten case files contain two valid pieces of evidence, tested limits and workshop content', () => {
  assert.equal(research.length, artifacts.length);
  for(const item of research){
    assert.ok(item.origin&&item.person&&item.historical&&item.story);
    assert.equal(item.process.length,3);
    assert.equal(item.results.length,2);
    assert.ok(item.case.explain&&item.case.limit);
    const pair=item.case.picks;
    assert.equal(pair.length,2);
    assert.ok(pair.every(i=>item.case.evidence[i]));
    assert.ok(item.case.options[item.case.right]);
    assert.ok(evidenceMatches([...pair].reverse(),pair));
    assert.ok(!evidenceMatches([pair[0],pair[0]],pair));
  }
  assert.ok(!evidenceMatches([0],[0,1]));
  assert.deepEqual(recover({research:[0,0,1,10,null]}).research,[0,1]);
});
test('open-license images have named source, license and compact WebP assets', () => {
  const photos=Object.values(detailPhotos).flat();
  assert.equal(photos.length,7);
  for(const {key,url,author,licenseUrl} of photos) {
    assert.match(url,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.match(licenseUrl,/^https:\/\/creativecommons\.org\//);
    assert.ok(author);
    const bytes=readFileSync(new URL('./docent/details/'+key+'.webp',import.meta.url));
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
    assert.ok(bytes.length<300_000);
  }
});

test('all ten artifacts have distinct hands-on tasks; pieces and color targets are complete',()=>{
  const built=Object.keys(workshopBuilds).map(Number);
  assert.deepEqual([...built,5,7].sort((a,b)=>a-b),artifacts.map((_,i)=>i));
  for(const w of Object.values(workshopBuilds)){
    assert.equal(w.slots.length,w.parts.length);
    assert.deepEqual([...w.sequence].sort(),w.parts.map((_,i)=>i));
    assert.equal(new Set(w.slots.map(x=>x.name)).size,w.slots.length);
    assert.ok(w.result&&w.intro);
  }
  assert.equal(guardParts.length,6);
  assert.equal(new Set(guardParts.map(x=>x.key)).size,6);
  assert.ok(guardParts.every(x=>x.colors.every(color=>/^#[0-9a-f]{6}$/.test(paintCodes[color]))));
});
