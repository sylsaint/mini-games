<script>
  import { onMount,tick } from 'svelte';
  import Button from '@yoyo/ui/button';
  import { readLocal,writeLocal } from '@yoyo/storage';
  import MuseumBench from './MuseumBench.svelte';
  import { artifacts,exhibition } from './docent/bank.js';
  import { research } from './docent/research.js';
  import { detailPhotos } from './docent/media.js';
  import { commissions } from './docent-canvas/levels.js';
  import { STORE,blank,recover } from './docent-canvas/play.js';
  const photos=import.meta.glob('./docent/photos/*.webp',{eager:true,query:'?url',import:'default'});
  const details=import.meta.glob('./docent/details/*.webp',{eager:true,query:'?url',import:'default'});
  const wings=[...new Set(commissions.map(c=>c.room))];
  let screen=$state('lobby');
  let index=$state(0);
  let stepIndex=$state(0);
  let progress=$state(blank());
  let previous=$state(0);
  let top=$state();
  let map=$state();
  let ready=$state(false);
  const caseInfo=$derived(commissions[index]);
  const artifact=$derived(artifacts[index]);
  const archive=$derived(research[index]);
  const step=$derived(caseInfo.steps[stepIndex]);
  const updated=$derived(progress.cleared.length);
  const rubbing=details['./docent/details/pan.webp'];
  onMount(()=>{
    progress=recover(readLocal(STORE,blank()).value);
    const old=readLocal('yoyo-museum-docent-v1',{stamps:[]}).value;
    previous=Array.isArray(old?.stamps)?old.stamps.length:0;ready=true;
  });
  async function focus(){await tick();top?.focus();window.scrollTo({top:0,behavior:'instant'});}
  async function choose(){await tick();map?.scrollIntoView({block:'start'});map?.focus({preventScroll:true});}
  function record(n,finished=false){
    progress={cleared:finished&&!progress.cleared.includes(n)?[...progress.cleared,n]:progress.cleared,
      resume:finished?Math.max(0,commissions.findIndex((_,i)=>!progress.cleared.includes(i)&&i!==n)):n};
    writeLocal(STORE,progress);
  }
  function start(n){
    index=n;stepIndex=0;screen='play';record(n);void focus();
  }
  function lobby(){screen='lobby';void focus();}
  function move(){
    if(stepIndex+1<caseInfo.steps.length){stepIndex++;void focus();}
    else{record(index,true);screen='result';void focus();}
  }
  const folioLabel=$derived(ready&&updated===commissions.length?'重看第一件':ready&&updated?'继续修复':'开始夜班');
</script>

<svelte:head>
  <title>国宝修复局 · 熄灯之后</title>
  <meta name="description" content="欢迎接手十项博物馆工作：拖拽复位、疏通液路、拓读铭文、给石刻试色。把国宝送回展柜。"/>
</svelte:head>

<main class="museum">
  <div class="shell">
    <header>
      <a class="back" href="/#games">小游戏大厅</a>
      <span class="seal"><span aria-hidden="true">◆</span> 国宝修复局</span>
      <span class="status" data-testid="canvas-clear-count">{updated} / {commissions.length} 件归展</span>
    </header>
    {#if screen==='lobby'}
      <section class="introduction">
        <div>
          <p class="tag">{updated===commissions.length?"夜班结束 · 十座展柜都亮了":"前海博物馆 · 夜间委托"}</p>
          <h1 tabindex="-1" bind:this={top}>国宝修复局<span>熄灯之后</span></h1>
          <p class="lead">博物馆已经闭馆。十件文物的展陈模型还没准备好。今晚你当值，把器物修好、试一试，再把它们送回展柜。</p>
          <div class="actions"><Button class="sun" onclick={()=>start(progress.resume)}>{folioLabel}</Button><Button variant="outline" class="pale" onclick={choose}>选择委托</Button></div>
          <p class="quiet">手机用手指玩 · 不计时 · 放错可以重来</p>
        </div>
        <div class="poster">
          <img src="/games/museum-docent/cover.svg" alt="" width="640" height="400"/>
          <div><span>今夜工具</span><p>拖拽 · 引线 · 刷描</p></div>
        </div>
      </section>
      <section class="map" aria-labelledby="wing-title">
        <p class="tag">工作清单</p><h2 id="wing-title" tabindex="-1" bind:this={map}>三间展厅，十张委托</h2>
        <p class="quiet">按编号玩会逐步熟悉工具，也可以直接挑你认识的文物。</p>
        <div class="wings">
          {#each wings as wing,i}
            <section class="wing">
              <p class="small">展区 {String(i+1).padStart(2,'0')}</p><h3>{wing}</h3>
              {#each commissions as commission,n}
                {#if wing===commission.room}
                  <button class="mission" type="button" style:--tint={commission.color} onclick={()=>start(n)}>
                    <span class="num">{String(n+1).padStart(2,'0')}</span><span class="mission-body">{commission.title}<small>{artifacts[n].name}</small></span><span class="mark">{progress.cleared.includes(n)?'已归展':'待修复'}</span>
                  </button>
                {/if}
              {/each}
            </section>
          {/each}
        </div>
      </section>
      {#if previous}<p class="quiet">旧版已收集的 {previous} 枚讲解章仍保存在本机，夜班委托单独记进度。</p>{/if}
    {:else if screen==='play'}
      <section class="field">
        <div class="board-hud">
          <div><p class="tag">委托 {String(index+1).padStart(2,'0')} / {commissions.length}</p><h1 tabindex="-1" bind:this={top}>{caseInfo.title}</h1></div>
          <Button class="pale" variant="outline" onclick={lobby}>工作清单</Button>
        </div>
        <p class="mobile-meta">{artifact.name} <span aria-hidden="true">·</span> 工序 {stepIndex+1} / {caseInfo.steps.length}</p>
        <div class="workspace">
          <aside>
            <p class="small">{artifact.era}</p><h2>{artifact.name}</h2>
            <p>{caseInfo.hook}</p>
            <div class="phases" aria-label="工序进度">
              {#each caseInfo.steps as s,i}<span class:current={i===stepIndex} aria-current={i===stepIndex?'step':undefined}>{i===stepIndex?'正在做':i<stepIndex?'已完成':'下一步'} · {s.title}</span>{/each}
            </div>
            <p class="quiet desk-only">操作的是教学模型，不是真文物。要查资料，完成后可以翻展签。</p>
          </aside>
          {#key index+':'+stepIndex}<MuseumBench {index} {step} rubbingUrl={rubbing} label={stepIndex+1<caseInfo.steps.length?'下一道工序':'送回展柜'} onContinue={move}/>{/key}
        </div>
      </section>
    {:else}
      <section class="result">
        <div class="board-hud"><div><p class="tag">委托完成 · 展柜已点亮</p><h1 tabindex="-1" bind:this={top}>{artifact.name}</h1></div><Button class="pale" variant="outline" onclick={lobby}>工作清单</Button></div>
        <div class="display">
          <figure><img src={photos['./docent/photos/'+(index+1)+'.webp']} alt={artifact.alt}/><figcaption>原文物 · 参观资料图</figcaption></figure>
          <div class="ledger">
            <p class="tag">你刚才验证了什么？</p><h2>{caseInfo.title}</h2><p>{caseInfo.outcome}</p>
            <dl><dt>时间</dt><dd>{artifact.era}</dd><dt>来源</dt><dd>{archive.origin}</dd><dt>现藏</dt><dd>中国国家博物馆 · 北京</dd><dt>这次看展</dt><dd>深圳前海博物馆 · 2A–2B 展厅（以馆方展讯为准）</dd></dl>
            <div class="actions">
              {#if index+1<commissions.length}<Button class="sun" onclick={()=>start(index+1)}>下一张委托</Button>{:else}<Button class="sun" onclick={lobby}>{updated===10?'查看完成清单':'回去补齐委托'}</Button>{/if}
              <Button variant="outline" class="pale" onclick={()=>start(index)}>重玩这关</Button>
            </div>
          </div>
        </div>
        <details class="research">
          <summary>翻开馆藏档案：人物、工艺和高清图</summary>
          <p>{archive.story}</p><p><strong>相关人物与文化：</strong>{archive.person}</p>
          <p><strong>先别下结论：</strong>{archive.case.limit}</p>
          <blockquote>{artifact.talk}</blockquote>
          {#if index===5}<p>一件肩立凤鸟、脚踩卧牛；另一件肩卧青龙、脚踏麋鹿。本件的具体颜料配方不能从屏幕辨认，试色不是化验。</p>{/if}
          {#if index===7}<p>五孔取自故宫同类实物，国博本件官方藏品页未列孔数。<a href="https://www.dpm.org.cn/collection/ceramic/226903.html" target="_blank" rel="noreferrer">故宫同类器</a></p>{/if}
          {#if detailPhotos[index]}<div class="photo-shelf">
            {#each detailPhotos[index] as pic}
              <figure><img src={details['./docent/details/'+pic.key+'.webp']} alt={pic.label} loading="lazy"/><figcaption>{pic.label} · {pic.author} · <a href={pic.licenseUrl} target="_blank" rel="noreferrer">{pic.license}</a> · <a href={pic.url} target="_blank" rel="noreferrer">原图</a></figcaption></figure>
            {/each}
          </div>{/if}
          <a href={artifact.url} target="_blank" rel="noreferrer">查中国国家博物馆的藏品资料</a>
        </details>
      </section>
    {/if}
    <footer><a href={exhibition} target="_blank" rel="noreferrer">前海博物馆展讯</a><span>教学模型 · 资料与推测分开 · 进度只存在本机</span></footer>
  </div>
</main>

<style>
  .museum {background:radial-gradient(ellipse at 80% 0%,#374637 0%,#202e26 38%,#18231e 78%);color:#f4e8cb;min-height:100vh;font:16px/1.58 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;}
  .shell {box-sizing:border-box;width:min(1140px,100%);margin:auto;padding:clamp(.95rem,3vw,2.3rem);}
  header {display:flex;align-items:center;justify-content:space-between;gap:.7rem;padding:.65rem 0 1.05rem;border-bottom:1px solid #82764d80;font-size:.94rem;color:#d7cfae;}
  .back,.museum a {color:#ead3a4;text-underline-offset:.22rem;}
  .seal {font-weight:800;letter-spacing:.09em;white-space:nowrap;}
  .seal span {color:#d9ad71;}
  .status {border:1px solid #947b55;padding:.3rem .6rem;border-radius:20px;font-weight:750;white-space:nowrap;}
  h1,h2,h3,p,figure {margin:0;}
  h1,h2,h3 {font-family:"Songti SC","Noto Serif SC",Georgia,serif;font-weight:790;line-height:1.16;}
  h1:focus,h2:focus {outline:none;}
  h1:focus-visible,h2:focus-visible {outline:2px solid #ac8d5b;outline-offset:.18em;border-radius:.1em;}
  h2 {font-size:clamp(1.55rem,3vw,2.1rem);}
  h3 {font-size:1.22rem;}
  .tag {color:#e5bd7f;font-size:.875rem;font-weight:800;letter-spacing:.12em;}
  .quiet,.small {color:#bac9b2;}
  .quiet {font-size:.93rem;}
  .small {font-size:.85rem;font-weight:700;}
  .introduction {display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(1rem,5vw,3.8rem);align-items:center;padding:clamp(2.1rem,7vw,5.35rem) 0 2.7rem;}
  .introduction h1 {font-size:clamp(3.05rem,9.1vw,6.4rem);letter-spacing:-.055em;margin:.45rem 0 1.05rem;}
  h1 span {display:block;letter-spacing:.24em;margin-top:.4rem;color:#e3b676;font-size:.43em;font-weight:650;}
  .lead {font-size:1.14rem;max-width:34rem;color:#e0dabb;}
  .actions {display:flex;gap:.65rem;flex-wrap:wrap;margin:.9rem 0 .7rem;}
  .museum :global(.sun) {background:#ead39b;color:#24382d;font-weight:800;}
  .museum :global(.sun:hover) {background:#f4dda6;}
  .museum :global(.pale) {border-color:#978e68;color:#f3dfad;text-decoration:none;}
  .museum :global(.pale:hover) {background:#3b4c3a;color:#fff0ca;}
  .poster {border:1px solid #938052;border-radius:1.4rem;overflow:hidden;background:#24483c;box-shadow:0 14px 39px #121b15a0;}
  .poster img {display:block;width:100%;height:auto;}
  .poster div {text-align:center;background:#203e32;padding:.85rem;font-weight:800;letter-spacing:.06em;}
  .poster div span {display:block;font-size:.86rem;color:#dcb578;}
  .map {margin:0 0 1.6rem;scroll-margin-block-start:1rem;}
  .map h2 {margin:.35rem 0 .55rem;}
  .wings {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin:1rem 0;}
  .wing {padding:1rem;min-width:0;background:#26382d;border:1px solid #676e55;border-radius:1.15rem;}
  .wing h3 {margin:.25rem 0 .85rem;}
  .mission {width:100%;padding:.55rem .48rem;box-sizing:border-box;display:grid;grid-template-columns:1.8rem minmax(0,1fr) auto;text-align:left;align-items:center;gap:.48rem;border:1px solid #697458;border-radius:.7rem;color:#f4ebd1;background:#213328;font:inherit;cursor:pointer;margin-bottom:.5rem;min-height:56px;}
  .mission:hover {background:#354e3b;}
  .mission:focus-visible {outline:3px solid #efc47c;outline-offset:2px;}
  .num {color:var(--tint);font-size:.87rem;font-weight:810;}
  .mission-body {font-weight:750;}
  .mission small {display:block;color:#b0c3ab;font-weight:500;line-height:1.25;font-size:.85rem;}
  .mark {font-size:.83rem;color:#e1bf82;white-space:nowrap;}
  .board-hud {display:flex;justify-content:space-between;align-items:center;gap:.7rem;margin:1.25rem 0 .9rem;}
  .board-hud h1 {font-size:clamp(1.9rem,6vw,3.35rem);margin:.28rem 0 0;}
  .board-hud :global(.pale) {flex-shrink:0;}
  .mobile-meta {display:none;}
  .workspace {display:grid;grid-template-columns:minmax(0,.55fr) minmax(0,1fr);gap:clamp(1rem,4vw,3.7rem);width:min(880px,100%);margin:0 auto;align-items:start;}
  aside {background:#26382e;border:1px solid #6a7557;border-radius:1rem;padding:1.1rem;margin-top:.4rem;}
  aside h2 {font-size:1.35rem;margin:.35rem 0 .55rem;}
  .phases {display:flex;flex-wrap:wrap;gap:.4rem;margin:.8rem 0;}
  .phases span {display:block;line-height:1.28;background:#34483a;padding:.3rem .5rem;border-radius:.35rem;color:#d1d3b9;font-size:.86rem;}
  .phases span.current {color:#f1db9d;border:1px solid #9b8256;}
  .display {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:1rem;margin:1rem 0;}
  figure img {display:block;width:100%;height:auto;max-height:38rem;object-fit:contain;border-radius:.88rem;}
  .display > figure {background:#26362c;border:1px solid #727255;padding:.8rem;border-radius:1.2rem;align-self:start;}
  figcaption {font-size:.87rem;color:#c7c4a6;margin:.5rem 0 .1rem;}
  .ledger,.research {background:#26372d;border:1px solid #727255;padding:clamp(.85rem,3vw,1.7rem);border-radius:1.1rem;}
  .ledger h2 {margin:.4rem 0 .65rem;}
  dl {display:grid;grid-template-columns:auto minmax(0,1fr);gap:.3rem .8rem;margin:1rem 0;}
  dt {color:#e9ba79;font-weight:730;}dd {margin:0;color:#e4e3c7;}
  .research p {margin:.7rem 0;}
  .research summary {cursor:pointer;align-content:center;min-height:44px;color:#edd4a0;font-weight:750;}
  .photo-shelf {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem;}
  blockquote {border-left:3px solid #c5a46e;padding-left:.8rem;margin:.8rem 0;font-size:1.06rem;}
  footer {display:flex;justify-content:center;flex-wrap:wrap;gap:.3rem 1.2rem;border-top:1px solid #7d76524d;padding:1.1rem 0 .3rem;margin-top:1.35rem;color:#bcc4a9;font-size:.86rem;}
  @media(max-width:745px){
    .introduction,.wings,.workspace,.display {grid-template-columns:1fr;}
    .introduction {padding:.98rem 0 1.55rem;}
    .poster img {max-height:14rem;object-fit:cover;}
    .seal,.desk-only {display:none;}
    aside {display:none;}
    .mobile-meta {display:block;font-size:.88rem;color:#b7c5aa;margin:.1rem 0 .75rem;}
    .mobile-meta span {padding:0 .18rem;color:#d6ab71;}
    .board-hud {margin:.6rem 0 .35rem;}
    .board-hud h1 {font-size:clamp(1.48rem,6vw,2.25rem);}
    .board-hud :global(.pale) {padding:.4rem .6rem;}
    .workspace {gap:.5rem;}
  }
  @media(prefers-reduced-motion:reduce){* {scroll-behavior:auto!important;}}
</style>
