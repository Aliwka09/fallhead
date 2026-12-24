/* ===== FALL HEAD — оружие можно передвинуть по машине =====
 Перетаскиваешь пальцем — оружие едет только по КОНТУРУ кузова (по краю машины),
 внутрь машины не проваливается. Сохраняется для каждой машины и каждого оружия отдельно. */
(function(){
const NOMOVE={roof:1,spring:1};
window.FH_wpPreview=null;
// место (сохранённое игроком или найденное по контуру) и зоны удара считает wpnfit.js
window.FH_wpApply=function(car,g){FHW.sync(car);};
function outline(type,g){return FHW.rim(type,g);}
function contourPt(type,g,px,py){const pts=outline(type,g);let best=pts[0]||[px,py],bd=1e18;for(const q of pts){const d=(q[0]-px)**2+(q[1]-py)**2;if(d<bd){bd=d;best=q;}}return [best[0],best[1]];}
function defaultPos(type,g){const pv=FH_wpPreview,s=SAVE.wpPos;FH_wpPreview=null;SAVE.wpPos={};let m;try{m=FHW.get(type,g);}finally{SAVE.wpPos=s;FH_wpPreview=pv;}return [m.x,m.y];}
let ED=null;
window.openWpnPlace=function(type,p){p=p||0;const g=SAVE.equip[type];if(!g||NOMOVE[g]){toast('Это оружие не передвигается');return;}
 const P=((SAVE.wpPos||{})[type+'|'+g]||defaultPos(type,g)).slice();ED={type,g,p,P};
 popg('<div class="ribbon">📍 МЕСТО ДЛЯ ОРУЖИЯ</div><div class="sub" style="margin:0 0 4px">Перетащи <b>'+GADGETS[g].name+'</b> пальцем — оно двигается только по краю кузова и не проваливается внутрь</div>'+
  '<canvas id="wpCv" width="900" height="400" style="width:min(760px,80vw);height:auto;background:#0d0e1855;border:3px solid #0d0e18;border-radius:6px;touch-action:none;cursor:grab"></canvas><br>'+
  '<button class="pxbtn navy" style="padding:8px 18px;margin:6px" id="wpR">↺ Как было</button><button class="pxbtn grn2" style="padding:8px 26px;margin:6px" id="wpOk">✔ Сохранить</button>');
 const cv=$('wpCv');let drag=false;
 const toDef=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*cv.width/r.width,Y=(e.clientY-r.top)*cv.height/r.height,T=cv.__tf;if(!T)return null;const lx=(X-T.tx)/T.k,ly=(Y-T.ty)/T.k,car=T.car;return [(lx+car.cx)*car.f,ly+car.cy];};
 const move=e=>{const q=toDef(e);if(!q)return;ED.P=contourPt(type,g,q[0],q[1]);draw();};
 cv.onpointerdown=e=>{drag=true;try{cv.setPointerCapture(e.pointerId);}catch(_){}move(e);};
 cv.onpointermove=e=>{if(drag)move(e);};cv.onpointerup=cv.onpointercancel=()=>{drag=false;};
 $('wpR').onclick=()=>{SFX.click();if(SAVE.wpPos)delete SAVE.wpPos[type+'|'+g];ED.P=defaultPos(type,g);draw();};
 $('wpOk').onclick=()=>{SAVE.wpPos=SAVE.wpPos||{};SAVE.wpPos[type+'|'+g]=ED.P.map(v=>Math.round(v*10)/10);save();FH_wpPreview=null;hide('popg');buySnd();toast('Оружие переставлено!');try{refreshGarage();}catch(e){}};
 draw();};
function draw(){const cv=$('wpCv');if(!cv||!ED)return;const {type,g,p,P}=ED;FH_wpPreview={type,g,P};
 drawCarTo(cv,type,lookUp(type,p,{g}),99,p);FH_wpPreview=null;const T=cv.__tf;if(!T)return;const c=cv.getContext('2d'),car=T.car,X=v=>T.tx+(car.f*v[0]-car.cx)*T.k,Y=v=>T.ty+(v[1]-car.cy)*T.k;
 c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(255,210,63,.85)';outline(type,g).forEach(q=>{c.fillRect(X(q)-1.5,Y(q)-1.5,3,3);});
 c.beginPath();c.arc(X(P),Y(P),16,0,7);c.lineWidth=5;c.strokeStyle='#0d0e18';c.stroke();c.lineWidth=3;c.strokeStyle='#ffd23f';c.stroke();c.fillStyle='rgba(255,210,63,.35)';c.fill();}
// кнопка в окне выбора оружия
const _op=openPicker;openPicker=function(kind,type,p){_op(kind,type,p);try{if(kind!=='w')return;const g=SAVE.equip[type];if(!g||NOMOVE[g])return;
 const gr=$('wpgrid');const d=document.createElement('div');d.style.cssText='grid-column:1/-1;padding:2px';d.innerHTML='<button class="pxbtn yel2" id="wpMove" style="padding:7px 18px">📍 Передвинуть оружие на машине</button>';gr.insertBefore(d,gr.lastElementChild);
 $('wpMove').onclick=()=>{SFX.click();hide('wpick');openWpnPlace(type,p);};}catch(e){}};
})();
