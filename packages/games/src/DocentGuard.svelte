<script>
  import Button from '@yoyo/ui/button';
  import { guardParts, paintCodes } from './docent/make.js';
  let selected=$state(-1);
  let fitted=$state([]);
  let phase=$state('assemble');
  let part=$state(2);
  let paint=$state({});
  let message=$state('');
  const base=['#c49557','#a58b69','#9d8062','#bdb6a3','#866c59','#a58862'];
  const ink=i=>paintCodes[paint[i]]??base[i];
  function place(i){
    if(fitted.includes(i))return;
    if(selected<0){message='先从下面的工件盒选一件装备。';return;}
    if(selected!==i){message='还没对上：想一想这个位置在保护身体，还是在托住武士？';return;}
    fitted=[...fitted,i];selected=-1;message=guardParts[i].tip;
  }
  function reset(){selected=-1;fitted=[];phase='assemble';paint={};message='';}
  function draw(i,color){paint={...paint,[i]:color};message=guardParts[i].name+'已试涂'+color+'。这是你的配色，不是检测结果。';}
</script>

<section class="guard" aria-labelledby="guard-assembly">
  <p class="eyebrow">复原工作台</p>
  <h3 id="guard-assembly">先拼武士，再给石雕上色</h3>
  <p>给凤鸟、头盔、铠甲、长剑、靴子和卧牛找对位置。以凤鸟、卧牛这一件为灵感绘制，示意图不是文物照片。</p>
  <div class="guard-layout">
    <div class="board">
      <svg viewBox="0 0 260 438" width="260" height="438" aria-hidden="true">
        <defs>
          <linearGradient id="guardStone" x2="1" y2="1"><stop stop-color="#e7d6ba"/><stop offset="1" stop-color="#b69d7c"/></linearGradient>
          <pattern id="guardGrid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0h22" fill="none" stroke="#806d55" opacity=".18"/></pattern>
        </defs>
        <path d="M36 13h188l14 23v361l-16 24H33l-11-18V38Z" fill="url(#guardStone)" stroke="#93795e" stroke-width="3"/>
        <path d="M36 13h188l14 23v361l-16 24H33l-11-18V38Z" fill="url(#guardGrid)"/>
        <path d="M110 112q20-17 41 2l10 39 33 15 15 61-36 17-7 61 14 44-100 1 14-36-2-73-41-7 5-58 47-24Z" fill="#9c8368" opacity=".42"/>
        <path d="M101 146l-36 16-21 60 21 28 33-11 10 46-16 57m68 1-13-42 14-54 38 2 17-27-15-61-40-16" fill="none" stroke="#c3af91" stroke-width="3" stroke-dasharray="5 4"/>
        {#if fitted.includes(0)}
          <g fill={ink(0)} stroke="#493629" stroke-width="2.5" stroke-linejoin="round">
            <path d="M140 110q-4-25-25-43l21-26 9 22 7-16 8 18h20l-11 18-22-6 11 23-9 15Z"/>
            <path d="M128 86q-22-4-29-30-9 28 22 49m35-32 29 8-12 6-17-3" fill="none"/>
            <circle cx="159" cy="75" r="2" fill="#3a2b24"/>
          </g>
        {/if}
        {#if fitted.includes(1)}
          <g stroke="#47362a" stroke-width="2.8" stroke-linejoin="round">
            <path d="M94 137q-6-35 16-48 21-14 43-2 22 15 18 53l-13 13-7-22-45 2-6 20Z" fill={ink(1)}/>
            <path d="M108 116q20-11 46 0l-6 26-18 13-16-11Z" fill="#d4a98b"/>
            <path d="M115 124l7-2m13 0 8 3m-21 12q7 6 14 0" fill="none" stroke-width="1.4"/>
          </g>
        {/if}
        {#if fitted.includes(2)}
          <g data-testid="paint-armor" stroke="#503c2d" stroke-width="2.8" stroke-linejoin="round">
            <path d="M104 144q23 19 49 0l36 11 25 51-23 18-20-22-8 47 9 33-9 49-66 1-12-46 8-35-9-48-18 20-22-19 22-53Z" fill={ink(2)}/>
            <path d="M90 174q12 4 17 29m49-29-11 29m-47 38h61m-69 43h77m-72 15h68m-62 14h60" fill="none" stroke-width="2"/>
            <circle cx="113" cy="183" r="10" fill="#d5ba7c"/><circle cx="146" cy="183" r="10" fill="#d5ba7c"/>
            <path d="M58 215l36-21 36 17 45-17 26 22-18 18-42-9-11 8-25-5-29 8Z" fill="#a66c50"/>
          </g>
        {/if}
        {#if fitted.includes(3)}
          <g fill={ink(3)} stroke="#47362a" stroke-width="2.5" stroke-linejoin="round">
            <path d="M138 201v30h15v6h-11l-6 117-10 18-5-20 5-115h-15v-7h18v-29Z"/>
            <circle cx="134" cy="198" r="5" fill="#d3a85b"/>
          </g>
        {/if}
        {#if fitted.includes(4)}
          <path d="M91 318h21l1 33-14 18H76v-12l16-11Zm57-1h21l-2 31 20 9v12h-33l-8-12Z" fill={ink(4)} stroke="#483729" stroke-width="2.5"/>
        {/if}
        {#if fitted.includes(5)}
          <g fill={ink(5)} stroke="#47362a" stroke-width="2.5">
            <path d="M57 383q15-25 46-20l46 3q17-16 42-5l11 9 7-5 4 9-8 15-20 6-13-5-25 8-80 1q-19-1-10-16Z"/>
            <path d="M194 371q-8-10-4-16m13 15q8-7 7-12m-111 14-9 9 24 7m59-11q-11 2-9 14" fill="none"/>
            <circle cx="194" cy="379" r="2.4" fill="#47362a"/>
          </g>
        {/if}
      </svg>
      {#if phase==='assemble'}
        {#each guardParts as item,i}
          <button type="button" class:filled={fitted.includes(i)} disabled={fitted.includes(i)} style:left={item.x+'%'} style:top={item.y+'%'} aria-label={'装到'+item.place} onclick={()=>place(i)}>{fitted.includes(i)?'✓':i+1}</button>
        {/each}
      {/if}
    </div>
    <div class="instructions">
      {#if phase==='assemble'}
        <p class="eyebrow">已装好 {fitted.length} / {guardParts.length}</p>
        <p>先选部件，再点对应位置。位置提示在工件盒下方。</p>
        <div class="tools" role="group" aria-label="武士工件盒">
          {#each [3,0,5,2,1,4] as i}
            <Button variant="outline" disabled={fitted.includes(i)} aria-pressed={selected===i} onclick={()=>{selected=i;message='';}}>{guardParts[i].name}</Button>
          {/each}
        </div>
        <ol>{#each guardParts as item}<li>{item.place}</li>{/each}</ol>
        <Button disabled={fitted.length!==guardParts.length} onclick={()=>{phase='paint';message='';}}>拼好了，开始上色</Button>
      {:else}
        <p class="eyebrow">上色体验 · 已配 {Object.keys(paint).length} / {guardParts.length} 处</p>
        <p>先选部位，再挑一种颜色。可以多试几种；颜色没有标准答案。</p>
        <div class="tools" role="group" aria-label="选择上色部件">
          {#each guardParts as item,i}
            <Button variant="outline" aria-pressed={part===i} onclick={()=>{part=i;message='';}}>{item.name}</Button>
          {/each}
        </div>
        <div class="tools" role="group" aria-label="示意色卡">
          {#each guardParts[part].colors as color}
            <Button variant="outline" aria-pressed={paint[part]===color} onclick={()=>draw(part,color)}><span class="swatch" style:background={paintCodes[color]} aria-hidden="true"></span>试涂{color}</Button>
          {/each}
        </div>
        <p class="caution">这些是数字色卡，不是颜料化验。本件的真实配方未确认；不能把你选的「土红」写进展签。</p>
      {/if}
      {#if message}<p class="answer" role="status">{message}</p>{/if}
      <Button variant="outline" onclick={reset}>从头复原</Button>
    </div>
  </div>
</section>

<style>
  .guard {margin:1rem 0;background:#f7ecda;border:1px solid #d7c4a4;border-radius:1rem;padding:.9rem;min-width:0;}
  .eyebrow {font-size:.875rem;letter-spacing:.07em;color:#75502a;font-weight:800;margin:.25rem 0;}
  h3 {font-size:1.2rem;margin:.2rem 0 .5rem;}
  p {margin:.55rem 0;}
  .guard-layout {display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1fr);gap:.75rem;margin-top:.85rem;}
  .board {position:relative;width:min(100%,16.5rem);margin:0 auto;align-self:start;}
  .board svg {display:block;width:100%;height:auto;}
  .board button {position:absolute;transform:translate(-50%,-50%);border:2px solid #faf1df;border-radius:50%;width:44px;height:44px;background:#2f4d3b;color:white;font:inherit;font-weight:750;touch-action:manipulation;}
  .board button.filled {background:#345f47;opacity:.78;}
  .board button:focus-visible {outline:3px solid #743f1c;}
  .tools {display:flex;gap:.35rem;flex-wrap:wrap;margin:.6rem 0;}
  .tools :global(.yoyo-button) {padding:.4rem .55rem;}
  .tools :global([aria-pressed="true"]) {background:#dbead8;border-color:#35634e;color:#173a2a;}
  ol {padding-left:1.3rem;font-size:.94rem;color:#624629;margin:.55rem 0 .9rem;}
  .caution {font-size:.93rem;}
  .swatch {width:1rem;height:1rem;border:1px solid #29362e;border-radius:50%;display:inline-block;margin-right:.35rem;}
  .answer {border-radius:.65rem;background:#e9efe4;padding:.55rem .7rem;}
  @media(max-width:980px) {.guard-layout{grid-template-columns:1fr}}
</style>
