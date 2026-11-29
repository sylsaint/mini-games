export const tones=['#b95643','#dbad5b','#548d9a','#819f69'];
const T='#253028', edge='#745332', gold='#e9be75';
const A={
 bird:['M-45 18Q-39-7-59-20Q-37-20-26-8L-14-26-4-15 8-29 13-10 32-11 54-3 28 3Q42 23 8 19L-8 6-21 23Z','#bd8d49'],
 helm:['M-49 15Q-54-37-17-39Q0-53 20-36Q53-36 51 17L36 33 23 6H-26L-34 32Z','#8b8580'],
 armor:['M-86-18Q-62-49-30-43L-16-22H18L30-43Q65-47 83-17L93 21 68 36 51 19 43 80H-44L-51 18-69 36-94 17Z','#8b7c75'],
 sword:['M-6-64H6V-42H20V-35H6L4 69 0 82-6 66-7-35H-20V-42H-6Z','#b8bfaf'],
 boots:['M-29-28H-4V-4L-13 26H-49V11L-31 2ZM10-28H37V3L54 11V26H18L9 11Z','#6f6358'],
 beast:['M-74 14Q-86-5-53-22Q-29-44 22-18Q46-33 64-20L76-34 79-26 74-14 88-7 87 15 62 23 46 12Q13 36-38 26Z','#9e794f'],
 'mold-left':['M-31-58H14L-3-24 1 34 30 58H-20L-39 20Z','#ac7d50'],
 'mold-right':['M31-58H-14L3-24-1 34-30 58H20L39 20Z','#ac7d50'],
 'mold-core':['M-35-51H35L30 18 13 43H-13L-30 18Z','#d7ab68'],
 inlet:['M-35-9Q0-25 35-9L32 6Q0 25-32 6Z','#b79555'],
 spout:['M-26-7L24-12 31-3 25 5-26 9Z','#c1af75'],
 belly:['M-46 0Q-44-28 0-32Q47-26 48 0Q39 28 0 28Q-36 26-46 0Z','#a0b790'],
 loop:['M-40 23Q-48-18-30-29Q-18-42 0-29Q20-32 31-14L36 23H20L22 0Q14-14-2-12Q-23-14-27 2L-23 23Z','#b9a987'],
 lid:['M-33-8Q0-24 33-7L29 10H-27Z','#b9ad88'],
 deer:['M-34 2L-12-10H11L24-26 31-22 33-14 27-1 23 0 17 16 7 15 12 5-10 4-27 19H-36L-21 6Z','#dfbe74'],
 ruby:['M0-20 14-14 21 0 12 15 0 21-13 14-21 0-12-14Z','#ac4c45'],
 blue:['M0-25 17-10 22 4 0 25-22 3-18-10Z','#597eac'],
 pin:['M-58-3H-9L5-9 50-5 59 0 50 6 5 9-9 4H-58L-67 0Z','#caa34a'],
 'wing-left':['M25 10Q1 29-20 8L-27-12-13-9-11-24 6-15 13 2 25-3Z','#e5e2cc'],
 'wing-right':['M-25 10Q-1 29 20 8L27-12 13-9 11-24-6-15-13 2-25-3Z','#e5e2cc'],
 foot:['M-56-10Q0 5 56-10L63 10Q0 28-63 10Z','#526a8a'],
};
function geom(ctx,commands,c,stroke,weight=2){const p=new Path2D(commands);if(c){ctx.fillStyle=c;ctx.fill(p);}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=weight;ctx.stroke(p);}return p;}
function ell(ctx,x,y,rx,ry,c,s,weight=2){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(c){ctx.fillStyle=c;ctx.fill();}if(s){ctx.strokeStyle=s;ctx.lineWidth=weight;ctx.stroke();}}
function round(ctx,x,y,w,h,r,color,line,weight=1){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(color){ctx.fillStyle=color;ctx.fill();}if(line){ctx.strokeStyle=line;ctx.lineWidth=weight;ctx.stroke();}}
export const paper=(ctx,x,y,w,h,c)=>round(ctx,x,y,w,h,12,c);
export function words(ctx,s,x,y,opt={}){
 const {color='#f5e9cf',size=16,align='left',weight=650,max}=opt;
 ctx.fillStyle=color;ctx.font=weight+' '+size+'px system-ui,"PingFang SC",sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';
 if(max)ctx.fillText(s,x,y,max);else ctx.fillText(s,x,y);
}
function shade(ctx,top,bottom,y,h){const a=ctx.createLinearGradient(0,y,0,y+h);a.addColorStop(0,top);a.addColorStop(.45,top);a.addColorStop(1,bottom);return a;}
const mint='#89b59a';
function plate(ctx, x=210,y=410){ell(ctx,x,y,154,24,'#161d19','#3d4c3e');ell(ctx,x,y-5,143,19,'#35453b','#5c5e45');}
export function token(ctx,shape,x,y,scale=1,ghost=false,overlay=null){
 const data=A[shape];if(!data)return;
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 if(ghost){ctx.globalAlpha=.65;ctx.setLineDash([6,4]);}
 else {ctx.shadowColor='#060a0866';ctx.shadowBlur=9;ctx.shadowOffsetY=4;}
 const color=overlay??data[1]; geom(ctx,data[0],ghost?'#caa87823':shade(ctx,color,'#483d33',-58,146),ghost?'#e9c786': '#36382d',ghost?2.2:2.5);
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.setLineDash([]);
 if(!ghost){
  ctx.globalAlpha=.77;
  if(shape==='armor'){
    ell(ctx,-29,-13,15,14,'#c7a979','#4b382c');ell(ctx,29,-13,15,14,'#c7a979','#4b382c');
    for(const y0 of [28,43,58,72])geom(ctx,`M-40 ${y0}Q0 ${y0+9} 40 ${y0}`,null,'#f1d49a80',1.5);
    geom(ctx,'M-69 6-52-1-18 20 0 13 24 20 56-1 71 8 57 23 17 29 0 36-27 26-53 26Z','#bc8668','#573c2e',2);
  }
  if(shape==='helm'){
    geom(ctx,'M-25 0Q0-19 26 0L21 26 2 38-20 25Z','#d5a588','#63483a',2);
    geom(ctx,'M-19 8l14-2m11 0 13 2M-7 24q7 4 15 0',null,'#483830',2);
  }
  if(shape==='beast'){ell(ctx,70,-4,3,3,'#292c27');geom(ctx,'M-51 15q39 8 69-11m25-1 19 3',null,'#d5b68a',2);}
  if(shape==='bird'){ell(ctx,29,-6,2,2,'#3a4031');geom(ctx,'M-33-9l28 15m-33-7 21 13',null,'#f4d08d',2);}
  if(shape==='ruby'||shape==='blue'){geom(ctx,'M-12-6 0-14 12-4 0 4Z','#fff0c4a0');}
 }
 ctx.restore();
}
export function board(ctx, n, stage, completeParts=[], phaseReady=false){
 const sand='#7d583e', copper='#6d8f74', green='#608978', gl='#aec2aa';
 if(n===0){
   plate(ctx,210,392);
   geom(ctx,'M66 281Q99 295 137 261L179 243 186 195H238L245 240 285 260Q332 294 360 275Q330 365 230 379Q108 394 66 281Z',shade(ctx,'#c99459','#6a4836',215,165),'#ebc088',3);
   geom(ctx,'M182 187H239L234 217Q215 224 187 216Z','#cc9b65','#6f4b32',3);
   for(const x of [144,277]){ell(ctx,x,231,16,15,'#c4935f','#edc08a');ell(ctx,x,231,8,8,'#26382b');}
   ctx.save();ctx.beginPath();ctx.rect(134,266,145,82);ctx.clip();for(let i=-8;i<13;i++){
     geom(ctx,`M${128+i*17} 270 l77 78m-77-5 77-78`,null,'#765039',2);
   }ctx.restore();
 }else if(n===1){
   plate(ctx,210,418);
   geom(ctx,'M127 225L210 167 294 225V353L211 388 127 353Z',shade(ctx,'#78a28c','#29483a',180,209),'#b8c69c',3);
   geom(ctx,'M127 225l84 31 83-31m-82 33v130m-85-128 84 29 82-30m-166 33 84 30 82-31m-166 35 84 29 82-30',null,'#c3c69485',2);
   ell(ctx,210,207,58,39,phaseReady?'#1b352e':'#9cbd9b','#b7d8ac',3);
   ell(ctx,210,207,41,27,null,'#325c4d',2);
 }else if(n===2){
   plate(ctx,210,402);
   geom(ctx,'M94 212h232q-9 75-54 122l-18 9-9 60h-19l-10-60h-20l-13 60h-18l-7-60-15-8-19 55-17-7 10-68q-45-35-46-103Z',shade(ctx,copper,'#2c4434',200,210),'#c1bb87',3);
   geom(ctx,'M116 212v-45h34v45m120 0v-45h34v45M108 246h203m-167 31q65-31 143-1',null,'#a0ae80',3);
   ell(ctx,210,211,116,17,'#253e31','#a2a476',3);
   if(stage.type==='trace'){token(ctx,'mold-left',138,260,.93);token(ctx,'mold-right',282,260,.93);token(ctx,'mold-core',210,238,.93);}
 }else if(n===3){
   plate(ctx,210,413);
   geom(ctx,'M49 133q163-23 322 0l-22 256q-151 22-279-3Z','#778977','#c0b68b',4);
   geom(ctx,'M59 143q160-20 300 2l-34 226q-127 13-237-1Z','#293f34','#b8b28d',3);
   round(ctx,69,146,282,246,8,'#b2a080','#ebcfa1',2);
 }else if(n===4){
   plate(ctx,210,408);
   geom(ctx,'M59 288l22-20 4-32 20 16 17-21 15 9 17-40Q202 167 270 184Q326 187 352 224Q377 258 352 308l-11 53h-26l1-47-25 9-15 58h-26l-10-51-72-1-10 52h-29l-2-63-35-4-26-14Z',shade(ctx,green,'#2a4738',177,209),'#aec4a4',3);
   ell(ctx,103,272,5,4,'#1b2119',gold,1);
   geom(ctx,'M164 239q23 34 59 21t60-9m-113 34q29-38 56-3t89-12m-154-64q-11 31-34 56m199-37q32 34 2 58',null,'#d1b6789b',2.2);
   if(stage.type==='trace'){token(ctx,'inlet',272,205,.85);token(ctx,'spout',108,280,.85);token(ctx,'belly',237,310,.85);}
 }else if(n===5){
   const g=shade(ctx,'#9d8768','#584f41',85,380);
   geom(ctx,'M111 80h197l24 34v316l-22 37H107l-20-31V115Z',g,'#d6ae79',2);
   for(let x=109;x<314;x+=19)geom(ctx,`M${x} 105v331`,null,'#d0b28825',1);
   geom(ctx,'M190 143Q210 123 229 146L234 208 260 230 236 368 253 415H163L181 363 158 234 187 204Z','#6a5e4e66','#c7ab7b59',2);
   if(stage.type==='brush')for(const [name,x,y] of [['bird',210,120],['helm',210,181],['armor',210,265],['sword',230,330],['boots',184,374],['beast',210,425]])token(ctx,name,x,y,.86);
 }else if(n===6){
   plate(ctx,210,410);
   geom(ctx,'M118 390Q103 307 129 241Q149 199 186 220L214 232 238 162H285L295 247Q315 321 301 390Z',shade(ctx,'#aaa99c','#444d44',160,247),'#e1cf9d',3);
   geom(ctx,'M140 339q69 47 142 0m-145 20q74 36 143 1M195 229l47 50-51 49-53-53Z',null,'#cdbc8255',2);
   if(stage.type==='trace'){token(ctx,'lid',264,172,.85);token(ctx,'loop',145,224,.85);token(ctx,'deer',234,322,.85);}
 }else if(n===7){
   const ok=stage.title==='让水流进盆托';
   plate(ctx,210,436);ell(ctx,210,422,119,21,'#526b67','#a799c5',3);
   geom(ctx,'M88 255q-27-20-11-39 20-21 70-28l36-17 82 7 36 16q50 10 50 34-3 24-26 29l-43 141H137Z',shade(ctx,'#8182a7','#494061',215,196),'#bfb5cb',3);
   ell(ctx,210,238,130,42,'#8cadb1','#bfc9c3',3);
   geom(ctx,'M101 252q111 20 220 0l-30 95q-92 43-162 0Z','#617a82','#8fb3b9',2);
   for(const [x,y] of [[210,292],[161,260],[260,260],[264,330],[157,330]])ell(ctx,x,y,12,10,ok?'#294249':'#84725b','#c5b483',2);
 }else if(n===8){
   plate(ctx,210,384);
   geom(ctx,'M92 317Q66 225 115 187Q142 163 179 190L210 161 241 190Q278 163 305 187Q355 225 328 317L290 345H130Z',shade(ctx,'#dec47b','#72594a',167,198),'#f0cf83',3);
   for(let x=113;x<310;x+=16)geom(ctx,`M${x} 230q4 65 0 101`,null,'#f4dca257',1);
   geom(ctx,'M210 171v185m-111-90q111 44 223 0M96 320q114 34 228-2',null,'#eac577',1.5);
   token(ctx,'ruby',149,214,.9);token(ctx,'blue',142,291,.9);
 }else{
   plate(ctx,210,405);
   geom(ctx,'M128 202H295l-10 29Q328 252 329 312q2 43-49 66l-13 7H154l-13-7q-49-21-49-66 0-53 47-83Z',shade(ctx,stage.type==='brush'&&phaseReady?'#4869a8':'#748095','#202b44',202,192),'#c8cbb7',3);
   ell(ctx,210,202,83,12,'#243249','#c9bc9a',2);geom(ctx,'M114 310q47-22 98 1t97 3m-171 32q44-13 79 3t69-3',null,'#e1b77095',2);
   if(stage.type==='brush'){token(ctx,'wing-left',127,230,.85);token(ctx,'wing-right',293,230,.85);token(ctx,'foot',210,390,.85);}
 }
}
export const strokeColors={rope:'#eac278',water:'#83d3f0',melt:'#f3a450',abrasive:'#c5e7a8',drain:'#9edce1'};
