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
function netSendRaw(s){try{if(NET.mode==='lan'){AB()&&AB().lanSend(s,true);return;}const ch=NET.st&&NET.st.readyState==='open'?NET.st:null;if(ch&&ch.bufferedAmount<200000)ch.send(s);}catch(e){}}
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
setInterval(()=>{if(NET.on&&NET.rc&&performance.now()-NET.rc>15000){NET.rc=0;netLost();}},1000);
setInterval(()=>{try{netPump();}catch(e){}},60); // сообщения забираем и когда игра на паузе/в меню
document.addEventListener('visibilitychange',()=>{if(!document.hidden)NET.lastRx=performance.now();});

/* соединение установлено (первым сработавшим способом) */
function netUse(mode){if(NET.on)return;NET.mode=mode;NET.on=true;NET.lastRx=performance.now();
 if(mode==='lan'){pjClose();try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;}
 else{try{AB()&&AB().lanStopHost();AB()&&AB().lanDiscover(false);}catch(e){}pjClose();}
 netTimers();
 netSend({t:'hello',name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)});
 // поддержка связи: пустое сообщение раз в секунду, чтобы не считать друга пропавшим в меню
 NET.tm.push(setInterval(()=>{if(NET.on)netSend({t:'ping'});if(NET.on&&!NET.rc&&performance.now()-NET.lastRx>16000)netLost();},1000));
 netConnected();}

function netReset(){NET.rc=0;NET.ack=0;NET.on=false;NET.peer=null;NET.rin=null;NET.snap=null;NET.lastSeq=-1;NET.gm=-1;NET.sfx=[];NET.ended=false;window.netPre=null;}
function netShut(){netTimers();pjClose();try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;NET.ctl=null;NET.st=null;try{AB()&&AB().lanClose();}catch(e){}NET.mode=null;}
function netLost(){if(!NET.role)return;const was=NET.on;const inGame=G&&G.net;NET.role=null;netShut();netReset();
 if(inGame){paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);}
 hide('popg');hide('maps');if(!inGame){show('menu');refreshMain();}
 toast(was?'Связь с другом потеряна 📶':'Не удалось подключиться');}
function netClose(silent){if(NET.on)netSend({t:'bye'});const r=NET.role;NET.role=null;setTimeout(netShut,150);netReset();if(!silent&&r)toast('Отключено');}

/* ---- интернет: сервер-знакомство PeerJS + WebRTC ---- */
function pjClose(){const w=NET.ws;NET.ws=null;if(w){try{w.onclose=null;w.close();}catch(e){}}}
function pjOpen(id){return new Promise((res,rej)=>{let ws;try{ws=new WebSocket(PJ.proto+'://'+PJ.host+'/peerjs?key='+PJ.key+'&id='+encodeURIComponent(id)+'&token='+Math.random().toString(36).slice(2)+'&version=1.5.4');}catch(e){rej('noweb');return;}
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
 const onm=e=>{if(NET.pc===pc&&NET.mode==='rtc'){let m;try{m=JSON.parse(e.data);}catch(x){return;}netOnMsg(m);}};
 NET.ctl.onmessage=onm;NET.st.onmessage=onm;
 NET.ctl.onopen=()=>{if(NET.pc===pc&&!NET.on)netUse('rtc');};
 NET.ctl.onclose=()=>{if(NET.pc===pc&&NET.on&&NET.mode==='rtc')netLost();};
 pc.onconnectionstatechange=()=>{if(NET.pc!==pc)return;const s=pc.connectionState;if((s==='failed'||s==='closed')&&NET.mode==='rtc'&&NET.on)netLost();if(s==='failed'&&!NET.on&&NET.role==='guest')joinFail('Интернет-соединение не получилось. Попробуйте один Wi-Fi или точку доступа');};
 return pc;}

/* ---- окно ---- */
function wifiPop(inner,noClose){popg('<div class="ribbon"><img class="uii" src="assets/ui/multi.png">ИГРА С ДРУГОМ</div>'+inner+(noClose?'':'<button class="pxbtn red2" style="padding:8px 22px;margin-top:8px" id="wClose">Закрыть</button>'));
 const c=$('wClose');if(c)c.onclick=()=>{netClose(true);closePop();};}
function openWifi(){SFX.click();netClose(true);netShut();NET.role=null;
 wifiPop('<div class="wsub">Друг рядом — будьте в одной Wi-Fi сети или включи на одном телефоне <b>точку доступа</b> (интернет не нужен).<br>Друг далеко — просто включите интернет и введите код.</div>'+
  '<div class="opt" style="gap:14px;margin-top:10px"><button class="pxbtn pur2 bb side" id="wHost"><span class="ti">🏠</span>Создать игру</button><button class="pxbtn navy bb side" id="wJoin"><span class="ti">🔗</span>Присоединиться</button></div>');
 $('wHost').onclick=wifiHost;$('wJoin').onclick=wifiJoin;}

/* ---- хозяин ---- */
function newCode(){return String(1000+Math.floor(Math.random()*9000));}
async function wifiHost(){SFX.click();netShut();netReset();NET.role='host';const code=NET.code=newCode();const B=AB();
 wifiPop('<div class="wsub">Твой код игры:</div><div class="wcodeBig" id="wCode">'+code.split('').map(d=>'<i>'+d+'</i>').join('')+'</div>'+
  '<div class="wstat" id="wLan">'+(B?'📶 Wi-Fi / точка доступа: <b>ждём друга…</b>':'📶 Wi-Fi напрямую — только в приложении на телефоне')+'</div>'+
  '<div class="wstat" id="wNetS">🌐 Интернет: <b>подключаемся…</b></div>'+
  '<div class="wsub small">Друг жмёт «Присоединиться» — игра появится у него в списке. Или пусть введёт код <b>'+code+'</b>.</div>');
 if(B){try{const r=JSON.parse(B.lanHost(code,myName()));if(r.ok){const e=$('wLan');if(e&&r.ip)e.innerHTML+='<small> (адрес: '+r.ip.split(',')[0]+')</small>';}else{const e=$('wLan');if(e)e.innerHTML='📶 Wi-Fi: <b>не включён</b> — включи Wi-Fi или точку доступа';}}catch(e){}}
 // интернет-комната с тем же кодом
 const tryNet=async n=>{try{const ws=await pjOpen(PJ.pre+NET.code);if(NET.role!=='host'||NET.on){try{ws.close();}catch(e){}return;}NET.ws=ws;const e=$('wNetS');if(e)e.innerHTML='🌐 Интернет: <b>готово, ждём друга…</b>';
   ws.onpj=async m=>{if(m.type!=='OFFER'||NET.on||NET.role!=='host')return;try{const pc=rtcMake();await pc.setRemoteDescription(m.payload.sdp);await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc,2500);if(NET.pc!==pc)return;pjSend(ws,'ANSWER',m.src,{sdp:pc.localDescription});}catch(x){}};}
  catch(err){if(NET.role!=='host'||NET.on)return;
   if(err==='taken'&&n<3){if(!B){NET.code=newCode();const cb=$('wCode');if(cb)cb.innerHTML=NET.code.split('').map(d=>'<i>'+d+'</i>').join('');}tryNet(n+1);return;}
   const e=$('wNetS');if(e)e.innerHTML='🌐 Интернет: <b>нет связи</b>'+(B?' — играйте по Wi-Fi/точке доступа':'');}};
 tryNet(0);
}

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
function joinFail(msg){if(NET.on||NET.role!=='guest')return;try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;pjClose();joinStatus('<b style="color:#ff8a8a">'+msg+'</b>');toast(msg);}
function joinLan(g){SFX.click();NET.lanAddr={ip:g.ip,port:g.port|0};joinStatus('Подключаемся к '+(g.name||'другу')+'… ⏳');try{AB().lanJoin(g.ip,g.port|0);}catch(e){joinFail('Ошибка подключения');}}
async function joinCode(v){SFX.click();const B=AB();
 // IP-адрес вручную (запасной вариант)
 if(/^\d{1,3}(\.\d{1,3}){3}$/.test(v)){if(!B){joinFail('Адрес работает только в приложении');return;}joinLan({ip:v,port:47778,name:v});return;}
 const code=v.replace(/\D/g,'');if(code.length!==4){toast('Код — это 4 цифры');return;}
 // сначала ищем среди игр рядом
 const near=(NET.found||[]).find(g=>g.code===code);if(near){joinLan(near);return;}
 joinStatus('Ищем игру '+code+'… ⏳');
 if(B){await new Promise(r=>setTimeout(r,1300));if(NET.on||NET.role!=='guest')return;let L=[];try{L=JSON.parse(B.lanList());}catch(e){}const g=L.find(g=>g.code===code);if(g){joinLan(g);return;}}
 // через интернет
 let ws;try{ws=await pjOpen('fhg-'+Math.random().toString(36).slice(2,10));}catch(e){joinFail(B?'Игра с таким кодом не найдена рядом, а интернета нет':'Нет интернета');return;}
 if(NET.on||NET.role!=='guest'){try{ws.close();}catch(e){}return;}
 NET.ws=ws;joinStatus('Нашли сервер, соединяемся с другом… ⏳');
 const pc=rtcMake();await pc.setLocalDescription(await pc.createOffer());await waitIce(pc,3000);if(NET.pc!==pc||NET.on)return;
 ws.onpj=async m=>{if(m.type==='ANSWER'&&NET.pc===pc){try{await pc.setRemoteDescription(m.payload.sdp);}catch(e){}}else if(m.type==='EXPIRE'||m.type==='ERROR'){joinFail('Игра с кодом '+code+' не найдена');}};
 pjSend(ws,'OFFER',PJ.pre+code,{sdp:pc.localDescription,type:'data',connectionId:'fh'+Date.now()});
 NET.tm.push(setTimeout(()=>{if(!NET.on&&NET.role==='guest'&&NET.pc===pc)joinFail('Игра с кодом '+code+' не отвечает. Проверь код');},16000));
}

/* ---- после подключения: хозяин выбирает режим ---- */
const NET_MODES=[['classic','КЛАССИКА','assets/ui2/i_fight.png'],['ball','ФУТБОЛ','assets/modes/ball.png'],['koth','ЦАРЬ ГОРЫ','assets/modes/flag.png'],['time','НА ВРЕМЯ','assets/modes/hourglass.png']];
function netConnected(){try{SFX_RAW.pick&&SFX_RAW.pick();}catch(e){}
 if(NET.role==='host'){const w=()=>{if(!NET.on)return;if(!NET.peer){NET.tm.push(setTimeout(w,100));return;}toast('Друг подключился: '+(NET.peer.name||'')+' 🎉');netLobby();};w();}
 else netGuestWait();}
function netLobby(){if(!NET.on)return;netSend({t:'lobby'});const via=NET.mode==='lan'?'📶 по Wi-Fi':'🌐 через интернет';
 wifiPop('<div class="wbig">✔ '+(NET.peer&&NET.peer.name||'ДРУГ')+' в игре!</div><div class="wsub small">'+via+'</div><div class="wsub">Выбери режим:</div><div class="wmodes">'+
  NET_MODES.map(([k,n,ic])=>'<button class="pxbtn '+(SEL.gm===k?'yel2':'navy')+' wmode" data-k="'+k+'"><img src="'+ic+'" onerror="this.style.display=\'none\'"><span>'+n+'</span></button>').join('')+'</div>');
 document.querySelectorAll('.wmode').forEach(b=>b.onclick=()=>{SFX.click();SEL.gm=b.dataset.k;hide('popg');openMaps('net');});}
function netGuestWait(){wifiPop('<div class="wbig">✔ Подключено!</div><div class="wsub">Друг выбирает режим и карту…<br>Твоя машина — та, что выбрана в гараже.</div>');}
/* «Меню» после матча по сети — назад в комнату, а не разрыв */
{const _tm=toMenu;toMenu=function(){if(G&&G.net&&NET.on){paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);if(NET.role==='host')netLobby();else netGuestWait();return;}return _tm.apply(this,arguments);};}

function netOnMsg(m){NET.lastRx=performance.now();
 switch(m.t){
  case 'ping':break;
  case 'hello':NET.peer=m;break;
  case 'lobby':if(NET.role==='guest'){if(G&&G.net){paused=false;hide('pause');hide('over');show('menu');try{refreshMain();}catch(e){}startMatch(true);}netGuestWait();}break;
  case 'in':NET.rin=m;if(m.k>0)NET.ack=m.k;break;
  case 's':if(NET.role==='guest'){if(m.m!==NET.gm||m.q<=NET.lastSeq)return;NET.lastSeq=m.q;NET.snap=m;}break;
  case 'start':if(NET.role==='guest')netGuestStart(m);break;
  case 'pause':if(G&&G.net&&paused!==m.v)togglePause(true);break;
  case 'again':if(NET.role==='host'&&G&&G.state==='end')netAgain();break;
  case 'bye':NET.on=false;netLost();break;
 }
}

/* ---- хозяин ---- */
const SNAP_SKIP=new Set(['on','d','dOC','dOCv','A','arena','kin','kc','bot','loadout','net','names','amb','flakes','tut','xpg','earned']);
function snapRep(k,v){if(SNAP_SKIP.has(k))return undefined;if(typeof v==='number')return Math.round(v*100)/100;
 if(k==='circles'&&(NET.snapN%8)!==1)return undefined; // форма машины меняется редко — раз в ~0.25 с
 if(k==='parts'&&Array.isArray(v)&&v.length>45)return v.slice(-45); // искры/пыль — только свежие
 if(v&&typeof v==='object'&&(v instanceof HTMLCanvasElement||v instanceof HTMLImageElement||(window.OffscreenCanvas&&v instanceof OffscreenCanvas)))return undefined;return v;}
function netHostStart(){
 if(!NET.on||!NET.peer){toast('Друг не подключён');openWifi();return;}
 window.netPre=g=>{g.net={role:'host'};g.tut=false;g.names=[myName(),(NET.peer.name||'ДРУГ').toUpperCase()];
  if(NET.peer.type&&CARS[NET.peer.type]){g.carTypes[1]=NET.peer.type;g.loadout[1]=NET.peer.lo||g.loadout[1];}};
 NET.m++;startGame('pvp');
 const key=Object.keys(ARENAS).find(k=>ARENAS[k]===G.A);
 netSend({t:'start',m:NET.m,arena:key,names:G.names});
}
function netAgain(){
 if(NET.role==='host'){hide('over');NET.m++;startMatch(false);const key=Object.keys(ARENAS).find(k=>ARENAS[k]===G.A);netSend({t:'start',m:NET.m,arena:key,names:G.names});}
 else{netSend({t:'again'});toast('Ждём друга… 📶');}
}
function netHostSend(){
 if(!NET.on||NET.role!=='host')return;const now=performance.now();
 if(now-NET.lastSend<(NET.mode==='lan'?32:20))return;
 // гость не успевает (слабый телефон / сеть) — ждём, пока догонит; раз в 250 мс шлём всё равно
 if(NET.ack&&NET.seq-NET.ack>6&&now-NET.lastSend<250)return;
 NET.lastSend=now;NET.snapN=(NET.snapN||0)+1;
 let s;try{s=JSON.stringify(G,snapRep);}catch(e){return;}
 const sfx=NET.sfx.length?JSON.stringify(NET.sfx):'[]';NET.sfx=[];
 const msg='{"t":"s","m":'+NET.m+',"q":'+(++NET.seq)+',"x":'+sfx+',"g":'+s+'}';
 netSendRaw(msg);
 if(now-NET.lastRx>12000&&NET.on&&!NET.rc){netLost();}
}

/* ---- гость ---- */
function netGuestStart(m){
 NET.gm=m.m;NET.lastSeq=-1;NET.snap=null;NET.ended=false;NET.pendStart=m;
 paused=false;audio();goFull();hide('menu');hide('popg');hide('maps');hide('over');hide('pause');
}
/* плавность: гость рисует движение между двумя последними снимками, а не прыжками 30 раз в секунду */
const NI={t0:0,dur:33,lastAt:0};
function niKeep(o,p){if(!o)return;o.__ix=p?p.__x0:o.x;o.__iy=p?p.__y0:o.y;o.__ia=p?p.__a0:o.a;o.__x0=o.x;o.__y0=o.y;o.__a0=o.a;}
function niPrep(list,old){(list||[]).forEach((o,i)=>{const p=old&&old[i];if(p&&p.__x0!==undefined&&Math.hypot(o.x-p.__x0,o.y-p.__y0)<260){o.__ix=p.__x0;o.__iy=p.__y0;o.__ia=p.__a0;if(Math.abs(o.a-o.__ia)>2.5)o.__ia=o.a;}else{o.__ix=o.x;o.__iy=o.y;o.__ia=o.a;}o.__x0=o.x;o.__y0=o.y;o.__a0=o.a;});}
function niStep(){const now=performance.now(),t=Math.min(1,(now-NI.t0)/NI.dur);const L=v=>{if(!v||v.__x0===undefined)return;v.x=v.__ix+(v.__x0-v.__ix)*t;v.y=v.__iy+(v.__y0-v.__iy)*t;v.a=v.__ia+(v.__a0-v.__ia)*t;};
 (G.cars||[]).forEach(L);(G.heads||[]).forEach(L);if(G.ball)L(G.ball);}
function applySnap(sn){
 const s=sn.g;const now=performance.now();if(NI.lastAt){const d=now-NI.lastAt;if(d>8&&d<300)NI.dur+=(Math.min(120,d)-NI.dur)*0.2;}NI.lastAt=now;NI.t0=now;
 const oldH=G&&G.heads,oldB=G&&G.ball;
 if(!G||!G.net||G.netM!==sn.m){const st=NET.pendStart||{};const A=ARENAS[st.arena]||ARENAS.stadium;
  G={net:{role:'guest'},netM:sn.m,names:st.names||['ДРУГ','Я'],A,arena:buildArena(A),demo:false,mode:'pvp',cars:[],parts:[],texts:[],amb:[],flakes:[],earned:0,kos:0,xpg:0};NET.ended=false;}
 const old=G.cars||[];
 const cars=s.cars.map((c,i)=>{c.d=CARS[c.type];const o=old[i];if(o&&o.type===c.type){if(o.dOC){c.dOC=o.dOC;c.dOCv=o.dOCv;}if(!c.circles&&o.circles)c.circles=o.circles;}return c;});
 for(const k in s)if(k!=='cars')G[k]=s[k];
 G.cars=cars;G.demo=false;
 niPrep(G.cars,old);niPrep(G.heads,oldH);if(G.ball)niPrep([G.ball],oldB?[oldB]:null);
 try{hzBuild();}catch(e){}
 if(!G.camInit){G.camInit=1;updateCam(0,true);}
 (sn.x||[]).forEach(([k,a])=>{try{SFX_RAW[k]&&SFX_RAW[k].apply(null,a);}catch(e){}});
}
function netGuestFrame(rdt){
 if(NET.snap){const sn=NET.snap;NET.snap=null;applySnap(sn);}
 if(!G||!G.cars||!G.cars.length)return;
 niStep();
 // ввод: короткие нажатия держим минимум 120 мс, чтобы не потерялись
 const now=performance.now(),a=actionInput(0),p=perkInput(0);if(a)NET.hold.a=now+120;if(p)NET.hold.p=now+120;
 if(pressed('0T'))NET.hold.t=now+120;netSendFast({t:'in',k:NET.lastSeq,q:!paused&&(pressed('0T')||now<(NET.hold.t||0)),i:paused?0:playerInput(0),a:!paused&&(a||now<NET.hold.a),p:!paused&&(p||now<NET.hold.p),f:!paused&&flipInput(0),j:!paused&&!!(window.jumpInput&&jumpInput(0)),w0:!paused&&!!(window.FH_pwInput&&G&&G.gm==='ball'&&FH_pwInput(0,0)),w1:!paused&&!!(window.FH_pwInput&&G&&G.gm==='ball'&&FH_pwInput(0,1)),b:!paused&&boostInput(0)});
 if(G.state==='end'&&!NET.ended){NET.ended=true;try{matchEnd();}catch(e){}}
 try{ambStep(rdt);}catch(e){}
 updateCam(rdt,false);try{if(AC)soundStep();}catch(e){}
 if(now-NET.lastRx>12000&&NET.on&&!NET.rc)netLost();
}
/* звуки хозяина пересылаем гостю */
const SFX_RAW={};
Object.keys(SFX).forEach(k=>{const f=SFX[k];SFX_RAW[k]=f;if(k==='click'||k==='win')return;SFX[k]=function(...a){if(NET.on&&NET.role==='host'&&G&&G.net)NET.sfx.push([k,a.map(v=>typeof v==='number'?Math.round(v*100)/100:v)]);return f.apply(this,a);};});

$('toMenu1').onclick=()=>toMenu();$('toMenu2').onclick=()=>toMenu();
$('resume').onclick=()=>{paused=false;hide('pause');if(G&&G.net)netSend({t:'pause',v:false});};
(function(){const st=document.createElement('style');st.textContent=`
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
#popgIn .wcodeBig i{font-style:normal;display:grid;place-items:center;width:64px;height:78px;font-size:52px;font-weight:900;color:#1b1d2c;background:linear-gradient(#fff6c8,#ffd23f 60%,#f0a818);border:4px solid #0d0e18;border-radius:12px;box-shadow:inset 0 4px 0 #fff8,0 6px 0 #0d0e18;animation:popIn .4s both}
#popgIn .wstat{font-size:15px;margin:3px 0;text-align:center}#popgIn .wstat small{opacity:.75}
#popgIn .wsub.small{font-size:12.5px;opacity:.8}
#popgIn .wlist{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:52px;max-width:640px;margin:2px auto 6px}
#popgIn .wgame{display:flex;flex-direction:column;align-items:center;padding:8px 18px;font-size:17px;line-height:1.1}#popgIn .wgame small{font-size:12px;opacity:.9}
#popgIn .wcodein{width:150px;font-size:30px;text-align:center;letter-spacing:8px;padding:6px 8px;font-weight:900}
#popgIn .wmodes{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:6px 0}
#popgIn .wmode{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 14px;min-width:120px;font-size:16px}#popgIn .wmode img{width:54px;height:54px;object-fit:contain;filter:drop-shadow(2px 3px 0 #0d0e18)}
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
