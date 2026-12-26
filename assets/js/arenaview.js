/* ===== FALL HEAD — ВИД КОМПАКТНЫХ АРЕН =====
 Фон (тёмный стадион) + сплошная порода с дырой + толстый светящийся край склеены ОДИН раз в один холст: за кадр — одна картинка.
 Поверх каждый кадр рисуются только механизмы (их части тоже заготовлены картинками) и жидкость. */
(function(){
const M=window.MECH,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')';};
/* ---------- картинки: держим в памяти только нужную арену ---------- */
const mats={};let matV=0;
function mat(k){let o=mats[k];if(!o){o=mats[k]={im:new Image(),ok:false};o.im.onload=()=>{o.ok=true;matV++;};o.im.onerror=()=>{o.bad=true;};o.im.src='assets/arena/mat_'+k+'.jpg';}return o.ok?o.im:null;}
function dropOld(A){for(const k in BGS)if(k.startsWith('../arena/')&&!/_(sky|top)$/.test(k)&&k!==A.bg&&BGS[k])BGS[k]=undefined;}

/* детали механизмов: рисованные картинки; пока не загрузились — запасные, нарисованные кодом. picV входит в ключ склейки */
const PI={};let picV=0;function pic(k){let o=PI[k];if(!o){o=PI[k]={im:new Image(),ok:false};o.im.onload=()=>{o.ok=true;picV++;};o.im.src=k==='icicle'||k==='xgold'||k==='xred'||k==='xblue'||k==='xviol'?'assets/fall/'+k+'.png':'assets/arena/m_'+k+'.png';}return o.ok?o.im:null;}
/* ---------- склейка арены ---------- */
const CP={a:null,cv:null,s:0,v:''};
let BX0=-260,BY0=30,BY1=1180,BX1=1860;
/* камера близко и за скалу не выходит — держим в картинке только видимое: чётче при той же памяти */
const setB=A=>{const w=A.w||1600,t=typeof camMe==='function'&&camMe()!==null&&cv.width/cv.height>1.6;BX0=t?(A.wide?-20:-111):-260;BX1=t?w-(A.wide?-20:-111):w+260;BY0=t?A.yT-95:30;BY1=t?A.yB+205:1180;};
function paint(c,A,ar,s){setB(A);const mid=(A.w||1600)/2; // c уже в мировых координатах
 const im=bgImg(A.bg),mt=mat(A.mat),rim=M.RIM[A.mat],col=M.COL[A.mat];
 c.fillStyle='#0c0a1c';c.fillRect(BX0,BY0,BX1-BX0,BY1-BY0);
 if(im){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const w=A.w||1600,h=w*.5625;if(w>1600)c.drawImage(im,0,485-h/2,w,h);else c.drawImage(im,-64,74,1728,972);}
 else{const g=c.createLinearGradient(0,300,0,820);g.addColorStop(0,'#1a1236');g.addColorStop(1,'#0c0a1c');c.fillStyle=g;c.fillRect(0,BY0,A.w||1600,990);}
 // лёгкое затемнение: машины должны «выпрыгивать» из фона
 {const g=c.createLinearGradient(0,A.yT,0,A.yB);g.addColorStop(0,'rgba(6,5,18,.28)');g.addColorStop(.6,'rgba(6,5,18,.12)');g.addColorStop(1,'rgba(6,5,18,.42)');c.fillStyle=g;c.fillRect(BX0,BY0,BX1-BX0,BY1-BY0);}
 // тень породы на фон
 c.save();c.clip(ar.hole);c.lineJoin='round';for(const [w,a] of [[70,.10],[44,.13],[22,.18]]){c.lineWidth=w;c.strokeStyle='rgba(4,3,12,'+a+')';c.stroke(ar.edge);}c.restore();
 // порода
 const mass=new Path2D();mass.rect(BX0,BY0,BX1-BX0,BY1-BY0);mass.addPath(ar.hole);const both=[[mass,'evenodd'],[A.shelf&&pic(A.shelf)?new Path2D():ar.isl,'nonzero']];
 for(const [p,rule] of both){c.save();c.clip(p,rule);
  if(mt){const pt=c.createPattern(mt,'repeat');try{pt.setTransform(new DOMMatrix().scale(0.74));}catch(e){}c.fillStyle=pt;}else c.fillStyle=col;c.fillRect(BX0,BY0,BX1-BX0,BY1-BY0);
  c.lineJoin='round';c.lineCap='round';
  // у края порода светлая и тёплая, вглубь — темнее
  if(p===mass){const g=c.createRadialGradient(mid,560,420,mid,560,mid+350);g.addColorStop(0,'rgba(5,3,12,0)');g.addColorStop(1,'rgba(5,3,12,.62)');c.fillStyle=g;c.fillRect(BX0,BY0,BX1-BX0,BY1-BY0);}
  for(const [w,a] of [[120,.10],[92,.12],[66,.17],[46,.26]]){c.lineWidth=w;c.strokeStyle=rgba(rim[0],a);c.stroke(ar.edge);}
  c.lineWidth=31;c.strokeStyle=shade(rim[0],-0.32);c.stroke(ar.edge);
  c.lineWidth=25;c.strokeStyle=rim[0];c.stroke(ar.edge);
  // неровный светлый слой, как у породы на свету
  c.lineWidth=15;c.strokeStyle=shade(rim[0],0.38);c.stroke(ar.edge);c.setLineDash([9,13,17,8,5,15]);c.lineWidth=20;c.strokeStyle=rgba(rim[1],.45);c.stroke(ar.edge);c.setLineDash([]);
  c.lineWidth=9;c.strokeStyle=rim[1];c.stroke(ar.edge);c.lineWidth=3.5;c.strokeStyle='#fff';c.globalAlpha=.75;c.stroke(ar.edge);c.globalAlpha=1;
  c.restore();}
 // свечение края внутрь арены
 c.save();const air=new Path2D();air.addPath(ar.hole);air.addPath(ar.isl);c.clip(air,'evenodd');c.globalCompositeOperation='lighter';c.lineJoin='round';for(const [w,a] of [[34,.07],[18,.12],[8,.22]]){c.lineWidth=w;c.strokeStyle=rgba(rim[0],a);c.stroke(ar.edge);}c.restore();
 // подвесная полка — рисованная, на цепях до потолка
 if(A.shelf&&pic(A.shelf)){const P=A.isl[0],x0=P[0][0],x1=P[1][0],y=P[0][1],q=pic(A.shelf),w=x1-x0+12,h=w*q.height/q.width,top=y-h*.45;for(const f of [.075,.915])chain(c,x0-6+w*f,A.yT,x0-6+w*f,top+4,'link2');im_(c,A.shelf,(x0+x1)/2,top+h/2,w,h);if(A.shelf==='shelfn'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.drawImage(glowSpr('#c060ff'),x0-10,y+4,w+8,70);c.restore();}}
 decor(c,A,ar);}
/* мелкий неподвижный декор: снег на полу, щель пилы, стойки, цепи */
function decor(c,A,ar){const seg=ar.segs;
 if(A.snow){c.save();c.fillStyle='#fff';c.lineCap='round';c.lineJoin='round';c.strokeStyle='#ffffff';c.lineWidth=9;c.beginPath();let pen=false,lx=0;for(const s of seg){if(s.ny<-0.55){if(!pen||Math.abs(s.ax-lx)>2)c.moveTo(s.ax,s.ay+3);c.lineTo(s.bx,s.by+3);lx=s.bx;pen=true;}else pen=false;}c.stroke();c.strokeStyle='rgba(120,170,230,.5)';c.lineWidth=3;c.translate(0,8);c.stroke();c.restore();}
 for(const m of A.mech||[]){
  if(m.t==='saw'&&m.on&&pic('girder')){const x0=(m.x0||m.x)-m.r-6,x1=(m.x1||m.x)+m.r+6;girder(c,x0-14,834,x1+14,834,26);c.fillStyle='#07070d';c.fillRect(x0,817,x1-x0,8);}
  else if(m.t==='saw'&&m.on){const x0=(m.x0||m.x)-m.r-6,x1=(m.x1||m.x)+m.r+6;rrect(c,x0-12,817,x1-x0+24,30,6,'#2a2d38',4);rrect(c,x0,820,x1-x0,16,3,'#0a0a12',0);hazard(c,x0-10,838,x1-x0+20,7);}
  if(m.t==='saw'&&m.arm&&pic('mount')){im_(c,'mount',m.arm<0?-46:1646,m.y,76,81,0,m.arm>0);}
  else if(m.t==='saw'&&m.arm){const w=m.arm<0?-51:1651;rrect(c,w-32,m.y-34,64,68,9,'#3a3f4d',4);hazard(c,w-28,m.y+18,56,10);circ(c,w,m.y-6,13,'#14141f',3);}
  if(m.t==='ball'&&pic('shelf')){im_(c,'shelf',m.px,A.yT+4,92,28);}
  else if(m.t==='ball'){rrect(c,m.px-34,A.yT-6,68,16,5,'#3a3f4d',4);}
  if(m.t==='bar'&&m.seesaw&&pic('stand')){const sy=m.sy||822,h=sy-m.y+8;im_(c,'stand',m.x,sy-h/2+4,h*1.25,h);}
  else if(m.t==='bar'&&m.skin==='mill'&&pic('tower')){const h=818-m.y+46;c.save();im_(c,'tower',m.x,820-h/2+4,h*.72,h);c.restore();}
  else if(m.t==='bar'){if(m.seesaw){const sy=m.sy||822;poly(c,[[m.x-54,sy],[m.x-17,m.y-4],[m.x+17,m.y-4],[m.x+54,sy]],lgrad(c,m.y,sy,[[0,'#ffd23f'],[1,'#c8791a']]),4);for(const [k,f] of [[.3,'#e23a4a'],[.62,'#e23a4a']]){const y=m.y+(sy-m.y)*k,w=17+37*k;c.fillStyle=f;c.fillRect(m.x-w+2,y,2*w-4,11);}}
   else if(m.skin==='mill'){poly(c,[[m.x-46,818],[m.x-22,m.y],[m.x+22,m.y],[m.x+46,818]],lgrad(c,m.y,820,[[0,'#6f86b8'],[1,'#3a4a78']]),4);c.save();c.globalAlpha=.5;for(let y=m.y+20;y<812;y+=26){const w=22+24*(y-m.y)/(818-m.y);c.fillStyle='#26345c';c.fillRect(m.x-w+4,y,2*w-8,4);}c.restore();c.fillStyle='rgba(8,10,34,.42)';pathPoly(c,[[m.x-46,818],[m.x-22,m.y],[m.x+22,m.y],[m.x+46,818]]);c.fill();rrect(c,m.x-9,700,18,24,8,'#ffd97a',3);}}
  if(m.t==='press'&&im_(c,'shelf',m.x,A.yT+1,m.w+44,30));
  else if(m.t==='press'){rrect(c,m.x-m.w/2-16,A.yT-10,m.w+32,22,5,'#3a3f4d',4);hazard(c,m.x-m.w/2-12,A.yT+1,m.w+24,8);}
  if(m.t==='trap'){if(pic('girder')){girder(c,m.x0-44,m.y+11,m.x0+4,m.y+11,22);girder(c,m.x1-4,m.y+11,m.x1+44,m.y+11,22);}else [m.x0-26,m.x1].forEach(x=>{rrect(c,x,m.y-2,26,22,4,'#3a3f4d',4);});}
  if(m.t==='flame'&&pic('firepad')){const w=m.w*2.05,q=pic('firepad'),h=w*q.height/q.width;im_(c,'firepad',m.x,m.y-9+h/2,w,h);} // горелка вделана в пол, раструбы наверху
  if(m.t==='train'){if(pic('portal'))for(const x of [34,1566]){c.save();c.clip(ar.hole);im_(c,'portal',x,m.y-118,330,262);c.restore();}
   if(pic('rail')){const w=300,h=35;c.save();c.beginPath();c.rect(96,m.y-12,1408,60);c.clip();for(let x=96;x<1504;x+=w-1)im_(c,'rail',x+w/2,m.y+16,w,h);c.restore();}}
  if(m.t==='laser'&&pic('lrail')){const x0=m.x0-70,x1=m.x1+70,w=380,h=46;c.save();c.beginPath();c.rect(x0,A.yT-20,x1-x0,90);c.clip();for(let x=x0;x<x1;x+=w-1)im_(c,'lrail',x+w/2,A.yT+18,w,h);c.restore();}
  if(m.t==='beam'&&m.skin!=='lava'&&!pic('nozzle')){rrect(c,m.x-m.w/2-12,m.y-4,m.w+24,20,6,'#2a2d38',4);}
  if(m.t==='belt'&&m.air){[m.x0+60,m.x1-60].forEach(x=>{if(chain(c,x,A.yT,x,m.y+4,'link2'))return;c.strokeStyle='#14141f';c.lineWidth=9;c.beginPath();c.moveTo(x,m.y);c.lineTo(x,A.yT);c.stroke();c.strokeStyle='#6b7282';c.lineWidth=4;c.stroke();});}
  if(m.t==='drop'){m.xs.forEach(x=>{const y=M.floorAt&&m.cy?m.cy[m.xs.indexOf(x)]:A.yT;if(m.skin==='gift'&&im_(c,'shelf',x,y+2,60,18));else if(m.skin==='gift')rrect(c,x-26,y-6,52,14,4,'#3a3f4d',3.5);if(m.skin==='ball'&&!im_(c,'hub',x,y+5,13,13))circ(c,x,y+5,5,'#ffd23f',2.5);});
   if(m.skin==='ball'){const C=['#ff5a4a','#ffd23f','#4bb8ff','#6fe06a'];for(let i=0;i<m.xs.length-1;i++){const a=m.xs[i],b=m.xs[i+1];c.strokeStyle='#1d5a34';c.lineWidth=6;c.beginPath();c.moveTo(a,A.yT+6);c.quadraticCurveTo((a+b)/2,A.yT+46,b,A.yT+6);c.stroke();for(let q=1;q<5;q++){const t=q/5,x=a+(b-a)*t,y=A.yT+6+80*t*(1-t);if(!im_(c,['xred','xgold','xblue','xviol'][(q+i)%4],x,y+8,15,18.6))circ(c,x,y+5,5,C[(q+i)%4],2);}}}
   if(m.skin==='ice')for(const x of [430,475,565,610,705,755,845,900,990,1035,1125,1165])if(!(A.mech.some(z=>z.t==='press')&&Math.abs(x-800)<100))if(!im_(c,'icicle',x,A.yT+8+(x*7)%17*.5,15+(x*3)%7,30+(x*7)%17))poly(c,[[x-9,A.yT-2],[x+9,A.yT-2],[x,A.yT+16+(x*7)%17]],'#c9efff',2.5);}
  if(m.t==='spikes'&&pic('spikes')){const im=pic('spikes'),H=46,W0=H*im.width/im.height,n=Math.max(1,Math.round(m.w/W0)),w=m.w/n;c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.translate(m.x,m.y);if(m.d==='r')c.rotate(Math.PI/2);else if(m.d==='l'){c.translate(0,m.w);c.rotate(-Math.PI/2);}for(let i=0;i<n;i++)c.drawImage(im,i*w,-H+16,w,H);c.restore();}
  else if(m.t==='spikes'){c.save();const v=m.d==='r'||m.d==='l';c.translate(m.x,m.y);if(m.d==='r')c.transform(0,1,1,0,0,0);else if(m.d==='l')c.transform(0,1,-1,0,0,0);const up=m.d==='u'?-1:1,n=Math.round(m.w/22),w=m.w/n;for(let i=0;i<n;i++)poly(c,[[i*w+1,0],[i*w+w-1,0],[i*w+w/2,up*27]],lgrad(c,0,up*27,[[0,'#6a7488'],[1,'#f2f6ff']]),3);rrect(c,-4,v?-7:up>0?-7:0,m.w+8,8,2,'#3a3f4d',3);c.restore();}
 }}
function hazard(c,x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#ffd23f';c.fillRect(x,y,w,h);c.fillStyle=INK;c.beginPath();for(let i=x-h;i<x+w;i+=h*2.2){c.moveTo(i,y+h);c.lineTo(i+h,y+h);c.lineTo(i+h*2,y);c.lineTo(i+h,y);c.closePath();}c.fill();c.restore();}
function comp(){const A=G.A;setB(A);const want=cl(SC*(G.demo?1:(window.FH_camMax?FH_camMax():cam.z)),0.7,2.6),v=(bgImg(A.bg)?1:0)+'|'+(mat(A.mat)?1:0)+'|'+picV+'|'+BX0+'|'+BY0,lim=window.FH_lowMem?3.2e6:5.4e6; // 21 МБ: больше — телефон держит >40 МБ холстов, а браузер рисует каждый кадр в главном потоке
 if(CP.a===A&&CP.v===v&&Math.abs(CP.s0-want)/want<0.14)return CP;
 let s=want;const ar=(BX1-BX0)*(BY1-BY0);if(ar*s*s>lim)s=Math.sqrt(lim/ar);const o=CP.cv||(CP.cv=document.createElement('canvas'));o.width=Math.ceil((BX1-BX0)*s);o.height=Math.ceil((BY1-BY0)*s);const x=o.getContext('2d',{alpha:false});
 dropOld(A);M.ensure(A);if(A.shelf)pic(A.shelf);if(A.mech&&A.mech.some(m=>m.t==='press'))pic('rod');A.mech&&A.mech.forEach(m=>(m.t==='ball'?['shelf','link','link2',m.skin==='rock'?'ball':'ballc']:m.t==='bar'?m.seesaw?['stand','plank','hub']:m.skin==='mill'?['tower','mill','hub']:['sat','satarm']:m.t==='saw'?m.arm?['mount','girder','saw']:m.skin==='drum'?['drum']:['saw','girder','lamp']:m.t==='lift'?[m.skin==='ice'?'floe':'log']:m.t==='belt'?['belt','link2']:m.t==='beam'?['nozzle',m.skin==='lava'?'beaml':'beamn']:m.t==='trap'?['door','girder','hub','lamp']:m.t==='mines'?['mine']:m.t==='spikes'?['spikes']:m.t==='drop'?m.skin==='gift'?['shelf']:m.skin==='ball'?['hub','xred','xgold','xblue','xviol']:m.skin==='ice'?['icicle']:[]:m.t==='roll'?['snow']:m.t==='dsaw'?['shelf']:m.t==='steam'?['vent']:m.t==='magnet'?['magnet','shelf']:['axe','tesla','laser','fist','grind','train'].includes(m.t)?(m.t==='axe'?['axe','shelf']:m.t==='train'?['train','wagon','rail','portal']:m.t==='laser'?['laser','lrail']:[m.t]):m.t==='flame'?['firepad','fire']:m.t==='press'?[m.skin==='gate'?'gate':'press','shelf','lamp']:[]).forEach(pic));(A.sds||[]).forEach(k=>k==='swall'?pic('wallsp'):k==='saws'?(pic('bigsaw'),pic('girder')):k==='ceil'&&(pic('ceil'),pic('girder')));x.setTransform(s,0,0,s,-BX0*s,-BY0*s);paint(x,A,G.arena,s);CP.a=A;CP.v=v;CP.s=s;CP.s0=want;CP.col=shade(M.COL[A.mat],-0.62);return CP;}
const _db=drawBackground;drawBackground=function(c,t){if(!G.A.cap||!G.arena.cap){_db(c,t);return;}
 setB(G.A);if(c.canvas!==cv){c.save();M.ensure(G.A);c.beginPath();c.rect(BX0,BY0,BX1-BX0,BY1-BY0);c.clip();paint(c,G.A,G.arena,1);c.restore();return;}
 const R=comp(),x0=cam.x-W/2/cam.z-OX/SC/cam.z-10,y0=cam.y-H/2/cam.z-OY/SC/cam.z-10,x1=x0+cv.width/SC/cam.z+20,y1=y0+cv.height/SC/cam.z+20;
 if(x0<BX0||x1>BX1||y0<BY0||y1>BY1){c.fillStyle=R.col;c.fillRect(x0,y0,x1-x0,y1-y0);}
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';c.drawImage(R.cv,BX0,BY0,BX1-BX0,BY1-BY0);};

/* ---------- заготовленные картинки деталей ---------- */
const SP={};function spr(k,w,h,f){let o=SP[k];if(o)return o;o=SP[k]=document.createElement('canvas');o.width=w*2;o.height=h*2;const x=o.getContext('2d');x.scale(2,2);x.translate(w/2,h/2);x.lineJoin='round';f(x);o.W=w;o.H=h;return o;}
const put=(c,o,x,y,a)=>{c.save();c.translate(x,y);if(a)c.rotate(a);c.drawImage(o,-o.W/2,-o.H/2,o.W,o.H);c.restore();};
/* пила: рисованная, если загрузилась */
/* рисованные детали (Gemini): im — картинка по центру, girder — балка любой длины, chain — цепь */
const im_=(c,k,x,y,w,h,a,fl,ax,ay)=>{const q=pic(k);if(!q)return false;c.save();c.translate(x,y);if(a)c.rotate(a);if(fl)c.scale(-1,1);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(q,-w*(ax||.5),-h*(ay||.5),w,h);c.restore();return true;};
function girder(c,x0,y0,x1,y1,w){const q=pic('girder');if(!q)return false;const L=Math.hypot(x1-x0,y1-y0);if(L<2)return true;const T=w*q.height/q.width;c.save();c.translate(x0,y0);c.rotate(Math.atan2(y1-y0,x1-x0)-Math.PI/2);c.imageSmoothingEnabled=true;for(let y=L;y>0;y-=T){const h=Math.min(T,y);c.drawImage(q,0,(T-h)/T*q.height,q.width,h/T*q.height,-w/2,y-h,w,h+.6);}c.restore();return true;}
function chain(c,x0,y0,x1,y1,k){const q=pic(k||'link2');if(!q)return false;const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(L/15)),st=L/n;c.save();c.translate(x0,y0);c.rotate(Math.atan2(y1-y0,x1-x0)-Math.PI/2);c.imageSmoothingEnabled=true;for(let z=0;z<2;z++)for(let i=z;i<n;i+=2){const w=z?6:13;c.drawImage(q,-w/2,i*st-4,w,st+8);}c.restore();return true;}
window.GEAR={im:im_,girder,chain};
const putSaw=(c,r,x,y,a)=>{const im=pic('saw');if(!im)return put(c,sawS(r),x,y,a);const s=r+5;c.save();c.translate(x,y);c.rotate(a);c.imageSmoothingEnabled=true;c.drawImage(im,-s,-s,2*s,2*s);c.restore();};
const sawS=r=>spr('saw'+r,2*r+16,2*r+16,x=>{const n=Math.round(r/3.6);x.beginPath();for(let i=0;i<n;i++){const a=i*TAU/n,b=a+TAU/n;x.lineTo(Math.cos(a)*r*0.86,Math.sin(a)*r*0.86);x.lineTo(Math.cos(a+TAU/n*0.62)*(r+4),Math.sin(a+TAU/n*0.62)*(r+4));x.lineTo(Math.cos(b-0.02)*r*0.88,Math.sin(b-0.02)*r*0.88);}x.closePath();const g=x.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#f4f7ff');g.addColorStop(.45,'#a9b3c6');g.addColorStop(.55,'#8590a6');g.addColorStop(1,'#d5dcec');x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();
 x.strokeStyle='rgba(20,20,31,.28)';x.lineWidth=2;for(const q of [.72,.55]){x.beginPath();x.arc(0,0,r*q,0,TAU);x.stroke();}for(let i=0;i<5;i++){const a=i*TAU/5;x.beginPath();x.arc(Math.cos(a)*r*.5,Math.sin(a)*r*.5,r*.085,0,TAU);x.fillStyle='#14141f';x.fill();}
 circ(x,0,0,r*.24,'#e23a3a',3.5);circ(x,0,0,r*.09,'#ffd23f',2.5);});
const drumS=r=>spr('drum'+r,2*r+12,2*r+12,x=>{x.beginPath();for(let i=0;i<12;i++){const a=i*TAU/12;x.lineTo(Math.cos(a-.17)*r*.82,Math.sin(a-.17)*r*.82);x.lineTo(Math.cos(a-.08)*(r+1),Math.sin(a-.08)*(r+1));x.lineTo(Math.cos(a+.08)*(r+1),Math.sin(a+.08)*(r+1));x.lineTo(Math.cos(a+.17)*r*.82,Math.sin(a+.17)*r*.82);}x.closePath();x.fillStyle=lgrad(x,-r,r,[[0,'#8d95a6'],[1,'#464c5c']]);x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();circ(x,0,0,r*.5,'#ff9a2a',3.5);circ(x,0,0,r*.2,'#2a2d38',3);x.fillStyle='rgba(20,20,31,.4)';x.fillRect(-3,-r*.48,6,r*.96);});
const ballS=(r,k)=>spr('ball'+k+r,2*r+14,2*r+14,x=>{if(k==='rock'){const P=[];for(let i=0;i<11;i++){const a=i*TAU/11,q=r*(0.93+0.1*M.hash(i+3));P.push([Math.cos(a)*q,Math.sin(a)*q]);}poly(x,P,lgrad(x,-r,r,[[0,'#d79a5a'],[1,'#6a3a1c']]),4.5);x.fillStyle='rgba(60,28,12,.55)';[[-14,-10,20,6],[8,6,18,7],[-22,14,14,5],[4,-24,12,5]].forEach(q=>x.fillRect(...q));x.fillStyle='rgba(255,226,170,.6)';x.fillRect(-20,-24,16,5);x.fillRect(-26,-17,7,5);}
 else if(k==='snow'){circ(x,0,0,r,lgrad(x,-r,r,[[0,'#ffffff'],[.55,'#e2f0ff'],[1,'#8fb8e8']]),4.5);x.fillStyle='rgba(110,160,220,.55)';[[-24,8,20,6],[6,16,24,6],[-8,-14,14,5],[18,-8,12,5],[-32,-8,9,5]].forEach(q=>x.fillRect(...q));x.fillStyle='#5a3a22';x.fillRect(12,-30,16,4);x.fillRect(-28,22,12,4);x.fillStyle='#fff';x.fillRect(-22,-28,18,7);}
 else{circ(x,0,0,r,'#ffd23f',4.5);x.save();x.beginPath();x.arc(0,0,r-2,0,TAU);x.clip();x.fillStyle='#e2304a';for(let i=0;i<6;i+=2){x.beginPath();x.moveTo(0,0);x.arc(0,0,r,i*TAU/6,(i+1)*TAU/6);x.fill();}x.restore();x.lineWidth=4.5;x.strokeStyle=INK;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke();star(x,0,0,r*.5,'#fff');x.lineWidth=3;x.stroke();}});
const dropS=(k,i)=>k==='ice'?spr('dice',44,74,x=>poly(x,[[-17,-32],[17,-32],[7,2],[0,34],[-8,4]],lgrad(x,-32,34,[[0,'#ffffff'],[1,'#6fc4ff']]),4)):k==='ball'?spr('dball'+(i%4),66,78,x=>{const cc=['#ff4b4b','#ffd23f','#3fa8ff','#b05cf0'][i%4];rrect(x,-8,-36,16,12,3,'#ffd23f',3);circ(x,0,2,26,lgrad(x,-26,28,[[0,shade(cc,.35)],[.5,cc],[1,shade(cc,-.45)]]),4);x.fillStyle='rgba(255,255,255,.8)';x.fillRect(-15,-13,9,9);x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-23,2,46,6);}):spr('dgift'+(i%4),64,66,x=>{const cc=['#ff5a4a','#2e82f0','#3cab58','#b05cf0'][i%4];rrect(x,-25,-18,50,44,5,lgrad(x,-18,26,[[0,shade(cc,.2)],[1,shade(cc,-.3)]]),4);x.fillStyle='#ffe27a';x.fillRect(-5,-16,10,40);x.fillRect(-23,-4,46,8);circ(x,-9,-23,8,'#ffd23f',3);circ(x,9,-23,8,'#ffd23f',3);});
const mineS=()=>spr('mine',56,56,x=>{for(let i=0;i<8;i++){x.save();x.rotate(i*TAU/8+.2);poly(x,[[-4,-14],[4,-14],[0,-26]],'#c9d2e2',2.5);x.restore();}circ(x,0,0,17,lgrad(x,-17,17,[[0,'#59627a'],[1,'#1d2130']]),4);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(-9,-10,7,5);});
const armS=(L,h,k)=>spr('arm'+k+L,2*L+14,k==='mill'?74:k==='sat'?70:h+16,x=>{
 if(k==='mill'){[-1,1].forEach(s=>{const a=s>0?34:-L,w=L-34;x.save();rrect(x,a,s>0?-31:7,w,24,3,'#dff0ff',3.5);x.fillStyle='#7fb6ee';for(let q=a+14;q<a+w-6;q+=22)x.fillRect(q,s>0?-29:9,4,20);x.restore();});rrect(x,-L,-h/2,2*L,h,6,lgrad(x,-h/2,h/2,[[0,'#ffffff'],[.5,'#a8d8ff'],[1,'#4a90d8']]),4);x.fillStyle='rgba(255,255,255,.8)';x.fillRect(-L+8,-h/2+3,2*L-16,3);}
 else if(k==='sat'){[-1,1].forEach(s=>{const a=s>0?52:-L,w=L-52;rrect(x,a,-24,w,48,4,'#23408e',4);x.fillStyle='#4f86ff';for(let q=0;q<4;q++)for(let r=0;r<2;r++)x.fillRect(a+5+q*(w-8)/4,-19+r*20,(w-8)/4-4,16);});rrect(x,-L,-h/2+4,2*L,h-8,4,'#c9cbe0',3.5);}
 else{rrect(x,-L,-h/2,2*L,h,6,lgrad(x,-h/2,h/2,[[0,'#ffd98a'],[1,'#b8691f']]),4);for(let q=-L+6;q<L-20;q+=40){x.fillStyle='#e2304a';x.fillRect(q,-h/2+3,18,h-6);}x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-L+6,-h/2+3,2*L-12,3);[-1,1].forEach(s=>circ(x,s*(L-10),0,5,'#fff',2.5));}});
const liftS=(w,h,k)=>spr('lift'+k+w,w+10,h+26,x=>{const a=-w/2,b=-h/2;if(k==='ice'){poly(x,[[a,b],[-a,b],[-a-8,b+h],[-a-34,b+h+9],[a+40,b+h+9],[a+8,b+h]],lgrad(x,b,b+h+9,[[0,'#ffffff'],[.35,'#c8ecff'],[1,'#58a8e8']]),4);x.fillStyle='#fff';x.fillRect(a+6,b+2,w-12,5);x.fillStyle='rgba(60,130,200,.4)';x.fillRect(a+30,b+12,26,3);x.fillRect(a+90,b+15,34,3);}
 else{rrect(x,a,b,w,h,h/2,lgrad(x,b,b+h,[[0,'#d99a55'],[.5,'#9a5c2a'],[1,'#5e3315']]),4);x.fillStyle='rgba(50,24,8,.5)';for(let i=0;i<5;i++)x.fillRect(a+18+i*28,b+8+(i%3)*5,18,3);circ(x,a+13,0,h/2-1,'#f0c98a',3.5);x.strokeStyle='#a86a34';x.lineWidth=2.5;x.beginPath();x.arc(a+13,0,5,0,TAU);x.stroke();}});
function lamp(){} // красные мигалки — это тоже предупреждения, их больше нет

/* ---------- время для картинки у гостя: ровное, даже когда снимки приходят редко ---------- */
let vT=0,vL=0;const vis=[];
function drawT(){const h=G.hz,n=performance.now(),d=Math.min(0.1,(n-vL)/1000);vL=n;if(!(G.net&&G.net.role==='guest'))return vT=h.mt;if(!paused&&G.state!=='count')vT+=d*(G.timeScale||1)*(G.hitStop>0?0.08:1);const e=h.mt-vT;vT+=Math.abs(e)>0.4?e:e*0.12;return vT;}
let T=0,dT=0,visA=null;
/* ---------- за машинами ---------- */
const _da=drawArena;drawArena=function(c){if(!G.A.cap||!G.arena.cap){_da(c);return;}if(!G.hz||!G.hz.m)return;M.ensure(G.A);{const T0=T;T=drawT();dT=cl(T-T0,0,.1);if(visA!==G.arena||T<T0-.3){visA=G.arena;vis.length=0;dT=0;}}const t=T,ms=M.M(),A=G.A;LIQ.back(c,A,t);
 for(let i=0;i<ms.length;i++){const m=ms[i],p=M.place(i,t);
  switch(m.t){
  case 'saw':if(m.on){const w=p.on===1;if(p.e>0.02){c.save();c.beginPath();c.rect(p.x-120,500,240,322);c.clip();putSaw(c,m.r,p.x,p.y,(m.dir||(p.vx<0?-1:1))*t*13);c.restore();}
     lamp(c,(m.x0||m.x)-m.r-34,810,w||p.on===2,t);lamp(c,(m.x1||m.x)+m.r+34,810,w||p.on===2,t);}
    else if(m.arm){const al=M.away('saws');if(al<.03)break;c.globalAlpha=Math.min(1,al*1.4);const w=m.arm<0?-51:1651;if(!girder(c,w,p.y,p.x,p.y,24)){c.fillStyle=INK;c.fillRect(Math.min(w,p.x),p.y-10,Math.abs(p.x-w),20);c.fillStyle='#7d8698';c.fillRect(Math.min(w,p.x),p.y-6,Math.abs(p.x-w),12);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(Math.min(w,p.x),p.y-5,Math.abs(p.x-w),3);}putSaw(c,m.r,p.x,p.y,-m.arm*t*11);c.globalAlpha=1;}
    break;
  case 'beam':beamDraw(c,m,p,t,A);break;
  case 'grind':im_(c,'grind',m.x,m.y,2*m.r+10,2*m.r+10,p.a,m.dir<0);break;
  case 'dsaw':if(p.e>.005){c.save();c.beginPath();c.rect(-60,A.yT-4,1720,900);c.clip();for(const d of [-9,9]){c.beginPath();c.moveTo(p.x+d,A.yT-10);c.lineTo(p.x+d*.6,p.y);c.lineWidth=8;c.strokeStyle='#14141f';c.stroke();c.lineWidth=4;c.strokeStyle='#8d96a6';c.stroke();c.setLineDash([5,9]);c.lineWidth=4;c.strokeStyle='#c9d2de';c.stroke();c.setLineDash([]);}putSaw(c,m.r,p.x,p.y,t*13);c.restore();}im_(c,'shelf',m.x,A.yT+3,110,30);break;
  case 'steam':im_(c,'vent',m.x,m.y||824,m.w*1.45,40);break;
  case 'magnet':im_(c,'shelf',m.x,A.yT+3,96,28);im_(c,'magnet',m.x,A.yT+58+(p.on?Math.sin(t*50)*(p.on===1?2:1):0),118,98);if(p.e>0){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#6ad0ff';for(let i=0;i<4;i++){const f=1-((t*1.5+i/4)%1);c.globalAlpha=.55*p.e*(1-f);c.lineWidth=5;c.beginPath();c.ellipse(m.x,A.yT+110+f*430,60+f*120,14+f*16,0,0,Math.PI*2);c.stroke();}c.restore();}break;
  case 'axe':{if(p.e<.03)break;const q=pic('axe');if(!q)break;const L=m.L+m.r+4,k=236/q.width,hd=q.height*.52,rg=q.height*.17,hh=(q.height-hd)*k;c.save();c.beginPath();c.rect(-60,A.yT-6,1720,900);c.clip();c.translate(m.px,A.yT+(m.L+90)*p.e-90-m.L);c.rotate(-p.a);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';/* кольцо, рукоять нужной длины и лезвие — отдельно, чтобы не растягивалось */c.drawImage(q,0,rg,q.width,hd-rg,-118,rg*k-6,236,L-hh-rg*k+8);c.drawImage(q,0,0,q.width,rg,-118,-8,236,rg*k);c.drawImage(q,0,hd,q.width,q.height-hd,-118,L-hh,236,hh);c.restore();im_(c,'shelf',m.px,A.yT+3,96,28);break;}
  case 'tesla':for(const x of [m.x0-22,m.x1+22]){im_(c,'tesla',x,m.y-46,74,100);if(p.on){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=p.on===2?.95:.35+.25*Math.sin(t*26);c.drawImage(glowSpr('#48c8ff'),x-60,m.y-m.h-62,120,120);c.restore();}}break;
  case 'laser':c.save();c.fillStyle='#23262f';c.fillRect(m.x0-50,A.yT+2,m.x1-m.x0+100,9);c.fillStyle='#59616f';c.fillRect(m.x0-50,A.yT+3,m.x1-m.x0+100,3);c.restore();{const xx=p.on===0?(vis[i]===undefined?p.x:vis[i]):p.x;vis[i]=vis[i]===undefined?xx:vis[i]+(p.x-vis[i])*(p.on?1:1-Math.exp(-3*dT));im_(c,'laser',vis[i],A.yT+44,66,82);}break;
  case 'fist':{const q=pic('fist');if(!q)break;const back=m.x-m.s*70,len=Math.abs(p.x-back)+m.r+4,h=2*m.r+14,gw=h*1.12;c.save();c.translate(p.x,p.y);c.scale(m.s,1);c.imageSmoothingEnabled=true;const u=q.width*.52,sc=h/q.height;c.beginPath();c.rect(-len,-h,len+m.r+30,2*h);c.clip();c.drawImage(q,0,0,u,q.height,-len+m.r,-h/2,Math.max(10,len-gw*.62),h);c.drawImage(q,u,0,q.width-u,q.height,m.r+8-(q.width-u)*sc,-h/2,(q.width-u)*sc,h);c.restore();break;}
  case 'train':{if(!p.on)break;const mid=800;if(p.on===1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5+.2*Math.sin(t*9);const x=p.k>0?70:1530;c.drawImage(glowSpr('#ffe08a'),x-230,m.y-270,460,400);c.restore();break;}
    const q=pic('train'),v=pic('wagon');if(!q||!v)break;const w=520,h=w*q.height/q.width,vw=(m.L-500)/m.cars,vh=vw*v.height/v.width,hx=m.L/2-w/2+10;c.save();if(G.arena.hole)c.clip(G.arena.hole);c.translate(p.x,m.y+6);c.scale(p.k,1);c.imageSmoothingEnabled=true;for(let i=m.cars-1;i>=0;i--){const x=m.L/2-500-vw*(i+1);if(Math.abs(p.x+p.k*(x+vw/2)-800)<800+vw)c.drawImage(v,x-6,-vh,vw+12,vh);}c.drawImage(q,hx-w/2,-h,w,h);c.globalCompositeOperation='lighter';c.globalAlpha=.8;c.drawImage(glowSpr('#ffe08a'),m.L/2-90,-h*.5-90,260,180);c.restore();break;}
  case 'bar':if(m.seesaw){vis[i]=vis[i]===undefined||!G.net?p.a:vis[i]+(p.a-vis[i])*(1-Math.exp(-36*dT));if(im_(c,'plank',m.x+Math.sin(vis[i])*2,m.y-2,2*m.L+10,50,vis[i]))im_(c,'hub',m.x,m.y,26,26,vis[i]);else{put(c,armS(m.L,m.h,m.skin),m.x,m.y,vis[i]);circ(c,m.x,m.y,8,'#e2304a',3.5);}}
    else if(m.skin==='mill'&&pic('mill')&&pic('hub')){for(let q=0;q<2;q++)im_(c,'mill',m.x,m.y,2*m.L+12,122,p.a+q*Math.PI/2);im_(c,'hub',m.x,m.y,62,62,p.a);}
    else if(m.skin==='sat'&&pic('satarm')&&pic('sat')){im_(c,'satarm',m.x,m.y,2*m.L+10,43,p.a);im_(c,'sat',m.x,m.y,86,91,p.a,false,.516,.546);if(Math.floor(t*2)%2){c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#ff4030'),m.x-22,m.y-22,44,44);c.restore();}}
    else{const n=m.n===4?2:1;for(let q=0;q<n;q++)put(c,armS(m.L,m.h,m.skin),m.x,m.y,p.a+q*Math.PI/2);circ(c,m.x,m.y,m.skin==='sat'?30:20,m.skin==='sat'?'#e4e6f5':'#ffd23f',4.5);if(m.skin==='sat'){circ(c,m.x,m.y,13,'#2a3a7a',3.5);circ(c,m.x+4,m.y-4,4,Math.floor(t*2)%2?'#ff3b30':'#5a1414',2);}else circ(c,m.x,m.y,8,'#c8791a',3);}break;
  case 'ball':{if(p.e<.06)break;const a=[m.px,m.py],rg=m.skin==='rock'?m.r+32:m.r+17;if(p.e<1&&G.arena.hole){c.save();c.clip(G.arena.hole);}if(!chain(c,a[0],a[1],p.x-Math.sin(p.a)*rg,p.y-Math.cos(p.a)*rg,m.skin==='rock'?'link2':'link')){c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(p.x,p.y);c.stroke();c.strokeStyle=m.skin==='rock'?'#c9a06a':'#ffd23f';c.lineWidth=5;c.stroke();c.setLineDash([7,9]);c.strokeStyle='rgba(40,20,10,.55)';c.lineWidth=5;c.stroke();c.setLineDash([]);}const bk=m.skin==='rock'?'ball':'ballc';if(pic(bk)){const im=pic(bk),w=2*m.r+6,h=w*im.height/im.width;c.save();c.translate(p.x,p.y);c.rotate(-p.a);c.drawImage(im,-w/2,m.r+3-h,w,h);c.restore();}else put(c,ballS(m.r,m.skin),p.x,p.y,-p.a);if(p.e<1&&G.arena.hole)c.restore();break;}
  case 'roll':softShadow(c,p.x,p.y+m.r,m.r*1.1,8,.35);if(!im_(c,'snow',p.x,p.y,2*m.r*1.02,2*m.r*1.02,p.a))put(c,ballS(m.r,'snow'),p.x,p.y,p.a);break;
  case 'belt':beltDraw(c,m,p,t,i);break;
  case 'lift':if(m.skin==='ice'?im_(c,'floe',p.x,p.y+22,m.w+22,62):im_(c,'log',p.x,p.y+m.h/2,m.w+12,46))break;put(c,liftS(m.w,m.h,m.skin),p.x,p.y+m.h/2,0);break;
  case 'press':pressDraw(c,m,p,t,A);break;
  case 'trap':{const s=G.hz.m[i],a=(vis[i]=vis[i]===undefined?s.a:vis[i]+(s.a-vis[i])*(1-Math.exp(-26*dT)))*1.45,w=(m.x1-m.x0)/2;[[m.x0,1],[m.x1,-1]].forEach(([x,d])=>{c.save();c.translate(x,m.y);c.rotate(d*a);c.scale(d,1);if(!im_(c,'door',w/2-1,12.5,w+2,27)){rrect(c,0,0,w,16,3,lgrad(c,0,16,[[0,'#c9ced8'],[1,'#6b7080']]),4);hazard(c,4,4,w-8,6);}c.restore();if(!im_(c,'hub',x,m.y+9,17,17,d*a))circ(c,x,m.y+8,6,'#2a2d38',3);});lamp(c,m.x0-30,m.y-10,s.wr||s.o,t);lamp(c,m.x1+30,m.y-10,s.wr||s.o,t);break;}
  }}};
function beltDraw(c,m,p,t,i){const y=m.y-3,h=m.air?29:17,L=m.x1-m.x0,off=vis[i]=((vis[i]||0)+p.vx*dT)%36,q=((off%36)+36)%36;if(!im_(c,'belt',(m.x0+m.x1)/2,y+(m.air?22:25),L+6,m.air?46:52))rrect(c,m.x0,y,L,h,h/2,'#23262f',4);c.save();c.beginPath();c.rect(m.x0+8,y+2,L-16,m.air?9:12);c.clip();const d=p.vx<0?-1:1;c.fillStyle=p.on&&Math.floor(t*7)%2?'#ff5a3a':'#ffd23f';c.beginPath();for(let x=m.x0-36+q;x<m.x1+36;x+=36){c.moveTo(x-d*7,y+2);c.lineTo(x+d*4,y+7);c.lineTo(x-d*7,y+12);c.lineTo(x-d*1,y+12);c.lineTo(x+d*10,y+7);c.lineTo(x-d*1,y+2);c.closePath();}c.fill();c.restore();
 if(m.air&&!pic('belt'))for(let x=m.x0+18;x<m.x1-8;x+=34){circ(c,x,y+19,6,'#8a92a4',2.5);}
 c.fillStyle='rgba(255,255,255,.35)';c.fillRect(m.x0+10,y+1,L-20,2);}
function pressDraw(c,m,p,t,A){const y=p.y,w=m.w,x0=m.x-w/2,top=A.yT+4;if(m.skin==='gate'&&pic('gate')){const q=pic('gate'),W=w+14,H=W*q.height/q.width,x=m.x-W/2;c.save();c.beginPath();c.rect(x-10,top-6,W+20,900);c.clip();c.imageSmoothingEnabled=true;const s0=q.height*.17,s1=q.height*.60,hh=(s1-s0)/q.width*W;for(let yy=y-H*.80;yy>top-hh;yy-=hh)c.drawImage(q,0,s0,q.width,s1-s0,x,yy-hh+H*.03,W,hh+.6);c.drawImage(q,0,s0,q.width,q.height-s0,x,y-H*.83,W,H*.83);c.restore();}
 else if(m.skin==='gate'){for(let q=0;q<5;q++){const x=x0+8+q*(w-16)/4;c.fillStyle=INK;c.fillRect(x-7,top,14,y-top-12);c.fillStyle='#8fa6d0';c.fillRect(x-4,top,8,y-top-14);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x-3,top,2,y-top-14);poly(c,[[x-8,y-20],[x+8,y-20],[x,y+1]],'#eaf4ff',3);}for(let yy=y-34;yy>top;yy-=46)rrect(c,x0,yy,w,10,3,'#6a80b0',3);}
 else if(pic('press')){const im=pic('press'),h=w*im.height/im.width*1.02;c.save();c.beginPath();c.rect(x0-20,top-4,w+40,900);c.clip();const pw=w*.3;if(y-h>top){if(pic('rod')){const R=pic('rod'),W=44,L=W*R.width/R.height;c.save();c.translate(m.x,y-h+16);c.rotate(Math.PI/2);c.imageSmoothingEnabled=true;c.drawImage(R,-L,-W/2,L,W);c.restore();}else{c.fillStyle=INK;c.fillRect(m.x-pw/2,top,pw,y-h-top+4);c.fillStyle='#59616f';c.fillRect(m.x-pw/2+3,top,pw-6,y-h-top+4);c.fillStyle='#8d96a6';c.fillRect(m.x-pw/2+7,top,8,y-h-top+4);}}c.drawImage(im,x0-3,y-h+2,w+6,h);c.restore();}
 else{[-1,1].forEach(s=>{c.fillStyle=INK;c.fillRect(m.x+s*34-10,top,20,Math.max(0,y-52-top));c.fillStyle='#c9ced8';c.fillRect(m.x+s*34-6,top,12,Math.max(0,y-52-top));});if(y>top+8){const yy=Math.max(top,y-56);rrect(c,x0,yy,w,y-yy,6,lgrad(c,y-56,y,[[0,'#ff6a4a'],[1,'#a8241a']]),4.5);if(y-yy>20)hazard(c,x0+5,y-15,w-10,11);}}
 lamp(c,x0-14,A.yT+17,p.on,t,1);lamp(c,x0+w+14,A.yT+17,p.on,t,1);}
function bolt(c,x0,y0,x1,y1,am,sd,n){c.beginPath();c.moveTo(x0,y0);for(let i=1;i<n;i++){const f=i/n;c.lineTo(x0+(x1-x0)*f+(M.hash(sd*31+i)-.5)*am*.5,y0+(y1-y0)*f+(M.hash(sd*17+i*7)-.5)*am*2*Math.sin(Math.PI*f));}c.lineTo(x1,y1);c.stroke();}
function zap(c,m,p,t,A){c.save();c.lineCap='round';c.lineJoin='round';c.globalCompositeOperation='lighter';
 if(m.t==='tesla'){const y=m.y-m.h,k=(t*22)|0;if(p.on===1){c.globalAlpha=.6;c.strokeStyle='#8fe6ff';c.lineWidth=2;for(const [x,d] of [[m.x0-22,1],[m.x1+22,-1]])bolt(c,x,y,x+d*(30+40*M.hash(k)),y-10+30*M.hash(k+4),16,k+d,4);}
  else{c.globalAlpha=p.e;for(const [w,col,q] of [[16,'rgba(60,150,255,.35)',0],[7,'#58c4ff',0],[3,'#ffffff',0],[2.5,'#a8ecff',1],[2,'#58c4ff',2]]){c.lineWidth=w;c.strokeStyle=col;bolt(c,m.x0-22,y,m.x1+22,y,q?26:15,k+q*9,12);}}}
 else if(m.t==='laser'){const y0=A.yT+80;if(p.on===1){c.globalAlpha=.35;c.strokeStyle='#ff5a5a';c.lineWidth=2;c.setLineDash([8,12]);c.beginPath();c.moveTo(p.x,y0);c.lineTo(p.x,p.yb);c.stroke();}
  else{c.globalAlpha=p.e;for(const [w,col] of [[30,'rgba(255,40,40,.18)'],[14,'rgba(255,60,60,.55)'],[5,'#ffffff']]){c.lineWidth=w*(1+.12*Math.sin(t*40));c.strokeStyle=col;c.beginPath();c.moveTo(p.x,y0);c.lineTo(p.x,p.yb);c.stroke();}c.drawImage(glowSpr('#ff5a3a'),p.x-60,p.yb-50,120,90);for(let i=0;i<8;i++){const f=(t*3+i*.137)%1,a=-Math.PI*M.hash(i+((t*3+i*.137)|0)*9);c.globalAlpha=(1-f)*p.e;c.fillStyle=i&1?'#ffd23f':'#fff';c.fillRect(p.x+Math.cos(a)*f*70-2,p.yb+Math.sin(a)*f*60-2,5,5);}}}
 else if(m.t==='steam'){c.globalCompositeOperation='source-over';const Y=820,H=m.len*(p.on===2?p.e:.12);for(let i=0;i<14;i++){const f=(t*(p.on===2?2.2:1)+i/14)%1,s=(26+f*62)*(p.on===2?1:.45),x=m.x+Math.sin(i*5.1+t*3)*m.w*(.12+f*.3);c.globalAlpha=.5*(1-f*f)*(p.on===2?p.e:.7);c.drawImage(glowSpr(i%3?'#ffffff':'#bfe6ff'),x-s,Y-f*H-s,2*s,2*s);}}
 else{const im=window.SHOT_IMG&&SHOT_IMG.flame;if(p.on===1){for(let i=0;i<6;i++){const f=(t*2+i/6)%1;c.globalAlpha=(1-f)*.8;c.fillStyle=i&1?'#ffd23f':'#ff7a1a';c.fillRect(m.x+Math.sin(i*7)*m.w*.3-3,m.y-f*60,6,9);}}
  else{const H=m.len*p.e,w=m.w*.5;c.globalAlpha=.6;c.drawImage(glowSpr('#ff6a1a'),m.x-w*3.6,m.y-H-50,w*7.2,H+90);c.globalCompositeOperation='source-over';c.globalAlpha=1;const fi=pic('fire');
   if(fi){const n=(t*14)|0,W=m.w*1.9;for(const [dx,hk,o] of [[-m.w*.44,.74,1],[m.w*.44,.78,3],[0,1.06,0]]){const fr=(n+o)%4,fw=fi.width/4,wv=1+.05*Math.sin(t*23+o);c.save();c.translate(m.x+dx,m.y+2);c.scale(((n>>2)+o)&1?-1:1,1);c.drawImage(fi,fr*fw+1,0,fw-2,fi.height,-W*hk/2,-H*hk*wv,W*hk,H*hk*wv);c.restore();}}
   else for(const [k,col] of [[1,'#e23a10'],[.76,'#ff7a1a'],[.5,'#ffc23a'],[.25,'#fff6c0']]){c.fillStyle=col;c.beginPath();const n=9,hh=H*(.55+.45*k);c.moveTo(m.x-w*k*.6,m.y+4);for(let i=1;i<=n;i++){const f=i/n;c.lineTo(m.x-w*k*(Math.sin(Math.PI*Math.min(1,f*.82+.18))*1.25)+Math.sin(f*7-t*17)*7*f,m.y-hh*f);}for(let i=n-1;i>=1;i--){const f=i/n;c.lineTo(m.x+w*k*(Math.sin(Math.PI*Math.min(1,f*.82+.18))*1.25)+Math.sin(f*7-t*17+1)*7*f,m.y-hh*f);}c.lineTo(m.x+w*k*.6,m.y+4);c.closePath();c.fill();}}}
 c.restore();}
const BC={beam:'120,220,255',neon:'255,90,220',lava:'255,130,30'};
function beamDraw(c,m,p,t,A){const top=A.yT+(m.skin==='lava'?8:30),w=m.w,q=BC[m.skin];
 if(m.skin!=='lava'&&im_(c,'nozzle',m.x,m.y+9,w+44,46)){if(p.on){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=p.on===1?(Math.floor(t*7)%2?.8:.3):1;c.drawImage(glowSpr('#ff5adc'),m.x-w*.7,m.y-34,w*1.4,70);c.restore();}}
 else if(m.skin!=='lava'){c.fillStyle=p.on?'rgb('+q+')':'#5a2a5a';c.globalAlpha=p.on===1?(Math.floor(t*7)%2?1:.4):1;c.fillRect(m.x-w/2,m.y-1,w,6);c.globalAlpha=1;}
 else{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6+.3*Math.sin(t*5);c.drawImage(glowSpr('#ff8a2a'),m.x-52,m.y-46,104,84);c.restore();c.fillStyle='#ffd23f';c.fillRect(m.x-24,m.y-1,48,8);}
 if(p.on===1){for(let i=0;i<7;i++){const f=((t*1.6+i/7)%1);c.globalAlpha=(1-f)*.9;c.fillStyle=i&1?'#fff':'rgb('+q+')';const x=m.x+Math.sin(i*9.1)*w*.4;c.fillRect(x-3,m.y-f*130,6,10);}c.globalAlpha=1;}
 if(p.e>0.01){const hh=(m.y-top)*p.e,y0=m.y-hh;if(pic(m.skin==='lava'?'beaml':'beamn')){beamPic(c,m,t,y0,hh);return;}if(m.skin==='lava'){lavaJet(c,m,t,y0,hh);return;}c.save();c.globalCompositeOperation='lighter';const g=c.createLinearGradient(0,y0,0,m.y);g.addColorStop(0,'rgba('+q+',.12)');g.addColorStop(1,'rgba('+q+',.75)');c.fillStyle=g;c.beginPath();const k=m.skin==='lava'?.55:.62;c.moveTo(m.x-w*k,y0);c.lineTo(m.x+w*k,y0);c.lineTo(m.x+w*.44,m.y);c.lineTo(m.x-w*.44,m.y);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(m.x-w*.16,y0,w*.32,hh);
   for(let i=0;i<14;i++){const f=((t*(1.3+(i%4)*.35)+i*.137)%1);c.globalAlpha=1-f*.7;c.fillStyle=m.skin==='lava'?(i%3?'#ffd23f':'#ff6a1a'):(i%3?'#ffffff':'rgb('+q+')');const s=m.skin==='lava'?7:4;c.fillRect(m.x+Math.sin(i*5.3+t)*w*.4-s/2,m.y-f*hh,s,s*2.4);}c.restore();}}

/* столб энергии и лавы — рисованная лента, бежит снизу вверх */
function beamPic(c,m,t,y0,hh){const lv=m.skin==='lava',q=pic(lv?'beaml':'beamn'),w=m.w*(lv?1.05:.95),h=w*q.height/q.width,o=(t*(lv?620:900))%h;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.drawImage(glowSpr(lv?'#ff6a1a':'#c05aff'),m.x-w*1.7,y0-40,w*3.4,hh+90);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const k=1+.05*Math.sin(t*31);c.beginPath();c.rect(m.x-w,y0,w*2,hh);c.clip();for(let y=m.y-o;y>y0-h;y-=h)c.drawImage(q,m.x-w*k/2,y,w*k,h+1);c.drawImage(q,m.x-w*k/2,m.y-o+h-1,w*k,h+1);c.restore();
 if(lv){c.save();c.translate(0,0);for(let i=0;i<10;i++){const f=(t*1.5+i*.14)%1,s=i&1?1:-1;c.globalAlpha=1-f;c.fillStyle=i%3?'#ff9a2a':'#ffe27a';c.fillRect(m.x+s*(w*.4+f*(50+i*8))-4,y0+16-50*f+170*f*f,7,7);}c.restore();}}
/* столб лавы: плотный, с рваными краями, шапкой и брызгами */
function lavaJet(c,m,t,y0,hh){const w=m.w*.5;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.drawImage(glowSpr('#ff6a1a'),m.x-w*3.4,y0-40,w*6.8,hh+90);c.restore();
 for(const [k,col] of [[1,'#d8300a'],[.74,'#ff7a1a'],[.46,'#ffc23a'],[.2,'#fff6c0']]){c.fillStyle=col;c.beginPath();const n=12;for(let i=0;i<=n;i++){const y=m.y-hh*i/n;c.lineTo(m.x-w*k*(1+.16*Math.sin(i*1.9-t*15))-(i===n?w*.2:0),y);}for(let i=n;i>=0;i--){const y=m.y-hh*i/n;c.lineTo(m.x+w*k*(1+.16*Math.sin(i*2.3-t*17+2)),y);}c.closePath();c.fill();c.beginPath();c.ellipse(m.x,y0+4,w*k*1.75,w*k*.62,0,0,7);c.fill();}
 for(let i=0;i<12;i++){const f=(t*1.5+i*.083*1.7)%1,s=i&1?1:-1,x=m.x+s*(w+f*(60+i*9)),y=y0+20-60*f+190*f*f;c.globalAlpha=1-f;c.fillStyle=i%3?'#ff9a2a':'#ffe27a';c.fillRect(x-4,y-4,8,8);}c.globalAlpha=1;}
/* ---------- перед машинами: то, что падает, мины и жидкость ---------- */
const _dh=drawHazards;drawHazards=function(c,t0){_dh(c,t0);const A=G.A;if(!A.cap||!G.arena.cap||!G.hz.m){if(window.RAG)RAG.draw(c,t0);return;}const t=T,ms=M.M();
 for(let i=0;i<ms.length;i++){const m=ms[i];if(m.t==='tesla'||m.t==='laser'||m.t==='flame'||m.t==='steam'){const p=M.place(i,t);if(p.on)zap(c,m,p,t,A);}}
 for(let i=0;i<ms.length;i++){const m=ms[i];if(m.t==='saw'&&m.skin==='drum'){const p=M.place(i,t);c.save();c.beginPath();c.rect(p.x-60,780,120,110);c.clip();if(!im_(c,'drum',p.x,p.y,2*m.r+10,2*m.r+10,m.dir*t*4))put(c,drumS(m.r),p.x,p.y,m.dir*t*4);c.restore();}
  if(m.t==='drop'){const p=M.place(i,t);if(p.on===1&&window.FALLEN&&!(G.sdOn&&G.hz.sd==='ceil')){const k=FALLEN.pick(m.skin,p.n),w=FALLEN.K[k].w;FALLEN.pose(c,k,p.x-Math.sin(p.a)*w*.6,p.y+10-w*.6*(1-Math.cos(p.a)),p.a,w*(.25+.75*p.e),p.e);}}}
 if(window.FALLEN)FALLEN.draw(c,t);
 if(window.RAG)try{RAG.draw(c,t0);}catch(e){drawErr('нокаут',e,c);}
 LIQ.sd(c,A,t);LIQ.front(c,A,t);
 for(let i=0;i<ms.length;i++){const m=ms[i];if(m.t==='mines'){const s=G.hz.m[i];s.c.forEach((q,j)=>{if(q>0)return;const [x,y]=M.mineAt(m,j,t);{const im=pic('mine'),a=Math.sin(t*1.3+j)*.22+(M.wave(x+20,t)-M.wave(x-20,t))/60;if(im){c.save();c.translate(x,y);c.rotate(a);c.drawImage(im,-30.5,-32,62,62);c.restore();if(Math.floor(t*2+j*.5)%2){c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#ff5040'),x-22,y-22,44,44);c.restore();}}else{put(c,mineS(),x,y,a);if(Math.floor(t*2+j*.5)%2)circ(c,x,y,5,'#ff3b30',2);}}});}}};
/* ---------- карточки карт: по одной, чтобы не забивать память телефона ---------- */
const _rt=renderThumb;let queue=false;
const thr=k=>{const A=ARENAS[k];return !A||!A.cap||(bgImg(A.bg)&&mat(A.mat));};
renderThumb=function(k){const A=ARENAS[k];if(!A||!A.cap)return _rt(k);if(THUMBS[k])return THUMBS[k];const o=document.createElement('canvas');o.width=320;o.height=180;const c=o.getContext('2d');const sG=G,sC={x:cam.x,y:cam.y,z:cam.z},sT=vT;
 try{G={A,arena:buildArena(A),cars:[],crates:[],proj:[],heads:[],mines:[],parts:[],texts:[],time:0,state:'menu',demo:true,shake:0,hz:{}};hzInit();G.hz.mt=A.key==='stadium'?11:A.key==='sawmill'?5.5:A.key==='city'?3:A.key==='lava'?5.2:A.key==='hill'?3.4:({lab:7,dungeon:14.2,metro:11.6,dragon:6.6,gym:4.9})[A.key]||2.2;hzBuild();vL=performance.now();const ks=320/1760;c.setTransform(ks,0,0,ks,160-800*ks,90-520*ks);c.lineJoin='round';drawBackground(c,1);drawArena(c);drawHazards(c,1);}catch(e){console.warn('карточка',k,e);}
 G=sG;Object.assign(cam,sC);vT=sT;if(thr(k))THUMBS[k]=o;return o;};
const _rm=refreshMaps;refreshMaps=function(){_rm.apply(this,arguments);const ks=mapKeys();document.querySelectorAll('#mgrid .mcard').forEach((el,i)=>{if(M.NEWK.includes(ks[i])&&!el.querySelector('.nynew')){const s=document.createElement('span');s.className='nynew';s.textContent='НОВОЕ';el.querySelector('.mthumb').appendChild(s);}});next();};
function next(){if(queue)return;const need=ARENA_KEYS.filter(k=>ARENAS[k].cap&&!THUMBS[k]);if(!need.length||$('maps').classList.contains('hide'))return;queue=true;const k=need[0],A=ARENAS[k];let n=0;
 const iv=setInterval(()=>{const bad=BGF[A.bg]||(mats[A.mat]&&mats[A.mat].bad);if(!thr(k)&&!bad&&++n<100)return;clearInterval(iv);queue=false;const im=renderThumb(k);THUMBS[k]=im;if(!(G&&G.A===A))BGS[A.bg]=undefined;
  document.querySelectorAll('#mgrid .mcard').forEach((el,i)=>{const q=mapKeys()[i],c=el.querySelector('canvas').getContext('2d');if(q===k)c.drawImage(im,0,0);if(q==='random'){const j=ARENA_KEYS.indexOf(k);if(j<4){c.drawImage(im,(j%2)*160,(j>>1)*90,160,90);if(j===3){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,0,320,180);c.font='900 70px FHInter,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd23f';c.fillText('?',160,92);}}}});next();},60);}
if(G&&G.demo&&!G.net){try{startMatch(true);}catch(e){}}
/* iPhone может разом потерять содержимое всех холстов: забываем заготовки, следующий кадр соберёт их заново */
const kill=o=>{if(o)o.width=o.height=0;};
(window.FH_drops=window.FH_drops||[]).push(()=>{kill(CP.cv);CP.cv=null;CP.a=null;CP.v='';for(const k in SP){kill(SP[k]);delete SP[k];}for(const k in THUMBS)if(ARENAS[k]&&ARENAS[k].cap){kill(THUMBS[k]);delete THUMBS[k];}});
window.AV={comp:CP,sawS,ballS,glow:glowSpr,pic,get T(){return T;}};
})();
