<script>
  import { onMount, tick } from 'svelte';
  import Button from '@yoyo/ui/button';
  import Card from '@yoyo/ui/card';
  import { readLocal, writeLocal } from '@yoyo/storage';
  import { artifacts, exhibition, finale } from './docent/bank.js';
  import DocentWorkshop from './DocentWorkshop.svelte';
  import DocentEvidence from './DocentEvidence.svelte';
  import { research } from './docent/research.js';
  import { detailPhotos } from './docent/media.js';
  import { blank, key, recover, same } from './docent/engine.js';
  const photos = import.meta.glob('./docent/photos/*.webp',{eager:true,query:'?url',import:'default'});
  const detailAssets = import.meta.glob('./docent/details/*.webp',{eager:true,query:'?url',import:'default'});
  const galleryNames = [...new Set(artifacts.map(a=>a.gallery))];
  const mark = ['A','B','C'];
  const records = {
    2:{label:'内壁铭文 · 今字释读', text:'子龙', detail:'原字在内壁近口缘，不是眼前的外壁兽面纹。这里只展示今字，不是拓本。'},
    3:{label:'盘内铭文 · 开头节选',text:'隹十又二年正月，初吉丁亥，虢季子白乍宝盘。',detail:'换成今天的话：十二年正月，虢季子白制作了这件宝盘。「乍」在这里读作「作」。'},
    8:{label:'簪柄压印 · 国博释读',text:'银作局嘉靖二十六年十月造金五钱',detail:'像一张小小的制作档案：有制作机构、时间，还有用金重量。'},
  };
  let screen = $state('hall');
  let idx = $state(0);
  let round = $state(0);
  let step = $state(0);
  let where = $state(-1);
  let selected = $state([]);
  let verdict = $state('');
  let progress = $state(blank());
  let ready = $state(false);
  let heading = $state();
  let a = $derived(artifacts[idx]);
  let task = $derived(screen==='finale'?finale[round]:a.task);
  let photo = $derived(photos['./docent/photos/'+(idx+1)+'.webp']);
  let record = $derived(records[idx]);
  let dossier = $derived(research[idx]);
  onMount(()=>{
    progress=recover(readLocal(key,blank()).value);
    ready=true;
  });
  function save(group, n) {
    if(!progress[group].includes(n)) progress={...progress,[group]:[...progress[group],n]};
    writeLocal(key,progress);
  }
  async function focusHeading(){await tick();heading?.focus();}
  function resetTask(){selected=[];verdict='';}
  function visit(n){idx=n;step=0;where=-1;resetTask();screen='case';void focusHeading();}
  function hall(){screen='hall';void focusHeading();}
  function startFinal(){round=0;resetTask();screen='finale';void focusHeading();}
  function pickPoint(n){where=n;}
  function nextStep(){step=1;resetTask();void focusHeading();}
  function pick(n){
    if(verdict==='right')return;
    verdict='';
    if(task.answer.length===1) selected=[n];
    else selected=selected.includes(n)?selected.filter(x=>x!==n):[...selected,n];
  }
  function check(){
    if(selected.length!==task.answer.length)return;
    if(same(selected,task.answer)){
      verdict='right';
      if(screen==='finale') save('solved',round);
    } else {verdict='wrong';}
  }
  function startDefense(){step=2;resetTask();void focusHeading();}
  function reveal(){step=3;save('stamps',idx);save('research',idx);void focusHeading();}
  function advanceFinal(){resetTask();if(round===finale.length-1){screen='awards';}else{round++;}void focusHeading();}
</script>

<svelte:head>
  <title>小小博物馆讲解员 · 前海十件文物</title>
  <meta name="description" content="十件前海博物馆文物：先观察、做工艺实验、查旅行档案，再用证据完成策展。"/>
</svelte:head>

{#snippet quiz()}
  <p class="kicker">{task.answer.length>1?'工坊 · 顺序挑战':'证据 · 推理挑战'}</p>
  <p class="prompt">{task.prompt}</p>
  {#if task.answer.length>1}<p class="quiet">点一下加入顺序，再点同一项可移除。</p>{/if}
  <div class="options">
    {#each task.options as option,i}
      <Button variant="outline" class="option" aria-pressed={selected.includes(i)} disabled={verdict==='right'} onclick={()=>pick(i)}>
        <span class="option-mark">{task.answer.length>1 && selected.includes(i)?selected.indexOf(i)+1:mark[i]}</span><span>{option}</span>
      </Button>
    {/each}
  </div>
  {#if verdict}
    <div class="feedback" class:correct={verdict==='right'} role="status">
      <strong>{verdict==='right'?'线索接上了！':'还差一点，可以再试。'}</strong><p>{verdict==='right'?task.why:task.answer.length>1?'找找哪一个动作必须先发生。再看看选项上显示的顺序。':'回想照片里看得到什么，哪项证据直接回答了问题？'}</p>
    </div>
  {/if}
  <div class="actions">
    {#if verdict==='right'}
      <Button onclick={screen==='finale'?advanceFinal:startDefense}>{screen==='finale'?(round===finale.length-1?'查看结业卡':'下一道挑战'):'带着答案去策展'}</Button>
    {:else}
      <Button disabled={selected.length!==task.answer.length} onclick={check}>核对线索</Button>
      {#if selected.length>0}<Button variant="outline" onclick={resetTask}>清空选择</Button>{/if}
      <details class="hint"><summary>想看提示</summary><p>{task.why}</p></details>
    {/if}
  </div>
{/snippet}

<main class="docent">
  <div class="shell">
    <header class="top">
      <Button href="/#games" variant="outline">小游戏大厅</Button>
      <span class="top-label">前海博物馆 · 文物研究室</span>
      <span class="count" data-testid="stamp-count">{progress.stamps.length} / {artifacts.length} 枚讲解章</span>
      <span class="count" data-testid="research-count">{progress.research.length} / {artifacts.length} 枚研究章</span>
    </header>
    {#if screen==='hall'}
      <section class="hero" aria-labelledby="museum-title">
        <div>
          <p class="kicker">深圳前海 · 家庭博物课</p>
          <h1 id="museum-title" tabindex="-1" bind:this={heading}>小小博物馆<br/>讲解员</h1>
          <p class="lead">花盆底为什么有孔？有字的鼎一定比没字的更珍贵吗？从一个小疑问开始，做实验、翻档案，再为十件文物写一份经得起追问的展签。</p>
          <div class="actions">
            <Button onclick={()=>visit(Math.max(0,artifacts.findIndex((_,i)=>!progress.research.includes(i))))}>{progress.research.length>0 && progress.research.length<artifacts.length?'继续探馆':progress.research.length===artifacts.length?'重看第一关':'从第一件文物开始'}</Button>
            <Button variant="outline" onclick={startFinal}>去做跨展柜挑战</Button>
          </div>
        </div>
        <div class="hero-picture">
          <img alt="" src="/games/museum-docent/cover.svg" width="640" height="400" fetchpriority="high"/>
          <p>观察细节 <span>·</span> 推理用途 <span>·</span> 开口讲解</p>
        </div>
      </section>
      <section class="catalog" aria-labelledby="gallery-title">
        <h2 id="gallery-title">选一件文物，开始探馆</h2>
        <p class="quiet">四个主题，十件文物。可以按顺序玩，也可以直接跳到最想讲的那一件。</p>
        <div class="galleries">
          {#each galleryNames as gallery,i}
            <Card class="gallery-card">
              <p class="kicker">主题 {String(i+1).padStart(2,'0')}</p><h3>{gallery}</h3>
              <div class="stops">
                {#each artifacts as item,n}
                  {#if item.gallery===gallery}
                    <Button variant="outline" class="stop" onclick={()=>visit(n)}>
                      <span>{item.name}<small class="stop-era">{item.era}</small></span><span class="stop-status">{progress.research.includes(n)?'研究完成':progress.stamps.includes(n)?'旧章保留':'开始'}</span>
                    </Button>
                  {/if}
                {/each}
              </div>
            </Card>
          {/each}
        </div>
      </section>
      <Card class="fineprint">
        <h2>这次在哪里看？</h2>
        <p class="exhibition-copy">前海博物馆二楼 2A–2B 展厅「简明中国古代通史陈列」。出土地、窑口、收藏单位和借展地点是不同的线索。部分展品的借展时间以馆方公告为准。本页是家庭学习游戏，不是官方展览页面。</p>
        <Button variant="outline" href={exhibition} target="_blank" rel="noreferrer">查看馆方展览介绍</Button>
      </Card>
    {:else if screen==='case'}
      <div class="case-top">
        <Button variant="outline" onclick={hall}>返回文物展厅</Button>
        <span>第 {idx+1} 件 · {['观察热身','研究工作台','策展任务','开口讲一讲'][step]}</span>
      </div>
      <h1 class="inner-title" tabindex="-1" bind:this={heading}>{a.name}</h1>
      <div class="case-grid">
        <Card class="object-card" aria-label="文物观察照片">
          <div class="picture">
            {#key idx}<img src={photo} alt={a.alt} width="740" height="560"/>{/key}
            {#if step===0}
              {#each a.points as point,i}
                <button type="button" class="pin" class:hit={where===i && i===a.point} class:miss={where===i && i!==a.point} style:left={point[0]+'%'} style:top={point[1]+'%'} aria-label={'线索 '+mark[i]} aria-pressed={where===i} onclick={()=>pickPoint(i)}>{mark[i]}</button>
              {/each}
            {/if}
          </div>
          <div class="object-meta"><span>{a.era}</span><span>{a.material}</span></div>
          <p class="place">{a.place}</p>
          <p class="quiet photo-note">热身图 · 参观资料截图节选</p>
          {#if step>0}
            {#if detailPhotos[idx]}
              {#key idx}
                <details class="hint">
                  <summary>打开高清资料图</summary>
                  {#each detailPhotos[idx] as shot}
                    <figure class="detail">
                      <img src={detailAssets['./docent/details/'+shot.key+'.webp']} alt={shot.label} loading="lazy"/>
                      <figcaption><strong>{shot.label}</strong><br/> {shot.author} · <a href={shot.licenseUrl} target="_blank" rel="noreferrer">{shot.license}</a> · <a href={shot.url} target="_blank" rel="noreferrer">原图与署名</a> · 缩放转为 WebP</figcaption>
                    </figure>
                  {/each}
                </details>
              {/key}
            {:else}
              <p class="quiet official-photo"><a href={a.url} target="_blank" rel="noreferrer">到国博资料页看这件文物</a></p>
            {/if}
          {/if}
        </Card>
        <Card class="mission-card">
          {#if step===0}
            <p class="kicker">热身 · 先找到一个细节</p>
            <h2>点一处文物细节</h2>
            <p class="prompt">{a.hunt}</p>
            {#if where>=0}
              <div class="feedback" class:correct={where===a.point} role="status"><strong>{where===a.point?'找到了！':'再观察一下'}</strong><p>{where===a.point?a.evidence:'这处还不能回答问题。可以点另一处，或者打开提示。'}</p></div>
            {/if}
            <details class="hint"><summary>找不到？读一条提示</summary><p>{a.evidence}</p></details>
            <div class="actions"><Button disabled={where!==a.point} onclick={nextStep}>进入研究工作台</Button><Button variant="outline" onclick={nextStep}>跳过热身</Button></div>
          {:else if step===1}
            {#if record}
              <div class="inscription"><p class="kicker">{record.label}</p><p class="quoted">{record.text}</p><p class="quiet">{record.detail}</p></div>
            {/if}
            {#key idx}<DocentWorkshop item={dossier} index={idx}/>{/key}
            <details class="hint"><summary>加练：操作与工序小题</summary>{@render quiz()}</details>
            <div class="actions"><Button onclick={startDefense}>开始策展挑战</Button><Button href={a.url} target="_blank" rel="noreferrer" variant="outline">查国博原始资料</Button></div>
          {:else if step===2}
            <div class="actions back-to-research"><Button variant="outline" onclick={nextStep}>回工作台查资料</Button></div>
            {#key idx}<DocentEvidence challenge={dossier.case} onComplete={reveal}/>{/key}
          {:else}
            <p class="kicker">讲解章和研究章已收集</p>
            <h2>30 秒，我来讲</h2>
            <p>{a.story}</p>
            <p class="aside"><strong>你刚用过的证据：</strong>{dossier.case.explain}</p>
            <p class="quiet"><strong>还不知道：</strong>{dossier.case.limit}</p>
            <details open class="hint">
              <summary>讲解参考：先指细节，再讲故事</summary>
              <p>{a.talk}</p>
            </details>
            <p class="quiet">试着不看稿讲一遍：它是谁、从哪里来？哪两条证据支持你的说法？还有什么不能确定？</p>
            <div class="actions">
              {#if idx+1<artifacts.length}<Button onclick={()=>visit(idx+1)}>下一件文物</Button>{:else}<Button onclick={startFinal}>去做跨展柜挑战</Button>{/if}
              <Button variant="outline" href={a.url} target="_blank" rel="noreferrer">看国博藏品资料</Button>
            </div>
          {/if}
        </Card>
      </div>
    {:else if screen==='finale'}
      <div class="case-top"><Button variant="outline" onclick={hall}>返回文物展厅</Button><span>第 {round+1} / {finale.length} 题</span></div>
      <h1 class="inner-title" tabindex="-1" bind:this={heading}>跨展柜挑战</h1>
      <Card class="final-card">{@render quiz()}</Card>
    {:else}
      <h1 class="inner-title" tabindex="-1" bind:this={heading}>{progress.research.length===artifacts.length?'小小讲解员结业卡':'跨展柜挑战完成'}</h1>
      <Card class="final-card">
        <p class="lead">已集 {progress.research.length} / {artifacts.length} 枚研究章，完成 {progress.solved.length} / {finale.length} 道跨展柜挑战。</p>
        <p class="award-description">{progress.research.length===artifacts.length?'下一站：选两件用途不同的文物，带家人做一场一分钟的迷你导览。':'接下来挑一件还没解锁的文物，练习用一个细节讲清它的用途或故事。'}</p>
        <Button onclick={hall}>返回文物展厅</Button>
      </Card>
    {/if}
    <footer>{ready?'讲解章仅保存在当前浏览器，不用登录。不计时，答错可以重试。':'不用登录，不计时，答错可以重试。'}<br/>文物图及高清资料图见各关署名；文物与展览信息据馆方资料整理。</footer>
  </div>
</main>

<style>
  .docent {min-height:100vh;background:#f5f7f0;color:#203a31;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;font-size:1rem;line-height:1.62;}
  .shell {width:min(1120px,100%);margin:auto;padding:clamp(1rem,3.5vw,2.5rem);box-sizing:border-box;}
  .top,.case-top {display:flex;flex-wrap:wrap;gap:.7rem;align-items:center;justify-content:space-between;}
  .top {padding-bottom:1.2rem;border-bottom:1px solid #c6d5c7;}
  .top-label,.quiet,.place,.case-top span {color:#506258;}
  .top-label,.count,.case-top span {font-size:.91rem;font-weight:650;}
  .count,.object-meta span {padding:.28rem .65rem;border-radius:2rem;background:#e7efdf;}
  h1,h2,h3,p {margin:0;}
  h1:focus-visible {outline:2px solid #b57942;outline-offset:5px;border-radius:.2rem;}
  h1 {line-height:1.1;letter-spacing:-.055em;}
  h2 {font-size:clamp(1.28rem,3vw,1.75rem);line-height:1.28;margin-bottom:.55rem;}
  h3 {font-size:1.2rem;margin:.16rem 0 .65rem;}
  .hero {display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(1.2rem,5vw,3.3rem);align-items:center;padding:clamp(1.5rem,5vw,4rem) 0;}
  .hero h1 {font-size:clamp(3rem,8vw,5.8rem);margin:.4rem 0 1rem;}
  .kicker {font-size:.875rem;font-weight:750;color:#775434;letter-spacing:.09em;}
  .lead {font-size:1.12rem;max-width:32em;}
  .hero-picture {border-radius:1.5rem;overflow:hidden;background:#24483c;color:#fff4df;text-align:center;}
  .hero-picture img {display:block;width:100%;height:auto;}
  .hero-picture p {padding:.7rem .45rem;font-weight:650;}
  .hero-picture span {color:#e8b882;padding:0 .25rem;}
  .actions {display:flex;gap:.7rem;flex-wrap:wrap;align-items:center;margin-top:1rem;}
  .catalog {margin-bottom:1.45rem;}
  .galleries {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:1rem;}
  .stops,.options {display:grid;gap:.65rem;}
  .docent :global(.stop) {width:100%;justify-content:space-between;text-align:left;gap:.7rem;padding:.65rem .8rem;}
  .stop-era {display:block;font-size:.875rem;color:#506258;}
  .stop-status {font-size:.82rem;flex-shrink:0;color:#6a4324;}
  .exhibition-copy {margin-bottom:.8rem;}
  .case-top {margin-top:1rem;}
  .inner-title {font-size:clamp(2rem,6vw,3.6rem);margin:1rem 0 1.25rem;overflow-wrap:anywhere;}
  .case-grid {display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);align-items:start;gap:1.15rem;}
  .docent :global(.object-card) {--card-padding:clamp(.65rem,2vw,1.1rem);}
  .back-to-research {margin:0 0 1rem;}
  .detail {margin:.7rem 0 1.15rem;}
  .detail img {display:block;width:100%;height:auto;max-height:35rem;object-fit:contain;border-radius:.8rem;background:#e8ede6;}
  .detail figcaption {font-size:.875rem;line-height:1.5;margin-top:.35rem;}
  .detail a,.official-photo a {color:#245542;text-underline-offset:.2rem;}
  .official-photo {margin-top:.6rem;}
  .photo-note {font-size:.84rem;margin-top:.45rem;}
  .picture {position:relative;overflow:hidden;border-radius:1rem;background:#d9ded5;}
  .picture img {display:block;width:100%;height:auto;aspect-ratio:740/560;}
  .pin {position:absolute;transform:translate(-50%,-50%);width:44px;height:44px;border:2px solid white;border-radius:100%;background:#203b33;color:white;font:800 1rem system-ui;cursor:pointer;box-shadow:0 2px 9px #0b171880;}
  .pin.hit {background:#1a623b;}
  .pin.miss {background:#84501d;}
  .pin:focus-visible,summary:focus-visible {outline:3px solid #df9e52;outline-offset:2px;}
  .object-meta {display:flex;flex-wrap:wrap;gap:.45rem;margin:.8rem 0 .35rem;font-size:.9rem;}
  .place {font-size:.94rem;}
  .prompt {font-size:1.13rem;font-weight:650;margin:.45rem 0 .9rem;}
  .options {margin-top:.7rem;}
  .docent :global(.option) {width:100%;justify-content:flex-start;text-align:left;gap:.7rem;}
  .docent :global(.option[aria-pressed="true"]) {background:#deeddb;border-color:#35634e;color:#194333;}
  .option-mark {font-weight:800;color:#684b2d;}
  .feedback,.inscription,.aside {padding:.75rem .85rem;background:#f8eddc;border-radius:.8rem;margin:.8rem 0;color:#593c1e;}
  .feedback.correct {background:#e0eedf;color:#245238;}
  .quoted {font-family:Georgia,"Songti SC",serif;font-weight:700;font-size:1.14rem;margin:.26rem 0;}
  .hint {margin:.75rem 0;color:#3b554a;}
  summary {font-weight:650;cursor:pointer;min-height:44px;align-content:center;}
  .hint p {margin:.35rem 0;}
  .docent :global(.final-card) {max-width:46rem;}
  .award-description {margin:.6rem 0 1rem;}
  footer {text-align:center;padding:1.8rem 0 .35rem;color:#506258;font-size:.875rem;}
  @media(max-width:720px) {
    .hero,.case-grid,.galleries {grid-template-columns:1fr;}
    .top-label {display:none;}
    .hero-picture {max-width:29rem;}
    .hero-picture img {aspect-ratio:2;object-fit:cover;}
    .shell {padding:.9rem;}
  }
</style>
