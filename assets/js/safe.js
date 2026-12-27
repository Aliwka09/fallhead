/* ===== FALL HEAD — страховка от «чёрной карты» и пропавших водителей =====
 iPhone при нехватке памяти может стереть содержимое ВСЕХ заготовленных картинок-холстов (перезапускает свою графику) —
 тогда фон чёрный, голов нет, хотя машины видны. Здесь: 1) проверяем, что склейка не пустая, 2) держим холст-маячок и
 замечаем пропажу, 3) выбрасываем все заготовки — они сразу собираются заново, 4) в бою не держим в памяти лишнее. */
(function(){
const one=document.createElement('canvas');one.width=one.height=4;const ox=one.getContext('2d',{willReadFrequently:true});
/* пустой ли холст: сжимаем в 4×4 точки и смотрим */
window.FH_blank=function(o){if(!o||!o.width)return true;try{ox.clearRect(0,0,4,4);ox.drawImage(o,0,0,4,4);const d=ox.getImageData(0,0,4,4).data;for(let i=0;i<64;i+=4)if(d[i+3]>8&&d[i]+d[i+1]+d[i+2]>24)return false;return true;}catch(e){return false;}};
const B=document.createElement('canvas');B.width=B.height=300;const lit=()=>{const x=B.getContext('2d');x.fillStyle='#40ff80';x.fillRect(0,0,300,300);};lit();
let n=0,at=0;
function drop(why){n++;at=performance.now();window.FH_lost=n;const e=o=>{if(o&&o.width&&o.getContext)o.width=o.height=0;};
 try{bgFree();}catch(x){}try{[...HATC.keys()].forEach(k=>hatDrop(k));}catch(x){}
 for(const M of [FADES,SEAMS,GLOWS])for(const k in M){e(M[k]);delete M[k];}for(const k in BGP){e(BGP[k].cv);delete BGP[k];}for(const k in THUMBS)delete THUMBS[k];
 e(ARC.cv);ARC.cv=null;ARC.arena=null;(window.FH_drops||[]).forEach(f=>{try{f(why);}catch(x){}});
 if(G&&G.cars)G.cars.forEach(c=>{c.dOCv=-1;});if(G&&G.arena&&G.arena.crowd)try{G.arena.crowd=buildCrowd(G.A);}catch(x){}
 lit();try{if(G&&G.demo){drawAvatar();['logo','logo2'].forEach(i=>{const q=document.getElementById(i);if(q)makeLogo(q);});}}catch(x){}}
window.FH_dropAll=drop;
function check(){if(document.hidden)return;if(FH_blank(B)){drop('потеря');try{if(window.FH_sndFix)FH_sndFix();}catch(e){}}}
window.FH_canCheck=check;
/* шторка iPhone, звонок, сворачивание: Safari иногда не дорисовывает окна (чёрные цифры, пустые плитки) — заставляем нарисовать их заново */
let rp=0;function repaint(){clearTimeout(rp);rp=setTimeout(()=>{document.querySelectorAll('#popg,#menu,#garage,#shop,#maps,#over,#pause,#settings,#modes').forEach(e=>{if(e.classList.contains('hide'))return;const v=e.style.willChange;e.style.willChange='transform';void e.offsetHeight;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.willChange=v;}));});},180);}
window.FH_repaint=repaint;['focus','pageshow','resize'].forEach(k=>addEventListener(k,repaint));document.addEventListener('visibilitychange',()=>{if(!document.hidden)repaint();});
/* проверяем на границах: начало раунда, меню, возвращение во вкладку — и изредка между ними */
let st='',dm=null,last=0;setInterval(()=>{if(!G)return;const s=G.state,d=!!G.demo,t=performance.now();if(((s!==st||d!==dm)&&!(s==='play'&&!d))||(s!=='play'&&t-last>5000)||t-last>40000){/* проверка заставляет видеочип всё бросить и отчитаться — посреди боя это заминка, делаем её между раундами */if(dm!==null&&d!==dm)trim(d);st=s;dm=d;last=t;check();}},700);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(check,300);});
for(const c of [cv,B])c.addEventListener&&c.addEventListener('contextrestored',()=>{setTimeout(()=>drop('контекст'),50);});
/* вошли в бой — картинки меню не нужны, вышли в меню — не нужна боевая карта */
function trim(menu){for(const k in FADES){FADES[k].width=0;delete FADES[k];}for(const k in SEAMS){SEAMS[k].width=0;delete SEAMS[k];}for(const k in BGP){BGP[k].cv.width=0;delete BGP[k];}
 if(!menu){if(window.FH_menuDrop)FH_menuDrop();if(G.A&&G.A.cap){bgFree();if(ARC.cv){ARC.cv.width=0;ARC.cv=null;ARC.arena=null;}}}}
/* удвоенный фон старых карт съедал 27 МБ — на телефоне не держим */
if(Math.min(screen.width,screen.height)<500)window.bgHiOff=true;
/* ВОЗВРАТ В ИГРУ. Настройки iPhone открываются вертикально: пока игра спит, экран поворачивается, а сообщение о новом размере Safari иногда теряет.
   Тогда картинка остаётся вытянутой, а кнопки нажимаются мимо. Сверяем размер сами: сразу после возвращения и дальше дважды в секунду */
function heal(){if(document.hidden)return;const w=innerWidth,h=innerHeight,ae=document.activeElement,typing=ae&&/INPUT|TEXTAREA/.test(ae.tagName);
 if(w>50&&h>50&&(CW!==w||CH!==h)&&!typing){dispatchEvent(new Event('resize'));}
 if(!typing&&(window.scrollX||window.scrollY))window.scrollTo(0,0); // после поворота страница бывает сдвинута — нажатия уходят мимо кнопок
 {const r=document.getElementById('fhRot');if(r)r.style.display=w>h?'none':'';} // телефон уже горизонтально — «Поверни телефон» не держим
 if(!window.FH_spin&&!document.getElementById('spinC'))for(const id of ['menu','popg','c']){const e=document.getElementById(id);if(e&&e.style.visibility==='hidden')e.style.visibility='';}}
/* Safari после возврата иногда больше не зовёт кадры — картинка замирает; запускаем заново (старый заказ отменяем, чтобы не шло два хода) */
let hid=performance.now();document.addEventListener('visibilitychange',()=>{hid=performance.now();});
function awake(){const n=performance.now();if(document.hidden||!window.FH_raf||!__rawL||n-__rawL<2500||n-hid<2500)return;cancelAnimationFrame(FH_raf);window.FH_raf=requestAnimationFrame(frame);}
window.FH_heal=heal;setInterval(()=>{heal();awake();},500);const back=()=>{[60,250,600,1200].forEach(t=>setTimeout(()=>{heal();window.FH_uiSafe&&FH_uiSafe();},t));};
addEventListener('pageshow',back);addEventListener('orientationchange',back);document.addEventListener('visibilitychange',()=>{if(!document.hidden)back();});
})();
