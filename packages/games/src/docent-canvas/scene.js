import { board, token, words, paper, tones, strokeColors } from './art.js';
import { W,H,distance,layout,fitHit,advanceTrace,brushCells,markBrush,brushReady } from './play.js';

export function connectBench(canvas,{index,step,reduce=false,rubbingUrl,onState}) {
  const cx=canvas.getContext('2d',{alpha:false});
  if(!cx)return null;
  let controller=null,current=null,frame=0,complete=false,flash=0,color=0,traceCount=0,prev=null;
  let grab=null,hint=false,signal='',anim=0,rebound=null,celebration=0,resize;
  const placements=new Set();
  const paths=[];
  const cells=step.type==='brush'?brushCells(step.zones):[];
  const visited={};
  const tray=step.type==='assemble'?layout(step.parts):[];
  const ref=step.style==='rubbing'&&rubbingUrl?new Image():null;
  if(ref){ref.onload=()=>reschedule();ref.src=rubbingUrl;}
  const rads=step.type==='assemble'&&step.parts.length===6?.82:.87;
  const nozzle=()=>step.points[Math.min(traceCount,step.points.length-1)];
  const count=()=>step.type==='trace'?traceCount:step.type==='brush'?Object.keys(visited).length:placements.size;
  const max=()=>step.type==='trace'?step.points.length:step.type==='brush'?cells.length:step.parts.length;
  function send(text=signal){
    signal=text;
    onState({count:count(),max:max(),done:complete,message:signal});
  }
  function done(text){
    if(complete)return;
    complete=true;celebration=performance.now()+750;send(text);reschedule();
  }
  function point(e){const d=canvas.getBoundingClientRect();return [(e.clientX-d.left)*W/Math.max(1,d.width),(e.clientY-d.top)*H/Math.max(1,d.height)];}
  function clearActive(){grab=null;prev=null;controller=null;}
  function down(e){
    if(e.button>0||controller!==null||complete)return;
    const p=point(e);controller=e.pointerId;current=p;prev=p;
    e.preventDefault();
    try{canvas.setPointerCapture(e.pointerId);}catch{/* synthetic test pointer */ }
    if(step.type==='assemble'){
      const nearest=tray.find(x=>!placements.has(x.idx)&&distance(x.at,p)<48);
      if(nearest){grab=nearest;send('拿起 '+step.parts[grab.idx].name+'。拖到作业台的轮廓上。');}
      else send('从底部工具盘抓起一件，再拖到作业台。');
    }else if(step.type==='trace'){
      if(distance(p,nozzle())>33){controller=null;prev=null;send('从发亮的节点开始，可以中途松手再接着走。');return;}
      grab=true;
      traceCount=advanceTrace(step.points,traceCount,p,p);
      send('沿亮起的路线前进。');
      if(traceCount===step.points.length)done('这条路线接通了。');
    }else if(cells.some(c=>distance(p,[c.x,c.y])<39)){
      grab=true;stroke(p,p);send('轻扫有效区域，别漏下一块。');
    }else{
      controller=null;prev=null;send('把刷子放在虚线区域内，再来回移动。');
    }
    reschedule();
  }
  function stroke(a,b){
    const c=step.style==='glaze'?'#2e63ad':step.style==='paint'?tones[color]:'#ebd49c';
    markBrush(cells,visited,a,b,c);
    if(paths.length<1500)paths.push({a,b,c});
    if(brushReady(cells,visited))done(step.style==='rubbing'?'拓片显出来了。':'每个区域都刷到了。');
  }
  function move(e){
    if(e.pointerId!==controller||!grab||complete)return;
    e.preventDefault();
    const p=point(e);current=p;
    if(step.type==='trace'){
      const newCount=advanceTrace(step.points,traceCount,prev,p);
      if(newCount!==traceCount){
        traceCount=newCount;send('路线已接过 '+Math.max(0,traceCount-1)+' 个节点。');
        if(traceCount===step.points.length)done(step.material==='drain'?'五个出口都疏通了。':'路线接通了。');
      }
    }else if(step.type==='brush'){stroke(prev,p);if(!complete)send();}
    prev=p;reschedule();
  }
  function finish(e,canceled=false){
    if(e.pointerId!==controller)return;
    if(step.type==='assemble'&&grab){
      const part=step.parts[grab.idx],p=point(e);
      if(!canceled&&fitHit(part,p)){
        placements.add(grab.idx);flash=performance.now()+300;
        send(part.name+'已吸附。');if(placements.size===step.parts.length)done('全部部件已复位。');
      }else{
        rebound={idx:grab.idx,from:current??grab.at,to:grab.at,begin:performance.now()};
        send(canceled?'部件已回到工具盘。':'还没对上，部件弹回工具盘。不扣分，可以再试。');
      }
    }
    clearActive();reschedule();
  }
  const up=e=>finish(e), cancel=e=>finish(e,true);
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',cancel);
  function background(time){
    const g=cx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#354438');g.addColorStop(.65,'#243329');g.addColorStop(1,'#1b2924');
    cx.fillStyle=g;cx.fillRect(0,0,W,H);
    for(let x=14;x<W;x+=22)for(let y=40;y<H;y+=22){cx.fillStyle=((x*17+y*7)%7===0)?'#dfc99533':'#c6cebc19';cx.fillRect(x,y,1.25,1.25);}
    cx.strokeStyle='#a488614d';cx.lineWidth=1;cx.beginPath();cx.roundRect(12,49,396,416,18);cx.stroke();
    cx.fillStyle='#e1b574';cx.fillRect(20,20,11,5); words(cx,'修复作业台',39,23,{size:15,color:'#f0d8a6'});
    words(cx,`${String(index+1).padStart(2,'0')} · ${complete?'封存完成':'正在修复'}`,397,23,{align:'right',color:'#b1caaf',size:14});
    cx.lineWidth=2;cx.strokeStyle='#d3b685a0';for(const [x,y] of [[22,61],[397,61],[22,453],[397,453]]){cx.beginPath();cx.arc(x,y,3,0,Math.PI*2);cx.stroke();}
    cx.fillStyle='#0f1e1ac0';cx.beginPath();cx.roundRect(12,476,396,116,16);cx.fill();
    if(step.type!=='assemble'){
      words(cx,step.type==='brush'?'像用刷子一样连续移动':'从亮起的节点按住拖动',W/2,509,{align:'center',color:'#eed8a5',size:16});
      words(cx,step.type==='brush'?'覆盖各个区域即可，不限时':'可以松手，从当前亮点接着走',W/2,545,{align:'center',color:'#b1c6b2',size:14});
    }
  }
  function canDrawParts(time) {
    const finishSet=step.parts;
    for(const [i,p] of finishSet.entries()){
      token(cx,p.shape,p.x,p.y,rads,!placements.has(i));
      if(!placements.has(i)&&(hint||grab?.idx===i)){
        cx.beginPath();cx.arc(p.x,p.y,11,0,Math.PI*2);cx.fillStyle=grab?.idx===i?'#ffdf96d0':'#1a302ccc';cx.fill();
      }
    }
    for(const t of tray){
      if(placements.has(t.idx)||t.idx===grab?.idx||t.idx===rebound?.idx)continue;
      const p=finishSet[t.idx];
      paper(cx,t.at[0]-54,t.at[1]-22,108,54,'#28362c');
      token(cx,p.shape,t.at[0],t.at[1]-(step.parts.length===6?3:5),step.parts.length===6?.27:.4);
      words(cx,p.name,t.at[0],t.at[1]+23,{size:13,align:'center',color:'#f4e3b9',max:100});
    }
    if(grab&&current)token(cx,finishSet[grab.idx].shape,current[0],current[1],rads);
    if(rebound){
      const a=reduce?1:Math.min(1,(time-rebound.begin)/250),t=1-(1-Math.max(0,a))**3;
      token(cx,finishSet[rebound.idx].shape,rebound.from[0]+(rebound.to[0]-rebound.from[0])*t,rebound.from[1]+(rebound.to[1]-rebound.from[1])*t,rads*(1-t)+.35*t);
      if(a>=1)rebound=null;
    }
  }
  function canDrawTrace(time){
    const pts=step.points;
    cx.lineCap='round';cx.lineJoin='round';cx.beginPath();pts.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));
    cx.setLineDash([7,9]);cx.strokeStyle=hint?'#f9dfa1b0':'#f5ddb769';cx.lineWidth=hint?2.8:1.8;cx.stroke();cx.setLineDash([]);
    if(traceCount>0){
      cx.beginPath();pts.slice(0,traceCount).forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));
      if(grab&&!complete&&current&&distance(pts[traceCount-1],current)<112)cx.lineTo(...current);
      cx.strokeStyle=strokeColors[step.material];cx.shadowColor=strokeColors[step.material];cx.shadowBlur=8;cx.lineWidth=5;cx.stroke();cx.shadowBlur=0;
    }
    pts.forEach(([x,y],i)=>{
      if(i>=traceCount&&i!==traceCount&&i!==0&&i!==pts.length-1&&!hint)return;
      cx.beginPath();cx.arc(x,y,i===traceCount?12:6,0,Math.PI*2);cx.fillStyle=i<traceCount?strokeColors[step.material]:'#273b31';cx.fill();cx.strokeStyle=i===traceCount?'#ffe7a3':'#c5c7a77f';cx.lineWidth=2;cx.stroke();
      if(step.labels[i]&&(i===traceCount||i<traceCount||i===0||i===pts.length-1))words(cx,step.labels[i],x,y-20,{size:13,align:'center',color:'#fff1ce'});
    });
  }
  function canDrawBrush(){
    if(step.style==='rubbing'){
      const x=77,y=167,w=267,h=215;
      if(ref?.complete&&ref.naturalWidth){cx.drawImage(ref,0,0,ref.naturalWidth,ref.naturalHeight,x,y,w,h);}
      else{paper(cx,x,y,w,h,'#574b44');for(const [i,s] of ['虢 季 子 白','王 锡 车 马','铭 记 功 绩'].entries())words(cx,s,210,198+i*74,{align:'center',size:25});}
      for(const [i,c] of cells.entries()){
        if(visited[i])continue;const z=step.zones[c.zone];
        cx.fillStyle=hint?'#c3aa75f9':'#ccb98cfb';
        const w=z.w/4+1,h=z.h/3+1;cx.fillRect(c.x-w/2,c.y-h/2,w,h);
        cx.fillStyle='#3f382642';cx.fillRect(c.x-3,c.y-3,2,2);
      }
      for(const z of step.zones){cx.fillStyle=hint?'#e5b15a55':'#e5b15a28';cx.fillRect(z.x,z.y,z.w,z.h);cx.strokeStyle='#fff0bd95';cx.lineWidth=1;cx.setLineDash([4,5]);cx.strokeRect(z.x,z.y,z.w,z.h);cx.setLineDash([]);}
    } else {
      cx.save();cx.beginPath();
      if(step.style==='glaze')cx.ellipse(210,319,116,65,0,0,Math.PI*2);
      else {cx.ellipse(210,120,54,24,0,0,Math.PI*2);cx.ellipse(210,265,67,43,0,0,Math.PI*2);cx.ellipse(210,426,79,25,0,0,Math.PI*2);}
      cx.clip();
      for(const p of paths){cx.beginPath();cx.moveTo(...p.a);cx.lineTo(...p.b);cx.strokeStyle=p.c+'75';cx.lineWidth=23;cx.lineCap='round';cx.stroke();}
      cx.restore();
      for(const z of step.zones){cx.strokeStyle=hint?'#ffe9ac':'#f8deaa85';cx.lineWidth=1.4;cx.setLineDash([4,5]);cx.strokeRect(z.x,z.y,z.w,z.h);}
      cx.setLineDash([]);
    }
    if(grab&&current&&!complete){cx.beginPath();cx.arc(...current,23,0,Math.PI*2);cx.strokeStyle='#fff1c5';cx.lineWidth=2;cx.stroke();}
  }
  function render(t){
    frame=0;if(!cx)return;
    const deviceX=canvas.width/W,deviceY=canvas.height/H;cx.setTransform(deviceX,0,0,deviceY,0,0);
    background(t);board(cx,index,step,[...placements],complete);
    if(step.type==='trace')canDrawTrace(t);
    if(step.type==='assemble')canDrawParts(t);
    if(step.type==='brush')canDrawBrush();
    if(complete){
      const tm=reduce?0:Math.max(0,(celebration-t)/750);
      if(tm>0)for(let i=0;i<18;i++){
        const a=i*2.39,r=(1-tm)*130+10;
        cx.fillStyle=i%2?'#eec681':'#a0d6ad';cx.globalAlpha=tm*.87;cx.fillRect(210+Math.cos(a)*r,78+Math.sin(a)*r/3,3,3);
      }
      cx.globalAlpha=1;paper(cx,135,53,150,35,'#284b38');words(cx,'✓  工序完成',210,72,{align:'center',size:16,color:'#d8efbd'});
    }
    if(rebound||(!reduce&&t<celebration))reschedule();
  }
  function reschedule(){if(!frame)frame=requestAnimationFrame(render);}
  function size(){
    const d=canvas.getBoundingClientRect();if(d.width<=0)return;
    const ratio=Math.min(2,window.devicePixelRatio||1);
    const width=Math.round(d.width*ratio),height=Math.round(d.height*ratio);
    if(width!==canvas.width||height!==canvas.height){canvas.width=width;canvas.height=height;}
    reschedule();
  }
  resize=new ResizeObserver(size);resize.observe(canvas);size();send();
  return {
    setColor(x){color=x;},
    hint(){hint=!hint;reschedule();},
    alternate(){
      if(complete)return;
      if(step.type==='assemble'){
        const i=step.parts.findIndex((_,n)=>!placements.has(n));placements.add(i);
        if(placements.size===step.parts.length)done('全部部件已复位。'); else send('已复位：'+step.parts[i].name+'。');
      }else if(step.type==='trace'){
        traceCount++;
        if(traceCount>=step.points.length)done('路线接通了。');else send('已接到下一个节点。');
      }else {
        const zone=step.zones.findIndex((_,i)=>cells.some((c,n)=>c.zone===i&&!visited[n]));
        if(zone>=0){const z=step.zones[zone];for(const y of [z.y+z.h/5,z.y+z.h/2,z.y+z.h*4/5])stroke([z.x+3,y],[z.x+z.w-3,y]);}
        if(!complete)send('这块区域已刷过。');
      }
      reschedule();
    },
    destroy(){
      if(frame)cancelAnimationFrame(frame);
      resize.disconnect();canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',cancel);canvas.removeEventListener('lostpointercapture',cancel);if(ref)ref.onload=null;
    }
  }
}
