import {test,expect} from '@playwright/test';
import {worlds} from '../../packages/games/src/tide-worlds/levels.js';
import {solutions} from '../../packages/games/src/tide-worlds/solutions.fixture.js';
const path='/games/tide-post/';

for(const w of worlds){
 test('folded atlas plays both the art and the ending: '+w.id,async({page})=>{
  test.setTimeout(45_000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(path);
  await expect(page.locator('[data-ready="true"]')).toBeVisible();
  await page.locator('[data-world="'+w.id+'"]').click();
  const bySlot=i=>page.locator('[data-slot="'+i+'"]');
  const mode=page.getByRole('button',{name:/点选移动/});
  async function setMode(on){
   if((await mode.getAttribute('aria-pressed'))!==String(on))await mode.click();
  }
  for(const [index,p] of w.pages.entries()){
   await expect(page.getByRole('heading',{name:p.title})).toBeVisible();
   for(const e of solutions[w.id][index]){
    if(e.kind==='tap'){
     await setMode(false);
     const piece=bySlot(e.i).locator('.piece');
     const box=await piece.boundingBox();
     await piece.click({position:{x:e.x*box.width/256,y:e.y*box.height/256}});
    }else{
     await setMode(true);
     await bySlot(e.i).locator('.piece').click();
     await bySlot(e.j).locator('button').first().click();
    }
   }
   await expect(page.getByRole('status').last()).toHaveText('已解开 '+p.title);
   await page.getByRole('button',{name:index===w.pages.length-1?'收下印记，回到画集':'翻下一页'}).click();
  }
  await page.reload();
  await expect(page.locator('[data-world="'+w.id+'"]')).toContainText('已读完');
  await expect(page.getByLabel('已集齐 1 枚世界印记')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(errors).toEqual([]);
 });
}
test('portal preserves the public path and migrates original chapter progress',async({page,request})=>{
 await page.addInitScript(()=>localStorage.setItem('tide-post-original-v1','{"unlocked":2}'));
 await page.goto('/');
 await page.getByRole('link',{name:/折页之间/}).click();
 await expect(page).toHaveURL(/\/games\/tide-post\/(?:index\.html)?$/);
 await expect(page.getByRole('heading',{name:'折页之间'})).toBeVisible();
 await expect(page.locator('[data-world]')).toHaveCount(7);
 await expect(page.locator('[data-world="tide"]')).toContainText('续读 2/4');
 await page.locator('[data-world="tide"]').click();
 await expect(page.getByRole('heading',{name:'让溪水拐弯'})).toBeVisible();
 expect((await request.get('/games/tide-post/offline.html')).ok()).toBe(true);
});

test('sound is opt-in and the actual playing score follows the selected scene',async({page})=>{
 await page.addInitScript(()=>{
  const Native=window.AudioContext||window.webkitAudioContext;
  window.foldedContexts=[];
  if(!Native)return;
  window.AudioContext=function(){
   const a=new Native();const original=a.createOscillator.bind(a);
   const record={a,notes:0};window.foldedContexts.push(record);
   a.createOscillator=()=>{record.notes++;return original();};
   return a;
  };
 });
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.goto(path);
 await expect(page.locator('[data-ready="true"]')).toBeVisible();
 await page.locator('[data-world="tide"]').click();
 await expect(page.getByRole('button',{name:'声音关'})).toBeVisible();
 expect(await page.evaluate(()=>window.foldedContexts.length)).toBe(0);
 await page.getByRole('button',{name:'声音关'}).click();
 await expect(page.locator('[data-score="tide"]')).toContainText('吉姆诺佩第');
 await expect.poll(()=>page.evaluate(()=>window.foldedContexts[0]?.notes??0)).toBeGreaterThan(0);
 await page.getByRole('button',{name:/回到画集/}).click();
 await page.locator('[data-world="clock"]').click();
 await expect(page.locator('[data-score="clock"]')).toContainText('BWV 846');
 await expect.poll(()=>page.evaluate(()=>window.foldedContexts[0]?.notes??0)).toBeGreaterThan(2);
 await page.getByRole('button',{name:'声音开'}).click();
 await expect(page.locator('[data-score]')).toHaveCount(0);
 const stopped=await page.evaluate(()=>window.foldedContexts[0].notes);
 await page.waitForTimeout(450);
 expect(await page.evaluate(()=>window.foldedContexts[0].notes)).toBe(stopped);
 expect(errors).toEqual([]);
});

test('an existing two-chapter save continues into the new third chapter without hiding replay',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('yoyo-folded-worlds-v1','{"garden":["rain","moth"]}'));
 await page.goto(path);
 await expect(page.locator('[data-ready="true"]')).toBeVisible();
 await expect(page.locator('[data-world="garden"]')).toContainText('续读 2/4');
 await page.locator('[data-world="garden"]').click();
 await expect(page.getByRole('heading',{name:'引水到根'})).toBeVisible();
 await expect(page.getByRole('button',{name:/第 4 关/})).toBeDisabled();
 await page.getByRole('button',{name:/第 1 关/}).click();
 await expect(page.getByRole('heading',{name:'一场倒着放的雨'})).toBeVisible();
 await page.getByRole('button',{name:/第 3 关/}).click();
 await expect(page.getByRole('heading',{name:'引水到根'})).toBeVisible();
 await expect(page.getByRole('button',{name:/第 2 关/})).toBeEnabled();
});
