/* ===== FALL HEAD — «умная» подгонка, как в мобильных играх =====
 1) Текст на кнопках сам уменьшается, если не влезает (как Best Fit в Unity).
 2) Игровые кнопки на экране не выходят за край и обходят вырез камеры / полоску «домой». */
(function(){
/* ---------- 1. текст по размеру кнопки ---------- */
const SEL='.pxbtn,.bb,.mbtn,.tile,.ttl,.ribbon,.gbh,.wgame,.wmode,.fseg button,.srow b,.qrow .qt,.scard .nm,.ped .nmb';
function over(e){ // не влезает ли текст по ширине; значки «!» и т.п. (absolute) не считаем
 const abs=[...e.children].filter(c=>{const p=getComputedStyle(c).position;return p==='absolute'||p==='fixed';});
 const old=abs.map(c=>c.style.display);abs.forEach(c=>c.style.display='none');
 const w=e.scrollWidth-e.clientWidth,h=e.scrollHeight-e.clientHeight;abs.forEach((c,i)=>c.style.display=old[i]);const multi=e.querySelector('br')||getComputedStyle(e).whiteSpace!=='nowrap';return Math.max(w>1?w:0,multi&&h>Math.max(4,e.clientHeight*0.22)?h:0);} // по высоте тоже: текст в 2 строки, нижняя обрезана
function fit(e){
 if(!e.offsetParent||e.clientWidth<8||e.matches('.edb,.marr,.marrow'))return; // кнопки-значки (стрелки, 📍) не ужимаем
 // текстовые кусочки внутри (span/b/small без детей) — уменьшаем их, сохраняя значки
 if(e.__fs){e.style.fontSize=e.__fs.base;e.querySelectorAll('[data-fsb]').forEach(c=>{c.style.fontSize=c.dataset.fsb;});e.__fs.shrunk=false;}
 let ov=over(e);if(!ov)return;
 const base=e.style.fontSize||'';e.__fs={base,shrunk:true};
 const cs=parseFloat(getComputedStyle(e).fontSize)||16;let f=cs;
 const kids=[...e.querySelectorAll('span,b,small,i')].filter(c=>!c.children.length&&c.textContent.trim());
 kids.forEach(c=>{if(c.dataset.fsb===undefined)c.dataset.fsb=c.style.fontSize||'';});
 for(let i=0;i<14&&ov&&f>cs*0.55;i++){f*=0.92;e.style.fontSize=f.toFixed(1)+'px';
  kids.forEach(c=>{const kf=parseFloat(getComputedStyle(c).fontSize);if(kf>7)c.style.fontSize=(kf*0.92).toFixed(1)+'px';});
  const nv=over(e);if(i===1&&nv>=ov-0.5){ // уменьшение не помогает (мешает не текст) — вернуть как было
   e.style.fontSize=base;kids.forEach(c=>{c.style.fontSize=c.dataset.fsb;});e.__fs.shrunk=false;return;}
  ov=nv;}
}
/* 1б. мелкий текст — крупнее (минимальный читаемый размер, как min size у Best Fit).
 На низких экранах (Safari с панелями) весь интерфейс уменьшается, и подписи 12px становятся 5–6px.
 Увеличиваем такие подписи до ~9px на экране, но только пока ни подпись, ни её кнопка/панель не переполняются. */
let MINPX=9; // «Размер меню: Крупнее» на телефоне — делает крупнее подписи, где есть место
function topLayer(){let t=null,z=-1e9;document.querySelectorAll('.scr,.pop,.ov,#ctrlbar').forEach(l=>{if(l.classList.contains('hide')||!l.offsetParent&&getComputedStyle(l).position!=='fixed')return;if(getComputedStyle(l).display==='none')return;const zz=+getComputedStyle(l).zIndex||0;if(zz>=z){z=zz;t=l;}});return t;}
function boxes(t){const o=[];let p=t.parentElement;for(let i=0;i<4&&p&&p!==document.body;i++,p=p.parentElement){if(p.clientHeight>0)o.push(p);if(p.matches('.scr,.pop,.ov,.popin'))break;}return o;}
function ovf(e){return e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;}
function growAll(){if(window.FH_noGrow)return;{let u=1;try{u=+JSON.parse(localStorage.getItem('fh_ui')||'1')||1;}catch(_){}MINPX=9*Math.max(1,u);}
 document.querySelectorAll('[data-fg]').forEach(t=>{t.style.fontSize=t.dataset.fg;delete t.dataset.fg;});
 const L=topLayer();if(!L)return;
 const lr=L.getBoundingClientRect(),k=lr.width/Math.max(1,L.offsetWidth);if(!(k>0)||k>0.9)return; // экран не уменьшен — всё и так читаемо
 const leafs=[];L.querySelectorAll('*').forEach(t=>{if(t.closest('.toast,canvas,svg,.badge'))return;
  if(![...t.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1))return;if(!t.offsetWidth)return;
  {let p=t;while(p&&p!==L){if(p.__fs&&p.__fs.shrunk)return;p=p.parentElement;}} // уже ужат под размер кнопки — не трогаем
  const tk=t.getBoundingClientRect().width/Math.max(1,t.offsetWidth)||k;const f=parseFloat(getComputedStyle(t).fontSize);if(f*tk<MINPX-0.3)leafs.push([t,f,tk]);});
 const pin=L.querySelector(':scope>.popin'),pr0=pin?pin.getBoundingClientRect():null;
 const popBig=()=>{if(!pin)return false;const r=pin.getBoundingClientRect();return r.height>Math.max(innerHeight-12,pr0.height)+1||r.width>Math.max(innerWidth-12,pr0.width)+1;}; // окно не должно стать больше экрана
 // кнопки слоя: рост подписи не должен заставить их налезть друг на друга или уйти за экран
 const BT=[...L.querySelectorAll('button,.pxbtn,.tile,.bb')].filter(b=>b.offsetWidth&&!b.closest('.hide'));
 const R=()=>BT.map(b=>b.getBoundingClientRect());
 const hit=(A,B)=>Math.min(A.right,B.right)-Math.max(A.left,B.left)>2&&Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)>2;
 const out=A=>A.left<-1||A.top<-1||A.right>innerWidth+1||A.bottom>innerHeight+1;
 const R0=R(),was=new Set();for(let i=0;i<R0.length;i++){if(out(R0[i]))was.add(i+'o');for(let j=i+1;j<R0.length;j++)if(!BT[i].contains(BT[j])&&!BT[j].contains(BT[i])&&hit(R0[i],R0[j]))was.add(i+'-'+j);}
 const clash=()=>{const Q=R();for(let i=0;i<Q.length;i++){if(out(Q[i])&&!was.has(i+'o'))return true;for(let j=i+1;j<Q.length;j++)if(!was.has(i+'-'+j)&&!BT[i].contains(BT[j])&&!BT[j].contains(BT[i])&&hit(Q[i],Q[j]))return true;}return false;};
 for(const [t,f,tk] of leafs){const bx=boxes(t).filter(b=>!ovf(b));const selfOk=!ovf(t);
  const want=Math.min(f*1.7,MINPX/tk);if(want<=f+0.3)continue;
  t.dataset.fg=t.style.fontSize||'';
  let lo=f,hi=want;t.style.fontSize=hi.toFixed(1)+'px';
  const sel=t.closest(SEL),bad=()=>popBig()||clash()||(selfOk&&ovf(t)&&getComputedStyle(t).overflow!=='visible')||bx.some(ovf)||(sel&&over(sel));
  if(!bad())continue;
  for(let i=0;i<4;i++){const m=(lo+hi)/2;t.style.fontSize=m.toFixed(1)+'px';if(bad())hi=m;else lo=m;}
  t.style.fontSize=lo.toFixed(1)+'px';if(lo<=f+0.2){t.style.fontSize=t.dataset.fg;delete t.dataset.fg;}}
 // одинаковые подписи в одной группе (строки характеристик, вкладки) — одного размера, по самой тесной
 const G={};for(const [t,f] of leafs){const key=(t.parentElement.parentElement?t.parentElement.parentElement.className:'')+'|'+t.parentElement.className+'|'+t.tagName+'|'+t.className+'|'+f;
  const cur=t.dataset.fg!==undefined?parseFloat(t.style.fontSize):f;(G[key]=G[key]||[]).push([t,cur]);}
 for(const k in G){const g=G[k];if(g.length<2)continue;const m=Math.min(...g.map(x=>x[1]));for(const [t,c] of g)if(c>m+0.2)t.style.fontSize=m.toFixed(1)+'px';}
}
function fitAll(){try{document.querySelectorAll('[data-fg]').forEach(t=>{t.style.fontSize=t.dataset.fg;delete t.dataset.fg;});}catch(_){}
 document.querySelectorAll(SEL).forEach(e=>{try{fit(e);}catch(_){}});try{growAll();}catch(_){}try{window.FH_fitPops&&FH_fitPops();}catch(_){}}
let q=0,last=0;function soon(){if(q)return;const wait=Math.max(0,400-(performance.now()-last)); // не чаще 2-3 раз в секунду — не грузит телефон
 q=setTimeout(()=>requestAnimationFrame(()=>{q=0;last=performance.now();fitAll();}),wait);}
window.FH_fitText=soon;
new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'&&m.attributeName==='style')continue;soon();return;}})
 .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>setTimeout(soon,60));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
soon();
const st=document.createElement('style');
st.textContent='.popin>.pxbtn{position:relative!important;top:auto!important;bottom:auto!important}.qlist2{grid-template-columns:repeat(2,minmax(0,1fr))!important}.qlist2>*,.qrow{min-width:0!important;box-sizing:border-box}.pxbtn,.bb,.mbtn,.tile,.ped .nmb,.scard .nm,.wgame span{white-space:nowrap;overflow:hidden;text-overflow:clip}.marr,.marrow,.edb{overflow:visible!important}html.short .edb{width:54px;height:54px;font-size:28px}.stc{white-space:normal!important}.scard>.pxbtn,.scard>.nm,.scard>.stars{flex-shrink:0}.scard>canvas{min-height:0;flex-shrink:1;object-fit:contain}.stc span{display:block;line-height:1.05}html.short .stc span{font-size:26px}html.short .stc canvas{height:40px!important;width:77px!important}.marr{position:relative;z-index:4}';
document.head.appendChild(st);

/* ---------- 2. игровые кнопки: целиком на экране и НИКОГДА не налезают друг на друга ---------- */
if(typeof buttons==='function'){
 const _b=buttons;
 const labH=b=>(b.perkB||(b.id&&/[APF]/.test(b.id[1])))?16:0; // место под подписью («Сальто» и т.п.)
 function bounds(b,S){const e=b.r*(b.tur?1:1.12)+5;return[S.l+e,CW-S.r-e,S.t+e+CH*0.13,CH-S.b-e-labH(b)];}
 function clampB(b,S){const[x0,x1,y0,y1]=bounds(b,S);if(x1>x0)b.x=Math.min(x1,Math.max(x0,b.x));else b.x=CW/2;if(y1>y0)b.y=Math.min(y1,Math.max(y0,b.y));else b.y=CH/2;}
 function overlap(a,b){const g=Math.max(6,Math.min(a.r,b.r)*0.18); // зазор между кнопками
  const dx=b.x-a.x,dy=(b.y+labH(b)/2)-(a.y+labH(a)/2),d=Math.hypot(dx,dy),need=(a.r+b.r)*((a.tur||b.tur)?1.05:1.13)+g+(labH(a)+labH(b))*0.6;return{dx,dy,d,need};}
 const minR=b=>Math.max(b.tur||b.pw?21:23,Math.min(CW,CH)*0.06); // не меньше подушечки пальца (~44pt)
 function solve(a,S){
  for(const b of a)if(b.r<minR(b))b.r=minR(b);
  for(let pass=0;pass<6;pass++){
   for(const b of a)clampB(b,S);
   let bad=false;const PB=(typeof pauseBtn==='function'&&G&&!G.demo)?pauseBtn():null;
   for(let it=0;it<40;it++){let moved=false;
    for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const A=a[i],B=a[j];
     if(A.p!==undefined&&B.p!==undefined&&A.p!==B.p&&Math.abs(A.x-B.x)>CW*0.3)continue;
     const o=overlap(A,B);if(o.d>=o.need)continue;moved=true;
     let ux,uy;if(o.d<0.5){ux=A.x<CW/2?1:-1;uy=0;}else{ux=o.dx/o.d;uy=o.dy/o.d;}
     const push=(o.need-o.d)/2+0.5;
     // толкаем сильнее по горизонтали — по вертикали на низком экране места мало
     A.x-=ux*push*1.2;A.y-=uy*push*0.8;B.x+=ux*push*1.2;B.y+=uy*push*0.8;clampB(A,S);clampB(B,S);}
    if(PB)for(const B of a){const dx=B.x-PB.x,dy=B.y-PB.y,d=Math.hypot(dx,dy),need=PB.r*1.6+B.r*1.12+4;
     if(d<need){moved=true;const ux=d<0.5?-1:dx/d,uy=d<0.5?1:dy/d;B.x=PB.x+ux*need;B.y=PB.y+uy*need;clampB(B,S);}}
    if(!moved)break;}
   for(let i=0;i<a.length&&!bad;i++)for(let j=i+1;j<a.length;j++){const o=overlap(a[i],a[j]);if(o.d<o.need-1){bad=true;break;}}
   if(PB&&!bad)for(const B of a)if(Math.hypot(B.x-PB.x,B.y-PB.y)<PB.r*1.6+B.r*1.12+3){bad=true;break;}
   if(!bad)return;
   for(const b of a)b.r=Math.max(minR(b),b.r*0.9); // не помещаются — все кнопки чуть меньше (но не мельче пальца) и ещё раз
  }
 }
 window.FH_btnSolve=solve;let cS='',cR=[];
 buttons=function(){const a=_b.apply(this,arguments);if(!a||!a.length)return a;
  const S=window.FH_SAFE||{l:0,r:0,t:0,b:0};
  const rMax=Math.max(24,CH*0.115);
  for(const b of a)if(b.r>rMax)b.r=rMax;
  if(typeof editMode!=='undefined'&&editMode){for(const b of a)clampB(b,S);return a;}
  // кэш: раскладка пересчитывается только когда меняются кнопки или размер экрана (без дрожания и лишней нагрузки)
  const sig=CW+'x'+CH+'|'+S.l+','+S.r+','+S.t+','+S.b+'|'+a.map(b=>b.id+':'+(b.x|0)+','+(b.y|0)+','+(b.r|0)).join(';');
  if(sig!==cS){solve(a,S);cS=sig;cR=a.map(b=>[b.x,b.y,b.r]);}else a.forEach((b,i)=>{b.x=cR[i][0];b.y=cR[i][1];b.r=cR[i][2];});
  return a;};
}
})();
