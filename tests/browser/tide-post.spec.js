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
