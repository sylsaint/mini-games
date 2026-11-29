<script>
  import { onMount } from 'svelte';
  import Button from '@yoyo/ui/button';
  import { connectBench } from './docent-canvas/scene.js';
  import { W,H } from './docent-canvas/play.js';
  import { tones } from './docent-canvas/art.js';
  let { index,step,rubbingUrl,onContinue,label }=$props();
  let canvas=$state();
  let status=$state({count:0,max:0,done:false,message:''});
  let tone=$state(0);
  let bench;
  let unavailable=$state(false);
  let hintOn=$state(false);
  const toneNames=['土红','赭黄','青蓝','苔绿'];
  const kind={trace:'引线路',assemble:'拼部件',brush:'推刷子'};
  onMount(()=>{
    bench=connectBench(canvas,{index,step,rubbingUrl,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,onState:n=>{status=n;}});
    unavailable=!bench;
    return ()=>bench?.destroy();
  });
  function changeTone(i){tone=i;bench?.setColor(i);}
  function toggleHint(){hintOn=!hintOn;bench?.hint();}
  const valueLabel=$derived(label??'继续');
  const percent=$derived(status.done?100:step.type==='brush'?Math.floor(status.count/Math.max(1,status.max)*100):0);
</script>
<div class="bench" data-play-type={step.type} data-count={status.count} data-count-max={status.max} data-done={status.done}>
  <div class="bench-top">
    <div><p class="kind">{kind[step.type]}</p><h2>{step.title}</h2></div>
    <Button variant="outline" class="bench-hint" aria-pressed={hintOn} onclick={toggleHint}>{hintOn?'收起提示':'轮廓提示'}</Button>
  </div>
  <p class="goal">{step.goal}</p>
  {#if step.style==='paint'}
    <div class="colors" role="group" aria-label="数字示意色">
      <span>试色</span>
      {#each toneNames as name,i}<button class="swatch" type="button" style:--swatch={tones[i]} aria-pressed={tone===i} aria-label={'选'+name} onclick={()=>changeTone(i)}></button>{/each}
      <small>{toneNames[tone]} · 配色无对错</small>
    </div>
  {/if}
  {#if unavailable}<p role="alert">这个浏览器没有启用 Canvas，请换一个浏览器再打开游戏。</p>{/if}
  <div class="gameframe">
    <canvas width={W} height={H} bind:this={canvas} aria-label={step.title+'。'+step.goal} data-testid="museum-canvas">
      浏览器需要支持 Canvas 才能进行操作。
    </canvas>
  </div>
  <div class="feedback">
    <p role="status">{status.done?'完成！':status.message||'从作业台提示的位置开始。'}</p>
    {#if step.type==='brush'}
      <span class="meter" aria-label={'已触及 '+percent+'% 的示意刷面'}><i style:width={percent+'%'}></i></span>
    {:else}
      <span>{status.count} / {status.max}</span>
    {/if}
  </div>
  {#if status.done}<Button class="continue" onclick={onContinue}>{valueLabel}</Button>{/if}
  <details class="assist">
    <summary>不方便拖动？使用辅助操作</summary>
    <Button variant="outline" disabled={status.done||unavailable} onclick={()=>bench?.alternate()}>{step.type==='assemble'?'复位一件部件':step.type==='trace'?'连接下一个节点':'刷过下一处区域'}</Button>
  </details>
</div>

<style>
  .bench {min-width:0;max-width:31rem;width:100%;margin:0 auto;--color-primary:#eed6a1;--color-primary-foreground:#21382b;}
  .bench-top {display:flex;justify-content:space-between;align-items:center;gap:.7rem;}
  h2,.kind,.goal,p {margin:0;}
  h2 {font-family:"Songti SC","Noto Serif SC",Georgia,serif;font-size:clamp(1.5rem,5vw,2.15rem);line-height:1.18;font-weight:790;}
  .kind {font-size:.875rem;color:#e5bd7f;margin-bottom:.1rem;font-weight:800;letter-spacing:.09em;}
  .goal {color:#d3ddcb;margin:.5rem 0 .7rem;font-size:1rem;}
  .gameframe {border-radius:1.35rem;overflow:hidden;border:1px solid #8a7652;box-shadow:0 14px 35px #070e0c78;background:#23382c;}
  canvas {display:block;width:100%;height:auto;aspect-ratio:420/605;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;}
  .colors {display:flex;gap:.45rem;align-items:center;flex-wrap:wrap;margin:.55rem 0;color:#efe2bd;}
  .colors small {color:#b9c4ad;}
  .swatch {display:inline-grid;place-items:center;border-radius:50%;width:44px;height:44px;background:var(--swatch);border:2px solid #dfccaa70;cursor:pointer;}
  .swatch[aria-pressed="true"] {border:3px solid #fff1c5;box-shadow:0 0 0 2px #9b6932;}
  .swatch:focus-visible {outline:3px solid #e2ba75;outline-offset:2px;}
  .feedback {display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.4rem;font-size:.93rem;min-height:3.2rem;color:#e7dabc;}
  .feedback p {margin:0;}
  .feedback > span {white-space:nowrap;color:#c9b98f;}
  .meter {width:5.8rem;height:5px;border-radius:6px;background:#756747;display:block;overflow:hidden;}
  .meter i {display:block;height:100%;background:#b1cc87;}
  .assist {color:#aabaaa;margin-top:.5rem;font-size:.9rem;}
  .assist summary {cursor:pointer;min-height:44px;align-content:center;}
  .bench :global(.bench-hint),.assist :global(.yoyo-button.outline) {border-color:#8b8d6d;color:#e9d9ad;flex-shrink:0;}
  .bench :global(.bench-hint:hover),.assist :global(.yoyo-button.outline:hover) {background:#34483a;}
  .bench :global(.continue) {width:100%;font-weight:800;background:#ead39b;color:#24382d;}
  .bench :global(.continue:hover) {background:#f4dda6;}
</style>
