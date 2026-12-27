/* ===== FALL HEAD — раскладка экранов под телефоны и планшеты =====
 Гараж: большая машина в центре, список своих машин — лентой снизу.
 Магазин: на низких экранах картинка машины крупнее, лишний текст прячется. */
(function(){
const st=document.createElement('style');st.textContent=`
.scr.full{overflow-x:clip!important}
`;document.head.appendChild(st);
// большое превью машины — во весь блок
if(typeof refreshGarage==='function'){const _rg=refreshGarage;refreshGarage=function(){_rg.apply(this,arguments);try{fitStage();}catch(e){}};}
function fitStage(){const cv=document.getElementById('gStageCv');if(!cv)return;requestAnimationFrame(()=>{const r=cv.getBoundingClientRect();if(r.width<10)return;const d=Math.min(2.5,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cv.dataset.hr=1;const t=SEL.gview,p=SEL.gtab||0;try{ // машина ~75% блока — не во весь экран
 const o=document.createElement('canvas');o.width=Math.round(cv.width*0.74);o.height=Math.round(cv.height*0.8);o.dataset.hr=1;drawCarTo(o,t,lookUp(t,p),99,p);const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.drawImage(o,(cv.width-o.width)/2,cv.height-o.height-cv.height*0.04);}catch(e){}});}
window.FH_fitStage=fitStage;
/* ---------- настройки: качество графики и размер кнопок ---------- */
(function(){const row=document.getElementById('openCtrl');if(!row||document.getElementById('setGfx'))return;const r0=row.closest('.srow');
 const seg=(id,items)=>'<div class="fseg" id="'+id+'">'+items.map(([v,l])=>'<button data-v="'+v+'">'+l+'</button>').join('')+'</div>';
 const a=document.createElement('div');a.className='srow';a.innerHTML='<span class="ico ico-pad"></span><div class="stx"><b>Графика</b><small id="gfxT">Авто — подстраивается под телефон</small></div>'+seg('setGfx',[['auto','Авто'],['0','Высокая'],['2','Средняя'],['4','Низкая']]);
 const b=document.createElement('div');b.className='srow';b.innerHTML='<span class="ico ico-pad"></span><div class="stx"><b>Размер меню</b><small>Кнопки, значки и текст на всех экранах</small></div>'+seg('setUi',[['0.88','Меньше'],['1','Обычный'],['1.12','Крупнее']]);
 const d=document.createElement('div');d.className='srow';d.innerHTML='<span class="ico" style="background-image:url(assets/ui/nitro.png)"></span><div class="stx"><b>Экономия батареи</b><small>30 кадров в бою: телефон греется меньше</small></div>'+seg('setBat',[['0','Выкл'],['1','Вкл']]);
 const n=document.createElement('div');n.className='srow';n.innerHTML='<span class="ico" style="background-image:url(assets/ui/nitro.png)"></span><div class="stx"><b>Нитро со стрелки</b><small id="nitT"></small></div>'+seg('setNit',[['up','Вверх'],['tap','Дважды'],['btn','Кнопка']]);
 r0.after(n);n.after(a);a.after(b);a.after(d);
 const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}};
 function sync(){const q=window.FH_quality;document.querySelectorAll('#setGfx button').forEach(x=>x.classList.toggle('on',x.dataset.v===String(q?q.mode:'auto')));
  const t=document.getElementById('gfxT');if(t&&q)t.textContent=(q.mode==='auto'?'Авто, сейчас: '+q.names[q.lvl]:({0:'Максимум чёткости, все эффекты',2:'Чуть мягче, меньше эффектов',4:'Самая плавная, без лишних эффектов'})[q.lvl]||'')+' · '+cv.width+'×'+cv.height;
  document.querySelectorAll('#setBat button').forEach(x=>x.classList.toggle('on',(x.dataset.v==='1')===!!window.FH_batt));
  const nm=window.FH_nitroMode?FH_nitroMode():'up';document.querySelectorAll('#setNit button').forEach(x=>x.classList.toggle('on',x.dataset.v===nm));document.getElementById('nitT').textContent={up:'Держишь стрелку — потяни палец чуть вверх',tap:'Нажми стрелку два раза подряд и держи',btn:'Нитро только своей кнопкой'}[nm];
  const u=ls('fh_ui')||'1';document.querySelectorAll('#setUi button').forEach(x=>x.classList.toggle('on',x.dataset.v===u));}
 document.querySelectorAll('#setBat button').forEach(x=>x.onclick=()=>{SFX.click();window.FH_setBatt&&FH_setBatt(x.dataset.v==='1');sync();});
 document.querySelectorAll('#setNit button').forEach(x=>x.onclick=()=>{SFX.click();FH_nitroMode(x.dataset.v);sync();});
 document.querySelectorAll('#setGfx button').forEach(x=>x.onclick=()=>{SFX.click();window.FH_quality&&FH_quality.set(x.dataset.v);sync();toast('Графика: '+x.textContent+' · '+cv.width+'×'+cv.height);});
 document.querySelectorAll('#setUi button').forEach(x=>x.onclick=()=>{SFX.click();ls('fh_ui',x.dataset.v);window.FH_uiApply&&FH_uiApply();sync();});
 const _os=openSettings;openSettings=function(){_os.apply(this,arguments);sync();};const o2=document.getElementById('openSet2');if(o2)o2.onclick=openSettings;sync();
 const st=document.createElement('style');st.textContent=`.fseg{display:flex;gap:4px;flex:0 0 auto}.fseg button{font:inherit;font-weight:900;font-size:13px;color:#fff;padding:7px 10px;border-radius:8px;border:3px solid #0d0e18;background:#2b2f6a;box-shadow:inset 0 -3px 0 #0006;cursor:pointer}.fseg button.on{background:#ffc83a;color:#1b1d2c}
`;document.head.appendChild(st);})();
addEventListener('resize',()=>{const g=document.getElementById('garage');if(g&&!g.classList.contains('hide'))fitStage();});
})();
/* ---------- любое окно целиком помещается на экран — без прокрутки ---------- */
(function(){
 function fitOne(pop){const p=pop.querySelector(':scope>.popin');if(!p||pop.classList.contains('hide'))return;if(p.classList.contains('w4')){p.style.zoom='';return;} // новые окна сами вписываются (ui4.js)
 
  if(window.FH_popAnim&&FH_popAnim(p)){setTimeout(soon,120);return;} // окно ещё «выпрыгивает» — размеры ненастоящие
  const F=p._fit; // окно уже подогнано при показе: пока содержимое не вылезло за экран — не трогаем, иначе оно «дёргается»
  if(F&&F.w===innerWidth&&F.h===innerHeight&&F.z===p.style.zoom&&(p.offsetHeight*(F.k||1)<=innerHeight-6||(p.scrollHeight===F.sh&&p.scrollWidth===F.sw)))return; // содержимое то же — не перемеряем: замер заново запускал появление окна, и оно моргало раз в секунду
  const calm=document.documentElement.classList;const c0=calm.contains('calm');calm.add('calm'); // меряем без анимаций: качающиеся картинки дают каждый раз другой размер
  try{p.style.minHeight=p.style.width='';p.style.zoom='';const mh=p.style.maxHeight,ov=p.style.overflow;p.style.maxHeight='none';p.style.overflow='visible';
  const r=p.getBoundingClientRect();const S=window.FH_SAFE||{l:0,r:0,t:0,b:0};const avH=innerHeight-S.t-S.b-10,avW=innerWidth-S.l-S.r-10;
  // содержимое может вылезать за саму плашку (сетка шире окна) — учитываем и это
  const k=r.width/Math.max(1,p.offsetWidth),cw=Math.max(r.width,p.scrollWidth*k),ch=Math.max(r.height,p.scrollHeight*k);
  const want=(window.UK<0.8?1.25:1)*(window.FH_uiM||1); // на телефоне небольшие окна — крупнее, пока помещаются
  let f=Math.min(want,avH/Math.max(1,ch),avW/Math.max(1,cw));
  p.style.maxHeight=mh;p.style.overflow=ov;
  if(f<0.999||f>1.001){p.style.zoom=f.toFixed(3);p.style.maxHeight='none';p.style.overflow='visible';}
  // место закрепляем: поздний текст («подключаемся…») и счётчики меняются внутри, само окно не растёт и не прыгает
  {const w=p.offsetWidth,h=p.offsetHeight,cs=getComputedStyle(p),bx=cs.boxSizing==='border-box'?[0,0]:[w-parseFloat(cs.width),h-parseFloat(cs.height)];p.style.width=Math.ceil(w-bx[0])+'px';p.style.minHeight=Math.ceil(h-bx[1])+'px';
   const r2=p.getBoundingClientRect();p._fit={w:innerWidth,h:innerHeight,z:p.style.zoom,k:r2.height/Math.max(1,p.offsetHeight),sh:p.scrollHeight,sw:p.scrollWidth};}
  }finally{if(!c0)calm.remove('calm');if(F&&p.getAnimations)try{p.getAnimations({subtree:true}).forEach(x=>{const t=x.effect&&x.effect.getComputedTiming();if(t&&t.iterations!==Infinity)x.finish();});}catch(e){}}}
 window.FH_unfit=p=>{p._fit=null;p.style.minHeight=p.style.width='';};
 function fitAll(){document.querySelectorAll('.pop').forEach(fitOne);}
 let q=0;function soon(){if(q)return;q=requestAnimationFrame(()=>{q=0;fitAll();});}
 window.FH_fitPops=soon;window.FH_fitPopsNow=fitAll;
 new MutationObserver(soon).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 addEventListener('resize',soon);document.addEventListener('load',e=>{if(e.target&&e.target.tagName==='IMG')soon();},true);
})();
