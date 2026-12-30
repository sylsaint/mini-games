<script>import './learning.css';
import Button from '@yoyo/ui/button';
import RecordJournal from './RecordJournal.svelte';</script>
<svelte:head><title>英语 · 悠悠的学习之旅</title></svelte:head>

    <div class="learning-page"><div class="page">
      <header class="topbar">
        <a class="wordmark" href="/learning/">✳ 悠悠的学习之旅</a
        ><a class="back" href="/">← 游戏大厅</a>
      </header>
      <main>
        <nav class="breadcrumb">
          <a href="/learning/">学习地图</a><span>/</span><span>英语</span>
        </nav>
        <section class="subject-heading" style="--card: #d9d2f1">
          <span class="subject-icon" aria-hidden="true">Aa</span>
          <div>
            <p class="eyebrow">听说 · 阅读 · 词句</p>
            <h1>英语小世界</h1>
            <p>在熟悉的生活中，发现新的语言。</p>
          </div>
        </section>
        <section class="featured">
          <div>
            <p class="eyebrow">四年级上册 · 沪教版（深圳）</p>
            <h2>小熊点灯船</h2>
            <p>陪小熊拼单词、点亮灯塔。可以按单元练习，也可以把纸上的错题号带上船。</p>
          </div>
          <Button href="/games/bear-spelling/" data-sveltekit-reload>开始默写 →</Button>
        </section>
        <RecordJournal subject="english" />
      </main>
      <footer>
        一点点发现，一步步成长。<span>不和别人比，只看见自己的进步。</span>
      </footer>
    </div>
  
</div>
