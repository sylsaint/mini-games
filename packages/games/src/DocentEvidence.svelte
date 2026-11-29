<script>
  import Button from '@yoyo/ui/button';
  import { evidenceMatches } from './docent/research.js';
  let { challenge, onComplete } = $props();
  let claim = $state(-1);
  let picked = $state([]);
  let checked = $state(false);
  const rightClaim = $derived(claim===challenge.right);
  const rightEvidence = $derived(evidenceMatches(picked,challenge.picks));
  const success = $derived(checked&&rightClaim&&rightEvidence);
  function choose(n){claim=n;checked=false;}
  function toggle(n){if(picked.includes(n))picked=picked.filter(i=>i!==n);else if(picked.length<2)picked=[...picked,n];checked=false;}
</script>

<div>
  <p class="stage">策展任务 · 做一张经得起追问的展签</p>
  <h2>{challenge.question}</h2>
  <fieldset>
    <legend>先选一条你想公开讲的结论</legend>
    <div class="cards">
      {#each challenge.options as line,i}
        <Button variant="outline" class="evidence-option" disabled={success} aria-pressed={claim===i} onclick={()=>choose(i)}>{line}</Button>
      {/each}
    </div>
  </fieldset>
  <fieldset>
    <legend>再挑两条最能支持它的证据（{picked.length} / 2）</legend>
    <div class="cards">
      {#each challenge.evidence as line,i}
        <Button variant="outline" class="evidence-option" disabled={success||picked.length===2&&!picked.includes(i)} aria-pressed={picked.includes(i)} onclick={()=>toggle(i)}>{line}</Button>
      {/each}
    </div>
  </fieldset>
  {#if checked}
    <div class="feedback" class:pass={success} role="status">
      <strong>{success?'展签可以上墙了！':rightClaim?'结论对了，证据还没配完整。':rightEvidence?'你找到了关键资料，再核对结论有没有说过头。':'这条展签和证据还接不上。'}</strong>
      {#if success}<p>{challenge.explain}</p><p><strong>讲到这里要留一个问号：</strong>{challenge.limit}</p>
      {:else}<p>把展签拆成两部分。问自己：哪份材料直接回答了它，而不是只碰巧也是真的？改选时可以先取消一条证据。</p>{/if}
    </div>
  {/if}
  <div class="actions">
    {#if success}<Button onclick={onComplete}>解锁 30 秒讲解卡</Button>
    {:else}<Button disabled={claim<0||picked.length!==2} onclick={()=>checked=true}>审核我的展签</Button>{/if}
  </div>
</div>

<style>
  .stage {margin:0 0 .45rem;color:#785230;font-weight:750;font-size:.875rem;}
  h2 {margin:.4rem 0 1rem;font-size:1.35rem;line-height:1.3;}
  legend {font-weight:750;padding:0;margin-bottom:.45rem;}
  fieldset {border:0;margin:0 0 .9rem;padding:0;min-width:0;}
  .cards {display:grid;gap:.45rem;}
  .cards :global(.evidence-option) {text-align:left;justify-content:flex-start;padding:.55rem .75rem;}
  .cards :global(.evidence-option[aria-pressed="true"]) {background:#dfeedd;border-color:#35634e;color:#194333;}
  .cards :global(.evidence-option[aria-pressed="true"]:disabled) {opacity:1;}
  .feedback {background:#f8eddc;color:#63411d;border-radius:.75rem;padding:.7rem .8rem;margin:.65rem 0;}
  .feedback.pass {background:#e2eee0;color:#244b36;}
  p {margin:.35rem 0;}
  .actions {margin-top:.9rem;}
</style>
