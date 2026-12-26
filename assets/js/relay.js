/* ===== FALL HEAD — запасной путь для игры по сети =====
 Прямое соединение телефон↔телефон (WebRTC) часто не открывается: Safari/Chrome прячут адрес в Wi-Fi,
 а роутер может запрещать устройствам видеть друг друга. Тогда игра идёт через бесплатный сервер-посредник (MQTT).
 Для остального кода это такой же канал: NET.ctl / NET.st / NET.pc. Прямое соединение, если есть, всегда важнее — оно быстрее. */
(function(){
// свой сервер комнат (server/worker.js на Cloudflare); чужой бесплатный — только запасной
const OWN_HOST='fallhead.abumukenoff.workers.dev',same=/\.workers\.dev$/.test(location.hostname)||location.port==='8787';
const OWN=window.FH_OWN?window.FH_OWN:same?location.origin.replace(/^http/,'ws')+'/room/':'wss://'+OWN_HOST+'/room/';
const brokers=code=>window.FH_BROKERS||[OWN+code,'wss://broker.hivemq.com:8884/mqtt'],ROOT='fallhead/v3/';
const TE=new TextEncoder(),TD=new TextDecoder(),rid=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,6);
const force=/[?&]relay=1/.test(location.search);window.FH_FORCE_RELAY=force; // только для проверки
/* --- маленький MQTT 3.1.1 поверх WebSocket --- */
const str=s=>{const b=TE.encode(s);return [b.length>>8,b.length&255,...b];};
function pack(t,head,body){const n=head.length+(body?body.length:0),l=[];let m=n;do{let d=m%128;m=Math.floor(m/128);if(m)d|=128;l.push(d);}while(m);const o=new Uint8Array(1+l.length+n);o[0]=t;o.set(l,1);o.set(head,1+l.length);if(body)o.set(body,1+l.length+head.length);return o;}
function mq(url,onup,onmsg,ondown){let ws,hb,dead=false,up=false,buf=new Uint8Array(0);const c={url,pid:1,subs:[],
  get buffered(){return ws?ws.bufferedAmount:0;},get open(){return up&&ws&&ws.readyState===1;},
  sub(t){c.subs.push(t);if(c.open)ws.send(pack(0x82,[c.pid>>8,c.pid++&255,...str(t),0]));},
  pub(t,body){if(c.open)ws.send(pack(0x30,str(t),body));},
  close(){if(dead)return;dead=true;clearInterval(hb);clearTimeout(to);try{ws.onclose=ws.onmessage=ws.onerror=null;if(ws.readyState===1)ws.send(new Uint8Array([0xE0,0]));ws.close();}catch(e){}}};
 const down=()=>{if(dead)return;c.close();ondown&&ondown(c);};
 const to=setTimeout(()=>{if(!up)down();},9000);
 try{ws=new WebSocket(url,'mqtt');}catch(e){setTimeout(down,0);return c;}
 ws.binaryType='arraybuffer';ws.onopen=()=>ws.send(pack(0x10,[...str('MQTT'),4,2,0,30,...str('fh'+rid())]));ws.onerror=ws.onclose=down;
 let miss=0;ws.onmessage=e=>{miss=0;let d=new Uint8Array(e.data);if(buf.length){const j=new Uint8Array(buf.length+d.length);j.set(buf);j.set(d,buf.length);d=j;}
  let p=0;while(p<d.length){let i=p+1,n=0,k=1,b,full=false;while(i<d.length){b=d[i++];n+=(b&127)*k;k*=128;if(!(b&128)){full=true;break;}}if(!full||i+n>d.length)break;
   const t=d[p]>>4;if(t===2){if(d[i+1]!==0){down();return;}up=true;c.subs.forEach(s=>ws.send(pack(0x82,[c.pid>>8,c.pid++&255,...str(s),0])));hb=setInterval(()=>{if(++miss>2){down();return;}try{ws.send(new Uint8Array([0xC0,0]));}catch(x){}},10000);/* нет ответа на пинги — соединение мёртвое */onup&&onup(c);}
   else if(t===3){const tl=d[i]*256+d[i+1],topic=TD.decode(d.subarray(i+2,i+2+tl)),body=d.slice(i+2+tl,i+n);try{onmsg(c,topic,body);}catch(x){console.warn('relay',x);}}
   p=i+n;}
  buf=d.slice(p);};
 return c;}
/* --- сжатие снимков (в 4–5 раз меньше трафика) --- */
const canZ=typeof CompressionStream==='function'&&(()=>{try{new CompressionStream('deflate-raw');return true;}catch(e){return false;}})();
const zip=async s=>new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
const unzip=async b=>await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
const frame=(k,b)=>{const o=new Uint8Array(b.length+1);o[0]=k;o.set(b,1);return o;};
/* --- канал поверх посредника. Кадры: 0 текст, 1 сжатый текст, 2 важное (с номером и подтверждением), 3 подтверждение --- */
function link(c,out,inp,z){const L={relay:true,connectionState:'connected',c,close(){if(L.shut)return;L.shut=true;clearInterval(L.t);L.ctl.readyState=L.st.readyState='closed';setTimeout(()=>c.close(),350);}};
 let sq=0,rq=1;const wait=new Map(),got=new Map();
 const push=(k,b)=>{if(!L.shut)c.pub(out,frame(k,b));};
 L.ctl={readyState:'open',send(s){if(s==='{"t":"ping"}'){push(0,TE.encode(s));return;}const id=++sq,b=TE.encode(id+'|'+s);wait.set(id,{b,at:performance.now()});push(2,b);}};
 let busy=0;L.st={readyState:'open',get bufferedAmount(){return c.buffered;},send(s){if(s.length<500||!z){push(0,TE.encode(s));return;}if(busy>1)return;busy++;zip(s).then(b=>push(1,b)).catch(()=>{}).finally(()=>busy--);}};
 L.t=setInterval(()=>{const n=performance.now();for(const w of wait.values())if(n-w.at>450){w.at=n;push(2,w.b);}},150);
 const give=s=>{if(L.shut||(NET.pc!==L&&!L.spare))return;/* spare — сервер в запасе, пока играем напрямую: сообщения с него тоже принимаем */let m;try{m=JSON.parse(s);}catch(e){return;}netOnMsg(m);};
 L.rx=(topic,b)=>{if(topic!==inp||L.shut)return;const k=b[0],d=b.subarray(1);
  if(k===0)give(TD.decode(d));else if(k===1){let t=null;try{t=FH_inflate(d);}catch(x){}/* сразу, в том же кадре: на нагретом телефоне очередь распаковки не копится */if(t!==null)give(t);else unzip(d).then(give).catch(()=>{});}
  else if(k===3)wait.delete(+TD.decode(d));
  else if(k===2){const s=TD.decode(d),i=s.indexOf('|'),id=+s.slice(0,i);push(3,TE.encode(String(id)));if(id>=rq)got.set(id,s.slice(i+1));while(got.has(rq)){const v=got.get(rq);got.delete(rq);rq++;give(v);}}};
 return L;}
/* сделать посредника основным каналом */
function adopt(L){const old=NET.pc;NET.pc=L;NET.ctl=L.ctl;NET.st=L.st;if(old&&old!==L)try{old.close();}catch(e){}
 if(NET.on&&NET.rc)rtcBack();else if(!NET.on)netUse('rtc');}
window.RL={mq,zip,unzip,canZ,OWN,ROOT,TE,TD};
const J=(c,t,o)=>c.pub(t,TE.encode(JSON.stringify(o)));
let H=null,Q=null; // комната хозяина / поиск гостя
function stopH(keep){if(!H)return;const h=H;H=null;h.stop=true;h.cs.forEach(c=>{if(c!==keep)c.close();});}
function stopQ(keep){if(!Q)return;const q=Q;Q=null;q.stop=true;clearInterval(q.iv);q.cs.forEach(c=>{if(c!==keep)c.close();});}
/* хозяин ждёт гостя */
window.rlHost=function(code){if(H&&H.code===code&&H.cs.length)return;stopH();const h=H={code,cs:[],links:{}},room=ROOT+code+'/h';
 const say=()=>{const e=$('wNetS');if(e&&!NET.on)e.innerHTML='🌐 <b>Готово, ждём друга…</b>';};
 const open=url=>{if(h.stop)return;const c=mq(url,()=>{h.up=true;say();},(c,topic,b)=>{
   if(topic!==room){const l=c.link;if(l)l.rx(topic,b);return;}
   const m=JSON.parse(TD.decode(b)),to=ROOT+code+'/'+m.g;if(c.link){
    // это стучится НАШ друг: у него связь оборвалась раньше, чем мы заметили, — сразу открываем комнату заново, не ждём
    if(m.rj&&m.rj===NET.sid&&m.g!==c.g&&NET.pc===c.link&&NET.on&&!NET.rc){rtcDown(c.link);return;}
   if(m.k==='use'&&m.g===c.g)J(c,to+'/i',{k:'used'});else if(NET.pc===c.link&&!NET.rc)J(c,to+'/i',{k:'busy'});return;}if(h.stop)return;if(!/^[a-z0-9]{6,20}$/.test(m.g||''))return;
   if(NET.role!=='host')return;const back=NET.on&&NET.rc;
   if(NET.on&&!NET.rc){J(c,to+'/i',{k:'busy'});return;}
   if(m.k==='knock'){J(c,to+'/i',{k:'ok',z:canZ});const e=$('wNetS');if(e)e.innerHTML='🌐 <b>Друг нашёлся, соединяемся…</b>';}
   else if(m.k==='use'){if(back&&m.rj!==NET.sid){netTimers();NET.on=false;netReset();netToMenu();} // друг перезагрузил страницу
    const l=c.link=link(c,to+'/a',to+'/b',canZ&&m.z);c.sub(to+'/b');J(c,to+'/i',{k:'used'});
    // гость повторяет «use», пока не услышит ответ
    c.g=m.g;stopH(c);adopt(l);}},
  c=>{h.cs=h.cs.filter(x=>x!==c);if(c.link){const l=c.link;if(NET.pc===l||l.spare)rtcDown(l);return;}if(!h.stop)setTimeout(()=>{if(!h.stop)open(url);},2500);});
  c.sub(room);h.cs.push(c);};
 brokers(code).forEach(open);};
/* гость ищет хозяина; прямому соединению даём фору 3 с */
window.rlGuest=function(code,rj,alive){stopQ();const g=rid(),me=ROOT+code+'/'+g,q=Q={cs:[],g,n:0};
 const open=url=>{const c=mq(url,()=>knock(c),(c,topic,b)=>{
   if(c.link&&topic===me+'/a'){c.link.rx(topic,b);return;}if(topic!==me+'/i'||q.stop)return;const m=JSON.parse(TD.decode(b));
   if(m.k==='busy'){if(!rj&&!c.link)joinFail('У друга уже идёт игра с кем-то');return;}
   if(m.k==='ok'&&!q.at){q.at=performance.now();q.c=c;q.z=canZ&&m.z;if(!rj)joinStatus('Друг найден ✔ соединяемся…');}
   if(m.k==='used'&&c===q.c&&!c.link){if(!alive())return;const l=c.link=link(c,me+'/b',me+'/a',q.z);stopQ(c);adopt(l);}},
  c=>{q.cs=q.cs.filter(x=>x!==c);if(c.link){if(NET.pc===c.link||c.link.spare)rtcDown(c.link);return;}if(q.c===c){q.c=null;q.at=0;}if(!q.stop)setTimeout(()=>{if(!q.stop)open(url);},2000);});
  c.sub(me+'/i');c.sub(me+'/a');q.cs.push(c);};
 const knock=c=>J(c,ROOT+code+'/h',{k:'knock',g,rj:rj?NET.sid||'':''});
 q.iv=setInterval(()=>{if(q.stop)return;if(!alive()){stopQ();return;}
  if(!q.at)q.cs.forEach(c=>c.open&&knock(c));
  else if(performance.now()-q.at>(force||rj?0:3000)&&q.c){if(++q.n>4){q.at=0;q.c=null;q.n=0;q.cs.forEach(c=>c.open&&knock(c));return;} // хозяин не ответил (занят другим или ушёл с этого сервера) — спрашиваем заново
   J(q.c,ROOT+code+'/h',{k:'use',g,rj:rj?NET.sid||'-':'',z:canZ});}},700);
 // сначала свой сервер; запасной подключаем, только если свой не ответил за 3,5 с
 const B=brokers(code);if(window.FH_BROKERS)B.forEach(open);else{open(B[0]);setTimeout(()=>{if(!q.stop&&!q.at)B.slice(1).forEach(open);},3500);}
 return q;};
window.rlFound=()=>!!(Q&&Q.at);window.rlTrying=()=>!!Q;window.rlOpen=()=>Q?Q.cs.filter(c=>c.open).length:0;
window.rlStop=()=>{const l=NET.pc&&NET.pc.relay?NET.pc.c:null;stopH(l);stopQ(l);};
window.rlOn=()=>!!(NET.pc&&NET.pc.relay);
})();
