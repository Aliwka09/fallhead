/* ===== FALL HEAD — оружие можно передвинуть по машине =====
 Перетаскиваешь пальцем — оружие едет только по КОНТУРУ кузова (по краю машины),
 внутрь машины не проваливается. Сохраняется для каждой машины и каждого оружия отдельно. */
(function(){
const MOUNT={rocketl:'deck',booster:'rear',cannon:'hood',laser:'hood',magnet:'hood',wings:'rear',mines:'rear'};
const NOMOVE={roof:1,spring:1};
function mountOf(g){if(MOUNT[g])return MOUNT[g];if(typeof W2DEF!=='undefined'&&W2DEF[g]&&W2DEF[g].mount)return W2DEF[g].mount;return null;}
window.FH_wpPreview=null;
// подставить сохранённое место в момент сборки машины
window.FH_wpApply=function(car,g){if(!g||NOMOVE[g])return;const pv=FH_wpPreview;
 const P=pv&&pv.type===car.type&&pv.g===g?pv.P:((SAVE.wpPos||{})[car.type+'|'+g]);if(!P)return;const [x,y]=P;
 if(g==='saw'&&car.sawA){car.sawA={ax:x,ay:y};setSaw(car);return;}
 if(g==='hammer'&&car.hamJ){car.hamJ=[x,y];setHammer(car);return;}
 if(g==='ram'||g==='drill'||g==='flame'){car.gDef=[x,y];const c=car.circles.find(q=>q.t===g);if(c){c.lx=car.f*x-car.cx;c.ly=y-car.cy;}return;}
 const m=mountOf(g);if(m&&car.wp)car.wp[m]=[x,y];};
// контур кузова берём прямо с картинки машины: края непрозрачных пикселей (кроме днища)
const SIL={};
function silhouette(type){if(SIL[type])return SIL[type];const d=CARS[type],S=d.spr,im=d.sprite&&IMG['car_'+d.sprite];let pts=[];
 if(im&&S){try{const w=im.width,h=im.height,o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');x.drawImage(im,0,0);const a=x.getImageData(0,0,w,h).data,A=(i,j)=>(i<0||j<0||i>=w||j>=h)?0:a[(j*w+i)*4+3];
   const st=Math.max(1,Math.round(w/180));
   for(let j=0;j<h;j+=st)for(let i=0;i<w;i+=st){if(A(i,j)<140)continue;const up=A(i,j-st)<140,lf=A(i-st,j)<140,rt=A(i+st,j)<140,dn=A(i,j+st)<140;if(!(up||lf||rt))continue;if(dn&&!up&&!lf&&!rt)continue;
    pts.push([(i*(S.w||w)/w-S.ox)*S.sc,(j*(S.h||h)/h-S.oy)*S.sc]);}}catch(e){pts=[];}}
 if(!pts.length){for(const [cx,cy,r] of d.body)for(let k=0;k<24;k++){const an=Math.PI+k/23*Math.PI,x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;if(!d.body.some(([ox,oy,or])=>(ox!==cx||oy!==cy)&&Math.hypot(x-ox,y-oy)<or-0.5))pts.push([x,y]);}}
 SIL[type]=pts;return pts;}
function contourPt(type,px,py){const pts=silhouette(type);let best=pts[0]||[px,py],bd=1e18;for(const q of pts){const d=(q[0]-px)**2+(q[1]-py)**2;if(d<bd){bd=d;best=q;}}return [best[0],best[1]];}
function outline(type){return silhouette(type);}
function defaultPos(type,g,p){const car=makeCar(type,1,0,0,p);const save=FH_wpPreview;FH_wpPreview=null;const s0=(SAVE.wpPos||{})[type+'|'+g];if(SAVE.wpPos)delete SAVE.wpPos[type+'|'+g];equipCar(car,g,lookUp(type,p).up);if(s0)SAVE.wpPos[type+'|'+g]=s0;FH_wpPreview=save;
 if(g==='saw')return [car.sawA.ax,car.sawA.ay];if(g==='hammer')return car.hamJ.slice();if(car.gDef)return car.gDef.slice();const m=mountOf(g);return m&&car.wp&&car.wp[m]?car.wp[m].slice():[0,0];}
let ED=null;
window.openWpnPlace=function(type,p){p=p||0;const g=SAVE.equip[type];if(!g||NOMOVE[g]){toast('Это оружие не передвигается');return;}
 const P=((SAVE.wpPos||{})[type+'|'+g]||defaultPos(type,g,p)).slice();ED={type,g,p,P};
 popg('<div class="ribbon">📍 МЕСТО ДЛЯ ОРУЖИЯ</div><div class="sub" style="margin:0 0 4px">Перетащи <b>'+GADGETS[g].name+'</b> пальцем — оно двигается только по краю кузова и не проваливается внутрь</div>'+
  '<canvas id="wpCv" width="900" height="400" style="width:min(760px,80vw);height:auto;background:#0d0e1855;border:3px solid #0d0e18;border-radius:6px;touch-action:none;cursor:grab"></canvas><br>'+
  '<button class="pxbtn navy" style="padding:8px 18px;margin:6px" id="wpR">↺ Как было</button><button class="pxbtn grn2" style="padding:8px 26px;margin:6px" id="wpOk">✔ Сохранить</button>');
 const cv=$('wpCv');let drag=false;
 const toDef=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*cv.width/r.width,Y=(e.clientY-r.top)*cv.height/r.height,T=cv.__tf;if(!T)return null;const lx=(X-T.tx)/T.k,ly=(Y-T.ty)/T.k,car=T.car;return [(lx+car.cx)*car.f,ly+car.cy];};
 const move=e=>{const q=toDef(e);if(!q)return;ED.P=contourPt(type,q[0],q[1]);draw();};
 cv.onpointerdown=e=>{drag=true;try{cv.setPointerCapture(e.pointerId);}catch(_){}move(e);};
 cv.onpointermove=e=>{if(drag)move(e);};cv.onpointerup=cv.onpointercancel=()=>{drag=false;};
 $('wpR').onclick=()=>{SFX.click();if(SAVE.wpPos)delete SAVE.wpPos[type+'|'+g];ED.P=defaultPos(type,g,p);draw();};
 $('wpOk').onclick=()=>{SAVE.wpPos=SAVE.wpPos||{};SAVE.wpPos[type+'|'+g]=ED.P.map(v=>Math.round(v*10)/10);save();FH_wpPreview=null;hide('popg');buySnd();toast('Оружие переставлено!');try{refreshGarage();}catch(e){}};
 draw();};
function draw(){const cv=$('wpCv');if(!cv||!ED)return;const {type,g,p,P}=ED;FH_wpPreview={type,g,P};
 drawCarTo(cv,type,lookUp(type,p,{g}),99,p);FH_wpPreview=null;const T=cv.__tf;if(!T)return;const c=cv.getContext('2d'),car=T.car,X=v=>T.tx+(car.f*v[0]-car.cx)*T.k,Y=v=>T.ty+(v[1]-car.cy)*T.k;
 c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(255,210,63,.85)';outline(type).forEach(q=>{c.fillRect(X(q)-1.5,Y(q)-1.5,3,3);});
 c.beginPath();c.arc(X(P),Y(P),16,0,7);c.lineWidth=5;c.strokeStyle='#0d0e18';c.stroke();c.lineWidth=3;c.strokeStyle='#ffd23f';c.stroke();c.fillStyle='rgba(255,210,63,.35)';c.fill();}
// кнопка в окне выбора оружия
const _op=openPicker;openPicker=function(kind,type,p){_op(kind,type,p);try{if(kind!=='w')return;const g=SAVE.equip[type];if(!g||NOMOVE[g])return;
 const gr=$('wpgrid');const d=document.createElement('div');d.style.cssText='grid-column:1/-1;padding:2px';d.innerHTML='<button class="pxbtn yel2" id="wpMove" style="padding:7px 18px">📍 Передвинуть оружие на машине</button>';gr.insertBefore(d,gr.lastElementChild);
 $('wpMove').onclick=()=>{SFX.click();hide('wpick');openWpnPlace(type,p);};}catch(e){}};
})();
