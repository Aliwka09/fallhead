/* ===== FALL HEAD — ПРЯМАЯ СВЯЗЬ ТЕЛЕФОН ↔ ТЕЛЕФОН =====
 «Чёрный ящик» 26.12 показал: все бои шли через сервер комнат, а он для Казахстана — в Европе/на Ближнем Востоке, поэтому нажатие
 друга шло туда-обратно ~420 мс. Прямое соединение не успевало открыться и проигрывало серверу гонку на входе.
 Теперь: заходим через сервер (быстро и надёжно), а в фоне телефоны договариваются напрямую и на ходу переходят на короткий путь.
 Не получилось напрямую (операторы часто запрещают) — идём через ближайший узел Cloudflare (TURN, Алматы), если он включён (/api/turn).
 Сервер остаётся запасным: пропала прямая связь — тут же, без паузы, играем через него и пробуем снова. */
(function(){
const OWN='https://fallhead.abumukenoff.workers.dev',HOST=/\.workers\.dev$/.test(location.hostname)||location.port==='8787'||window.FH_TURN_SAME?'':OWN;
const off=/[?&](nodirect|relay)=1/.test(location.search)&&!/[?&]updirect=1/.test(location.search);
let U=null,turn=null,turnAt=0,tries=0,tm=0;
const now=()=>performance.now(),st=window.FH_up={s:'нет',rtt:0,kind:'',n:0,back:0,turn:0};
async function ice(){if(!turn||now()-turnAt>36e5*6){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),3500),r=await fetch(HOST+'/api/turn',{cache:'no-store',signal:c.signal});clearTimeout(t);if(r.ok){const j=await r.json();if(Array.isArray(j.iceServers)){turn=j.iceServers.map(s=>Object.assign({},s,{urls:[].concat(s.urls).filter(u=>!/:53(\?|$)/.test(u))})).filter(s=>s.urls.length);turnAt=now();st.turn=1;}}}catch(e){}}
 return [{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}].concat(turn||[]);}
const sig=o=>netSend(Object.assign({t:'rtc'},o));
function drop(why){const u=U;U=null;if(!u)return;clearInterval(u.iv);if(u.on)back(u);for(const c of [u.ctl,u.st])if(c){c.onmessage=c.onopen=c.onclose=null;}try{u.pc.close();}catch(e){}st.s=why||'закрыто';}
/* вернуться на сервер */
function back(u){if(!u.on)return;u.on=0;if(NET.pc===u.pc&&u.L&&!u.L.shut){NET.pc=u.L;NET.ctl=u.L.ctl;NET.st=u.L.st;st.back++;st.s='через сервер';}}
/* перейти на прямой канал: сервер держим открытым про запас */
function go(u){if(u.on||U!==u||!NET.on||NET.rc)return;if(!(NET.pc&&NET.pc.relay))return;u.L=NET.pc;u.L.spare=1;u.on=1;NET.pc=u.pc;NET.ctl=u.ctl;NET.st=u.st;st.s='напрямую';st.n++;tries=0;kind(u);}
async function kind(u){try{const R=await u.pc.getStats();let p=null;R.forEach(r=>{if(r.type==='candidate-pair'&&r.state==='succeeded'&&(r.nominated||r.selected))p=r;});if(!p)return;const a=R.get(p.localCandidateId),b=R.get(p.remoteCandidateId);st.kind=(a?a.candidateType:'?')+'/'+(b?b.candidateType:'?');st.rtt=Math.round((p.currentRoundTripTime||0)*1000);}catch(e){}}
async function make(id){const cfg={iceServers:await ice()};if(window.FH_ICE_POLICY)cfg.iceTransportPolicy=window.FH_ICE_POLICY;const pc=new RTCPeerConnection(cfg),u={id,pc,on:0,rx:0,hi:0,q:[],at:now()};
 u.ctl=pc.createDataChannel('ctl',{negotiated:true,id:0,ordered:true});u.st=pc.createDataChannel('st',{negotiated:true,id:1,ordered:false,maxRetransmits:0});u.st.binaryType='arraybuffer';
 const onm=e=>{if(U!==u)return;u.rx=now();let m;try{m=JSON.parse(typeof e.data==='string'?e.data:FH_inflate(new Uint8Array(e.data)));}catch(x){return;}
  if(m.t==='hi'){if(!u.hi){u.hi=1;try{u.ctl.send('{"t":"hi"}');}catch(x){}}go(u);return;}netOnMsg(m);};
 u.ctl.onmessage=onm;u.st.onmessage=onm;const op=()=>{if(u.ctl.readyState==='open'&&u.st.readyState==='open')try{u.ctl.send('{"t":"hi"}');}catch(x){}};u.ctl.onopen=op;u.st.onopen=op;
 pc.onicecandidate=e=>{if(e.candidate&&U===u)sig({k:'c',id,c:e.candidate.toJSON?e.candidate.toJSON():e.candidate});};
 pc.onconnectionstatechange=()=>{if(U!==u)return;const s=pc.connectionState;if(s==='failed'||s==='closed'){drop('не вышло');again(8000);}else if(!u.on)st.s=s;};
 u.iv=setInterval(()=>{if(U!==u)return;const n=now();if(!NET.on){drop();return;}
  if(u.was&&n-u.rx>9000){drop('пропала');again(1500);return;} // прямая не ожила — договариваемся заново
  if(!u.on){if(n-u.at>25000&&!u.was){drop('не вышло');again(20000);}else if(u.was&&u.rx&&n-u.rx<200&&n-u.lost>1500)go(u);return;}
  if(++u.k%8===0)kind(u);try{u.ctl.readyState==='open'&&u.ctl.send('{"t":"ping"}');}catch(e){}
  const lim=G&&G.net&&G.state==='play'&&!paused?800:2600;if(n-u.rx>lim&&!document.hidden){if(u.L&&!u.L.shut){u.was=1;u.lost=n;back(u);}}},250);u.k=0;
 return u;}
function again(ms){clearTimeout(tm);if(++tries>12)return;tm=setTimeout(start,ms);}
/* начинает гость */
async function start(){clearTimeout(tm);if(off||U||!NET.on||NET.rc||NET.role!=='guest'||!(NET.pc&&NET.pc.relay)||NET.srv||!window.RTCPeerConnection)return;const id=Math.random().toString(36).slice(2,8),L=NET.pc;st.s='соединяемся';let u;try{u=await make(id);}catch(e){return;}if(NET.pc!==L||U){try{u.pc.close();}catch(e){}clearInterval(u.iv);return;}
 U=u;try{await u.pc.setLocalDescription(await u.pc.createOffer());sig({k:'o',id,sdp:u.pc.localDescription});}catch(e){drop('ошибка');}}
async function onSig(m){if(off)return;try{
 if(m.k==='o'&&NET.role==='host'){if(!(NET.pc&&NET.pc.relay)&&!(U&&U.on))return;drop();const early=[];onSig.early={id:m.id,q:early};const u=await make(m.id);if(onSig.early&&onSig.early.id!==m.id){u.pc.close();clearInterval(u.iv);return;}U=u;await u.pc.setRemoteDescription(m.sdp);u.rd=1;for(const c of early)u.pc.addIceCandidate(c).catch(()=>{});await u.pc.setLocalDescription(await u.pc.createAnswer());sig({k:'a',id:m.id,sdp:u.pc.localDescription});}
 else if(m.k==='a'&&U&&U.id===m.id){await U.pc.setRemoteDescription(m.sdp);U.rd=1;for(const c of U.q)U.pc.addIceCandidate(c).catch(()=>{});U.q=[];}
 else if(m.k==='c'){if(U&&U.id===m.id){if(U.rd)U.pc.addIceCandidate(m.c).catch(()=>{});else U.q.push(m.c);if(onSig.early&&onSig.early.id===m.id&&!U.rd)onSig.early.q.push(m.c);}else if(onSig.early&&onSig.early.id===m.id)onSig.early.q.push(m.c);}
}catch(e){console.warn('direct',e);}}
{const _m=netOnMsg;netOnMsg=function(m){if(m&&m.t==='rtc'){NET.lastRx=now();onSig(m);return;}if(m&&m.t==='hi')return;return _m.apply(this,arguments);};}
{const _u=netUse;netUse=function(){const r=_u.apply(this,arguments);tries=0;drop();clearTimeout(tm);tm=setTimeout(start,900);return r;};}
{const _b=rtcBack;rtcBack=function(){const r=_b.apply(this,arguments);drop();clearTimeout(tm);tm=setTimeout(start,1500);return r;};}
/* выход из игры и настоящий обрыв: закрываем оба пути */
const both=()=>{const u=U,L=u&&u.L;if(!u)return;setTimeout(()=>{if(L&&NET.pc!==L)try{L.close();}catch(e){}},400);u.L=null;setTimeout(()=>{if(U===u)drop();else try{u.pc.close();}catch(e){}},400);};
{const _s=netShut;netShut=function(){clearTimeout(tm);both();return _s.apply(this,arguments);};}
{const _c=netClose;netClose=function(){clearTimeout(tm);both();return _c.apply(this,arguments);};}
{const _d=rtcDown;rtcDown=function(pc){if(U&&U.on&&pc===U.pc){const u=U;if(u.L&&!u.L.shut){u.was=1;u.lost=now();back(u);return;}}
  if(U&&U.on&&U.L===pc){U.L=null;return;} // запасной путь пропал, а прямой жив — играем дальше
  const r=_d.apply(this,arguments);if(NET.rc&&U)both();return r;};}
window.FH_direct={start,get on(){return !!(U&&U.on);},get u(){return U;},drop};
if(!off)addEventListener('load',()=>setTimeout(()=>{ice();},4000));
})();
