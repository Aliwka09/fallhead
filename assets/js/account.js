/* ===== FALL HEAD — аккаунт: прогресс не пропадёт и откроется на любом телефоне =====
 Имя + свой пароль (или пин-код). Забыл пароль — код восстановления, его игра показывает при создании аккаунта.
 Пароль с телефона не уходит: отправляется только ключ, полученный из него (PBKDF2). */
(function(){
const OWN='https://fallhead.abumukenoff.workers.dev',loc=location.hostname;
const API=(loc==='aliwka09.github.io'||loc==='appassets.androidplatform.net'||!/^https?:$/.test(location.protocol)?OWN:window.FH_ACC||'')+'/api/acc/';
const KEY='fh_acc';let A=null,busy=false,tmr=0,lastPut=0,lastStr='',warned=0;
try{A=JSON.parse(localStorage.getItem(KEY));if(!A||!A.login||!A.token)A=null;}catch(e){}
const keep=()=>{try{A?localStorage.setItem(KEY,JSON.stringify(A)):localStorage.removeItem(KEY);}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s||'').normalize('NFKC').trim().toLowerCase().replace(/ё/g,'е');
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function mill(secret,login,kind){const T=new TextEncoder(),k=await crypto.subtle.importKey('raw',T.encode(secret),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:T.encode('fallhead/'+kind+'/'+norm(login)),iterations:150000},k,256));}
const AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode=()=>{let s='';while(s.length<12){const v=crypto.getRandomValues(new Uint8Array(1))[0];if(v<AB.length*8)s+=AB[v%AB.length];}return s;}; // без похожих букв и цифр (I, L, O, 0, 1)
const pretty=c=>c.replace(/(.{4})(?=.)/g,'$1-'),clean=c=>String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');
async function api(op,b,opt){const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(API+op,Object.assign({method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),signal:c.signal,cache:'no-store'},opt||{}));let j={};try{j=await r.json();}catch(e){}return Object.assign({ok:r.ok,status:r.status},j,r.ok||j.err?{}:{err:'net'});}
 catch(e){return{ok:false,err:'net'};}finally{clearTimeout(t);}}
const ERR={taken:'Такое имя уже занято — придумай другое',bad:'Имя или пароль неверны',lock:'Слишком много ошибок. Подожди 15 минут',many:'Слишком много попыток за сегодня',net:'Нет связи с сервером. Проверь интернет',login:'Имя: от 3 до 16 букв или цифр, без пробелов',token:'Пароль сменили на другом телефоне — войди заново'};
const errT=r=>ERR[r.err]||'Не получилось, попробуй ещё раз';

/* ---------- прогресс ---------- */
const LOCAL=['layout','layoutV']; // места кнопок у каждого телефона свои
const strip=o=>{const c=Object.assign({},o);LOCAL.forEach(k=>delete c[k]);return JSON.stringify(c);};
const now=()=>strip(SAVE);
const menuFree=()=>!(window.NET&&NET.role)&&(!G||G.demo)&&!$('menu').classList.contains('hide');
function take(str,rev){ // поставить прогресс из аккаунта
 let o;try{o=JSON.parse(str.replace(/[<>]/g,''));}catch(e){return;}
 try{localStorage.setItem('fh_backup',JSON.stringify(SAVE));}catch(e){}
 LOCAL.forEach(k=>{if(SAVE[k]!==undefined)o[k]=SAVE[k];});A.rev=rev;A.last=strip(o).length+':'+sum(strip(o));keep();
 localStorage.setItem(SAVE_KEY,JSON.stringify(o));window.__wipe=1;try{sessionStorage.setItem('fh_accIn','1');}catch(e){}location.reload();}
function sum(s){let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h;}
const mark=s=>s.length+':'+sum(s),dirty=()=>!!A&&mark(now())!==A.last;
async function push(force,bye){if(!A||busy||window.__wipe)return;const s=now();if(!force&&mark(s)===A.last)return;busy=true;lastPut=Date.now();
 const r=await api('put',{login:A.login,token:A.token,rev:A.rev,save:s,force:!!force},bye&&s.length<55000?{keepalive:true}:null);busy=false;if(!A)return;
 if(r.ok){A.rev=r.rev;A.last=mark(s);A.at=Date.now();keep();paint();}
 else if(r.err==='conflict'){pend=r;ask();}
 else if(r.err==='token'){A=null;keep();paint();toast(ERR.token);}
}
let pend=null;
function ask(){if(!pend||!A)return;if(!menuFree()||document.querySelector('.pop:not(.hide)')){setTimeout(ask,1500);return;}
 const r=pend;pend=null;let o;try{o=JSON.parse(r.save);}catch(e){push(true);return;}if(strip(o)===now()){A.rev=r.rev;A.last=mark(now());keep();return;}choose(o,r);}
const card=(t,o,id,c)=>'<div class="acCard"><b>'+t+'</b><span>Уровень '+(+o.lvl||1)+'</span><span>🪙 '+(+o.coins||0).toLocaleString('ru')+' · 💎 '+(+o.gems||0)+'</span><span>Машин: '+Object.values(o.cars||{}).filter(x=>x&&x.own).length+'</span><button class="pxbtn '+c+'" id="'+id+'">Взять этот</button></div>';
function choose(o,r){popg('<div class="ribbon">КАКОЙ ПРОГРЕСС ОСТАВИТЬ?</div><div class="acRow">'+card('В аккаунте',o,'acA','grn2')+card('На этом телефоне',SAVE,'acB','blu2')+'</div><div class="acS">Второй будет заменён.</div>');
 $('acA').onclick=()=>take(r.save,r.rev);$('acB').onclick=async()=>{A.rev=r.rev;keep();closePop();await push(true);toast('Прогресс сохранён в аккаунт ✔');};}
async function pull(){if(!A)return;const r=await api('get',{login:A.login,token:A.token,rev:A.rev});if(!A)return;
 if(r.err==='token'){A=null;keep();paint();toast(ERR.token);return;}if(!r.ok)return;
 if(r.same){if(dirty())push();return;}
 if(!dirty()){if(menuFree()&&!document.querySelector('.pop:not(.hide)'))take(r.save,r.rev);else{pend=r;ask();}}else{pend=r;ask();}}
// любое сохранение игры → через 8 с (в бою — не чаще раза в минуту) уходит в аккаунт
const _s=save;save=function(){const r=_s.apply(this,arguments);if(A&&!tmr)tmr=setTimeout(()=>{tmr=0;push();},Math.max(8000,60000-(Date.now()-lastPut)));return r;};
addEventListener('pagehide',()=>push(false,true));document.addEventListener('visibilitychange',()=>{if(document.hidden)push(false,true);else if(A&&Date.now()-lastPut>300000)pull();});

/* ---------- окна ---------- */
const st=document.createElement('style');st.textContent=`
#popgIn .acF{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 4px 4px}#popgIn .acF label{display:flex;flex-direction:column;gap:3px;font-weight:800;font-size:15px;text-align:left;flex:1 1 210px;max-width:290px}
#popgIn .acF input{height:46px;font-size:19px;padding:0 10px;box-sizing:border-box;width:100%;border-radius:8px;border:3px solid #0d0e18;background:#10111c;color:#fff;font-weight:800;outline:none}#popgIn .acF input:focus{border-color:#ffd23f}
#popgIn .acE{min-height:20px;color:#ff9a9a;font-weight:800;font-size:15px;margin:2px}#popgIn .acS{font-size:14px;opacity:.9;margin:4px 6px;line-height:1.3}
#popgIn .acB{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:6px 0 2px}#popgIn .acB .pxbtn{padding:11px 20px;font-size:17px;min-height:46px}
#popgIn .acL{background:none;border:0;color:#8fe0ff;font:800 15px FHInter,system-ui,sans-serif;text-decoration:underline;padding:10px;min-height:40px}
#popgIn .acCode{font:900 30px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px;background:#10111c;border:3px solid #ffd23f;border-radius:10px;padding:10px 16px;margin:8px auto;width:max-content;user-select:text;-webkit-user-select:text}
#popgIn .acRow{display:flex;gap:12px;justify-content:center}#popgIn .acCard{background:#10111c;border:3px solid #3b4060;border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:4px;font-weight:700;min-width:180px}#popgIn .acCard .pxbtn{margin-top:6px;padding:10px;font-size:16px}
#acTag{display:inline-block;margin-left:8px;background:#ffd23f;color:#1b1d2c;border-radius:6px;padding:1px 7px;font-weight:900;font-size:.8em;vertical-align:middle}#menu .prof{cursor:pointer}`;document.head.appendChild(st);
const F=(id,t,ph,type,ac)=>'<label>'+t+'<input id="'+id+'" placeholder="'+ph+'" type="'+(type||'text')+'" autocomplete="'+(ac||'off')+'" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40"></label>';
const page=(t,b)=>popg('<div class="ribbon">'+t+'</div>'+b),err=t=>{const e=$('acErr');if(e)e.textContent=t||'';};
const go=(id,f)=>{const b=$(id);b.onclick=async()=>{if(b.dataset.w)return;b.dataset.w=1;const t=b.innerHTML;b.textContent='Подожди…';err('');try{await f();}catch(e){err(window.crypto&&crypto.subtle?'Не получилось, попробуй ещё раз':'Открой игру по адресу с https');}if(b.isConnected){b.innerHTML=t;delete b.dataset.w;}};};
const okPass=p=>p.length>=6;
function codeView(c,after){page('КОД ВОССТАНОВЛЕНИЯ','<div class="acS">Забудешь пароль — вернёшь аккаунт этим кодом.<br><b>Сделай скриншот</b> или сохрани себе. Никому не показывай.</div><div class="acCode">'+pretty(c)+'</div><div class="acB"><button class="pxbtn blu2" id="acCp">Скопировать</button><button class="pxbtn grn2" id="acOk">Я сохранил</button></div>');
 $('acCp').onclick=async()=>{try{await navigator.clipboard.writeText('FALL HEAD, имя: '+A.login+', код восстановления: '+pretty(c));toast('Скопировано ✔');}catch(e){toast('Сделай скриншот экрана');}};$('acOk').onclick=()=>{closePop();after&&after();};}
function viewIn(l){page('ВОЙТИ','<form id="acForm" onsubmit="return false"><div class="acF">'+F('acN','Имя аккаунта','например aliwka','text','username')+F('acP','Пароль или пин-код','от 6 знаков','password','current-password')+'</div></form><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acGo">Войти</button><button class="pxbtn blu2" id="acNew">Создать аккаунт</button><button class="pxbtn navy" id="acX">Закрыть</button></div><button class="acL" id="acFg">Забыл пароль?</button>');
 $('acN').value=l||'';$('acX').onclick=closePop;$('acNew').onclick=()=>viewNew($('acN').value);$('acFg').onclick=()=>viewRec($('acN').value);
 go('acGo',async()=>{const n=$('acN').value.trim(),p=$('acP').value;if(!n||!p){err('Впиши имя и пароль');return;}const r=await api('login',{login:n,key:await mill(p,n,'p')});if(!r.ok){err(errT(r));return;}entered(n,r);});}
function entered(n,r){A={login:n,token:r.token,rev:r.rev,last:''};keep();paint();let o;try{o=JSON.parse(r.save);}catch(e){}
 if(!o){closePop();push(true);return;}const fresh=(SAVE.lvl||1)<=1&&(SAVE.xp||0)<60&&(SAVE.coins||0)<=900&&Object.values(SAVE.cars).filter(x=>x.own).length<=3;
 if(strip(o)===now()){A.last=mark(now());keep();closePop();toast('Ты вошёл ✔');}else if(fresh)take(r.save,r.rev);else choose(o,r);}
function viewNew(l){page('НОВЫЙ АККАУНТ','<form id="acForm" onsubmit="return false"><div class="acF">'+F('acN','Придумай имя','3–16 букв или цифр','text','username')+F('acP','Придумай пароль или пин-код','от 6 знаков','password','new-password')+F('acP2','Повтори пароль','ещё раз','password','new-password')+'</div></form><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acGo">Создать</button><button class="pxbtn navy" id="acX">Назад</button></div><div class="acS">Монеты, машины и всё купленное сохранится в аккаунте.</div>');
 $('acN').value=l||'';$('acX').onclick=()=>viewIn($('acN').value);
 go('acGo',async()=>{const n=$('acN').value.trim(),p=$('acP').value;if(!/^[\p{L}\p{N}_-]{3,16}$/u.test(n)){err(ERR.login);return;}if(!okPass(p)){err('Пароль — не меньше 6 знаков');return;}if(p!==$('acP2').value){err('Пароли не совпали');return;}if(norm(p)===norm(n)||/^(.)\1+$/.test(p)||'01234567890'.includes(p)){err('Слишком простой пароль — его легко угадать');return;}
  const c=newCode(),s=now(),r=await api('reg',{login:n,key:await mill(p,n,'p'),rec:await mill(c,n,'r'),save:s});if(!r.ok){err(errT(r));return;}A={login:n,token:r.token,rev:r.rev,last:mark(s),at:Date.now()};keep();paint();codeView(c,()=>toast('Аккаунт создан ✔'));});}
function viewRec(l){page('ЗАБЫЛ ПАРОЛЬ','<div class="acF">'+F('acN','Имя аккаунта','','text','username')+F('acC','Код восстановления','XXXX-XXXX-XXXX')+F('acP','Новый пароль','от 6 знаков','password','new-password')+'</div><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acGo">Сменить пароль</button><button class="pxbtn navy" id="acX">Назад</button></div><div class="acS">Нет кода? Если на другом телефоне ты ещё в аккаунте — там: Настройки → Аккаунт → Сменить пароль.</div>');
 $('acN').value=l||'';$('acX').onclick=()=>viewIn($('acN').value);
 go('acGo',async()=>{const n=$('acN').value.trim(),c=clean($('acC').value),p=$('acP').value;if(!n||c.length!==12){err('Впиши имя и код из 12 знаков');return;}if(!okPass(p)){err('Пароль — не меньше 6 знаков');return;}
  const k=newCode(),r=await api('rec',{login:n,rec:await mill(c,n,'r'),key:await mill(p,n,'p'),nrec:await mill(k,n,'r')});if(!r.ok){err(r.err==='bad'?'Имя или код неверны':errT(r));return;}
  A={login:n,token:r.token,rev:r.rev,last:''};keep();paint();codeView(k,()=>entered(n,r));});}
function viewMe(){page('АККАУНТ','<div class="acS" style="font-size:18px">Ты вошёл как <b>'+esc(A.login)+'</b></div><div class="acS">'+(A.at?'Сохранено: '+new Date(A.at).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'Прогресс сохраняется сам')+'</div><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acSv">Сохранить сейчас</button><button class="pxbtn blu2" id="acPw">Сменить пароль</button><button class="pxbtn red2" id="acOut">Выйти</button><button class="pxbtn navy" id="acX">Закрыть</button></div><button class="acL" id="acDel">Удалить аккаунт</button>');
 $('acX').onclick=closePop;go('acSv',async()=>{await push(true);if(A&&!dirty()){viewMe();toast('Сохранено ✔');}else if(A)err(ERR.net);});
 $('acPw').onclick=()=>{page('НОВЫЙ ПАРОЛЬ','<div class="acF">'+F('acP','Новый пароль или пин-код','от 6 знаков','password','new-password')+F('acP2','Повтори','ещё раз','password','new-password')+'</div><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acGo">Сменить</button><button class="pxbtn navy" id="acX">Назад</button></div><div class="acS">На других телефонах нужно будет войти заново.</div>');$('acX').onclick=viewMe;
  go('acGo',async()=>{const p=$('acP').value;if(!okPass(p)){err('Пароль — не меньше 6 знаков');return;}if(p!==$('acP2').value){err('Пароли не совпали');return;}const c=newCode(),r=await api('pass',{login:A.login,token:A.token,key:await mill(p,A.login,'p'),rec:await mill(c,A.login,'r')});if(!r.ok){err(errT(r));return;}codeView(c,()=>toast('Пароль сменён ✔'));});};
 go('acOut',async()=>{await push();if(dirty()){err('Нет связи — прогресс ещё не сохранён. Попробуй позже');return;}const a=A;A=null;keep();paint();api('out',{login:a.login,token:a.token});closePop();toast('Ты вышел. Прогресс остался и на телефоне');});
 $('acDel').onclick=()=>{page('УДАЛИТЬ АККАУНТ?','<div class="acS">Аккаунт сотрётся с сервера навсегда. На этом телефоне прогресс останется.</div><div class="acF">'+F('acP','Пароль','','password','current-password')+'</div><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn red2" id="acGo">Удалить</button><button class="pxbtn navy" id="acX">Назад</button></div>');$('acX').onclick=viewMe;
  go('acGo',async()=>{const r=await api('del',{login:A.login,key:await mill($('acP').value,A.login,'p')});if(!r.ok){err(errT(r));return;}A=null;keep();paint();closePop();toast('Аккаунт удалён');});};}
function open(){SFX.click&&SFX.click();hide('settings');A?viewMe():viewIn();}
/* ---------- подарки от разработчика: монеты и кристаллы ---------- */
let gBusy=0,gAt=0,said='';const num=v=>(+v||0).toLocaleString('ru');
async function gifts(){if(!A||gBusy||busy||pend||window.__wipe||!menuFree()||document.querySelector('.pop:not(.hide)'))return;gBusy=1;gAt=Date.now();
 try{const r=await api('gifts',{login:A.login,token:A.token,hi:said!==A.login?1:0,name:SAVE.name||''});if(A&&r.ok)said=A.login;if(!A||!r.ok||!Array.isArray(r.list))return;const got=SAVE.giftIds||[];
  const old=r.list.filter(x=>got.includes(x.id)),L=r.list.filter(x=>!got.includes(x.id));
  if(old.length&&!dirty())await api('gack',{login:A.login,token:A.token,ids:old.map(x=>x.id)}); // стираем с сервера, только когда подарок уже сохранён в аккаунте
  if(!L.length||!menuFree()||document.querySelector('.pop:not(.hide)'))return;
  const c=L.reduce((s,x)=>s+(+x.c||0),0),g=L.reduce((s,x)=>s+(+x.g||0),0),f=L[L.length-1].f;
  popg('<div class="ribbon">ТЕБЕ ПОДАРОК</div>'+(f?'<div class="acS" style="font-size:18px">от <b>'+esc(f)+'</b></div>':'')+'<div class="gfW">'+(c?'<span><img src="assets/ui/coin.png">+'+num(c)+'</span>':'')+(g?'<span><img src="assets/ui/gem.png">+'+num(g)+'</span>':'')+'</div><div class="acB"><button class="pxbtn grn2" id="gfOk">Забрать</button></div>');
  $('gfOk').onclick=async()=>{$('gfOk').onclick=null;const add=o=>{o.coins=(+o.coins||0)+c;o.gems=(+o.gems||0)+g;};add(SAVE);if(SAVE.dev&&SAVE.devBak)add(SAVE.devBak);
   SAVE.giftIds=(SAVE.giftIds||[]).concat(L.map(x=>x.id)).slice(-60);save();try{uiSnd('ui_prize',.6);}catch(e){}closePop();await push();if(A&&!dirty())api('gack',{login:A.login,token:A.token,ids:L.map(x=>x.id)});};
 }finally{gBusy=0;}}
setInterval(()=>{if(!document.hidden&&A&&Date.now()-gAt>45000)gifts();},5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(gifts,1500);});
setTimeout(gifts,4000);

/* окно «Подарить» — только в режиме разработчика */
const DK='fh_dk',GERR={bad:'Нет игрока с таким именем аккаунта',dev:'Неверный пароль разработчика',many:'Слишком много попыток. Попробуй завтра',full:'У него уже 20 незабранных подарков',data:'До 1 000 000 монет и 10 000 кристаллов за раз',net:ERR.net,login:'Впиши имя аккаунта друга'};
let dk='';try{dk=localStorage.getItem(DK)||'';}catch(e){}
async function devPre(p){let h=new TextEncoder().encode('fallhead#'+p);for(let i=0;i<3999;i++)h=new Uint8Array(await crypto.subtle.digest('SHA-256',h));return hex(h);}
const setDk=k=>{dk=k;try{k?localStorage.setItem(DK,k):localStorage.removeItem(DK);}catch(e){}};
async function giveView(){
 if(!dk){page('ПОДАРИТЬ МОНЕТЫ','<div class="acS">Введи пароль разработчика ещё раз — один раз на этом телефоне.</div><div class="acF">'+F('gvP','Пароль разработчика','','password')+'</div><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acGo">Дальше</button><button class="pxbtn navy" id="acX">Назад</button></div>');$('acX').onclick=devPop;
  go('acGo',async()=>{const k=await devPre($('gvP').value),r=await api('who',{dev:k});if(!r.ok){err(GERR[r.err]||errT(r));return;}setDk(k);giveView();});return;}
 page('ПОДАРИТЬ','<div class="gvR"><div class="gvL" id="gvL"><small>Загружаю игроков…</small></div><div class="gvF">'+F('gvN','Кому: имя аккаунта','выбери слева или впиши')+'<div class="gvQ"><label><img src="assets/ui/coin.png"><input id="gvC" type="text" inputmode="numeric" maxlength="9" value="5000"></label><label><img src="assets/ui/gem.png"><input id="gvG" type="text" inputmode="numeric" maxlength="7" value="0"></label></div><div class="gvB">'+[1000,5000,20000,100000].map(n=>'<button class="pxbtn blu2" data-n="'+n+'">'+num(n)+'</button>').join('')+'</div></div></div><div class="acE" id="acErr"></div><div class="acB"><button class="pxbtn grn2" id="acGo">Подарить</button><button class="pxbtn navy" id="acX">Назад</button></div>');
 $('acX').onclick=devPop;document.querySelectorAll('.gvB button').forEach(b=>b.onclick=()=>{$('gvC').value=b.dataset.n;});
 let id=rid(),key='';
 go('acGo',async()=>{const n=$('gvN').value.trim(),int=i=>parseInt($(i).value.replace(/\D/g,'')||'0',10),c=int('gvC'),g=int('gvG');if(!n){err(GERR.login);return;}if(!(c+g)){err('Впиши, сколько подарить');return;}if(c>1e6||g>1e4){err(GERR.data);return;}
  const k=[norm(n),c,g].join('|');if(k!==key){key=k;id=rid();} // повтор после обрыва связи не подарит дважды
  const r=await api('gift',{dev:dk,login:n,coins:c,gems:g,id,from:SAVE.name||''});if(!r.ok){if(r.err==='dev'){setDk('');giveView();return;}err(GERR[r.err]||errT(r));return;}
  key='';err('');toast('Подарено: '+n+' · '+[c?num(c)+' 🪙':'',g?num(g)+' 💎':''].filter(Boolean).join(' · '));});
 const r=await api('who',{dev:dk}),box=$('gvL');if(!box)return;if(!r.ok){if(r.err==='dev'){setDk('');giveView();return;}box.innerHTML='<small>'+esc(GERR[r.err]||errT(r))+'</small>';return;}
 const L=(r.list||[]).filter(x=>!A||x.l!==norm(A.login));box.innerHTML=L.length?L.map((x,i)=>'<button data-i="'+i+'"><b>'+esc(x.n||x.l)+'</b><small>'+esc(x.l)+'</small></button>').join(''):'<small>Здесь появятся игроки с аккаунтом, когда зайдут в игру.</small>';
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{box.querySelectorAll('button').forEach(o=>o.classList.toggle('on',o===b));$('gvN').value=L[+b.dataset.i].l;err('');});}
const rid=()=>hex(crypto.getRandomValues(new Uint8Array(8)));
{const s=document.createElement('style');s.textContent=`#popgIn .gfW{display:flex;gap:26px;justify-content:center;margin:12px}#popgIn .gfW span{display:flex;align-items:center;gap:10px;font-weight:900;font-size:32px}#popgIn .gfW img{width:52px;height:52px;object-fit:contain}
#popgIn .gvR{display:flex;gap:14px;margin:8px 4px 0;text-align:left}#popgIn .gvL{flex:0 0 210px;height:164px;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#10111c;border:3px solid #0d0e18;border-radius:10px;padding:5px;box-sizing:border-box}#popgIn .gvL small{font-size:13px;opacity:.85}#popgIn .gvL>small{display:block;padding:8px}
#popgIn .gvL button{display:flex;flex-direction:column;width:100%;min-height:44px;justify-content:center;text-align:left;background:#23263c;color:#fff;border:2px solid transparent;border-radius:8px;padding:4px 9px;margin:0 0 5px;font:800 15px FHInter,system-ui,sans-serif}#popgIn .gvL button.on{border-color:#ffd23f}
#popgIn .gvF{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}#popgIn .gvF label{font-weight:800;font-size:14px}#popgIn .gvF input{height:42px;font-size:18px;padding:0 10px;box-sizing:border-box;width:100%;border-radius:8px;border:3px solid #0d0e18;background:#10111c;color:#fff;font-weight:800;outline:none;user-select:text;-webkit-user-select:text}#popgIn .gvF input:focus{border-color:#ffd23f}
#popgIn .gvQ{display:flex;gap:10px}#popgIn .gvQ label{display:flex;align-items:center;gap:6px;flex:1}#popgIn .gvQ img{width:32px;height:32px;object-fit:contain}#popgIn .gvB{display:flex;gap:6px}#popgIn .gvB .pxbtn{flex:1;padding:8px 2px;font-size:14px;min-height:40px}`;document.head.appendChild(s);}
window.FH_give=giveView;window.FH_giveOff=()=>setDk('');
window.FH_account={open,gifts,get login(){return A&&A.login;},push};

/* ---------- кнопки: в настройках сверху и на табличке игрока в меню ---------- */
let row=null,tag=null;
function paint(){if(row){row.querySelector('small').textContent=A?'Ты вошёл: '+A.login+' · прогресс сохраняется':'Войди, чтобы не потерять машины и монеты';row.querySelector('button').textContent=A?'Открыть':'Войти';}if(tag)tag.style.display=A?'none':'';}
{const first=$('setName')&&$('setName').closest('.srow');if(first){row=document.createElement('div');row.className='srow acSet';row.style.gridColumn='1/-1';row.innerHTML='<span class="ico ico-name"></span><div class="stx" style="flex:1"><b>Аккаунт</b><small style="display:block!important"></small></div><button class="pxbtn grn2 sbtn" id="accOpen" style="min-width:110px">Войти</button>';first.before(row);row.querySelector('button').onclick=open;}
 const pf=document.querySelector('#menu .prof'),nm=pf&&pf.querySelector('.nm');if(pf){tag=document.createElement('span');tag.id='acTag';tag.textContent='Войти';(pf.querySelector('.lvr')||nm).appendChild(tag);pf.addEventListener('click',open);}
 paint();}
try{if(sessionStorage.getItem('fh_accIn')){sessionStorage.removeItem('fh_accIn');setTimeout(()=>toast('Прогресс из аккаунта загружен ✔'),2500);}}catch(e){}
if(A)setTimeout(pull,1500);
})();
