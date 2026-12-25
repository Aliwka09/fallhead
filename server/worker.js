/* ===== FALL HEAD — свой сервер комнат на Cloudflare (бесплатный тариф) =====
 Адрес: wss://<сайт>/room/1234 — у каждого кода своя комната (Durable Object). Комнаты ничего не хранят:
 они только пересылают сообщения между игроками комнаты. Внутри — маленькая часть протокола MQTT 3.1.1,
 тот же, что понимает assets/js/relay.js. Всё остальное (страница, картинки, звуки) Cloudflare отдаёт как файлы. */
export{Account}from'./account.js';import{accApi}from'./account.js';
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
    if(topic.startsWith('fallhead/v3/'+A.code+'/'))for(const w of this.ctx.getWebSockets()){if(w===ws)continue;const x=w.deserializeAttachment();if(x&&x.subs.includes(topic))try{w.send(out);}catch(e){}}}
   else if(t===8){const A=ws.deserializeAttachment(),tl=d[i+2]*256+d[i+3],topic=TD.decode(d.subarray(i+4,i+4+tl));
    const good=topic.startsWith('fallhead/v3/'+A.code+'/')&&topic.length<80&&A.subs.length<12;if(good&&!A.subs.includes(topic)){A.subs.push(topic);ws.serializeAttachment(A);}
    ws.send(pack(0x90,new Uint8Array([d[i],d[i+1],good?0:0x80])));}
   else if(t===1)ws.send(pack(0x20,new Uint8Array([0,0])));
   else if(t===12)ws.send(new Uint8Array([0xD0,0]));
   else if(t===14){ws.close(1000,'bye');return;}
   p=i+n;}}
 webSocketClose(ws,c){try{ws.close(c===1005||c===1006?1000:c);}catch(e){}}
 webSocketError(){}
}
