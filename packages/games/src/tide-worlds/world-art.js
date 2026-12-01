import {advancedPicture} from './advanced-art.js';
import {tideArt} from './tide-art.js';
const I='#253935',G='#f8d28b',L='#ecdbb5';
const path=(d,fill,stroke=I,w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const line=(d,s=I,w=2)=>path(d,'none',s,w);
const rect=(x,y,w,h,fill,s='none',a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+s+'" '+a+'/>';
const dot=(x,y,r,fill,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const group=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
const shift=(x,y,a)=>group('translate('+x+' '+y+')',a);
const turn=(n,body)=>group('rotate('+(n*90)+' 128 128)',body);
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const bg=(a,b,id)=>'<defs><linearGradient id="gr-'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient><pattern id="et-'+id+'" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-2 4L4 -2M2 8L8 2M6 10L10 6" stroke="#111b2a" stroke-width=".5" opacity=".22"/></pattern></defs>'+rect(0,0,256,256,'url(#gr-'+id+')');
const full=(body)=>'<svg viewBox="0 0 256 256" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const stars=(n=28)=>many(n,i=>dot((i*83+21)%247+4,(i*31+7)%170, i%5===0?1.85:.85,i%3?L:G));
const star=(x,y,k=1,col=G)=>group('translate('+x+' '+y+') scale('+k+')',path('M0 -17Q2 -3 17 0Q3 2 0 17Q-2 3 -17 0Q-3 -2 0 -17Z',col,'none'));
const petals=(x,y,k,col)=>group('translate('+x+' '+y+') scale('+k+')',many(7,i=>group('rotate('+i*360/7+')','<ellipse cy="-17" rx="9" ry="16" fill="'+col+'" stroke="#36584e" stroke-width="1.4"/>'))+dot(0,0,9,G,I,1.6)+dot(0,0,3,'#7f5443'));
const stem=(x,tip,base=235)=>line('M'+x+' '+base+'Q'+(x-12)+' '+(tip+34)+' '+x+' '+tip,'#375a43',4)+path('M'+x+' '+(base-26)+'q-31 -4 -31 -27q24 3 31 27m0 -16q19 -28 39 -21q-14 23 -39 21','#719656','#365747',1);
const mist=(color='#d5e4da')=>many(13,i=>line('M'+((i*67)%251-11)+' '+(28+i*16)+'q20 -6 42 0',color,.85));
const plantGlass=()=>path('M0 206V92L43 26H213L256 92V207Z','#b2c8a530','#3c6854',2.8)+line('M0 91h256M43 26v181m57 -181v181m57 -181v181m56 -181v181M0 201h256','#416e55',2);
const leaves=(n=9)=>many(n,i=>shift((i*89)%252,137+(i*39)%108,path('M0 16Q-16 -2 -18 -22Q1 -14 0 16Q7 -5 22 -12Q24 4 0 16Z',i%2?'#5a8153':'#789757','#365747',1)));
const gear=(radius,phase,big=false,spin=false)=>{
 const shape=many(big?12:8,i=>group('rotate('+i*(big?30:45)+' 128 128)',rect(117,128-radius-13,22,19,big&&i===3?G:'#bb8555',I)))+dot(128,128,radius,'#9c6849','#342d31',4)+dot(128,128,radius-10,'#c49663','#daad73',2)+many(5,i=>group('rotate('+i*72+' 128 128)',line('M128 128v-'+(radius-8),'#634a42',9)))+dot(128,128,16,'#6e5447',I,2)+(!big?rect(190,122,27,12,'#282d33',G):'');
 return turn(phase,spin?'<g><animateTransform attributeName="transform" type="rotate" from="0 128 128" to="'+(big?360:-360)+' 128 128" dur="'+(big?4.6:3)+'s" repeatCount="indefinite"/>'+shape+'</g>':shape);
};
const clock=(phase,who)=>dot(128,128,99,who?'#ae9174':'#ddc1a0','#2e3940',8)+dot(128,128,85,'#f2d9af','#8c694c',2)+many(12,i=>group('rotate('+i*30+' 128 128)',line('M128 51v11',i===3?'#bb7237':'#4c5145',i===3?7:2)))+turn(phase,line('M128 146V69','#8f5037',7))+dot(128,128,9,'#635042','#e1b477',2);
const peaks=()=>path('M0 163L52 59L94 131L148 33L222 123L256 84V256H0Z','#6e98a7','none')+path('M0 186L56 97L82 147L148 47L183 94L210 165L256 120V256H0Z','#bad3d6','none')+path('M103 133L148 47L181 91L164 85L151 99L136 86Z','#e9e0cf','none')+mist('#eff2df');
const cabin=(x,y,s=1)=>group('translate('+x+' '+y+') scale('+s+')',path('M-35 9L-36 -30L0 -58L42 -26L42 10Z','#916e5d')+path('M-45 -27L-3 -66L52 -27L42 -20L-37 -20Z','#d8e0d6')+rect(-21,-15,18,16,G,I)+rect(9,-16,16,17,'#a6a48a',I));
const car=()=>path('M-13 -13H16L20 10L-20 10Z','#af614f')+rect(-11,-8,25,12,G,I)+line('M0 -13v-17',I,3);
const travel=(from,to,body,sec=1.3)=>'<g><animateTransform attributeName="transform" type="translate" from="'+from+'" to="'+to+'" dur="'+sec+'s" fill="freeze"/>'+body+'</g>';
const tracks=(d,light)=>line(d,'#536266',22)+line(d,'#dabfa5',13)+line(d,light?G:'#52676a',3);
const bird=(n)=>group('translate(128 128) scale(1 '+(n?'-1':'1')+')',path('M-79 -23Q-39 -25 -14 4L-4 -3Q5 -17 19 -12L30 -8L21 0Q41 -4 78 -30Q62 12 14 20Q-31 27 -79 -23Z','#432c3b','#f0bc93',3)+dot(17,-7,2,G));
const cat=()=>path('M58 169Q78 151 82 132Q80 104 94 98L108 74L118 98L135 81L140 109Q155 125 155 146Q178 171 188 148Q198 123 204 129Q213 153 188 173Q171 182 143 173Z','#3b3038','#d8a684',3)+dot(129,117,2.5,G);
const curtain=()=>path('M0 0H256V52Q220 77 193 56Q169 89 128 51Q91 88 61 59Q38 78 0 66Z','#984d59','#583d49',3)+path('M0 0H28V256H0ZM229 0H256V256H226Z','#6b4154','#462e43',2)+line('M12 64v179m230 -180v181','#ba6b6d',2);
const sand=()=>path('M0 159Q47 112 118 168Q184 200 256 157V256H0Z','#d4a174','none')+path('M0 220Q56 159 134 202Q213 234 256 192V256H0Z','#b17b61','none')+many(10,i=>line('M'+(i*43%256)+' '+(197+i*5)+'q15 -7 29 0','#f1c590',.9));
const dial=(phase)=>dot(128,128,96,'#303b50','#dcb17e',4)+dot(128,128,80,'#394b62','#bf9871',2)+many(16,i=>group('rotate('+i*22.5+' 128 128)',line('M128 44v12',i%4?L:G,i%4?1:3)))+turn(phase,line('M128 140V65',G,4)+star(128,62,.66))+dot(128,128,8,'#ac7562',G,2);
const bubbles=(n=16)=>many(n,i=>dot((i*61+14)%245, (i*29+44)%248,1.4+i%4,'none','#9bc8c0',.9));
const pulse=(d)=>'<g class="pulse">'+line(d,'#255e66',13)+line(d,'#a9fbe2',4)+'</g>';
const plate=(d)=>line(d,'#87ada4',19)+line(d,'#254951',13)+line(d,'#6bafa4',2);
const shot=(d)=>line(d,'#49757a',9)+line(d,'#a9fbe2',2);
const blue='#244856',dark='#142e43';
const styles={
 seed:['#9cac78','#577e55'],cloud:['#b9c6a4','#779974'],rain:['#9ebca5','#689279'],bloom:['#9db77f','#496d50'],moth:['#6b8c76','#3d644e'],
 gear:['#39454a','#4e3b39'],cog:['#3e4b50','#533f3e'],clockOld:['#635149','#3e4446'],clockNew:['#4f6a68','#3b5356'],
 summit:['#adc4d0','#709aab'],wire:['#afc6cd','#6a9ba8'],bottom:['#b6cdd1','#6993a4'],rail:['#abbfc5','#789aae'],switch:['#a3bdc7','#6f959b'],station:['#b4cdce','#7ea2aa'],
 shadowDesk:['#ad7d75','#614e61'],stage:['#a66b76','#6d465e'],riverStage:['#9b656f','#543d59'],catBox:['#ba8a73','#865965'],fan:['#a57e7a','#674d61'],
 obelisk:['#6a5866','#c08a66'],starWide:['#2d405a','#776276'],starDial:['#344967','#525069'],compassDesk:['#a8765f','#694f61'],constellation:['#3d516b','#595470'],northGate:['#554f6a','#947065'],
 emitter:[blue,dark],receiver:[blue,dark],deflect:[blue,dark],hull:[blue,dark],ballast:[blue,dark]
};
export function picture(id,n=0,solved=false){
 const extra=advancedPicture(id,n,solved);if(extra)return extra;
 if(id==='cutBird')return full(bird(n)+line('M24 225h67m74 0h67','#d8a885',1));
 if(id==='cat')return full(cat());
 if(id==='north')return full(dot(128,128,68,'#534f74a0','#e4b07e',3)+line('M128 69v118m-59 -59h118','#ffce89',1.8)+star(128,128,2.4));
 if(!styles[id])return tideArt(id,solved,n);
 const [a,b]=styles[id];let s=bg(a,b,id), f='';
 switch(id){
 case 'seed':
  f=plantGlass()+path('M0 178Q96 156 156 183Q209 172 256 177V256H0Z','#58483f')+line('M0 178q97 -15 156 5q52 -14 100 -6','#a68861',3)+many(38,i=>dot((i*57)%255,176+(i*43)%81,1,i%2?'#a38263':'#c4a37b'))+dot(128,189,11,'#d2a16e',I,2);
  if(solved)f+=stem(128,104,186)+petals(128,105,.86,G);break;
 case 'cloud':
  f=plantGlass()+path('M24 176Q42 146 65 153Q73 111 118 108Q144 61 176 95Q215 102 216 129Q245 132 241 176Z','#d9d6b3')+line('M58 176H207','#f4e8bb',5);break;
 case 'rain':
  f=plantGlass()+path('M25 89h206l-13 39h-179Z','#718a79',I,3)+line('M30 94h195','#d3d5b5',3)+rect(120,124,16,28,'#596e63',I);
  if(solved)f+=many(6,i=>'<g class="pulse">'+line('M'+(97+i*12)+' 157v99','#c1eee0',2)+'</g>');break;
 case 'bloom':
  f=plantGlass()+leaves()+stem(62,118)+stem(128,128)+stem(210,128)+petals(62,118,.68,'#ce9b72')+petals(128,128,1,G)+petals(210,128,.64,G)+line('M128 128H256','#e0bd7555',2);
  if(solved)f+=line('M128 128H256',G,3);break;
 case 'moth':
  f=plantGlass()+leaves()+line('M0 128h128','#e0bd7555',2)+stem(128,128)+petals(128,128,.95,n?G:'#d7806d');
  if(solved)f+=travel('-12 127','116 126',path('M0 0Q-32 -29 -31 -5Q-20 10 0 6Q26 -1 23 -16Q21 -29 0 0Z',G,I,1));break;
 case 'gear':case 'cog': f=rect(11,11,234,234,'none','#9c775d')+many(6,i=>line('M0 '+(24+i*43)+'h256','#7f6858',1))+gear(id==='gear'?112:83,n,id==='gear',solved);break;
 case 'clockOld':case 'clockNew':f=clock(n,id==='clockNew')+(solved?star(128,128,1.3):'');break;
 case 'summit':f=peaks()+cabin(133,153,1.05)+line('M131 104L256 168','#5e5963',3);break;
 case 'wire':f=peaks()+cabin(48,155,.92)+line('M37 122L256 256','#504f5b',4)+line('M37 116L256 250','#f0d09a',1)+(!solved?shift(176,194,car()):'');break;
 case 'bottom':f=peaks()+line('M0 0L160 143','#504f5b',4)+line('M4 0L164 143','#f0d09a',1)+cabin(175,186,.96)+(solved?travel('2 28','152 158',car()):'');break;
 case 'rail':f=peaks()+cabin(87,115,.66)+tracks('M128 106V256',solved);break;
 case 'switch':f=peaks()+turn(n,tracks('M128 0V92Q128 128 163 128H256',solved))+dot(128,128,22,'#795d58','#e2b474',3)+line('M115 128h26m-13 -13v26',G,2.5);break;
 case 'station':f=peaks()+tracks('M0 128h165',solved)+cabin(190,147,1.12)+(solved?travel('0 123','149 123',car()):'');break;
 case 'shadowDesk': f=path('M0 54H256V256H0Z','#ac746d')+many(5,i=>line('M0 '+(66+45*i)+'h256','#d39e80',2))+rect(25,32,206,195,'#d8a082','#683f4e')+line('M29 222l203 -189','#b3786f',2);break;
 case 'stage':f=rect(20,33,216,187,'#d3aa94','#efcba3')+curtain()+group('translate(0 0)',solved?bird(1):'<g opacity=".24">'+bird(1)+'</g>');break;
 case 'riverStage':f=rect(20,33,216,187,'#d3aa94','#efcba3')+path('M0 160Q90 132 256 172V236H0Z','#8d737b','none')+line('M38 172q101 -70 172 0','#5e4b58',7)+curtain()+(solved?'<g class="pulse">'+cat()+'</g>':'');break;
 case 'catBox':f=path('M19 82H236V208H19Z','#976b62')+rect(27,89,202,112,'#b3826d','#644955')+line('M30 94l191 101M30 195L222 94','#c39273',2);break;
 case 'fan':f=curtain()+path('M61 174Q44 48 123 71Q197 82 183 170L126 211Z','#c19183','#664958',3)+many(7,i=>line('M126 210L'+(63+i*19)+' '+(103+i%4*10),'#775360',2))+(solved?line('M141 94q48 -23 115 -8M160 120q42 -14 96 -7',L,2):'');break;
 case 'obelisk':f=stars(14)+sand()+path('M86 225L100 59L128 18L155 59L174 225Z','#a87765','#3d3c4f',3)+path('M103 220L111 59L128 29v191Z','#c59472','#7f6260',1)+dot(128,70,11,'#523e47',G,2)+line('M128 90v116','#d9b189',2)+(solved?line('M128 0V228',G,3):'');break;
 case 'starWide':f=stars(55)+dot(145,132,44,'#4b566e','#dcb17e',3)+star(145,132,1.5)+sand();break;
 case 'starDial':f=stars(38)+dial(n)+(solved?line('M128 221v35',G,3):'');break;
 case 'compassDesk':f=rect(19,26,218,204,'#b88c79','#594952')+rect(31,40,194,170,'#d6af87','#765962')+many(8,i=>line('M37 '+(49+i*19)+'h182','#967481',1))+line('M43 178l166 -117','#955e62',2);break;
 case 'constellation':f=stars(51)+line('M36 70L68 109L111 86L148 151L191 129H256','#e6b680',2)+star(36,70,.37)+star(111,86,.46)+star(148,151,.42)+star(191,129,.48);break;
 case 'northGate':f=stars(31)+line('M0 129h40l31 34l57 -35','#e6b680',2)+dot(128,128,69,'#4c4b67','#daa680',4)+(solved?star(128,128,2.9):star(128,128,.63,'#a4878b'));break;
 case 'emitter':f=bubbles()+plate('M0 128h173')+dot(173,128,33,'#698988','#b1c8b1',4)+dot(173,128,19,'#294e5b','#9cd9c7',2)+(solved?pulse('M0 128h157'):shot('M0 128h157'));break;
 case 'deflect':f=bubbles()+turn(n,plate('M128 0v91q0 37 37 37h91'))+dot(128,128,26,'#466e76','#adc5ac',3)+star(128,128,.68,'#a4d2bb')+(solved?pulse('M256 128h-91q-37 0 -37 37v91'):'');break;
 case 'receiver':f=bubbles()+plate('M128 0v151')+dot(128,164,38,'#648784','#b2c3a3',3)+dot(128,164,21,solved?'#a4e9bd':'#244b58','#96beac',3)+(solved?pulse('M128 0v151'):'');break;
 case 'hull':f=bubbles()+path('M26 88Q52 47 129 47Q199 47 231 110L225 172H34Z','#6a8a85','#92bbb1',3)+dot(126,110,36,solved?'#e3d696':'#345b64','#a0c0a7',5)+dot(126,110,25,'#4f7d7d','#aac8b6',2)+plate('M128 172v84');break;
 case 'ballast':f=bubbles()+plate('M128 0v64')+rect(38,61,180,133,'#466a70','#a1c2ab','rx="47" stroke-width="4"')+path('M39 '+(n?143:91)+'q85 -7 177 0v23q-4 39 -33 44H76q-35 -5 -37 -36Z','#4a9b9c','none')+dot(128,128,24,'#5f8b85','#aac7a7',3)+line('M112 128h32m-16 -16v32','#b4d0b4',3)+(n?dot(158,103,7,'none','#d6efc7',2)+dot(171,84,5,'none','#d6efc7',2)+dot(100,87,5,'none','#d6efc7',2):'');break;
 }
 return full(s+f+rect(0,0,256,256,'url(#et-'+id+')')+rect(3,3,250,250,'none','#dfcda866'));
}
