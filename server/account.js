/* ===== FALL HEAD — аккаунты игроков =====
 У каждого имени — свой маленький «сейф» (Durable Object). Внутри: прогресс игры и отпечатки пароля и кода восстановления.
 Сам пароль сюда не попадает: телефон присылает уже перемолотый ключ, а здесь хранится только его отпечаток с солью. */
const TE=new TextEncoder(),MAX=300*1024,FAILS=8,LOCK=15*60e3,DEVICES=8;
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',TE.encode(s)));
const rnd=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
export const norm=s=>String(s||'').normalize('NFKC').trim().toLowerCase().replace(/ё/g,'е');
const okLogin=s=>/^[\p{L}\p{N}_-]{3,16}$/u.test(s),okKey=k=>typeof k==='string'&&/^[0-9a-f]{64}$/.test(k);
const same=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;};

async function isDev(env,u,k){if(!okKey(k))return false;const t=await(await env.ASSETS.fetch(new Request(u.origin+'/assets/js/devkey.js'))).text(),m=t.match(/DEV_KEY\s*=\s*"([0-9a-f]{64})"/);
 return !!m&&same(hex(await crypto.subtle.digest('SHA-256',Uint8Array.from(k.match(/../g),x=>parseInt(x,16)))),m[1]);}
const cnt=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m;

export async function accApi(req,env,u,good){
 const h={'content-type':'application/json; charset=utf-8','cache-control':'no-store'};if(good){h['access-control-allow-origin']=req.headers.get('Origin');h['access-control-allow-headers']='content-type';h.vary='Origin';}
 const out=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:h});
 if(!good)return out({err:'origin'},403);if(req.method==='OPTIONS')return new Response(null,{status:204,headers:h});if(req.method!=='POST')return out({err:'method'},405);
 const op=u.pathname.slice(9);if(!['reg','login','get','put','pass','rec','out','del','gifts','gack','gift','who'].includes(op))return out({err:'op'},404);
 if(+(req.headers.get('content-length')||0)>MAX)return out({err:'size'},413);
 let b;try{const t=await req.text();if(t.length>MAX)return out({err:'size'},413);b=JSON.parse(t);}catch(e){return out({err:'json'},400);}
 if(!b||typeof b!=='object')return out({err:'json'},400);
 const box=n=>env.ACC.get(env.ACC.idFromName(n)),ask=(n,op,o)=>box(n).fetch('https://x/'+op,{method:'POST',body:JSON.stringify(o||{})});
 if(op==='gift'||op==='who'){ // подарки раздаёт только хозяин игры: телефон присылает ключ, который получается лишь из пароля разработчика, здесь он сверяется с отпечатком
  const ip=await sha('fh-dev:'+(req.headers.get('CF-Connecting-IP')||''));if((await ask('ip:'+ip,'dlim')).status!==200)return out({err:'many'},429);
  if(!await isDev(env,u,b.dev)){await ask('ip:'+ip,'dbad');return out({err:'dev'},401);}
  if(op==='who')return out({list:await(await ask('who','list')).json()});}
 const login=norm(b.login);if(!okLogin(login))return out({err:'login'},400);
 if(op==='reg'||op==='rec'||op==='login'){ // не больше 60 попыток в сутки с одного адреса (адрес не храним — только отпечаток, и тот стирается через сутки)
  const ip=await sha('fh-ip:'+(req.headers.get('CF-Connecting-IP')||'')),r=await box('ip:'+ip).fetch('https://x/lim',{method:'POST',body:'{}'});if(r.status!==200)return out({err:'many'},429);}
 const r=await ask('acc:'+login,op,b);
 if(r.status===200&&(op==='reg'||op==='gifts'&&b.hi||op==='del'))try{await ask('who',op==='del'?'gone':'seen',{l:login,n:String(b.name||'').replace(/[<>&"]/g,'').slice(0,16)});}catch(e){} // список игроков виден только хозяину
 return new Response(r.body,{status:r.status,headers:h});}

export class Account{
 constructor(ctx){this.ctx=ctx;this.st=ctx.storage;}
 async alarm(){await this.st.deleteAll();} // только для счётчика попыток
 async fetch(req){const op=new URL(req.url).pathname.slice(1),b=await req.json();return this.ctx.blockConcurrencyWhile(()=>this.run(op,b));}
 async run(op,b){const out=(o,s=200)=>new Response(JSON.stringify(o),{status:s}),st=this.st,now=Date.now();
  if(op==='lim'){const n=(await st.get('n')||0)+1;if(n===1)await st.setAlarm(now+864e5);if(n>60)return out({},429);await st.put('n',n);return out({});}
  if(op==='dlim'){const n=(await st.get('n')||0)+1,f=await st.get('f')||0;if(n===1)await st.setAlarm(now+864e5);if(f>=10||n>500)return out({},429);await st.put('n',n);return out({});} // 10 неверных паролей в сутки — и всё
  if(op==='dbad'){await st.put('f',(await st.get('f')||0)+1);return out({});}
  if(op==='list')return out(await st.get('w')||[]);
  if(op==='seen'||op==='gone'){let W=(await st.get('w')||[]).filter(x=>x.l!==b.l);if(op==='seen')W.unshift({l:b.l,n:b.n,at:now});await st.put('w',W.slice(0,300));return out({ok:1});}
  if(op==='dput'){const L=await st.get('d')||[];if(!b.b||typeof b.b!=='object'||Array.isArray(b.b))return out({},400);if(L.filter(x=>now-x.at<60e3).length>=20)return out({},429);L.push(Object.assign({},b.b,{at:now}));while(L.length>80)L.shift();await st.put('d',L);return out({ok:1});}
  if(op==='dget')return out(await st.get('d')||[]);
  const okSave=s=>{if(typeof s!=='string'||s.length>MAX)return false;try{const o=JSON.parse(s);return !!o&&typeof o==='object'&&typeof o.coins==='number';}catch(e){return false;}};
  const A=await st.get('a');
  const ses=async()=>{const t=rnd(32);A.tok=[{h:await sha(t),t:now},...(A.tok||[])].slice(0,DEVICES);return t;};
  if(op==='reg'){if(A)return out({err:'taken'},409);if(!okKey(b.key)||!okKey(b.rec)||!okSave(b.save))return out({err:'data'},400);
   const salt=rnd(16),t=rnd(32),a={salt,ph:await sha(salt+b.key),rh:await sha(salt+b.rec),fails:0,lock:0,rev:1,at:now,created:now,tok:[{h:await sha(t),t:now}]};await st.put({a,s:b.save});return out({token:t,rev:1});}
  const bad=async()=>{A.fails=(A.fails||0)+1;if(A.fails>=FAILS){A.fails=0;A.lock=now+LOCK;}await st.put('a',A);return out({err:A.lock>now?'lock':'bad'},A.lock>now?429:401);};
  if(!A)return out({err:'bad'},401); // одинаковый ответ, есть такое имя или нет
  if(op==='gift'){if(!cnt(b.coins,1e6)||!cnt(b.gems,1e4)||!(b.coins+b.gems)||!/^[0-9a-f]{16}$/.test(b.id||''))return out({err:'data'},400);
   const L=await st.get('g')||[];if(L.some(x=>x.id===b.id))return out({ok:1});if(L.length>=20)return out({err:'full'},409);
   L.push({id:b.id,c:b.coins,g:b.gems,f:String(b.from||'').replace(/[<>&"]/g,'').slice(0,16),at:now});await st.put('g',L);return out({ok:1});}
  if(op==='login'||op==='rec'||op==='del'){if(A.lock>now)return out({err:'lock',min:Math.ceil((A.lock-now)/60e3)},429);
   if(op==='rec'){if(!okKey(b.rec)||!okKey(b.key)||!okKey(b.nrec))return out({err:'data'},400);if(!same(await sha(A.salt+b.rec),A.rh))return bad();
    A.salt=rnd(16);A.ph=await sha(A.salt+b.key);A.rh=await sha(A.salt+b.nrec);A.tok=[];}
   else if(!okKey(b.key)||!same(await sha(A.salt+b.key),A.ph))return bad();
   if(op==='del'){await st.deleteAll();return out({ok:1});}
   A.fails=0;A.lock=0;const t=await ses();await st.put('a',A);return out({token:t,rev:A.rev,save:await st.get('s'),at:A.at});}
  const th=typeof b.token==='string'?await sha(b.token):'',T=(A.tok||[]).find(x=>same(x.h,th));if(!T)return out({err:'token'},401);
  if(op==='out'){A.tok=A.tok.filter(x=>x!==T);await st.put('a',A);return out({ok:1});}
  if(op==='gifts')return out({list:await st.get('g')||[]});
  if(op==='gack'){const D=Array.isArray(b.ids)?b.ids:[];await st.put('g',(await st.get('g')||[]).filter(x=>!D.includes(x.id)));return out({ok:1});}
  if(op==='get')return out(b.rev===A.rev?{same:1,rev:A.rev}:{rev:A.rev,save:await st.get('s'),at:A.at});
  if(op==='put'){if(!okSave(b.save))return out({err:'data'},400);if(b.rev!==A.rev&&!b.force)return out({err:'conflict',rev:A.rev,save:await st.get('s'),at:A.at},409);
   A.rev++;A.at=now;T.t=now;await st.put({a:A,s:b.save});return out({rev:A.rev});}
  if(op==='pass'){ // сменить пароль может только тот, кто уже вошёл; заодно выдаётся новый код восстановления, другие телефоны выходят
   if(!okKey(b.key)||!okKey(b.rec))return out({err:'data'},400);A.salt=rnd(16);A.ph=await sha(A.salt+b.key);A.rh=await sha(A.salt+b.rec);A.tok=[T];await st.put('a',A);return out({ok:1});}
  return out({err:'op'},404);}
}
