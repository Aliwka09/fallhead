/* ===== FALL HEAD — звуковой дизайн на сэмплах =====
 Сэмплы лежат в sfx.js (base64), поэтому работают и при открытии файла с диска, и в APK. */
const SB={};let sndInit=false;
// Каждый звук раскодируется отдельно; не получилось (телефону не хватило памяти, экран гас) — пробуем снова, а не остаёмся без звуков.
let sndBusy=0,sndAt=0,sndTry=0;
let sndAll=false; // всё раскодировано или уже не раскодируется — больше не проверяем (проверка шла по нескольку раз за кадр)
function sndLoad(){if(sndAll||!AC||!window.SND_DATA||sndBusy>0&&performance.now()-sndAt<8000)return;if(sndInit&&performance.now()-sndAt<Math.min(15000,1500*sndTry))return;
 const need=Object.keys(SND_DATA).filter(k=>!SB[k]);if(!need.length||sndTry>=8){sndAll=true;return;}sndInit=true;sndTry++;sndAt=performance.now();sndBusy=need.length;const A=AC;
 for(const k of need){const no=()=>{sndBusy--;};try{const s=atob(SND_DATA[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  A.decodeAudioData(u.buffer,b=>{SB[k]=b;sndBusy--;},no);}catch(e){no();}}}
window.FH_snd=()=>({st:AC?AC.state:'нет',ok:Object.keys(SB).length,all:Object.keys(window.SND_DATA||{}).length});
/* iPhone: переключатель «без звука» сбоку глушил все звуки игры (музыка меню при этом играла). Говорим системе, что это игра со звуком */
try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
{const _audio=audio;audio=function(){const r=_audio();try{sndLoad();}catch(e){}return r;};}
function sBuf(n){if(SB[n])return SB[n];const v=[];for(let i=0;i<6;i++)if(SB[n+'_'+i])v.push(SB[n+'_'+i]);return v.length?v[Math.floor(Math.random()*v.length)]:null;}
function panOf(x){if(typeof cam==='undefined'||!isFinite(x))return 0;return Math.max(-1,Math.min(1,(x-cam.x)/(W/2/cam.z)))*0.55;}
function sMuted(){return window.__appHidden||!AC||!G||G.pred||(typeof SAVE!=='undefined'&&SAVE.sound===false)||(G.demo&&document.hidden);}
const DV=()=>G&&G.demo?0.32:1; // фоновое демо в меню — тише
function sPlay(n,vol,rate,pan){if(sMuted())return;vol=(vol==null?0.3:vol)*DV();sndLoad();const b=sBuf(n);if(!b)return;
 const s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=(rate||1)*(0.94+Math.random()*0.12);
 const g=AC.createGain();g.gain.value=Math.min(1,vol);let node=s.connect(g);
 if(AC.createStereoPanner&&pan){const p=AC.createStereoPanner();p.pan.value=pan;node=node.connect(p);}node.connect(OUT());s.start();}
const SL={};
function sLoop(id,n,vol,rate,pan){if(!AC)return;sndLoad();let L=SL[id];
 if(!L){const b=SB[n];if(!b)return;const s=AC.createBufferSource();s.buffer=b;s.loop=true;const ln=(window.SND_LEN||{})[n],pad=ln?b.duration-ln:0;let l0=0;if(pad>.004){l0=Math.min(pad,1105/44100);s.loopStart=l0;s.loopEnd=l0+ln;}const g=AC.createGain();g.gain.value=0;
  let p=null;if(AC.createStereoPanner){p=AC.createStereoPanner();s.connect(g).connect(p).connect(OUT());}else s.connect(g).connect(OUT());
  s.start(0,l0+Math.random()*(ln||b.duration)*.98);L=SL[id]={s,g,p};}
 const t=AC.currentTime;L.g.gain.setTargetAtTime(Math.max(0,vol*DV()),t,0.07);if(rate)L.s.playbackRate.setTargetAtTime(Math.max(0.3,Math.min(3.5,rate)),t,0.06);
 if(L.p&&pan!=null)L.p.pan.setTargetAtTime(pan,t,0.1);L.used=true;}
function myCar(i){const car=G.cars[i];if(!car||car.bot)return false;if(G.net)return i===netMe();return true;}
/* петли ловушек и стихии: зовут каждый кадр, пока звучит */
const LQ={},LQN={water:['l_water',.34],lava:['l_lava',.42],saw:['l_saw',.26],spike:['l_spike',.26],belt:['l_belt',.12],beam:['hum',.22]};
window.FH_loop=function(k,v,r){const d=LQN[k];if(!d||(G&&G.pred))return;const q=LQ[k]||(LQ[k]={});q.b=d[0];q.v=d[1]*Math.max(0,Math.min(1,v==null?1:v));q.r=r||1;q.t=performance.now();};
let popT=0;
soundStep=function(){
 for(const k in SL)SL[k].used=false;
 const off=sMuted()||G.state==='end'||paused;
 if(!off){{const n=performance.now();for(const k in LQ){const q=LQ[k];if(n-q.t<140)sLoop('z'+k,q.b,q.v,q.r,0);}}let air=0;const A=G.A;
  G.cars.forEach((car,i)=>{if(car.dead||car.sink)return;
   const sp=Math.hypot(car.vx,car.vy),thr=Math.abs(car.inp)||0,inAir=car.grounded===0,pan=panOf(car.x),vm=myCar(i)?1:0.5;
   if(inAir)air=Math.max(air,sp);
   const rpm=0.78+Math.min(1.5,sp/750)+thr*(inAir?0.85:0.32)+(car.nOn?0.35:0);
   sLoop('ei'+i,'eng_idle',0.15*vm*(1-thr*0.65),rpm*0.92,pan);
   sLoop('er'+i,'eng_rev',0.12*vm*(0.2+thr*0.8+(car.nOn?0.2:0)),rpm*0.72,pan);
   if(car.nOn)sLoop('n'+i,'nitro',0.12*vm,1.05,pan);
   const drilling=car.drillHitT!=null&&G.time-car.drillHitT<0.18&&G.time>=car.drillHitT;
   if(car.gadget==='drill'){sLoop('dr'+i,'drill',(drilling?0.1:0.035)*vm,drilling?0.92:1.05,pan);if(drilling)sLoop('gr'+i,'grind',0.13*vm,1,pan);}
   if(car.gadget==='saw'||car.weapon==='saw'){const on=car.sawOn>0||car.weapon==='saw',spin=car.gadget==='saw'?(car.sawSpin||0):34;sLoop('sw'+i,'grinder',(0.025+Math.min(1,spin/34)*0.09)*vm,0.55+Math.min(1,spin/34)*0.5,pan);
    if(car.sawTick>0.02||(car.sawCutT!=null&&G.time-car.sawCutT<0.15&&G.time>=car.sawCutT))sLoop('sg'+i,'grindcut',0.16*vm,1,pan);}
   if(car.magOn||car.pKind==='magnet')sLoop('mg'+i,'hum',0.1*vm,1,pan);
   if(car.boostT>0)sLoop('bs'+i,'nitro',0.15*vm,1.3,pan);
   if(car.flOn||car.pKind==='flame')sLoop('fl'+i,'flame',0.2*vm,1,pan);if(car.pKind==='water')sLoop('wa'+i,'wind',0.14*vm,2.2,pan);
   if(car.pKind==='antigrav')loopSet('ag'+i,'sine',180,0.05,180+Math.sin(performance.now()/120)*40);else if(LOOPS['ag'+i])loopSet('ag'+i,'sine',180,0);
  });
  if(air>350)sLoop('wind','wind',Math.min(0.2,(air-350)/5000),0.75+Math.min(0.8,air/3000));
  const lavaMap=A.shape==='volcano'||A.liquid==='lava',lavaUp=G.lavaY<1000;
  if(lavaMap||lavaUp){sLoop('lava','lava',lavaUp?0.2:0.12,1);popT-=1/60;if(popT<=0){popT=0.6+Math.random()*2.2;sPlay('pop',0.07+Math.random()*0.08,0.7+Math.random()*0.6,(Math.random()-0.5)*0.8);}}
  if(A.snow||A.deco==='iceworld'||A.shape==='valley')sLoop('snowamb','snowamb',0.06,1);
 }
 for(const k in SL)if(!SL[k].used)SL[k].g.gain.setTargetAtTime(0,AC.currentTime,0.08);
 for(const k in LOOPS)if(off)LOOPS[k].g.gain.setTargetAtTime(0,AC?AC.currentTime:0,0.05);
};
/* разовые звуки */
let lastHit2=0,lastLand=0;
Object.assign(SFX,{
 hit(p){const n=performance.now();if(n-lastHit2<90)return;lastHit2=n;p=Math.min(1,p||0.5);sPlay(p>0.45?'hit':'hitl',0.12+0.26*p,0.85+0.3*(1-p));tone(110,0.12,'sine',0.12*p,45);},
 land(p,x){const n=performance.now();if(n-lastLand<70)return;lastLand=n;p=Math.min(1,p||0.5);const A=G&&G.A,sn=A&&(A.snow||A.deco==='iceworld'||A.shape==='valley');const pan=panOf(x);
  if(sn)sPlay('snow',0.18+0.3*p,0.85,pan);sPlay(p>0.55?'land':'soft',0.08+0.24*p,0.8+0.3*(1-p),pan);},
 boom(){sPlay('boom',0.34,0.95);},
 ko(){sPlay('punch',0.45,0.9);sPlay('boom',0.22,0.75);tone(700,0.5,'sawtooth',0.05,60);},
 hammer(){sPlay('whoosh',0.3,0.7);sPlay('hitl',0.1,0.7);},
 bang(){sPlay('bang',0.5,0.95+Math.random()*0.1);sPlay('hit',0.25,0.8);},
 cannon(){sPlay('cannon',0.42);},
 rocket(){sPlay('rocket',0.35);},
 laser(){sPlay('zap',0.35);sPlay('laserloop',0.25,1.2);},
 charge(){sPlay('charge',0.22);},
 zap(){sPlay('zap',0.3);},
 zapT(){sPlay('zap',0.32,0.55);sPlay('laserloop',0.22,0.7);},
 beepX(){sPlay('beep',0.3);setTimeout(()=>sPlay('beep',0.3),180);},
 boing(){sPlay('boing',0.4);},
 click2(){sPlay('click',0.3);sPlay('beep',0.12,1.2);},
 sawUp(){sPlay('charge',0.12,0.6);},
 clang(){sPlay('bell',0.16,1.1);sPlay('hitl',0.22,0.9);},
 shoot(){sPlay('mg',0.3,0.8);},
 mg(x){const n=performance.now();if(n-(SFX._mgT||0)<55)return;SFX._mgT=n;sPlay('mg',0.16,1+Math.random()*0.15,panOf(x));},
 splash(p){sPlay('splash',0.22+0.25*(p==null?0.7:Math.min(1,p)),1);},
 siren(){sPlay('siren',0.34,1);},water(){sPlay('sd_water',0.45,1);},lava(){sPlay('sd_lava',0.5,1);},sawIn(){sPlay('sd_saw',0.4,1);},spike(){sPlay('spike',0.3,1);},press(){sPlay('press',0.4,1);sPlay('hitl',0.15,0.7);},belt(){sPlay('belt',0.18,1);},creak(){sPlay('creak',0.28,1);},beam(){sPlay('beam',0.28,1);},starUp(){sPlay('star_up',0.4,1);},starIn(){sPlay('star_in',0.42,1);},
 sizzle(){sPlay('sizzle',0.35,1);sPlay('pop',0.3,0.8);},
 glass(){sPlay('glass',0.38,1);},
 wood(){sPlay('wood',0.32,0.9);},
 ice(){sPlay('icecrack',0.3,1);sPlay('glass',0.15,0.7);},
 whoosh(){sPlay('whoosh',0.22,0.9+Math.random()*0.3);},
 drill(){sPlay('mine',0.16,1.1);}
});

/* ===== звуки интерфейса ===== */
function uiSnd(n,v){if(typeof G!=='undefined'&&G&&G.pred)return true;/* предсказание у гостя — без звука */try{audio();if(!AC||(typeof SAVE!=='undefined'&&SAVE.sound===false))return true;sndLoad();const b=sBuf(n);if(!b)return false;const s=AC.createBufferSource();s.buffer=b;const g=AC.createGain();g.gain.value=v==null?0.4:v;s.connect(g).connect(OUT());s.start();return true;}catch(e){return false;}}
window.uiSnd=uiSnd;
{const _clk=SFX.click;let skip=0;SFX.click=function(){if(performance.now()<skip)return;if(!uiSnd('ui_click',0.35))_clk();};
 const MAP={openGarage:'ui_garage',openShop:'ui_coins',openQuests:'ui_quest',openCal:'ui_quest',openDaily:'ui_quest',openChest:'ui_chest',giftOpen:'ui_chest',openMulti:'ui_open',openSet2:'ui_open',openCtrl:'ui_open',play1:'ui_play',mGo:'ui_play',mBack:'ui_back',gBack:'ui_back',sBack:'ui_back',wpClose:'ui_back',wHost:'ui_open',wJoin:'ui_open',again:'ui_play',toMenu1:'ui_back',resume:'ui_click'};
 document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('button,.tab,.tog,.pxbtn,[id]');if(!el)return;let n=MAP[el.id];
  if(!n){if(el.classList.contains('tog')||el.closest('.tog'))n='ui_toggle';else if(el.classList.contains('tab')||el.closest('.tabs'))n='ui_tab';else if(/close|back/i.test(el.id+' '+el.className))n='ui_back';}
  if(n){uiSnd(n,n==='ui_play'?0.5:0.4);skip=performance.now()+250;}},true);}
/* ===== саундтрек меню ===== */
let MUS=null,musOn=true;const musNew=()=>{MUS=new Audio('assets/music/theme8d.m4a');MUS.loop=true;MUS.preload='metadata';MUS.addEventListener('ended',()=>{MUS.currentTime=0;if(musWant()>0)MUS.play().catch(()=>{});});};musNew();
// iPhone не даёт менять громкость <audio> (volume всегда 1): из-за этого не работали «Музыка» и «Громкость». Там ведём музыку через WebAudio.
let mv=0,mg=null;const hwVol=(()=>{try{MUS.volume=0.37;const ok=Math.abs(MUS.volume-0.37)<0.01;MUS.volume=0;return ok;}catch(e){return false;}})();
function musVol(v){mv=v;if(hwVol){MUS.volume=v;return;}if(!mg&&AC){try{const q=AC.createMediaElementSource(MUS);mg=AC.createGain();q.connect(mg);mg.connect(AC.destination);}catch(e){mg=null;}}if(mg)mg.gain.value=v;}
const musOk=()=>hwVol||!!mg;window.FH_mus=()=>({v:mv,hw:hwVol,wa:!!mg,paused:MUS.paused});
function musWant(){if(typeof SAVE==='undefined'||SAVE.music===false||document.hidden||window.__appHidden)return 0;const inMenu=!G||G.demo;/* песня только в меню, гараже и магазине; в бою, на паузе и на итогах — тишина (просьба 27.12) */if(!inMenu)return 0;return 0.42*(SAVE.vol!=null?SAVE.vol:0.8);}
setInterval(()=>{const w=musWant();const v=mv+(w-mv)*(w===0?0.5:0.18);musVol(Math.max(0,Math.min(1,Math.abs(w-v)<0.004?w:v)));
 if(w>0&&MUS.paused&&musOn&&musOk())MUS.play().catch(()=>{});if(w===0&&mv<0.005&&!MUS.paused)MUS.pause();},100);
const musStart=()=>{musOn=true;try{audio();}catch(e){}musVol(mv);if(musWant()>0&&MUS.paused&&musOk())MUS.play().catch(()=>{});};
setTimeout(()=>{if(musWant()>0&&musOk())MUS.play().catch(()=>{});try{if(window.AndroidBridge)audio();}catch(e){}},600);
['pointerdown','keydown','touchstart','touchend','pointerup','click'].forEach(ev=>document.addEventListener(ev,musStart,{passive:true}));
/* ===== фон: игра свёрнута / экран погашен — полная тишина ===== */
window.__appHidden=false;
window.__appPause=function(){window.__appHidden=true;try{MUS.pause();}catch(e){}try{if(AC&&AC.state==='running')AC.suspend();}catch(e){}
 try{if(G&&!G.demo&&!G.net&&!paused&&G.state!=='end')togglePause();}catch(e){}};
window.__appResume=function(){window.__appHidden=false;try{if(AC&&AC.state!=='running'&&AC.state!=='closed')AC.resume().catch(()=>{});}catch(e){}if(musWant()>0)MUS.play().catch(()=>{});};
document.addEventListener('visibilitychange',()=>{if(document.hidden)__appPause();else __appResume();});
window.addEventListener('pagehide',()=>__appPause());window.addEventListener('blur',()=>{if(window.AndroidBridge)__appPause();});
window.addEventListener('focus',()=>{if(window.__appHidden&&!document.hidden)__appResume();});

/* ===== сторож звука: если звуковой движок телефона замер (часы звука стоят, хотя он «работает») — собираем его заново ===== */
(function(){let ct=-1,bad=0,made=0;
 function rebuild(){const old=AC;AC=null;MASTER=null;mg=null;noiseBuf=null;for(const k in SL)delete SL[k];try{old.close().catch(()=>{});}catch(e){}
  try{MUS.pause();}catch(e){}if(!hwVol)musNew();made++;audio();}
 window.FH_sndFix=()=>{if(AC)rebuild();};window.FH_sndMade=()=>made;
 setInterval(()=>{if(!AC||document.hidden||window.__appHidden){ct=-1;bad=0;return;}if(AC.state!=='running'){ct=-1;AC.resume().catch(()=>{});return;}
  if(AC.currentTime===ct){if(++bad>=2){bad=0;if(made<6)rebuild();}}else bad=0;ct=AC?AC.currentTime:-1;},1500);})();
