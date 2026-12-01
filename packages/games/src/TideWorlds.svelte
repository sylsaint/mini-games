<script>
 import {onMount,tick} from 'svelte';
 import Button from '../../ui/src/Button.svelte';
 import PictureBoard from './tide-worlds/PictureBoard.svelte';
 import {worlds} from './tide-worlds/levels.js';
 import {picture} from './tide-worlds/world-art.js';
 import {start,action} from './tide-worlds/engine.js';
 import {createFoldedAudio,soundtrack} from './tide-worlds/sound.js';
 const key='yoyo-folded-worlds-v1';
 let world=$state(null), index=$state(0), progress=$state({}), board=$state(null), log=$state([]);
 let note=$state(''), hint=$state(0), picking=$state(false), selected=$state(null), sound=$state(false), ready=$state(false), showOps=$state(false);
 let audio, soundRequest=0; let heading=$state();
 let playing=$state(''), soundMessage=$state('');
 let page=$derived(world?.pages[index]??null);
 let total=$derived(worlds.filter(w=>w.pages.every(p=>progress[w.id]?.includes(p.id))).length);
 function save(){try{localStorage.setItem(key,JSON.stringify(progress));}catch{}}
 onMount(()=>{
  try{
   const stored=JSON.parse(localStorage.getItem(key)||'{}');
   for(const w of worlds){const a=stored?.[w.id];if(Array.isArray(a))progress[w.id]=w.pages.map(p=>p.id).filter(id=>a.includes(id));}
   const legacy=JSON.parse(localStorage.getItem('tide-post-original-v1')||'{}');
   if(Number.isInteger(legacy?.unlocked)&&legacy.unlocked>0&&legacy.unlocked<=4){
    progress.tide=[...new Set([...(progress.tide??[]),...worlds[0].pages.slice(0,legacy.unlocked).map(p=>p.id)])];save();
   }
  }catch{}
  ready=true;
  return ()=>audio?.destroy();
 });
 async function switchSound(){
  const request=++soundRequest;
  soundMessage='';
  if(sound){sound=false;audio?.disable();return;}
  try{
   const Context=window.AudioContext||window.webkitAudioContext;
   if(!Context)throw Error('AudioContext unavailable');
   audio??=createFoldedAudio(Context,{
    onerror:message=>{soundMessage=message;},
    onplaying:id=>{playing=id;}
   });
   sound=true;
   // enable() calls resume() synchronously inside this trusted button gesture.
   if(!(await audio.enable(world?.id??''))&&request===soundRequest)sound=false;
  }catch{if(request===soundRequest){sound=false;soundMessage='这台浏览器没有打开声音，谜题仍可继续。';}}
 }
 async function chapter(w,i){
  world=w;index=i;board=start(w.pages[i]);log=[];hint=0;selected=null;note='';soundMessage='';
  if(sound)void audio?.setScene(w.id);
  await tick();heading?.focus({preventScroll:true});window.scrollTo(0,0);
 }
 function play(w){
  const i=w.pages.findIndex(p=>!progress[w.id]?.includes(p.id));void chapter(w,i===-1?0:i);
 }
 async function hall(){
  world=null;board=null;soundMessage='';
  if(sound)void audio?.setScene('');
  await tick();heading?.focus({preventScroll:true});window.scrollTo(0,0);
 }
 function send(e){
  const result=action(page,board,e);note=result.message;
  if(!result.changed)return;
  // The reducer reads state but only mutates its freshly cloned result.
  log=[...log.slice(-49),board];board=result.state;
  if(board.solved){audio?.win(page.id);progress[world.id]=[...new Set([...(progress[world.id]??[]),page.id])];save();}
 }
 function rewind(){if(log.length&&!board.solved){board=log.at(-1);log=log.slice(0,-1);selected=null;note='已经回到上一步。';}}
 function toggle(){picking=!picking;selected=null;note=picking?'点要移动的画，再点目标格。':'已切回拖动。';}
</script>

<div class="worlds" style:--world={world?.color??'#e3ba86'} data-ready={ready}>
 <header class="bar">
  <a href="/" aria-label="回到悠悠游戏大厅">‹ 游戏大厅</a>
  <span class="identity">折 页 之 间</span>
  <button type="button" class="quiet" aria-pressed={sound} onclick={switchSound}>声音{sound?'开':'关'}</button>
 </header>
 {#if soundMessage}<p class="sound-warning" role="status">{soundMessage}</p>{/if}
 <main>
 {#if !world}
  <section class="intro">
   <div>
    <p class="label">THE FOLDED ATLAS <span>／</span> 7 个世界 · 28 道画谜</p>
    <h1 tabindex="-1" bind:this={heading}>折页之间</h1>
    <p class="deck">拼在一起的不只是图案，也是这些世界里的路、光和时间。打开任意一幅画，看看画框挡住了什么。</p>
   </div>
   <div class="stamps" aria-label={'已集齐 '+total+' 枚世界印记'}>
    <span class="stamp-label">画集印记 <strong>{total} / 7</strong></span>
    <div>{#each worlds as w (w.id)}<span class:got={w.pages.every(p=>progress[w.id]?.includes(p.id))} title={w.title}>{w.stamp}</span>{/each}</div>
   </div>
  </section>
  <section class="catalog" aria-label="选择主题">
   {#each worlds as w,i (w.id)}
    {@const n=progress[w.id]?.length??0}
    <button type="button" class="volume" style:--ink={w.color} data-world={w.id} onclick={()=>play(w)}>
     <span class="cover">{@html picture(w.cover)}</span>
     <span class="folio">
      <span class="label">卷 {String(i+1).padStart(2,'0')}　/　{w.pages.length} 幅谜题</span>
      <strong>{w.title}</strong>
      <span class="hook">{w.sub}</span>
      <span class="count">{n===w.pages.length?'✓ 已读完':n?'续读 '+n+'/'+w.pages.length:'打开画卷'} <span aria-hidden="true">↗</span></span>
     </span>
    </button>
   {/each}
  </section>
 {:else}
  <div class="return"><Button variant="outline" onclick={hall}>‹ 回到画集</Button><span>{world.title}</span>
   <nav aria-label="本卷四关">
    {#each world.pages as chapterPage, i (chapterPage.id)}
     {@const done=progress[world.id]?.includes(chapterPage.id)}
     {@const reachable=i===0||world.pages.slice(0,i).every(p=>progress[world.id]?.includes(p.id))}
     <button type="button" class="quiet" class:current={index===i} class:done aria-current={index===i?'step':undefined}
      disabled={!reachable} aria-label={'第 '+(i+1)+' 关：'+chapterPage.title} onclick={()=>{if(i!==index)void chapter(world,i);}}>{done?'✓ ':''}{i+1}</button>
    {/each}
   </nav>
  </div>
  <div class="play">
   <section class="playcopy" aria-label="故事与提示">
    <p class="label">{world.title} <span>／</span> {index+1} / {world.pages.length}</p>
    <h1 tabindex="-1" bind:this={heading}>{page.title}</h1>
    <p class="line">{board.solved?page.win:page.line}</p>
    {#if sound&&soundtrack[world.id]}<p class="track" data-score={playing} aria-label="当前配乐">♫ {soundtrack[world.id].title}{playing!==world.id&&!soundMessage?' · 准备中':''}</p>{/if}
    {#if board.solved}
     <Button onclick={()=>index+1<world.pages.length?chapter(world,index+1):hall()}>{index+1<world.pages.length?'翻下一页':'收下印记，回到画集'}</Button>
    {:else}
     <div class="controls">
      <Button variant="outline" onclick={()=>hint=Math.min(2,hint+1)}>{hint===1?'再给点提示':'提示'}</Button>
      <Button variant="outline" disabled={!log.length} onclick={rewind}>撤销</Button>
      <Button variant="outline" aria-pressed={picking} onclick={toggle}>{picking?'✓ 点选移动':'点选移动'}</Button>
      <button class="quiet" type="button" aria-expanded={showOps} onclick={()=>showOps=!showOps}>操作</button>
     </div>
     {#if hint}<p class="hint" role="status">{hint===1?page.hint:page.steps}</p>{/if}
     {#if showOps}<p class="guide">点画里的细节放大或转动机关，拖动画格拼接或叠放。不方便拖，可以开启「点选移动」，先点画，再点它要去的画格。</p>{/if}
    {/if}
   </section>
   <section class="canvas" aria-label="画面">
    <PictureBoard {page} {board} {send} clickMove={picking} bind:picked={selected}/>
    <p class="note" role="status" aria-live="polite">{board.solved?'已解开 '+page.title:note}</p>
   </section>
  </div>
 {/if}
 </main>
 <footer><details>
  <summary>创作手记 · 关于《画中世界》</summary>
  <p>Gorogoa 的画格既是手绘分镜，也是可移动的空间。Jason Roberts 用缩放、相邻边缘、前景剥离和拼接，让谜题推动故事，而不只是挡在故事前面。原作故意打散了主人公的记忆和时间线。这里沿用四格画的语法，画面、故事与谜题均为原创。</p>
  <a href="https://gdcvault.com/play/1025448">作者的 GDC 设计分享</a> · <a href="https://www.annapurna.com/interactive/gorogoa">原作介绍</a> · <a href="/games/tide-post/offline.html" target="_blank" rel="noopener">原版潮汐邮局及完整创作手记 ↗</a>
 </details>
 <details class="credits"><summary>七卷配乐 · 曲目与来源</summary>
  <p>古典曲目的游戏编配：每卷使用不同音色，场景解开时音乐压低，让环境声在前。音符来自 Mutopia 乐谱，不使用现成录音；无需请求第三方音频服务。</p>
  <ul>{#each worlds as w (w.id)}{@const song=soundtrack[w.id]}<li>{w.title}：<a href={song.source}>{song.title}</a>（{song.license}）</li>{/each}</ul>
  <p>温室曲谱：Philippe Hézaine / Mutopia；截取、调整速度和改编音色后的温室乐谱仍按 <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a> 提供。</p>
 </details>
 </footer>
</div>
<style>
 .worlds{min-height:100vh;background:radial-gradient(ellipse at 24% 2%,#284c4a,transparent 48%),radial-gradient(ellipse at 95% 45%,#283446,transparent 52%),#172a2d;color:#f8e4c4;padding:0 clamp(16px,4vw,56px) 34px}
 .bar,main,footer{max-width:1110px;margin:auto}
 .bar{min-height:62px;display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #dbc09655;font-size:13px}
 .bar a,footer a{color:#f6d39e;text-decoration:underline;text-underline-offset:3px}
 .identity{color:#ecdabb;letter-spacing:.18em;font-size:12px}.quiet{border:1px solid #b39c7688;border-radius:5px;padding:.38rem .65rem;color:#f7dfbb;background:#1d3236;cursor:pointer;font:inherit}.quiet:focus-visible,.volume:focus-visible{outline:2px solid #ffd89d;outline-offset:4px}
 .intro{display:flex;justify-content:space-between;gap:22px;align-items:flex-end;margin:40px 0 30px}
 h1{font:650 clamp(38px,6vw,76px)/1.08 "Songti SC","Noto Serif CJK SC",serif;margin:6px 0 8px;letter-spacing:.075em;color:#ffeacb}
 h1:focus{outline:none}
 .label{color:var(--world);font-size:11px;letter-spacing:.17em;margin:0}.label span{opacity:.6}
 .deck,.line,.guide{color:#ead9ba;font-size:16px;line-height:1.7;max-width:53ch;margin:13px 0 0}
 .stamps{min-width:206px}.stamp-label{font:12px system-ui;color:#dfc8a0;display:block;margin-bottom:8px}.stamp-label strong{margin-left:7px;color:#f7d3a0}.stamps div{display:flex;gap:5px}
 .stamps div span{width:26px;height:26px;display:grid;place-items:center;border:1px dashed #b8a37a88;border-radius:50%;color:#c2a880;font-size:11px}.stamps div .got{background:#f0cb94;color:#212f30;border-style:solid}
 .catalog{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:30px}
 .volume{min-width:0;text-align:left;font:inherit;color:#eee0c3;border:1px solid #8f94736b;overflow:hidden;border-radius:9px;background:#1c3235;cursor:pointer;padding:0;transition:transform .17s,border-color .17s}
 .volume:hover{transform:translateY(-3px);border-color:var(--ink)}
 .cover{display:block;aspect-ratio:1.45;overflow:hidden;background:#1e3538}.cover :global(svg){width:100%;height:100%;display:block;object-fit:cover;transform:scale(1.34);transform-origin:center 53%}
 .folio{display:flex;flex-direction:column;padding:13px;gap:6px;border-top:2px solid var(--ink)}.folio .label,.count{color:var(--ink)}.folio strong{font:650 clamp(19px,2.5vw,25px) "Songti SC","Noto Serif CJK SC",serif;color:#fff0d6}
 .hook{font-size:12px;color:#decaad;line-height:1.5}.count{font-size:12px;font-weight:650;display:flex;justify-content:space-between;margin-top:3px}
 .return{display:flex;gap:10px;align-items:center;margin:17px 0 13px;font-size:12px;color:#e9c891}.play{display:grid;grid-template-columns:minmax(0,580px) minmax(0,1fr);gap:clamp(20px,5vw,66px);align-items:start}.playcopy{grid-column:2;grid-row:1;align-self:center}.canvas{grid-column:1;grid-row:1;min-width:0}
 .return nav{display:flex;gap:5px;margin-inline-start:auto}.return nav button{min-width:31px;min-height:34px;padding:3px 6px;border-radius:6px}.return nav button:disabled{opacity:.37;cursor:default}.return nav .current{border-color:#f5d19c;background:#e3ba86;color:#203136}.return nav .done:not(.current){border-color:#a4b993;color:#d0dfb6}
 .playcopy h1{font-size:clamp(27px,4.5vw,47px);letter-spacing:.06em}.line{margin:10px 0 18px}.controls{display:flex;gap:7px;flex-wrap:wrap;font-size:13px}
 .worlds :global(.yoyo-button){background:#edc897;color:#17292a;min-height:40px;font-weight:600}.worlds :global(.yoyo-button.outline){background:#213a3f;color:#fff0d1;border-color:#a88e6879;font-weight:500}
 .worlds :global(.yoyo-button.outline[aria-pressed="true"]){border-color:#ffdb9f}
 .track{color:var(--world);font-size:12px;margin:-7px 0 13px;line-height:1.5}.sound-warning{max-width:1110px;margin:8px auto;color:#ffddb0;font-size:13px}.credits{margin-top:8px}.credits ul{padding-inline-start:1.3em}
 .hint{border-left:2px solid var(--world);padding-left:10px;color:#f9dba8;line-height:1.55;font-size:14px}.guide{font-size:13px}.note{font-size:13px;min-height:1.7em;margin:7px 0 0;color:#f0cfa3}
 footer{border-top:1px solid #ccb58a66;padding-top:11px;font-size:13px;line-height:1.65;color:#e4cfae;margin-top:23px}footer summary{cursor:pointer}footer p{max-width:74ch}
 @media(max-width:850px){.catalog{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.play{gap:18px}}
 @media(max-width:650px){.worlds{padding-inline:13px}.bar{min-height:45px}.intro{display:block;margin:22px 0 18px}.deck,.line{font-size:14px}.stamps{margin:13px 0 0}.catalog{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.folio{padding:9px}.folio .label{font-size:9px}.cover{aspect-ratio:1.38}.play{display:flex;flex-direction:column;gap:10px}.playcopy,.canvas{width:100%}.line{margin:7px 0 9px}.track{margin:-3px 0 6px}.return{margin:9px 0}.return :global(.yoyo-button){min-height:34px;padding:.25rem .68rem}.controls :global(.yoyo-button){padding:.4rem .65rem;min-height:36px}}
 @media(prefers-reduced-motion:reduce){.volume{transition:none}}
</style>
