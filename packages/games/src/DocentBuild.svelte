<script>
  import Button from '@yoyo/ui/button';
  import { workshopBuilds } from './docent/make.js';
  let { index } = $props();
  let model=$derived(workshopBuilds[index]);
  let selected=$state(-1);
  let fitted=$state([]);
  let message=$state('');
  let poured=$state(false);
  function place(i){
    if(fitted.includes(i))return;
    if(selected<0){message='先选一件工件，再放到图上。';return;}
    if(selected!==i){message='这两条线索还不匹配。看看这个位置要解决什么问题，再换一个部件。';return;}
    fitted=[...fitted,i];selected=-1;message=model.parts[i].what+'。';
  }
  function clear(){selected=-1;fitted=[];message='';poured=false;}
</script>

{#if model}
  <section class="make" aria-label={model.name}>
    <p class="kicker">动手工作台</p>
    <h3>{model.name}</h3>
    <p>{model.intro}</p>
    <div class="diagram">
      <svg viewBox="0 0 300 170" width="300" height="170" aria-hidden="true">
        <defs><pattern id="makeGrid" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M0 15V0h15" fill="none" stroke="#8d7c61" opacity=".16"/></pattern></defs>
        <rect x="0" y="0" width="300" height="170" rx="16" fill="#ebe5d6"/>
        <rect x="0" y="0" width="300" height="170" rx="16" fill="url(#makeGrid)"/>
        <g fill="#c4ae85" stroke="#765f46" stroke-width="2.5" stroke-linejoin="round">
        {#if index===0}
          <path d="M44 70q46 18 81-12l5-32h40l5 32q41 29 83 12-10 37-56 62-50 24-102 0Q56 112 44 70Z" fill="#bd7f4f"/>
          {#if fitted.includes(1)}<path d="M87 79q-7-41 18-41 23 3 18 25m54 0q-5-22 18-25 25 0 18 41M103 49q47-35 98 1" fill="none" stroke="#3d3e2c" stroke-width="5"/>{/if}
          {#if fitted.includes(2)}<path d="m104 90 48 44 47-44m-73-9 44 40m-19-46 39 31m-38-20-29 30m46-36-39 47m66-44-46 53" opacity=".75" fill="none"/>{/if}
          {#if fitted.includes(0)}<path d="M126 27h48v19q-24 14-48 0Z" fill="#d6ab75"/>{/if}
        {:else if index===1}
          <path d="M91 51l59-25 59 25v86l-59 15-59-15Z" fill="#728b76"/>
          <path d="M150 152V75m-58-24 58 24 59-24m-117 33 58 18 59-18m-117 28 58 17 59-17" fill="none"/>
          {#if fitted.includes(1)}<ellipse cx="150" cy="51" rx="27" ry="14" fill="#243d36"/>{/if}
          {#if fitted.includes(2)}<path d="M181 74q22 1 15 22-17 0-15-22Zm-1 29h22m-18 6h13" fill="none" stroke="#e8cb76"/>{/if}
        {:else if index===2}
          <path d="M64 36q11 74 38 97l35 8h30l30-8q30-24 39-97" fill="none" stroke="#cbb68c" stroke-width="10"/>
          {#if fitted.includes(0)}<path d="M64 37q12 75 38 96l35 8h30l30-8q28-25 40-96" fill="none" stroke="#997f56" stroke-width="13"/>{/if}
          {#if fitted.includes(1)}<path d="M100 36h100q-8 59-35 78h-30q-27-18-35-78Z" fill="#e1be85"/>{/if}
          {#if fitted.includes(2)}<path d="M221 12v36l-12 23" fill="none" stroke="#a74b2c" stroke-width="7"/>{/if}
        {:else if index===3}
          <path d="M18 47h264v72H18Z" fill="#6d877a"/>
          <path d="M108 85h26m-8-7 8 7-8 7m42-7h25m-8-7 8 7-8 7" fill="none" stroke="#efe2b9" stroke-width="3"/>
          <rect x="35" y="60" width="49" height="48" rx="8"/><rect x="125" y="60" width="49" height="48" rx="8"/><rect x="215" y="60" width="49" height="48" rx="8"/>
        {:else if index===4}
          <path d="M31 77l22-17 2-18 12 16 14-5 15-19 3 19 22-14q43-18 88-8 24 3 39 18 22 24 3 53l-13 9-5 29h-18l-3-24-25 7-6 17h-19l-3-18-30-3-10 20H99l-2-40-29-7-18-1Z" fill="#648373"/>
          {#if fitted.includes(0)}<ellipse cx="183" cy="36" rx="43" ry="11" fill="#b6a172"/>{/if}
          {#if fitted.includes(1)}<ellipse cx="176" cy="90" rx="53" ry="24" fill="#b0c5a9"/>{/if}
          {#if fitted.includes(2)}<path d="M110 85 70 71 39 74" fill="none" stroke="#af985c" stroke-width="6"/>{/if}
          {#if poured}<path d="M175 28v60L70 72 34 76v44" fill="none" stroke="#146c96" stroke-width="4" stroke-dasharray="5 3"/>{/if}
        {:else if index===6}
          <path d="M91 131q-1-58 26-81 27-15 29 12l15-1 21-40h27l3 55 23 55Z" fill="#a3a9a4"/>
          {#if fitted.includes(0)}<ellipse cx="110" cy="62" rx="12" ry="14" fill="#eee4cb"/>{/if}
          {#if fitted.includes(1)}<path d="M179 21h34v12h-34Z" fill="#ca9d5d"/>{/if}
          {#if fitted.includes(2)}<path d="M156 110q29 1 40-12l-6-14 11 6 10 2-12 11-7 16m-29-12-7 13" fill="none" stroke="#7d5729" stroke-width="3"/>{/if}
        {:else if index===8}
          <path d="M48 110Q40 38 107 27l43 15 46-15q64 8 58 83l-22 17H68Z" fill="#d9b960"/>
          <path d="M150 24v113M63 104q83 15 173 0m-154-20q66 14 135 0m-131-35q65 14 130 0" fill="none" stroke="#aa8040"/>
          <circle cx="98" cy="51" r="14" fill="#a83644"/><circle cx="96" cy="102" r="14" fill="#335b95"/>
          {#if fitted.includes(0)}<circle cx="200" cy="51" r="14" fill="#a83644"/>{/if}
          {#if fitted.includes(1)}<circle cx="204" cy="102" r="14" fill="#335b95"/>{/if}
          {#if fitted.includes(2)}<path d="M56 129h193" stroke="#b78735" stroke-width="7"/>{/if}
        {:else}
          <path d="M98 36h103l-9 19q37 15 38 46 1 27-45 40l16 9H98l16-9q-44-13-44-40 0-30 38-46Z" fill={fitted.includes(1)?'#173563':'#8d97a3'}/>
          {#if fitted.includes(0)}<path d="M102 54 80 27l-3 18-14-14 4 23 23 20Zm96 0 22-27 3 18 14-14-4 23-23 20Z" fill="#fff5de"/>{/if}
          {#if fitted.includes(2)}<rect x="211" y="110" width="66" height="35" rx="7" fill="#e7ce8d"/>{/if}
        {/if}
        </g>
      </svg>
      {#each model.slots as s,i}
        <button type="button" class:placed={fitted.includes(i)} style:left={s.x+'%'} style:top={s.y+'%'} aria-label={'放到'+s.name} onclick={()=>place(i)} disabled={fitted.includes(i)}>{fitted.includes(i)?model.parts[i].mark:i+1}</button>
      {/each}
    </div>
    <div class="tray" role="group" aria-label="部件盒">
      {#each model.sequence as i}
        <Button variant="outline" disabled={fitted.includes(i)} aria-pressed={selected===i} onclick={()=>{selected=i;message='';}}>{model.parts[i].name}</Button>
      {/each}
    </div>
    <ol>{#each model.slots as s}<li><strong>{s.name}：</strong>{s.where}</li>{/each}</ol>
    {#if message}<p class="result" role="status">{message}</p>{/if}
    {#if fitted.length===model.slots.length}
      {#if index===4}<Button onclick={()=>{poured=true;message=model.result;}}>模拟倒液</Button>
      {:else}<p class="result"><strong>拼对了。</strong> {model.result}</p>{/if}
    {/if}
    <div class="tray"><Button variant="outline" onclick={clear}>重置这个工作台</Button></div>
  </section>
{/if}

<style>
  .make {padding:.85rem;border-radius:1rem;background:#f8eddc;border:1px solid #dbc8ac;margin:1rem 0;min-width:0;}
  .kicker {font-size:.875rem;font-weight:800;color:#775434;margin:.15rem 0;}
  h3 {margin:.35rem 0;font-size:1.13rem;}
  p {margin:.45rem 0;}
  .diagram {position:relative;width:min(100%,23rem);margin:.85rem auto;}
  svg {display:block;width:100%;height:auto;}
  .diagram button {cursor:pointer;position:absolute;transform:translate(-50%,-50%);height:44px;width:44px;border:2px solid #fff;border-radius:50%;font:inherit;font-weight:800;color:white;background:#325044;touch-action:manipulation;}
  .diagram button:focus-visible {outline:3px solid #783e29;}
  .diagram button.placed {background:#506d4d;}
  .tray {display:flex;flex-wrap:wrap;gap:.4rem;margin:.65rem 0;}
  .tray :global(.yoyo-button) {padding:.45rem .64rem;}
  .tray :global([aria-pressed="true"]) {background:#dbead8;border-color:#35634e;color:#173a2a;}
  ol {padding-left:1.25rem;margin:.55rem 0;color:#5b4430;font-size:.93rem;}
  .result {padding:.65rem .75rem;border-radius:.75rem;background:#e6eee3;}
</style>
