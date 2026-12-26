/* ===== FALL HEAD — свой сервер комнат на Cloudflare (бесплатный тариф) =====
 Адрес: wss://<сайт>/room/1234 — у каждого кода своя комната (Durable Object). Комнаты ничего не хранят:
 они только пересылают сообщения между игроками комнаты. Внутри — маленькая часть протокола MQTT 3.1.1,
 тот же, что понимает assets/js/relay.js. Всё остальное (страница, картинки, звуки) Cloudflare отдаёт как файлы. */
export{Account}from'./account.js';import{makeGame,makeEnv}from'./game.js';import{accApi}from'./account.js';
const LOC='me'; // регион комнат: Ближний Восток — для Казахстана быстрее всех (замер 24.12.2026: 109 мс, Европа 140, Азия 315+)
const MAX_PLAYERS=8,MAX_MSG=64*1024;
const okOrigin=(o,host)=>{if(!o)return false;try{const h=new URL(o).hostname;return h===host||h==='aliwka09.github.io'||h==='appassets.androidplatform.net'||h==='localhost'||h==='127.0.0.1';}catch(e){return false;}};
export default{async fetch(req,env){
 const u=new URL(req.url),m=u.pathname.match(/^\/room\/(\d{4})$/);
 if(m){if(req.headers.get('Upgrade')!=='websocket')return new Response('FALL HEAD room server',{status:426});
  if(!okOrigin(req.headers.get('Origin'),u.hostname))return new Response('forbidden',{status:403});
  // ?at=... — проверка, в каком регионе сервер отвечает быстрее (для игры не нужно)
  const at=u.searchParams.get('at'),L=['weur','eeur','me','apac','apac-ne','apac-se','enam'].includes(at)?at:LOC;
  return env.ROOMS.get(env.ROOMS.idFromName(L+'-'+m[1]),L?{locationHint:L}:{}).fetch(req);}
 if(u.pathname.startsWith('/api/acc/'))return accApi(req,env,u,okOrigin(req.headers.get('Origin'),u.hostname));
 if(u.pathname==='/api/turn'){ // временный пропуск на ближайший узел Cloudflare (TURN). Ключи лежат в секретах сайта: TURN_KEY_ID и TURN_KEY_TOKEN. Не заданы — играем без него
   const og=req.headers.get('Origin'),h={'content-type':'application/json','cache-control':'no-store'};if(og&&okOrigin(og,u.hostname)){h['access-control-allow-origin']=og;h.vary='Origin';}
   const sfs=req.headers.get('Sec-Fetch-Site');if(og?!okOrigin(og,u.hostname):sfs&&sfs!=='same-origin')return new Response('{}',{status:403,headers:h});
   if(!env.TURN_KEY_ID||!env.TURN_KEY_TOKEN)return new Response('{"off":1}',{headers:h});
   try{const r=await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/'+env.TURN_KEY_ID.trim()+'/credentials/generate-ice-servers',{method:'POST',headers:{authorization:'Bearer '+env.TURN_KEY_TOKEN.trim(),'content-type':'application/json'},body:'{"ttl":43200}'});
    if(!r.ok)return new Response('{"err":'+r.status+'}',{status:502,headers:h});return new Response(await r.text(),{headers:h});}catch(e){return new Response('{"err":1}',{status:502,headers:h});}}
  if(u.pathname==='/api/diag'){ // сводки «чёрного ящика»: последние 80 боёв, только цифры
   const h={'content-type':'application/json; charset=utf-8','cache-control':'no-store'},box=env.ACC.get(env.ACC.idFromName('diag:1'));
   if(req.method==='GET'){const r=await box.fetch('https://x/dget',{method:'POST',body:'{}'});return new Response(r.body,{headers:h});}
   if(req.method!=='POST'||!okOrigin(req.headers.get('Origin'),u.hostname))return new Response('{}',{status:403,headers:h});
   const t=await req.text();if(t.length>1500)return new Response('{}',{status:413,headers:h});let b;try{b=JSON.parse(t);}catch(e){return new Response('{}',{status:400,headers:h});}
   const r=await box.fetch('https://x/dput',{method:'POST',body:JSON.stringify({b})});return new Response(r.body,{status:r.status,headers:h});}
  if(u.pathname==='/health')return new Response('ok',{headers:{'access-control-allow-origin':'*','cache-control':'no-store'}});
 return env.ASSETS.fetch(req);}};

const TD=new TextDecoder(),TE=new TextEncoder();
function pack(t,body){const l=[];let m=body.length;do{let d=m%128;m=Math.floor(m/128);if(m)d|=128;l.push(d);}while(m);const o=new Uint8Array(1+l.length+body.length);o[0]=t;o.set(l,1);o.set(body,1+l.length);return o;}
export class Room{
 constructor(ctx){this.ctx=ctx;}
 async fetch(req){const code=new URL(req.url).pathname.slice(6);
  if(this.ctx.getWebSockets().length>=MAX_PLAYERS)return new Response('room is full',{status:429});
  const [a,b]=Object.values(new WebSocketPair());this.ctx.acceptWebSocket(b);b.serializeAttachment({code,subs:[]});
  return new Response(null,{status:101,webSocket:a,headers:{'Sec-WebSocket-Protocol':'mqtt'}});}
 webSocketMessage(ws,msg){if(typeof msg==='string'||msg.byteLength>MAX_MSG){ws.close(1009,'size');return;}
  const d=new Uint8Array(msg);let p=0;
  while(p<d.length){let i=p+1,n=0,k=1,b,ok=false;while(i<d.length&&k<=2097152){b=d[i++];n+=(b&127)*k;k*=128;if(!(b&128)){ok=true;break;}}if(!ok||i+n>d.length){ws.close(1002,'frame');return;}
   const t=d[p]>>4;
   if(t===3){const tl=d[i]*256+d[i+1],topic=TD.decode(d.subarray(i+2,i+2+tl)),out=d.slice(p,i+n),A=ws.deserializeAttachment();
    if(topic==='fallhead/v3/'+A.code+'/srv'){try{this.srv(ws,JSON.parse(TD.decode(d.subarray(i+2+tl,i+n))),A.code);}catch(e){console.log('srv',e&&e.stack,TD.decode(d.subarray(i+2+tl,i+n)).slice(0,300));}p=i+n;continue;}
    if(topic.startsWith('fallhead/v3/'+A.code+'/'))for(const w of this.ctx.getWebSockets()){if(w===ws)continue;const x=w.deserializeAttachment();if(x&&x.subs.includes(topic))try{w.send(out);}catch(e){}}}
   else if(t===8){const A=ws.deserializeAttachment(),tl=d[i+2]*256+d[i+3],topic=TD.decode(d.subarray(i+4,i+4+tl));
    const good=topic.startsWith('fallhead/v3/'+A.code+'/')&&topic.length<80&&A.subs.length<12;if(good&&!A.subs.includes(topic)){A.subs.push(topic);ws.serializeAttachment(A);}
    ws.send(pack(0x90,new Uint8Array([d[i],d[i+1],good?0:0x80])));}
   else if(t===1)ws.send(pack(0x20,new Uint8Array([0,0])));
   else if(t===12)ws.send(new Uint8Array([0xD0,0]));
   else if(t===14){ws.close(1000,'bye');return;}
   p=i+n;}}
 /* ---------- бой на сервере ---------- */
 srv(ws,o,code){const n=Date.now();
  if(o.k==='hi'){this.who(ws,o.p,o.z);this.ok();if(this.run)this.to(ws,o.p?1:0,this.go);return;}
  if(o.k==='go'){if(!this.g){this.clk={now:()=>performance.now()};this.g=makeGame(makeEnv(this.clk));}
   const r=this.g.start(o);this.code=code;this.go=JSON.stringify({k:'go',m:o.m,arena:r.arena,names:r.names});this.m=o.m;this.run=true;this.endAt=0;this.last=n;this.sn=0;this.in=[n,n];this.pz=[0,0];this.ack=[-1,-1];this.q=0;this.all(this.go);
   if(!this.iv)this.iv=setInterval(()=>this.tick(),1000/60);return;}
  if(o.k==='stop'){this.halt();return;}
  if(o.kk==='in'){const i=o.p2?1:0;if(!this.pl||this.pl[i]!==ws)this.who(ws,i,this.zz&&this.zz[i]);if(!this.run){if(!this.endAt||n-this.endAt>4000)this.to(ws,i,'{"k":"lost"}');return;}
   this.in[i]=n;this.pz[i]=o.pz?1:0;if(!o.z){if(o.k>this.ack[i])this.ack[i]=o.k;this.g.input(i,o);}
   if(o.k<0&&n-(this.gs||0)>400){this.gs=n;this.to(ws,i,this.go);}}} // вернулся после обрыва — напомним, какой бой идёт
 who(ws,i,z){this.pl=this.pl||[];this.zz=this.zz||[];this.pl[i?1:0]=ws;this.zz[i?1:0]=z;}
 ok(){const n=[0,1].filter(i=>this.pl&&this.pl[i]).length;this.all('{"k":"ok","n":'+n+'}');}
 halt(){this.run=false;this.endAt=Date.now();if(this.iv)clearInterval(this.iv);this.iv=0;}
 to(ws,i,s,b){const A=ws.deserializeAttachment(),t=TE.encode('fallhead/v3/'+A.code+'/sn'+i),x=b||TE.encode(s),o=new Uint8Array(3+t.length+x.length);o[0]=t.length>>8;o[1]=t.length&255;o.set(t,2);o[2+t.length]=b?1:0;o.set(x,3+t.length);try{ws.send(pack(0x30,o));}catch(e){}}
 all(s){for(const i of [0,1])if(this.pl&&this.pl[i])this.to(this.pl[i],i,s);}
 tick(){const n=Date.now(),g=this.g;if(!this.run)return;let dt=(n-this.last)/1000;this.last=n;
  if(n-Math.max(...this.in)>20000){this.halt();return;} // никого нет
  const stop=this.pz[0]||this.pz[1]||n-this.in[0]>1500||n-this.in[1]>1500; // пауза, свёрнутая игра, обрыв
  if(!stop){dt=Math.min(dt,.25);while(dt>1e-4){const q=Math.min(dt,1/60);g.tick(q);dt-=q;this.sim=(this.sim||0)+q;}}
  if(n-this.sn<(stop?250:38))return;this.sn=n;const s=g.snap(this.sim||0,stop?1:0),q=++this.q;
  const L=[0,1].filter(i=>this.pl&&this.pl[i]&&(this.ack[i]<0||q-this.ack[i]<14||q%4===0)); // телефон не успевает принимать — не копим очередь, иначе опоздание растёт
  const rest=L.filter(i=>!this.zz[i]);for(const i of rest)this.to(this.pl[i],i,s);
  const zl=L.filter(i=>this.zz[i]);if(zl.length){const cs=new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();this.zc=(this.zc||Promise.resolve()).then(()=>cs).then(b=>{const u=new Uint8Array(b);for(const i of zl)if(this.pl[i])this.to(this.pl[i],i,null,u);}).catch(()=>{});}
  if(g.G.state==='end'){if(!this.endN)this.endN=n;if(n-this.endN>3000){this.endN=0;this.halt();}}else this.endN=0;}
 webSocketClose(ws,c){if(this.pl)for(const i of [0,1])if(this.pl[i]===ws){this.pl[i]=null;this.ok();}try{ws.close(c===1005||c===1006?1000:c);}catch(e){}}
 webSocketError(){}
}
