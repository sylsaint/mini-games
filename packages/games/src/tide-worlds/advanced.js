const R=(a,b)=>['right',a,b],D=(a,b)=>['down',a,b],P=(a,n)=>['phase',a,n],A=a=>['attached',a];
const Z=(to,requires)=>({x:128,y:128,r:63,to,requires,blocked:'机关还没接通。先看看画边和指针的方向。'});
const Q=(extra={})=>({x:128,y:128,r:66,cycle:4,...extra});
const F=()=>({x:128,y:128,r:65,cycle:2});
const make=(id,title,line,tiles,goal,hint,steps,win,extra)=>({id,title,line,tiles,goal,hint,steps,win,actions:{},peels:{},mount:{},...extra});
export const advanced={
 garden:[
  make('root','引水到根','第一场雨只浸湿了表土。水箱有一股余水，但弯管的开口还朝错了方向。',['rootBed',null,'sprinkler','cistern'],[R('cistern','sprinkler'),D('sprinkler','wateredRoot'),P('sprinkler',2)],
   '水箱伸出的管口朝右；根从上面接水，不能从土里凭空吸到。','水箱左上、弯管右上、根床右下。转弯管到左进下出，再点根床中央的闸门。','水沿透明管钻进土里。细根摸到了水。',{actions:{sprinkler:Q(),rootBed:Z('wateredRoot',[R('cistern','sprinkler'),D('sprinkler','rootBed'),P('sprinkler',2)])}}),
  make('pollen','给春天留一粒种子','飞蛾把花粉带回来了。种荚需要金光才会展开，又不能让那撮花粉落进暗处。',['pollenDesk','bloomReceiver',null,'growFilter'],[R('growFilter','bloomReceiver'),P('growFilter',1),A('pollenCard')],
   '看种荚朝左的开口，也看看滤窗换色后哪一面会发亮。','把滤窗放在种荚左边，点成金色；把花粉从采粉台拆到空格，再叠到种荚上。','种荚裂开，落下一粒新种子。有人替还没到来的春天留了位置。',{actions:{growFilter:F()},peels:{pollenDesk:'pollenCard'},mount:{pollenCard:'bloomReceiver'}})
 ],
 clock:[
  make('counter','逆着走的齿轮','新旧钟都响过了，但擒纵叉咬不住两只齿轮。相咬的齿轮总向相反的方向转。',['driver',null,'escapement','pinion'],[R('driver','pinion'),D('pinion','runningEsc'),P('driver',1),P('pinion',3)],
   '主动轮上的铜齿要朝向右边；它转过一格时，嚙合的另一轮会倒转一格。','主动轮左上、从动轮右上、擒纵叉右下。点主动轮一次，等两根金针相对，再点下方的擒纵叉。','擒纵叉开始一收一放，秒针不再一路快跑。',{actions:{driver:Q({requires:[R('driver','pinion')],blocked:'两轮还没有咬合。把带窄槽的从动轮放在主动轮右边。',couple:'pinion',delta:-1}),escapement:Z('runningEsc',[D('pinion','escapement'),P('driver',1),P('pinion',3)])}}),
  make('chime','给全城的一次整点','塔楼的木匣里还留着旧钟的铜锤。这一次要让它敲在钟口，而不是空荡的墙上。',['weightBox','bellTower','gearClutch',null],[R('gearClutch','bellTower'),P('gearClutch',1),A('hammer')],
   '看钟左边的击钟口。只有传动臂朝右接上它，铜锤才有力气。','把传动臂移到钟楼左边并转向右；拖开木匣取出铜锤，再把锤叠到钟楼。','钟敲过一声，下一声没有再迟到。钟匠终于收起了工具。',{actions:{gearClutch:Q()},peels:{weightBox:'hammer'},mount:{hammer:'bellTower'}})
 ],
 snow:[
  make('zig','绕开断雪崖','直达线埋进雪里了。地形不允许拉直，只能绕过两座不同朝向的塔。',['snowTurnB','snowExit','snowStart','snowTurnA'],[R('snowStart','snowTurnA'),D('snowTurnA','snowTurnB'),R('snowExit','snowTurnB'),P('snowTurnA',2),P('snowTurnB',3)],
   '四格都用得上：从左上出发，绕右边一圈，最后从左下进站。','上排是出发塔、第一座转塔，下排是暖站、第二座转塔。上转塔左接下出，下转塔上接左出。','缆车绕过雪崖，车窗里的人第一次看见下方亮着灯。',{actions:{snowTurnA:Q(),snowTurnB:Q()}}),
  make('lift','给缆车一个配重','到了最后一道升降门。门上刻着重锤的图样，铁件却被风雪吹散了。',['snowLift','snowCrate',null,'counterHoist'],[D('liftGate','counterHoist'),P('counterHoist',1),A('liftWeight')],
   '门下要有绞盘，绞盘的钩口还得朝上。别太早把铁件挂到门上。','把绞盘放到升降门下方，拨到钩口向上，点升降门打开卡口，再从木箱拆出配重挂上去。','配重落下，最后一车稳稳进站。站长把热茶分给了车厢里的人。',{actions:{snowLift:Z('liftGate',[D('snowLift','counterHoist'),P('counterHoist',1)]),counterHoist:F()},peels:{snowCrate:'liftWeight'},mount:{liftWeight:'liftGate'}})
 ],
 shadow:[
  make('reverse','镜子里的狐狸','幕后没有演员，只有一只纸狐狸。镜子把它的脸翻到另一边，变成了故事里的来客。',['shadowDesk2','mirrorStage','reverseScreen',null],[R('reverseScreen','mirrorStage'),A('cutFox')],
   '镜子在幕的右边；幕上狐狸的鼻尖朝着镜子。','镜子放到幕的右边，从桌上拆出纸狐狸，点一下翻面，让鼻尖朝右，再叠到幕上。','两道影子的鼻尖碰在了一起，分不清哪一只才是来客。',{actions:{cutFox:F()},peels:{shadowDesk2:'cutFox'},mount:{cutFox:'reverseScreen'},attachGate:{cutFox:1}}),
  make('curtain','谢幕的两束光','要散场了。给戏幕留一束灯，给最后那轮月亮留一束，从同一条光路送进去。',['paperMoonBox','secondLamp','finalScreen',null],[R('secondLamp','finalScreen'),P('secondLamp',1),P('finalScreen',2),A('paperMoon')],
   '灯罩可打开。戏幕上的金线能转动，倒过来才能接住光。','灯放在戏幕左边并掀开灯罩；把幕环转到开口向左，再从剪纸匣拆下月轮叠到幕上。','两束光合成一轮月。戏结束了，台下还有人舍不得走。',{actions:{secondLamp:F(),finalScreen:Q()},peels:{paperMoonBox:'paperMoon'},mount:{paperMoon:'finalScreen'}})
 ],
 desert:[
  make('sundial','两束影子合一刻','一座仪器没有时钟。两道细影要先对上，才有资格在下面的日晷刻下一格。',['rightSun',null,'shadowDial','leftSun'],[R('leftSun','rightSun'),D('rightSun','shadowStamp'),P('leftSun',1),P('rightSun',3)],
   '两根针的尖端应彼此相向；准备好的日晷在靠右那幅的下方。','把两只影仪摆在上排，左针向右、右针向左，日晷放右下，再点日晷中央。','刻盘记住了这一刻。地上的路线，多出了一条时间线。',{actions:{leftSun:Q(),rightSun:Q(),shadowDial:Z('shadowStamp',[R('leftSun','rightSun'),D('rightSun','shadowDial'),P('leftSun',1),P('rightSun',3)])}}),
  make('atlas','七颗星落在纸上','指北薄片只告诉旅人方向。真正的路线，要把星光从观测镜投到纸上。',['sevenStarBox','skyLens','atlasMap',null],[D('skyLens','atlasMap'),P('skyLens',2),A('sevenStars')],
   '纸平铺在下，观测镜在上，星光才有地方落。','把观测镜放到纸图的上方，拨到向下；从星盒拆出七星薄片，把它叠到纸图。','星图上终于有了一条可走的路。旅人没有等到天亮，就知道该往哪边走。',{actions:{skyLens:Q()},peels:{sevenStarBox:'sevenStars'},mount:{sevenStars:'atlasMap'}})
 ],
 deep:[
  make('longEcho','给深处回一句话','浮筒让艇出了水，可一头幼鲸还在暗礁下寻找回声。信号得绕过两段反射板，不能穿过岩壁。',['bottomReceiver','pulseSource','hydroTurn','deepPipe'],[R('activePulse','hydroTurn'),D('hydroTurn','deepPipe'),R('bottomReceiver','deepPipe'),P('hydroTurn',2),P('deepPipe',3)],
   '信号从左上发出，沿右侧两块反射板绕到左下。问一句，再听回答。','发射器左上、第一折板右上、第二折板右下、鲸左下。折板分别左进下出、上进左出。接好后点发射器。','短短一道回声打回来，幼鲸跟着它转出暗礁。',{actions:{hydroTurn:Q(),deepPipe:Q(),pulseSource:Z('activePulse',[R('pulseSource','hydroTurn'),D('hydroTurn','deepPipe'),R('bottomReceiver','deepPipe'),P('hydroTurn',2),P('deepPipe',3)])}}),
  make('lastBuoy','最轻的一封信','最后一封信不能装进下沉的舱。岸上的指示灯还亮着，只差打开能向上送信的浮标。',['messageBox','surfaceLock','halfbell',null],[R('halfbell','openHatch'),P('halfbell',1),A('lastLetter')],
   '左边的气筒可以排水，放出气泡后，右边的浮标才进得去。','把气筒放在浮标左边并拨到有气泡；点浮标打开锁口。拆下信囊投进锁口。','信囊浮出水面。岸上的人收到信时，窗外刚刚亮起来。',{actions:{halfbell:F(),surfaceLock:Z('openHatch',[R('halfbell','surfaceLock'),P('halfbell',1)])},peels:{messageBox:'lastLetter'},mount:{lastLetter:'openHatch'}})
 ]
};
export const newNames={
 rootBed:'根床闸门',wateredRoot:'湿润的细根',sprinkler:'温室弯管',cistern:'雨水箱',pollenDesk:'采粉台',bloomReceiver:'种荚',growFilter:'双色滤窗',pollenCard:'花粉薄片',
 driver:'主动轮',pinion:'从动轮',escapement:'擒纵叉',runningEsc:'运转的擒纵叉',weightBox:'旧木匣',bellTower:'城钟',gearClutch:'传动臂',hammer:'钟锤',
 snowTurnA:'上转塔',snowTurnB:'下转塔',snowExit:'终点暖站',snowStart:'出发塔',snowLift:'升降门',snowCrate:'铁件木箱',counterHoist:'绞盘',liftGate:'配重卡口',liftWeight:'配重',
 shadowDesk2:'画偶台',mirrorStage:'返照镜',reverseScreen:'狐狸幕',cutFox:'狐狸纸偶',paperMoonBox:'剪纸匣',secondLamp:'侧灯',finalScreen:'谢幕帘',paperMoon:'月轮纸样',
 rightSun:'右影仪',leftSun:'左影仪',shadowDial:'日晷',shadowStamp:'留下影刻的日晷',sevenStarBox:'星盒',skyLens:'观测镜',atlasMap:'纸星图',sevenStars:'七星薄片',
 bottomReceiver:'暗礁下的鲸',pulseSource:'待发声的发射器',activePulse:'正在发声的发射器',hydroTurn:'上反射板',deepPipe:'下反射板',messageBox:'密封信盒',surfaceLock:'浮标锁',halfbell:'排水气筒',openHatch:'敞开的浮标',lastLetter:'最后的信囊'
};
