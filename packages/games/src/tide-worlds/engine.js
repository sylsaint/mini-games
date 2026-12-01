export function start(page) {
 return {tiles:[...page.tiles],phase:{...page.initial},removed:[],mounts:{},returnTo:{},solved:false};
}
export function match(s,[op,a,b]) {
 if(op==='phase')return (s.phase[a]??0)===b;
 if(op==='attached')return !!s.mounts[a];
 const i=s.tiles.indexOf(a),j=s.tiles.indexOf(b);
 if(i<0||j<0)return false;
 return op==='right'?i%2===0&&j===i+1:op==='down'?i<2&&j===i+2:op==='diagonal'?i===0&&j===3:false;
}
const out=(state,message,changed=false)=>({state,message,changed});
function check(page,s,message){s.solved=page.goal.every(g=>match(s,g));return out(s,s.solved?page.win:message,true);}
const clone=s=>({tiles:[...s.tiles],phase:{...s.phase},removed:[...s.removed],mounts:{...s.mounts},returnTo:{...s.returnTo},solved:false});
export function action(page,old,event) {
 const i=event.i,j=event.j,a=old.tiles[i],b=old.tiles[j];
 if(old.solved||!a)return out(old,'');
 const s=clone(old);
 if(event.kind==='tap'){
  const t=page.actions[a];
  if(!t)return out(old,'这幅画可以移动。看看边缘与别的画有没有联系。');
  if(!event.keyboard&&Math.hypot(event.x-t.x,event.y-t.y)>t.r)return out(old,'这里还是远景。看看画中显眼的细节。');
  if(t.requires&&!t.requires.every(rule=>match(s,rule)))return out(old,t.blocked??'还需要接通另一幅画。');
  if(t.to){s.tiles[i]=t.to;s.returnTo[t.to]=a;return check(page,s,'画里的细节成了一张新画。');}
  s.phase[a]=((s.phase[a]??0)+1)%t.cycle;
  if(t.couple&&s.tiles.includes(t.couple)){
   const delta=t.delta??1;
   s.phase[t.couple]=((s.phase[t.couple]??0)+delta+t.cycle)%t.cycle;
   return check(page,s,delta<0?'两轮咬合，一正一反。':'相邻的机关跟着转了。');
  }
  return check(page,s,t.cycle===2?'画里的机关变了。':'机关转了一格。');
 }
 if(event.kind==='back'&&s.returnTo[a]&&!s.removed.includes(a)){s.tiles[i]=s.returnTo[a];return check(page,s,'回到远景。');}
 if(event.kind!=='move'||i===j||j<0||j>3||!Number.isInteger(j))return out(old,'');
 const peeled=page.peels[a];
 if(peeled&&!s.removed.includes(a)){
  if(b)return out(old,'这一画有两层。先把前景拖到空格里。');
  s.tiles[j]=peeled;s.removed.push(a);return check(page,s,'前景和背景分成了两幅画。');
 }
 if(page.mount[a]===b){
  const required=page.attachGate?.[a];
  if(required!==undefined&&(s.phase[a]??0)!==required)return out(old,'轮廓对不上。再看看纸偶的朝向。');
  // A layer stays transferable until the spatial setup is ready, avoiding an irreversible dead end.
  if(!page.goal.filter(g=>g[0]!=='attached').every(g=>match(s,g)))return out(old,'形状对了，但画面的空间还没接上。');
  s.tiles[i]=null;s.mounts[a]=b;return check(page,s,'两幅画叠成了新的画面。');
 }
 s.tiles[i]=b??null;s.tiles[j]=a;
 return check(page,s,b?'两幅画换了位置。':'画移到了新位置。');
}
