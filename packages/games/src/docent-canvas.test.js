import test from 'node:test';
import assert from 'node:assert/strict';
import {commissions} from './docent-canvas/levels.js';
import {W,H,recover,layout,fitHit,advanceTrace,brushCells,markBrush,brushReady} from './docent-canvas/play.js';
test('all ten missions use playable native canvas coordinates and repeat consistent mechanics',()=>{
  assert.equal(commissions.length,10);
  assert.equal(new Set(commissions.map(x=>x.room)).size,3);
  for(const c of commissions)for(const s of c.steps){
    assert.ok(s.title&&s.goal);
    if(s.type==='trace'){
      assert.ok(s.points.length>=4);
      assert.equal(s.points.length,s.labels.length);
      for(const [x,y] of s.points)assert.ok(x>0&&x<W&&y>0&&y<H);
    }else if(s.type==='assemble'){
      assert.deepEqual(layout(s.parts).map(x=>x.idx).sort((a,b)=>a-b),s.parts.map((_,i)=>i));
      for(const p of s.parts)assert.ok(fitHit(p,[p.x,p.y])&&!fitHit(p,[20,590]));
    }else {assert.equal(brushCells(s.zones).length,36);}
  }
});
test('path cannot be completed by tapping the last point; interpolation connects crossings',()=>{
  const s=commissions[0].steps[0];
  const end=s.points.at(-1);
  assert.equal(advanceTrace(s.points,0,end,end),0);
  let n=0;
  let previous=s.points[0];
  for(const p of s.points){n=advanceTrace(s.points,n,previous,p);previous=p;}
  assert.equal(n,s.points.length);
});
test('brush completion requires coverage across all zones and preserves colors',()=>{
  const s=commissions[5].steps[1],cells=brushCells(s.zones),v={};
  const sweep=z=>[.16,.5,.83].forEach(t=>markBrush(cells,v,[z.x,z.y+z.h*t],[z.x+z.w,z.y+z.h*t],'blue'));
  sweep(s.zones[0]);assert.equal(brushReady(cells,v),false);
  s.zones.slice(1).forEach(sweep);assert.equal(brushReady(cells,v),true);
  assert.equal(Object.values(v)[0],'blue');
});
test('progress ignores stale or malformed ids',()=>{
 assert.deepEqual(recover({cleared:[1,1,10,'3',9,-1],resume:11}),{cleared:[1,9],resume:0});
 assert.deepEqual(recover({cleared:[9],resume:5}),{cleared:[9],resume:5});
});
