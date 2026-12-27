/* ===== FALL HEAD — оружие можно передвинуть по машине =====
 Перетаскиваешь пальцем — оружие едет только по КОНТУРУ кузова (по краю машины),
 внутрь машины не проваливается. Сохраняется для каждой машины и каждого оружия отдельно. */
(function(){
const NOMOVE={roof:1,spring:1};
// места считает wpnfit.js: весь контур с рогами, клешнями, спойлерами — где оружие ничего не задевает
const COL={t:'#ffd23f',h:'#5fd0ff',f:'#7dff8a',r:'#7dff8a'};
let ED=null;
window.openWpnPlace=function(type,p){p=p||0;const g=SAVE.equip[type];if(!g||NOMOVE[g]){toast('Это оружие не передвигается');return;}
 const P=(SAVE.wpPos||{})[type+'|'+g];ED={type,g,p,P:P?P.slice():null};
 popg('<div class="ribbon">📍 МЕСТО ДЛЯ ОРУЖИЯ</div><div class="sub" style="margin:0 0 4px">Перетащи <b>'+GADGETS[g].name+'</b> пальцем — прилипает к точкам: <b style="color:#ffd23f">сверху</b>, <b style="color:#5fd0ff">подвес снизу</b>, <b style="color:#7dff8a">сбоку</b></div>'+
  '<canvas id="wpCv" width="1080" height="480" style="width:min(760px,80vw);height:auto;background:#0d0e1855;border:3px solid #0d0e18;border-radius:6px;touch-action:none;cursor:grab"></canvas><br>'+
  '<button class="pxbtn navy" style="padding:8px 18px;margin:6px" id="wpR">↺ Как было</button><button class="pxbtn grn2" style="padding:8px 26px;margin:6px" id="wpOk">✔ Сохранить</button>');
 const cv=$('wpCv');let drag=false;
 const toDef=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*cv.width/r.width,Y=(e.clientY-r.top)*cv.height/r.height,T=cv.__tf;if(!T)return null;const lx=(X-T.tx)/T.k,ly=(Y-T.ty)/T.k,car=T.car;return [(lx+car.cx)*car.f,ly+car.cy];};
 const move=e=>{const q=toDef(e);if(!q)return;const m=FHW.near(type,g,q[0],q[1]);if(!m||ED.P&&ED.P[0]===m.a[0]&&ED.P[1]===m.a[1])return;ED.P=m.a.slice();draw();};
 cv.onpointerdown=e=>{drag=true;try{cv.setPointerCapture(e.pointerId);}catch(_){}move(e);};
 cv.onpointermove=e=>{if(drag)move(e);};cv.onpointerup=cv.onpointercancel=()=>{drag=false;};
 $('wpR').onclick=()=>{SFX.click();ED.P=null;draw();};
 $('wpOk').onclick=()=>{SAVE.wpPos=SAVE.wpPos||{};if(ED.P)SAVE.wpPos[type+'|'+g]=ED.P.map(v=>Math.round(v*10)/10);else delete SAVE.wpPos[type+'|'+g];save();hide('popg');buySnd();toast('Оружие переставлено!');try{refreshGarage();}catch(e){}};
 draw();const me=ED;setTimeout(()=>{if(ED!==me)return;FHW.rim(type,g);me.rim=1;draw();},60);}; // точки считаются после показа окна
function draw(){const cv=$('wpCv');if(!cv||!ED)return;const {type,g,p,P}=ED;
 drawCarTo(cv,type,lookUp(type,p,{g,wpl:Object.assign(FHW.places(type,null),P?{g,w:P}:{})}),99,p);const T=cv.__tf;if(!T)return;const c=cv.getContext('2d'),car=T.car,X=v=>T.tx+(car.f*v[0]-car.cx)*T.k,Y=v=>T.ty+(v[1]-car.cy)*T.k;
 c.setTransform(1,0,0,1,0,0);if(ED.rim)FHW.rim(type,g).forEach(q=>{c.fillStyle=COL[q[2]];c.fillRect(X(q)-2,Y(q)-2,4,4);});const m=FHW.mount(car,g),A=m.a||[m.x,m.y];
 c.beginPath();c.arc(X(A),Y(A),13,0,7);c.lineWidth=5;c.strokeStyle='#0d0e18';c.stroke();c.lineWidth=3;c.strokeStyle='#ffd23f';c.stroke();c.fillStyle='rgba(255,210,63,.35)';c.fill();}
// кнопка в окне выбора оружия
const _op=openPicker;openPicker=function(kind,type,p){_op(kind,type,p);try{if(kind!=='w')return;const g=SAVE.equip[type];if(!g||NOMOVE[g])return;
 const gr=$('wpgrid');const d=document.createElement('div');d.style.cssText='grid-column:1/-1;padding:2px';d.innerHTML='<button class="pxbtn yel2" id="wpMove" style="padding:7px 18px">📍 Передвинуть оружие на машине</button>';gr.insertBefore(d,gr.lastElementChild);
 $('wpMove').onclick=()=>{SFX.click();hide('wpick');openWpnPlace(type,p);};}catch(e){}};
})();
