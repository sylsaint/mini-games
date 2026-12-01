import {newNames} from './advanced.js';
const I='#20343b',Gold='#ffe1a3',cyan='#a6f2d5';
const rect=(x,y,w,h,t,s='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+t+'" stroke="'+s+'" stroke-width="2"/>';
const path=(d,t='none',s=I,w=2)=>'<path d="'+d+'" fill="'+t+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const dot=(x,y,r,t,s='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+t+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const group=(t,a)=>'<g transform="'+t+'">'+a+'</g>';
const turn=(n,a)=>group('rotate('+n*90+' 128 128)',a);
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const full=a=>'<svg viewBox="0 0 256 256" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+a+'</svg>';
const colors=[
 ['#526f53','#9cb989','#ecba7b'], ['#513d3c','#ab825f','#e5ad64'],
 ['#678d9a','#bad5da','#d6a283'], ['#755264','#cd9b91','#f6c49a'],
 ['#504862','#ba8b68','#efd097'], ['#1e4552','#609a92','#9ce2cf']
];
const theme={
 rootBed:0,wateredRoot:0,sprinkler:0,cistern:0,pollenDesk:0,bloomReceiver:0,growFilter:0,
 driver:1,pinion:1,escapement:1,runningEsc:1,weightBox:1,bellTower:1,gearClutch:1,
 snowTurnA:2,snowTurnB:2,snowExit:2,snowStart:2,snowLift:2,snowCrate:2,counterHoist:2,liftGate:2,
 shadowDesk2:3,mirrorStage:3,reverseScreen:3,paperMoonBox:3,secondLamp:3,finalScreen:3,
 rightSun:4,leftSun:4,shadowDial:4,shadowStamp:4,sevenStarBox:4,skyLens:4,atlasMap:4,
 bottomReceiver:5,pulseSource:5,activePulse:5,hydroTurn:5,deepPipe:5,messageBox:5,surfaceLock:5,halfbell:5,openHatch:5
};
function texture(id,t){
 const [dark,light,ink]=colors[t];
 const strokes=many(16,i=>path('M'+((i*89+10)%261-12)+' '+(i*16+21)+'l23 -9t22 0','none',ink,.65));
 const depth=rect(0,0,256,256,dark)+path('M0 171L100 47L161 108L256 29V256H0Z',light+'4d','none')+path('M0 227Q59 162 129 195Q210 134 256 201V256H0Z',light+'44','none');
 let s='';
 if(t===0)s=path('M0 72H256M38 0V256M217 0v256m-90 -256v256','none',light,2)+many(5,i=>path('M'+(40+i*42)+' 236q-32 -32 -17 -51q13 2 17 51m0 -4q9 -37 27 -49q6 20 -27 49',light+'7a',dark,1));
 if(t===1)s=rect(14,13,229,227,'none',ink,9)+many(12,i=>path('M12 '+(20+i*20)+'h12m207 0h12','none',ink,1));
 if(t===2)s=path('M0 224L82 65l42 75l56 -93l76 139v70H0Z',light+'aa','none')+path('M42 144l40 -79l32 59l-20 -7l-10 13l-11 -12Z','#eae8d7','none');
 if(t===3)s=path('M0 0h256v26Q188 51 128 31Q60 52 0 24Z','#613d51',ink,1)+path('M13 31V256M243 31v225','none',light,2);
 if(t===4)s=path('M0 221Q72 167 146 213Q204 246 256 199v57H0Z','#c4916a','none')+many(28,i=>dot((i*73)%239+8,(i*37)%190+7,i%6?1:2,Gold+'99'));
 if(t===5)s=path('M0 215L65 169l35 21l42 -28l79 30l35 -12v76H0Z','#34737b','none')+many(15,i=>dot((i*73)%238+9,(i*54)%234+8,2+i%4,'none','#9fd6c880',1));
 return depth+'<g opacity=".51">'+strokes+'</g>'+s+rect(3,3,250,250,'none',ink+'8c',4);
}
const halo=(x,y,r=36)=>dot(x,y,r,Gold+'28',Gold+'8c',1.6)+dot(x,y,r-9,Gold+'17','none');
const ring=(x,y,r,t)=>dot(x,y,r,t,I,3)+dot(x,y,r-7,'none',Gold+'95',1.5);
const route=(d,t,go=false)=>path(d,'none',I,24)+path(d,'none',t,16)+path(d,'none','#283f47',8)+(go?'<g class="pulse">'+path(d,'none',t===cyan?'#c3ffe8':Gold,4)+'</g>':'');
const angle='M128 0V92Q128 128 164 128H256';
const spinMark=()=>ring(128,128,22,'#4b5351')+path('M118 128h20m-10 -10v20','none',Gold,2.4);
const pointer=(n,paint=Gold)=>turn(n,path('M128 157V66l-12 16m12 -16l12 16','none',paint,4));
const rotate=(phase,t)=>ring(128,128,69,t)+many(8,i=>group('rotate('+45*i+' 128 128)',path('M128 65v10','none',i%2?'#dac4a7':Gold,i%2?1:3)))+pointer(phase)+ring(128,128,10,'#675954');
const glyph=(x,y,scale=1)=>group('translate('+x+' '+y+') scale('+scale+')',path('M0 -16Q2 -3 16 0Q2 2 0 16Q-2 2 -16 0Q-2 -2 0 -16Z',Gold,'none'));
const letter=()=>group('translate(128 128) rotate(-7)',rect(-35,-23,70,46,'#d5b18f',I,4)+path('M-33 -22L0 2L33 -22M-33 22L-9 0M33 22L9 0','none','#975c57',1.5)+dot(0,3,10,'#873f52',Gold,1.3));
const chest=(lid,body)=>rect(49,86,158,94,body,I,8)+path('M48 102L73 70h110l24 32Z',lid)+rect(111,113,35,24,'#958573',I,3)+path('M61 148H197M73 83h111','none',Gold+'90',2);
const fox=n=>group('translate(128 129) scale('+(n?-1:1)+' 1)',path('M-70 -4l36 -11l9 -35l22 28l26 -20l4 40q35 1 65 32q-43 17 -102 10q-29 -11 -60 -44Z','#422e45',Gold,2.5)+dot(-32,-8,3,Gold)+path('M55 15q20 -3 37 15q-13 8 -26 8Z','#a58176','none'));
const seven=()=>many(7,i=>glyph([81,101,141,157,170,135,108][i],[139,105,116,80,130,158,167][i],i===3?.72:.39));
const root=wet=>path('M0 159Q52 138 105 156Q157 179 256 153V256H0Z',wet?'#685c4c':'#8c7053')+many(21,i=>dot((i*73)%256,160+(i*27)%100,1.5,'#d7b58b66'))+path('M128 96Q127 136 132 157T119 218m12 -31l-24 28m24 -36l26 29m-25 -51q-42 -4 -62 38','none',wet?'#f5d99c':'#d0a376',3.6);
const bell=()=>path('M76 167q19 -13 21 -39V99Q100 75 128 70Q154 75 160 99v30q4 24 20 39Z','#cf9a58',I,3)+path('M77 168q54 21 103 0','none',Gold,4)+dot(128,176,10,'#f3d289',I,2);
const gear=(r,n,large)=>turn(n,many(8,i=>group('rotate('+i*45+' 128 128)',rect(118,128-r-10,20,20,i===0?Gold:'#b97c4d',I,2)))+ring(128,128,r,large?'#ab764e':'#8f6a58')+path('M128 61v134M63 128h133','none','#6c5148',7)+pointer(0)+ring(128,128,13,'#67564b'));
const hang=(x,y)=>railCar(x,y);
function railCar(x,y){return group('translate('+x+' '+y+')',path('M-22 -12H22l5 22H-27Z','#ac5d50',I,2)+rect(-17,-7,35,10,'#ffd69b',I,2)+path('M0 -26v14','none',I,3));}
const station=(x,y)=>group('translate('+x+' '+y+')',path('M-34 32v-44L0 -43l44 31v44Z','#977d6b',I,3)+path('M-43 -12L0 -48l52 35','none','#e0e5da',7)+rect(-23,-3,15,17,Gold,I)+rect(9,-3,21,31,'#d3a669',I));
function overlay(id,n){
 if(id==='pollenCard')return full(ring(128,128,52,'#e8b46c50')+many(16,i=>dot(95+(i*29)%66,99+(i*19)%60,2+i%4,Gold,'#c6835d',.9)));
 if(id==='hammer')return full(group('rotate(-27 128 128)',rect(121,104,14,91,'#935a4b',I,5)+rect(83,76,91,35,'#e2ad70',I,7)));
 if(id==='liftWeight')return full(path('M115 81q0 -18 12 -18t14 18','none',Gold,6)+rect(95,81,68,83,'#786b60',Gold,8)+path('M109 111h40m-40 14h40','none','#cbaf83',2));
 if(id==='cutFox')return full(fox(n));
 if(id==='paperMoon')return full(halo(128,128,68)+dot(128,128,49,'#f7d59d','#714751',3)+dot(142,113,34,'#ab7986')+glyph(153,140,.4));
 if(id==='sevenStars')return full(ring(128,128,72,'#62637b70')+seven());
 if(id==='lastLetter')return full(letter());
 return null;
}
export function advancedPicture(id,n=0,ok=false){
 if(!Object.hasOwn(newNames,id))return null;
 const layer=overlay(id,n);if(layer)return layer;
 const t=theme[id], [dark,light,ink]=colors[t];
 let a='';
 switch(id){
 case 'cistern':a=route('M128 128H256',cyan,ok)+rect(47,57,104,140,'#7dbbab',I,12)+rect(56,71,84,110,'#5f827e',Gold,9)+path('M56 103q45 13 84 0v78H56Z','#83c8b5','none');break;
 case 'sprinkler':a=turn(n,route(angle,cyan,ok))+spinMark();break;
 case 'rootBed':case 'wateredRoot':a=route('M128 0V125',cyan,ok)+root(id==='wateredRoot')+ring(128,128,28,id==='wateredRoot'?'#afcd9d':'#777e63')+path(id==='wateredRoot'?'M115 126l9 8l15 -18':'M116 128h24m-12 -12v24','none',Gold,4);break;
 case 'pollenDesk':a=chest(light,'#ae9f74');break;
 case 'growFilter':a=rect(49,55,158,147,'#748974',I,11)+rect(61,67,135,124,n?Gold:'#ce9caa',I,6)+path('M60 129h138M128 67v124','none',I,2)+(n?path('M128 118L256 96v63l-128 -20Z','#ffe3a669','none'):'');break;
 case 'bloomReceiver':a=path('M0 116l136 -12v49L0 144Z',ok?Gold+'72':'#1b45422e','none')+path('M49 124Q108 60 190 111q23 39 -29 72q-57 28 -112 -59Z',ok?'#b3cb7c':'#71864c',I,3)+path('M52 125q66 28 134 -5','none',Gold,3)+(ok?halo(142,132)+dot(142,134,13,'#efc79c',I,2):'');break;
 case 'driver':case 'pinion':a=gear(id==='driver'?100:83,n,id==='driver');break;
 case 'escapement':case 'runningEsc':a=route('M128 0v84',ink,ok)+ring(128,128,52,light)+(ok?'<g class="pulse">':'')+path('M72 101l20 27h72l20 -27m-56 27v63','none',I,9)+(ok?'</g>':'');break;
 case 'weightBox':a=chest(light,'#9f7058');break;
 case 'gearClutch':a=rotate(n,'#8f6750')+(ok?path('M198 128h58','none',Gold,5):'');break;
 case 'bellTower':a=path('M20 219V109l108 -76l108 76v110Z','#8c6a59',I,3)+path('M0 128h87','none',ink,5)+bell()+(ok?'<g class="pulse">'+path('M16 90q55 91 0 128m228 -128q-55 91 0 128','none',Gold,2)+'</g>':'');break;
 case 'snowStart':a=station(82,160)+route('M94 128h162',ink,ok)+(!ok?hang(167,151):'');break;
 case 'snowTurnA':case 'snowTurnB':a=turn(n,route(angle,ink,ok))+spinMark();break;
 case 'snowExit':a=station(90,158)+route('M256 128H106',ink,ok)+(ok?'<g class="pulse">'+hang(109,154)+'</g>':'');break;
 case 'snowLift':case 'liftGate':a=path('M42 204V111Q50 50 128 50q78 0 86 61v93Z','#6f8790',I,3)+rect(87,99,83,105,id==='liftGate'?'#233f4b':'#aabdc2',I,4)+route('M128 196v60',ink,ok)+ring(128,128,25,id==='liftGate'?'#d7b285':'#8f9d9d')+(ok?hang(127,145):'');break;
 case 'snowCrate':a=chest('#8e9b9b','#877c6d');break;
 case 'counterHoist':a=ring(128,130,55,'#7a8e92')+many(5,i=>rect(91,108+i*10,74,2,ink))+path(n?'M128 101V0m-13 13l13 -13l13 13':'M128 147v83m-13 -13l13 13l13 -13','none',Gold,5);break;
 case 'shadowDesk2':a=rect(42,52,172,157,'#bd9a87',I,10)+path('M51 70l151 122m-151 0L202 70','none','#825f6f',1.5);break;
 case 'mirrorStage':a=path('M12 128h69','none',Gold+'8c',3)+rect(74,51,117,157,'#b79aa2',Gold,20)+path('M87 151L178 72m-91 108l91 -79','none','#fbd3b6',3)+(ok?fox(0):'');break;
 case 'reverseScreen':a=rect(29,51,198,158,'#c8928a','#f2c79e',12)+path('M204 128h52','none',Gold+'a0',3)+(ok?fox(1):'<g opacity=".31">'+fox(1)+'</g>');break;
 case 'paperMoonBox':a=chest('#af8380','#885764');break;
 case 'secondLamp':a=path('M96 180v-51l34 -41l38 41v51Z','#835962',I,3)+rect(109,125,42,44,n?Gold:'#493548',I,5)+(n?path('M148 124L256 104v74l-108 -20Z',Gold+'77','none'):'');break;
 case 'finalScreen':a=rect(34,55,187,144,'#a86d79',ink,12)+turn(n,path('M128 128h128','none',Gold+'a0',4)+ring(128,128,57,'#653c58')+path('M181 119l24 9l-24 9','none',Gold,3))+(ok?dot(128,128,45,'#fce0af','#855c75',3):'');break;
 case 'leftSun':case 'rightSun':a=rotate(n,'#74677d');if(ok)a+=path(id==='leftSun'?'M128 128h128':'M0 128h128v128','none',Gold,4);break;
 case 'shadowDial':case 'shadowStamp':a=path('M128 0v72','none',Gold+'8e',3)+ring(128,128,58,'#856f75')+path('M78 151h100m-70 -18l20 -44l17 45Z','#c0957f',I,2)+(ok?path('M127 130l42 36','none',Gold,5):'');break;
 case 'sevenStarBox':a=chest('#ac8e79','#7e6671');break;
 case 'skyLens':a=rotate(n,'#4b536e')+(ok?path('M128 217v39','none',Gold,4):'');break;
 case 'atlasMap':a=rect(31,56,194,164,'#bd9377','#e9be91',9)+path('M128 0v69m-77 91q40 -37 71 0t79 -26','none',ink,2)+(ok?seven()+path('M81 139l20 -34l40 11l16 -36l13 50l-35 28l-27 9','none',Gold,2):'<g opacity=".45">'+seven()+'</g>');break;
 case 'pulseSource':case 'activePulse':a=route('M128 128h128',cyan,ok)+ring(128,128,58,'#4b7c7f')+many(3,i=>dot(128,128,18+13*i,'none',cyan,ok?3:1))+(ok?'<g class="pulse">'+glyph(128,128,.8)+'</g>':'');break;
 case 'hydroTurn':case 'deepPipe':a=turn(n,route(angle,cyan,ok))+spinMark();break;
 case 'bottomReceiver':a=route('M256 128h-104',cyan,ok)+path('M53 153q33 -46 101 -33q18 4 36 -17q6 38 -26 55q-59 35 -111 -5Z','#648da0',I,3)+dot(78,151,4,Gold)+(ok?'<g class="pulse">'+dot(91,140,66,'none',cyan,2)+'</g>':'');break;
 case 'messageBox':a=chest('#69908b','#516f76');break;
 case 'halfbell':a=route('M128 128h128',cyan,ok)+rect(60,64,132,133,'#5c8884',I,34)+path('M64 '+(n?159:103)+'q69 -17 124 0v22q-14 16 -35 18H98q-31 -4 -34 -18Z','#589a9a','none')+spinMark()+(n?dot(155,83,8,'none',cyan)+dot(94,97,6,'none',cyan)+dot(163,101,5,'none',cyan):'');break;
 case 'surfaceLock':case 'openHatch':a=route('M0 128h128',cyan,ok)+ring(128,128,64,id==='openHatch'?'#243d50':'#678286')+ring(128,128,27,id==='openHatch'?'#314d56':'#8ea998')+(ok?'<g class="pulse">'+letter()+'</g>':'');break;
 }
 return full(texture(id,t)+a);
}
