<script>
  import Button from '@yoyo/ui/button';
  import DocentGuard from './DocentGuard.svelte';
  import DocentBuild from './DocentBuild.svelte';
  let { item, index } = $props();
  const tabs = ['读历史档案','做工艺实验','追踪文物行程'];
  const locations = ['出土、发现或烧造','长期收藏','这次借展'];
  const mapKeys = [1,2,0];
  const holes = [[50,50],[30,28],[70,28],[30,72],[70,72]];
  const researchQuestions = [
    {name:'我想找出器名从何而来', use:'先读带铭文的鼎。内壁「子龙」二字直接解释了现在的器名。尺寸再大也回答不了这个问题。'},
    {name:'我想研究怎样铸出大鼎', use:'优先观察保留铸造痕迹、尺寸和器壁结构的鼎，不必先看它有没有字。这里只是对照设想，不是给真实文物排价值榜。'},
    {name:'我想知道一次赏赐发生了什么', use:'子龙鼎只有两字，不足以讲完一场赏赐。去看虢季子白盘的长铭：哪位立功、谁赐了什么，在那件盘的文字中才有线索。'},
  ];
  let pane = $state(0);
  let layer = $state(-1);
  const carvingLayers = [
    {title:'一看：石胎',content:'汉白玉虽然叫「玉」，这里是细致洁白的石材，不是良渚玉琮用的碧玉。石块原本是长方形，背景保留石板。'},
    {title:'二看：高浮雕',content:'先看轮廓，再找阴影。肩甲、手和拄着的剑从背景凸起，能在侧光下投下阴影。雕刻顺序可用「粗凿体块 → 细修甲片与衣纹」去理解，但不是这件原物每一道工序的记录。'},
    {title:'三看：彩绘',content:'先有石雕的形，再在表面上色，让红衣和甲片更容易分辨。制备颜料、用适当的材料使色粉附着、分区绘色，是传统彩绘的理解模型；本件用了哪种底层、胶料、具体配方和笔法不能靠照片确定。'},
    {title:'送检：红色一定是朱砂吗？',content:'不能。古代红色可以来自朱砂或铁红等，肉眼相近不代表成分相同。修复师可先放大观察颜料层，再用拉曼等方法比较成分信号。查到的是同类材料与检测方法，不是这对石刻的颜料化验结果。'},
  ];
  let lab = $state(-1);
  let mapStep = $state(0);
  let mapCheck = $state(null);
  let potBottom = $state(false);
  let plugged = $state([]);
  let pour = $state(false);
  let researchChoice = $state(-1);
  const placeClues = $derived(['中国国家博物馆（北京）','前海博物馆（深圳）· 二楼 2A–2B',item.origin]);
  function matchPlace(i) {
    if (mapStep>=mapKeys.length) return;
    if (i===mapKeys[mapStep]) {mapCheck={ok:true,n:mapStep};mapStep++;}
    else {mapCheck={ok:false,n:mapStep};}
  }
  function plug(i){plugged=plugged.includes(i)?plugged.filter(n=>n!==i):[...plugged,i];pour=false;}
</script>

<div class="workshop">
  <p class="kicker">先研究，再决定</p>
  <h2>{item.hook}</h2>
  <div class="switches" role="group" aria-label="研究资料">
    {#each tabs as label,n}
      <Button variant={pane===n?'default':'outline'} aria-pressed={pane===n} onclick={()=>pane=n}>{label}</Button>
    {/each}
  </div>
  {#if pane===0}
    <p class="reading">{item.story}</p>
    <dl><dt>这段历史里有谁？</dt><dd>{item.person}</dd><dt>时代或历史场所</dt><dd>{item.historical}</dd></dl>
  {:else if pane===1}
    <p class="muted">把每个步骤连起来。这是教学示意，不是对每件实物工序的逐步复原。</p>
    <ol class="process">{#each item.process as s,i}<li><span>{i+1}</span>{s}</li>{/each}</ol>
    {#if index===7}
      <section class="special" aria-label="五孔排水实验">
        <h3>翻盆底：五个孔有什么用？</h3>
        <p>故宫馆藏的一件同类海棠式花盆有五个渗水孔。先翻看示意盆底，数完再试验。</p>
        <div class="switches"><Button variant="outline" onclick={()=>{potBottom=!potBottom;pour=false;}}>{potBottom?'翻回盆面':'翻到盆底'}</Button></div>
        {#if potBottom}
          <div class="basin" aria-label="教学示意：五个排水孔">
            {#each holes as [x,y],i}
              <button type="button" class:plugged={plugged.includes(i)} style:left={x+'%'} style:top={y+'%'} aria-pressed={plugged.includes(i)} aria-label={'堵住第 '+(i+1)+' 个孔'} onclick={()=>plug(i)}>{plugged.includes(i)?'堵':i+1}{#if pour && !plugged.includes(i)}<span aria-hidden="true">💧</span>{/if}</button>
            {/each}
          </div>
          <p class="muted">点孔可堵住或打开它。试试堵住一个孔，再把孔都堵住。</p>
          <div class="switches"><Button onclick={()=>pour=true}>模拟浇水</Button><Button variant="outline" onclick={()=>{plugged=[];pour=false;}}>重置孔位</Button></div>
          {#if pour}<p class="result" role="status">{plugged.length===5?'在这个模型里没有排水出口，多余的水留在盆里。':'还有 '+(5-plugged.length)+' 个出口。一个出口堵了，其他孔仍能让多余水分流到盆托。'}</p>{/if}
        {/if}
        <p class="muted"><strong>能推测什么？</strong> 分布在不同位置的孔，可能让排水更分散，也不容易因一个孔堵塞就断掉所有通路。孔径、土和底部形状也影响排水；这是功能模型，不是「五个最优」的实测。</p>
        <p class="muted"><strong>不能直接套用什么？</strong> 五孔来自故宫同类实物记录。国博这件的在线藏品说明未写孔数，古人为何恰好选五个也没有定论。</p>
        <Button href="https://www.dpm.org.cn/collection/ceramic/226903.html" target="_blank" rel="noreferrer" variant="outline">核对故宫同类器</Button>
      </section>
    {/if}
    {#if index===2}
      <section class="special" aria-label="铭文研究实验">
        <h3>换研究任务，换证据</h3>
        <p>想象两个展柜：A 是有两字铭文的子龙鼎，B 是另一件无字、但保留明显铸造痕迹的大鼎。你会先查谁？</p>
        <div class="switches">{#each researchQuestions as q,n}<Button variant="outline" aria-pressed={researchChoice===n} onclick={()=>researchChoice=n}>{q.name}</Button>{/each}</div>
        {#if researchChoice>=0}<p class="result" role="status">{researchQuestions[researchChoice].use}</p>{/if}
      </section>
    {/if}
    {#if index===5}
      <DocentGuard />
      <section class="special" aria-label="武士石刻修复师工作台">
        <h3>修复师工作台：石头为何会有颜色？</h3>
        <p>从外观看到的线索开始。点开不同层，分清石料、凿出的形、涂上的颜色。</p>
        <div class="switches">{#each carvingLayers as d,i}<Button variant="outline" aria-pressed={layer===i} onclick={()=>layer=i}>{d.title}</Button>{/each}</div>
        {#if layer>=0}<p class="result" role="status">{carvingLayers[layer].content}</p>{/if}
        <dl>
          <dt>铠甲和剑</dt><dd>明光铠、头盔和拄剑的动作，是武士身份线索。看胸前护甲和上下长短不一的裙甲。</dd>
          <dt>龙、凤、鹿、牛</dt><dd>原来是一对：一件肩立凤鸟、脚踩卧牛；另一件肩有青龙、脚踏麋鹿。可把它们理解为神异守护形象的一部分，不编造成固定的动物密码。</dd>
          <dt>王处直是谁？</dt><dd>他是唐末五代的藩镇将领，是墓主人，不是石刻中这个武士的已知姓名。两像原来分列甬道两侧。流失之后，一件经交涉归还，另一件由收藏家安思远捐献回国，现在一对均由国博收藏。</dd>
        </dl>
        <Button href="https://www.chnmuseum.cn/portals/0/web/zt/202407hshtg/" target="_blank" rel="noreferrer" variant="outline">查看馆方两像资料</Button>
      </section>
    {/if}
    {#if index!==5 && index!==7}<DocentBuild {index}/>{/if}
    <h3>换一个条件试试</h3>
    <div class="switches">{#each item.lab as choice,i}<Button variant="outline" aria-pressed={lab===i} onclick={()=>lab=i}>{choice}</Button>{/each}</div>
    {#if lab>=0}<p class="result" role="status">{item.results[lab]}</p>{/if}
  {:else}
    <p class="muted">把线索放进正确的档案格。文物「在哪里」并不是只有一个答案。</p>
    {#if mapStep<mapKeys.length}
      <p class="clue">线索 {mapStep+1} / 3：{placeClues[mapStep]}</p>
      <div class="switches">{#each locations as label,i}<Button variant="outline" onclick={()=>matchPlace(i)}>{label}</Button>{/each}</div>
    {/if}
    {#if mapCheck}
      <p class="result" role="status">{mapCheck.ok?'归档正确：'+locations[mapKeys[mapCheck.n]]+'。':'再想想：它是最早的来源、长期馆藏，还是我们这次看展的地方？'}</p>
    {/if}
    {#if mapStep===mapKeys.length}
      <dl>{#each [2,0,1] as i}<dt>{locations[mapKeys[i]]}</dt><dd>{placeClues[i]}</dd>{/each}</dl>
      <Button variant="outline" onclick={()=>{mapStep=0;mapCheck=null;}}>再整理一次</Button>
    {/if}
    <p class="muted">地点线索来自馆藏和这次前海展览资料；借展地点不代表今天每一件还在展出。对传世品，来源可能只知道窑口或旧藏，不等于有明确出土记录。</p>
  {/if}
</div>

<style>
  .kicker {margin:0;color:#785230;font-size:.875rem;font-weight:750;letter-spacing:.08em}
  h2 {margin:.3rem 0 .75rem;font-size:1.46rem;line-height:1.25;}
  h3 {margin:1rem 0 .4rem;font-size:1.1rem;}
  .switches {display:flex;flex-wrap:wrap;gap:.5rem;margin:.7rem 0;}
  .reading {font-size:1.07rem;}
  .muted {color:#506258;}
  dl {display:grid;gap:.22rem;background:#edf2e9;border-radius:1rem;padding:.8rem 1rem;}
  dt {font-weight:750;}
  dd {margin:0 0 .5rem;}
  .process {list-style:none;display:grid;gap:.5rem;padding:0;}
  .process li {display:flex;gap:.6rem;align-items:center;background:#eaf0e3;padding:.5rem .65rem;border-radius:.75rem;}
  .process li span {font-weight:800;color:#744a24;}
  .result,.clue {background:#e5eee7;border-radius:.75rem;padding:.65rem .8rem;}
  .clue {font-weight:750;}
  .special {padding:.85rem;border-radius:1rem;background:#f8eddc;border:1px solid #dbc8ac;margin:1rem 0;}
  .special h3 {margin-top:0;}
  .basin {position:relative;max-width:300px;height:180px;border:8px solid #5d4068;border-radius:38%;margin:1rem auto;background:radial-gradient(ellipse at center,#d7ecee,#87a9b4);}
  .basin button {position:absolute;transform:translate(-50%,-50%);height:44px;width:44px;border-radius:50%;border:2px solid white;background:#254958;color:white;font:inherit;font-weight:800;cursor:pointer;}
  .basin button:focus-visible {outline:3px solid #57324d;outline-offset:3px;}
  .basin button.plugged {background:#8b4f35;}
  .basin button span {position:absolute;right:-.65rem;bottom:-.55rem;font-size:.85rem;}
</style>
