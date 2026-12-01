<script>
 import {names} from './levels.js';
 import {picture} from './world-art.js';
 let {page, board, send, clickMove=false, picked=$bindable(null)}=$props();
 let gesture;
 let ghost=$state(null);
 let over=$state(null);
 function choose(i,shift=false,keyboard=false,x=128,y=128){
  if(board.solved)return;
  if(picked!==null&&picked!==i){send({kind:'move',i:picked,j:i});picked=null;return;}
  if(clickMove||shift){if(board.tiles[i])picked=picked===i?null:i;return;}
  send({kind:'tap',i,x,y,keyboard});
 }
 function begin(e,i){
  if(e.button!==0||board.solved||gesture||!board.tiles[i])return;
  const node=e.currentTarget, box=node.getBoundingClientRect();
  gesture={i,node,box,id:e.pointerId,x:e.clientX,y:e.clientY,shift:e.shiftKey,moved:false};
  node.setPointerCapture(e.pointerId);
 }
 function findCell(e){
  const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-slot]');
  return cell?Number(cell.getAttribute('data-slot')):null;
 }
 function slide(e){
  const g=gesture;
  if(!g||g.id!==e.pointerId)return;
  if(!g.moved&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<10)return;
  g.moved=true;
  const a=board.tiles[g.i], p=page.peels[a];
  ghost={x:e.clientX-(g.x-g.box.left),y:e.clientY-(g.y-g.box.top),w:g.box.width,slot:g.i,art:picture(p&&!board.removed.includes(a)?p:a,board.phase[a])};
  over=findCell(e);
 }
 function end(e){
  const g=gesture;
  if(!g||g.id!==e.pointerId)return;
  gesture=null;ghost=null;over=null;
  if(e.type==='pointercancel')return;
  if(g.moved){
   const j=findCell(e);picked=null;
   if(j!==null)send({kind:'move',i:g.i,j});
  }else choose(g.i,g.shift,false,(e.clientX-g.box.left)*256/g.box.width,(e.clientY-g.box.top)*256/g.box.height);
 }
</script>
<svelte:window onkeydown={e=>{if(e.key==='Escape')picked=null;}}/>
<div class="grid" class:solved={board.solved} aria-label="四格画板">
 {#each board.tiles as id,i (i)}
  <div class="slot" class:over={over===i&&ghost?.slot!==i} data-slot={i}>
   {#if id}
    <button type="button" class="piece" class:picked={picked===i} class:source={ghost?.slot===i} data-piece={id} aria-label={names[id]} aria-disabled={board.solved}
     onpointerdown={e=>begin(e,i)} onpointermove={slide} onpointerup={end} onpointercancel={end}
     onclick={e=>{if(e.detail===0)choose(i,e.shiftKey,true);}}>
      <span class="paint">{@html picture(id,board.phase[id],board.solved)}</span>
      {#if page.peels[id]&&!board.removed.includes(id)}
       <span class="paint layer" aria-hidden="true">{@html picture(page.peels[id])}</span>
      {/if}
      <span class="tag">{names[id]}</span>
    </button>
    {#if board.returnTo[id]&&!board.solved&&!board.removed.includes(id)}
     <button class="back" aria-label={'退出'+names[id]+'的近景'} type="button" onclick={()=>{picked=null;send({kind:'back',i});}}>↶</button>
    {/if}
   {:else}
    <button class="empty" type="button" aria-label={'空画格 '+(i+1)} tabindex={picked===null?-1:0} onclick={()=>{if(picked!==null)choose(i);}}>✧</button>
   {/if}
  </div>
 {/each}
</div>
{#if ghost}<div class="ghost" style:left={ghost.x+'px'} style:top={ghost.y+'px'} style:width={ghost.w+'px'} aria-hidden="true">{@html ghost.art}</div>{/if}
<style>
 .grid{width:100%;aspect-ratio:1;display:grid;grid-template:repeat(2,minmax(0,1fr))/repeat(2,minmax(0,1fr));gap:5px;background:#101d22;border:1px solid #c5a2749e;padding:6px;border-radius:9px;isolation:isolate}
 .slot{position:relative;min-width:0;min-height:0;border:1px dashed #bba27850;background:repeating-linear-gradient(45deg,#ffffff04 0 1px,transparent 1px 7px)}
 .slot.over{outline:2px solid var(--world,#f3c889)}
 button{font:inherit;color:inherit}
 .piece,.empty{touch-action:none;position:relative;display:block;border:0;padding:0;width:100%;height:100%;background:none;overflow:hidden}
 .piece{cursor:grab;user-select:none;-webkit-user-select:none}
 .piece:focus-visible,.empty:focus-visible,.piece.picked{outline:3px solid #ffe1a7;outline-offset:-3px}
 .piece.source{opacity:.4}.solved .piece{cursor:default}.empty{color:#bb9b6d90;font-size:24px;cursor:pointer;touch-action:manipulation}.empty[tabindex="-1"]{cursor:default}
 .paint{inset:0;position:absolute;pointer-events:none}
 .paint :global(svg),.ghost :global(svg){width:100%;height:100%;display:block}
 .ghost{position:fixed;z-index:30;aspect-ratio:1;pointer-events:none;background:#152524b0;box-shadow:0 15px 25px #0006;opacity:.91;transform:rotate(-2deg)}
 .back,.tag{position:absolute;z-index:2;bottom:6px;border-radius:4px;background:#142826e8;color:#fff2d0;font-size:11px;padding:3px 6px}
 .back{right:5px;border:1px solid #a78e61;min-width:32px;min-height:28px;cursor:pointer;padding:1px 4px}.tag{left:5px;pointer-events:none}
 .solved{animation:arrive .6s ease-out}.grid :global(.pulse){animation:pulse 1.4s ease-in-out infinite alternate}.grid :global(.flow){stroke-dasharray:7 12;animation:water .65s linear infinite}
 .grid :global(.shine){animation:shine 1.2s ease-out both}
 @keyframes arrive{from{filter:brightness(1.35)}to{filter:brightness(1)}}@keyframes pulse{from{opacity:.53}to{opacity:1}}@keyframes water{to{stroke-dashoffset:-19}}@keyframes shine{from{opacity:.23}to{opacity:1}}
 @media(prefers-reduced-motion:reduce){.solved,.grid :global(.pulse),.grid :global(.flow),.grid :global(.shine){animation:none}}
 @media(max-width:510px){.grid{padding:4px;gap:3px}.tag{font-size:9px;padding:2px 4px}}
</style>
