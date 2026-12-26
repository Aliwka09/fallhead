/* ===== FALL HEAD — бой на сервере =====
 Раньше физику считал телефон того, кто создал комнату, а у друга всё приходило с двойной задержкой: нажатие шло к серверу, оттуда к хозяину и обратно.
 Теперь бой считает сам сервер (server/game.js — та же физика). Оба телефона в равных условиях: шлют нажатия, получают одно и то же состояние.
 Если сервер не ответил — играем по-старому, через телефон хозяина. */
(function(){
let c=null,code='',ready=false,m=0,wantAt=0,cb=0,start=null,rx=0,st0=null,zq=Promise.resolve(),lost=0,kAt=0,retry=0;
const T=()=>RL.ROOT+code,J=o=>{if(c&&c.open)c.pub(T()+'/srv',RL.TE.encode(JSON.stringify(o)));};
const me=()=>NET.role==='host'?0:1;
/* прямое соединение в одной сети Wi-Fi быстрее любого сервера — его не трогаем */
let rtt=999;const direct=()=>NET.mode==='lan'||(NET.mode==='rtc'&&!rlOn()&&rtt<25);
async function measure(){try{const p=NET.pc;if(NET.mode!=='rtc'||rlOn()||!p||!p.getStats)return;const s=await p.getStats();s.forEach(r=>{if(r.type==='candidate-pair'&&r.state==='succeeded'&&r.currentRoundTripTime>0&&(r.nominated||r.selected))rtt=r.currentRoundTripTime*1000;});}catch(e){}}
function open(){if(c||!code||!window.RL||/[?&]srv=0/.test(location.search))return;const my=mqc();c=my;}
function mqc(){let up=false;const q=RL.mq(RL.OWN+code,()=>{up=true;ready=false;retry=0;J({k:'hi',p:me(),z:RL.canZ});if(NET.srv&&NET.role==='host')lost=performance.now();},(x,topic,b)=>{const k=b[0],d=b.subarray(1);
   if(k===1)zq=zq.then(()=>RL.unzip(d)).then(got).catch(()=>{});else{const s=RL.TD.decode(d);zq=zq.then(()=>got(s)).catch(e=>console.warn('srv',e));}},
  ()=>{if(c===q){c=null;ready=false;if(NET.on&&code)setTimeout(open,Math.min(4000,400*++retry));}});q.sub(RL.ROOT+code+'/sn'+me());return q;}
function got(s){const o=JSON.parse(s);rx=performance.now();
 if(o.t==='s'){slow(o);if(!NET.srv||o.m!==NET.gm||o.q<=NET.lastSeq)return;NET.lastSeq=o.q;const v=o.c&&o.c[me()];o.c=v==null?undefined:v;NET.snap=o;niPush(o);return;}
 if(o.k==='ok'){ready=o.n>1;return;}
 if(o.k==='go'){if(cb){clearTimeout(cb);cb=0;}if(NET.srv&&NET.gm===o.m&&G&&G.net){return;}m=o.m;NET.srv=1;NET.m=Math.max(NET.m||0,o.m);NET.snapN=0;lost=0;netGuestStart({t:'start',m:o.m,arena:o.arena,names:o.names,srv:1});return;}
 if(o.k==='lost'&&NET.srv&&NET.role==='host'&&start&&performance.now()-lost>1500){lost=performance.now();start.sc=G&&G.score;start.mt=G&&G.mtime;start.m=++NET.m;NET.gm=-1;J(start);}} // сервер перезапустился — продолжаем с тем же счётом
/* сервер обязан идти со скоростью настоящего времени. Если не успевает — не мучаемся рывками, а доигрываем через телефон хозяина с тем же счётом */
let s0=null,bad=0,off=false;
function slow(o){if(o.z||o.m!==NET.gm||!s0||s0.m!==o.m){s0=o.z?null:{t:rx,s:o.sim,m:o.m};if(o.z)bad=0;return;}const d=rx-s0.t;if(d<2500)return;const k=(o.sim-s0.s)/d;s0={t:rx,s:o.sim,m:o.m};bad=k<.8?bad+1:0;window.FH_srvK=k;
 if(bad>=2&&NET.role==='host'&&NET.srv&&G&&G.state!=='end'){const sc=G.score.slice(),mt=G.mtime,kp=G.kp&&G.kp.slice();off=true;console.warn('сервер не успевает',k);srvStop();netHostLocal();if(G&&G.score){G.score=sc;G.mtime=mt;if(kp&&G.kp)G.kp=kp;}}}
const mine=()=>{const o=helloMsg();return {name:o.name,type:o.type,lo:o.lo,mt:o.mt};};
/* хозяин начинает бой. true — сервер взялся */
window.srvStart=function(){if(off||!ready||!c||!c.open||direct()||!NET.peer)return false;NET.m++;
 const P=NET.peer;start={k:'go',m:NET.m,gm:SEL.gm||'classic',ar:SEL.arena,p:[mine(),{name:P.name,type:P.type,lo:P.lo,mt:P.mt}],sv:{turPos:SAVE.turPos,turLvl:SAVE.turLvl}};
 clearTimeout(cb);cb=setTimeout(()=>{cb=0;if(NET.on&&NET.role==='host'){ready=false;netHostLocal();}},2500);J(start);hide('maps');return true;};
window.srvStop=function(){if(!NET.srv)return;NET.srv=0;if(NET.role==='host')J({k:'stop'});};
window.srvInput=function(o){const n=performance.now(),k=JSON.stringify(Object.assign({},o,{k:0,n:0,c:0}));if(k===st0&&n-kAt<66)return;if(n-kAt<14)return;st0=k;kAt=n;o.p2=me();o.c=Math.round(window.FH_clk?FH_clk():n);o.pz=paused?1:0;o.k=NET.lastSeq;o.kk='in';J(o);
};
/* пауза: кадров нет, но сервер должен знать */
setInterval(()=>{if(NET.srv&&NET.on&&G&&G.net&&(paused||document.hidden))J({kk:'in',p2:me(),pz:1,z:1});if(NET.on&&code&&!c)open();if(NET.on&&!rlOn())measure();},300);
setInterval(()=>{const on=NET.on&&NET.mode==='rtc'&&NET.code;if(on){if(code!==NET.code){if(c){const q=c;c=null;q.close();}code=String(NET.code);ready=false;open();}}
 else if(!NET.on&&!NET.rc&&(c||code)){const q=c;c=null;code='';ready=false;NET.srv=0;rtt=999;if(q)q.close();}},150);
window.FH_srv=()=>({k:window.FH_srvK,on:!!NET.srv,ready,open:!!(c&&c.open),rtt});
})();
