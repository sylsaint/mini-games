import { test, expect } from '@playwright/test';
const route = '/games/museum-docent/';
const press = async (loc,touch) => touch ? loc.tap() : loc.click();
const button = (page,name) => page.getByRole('button',{name,exact:true});
const go = async (page,n,isMobile) => {
  await page.goto(route);
  await press(page.locator('.stop').nth(n),isMobile);
  await press(button(page,'跳过热身'),isMobile);
};

test('opens from lobby and requires evidence for a research stamp; previous stamps survive',async({page,isMobile},info)=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{if(!localStorage.getItem('yoyo-museum-docent-v1'))localStorage.setItem('yoyo-museum-docent-v1',JSON.stringify({stamps:[2],solved:[]}));});
  await page.goto('/');
  await press(page.getByRole('link',{name:/小小博物馆讲解员/}),isMobile);
  await expect(page).toHaveURL(new RegExp(route+'(?:index[.]html)?$'));
  await expect(page.getByTestId('stamp-count')).toHaveText('1 / 10 枚讲解章');
  await expect(page.getByTestId('research-count')).toHaveText('0 / 10 枚研究章');
  await press(button(page,'从第一件文物开始'),isMobile);
  await expect(page.getByRole('heading',{name:'船形彩陶壶',exact:true})).toBeFocused();
  await press(button(page,'线索 A'),isMobile);
  await expect(button(page,'进入研究工作台')).toBeDisabled();
  await press(button(page,'线索 B'),isMobile);
  await press(button(page,'进入研究工作台'),isMobile);
  await expect(page.getByText(/同一遗址还发现了/)).toBeVisible();
  await page.getByText('打开高清资料图',{exact:true}).click();
  await expect.poll(()=>page.locator('.detail img').evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
  await press(button(page,'追踪文物行程'),isMobile);
  await press(button(page,'这次借展'),isMobile);
  await expect(page.getByRole('status')).toContainText('再想想');
  for(const name of ['长期收藏','这次借展','出土、发现或烧造'])await press(button(page,name),isMobile);
  await expect(button(page,'再整理一次')).toBeVisible();
  await press(button(page,'开始策展挑战'),isMobile);
  const e=page.locator('.evidence-option');
  await press(e.nth(0),isMobile);
  await press(e.nth(3),isMobile);
  await press(e.nth(4),isMobile);
  await press(button(page,'审核我的展签'),isMobile);
  await expect(page.getByRole('status')).toContainText('证据还没配完整');
  await expect(button(page,'解锁 30 秒讲解卡')).toHaveCount(0);
  await press(e.nth(4),isMobile);await press(e.nth(5),isMobile);
  await press(button(page,'审核我的展签'),isMobile);
  await expect(page.getByRole('status')).toContainText('留一个问号');
  await page.screenshot({path:info.outputPath('museum-evidence.png'),fullPage:true});
  await press(button(page,'解锁 30 秒讲解卡'),isMobile);
  await expect(page.getByRole('heading',{name:'30 秒，我来讲'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.reload();
  await expect(page.getByTestId('stamp-count')).toHaveText('2 / 10 枚讲解章');
  await expect(page.getByTestId('research-count')).toHaveText('1 / 10 枚研究章');
  expect(errors).toEqual([]);
});

test('ceramic drainage model and limits, engraving task and pigment evidence can be explored',async({page,isMobile},info)=>{
  test.setTimeout(70_000);
  await go(page,7,isMobile);
  await press(button(page,'做工艺实验'),isMobile);
  await press(button(page,'翻到盆底'),isMobile);
  for (const n of [1,2,3,4,5]) await expect(button(page,'堵住第 '+n+' 个孔')).toBeVisible();
  await press(button(page,'堵住第 1 个孔'),isMobile);
  await press(button(page,'模拟浇水'),isMobile);
  await expect(page.getByRole('status')).toContainText('4 个出口');
  for (const n of [2,3,4,5]) await press(button(page,'堵住第 '+n+' 个孔'),isMobile);
  await press(button(page,'模拟浇水'),isMobile);
  await expect(page.getByRole('status')).toContainText('没有排水出口');
  await expect(page.getByText(/国博这件的在线藏品说明未写孔数/)).toBeVisible();
  await page.screenshot({path:info.outputPath('museum-pot-workshop.png'),fullPage:true});
  await go(page,2,isMobile);
  await press(button(page,'做工艺实验'),isMobile);
  await press(button(page,'我想研究怎样铸出大鼎'),isMobile);
  await expect(page.getByRole('status')).toContainText('不必先看它有没有字');
  await go(page,5,isMobile);
  await press(button(page,'做工艺实验'),isMobile);
  await press(button(page,'送检：红色一定是朱砂吗？'),isMobile);
  await expect(page.getByRole('status')).toContainText('不是这对石刻的颜料化验结果');
});

test('all ten exhibit photos load; seven mixed finale challenges are playable',async({page,isMobile})=>{
  test.setTimeout(70_000);
  await page.goto(route);
  await expect(page.locator('.stop')).toHaveCount(10);
  for(let i=0;i<10;i++){
    await press(page.locator('.stop').nth(i),isMobile);
    await expect.poll(()=>page.locator('.picture img').evaluate(i=>i.complete && i.naturalWidth>0)).toBe(true);
    await press(button(page,'返回文物展厅'),isMobile);
  }
  await press(button(page,'去做跨展柜挑战'),isMobile);
  for(const [i,picks] of [[1],[0],[1],[2],[1,0,2],[0],[2]].entries()){
    for(const pick of picks)await press(page.locator('.option').nth(pick),isMobile);
    await press(button(page,'核对线索'),isMobile);
    await press(button(page,i===6?'查看结业卡':'下一道挑战'),isMobile);
  }
  await expect(page.getByRole('heading',{name:'跨展柜挑战完成'})).toBeVisible();
  await expect(page.getByText(/完成 7 \/ 7 道/)).toBeVisible();
});

test('reassembles and colors the stone warrior; the vessel and crown have their own designs',async({page,isMobile},info)=>{
  test.setTimeout(70_000);
  await go(page,5,isMobile);
  await press(button(page,'做工艺实验'),isMobile);
  const assemble=button(page,'拼好了，开始上色');
  await expect(assemble).toBeDisabled();
  await press(button(page,'长剑'),isMobile);
  await press(button(page,'装到头部'),isMobile);
  await expect(page.getByRole('status')).toContainText('还没对上');
  const guard=[['凤鸟饰','头颈上方'],['头盔','头部'],['铠甲和裙甲','肩胸与腿部'],['长剑','双手下方'],['靴子','腿下、动物上方'],['卧牛','脚下底座']];
  for(const [name, place] of guard){
    await press(button(page,name),isMobile);
    await press(button(page,'装到'+place),isMobile);
  }
  await press(assemble,isMobile);
  await press(button(page,'铠甲和裙甲'),isMobile);
  await press(button(page,'试涂土红'),isMobile);
  await expect(page.getByTestId('paint-armor').locator('path').first()).toHaveAttribute('fill','#ad503e');
  await expect(page.getByRole('status')).toContainText('不是检测结果');
  await page.screenshot({path:info.outputPath('museum-warrior-paint.png'),fullPage:true});
  await go(page,4,isMobile);
  await press(button(page,'做工艺实验'),isMobile);
  for(const [name, place] of [['带盖加液口','背部'],['中空肚子','腹部'],['细管「流」','嘴的右侧']]){
    await press(button(page,name),isMobile);await press(button(page,'放到'+place),isMobile);
  }
  await press(button(page,'模拟倒液'),isMobile);
  await expect(page.getByRole('status')).toContainText('背口 → 空腹');
  await go(page,8,isMobile);
  await press(button(page,'做工艺实验'),isMobile);
  for(const [name,place] of [['红色示意宝石','右侧上排'],['蓝色示意宝石','右侧下排'],['固定金簪','冠与头发的连接处']]){
    await press(button(page,name),isMobile);await press(button(page,'放到'+place),isMobile);
  }
  await expect(page.getByText(/对称是视觉安排/)).toBeVisible();
});
