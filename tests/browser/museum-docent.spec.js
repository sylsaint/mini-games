import { test, expect } from '@playwright/test';
const route = '/games/museum-docent/';
const press = async (loc,touch) => touch ? loc.tap() : loc.click();

test('opens from the lobby, retries photo evidence and ordering, and persists the stamp', async ({page, isMobile}, info) => {
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await press(page.getByRole('link',{name:/小小博物馆讲解员/}),isMobile);
  await expect(page).toHaveURL(new RegExp(route+'(?:index[.]html)?$'));
  await press(page.getByRole('button',{name:'从第一件文物开始'}),isMobile);
  const heading=page.getByRole('heading',{name:'船形彩陶壶',exact:true});
  await expect(heading).toBeFocused();
  await expect.poll(()=>page.locator('.picture img').evaluate(i=>i.complete && i.naturalWidth>0)).toBe(true);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await press(page.getByRole('button',{name:'线索 A',exact:true}),isMobile);
  await expect(page.getByRole('button',{name:'进入文物挑战'})).toBeDisabled();
  await press(page.getByRole('button',{name:'线索 B',exact:true}),isMobile);
  await expect(page.getByRole('status')).toContainText('小圆孔');
  await page.screenshot({path:info.outputPath('museum-photo-clue.png'),fullPage:true});
  await press(page.getByRole('button',{name:'进入文物挑战'}),isMobile);
  const opts=page.locator('.option');
  for(const i of [0,1,2])await press(opts.nth(i),isMobile);
  await press(page.getByRole('button',{name:'核对线索'}),isMobile);
  await expect(page.getByRole('status')).toContainText('可以再试');
  await press(page.getByRole('button',{name:'清空选择'}),isMobile);
  for(const i of [1,2,0])await press(opts.nth(i),isMobile);
  await press(page.getByRole('button',{name:'核对线索'}),isMobile);
  await press(page.getByRole('button',{name:'解锁 30 秒讲解卡'}),isMobile);
  await expect(page.getByRole('heading',{name:'30 秒，我来讲'})).toBeVisible();
  await expect(page.getByText(/能穿绳携带/)).toBeVisible();
  await expect(page.getByTestId('stamp-count')).toHaveText('1 / 10 枚讲解章');
  await page.reload();
  await expect(page.getByTestId('stamp-count')).toHaveText('1 / 10 枚讲解章');
  await press(page.getByRole('button',{name:'继续探馆'}),isMobile);
  await expect(page.getByRole('heading',{name:'良渚玉琮'})).toBeVisible();
  expect(errors).toEqual([]);
});

test('all ten exhibit photos load; cross-case challenge works without locking the child out',async({page,isMobile})=>{
  test.setTimeout(70_000);
  await page.goto(route);
  await expect(page.locator('.stop')).toHaveCount(10);
  for(let i=0;i<10;i++){
    await press(page.locator('.stop').nth(i),isMobile);
    await expect.poll(()=>page.locator('.picture img').evaluate(i=>i.complete && i.naturalWidth>0)).toBe(true);
    await press(page.getByRole('button',{name:'返回文物展厅'}),isMobile);
  }
  await press(page.getByRole('button',{name:'去做跨展柜挑战'}),isMobile);
  for(const [i,pick] of [1,0,1,2].entries()){
    await press(page.locator('.option').nth(pick),isMobile);
    await press(page.getByRole('button',{name:'核对线索'}),isMobile);
    await press(page.getByRole('button',{name:i===3?'查看结业卡':'下一道挑战'}),isMobile);
  }
  await expect(page.getByRole('heading',{name:'跨展柜挑战完成'})).toBeVisible();
  await expect(page.getByText(/完成 4 \/ 4 道/)).toBeVisible();
});
