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
 if(!e.offsetParent||e.clientWidth<8||e.classList.contains('nofit')||e.matches('.edb,.marr,.marrow'))return; // кнопки-значки (стрелки, 📍) не ужимаем
 // текстовые кусочки внутри (span/b/small без детей) — уменьшаем их, сохраняя значки
 if(e.__fs){e.style.fontSize=e.__fs.base;e.querySelectorAll('[data-fsb]').forEach(c=>{c.style.fontSize=c.dataset.fsb;});e.__fs.shrunk=false;}
 let ov=over(e);if(!ov)return;
 const base=e.style.fontSize||'';e.__fs={base,shrunk:true};
 const cs=parseFloat(getComputedStyle(e).fontSize)||16;let f=cs;
 const kids=[...e.querySelectorAll('span,b,small,i')].filter(c=>!c.children.length&&c.textContent.trim());
 kids.forEach(c=>{if(c.dataset.fsb===undefined)c.dataset.fsb=c.style.fontSize||'';});
 const lim=Math.max(cs*0.55,11/(window.UK||1)); // мельче 11 точек на экране текст не делаем
 for(let i=0;i<14&&ov&&f*0.92>=lim;i++){f*=0.92;e.style.fontSize=f.toFixed(1)+'px';
  kids.forEach(c=>{const kf=parseFloat(getComputedStyle(c).fontSize);if(kf*0.92>=lim)c.style.fontSize=(kf*0.92).toFixed(1)+'px';});
  const nv=over(e);if(i===1&&nv>=ov-0.5){ // уменьшение не помогает (мешает не текст) — вернуть как было
   e.style.fontSize=base;kids.forEach(c=>{c.style.fontSize=c.dataset.fsb;});e.__fs.shrunk=false;return;}
  ov=nv;}
}
/* 1б. мелкий текст — крупнее (минимальный читаемый размер, как min size у Best Fit).
 На низких экранах (Safari с панелями) весь интерфейс уменьшается, и подписи 12px становятся 5–6px.
 Увеличиваем такие подписи до ~9px на экране, но только пока ни подпись, ни её кнопка/панель не переполняются. */
let MINPX=11; // «Размер меню: Крупнее» на телефоне — делает крупнее подписи, где есть место
function topLayer(){let t=null,z=-1e9;document.querySelectorAll('.scr,.pop,.ov,#ctrlbar').forEach(l=>{if(l.classList.contains('hide')||!l.offsetParent&&getComputedStyle(l).position!=='fixed')return;if(getComputedStyle(l).display==='none')return;const zz=+getComputedStyle(l).zIndex||0;if(zz>=z){z=zz;t=l;}});return t;}
function boxes(t){const o=[];let p=t.parentElement;for(let i=0;i<4&&p&&p!==document.body;i++,p=p.parentElement){if(p.clientHeight>0)o.push(p);if(p.matches('.scr,.pop,.ov,.popin'))break;}return o;}
function ovf(e){return e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;}
function growAll(){if(window.FH_noGrow)return;MINPX=11*Math.max(1,window.FH_uiM||1);
 document.querySelectorAll('[data-fg]').forEach(t=>{t.style.fontSize=t.dataset.fg;delete t.dataset.fg;});
 const L=topLayer();if(!L)return;
 const lr=L.getBoundingClientRect(),k=lr.width/Math.max(1,L.offsetWidth);if(!(k>0)||k>0.9)return; // экран не уменьшен — всё и так читаемо
 const leafs=[];L.querySelectorAll('*').forEach(t=>{if(t.closest('.toast,canvas,svg,.badge,.nofit'))return;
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
 q=setTimeout(()=>requestAnimationFrame(()=>{q=0;if(animNow()){soon();return;}last=performance.now();fitAll();}),wait);}
window.FH_fitText=soon;
/* картинки окон и значки берём в память заранее, пока игрок смотрит на меню: при первом открытии окно сразу целое, ничего не «допрыгивает» */
{const U2=['panel','ribbon','b_navy','b_yel','b_blu','b_pur','b_grn','b_red','b_gray','tile','row','bar','tog_on','tog_off','knob_c','i_home','i_wifi','i_check','i_again','i_fight','i_play','i_lock','i_pad','i_bot','i_duo'].map(n=>'assets/ui2/'+n+'.png'),U1=['multi','gift','chest','cup','cal','gear','coin','gem','boom','chest_b','gift_b'].map(n=>'assets/ui/'+n+'.png'),keep=window.FH_uiKeep=[];
 const L=U2.concat(U1,['assets/modes/ball.png','assets/modes/flag.png','assets/modes/hourglass.png']);let i=0;const next=()=>{if(i>=L.length)return;const m=document.createElement('img');keep.push(m);m.onload=m.onerror=()=>setTimeout(next,15);m.decoding='async';m.src=L[i++];};setTimeout(next,1200);}
// окно сразу показываем уже подогнанным: меряем БЕЗ анимации появления (в ней окно уменьшено), потом запускаем её
window.FH_popAnim=p=>{try{return p.getAnimations().some(a=>(a.animationName==='winIn'||a.animationName==='popIn')&&a.playState==='running');}catch(_){return false;}};
const animNow=()=>[...document.querySelectorAll('.pop:not(.hide)>.popin')].some(FH_popAnim);
/* Окно или экран подгоняем один раз — в том же кадре, когда весь код открытия уже отработал, но на экран ещё ничего не попало.
   Поэтому игрок сразу видит окончательный размер, а не «открылось → дёрнулось → встало». */
if(typeof show==='function'){const _sh=show,pend=new Set();show=function(id){const r=_sh.apply(this,arguments);try{const e=document.getElementById(id);if(e&&e.matches('.pop,.scr,.ov')&&!pend.has(e)){pend.add(e);
  const p=e.classList.contains('pop')&&e.querySelector(':scope>.popin');if(p&&window.FH_unfit)FH_unfit(p);
  queueMicrotask(()=>{pend.delete(e);if(e.classList.contains('hide'))return;const H=document.documentElement.classList;H.add('calm');
   try{window.FH_iconize&&FH_iconize(e);last=performance.now();if(p){window.FH_fitPopsNow&&FH_fitPopsNow();fitAll();FH_unfit(p);FH_fitPopsNow();}else fitAll();}catch(_){}
   H.remove('calm');settle();});}}catch(_){}return r;};}
// всё уже подогнано — отложенный повтор не нужен (он и двигал окно через полсекунды)
function settle(){MO.takeRecords();if(q){clearTimeout(q);q=0;}}
const skip=t=>{const e=t.nodeType===1?t:t.parentElement;return !e||!!e.closest('.toast,#overS b,.wstat,[data-nofit],.nydeco,#boot')||e===document.body||e===document.documentElement;};
// окно открыто и уже подогнано: смена текста в нём и всё, что тикает в меню под ним, размеров не трогает
const quiet=m=>{const e=m.target.nodeType===1?m.target:m.target.parentElement;if(e.matches('.pop,.scr,.ov'))return false;const P=e.closest('.popin');if(P&&P._fit)return m.type!=='childList'||![...m.addedNodes].some(n=>n.nodeType===1&&n.offsetHeight>24);return !P&&!!document.querySelector('.pop:not(.hide)');};
const MO=new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'&&m.attributeName==='style'||skip(m.target)||quiet(m))continue;soon();return;}});MO
 .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>setTimeout(soon,60));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
soon();
const st=document.createElement('style');
st.textContent='.popin>.pxbtn{position:relative!important;top:auto!important;bottom:auto!important}.qlist2{grid-template-columns:repeat(2,minmax(0,1fr))!important}.qlist2>*,.qrow{min-width:0!important;box-sizing:border-box}.pxbtn,.bb,.mbtn,.tile,.ped .nmb,.scard .nm,.wgame span{white-space:nowrap;overflow:hidden;text-overflow:clip}.marr,.marrow,.edb{overflow:visible!important}html.short .edb{width:54px;height:54px;font-size:28px}.stc{white-space:normal!important}.scard>.pxbtn,.scard>.nm,.scard>.stars{flex-shrink:0}.scard>canvas{min-height:0;flex-shrink:1;object-fit:contain}.stc span{display:block;line-height:1.05}html.short .stc span{font-size:26px}html.short .stc canvas{height:40px!important;width:77px!important}.marr{position:relative;z-index:4}';
document.head.appendChild(st);

/* ---------- 2. игровые кнопки: ровная сетка, один размер, всегда целиком на экране ----------
 Стандартная раскладка — сетка от нижнего угла безопасной зоны: одинаковые кнопки, равные зазоры, общая нижняя линия со стрелками.
 Если игрок сам двигал кнопки в редакторе — его места сохраняются, кнопки только расталкиваются. */
if(typeof buttons==='function'){
 const _b=buttons,EDGE=6,ARR=1.14; // стрелки чуть крупнее — на них палец лежит постоянно
 const isArr=b=>!!b.d,isSq=b=>isArr(b)||b.boost||b.flip,foot=b=>b.dep;
 const layKey=()=>editMode?editMode.layout:(G&&(G.mode==='bot'||G.net))?'bot':'pvp';
 const DEF=defLayout();
 function isDef(key){const L=SAVE.layout[key],D=DEF[key];return L.b.length===D.b.length&&D.b.every(d=>{const x=L.b.find(q=>q.id===d.id);return x&&Math.abs(x.fx-d.fx)<1e-4&&Math.abs(x.fy-d.fy)<1e-4;});}
 // место кнопки в сетке: [столбец от края, ряд снизу]
 const CELL={bot:{A:[0,1,1],J:[0,1,1],B:[0,1],P:[1,0],W0:[1,0,1],T:[1,0,1],W1:[1,1]},
             pvp:{A:[0,0],J:[0,0],B:[0,1],P:[1,0],W0:[1,0],T:[1,1],W1:[1,1]}};
 const slotOf=b=>b.id[1]==='W'?b.id.slice(1):b.id[1];
 const minR=()=>Math.max(23,Math.min(Math.min(CW,CH)*0.06,CW*0.032)); // не меньше подушечки пальца (~44pt)
 const pauseZone=()=>(typeof pauseBtn==='function'&&G&&!G.demo&&!editMode)?pauseBtn():null;
 function size(a,r){const dep=Math.max(5,r*0.18);for(const b of a){b.r=isArr(b)?r*ARR:r;b.dep=dep;}return dep;}
 function baseR(key){return Math.max(minR(),Math.min(CH*0.105,clamp(Math.min(CW,CH)*0.074,30,64)*SAVE.layout[key].s));}
 let FR=8;
 function place(a,key,S,r){
  const frame=G&&G.mode==='pvp'?FR:0; // цветная рамка снаружи кнопки
  const dep=size(a,r),g=Math.max(8,r*0.34)+frame,ra=r*ARR,L=S.l+EDGE+(S.l>0?6:0),R=CW-S.r-EDGE,bot=CH-S.b-Math.max(EDGE,S.b>0?Math.min(16,CH*0.04):EDGE); // bot — общая нижняя линия всех «ножек»
  const px=2*r+g,py=2*r+dep+g,ap=2*ra+g,used=new Set(); // занятая ячейка — берём ближайшую свободную
  for(const b of a){const pl=+b.id[0],c0=CELL[key][slotOf(b)],right=key==='bot'?!(c0&&c0[2]):pl===1,sd=key==='bot'?(right?'r':'l'):pl;
   if(isArr(b)){b.y=bot-dep-ra;
    if(key==='bot')b.x=b.d>0?R-ra:L+ra;else if(!right)b.x=L+ra+(b.d>0?ap:0);else b.x=R-ra-(b.d<0?ap:0);continue;}
   let c=c0||[2,1]; // бусты стоят над стрелками: слева оружие, справа нитро
c=c.slice(0,2);if(used.has(sd+':'+c))c=[[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]].find(q=>!used.has(sd+':'+q))||c;used.add(sd+':'+c);
   // «вдвоём»: действия стоят рядом со стрелками, ближе к центру; ряд 0 — на одной линии со стрелками
   const off=key==='bot'?0:2*ap;b.y=bot-dep-r-c[1]*py;
   b.x=right?R-off-r-c[0]*px:L+off+r+c[0]*px;}}
 function gridOk(a,key,S){
  const PB=pauseZone();
  for(const b of a){if(b.y-b.r<S.t+CH*0.13)return false;
   if(key==='pvp'&&!isArr(b)&&(b.id[0]==='0'?b.x>CW/2-b.r-8:b.x<CW/2+b.r+8))return false;
   if(PB&&Math.hypot(b.x-PB.x,b.y-PB.y)<PB.r*1.6+b.r+6)return false;}
  const ls=a.filter(b=>key==='bot'?b.x<CW/2:isArr(b)&&b.id[0]==='0'),rs=a.filter(b=>key==='bot'?b.x>=CW/2:b.id[0]==='1');
  if(ls.length&&rs.length&&Math.max(...ls.map(b=>b.x+b.r))+10>Math.min(...rs.map(b=>b.x-b.r)))return false;
  return true;}
 function grid(a,key,S){const m=minR();for(FR of [8,5,2,0]){let r=baseR(key);for(let i=0;i<30;i++){place(a,key,S,r);if(gridOk(a,key,S))return true;if(r<=m)break;r=Math.max(m,r*0.96);}}
  return gridOk(a,key,S);} // совсем тесный экран — запас под рамку меньше, но сетка остаётся ровной
 /* --- своя раскладка игрока: только расталкиваем --- */
 let FREE=false; // игрок расставил кнопки сам — весь экран его, от края до края
 function bounds(b,S){const e=b.r+(FREE&&b.ref?4:EDGE);return[S.l+e,CW-S.r-e,S.t+e+(FREE&&b.ref?0:CH*0.13),CH-S.b-e-foot(b)];}
 function clampB(b,S){const[x0,x1,y0,y1]=bounds(b,S);b.x=x1>x0?Math.min(x1,Math.max(x0,b.x)):CW/2;b.y=y1>y0?Math.min(y1,Math.max(y0,b.y)):CH/2;}
 const ext=(b,ux,uy)=>isSq(b)?b.r*Math.min(1.36,1/Math.max(Math.abs(ux),Math.abs(uy),0.01)):b.r;
 function overlap(a,b){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),ux=d<0.5?1:dx/d,uy=d<0.5?0:dy/d;
  return{dx,dy,d,need:ext(a,ux,uy)+ext(b,ux,uy)+foot(a)*Math.min(1,Math.abs(uy)*1.5)+(FREE&&a.ref&&b.ref?0:Math.max(7,Math.min(a.r,b.r)*0.2))};}
 function solve(a,S){
  let r=Math.max(...a.map(b=>isArr(b)?b.r/ARR:b.r));const PB=pauseZone(),m=minR();
  for(let pass=0;pass<7;pass++){
   size(a,r);for(const b of a)clampB(b,S);
   for(let it=0;it<200;it++){let moved=false;
    for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const A=a[i],B=a[j],o=overlap(A,B);if(o.d>=o.need)continue;moved=true;
     let ux,uy;if(o.d<0.5){ux=A.x<CW/2?1:-1;uy=0;}else{ux=o.dx/o.d;uy=o.dy/o.d;}
     const push=(o.need-o.d)/2+0.5;if(FREE&&!!A.ref!==!!B.ref){const M=A.ref?B:A,k=A.ref?1:-1;M.x+=ux*push*2.2*k;M.y+=uy*push*2*k;clampB(M,S);continue;} // свои места не трогаем — отодвигается добавочная кнопка
     A.x-=ux*push*1.2;A.y-=uy*push*0.8;B.x+=ux*push*1.2;B.y+=uy*push*0.8;clampB(A,S);clampB(B,S);}
    if(PB)for(const B of a){const dx=B.x-PB.x,dy=B.y-PB.y,d=Math.hypot(dx,dy),need=PB.r*1.6+ext(B,d<0.5?1:dx/d,d<0.5?0:dy/d)+6;
     if(d<need){moved=true;const ux=d<0.5?-1:dx/d,uy=d<0.5?1:dy/d;B.x=PB.x+ux*need;B.y=PB.y+uy*need;clampB(B,S);}}
    if(!moved)return true;}
   if(r<=m)return false;r=Math.max(m,r*0.9);}
 }
 window.FH_btnSolve=solve;window.FH_btnIsDef=isDef;let cS='',cR=[];
 buttons=function(){const a=_b.apply(this,arguments);if(!a||!a.length)return a;
  const S=window.FH_SAFE||{l:0,r:0,t:0,b:0},key=layKey(),def=isDef(key);
  // кэш: раскладка пересчитывается только когда меняются кнопки или размер экрана (без дрожания и лишней нагрузки)
  const sig=CW+'x'+CH+'|'+S.l+','+S.r+','+S.t+','+S.b+'|'+key+(def?'D':'C')+(editMode?'E':'')+SAVE.layout[key].s+'|'+a.map(b=>b.id+':'+(b.x|0)+','+(b.y|0)).join(';');
  FREE=!def;
  if(sig!==cS){
   if(def&&!grid(a,key,S)&&!editMode){solve(a,S);}
   else if(!def){size(a,baseR(key));if(editMode)for(const b of a)clampB(b,S);else if(!solve(a,S))grid(a,key,S);} // свои места физически не помещаются — ровная сетка
   cS=sig;cR=a.map(b=>[b.x,b.y,b.r,b.dep]);}
  else a.forEach((b,i)=>{[b.x,b.y,b.r,b.dep]=cR[i];});
  return a;};
 // редактор: как только игрок берётся за кнопку, видимая сетка становится его собственной раскладкой (остальные кнопки не прыгают)
 addEventListener('pointerdown',e=>{if(!editMode||e.target!==cv||!isDef(editMode.layout))return;
  if(!buttons().some(b=>Math.hypot(e.clientX-b.x,e.clientY-b.y)<b.r*1.4))return;for(const b of buttons())if(b.ref){b.ref.fx=b.x/CW;b.ref.fy=b.y/CH;}},true);
}
})();
