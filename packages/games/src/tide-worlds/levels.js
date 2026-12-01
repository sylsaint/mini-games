import {advanced,newNames} from './advanced.js';
const R=(a,b)=>['right',a,b];
const D=(a,b)=>['down',a,b];
const X=(a,b)=>['diagonal',a,b];
const P=(id,n)=>['phase',id,n];
const A=(id)=>['attached',id];
const Z=(x,y,to)=>({x,y,r:54,to});
const Q=(x=128,y=128)=>({x,y,r:54,cycle:4});
const F=(x=128,y=128)=>({x,y,r:58,cycle:2});
const page=(id,title,line,tiles,goal,hint,steps,win,options={})=>({id,title,line,tiles,goal,hint,steps,win,actions:{},peels:{},mount:{},...options});
export const worlds=[
 {id:'tide',title:'潮汐邮局',sub:'给退潮以前的自己寄一封信',color:'#d6ac76',cover:'poster',stamp:'信',pages:[
 page('cliff','断开的路','退潮前，最后一封信得送到灯塔。可去灯塔的路，在海图里断开了。',['town',null,null,'plan'],[R('cliff','bridge')],'小镇的信封和海图里的圆形山崖各藏了一段路。','放大信封和圆形山崖，把桥接在断崖右边。','海鸟叼着信飞过了断崖。',{actions:{town:Z(97,207,'cliff'),plan:Z(144,118,'bridge')}}),
 page('light','借来一束光','海鸟找到了灯塔。值夜人摸索着一圈空空的灯座。',['window',null,null,'tower'],[A('glass')],'左画的金色圆环在窗框前面。试试把它从画上取走。','拖动旧窗到空格拆出镜片；放大灯塔顶部，把镜片叠到灯座。','灯亮起来了。值夜人读完信，跑向山上的水闸。',{actions:{tower:Z(154,110,'socket')},peels:{window:'glass'},mount:{glass:'socket'}}),
 page('water','让溪水拐弯','信上画着一条避潮水路。只有让旧水轮转起来，河口的闸门才会打开。',['spring','mill','valve',null],[R('water','valve'),D('valve','mill'),P('valve',2)],'水轮从上方接水。留意弯槽哪两端是开着的。','放大泉眼。摆成左上泉水、右上弯槽、右下水轮，把弯槽拨到左进下出。','水轮重新转了起来，闸门从黑水里升起。',{actions:{spring:Z(129,181,'water'),valve:Q()}}),
 page('return','寄给未来','几十年后，有人翻开这张海图。她想给那个没能回港的邮差寄一封回信。',[null,'lantern','dock',null],[D('sky','bay'),A('moon')],'夜空和水湾应该是上下关系；月影可以带走。','点开旧灯与小船，让夜空在水湾上方。把月影拆到空格，再叠到水湾。','「那晚我们看见灯了。谢谢你没有把信留在路上。」',{actions:{lantern:Z(107,190,'sky'),dock:Z(131,195,'bay')},peels:{sky:'moon'},mount:{moon:'bay'}})
 ]},
 {id:'garden',title:'玻璃温室',sub:'照料一颗没见过雨的种子',color:'#a4c67c',cover:'bloom',stamp:'芽',pages:[
 page('rain','一场倒着放的雨','温室的顶棚裂了条缝。这里唯一的种子，几十年都在等一口雨。',['seed',null,null,'cloud'],[D('rain','seed')],'雨是往下落的；云里那条白线也许是雨槽。','点云的下沿放大雨槽，把雨槽放在种子的正上方。','土松开了。细细的茎第一次抬起头。',{actions:{cloud:Z(133,177,'rain')}}),
 page('moth','一条会发光的路','两株花开了。飞蛾认灯不认路，它会沿着两朵颜色相同的花飞。',['bloom',null,'moth',null],[R('bloom','moth'),P('moth',1)],'这里要同时满足两件事：花能连成一条路，两端发出同色的光。','把飞蛾画放在花床右边；点画里那朵花，把珊瑚色拨成金色。','飞蛾越过画框，把花粉带到了另一朵花上。',{actions:{moth:F()}})
 ]},
 {id:'clock',title:'失时钟楼',sub:'把消失的一分钟还给城市',color:'#dca06b',cover:'gear',stamp:'时',pages:[
 page('gears','缺一齿的夜班','钟匠下班前总会试转这两只齿轮。对合处的铜齿太厚，铜齿旁的小缺口才能咬住它。',['gear',null,null,'cog'],[R('gear','cog'),P('cog',2)],'看左齿轮朝右的亮色铜齿，右齿轮的窄槽朝哪边？','把小齿轮放在大齿轮右边，转两次，让窄槽向左。','齿轮转了，停了十二年的秒针跳了一下。',{actions:{cog:Q()}}),
 page('bells','两座钟的约定','旧钟喊一声，新钟答一声。只有两座钟的金针都指向四分之一圈的记号，这一分钟才会响。',[null,'clockOld','clockNew',null],[R('clockOld','clockNew'),P('clockOld',1),P('clockNew',1)],'对照表盘右端金色的刻记。两个表的初始方向不一样。','让旧钟在左、新钟在右。各自点表盘，把两根针都调到朝右。','一声钟鸣穿过了另一幅画。街灯在同一分钟亮起。',{actions:{clockOld:Q(),clockNew:Q()},initial:{clockNew:2}})
 ]},
 {id:'snow',title:'雪山末班车',sub:'替困在白雾里的旅客续一段缆索',color:'#abcee1',cover:'summit',stamp:'雪',pages:[
 page('cable','跨过一格的距离','缆车被困在半空。海拔不同的两个站台，隔着一整格风雪。',['summit',null,'bottom',null],[X('wire','bottom')],'在远山找带窗的上站。两端不在同一高度。','点上站放大缆线，把低站摆到它的斜对角（右下角）。','缆车顺着斜线下滑，落进了低站的暖光里。',{actions:{summit:Z(133,110,'wire')}}),
 page('turnout','风把道岔吹歪了','末班车到了低站，可回程轨道的弯头朝着悬崖。把三段轨道接回来。',['rail','station','switch',null],[D('rail','switch'),R('switch','station'),P('switch',0)],'高处的轨道下接弯头，弯头由上向哪边弯向站台？','高轨在左上、弯头在左下、站台右下。转弯头，让它从上向右。','嘎哒一声，车滑回了温暖的车棚。',{actions:{switch:Q()},initial:{switch:1}})
 ]},
 {id:'shadow',title:'影子剧场',sub:'让演不完的老戏多一个结尾',color:'#dc9c99',cover:'stage',stamp:'影',pages:[
 page('bird','纸上没有鸟','谢幕时，屏风上只剩一团模糊的影子。桌上的鸟还有一场戏要演。',['shadowDesk',null,null,'stage'],[A('cutBird')],'桌上的鸟属于前景，屏上的轮廓将两翼向上展开。','把桌上的鸟拖到空格。点纸偶翻身，让两翼朝上，再叠到戏幕。','鸟影张开翅膀。从台后传来一声纸响。',{peels:{shadowDesk:'cutBird'},actions:{cutBird:F()},mount:{cutBird:'stage'},attachGate:{cutBird:1}}),
 page('puppets','给影子一个对手','原先的故事只演到猫过河。舞台左边有风，右边有河，猫的纸影得走过去。',[null,'riverStage','catBox','fan'],[R('fan','riverStage'),A('cat')],'扇子在猫的身后。猫从旧匣搬到幕上之前，先摆好风的方向。','把扇放在河幕左边；把猫从匣子拖到空格，再叠放到河幕。','风推着猫过桥。台前没有人，却响起了掌声。',{peels:{catBox:'cat'},mount:{cat:'riverStage'}})
 ]},
 {id:'desert',title:'沙海观星台',sub:'给找不到北方的旅人一张星图',color:'#e5b07d',cover:'obelisk',stamp:'星',pages:[
 page('shadowline','最短的影子','沙漠石碑上一列刻线已经磨光。星盘里那颗亮点，仍能标出旧观测口。',['obelisk',null,null,'starWide'],[D('starDial','obelisk'),P('starDial',2)],'亮星要落在石碑的正上方，还需转到朝下的刻线。','点星图上的金环，放在石碑正上方，转星盘直到亮针指向下方。','光穿过石孔，地上的窄槽突然发亮。',{actions:{starWide:Z(145,132,'starDial'),starDial:Q()}}),
 page('map','看不见的北方','地图上没有“北”字。两张图中，只有微亮的四角星真的是同一颗。',['compassDesk','northGate','constellation',null],[R('constellation','northGate'),A('north')],'先接好星线，再把薄片叠上去。北星不在路的尽头，它是标记方向的。','把星线接在观测窗左边，拆出指北薄片叠到观测窗。','沙海里，七处从未熄灭的路标连成了路。',{peels:{compassDesk:'north'},mount:{north:'northGate'}})
 ]},
 {id:'deep',title:'深海回声站',sub:'在静水深处找到最后一个回声',color:'#8bcacb',cover:'hull',stamp:'潮',pages:[
 page('echo','听见另一格', '探测艇看不见海底。把声脉冲转一道弯，它才能碰到沉在下方的应答仪。',[null,'emitter','receiver','deflect'],[R('deflect','emitter'),D('deflect','receiver'),P('deflect',1)],'应答仪听的是从上往下的回声，发射器向左发出声波。','折板左上、发射器右上、应答仪左下；转折板到右进下出。','一道细光穿过黑水。应答仪终于回了一声。',{actions:{deflect:Q()}}),
 page('surface','把回信送出水面','回声站向水面发了封信。舱门在上，浮筒现在却装满了水。',['hull',null,null,'ballast'],[D('hull','ballast'),P('ballast',1)],'气泡往上走；浮筒需要先排掉一部分水。','把浮筒接到艇舱正下方，点浮筒中央的阀门，直到里面出现气泡。','浮筒托着艇穿出水面。现在它知道，黑暗里还有谁没找到出口。',{actions:{ballast:F()}})
 ]}
].map(w=>({...w,pages:[...w.pages,...(advanced[w.id]??[])]}));
export const names={...newNames,
 town:'邮局小镇',plan:'黄昏的旧海图',cliff:'断崖路',bridge:'桥',window:'旧窗',tower:'灯塔远景',socket:'圆形灯座',glass:'金色镜片',spring:'山坡上的泉眼',water:'出水渠',valve:'弯槽',mill:'水轮',lantern:'旧灯',sky:'夜空',moon:'月影',dock:'旧港口',bay:'水湾',
 seed:'种床',cloud:'温室天顶',rain:'雨槽',bloom:'花床',moth:'飞蛾与花',gear:'大齿轮',cog:'缺齿轮',clockOld:'旧钟',clockNew:'新钟',summit:'雪山上站',wire:'上站缆索',bottom:'低站',rail:'高处轨道',switch:'回程道岔',station:'车棚',shadowDesk:'纸偶桌',cutBird:'鸟纸偶',stage:'戏幕',riverStage:'河上戏幕',catBox:'旧匣',cat:'猫纸偶',fan:'台后风扇',obelisk:'石碑',starWide:'广角星图',starDial:'星盘',compassDesk:'制图桌',constellation:'星线图',northGate:'观测窗',north:'指北薄片',emitter:'声波发射器',receiver:'应答仪',deflect:'反射板',hull:'回声艇',ballast:'浮筒'
};
