/* ===== FALL HEAD — подгонка интерфейса под любой экран =====
 Меню нарисовано под большой экран. На телефоне/планшете весь интерфейс уменьшается целиком
 (как картинка), поэтому ничего не сплющивается и не вылезает за край.
 vw/vh в стилях пересчитываются, чтобы оставаться долями НАСТОЯЩЕГО экрана. */
(function(){
 const root=document.documentElement;
 function calcK(){
  const w=innerWidth||800,h=innerHeight||400;
  // маленький экран (телефон) — опорная высота меньше, чтобы кнопки были крупнее под палец
  const refH=h<480?600:h<700?680:720, refW=h<480?1120:1200; // чуть мельче — всё влезает на любой экран
  let k=Math.min(1,h/refH,w/refW);
  if(SAVE_UI()!=null)k*=SAVE_UI();
  return Math.max(0.4,Math.min(1.25,k));
 }
 function SAVE_UI(){try{const s=JSON.parse(localStorage.getItem('fh_ui')||'null');return s;}catch(e){return null;}}
 function apply(){const k=calcK();window.UK=k;window.UIW=innerWidth/k;window.UIH=innerHeight/k;
  root.style.setProperty('--uk',k);root.style.setProperty('--sw',innerWidth+'px');root.style.setProperty('--sh',innerHeight+'px'); /* реальная видимая высота (Safari: без панелей браузера) */root.classList.toggle('short',innerHeight/k<700);root.style.setProperty('--vw',(innerWidth/k/100)+'px');root.style.setProperty('--vh',(innerHeight/k/100)+'px');}
 apply();addEventListener('resize',apply);addEventListener('orientationchange',()=>setTimeout(()=>{apply();try{resize();}catch(e){}},350));
 if(window.visualViewport)visualViewport.addEventListener('resize',apply);
 window.FH_uiApply=apply;
 // зум на все экраны меню
 const st=document.createElement('style');st.id='uiscale';
 st.textContent='@font-face{font-family:FHInter;font-weight:400;font-display:block;src:url(assets/fonts/inter-Regular.woff) format("woff")}@font-face{font-family:FHInter;font-weight:500 600;font-display:block;src:url(assets/fonts/inter-SemiBold.woff) format("woff")}@font-face{font-family:FHInter;font-weight:700;font-display:block;src:url(assets/fonts/inter-Bold.woff) format("woff")}@font-face{font-family:FHInter;font-weight:800;font-display:block;src:url(assets/fonts/inter-ExtraBold.woff) format("woff")}@font-face{font-family:FHInter;font-weight:900;font-display:block;src:url(assets/fonts/inter-Black.woff) format("woff")}*{font-family:FHInter,system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif!important;-webkit-text-size-adjust:none;text-size-adjust:none}html{-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important}.scr,.pop,.ov,#boot{inset:0 auto auto 0!important;width:calc(var(--sw,100vw) / var(--uk,1))!important;height:calc(var(--sh,100vh) / var(--uk,1))!important;transform:scale(var(--uk,1));transform-origin:0 0}#ctrlbar,.toast{zoom:var(--uk,1)}#c{width:var(--sw,100vw)!important;height:var(--sh,100vh)!important}html,body{height:var(--sh,100%);overflow:hidden}';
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
