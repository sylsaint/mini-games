const pd='公版乐谱';
const source=id=>'https://www.mutopiaproject.org/cgibin/piece-info.cgi?id='+id;
export const soundtrack={
 tide:{title:'萨蒂 ·《吉姆诺佩第 1 号》',en:'Gymnopédie No. 1',license:pd,source:source(37),load:()=>import('./scores/tide.js'),voice:'felt',gain:.64,amb:[490, .048]},
 garden:{title:'舒曼 ·《旋律》Op. 68 No. 1',en:'Melodie',license:'CC BY-SA 2.5',source:source(647),load:()=>import('./scores/garden.js'),voice:'wood',gain:.40,amb:[830,.034]},
 clock:{title:'巴赫 ·《C 大调前奏曲》BWV 846',en:'Prelude in C major',license:pd,source:source(5),load:()=>import('./scores/clock.js'),voice:'keys',gain:.72,amb:[270,.021]},
 snow:{title:'柴可夫斯基 ·《古老的法国歌曲》',en:'Old French Song',license:pd,source:source(2080),load:()=>import('./scores/snow.js'),voice:'felt',gain:.63,amb:[410,.044]},
 shadow:{title:'格里格 ·《阿尼特拉之舞》',en:'Anitra’s Dance',license:pd,source:source(281),load:()=>import('./scores/shadow.js'),voice:'pizz',gain:.86,amb:[380,.028]},
 desert:{title:'莫扎特 ·《D 小调幻想曲》K. 397',en:'Fantasia in D minor',license:pd,source:source(2034),load:()=>import('./scores/desert.js'),voice:'harp',gain:.68,amb:[710,.032]},
 deep:{title:'德彪西 ·《第一阿拉伯风格曲》',en:'Première Arabesque',license:pd,source:source(1777),load:()=>import('./scores/deep.js'),voice:'felt',gain:.67,amb:[185,.060]}
};
const voices={
 felt:{harm:[0,1,.27,.11,.062,.022],attack:.018,release:1.02,weight:.88},
 wood:{harm:[0,1,.034,.15,.073,.025],attack:.006,release:.38,weight:1},
 keys:{harm:[0,1,.23,.31,.084,.13,.038],attack:.006,release:.28,weight:.84},
 pizz:{harm:[0,1,.41,.15,.065,.038],attack:.014,release:.40,weight:.71},
 harp:{harm:[0,1,.36,.08,.071,.05,.027],attack:.008,release:.82,weight:.93},
 bell:{harm:[0,1,.028,.23,.058,.084,.028],attack:.006,release:1.13,weight:.8}
};
const effects={
 cliff:{swish:[950,.46,.042],notes:[74,79,81],voice:'harp'},
 light:{swish:[470,.47,.024],notes:[64,69,73],voice:'bell'},
 water:{swish:[720,.86,.08],notes:[55,62,67],voice:'wood'},
 return:{swish:[320,1.15,.064],notes:[62,69,71,73],voice:'felt'},
 rain:{swish:[1220,.62,.064],notes:[76,72,79],voice:'wood'},
 moth:{swish:[720,.38,.028],notes:[74,77,81],voice:'harp'},
 gears:{swish:[265,.30,.042],notes:[55,62,67],voice:'keys'},
 bells:{swish:[300,.56,.028],notes:[55,62,67,71],voice:'bell'},
 cable:{swish:[375,.83,.072],notes:[62,67,74],voice:'felt'},
 turnout:{swish:[430,.43,.060],notes:[58,62,67],voice:'wood'},
 bird:{swish:[1680,.42,.055],notes:[64,69,72],voice:'pizz'},
 puppets:{swish:[950,.62,.051],notes:[60,64,69,72],voice:'pizz'},
 shadowline:{swish:[630,.44,.034],notes:[57,62,65],voice:'harp'},
 map:{swish:[575,.56,.040],notes:[65,69,74],voice:'bell'},
 echo:{swish:[180,.50,.080],notes:[62,74,74],voice:'bell'},
 surface:{swish:[540,1.28,.082],notes:[64,69,73,76],voice:'harp'},
 root:{swish:[580,.91,.081],notes:[62,65,72],voice:'wood'},
 pollen:{swish:[945,.62,.046],notes:[72,76,79,84],voice:'harp'},
 counter:{swish:[365,.42,.048],notes:[55,62,67,71],voice:'keys'},
 chime:{swish:[390,.62,.051],notes:[48,55,64,67],voice:'bell'},
 zig:{swish:[490,.92,.073],notes:[57,62,65,69],voice:'felt'},
 lift:{swish:[340,.72,.066],notes:[55,62,67,72],voice:'bell'},
 reverse:{swish:[1510,.41,.052],notes:[65,69,72,77],voice:'pizz'},
 curtain:{swish:[970,.72,.059],notes:[62,65,69,74],voice:'harp'},
 sundial:{swish:[630,.57,.050],notes:[57,62,65,69],voice:'harp'},
 atlas:{swish:[740,.73,.052],notes:[62,66,71,76],voice:'bell'},
 longEcho:{swish:[240,.87,.071],notes:[58,65,70,65],voice:'bell'},
 lastBuoy:{swish:[610,1.32,.078],notes:[60,67,74,79],voice:'felt'}
};
export const effectNames=Object.keys(effects);
const S=.0001;
function dbSafe(x){return Math.max(S,x);}
export function createFoldedAudio(Context,{onerror=()=>{},onplaying=()=>{}}={}){
 const ctx=new Context(),master=ctx.createGain(),compression=ctx.createDynamicsCompressor(),fx=ctx.createGain(), wet=ctx.createDelay(.5), wetGain=ctx.createGain();
 master.gain.value=.88;compression.threshold.value=-15;compression.knee.value=18;compression.ratio.value=4;compression.attack.value=.014;compression.release.value=.33;
 master.connect(compression);compression.connect(ctx.destination);
 fx.gain.value=.58;fx.connect(master);
 wet.delayTime.value=.27;wetGain.gain.value=.20;wet.connect(wetGain).connect(master);
 const waves=Object.fromEntries(Object.entries(voices).map(([id,v])=>[id,ctx.createPeriodicWave(Float32Array.from(v.harm),new Float32Array(v.harm.length))]));
 const noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*3),ctx.sampleRate);
 const ns=noise.getChannelData(0);let last=0,seed=91237;
 for(let i=0;i<ns.length;i++){seed=(seed*16807)%2147483647;last=.80*last+.2*(2*seed/2147483647-1);ns[i]=last*.9;}
 let isOn=false,name='',playing='',revision=0,timer=null,loop=null;
 function fade(param,to,duration,now=ctx.currentTime){
  if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(now);else{param.cancelScheduledValues(now);param.setValueAtTime(param.value,now);}
  param.setTargetAtTime(to,now,duration);
 }
 function note(n,at,dur,velocity,voice,out,pan=0){
  const v=voices[voice],o=ctx.createOscillator(),g=ctx.createGain();
  const f=440*2**((n-69)/12),peak=dbSafe(velocity*v.weight);
  o.setPeriodicWave(waves[voice]);o.frequency.value=f;
  const p=typeof ctx.createStereoPanner==='function'?ctx.createStereoPanner():null;
  if(p){p.pan.value=pan;o.connect(g).connect(p).connect(out);}else o.connect(g).connect(out);
  const a=at+v.attack, relax=a+Math.min(.36,dur*.7);
  const tail=Math.max(relax+.02,at+dur*.82)+v.release;
  g.gain.setValueAtTime(S,at);g.gain.exponentialRampToValueAtTime(peak,a);
  g.gain.exponentialRampToValueAtTime(dbSafe(peak*.33),relax);
  g.gain.exponentialRampToValueAtTime(S,tail);o.start(at);o.stop(tail+.013);
 }
 function air(channel,low,amount,dur=0){
  const buffer=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  buffer.buffer=noise;buffer.loop=!dur;filter.type=dur?'bandpass':'lowpass';filter.frequency.value=low;filter.Q.value=dur?.48:.20;
  const t=ctx.currentTime;
  buffer.connect(filter).connect(gain).connect(channel);
  if(dur){
   gain.gain.setValueAtTime(S,t);gain.gain.exponentialRampToValueAtTime(amount,t+dur*.23);gain.gain.exponentialRampToValueAtTime(S,t+dur);
   buffer.start(t);buffer.stop(t+dur+.01);
  }else{
   gain.gain.setValueAtTime(amount,t);buffer.start(t);
  }
  return buffer;
 }
 function stop(){
  if(timer!==null){clearInterval(timer);timer=null;}
  if(loop){fade(loop.bus.gain,0,.075);loop.noise.stop(ctx.currentTime+.45);const old=loop.bus;
   setTimeout(()=>{try{old.disconnect();}catch{}},600);loop=null;}
  playing='';onplaying('');
 }
 async function setScene(id=''){
  name=id;if(!isOn)return;
  if(playing===id&&loop)return;
  const mark=++revision;
  stop();
  if(!soundtrack[id]||document.hidden)return;
  const setting=soundtrack[id];
  try{
   const score=(await setting.load()).default;
   if(mark!==revision||!isOn||name!==id||document.hidden||ctx.state==='closed')return;
   const bus=ctx.createGain(),filter=ctx.createBiquadFilter();
   filter.type='lowpass';filter.frequency.value=id==='deep'?2290:id==='snow'?4110:6500;
   bus.connect(filter);filter.connect(master);filter.connect(wet);
   bus.gain.setValueAtTime(S,ctx.currentTime);bus.gain.linearRampToValueAtTime(setting.gain,ctx.currentTime+1.45);
   loop={bus,noise:air(bus,...setting.amb),settings:setting};
   playing=id;onplaying(id);
   let cursor=0,cycle=ctx.currentTime+.09;
   const duration=score.length+1.25;
   const pump=()=>{
    if(!loop||mark!==revision||ctx.state!=='running')return;
    const now=ctx.currentTime;
    if(cycle+duration<now-.2){cycle=now+.06;cursor=0;}
    let budget=48;
    while(budget-->0){
     const event=score.notes[cursor],at=cycle+event[0]/100;
     if(at>now+.23)break;
     if(at>=now-.04){
      const [,pitch,len,velocity,ch]=event;
      const swing=(cursor%5)*.002;
      const isTreble=pitch>58,profile=id==='shadow'&&ch===7?'bell':setting.voice;
      const keyGain=id==='shadow'?.16:.28;
      const phrase=.82+.17*Math.sin((event[0]/100)*.28+.6)+.08*Math.cos((event[0]/100)*1.87);
      const dynamic=keyGain*(velocity/118)*phrase*(isTreble?1:.78)*(id==='shadow'&&ch===7?.42:1);
      note(pitch,Math.max(now+.004,at+swing),len/100,dynamic,profile,bus,isTreble?.14:-.17);
     }
     if(++cursor===score.notes.length){cursor=0;cycle+=duration;}
    }
   };
   pump();timer=setInterval(pump,80);
  }catch{if(mark===revision&&isOn)onerror('这段配乐没载入，游戏仍可继续。');}
 }
 async function enable(id){
  isOn=true;name=id;const version=++revision;
  try{await ctx.resume();}catch{if(version===revision){isOn=false;onerror('浏览器没有打开声音，再点一次试试。');}return false;}
  if(!isOn||version!==revision)return isOn;
  if(ctx.state!=='running'){isOn=false;onerror('浏览器没有打开声音，再点一次试试。');return false;}
  fade(master.gain,.88,.055);void setScene(name);
  return true;
 }
 function disable(){isOn=false;revision++;stop();fade(master.gain,0,.025);}
 function win(id){
  if(!isOn||ctx.state!=='running'||!effects[id])return;
  const cue=effects[id], t=ctx.currentTime;
  if(loop){
   const local=loop.bus.gain;
   fade(local,loop.settings.gain*.38,.065);
   local.setTargetAtTime(loop.settings.gain,t+1.15,.35);
  }
  air(fx,...cue.swish);
  cue.notes.forEach((n,i)=>note(n,t+.07+i*.20,.24,.108-.008*i,cue.voice,fx,(i-1)*.18));
 }
 function visibility(){
  if(!isOn)return;
  if(document.hidden){revision++; stop();void ctx.suspend().catch(()=>{});}
  else void ctx.resume().then(()=>setScene(name)).catch(()=>{});
 }
 function destroy(){
  disable();
  document.removeEventListener('visibilitychange',visibility);
  void ctx.close().catch(()=>{});
 }
 document.addEventListener('visibilitychange',visibility);
 return {enable,disable,setScene,win,destroy};
}
