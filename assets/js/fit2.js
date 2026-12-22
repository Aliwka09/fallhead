/* ===== FALL HEAD — «умная» подгонка, как в мобильных играх =====
 1) Текст на кнопках сам уменьшается, если не влезает (как Best Fit в Unity).
 2) Игровые кнопки на экране не выходят за край и обходят вырез камеры / полоску «домой». */
(function(){
/* ---------- 1. текст по размеру кнопки ---------- */
const SEL='.pxbtn,.bb,.mbtn,.tile,.ttl,.ribbon,.gbh,.wgame,.wmode,.fseg button,.srow b,.qrow .qt,.scard .nm,.ped .nmb';
function over(e){ // значки «!» и т.п. (absolute) не считаем — меряем только текст
 const abs=[...e.children].filter(c=>{const p=getComputedStyle(c).position;return p==='absolute'||p==='fixed';});
 const old=abs.map(c=>c.style.display);abs.forEach(c=>c.style.display='none');
 const r=e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2;abs.forEach((c,i)=>c.style.display=old[i]);return r;}
function fit(e){
 if(!e.offsetParent||e.clientWidth<8)return;
 // текстовые кусочки внутри (span/b/small без детей) — уменьшаем их, сохраняя значки
 if(e.__fs){e.style.fontSize=e.__fs.base;e.querySelectorAll('[data-fsb]').forEach(c=>{c.style.fontSize=c.dataset.fsb;});}
 if(!over(e))return;
 const base=e.style.fontSize||'';e.__fs={base};
 const cs=parseFloat(getComputedStyle(e).fontSize)||16;let f=cs;
 const kids=[...e.querySelectorAll('span,b,small,i')].filter(c=>!c.children.length&&c.textContent.trim());
 kids.forEach(c=>{if(c.dataset.fsb===undefined)c.dataset.fsb=c.style.fontSize||'';});
 for(let i=0;i<14&&over(e)&&f>cs*0.55;i++){f*=0.92;e.style.fontSize=f.toFixed(1)+'px';
  kids.forEach(c=>{const kf=parseFloat(getComputedStyle(c).fontSize);if(kf>9)c.style.fontSize=(kf*0.92).toFixed(1)+'px';});}
}
function fitAll(){document.querySelectorAll(SEL).forEach(e=>{try{fit(e);}catch(_){}});}
let q=0,last=0;function soon(){if(q)return;const wait=Math.max(0,400-(performance.now()-last)); // не чаще 2-3 раз в секунду — не грузит телефон
 q=setTimeout(()=>requestAnimationFrame(()=>{q=0;last=performance.now();fitAll();}),wait);}
window.FH_fitText=soon;
new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'&&m.attributeName==='style')continue;soon();return;}})
 .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>setTimeout(soon,60));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
soon();
const st=document.createElement('style');
st.textContent='.popin>.pxbtn{position:relative!important;top:auto!important;bottom:auto!important}.qlist2{grid-template-columns:repeat(2,minmax(0,1fr))!important}.qlist2>*,.qrow{min-width:0!important;box-sizing:border-box}.pxbtn,.bb,.mbtn,.tile,.ped .nmb,.scard .nm,.wgame span{white-space:nowrap;overflow:hidden;text-overflow:clip}';
document.head.appendChild(st);

/* ---------- 2. игровые кнопки — всегда целиком на экране ---------- */
if(typeof buttons==='function'){
 const _b=buttons;
 buttons=function(){const a=_b.apply(this,arguments);if(!a||!a.length)return a;
  const S=window.FH_SAFE||{l:0,r:0,t:0,b:0};
  // размер кнопки — от высоты экрана: на низком экране (Safari с панелями) не больше ~12% высоты
  const rMax=Math.max(26,CH*0.125);
  for(const b of a){if(b.r>rMax)b.r=rMax;
   const lab=(b.id&&/A|P|F/.test(b.id[1]))?14:0; // под некоторыми кнопками есть подпись
   const m=6,x0=S.l+b.r+m,x1=CW-S.r-b.r-m,y0=S.t+b.r+m+(CH*0.12),y1=CH-S.b-b.r-m-lab;
   if(x1>x0)b.x=Math.min(x1,Math.max(x0,b.x));if(y1>y0)b.y=Math.min(y1,Math.max(y0,b.y));}
  return a;};
}
})();
