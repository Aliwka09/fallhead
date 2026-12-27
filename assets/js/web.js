/* ===== FALL HEAD — веб-версия (сайт): приглашение по ссылке, iPhone, быстрая загрузка =====
 В APK этот файл почти ничего не делает: работает только когда игра открыта как сайт. */
(function(){
const IS_WEB=/^https?:$/.test(location.protocol)&&!/appassets\.androidplatform\.net/.test(location.host)&&!window.AndroidBridge;
window.FH_WEB=IS_WEB;
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

/* ---- ссылка-приглашение ---- */
const SITE='https://fallhead.abumukenoff.workers.dev/';
function inviteUrl(code){return (IS_WEB?location.origin+location.pathname:SITE)+'?join='+code;}
/* сразу в WhatsApp: общее окно «Поделиться» на iPhone долго собирает превью и подвисает, а прямая ссылка открывает чат мгновенно */
window.FH_wa=function(code){SFX.click();location.href='whatsapp://send?text='+encodeURIComponent('Го в FALL HEAD! Заходи в мою игру, код '+code+': '+inviteUrl(code));};
window.FH_invite=async function(code){SFX.click();const url=inviteUrl(code),text='Го в FALL HEAD! Заходи в мою игру, код '+code+':';
 try{if(navigator.share){await navigator.share({title:'FALL HEAD',text,url});return;}}catch(e){if(e&&e.name==='AbortError')return;}
 try{await navigator.clipboard.writeText(text+' '+url);toast('Ссылка скопирована — отправь другу 📋');}
 catch(e){prompt('Скопируй ссылку и отправь другу:',url);}};
// кнопка «Пригласить друга» в окне хозяина
if(typeof wifiHost==='function'){const _wh=wifiHost;wifiHost=async function(){const r=_wh.apply(this,arguments);try{addInvite();}catch(e){}return r;};
 $('wHost')&&($('wHost').onclick=wifiHost);}
function addInvite(){const box=$('wCode');if(!box||$('wInv'))return;const w=document.createElement('div');w.style.cssText='display:flex;gap:10px;justify-content:center;margin:2px auto 6px';const mk=(id,c,t,f)=>{const b=document.createElement('button');b.id=id;b.className='pxbtn '+c;b.style.cssText='padding:9px 20px;font-size:18px;min-height:46px';b.textContent=t;b.onclick=f;w.appendChild(b);};
 mk('wInv','grn2','WhatsApp',()=>FH_wa(NET.code));mk('wInv2','blu2','Другое…',()=>FH_invite(NET.code));box.after(w);
 if(IS_WEB){const l=$('wLan');if(l)l.remove();const h=[...document.querySelectorAll('#popgIn .wsub.small')].pop();if(h)h.innerHTML='Отправь другу ссылку — он откроет её и сразу попадёт к тебе. Или скажи ему код <b>'+NET.code+'</b>.';}}
// openWifi пересоздаёт кнопки — привязываем заново
if(typeof openWifi==='function'){const _ow=openWifi;openWifi=function(){_ow.apply(this,arguments);const h=$('wHost');if(h)h.onclick=wifiHost;};}

/* ---- переезд: старый адрес предлагает перейти на новый вместе с прогрессом ---- */
function moveUrl(){const b=new TextEncoder().encode(JSON.stringify(SAVE));let t='';b.forEach(x=>t+=String.fromCharCode(x));return SITE+'#mv='+btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
window.FH_moveUrl=moveUrl;
{const ready=f=>{const b=document.getElementById('boot');if(b&&b.parentNode)setTimeout(()=>ready(f),400);else setTimeout(f,900);};
 if(location.hostname==='aliwka09.github.io'&&!/[?&](join|relay)=/.test(location.search))ready(()=>{if($('menu').classList.contains('hide')||document.querySelector('.pop:not(.hide)'))return;
  popg('<div class="ribbon">ИГРА ПЕРЕЕХАЛА</div><div class="wsub">Теперь у FALL HEAD свой сервер и новый адрес.<br>Твои монеты, машины и уровень переедут вместе с тобой.</div><div class="opt" style="gap:12px;margin-top:10px"><button class="pxbtn grn2" id="mvGo" style="padding:12px 24px;font-size:19px">Перейти с прогрессом</button><button class="pxbtn navy" id="mvNo" style="padding:12px 18px;font-size:16px">Позже</button></div>');
  $('mvGo').onclick=()=>{try{save();}catch(e){}location.href=moveUrl();};$('mvNo').onclick=()=>closePop();});
 if(window.FH_MOVED)ready(()=>toast('Прогресс перенесён ✔ Добавь новую ссылку в закладки'));}

/* ---- вход по ссылке ?join=1234 ---- */
const J=(new URLSearchParams(location.search).get('join')||'').replace(/\D/g,'');
if(J.length===4){const go=()=>{const boot=document.getElementById('boot');if(boot&&boot.parentNode){setTimeout(go,400);return;}
  try{history.replaceState(null,'',location.pathname);}catch(e){}
  try{SAVE.tut=SAVE.tut||9;}catch(e){}
  openWifi();setTimeout(()=>{try{$('wJoin').click();setTimeout(()=>{const i=$('wCodeIn');if(i){i.value=J;}joinCode(J,{wait:60});},300);}catch(e){}},250);};
 setTimeout(go,600);}

/* хозяин комнаты обновился до новой версии — сразу открываем комнату с тем же кодом */
{let c='';try{c=sessionStorage.getItem('fh_host')||'';sessionStorage.removeItem('fh_host');}catch(e){}
 if(/^\d{4}$/.test(c)&&J.length!==4){const go=()=>{const b=document.getElementById('boot');if(b&&b.parentNode){setTimeout(go,300);return;}if($('menu').classList.contains('hide')||(window.NET&&NET.role))return;openWifi();window.FH_preCode=c;$('wHost').click();toast('Игра обновлена ✔ Ждём друга');};setTimeout(go,500);}}

/* ---- iPhone / сайт на весь экран ---- */
if(IS_WEB){
 const st=document.createElement('style');st.textContent=`
#fhRot{position:fixed;inset:0;z-index:99999;background:#14141f;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:#fff;font:900 22px FHInter,system-ui,sans-serif;text-align:center;padding:20px}
#fhRot .ph{width:54px;height:92px;border:5px solid #ffd23f;border-radius:12px;animation:fhRot 1.6s ease-in-out infinite}
@keyframes fhRot{0%,20%{transform:rotate(0)}50%,80%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}
@media (orientation:portrait) and (max-width:900px){#fhRot{display:flex}}
#fhAdd{position:fixed;left:50%;top:6px;pointer-events:auto;transform:translateX(-50%);z-index:9000;background:#1b1d2cee;border:3px solid #ffd23f;border-radius:12px;padding:4px 8px;font:700 11.5px/1.3 FHInter,system-ui,sans-serif;color:#fff;width:max-content;max-width:46vw;text-align:center}
#fhAdd b{color:#ffd23f}#fhAdd button{margin-left:8px;background:#ffd23f;border:0;border-radius:8px;font-weight:900;padding:4px 10px}`;
 document.head.appendChild(st);
 const rot=document.createElement('div');rot.id='fhRot';rot.innerHTML='<div class="ph"></div>Поверни телефон горизонтально';document.body.appendChild(rot);
 // iPhone: подсказка «добавь на экран Домой» — тогда игра открывается на весь экран, как приложение
 if(IOS&&!STANDALONE){let seen=0;try{seen=+localStorage.getItem('fh_a2hs')||0;}catch(e){}
  if(seen<3){setTimeout(()=>{const mn=document.getElementById('menu');if(!mn||mn.classList.contains('hide')||document.querySelector('.pop:not(.hide)'))return;const d=document.createElement('div');d.id='fhAdd';d.innerHTML='Для игры на весь экран: <b>Поделиться ⬆︎</b> → <b>На экран «Домой»</b><button>OK</button>';document.body.appendChild(d);d.querySelector('button').onclick=()=>d.remove();setTimeout(()=>d.remove(),12000);const iv=setInterval(()=>{if(!d.isConnected||mn.classList.contains('hide')||document.querySelector('.pop:not(.hide)')){d.remove();clearInterval(iv);}},200);try{localStorage.setItem('fh_a2hs',seen+1);}catch(e){}},9000);}}
 // звук в Safari включается только после касания — будим его при первом касании
 const wake=()=>{try{audio();}catch(e){}removeEventListener('touchend',wake,true);removeEventListener('click',wake,true);};
 addEventListener('touchend',wake,true);addEventListener('click',wake,true);
 // запрет масштабирования двойным тапом / щипком в Safari
 document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
 let lastT=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastT<300&&e.target&&e.target.closest&&!e.target.closest('button,input,label,a,select,.pxbtn,canvas'))e.preventDefault();lastT=n;},{passive:false});
 // офлайн-кэш: второй запуск — мгновенно, без повторной загрузки 20+ МБ
 // вкладка могла пролежать открытой неделю: вернулись в меню — проверяем, нет ли новой версии
 let upAt=Date.now();document.addEventListener('visibilitychange',async()=>{if(document.hidden||Date.now()-upAt<600000||!window.FH_V)return;upAt=Date.now();const free=()=>!(window.NET&&NET.role)&&!$('menu').classList.contains('hide')&&!document.querySelector('.pop:not(.hide)');if(!free())return;
  try{const h=await(await fetch(location.pathname,{cache:'no-store'})).text(),m=/net\.js\?v=(\d+)/.exec(h);if(m&&m[1]>FH_V&&free()){save();location.reload();}}catch(e){}});
 if('serviceWorker' in navigator)addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});
}
})();

/* ---- нажатия в меню не теряются ----
 Safari иногда не присылает «клик» после касания (кнопка вжимается, а окно не открывается), например когда под пальцем
 обновились цифры или осталось «потерянное» касание после боя. Тогда нажимаем сами. */
(function(){if(!('ontouchstart' in window))return;let G0=null;const pick=t=>t&&t.closest&&t.closest('button,.pxbtn,.tab,.ped,label.tog,.mcard,.wcard,.prof');
 // всё, что листается вокруг кнопки: если список сдвинулся, это было листание, а не нажатие
 const scr=e=>{const a=[];for(let p=e;p&&p!==document.body;p=p.parentElement)if(p.scrollHeight>p.clientHeight+2||p.scrollWidth>p.clientWidth+2)a.push([p,p.scrollLeft,p.scrollTop]);return a;};
 /* каждый палец считаем отдельно. Раньше помнили только один: если iPhone «терял» отпускание (шторка, жест домой, вход в энергосбережение),
    для него на экране навсегда оставался лишний палец — сам он клики уже не присылал, и наша подстраховка тоже отключалась. Все кнопки были мёртвые */
 const M=new Map(),L=[];let lastScroll=0;document.addEventListener('scroll',()=>{lastScroll=performance.now();},{capture:true,passive:true});
 const on={capture:true,passive:true};
 document.addEventListener('touchstart',e=>{G0=null;const n=performance.now(),live=new Set([...e.touches].map(t=>t.identifier));for(const k of [...M.keys()])if(!live.has(k))M.delete(k);
  for(const t of e.changedTouches){const b=pick(t.target);M.set(t.identifier,{b,x:t.clientX,y:t.clientY,at:n,ok:false,moved:n-lastScroll<350,sc:b?scr(b):[]});}
  const fresh=[...M.values()].filter(s=>n-s.at<700);if(fresh.length>1)fresh.forEach(s=>s.moved=true);},on); // два пальца почти разом — это щипок, а не нажатие
 document.addEventListener('touchmove',e=>{for(const t of e.changedTouches){const s=M.get(t.identifier);if(s&&Math.hypot(t.clientX-s.x,t.clientY-s.y)>10)s.moved=true;}},on);
 document.addEventListener('touchcancel',e=>{for(const t of e.changedTouches)M.delete(t.identifier);},on);
 // мы уже нажали сами — опоздавший настоящий клик в той же точке глотаем, даже если под пальцем уже другое окно
 document.addEventListener('click',e=>{if(e.isTrusted&&G0&&performance.now()-G0.t<900&&Math.hypot(e.clientX-G0.x,e.clientY-G0.y)<26){e.stopImmediatePropagation();e.preventDefault();G0=null;return;}const b=pick(e.target);if(b)for(const s of [...M.values(),...L])if(s.b===b)s.ok=true;},true);
 document.addEventListener('touchend',e=>{for(const t of e.changedTouches){const s=M.get(t.identifier);M.delete(t.identifier);if(!s||!s.b||s.moved||performance.now()-s.at>700||Math.hypot(t.clientX-s.x,t.clientY-s.y)>10)continue;
  L.push(s);setTimeout(()=>{L.splice(L.indexOf(s),1);if(s.ok||!s.b.isConnected||s.b.disabled||s.sc.some(([p,l,q])=>Math.abs(p.scrollLeft-l)>2||Math.abs(p.scrollTop-q)>2))return;const r=s.b.getBoundingClientRect();if(r.width<2)return;const el=document.elementFromPoint(s.x,s.y);if(!el||!(el===s.b||s.b.contains(el)))return;s.ok=true;G0={x:s.x,y:s.y,t:performance.now()};s.b.click();},180);}},on);
})();
