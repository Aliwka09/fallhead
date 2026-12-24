/* ===== FALL HEAD — раскладка экранов под телефоны и планшеты =====
 Гараж: большая машина в центре, список своих машин — лентой снизу.
 Магазин: на низких экранах картинка машины крупнее, лишний текст прячется. */
(function(){
const st=document.createElement('style');st.textContent=`
#garage:not(.hide){display:flex!important;flex-direction:column!important;overflow:hidden!important}
#garage>.topbar{order:0;flex:0 0 auto;position:relative}
#garage .gback{padding:8px 18px;font-size:18px;white-space:nowrap;flex:0 0 auto}html.short #garage .gback{padding:5px 14px;font-size:16px}
.scr.full{overflow-x:clip!important}#garage:not(.hide){overflow:clip!important}
#garage>.gpanel{order:2;flex:1 1 0!important;min-height:0!important;margin:0 auto!important;padding:2px 12px 2px!important;max-width:1500px!important;grid-template-rows:minmax(0,1fr)!important;height:auto!important}
#garage>.hint{display:none!important}
#garage>div:has(>#peds){order:3;flex:0 0 auto}
#garage .peds{padding:4px 64px 6px!important;justify-content:safe center}
#garage .ped{width:150px!important}
#garage .ped .pl{display:none!important}
#garage .ped .nmb{font-size:12px!important}
#garage .ped .lv{font-size:11px!important;margin-top:0!important}
#gAct{display:flex!important;flex-direction:column!important;justify-content:flex-end!important;gap:2px}
#gAct>#gStage{flex:1 1 0!important;min-height:80px!important}
#gAct .gdesc{font-size:11px;line-height:1.2}
#gInfo .gdesc{font-size:12px}
html.short #gAct .gdesc{display:none}
html.short #gAct>div[style*="font-size:26px"]{display:none}
html.short #gAct .gbh{font-size:13px!important;padding:3px 24px 9px!important}
html.short #garage .ped{width:124px!important}
html.short #garage .peds{padding-top:2px!important;padding-bottom:2px!important}
html.short #gAct #gUp,html.short #gAct #gBuy{padding:6px 14px!important;font-size:16px!important}
html.short #garage .topbar{padding:4px 12px!important}
/* магазин */
html.short #shop .topbar{padding:4px 12px!important}
html.short .scard .ds{display:none}
html.short .scard canvas{min-height:56%!important}
html.short .scard .pxbtn{padding:3px 6px!important}
html.short .scard .nm{font-size:15px!important}
html.short .cats{gap:6px!important}
#popgIn:has(.qlist2){width:min(1180px,calc(96*var(--vw)))!important}#popgIn .qlist2{display:grid!important;grid-template-columns:1fr 1fr;gap:6px 10px!important}
html.short .qrow{padding-top:0!important;padding-bottom:0!important;min-height:0!important}html.short .qrow .qi .uii{width:32px;height:32px}html.short .qrow .pxbtn{padding:4px 8px!important}html.short .qrow .qb{margin-top:2px}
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
 const b=document.createElement('div');b.className='srow';b.innerHTML='<span class="ico ico-pad"></span><div class="stx"><b>Размер меню</b><small>Если кнопки мелкие или не влезают</small></div>'+seg('setUi',[['0.88','Меньше'],['1','Обычный'],['1.12','Крупнее']]);
 r0.after(a);a.after(b);
 const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}};
 function sync(){const q=window.FH_quality;document.querySelectorAll('#setGfx button').forEach(x=>x.classList.toggle('on',x.dataset.v===String(q?q.mode:'auto')));
  const t=document.getElementById('gfxT');if(t&&q)t.textContent=(q.mode==='auto'?'Авто, сейчас: '+q.names[q.lvl]:({0:'Максимум чёткости, все эффекты',2:'Чуть мягче, меньше эффектов',4:'Самая плавная, без лишних эффектов'})[q.lvl]||'')+' · '+cv.width+'×'+cv.height;
  const u=ls('fh_ui')||'1';document.querySelectorAll('#setUi button').forEach(x=>x.classList.toggle('on',x.dataset.v===u));}
 document.querySelectorAll('#setGfx button').forEach(x=>x.onclick=()=>{SFX.click();window.FH_quality&&FH_quality.set(x.dataset.v);sync();toast('Графика: '+x.textContent+' · '+cv.width+'×'+cv.height);});
 document.querySelectorAll('#setUi button').forEach(x=>x.onclick=()=>{SFX.click();ls('fh_ui',x.dataset.v);window.FH_uiApply&&FH_uiApply();sync();});
 const _os=openSettings;openSettings=function(){_os.apply(this,arguments);sync();};const o2=document.getElementById('openSet2');if(o2)o2.onclick=openSettings;sync();
 const st=document.createElement('style');st.textContent=`.fseg{display:flex;gap:4px;flex:0 0 auto}.fseg button{font:inherit;font-weight:900;font-size:13px;color:#fff;padding:7px 10px;border-radius:8px;border:3px solid #0d0e18;background:#2b2f6a;box-shadow:inset 0 -3px 0 #0006;cursor:pointer}.fseg button.on{background:#ffc83a;color:#1b1d2c}
#settings .popin.setx{width:min(1040px,calc(96*var(--vw)))!important;max-height:calc(100*var(--vh) - 12px);overflow-y:auto;display:grid!important;grid-template-columns:1fr 1fr;column-gap:12px;align-content:start}
#settings .setx>.ribbon{grid-column:1/-1;justify-self:center}#settings .setx>.sdone{grid-column:1/-1;justify-self:center}
#settings .setx .srow{min-width:0}#settings .popin.setx{grid-auto-flow:row dense}#settings .setx .srow:has(.fseg){grid-column:1/-1}#settings .setx .srow:has(.fseg) .fseg{flex:0 1 auto}html.short #mpWifi small{display:none}
html.short #settings .setx .srow{margin:4px 0!important;padding:2px 10px!important}html.short #settings .setx .srow small{display:none}html.short #settings .setx{padding-top:8px!important;padding-bottom:10px!important}html.short #settings .setx .sdone{margin-top:4px!important;padding-top:6px!important;padding-bottom:6px!important}#settings .setx .fseg button{padding:6px 7px;font-size:12px}`;document.head.appendChild(st);})();
addEventListener('resize',()=>{const g=document.getElementById('garage');if(g&&!g.classList.contains('hide'))fitStage();});
})();
/* ---------- любое окно целиком помещается на экран — без прокрутки ---------- */
(function(){
 function fitOne(pop){const p=pop.querySelector(':scope>.popin');if(!p||pop.classList.contains('hide'))return;
  if(window.FH_popAnim&&FH_popAnim(p)){setTimeout(soon,120);return;} // окно ещё «выпрыгивает» — размеры ненастоящие
  p.style.zoom='';const mh=p.style.maxHeight,ov=p.style.overflow;p.style.maxHeight='none';p.style.overflow='visible';
  const r=p.getBoundingClientRect();const S=window.FH_SAFE||{l:0,r:0,t:0,b:0};const avH=innerHeight-S.t-S.b-10,avW=innerWidth-S.l-S.r-10;
  // содержимое может вылезать за саму плашку (сетка шире окна) — учитываем и это
  const k=r.width/Math.max(1,p.offsetWidth),cw=Math.max(r.width,p.scrollWidth*k),ch=Math.max(r.height,p.scrollHeight*k);
  let f=Math.min(1,avH/Math.max(1,ch),avW/Math.max(1,cw));
  p.style.maxHeight=mh;p.style.overflow=ov;
  if(f<0.999){p.style.zoom=f.toFixed(3);p.style.maxHeight='none';p.style.overflow='visible';}}
 function fitAll(){document.querySelectorAll('.pop').forEach(fitOne);}
 let q=0;function soon(){if(q)return;q=requestAnimationFrame(()=>{q=0;fitAll();setTimeout(fitAll,120);setTimeout(fitAll,450);});}
 window.FH_fitPops=soon;window.FH_fitPopsNow=fitAll;
 new MutationObserver(soon).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 addEventListener('resize',soon);document.addEventListener('load',e=>{if(e.target&&e.target.tagName==='IMG')soon();},true);
})();
