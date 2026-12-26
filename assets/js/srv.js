/* ===== FALL HEAD — бой на сервере =====
 Раньше физику считал телефон того, кто создал комнату, а у друга всё приходило с двойной задержкой: нажатие шло к серверу, оттуда к хозяину и обратно.
 Теперь бой считает сам сервер (server/game.js — та же физика). Оба телефона в равных условиях: шлют нажатия, получают одно и то же состояние.
 Если сервер не ответил — играем по-старому, через телефон хозяина. 
   ВЫКЛЮЧЕНО 26.12: на настоящих телефонах бой на сервере зависал на несколько секунд, стоило одному телефону потерять связь.
   Вернули онлайн, на котором играли без проблем: бой считает телефон хозяина. Включить для проверки — ?srv=1 в адресе. */
(function(){
const ON=/[?&]srv=1/.test(location.search);
/* распаковка deflate сразу, в том же кадре (~0,2 мс). Встроенная в браузер работает через длинную цепочку ожиданий: на нагретом телефоне она не поспевала за сервером,
 очередь росла, и бой отставал всё сильнее — «сначала нормально, потом лагает» */
const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],CO=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
function huff(L,n){const c=new Uint16Array(16),o=new Uint16Array(16),s=new Uint16Array(n);for(let i=0;i<n;i++)c[L[i]]++;c[0]=0;for(let i=1;i<16;i++)o[i]=o[i-1]+c[i-1];for(let i=0;i<n;i++)if(L[i])s[o[L[i]]++]=i;return {c,s};}
let FL=null,FD=null,OUTB=new Uint8Array(65536);
function inflate(d){let p=0,bb=0,bn=0,op=0,end=0;const bits=n=>{while(bn<n){if(p>=d.length)throw new Error('zip');bb|=d[p++]<<bn;bn+=8;}const v=bb&((1<<n)-1);bb>>>=n;bn-=n;return v;},
  sym=h=>{let code=0,first=0,ix=0;for(let l=1;l<16;l++){if(!bn){if(p>=d.length)throw new Error('zip');bb=d[p++];bn=8;}code|=bb&1;bb>>>=1;bn--;const k=h.c[l];if(code-k<first)return h.s[ix+code-first];ix+=k;first=(first+k)<<1;code<<=1;}throw new Error('zip');},
  room=n=>{if(op+n>OUTB.length){const q=new Uint8Array(OUTB.length*2+n);q.set(OUTB);OUTB=q;}};
 while(!end){end=bits(1);const t=bits(2);if(t===0){bb=0;bn=0;const n=d[p]|d[p+1]<<8;p+=4;room(n);OUTB.set(d.subarray(p,p+n),op);op+=n;p+=n;continue;}
  let hl,hd;if(t===1){if(!FL){const L=new Uint8Array(288);L.fill(8,0,144);L.fill(9,144,256);L.fill(7,256,280);L.fill(8,280);FL=huff(L,288);FD=huff(new Uint8Array(30).fill(5),30);}hl=FL;hd=FD;}
  else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,L=new Uint8Array(320);for(let i=0;i<nc;i++)L[CO[i]]=bits(3);const h=huff(L.slice(0,19),19);let i=0;const Q=new Uint8Array(320);while(i<nl+nd){const s=sym(h);if(s<16)Q[i++]=s;else{let v=0,n;if(s===16){v=Q[i-1];n=3+bits(2);}else if(s===17)n=3+bits(3);else n=11+bits(7);while(n--)Q[i++]=v;}}hl=huff(Q.subarray(0,nl),nl);hd=huff(Q.subarray(nl,nl+nd),nd);}
  for(;;){let s=sym(hl);if(s<256){if(op>=OUTB.length)room(1);OUTB[op++]=s;continue;}if(s===256)break;s-=257;const n=LB[s]+bits(LX[s]),q=sym(hd),b=DB[q]+bits(DX[q]);room(n);for(let i=0;i<n;i++,op++)OUTB[op]=OUTB[op-b];}}
 return RL.TD.decode(OUTB.subarray(0,op));}
window.FH_inflate=inflate;
let c=null,code='',ready=false,m=0,wantAt=0,cb=0,start=null,rx=0,st0=null,lost=0,kAt=0,retry=0;
const T=()=>RL.ROOT+code,J=o=>{if(c&&c.open)c.pub(T()+'/srv',RL.TE.encode(JSON.stringify(o)));};
const Z=[];let zN=0,zD=0;
let zAt=0;
window.srvPump=function(){if(!Z.length)return;const n0=performance.now();if(window.FH_pred&&FH_pred.cost>6&&n0-zAt<(FH_pred.cost>12?95:62)&&Z.length<5)return;zAt=n0; // телефон горячий и считает медленно — сверяемся с сервером реже, между сверками всё считает сам
 const L=Z.splice(0);zN+=L.length;zD+=L.length-1;try{got(inflate(L[L.length-1]));}catch(e){try{if(L.length>1)got(inflate(L[L.length-2]));}catch(x){}}};
setInterval(()=>{if(Z.length>3)srvPump();},250); // кадры стоят (свёрнуто) — очередь всё равно разбираем
const me=()=>NET.role==='host'?0:1;
/* прямое соединение в одной сети Wi-Fi быстрее любого сервера — его не трогаем */
let rtt=999;const direct=()=>NET.mode==='lan'||(NET.mode==='rtc'&&!rlOn()&&rtt<25);
async function measure(){try{const p=NET.pc;if(NET.mode!=='rtc'||rlOn()||!p||!p.getStats)return;const s=await p.getStats();s.forEach(r=>{if(r.type==='candidate-pair'&&r.state==='succeeded'&&r.currentRoundTripTime>0&&(r.nominated||r.selected))rtt=r.currentRoundTripTime*1000;});}catch(e){}}
function open(){if(!ON||c||!code||!window.RL)return;const my=mqc();c=my;}
function mqc(){let up=false;const q=RL.mq(RL.OWN+code,()=>{up=true;ready=false;retry=0;J({k:'hi',p:me(),z:RL.canZ});if(NET.srv&&NET.role==='host')lost=performance.now();},(x,topic,b)=>{const k=b[0],d=b.subarray(1);
   /* снимки не копим: за один кадр мог прийти целый пакет — нужен только самый свежий. Из пропущенных берём лишь звуки */
   if(k===1){Z.push(d);return;}try{got(RL.TD.decode(d));}catch(e){console.warn('srv',e);}},
  ()=>{if(c===q){c=null;ready=false;if(NET.on&&code)setTimeout(open,Math.min(4000,400*++retry));}});q.sub(RL.ROOT+code+'/sn'+me());return q;}
function got(s){const o=JSON.parse(s);rx=performance.now();
 if(o.t==='s'){slow(o);if(!NET.srv||o.m!==NET.gm||o.q<=NET.lastSeq)return;NET.lastSeq=o.q;const v=o.c&&o.c[me()];o.c=v==null?undefined:v;NET.snap=o;niPush(o);return;}
 if(o.k==='ok'){ready=o.n>1;return;}
 if(o.k==='go'){if(cb){clearTimeout(cb);cb=0;}if(NET.srv&&NET.gm===o.m&&G&&G.net){return;}m=o.m;NET.srv=1;NET.m=Math.max(NET.m||0,o.m);NET.snapN=0;lost=0;netGuestStart({t:'start',m:o.m,arena:o.arena,names:o.names,srv:1});return;}
 if(o.k==='lost'&&NET.srv&&NET.role==='host'&&start&&performance.now()-lost>1500){lost=performance.now();start.sc=G&&G.score;start.mt=G&&G.mtime;start.m=++NET.m;NET.gm=-1;J(start);}} // сервер перезапустился — продолжаем с тем же счётом
/* темп сервера — только для экрана «Кадры и связь». Сам бой посреди раунда больше никуда не переключается */
let s0=null;function slow(o){if(o.z||!s0||s0.m!==o.m){s0=o.z?null:{t:rx,s:o.sim,m:o.m};return;}const d=rx-s0.t;if(d<4000)return;window.FH_srvK=(o.sim-s0.s)/d;s0={t:rx,s:o.sim,m:o.m};}
const mine=()=>{const o=helloMsg();return {name:o.name,type:o.type,lo:o.lo,mt:o.mt};};
/* хозяин начинает бой. true — сервер взялся */
window.srvStart=function(){if(!ready||!c||!c.open||direct()||!NET.peer)return false;NET.m++;
 const P=NET.peer;start={k:'go',m:NET.m,gm:SEL.gm||'classic',ar:SEL.arena,p:[mine(),{name:P.name,type:P.type,lo:P.lo,mt:P.mt}],sv:{turPos:SAVE.turPos,turLvl:SAVE.turLvl}};
 clearTimeout(cb);cb=setTimeout(()=>{cb=0;if(NET.on&&NET.role==='host'){ready=false;netHostLocal();}},2500);J(start);hide('maps');return true;};
window.srvStop=function(){if(!NET.srv)return;NET.srv=0;if(NET.role==='host')J({k:'stop'});};
window.srvInput=function(o){const n=performance.now(),k=JSON.stringify(Object.assign({},o,{k:0,n:0,c:0}));if(k===st0&&n-kAt<66)return;if(n-kAt<14||(c&&c.buffered>3000))return;st0=k;kAt=n;o.p2=me();o.c=Math.round(window.FH_clk?FH_clk():n);o.pz=paused?1:0;o.k=NET.lastSeq;o.kk='in';J(o);
};
/* пауза: кадров нет, но сервер должен знать */
setInterval(()=>{if(NET.srv&&NET.on&&G&&G.net&&(paused||document.hidden))J({kk:'in',p2:me(),pz:1,z:1});if(NET.on&&code&&!c)open();if(ON&&NET.on&&!rlOn())measure();},300);
setInterval(()=>{const on=NET.on&&NET.mode==='rtc'&&NET.code;if(on){if(code!==NET.code){if(c){const q=c;c=null;q.close();}code=String(NET.code);ready=false;open();}}
 else if(!NET.on&&!NET.rc&&(c||code)){const q=c;c=null;code='';ready=false;NET.srv=0;rtt=999;if(q)q.close();}},150);
window.FH_srv=()=>({drop:zD,got:zN,k:window.FH_srvK,on:!!NET.srv,ready,open:!!(c&&c.open),rtt});
})();
