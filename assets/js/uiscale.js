/* ===== FALL HEAD — подгонка интерфейса под любой экран =====
 Меню нарисовано под большой экран. На телефоне/планшете весь интерфейс уменьшается целиком
 (как картинка), поэтому ничего не сплющивается и не вылезает за край.
 vw/vh в стилях пересчитываются, чтобы оставаться долями НАСТОЯЩЕГО экрана. */
(function(){
 const root=document.documentElement;
 // безопасная зона: вырез камеры / закруглённые углы / полоска «домой» (iPhone, Android)
 const SAFE={l:0,r:0,t:0,b:0};window.FH_SAFE=SAFE;let probe=null;
 function readSafe(){try{if(!probe){probe=document.createElement('div');probe.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';(document.body||root).appendChild(probe);}
  const cs=getComputedStyle(probe);SAFE.t=parseFloat(cs.paddingTop)||0;SAFE.r=parseFloat(cs.paddingRight)||0;SAFE.b=parseFloat(cs.paddingBottom)||0;SAFE.l=parseFloat(cs.paddingLeft)||0;
  // в горизонтали снизу у iPhone полоска «домой» ~21px — по бокам вырез ~47px; сверху ничего не нужно
  }catch(e){}}
 function calcK(){
  readSafe();
  const w=(innerWidth||800)-SAFE.l-SAFE.r,h=(innerHeight||400)-SAFE.t-SAFE.b;
  // маленький экран (телефон) — опорная высота меньше, чтобы кнопки были крупнее под палец
  const refH=h<480?600:h<700?680:720, refW=h<480?1120:1200; // чуть мельче — всё влезает на любой экран
  let k=Math.min(1,h/refH,w/refW);
  // «Размер меню» из настроек меняет не этот масштаб, а единицу --u (см. apply): раскладки сами перестраиваются под неё
  return Math.max(0.4,Math.min(1.25,k));
 }
 function SAVE_UI(){try{const s=JSON.parse(localStorage.getItem('fh_ui')||'null');return s;}catch(e){return null;}}
 /* --u: «пиксель интерфейса». На телефоне 1u ≈ 1 настоящий CSS-пиксель (кнопка 44u = 44 точки под палец, текст 13u = 13 точек),
 на больших экранах растёт. Размер меню: Меньше / Обычный / Крупнее — множитель M. --r: ровно один настоящий пиксель. */
 const MUL={'0.88':0.86,'1':1,'1.12':1.2};
 function apply(){const k=calcK();const aw=innerWidth-SAFE.l-SAFE.r,ah=innerHeight-SAFE.t-SAFE.b;window.UK=k;
  const M=window.FH_uiM=MUL[String(SAVE_UI()||1)]||1,u=Math.max(1,Math.min(ah/340,aw/750,1.55))*M,cl=root.classList;window.FH_u=u;
  root.style.setProperty('--u',(u/k)+'px');root.style.setProperty('--r',(1/k)+'px');cl.toggle('narrow',aw/u<720);cl.toggle('nar3',aw/u<690);cl.toggle('tight',ah/u<318);cl.toggle('roomy',ah/u>420);cl.toggle('phone',ah<480);cl.toggle('uibig',M>1);cl.toggle('uismall',M<1);window.UIW=aw/k;window.UIH=ah/k;
  root.style.setProperty('--uk',k);root.style.setProperty('--sw',aw+'px');root.style.setProperty('--sh',ah+'px');root.style.setProperty('--sl',SAFE.l+'px');root.style.setProperty('--st',SAFE.t+'px');root.style.setProperty('--sr',SAFE.r+'px');root.style.setProperty('--sb',SAFE.b+'px');root.style.setProperty('--fullw',innerWidth+'px');root.style.setProperty('--fullh',innerHeight+'px'); /* реальная видимая высота (Safari: без панелей браузера) */root.classList.toggle('short',ah/k<700);root.style.setProperty('--vw',(aw/k/100)+'px');root.style.setProperty('--vh',(ah/k/100)+'px');}
 apply();document.addEventListener('DOMContentLoaded',apply);addEventListener('resize',apply);addEventListener('orientationchange',()=>setTimeout(()=>{apply();try{resize();}catch(e){}},350));
 if(window.visualViewport)visualViewport.addEventListener('resize',apply);
 window.FH_uiApply=apply;window.FH_uiSafe=()=>{const k=[SAFE.l,SAFE.r,SAFE.t,SAFE.b].join();readSafe();if([SAFE.l,SAFE.r,SAFE.t,SAFE.b].join()!==k)apply();};
 // зум на все экраны меню
 const st=document.createElement('style');st.id='uiscale';
 st.textContent='@font-face{font-family:FHInter;font-weight:400;font-display:block;src:url(assets/fonts/inter-Regular.woff) format("woff")}@font-face{font-family:FHInter;font-weight:500 600;font-display:block;src:url(assets/fonts/inter-SemiBold.woff) format("woff")}@font-face{font-family:FHInter;font-weight:700;font-display:block;src:url(assets/fonts/inter-Bold.woff) format("woff")}@font-face{font-family:FHInter;font-weight:800;font-display:block;src:url(assets/fonts/inter-ExtraBold.woff) format("woff")}@font-face{font-family:FHInter;font-weight:900;font-display:block;src:url(assets/fonts/inter-Black.woff) format("woff")}*{font-family:FHInter,system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif!important;-webkit-text-size-adjust:none;text-size-adjust:none}html{-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important}.scr,.pop,.ov,#boot{inset:0 auto auto 0!important;box-sizing:border-box!important;width:calc(var(--fullw,100vw) / var(--uk,1))!important;height:calc(var(--fullh,100vh) / var(--uk,1))!important;transform:scale(var(--uk,1));transform-origin:0 0;border:0 solid transparent!important;border-width:calc(var(--st,0px) / var(--uk,1)) calc(var(--sr,0px) / var(--uk,1)) calc(var(--sb,0px) / var(--uk,1)) calc(var(--sl,0px) / var(--uk,1))!important;background-origin:border-box!important;background-clip:border-box!important}.pop,#over,#pause,#garage,#shop{overflow:visible!important}.scr.full::after,#boot::before{inset:-80px!important}#over .rays{width:3200px!important;height:3200px!important;margin:-1600px 0 0 -1600px!important}.scr.full::before,.pop::before{inset:-120px -80px -80px -120px!important}#ctrlbar,.toast{zoom:var(--uk,1)}html.short #ctrlbar{zoom:calc(var(--uk,1)*1.5);flex-wrap:nowrap;white-space:nowrap;padding:6px 8px;width:max-content;max-width:none;gap:4px}html.short #ctrlbar .hint{display:none}html.short #ctrlbar .btn,html.short #ctrlbar .seg button{padding:14px 9px;font-size:13px}#c{width:var(--fullw,100vw)!important;height:var(--fullh,100vh)!important}html,body{height:var(--fullh,100%);overflow:hidden;background:#0d0e18}';
 document.head.appendChild(st);
 try{['400','700','800','900'].forEach(w=>document.fonts.load(w+' 20px FHInter'));}catch(e){}
 // vw/vh → доли реального экрана
 const RX=/(\d*\.?\d+)v([wh])\b/g;
 const conv=s=>s.replace(RX,(m,n,a)=>'calc('+n+'*var(--v'+a+'))');
 function fixStyle(el){if(el.id==='uiscale')return;const t=el.textContent;if(/\dv[wh]\b/.test(t))el.textContent=conv(t);}
 function fixInline(el){const s=el.getAttribute&&el.getAttribute('style');if(s&&/\dv[wh]\b/.test(s))el.setAttribute('style',conv(s));}
 function sweep(n){if(n.nodeType!==1)return;if(n.tagName==='STYLE'){fixStyle(n);return;}fixInline(n);if(n.querySelectorAll)n.querySelectorAll('[style]').forEach(fixInline);}
 document.querySelectorAll('style').forEach(fixStyle);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'){fixInline(m.target);continue;}m.addedNodes.forEach(sweep);if(m.target&&m.target.tagName==='STYLE')fixStyle(m.target);}})
  .observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
 document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('style').forEach(fixStyle);document.querySelectorAll('[style]').forEach(fixInline);});
})();
