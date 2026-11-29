import { commissions } from './levels.js';
export const W=420,H=605;
export const STORE='yoyo-museum-canvas-v1';
export const blank=()=>({cleared:[],resume:0});
export function recover(raw){
  if(!raw||typeof raw!=='object')return blank();
  return {cleared:Array.isArray(raw.cleared)?[...new Set(raw.cleared.filter(i=>Number.isInteger(i)&&i>=0&&i<commissions.length))]:[],
    resume:Number.isInteger(raw.resume)&&raw.resume>=0&&raw.resume<commissions.length?raw.resume:0};
}
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function layout(parts){
  const order=parts.length===6?[3,0,5,2,1,4]:[1,2,0];
  const positions=parts.length===6?[[80,500],[210,500],[340,500],[80,559],[210,559],[340,559]]:[[80,532],[210,532],[340,532]];
  return order.map((idx,n)=>({idx,at:positions[n]}));
}
export function fitHit(part,point){return distance([part.x,part.y],point)<=33;}
export function advanceTrace(points,next,from,to,r=26){
  if(!from||!to)return next;
  let n=next;
  const span=distance(from,to),qty=Math.min(75,Math.max(1,Math.ceil(span/8)));
  for(let i=0;i<=qty&&n<points.length;i++){
    const t=i/qty,a=[from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t];
    if(distance(a,points[n])<=r)n++;
  }
  return n;
}
export function brushCells(zones){
  return zones.flatMap((z,zone)=>Array.from({length:12},(_,n)=>({x:z.x+(n%4+.5)*z.w/4,y:z.y+(Math.floor(n/4)+.5)*z.h/3,zone})));
}
export function markBrush(cells,visited,from,to,color){
  const span=distance(from,to),qty=Math.min(80,Math.max(1,Math.ceil(span/7)));
  for(let i=0;i<=qty;i++){
    const t=i/qty,a=[from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t];
    cells.forEach((c,j)=>{if(distance(a,[c.x,c.y])<=26)visited[j]=color});
  }
}
export function brushReady(cells,visited){
  const zones=[...new Set(cells.map(c=>c.zone))];
  return zones.every(zone=>cells.filter((c,i)=>c.zone===zone&&visited[i]).length>=7);
}
