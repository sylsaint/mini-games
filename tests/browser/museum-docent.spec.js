import { test, expect } from '@playwright/test';
import { commissions } from '../../packages/games/src/docent-canvas/levels.js';
import { layout,W,H } from '../../packages/games/src/docent-canvas/play.js';
const path='/games/museum-docent/';
const btn=(p,n)=>p.getByRole('button',{name:n,exact:true});
const tap=(n,touch)=>touch?n.tap():n.click();
const cnv=p=>p.getByTestId('museum-canvas');
const bench=p=>p.locator('.bench');

async function drag(page,logical,touch){
  const canvas=cnv(page);
  await canvas.scrollIntoViewIfNeeded();
  const box=await canvas.boundingBox();
  const pts=logical.map(([x,y])=>[box.x+box.width*x/W,box.y+box.height*y/H]);
  if(!touch){
    const [[x,y],...rest]=pts;
    await page.mouse.move(x,y);await page.mouse.down();
    for(const [x1,y1] of rest)await page.mouse.move(x1,y1,{steps:5});
    await page.mouse.up();
  }else{
    // Playwright exposes tap but not cross-engine finger drag, replay touch PointerEvents.
    await canvas.evaluate((el,points)=>{
      points.forEach(([clientX,clientY],i)=>{
        el.dispatchEvent(new PointerEvent(i?'pointermove':'pointerdown',{pointerId:13,pointerType:'touch',isPrimary:true,button:0,buttons:1,bubbles:true,cancelable:true,clientX,clientY}));
      });
      const [clientX,clientY]=points.at(-1);
      el.dispatchEvent(new PointerEvent('pointerup',{pointerId:13,pointerType:'touch',isPrimary:true,button:0,buttons:0,bubbles:true,cancelable:true,clientX,clientY}));
    },pts);
  }
}

async function finishStep(page,step,touch){
  if(step.type==='trace')await drag(page,step.points,touch);
  else if(step.type==='assemble'){
    for(const t of layout(step.parts)){
      const p=step.parts[t.idx];
      await drag(page,[t.at,[p.x,p.y]],touch);
    }
  }else{
    for(const z of step.zones){
      for(const n of [.19,.5,.8]){
        if(await bench(page).getAttribute('data-done')==='true')break;
        await drag(page,[[z.x+3,z.y+z.h*n],[z.x+z.w-3,z.y+z.h*n]],touch);
      }
    }
  }
  await expect(bench(page)).toHaveAttribute('data-done','true');
}

test('enters from the lobby; a real dragged rope is required and archives are unlocked after play',async({page,isMobile},info)=>{
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await tap(page.getByRole('link',{name:/国宝修复局/}),isMobile);
  await expect(page).toHaveURL(new RegExp(path+'(?:index[.]html)?$'));
  await tap(btn(page,'开始夜班'),isMobile);
  const step=commissions[0].steps[0];
  await expect(cnv(page)).toBeVisible();
  await expect(page.getByText('翻开馆藏档案',{exact:false})).toHaveCount(0);
  await drag(page,[step.points.at(-1),step.points.at(-1)],isMobile);
  await expect(bench(page)).toHaveAttribute('data-count','0');
  expect(await cnv(page).evaluate(c=>{const p=c.getContext('2d').getImageData(40,40,1,1).data;return p[3]===255&&p[1]>0;})).toBe(true);
  await page.screenshot({path:info.outputPath('museum-canvas-rope.png'),fullPage:true});
  await finishStep(page,step,isMobile);
  await tap(btn(page,'送回展柜'),isMobile);
  await expect(page.getByTestId('canvas-clear-count')).toHaveText('1 / 10 件归展');
  await expect(page.getByText('中国国家博物馆 · 北京',{exact:true})).toBeVisible();
  await page.getByText('翻开馆藏档案：人物、工艺和高清图',{exact:true}).click();
  await expect(page.getByText(/北首岭遗址的考古人员/)).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.reload();
  await expect(page.getByTestId('canvas-clear-count')).toHaveText('1 / 10 件归展');
  expect(errors).toEqual([]);
});

test('wrong warrior placement rebounds; then drag all six parts and brush with a selected pigment',async({page,isMobile},info)=>{
  test.setTimeout(70_000);
  await page.goto(path);
  await tap(page.locator('.mission').nth(5),isMobile);
  const [assemble,brush]=commissions[5].steps;
  const first=layout(assemble.parts)[0];
  await drag(page,[first.at,[51,66]],isMobile);
  await expect(bench(page)).toHaveAttribute('data-count','0');
  await expect(page.getByRole('status')).toContainText('弹回');
  await finishStep(page,assemble,isMobile);
  await tap(btn(page,'下一道工序'),isMobile);
  await tap(btn(page,'选青蓝'),isMobile);
  await expect(btn(page,'选青蓝')).toHaveAttribute('aria-pressed','true');
  await finishStep(page,brush,isMobile);
  await page.screenshot({path:info.outputPath('museum-canvas-warrior.png'),fullPage:true});
  await tap(btn(page,'送回展柜'),isMobile);
  await expect(page.getByRole('heading',{name:'彩绘浮雕武士石刻'})).toBeVisible();
  await expect(page.getByText(/不等于刻的人就是王处直/)).toBeVisible();
});

test('each of the ten commissions has a playable sequence and a museum archive',async({page,isMobile})=>{
  test.setTimeout(120_000);
  await page.goto(path);
  await expect(page.locator('.mission')).toHaveCount(10);
  for(const [i,commission] of commissions.entries()){
    await tap(page.locator('.mission').nth(i),isMobile);
    for(const [n,step] of commission.steps.entries()){
      await finishStep(page,step,isMobile);
      await tap(btn(page,n===commission.steps.length-1?'送回展柜':'下一道工序'),isMobile);
    }
    await expect.poll(()=>page.locator('.display img').evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
    await expect(page.getByTestId('canvas-clear-count')).toHaveText(i+1+' / 10 件归展');
    await tap(btn(page,'工作清单'),isMobile);
  }
  await expect(page.getByText('已归展',{exact:true})).toHaveCount(10);
});
