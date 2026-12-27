/* ===== FALL HEAD — игра с другом по сети =====
 Подключение по КОДУ из 4 цифр. Хозяин создаёт игру и видит код, друг вводит код (или
 просто нажимает на игру в списке «рядом»).
 • Один Wi-Fi или точка доступа (интернет не нужен) — прямое соединение телефон↔телефон (в APK).
 • Через интернет из разных мест — бесплатный сервер-знакомство PeerJS, дальше напрямую (WebRTC).
 Хозяин считает физику, гость присылает нажатия и получает снимки мира. */
const NET={on:false,role:null,mode:null,pc:null,ctl:null,st:null,rin:null,seq:0,lastSeq:-1,snap:null,sfx:[],m:0,gm:-1,peer:null,lastSend:0,lastRx:0,hold:{a:0,p:0},ended:false,code:'',ws:null,tm:[]};
window.NET=NET;
const AB=()=>window.AndroidBridge&&AndroidBridge.lanHost?AndroidBridge:null;
const PJ={proto:'wss',host:'0.peerjs.com',key:'peerjs',pre:'fallhead-v2-'};
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
function netTimers(){NET.tm.forEach(t=>{clearTimeout(t);clearInterval(t);});NET.tm=[];}

/* ---- общий канал: отправка ---- */
function netSend(o){const s=JSON.stringify(o);try{if(NET.mode==='lan'){AB()&&AB().lanSend(s,false);return;}if(NET.ctl&&NET.ctl.readyState==='open')NET.ctl.send(s);}catch(e){}}
function netSendFast(o){netSendRaw(JSON.stringify(o));}
function netSendRaw(s){try{if(NET.mode==='lan'){AB()&&AB().lanSend(s,true);return;}const ch=NET.st&&NET.st.readyState==='open'?NET.st:null;if(ch&&ch.bufferedAmount<200000){
  /* прямое соединение: большой снимок сжимаем (6–8 КБ → ~1,5 КБ). Раньше он резался на 5–7 пакетов, и потеря любого губила весь снимок, а мобильная сеть забивалась */
  if(s.length>1000&&NET.pc&&!NET.pc.relay&&window.RL&&RL.canZ&&window.FH_inflate){if(zBusy>1)return;zBusy++;RL.zip(s).then(b=>{if(ch.readyState==='open')ch.send(b);}).catch(()=>{}).finally(()=>zBusy--);return;}
  ch.send(s);}}catch(e){}}
let zBusy=0;
/* нажатия гостя: через посредника шлём сразу при изменении, иначе не чаще 12 раз в секунду */
let inKey='',inAt=0;function netInput(o){if(NET.srv&&window.srvInput){srvInput(o);return;}const g=window.FH_pred&&FH_pred.pose?FH_pred.pose():null;if(window.rlOn&&rlOn()){const k=JSON.stringify(Object.assign({},o,{k:0})),n=performance.now();if(k===inKey&&n-inAt<(g?48:80))return;inKey=k;inAt=n;}else{const k=JSON.stringify(Object.assign({},o,{k:0})),n=performance.now();if(k===inKey&&n-inAt<30)return;inKey=k;inAt=n;}if(g)o.g=g;o.n=NET.outN=(NET.outN||0)+1;o.c=Math.round(window.FH_clk?FH_clk():performance.now());/* время нажатия по часам гостя — хозяин вернёт его в снимке */netSendFast(o);}
function myName(){return (SAVE.name||'ИГРОК').toUpperCase().slice(0,14);}

/* ---- приём из локальной сети (Android) ---- */
function netPump(){const B=AB();if(!B||(!NET.role))return;let s;try{s=B.lanPoll();}catch(e){return;}if(!s)return;
 const L=s.split('\n');let lastS=-1;for(let i=L.length-1;i>=0;i--)if(L[i].startsWith('{"t":"s"')){lastS=i;break;}
 for(let li=0;li<L.length;li++){const line=L[li];
  if(line.startsWith('{"t":"s"')&&li!==lastS)continue; // устаревшие снимки не разбираем
  if(line==='\u0001open'){
   if(NET.on&&NET.rc){NET.rc=0;NET.lastRx=performance.now();if(NET.role==='guest')netSend({t:'hello',name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)});toast('Связь восстановлена ✔');continue;} // тот же друг вернулся — игра продолжается
   if(NET.role==='host'){if(NET.on){NET.on=false;NET.peer=null;netTimers();} netUse('lan');continue;} // новый друг
   // гость: соединились по сети, но «подключено» только когда хозяин ответит
   NET.mode='lan';netSend({t:'hello',name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)});joinStatus('Соединяемся с другом… ⏳');
   const tm=setTimeout(()=>{if(!NET.on&&NET.role==='guest'){try{AB()&&AB().lanClose();AB()&&AB().lanDiscover(true);}catch(e){}joinFail('Друг не ответил — попробуй ещё раз');}},5000);NET.tm.push(tm);continue;}
  if(line==='\u0001close'){if(NET.mode==='lan'&&NET.on){if(!NET.rc){NET.rc=performance.now();toast('Связь прервалась — переподключаемся… 📶');}netRejoin();}continue;}
  if(line==='\u0001fail'){if(NET.on&&NET.rc){netRejoin();continue;}if(NET.role==='guest'&&!NET.on)joinFail('Не получилось подключиться к игре рядом');continue;}
  if(NET.mode!=='lan')continue;let m;try{m=JSON.parse(line);}catch(e){continue;}
  if(m.t==='busy'){joinFail('У друга уже идёт игра с кем-то');continue;}
  if(m.t==='hello'&&NET.role==='guest'&&!NET.on){NET.peer=m;netUse('lan');continue;}
  netOnMsg(m);}
}
window.netPump=netPump;
/* автопереподключение по Wi-Fi: гость сам стучится к тому же другу, хозяин ждёт; 15 с — потом выход */
function netRejoin(){if(NET.role!=='guest'||!NET.lanAddr)return;clearTimeout(NET.rjT);NET.rjT=setTimeout(()=>{if(NET.on&&NET.rc&&AB()){try{AB().lanJoin(NET.lanAddr.ip,NET.lanAddr.port|0);}catch(e){}}},900);}
setInterval(()=>{if(!NET.on||!NET.rc)return;const lim=NET.away?120000:NET.mode==='lan'?15000:45000,left=Math.ceil((lim-(performance.now()-NET.rc))/1000);
 if(left<=0){NET.rc=0;netLost();}else if(NET.mode==='rtc'&&G&&G.net&&performance.now()-NET.rc>1500)netBan(left);},500);
setInterval(()=>{try{netPump();}catch(e){}},60); // сообщения забираем и когда игра на паузе/в меню
/* игру свернули (звонок, ответ в WhatsApp): ставим паузу обоим и ждём друга до 2 минут, а не выкидываем */
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){NET.hidAt=performance.now();if(NET.on){if(G&&G.net&&!paused&&G.state!=='end'&&!NET.rc)togglePause();netSend({t:'away',v:1});}return;}
 const was=NET.hidAt?performance.now()-NET.hidAt:0;NET.lastRx=performance.now();NET.hidAt=0;
 if(NET.on&&!NET.rc){netSend({t:'away',v:0});
  if(NET.mode==='rtc'&&was>8000){const pc=NET.pc,t0=NET.lastRx;setTimeout(()=>{if(NET.pc===pc&&NET.on&&!NET.rc&&NET.lastRx<=t0)rtcDown(pc);},2500);}}
 else if(NET.role==='host'&&!NET.on&&was>3000){window.rlStop&&rlStop();hostRoom(1);} // пока хозяин отправлял ссылку, Safari мог закрыть комнату — открываем заново с тем же кодом
});
addEventListener('pagehide',e=>{if(NET.on&&!e.persisted)netSend({t:NET.role==='guest'&&NET.mode==='rtc'?'gone':'bye'});}); // гость закрыл/обновил страницу — хозяин держит комнату с тем же кодом

/* соединение установлено (первым сработавшим способом) */
function netUse(mode){if(NET.on)return;NET.mode=mode;NET.on=true;NET.lastRx=performance.now();
 if(mode==='lan'){pjClose();try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;}
 else{try{AB()&&AB().lanStopHost();AB()&&AB().lanDiscover(false);}catch(e){}pjClose(NET.role==='host'&&!(NET.pc&&NET.pc.relay));} // комната остаётся, только чтобы ответить третьему «занято»
 netTimers();
 netSend(helloMsg());
 // поддержка связи: пустое сообщение раз в секунду, чтобы не считать друга пропавшим в меню
 let tick=performance.now();
 NET.tm.push(setInterval(()=>{if(!NET.on)return;const now=performance.now();if(now-tick>3000)NET.lastRx=Math.max(NET.lastRx,now-1000);tick=now; // телефон «спал» — это не обрыв
  netSend({t:'ping'});if(NET.rc)return;const q=now-NET.lastRx;
  if(NET.away&&!(window.rlOn&&rlOn())){if(q>120000)netLost();}else if(NET.mode==='rtc'){if(q>4500)rtcDown(NET.pc);}else if(q>16000)netLost();},1000));
 netConnected();}

/* ---- обрыв интернет-соединения: мир замирает, комната с тем же кодом открывается снова, гость сам возвращается ---- */
function netBan(t){let b=$('netBan');if(!t){if(b)b.remove();return;}
 if(!b){b=document.createElement('div');b.id='netBan';b.innerHTML='<div class="nbc"><b>📶 Друг отключился</b><p>Ждём, вдруг вернётся: <i></i> сек</p><button class="pxbtn red2">Выйти в меню</button></div>';document.body.appendChild(b);
  b.querySelector('button').onclick=()=>{try{SFX.click();}catch(e){}toMenu();netBan('');};}
 b.querySelector('i').textContent=t;}
/* друг пропал, пока мы в комнате (бой не идёт) */
function netGone(){if($('wGone'))return;wifiPop('<div class="wbig" id="wGone" style="color:#ffd23f">📶 Друг отключился</div><div class="wsub">Ждём, пока вернётся…'+(NET.role==='host'?'<br>Код игры прежний: <b>'+NET.code+'</b>':'')+'</div>');}
function rtcDown(pc){if(!NET.on||NET.mode!=='rtc'||NET.rc||NET.pc!==pc)return;
 NET.rc=performance.now();NET.rin=null;NET.rcP=paused;if(G&&G.net)paused=true;
 NET.pc=null;NET.ctl=null;NET.st=null;try{pc&&pc.close();}catch(e){}
 if(!(G&&G.net))netGone(); // в бою окно «друг отключился» показываем, только если связь не вернулась за 1,5 с
 if(NET.role==='host')hostRoom(1);else guestRejoin();}
function rtcBack(){NET.rc=0;NET.away=false;NET.lastRx=performance.now();NET.ack=0;NET.snapN=0;netBan('');pjClose();if(G&&G.net)paused=NET.rcP;
 netSend(helloMsg());toast('Связь восстановлена ✔');
 if(NET.role==='host'){if(G&&G.net){netSend(startMsg());netSend({t:'pause',v:paused});}else{netSend({t:'lobby'});if($('wGone'))netLobby();}}else if($('wGone'))netGuestWait();}
/* версия игры: если у друга осталась открытой старая страница, управление и физика не совпадут — обновляем её сами */
const FH_V=(()=>{const s=document.querySelector('script[src*="net.js"]'),m=s&&/v=(\d+)/.exec(s.src);return m?m[1]:'';})();window.FH_V=FH_V;
let verRe='';
function verCheck(m){if(!FH_V||NET.rc||(G&&G.net))return;if(!m.v){toast('У друга старая версия — пусть закроет вкладку и откроет игру заново');return;}if(m.v===FH_V)return;
 if(m.v<FH_V){toast('Игра у друга обновляется…');
  if(NET.role==='guest'&&verRe!==m.v){verRe=m.v;const c=NET.code; // хозяин перезагрузится и откроет комнату с тем же кодом — сами заходим обратно (один раз)
   setTimeout(()=>{if((G&&G.net)||NET.on||$('menu').classList.contains('hide'))return;openWifi();$('wJoin').click();const i=$('wCodeIn');if(i)i.value=c;joinCode(c,{wait:60});},3500);}
  return;}
 let was='';try{was=sessionStorage.getItem('fh_up')||'';sessionStorage.setItem('fh_up',m.v);}catch(e){return;}if(was===m.v)return; // уже пробовали — не зацикливаемся
 toast('Вышла новая версия — обновляю…');const g=NET.role==='guest',c=NET.code;try{save();}catch(e){}setTimeout(()=>{if(G&&G.net){try{sessionStorage.removeItem('fh_up');}catch(e){}return;}/* друг успел начать бой — не выдёргиваем, обновимся в следующий раз */if(!g&&c)try{sessionStorage.setItem('fh_host',c);}catch(e){}location.href=location.origin+location.pathname+(g&&c?'?join='+c:'');},900);}
function helloMsg(){const o={t:'hello',v:FH_V,name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)};if(window.FHW&&FHW.pack)o.mt=FHW.pack(o.type,o.lo);if(NET.role==='host')o.sid=NET.sid;return o;}
function startMsg(){return{t:'start',srv:NET.srv?1:0,m:NET.srv?NET.gm:NET.m,arena:Object.keys(ARENAS).find(k=>ARENAS[k]===G.A),names:G.names};}

function netReset(){IQ.q=[];IQ.base=null;IQ.dl=null;NET.away=false;NET.inN=0;netBan('');NET.rc=0;NET.ack=0;NET.on=false;NET.peer=null;NET.rin=null;NET.snap=null;NET.lastSeq=-1;NET.gm=-1;NET.sfx=[];NET.ended=false;window.netPre=null;}
function netShut(){NET.gen=(NET.gen||0)+1;netTimers();pjClose();try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;NET.ctl=null;NET.st=null;try{AB()&&AB().lanClose();}catch(e){}NET.mode=null;}
function netLost(){if(!NET.role)return;const was=NET.on;const inGame=G&&G.net;NET.role=null;netShut();netReset();
 if(inGame){paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);}
 hide('popg');hide('maps');if(!inGame){show('menu');refreshMain();}
 toast(was?'Связь с другом потеряна 📶':'Не удалось подключиться');}
function netClose(silent){if(NET.on)netSend({t:'bye'});const r=NET.role,pc=NET.pc;NET.role=null;
 // «пока» должно успеть уйти; закрываем именно ЭТО соединение — новое, созданное сразу после, не трогаем
 NET.pc=null;if(pc)setTimeout(()=>{try{pc.close();}catch(e){}},300);const lan=NET.mode==='lan'||AB();NET.gen=(NET.gen||0)+1;netTimers();pjClose();NET.ctl=null;NET.st=null;NET.mode=null;
 if(lan)setTimeout(()=>{if(!NET.role)try{AB()&&AB().lanClose();}catch(e){}},150);netReset();if(!silent&&r)toast('Отключено');}

/* ---- интернет: сервер-знакомство PeerJS + WebRTC ---- */
function pjClose(keepRelay){if(!keepRelay&&window.rlStop)rlStop();const w=NET.ws;NET.ws=null;if(w){try{w.onclose=null;w.close();}catch(e){}}}
function pjOpen(id,tok){return new Promise((res,rej)=>{let ws;try{ws=new WebSocket(PJ.proto+'://'+PJ.host+'/peerjs?key='+PJ.key+'&id='+encodeURIComponent(id)+'&token='+(tok||Math.random().toString(36).slice(2))+'&version=1.5.4');}catch(e){rej('noweb');return;}
 const to=setTimeout(()=>{try{ws.close();}catch(e){}rej('timeout');},9000);let ok=false;
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}
  if(!ok){if(m.type==='OPEN'){ok=true;clearTimeout(to);const hb=setInterval(()=>{try{ws.readyState===1&&ws.send('{"type":"HEARTBEAT"}');}catch(x){}},5000);ws.addEventListener('close',()=>clearInterval(hb));res(ws);}
   else if(m.type==='ID-TAKEN'){clearTimeout(to);rej('taken');}else if(m.type==='ERROR'){clearTimeout(to);rej('err');}return;}
  ws.onpj&&ws.onpj(m);};
 ws.onerror=()=>{if(!ok){clearTimeout(to);rej('neterr');}};ws.onclose=()=>{if(!ok){clearTimeout(to);rej('closed');}};});}
function pjSend(ws,type,dst,payload){try{ws.send(JSON.stringify({type,dst,payload}));}catch(e){}}
function waitIce(pc,ms){return new Promise(res=>{if(pc.iceGatheringState==='complete')return res();const t=setTimeout(res,ms||3000);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);res();}});});}
function rtcMake(){try{NET.pc&&NET.pc.close();}catch(e){}const pc=NET.pc=new RTCPeerConnection({iceServers:ICE});
 NET.ctl=pc.createDataChannel('ctl',{negotiated:true,id:0,ordered:true});
 NET.st=pc.createDataChannel('st',{negotiated:true,id:1,ordered:false,maxRetransmits:0});
 const onm=e=>{if(NET.pc===pc&&NET.mode==='rtc'){let m;try{m=JSON.parse(typeof e.data==='string'?e.data:FH_inflate(new Uint8Array(e.data)));}catch(x){return;}netOnMsg(m);}};
 NET.st.binaryType='arraybuffer';NET.ctl.onmessage=onm;NET.st.onmessage=onm;
 NET.ctl.onopen=()=>{if(NET.pc!==pc)return;if(NET.on&&NET.rc)rtcBack();else if(!NET.on)netUse('rtc');};
 NET.ctl.onclose=()=>{rtcDown(pc);};
 pc.onconnectionstatechange=()=>{if(NET.pc!==pc)return;const s=pc.connectionState;if(s==='failed'||s==='closed')rtcDown(pc);if(s==='failed'&&!NET.on&&NET.role==='guest')joinFail('Интернет-соединение не получилось. Попробуйте один Wi-Fi или точку доступа',1);};
 return pc;}

/* ---- окно ---- */
function wifiPop(inner,noClose){popg('<div class="ribbon"><img class="uii" src="assets/ui/multi.png">ИГРА ПО СЕТИ</div>'+inner+(noClose?'':'<button class="pxbtn red2" style="padding:8px 22px;margin-top:8px" id="wClose">Закрыть</button>'));
 const c=$('wClose');if(c)c.onclick=()=>{netClose(true);closePop();};}
function openWifi(){SFX.click();netClose(true);netShut();NET.role=null;
 wifiPop((window.FH_WEB?'<div class="wsub">Играйте откуда угодно: рядом или из разных городов.<br>Нужен интернет у обоих.</div>':'<div class="wsub">Друг рядом — будьте в одной Wi-Fi сети или включи на одном телефоне <b>точку доступа</b> (интернет не нужен).<br>Друг далеко — просто включите интернет и введите код.</div>')+
  '<div class="opt" style="gap:14px;margin-top:10px"><button class="pxbtn pur2 bb side" id="wHost"><span class="ti">🏠</span>Создать игру</button><button class="pxbtn navy bb side" id="wJoin"><span class="ti">🔗</span>Присоединиться</button></div>');
 $('wHost').onclick=wifiHost;$('wJoin').onclick=wifiJoin;}

/* ---- хозяин ---- */
function newCode(){const p=window.FH_preCode;window.FH_preCode=null;if(p)return p;return String(1000+Math.floor(Math.random()*9000));}
async function wifiHost(){SFX.click();netShut();netReset();NET.role='host';const code=NET.code=newCode();const B=AB();
 wifiPop('<div class="wsub">Твой код игры:</div><div class="wcodeBig" id="wCode">'+code.split('').map(d=>'<i>'+d+'</i>').join('')+'</div>'+
  '<div class="wstat" id="wLan">'+(B?'📶 Wi-Fi / точка доступа: <b>ждём друга…</b>':'')+'</div>'+
  '<div class="wstat" id="wNetS">🌐 Интернет: <b>подключаемся…</b></div>'+
  '<div class="wsub small">Друг жмёт «Присоединиться» — игра появится у него в списке. Или пусть введёт код <b>'+code+'</b>.</div>');
 if(B){try{const r=JSON.parse(B.lanHost(code,myName()));if(r.ok){const e=$('wLan');if(e&&r.ip)e.innerHTML+='<small> (адрес: '+r.ip.split(',')[0]+')</small>';}else{const e=$('wLan');if(e)e.innerHTML='📶 Wi-Fi: <b>не включён</b> — включи Wi-Fi или точку доступа';}}catch(e){}}
 NET.tok=Math.random().toString(36).slice(2)+Date.now().toString(36);NET.sid=Math.random().toString(36).slice(2);NET.roomOk=false;
 hostRoom(0);
}
/* интернет-комната с кодом игры: сама открывается снова, если связь с сервером пропала (тот же код, тот же ключ) */
async function hostRoom(n){const gen=NET.gen,my=NET.roomN=(NET.roomN||0)+1;const alive=()=>NET.role==='host'&&NET.gen===gen&&NET.roomN===my&&(!NET.on||NET.rc);
 const say=t=>{const e=$('wNetS');if(e)e.innerHTML='🌐 Интернет: <b>'+t+'</b>';};if(!alive())return;pjClose(1);if(window.rlHost)rlHost(NET.code);
 try{if(window.FH_FORCE_RELAY)throw 'force';const ws=await pjOpen(PJ.pre+NET.code,NET.tok);if(!alive()){try{ws.close();}catch(e){}return;}
  NET.ws=ws;NET.roomOk=true;say('готово, ждём друга…');ws.onpj=m=>hostOffer(ws,m);
  const down=()=>{if(NET.ws===ws&&alive()){NET.ws=null;say('переподключаемся…');setTimeout(()=>{if(alive())hostRoom(n+1);},1000);}};
  ws.addEventListener('close',down);if(ws.readyState>1)down();}
 catch(err){if(!alive())return;
  if(err==='taken'&&!NET.roomOk&&!AB()){NET.code=newCode();const cb=$('wCode');if(cb)cb.innerHTML=NET.code.split('').map(d=>'<i>'+d+'</i>').join('');
   const hb=[...document.querySelectorAll('#popgIn .wsub.small b')].pop();if(hb)hb.textContent=NET.code;hostRoom(n+1);return;}
  if(!window.FH_FORCE_RELAY&&!(window.rlHost&&/ждём|соедин/i.test(($('wNetS')||{}).textContent||'')))say('нет связи — пробуем ещё…'+(AB()?' (по Wi-Fi/точке доступа играть можно)':''));setTimeout(()=>{if(alive())hostRoom(n+1);},window.FH_FORCE_RELAY?600000:20000);}}
async function hostOffer(ws,m){if(m.type!=='OFFER'||NET.role!=='host'||(NET.on&&!NET.rc))return;const rj=m.payload&&m.payload.rj;
 if(NET.on&&NET.rc&&rj!==NET.sid){ // друг перезагрузил страницу и зашёл по коду заново — начинаем с выбора режима
  netTimers();NET.on=false;netReset();netToMenu();}
 try{const pc=rtcMake();await pc.setRemoteDescription(m.payload.sdp);await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc,2500);if(NET.pc!==pc)return;pjSend(ws,'ANSWER',m.src,{sdp:pc.localDescription});}catch(x){}}
function netToMenu(){if(!(G&&G.net))return;paused=false;hide('pause');hide('over');hide('maps');show('menu');try{refreshMain();}catch(e){}startMatch(true);}

/* ---- гость ---- */
function wifiJoin(){SFX.click();netShut();netReset();NET.role='guest';const B=AB();
 wifiPop((B?'<div class="wsub">Игры рядом (один Wi-Fi или точка доступа):</div><div class="wlist" id="wList"><div class="wsub small">Ищем… ⏳</div></div>':'')+
  '<div class="wsub">'+(B?'Нет в списке? ':'')+'Введи код, который видит друг:</div>'+
  '<div class="wbtns"><input class="pxin wcodein" id="wCodeIn" inputmode="numeric" maxlength="15" placeholder="0000" autocomplete="off"><button class="pxbtn yel2 wsm" id="wGo">Подключиться</button></div><div class="wsub small" id="wJs"></div>');
 const go=()=>{const v=($('wCodeIn').value||'').trim();if(!v){toast('Введи код');return;}joinCode(v);};
 $('wGo').onclick=go;$('wCodeIn').onkeydown=e=>{if(e.key==='Enter')go();};
 if(B){try{B.lanDiscover(true);}catch(e){}
  const upd=()=>{if(NET.role!=='guest'||NET.on)return;let L=[];try{L=JSON.parse(B.lanList());}catch(e){}NET.found=L;const box=$('wList');if(!box)return;
   const key=L.map(g=>g.ip+g.code).join();if(box.dataset.k===key)return;box.dataset.k=key;
   box.innerHTML=L.length?L.map((g,i)=>'<button class="pxbtn grn2 wgame" data-i="'+i+'"><span>'+(g.name||'ИГРОК')+'</span><small>код '+g.code+'</small></button>').join(''):'<div class="wsub small">Ищем… ⏳ Друг должен нажать «Создать игру»</div>';
   box.querySelectorAll('.wgame').forEach(b=>b.onclick=()=>{const g=L[+b.dataset.i];if(g)joinLan(g);});};
  upd();NET.tm.push(setInterval(upd,600));}
}
function joinStatus(t){const e=$('wJs');if(e)e.innerHTML=t;}
function joinFail(msg,soft){if(NET.on||NET.role!=='guest')return;if(soft&&window.rlTrying&&rlTrying())return;NET.offN=(NET.offN||0)+1; /* поиск окончен: старые таймеры больше не меняют текст */try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;pjClose();joinStatus('<b style="color:#ff8a8a">'+msg+'</b>');toast(msg);}
function joinLan(g){SFX.click();NET.lanAddr={ip:g.ip,port:g.port|0};joinStatus('Подключаемся к '+(g.name||'другу')+'… ⏳');try{AB().lanJoin(g.ip,g.port|0);}catch(e){joinFail('Ошибка подключения');}}
async function joinCode(v,opt){SFX.click();const B=AB();
 // IP-адрес вручную (запасной вариант)
 if(/^\d{1,3}(\.\d{1,3}){3}$/.test(v)){if(!B){joinFail('Адрес работает только в приложении');return;}joinLan({ip:v,port:47778,name:v});return;}
 const code=v.replace(/\D/g,'');if(code.length!==4){toast('Код — это 4 цифры');return;}
 // сначала ищем среди игр рядом
 const near=(NET.found||[]).find(g=>g.code===code);if(near){joinLan(near);return;}
 joinStatus('Ищем игру '+code+'… ⏳');
 if(B){await new Promise(r=>setTimeout(r,1300));if(NET.on||NET.role!=='guest')return;let L=[];try{L=JSON.parse(B.lanList());}catch(e){}const g=L.find(g=>g.code===code);if(g){joinLan(g);return;}}
 // через интернет
 NET.code=code;NET.waited=0;NET.waitTo=opt&&opt.wait?performance.now()+opt.wait*1000:0;guestOffer(false);
}
/* гость стучится в комнату. rj — возвращение после обрыва */
async function guestOffer(rj){const code=NET.code,gen=NET.gen,my=NET.offN=(NET.offN||0)+1;const alive=()=>NET.role==='guest'&&NET.gen===gen&&NET.offN===my&&(rj?NET.rc:!NET.on);
 const again=ms=>{if(alive())setTimeout(()=>{if(alive())guestOffer(rj);},ms);};
 const fail=(msg,end)=>{if(!alive())return;if(!end&&window.rlTrying&&rlTrying())return;if(rj){again(1500);return;}
  if(NET.waitTo>performance.now()){NET.waited=1;joinStatus('Ждём, пока друг вернётся в игру… ⏳');again(2000);return;} // пришли по ссылке, а хозяин ещё в мессенджере
  joinFail(msg);};
 pjClose();const tEnd=performance.now()+(rj?12000:18000);if(window.rlGuest){rlGuest(code,rj,alive);
  // общий срок: пока ищем через посредника, ошибки прямого соединения не показываем
  NET.tm.push(setTimeout(()=>{if(alive())fail('Игра с кодом '+code+' не найдена. Проверь код и чтобы у друга было открыто окно с кодом',1);},tEnd-performance.now()));
  // быстрые честные ответы: кода точно нет / нет интернета
  if(!rj)NET.tm.push(setTimeout(()=>{if(!alive()||rlFound())return;const n=rlOpen(),P=NET.pc;if(n&&!(P&&P.remoteDescription))fail('Игра с кодом '+code+' не найдена. Проверь код',1);else if(!n&&NET.pjBad===my)fail('Нет связи с интернетом',1);},7200));}
 let ws;try{if(window.FH_FORCE_RELAY)throw 'force';ws=await pjOpen('fhg-'+Math.random().toString(36).slice(2,10));}catch(e){NET.pjBad=my;fail(AB()?'Игра с таким кодом не найдена рядом, а интернета нет':'Нет интернета');return;}
 if(!alive()){try{ws.close();}catch(e){}return;}
 NET.ws=ws;if(!rj&&!NET.waited)joinStatus('Ищем друга… ⏳');
 const pc=rtcMake();await pc.setLocalDescription(await pc.createOffer());await waitIce(pc,3000);if(NET.pc!==pc||!alive())return;
 ws.onpj=async m=>{if(m.type==='ANSWER'&&NET.pc===pc){try{await pc.setRemoteDescription(m.payload.sdp);}catch(e){}}else if(m.type==='EXPIRE'||m.type==='ERROR'){NET.expd=my;fail('Игра с кодом '+code+' не найдена');}};
 const pl={sdp:pc.localDescription,type:'data',connectionId:'fh'+Date.now()};if(rj)pl.rj=NET.sid||'-';pjSend(ws,'OFFER',PJ.pre+code,pl);
 if(!window.rlGuest)NET.tm.push(setTimeout(()=>{if(NET.pc===pc)fail('Игра с кодом '+code+' не отвечает. Проверь код');},rj?8000:16000));}
function guestRejoin(){if(NET.role==='guest'&&NET.rc&&NET.mode==='rtc')guestOffer(true);}

/* ---- после подключения: хозяин выбирает режим ---- */
const NET_MODES=[['classic','КЛАССИКА','assets/ui2/i_fight.png'],['ball','ФУТБОЛ','assets/modes/ball.png'],['koth','ЦАРЬ ГОРЫ','assets/modes/flag.png'],['time','НА ВРЕМЯ','assets/modes/hourglass.png']];
function netConnected(){try{SFX_RAW.pick&&SFX_RAW.pick();}catch(e){}
 if(NET.role==='host'){const w=()=>{if(!NET.on)return;if(!NET.peer){NET.tm.push(setTimeout(w,100));return;}toast('Друг подключился: '+(NET.peer.name||'')+' 🎉');netLobby();};w();}
 else netGuestWait();}
function netLobby(){if(!NET.on)return;if(G&&G.net&&!G.demo&&G.state!=='end'&&$('over').classList.contains('hide')&&$('menu').classList.contains('hide'))return; /* бой уже идёт — окно комнаты поверх него не нужно */if(NET.rc){netGone();return;}netSend({t:'lobby'});const via=NET.mode==='lan'?'📶 по Wi-Fi':window.rlOn&&rlOn()?'🌐 через сервер':'🌐 напрямую';
 wifiPop('<div class="wbig">✔ '+(NET.peer&&NET.peer.name||'ДРУГ')+' в игре!</div><div class="wsub small">'+via+'</div><div class="wsub">Выбери режим:</div><div class="wmodes">'+
  NET_MODES.map(([k,n,ic])=>'<button class="pxbtn '+(SEL.gm===k?'yel2':'navy')+' wmode" data-k="'+k+'"><img src="'+ic+'" onerror="this.style.display=\'none\'"><span>'+n+'</span></button>').join('')+'</div>');
 document.querySelectorAll('.wmode').forEach(b=>b.onclick=()=>{SFX.click();SEL.gm=b.dataset.k;hide('popg');openMaps('net');});}
function netGuestWait(){if(G&&G.net&&NET.gm===G.netM&&G.state!=='end')return; /* бой уже идёт — окно ожидания поверх него не нужно */wifiPop('<div class="wbig">✔ Подключено!</div><div class="wsub">Друг выбирает режим и карту…<br>Твоя машина — та, что выбрана в гараже.</div>');}
{const _tp=togglePause;togglePause=function(fromNet){if(NET.rc&&!fromNet&&G&&G.net)return;return _tp.apply(this,arguments);};} // пока восстанавливаем связь — пауза не переключается
/* «Назад» с выбора карты — в комнату к другу, а не разрыв связи */
{const mb=$('mBack'),_mb=mb.onclick;mb.onclick=function(){if(mapMode==='net'&&NET.on){hide('maps');show('menu');refreshMain();netLobby();return;}return _mb.apply(this,arguments);};}
/* «Меню» после матча по сети — назад в комнату, а не разрыв */
{const _tm=toMenu;toMenu=function(){if(window.srvStop)srvStop();if(G&&G.net&&NET.on&&(NET.rc||NET.away)){NET.rc=0;netClose(true);netBan('');const r=_tm.apply(this,arguments);hide('popg');hide('maps');toast('Ты вышел из игры с другом');return r;} // друг ушёл — выходим сразу в главное меню
 if(G&&G.net&&NET.on){paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);if(NET.role==='host')netLobby();else{NET.gm=-1;NET.snap=null;netSend({t:'leave'});netGuestWait();}return;}return _tm.apply(this,arguments);};}

function netOnMsg(m){NET.lastRx=performance.now();
 switch(m.t){
  case 'ping':break;
  case 'dg':NET.dg=m;NET.dgAt=performance.now();break; // как дела на телефоне друга
  case 'hello':NET.peer=m;verCheck(m);if(NET.role==='guest'&&m.sid)NET.sid=m.sid;break;
  case 'away':NET.away=!!m.v;toast(m.v?'Друг свернул игру — ждём его… 📱':'Друг вернулся ✔');break;
  case 'leave':if(NET.role==='host'&&G&&G.net){if(window.srvStop)srvStop();netToMenu();toast('Друг вышел в меню');netLobby();}break;
  case 'lobby':if(NET.role==='guest'){if(G&&G.net){paused=false;hide('pause');hide('over');show('menu');try{refreshMain();}catch(e){}startMatch(true);}netGuestWait();}break;
  case 'in':if(m.n&&NET.inN&&m.n<NET.inN)break;NET.inN=m.n||0;if(typeof m.c==='number')inPush(m);else NET.rin=m;if(m.k>0)NET.ack=m.k;break;
  case 's':if(NET.role==='guest'){if(m.m!==NET.gm||m.q<=NET.lastSeq)return;NET.lastSeq=m.q;NET.snap=m;niPush(m);}break;
  case 'start':if(NET.role==='guest')netGuestStart(m);break;
  case 'pause':if(document.hidden&&!m.v){netSend({t:'pause',v:true});break;}if(G&&G.net&&paused!==m.v)togglePause(true);break; // свёрнутую игру нельзя «продолжить» с другого телефона
  case 'again':if(NET.role==='host'&&G&&G.state==='end')netAgain();break;
  case 'gone':if(NET.role==='host')rtcDown(NET.pc);break;
  case 'bye':NET.on=false;netLost();break;
 }
}

/* нажатия гостя применяем по ИХ часам: связь дрожит, но каждое нажатие действует ровно столько, сколько гость держал кнопку.
 Поэтому предсказание на телефоне гостя совпадает с боем хозяина, и машину не дёргает */
const IQN=()=>({q:[],base:null,jit:0,dl:null,at:0,rin:null}),IQ=IQN(),IQS=[IQN(),IQ]; // [создатель комнаты, друг]: на сервере нажатия обоих приходят одинаково
function inPush(m,i){const Q=IQS[i==null?1:i],n=performance.now(),d=n-m.c;if(Q.base===null||Math.abs(d-Q.base)>3000||n-Q.last>4000){Q.q=[];Q.base=d;Q.jit=15;Q.dl=d+15;Q.at=n;}
 Q.last=n;Q.base=Math.min(Q.base+0.05,d);Q.jit=Math.max(Q.jit*0.994,Math.min(130,d-Q.base));Q.q.push(m);if(Q.q.length>80)Q.q.shift();}
function netRin(i){const Q=IQS[i==null?1:i],n=performance.now();if(Q.dl===null)return Q===IQ&&NET.rin||{};const w=Q.base+Math.min(130,Q.jit*0.9+4),fd=Math.min(100,n-Q.at);Q.at=n;Q.dl+=Math.max(-fd*0.03,Math.min(fd*0.08,w-Q.dl));
 while(Q.q.length&&Q.q[0].c+Q.dl<=n)Q.rin=Q.q.shift();if(Q!==IQ)return Q.rin||{};NET.rin=Q.rin||NET.rin;return NET.rin||{};}
window.netRin=netRin;
/* хозяин принимает положение машины гостя: он сам её ведёт. Подтягиваем за 2–3 сообщения, чтобы и у хозяина она шла ровно */
let gpD=null;const HS=NET.hs={x:0,y:0,a:0,vx:0,vy:0,va:0,t:0};
window.FH_hs=()=>hsRun();function hsRun(){const n=performance.now(),dt=Math.min(.1,(n-HS.t)/1000);HS.t=n;if(!(dt>0))return;const w=2/.16,e=Math.exp(-w*dt);for(const [p,v] of [['x','vx'],['y','vy'],['a','va']]){const x=HS[p],u=HS[v],q=u+w*x;HS[p]=(x+q*dt)*e;HS[v]=(u-w*q*dt)*e;}}
{const _r=render;render=function(){const c=G&&G.net&&G.net.role==='host'&&!NET.srv&&G.cars&&G.cars[1];if(!c||c.dead||G.state!=='play'){HS.x=HS.y=HS.a=HS.vx=HS.vy=HS.va=0;return _r.apply(this,arguments);}
 hsRun();const x=c.x,y=c.y,a=c.a;c.x+=HS.x;c.y+=HS.y;c.a+=HS.a;try{return _r.apply(this,arguments);}finally{c.x=x;c.y=y;c.a=a;}};}
window.netPose=function(car){const r=NET.rin,g=r&&r.g;if(!g||g===gpD||!car||car.dead||G.state!=='play'||NET.srv)return;gpD=g;if((g[7]|0)!==(car.ev|0))return;
 const e=Math.max(0,Math.min(180,performance.now()-IQ.dl-g[0]))/1000,x=g[1]+g[4]*e,y=g[2]+g[5]*e,a=g[3]+g[6]*e,dx=x-car.x,dy=y-car.y,d=Math.hypot(dx,dy);if(!(d<230))return;
 /* бой считаем по точному месту, а на экране разница тает мягко, вместе со скоростью (HS — поправка картинки) */
 const da=Math.atan2(Math.sin(a-car.a),Math.cos(a-car.a));hsRun();HS.x-=dx;HS.y-=dy;HS.a-=da;HS.vx-=g[4]-car.vx;HS.vy-=g[5]-car.vy;HS.va-=g[6]-car.w;if(Math.hypot(HS.x,HS.y)>300)HS.x=HS.y=HS.vx=HS.vy=0;
 car.x=x;car.y=y;car.a+=da;car.vx=g[4];car.vy=g[5];car.w=g[6];NET.gpE=(NET.gpE||0)*.97+d*.03;};
{const _d=damage;let last=0;damage=function(car,amt){const r=_d.apply(this,arguments);if(amt>.05&&car&&G&&!G.pred&&G.net&&G.net.role==='host'&&car.idx===1&&!car.dead&&!(Math.abs(G.time-(car.evT==null?-9:car.evT))<.12)){car.evT=G.time;car.ev=(car.ev|0)+1;}return r;};}
/* сильный толчок без урона (приём соперника, крюк-леденец): гость его сам не видел, поэтому один раз берёт движение у хозяина */
{const bump=(f,m)=>function(){const c=G&&!G.pred&&G.net&&G.net.role==='host'&&G.state==='play'&&G.cars?G.cars[1]:null;if(!c||c.dead)return f.apply(this,arguments);const x=c.vx,y=c.vy,e=c.ev|0,r=f.apply(this,arguments);
  if((c.ev|0)===e&&!c.dead&&Math.hypot(c.vx-x,c.vy-y)>m&&!(Math.abs(G.time-(c.evT==null?-9:c.evT))<.12)){c.evT=G.time;c.ev=e+1;}return r;};
 usePerk=bump(usePerk,140);perkStep=bump(perkStep,300);W2step=bump(W2step,300);}

/* ---- хозяин ---- */
const SNAP_SKIP=new Set(['on','d','dOC','dOCv','A','arena','kin','kc','bot','loadout','net','names','amb','flakes','tut','xpg','earned']);
function snapRep(k,v){if(k==='earned'||k==='xpg')return undefined;/* монеты у каждого свои */if(k==='on'&&v&&typeof v==='object'&&v.circles)return v.idx;/* к кому прилипла бомба/гарпун — номер машины */if(SNAP_SKIP.has(k)&&(v===null||typeof v==='object'||typeof v==='string'))return undefined; /* числа с тем же именем нужны: у пресса на «Заводе» есть своё поле bot — без него у гостя обрывался каждый кадр */if(typeof v==='number')return Math.round(v*100)/100;
 if(k==='circles'&&NET.snapN>8&&(NET.snapN%8)!==1)return undefined; // форма машины меняется редко — раз в ~0.25 с
 if(k==='parts'&&Array.isArray(v)){const M=window.rlOn&&rlOn()?14:45;if(v.length>M)return v.slice(-M);} // искры/пыль — только свежие
 if(v&&typeof v==='object'&&(v instanceof HTMLCanvasElement||v instanceof HTMLImageElement||(window.OffscreenCanvas&&v instanceof OffscreenCanvas)))return undefined;return v;}
function netHostStart(){
 if(NET.on&&NET.rc){toast('Друг отключился — ждём, пока вернётся');hide('maps');show('menu');netGone();return;}
 if(!NET.on||!NET.peer){toast('Друг не подключён');openWifi();return;}
 if(window.srvStart&&srvStart())return; // бой считает сервер, оба телефона в равных условиях
 netHostLocal();}
function netHostLocal(){if(window.srvStop)srvStop();
 window.netPre=g=>{g.net={role:'host'};g.tut=false;g.names=[myName(),(NET.peer.name||'ДРУГ').toUpperCase()];if(g.names[0]===g.names[1])g.names=g.names.map((n,i)=>n+' '+(i+1)); // одинаковые имена — чтобы было ясно, кто победил
 
  if(NET.peer.type&&CARS[NET.peer.type]){g.carTypes[1]=NET.peer.type;g.loadout[1]=NET.peer.lo?JSON.parse(JSON.stringify(NET.peer.lo)):g.loadout[1];/* копия: футбол снимает оружие, а у друга оно должно остаться на следующий бой */}};
 NET.m++;NET.snapN=0;NET.rin=null;startGame('pvp');netSend(startMsg());
}
function netAgain(){
 if(NET.role==='host'){if(window.srvStart&&srvStart()){hide('over');return;}hide('over');if(NET.srv||(G&&G.net&&G.net.role!=='host')){netHostLocal();return;}NET.m++;NET.snapN=0;NET.rin=null;paused=false;startMatch(false);netSend(startMsg());}
 else{netSend({t:'again'});toast('Ждём друга… 📶');}
}
function netHostSend(){
 if(!NET.on||NET.role!=='host'||NET.rc)return;const now=performance.now();
 const RL=window.rlOn&&rlOn(),un=NET.ack?NET.seq-NET.ack:99,
  /* прямая связь и друг успевает: снимок в каждом кадре (60 в секунду вместо 30) — друг видит бой на несколько миллисекунд свежее и поправки мельче. Чуть что не так — сразу обычные 30 */
  quick=!RL&&un<(NET.fast?16:7)&&!(NET.st&&NET.st.bufferedAmount>3000);NET.fast=quick;if(now-NET.lastSend<(RL?58:quick?13:28))return; // через посредника — 15 снимков в секунду, плавность дорисовывает гость
 /* далёкий друг или мобильная сеть: снимки ещё в пути, и это нормально. Раньше уже при 6–12 неподтверждённых (задержка ~0,37 с) поток падал до 4 снимков в секунду —
    у друга «моментами» всё дёргалось и замирало. Теперь по-настоящему притормаживаем, только если друг отстал больше чем на секунду, и то до 8 в секунду */
 if(NET.ack&&NET.seq-NET.ack>(RL?18:34)&&now-NET.lastSend<125)return;
 // связь просела и прошлые снимки ещё не ушли — новые не копим в очередь, иначе друг видит бой с нарастающим опозданием
 if(NET.st&&NET.st.bufferedAmount>(RL?6000:40000)&&now-NET.lastSend<600)return;
 NET.lastSend=now;NET.snapN=(NET.snapN||0)+1;
 let s;try{s=JSON.stringify(G,snapRep);}catch(e){return;}
 const sfx=NET.sfx.length?JSON.stringify(NET.sfx):'[]';NET.sfx=[];
 const msg='{"t":"s","m":'+NET.m+',"T":'+Math.round(now)+(IQ.dl!==null?',"c":'+Math.round(now-IQ.dl):'')+',"q":'+(++NET.seq)+',"x":'+sfx+',"g":'+s+'}';
 netSendRaw(msg);
}

/* ---- гость ---- */
function netGuestStart(m){
 if(window.srvStop&&!m.srv)srvStop();if(G&&G.net&&G.netM===m.m&&NET.gm===m.m){hide('popg');return;} // тот же матч после восстановления связи
 if(window.FH_pred)FH_pred.reset();NET.gm=m.m;NET.lastSeq=-1;NET.snap=null;NET.ended=false;NET.pendStart=m;
 paused=false;audio();goFull();['menu','popg','maps','over','pause','garage','shop','settings','modes'].forEach(i=>{if($(i))hide(i);});
}
/* плавность: у каждого снимка есть метка времени хозяина. Гость складывает снимки в очередь и показывает их ровно по часам
 с небольшим запасом (запас сам подстраивается под связь). Снимок пришёл раньше или позже — движение всё равно ровное */
const NI={buf:[],off:null,jit:0,iv:33,dl:45,pt:0,m:-1,la:0,rl:0};
const niPose=o=>[o.x,o.y,o.a||0,o.vx||0,o.vy||0,o.w||0,o.grounded>0?1:0];
function niPush(m){const g=m.g;if(!g||!g.cars)return;const now=performance.now();if(NI.m!==m.m||now-NI.la>1500){NI.buf=[];NI.off=null;NI.pt=0;NI.m=m.m;}NI.la=now;
 const T=typeof m.T==='number'?m.T:now,d=now-T,L=NI.buf[NI.buf.length-1];if(L&&T<=L.T)return;
 NI.off=NI.off===null?d:Math.min(NI.off+0.15,d);NI.jit=Math.max(NI.jit*0.985,Math.min(200,d-NI.off));if(L&&T-L.T<300)NI.iv+=(T-L.T-NI.iv)*0.15;
 NI.buf.push({T,c:g.cars.map(niPose),h:(g.heads||[]).map(niPose),b:g.ball?[niPose(g.ball)]:[]});if(NI.buf.length>14)NI.buf.shift();}
function niStep(){const B=NI.buf;if(!B.length||NI.off===null)return;const now=performance.now(),want=Math.min(230,NI.iv+NI.jit*0.85+6),fd=Math.min(100,now-(NI.rl||now));NI.rl=now;
 NI.dl+=Math.max(-fd*0.06,Math.min(fd*0.12,want-NI.dl)); // запас меняем плавно — глазу незаметно
 const pt=NI.pt=Math.max(NI.pt,now-NI.off-NI.dl);let k=B.length-1;while(k>0&&B[k].T>pt)k--;const A=B[k],C=B[k+1],go=!paused&&(G.state==='play'||G.state==='ko');
 const q=C?Math.max(0,Math.min(1,(pt-A.T)/(C.T-A.T))):0,e=!C&&go?Math.max(0,Math.min(0.1,(pt-A.T)/1000))*(G.timeScale||1):0;
 const S=(list,f)=>(list||[]).forEach((o,i)=>{const a=A[f][i],c=C&&C[f][i];if(!o||!a)return;
  if(c){if(Math.hypot(c[0]-a[0],c[1]-a[1])>320){const z=q<0.5?a:c;o.x=z[0];o.y=z[1];o.a=z[2];return;}let da=c[2]-a[2];if(Math.abs(da)>2.5)da=Math.atan2(Math.sin(da),Math.cos(da));o.x=a[0]+(c[0]-a[0])*q;o.y=a[1]+(c[1]-a[1])*q;o.a=a[2]+da*q;}
  else{o.x=a[0]+a[3]*e;o.y=a[1]+(a[6]?0:a[4]*e);o.a=a[2]+(a[6]||Math.abs(a[5])>12?0:a[5]*e);}});
 S(G.cars,'c');S(G.heads,'h');if(G.ball)S([G.ball],'b');}
function applySnap(sn){
 const s=sn.g;{const o=G&&G.net&&G.netM===sn.m&&G.cars||[];if(!s.cars||s.cars.some((c,i)=>!c.circles&&!(o[i]&&o[i].type===c.type&&o[i].circles)))return;} // без формы машин рисовать нечего — ждём следующий снимок
 if(!G||!G.net||G.netM!==sn.m){const st=NET.pendStart||{};const A=ARENAS[st.arena]||ARENAS.stadium;
  G={net:NET.srv?{role:'guest',me:NET.role==='host'?0:1}:{role:'guest'},netM:sn.m,names:st.names||['ДРУГ','Я'],A,arena:buildArena(A),demo:false,mode:'pvp',cars:[],parts:[],texts:[],amb:[],flakes:[],earned:0,kos:0,xpg:0};NET.ended=false;['popg','pause','over','maps','menu'].forEach(hide);}
 const old=G.cars||[];
 const cars=s.cars.map((c,i)=>{c.d=CARS[c.type];const o=old[i];if(o&&o.type===c.type){if(o.dOC){c.dOC=o.dOC;c.dOCv=o.dOCv;}if(!c.circles&&o.circles)c.circles=o.circles;}return c;});
 for(const k in s)if(k!=='cars')G[k]=s[k];
 G.cars=cars;G.demo=false;
 for(const e of G.w2||[])if(e&&typeof e.on==='number')e.on=cars[e.on]||null;
 // сальто своей машины: монеты получает тот, кто крутил
 {if(NET.srv)G.kos=(G.score||[0,0])[netMe()];const c=cars[netMe()],r=c?Math.abs(c.airRot||0):0,n=Math.floor((NET.air||0)/5.6);if(c&&!c.dead&&G.state==='play'&&r<1&&n>0&&c.touch>0){stat('flips',n);earn(n);}NET.air=r;}
 try{hzBuild();}catch(e){}
 if(!G.camInit){G.camInit=1;updateCam(0,true);}
 (sn.x||[]).forEach(([k,a])=>{try{SFX_RAW[k]&&SFX_RAW[k].apply(null,a);}catch(e){}});
}
function netGuestFrame(rdt){
 let sn=null;if(NET.snap){sn=NET.snap;NET.snap=null;applySnap(sn);if(!G||G.netM!==sn.m)sn=null;}
 if(!G||!G.cars||!G.cars.length)return;
 // ввод: короткие нажатия держим минимум 120 мс, чтобы не потерялись
 const now=performance.now(),a=actionInput(0),p=perkInput(0);if(a)NET.hold.a=now+120;if(p)NET.hold.p=now+120;
 if(pressed('0T'))NET.hold.t=now+120;const inp={t:'in',k:NET.lastSeq,q:!paused&&(pressed('0T')||now<(NET.hold.t||0)),i:paused?0:playerInput(0),a:!paused&&(a||now<NET.hold.a),p:!paused&&(p||now<NET.hold.p),f:!paused&&flipInput(0)?1:0,j:!paused&&!!(window.jumpInput&&jumpInput(0)),w0:!paused&&!!(window.FH_pwInput&&G&&G.gm==='ball'&&FH_pwInput(0,0)),w1:!paused&&!!(window.FH_pwInput&&G&&G.gm==='ball'&&FH_pwInput(0,1)),b:!paused&&boostInput(0)};if(window.FH_predInput)FH_predInput({i:inp.i,a:inp.a,p:inp.p,f:inp.f,j:inp.j,b:inp.b,q:inp.q});netInput(inp);
 if(window.FH_predFrame)FH_predFrame(sn,rdt);else niStep();
 // искры и надписи живут сами между снимками
 for(let i=G.parts.length-1;i>=0;i--){const p=G.parts[i];p.vy+=(p.grav||0)*rdt;p.x+=p.vx*rdt;p.y+=p.vy*rdt;p.life-=rdt;if(!(p.life>0))G.parts.splice(i,1);}
 for(const t of G.texts)t.y-=50*rdt;
 if(G.state==='end'&&!NET.ended&&G.netM===NET.gm){ // только текущий матч: иначе после «Реванша» итоги выскакивали поверх новой игры
  NET.ended=true;try{matchEnd();}catch(e){}}
 try{ambStep(rdt);}catch(e){}
 updateCam(rdt,false);try{if(AC)soundStep();}catch(e){}
}
/* звуки хозяина пересылаем гостю */
const SFX_RAW={};
Object.keys(SFX).forEach(k=>{const f=SFX[k];SFX_RAW[k]=f;if(k==='click'||k==='win')return;SFX[k]=function(...a){if(NET.on&&NET.role==='host'&&G&&G.net&&G.net.role==='host')NET.sfx.push([k,a.map(v=>typeof v==='number'?Math.round(v*100)/100:v)]);return f.apply(this,a);};});

$('toMenu1').onclick=()=>toMenu();$('toMenu2').onclick=()=>toMenu();
$('resume').onclick=()=>{if(NET.rc&&G&&G.net){toast('Друг ещё не вернулся — подожди или выйди в меню');return;}paused=false;hide('pause');if(G&&G.net)netSend({t:'pause',v:false});};
(function(){const st=document.createElement('style');st.textContent=`
#netBan{position:fixed;inset:0;z-index:9500;display:grid;place-items:center;background:#0a0818b0;font-family:FHInter,system-ui,sans-serif;color:#fff;text-align:center}
#netBan .nbc{background:#1b1d2c;border:4px solid #ffd23f;border-radius:16px;padding:14px 26px 18px;box-shadow:0 7px 0 #0d0e18;max-width:86vw}#netBan b{font-size:22px;font-weight:900}#netBan p{margin:6px 0 12px;font-size:15px;font-weight:700}#netBan i{font-style:normal;color:#ffd23f;font-weight:900}
#netBan button{padding:10px 26px;font-size:18px}
#popgIn .wsub{font-size:14px;line-height:1.35;opacity:.92;margin:6px 4px;text-align:center}
#popgIn .wstep{font-size:15px;line-height:1.3;margin:6px 2px;text-align:left}
#popgIn .wstep b{display:inline-grid;place-items:center;width:24px;height:24px;background:#ffd23f;color:#1b1d2c;border-radius:6px;margin-right:4px}
#popgIn .wrow{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;max-width:720px}
#popgIn .wcol{display:flex;flex-direction:column;gap:6px;min-width:240px;max-width:340px}
#popgIn .wqr{background:#fff;padding:6px;border-radius:10px;box-shadow:0 0 0 4px #1b1d2c,0 0 24px rgba(255,210,63,.5);line-height:0}
#popgIn .qrcv{width:var(--qs,260px);height:auto;image-rendering:pixelated;display:block}
#popgIn .wcode{position:absolute;left:-9999px;width:10px;height:10px;opacity:0}
#popgIn .wbtns{display:flex;gap:8px;justify-content:center;align-items:center}
#popgIn .wsm{padding:7px 14px;font-size:14px}
#popgIn .wpaste{flex:1;min-width:0;font-size:13px;padding:7px 9px}
#popgIn .wscan{position:relative;min-height:56px;display:grid;place-items:center;border-radius:10px;overflow:hidden}
#popgIn .wscan.big{width:min(360px,70vw);height:min(250px,46vh);background:#0b0c14;margin:6px auto}
#popgIn .scanv{width:100%;height:100%;object-fit:cover;display:block;min-height:150px}
#popgIn .scanfr{position:absolute;inset:14% 22%;border:3px dashed #ffd23f;border-radius:10px;animation:popIn .6s ease infinite alternate}
#popgIn .wcodeBig{display:flex;gap:10px;justify-content:center;margin:4px 0 8px}
#popgIn .wcodeBig i{font-style:normal;display:grid;place-items:center;width:64px;height:78px;font-size:52px;font-weight:900;color:#1b1d2c;background:#ffd23f linear-gradient(#fff6c8,#ffd23f 60%,#f0a818);border:4px solid #0d0e18;border-radius:12px;box-shadow:inset 0 4px 0 #fff8,0 6px 0 #0d0e18;animation:popIn .4s}
#popgIn .wstat{font-size:15px;margin:3px 0;text-align:center}#popgIn .wstat small{opacity:.75}
#popgIn .wsub.small{font-size:12.5px;opacity:.8}
#popgIn .wlist{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:52px;max-width:640px;margin:2px auto 6px}
#popgIn .wgame{display:flex;flex-direction:column;align-items:center;padding:8px 18px;font-size:17px;line-height:1.1}#popgIn .wgame small{font-size:12px;opacity:.9}
#popgIn .wcodein{width:150px;font-size:30px;text-align:center;letter-spacing:8px;padding:6px 8px;font-weight:900}
#popgIn .wmodes{display:flex;gap:10px;flex-wrap:nowrap;justify-content:center;margin:6px 0}
#popgIn .wmode{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;flex:1 1 0;min-width:112px;font-size:15px}#popgIn .wmode img{width:54px;height:54px;object-fit:contain;filter:drop-shadow(2px 3px 0 #0d0e18)}
#popgIn .wbig{font-size:30px;font-weight:900;color:#7ee35a;margin:10px}
`;document.head.appendChild(st);})();
/* кнопка «Назад» на Android */
window.__androidBack=function(){const vis=id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide');};
 const pick=id=>{const e=document.getElementById(id);if(e){e.click();return true;}return false;};
 if(vis('popg')){try{closePop();}catch(e){hide('popg');}return true;}
 if(vis('settings')){if(!pick('setDone'))hide('settings');return true;}
 if(G&&!G.demo&&G.state!=='end'){if(paused){paused=false;hide('pause');if(G.net)netSend({t:'pause',v:false});}else togglePause();return true;}
 if(vis('over')){try{toMenu();}catch(e){}return true;}
 if(vis('maps')){pick('mBack');return true;}
 if(vis('garage')){pick('gBack');return true;}
 if(vis('shop')){pick('sBack')||hide('shop');show('menu');return true;}
 return false;};
