/* СОБРАНО АВТОМАТИЧЕСКИ: node server/build.js */
/* пустышка вместо экрана: любое обращение к странице ничего не делает */
class MutationObserver{observe(){}disconnect(){}}const ResizeObserver=MutationObserver;
const Path2D=function(){return U;};
const U=(()=>{const t=function(){};const h={get(o,k){if(k===Symbol.toPrimitive)return ()=>0;if(k===Symbol.iterator)return function*(){};if(k==='length'||k==='width'||k==='height'||k==='naturalWidth'||k==='naturalHeight')return 0;if(k==='then'||k==='toJSON')return undefined;if(k==='contains')return ()=>false;if(k==='forEach'||k==='map'||k==='filter')return ()=>[];if(k==='data')return new Uint8Array(4);if(k==='value'||k==='textContent'||k==='innerHTML'||k==='className'||k==='id'||k==='src')return '';if(k==='prototype')return {};return U;},set(){return true;},apply(){return U;},construct(){return U;},has(){return true;},deleteProperty(){return true;}};return new Proxy(t,h);})();
export function makeEnv(clock){const no=()=>0,ls={getItem:()=>null,setItem:no,removeItem:no,clear:no};class El{};const window={FH_SRV:1,performance:clock,devicePixelRatio:1,innerWidth:844,innerHeight:390};
 const E={window,document:new Proxy({hidden:false,documentElement:U,body:U,head:U,readyState:'complete',visibilityState:'visible',addEventListener:no,removeEventListener:no,getElementById:()=>U,querySelector:()=>U,querySelectorAll:()=>[],createElement:()=>U,cookie:''},{get:(o,k)=>k in o?o[k]:U}),navigator:{userAgent:'server',language:'ru',vibrate:no},location:{search:'',hash:'',href:'https://x/',origin:'https://x',protocol:'https:',hostname:'x',pathname:'/',port:''},localStorage:ls,sessionStorage:ls,performance:clock,Image:function(){return {addEventListener:no,set onload(f){},naturalWidth:0,naturalHeight:0,width:0,height:0,complete:false,getAttribute:()=>''};},Audio:function(){return U;},setTimeout:no,setInterval:no,clearTimeout:no,clearInterval:no,requestAnimationFrame:no,cancelAnimationFrame:no,addEventListener:no,removeEventListener:no,HTMLCanvasElement:El,HTMLImageElement:El,alert:no,innerWidth:844,innerHeight:390,devicePixelRatio:1,getComputedStyle:()=>U,matchMedia:()=>({matches:false,addEventListener:no}),screen:{width:844,height:390,orientation:U},visualViewport:null,history:{replaceState:no,pushState:no}};for(const k in E)if(k!=='window')window[k]=E[k];window.window=window;return E;}

export function makeGame(ENV){
 const {window,document,navigator,location,localStorage,sessionStorage,performance,Image,Audio,setTimeout,setInterval,clearTimeout,clearInterval,requestAnimationFrame,cancelAnimationFrame,addEventListener,removeEventListener,HTMLCanvasElement,HTMLImageElement,alert,innerWidth,innerHeight,devicePixelRatio,getComputedStyle,matchMedia,screen,visualViewport,history}=ENV;
 var FH_MOVED,FH_tch,FH_nitroMode,FH_LIFE,FH_raf,FH_clk,__tvc,FH_caseX,FH_spin,_quiet,__wipe,FH_snd,FH_loop,FH_mus,__appHidden,__appPause,__appResume,FH_sndFix,FH_sndMade,W2mul,W2top,W2hh,W2head,W2guard,W2absorb,W2equip,W2ctl,W2thaw,W2use,W2EXT,W2step,FH_boom,W2bot,W2car,W2world,FH_MODES,MODEhit,jumpInput,MODEstep,FH_warmBall,MODEdraw,MODEhud,MODEhudTop,FH_modeGo,openModes,FH_IC,FH_myPowers,FH_ballHit,FH_setBars,FH_goalSize,FH_usePower,FH_pwInput,FH_GI,FH_crowd,carBoom,openPowers,FH_carCanvas,netPre,FH_preCode,FH_hs,netPose,__androidBack,FH_NY,FH_pxText,FH_nyPack,FH_NYCARS,FH_solves,FHW,FH_danger,FH_wave,FH_camL,FH_camMax,MECH,FALLEN,FH_PAINT,PARTS,FH_drops,FH_paint,W2new,W2ent,rlOn;

'use strict';
/* =========================================================
   HEAD CRASH — прототип (HTML5 Canvas, без библиотек)
   Мир 1600x900, ось Y вниз. Своя физика: машина = твёрдое
   тело из набора кругов (кузов, колёса, голова водителя).
   ========================================================= */
const W=1600,H=900,STEP=1/240,WIN_SCORE=3,SD_TIME=150,SD_IDLE=60,MATCH_TIME=180;
const PCOL=['#3d8bff','#ff4b4b'];
const PNAME=['СИНИЙ','КРАСНЫЙ'];
function pname(i){if(G&&G.names)return G.names[i];const nm=(typeof SAVE!=='undefined'&&SAVE.name)?SAVE.name.toUpperCase():null;return G&&G.mode==='bot'?(i?'БОТ':(nm||'ИГРОК')):(i?'ИГРОК 2':(nm||'ИГРОК 1'));}
const cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false});
let DPR=1,SC=1,OX=0,OY=0,CW=0,CH=0;
function resize(){const dpr=Math.min(window.devicePixelRatio||1,3,window.FH_maxDpr||3),bud=(window.FH_pixBudget||3.7e6),area=Math.max(1,innerWidth*innerHeight);DPR=Math.min(dpr,Math.sqrt(bud/area));DPR=Math.max(Math.min(1,dpr),DPR);CW=innerWidth;CH=innerHeight;cv.width=Math.round(CW*DPR);cv.height=Math.round(CH*DPR);SC=Math.min(cv.width/W,cv.height/H);OX=(cv.width-W*SC)/2;OY=(cv.height-H*SC)/2;}
addEventListener('resize',resize);resize();

const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function normA(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;}

/* ---------- рисование: помощники ---------- */
const INK='#14141f';
function poly(c,pts,fill,lw=4){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.stroke();}}
function circ(c,x,y,r,fill,lw=4){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke();}}
function rrect(c,x,y,w,h,r,fill,lw=4){r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke();}}
function line(c,pts,col,lw){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke();}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;if(k>0){r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k;}else{r*=1+k;g*=1+k;b*=1+k;}return `rgb(${r|0},${g|0},${b|0})`;}
function txt(c,s,x,y,size,col='#fff',align='center',lw=0){c.font=`900 ${size}px FHInter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;c.textAlign=align;c.textBaseline='middle';if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(s,x,y);}c.fillStyle=col;c.fillText(s,x,y);}

/* ---------- ОБЪЁМНАЯ ОТРИСОВКА: помощники ---------- */
function pathPoly(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();}
function lgrad(c,y0,y1,st){const g=c.createLinearGradient(0,y0,0,y1);st.forEach(([o,col])=>g.addColorStop(o,col));return g;}
function yr(pts){let a=1e9,b=-1e9;pts.forEach(p=>{a=Math.min(a,p[1]);b=Math.max(b,p[1]);});return [a,b];}
// кузов с толщиной, градиентом, бликом и тенью
/* ---------- ГРАФИЧЕСКИЕ РЕСУРСЫ (PNG) ---------- */
const IMG={};['c1','c2','c3','c4','c5','g1','g2','g3','g4','g5','starter','flip'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['ui_'+k]=im;};im.src='assets/ui/'+k+'.png';});['ram','drill','mine','booster','flame','cannon','rocketl','laser','turret'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['w_'+k]=im;};im.src='assets/wpn/'+k+'.png';});['u_mirror','p_scoop','p_pinch','u_motor','u_tires','u_nitro','u_charge','u_turret','nitro','p_jump','p_dash','p_shield','p_shock','p_flame','p_cannon','p_heavy','p_spin','p_magnet','p_bite','p_water','p_freeze','p_repair','p_nitrofill','p_minigun','p_bomb','p_rocket','p_antigrav'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['ui_'+k]=im;};im.src='assets/ui/'+k+'.png';});
const IMG_LIST={wheel:'assets/cars/wheel.png',car_01_classic_blue:'assets/cars/01_classic_blue_body.png',car_05_armored_gray:'assets/cars/05_armored_gray_body.png',car_06_monster_purple:'assets/cars/06_monster_purple_body.png',saw_disc:'assets/weapons/saw_disc.png',saw_mount:'assets/weapons/saw_mount.png',hammer_base:'assets/weapons/hammer_base.png',hammer_arm:'assets/weapons/hammer_arm.png'};
for(const k in IMG_LIST){const im=new Image();im.onload=()=>{IMG[k]=im;};im.src=IMG_LIST[k];}
// геометрия спрайтов оружия (в пикселях исходного PNG) и масштаб в игре
const CAR_SC=0.7,WK=CAR_SC/0.95;
const WART={
 saw:{s:0.4*WK,anchor:[20,112],disc:[210,112],R:95,mount:[325,228]},
 hammer:{s:0.48*WK,joint:[75,188],head:[240,95],size:[323,248],headR:30*WK}
};
let SKIN=null;
function skinOverlay(c,k,y0,y1,pc){
 const ym=(y0+y1)/2;
 if(k==='race'){c.fillStyle='#ffffff';c.fillRect(-300,ym-6,600,5);c.fillStyle=INK;c.fillRect(-300,ym-1,600,2);c.fillStyle='#ffffff';c.fillRect(-300,ym+1,600,5);}
 else if(k==='flames'){c.beginPath();c.moveTo(110,y1+4);for(let i=0;i<=8;i++){const x=100-i*16;c.lineTo(x-8,ym-(i%2?2:14)+i*1.2);c.lineTo(x-16,ym+4);}c.lineTo(-40,y1+4);c.closePath();c.fillStyle=lgrad(c,y0,y1,[[0,'#fff36b'],[0.5,'#ff9a1f'],[1,'#e8341a']]);c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();}
 else if(k==='camo'){[[-80,ym-8,20,10,'#3e4a22'],[-40,ym+6,24,9,'#5c6b2e'],[0,ym-6,18,11,'#2b331a'],[36,ym+4,22,10,'#3e4a22'],[70,ym-6,16,9,'#5c6b2e'],[-60,ym+10,14,7,'#2b331a'],[20,y0+6,14,6,'#5c6b2e'],[-20,y0+8,16,7,'#3e4a22']].forEach(([x,y,a,b,cc])=>{c.beginPath();c.ellipse(x,y,a,b,0.3,0,7);c.fillStyle=cc;c.globalAlpha=0.85;c.fill();c.globalAlpha=1;});}
 else if(k==='zebra'){c.fillStyle=INK;for(let x=-120;x<140;x+=20){c.beginPath();c.moveTo(x,y0-4);c.lineTo(x+8,y0-4);c.lineTo(x-4,y1+4);c.lineTo(x-12,y1+4);c.fill();}}
 else if(k==='stars'){c.fillStyle='#fff';[[-70,ym-4],[-40,ym+6],[-10,ym-6],[20,ym+4],[50,ym-5],[78,ym+5],[-55,y0+7],[35,y0+6]].forEach(([x,y])=>{c.fillRect(x-1,y-4,3,9);c.fillRect(x-4,y-1,9,3);});}
 else if(k==='gold'){c.fillStyle='rgba(255,255,255,.55)';[[-50,ym-4],[30,ym+2],[70,y0+6]].forEach(([x,y])=>{c.fillRect(x-1,y-5,2,11);c.fillRect(x-5,y-1,11,2);});}
}
function body3D(c,pts,col,depth=7){
 const [y0,y1]=yr(pts);let sk=null;
 if(SKIN&&col===SKIN.col){sk=SKIN.k;if(sk==='gold')col='#e8b730';else if(sk==='neon')col='#2a2a44';else if(sk==='camo')col='#6e7d3a';else if(sk==='zebra')col='#f2f2f2';}
 pathPoly(c,pts.map(p=>[p[0]+depth*0.55,p[1]-depth]));
 c.fillStyle=lgrad(c,y0-depth,y1,[[0,shade(col,0.15)],[1,shade(col,-0.6)]]);c.fill();c.lineWidth=3.5;c.strokeStyle=INK;c.lineJoin='round';c.stroke();
 pathPoly(c,pts);c.fillStyle=lgrad(c,y0,y1,[[0,shade(col,0.5)],[0.3,col],[0.75,shade(col,-0.25)],[1,shade(col,-0.55)]]);c.fill();
 c.save();pathPoly(c,pts);c.clip();
 if(sk&&sk!=='std')skinOverlay(c,sk,y0,y1,SKIN.col);
 c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-300,y0,600,3);
 c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.moveTo(-26,y0-2);c.lineTo(-8,y0-2);c.lineTo(-40,y1+2);c.lineTo(-58,y1+2);c.fill();
 c.beginPath();c.moveTo(0,y0-2);c.lineTo(5,y0-2);c.lineTo(-27,y1+2);c.lineTo(-32,y1+2);c.fill();
 c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-300,y1-5,600,5);
 c.restore();
 pathPoly(c,pts);c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 if(sk==='neon'){c.save();c.globalCompositeOperation='lighter';pathPoly(c,pts.map(q=>[q[0]*0.94,q[1]*0.9]));c.lineWidth=5;c.strokeStyle=SKIN.col;c.stroke();c.lineWidth=2;c.strokeStyle='#ffffff';c.stroke();c.restore();}
}
function metal(c,pts,depth=4){body3D(c,pts,'#b8bec9',depth);}
function glass(c,pts){const [y0,y1]=yr(pts);pathPoly(c,pts);c.fillStyle=lgrad(c,y0,y1,[[0,'#f4fcff'],[0.5,'#9fd4f5'],[1,'#3f8cc9']]);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
 c.save();pathPoly(c,pts);c.clip();c.fillStyle='rgba(255,255,255,.7)';c.fillRect(-300,y0+1,600,2);c.restore();}
function light(c,x,y){const g=c.createRadialGradient(x,y,1,x,y,16);g.addColorStop(0,'rgba(255,250,200,.95)');g.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,16,0,7);c.fill();circ(c,x,y,4.5,'#fffbd0',2.5);}
function tail(c,x,y){circ(c,x,y,3.5,'#ff3b30',2);}
function arches(c,ws,r){c.fillStyle='rgba(10,10,20,.55)';ws.forEach(([x,y])=>{c.beginPath();c.arc(x,y,r+5,Math.PI,0);c.fill();});}
function stripe(c,x,y,w,h,col='rgba(255,255,255,.9)'){c.fillStyle=col;c.fillRect(x,y,w,h);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x,y+h,w,1.5);}
function seam(c,pts){line(c,pts,'rgba(0,0,0,.35)',2);}
function numDecal(c,x,y,n,col,f=1){circ(c,x,y,8,'#fff',2.5);c.save();c.translate(x,y);c.scale(f,1);txt(c,String(n),0,0.5,11,shade(col,-0.3));c.restore();}
function pipe(c,pts,w=7){line(c,pts,INK,w+3);line(c,pts,'#9aa1ad',w);line(c,pts.map(p=>[p[0],p[1]-w*0.25]),'rgba(255,255,255,.5)',w*0.3);}

/* ---------- МАШИНЫ ----------
   Координаты в «чертеже» — машина смотрит вправо.
   body: круги кузова [x,y,r], wheels: [x,y], head: [x,y,r]          */
const CARS={
 sport:{name:'Молния',desc:'Самая быстрая, лёгкая',mass:1.0,speed:720,air:10,mu:0.9,bounce:0.15,wheelR:20,rim:'#e4e6ef',depth:7,
  wheels:[[-54,22],[56,22]],head:[-14,-30,14],
  body:[[-70,4,15],[-44,4,16],[-16,6,16],[14,4,16],[44,4,16],[70,6,14]],
  draw(c,col,car){
   pipe(c,[[-80,-10],[-80,-26]],5);
   body3D(c,[[-100,-34],[-64,-34],[-64,-25],[-100,-25]],shade(col,-0.3),4);
   body3D(c,[[-86,14],[-88,-6],[-76,-14],[-34,-14],[-28,-6],[-2,-6],[12,-20],[24,-20],[36,-10],[72,-6],[90,4],[88,16],[72,22],[-72,22]],col,7);
   arches(c,[[-54,22],[56,22]],20);
   stripe(c,-74,1,150,5);stripe(c,-74,9,150,2);
   seam(c,[[-4,-4],[-8,16]]);seam(c,[[44,-6],[42,14]]);
   glass(c,[[2,-6],[14,-19],[22,-19],[12,-6]]);
   numDecal(c,-56,-3,car.idx+1,col,car.f);
   light(c,84,4);tail(c,-85,-2);
   c.fillStyle='#222';c.fillRect(60,12,22,4);
  }},
 monster:{name:'Монстр',desc:'Огромные колёса, высоко прыгает',mass:1.35,speed:600,air:8,mu:1.0,bounce:0.35,wheelR:34,rim:'#ffd23f',depth:8,
  wheels:[[-52,30],[54,30]],head:[-8,-50,14],
  body:[[-64,-10,16],[-36,-12,17],[-8,-12,17],[20,-12,17],[48,-10,17],[72,-6,13]],
  draw(c,col,car){
   pipe(c,[[-52,30],[-38,-4]],8);pipe(c,[[54,30],[40,-4]],8);
   c.fillStyle='#2b2b33';c.fillRect(-70,-2,150,8);
   body3D(c,[[-80,0],[-82,-22],[-64,-30],[-24,-30],[-18,-24],[4,-24],[18,-42],[32,-42],[42,-28],[76,-24],[88,-12],[86,0],[-76,4]],col,8);
   // языки пламени
   const fl=[[-70,-6],[-56,-20],[-50,-10],[-38,-24],[-30,-8],[-18,-18],[-12,-4]];
   pathPoly(c,fl.concat([[-12,0],[-70,0]]));c.fillStyle=lgrad(c,-24,0,[[0,'#fff36b'],[1,'#ff7a1a']]);c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
   glass(c,[[6,-24],[18,-40],[26,-40],[14,-24]]);
   seam(c,[[46,-22],[46,-4]]);
   numDecal(c,62,-12,car.idx+1,col,car.f);
   light(c,82,-12);tail(c,-80,-14);
   for(let i=0;i<4;i++)circ(c,30+i*10,-46,3,'#ffcf3a',2);
  }},
 pickup:{name:'Пикап',desc:'Сбалансированный',mass:1.2,speed:650,air:9,mu:0.95,bounce:0.2,wheelR:22,rim:'#c9cdd9',depth:7,
  wheels:[[-56,24],[58,24]],head:[10,-30,14],
  body:[[-76,2,15],[-50,2,16],[-22,2,16],[6,4,16],[34,2,16],[62,4,15],[82,8,11]],
  draw(c,col,car){
   body3D(c,[[-94,22],[-96,-16],[-84,-16],[-84,-6],[-8,-6],[-8,-18],[-2,-18],[-2,-8],[22,-8],[34,-26],[44,-26],[52,-12],[82,-8],[94,4],[92,18],[74,24],[-80,24]],col,7);
   arches(c,[[-56,24],[58,24]],22);
   c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-82,-4,72,4);
   stripe(c,-90,8,180,4);
   seam(c,[[-8,-6],[-8,20]]);seam(c,[[54,-8],[54,18]]);
   glass(c,[[24,-8],[34,-23],[40,-23],[30,-8]]);
   numDecal(c,-46,6,car.idx+1,col,car.f);
   metal(c,[[86,16],[96,16],[96,22],[86,22]],2);
   light(c,88,3);tail(c,-94,-6);
  }},
 dozer:{name:'Бульдозер',desc:'Тяжёлый таран с ковшом',mass:1.9,speed:480,air:6,mu:1.2,bounce:0.1,wheelR:22,rim:'#ffd23f',depth:8,
  wheels:[[-46,32],[0,34],[46,32]],head:[-18,-44,14],
  body:[[-54,-2,18],[-24,-4,20],[8,-4,20],[40,-2,18],[78,-4,13],[84,18,14]],
  draw(c,col,car){
   rrect(c,-68,2,144,48,24,'#16161c',4);
   rrect(c,-72,8,144,50,25,lgrad(c,8,58,[[0,'#55555f'],[1,'#1c1c22']]),4);
   c.strokeStyle='#6a6a76';c.lineWidth=3;for(let x=-56;x<=56;x+=12){c.beginPath();c.moveTo(x,9);c.lineTo(x+4,13);c.stroke();c.beginPath();c.moveTo(x,57);c.lineTo(x+4,53);c.stroke();}
   pipe(c,[[37,-18],[37,-46]],7);circ(c,37,-48,4,'#333',2);
   body3D(c,[[-66,10],[-68,-18],[-40,-26],[2,-26],[2,-18],[50,-18],[62,-8],[62,10]],col,8);
   stripe(c,-62,-4,118,5,'#ffd23f');
   c.fillStyle='#1c1c22';for(let x=-60;x<56;x+=12){c.fillRect(x,-4,6,5);}
   numDecal(c,30,-6,car.idx+1,col,car.f);
   pipe(c,[[56,2],[80,6]],8);
   metal(c,[[70,-22],[88,-18],[98,4],[94,30],[74,34],[82,6]],5);
   light(c,58,-12);
  }},
 buggy:{name:'Багги',desc:'Лучше всех крутится в воздухе',mass:0.85,speed:670,air:14,mu:0.9,bounce:0.25,wheelR:24,rim:'#7cf29a',depth:6,
  wheels:[[-52,24],[52,24]],head:[-6,-30,14],
  body:[[-62,2,13],[-36,2,14],[-10,2,14],[16,2,14],[42,0,14],[64,4,12]],
  draw(c,col,car){
   line(c,[[-60,-4],[-68,-64]],'#222',3);
   pathPoly(c,[[-68,-64],[-42,-57],[-68,-50]]);c.fillStyle=lgrad(c,-64,-50,[[0,'#fff07a'],[1,'#f0a020']]);c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
   pipe(c,[[-52,24],[-40,0]],6);pipe(c,[[52,24],[40,0]],6);
   body3D(c,[[-72,10],[-74,-4],[-52,-10],[-24,-10],[-18,-4],[14,-4],[34,-14],[64,-8],[76,4],[62,14],[-60,14]],col,6);
   stripe(c,-66,2,130,3,'rgba(0,0,0,.4)');
   numDecal(c,-40,-1,car.idx+1,col,car.f);
   light(c,70,2);tail(c,-72,-1);
   circ(c,-74,8,4,'#555',2);
  }},
 suv:{name:'Внедорожник',desc:'Высокий и цепкий',mass:1.25,speed:640,air:9,mu:1.1,bounce:0.25,wheelR:26,rim:'#d0d4de',depth:8,
  wheels:[[-56,28],[58,28]],head:[-6,-44,14],
  body:[[-74,0,16],[-46,-2,18],[-16,-2,18],[14,-2,18],[44,-2,18],[72,4,15]],
  draw(c,col,car){
   line(c,[[-80,-31],[-22,-31]],'#2a2a33',4);line(c,[[-74,-31],[-74,-25]],'#2a2a33',3);line(c,[[-28,-31],[-28,-25]],'#2a2a33',3);
   for(let i=0;i<4;i++)circ(c,-68+i*12,-37,4.5,'#ffcf3a',2);
   circ(c,-99,2,13,'#1d1d24',3);circ(c,-99,2,6,'#8a8f99',2);
   body3D(c,[[-92,20],[-94,-18],[-84,-26],[-18,-26],[-14,-20],[12,-20],[26,-6],[80,-4],[92,6],[90,18],[74,24],[-78,24]],col,8);
   arches(c,[[-56,28],[58,28]],26);
   glass(c,[[-82,-21],[-64,-21],[-64,-9],[-82,-9]]);glass(c,[[-58,-21],[-40,-21],[-40,-9],[-58,-9]]);glass(c,[[12,-18],[22,-7],[14,-7],[8,-18]]);
   stripe(c,-88,6,176,4);seam(c,[[-36,-8],[-36,18]]);
   numDecal(c,50,6,car.idx+1,col,car.f);light(c,86,4);tail(c,-92,-6);
  }},
 armored:{name:'Броневик',desc:'Тяжёлая броня, трудно перевернуть',mass:1.8,speed:520,air:7,mu:1.1,bounce:0.12,wheelR:26,rim:'#8a8f99',depth:9,
  wheels:[[-56,30],[58,30]],head:[-10,-50,14],
  body:[[-70,-4,18],[-40,-8,20],[-8,-8,20],[24,-8,20],[54,-4,18],[76,2,14]],
  draw(c,col,car){
   body3D(c,[[-90,22],[-92,-16],[-76,-30],[-34,-30],[-30,-36],[10,-36],[14,-30],[38,-30],[62,-18],[90,-6],[92,16],[74,26],[-76,26]],col,9);
   arches(c,[[-56,30],[58,30]],26);
   c.fillStyle='rgba(0,0,0,.28)';c.fillRect(-84,-12,170,4);c.fillRect(-84,8,170,3);
   for(let x=-80;x<=80;x+=16){circ(c,x,-20,2.2,'#d9dce4',0);circ(c,x,14,2.2,'#d9dce4',0);}
   rrect(c,40,-22,22,6,2,'#14141f',0);rrect(c,-70,-22,26,6,2,'#14141f',0);
   numDecal(c,-56,2,car.idx+1,col,car.f);light(c,86,0);tail(c,-90,-8);
   metal(c,[[78,8],[98,8],[98,20],[78,20]],2);
  }},
 truck:{name:'Грузовик',desc:'Длинный и очень мощный',mass:2.0,speed:500,air:6,mu:1.15,bounce:0.15,wheelR:24,rim:'#d0d4de',depth:8,
  wheels:[[-70,30],[-42,30],[60,30]],head:[34,-42,14],
  body:[[-92,8,13],[-66,8,14],[-40,8,14],[-14,8,14],[14,-2,18],[42,-4,18],[70,2,16]],
  draw(c,col,car){
   rrect(c,-102,4,112,16,4,'#2a2a33',3);metal(c,[[-30,-2],[-4,-2],[-4,5],[-30,5]],2);
   pipe(c,[[10,8],[10,-62]],6);pipe(c,[[22,8],[22,-58]],6);
   body3D(c,[[2,26],[0,-28],[16,-34],[24,-34],[24,-28],[46,-28],[52,-14],[84,-10],[96,2],[94,18],[80,26]],col,8);
   arches(c,[[60,30]],24);glass(c,[[48,-12],[53,-12],[50,-25],[46,-25]]);
   rrect(c,86,-6,10,22,2,'#c9ced8',2.5);stripe(c,4,4,88,4);
   numDecal(c,14,8,car.idx+1,col,car.f);light(c,92,0);rrect(c,-24,12,30,12,5,'#c9ced8',2.5);
  }}
};
/* ---------- МАШИНЫ ИЗ АРТ-ПАКА (PNG-спрайты) ---------- */
const CAR_META={"01_classic_blue":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":32,"front":238,"cut":95},"02_muscle_red":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":30,"front":238,"cut":95},"03_desert_yellow":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":12,"front":238,"cut":95},"04_military_olive":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":12,"front":238,"cut":95},"05_armored_gray":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":27,"front":246,"cut":95},"06_monster_purple":{"wheels":[[64.0,94.0,26.5],[194.0,94.0,26.5]],"roof":22,"front":238,"cut":95},"07_ice_cyan":{"wheels":[[64.0,94.0,26.5],[194.0,94.0,26.5]],"roof":22,"front":238,"cut":95},"08_fire_orange":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":30,"front":238,"cut":95},"09_police_white":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":25,"front":238,"cut":95},"10_engineer_amber":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":11,"front":238,"cut":95},"11_racing_lime":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":30,"front":238,"cut":95},"12_cyber_teal":{"wheels":[[69.0,91.0,22.5],[188.0,91.0,22.5]],"roof":27,"front":238,"cut":95}};
const SPRITE_CARS={
 c_buggy:{file:'01_classic_blue',name:'Классический багги',desc:'Сбалансированный стартовый',mass:1.0,top:1.0,acc:1.0,grip:1.0,air:1.15,nitro:1.0},
 c_armored:{file:'05_armored_gray',name:'Броневик',desc:'Тяжёлый, хорошо держит удар',mass:1.6,top:0.8,acc:0.78,grip:1.1,air:0.75,nitro:0.9},
 c_monster:{file:'06_monster_purple',name:'Монстр-трак',desc:'Большие колёса, высокий клиренс',mass:1.45,top:0.9,acc:0.9,grip:1.1,air:0.9,nitro:1.0,bounce:0.32},
 c_muscle:{file:'02_muscle_red',name:'Мускул-кар',desc:'Средний вес, хороший разгон',mass:1.1,top:1.15,acc:1.12,grip:0.92,air:0.9,nitro:1.1},
 c_desert:{file:'03_desert_yellow',name:'Пустынник',desc:'Универсальный внедорожник',mass:1.15,top:1.0,acc:0.97,grip:1.1,air:1.0,nitro:1.0},
 c_military:{file:'04_military_olive',name:'Военный',desc:'Устойчивый, средняя скорость',mass:1.4,top:0.87,acc:0.86,grip:1.05,air:0.8,nitro:0.95},
 c_ice:{file:'07_ice_cyan',name:'Ледокол',desc:'Шипованные колёса — лучше держит лёд',mass:1.2,top:0.97,acc:0.95,grip:1.0,air:1.0,nitro:1.0,iceGrip:true},
 c_fire:{file:'08_fire_orange',name:'Огненный',desc:'Быстрый и горячий',mass:1.1,top:1.1,acc:1.08,grip:0.95,air:1.0,nitro:1.35},
 c_police:{file:'09_police_white',name:'Полиция',desc:'Сбалансированный, с маячком',mass:1.1,top:1.06,acc:1.02,grip:1.0,air:1.0,nitro:1.1},
 c_engineer:{file:'10_engineer_amber',name:'Техник',desc:'Тяжёлый, с краном',mass:1.45,top:0.82,acc:0.86,grip:1.15,air:0.8,nitro:0.9},
 c_racing:{file:'11_racing_lime',name:'Гоночный',desc:'Лёгкий и самый резвый',mass:0.85,top:1.25,acc:1.22,grip:0.95,air:1.25,nitro:1.15},
 c_cyber:{file:'12_cyber_teal',name:'Кибер-трак',desc:'Неон и энергия',mass:1.05,top:1.12,acc:1.1,grip:1.05,air:1.05,nitro:1.25}
};
function buildSpriteCar(k,o){const m=CAR_META[o.file],sc=CAR_SC,q=sc/0.95,X=v=>(v-133)*sc,Y=v=>(v-75)*sc;
 const body=[];for(let x=48;x<=220;x+=28.5)body.push([X(x),Y(75),19*q]);[100,130,160].forEach(x=>body.push([X(x),Y(47),12*q]));
 return{name:o.name,desc:o.desc,mass:o.mass,acc:o.acc,top:o.top||1,nitro:o.nitro||1,speed:1600*(o.top||1),air:17*(o.air||1)/Math.sqrt(o.mass),mu:1.0*o.grip,grip0:o.grip,bounce:o.bounce||0.2,iceGrip:!!o.iceGrip,wheelR:m.wheels[0][2]*sc,rim:'#d2b469',depth:0,
  wheels:m.wheels.map(w=>[X(w[0]),Y(w[1])]),head:[X(104),Y(32)-15*q,14*q],body,sprite:o.file,spr:{sc,ox:133,oy:75},mount:[X(m.front)-4*q,Y(70)],top:Y(54),susp:true,draw(){}};}
Object.entries(SPRITE_CARS).forEach(([k,o])=>{CARS[k]=buildSpriteCar(k,o);{const wi=new Image();wi.onload=()=>{IMG['wheel_'+o.file]=wi;};wi.src='assets/cars/'+o.file+'_wheel.png';}if(!IMG_LIST['car_'+o.file]){const im=new Image();im.onload=()=>{IMG['car_'+o.file]=im;};im.src='assets/cars/'+o.file+'_body.png';}});
// Новые машины, сгенерированные в ChatGPT (чат «Создание меню игры»), кузов и колёса отдельно
const GEN_META={"monster":{"w":470,"h":361,"sc":0.4574,"wheels":[[100.0,262.0,95.0],[367.0,262.0,95.0]],"head":[232,72],"front":465,"rear":4,"roof":4,"body":[[37.6,177.6,29.4],[37.6,117.4,29.4],[94.0,139.6,29.4],[94.0,79.4,29.4],[150.4,163.6,29.4],[150.4,60.4,29.4],[206.8,207.6,29.4],[206.8,33.4,29.4],[263.2,207.6,29.4],[263.2,68.4,29.4],[319.6,158.6,29.4],[319.6,109.4,29.4],[376.0,141.6,29.4],[432.4,187.6,29.4],[432.4,129.4,29.4]],"wy":262.0},"pickup":{"w":479,"h":290,"sc":0.3653,"wheels":[[107.4,224.1,62.0],[365.3,223.9,62.0]],"head":[232,80],"front":473,"rear":4,"roof":4,"body":[[38.3,168.1,29.9],[38.3,95.9,29.9],[95.8,132.1,29.9],[95.8,81.9,29.9],[153.3,164.1,29.9],[153.3,61.9,29.9],[210.8,181.1,29.9],[210.8,33.9,29.9],[268.2,180.1,29.9],[268.2,64.9,29.9],[325.7,151.1,29.9],[325.7,99.9,29.9],[383.2,133.1,29.9],[440.7,178.1,29.9],[440.7,132.9,29.9]],"wy":224.0},"buggy":{"w":448,"h":280,"sc":0.3683,"wheels":[[71.5,206.0,66.0],[376.2,207.0,66.0]],"head":[186,62],"front":443,"rear":4,"roof":4,"body":[[35.8,129.0,28.0],[89.6,118.0,28.0],[143.4,171.0,28.0],[143.4,60.0,28.0],[197.1,167.0,28.0],[197.1,52.0,28.0],[250.9,167.0,28.0],[250.9,34.0,28.0],[304.6,172.0,28.0],[304.6,116.0,28.0],[358.4,117.0,28.0],[412.2,127.5,26.5]],"wy":206.5},"truck":{"w":497,"h":329,"sc":0.4326,"wheels":[[68.0,268.0,55.0],[158.7,269.5,55.0],[382.7,266.8,56.0]],"head":[312,110],"front":491,"rear":4,"roof":4,"body":[[99.4,217.5,23.5],[159.0,209.5,15.5],[218.7,242.0,31.1],[278.3,242.0,31.1],[278.3,86.1,31.1],[338.0,231.9,31.1],[338.0,69.1,31.1],[397.6,193.9,31.1],[397.6,145.1,31.1],[457.2,242.0,31.1],[457.2,164.1,31.1]],"wy":268.1},"tractor":{"w":434,"h":310,"sc":0.3802,"wheels":[[100.0,210.0,95.0],[343.0,238.0,66.0]],"head":[158,78],"front":429,"rear":4,"roof":4,"body":[[34.7,130.9,27.1],[86.8,101.9,27.1],[86.8,46.1,27.1],[138.9,97.9,27.1],[138.9,31.1,27.1],[191.0,170.9,27.1],[191.0,34.1,27.1],[243.0,201.9,27.1],[243.0,127.1,27.1],[295.1,182.9,27.1],[295.1,47.1,27.1],[347.2,147.9,27.1],[399.3,201.9,27.1],[399.3,146.1,27.1]],"wy":224.0},"rally":{"w":434,"h":231,"sc":0.3571,"wheels":[[83.0,170.0,52.0],[327.0,170.0,52.0]],"head":[173,60],"front":429,"rear":4,"roof":4,"body":[[34.7,138.9,27.1],[34.7,35.1,27.1],[86.8,93.9,27.1],[86.8,37.1,27.1],[138.9,139.9,27.1],[138.9,39.1,27.1],[191.0,147.9,27.1],[191.0,39.1,27.1],[243.0,147.9,27.1],[243.0,36.1,27.1],[295.1,107.9,27.1],[347.2,99.9,27.1],[399.3,147.9,27.1],[399.3,115.1,27.1]],"wy":170.0},"open_monster":{"w":376,"h":302,"sc":0.3989,"wheels":[[76.5,223.4,74.3],[299.2,223.2,74.5]],"head":[168,80],"front":370,"rear":4,"roof":4,"body":[[30.1,154.5,23.5],[30.1,115.5,23.5],[75.2,132.5,23.5],[75.2,71.5,23.5],[120.3,173.5,23.5],[120.3,62.5,23.5],[165.4,204.5,23.5],[165.4,38.5,23.5],[210.6,204.5,23.5],[210.6,27.5,23.5],[255.7,166.5,23.5],[255.7,84.5,23.5],[300.8,136.5,23.5],[345.9,172.5,23.5],[345.9,128.5,23.5]],"wy":223.3},"shark":{"w":399,"h":274,"sc":0.3759,"wheels":[[121.5,205.6,64.3],[303.2,204.9,65.1]],"head":[148,60],"front":394,"rear":4,"roof":4,"body":[[31.9,149.1,24.9],[31.9,59.9,24.9],[79.8,125.1,24.9],[127.7,116.1,24.9],[127.7,83.9,24.9],[175.6,171.1,24.9],[175.6,28.9,24.9],[223.4,185.3,24.9],[223.4,49.9,24.9],[271.3,115.1,24.9],[319.2,122.1,24.9],[367.1,177.1,24.9],[367.1,100.9,24.9]],"wy":205.2},"racer":{"w":424,"h":253,"sc":0.3656,"wheels":[[120.4,190.4,58.0],[317.6,189.9,58.7]],"head":[205,56],"front":419,"rear":4,"roof":3,"body":[[33.9,113.5,26.5],[33.9,29.5,26.5],[84.8,120.5,26.5],[84.8,39.5,26.5],[135.7,100.5,26.5],[135.7,42.5,26.5],[186.6,168.7,26.5],[186.6,74.5,26.5],[237.4,168.7,26.5],[237.4,120.5,26.5],[288.3,112.5,26.5],[339.2,112.5,22.5],[390.1,168.7,26.5]],"wy":190.2},"crab":{"w":407,"h":253,"sc":0.3686,"wheels":[[73.4,191.0,57.9],[243.6,192.0,56.8]],"head":[130,40],"front":403,"rear":4,"roof":4,"body":[[32.6,128.6,25.4],[32.6,71.4,25.4],[81.4,112.6,25.4],[81.4,65.4,25.4],[130.2,162.6,25.4],[130.2,55.4,25.4],[179.1,171.1,25.4],[179.1,97.4,25.4],[227.9,108.6,25.4],[276.8,121.6,25.4],[325.6,152.6,25.4],[325.6,49.4,25.4],[374.4,142.6,25.4],[374.4,61.4,25.4]],"wy":191.5},"rover":{"w":369,"h":298,"sc":0.393,"wheels":[[59.8,237.4,56.5],[181.0,237.6,56.2],[307.7,236.9,57.0]],"head":[170,76],"front":364,"rear":4,"roof":3,"body":[[29.5,179.5,12.5],[73.8,162.9,23.1],[73.8,32.1,23.1],[118.1,211.9,23.1],[118.1,26.1,23.1],[162.4,161.9,23.1],[162.4,94.1,23.1],[206.6,169.9,23.1],[206.6,141.1,23.1],[250.9,210.9,23.1],[250.9,125.1,23.1],[295.2,158.9,23.1],[295.2,120.1,23.1],[339.5,165.9,23.1],[339.5,135.1,23.1]],"wy":237.3},"rocket":{"w":435,"h":241,"sc":0.3678,"wheels":[[145.3,174.8,62.1],[326.7,175.2,61.9]],"head":[238,20],"front":430,"rear":3,"roof":3,"body":[[34.8,97.8,27.2],[87.0,136.8,27.2],[87.0,84.2,27.2],[139.2,95.8,27.2],[139.2,31.2,27.2],[191.4,115.8,27.2],[191.4,42.2,27.2],[243.6,152.8,27.2],[243.6,45.2,27.2],[295.8,86.8,27.2],[348.0,91.8,27.2],[400.2,94.8,27.2]],"wy":175.0},"tank3":{"w":368,"h":286,"sc":0.3804,"wheels":[[85.9,217.3,64.4],[303.5,221.6,59.4]],"head":[125,56],"front":361,"rear":4,"roof":4,"body":[[29.4,187.0,23.0],[29.4,124.0,23.0],[73.6,147.0,23.0],[73.6,102.0,23.0],[117.8,160.0,23.0],[117.8,72.0,23.0],[161.9,201.4,23.0],[161.9,117.0,23.0],[206.1,201.4,23.0],[206.1,71.0,23.0],[250.2,195.0,23.0],[250.2,77.0,23.0],[294.4,163.0,23.0],[294.4,71.0,23.0]],"wy":219.4},"hotrod":{"w":400,"h":273,"sc":0.375,"wheels":[[77.8,194.5,74.6],[330.6,201.1,64.8]],"head":[118,52],"front":394,"rear":4,"roof":4,"body":[[32.0,131.0,25.0],[32.0,91.0,25.0],[80.0,97.0,25.0],[128.0,122.0,25.0],[128.0,76.0,25.0],[176.0,177.8,25.0],[176.0,117.0,25.0],[224.0,177.8,25.0],[224.0,29.0,25.0],[272.0,166.0,25.0],[272.0,29.0,25.0],[320.0,115.0,15.0],[368.0,129.0,20.0]],"wy":197.8},"starter":{"w":408,"h":283,"sc":0.3676,"wheels":[[88.9,211.6,67.3],[328.0,211.3,67.5]],"head":[183,66],"front":403,"rear":3,"roof":4,"body":[[32.6,180.5,25.5],[32.6,65.5,25.5],[81.6,131.5,25.5],[81.6,83.5,25.5],[130.6,156.5,25.5],[130.6,55.5,25.5],[179.5,186.5,25.5],[179.5,54.5,25.5],[228.5,189.5,25.5],[228.5,29.5,25.5],[277.4,180.5,25.5],[277.4,102.5,25.5],[326.4,125.5,25.5],[375.4,156.5,25.5]],"wy":211.4},"dozer":{"w":412,"h":289,"sc":0.3883,"wheels":[[65.1,223.8,61.0],[206.9,222.7,62.2]],"head":[130,74],"front":408,"rear":3,"roof":4,"body":[[33.0,151.2,25.8],[82.4,141.2,25.8],[82.4,49.8,25.8],[131.8,181.2,25.8],[131.8,32.8,25.8],[181.3,146.5,25.5],[230.7,153.2,25.8],[230.7,119.8,25.8],[280.2,202.5,25.8],[280.2,147.8,25.8],[329.6,202.5,25.8],[329.6,162.8,25.8],[379.0,212.1,16.1]],"wy":223.2},"fire":{"w":394,"h":317,"sc":0.3807,"wheels":[[109.5,252.0,60.6],[304.5,251.2,61.2]],"head":[183,94],"front":389,"rear":4,"roof":4,"body":[[31.5,178.4,24.6],[31.5,87.6,24.6],[78.8,179.4,24.6],[78.8,75.6,24.6],[126.1,168.4,24.6],[126.1,61.6,24.6],[173.4,224.4,24.6],[173.4,49.6,24.6],[220.6,232.0,24.6],[220.6,36.6,24.6],[267.9,177.4,24.6],[267.9,89.6,24.6],[315.2,161.4,24.6],[315.2,124.6,24.6],[362.5,210.4,24.6],[362.5,157.6,24.6]],"wy":251.6},"beetle":{"w":390,"h":257,"sc":0.3846,"wheels":[[100.0,190.5,62.4],[286.1,191.4,61.4]],"head":[232,40],"front":385,"rear":4,"roof":4,"body":[[31.2,138.6,24.4],[31.2,87.4,24.4],[78.0,111.6,24.4],[78.0,46.4,24.4],[124.8,121.6,24.4],[124.8,33.4,24.4],[171.6,171.6,24.4],[171.6,28.4,24.4],[218.4,164.6,24.4],[218.4,41.4,24.4],[265.2,111.6,24.4],[312.0,118.6,24.4],[312.0,76.4,24.4],[358.8,142.6,24.4],[358.8,41.4,24.4]],"wy":190.9},"icecar":{"w":393,"h":300,"sc":0.3817,"wheels":[[95.3,234.9,60.9],[299.7,236.4,59.5]],"head":[183,94],"front":388,"rear":4,"roof":4,"body":[[31.4,184.4,24.6],[31.4,83.6,24.6],[78.6,156.4,24.6],[78.6,34.6,24.6],[125.8,166.4,24.6],[125.8,58.6,24.6],[172.9,216.1,24.6],[172.9,75.6,24.6],[220.1,216.1,24.6],[220.1,158.6,24.6],[267.2,168.4,24.6],[314.4,157.4,24.6],[361.6,173.4,24.6]],"wy":235.7},"dragon":{"w":422,"h":297,"sc":0.3791,"wheels":[[138.9,234.0,58.6],[321.3,234.3,58.2]],"head":[215,94],"front":417,"rear":3,"roof":3,"body":[[33.8,190.6,26.4],[33.8,40.4,26.4],[84.4,197.6,26.4],[84.4,30.4,26.4],[135.0,145.6,26.4],[135.0,36.4,26.4],[185.7,178.6,26.4],[185.7,65.4,26.4],[236.3,212.6,26.4],[236.3,140.4,26.4],[287.0,163.6,26.4],[287.0,104.4,26.4],[337.6,145.6,26.4],[388.2,163.6,26.4]],"wy":234.2},"robot":{"w":376,"h":305,"sc":0.3856,"wheels":[[95.9,238.9,61.1],[292.3,240.4,60.1]],"head":[167,98],"front":371,"rear":4,"roof":4,"body":[[30.1,201.5,23.5],[30.1,68.5,23.5],[75.2,161.5,23.5],[75.2,63.5,23.5],[120.3,168.5,23.5],[120.3,29.5,23.5],[165.4,220.5,23.5],[165.4,111.5,23.5],[210.6,221.2,23.5],[210.6,51.5,23.5],[255.7,169.5,23.5],[255.7,116.5,23.5],[300.8,157.5,23.5],[345.9,190.5,23.5],[345.9,146.5,23.5]],"wy":239.7},"pumpkin":{"w":397,"h":287,"sc":0.3778,"wheels":[[107.6,220.4,62.7],[311.3,221.5,61.2]],"head":[182,56],"front":392,"rear":3,"roof":4,"body":[[31.8,190.2,24.8],[31.8,40.8,24.8],[79.4,136.2,24.8],[79.4,32.8,24.8],[127.0,134.2,24.8],[127.0,35.8,24.8],[174.7,201.1,24.8],[174.7,30.8,24.8],[222.3,201.1,24.8],[222.3,126.8,24.8],[270.0,163.2,24.8],[270.0,80.8,24.8],[317.6,137.2,24.8],[317.6,102.8,24.8],[365.2,188.2,24.8],[365.2,142.8,24.8]],"wy":220.9},"monster2":{"w":386,"h":274,"sc":0.4404,"wheels":[[83.0,189.3,80.4],[293.7,189.3,80.7]],"head":[160,20],"front":381,"rear":3,"roof":3,"body":[[30.9,123.9,24.1],[30.9,34.1,24.1],[77.2,89.9,24.1],[77.2,45.1,24.1],[123.5,103.9,24.1],[123.5,63.1,24.1],[169.8,146.9,24.1],[169.8,30.1,24.1],[216.2,155.9,24.1],[216.2,67.1,24.1],[262.5,101.9,24.1],[262.5,59.1,24.1],[308.8,91.9,24.1],[355.1,158.9,24.1],[355.1,79.1,24.1]],"wy":189.3},"pickup2":{"w":408,"h":241,"sc":0.3922,"wheels":[[95.0,172.7,64.2],[308.6,172.5,64.4]],"head":[185,28],"front":403,"rear":4,"roof":4,"body":[[32.6,143.5,25.5],[32.6,77.5,25.5],[81.6,87.5,25.5],[130.6,103.5,25.5],[130.6,63.5,25.5],[179.5,147.5,25.5],[179.5,29.5,25.5],[228.5,146.5,25.5],[228.5,87.5,25.5],[277.4,94.5,25.5],[326.4,92.5,25.5],[375.4,130.5,25.5],[375.4,88.5,25.5]],"wy":172.6},"tractor2":{"w":372,"h":270,"sc":0.4032,"wheels":[[103.5,172.5,93.0],[305.9,212.4,53.2]],"head":[175,56],"front":367,"rear":4,"roof":4,"body":[[29.8,139.8,23.2],[74.4,76.0,16.0],[119.0,72.5,15.5],[163.7,103.8,23.2],[163.7,62.2,23.2],[208.3,174.2,23.2],[208.3,106.2,23.2],[253.0,174.2,23.2],[253.0,101.2,23.2],[297.6,141.8,23.2],[297.6,29.2,23.2],[342.2,152.8,23.2],[342.2,113.2,23.2]],"wy":192.4},"truck2":{"w":421,"h":270,"sc":0.4276,"wheels":[[62.3,216.1,46.6],[142.1,216.1,46.8],[324.4,217.1,48.8]],"head":[245,56],"front":416,"rear":3,"roof":4,"body":[[33.7,171.0,7.0],[84.2,164.5,16.5],[134.7,165.5,6.5],[185.2,187.7,26.3],[185.2,34.3,26.3],[235.8,195.1,26.3],[235.8,72.3,26.3],[286.3,186.7,26.3],[286.3,110.3,26.3],[336.8,145.7,26.3],[336.8,86.3,26.3],[387.3,195.1,26.3],[387.3,105.3,26.3]],"wy":216.4},"rally2":{"w":403,"h":201,"sc":0.3722,"wheels":[[85.0,143.0,54.6],[301.6,143.8,53.8]],"head":[155,28],"front":399,"rear":4,"roof":3,"body":[[32.2,114.8,25.2],[32.2,31.2,25.2],[80.6,75.8,25.2],[80.6,32.2,25.2],[129.0,114.8,25.2],[129.0,51.2,25.2],[177.3,123.2,25.2],[177.3,76.2,25.2],[225.7,123.2,25.2],[225.7,62.2,25.2],[274.0,65.8,25.2],[322.4,69.0,22.0],[370.8,123.2,25.2],[370.8,85.2,25.2]],"wy":143.4},"police2":{"w":391,"h":239,"sc":0.3836,"wheels":[[80.3,181.1,53.6],[284.7,181.4,53.4]],"head":[165,60],"front":386,"rear":4,"roof":3,"body":[[31.3,153.6,24.4],[31.3,110.4,24.4],[78.2,107.6,24.4],[125.1,149.6,24.4],[125.1,32.4,24.4],[172.0,161.8,24.4],[172.0,33.4,24.4],[219.0,161.8,24.4],[219.0,115.4,24.4],[265.9,112.6,24.4],[312.8,119.5,23.5],[359.7,161.8,24.4],[359.7,130.4,24.4]],"wy":181.2},"muscle2":{"w":409,"h":193,"sc":0.379,"wheels":[[94.2,135.9,52.8],[306.4,136.1,52.4]],"head":[155,28],"front":405,"rear":4,"roof":3,"body":[[32.7,94.4,25.6],[81.8,62.4,25.6],[130.9,82.4,25.6],[180.0,115.4,25.6],[180.0,68.6,25.6],[229.0,115.4,25.6],[229.0,57.6,25.6],[278.1,65.4,25.6],[278.1,28.6,25.6],[327.2,70.4,25.6],[327.2,33.6,25.6],[376.3,109.4,25.6]],"wy":136.0},"desert2":{"w":395,"h":212,"sc":0.3797,"wheels":[[75.0,149.3,58.6],[309.4,149.2,58.7]],"head":[155,28],"front":391,"rear":4,"roof":4,"body":[[31.6,113.3,24.7],[31.6,39.7,24.7],[79.0,67.3,24.7],[126.4,114.3,24.7],[126.4,50.7,24.7],[173.8,124.3,24.7],[173.8,65.7,24.7],[221.2,124.3,24.7],[221.2,71.7,24.7],[268.6,96.3,24.7],[316.0,78.0,18.0],[363.4,122.3,24.7],[363.4,82.7,24.7]],"wy":149.2},"military2":{"w":414,"h":266,"sc":0.3865,"wheels":[[117.2,209.8,52.2],[321.2,210.2,51.8]],"head":[178,88],"front":410,"rear":4,"roof":4,"body":[[33.1,167.1,25.9],[33.1,117.9,25.9],[82.8,174.1,25.9],[82.8,118.9,25.9],[132.5,133.1,25.9],[132.5,112.9,25.9],[182.2,186.1,25.9],[182.2,112.9,25.9],[231.8,187.1,25.9],[231.8,108.9,25.9],[281.5,172.1,25.9],[281.5,125.9,25.9],[331.2,137.1,25.9],[380.9,167.1,25.9],[380.9,132.9,25.9]],"wy":210.0},"armored2":{"w":377,"h":260,"sc":0.4111,"wheels":[[88.8,199.4,57.0],[274.6,200.8,55.6]],"head":[140,20],"front":373,"rear":4,"roof":4,"body":[[30.2,156.4,23.6],[30.2,101.6,23.6],[75.4,119.4,23.6],[75.4,38.6,23.6],[120.6,152.4,23.6],[120.6,40.6,23.6],[165.9,178.4,23.6],[165.9,64.6,23.6],[211.1,176.4,23.6],[211.1,52.6,23.6],[256.4,120.4,23.6],[256.4,63.6,23.6],[301.6,132.4,23.6],[301.6,94.6,23.6],[346.8,175.4,23.6],[346.8,124.6,23.6]],"wy":200.1},"engineer2":{"w":405,"h":283,"sc":0.4074,"wheels":[[93.3,228.5,50.4],[307.0,227.5,51.4]],"head":[215,94],"front":400,"rear":4,"roof":4,"body":[[32.4,201.7,25.3],[32.4,29.3,25.3],[81.0,151.7,25.3],[81.0,50.3,25.3],[129.6,188.7,25.3],[129.6,71.3,25.3],[178.2,207.7,25.3],[178.2,90.3,25.3],[226.8,207.7,25.3],[226.8,108.3,25.3],[275.4,188.7,25.3],[275.4,71.3,25.3],[324.0,153.7,25.3],[324.0,121.3,25.3],[372.6,202.7,25.3],[372.6,150.3,25.3]],"wy":228.0},"racing2":{"w":423,"h":181,"sc":0.3901,"wheels":[[77.0,117.0,57.0],[282.0,120.0,53.0]],"head":[175,28],"front":418,"rear":4,"roof":4,"body":[[33.8,45.6,26.4],[84.6,55.6,26.4],[135.4,97.1,26.4],[135.4,47.4,26.4],[186.1,97.1,26.4],[186.1,64.4,26.4],[236.9,85.6,26.4],[287.6,73.5,6.5],[338.4,97.1,26.4]],"wy":118.5},"cyber2":{"w":416,"h":216,"sc":0.3846,"wheels":[[82.7,154.0,58.6],[326.6,159.1,53.5]],"head":[185,24],"front":411,"rear":4,"roof":4,"body":[[33.3,124.0,26.0],[33.3,37.0,26.0],[83.2,91.0,26.0],[83.2,30.0,26.0],[133.1,125.0,26.0],[133.1,34.0,26.0],[183.0,135.6,26.0],[183.0,43.0,26.0],[233.0,135.6,26.0],[233.0,95.0,26.0],[282.9,124.0,26.0],[282.9,76.0,26.0],[332.8,100.0,26.0],[382.7,128.0,26.0]],"wy":156.6},"buggy2":{"w":378,"h":211,"sc":0.3968,"wheels":[[59.1,152.2,55.2],[316.0,152.0,55.4]],"head":[165,24],"front":373,"rear":4,"roof":4,"body":[[30.2,110.4,23.6],[30.2,27.6,23.6],[75.6,71.4,23.6],[75.6,37.6,23.6],[121.0,126.4,23.6],[121.0,58.6,23.6],[166.3,133.5,23.6],[166.3,36.6,23.6],[211.7,133.5,23.6],[211.7,86.6,23.6],[257.0,125.4,23.6],[257.0,70.6,23.6],[302.4,96.4,23.6],[302.4,66.6,23.6],[347.8,113.4,23.6],[347.8,70.6,23.6]],"wy":152.1},"ambulance":{"w":396,"h":255,"sc":0.404,"wheels":[[103.6,200.5,50.5],[310.6,200.9,50.1]],"head":[195,52],"front":391,"rear":4,"roof":4,"body":[[31.7,161.2,24.8],[31.7,61.8,24.8],[79.2,136.2,24.8],[79.2,56.8,24.8],[126.7,135.2,24.8],[126.7,28.8,24.8],[174.2,177.2,24.8],[174.2,33.8,24.8],[221.8,179.2,24.8],[221.8,114.8,24.8],[269.3,173.2,24.8],[269.3,97.8,24.8],[316.8,137.2,24.8],[364.3,162.2,24.8],[364.3,124.8,24.8]],"wy":200.7},"garbage":{"w":449,"h":255,"sc":0.412,"wheels":[[90.4,205.6,45.4],[179.4,204.9,46.1],[362.0,201.8,49.2]],"head":[320,56],"front":444,"rear":3,"roof":4,"body":[[35.9,178.9,28.1],[35.9,72.1,28.1],[89.8,138.9,28.1],[89.8,40.1,28.1],[143.7,161.9,28.1],[143.7,35.1,28.1],[197.6,141.9,28.1],[197.6,48.1,28.1],[251.4,181.0,28.1],[251.4,54.1,28.1],[305.3,181.0,28.1],[305.3,81.1,28.1],[359.2,139.9,28.1],[413.1,161.9,28.1],[413.1,124.1,28.1]],"wy":204.1},"starter3":{"w":390,"h":214,"sc":0.3846,"wheels":[[69.2,150.1,59.7],[298.3,150.7,59.0]],"head":[170,28],"front":385,"rear":4,"roof":4,"body":[[31.2,79.6,24.4],[31.2,28.4,24.4],[78.0,68.6,24.4],[78.0,28.4,24.4],[124.8,100.6,24.4],[124.8,55.4,24.4],[171.6,128.6,24.4],[171.6,40.4,24.4],[218.4,128.6,24.4],[218.4,89.4,24.4],[265.2,74.6,24.4],[312.0,67.0,24.0],[358.8,108.6,24.4]],"wy":150.4},"mmonster3":{"w":370,"h":272,"sc":0.4054,"wheels":[[79.9,194.1,73.8],[287.6,193.3,74.5]],"head":[145,32],"front":366,"rear":4,"roof":4,"body":[[29.6,111.9,23.1],[29.6,57.1,23.1],[74.0,98.9,23.1],[74.0,56.1,23.1],[118.4,103.9,23.1],[118.4,27.1,23.1],[162.8,167.9,23.1],[162.8,80.1,23.1],[207.2,167.9,23.1],[207.2,76.1,23.1],[251.6,104.9,23.1],[251.6,58.1,23.1],[296.0,96.9,23.1],[296.0,64.1,23.1],[340.4,106.9,23.1],[340.4,74.1,23.1]],"wy":193.7},"buggy3":{"w":410,"h":221,"sc":0.378,"wheels":[[65.9,156.8,60.0],[315.5,156.9,59.8]],"head":[163,30],"front":406,"rear":4,"roof":4,"body":[[32.8,80.4,25.6],[82.0,74.4,25.6],[131.2,116.4,25.6],[131.2,52.6,25.6],[180.4,134.4,25.6],[180.4,61.6,25.6],[229.6,135.4,25.6],[229.6,87.6,25.6],[278.8,81.4,25.6],[328.0,67.0,24.0],[377.2,127.4,25.6],[377.2,86.6,25.6]],"wy":156.9},"desert3":{"w":385,"h":220,"sc":0.3896,"wheels":[[65.7,155.7,60.0],[299.9,156.5,59.2]],"head":[145,30],"front":380,"rear":4,"roof":4,"body":[[30.8,83.9,24.1],[30.8,53.1,24.1],[77.0,72.9,24.1],[123.2,96.9,24.1],[123.2,28.1,24.1],[169.4,134.9,24.1],[169.4,82.1,24.1],[215.6,134.9,24.1],[215.6,72.1,24.1],[261.8,77.9,24.1],[308.0,67.9,24.1],[354.2,120.9,24.1],[354.2,84.1,24.1]],"wy":156.1},"pickup3":{"w":423,"h":217,"sc":0.3783,"wheels":[[95.5,160.6,51.5],[327.2,160.1,52.0]],"head":[195,36],"front":418,"rear":4,"roof":4,"body":[[33.8,123.6,26.4],[33.8,60.4,26.4],[84.6,76.6,26.4],[135.4,90.6,26.4],[186.1,136.6,26.4],[186.1,30.4,26.4],[236.9,135.6,26.4],[236.9,85.4,26.4],[287.6,101.6,26.4],[287.6,62.4,26.4],[338.4,75.6,26.4],[389.2,128.6,26.4],[389.2,74.4,26.4]],"wy":160.3},"police3":{"w":412,"h":209,"sc":0.3762,"wheels":[[88.7,152.1,51.9],[302.8,152.0,52.1]],"head":[150,34],"front":407,"rear":4,"roof":4,"body":[[33.0,122.2,25.8],[33.0,73.8,25.8],[82.4,67.2,25.8],[131.8,87.2,25.8],[131.8,29.8,25.8],[181.3,129.2,25.8],[181.3,78.8,25.8],[230.7,129.2,25.8],[230.7,66.8,25.8],[280.2,71.2,25.8],[329.6,79.2,25.8],[379.0,125.2,25.8],[379.0,85.8,25.8]],"wy":152.1},"tow3":{"w":411,"h":293,"sc":0.3893,"wheels":[[118.9,237.1,51.0],[322.9,237.0,51.0]],"head":[228,112],"front":406,"rear":3,"roof":3,"body":[[32.9,199.3,25.7],[32.9,29.7,25.7],[82.2,173.3,25.7],[82.2,55.7,25.7],[131.5,154.3,25.7],[131.5,87.7,25.7],[180.8,212.3,25.7],[180.8,138.7,25.7],[230.2,213.3,25.7],[230.2,119.7,25.7],[279.5,184.3,25.7],[328.8,153.3,25.7],[378.1,204.3,25.7],[378.1,149.7,25.7]],"wy":237.1},"dozer3":{"w":414,"h":216,"sc":0.3744,"wheels":[[75.6,160.0,51.1],[212.5,160.6,50.5]],"head":[145,36],"front":409,"rear":4,"roof":4,"body":[[33.1,104.1,25.9],[33.1,59.9,25.9],[82.8,82.1,25.9],[132.5,131.1,25.9],[132.5,29.9,25.9],[182.2,91.1,25.9],[231.8,80.1,25.9],[281.5,139.4,25.9],[281.5,93.9,25.9],[331.2,139.4,25.9],[331.2,98.9,25.9],[380.9,141.2,24.2]],"wy":160.3},"showcar":{"w":793,"h":301,"sc":0.1955,"wheels":[[157.9,213.5,83.7],[609.1,213.3,83.9]],"head":[262,70],"front":789,"rear":3,"roof":4,"body":[[63.4,168.8,49.6],[158.6,85.5,37.5],[253.8,168.8,49.6],[253.8,62.6,49.6],[348.9,168.8,49.6],[444.1,168.8,49.6],[444.1,53.6,49.6],[539.2,108.0,47.0],[634.4,108.0,33.0],[729.6,168.8,49.6]],"wy":213.4}};
const GEN_CARS={
 g_pickup:{m:'pickup3',name:'Пикап',desc:'Надёжный и цепкий',mass:1.2,top:1.05,acc:1.0,grip:1.05,air:1.0,nitro:1.0},
 g_buggy:{m:'buggy3',name:'Багги-каркас',desc:'Лёгкий, лучше всех крутится',mass:0.85,top:1.0,acc:1.0,grip:1.05,air:1.2,nitro:1.05},
 g_rally:{m:'rally2',name:'Ралли',desc:'Самый быстрый на прямой',mass:1.08,top:1.25,acc:1.15,grip:1.15,air:1.1,nitro:1.2},
 g_monster:{m:'monster2',name:'Монстр-трак',desc:'Огромные колёса, переезжает всё',mass:1.5,top:0.95,acc:0.95,grip:1.15,air:0.95,nitro:1.0,bounce:0.35},
 g_tractor:{m:'tractor2',name:'Трактор',desc:'Медленный, но тянет как танк',mass:1.6,top:0.78,acc:0.9,grip:1.3,air:0.7,nitro:0.9},
 o_monster:{m:'mmonster3',name:'Мини-монстр',desc:'Открытая рама, прыгучий',mass:1.15,top:1.0,acc:1.05,grip:1.1,air:1.15,nitro:1.0,bounce:0.33},
 o_shark:{m:'shark',name:'Акула',desc:'Кусачая и шустрая',mass:1.0,top:1.06,acc:1.02,grip:1.0,air:1.1,nitro:1.1},
 o_racer:{m:'racer',name:'Болид',desc:'Максимальная скорость',mass:1.12,top:1.3,acc:1.2,grip:1.16,air:1.0,nitro:1.25},
 o_crab:{m:'crab',name:'Краб',desc:'Тяжёлые клешни спереди',mass:1.45,top:1.08,acc:1.2,grip:1.15,air:0.85,nitro:0.95},
 o_rover:{m:'rover',name:'Луноход',desc:'Шесть колёс — не перевернёшь',mass:1.3,top:0.9,acc:0.95,grip:1.3,air:0.85,nitro:1.0},
 o_rocket:{m:'rocket',name:'Ракета',desc:'Мощнейшее нитро',mass:1.05,top:1.15,acc:1.1,grip:0.95,air:1.0,nitro:1.4},
 o_tank3:{m:'tank3',name:'Вездеход',desc:'Военный, крепкий',mass:1.45,top:1.03,acc:1.1,grip:1.15,air:0.8,nitro:1.0},
 o_hotrod:{m:'hotrod',name:'Хот-род',desc:'Огромный мотор, дикий разгон',mass:1.2,top:1.1,acc:1.3,grip:1.0,air:0.95,nitro:1.15},
 c_military:{m:'military2',name:'Военный джип',desc:'Перк — выдвижной пулемёт',mass:1.35,top:0.92,acc:0.95,grip:1.05,air:0.85,nitro:1.0},
 c_armored:{m:'armored2',name:'Броневик',desc:'Тяжёлая броня, водитель в люке',mass:1.7,top:0.82,acc:0.82,grip:1.15,air:0.7,nitro:0.9},
 c_engineer:{m:'tow3',name:'Эвакуатор',desc:'С краном, тянет как трактор',mass:1.5,top:0.85,acc:0.9,grip:1.2,air:0.8,nitro:0.95},
 c_racing:{m:'racing2',name:'Болид-лайм',desc:'Чистая скорость',mass:0.85,top:1.32,acc:1.25,grip:0.95,air:1.1,nitro:1.25},
 c_cyber:{m:'cyber2',name:'Кибер-кар',desc:'Неон и энергия',mass:1.05,top:1.12,acc:1.1,grip:1.05,air:1.05,nitro:1.25},
 o_ambulance:{m:'ambulance',name:'Скорая',desc:'Сама себя чинит',mass:1.25,top:1.0,acc:1.0,grip:1.1,air:0.95,nitro:1.05},
 o_garbage:{m:'garbage',name:'Мусоровоз',desc:'Три оси, огромный вес',mass:2.0,top:0.8,acc:0.85,grip:1.25,air:0.6,nitro:1.1},
 c_police:{m:'police3',name:'Полиция',desc:'Кабриолет с мигалкой',mass:1.2,top:1.06,acc:1.1,grip:1.1,air:1.0,nitro:1.1},
 c_muscle:{m:'muscle2',name:'Мускул-кар',desc:'Мощный мотор, быстрый разгон',mass:1.1,top:1.15,acc:1.12,grip:0.92,air:0.9,nitro:1.1},
 c_desert:{m:'desert3',name:'Пустынник',desc:'Лёгкий багги для песка',mass:1.0,top:1.05,acc:1.05,grip:1.1,air:1.1,nitro:1.0},
 o_starter:{m:'starter3',name:'Фирменный багги',desc:'Стартовая машина FALL HEAD',mass:1.0,top:1.05,acc:1.05,grip:1.05,air:1.1,nitro:1.0},
 o_showcar:{m:'showcar',name:'Витрина',desc:'Модель для наклеек',mass:1,top:1,acc:1,grip:1,air:1,nitro:1},
 o_dozer:{m:'dozer3',name:'Бульдозер',desc:'Ковш спереди, очень тяжёлый',mass:1.7,top:0.96,acc:1.08,grip:1.3,air:0.7,nitro:0.9},
 o_fire:{m:'fire',name:'Пожарная',desc:'Сбивает струёй воды',mass:1.4,top:1.06,acc:1.14,grip:1.18,air:0.9,nitro:1.0},
 o_beetle:{m:'beetle',name:'Жук',desc:'Крепкий панцирь',mass:1.3,top:0.95,acc:1.0,grip:1.15,air:0.9,nitro:1.0},
 o_ice:{m:'icecar',name:'Ледышка',desc:'Быстрый разгон и мощное нитро',mass:1.1,top:1.14,acc:1.15,grip:1.08,air:1.0,nitro:1.05},
 o_dragon:{m:'dragon',name:'Дракон',desc:'Дышит огнём',mass:1.12,top:1.0,acc:1.0,grip:1.05,air:1.15,nitro:1.1},
 o_robot:{m:'robot',name:'Робо-кар',desc:'Робот с пулемётом',mass:1.15,top:1.0,acc:1.05,grip:1.1,air:1.0,nitro:1.1},
 o_pumpkin:{m:'pumpkin',name:'Тыква',desc:'Хэллоуинский бомбомёт',mass:1.05,top:1.0,acc:1.0,grip:1.05,air:1.2,nitro:1.0},
 g_truck:{m:'truck2',name:'Тягач',desc:'Три оси и огромная масса',mass:2.0,top:0.86,acc:0.82,grip:1.2,air:0.6,nitro:1.25}
};
// Корпус не должен закрывать голову: всё, что выше низа головы, срезаем
function clampBody(B,hx,hy){const lim=hy+8;const out=[];B.forEach(([x,y,r])=>{if(y<lim+2)return;const top=y-r;if(top<lim)r=Math.max(5,y-lim);out.push([x,y,r]);});return out.length?out:B;}
function buildGenCar(k,o){const m=GEN_META[o.m],sc=m.sc,oy=m.wy,ox=m.w/2,X=v=>(v-ox)*sc,Y=v=>(v-oy)*sc;const r0=Math.max(...m.wheels.map(w=>w[2]))*sc;
 return{name:o.name,desc:o.desc,mass:o.mass,acc:o.acc,top:o.top,nitro:o.nitro,speed:1600*o.top,air:17*o.air/Math.sqrt(o.mass),mu:o.grip,grip0:o.grip,bounce:o.bounce||0.2,wheelR:r0,rim:'#d2b469',depth:0,
  wheels:m.wheels.map(w=>[X(w[0]),Y(w[1]),w[2]*sc]),head:[X(m.head[0]),Y(m.head[1]),13.5],body:clampBody(m.body.map(b=>[X(b[0]),Y(b[1]),b[2]*sc]),X(m.head[0]),Y(m.head[1])),sprite:'gen_'+o.m,
  spr:{sc,ox,oy,w:m.w,h:m.h,smooth:true},mount:[X(m.front)-3,Y(oy-0.85*m.wheels[m.wheels.length-1][2])],top:Y(m.roof+18),susp:true,draw(){}};}
Object.entries(GEN_CARS).forEach(([k,o])=>{CARS[k]=buildGenCar(k,o);const f='gen_'+o.m;const bi=new Image();bi.onload=()=>{IMG['car_'+f]=bi;};bi.src='assets/cars/gen/'+f+'_body.png';const wi=new Image();wi.onload=()=>{IMG['wheel_'+f]=wi;};wi.src='assets/cars/gen/'+f+'_wheel.png';});
const CAR_KEYS=Object.keys(CARS);
// Утверждённые машины из архива FALL_HEAD_CARS_PACK. Включаются по одной после одобрения.
const RETIRED_CARS=['c_buggy','c_monster','c_ice','c_fire','c_military','c_armored','c_engineer','c_racing','c_cyber','g_buggy'];
const APPROVED_CARS=['o_starter','o_ambulance','o_garbage','c_military','c_armored','c_engineer','c_racing','c_cyber','g_buggy','o_dozer','o_fire','o_beetle','o_ice','o_dragon','o_robot','o_pumpkin','c_buggy','o_shark','o_monster','o_racer','o_crab','o_rover','o_rocket','o_tank3','o_hotrod','g_pickup','g_buggy','g_rally','g_monster','g_tractor','g_truck','c_muscle','c_desert','c_police','c_racing','c_fire','c_military','c_engineer','c_armored','c_monster','c_ice','c_cyber'];
/* УБРАНЫ (26.12): повторяли другие машины. Чертежи остались — если у соперника старая версия, его машина всё равно нарисуется. Деньги возвращает assets/js/arms.js */
const GONE_CARS=['g_truck','c_engineer','g_tractor','c_racing','c_desert','g_pickup'];
const CAR_ORDER=[...new Set(APPROVED_CARS)].filter(k=>!GONE_CARS.includes(k)&&(!RETIRED_CARS.includes(k)||(typeof GEN_CARS!=='undefined'&&GEN_CARS[k])));
CARS.buggy.name='Багги (старый)';CARS.monster.name='Монстр-трак (старый)';CARS.armored.name='Броневик (старый)';

/* ---------- АРЕНЫ ---------- */
const ARENAS={
 stadium:{name:'Арена',desc:'Классическая арена',shape:'bowl',g:1500,deco:'img',bg:'arena',sky:['#0c0820','#2e2050'],ground:'#5e5876',ground2:'#47415c',top:'#f2c230',stand:'#241a40',tint:'rgba(120,70,220,.22)',beam:'rgba(200,170,255,'},
 hill:{name:'Волны',desc:'Волнистая трасса и платформа над центром',plats:[[700,900,520]],shape:'waves',g:1500,deco:'img',bg:'waves',sky:['#1a0c08','#4a2416'],ground:'#6a5a58',ground2:'#504240',top:'#f5b52e',stand:'#3a2218',tint:'rgba(255,120,40,.18)',beam:'rgba(255,210,150,'},
 ramps:{name:'Трамплины',desc:'Трамплины и две верхние полки',plats:[[330,520,480],[1080,1270,480]],shape:'ramps',g:1500,deco:'img',bg:'harbor',sky:['#06121c','#123048'],ground:'#4f5e6e',ground2:'#3d4955',top:'#62d860',stand:'#10263a',tint:'rgba(40,160,255,.18)',beam:'rgba(170,230,255,'},
 mesa:{name:'Плато',desc:'Возвышенность, полки по бокам, снизу поднимается лава',lavaSD:true,plats:[[150,330,560],[1270,1450,560]],shape:'mesa',g:1500,deco:'img',bg:'mesa',sky:['#1a0618','#3e1240'],ground:'#6e5a7a',ground2:'#56465f',top:'#ff7ab8',stand:'#2e1630',tint:'rgba(255,60,160,.18)',beam:'rgba(255,190,230,'},
 moon:{name:'Луна',shape:'moon',g:380,slow:0.75,deco:'img',bg:'moon',sky:['#03041a','#1b1f4a'],ground:'#7d79b0',ground2:'#68649a',top:'#dcdaf5',desc:'Низкая гравитация, метеоритный дождь'},
 ice:{name:'Ледяной мир',shape:'ice',g:1500,deco:'img',bg:'iceworld',snow:true,sky:['#060f2e','#1f4a8a'],ground:'#8fbce0',ground2:'#78a6cc',top:'#f4fbff',surf:x=>(x<470||x>1130)?1.0:0.3,desc:'Ледяная вода и тонкие льдины, сосульки'},
 lava:{name:'Вулкан',lavaSD:true,shape:'volcano',g:1500,deco:'img',bg:'volcano',sky:['#1a0505','#5a1a0a'],ground:'#3e2a28',ground2:'#2c1c1b',top:'#9a5a40',spawn:[540,1060],desc:'Яма с лавой и ломающийся мост, извержения, в конце лава поднимается'},
 canyon:{name:'Каньон',desc:'Огромный каньон: полки, песчаные бури, в конце поднимается лава',shape:'canyon',w:2800,g:1500,deco:'img',bg:'canyon',sky:['#7a2a5a','#ff9a3c'],ground:'#b5652f',ground2:'#8a4a22',top:'#f0b060',wind:true,lavaSD:true,spawn:[700,2100],
  plats:[[600,820,560],[1300,1500,450],[1980,2200,560],[980,1140,300],[1660,1820,300]]},
 city:{name:'Неон-сити',desc:'Крыши небоскрёбов: батуты подбрасывают в небо, полки сверху',shape:'city',w:2600,g:1450,deco:'img',bg:'city',sky:['#0a0420','#3a1a5a'],ground:'#3a3550',ground2:'#2a2640',top:'#ff4fd8',spawn:[620,1980],
  plats:[[480,680,540],[1210,1390,420],[1920,2120,540],[860,1000,290],[1600,1740,290]],pads:[[1080,90],[1540,90]]},
 jungle:{name:'Джунгли',desc:'Древний храм: катятся каменные шары, в конце поднимается болото',shape:'jungle',w:2600,g:1500,deco:'img',bg:'jungle',sky:['#0e2a1a','#3a6a3a'],ground:'#5a4a2a',ground2:'#3e3420',top:'#7cc24a',balls:'stone',lavaSD:true,liquid:'swamp',spawn:[620,1980],
  plats:[[520,700,520],[1220,1380,400],[1900,2080,520]]},
 valley:{name:'Снежная долина',desc:'Снегопад, скользкий центр, лавины катят снежные комья',shape:'valley',w:2600,g:1450,deco:'img',bg:'valley',sky:['#1a2a5a','#8ab8e8'],ground:'#a8c8e8',ground2:'#8aaed0',top:'#ffffff',snow:true,balls:'snow',surf:x=>(x>1000&&x<1600)?0.6:1,spawn:[620,1980],
  plats:[[560,740,540],[1860,2040,540],[1220,1380,360]]},
 junk:{name:'Завод',shape:'factory',g:1500,deco:'img',bg:'factory',sky:['#120c14','#33202a'],ground:'#4a4a58',ground2:'#3a3a46',top:'#a0a6b4',desc:'Пресс, грузы, лифты'}
};
const GY_ICE=820;
const ARENA_KEYS=['stadium','moon','ice','lava','hill','ramps','mesa','canyon','city','jungle','valley'];
function plat(x0,x1,y,h=22){return [[x0,y],[x1,y],[x1-6,y+h],[x0+6,y+h]];}
function arenaSolids(A){const L=[];
 (A.plats||[]).forEach(q=>L.push(Object.assign(plat(q[0],q[1],q[2]),{plat:true})));
 if(A.shape==='moon'){L.push([[772,822],[778,806],[792,797],[810,799],[824,808],[830,822]]);}
 return L;}
const bump=(x,c,w)=>{const d=(x-c)/w;return Math.abs(d)<1?0.5+0.5*Math.cos(Math.PI*d):0;};
function midProfile(shape,A){const GY=820,p=[];const WW=(A&&A.w)||1600;
 if(shape==='canyon'){for(let x=330;x<WW-320;x+=20)p.push([x,GY-70*bump(x,820,200)-120*Math.min(1,bump(x,1400,300)*1.6)-70*bump(x,1980,200)]);return p;}
 if(shape==='city'){const st=[[320,0],[560,0],[620,-60],[900,-60],[960,0],[1180,0],[1240,-120],[1360,-120],[1420,0],[1640,0],[1700,-60],[1980,-60],[2040,0],[WW-320,0]];st.forEach(([x,y])=>p.push([x,GY+y]));return p;}
 if(shape==='valley'){for(let x=330;x<WW-320;x+=20)p.push([x,GY-90*bump(x,700,220)-90*bump(x,WW-700,220)+40*bump(x,WW/2,260)]);return p;}
 if(shape==='jungle'){for(let x=330;x<WW-320;x+=20){const e=clamp(Math.min(x-330,WW-330-x)/170,0,1);p.push([x,GY-50*Math.abs(Math.sin(x/170))*e*e*(3-2*e)-60*bump(x,WW/2,240)]);}return p;} /* e — плавный край: раньше у стен была ступенька 47 px */
 if(shape==='waves'){for(let i=1;i<=47;i++){const u=i/48;p.push([320+960*u,GY-88*(1-Math.cos(4*Math.PI*u))/2]);}}
 else if(shape==='ramps'){p.push([470,GY],[600,GY-80],[640,GY-80],[700,GY],[900,GY],[960,GY-80],[1000,GY-80],[1130,GY]);}
 else if(shape==='mesa'){p.push([540,GY]);for(let i=1;i<=8;i++){const u=i/8;p.push([540+70*u,GY-95*(0.5-0.5*Math.cos(Math.PI*u))]);}p.push([990,GY-95]);for(let i=1;i<=8;i++){const u=i/8;p.push([990+70*u,GY-95*(0.5+0.5*Math.cos(Math.PI*u))]);}}
 else if(shape==='lava'){p.push([630,GY],[660,GY+45],[940,GY+45],[970,GY]);}
 else if(shape==='junk'){for(let i=1;i<=47;i++){const u=i/48;p.push([320+960*u,GY-Math.abs(Math.sin(2.5*Math.PI*u))*(32+28*Math.sin(5*u+1))]);}}
 else if(shape==='ice'){for(let x=330;x<660;x+=15)p.push([x,GY-40*Math.exp(-Math.pow((x-500)/55,2))]);p.push([660,GY],[672,GY+150],[928,GY+150],[940,GY]);for(let x=955;x<1280;x+=15)p.push([x,GY-40*Math.exp(-Math.pow((x-1100)/55,2))]);}
 else if(shape==='moon'){const f=x=>{let y=0;[[600,72,24],[1010,82,28]].forEach(([cx,w,dp])=>{const d=(x-cx)/w,ad=Math.abs(d);if(ad<1)y-=dp*(1-d*d);y+=13*Math.exp(-Math.pow((ad-1.08)/0.22,2));});return y;};
  for(let i=1;i<=95;i++){const x=320+960*i/96;p.push([x,GY-f(x)]);}}
 return p;}
function arcPts(cx,cy,R,a0,a1,n){const p=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;p.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]);}return p;}
function buildArena(A){
 const GY=820,R=280,L=40,RX=(A.w||1600)-40;
 let pts;
 if(A.shape==='volcano'){const VY=752;pts=[[L,-3200],[L,VY-R]].concat(arcPts(L+R,VY-R,R,Math.PI,Math.PI/2,16).slice(1),[[600,VY],[640,VY+4],[640,930],[960,930],[960,VY+4],[1000,VY]],arcPts(RX-R,VY-R,R,Math.PI/2,0,16),[[RX,-3200]]);}
 else{pts=[[L,-3200],[L,GY-R]];
 pts=pts.concat(arcPts(L+R,GY-R,R,Math.PI,Math.PI/2,16).slice(1));
 pts=pts.concat(midProfile(A.shape,A));
 pts=pts.concat(arcPts(RX-R,GY-R,R,Math.PI/2,0,16));
 pts.push([RX,-3200]);}
 const segs=[];const solids=arenaSolids(A);
 solids.forEach(poly=>{const n0=segs.length;for(let i=0;i<poly.length;i++){const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%poly.length];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.01)continue;segs.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid:true});}
  if(poly.plat){poly.sg=segs.slice(n0);poly.sg.forEach(q=>q.P=poly);poly.x0=Math.min(...poly.map(p=>p[0]));poly.x1=Math.max(...poly.map(p=>p[0]));poly.y0=Math.min(...poly.map(p=>p[1]));poly.y1=Math.max(...poly.map(p=>p[1]));}});
 for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.01)continue;
  segs.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by)});}
 const path=new Path2D();path.moveTo(-4000,-3200);pts.forEach(p=>path.lineTo(p[0],p[1]));path.lineTo(5600,-3200);path.lineTo(5600,5000);path.lineTo(-4000,5000);path.closePath();
 const edge=new Path2D();edge.moveTo(pts[1][0],-3200);for(let i=1;i<pts.length-1;i++)edge.lineTo(pts[i][0],pts[i][1]);edge.lineTo(RX,-3200);
 // декор: звёзды/облака
 const deco={stars:[],clouds:[],craters:[]};
 for(let i=0;i<120;i++)deco.stars.push([rnd(-800,2400),rnd(-600,700),rnd(0.6,2.2)]);
 for(let i=0;i<6;i++)deco.clouds.push([rnd(0,1600),rnd(60,330),rnd(0.7,1.4)]);
 for(let i=0;i<9;i++)deco.craters.push([rnd(340,1260),rnd(850,890),rnd(12,30)]);
 return {pts,segs,path,edge,deco,solids,crowd:A.deco==='indoor'?buildCrowd(A):null};
}

/* ---------- ТРИБУНЫ С ФАНАТАМИ (рисуются один раз в картинку) ---------- */
function rng32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function buildCrowd(A){
 const S=0.42,X0=-320,Y0=170,Wd=2240,Hd=560,R=rng32(11),pk=a=>a[Math.floor(R()*a.length)];
 const shirts=['#ff4b4b','#3d8bff','#ffd23f','#ffffff','#2fbf71','#b36bff','#ff8a2b','#1d1d2a','#ff6fae'];
 const skins=['#ffd2a8','#e8b07c','#c98a58','#8d5a3a','#f1c27d'];
 const fans=[];for(let y=Y0+26;y<Y0+Hd-10;y+=19)for(let x=X0;x<X0+Wd;x+=15){if(R()<0.08)continue;fans.push({x:x+R()*6,y:y+R()*4,sh:pk(shirts),sk:pk(skins),ph:R()<0.5,hat:R()<0.15?pk(shirts):null,sign:R()<0.025?pk(['#ff4b4b','#3d8bff','#ffd23f']):null});}
 const frames=[];
 for(let f=0;f<3;f++){const cv2=document.createElement('canvas');cv2.width=Math.ceil(Wd*S);cv2.height=Math.ceil(Hd*S);const c=cv2.getContext('2d');c.scale(S,S);c.translate(-X0,-Y0);
  c.fillStyle=A.stand;c.fillRect(X0,Y0,Wd,Hd);
  for(let y=Y0+26;y<Y0+Hd;y+=19){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(X0,y+12,Wd,3);}
  fans.forEach(F=>{const up=f===1?(F.ph?-3:0):f===2?(F.ph?-8:-5):0,yy=F.y+up;
   if(f===2){c.strokeStyle=F.sk;c.lineWidth=3;c.beginPath();c.moveTo(F.x-5,yy+2);c.lineTo(F.x-9,yy-11);c.moveTo(F.x+5,yy+2);c.lineTo(F.x+9,yy-11);c.stroke();}
   c.fillStyle=F.sh;c.fillRect(F.x-6,yy,12,12);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(F.x-6,yy+8,12,4);
   c.fillStyle=F.sk;c.fillRect(F.x-5,yy-10,10,10);
   if(F.hat){c.fillStyle=F.hat;c.fillRect(F.x-6,yy-12,12,4);}
   if(F.sign){const sy=yy-30+(f===1?3:0);c.fillStyle='#ddd';c.fillRect(F.x-1,sy+10,2,14);c.fillStyle=F.sign;c.fillRect(F.x-14,sy,28,15);c.fillStyle='#fff';c.fillRect(F.x-9,sy+5,18,4);}
  });
  const g=c.createLinearGradient(0,Y0,0,Y0+Hd);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(0.6,'rgba(0,0,0,.15)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X0,Y0,Wd,Hd);
  c.fillStyle='rgba(8,4,24,.5)';c.fillRect(X0,Y0,Wd,Hd);c.fillStyle=A.tint;c.fillRect(X0,Y0,Wd,Hd);
  frames.push(cv2);}
 return{frames,X0,Y0,Wd,Hd};
}
/* ---------- пиксельный рендер: рисуем в маленький холст и растягиваем ---------- */
const low=cv,lctx=ctx;let PX=1; // рисуем прямо в экранный холст — без лишнего копирования кадра
const tv=document.createElement('canvas');tv.width=192;tv.height=108;const tctx=tv.getContext('2d');
/* Safari сообщает настоящий размер экрана с опозданием (вырез, поворот, панели) — раз в 0,3 с сверяем и пересчитываем */
{let w=0,h=0,sf='';setInterval(()=>{const S=window.FH_SAFE,k=S?[S.l,S.r,S.t,S.b].join():'';if(innerWidth!==w||innerHeight!==h||CW!==innerWidth||CH!==innerHeight||k!==sf){w=innerWidth;h=innerHeight;sf=k;try{window.FH_uiApply&&FH_uiApply();}catch(e){}if(CW!==innerWidth||CH!==innerHeight)resize();}else if(window.FH_uiSafe)FH_uiSafe();},300);}
function resizeLow(){PX=1;}
addEventListener('resize',resizeLow);resizeLow();

/* ---------- создание машины ---------- */
function makeCar(type,facing,x,y,idx){
 const d=CARS[type],f=facing,circles=[];
 d.body.forEach(b=>circles.push({lx:b[0]*f,ly:b[1],r:b[2],t:'body'}));
 d.wheels.forEach((w,i)=>circles.push({lx:w[0]*f,ly:w[1],r:w[2]||d.wheelR,t:'wheel',wi:i}));
 circles.push({lx:d.head[0]*f,ly:d.head[1],r:d.head[2],t:'head'});
 let sw=0,cx=0,cy=0;
 circles.forEach(c=>{if(c.t==='head')return;const k=c.r*c.r*(c.t==='wheel'?1.6:1);sw+=k;cx+=c.lx*k;cy+=c.ly*k;});
 cx/=sw;cy/=sw;circles.forEach(c=>{c.lx-=cx;c.ly-=cy;});
 let I=0;circles.forEach(c=>{if(c.t==='head')return;const mi=d.mass*c.r*c.r*(c.t==='wheel'?1.6:1)/sw;I+=mi*(c.lx*c.lx+c.ly*c.ly+c.r*c.r/2);});
 return {type,d,f,idx,color:PCOL[idx],x,y,a:0,vx:0,vy:0,w:0,m:d.mass,invM:1/d.mass,I,invI:1/I,circles,cx,cy,
  su:d.susp?d.wheels.map(()=>0):null,sv:d.susp?d.wheels.map(()=>0):null,wheelRot:0,grounded:0,inp:0,dead:false,pending:false,weapon:null,wT:0,fireT:0,bot:null,flame:0,
  gadget:null,spd:1,grip:1,armor:0,armorMax:0,inv:0,gT:0,boostT:0,perk:perkOf(type),pcd:0.5,pcdMax:0.5,pT:0,pKind:null,nitro:1,boost:false,dmg:0,burn:0,dents:[],cuts:[],lostW:{},dVer:0};
}
// точка «чертежа» → мир
function defToWorld(car,dx,dy){const lx=car.f*dx-car.cx,ly=dy-car.cy,c=Math.cos(car.a),s=Math.sin(car.a);return [car.x+lx*c-ly*s,car.y+lx*s+ly*c];}

/* ---------- ЗВУК (синтез WebAudio) ---------- */
let AC=null,noiseBuf=null;
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}}if(AC&&AC.state!=='running'&&AC.state!=='closed'&&!__appHidden)AC.resume().catch(()=>{});return AC;}
let MASTER=null;function OUT(){if(!MASTER&&AC){MASTER=AC.createGain();MASTER.gain.value=(typeof SAVE!=='undefined'&&SAVE.vol!=null)?SAVE.vol:0.8;/* мягкий верх: резкий писк приглушён, громкие удары не хрипят */try{const h=AC.createBiquadFilter();h.type='highshelf';h.frequency.value=3800;h.gain.value=-5;const q=AC.createDynamicsCompressor();q.threshold.value=-14;q.ratio.value=4;q.attack.value=.004;q.release.value=.16;MASTER.connect(h).connect(q).connect(AC.destination);}catch(e){MASTER.connect(AC.destination);}}return MASTER||AC.destination;}
function muted(){return !AC||!G||G.demo||G.pred||(typeof SAVE!=='undefined'&&SAVE.sound===false);}
function tone(f,d,type='square',v=0.12,f2=null,delay=0){if(muted())return;if(type==='square'||type==='sawtooth'){type='triangle';v*=1.25;}/* без электронного писка */const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g).connect(OUT());o.start(t);o.stop(t+d+0.03);}
function noise(d,v=0.2,freq=800){if(muted())return;if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const ch=noiseBuf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;}const s=AC.createBufferSource();s.buffer=noiseBuf;const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=freq;const g=AC.createGain(),t=AC.currentTime;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);s.connect(fl).connect(g).connect(OUT());s.start(t);s.stop(t+d+0.03);}
let lastHitSnd=0;
const LOOPS={};
function loopNode(id,kind,freq){if(!AC)return null;let L=LOOPS[id];if(L)return L;const g=AC.createGain();g.gain.value=0;g.connect(OUT());
 let src,fl=null;if(kind==='noise'){if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const ch=noiseBuf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;}
  src=AC.createBufferSource();src.buffer=noiseBuf;src.loop=true;fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=freq;fl.Q.value=0.7;src.connect(fl).connect(g);}
 else{src=AC.createOscillator();src.type=kind;src.frequency.value=freq;fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=freq*6;src.connect(fl).connect(g);}
 src.start();L=LOOPS[id]={g,src,fl};return L;}
function loopSet(id,kind,freq,vol,f2){const L=loopNode(id,kind,freq);if(!L)return;const t=AC.currentTime;L.g.gain.setTargetAtTime(vol,t,0.05);if(f2!==undefined){if(L.src.frequency)L.src.frequency.setTargetAtTime(f2,t,0.05);else L.fl.frequency.setTargetAtTime(f2,t,0.05);}}
function soundStep(){const off=muted()||!G||G.state==='end';const ids=new Set();
 if(!off)G.cars.forEach((car,i)=>{if(car.dead)return;
  if(car.gadget==='saw'){const on=car.sawOn>0;loopSet('saw'+i,'sawtooth',300,on?0.05:0,300+car.sawSpin*28);loopSet('grind'+i,'noise',3200,(car.sawTick>0.06)?0.25:0);}
  if(car.flOn||car.pKind==='water'){loopSet('flame'+i,'noise',car.pKind==='water'?1800:700,0.22,car.pKind==='water'?1800:600+Math.random()*300);}else if(LOOPS['flame'+i])loopSet('flame'+i,'noise',700,0);
  loopSet('nitro'+i,'noise',2600,car.nOn?0.14:0);
  if(!car.bot){const sp=Math.hypot(car.vx,car.vy);loopSet('eng'+i,'sawtooth',55,G.state==='play'?0.018+Math.min(0.02,sp/60000):0,55+sp*0.07+(car.inp?20:0));}
  if(car.pKind==='antigrav')loopSet('ag'+i,'sine',180,0.05,180+Math.sin(performance.now()/120)*40);else if(LOOPS['ag'+i])loopSet('ag'+i,'sine',180,0);});
 if(off)for(const k in LOOPS)LOOPS[k].g.gain.setTargetAtTime(0,AC?AC.currentTime:0,0.05);
 if(!off&&G.lavaY<1000)loopSet('lava','noise',220,0.12);else if(LOOPS.lava)loopSet('lava','noise',220,0);}
const SFX={
 hit(p){const n=performance.now();if(n-lastHitSnd<90)return;lastHitSnd=n;noise(0.16,0.3*p,700);tone(110,0.14,'sine',0.3*p,45);},
 pick(){[523,659,784,1046].forEach((f,i)=>tone(f,0.12,'square',0.07,null,i*0.06));},
 shoot(){noise(0.1,0.22,1800);tone(240,0.1,'square',0.07,90);},
 boom(){noise(0.3,0.3,900);},
 ko(){noise(0.55,0.45,1400);tone(700,0.6,'sawtooth',0.1,60);},
 win(){[523,659,784,1046].forEach((f,i)=>tone(f,0.4,'triangle',0.12,null,i*0.13));},
 count(h){tone(h?880:440,0.16,'square',0.09);},
 laser(){tone(1400,0.28,'sawtooth',0.08,180);},
 hammer(){noise(0.25,0.18,900);tone(160,0.25,'triangle',0.08,60,0.15);},
 clang(){tone(900,0.25,'square',0.08,300);tone(1400,0.18,'triangle',0.06,600);noise(0.2,0.3,2200);},
 flameOn(){noise(0.3,0.15,700);},
 click(){tone(520,0.05,'square',0.05);}
};

/* ---------- СОСТОЯНИЕ ---------- */
const SEL={mode:'bot',diff:1,cars:['o_starter','o_starter'],arena:'stadium',gtab:0,gview:null};
/* ---------- СОХРАНЕНИЕ, ГАРАЖ, МАГАЗИН ---------- */
const SAVE_KEY='headcrash_save_v1';
function defLayout(){return{bot:{s:1,b:[{id:'0L',fx:0.075,fy:0.86},{id:'0R',fx:0.925,fy:0.86},{id:'0A',fx:0.075,fy:0.6},{id:'0B',fx:0.925,fy:0.6},{id:'0P',fx:0.8,fy:0.86}]},
 pvp:{s:0.9,b:[{id:'0L',fx:0.075,fy:0.86},{id:'0R',fx:0.19,fy:0.86},{id:'0A',fx:0.075,fy:0.64},{id:'0B',fx:0.075,fy:0.43},{id:'0P',fx:0.19,fy:0.64},{id:'1L',fx:0.81,fy:0.86},{id:'1R',fx:0.925,fy:0.86},{id:'1A',fx:0.925,fy:0.64},{id:'1B',fx:0.925,fy:0.43},{id:'1P',fx:0.81,fy:0.64}]}};}
const CAR_PRICE={o_starter:[0,'c'],o_ambulance:[4800,'c'],o_garbage:[7000,'c'],c_police:[3500,'c'],c_muscle:[4200,'c'],c_desert:[2800,'c'],o_dozer:[2000,'c'],o_fire:[1600,'c'],o_beetle:[1400,'c'],o_ice:[1800,'c'],o_dragon:[120,'g'],o_robot:[2400,'c'],o_pumpkin:[1300,'c'],o_shark:[700,'c'],o_monster:[1100,'c'],o_racer:[1700,'c'],o_crab:[1900,'c'],o_rover:[2100,'c'],o_rocket:[90,'g'],o_tank3:[2300,'c'],o_hotrod:[2700,'c'],g_pickup:[900,'c'],g_buggy:[1500,'c'],g_rally:[2200,'c'],g_monster:[2600,'c'],g_tractor:[2400,'c'],g_truck:[180,'g'],c_buggy:[0,'c'],c_muscle:[1200,'c'],c_desert:[1800,'c'],c_military:[2500,'c'],c_armored:[150,'g'],c_monster:[3000,'c'],c_ice:[3500,'c'],c_fire:[3500,'c'],c_police:[2000,'c'],c_engineer:[2800,'c'],c_racing:[60,'g'],c_cyber:[120,'g'],buggy:[0,'c'],pickup:[1500,'c'],monster:[3000,'c'],suv:[4500,'c'],armored:[150,'g'],truck:[300,'g'],sport:[2000,'c'],dozer:[200,'g']};
// дорогие машины
Object.assign(CAR_PRICE,{c_police:[3500,'c'],c_muscle:[4200,'c'],c_desert:[2800,'c'],c_military:[5500,'c'],c_armored:[200,'g'],c_engineer:[5000,'c'],c_racing:[220,'g'],c_cyber:[300,'g'],g_buggy:[3500,'c'],o_dozer:[6000,'c'],o_fire:[4500,'c'],o_beetle:[3800,'c'],o_ice:[5200,'c'],o_dragon:[250,'g'],o_robot:[7500,'c'],o_pumpkin:[3000,'c'],o_shark:[1800,'c'],o_monster:[3200,'c'],o_racer:[6500,'c'],o_crab:[5500,'c'],o_rover:[7000,'c'],o_rocket:[180,'g'],o_tank3:[8000,'c'],o_hotrod:[9000,'c'],g_pickup:[2500,'c'],g_rally:[6000,'c'],g_monster:[10000,'c'],g_tractor:[5000,'c'],g_truck:[400,'g']});
const HEAD_IMGS=['h_racer','h_dark','h_ginger','h_cap','h_girl2','h_aviator','h_beard','h_dj','h_girl','h_moto','h_bandana','h_mohawk','h_old','h_astro','h_bot','rookie','ninja','cowboy','viking','robot','astro','cat'];
HEAD_IMGS.forEach(k=>{const im=new Image();im.onload=()=>{IMG['head_'+k]=im;};im.src='assets/drivers/'+(k==='h_ginger'?'h_khan':k)+'.png';});
const DRIVERS={h_racer:{name:'Гонщик',price:[0,'c']},h_dark:{name:'Данчик',price:[300,'c']},h_ginger:{name:'Хан',price:[500,'c']},h_cap:{name:'Скейтер',price:[800,'c']},h_girl2:{name:'Пилотесса',price:[1200,'c']},h_aviator:{name:'Авиатор',price:[1400,'c']},h_beard:{name:'Волчара',price:[700,'c']},
 h_dj:{name:'Диджей',price:[900,'c']},h_girl:{name:'Гонщица',price:[1100,'c']},h_moto:{name:'Мотокроссер',price:[1300,'c']},h_bandana:{name:'Байкер',price:[1500,'c']},
 h_mohawk:{name:'Панк',price:[1700,'c']},h_old:{name:'Дед-лётчик',price:[40,'g']},h_astro:{name:'Астронавт',price:[60,'g']},h_bot:{name:'Робот-пилот',price:[80,'g']},
 rookie:{name:'Новичок',price:[0,'c']},ninja:{name:'Ниндзя',price:[1200,'c']},cowboy:{name:'Ковбой',price:[1800,'c']},viking:{name:'Викинг',price:[2500,'c']},robot:{name:'Робот',price:[60,'g']},astro:{name:'Космонавт',price:[90,'g']},cat:{name:'Котик',price:[120,'g']}};
const SKINS_OLD={std:{name:'Стандарт',price:[0,'c']},race:{name:'Гонка',price:[400,'c']},flames:{name:'Огонь',price:[900,'c']},camo:{name:'Камуфляж',price:[1300,'c']},zebra:{name:'Зебра',price:[1600,'c']},stars:{name:'Звёзды',price:[40,'g']},neon:{name:'Неон',price:[70,'g']},gold:{name:'Золото',price:[100,'g']}};
const SKINS={std:{name:'Без наклейки',price:[0,'c']},
 s95:{name:'«95»',price:[400,'c'],img:1},s09:{name:'«09 регион»',price:[400,'c'],img:1},ssueta:{name:'«Суета»',price:[600,'c'],img:1},sgaz:{name:'«Газ!»',price:[600,'c'],img:1},
 stopim:{name:'«До конца топим»',price:[800,'c'],img:1},swolf:{name:'Волк',price:[1000,'c'],img:1},slion:{name:'Лев',price:[1200,'c'],img:1},stiger:{name:'Тигр',price:[1200,'c'],img:1},
 sskull:{name:'Череп с ключами',price:[900,'c'],img:1},seagle:{name:'Орёл',price:[40,'g'],img:1},sbolt:{name:'Молния',price:[500,'c'],img:1},scrown:{name:'Корона',price:[60,'g'],img:1},
 flames:{name:'Пламя',price:[900,'c']},camo:{name:'Камуфляж',price:[1300,'c']}};
Object.keys(SKINS).forEach(k=>{if(!SKINS[k].img)return;const im=new Image();im.onload=()=>{IMG['stk_'+k]=im;};im.src='assets/stk/'+k+'.png';});
// положение наклейки на конкретной машине (доли спрайта) — двигается в редакторе
function stkPos(type,k,SW,SH){const p=(SAVE.stk||{})[type+'|'+k];if(p)return p;const m=GEN_META[(CARS[type]||{}).sprite?.slice(4)]||null;let v=0.5;if(m){const r0=Math.max(...m.wheels.map(w=>w[2]));v=(m.wy-r0*1.15)/m.h;}return{u:0.5,v,s:1};}
function stkDraw(x,type,k,SW,SH,flip){const im=IMG['stk_'+k];if(!im)return;const P=stkPos(type,k,SW,SH),w=SW*0.26*P.s,h=w*im.height/im.width;x.save();x.translate(P.u*SW,P.v*SH);if(flip)x.scale(-1,1);x.drawImage(im,-w/2,-h/2,w,h);x.restore();}
function drawSticker(x,k,W,H,u,v,sz){x.save();x.globalCompositeOperation='source-atop';let sd=11;const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
 if(k==='race'){x.fillStyle='#ffffff';x.fillRect(0,v-sz*0.38,W,sz*0.22);x.fillRect(0,v+sz*0.02,W,sz*0.22);x.fillStyle='rgba(20,20,30,.5)';x.fillRect(0,v-sz*0.16,W,3);x.fillRect(0,v+sz*0.24,W,3);}
 if(k==='flames'){for(let i=0;i<6;i++){const y0=v-sz*0.5+i*sz*0.2,l=sz*(1.6+R()*1.2);x.beginPath();x.moveTo(u+sz*1.2,y0);x.quadraticCurveTo(u,y0-sz*0.25,u-l,y0+sz*0.08);x.quadraticCurveTo(u,y0+sz*0.15,u+sz*1.2,y0+sz*0.18);x.fillStyle=i%2?'#ffd23f':'#ff6a2b';x.fill();x.strokeStyle='rgba(60,10,0,.6)';x.lineWidth=2;x.stroke();}}
 if(k==='camo'){for(let i=0;i<26;i++){x.fillStyle=['rgba(70,90,40,.75)','rgba(40,50,25,.75)','rgba(130,120,70,.7)'][i%3];x.beginPath();x.ellipse(R()*W,R()*H,sz*(0.25+R()*0.35),sz*(0.15+R()*0.2),R()*3,0,7);x.fill();}}
 if(k==='zebra'){x.beginPath();x.moveTo(u-sz*0.1,v-sz*0.7);x.lineTo(u+sz*0.55,v-sz*0.7);x.lineTo(u+sz*0.15,v-sz*0.05);x.lineTo(u+sz*0.6,v-sz*0.05);x.lineTo(u-sz*0.3,v+sz*0.85);x.lineTo(u,v+sz*0.15);x.lineTo(u-sz*0.45,v+sz*0.15);x.closePath();x.fillStyle='#ffd23f';x.fill();x.lineWidth=4;x.strokeStyle='#1a1a24';x.stroke();}
 if(k==='stars'){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?sz*0.33:sz*0.75;x.lineTo(u+Math.cos(a)*rr,v+Math.sin(a)*rr);}x.closePath();x.fillStyle='#ffffff';x.fill();x.lineWidth=5;x.strokeStyle='#1a1a24';x.stroke();x.fillStyle='#ff3b30';x.beginPath();x.arc(u,v,sz*0.18,0,7);x.fill();}
 if(k==='neon'){x.shadowColor='#59d7ff';x.shadowBlur=12;x.fillStyle='#59d7ff';x.fillRect(0,v-sz*0.05,W,sz*0.12);x.fillStyle='#ff3bb0';x.shadowColor='#ff3bb0';x.fillRect(0,v+sz*0.22,W,sz*0.08);}
 if(k==='gold'){x.beginPath();x.arc(u,v,sz*0.7,0,7);x.fillStyle='#ffd23f';x.fill();x.lineWidth=5;x.strokeStyle='#1a1a24';x.stroke();x.fillStyle='#1a1a24';x.font='900 '+Math.round(sz)+'px FHInter,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('7',u,v+sz*0.05);}
 x.restore();}
const LVL_PRICE=[0,300,600,1000,1500];
let SAVE={coins:500,gems:50,owned:{},equip:{},up:{armor:0},layout:defLayout(),layoutV:6,cars:{},trophies:0,sel:null,sound:true,xp:0,lvl:1,stats:{},drv:{rookie:true},skn:{std:true},look:[{d:'rookie',s:'std'},{d:'rookie',s:'std'}],q:{},cal:{day:0,last:''},bonusLast:'',chestNext:0,tut:0};
/* переезд со старого адреса: прогресс приходит в самой ссылке (#mv=…), на сервер он не отправляется */
try{const h=location.hash.match(/^#mv=([\w-]+)$/);if(h){const t=new TextDecoder().decode(Uint8Array.from(atob(h[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))).replace(/[<>]/g,''),n=JSON.parse(t);let o=null;try{o=JSON.parse(localStorage.getItem(SAVE_KEY));}catch(e){}
 if(n&&typeof n==='object'&&n.owned&&typeof n.coins==='number'){const pw=x=>x?(x.lvl||1)*1e6+(x.xp||0):0;if(!o||pw(n)>=pw(o)||confirm('Здесь уже есть прогресс (уровень '+(o.lvl||1)+'). Заменить его старым (уровень '+(n.lvl||1)+')?')){localStorage.setItem(SAVE_KEY,JSON.stringify(n));FH_MOVED=1;}}
 history.replaceState(null,'',location.pathname+location.search);}}catch(e){}
SAVE.ug={};try{const sv=JSON.parse(localStorage.getItem(SAVE_KEY));if(sv&&typeof sv==='object'){SAVE=Object.assign(SAVE,sv);SAVE.up=Object.assign({armor:0},sv.up||{});}}catch(e){}
if(!SAVE.layout||!SAVE.layout.pvp||!SAVE.layout.bot)SAVE.layout=defLayout();
if(SAVE.layoutV!==6){ // 27.12: стрелки по краям экрана, бусты над ними, кнопки переворота больше нет
 SAVE.layout.bot=defLayout().bot;const L=SAVE.layout.pvp,D=defLayout().pvp;if(L&&L.b){const had=L.b.some(b=>b.id[1]==='F');L.b=L.b.filter(b=>b.id[1]!=='F');if(had)L.b=D.b;}else SAVE.layout.pvp=D;
 SAVE.layoutV=6;}
['bot','pvp'].forEach(k=>{const D=defLayout()[k];D.b.forEach(db=>{if(!SAVE.layout[k].b.find(x=>x.id===db.id))SAVE.layout[k].b.push(Object.assign({},db));});});
if(!SAVE.cars||typeof SAVE.cars!=='object')SAVE.cars={};
CAR_KEYS.forEach(k=>{if(!SAVE.cars[k])SAVE.cars[k]={own:(CAR_PRICE[k]||[1])[0]===0,lvl:1};});
['gems','xp','lvl'].forEach(k=>{if(typeof SAVE[k]!=='number')SAVE[k]=k==='gems'?50:k==='lvl'?1:0;});
['stats','drv','skn','q','cal'].forEach(k=>{if(!SAVE[k]||typeof SAVE[k]!=='object')SAVE[k]=k==='drv'?{rookie:true}:k==='skn'?{std:true}:k==='cal'?{day:0,last:''}:{};});
if(!Array.isArray(SAVE.look)||SAVE.look.length<2)SAVE.look=[{d:'h_racer',s:'std'},{d:'h_racer',s:'std'}];
if(!SAVE.acc||typeof SAVE.acc!=='object')SAVE.acc={none:true};SAVE.drv.h_racer=true;
if(!SAVE.drvV){SAVE.drvV=1;SAVE.look.forEach(l=>{if(l.d==='rookie')l.d='h_racer';});}SAVE.look.forEach(l=>{if(!l.a)l.a='none';});
if(SAVE.sel){SEL.diff=SAVE.sel.diff??1;SEL.arena=SAVE.sel.arena||'stadium';if(Array.isArray(SAVE.sel.cars))SEL.cars=SAVE.sel.cars.slice(0,2);}
if(!SAVE.starterV){SAVE.starterV=1;SEL.cars=SEL.cars.map(k=>k==='c_buggy'?'o_starter':k);}
SEL.cars=SEL.cars.map((k,i)=>(CAR_ORDER.includes(k)&&SAVE.cars[k].own)?k:'o_starter');
if(SEL.arena!=='random'&&!ARENAS[SEL.arena])SEL.arena='stadium';
function save(){if(__wipe)return;try{localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE));}catch(e){}}
function saveSel(){SAVE.sel={diff:SEL.diff,arena:SEL.arena,cars:SEL.cars.slice()};save();}
const GADGETS={
 ram:{name:'Шип-таран',icon:'🔱',price:300,desc:'Разгонись и бей носом: отбрасывает врага и мнёт кузов'},
 saw:{name:'Пила',icon:'⚙️',price:500,desc:'2 сек пила режет всё, чего коснётся',act:true},
  drill:{name:'Бур',icon:'🌀',price:600,desc:'Упрись буром во врага — сверлит кузов без остановки'},
 mines:{name:'Мины',icon:'💣',price:700,desc:'Мина позади. Враг наехал — подлетел на взрыве',act:true},
 hammer:{name:'Молот',icon:'🔨',price:900,desc:'Удар молотом сверху',act:true},
 flame:{name:'Огнемёт',icon:'🔥',price:950,desc:'Сам поджигает врага перед собой — машина горит и слабеет'},
 cannon:{name:'Пушка',icon:'💥',price:1100,desc:'Выстрел ядром: сильно мнёт и толкает',act:true},
 rocketl:{name:'Ракетница',icon:'🚀',price:1400,desc:'3 ракеты сами находят врага. Тебе не вредят',act:true},
 laser:{name:'Лазер',icon:'🔴',price:1800,desc:'Луч на секунду плавит всё, на чём держишь. Голову — не сразу',act:true}
};
const GKEYS=Object.keys(GADGETS);
// уникальная способность каждой машины (отдельная кнопка)
const PERKS={
 antigrav:{name:'Антигравитация',icon:'🪐',cd:9,desc:'3 сек почти без гравитации — паришь и мягко садишься'},
 pinch:{name:'Клешни',icon:'🦀',cd:7,desc:'Держи кнопку — держат врага до 2 сек и мнут, отпустил — швыряют'},
 scoop:{name:'Ковш',icon:'🚜',cd:5,desc:'Подцепляет врага ковшом и швыряет назад'},
 minigun:{name:'Пулемёт',icon:'🔫',cd:8,desc:'2,5 сек строчит очередью — сбивает с хода, от долгой очереди шлем трескается'},
 bomb:{name:'Бомба',icon:'💣',cd:6,desc:'Бросает бомбу дугой — взрыв подбрасывает соперника'},
 rocket:{name:'Ракета',icon:'🚀',cd:7,desc:'Две ракеты сами гонятся за соперником'},
 jump:{name:'Мега-прыжок',icon:'⏫',cd:5,desc:'Мощный прыжок вверх'},
 dash:{name:'Рывок',icon:'💨',cd:5,desc:'Резкий рывок вперёд'},
 shield:{name:'Щит',icon:'🛡️',cd:10,desc:'2,5 сек голова неуязвима'},
 shock:{name:'Ударная волна',icon:'📢',cd:9,desc:'Отбрасывает соперника'},
 flame:{name:'Огненный выхлоп',icon:'🔥',cd:7,desc:'Поджигает врага рядом'},
 cannon:{name:'Выстрел',icon:'💥',cd:2.4,desc:'Стреляет ядром'},
 heavy:{name:'Якорь',icon:'⚓',cd:8,desc:'Удар о землю подбрасывает врага рядом, потом 3 сек ты очень тяжёлый'},
 spin:{name:'Акробат',icon:'🔄',cd:4,desc:'Работает сама: в воздухе машина переворачивается на треть быстрее'},
 magnet:{name:'Магнитный луч',icon:'🧲',cd:7,desc:'2,4 сек тянет соперника к тебе'},
 bite:{name:'Укус',icon:'🦈',cd:5,desc:'Бросок вперёд и укус'},
 water:{name:'Водомёт',icon:'💦',cd:6,desc:'Мощная струя сносит соперника и тушит тебя'},
 repair:{name:'Ремонт',icon:'🔧',cd:12,desc:'Чинит вмятины и тушит огонь'},
 nitrofill:{name:'Турбо-бак',icon:'⛽',cd:9,desc:'Полный бак нитро и усиленное нитро'}
};
const PERK_OF={c_buggy:'spin',c_muscle:'dash',c_desert:'jump',c_military:'minigun',c_armored:'heavy',c_monster:'jump',c_ice:'shield',c_fire:'flame',c_police:'shock',c_engineer:'magnet',c_racing:'nitrofill',c_cyber:'rocket',
 g_pickup:'bomb',g_buggy:'dash',g_rally:'spin',g_monster:'jump',g_tractor:'heavy',g_truck:'shock',
 o_ambulance:'repair',o_garbage:'bomb',o_starter:'spin',o_dozer:'scoop',o_fire:'water',o_beetle:'shield',o_ice:null,o_dragon:'flame',o_robot:'minigun',o_pumpkin:'bomb',
 o_monster:'jump',o_shark:'bite',o_racer:'nitrofill',o_crab:'pinch',o_rover:'antigrav',o_rocket:'dash',o_tank3:'cannon',o_hotrod:'flame'};
const MAP_PERK={};
function perkOf(type){if(type in PERK_OF&&!PERK_OF[type])return null;/* машина без приёма: кнопки нет */let p=PERK_OF[type]||'jump';if(p==='antigrav'&&!(typeof G!=='undefined'&&G&&G.A&&G.A.shape==='moon'))p='jump';return p;}
function usePerk(car){const P=car.perk;if(!P||P==='spin'/* «Акробат» работает сам */||car.pcd>0||car.dead||!G||G.state!=='play'||car.empT>0)return;const D=PERKS[P];const cdk=car.chargeU||1;car.pcd=D.cd*cdk;car.pcdMax=D.cd*cdk;
 const foe=G.cars[1-car.idx],fx=Math.cos(car.a)*car.f,fy=Math.sin(car.a)*car.f,ux=Math.sin(car.a),uy=-Math.cos(car.a),dx=foe.x-car.x,dy=foe.y-car.y,dist=Math.hypot(dx,dy)||1;
 const [bx,by]=defToWorld(car,0,20);
 if(P==='antigrav'){car.pT=3.2;car.pKind='antigrav';burst(bx,by,22,'#7fe3ff',300,6,0.6,-100);tone(300,0.6,'sine',0.08,900);}
 else if(P==='minigun'){car.pT=2.5;car.pKind='minigun';car.mgT=0;}
 else if(P==='bomb'){const [px,py]=defToWorld(car,0,-60);G.proj.push({kind:'bomb',x:px,y:py,vx:fx*620+car.vx*0.5+ux*200,vy:fy*620+car.vy*0.5-420,r:13,owner:car.idx,life:1.6});SFX.shoot();}
 else if(P==='rocket'){car.rq=2;car.rqT=0;car.rqB=1;rocketStep(car,0);}
 else if(P==='jump'){car.vx+=ux*950;car.vy+=uy*950;burst(bx,by,18,'#ffe28a',320,6,0.5);SFX.boing();SFX.whoosh();}
 else if(P==='dash'){const k=P==='dash'&&car.type==='o_rocket'?1500:1100;car.vx+=fx*k;car.vy+=fy*k-120;car.boostT=Math.max(car.boostT,0.35);noise(0.3,0.25,1600);}
 else if(P==='shield'){car.inv=2.6;car.pShield=2.6;tone(600,0.4,'triangle',0.08,1200);}
 else if(P==='shock'){G.rings.push({x:car.x,y:car.y,r:20,life:0.45});if(!foe.dead&&dist<420){const k=(1-dist/420)*900+250;foe.vx+=dx/dist*k;foe.vy+=dy/dist*k-380;foe.w+=rnd(-5,5);damage(foe,0.06,foe.x,foe.y,'dent');}G.shake=Math.max(G.shake,10);SFX.boom();}
 else if(P==='flame'){const [rx,ry]=defToWorld(car,-60,0);for(let i=0;i<40;i++)G.parts.push({x:car.x,y:car.y,vx:rnd(-500,500),vy:rnd(-500,200),life:0.5,max:0.5,col:pickR(['#ffd23f','#ff6a2b','#ff3b30']),size:rnd(8,15),grav:-200});
  if(!foe.dead&&dist<300){burnCar(foe,0.5);foe.vx+=dx/dist*500;foe.vy-=300;}SFX.boom();}
 else if(P==='cannon')fire(car);
 else if(P==='pinch'){const o=G.cars[1-car.idx];const [ox,oy]=toDef(car,o.x,o.y);const fx2=(car.d.mount?car.d.mount[0]:60);
  if(!o.dead&&ox>fx2-110&&ox<fx2+230&&Math.abs(oy)<150){car.pT=2;car.pnH=0;car.pKind='pinch';car.pinchT=0;SFX.hammer();G.texts.push({x:o.x,y:o.y-90,s:'ЗАХВАТ!',col:'#ff6a4a',life:0.9});}
  else{car.pT=0.3;car.pKind='pinchMiss';car.vx+=Math.cos(car.a)*car.f*420;car.pcd=Math.min(car.pcd,2);}}
 else if(P==='scoop'){car.pT=0.45;car.pKind='scoop';const o=G.cars[1-car.idx];const [ox,oy]=toDef(car,o.x,o.y);const fx2=car.d.mount?car.d.mount[0]:60;
  const [sx,sy]=defToWorld(car,fx2,0);burst(sx,sy,14,'#c9a46a',300,6,0.5);SFX.hammer();
  if(!o.dead&&ox>fx2-90&&ox<fx2+170&&Math.abs(oy)<140){const dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f;o.vx=o.vx*0.3-dx*720+car.vx*0.2;o.vy=Math.min(o.vy,0)-1050;o.w+=-car.f*rnd(7,10);
   G.shake=Math.max(G.shake,14);burst(o.x,o.y,20,'#ffd23f',420,6,0.5);G.texts.push({x:o.x,y:o.y-90,s:'ВЖУХ!',col:'#ffd23f',life:0.9});damage(o,0.08,o.x,o.y,'dent');}
  else car.vy-=120;}
 else if(P==='heavy'){car.pT=3;car.pKind='heavy';car.m0=car.m;car.I0=car.I;car.m*=2.6;car.invM=1/car.m;car.I*=2.6;car.invI=1/car.I;car.vy+=500;burst(bx,by,16,'#9aa0ae',260,6,0.5);SFX.hammer();G.rings.push({x:car.x,y:car.y+20,r:20,life:.35});G.shake=Math.max(G.shake,12);if(!foe.dead&&dist<300){const q=1-dist/420;foe.vy-=820*q*foe.invM;foe.vx+=dx/dist*420*q*foe.invM;foe.w+=(dx>0?1:-1)*3.5*q;damage(foe,.07,foe.x,foe.y,'dent');}}
 else if(P==='magnet'){car.pT=2.4;car.pKind='magnet';tone(200,0.5,'sawtooth',0.06,400);}
 else if(P==='bite'){car.vx+=fx*900;car.vy+=fy*900-200;car.biteT=0.45;tone(140,0.15,'square',0.12,60);}
 else if(P==='water'){car.burn=0;car.dVer++;car.pT=1.0;car.pKind='water';}
 else if(P==='repair'){car.dmg=Math.max(0,car.dmg-0.6);car.burn=0;car.dents=[];car.cuts=[];car.dVer++;burst(car.x,car.y-20,24,'#7cf29a',300,6,0.6,-100);tone(700,0.3,'triangle',0.08,1400);}
 else if(P==='nitrofill'){car.nitro=1;car.pT=3;car.pKind='nitro';tone(500,0.3,'square',0.07,1500);}
}
function sinkCar(car,kind,sy){car.sink=kind;car.sinkY=sy;car.sx0=kind==='lava'?642:674;car.sx1=kind==='lava'?958:926;car.sinkT=0;if(kind==='lava'){SFX.sizzle();burnCar(car,1);G.texts.push({x:car.x,y:sy-90,s:'СГОРЕЛ!',col:'#ff7a1a',life:1.2});}else{SFX.splash();G.texts.push({x:car.x,y:sy-90,s:'УТОНУЛ!',col:'#9fe2ff',life:1.2});}}
function sinkStep(car,dt){if(!car.sink)return;car.sinkT+=dt;const k=car.sink==='lava';
 // машина медленно погружается: гасим скорость и тянем вниз
 car.vx*=Math.pow(0.04,dt);car.w*=Math.pow(0.1,dt);const tv=k?55:80;car.vy+=(tv-car.vy)*Math.min(1,dt*4);
 if(car.y>car.sinkY+140){car.y=car.sinkY+140;car.vy=0;}
 if(k){burnCar(car,0.8*dt);if(Math.random()<dt*30)G.parts.push({x:car.x+rnd(-60,60),y:car.sinkY,vx:rnd(-40,40),vy:rnd(-260,-120),life:0.7,max:0.7,col:pickR(['#ffd23f','#ff8a1a','#ff4b1a']),size:rnd(5,10),grav:-100});
  if(Math.random()<dt*10)G.parts.push({x:car.x+rnd(-50,50),y:car.sinkY-20,vx:rnd(-20,20),vy:rnd(-90,-50),life:1.4,max:1.4,col:'rgba(60,50,50,.7)',size:rnd(12,22),grav:-40});}
 else{if(Math.random()<dt*24)G.parts.push({x:car.x+rnd(-60,60),y:car.sinkY+rnd(0,40),vx:rnd(-10,10),vy:rnd(-160,-80),life:0.8,max:0.8,col:'rgba(220,245,255,.85)',size:rnd(3,7),grav:-60});}}
function drawSinkOverlay(c,car){if(!car.sink)return;const y=car.sinkY,lava=car.sink==='lava';const fl=groundY((car.sx0+car.sx1)/2,y+2),hh=Math.max(10,Math.min(300,(fl!=null?fl:y+300)-y+2));c.save();c.beginPath();c.rect(car.sx0,y,car.sx1-car.sx0,hh);c.clip();
 {const lg=c.createLinearGradient(0,y,0,y+hh);lg.addColorStop(0,lava?'rgba(255,170,40,.92)':'rgba(90,180,240,.6)');lg.addColorStop(1,lava?'rgba(200,40,10,.95)':'rgba(20,90,170,.75)');c.fillStyle=lg;}c.fillRect(car.sx0,y,car.sx1-car.sx0,hh);c.fillStyle=lava?'#ffd23f':'rgba(255,255,255,.7)';c.fillRect(car.sx0,y,car.sx1-car.sx0,3+Math.sin(G.time*6)*1.5);c.restore();}
function turretStep(car,dt){if(!car.turret||!car.wp||!car.wp.tur||G.state!=='play')return;if(car.turF>0)car.turF-=dt;car.turT-=dt;const o=G.cars[1-car.idx];if(o.dead)return;
 const FT=FHW&&car.d.sprite?FHW.muzDef(car,'#turret'):null,[ox,oy]=toDef(car,o.x,o.y),[tx,ty]=FT?[FT[0]-20,FT[1]+8]:car.wp.tur;
 if(car.turB>0){car.turI-=dt;if(car.turI<=0){car.turI=0.09;car.turB--;car.turF=0.05;SFX.mg(car.x);const ang=clamp(Math.atan2(oy-ty,Math.max(20,ox-tx)),-0.6,0.5);const [px,py]=defToWorld(car,tx+20,ty-8);
   const la=car.a+(car.f>0?ang:Math.PI-ang);G.proj.push({kind:'bullet',x:px,y:py,vx:Math.cos(la)*1400+car.vx*0.3,vy:Math.sin(la)*1400+car.vy*0.3,r:5,owner:car.idx,life:0.8});tone(260+Math.random()*60,0.04,'square',0.04,110);}}
 else if(car.turT<=0){if(car.bot||G.demo){if(ox>tx&&ox-tx<720&&Math.abs(oy-ty)<260){car.turB=6;car.turI=0;car.turT=3.4;}}else if(car.turReq){car.turB=8;car.turI=0;car.turT=2.4;}}car.turReq=false;}
function perkStep(car,dt){if(car.pcd>0)car.pcd-=dt;if(car.frozenT>0){car.frozenT-=dt;if(car.frozenT<=0&&W2thaw)W2thaw(car);if(Math.random()<0.3){const [x,y]=defToWorld(car,rnd(-50,50),rnd(-30,10));G.parts.push({x,y,vx:0,vy:-20,life:0.5,max:0.5,col:'#dff8ff',size:4,grav:0});}}if(car.pShield>0)car.pShield-=dt;
 const foe=G.cars[1-car.idx];
 if(car.biteT>0){car.biteT-=dt;const [jx,jy]=defToWorld(car,car.d.mount?car.d.mount[0]+10:60,0);if(!foe.dead){const hc=foe.circles.find(q=>q.t==='head')||{lx:0,ly:0},cs=Math.cos(foe.a),sn=Math.sin(foe.a);
   for(const c of foe.circles){const wx=foe.x+c.lx*cs-c.ly*sn,wy=foe.y+c.lx*sn+c.ly*cs;if(Math.hypot(wx-jx,wy-jy)<c.r+30){car.biteT=0;damage(foe,0.3,wx,wy,'cut');foe.vx+=(foe.x-car.x>0?1:-1)*700;foe.vy-=350;foe.w+=rnd(-6,6);G.shake=Math.max(G.shake,12);burst(wx,wy,18,'#ffffff',380,6,0.4);SFX.hit(1);if(c.t==='head')hit(foe);break;}}}}
 if(!(car.pT>0))return;car.pT-=dt;const k=car.pKind;
 if(k==='antigrav'){car.vy+=-G.A.g*0.85*dt;car.vy*=1-1.2*dt;if(Math.random()<0.5){const [x,y]=defToWorld(car,rnd(-50,50),30);G.parts.push({x,y,vx:rnd(-30,30),vy:rnd(40,140),life:0.4,max:0.4,col:pickR(['#7fe3ff','#bff3ff']),size:rnd(4,8),grav:0});}}
 if(k==='pinch'){const o=G.cars[1-car.idx];car.pnH=(car.pnH||0)+dt;if(!car.bot&&!car.pkPrev&&car.pnH>.35)car.pT=Math.min(car.pT,dt*1.2);/* отпустил кнопку — бросает */if(!o.dead){const fx2=(car.d.mount?car.d.mount[0]:60)+72;const [gx,gy]=defToWorld(car,fx2,-10);
   o.vx+=((gx-o.x)*14-o.vx*0.9)*dt*6;o.vy+=((gy-o.y)*14-o.vy*0.9)*dt*6;o.w*=0.9;car.pinchT-=dt;
   if(car.pinchT<=0){car.pinchT=0.22;damage(o,0.035,gx,gy,'dent');burst(gx,gy,8,'#ffd23f',260,4,0.3);G.shake=Math.max(G.shake,5);tone(160,0.06,'sawtooth',0.06,60);}
   if(car.pT<=dt*1.5){const dx=Math.cos(car.a)*car.f;o.vx=dx*780;o.vy=-560;o.w+=rnd(-8,8);burst(gx,gy,18,'#ff6a4a',380,6,0.5);}}}
 if(k==='minigun'){car.mgT-=dt;if(car.mgT<=0){car.mgT=0.075;const hx=car.d.head[0],hy=car.d.head[1];const [px,py]=FHW&&car.d.sprite?FHW.muz(car,'#mini'):defToWorld(car,hx+46,hy+8);const dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f;
   G.proj.push({kind:'bullet',dm:car.bot?0.025:[0.025,0.025,0.045,0.07][Math.min(3,(SAVE.turLvl||1))],x:px,y:py,vx:dx*1500+car.vx*0.3+rnd(-40,40),vy:dy*1500+car.vy*0.3+rnd(-40,40),r:5,owner:car.idx,life:0.9});SFX.mg(px);car.vx-=dx*14;car.vy-=dy*14;
   G.parts.push({x:px,y:py,vx:dx*120,vy:dy*120,life:0.08,max:0.08,col:'#fff2a8',size:9,grav:0});tone(220+Math.random()*80,0.04,'square',0.05,90);}}
 if(k==='water'){const [nx,ny]=defToWorld(car,car.d.mount?car.d.mount[0]:60,-10);const fx=Math.cos(car.a)*car.f,fy=Math.sin(car.a)*car.f;for(let i=0;i<3;i++)G.parts.push({x:nx,y:ny,vx:fx*rnd(700,1000)+rnd(-40,40),vy:fy*rnd(700,1000)+rnd(-80,20),life:0.45,max:0.45,col:pickR(['#7fd3ff','#d8f4ff','#3aa8ff']),size:rnd(5,9),grav:600});
  if(!foe.dead){const dx=foe.x-nx,dy=foe.y-ny,d=Math.hypot(dx,dy)||1;if(d<480&&dx*fx+dy*fy>d*0.6){foe.vx+=fx*2400*dt;foe.vy+=fy*2400*dt-500*dt;foe.burn=Math.max(0,foe.burn-dt);}}}
 if(k==='magnet'&&!foe.dead){const dx=car.x-foe.x,dy=car.y-foe.y,d=Math.hypot(dx,dy)||1;if(d>175&&d<600){foe.vx+=dx/d*1350*dt;foe.vy+=dy/d*1350*dt*0.6;}}
 if(car.pT<=0&&k==='heavy'&&car.m0){car.m=car.m0;car.invM=1/car.m;car.I=car.I0;car.invI=1/car.I;}
 if(car.pT<=0)car.pKind=null;}
const ARMOR_PRICE=1500;
// ГЛОБАЛЬНЫЕ УЛУЧШЕНИЯ (для всех машин)
const UPG={motor:{name:'Мотор',ico:'u_motor',desc:'+6% скорости и разгона за уровень',max:5,price:[600,1200,2000,3200,5000]},
 tires:{name:'Шины',ico:'u_tires',desc:'+7% сцепления — лучше едешь по стенам',max:5,price:[500,1000,1800,2800,4200]},
 nitro:{name:'Нитро+',ico:'u_nitro',desc:'+15% запаса нитро за уровень',max:5,price:[500,1000,1800,2800,4200]},
 charge:{name:'Перезарядка',ico:'u_charge',desc:'Способность заряжается на 10% быстрее',max:5,price:[700,1400,2400,3600,5500]},
 mirror:{name:'Отражатель лазера',ico:'u_mirror',desc:'Отбивает вражеский лазер обратно в стрелка',max:1,price:[9000]},
 turret:{name:'Турель-пулемёт',ico:'u_turret',desc:'Сам стреляет по врагу. Ставится в любое место машины',max:1,price:[6500]}};
function ugL(k){return (SAVE.ug&&SAVE.ug[k])||0;}
const ACTIVE={saw:3.2,hammer:2.2,cannon:1.8,rocketl:2.5,laser:4,mines:2};
function frontOf(d){let fx=-1e9,sy=0;d.body.forEach(b=>{fx=Math.max(fx,b[0]+b[2]);sy+=b[1];});return [fx,sy/d.body.length];}
function equipCar(car,g,up){
 up=up||{};const L=clamp(up.lvl||1,1,5)-1;
 const U=up.ug||{};car.lvl=L+1;car.gadget=g||null;car.drv=up.drv||'h_racer';car.skin=up.skin||'std';car.acc=up.acc||'none';car.spd=1+0.02*L+0.02*(U.motor||0);car.grip=1+0.07*L+0.07*(U.tires||0);car.accU=1+0.03*L+0.03*(U.motor||0);car.res=1-0.08*L;car.nitroU=1+0.12*L+0.15*(U.nitro||0);car.chargeU=1-0.1*(U.charge||0);car.turret=!!U.turret;car.mirror=!!U.mirror;car.turT=2;car.turB=0;
 const mm=1+0.06*L;car.m*=mm;car.invM=1/car.m;car.I*=mm;car.invI=1/car.I;
 car.armor=(ACCS[car.acc]&&ACCS[car.acc].img)?1:0;car.armorMax=car.armor;car.cd=rnd(0.5,1);car.cdMax=1;
 const d=car.d,[hx,hy,hr]=d.head;
 if(g==='saw'){const [fx,sy]=frontOf(d),W0=WART.saw;car.sawA=d.mount?{ax:d.mount[0]-6,ay:d.mount[1]+4}:{ax:fx-10,ay:sy-8};car.sawExt=0;car.sawRot=0;car.sawSpin=3;car.sawOn=0;car.sawTick=0;
  car.sawC={lx:0,ly:0,r:W0.R*W0.s*0.92,t:'saw'};car.circles.push(car.sawC);setSaw(car);}
 if(['ram','drill','flame'].includes(g)){const [fx,sy]=frontOf(d);const off={saw:16,ram:12,drill:14,flame:6}[g];car.gDef=[fx+off,sy];
  if(g!=='flame')car.circles.push({lx:car.f*(fx+off)-car.cx,ly:sy-car.cy,r:{saw:24,ram:15,drill:17}[g],t:g});}
 if(g==='roof'){[[0,-hr-12,13],[-15,-hr-8,9],[15,-hr-8,9]].forEach(([dx,dy,r])=>car.circles.push({lx:car.f*(hx+dx)-car.cx,ly:hy+dy-car.cy,r,t:'body'}));}
 if(g==='hammer'){const [fx]=frontOf(d),jx=d.mount?d.mount[0]-30:fx-34;car.hamJ=[jx,hoodY(d,jx)+4];car.ham=0;car.hamTh=0;car.hamHit=false;car.hamC={lx:0,ly:0,r:WART.hammer.headR,t:'hammer'};car.circles.push(car.hamC);setHammer(car);}
 { // точки крепления оружия: капот перед головой и задняя палуба за головой
  const rear=Math.min(...d.body.map(b=>b[0]-b[2])),front=frontOf(d)[0];const hxA=Math.min(front-30,hx+46);const dxA=Math.max(rear+26,(rear+hx)/2-6);
  car.wp={hood:[hxA,hoodY(d,hxA)],deck:[dxA,hoodY(d,dxA)],rear:[rear,hoodY(d,rear+14)]};
  const tp=(SAVE.turPos||{})[car.type];if(car.turret)car.wp.tur=tp&&d.spr?[(tp.u*d.spr.w-d.spr.ox)*d.spr.sc,(tp.v*d.spr.h-d.spr.oy)*d.spr.sc]:[dxA,hoodY(d,dxA)-10];}
 car.wpl=FHW?FHW.safe(up.wpl):{}; // места оружия, выбранные хозяином машины (числа, уходят гостю в снимке)
 if(FHW)FHW.sync(car);
 if(W2equip)W2equip(car,up);
 return car;
}
function hoodY(d,x){let y=1e9;d.body.forEach(b=>{if(Math.abs(b[0]-x)<b[2]+6)y=Math.min(y,b[1]-b[2]);});if(y>1e8)y=Math.min(...d.body.map(b=>b[1]-b[2]));return y;}
function setHammer(car){const W0=WART.hammer,s0=W0.s*(car.wSc||1),hx=(W0.head[0]-W0.joint[0])*s0,hy=(W0.head[1]-W0.joint[1])*s0,hA=car.hamTh+(car.wRot||0),c0=Math.cos(hA),s1=Math.sin(hA);
 const x=car.hamJ[0]+hx*c0-hy*s1,y=car.hamJ[1]+hx*s1+hy*c0;car.hamHead=[x,y];car.hamC.lx=car.f*x-car.cx;car.hamC.ly=y-car.cy;}
function setSaw(car){const W0=WART.saw,sR=car.sawExt+(W0.disc[0]-W0.anchor[0])*W0.s*(car.wSc||1),x=car.sawA.ax+sR*Math.cos(car.wRot||0),y=car.sawA.ay+sR*Math.sin(car.wRot||0);car.sawCen=[x,y];car.sawC.lx=car.f*x-car.cx;car.sawC.ly=y-car.cy;}
function playerLoadout(type,p=0){const g=SAVE.equip[type],lk=SAVE.look[p]||{};return{g:(g&&SAVE.owned[g]&&GADGETS[g])?g:null,up:{wpl:FHW?FHW.places(type,g):{},ug:Object.assign({},SAVE.ug),lvl:(SAVE.cars[type]||{lvl:1}).lvl,drv:SAVE.drv[lk.d]?lk.d:'h_racer',skin:carStk(type),acc:((SAVE.acc||{})[lk.a]&&ACCS[lk.a])?lk.a:'none'}};}
function botLoadout(diff){const cheap=GKEYS.filter(k=>GADGETS[k].price<=900&&k!=='laser');
 const g=diff===0?(Math.random()<0.3?pickR(cheap):null):diff===1?(Math.random()<0.7?pickR(cheap):null):pickR(GKEYS);
 return{g,up:{lvl:[1,3,5][diff],armor:diff===2?1:0,drv:pickR(HEAD_IMGS),skin:Math.random()<0.5?'std':pickR(Object.keys(SKINS)),acc:Math.random()<0.5?'none':pickR(Object.keys(ACCS))}};}
function hasActive(car){return !!(car&&!car.dead&&ACTIVE[car.gadget]);}
function useGadget(car){
 const g=car.gadget,cd=ACTIVE[g];if(!cd||car.cd>0||car.dead||G.state!=='play'||car.empT>0)return;if(W2use&&W2use(car,g,cd))return;
 car.cd=cd;car.cdMax=cd;
 if(g==='hammer'){car.ham=0.0001;car.hamHit=false;SFX.hammer();}
 else if(g==='saw'){car.sawOn=2.0;SFX.sawUp(car);}
 else if(g==='cannon'){fire(car);const p=G.proj[G.proj.length-1];if(p)p.mu=1.2*W2mul(car);}
 else if(g==='rocketl')fireRocket(car);
 else if(g==='laser'){car.lzC=0.55;SFX.charge(car);}
 else if(g==='mines')dropMine(car);
}
function laserOrigin(car){if(FHW&&car.d.sprite)return FHW.muz(car,'laser');const [hx,hy]=car.d.head;const wp=car.wp?car.wp.hood:[hx+20,hy];return defToWorld(car,wp[0]+30,wp[1]-14);}
function fireLaser(car){
 const foe=G.cars[1-car.idx];const [sx,sy]=laserOrigin(car);const [dx,dy]=FHW&&car.d.sprite?FHW.aim(car,'laser'):[Math.cos(car.a)*car.f,Math.sin(car.a)*car.f];
 let best=1100,bc=null;
 if(!foe.dead){const cs=Math.cos(foe.a),sn=Math.sin(foe.a);for(const c of foe.circles){const wx=foe.x+c.lx*cs-c.ly*sn,wy=foe.y+c.lx*sn+c.ly*cs;const t=(wx-sx)*dx+(wy-sy)*dy;if(t<0||t>best)continue;if(Math.hypot(wx-(sx+dx*t),wy-(sy+dy*t))<c.r+5){best=t;bc=c;}}}
 car.lzB=0.2;car.lzLen=best;const ex=sx+dx*best,ey=sy+dy*best;
 if(bc&&foe.mirror){
  car.lzB=0.2;foe.mirrorT=0.5;burst(ex,ey,22,'#bfe9ff',420,6,0.5);G.texts.push({x:ex,y:ey-60,s:'ОТРАЖЕНО!',col:'#9fe2ff',life:1});
  const [hx2,hy2]=defToWorld(car,car.d.head[0],car.d.head[1]);G.lzBack={x0:ex,y0:ey,x1:hx2,y1:hy2,t:0.25};W2hh(car);burnCar(car,0.3);damage(car,0.12,hx2,hy2,'cut');car.vx-=dx*380*car.invM;SFX.laser();return;}
 if(bc){if(bc.t==='head')hit(foe);burnCar(foe,0.3);damage(foe,0.12,ex,ey,'cut');foe.vx+=dx*420*foe.invM;foe.vy+=dy*420*foe.invM-160;burst(ex,ey,16,'#ff4b4b',380,6,0.4);G.shake=Math.max(G.shake,9);}
 SFX.laser();
}
/* Ракетница: залп маленьких ракет по очереди. Каждая сама находит соперника и гонится за ним весь полёт, где бы он ни был.
   Куда именно метит ракета (голова / корпус / впритирку), решает её номер p.n — без случайностей, чтобы у обоих телефонов вышло одинаково */
const RK={gap:.12,n:3};
function fireRocket(car,n){car.rq=n||RK.n+((car.wl||1)>4?1:0);car.rqT=0;car.rqB=0;rocketStep(car,0);}
function rocketStep(car,dt){if(!(car.rq>0))return;if(car.dead||car.out>0){car.rq=0;return;}car.rqT-=dt;if(car.rqT>0)return;car.rqT+=RK.gap;car.rq--;
 const wp=car.wp?car.wp.deck:[car.d.head[0]-36,car.d.head[1]],n=G.rkN=((G.rkN||0)+1)%1000,big=car.rqB;let [px,py]=big?defToWorld(car,0,-50):FHW&&car.d.sprite&&car.gadget==='rocketl'?FHW.muz(car,'rocketl'):defToWorld(car,wp[0]+10,wp[1]-24);
 for(const s of segsNear(px-20,px+20)){const [qx,qy]=closest(px,py,s);if(Math.hypot(px-qx,py-qy)<14||(px-qx)*s.nx+(py-qy)*s.ny<0&&Math.hypot(px-qx,py-qy)<60){px=car.x;py=car.y;break;}} // машина лежит на ракетнице — вылетает из-под неё, а не в землю
 const dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f,up=[190,330,90][n%3];
 G.proj.push({kind:'rocket',b:big?1:0,x:px,y:py,vx:dx*380+car.vx*.3,vy:dy*380-up+car.vy*.3,r:big?8:6,owner:car.idx,life:4.2,t:0,n,mu:big?1:W2mul(car)});
 burst(px,py,4,'#ffd9a0',160,4,.25);SFX.rocket();}
function rocketAim(p,tgt){const f=x=>{x=Math.sin(x*12.9898+4.1)*43758.5453;return x-Math.floor(x);},h=f(p.n),k=f(p.n+500),cs=Math.cos(tgt.a),sn=Math.sin(tgt.a);
 let c=null;if(p.q==null)p.q=h<RKH*(Math.hypot(tgt.vx,tgt.vy)>200?.42:1)?0:h<.82?1:2; // по стоящему целит в голову чаще, по едущему — реже
 if(p.q===0)c=tgt.circles.find(q=>q.t==='head');
 else if(p.q===1){const H=tgt.circles.find(q=>q.t==='head'),B=tgt.circles.filter(q=>(q.t==='body'||q.t==='wheel')&&(!H||Math.hypot(q.lx-H.lx,q.ly-H.ly)>H.r+q.r+8)),D=q=>(q.lx*cs-q.ly*sn)*(p.x-tgt.x)+(q.lx*sn+q.ly*cs)*(p.y-tgt.y);B.sort((a,b)=>D(b)-D(a));c=B.length?B[Math.floor(k*Math.min(3,B.length))]:H;} // в корпус — в ближний борт, чтобы не задеть голову по дороге
 if(c&&c.t==='head'&&p.y>tgt.y+25){const u=c.lx*sn+c.ly*cs,X=p.x<tgt.x?-1:1;if(u<0)return [tgt.x+X*115,tgt.y+u-45,0];} // соперник выше — заходит сбоку и сверху на голову
 if(c){const e=c.t==='head'?.2:0;return [tgt.x+c.lx*cs-c.ly*sn-clamp(tgt.vx,-600,600)*e,tgt.y+c.lx*sn+c.ly*cs-clamp(tgt.vy,-600,600)*e,0];} // по голове едущего попасть труднее
 return [tgt.x+(k-.5)*150,tgt.y-95-k*35,1];} // впритирку: пролетит над самой машиной
const RKH=.19;
/* СНАРЯД И ЕГО ХОЗЯИН. Снаряд рождается внутри своей машины, поэтому сначала должен из неё выйти. Вышел — дальше хозяин для него такая же преграда, как соперник:
   ракета, бомба, отскочившее ядро бьют и его (кроме ракет: свои ракеты хозяина не трогают). Первые 0,22 с он ещё вылетает мимо своей кабины и шлема. Не вышел и летит вглубь — ствол упёрт в себя, взрыв */
function ownHit(p){const c=G.cars[p.owner];if(p.kind==='rocket'||!c||c.dead||c.out>0)return null;const dx=p.x-c.x,dy=p.y-c.y;if(dx*dx+dy*dy>62500){p.cl=1;return null;}const cs=Math.cos(c.a),sn=Math.sin(c.a);let b=null,m=1e9;
 for(const q of c.circles){if(q.t==='saw'||q.t==='hammer')continue;const X=c.x+q.lx*cs-q.ly*sn,Y=c.y+q.lx*sn+q.ly*cs,d=Math.hypot(p.x-X,p.y-Y)-q.r-p.r*.6;if(d<m){m=d;b=[q,X,Y];}}
 if(m>3){p.cl=1;return null;}if(m>0||(p.t||0)<(p.cl?.22:.32))return null;
 const v=(p.vx-c.vx)*(b[1]-p.x)+(p.vy-c.vy)*(b[2]-p.y),u=(p.vx-c.vx)*(c.x-p.x)+(p.vy-c.vy)*(c.y-p.y);return v>0&&(p.cl||u>0)?b[0]:null;}
/* свой хозяин на пути — облетаем с ближней стороны */
function ownWay(p,tx,ty){const c=G.cars[p.owner];if(!c||c.dead)return null;const ux=tx-p.x,uy=ty-p.y,L=Math.hypot(ux,uy)||1,k=((c.x-p.x)*ux+(c.y-p.y)*uy)/L;if(k<=8||k>=L-30||k>330)return null;const o=((c.x-p.x)*uy-(c.y-p.y)*ux)/L;if(Math.abs(o)>104)return null;
 let s=o>0?1:-1;const nx=-uy/L,ny=ux/L;const gy=groundY(c.x,c.y-60);if(gy!=null&&c.y+ny*s*126>gy-12)s=-s;return [c.x+nx*s*126,c.y+ny*s*126];}
/* на пути полка или балка — ракета облетает её с ближнего края: возвращает точку, через которую лететь */
function cutsBox(ax,ay,bx,by,x0,y0,x1,y1){let a=0,b=1;const dx=bx-ax,dy=by-ay;for(const [o,d,l,h] of [[ax,dx,x0,x1],[ay,dy,y0,y1]]){if(Math.abs(d)<1e-6){if(o<l||o>h)return false;continue;}let u=(l-o)/d,v=(h-o)/d;if(u>v)[u,v]=[v,u];a=Math.max(a,u);b=Math.min(b,v);if(a>b)return false;}return true;}
function rocketWay(p,tx,ty){let best=null;for(const S of G.arena.solids||[]){if(!S.length)continue;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of S){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}
  if(!cutsBox(p.x,p.y,tx,ty,x0-12,y0-12,x1+12,y1+12))continue;
  for(const [cx,cy] of [[x0-48,y0-48],[x1+48,y0-48],[x0-48,y1+48],[x1+48,y1+48]]){if(cx<90||cx>(G.A.w||1600)-90||cy>770||cutsBox(p.x,p.y,cx,cy,x0-12,y0-12,x1+12,y1+12))continue;const D=Math.hypot(p.x-cx,p.y-cy);if(D<30)continue;const L=D+Math.hypot(tx-cx,ty-cy)+(cutsBox(cx,cy,tx,ty,x0,y0,x1,y1)?120:0);if(!best||L<best[2])best=[cx,cy,L];}
  if(best)break;}return best;}
/* взрыв маленькой ракеты: толкает и мнёт, но не раскидывает всё вокруг */
function rocketBoom(p,who){const tgt=who||G.cars[1-p.owner],P=p.b?430:300;if(!tgt.dead){const d=Math.hypot(tgt.x-p.x,tgt.y-p.y)||1;if(d<150){const k=(1-d/200)*P;damage(tgt,k/1900*(p.mu||1),p.x,p.y,'dent');burnCar(tgt,(1-d/150)*.06);tgt.vx+=(tgt.x-p.x)/d*k;tgt.vy+=(tgt.y-p.y)/d*k-k*.5;tgt.w+=((p.n%2)*2-1)*2.4*(k/300);}}
 burst(p.x,p.y,9,'#ffb347',330,5,.4);burst(p.x,p.y,5,'#fff3b0',220,4,.3);G.shake=Math.max(G.shake,p.b?9:6);SFX.boom();}
function explode(x,y,owner,power,who,mu){const tgt=who||G.cars[1-owner];if(!tgt.dead){const d=Math.hypot(tgt.x-x,tgt.y-y)||1;if(d<190){const k=(1-d/190)*power;damage(tgt,(1-d/190)*power/1800*(mu||1),x,y,'dent');burnCar(tgt,(1-d/190)*0.15);tgt.vx+=(tgt.x-x)/d*k;tgt.vy+=(tgt.y-y)/d*k-k*0.6;tgt.w+=rnd(-4,4)*(k/500);}}
 burst(x,y,22,'#ffb347',480,8,0.55);burst(x,y,10,'#fff3b0',300,6,0.4);G.shake=Math.max(G.shake,12);SFX.boom();}
function dropMine(car){SFX.click2();const rear=Math.min(...car.d.body.map(b=>b[0]-b[2]));const [x,y]=defToWorld(car,rear-12,FHW&&car.d.sprite&&car.gadget==='mines'?FHW.muzDef(car,'mines')[1]:-4);G.mines.push({x,y,vy:-100,owner:car.idx,arm:0.8,life:14,landed:false,mu:W2mul(car)});}
let G=null,paused=false;
const cam={x:800,y:450,z:1};
function updateCam(dt,snap){
 if(!G||!G.cars)return;const W=cv.width/SC,H=cv.height/SC;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;G.cars.forEach(c=>{x0=Math.min(x0,c.x);x1=Math.max(x1,c.x);y0=Math.min(y0,c.y);y1=Math.max(y1,c.y);});if(y1-y0>500)y0-=220; // запас сверху под табло, когда кто-то улетел высоко
 const TOUCH=typeof FH_CAP60!=='undefined'&&FH_CAP60;
 const PZ=CH<430?1.32:CH<700?1.18:1.04; // на маленьком экране камера ещё ближе
 // одинаково на всех картах: машины крупные, камера отъезжает ровно настолько, чтобы обе машины были видны
 const AV=TOUCH?0.9:1; // справа на экране колонка кнопок — машины держим левее неё
 // по высоте машины держим в полосе экрана между табло сверху и кнопками снизу
 const BT=TOUCH?0.13:0.1,BB=TOUCH?0.73:0.92,FB=BB-BT,CF=(BT+BB)/2;
 let w=Math.max(x1-x0+440/PZ,820/PZ)/AV;const WW=(G.A&&G.A.w)||1600;let z=Math.min(clamp(W/w,0.62,1.55*PZ),H*FB/(y1-y0+230/PZ));z=clamp(z,0.3,1.9);
 // у каждого телефона своя камера: своя машина всегда крупно. Соперник далеко или ты высоко взлетел — камера НЕ отъезжает, а остаётся с тобой
 const me=camMe(),F=me===null?null:G.cars[me];let zMin=0;if(F){zMin=clamp(W/(820/PZ/AV),0.62,1.55*PZ)*(G.gm==='ball'?0.62:0.74);z=Math.max(z,Math.min(zMin,1.9));}
 // на телефоне/планшете машины держим выше кнопок управления (кнопки занимают низ экрана)
 let cx=(x0+x1)/2+(1-AV)/2*W/z,cy=(y0+y1)/2-10+(0.5-CF)*H/z;const hw=W/(2*z),hh=H/(2*z);
 const up=(CF-BT)*H/z*0.3,dn=(BB-CF)*H/z*0.62,mid=(0.5-CF)*H/z; // своя машина не выходит из средней части экрана, остальное место — в сторону соперника
 if(F){cx=clamp(cx,F.x-hw*0.5,F.x+hw*0.5);cy=clamp(cy,F.y+mid-dn,F.y+mid+up);}
 cx=hw*2>=WW+140?WW/2:clamp(cx,hw-70,WW+70-hw);cy=clamp(cy,-3300+hh,(TOUCH?1330:1010)-hh);
 const k=snap?1:1-Math.exp((F?-7:-5)*dt),kz=snap?1:1-Math.exp((z<cam.z?-9:-3)*dt);cam.x+=(cx-cam.x)*k;cam.y+=(cy-cam.y)*k;cam.z+=(z-cam.z)*kz;
 if(F&&!snap){const Z=cam.z,w2=W/(2*Z),m2=(0.5-CF)*H/Z,cl=(v,a,b)=>clamp(v,a,b);cam.x=cl(cam.x,F.x-w2*0.72,F.x+w2*0.72);cam.y=cl(cam.y,F.y+m2-(BB-CF)*H/Z*0.9,F.y+m2+(CF-BT)*H/Z*0.62);} // на большой скорости машина не убегает из кадра
}
/* какая машина моя в сетевой игре: 0 — у того, кто создал комнату, 1 — у друга */
function netMe(){return !G||!G.net?0:G.net.me!=null?G.net.me:G.net.role==='guest'?1:0;}
function camMe(){if(!G||G.demo||!G.cars||G.cars.length<2)return null;if(G.net)return netMe();return G.mode==='pvp'?null:0;}
const WEAPONS={
 cannon:{name:'ПУШКА!',icon:'💣',time:7},
 shield:{name:'ЩИТ!',icon:'🛡️',time:7},
 saw:{name:'ПИЛА!',icon:'⚙️',time:8}
};
/* ракета-ускоритель убрана насовсем по просьбе пользователя (27.12) — не возвращать */
const WKEYS=Object.keys(WEAPONS);

function startMatch(demo){
 const A=ARENAS[demo?CAR_ARENA_DEMO():(SEL.arena==='random'?pickR(ARENA_KEYS):SEL.arena)];
 G={demo:!!demo,mode:demo?'demo':SEL.mode,diff:demo?1:SEL.diff,carTypes:demo?[pickR(CAR_ORDER),pickR(CAR_ORDER)]:SEL.cars.slice(),
  A,arena:buildArena(A),score:[0,0],round:0,parts:[],texts:[],shake:0,earned:0,mtime:MATCH_TIME,ot:false,kos:0,xpg:0};
 if(!demo){G.tut=(SAVE.tut||0)<3;SAVE.tut=(SAVE.tut||0)+1;save();}
 G.loadout=[0,1].map(i=>G.demo?botLoadout(2):(G.mode==='bot'&&i===1)?botLoadout(G.diff):playerLoadout(G.carTypes[i],i));
 if(!demo&&netPre)netPre(G);
 newRound();
}
function pickR(a){return a[Math.floor(Math.random()*a.length)];}
function CAR_ARENA_DEMO(){return pickR(ARENA_KEYS);}
function newRound(){
 G.round++;
 const sp=G.A.spawn||[420,1180];G.cars=[makeCar(G.carTypes[0],1,sp[0],690,0),makeCar(G.carTypes[1],-1,sp[1],690,1)];
 const bots=G.mode==='demo'?[0,1]:G.mode==='bot'?[1]:[];
 bots.forEach(i=>G.cars[i].bot={t:0,mode:'attack',mt:1,cur:0});
 G.cars.forEach((car,i)=>equipCar(car,G.loadout[i].g,G.loadout[i].up));
 G.proj=[];G.crates=[];G.heads=[];G.shards=[];G.mines=[];G.loose=[];G.rings=[];hzInit();updateCam(0,true);G.time=0;G.ceil=-3300;G.lavaY=1100;G.sdOn=false;G.sdClank=0;G.amb=[];G.flakes=[];G.lastAct=0;G.state='count';G.cT=0;G.lastCnt=-1;G.crateT=rnd(2.5,4);G.timeScale=1;G.goT=0;G.banner=null;G.koT=0;
}

/* ---------- ВВОД ---------- */
const keys={};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Escape'||e.code==='KeyP')togglePause();});
addEventListener('keyup',e=>{keys[e.code]=false;});
const pointers=new Map();
let editMode=null; // {layout:'bot'|'pvp', drag:null}
function buttons(){
 let key;if(editMode)key=editMode.layout;else{if(!G||G.demo)return[];key=(G.mode==='bot'||G.net)?'bot':'pvp';}
 const ME=netMe(),L=SAVE.layout[key],R=clamp(Math.min(CW,CH)*0.08,36,70)*L.s;
 return L.b.filter(b=>editMode||(b.id[1]!=='A'||(G.cars[(+b.id[0]+ME)%2]&&ACTIVE[G.cars[(+b.id[0]+ME)%2].gadget]))&&(b.id[1]!=='P'||(G.cars[(+b.id[0]+ME)%2]&&G.cars[(+b.id[0]+ME)%2].perk&&G.cars[(+b.id[0]+ME)%2].perk!=='spin'))).map(b=>({id:b.id,x:clamp(b.fx,0,1)*CW,y:clamp(b.fy,0,1)*CH,perkB:b.id[1]==='P',r:b.id[1]==='A'||b.id[1]==='B'||b.id[1]==='P'?R*0.85:R,boost:b.id[1]==='B',flip:b.id[1]==='F',p:(+b.id[0]+ME)%2,d:b.id[1]==='L'?-1:b.id[1]==='R'?1:0,act:b.id[1]==='A',ref:b})).concat(turBtns(key,ME,R));
}
function turBtns(key,ME,R){if(editMode||!G||!G.cars)return [];const L=SAVE.layout[key],out=[];for(const pl of (key==='bot'?[0]:[0,1])){const car=G.cars[(pl+ME)%2];if(!car||!car.turret||car.dead)continue;
 const pb=L.b.find(b=>b.id===pl+'P'),ab=L.b.find(b=>b.id===pl+'A');const ref=pb||ab||{fx:0.8,fy:0.62};const dir=ref.fx>0.5?-1:1;out.push({id:pl+'T',x:clamp(ref.fx,0,1)*CW+dir*R*1.95,y:clamp(ref.fy,0,1)*CH,r:R*0.78,tur:true,p:(pl+ME)%2});}return out;}
function pauseBtn(){const r=clamp(Math.min(CW,CH)*0.042,16,30);return{x:(OX+(1600-60)*SC)/DPR,y:(OY+150*SC)/DPR,r};}
function btnAt(x,y){const bs=buttons();let best=null,bd=1e9;for(const b of bs){const d=Math.hypot(x-b.x,y-b.y);if(d<b.r*1.45&&d<bd){bd=d;best=b.id;}}return best;}
/* точка касания в координатах игры: если холст растянут/сдвинут (Safari после поворота), кнопки всё равно срабатывают там, где нарисованы */
function ptr(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*CW/Math.max(1,r.width),y:(e.clientY-r.top)*CH/Math.max(1,r.height)};}
cv.addEventListener('pointerdown',e=>{audio();e.preventDefault();const P=ptr(e);
 if(editMode){let best=null,bd=1e9;for(const b of buttons()){const d=Math.hypot(P.x-b.x,P.y-b.y);if(d<b.r*1.4&&d<bd){bd=d;best=b;}}
  if(best){editMode.drag={pid:e.pointerId,ref:best.ref,dx:best.x-P.x,dy:best.y-P.y};edBar();try{cv.setPointerCapture(e.pointerId);}catch(_){}}return;}const pb=pauseBtn();if(G&&!G.demo&&Math.hypot(P.x-pb.x,P.y-pb.y)<pb.r*1.6){togglePause();return;}if(e.pointerType==='touch'&&FH_TE)return;pointers.set(e.pointerId,btnAt(P.x,P.y));});
cv.addEventListener('pointermove',e=>{const P=ptr(e);
 if(editMode&&editMode.drag&&editMode.drag.pid===e.pointerId){const D=editMode.drag;const [sx,sy]=snapBtn((P.x+D.dx)/CW,(P.y+D.dy)/CH,D.ref);D.ref.fx=sx;D.ref.fy=sy;return;}if(pointers.has(e.pointerId))pointers.set(e.pointerId,btnAt(P.x,P.y));});
['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,e=>{pointers.delete(e.pointerId);if(editMode&&editMode.drag&&editMode.drag.pid===e.pointerId){editMode.drag=null;save();edBar();}}));
/* пальцы: на каждое касание берём у браузера ПОЛНЫЙ список пальцев на экране. Если Safari «потерял» отпускание
 (жест от края, шторка, второй палец), кнопка не залипает: пальца нет в списке — кнопка отпущена */
const FH_TE='ontouchstart' in window;
/* Safari держит касание у краёв экрана «на проверку» своих жестов — в бою сразу говорим, что палец наш, и меряем, сколько касание шло до игры */
if(FH_TE)cv.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
FH_tch=[];
/* НИТРО БЕЗ ТРЕТЬЕГО ПАЛЬЦА. Большой палец лежит на стрелке:
   1) съехал со стрелки на любую другую кнопку — стрелка остаётся нажатой, и та кнопка тоже (работает всегда);
   2) «Вверх»: потянул палец чуть вверх, не отпуская стрелку, — нитро, пока палец выше;
   3) «Дважды»: быстро нажал стрелку второй раз и держит — нитро. Сама кнопка нитро работает при любой настройке */
const TF=new Map(),tapAt={};let NMODE='up';try{NMODE=localStorage.getItem('fh_nitro')||'up';}catch(e){}
FH_nitroMode=v=>{if(v){NMODE=v;try{localStorage.setItem('fh_nitro',v);}catch(e){}}return NMODE;};
function thumb(e,t,P){const id=btnAt(P.x,P.y),arr=k=>k&&(k[1]==='L'||k[1]==='R');let f=TF.get(t.identifier);
 if(!f){f={a:null,y:P.y,n:false,d:false};TF.set(t.identifier,f);if(arr(id)){const n=performance.now();f.d=NMODE==='tap'&&n-(tapAt[id]||-1e9)<280;tapAt[id]=n;}}
 if(arr(id)){if(f.a!==id){f.a=id;f.y=P.y;f.n=false;}}
 if(!f.a)return id;
 const b=buttons().find(q=>q.id===f.a);if(!b)return id;const nb=f.a[0]+'B',add=k=>pointers.set('t'+t.identifier+'+',k);
 if(id&&!arr(id)){if(Math.abs(P.x-b.x)>b.r*5)return id;add(id);return f.a;} // с кнопки нитро или оружия стрелка не отпускается
 if(f.d)add(nb);
 if(NMODE==='up'){f.y=Math.max(f.y,P.y);const up=f.y-P.y;if(up>b.r*.8)f.n=true;else if(up<b.r*.45)f.n=false;if(f.n&&Math.abs(P.x-b.x)<b.r*1.9&&up<b.r*4.5){add(nb);return f.a;}}
 return id;}
function touchSync(e){if(e.type==='touchstart'&&e.timeStamp>0){const n=performance.now(),d=n-e.timeStamp;if(d>=0&&d<5000){FH_tch.push([n,d]);if(FH_tch.length>30)FH_tch.shift();}}for(const k of [...pointers.keys()])if(typeof k==='string')pointers.delete(k);if(editMode){TF.clear();return;}
 for(const t of e.touches)if(t.target===cv){const P=ptr(t);pointers.set('t'+t.identifier,thumb(e,t,P));}for(const k of [...TF.keys()])if(![...e.touches].some(t=>t.identifier===k))TF.delete(k);btnStamp();}
if(FH_TE)['touchstart','touchmove','touchend','touchcancel'].forEach(ev=>addEventListener(ev,touchSync,{passive:true,capture:true}));
function inputClear(){pointers.clear();for(const k in keys)keys[k]=false;}
addEventListener('blur',inputClear);addEventListener('pagehide',inputClear);document.addEventListener('visibilitychange',()=>{if(document.hidden)inputClear();});
/* нажаты обе стрелки — едем туда, куда нажали позже (раньше машина просто вставала) */
const btnT={};let btnN=0;function btnStamp(){const now=new Set(pointers.values());for(const k in btnT)if(!now.has(k))delete btnT[k];now.forEach(k=>{if(k&&!btnT[k])btnT[k]=++btnN;});}
/* редактор: кнопка идёт за пальцем куда угодно. Магнит срабатывает только вплотную (несколько точек): к уровню соседней кнопки, к её столбцу, к краю экрана и к середине */
const EDM={px:9,edge:10};
function snapBtn(fx,fy,ref){const all=buttons(),me=all.find(b=>b.ref===ref)||{r:30},S=window.FH_SAFE||{l:0,r:0,t:0,b:0},r=me.r,dep=me.dep||0,E=EDM.edge;editMode.guides=[];editMode.pos=null;let x=fx*CW,y=fy*CH;
 const lay=all.filter(b=>b.ref&&b.ref!==ref),pick=(v,L)=>{let q=null,d=EDM.px;for(const o of L){const k=Math.abs(o[0]-v);if(k<d){d=k;q=o;}}return q;};
 const X=pick(x,lay.map(b=>[b.x,b.x,b]).concat([[S.l+E+r,S.l+E],[CW-S.r-E-r,CW-S.r-E],[CW/2,CW/2]])),
  Y=pick(y,lay.map(b=>[b.y,b.y,b]).concat(lay.map(b=>[b.y+b.r+(b.dep||0)-r-dep,b.y+b.r+(b.dep||0),b]),lay.map(b=>[b.y-b.r+r,b.y-b.r,b]),[[S.t+E+r,S.t+E],[CH-S.b-E-r-dep,CH-S.b-E],[CH/2,CH/2]]));
 if(X){x=X[0];editMode.guides.push(['v',X[1],X[2]]);}if(Y){y=Y[0];editMode.guides.push(['h',Y[1],Y[2]]);}
 const x0=S.l+r+4,x1=CW-S.r-r-4,y0=S.t+r+4,y1=CH-S.b-r-dep-4;x=clamp(x,x0,Math.max(x0,x1));y=clamp(y,y0,Math.max(y0,y1));editMode.pos=[x,y,r];return [x/CW,y/CH];}
function drawEditGuides(c){const S=window.FH_SAFE||{l:0,r:0,t:0,b:0},T=13;c.save(); // линейки по четырём краям экрана
 c.fillStyle='rgba(12,14,34,.62)';c.fillRect(0,0,CW,T);c.fillRect(0,CH-T,CW,T);c.fillRect(0,T,T,CH-2*T);c.fillRect(CW-T,T,T,CH-2*T);
 c.fillStyle='#ffd23f';for(let i=0,n=Math.floor(CW/10);i<=n;i++){const h=i%10===0?10:i%5===0?7:4;c.globalAlpha=i%10===0?1:.6;c.fillRect(i*10,0,1.2,h);c.fillRect(i*10,CH-h,1.2,h);}
 for(let i=0,n=Math.floor(CH/10);i<=n;i++){const h=i%10===0?10:i%5===0?7:4;c.globalAlpha=i%10===0?1:.6;c.fillRect(0,i*10,h,1.2);c.fillRect(CW-h,i*10,h,1.2);}c.globalAlpha=1;
 if(editMode.drag&&editMode.pos){const [x,y]=editMode.pos;c.fillStyle='#59d7ff';for(const [a,b,p,q] of [[x,T,0,1],[x,CH-T,0,-1],[T,y,1,0],[CW-T,y,-1,0]]){c.beginPath();if(q){c.moveTo(a,b);c.lineTo(a-6,b-q*9);c.lineTo(a+6,b-q*9);}else{c.moveTo(a,b);c.lineTo(a-p*9,b-6);c.lineTo(a-p*9,b+6);}c.closePath();c.fill();} // где сейчас кнопка
  for(const [k,v,o] of editMode.guides){c.strokeStyle='#14141f';c.lineWidth=4.5;const L=()=>{c.beginPath();if(k==='v'){c.moveTo(v,0);c.lineTo(v,CH);}else{c.moveTo(0,v);c.lineTo(CW,v);}c.stroke();};c.globalAlpha=.5;L();c.globalAlpha=1;c.strokeStyle=o?'#7cf29a':'#59d7ff';c.lineWidth=2.2;L();
   if(o){c.lineWidth=3;c.strokeStyle='#7cf29a';c.beginPath();c.arc(o.x,o.y,o.r*1.32,0,7);c.stroke();}}}
 c.restore();}
/* панель сама уходит туда, где не закрывает кнопки, а пока двигаешь — почти исчезает */
function edBar(){const e=document.getElementById('ctrlbar');if(!e||!editMode)return;e.classList.toggle('drag',!!editMode.drag);if(editMode.drag)return;const h=e.offsetHeight*(e.getBoundingClientRect().height/Math.max(1,e.offsetHeight)),R=e.getBoundingClientRect(),W2=R.width/2,B=buttons();let best=18,bs=1e9;
 for(const t of [18,CH*.5-h/2,CH*.32-h/2,CH-h-20]){let n=0;for(const b of B)if(Math.abs(b.x-CW/2)<W2+b.r+4&&b.y+b.r+(b.dep||0)>t-4&&b.y-b.r<t+h+4)n++;if(n<bs-.01){bs=n;best=t;}}
 const k=R.height/Math.max(1,e.offsetHeight);e.style.top=Math.round(best/(+getComputedStyle(e).zoom||1))+'px';}
function pressed(id){for(const v of pointers.values())if(v===id)return true;return false;}
function actionInput(p){let a=pressed(p+'A');if(p===0){a=a||keys.KeyS||keys.Space;if((G.mode==='bot'||G.net))a=a||keys.ArrowDown;}else a=a||keys.ArrowDown||keys.Enter;return !!a;}
function perkInput(p){let a=pressed(p+'P');if(p===0)a=a||keys.KeyQ;else a=a||keys.KeyL||keys.Numpad1;return !!a;}
function flipInput(p){return false;} // кнопки переворота нет; поле в сети оставлено, чтобы не трогать связь
function boostInput(p){let a=pressed(p+'B');if(p===0){a=a||keys.KeyE||keys.ShiftLeft;}else a=a||keys.ShiftRight||keys.Numpad0;return !!a;}
function playerInput(p){
 let L=pressed(p+'L'),R=pressed(p+'R');
 if(p===0){L=L||keys.KeyA;R=R||keys.KeyD;if(G.mode==='bot'||G.net){L=L||keys.ArrowLeft;R=R||keys.ArrowRight;}}
 else{L=L||keys.ArrowLeft;R=R||keys.ArrowRight;}
 if(L&&R){btnStamp();const l=btnT[p+'L']||0,r=btnT[p+'R']||0;return l===r?0:r>l?1:-1;}
 return (R?1:0)-(L?1:0);
}

/* ---------- БОТ ---------- */
const DIFF=[{react:0.26,crate:0.3,charge:0.25},{react:0.13,crate:0.6,charge:0.35},{react:0.05,crate:0.9,charge:0.45}];
function botThink(me,foe){
 const D=DIFF[G.diff],b=me.bot,ang=normA(me.a);
 if(me.grounded===0){ // в воздухе — выравниваемся
  const u=ang+me.w*0.2;return u>0.15?1:u<-0.15?-1:0;
 }
 if(Math.abs(ang)>1.3){return (Math.floor(G.time*3)%2)?1:-1;} // лежим на боку — раскачиваемся
 let tx=foe.x;
 const cr=G.crates.find(c=>Math.abs(c.x-me.x)<Math.abs(foe.x-me.x)*1.1&&c.y>300);
 if(cr&&!me.weapon&&Math.random()<D.crate*1.5)tx=cr.x;
 b.mt-=D.react;
 if(b.mode==='retreat'){tx=me.x+(me.x<foe.x?-500:500);if(b.mt<0){b.mode='attack';b.mt=rnd(1.5,3.5);}}
 else if(b.mt<0){if(Math.random()<D.charge&&Math.abs(foe.x-me.x)<420){b.mode='retreat';b.mt=rnd(0.5,1.1);}else b.mt=rnd(1,2.5);}
 if(me.weapon==='cannon'){ // держим дистанцию и стреляем
  const dist=foe.x-me.x;if(Math.abs(dist)<330)tx=me.x-Math.sign(dist)*300;
 }
 let dir=Math.sign(tx-me.x)||1;
 if(G.A.shape==='volcano'&&G.hz&&G.hz.br){const ah=me.x+dir*150;const br=G.hz.br.find(b=>ah>b.x0-30&&ah<b.x1+30);if(br&&br.off>8)dir=-dir;}
 if(G.A.shape==='ice'&&G.hz&&G.hz.floe){const ah=me.x+dir*150;const fl=G.hz.floe.find(b=>ah>b.x0-30&&ah<b.x1+30);if(fl&&(fl.st!=='up'||fl.crack>0.5))dir=-dir;}
 if(dir>0&&ang<-0.55)return ang<-0.95?-1:0;
 if(dir<0&&ang>0.55)return ang>0.95?1:0;
 return dir;
}

/* ---------- ФИЗИКА ---------- */
/* характер езды: v — предельная скорость, a — разгон, n — тяга нитро, nv — прибавка скорости с нитро, w — скорость наклона в воздухе, wg — плавность наклона, b — баланс на задних колёсах. Меньше — тяжелее и спокойнее */
const FEEL={v:0.41,a:0.62,n:0.54,nv:1.22,w:0.76,wg:0.78,b:0.8,g:0.58,bw:0.95,aw:2.1,aw2:1};
function closest(px,py,s){const dx=s.bx-s.ax,dy=s.by-s.ay;let t=((px-s.ax)*dx+(py-s.ay)*dy)/(dx*dx+dy*dy);const inside=t>0&&t<1;t=clamp(t,0,1);return [s.ax+dx*t,s.ay+dy*t,inside];}

function surfMu(x,car){const A=G.A;let m=A.surf?A.surf(x):(A.mu||1);if(car&&car.d.iceGrip&&m<1)m=Math.min(1,m/0.6);return m;}
function staticContact(car,c,wx,wy,nx,ny,pen){
 car.touch=(car.touch||0)+1;
 const cpx=wx-nx*c.r,cpy=wy-ny*c.r,rx=cpx-car.x,ry=cpy-car.y;
 let vx=car.vx-car.w*ry,vy=car.vy+car.w*rx;const vn=vx*nx+vy*ny;
 const wheel=c.t==='wheel';let j=0;
 if(vn<0){
  const rn=rx*ny-ry*nx,k=car.invM+car.invI*rn*rn,e=vn<-140?(wheel?car.d.bounce:0.1):0;
  j=-(1+e)*vn/k;car.vx+=j*nx*car.invM;car.vy+=j*ny*car.invM;car.w+=car.invI*rn*j;
  if(wheel&&car.su&&c.wi!==undefined)car.sv[c.wi]+=Math.min(400,j*car.invM)*0.9;
  if(vn<-950&&!wheel&&G.state==='play')damage(car,0.04,cpx,cpy,'dent');
  if(vn<-420){G.shake=Math.max(G.shake,Math.min(10,-vn/120));SFX.land&&SFX.land(Math.min(1,-vn/1400),cpx);const sn=G.A.snow||G.A.deco==='iceworld';burst(cpx,cpy,sn?12:6,G.A.deco==='space'?'#cfd3df':sn?'#ffffff':'#c99a6b',220,5,0.5);if(sn&&-vn>700&&car.snow>0.15){const lost=car.snow*0.6;car.snow-=lost;snowFall(car,lost);}}
  else if(vn<-200&&(car.airT||0)>0.25&&SFX.land)SFX.land(Math.min(0.4,-vn/1400),cpx);
 }
 const tx=-ny,ty=nx;vx=car.vx-car.w*ry;vy=car.vy+car.w*rx;
 const vt=vx*tx+vy*ty,rt=rx*ty-ry*tx,kt=car.invM+car.invI*rt*rt;let jt,mx,xm=0;
 if(wheel){
  car.grounded++;if(ny<car.gny){car.gny=ny;car.gnx=nx;}
  if(car.inp){const sp=Math.hypot(car.vx,car.vy);if(sp>250){const df=Math.min(1,(sp-250)/700)*1100*STEP/Math.max(1,car.d.wheels.length);car.vx-=nx*df;car.vy-=ny*df;}} // прижимная сила: колёса держатся за стены и трамплины
  const d=car.inp;
  if(d!==0){const R=Math.cos(car.a)*tx+Math.sin(car.a)*ty;const rv=1;const target=0.92*FEEL.v*(G.A.slow||1)*d*(640+car.d.speed*0.6)*car.spd*hpF(car)*(car.nOn?FEEL.nv:1)*(car.frozenT>0?0.35:1)*R*rv;jt=-(vt-target)/kt;mx=Math.min(car.d.mu*car.grip*surfMu(cpx,car)*j*(Math.abs(vt)<550?3.0:2.6)/FEEL.g*(car.frozenT>0?0.25:1),(car.d.acc||1.15)*2950*FEEL.a*rv*(0.45+0.55*Math.min(1,Math.abs(vt)/600))*car.m*STEP*0.5*car.spd*(car.accU||1)*hpF(car))*(1+2*(car.stA||0))*(car.ctc>0?1.35:1);xm=ny>-0.75?0:d*vt*R<-40?1.6:Math.abs(vt)<320?(d*car.f>0?1.1:0.7):0;}
  else{jt=-vt/kt;mx=0.06*j;}
 }else{jt=-vt/kt;mx=0.55*surfMu(cpx,car)*j*(1-0.85*(car.stA||0));}
 const jw=jt;jt=clamp(jt,-mx,mx);
 if(xm){const je=clamp(jw-jt,-mx*xm,mx*xm);car.vx+=je*tx*car.invM;car.vy+=je*ty*car.invM;} // отклик: разворот втрое резче, с места — рывок. Добавка толкает машину, но не опрокидывает
 car.vx+=jt*tx*car.invM;car.vy+=jt*ty*car.invM;car.w+=car.invI*rt*jt;
 if(pen>0.3){const p=(pen-0.3)*0.7;car.x+=nx*p;car.y+=ny*p;}
 if(c.t==='head')hit(car);
}

/* центр круга оказался ВНУТРИ твёрдой платформы: ближайшая грань со стороны самой машины → наружу (иначе грани держали её внутри) */
function insideOut(car,segs,x,y){let best=null,bd=1e9;for(const s of segs){const o=(x-s.ax)*s.nx+(y-s.ay)*s.ny;if(o>=0)return null;const d=-o+((car.x-s.ax)*s.nx+(car.y-s.ay)*s.ny<0?1e4:0);if(d<bd){bd=d;best=s;}}
 return best&&{s:best,d:-((x-best.ax)*best.nx+(y-best.ay)*best.ny)};}
function pushOut(car,c,x,y,q){staticContact(car,c,x,y,q.s.nx,q.s.ny,Math.min(8,c.r+q.d));}
/* быстрый поиск отрезков рядом (сетка по X) — физика в разы легче на телефоне */
const SEGQ=[];let __segSt=1;
function segsNear(x0,x1){const S=G.arena.segs;let gd=S.__grid;
 if(!gd||S.__gl!==S.length){gd={};S.__bars=[];for(const s of S){if(s.bar!=null||s.minx===undefined){S.__bars.push(s);continue;}const a=Math.floor(s.minx/80),b=Math.floor(s.maxx/80);for(let i=a;i<=b;i++)(gd[i]||(gd[i]=[])).push(s);}S.__grid=gd;S.__gl=S.length;}
 SEGQ.length=0;const st=++__segSt,a=Math.floor(x0/80),b=Math.floor(x1/80);
 for(let i=a;i<=b;i++){const L=gd[i];if(!L)continue;for(const s of L){if(s.__st!==st){s.__st=st;SEGQ.push(s);}}}
 for(const s of S.__bars)SEGQ.push(s);return SEGQ;}
function worldCollide(car){
 car.grounded=0;car.touch=0;car.gny=0;car.gnx=0;
 const cs=Math.cos(car.a),sn=Math.sin(car.a),NS=segsNear(car.x-260,car.x+260).slice();
 for(const c of car.circles){
  const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;let inP=null;
  /* перевернулся — молот (и пила) складывается и не подпирает машину: падаешь прямо на голову. Снова упирается, только когда машина встала и он вышел из земли */
  let fold=false;if(c.t==='hammer'||c.t==='saw'){if(cs<0.35)car.hamOff=1;fold=!!car.hamOff;if(fold){let in_=cs<0.35;for(const s of NS){if(in_)break;const [qx,qy]=closest(wx,wy,s);if(Math.hypot(wx-qx,wy-qy)<c.r+2)in_=true;}if(!in_)car.hamOff=0;continue;}}
  for(const P of G.arena.solids)if(P.sg&&wx>P.x0&&wx<P.x1&&wy>P.y0&&wy<P.y1&&(inP=insideOut(car,P.sg,wx,wy))){inP.P=P;pushOut(car,c,wx,wy,inP);break;}
  for(const s of NS){if(inP&&s.P===inP.P)continue;
   if(wx+c.r<s.minx||wx-c.r>s.maxx||wy+c.r<s.miny||wy-c.r>s.maxy)continue;
   const [qx,qy,inside]=closest(wx,wy,s);let dx=wx-qx,dy=wy-qy;const dd=Math.hypot(dx,dy);
   let nx,ny,pen;
   if(inside&&!s.solid&&(dx*s.nx+dy*s.ny)<0){nx=s.nx;ny=s.ny;pen=c.r+dd;} // провалился за стену — выталкиваем
   else{if(dd>=c.r)continue;if(dd<1e-4){nx=s.nx;ny=s.ny;}else{nx=dx/dd;ny=dy/dd;}pen=c.r-dd;}
   staticContact(car,c,wx,wy,nx,ny,pen);
  }
  if(G.A.shape==='lava'){const cs=Math.cos(car.a),sn=Math.sin(car.a);const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;
   if(wx>655&&wx<945&&wy+c.r>846){if(c.t==='head')hit(car);if(car.vy>-700){car.vy=-950;car.vx+=car.x<800?-260:260;car.w+=rnd(-3,3);burst(wx,846,18,'#ff7a1a',420,8,0.5);burst(wx,846,8,'#ffd23f',300,6,0.4);SFX.boom();}}}
  if(G.A.shape==='ice'){const cs=Math.cos(car.a),sn=Math.sin(car.a);const wy=car.y+c.lx*sn+c.ly*cs,wx=car.x+c.lx*cs-c.ly*sn;
   if(wx>668&&wx<932&&wy+c.r>GY_ICE+62){if(G.state==='play'&&!car.dead){car.pending=true;sinkCar(car,'water',GY_ICE+62);burst(wx,GY_ICE+60,26,'#bfeaff',460,8,0.7);burst(wx,GY_ICE+60,10,'#ffffff',300,6,0.5);SFX.boom();}else if(!car.sink)sinkCar(car,'water',GY_ICE+62);}}
  if(G.A.shape==='volcano'){const cs=Math.cos(car.a),sn=Math.sin(car.a);const wy=car.y+c.lx*sn+c.ly*cs,wx=car.x+c.lx*cs-c.ly*sn;
   if(wy+c.r>872){if(G.state==='play'&&!car.dead){car.pending=true;sinkCar(car,'lava',872);burst(wx,872,24,'#ff7a1a',460,8,0.6);burst(wx,872,10,'#ffd23f',300,6,0.5);SFX.boom();}else if(!car.sink)sinkCar(car,'lava',872);}}
  // опускающийся потолок с шипами
  if(G.lavaY<1000){const cs=Math.cos(car.a),sn=Math.sin(car.a);const wy=car.y+c.lx*sn+c.ly*cs,wx=car.x+c.lx*cs-c.ly*sn;
   if(wy+c.r>G.lavaY){if(c.t==='head')hit(car);else if(G.A.liquid==='swamp'){car.vx*=1-2*STEP;car.vy*=1-3*STEP;car.vy-=900*STEP;}else{burnCar(car,0.6*STEP);if(car.vy>-500)car.vy=-650;if(Math.random()<0.05)burst(wx,G.lavaY,6,'#ff7a1a',300,6,0.5);}}}
  if(G.sdOn){
   const cs=Math.cos(car.a),sn=Math.sin(car.a);const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;
   if(wy-c.r<G.ceil){if(c.t==='head'){if(car.inv>0)car.inv=0;if(car.armor>0)car.armor=0;hit(car);burst(wx,G.ceil,20,'#ff4b4b',420,7,0.6);}staticContact(car,c,wx,wy,0,1,G.ceil-(wy-c.r));if(c.t!=='head'&&Math.random()<0.2)burst(wx,G.ceil,2,'#ffd23f',200,3,0.3);}
  }
 }
}

function carCar(A,B){
 const dx0=B.x-A.x,dy0=B.y-A.y;if(dx0*dx0+dy0*dy0>300*300)return;if(G.state==='play'&&dx0*dx0+dy0*dy0<230*230)G.lastAct=G.time;
 const ca=Math.cos(A.a),sa=Math.sin(A.a),cb=Math.cos(B.a),sb=Math.sin(B.a);
 for(const ci of A.circles){
  const ax=A.x+ci.lx*ca-ci.ly*sa,ay=A.y+ci.lx*sa+ci.ly*ca;
  for(const cj of B.circles){
   const bx=B.x+cj.lx*cb-cj.ly*sb,by=B.y+cj.lx*sb+cj.ly*cb;
   const dx=bx-ax,dy=by-ay,rr=ci.r+cj.r,d2=dx*dx+dy*dy;if(d2>=rr*rr)continue;
   const d=Math.sqrt(d2)||1e-4,nx=dx/d,ny=dy/d,pen=rr-d;
   const px=ax+nx*ci.r,py=ay+ny*ci.r;A.ctc=B.ctc=0.3;
   const rax=px-A.x,ray=py-A.y,rbx=px-B.x,rby=py-B.y;
   let vx=(B.vx-B.w*rby)-(A.vx-A.w*ray),vy=(B.vy+B.w*rbx)-(A.vy+A.w*rax);
   const vn=vx*nx+vy*ny;
   if(vn<0){
    const rna=rax*ny-ray*nx,rnb=rbx*ny-rby*nx;
    const k=A.invM+B.invM+A.invI*rna*rna+B.invI*rnb*rnb;const j=-(1.25)*vn/k;
    A.vx-=j*nx*A.invM;A.vy-=j*ny*A.invM;A.w-=A.invI*rna*j;
    B.vx+=j*nx*B.invM;B.vy+=j*ny*B.invM;B.w+=B.invI*rnb*j;
    // трение
    const tx=-ny,ty=nx;vx=(B.vx-B.w*rby)-(A.vx-A.w*ray);vy=(B.vy+B.w*rbx)-(A.vy+A.w*rax);
    const vt=vx*tx+vy*ty,rta=rax*ty-ray*tx,rtb=rbx*ty-rby*tx;const kt=A.invM+B.invM+A.invI*rta*rta+B.invI*rtb*rtb;
    let jt=clamp(-vt/kt,-0.35*j,0.35*j);
    A.vx-=jt*tx*A.invM;A.vy-=jt*ty*A.invM;A.w-=A.invI*rta*jt;B.vx+=jt*tx*B.invM;B.vy+=jt*ty*B.invM;B.w+=B.invI*rtb*jt;
    if(vn<-260){G.shake=Math.max(G.shake,Math.min(14,-vn/90));SFX.hit(Math.min(1,-vn/1100));burst(px,py,8,'#fff3b0',300,5,0.4);}
   }
   const tot=A.invM+B.invM,corr=Math.max(0,pen-0.5)*0.6;
   A.x-=nx*corr*A.invM/tot;A.y-=ny*corr*A.invM/tot;B.x+=nx*corr*B.invM/tot;B.y+=ny*corr*B.invM/tot;
   // ПИЛА режет: доп. толчок
   if(ci.t==='drill'&&cj.t!=='drill'){if(G.time-(A.drillHitT||-1)>0.5)SFX.drill();A.drillHitT=G.time;B.vx+=nx*26;B.vy+=ny*26-5;if(!(A.drT>G.time)){A.drT=G.time+.1;damage(B,.04*W2mul(A),px,py,'cut');}if(Math.random()<0.6)burst(px,py,3,'#d7dbe4',400,3,0.3);}
   if(cj.t==='drill'&&ci.t!=='drill'){if(G.time-(B.drillHitT||-1)>0.5)SFX.drill();B.drillHitT=G.time;A.vx-=nx*26;A.vy-=ny*26+5;if(!(B.drT>G.time)){B.drT=G.time+.1;damage(A,.04*W2mul(B),px,py,'cut');}if(Math.random()<0.6)burst(px,py,3,'#d7dbe4',400,3,0.3);}
   if(ci.t==='hammer'&&A.hamSwing&&!A.hamHit){A.hamHit=true;hammerHit(A,B,px,py);}
   if(cj.t==='hammer'&&B.hamSwing&&!B.hamHit){B.hamHit=true;hammerHit(B,A,px,py);}
   if(ci.t==='saw'&&cj.t!=='saw'&&A.gadget==='saw'&&!ci.tmp){if(A.sawOn>0&&!(A.sawTick>0)){A.sawTick=0.1;sawHit(A,B,nx,ny,px,py);}}
   else if(ci.t==='saw'&&cj.t!=='saw'){A.sawCutT=G.time;B.vx+=nx*28;B.vy+=ny*28-6;if(Math.random()<0.5)burst(px,py,3,'#ffe28a',380,3,0.3);}
   if(cj.t==='saw'&&ci.t!=='saw'&&B.gadget==='saw'&&!cj.tmp){if(B.sawOn>0&&!(B.sawTick>0)){B.sawTick=0.1;sawHit(B,A,-nx,-ny,px,py);}}
   else if(cj.t==='saw'&&ci.t!=='saw'){B.sawCutT=G.time;A.vx-=nx*28;A.vy-=ny*28+6;if(Math.random()<0.5)burst(px,py,3,'#ffe28a',380,3,0.3);}
   if(ci.t==='ram'&&vn<-60&&cj.t!=='ram'){B.vx+=nx*Math.min(500,-vn*0.7);B.vy+=ny*Math.min(500,-vn*0.7)-120;if(!(A.ramT>G.time)){A.ramT=G.time+.35;damage(B,clamp(-vn/4200,.03,.2)*W2mul(A),px,py,'dent');SFX.bang&&SFX.bang();}burst(px,py,8,'#e6e9f0',300,4,0.35);}
   if(cj.t==='ram'&&vn<-60&&ci.t!=='ram'){A.vx-=nx*Math.min(500,-vn*0.7);A.vy-=ny*Math.min(500,-vn*0.7)+120;if(!(B.ramT>G.time)){B.ramT=G.time+.35;damage(A,clamp(-vn/4200,.03,.2)*W2mul(B),px,py,'dent');SFX.bang&&SFX.bang();}burst(px,py,8,'#e6e9f0',300,4,0.35);}
   // УДАР ПО ГОЛОВЕ
   /* машиной по голове — нокаут; оружием — шлем сначала трескается (W2hh), с полной жизни один удар не убивает */
   if(ci.t==='head'&&cj.t!=='head')(W2BL[cj.t]?W2hh:hit)(A);
   if(cj.t==='head'&&ci.t!=='head')(W2BL[ci.t]?W2hh:hit)(B);
  }
 }
}

/* ---------- МЕХАНИКИ АРЕН ---------- */
function rectSegs(x0,y0,x1,y1){const P=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],S=[];for(let i=0;i<4;i++){const [ax,ay]=P[i],[bx,by]=P[(i+1)%4];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);S.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid:true});}return S;}
function hzInit(){G.kin=[];G.kc=[];G.dyn=[];G.warn=[];G.hz={t:0};const f=HAZ[G.A.shape];if(f&&f.init)f.init(G.hz);hzBuild();}
function hzBuild(){G.kin=[];G.kc=[];const f=HAZ[G.A.shape];if(f&&f.build)f.build(G.hz);}
function mapFx(dt){const A=G.A,h=G.hz;if(G.state!=='play')return;
 if(A.balls){if(!h.balls){h.balls=[];h.ballT=rnd(5,8);}h.ballT-=dt;const WW=A.w||1600;
  if(h.ballT<=0){h.ballT=rnd(8,12);const dir=Math.random()<0.5?1:-1,R=A.balls==='snow'?rnd(34,52):42;h.balls.push({x:dir>0?120:WW-120,y:200,vx:dir*rnd(380,520),vy:0,r:R,a:0,life:16,warnT:1.2});G.texts.push({x:dir>0?400:WW-400,y:300,s:A.balls==='snow'?'⚠ ЛАВИНА!':'⚠ КАМЕННЫЙ ШАР!',col:'#ffb21f',life:1.4});}
  for(let i=h.balls.length-1;i>=0;i--){const b=h.balls[i];b.life-=dt;b.vy+=G.A.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx/b.r*dt;
   for(const sg of segsNear(b.x-b.r-4,b.x+b.r+4)){const [qx,qy]=closest(b.x,b.y,sg);const dx=b.x-qx,dy=b.y-qy,d=Math.hypot(dx,dy);if(d<b.r&&d>1e-4){const nx=dx/d,ny=dy/d,vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=1.2*vn*nx;b.vy-=1.2*vn*ny;}b.x=qx+nx*b.r;b.y=qy+ny*b.r;}}
   if(A.balls==='snow'&&b.r<70)b.r+=dt*3;
   for(const car of G.cars){if(car.dead)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,dx=wx-b.x,dy=wy-b.y,d=Math.hypot(dx,dy);
    if(d<b.r+c.r&&d>1e-4){const nx=dx/d,ny=dy/d;car.vx+=nx*700*car.invM*dt*8+b.vx*0.02;car.vy+=ny*700*car.invM*dt*8-40;car.w+=rnd(-1,1);if(c.t==='head')hit(car);if(!b.hitT||b.hitT<G.time){b.hitT=G.time+0.4;damage(car,0.1,wx,wy,'dent');SFX.hit(0.8);G.shake=Math.max(G.shake,8);}}}}
   if(b.life<=0||b.x<-200||b.x>WW+200){burst(b.x,b.y,20,A.balls==='snow'?'#ffffff':'#8a7a6a',300,7,0.6);h.balls.splice(i,1);}}}
 if(A.wind){if(h.gustT===undefined){h.gustT=rnd(7,11);h.gust=0;}h.gustT-=dt;if(h.gust>0){h.gust-=dt;G.cars.forEach(car=>{if(!car.dead){car.vx+=h.gdir*(car.grounded?320:900)*dt;}});if(Math.random()<0.6)G.parts.push({x:cam.x-h.gdir*900,y:rnd(cam.y-400,cam.y+300),vx:h.gdir*rnd(700,1100),vy:rnd(-30,30),life:1.4,max:1.4,col:pickR(['#e8b07a','#d89a5a']),size:rnd(2,4),grav:0});}
  else if(h.gustT<=1.2&&!h.warned){h.warned=true;h.gdir=Math.random()<0.5?-1:1;G.texts.push({x:cam.x,y:cam.y-260,s:'⚠ ПЕСЧАНАЯ БУРЯ '+(h.gdir>0?'→':'←'),col:'#ffb21f',life:1.4});}
  if(h.gustT<=0){h.gust=2.6;h.gustT=rnd(9,14);h.warned=false;tone(120,1.2,'sawtooth',0.04,60);noise(1.5,0.12,500);}}
 if(A.pads)G.cars.forEach(car=>{if(car.dead||!(car.grounded>0))return;for(const [px,pw] of A.pads){if(Math.abs(car.x-px)<pw/2+20){const gy=groundY(px,car.y-60);if(gy!==null&&car.y>gy-110&&!(car.padCd>0)){car.vy=-1550;car.vx*=1.1;car.padCd=0.6;burst(px,gy,20,'#59d7ff',380,6,0.5);tone(300,0.3,'square',0.08,1200);}}}if(car.padCd>0)car.padCd-=dt;});}
function hzStep(dt){G.hz.t+=dt;mapFx(dt);const f=HAZ[G.A.shape];if(f&&f.step)f.step(G.hz,dt);hzBuild();
 for(let i=G.warn.length-1;i>=0;i--){G.warn[i].t-=dt;if(G.warn[i].t<=0)G.warn.splice(i,1);}
 // падающие объекты
 for(let i=G.dyn.length-1;i>=0;i--){const o=G.dyn[i];o.vy+=(o.g??G.A.g)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.rot=(o.rot||0)+(o.vr||0)*dt;o.life-=dt;let gone=o.life<=0;
  for(const s2 of G.arena.segs){const [qx,qy]=closest(o.x,o.y,s2);const dx=o.x-qx,dy=o.y-qy,d=Math.hypot(dx,dy);if(d<o.r){gone=true;break;}}
  if(!gone)for(const car of G.cars){if(car.dead)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);let hitc=null;
   for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(Math.hypot(wx-o.x,wy-o.y)<c.r+o.r){hitc=c;break;}}
   if(hitc){if(hitc.t==='head'&&o.kill)hit(car);const sp=Math.hypot(o.vx,o.vy);const nx=(car.x-o.x)/(Math.hypot(car.x-o.x,car.y-o.y)||1),ny=(car.y-o.y)/(Math.hypot(car.x-o.x,car.y-o.y)||1);
    car.vx+=nx*Math.min(520,sp*o.m*0.6);car.vy+=ny*Math.min(520,sp*o.m*0.6)+o.vy*0.15*o.m;car.w+=rnd(-3,3);G.shake=Math.max(G.shake,10);SFX.hit(1);gone=true;break;}}
  if(gone){burst(o.x,o.y,16,o.col||'#aaa',360,7,0.5);burst(o.x,o.y,8,'#ffffff',240,4,0.35);G.dyn.splice(i,1);}}
}
function kinCollide(car){
 for(const k of G.kin){for(const c of car.circles){let cs=Math.cos(car.a),sn=Math.sin(car.a),wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs; // позиция круга считается 1 раз, а не на каждый отрезок
  const inK=wx>k.segs[0].minx&&wx<k.segs[0].maxx&&wy>k.segs[0].miny&&wy<k.segs[2].miny?insideOut(car,k.segs,wx,wy):null;
  if(inK){car.vx-=k.vx;car.vy-=k.vy;pushOut(car,c,wx,wy,inK);car.vx+=k.vx;car.vy+=k.vy;k.hit=true;k.hitBy=car;if(k.crush&&c.t==='head'&&k.vy>50)hit(car);continue;}
  for(const s2 of k.segs){
  if(wx+c.r<s2.minx||wx-c.r>s2.maxx||wy+c.r<s2.miny||wy-c.r>s2.maxy)continue;
  const [qx,qy]=closest(wx,wy,s2);const dx=wx-qx,dy=wy-qy,dd=Math.hypot(dx,dy);if(dd>=c.r)continue;
  const nx=dd<1e-4?s2.nx:dx/dd,ny=dd<1e-4?s2.ny:dy/dd;
  car.vx-=k.vx;car.vy-=k.vy;staticContact(car,c,wx,wy,nx,ny,c.r-dd);car.vx+=k.vx;car.vy+=k.vy;k.hit=true;k.hitBy=car;cs=Math.cos(car.a);sn=Math.sin(car.a);wx=car.x+c.lx*cs-c.ly*sn;wy=car.y+c.lx*sn+c.ly*cs;
  if(k.crush&&c.t==='head'&&k.vy>50)hit(car);}}}
 for(const o of G.kc){for(const c of car.circles){const cs=Math.cos(car.a),sn=Math.sin(car.a);const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;
  const dx=wx-o.x,dy=wy-o.y,d=Math.hypot(dx,dy);if(d>=c.r+o.r||d<1e-4)continue;const nx=dx/d,ny=dy/d,pen=c.r+o.r-d;
  const px=o.x+nx*o.r,py=o.y+ny*o.r,rx=px-car.x,ry=py-car.y;const vx=(car.vx-car.w*ry)-o.vx,vy=(car.vy+car.w*rx)-o.vy,vn=vx*nx+vy*ny;
  if(vn<0){const rn=rx*ny-ry*nx,j=-1.35*vn/(car.invM+car.invI*rn*rn);car.vx+=j*nx*car.invM;car.vy+=j*ny*car.invM;car.w+=car.invI*rn*j;if(vn<-200){G.shake=Math.max(G.shake,8);SFX.hit(0.8);burst(px,py,6,'#ffd23f',260,4,0.3);}}
  car.x+=nx*pen;car.y+=ny*pen;}}
}
function warnAt(x,y,t,kind){G.warn.push({x,y,t,max:t,kind:kind||'down'});}
function drawHazards(c,t){
 const f=HAZ[G.A.shape];if(f&&f.draw)f.draw(c,G.hz,t);
 G.dyn.forEach(o=>{c.save();c.translate(o.x,o.y);c.rotate(o.rot||0);if(o.draw)o.draw(c,o);else circ(c,0,0,o.r,o.col||'#888',3);c.restore();});
 G.warn.forEach(w=>{if(Math.floor(t*8)%2)return;const x=w.x,y=w.y;poly(c,[[x,y-34],[x+22,y+4],[x-22,y+4]],'#ffd23f',4);c.fillStyle=INK;c.fillRect(x-2.5,y-20,5,13);c.fillRect(x-2.5,y-4,5,5);
  if(w.kind==='down'){c.save();c.globalAlpha=0.35;c.setLineDash([10,10]);line(c,[[x,y+10],[x,(w.gy||820)-10]],'#ff4b4b',4);c.restore();if(w.gy){c.beginPath();c.ellipse(x,w.gy,34,8,0,0,7);c.fillStyle='rgba(255,60,40,.35)';c.fill();}}});
}
const HAZ={};
/* ===== ЛЕДЯНОЙ МИР ===== */
HAZ.ice={
 init(h){h.floe=[0,1,2].map(i=>plMake(672+i*85.3,672+(i+1)*85.3,GY_ICE-2,{kind:'ice',h:18,crackT:0.9,respawn:7}));h.plat=[{x:430,y:606,w:150,crack:0,gone:0,touched:false},{x:1170,y:606,w:150,crack:0,gone:0,touched:false}];h.icT=rnd(5,7);h.slots=[];for(let x=230;x<=1370;x+=95)h.slots.push({x,regrow:0,shake:0});},
 build(h){plBuild(h.floe);h.plat.forEach(pl=>{if(pl.gone<=0)G.kin.push({segs:rectSegs(pl.x-pl.w/2,pl.y,pl.x+pl.w/2,pl.y+14),vx:0,vy:0,ref:pl});});},
 step(h,dt){for(const k of G.kin)if(k.ref&&k.hit)k.ref.touched=true;plStep(h.floe,dt,G.time,GY_ICE+60);
  if(Math.random()<dt*2)G.parts.push({x:rnd(680,920),y:GY_ICE+62,vx:0,vy:rnd(-30,-10),life:0.8,max:0.8,col:'rgba(220,245,255,.8)',size:rnd(3,6),grav:0});
  h.plat.forEach(pl=>{if(pl.gone>0){pl.gone-=dt;if(pl.gone<=0&&carIn(pl.x-pl.w/2,pl.x+pl.w/2,pl.y-2,pl.y+16))pl.gone=0.05;if(pl.gone<=0){pl.crack=0;pl.touched=false;burst(pl.x,pl.y,10,'#dff4ff',150,5,0.4);}return;}
   if(pl.touched){pl.crack+=dt;if(pl.crack>1.0){pl.gone=8;for(let i=0;i<5;i++)burst(pl.x-60+i*30,pl.y+6,6,'#cdeeff',300,7,0.7);SFX.ice();}}});
  h.slots.forEach(sl=>{if(sl.regrow>0)sl.regrow-=dt;if(sl.shake>0){sl.shake-=dt;if(sl.shake<=0){sl.regrow=6;
   G.dyn.push({x:sl.x,y:128,vx:0,vy:60,r:13,kill:true,m:1.2,life:4,col:'#dff4ff',draw:(c)=>{poly(c,[[-13,-18],[13,-18],[0,30]],lgrad(c,-18,30,[[0,'#ffffff'],[1,'#8fd0ff']]),3);}});}}});
  if(G.state==='play'){h.icT-=dt;if(h.icT<=0){h.icT=rnd(5.5,8.5);const free=h.slots.filter(sl=>sl.regrow<=0&&sl.shake<=0);if(free.length){
   const near=free.filter(sl=>G.cars.some(cr=>Math.abs(cr.x-sl.x)<260));const sl=pickR(near.length&&Math.random()<0.6?near:free);sl.shake=1.4;const gy=groundY(sl.x,200);warnAt(sl.x,190,1.4,'down');G.warn[G.warn.length-1].gy=gy;}}}
 },
 ground(c,t){// ледяная вода в яме
  const wy=GY_ICE+60;const wg=c.createLinearGradient(0,wy,0,GY_ICE+150);wg.addColorStop(0,'#5fc8f0');wg.addColorStop(1,'#0e3a66');c.fillStyle=wg;c.fillRect(674,wy+Math.sin(t*1.5)*2,252,92);
  c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<6;i++){const x=680+((i*47+t*18)%230);c.fillRect(x,wy+2+Math.sin(t*2+i)*2,22,3);}
  c.save();c.beginPath();c.rect(470,0,660,1000);c.clip();c.save();c.translate(0,-3*1);c.strokeStyle='#9fe2ff';c.lineWidth=11;c.stroke(G.arena.edge);c.restore();
  c.save();c.translate(0,-7);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.setLineDash([26,18]);c.stroke(G.arena.edge);c.restore();c.restore();},
 draw(c,h,t){plDraw(c,h.floe,t);
  // балка с сосульками
  h.slots.forEach(sl=>{if(sl.regrow>0||!(sl.shake>0))return;const g=1-Math.max(0,sl.shake-1.0)/0.4;c.save();c.globalAlpha=Math.min(1,g*1.5);poly(c,[[sl.x-34,58],[sl.x+34,58],[sl.x+22,96],[sl.x+10,110],[sl.x-10,110],[sl.x-24,96]],lgrad(c,58,110,[[0,'#ffffff'],[1,'#a8dcff']]),3);c.restore();const sh=sl.shake>0?Math.sin(t*60)*3:0,len=sl.shake>0?40:36;poly(c,[[sl.x-12+sh,108],[sl.x+12+sh,108],[sl.x+sh,108+len]],lgrad(c,108,108+len,[[0,'#ffffff'],[1,'#8fd0ff']]),3);
   if(sl.shake>0){line(c,[[sl.x-6,112],[sl.x+2,122],[sl.x-3,130]],INK,2);}});
  h.plat.forEach(pl=>{if(pl.gone>0)return;const x0=pl.x-pl.w/2;rrect(c,x0,pl.y,pl.w,14,4,lgrad(c,pl.y,pl.y+14,[[0,'#e6f8ff'],[1,'#7fc8f0']]),3.5);c.fillStyle='#ffffff';c.fillRect(x0+4,pl.y-4,pl.w-8,5);
   for(let i=0;i<4;i++)poly(c,[[x0+14+i*38,pl.y+14],[x0+24+i*38,pl.y+14],[x0+19+i*38,pl.y+28]],'#bfe8ff',2);
   if(pl.crack>0){const k=pl.crack;c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(pl.x-10,pl.y);c.lineTo(pl.x,pl.y+7);c.lineTo(pl.x-6,pl.y+14);if(k>0.35){c.moveTo(pl.x,pl.y+7);c.lineTo(pl.x+30,pl.y+4);c.lineTo(pl.x+44,pl.y+12);}if(k>0.65){c.moveTo(pl.x-10,pl.y+3);c.lineTo(pl.x-40,pl.y+10);c.lineTo(pl.x-60,pl.y+2);}c.stroke();}});
 }};
/* ===== ВУЛКАН ===== */
// ломающиеся доски/льдины: {x0,x1,y,h,crackT,respawn,kind}
function plMake(x0,x1,y,o){return Object.assign({x0,x1,y,h:14,off:0,st:'up',crack:0,t:0,vy:0,touched:false,crackT:0.75,respawn:6,kind:'wood'},o||{});}
function carIn(x0,x1,y0,y1){return G.cars.some(c=>{const cs=Math.cos(c.a),sn=Math.sin(c.a);return c.circles.some(q=>{const x=c.x+q.lx*cs-q.ly*sn,y=c.y+q.lx*sn+q.ly*cs;return x+q.r>x0&&x-q.r<x1&&y+q.r>y0&&y-q.r<y1;});});} // место занято машиной — ломаная доска подождёт
function plBuild(arr){arr.forEach(b=>{if(b.st!=='gone')G.kin.push({segs:rectSegs(b.x0+1,b.y+b.off+(b.bob||0),b.x1-1,b.y+b.h+b.off+(b.bob||0)),vx:0,vy:b.vy,ref:b});});}
function plStep(arr,dt,t,sinkY){arr.forEach((b,i)=>{b.vy=0;if(b.kind==='ice'&&b.st==='up')b.bob=Math.sin(t*2+i*1.7)*2;
  const cx=(b.x0+b.x1)/2,col=b.kind==='ice'?'#dff4ff':'#8a5a3a';
  if(b.st==='up'){if(b.touched){b.crack+=dt;if(Math.random()<0.25)burst(rnd(b.x0,b.x1),b.y+b.h,1,col,120,4,0.4);if(b.crack>b.crackT){b.st='fall';burst(cx,b.y+8,12,col,260,6,0.5);if(b.kind==='ice')SFX.ice();else SFX.wood();}}b.touched=false;}
  else if(b.st==='fall'){const sp=b.kind==='ice'?160:520;b.vy=sp;b.off+=sp*dt;if(b.off>=(b.kind==='ice'?60:130)){b.st='gone';b.t=b.respawn;burst(cx,sinkY,14,b.kind==='ice'?'#9fe2ff':'#ff9a2b',300,6,0.5);}}
  else if(b.st==='gone'){b.t-=dt;if(b.t<=0&&!carIn(b.x0,b.x1,b.y-2,b.y+b.h+2)){b.st='up';b.off=0;b.crack=0;burst(cx,b.y,8,b.kind==='ice'?'#ffffff':'#ffd23f',160,5,0.4);}}});}
function plDraw(c,arr,t){arr.forEach(b=>{if(b.st==='gone')return;const y=b.y+b.off+(b.bob||0),sh=b.crack>0&&b.st==='up'?Math.sin(t*70)*2*b.crack:0,w=b.x1-b.x0-2;c.save();c.translate(sh,0);
  if(b.st==='fall')c.globalAlpha=Math.max(0,1-b.off/(b.kind==='ice'?60:130));
  if(b.kind==='ice'){rrect(c,b.x0+1,y,w,b.h,5,lgrad(c,y,y+b.h,[[0,'#ffffff'],[0.4,'#c8ecff'],[1,'#7cc4f0']]),3);c.fillStyle='rgba(255,255,255,.7)';c.fillRect(b.x0+10,y+3,w*0.4,3);}
  else{rrect(c,b.x0+1,y,w,b.h,2,lgrad(c,y,y+b.h,[[0,'#b07a4a'],[1,'#6a4228']]),3);c.strokeStyle='rgba(40,20,10,.6)';c.lineWidth=2;c.beginPath();for(let x=b.x0+40;x<b.x1-10;x+=40){c.moveTo(x,y+3);c.lineTo(x,y+b.h-3);}c.stroke();}
  if(b.crack>0.2){c.strokeStyle=b.kind==='ice'?'#3a6a8a':'#1a0a05';c.lineWidth=2;c.beginPath();c.moveTo(b.x0+w*0.35,y);c.lineTo(b.x0+w*0.45,y+b.h*0.5);c.lineTo(b.x0+w*0.38,y+b.h);if(b.crack>b.crackT*0.6){c.moveTo(b.x0+w*0.7,y);c.lineTo(b.x0+w*0.62,y+b.h);}c.stroke();}
  c.restore();});}
HAZ.volcano={
 // большая яма с лавой по центру, над ней — ломающийся мост из 4 досок
 init(h){h.br=[0,1,2,3].map(i=>plMake(640+i*80,720+i*80,752)).concat([plMake(680,920,560,{h:16,crackT:1.2,respawn:9})]);h.erT=rnd(7,10);h.q=[];h.glow=0;},
 build(h){plBuild(h.br);},
 step(h,dt){for(const k of G.kin)if(k.ref&&k.hit&&k.ref.st==='up')k.ref.touched=true;
  for(const k of G.kin)if(k.ref&&k.hit&&k.ref.st==='up')k.ref.touched=true;plStep(h.br,dt,G.time,872);
  if(h.glow>0)h.glow-=dt;
  if(G.state==='play'){h.erT-=dt;if(h.erT<=0){h.erT=rnd(11,15);h.glow=1.8;const n=3;for(let i=0;i<n;i++){let x=rnd(380,1220);if(i===0&&Math.random()<0.7){const cr=pickR(G.cars);x=clamp(cr.x+rnd(-80,80),380,1220);}
   warnAt(x,200,1.8,'down');G.warn[G.warn.length-1].gy=groundY(x,200);h.q.push({x,t:1.8});}SFX.boom();}
   // лава из ямы иногда выплёскивается вверх
   if(Math.random()<dt*0.5){const x=rnd(660,940);for(let i=0;i<10;i++)G.parts.push({x,y:872,vx:rnd(-90,90),vy:rnd(-620,-380),life:0.9,max:0.9,col:pickR(['#ffd23f','#ff8a1a','#ff4b1a']),size:rnd(5,10),grav:900});}}
  for(let i=h.q.length-1;i>=0;i--){const q=h.q[i];q.t-=dt;if(q.t<=0){h.q.splice(i,1);
   G.dyn.push({x:q.x,y:-60,vx:rnd(-30,30),vy:420,vr:rnd(-6,6),r:17,kill:true,m:1.4,life:4,col:'#ff7a1a',draw:(c)=>{const g=c.createRadialGradient(0,0,4,0,0,30);g.addColorStop(0,'rgba(255,170,60,.6)');g.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,30,0,7);c.fill();
    poly(c,[[-17,-4],[-8,-17],[10,-15],[18,-2],[12,14],[-6,17],[-16,10]],'#4a2a24',3.5);c.fillStyle='#ff9a2b';c.fillRect(-6,-4,10,4);c.fillRect(2,5,8,3);}});}}
  G.dyn.forEach(o=>{if(o.col==='#ff7a1a'&&Math.random()<0.6)G.parts.push({x:o.x,y:o.y,vx:rnd(-30,30),vy:rnd(-60,-10),life:0.5,max:0.5,col:Math.random()<0.5?'#ff9a2b':'#7a6a66',size:rnd(4,8),grav:-80});});
 },
 ground(c,t){const x0=640,x1=960;const lg=c.createLinearGradient(0,866,0,930);lg.addColorStop(0,'#ffe066');lg.addColorStop(0.3,'#ff8a1a');lg.addColorStop(1,'#a8200c');c.fillStyle=lg;c.fillRect(x0+2,868+Math.sin(t*2)*2,x1-x0-4,64);
  for(let i=0;i<10;i++){const x=x0+14+((i*37+t*22)%(x1-x0-28));circ(c,x,872+Math.sin(t*3+i)*2,4+Math.sin(t*4+i*2)*1.5,'#fff3a0',0);}
  c.save();c.globalCompositeOperation='lighter';const gl=c.createLinearGradient(0,700,0,870);gl.addColorStop(0,'rgba(255,120,30,0)');gl.addColorStop(1,'rgba(255,120,30,.5)');c.fillStyle=gl;c.fillRect(x0,700,x1-x0,170);c.restore();
  c.fillStyle='rgba(255,110,30,.55)';[[420,790],[520,800],[1060,786],[1160,800]].forEach(([x,y])=>{c.fillRect(x,y,26,3);c.fillRect(x+20,y+3,3,10);});},
 draw(c,h,t){plDraw(c,h.br,t);
  // цепи моста
  line(c,[[600,744],[640,752]],'#3a3f4d',4);line(c,[[1000,744],[960,752]],'#3a3f4d',4);}
};
/* ===== ЛУНА: метеоритный дождь ===== */
HAZ.moon={
 init(h){h.mT=rnd(8,11);h.q=[];},
 step(h,dt){if(G.state==='play'){h.mT-=dt;if(h.mT<=0){h.mT=rnd(9,13);const n=2+(Math.random()<0.4?1:0);for(let i=0;i<n;i++){let x=rnd(360,1240);if(i===0){const cr=pickR(G.cars);x=clamp(cr.x+rnd(-120,120),360,1240);}
   warnAt(x,200,1.6,'down');G.warn[G.warn.length-1].gy=groundY(x,200);h.q.push({x,t:1.6+i*0.35});}tone(900,0.5,'sine',0.06,200);}}
  for(let i=h.q.length-1;i>=0;i--){const q=h.q[i];q.t-=dt;if(q.t<=0){h.q.splice(i,1);
   G.dyn.push({x:q.x-260,y:-300,vx:330,vy:900,g:300,vr:rnd(-5,5),r:18,kill:true,m:1.5,life:4,col:'#b9a4ff',draw:(c)=>{c.save();c.rotate(-0.35);const g=c.createLinearGradient(-90,0,0,0);g.addColorStop(0,'rgba(140,120,255,0)');g.addColorStop(1,'rgba(200,180,255,.8)');c.fillStyle=g;c.fillRect(-90,-10,90,20);c.restore();
    poly(c,[[-18,-6],[-9,-18],[9,-16],[18,-3],[13,13],[-6,18],[-17,10]],'#6e6a86',3.5);c.fillStyle='#4a4660';c.beginPath();c.arc(-4,-3,5,0,7);c.arc(7,6,3,0,7);c.fill();}});}}
  G.dyn.forEach(o=>{if(o.col==='#b9a4ff'&&Math.random()<0.7)G.parts.push({x:o.x,y:o.y,vx:rnd(-40,0),vy:rnd(-60,-10),life:0.45,max:0.45,col:Math.random()<0.5?'#d8ccff':'#8f86b8',size:rnd(4,8),grav:0});});
 }
};
/* ===== ЗАВОД ===== */
HAZ.factory={
 init(h){h.lifts=[{x:600,w:150,ph:0},{x:1000,w:150,ph:Math.PI}];h.pend=[{px:470,py:80,L:600,a:0.3,ph:0},{px:1130,py:80,L:600,a:0.3,ph:Math.PI}];
  h.press={x:800,w:150,bot:-120,st:'idle',t:rnd(9,12),vy:0};h.boxT=rnd(8,11);h.q=[];h.slots=[420,1180];},
 liftY(l,t){return 806-180*(0.5-0.5*Math.cos(2*Math.PI*t/7+l.ph));},
 build(h){const t=h.t;
  h.lifts.forEach(l=>{const y=this.liftY(l,t),vy=(this.liftY(l,t+0.01)-y)/0.01;l.y=y;G.kin.push({segs:rectSegs(l.x-l.w/2,y,l.x+l.w/2,y+16),vx:0,vy});});
  h.pend.forEach(pd=>{const w=2*Math.PI/3.6,th=pd.a*Math.sin(w*t+pd.ph),om=pd.a*w*Math.cos(w*t+pd.ph);pd.th=th;const x=pd.px+pd.L*Math.sin(th),y=pd.py+pd.L*Math.cos(th);G.kc.push({x,y,vx:pd.L*Math.cos(th)*om,vy:-pd.L*Math.sin(th)*om,r:34});pd.x=x;pd.y=y;});
  const P=h.press;if(!(P.st==='idle'&&P.t>1.6))G.kin.push({segs:rectSegs(P.x-P.w/2,P.bot-60,P.x+P.w/2,P.bot),vx:0,vy:P.vy,crush:true});},
 step(h,dt){const P=h.press;P.vy=0;
  if(P.st==='idle'){P.t-=dt;if(P.t<=1.6&&!P.warned){P.warned=true;warnAt(P.x,P.bot+40,1.6,'down');G.warn[G.warn.length-1].gy=groundY(P.x,300);}if(P.t<=0){P.st='down';P.warned=false;}}
  else if(P.st==='down'){P.vy=1300;P.bot+=1300*dt;if(P.bot>=735){P.bot=735;P.st='hold';P.t=0.5;G.shake=Math.max(G.shake,14);SFX.boom();burst(P.x-60,800,10,'#cfc6b8',300,6,0.5);burst(P.x+60,800,10,'#cfc6b8',300,6,0.5);}}
  else if(P.st==='hold'){P.t-=dt;if(P.t<=0)P.st='up';}
  else if(P.st==='up'){P.vy=-320;P.bot-=420*dt;if(P.bot<=-120){P.bot=-120;P.st='idle';P.t=rnd(10,14);}}
  if(G.state==='play'){h.boxT-=dt;if(h.boxT<=0){h.boxT=rnd(10,14);const x=pickR(h.slots);warnAt(x,200,1.6,'down');G.warn[G.warn.length-1].gy=groundY(x,300);h.q.push({x,t:1.6});}}
  for(let i=h.q.length-1;i>=0;i--){const q=h.q[i];q.t-=dt;if(q.t<=0){h.q.splice(i,1);G.dyn.push({x:q.x,y:-40,vx:0,vy:300,r:30,kill:true,m:1.6,life:4,col:'#d0602a',draw:(c)=>{rrect(c,-34,-26,68,52,4,lgrad(c,-26,26,[[0,'#ef7a3a'],[1,'#a8401a']]),4);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;for(let x=-24;x<30;x+=12){c.beginPath();c.moveTo(x,-22);c.lineTo(x,22);c.stroke();}c.fillStyle='#fff';c.fillRect(-14,-6,28,6);}});}}
 },
 ground(c,t){const h=G.hz;h.slots.forEach(x=>{c.save();c.beginPath();c.rect(x-40,812,80,10);c.clip();c.fillStyle='#ffd23f';c.fillRect(x-40,812,80,10);c.fillStyle=INK;for(let i=-60;i<60;i+=16){c.beginPath();c.moveTo(x+i,822);c.lineTo(x+i+8,822);c.lineTo(x+i+16,812);c.lineTo(x+i+8,812);c.fill();}c.restore();});},
 draw(c,h,t){
  // кран-балка
  h.lifts.forEach(l=>{const y=l.y??806,x0=l.x-l.w/2;c.strokeStyle='#5a5f70';c.lineWidth=5;c.beginPath();const H=820-(y+16);for(let i=0;i<3;i++){const ya=y+16+H*i/3,yb=y+16+H*(i+1)/3;c.moveTo(x0+16,ya);c.lineTo(x0+l.w-16,yb);c.moveTo(x0+l.w-16,ya);c.lineTo(x0+16,yb);}c.stroke();
   rrect(c,x0,y,l.w,16,3,lgrad(c,y,y+16,[[0,'#c9ced8'],[1,'#6b7080']]),4);c.save();c.beginPath();c.rect(x0+4,y+3,l.w-8,5);c.clip();c.fillStyle='#ffd23f';c.fillRect(x0,y+3,l.w,5);c.fillStyle=INK;for(let x=x0;x<x0+l.w;x+=14){c.fillRect(x,y+3,7,5);}c.restore();});
  h.pend.forEach(pd=>{if(pd.x===undefined)return;line(c,[[pd.px,pd.py],[pd.x,pd.y]],'#3a3f4d',7);line(c,[[pd.px,pd.py],[pd.x,pd.y]],'#8a90a0',3);line(c,[[pd.px,-3400],[pd.px,pd.py]],'#3a3f4d',7);line(c,[[pd.px,-3400],[pd.px,pd.py]],'#8a90a0',3);circ(c,pd.px,pd.py,8,'#555',3);
   c.save();c.translate(pd.x,pd.y);c.rotate(-pd.th);rrect(c,-44,-28,88,56,6,'#2a2d36',4);c.save();c.beginPath();c.rect(-40,-24,80,48);c.clip();c.fillStyle='#ffd23f';c.fillRect(-40,-24,80,48);c.fillStyle=INK;for(let x=-80;x<60;x+=24){c.beginPath();c.moveTo(x,24);c.lineTo(x+12,24);c.lineTo(x+40,-24);c.lineTo(x+28,-24);c.fill();}c.restore();
   rrect(c,-12,-40,24,14,3,'#6b7080',3);c.restore();});
  const P=h.press,wr=P.st==='idle'&&P.t<1.6;if(P.st==='idle'&&!wr)return;line(c,[[P.x-40,-3400],[P.x-40,P.bot-60]],'#c9ced8',12);line(c,[[P.x+40,-3400],[P.x+40,P.bot-60]],'#c9ced8',12);line(c,[[P.x-40,-3400],[P.x-40,P.bot-60]],'rgba(0,0,0,.25)',4);
  rrect(c,P.x-P.w/2,P.bot-60,P.w,60,6,lgrad(c,P.bot-60,P.bot,[[0,'#e2453a'],[1,'#8a1a14']]),4);c.save();c.beginPath();c.rect(P.x-P.w/2+4,P.bot-16,P.w-8,12);c.clip();c.fillStyle='#ffd23f';c.fillRect(P.x-P.w/2,P.bot-16,P.w,12);c.fillStyle=INK;for(let x=P.x-P.w/2-10;x<P.x+P.w/2;x+=18){c.beginPath();c.moveTo(x,P.bot-4);c.lineTo(x+9,P.bot-4);c.lineTo(x+17,P.bot-16);c.lineTo(x+8,P.bot-16);c.fill();}c.restore();
  [-1,1].forEach(sd=>circ(c,P.x+sd*(P.w/2+12),P.bot-40,9,wr&&Math.floor(t*8)%2?'#ff3b30':'#5a1010',3));
 }};

function hammerHit(A,B,px,py){G.lastAct=G.time;const fx=Math.cos(A.a)*A.f,fy=Math.sin(A.a)*A.f;const k=620*B.invM;damage(B,.4*W2mul(A)*W2top(B),px,py,'dent');
 B.vx+=fx*k*0.8;B.vy+=fy*k*0.8+k*0.55;B.w+=A.f*4*B.invI*B.I/2500;G.shake=Math.max(G.shake,16);G.hitStop=0.07;
 burst(px,py,18,'#fff3b0',420,6,0.45);burst(px,py,8,'#ffb347',300,5,0.4);SFX.bang();}
function sawHit(A,B,nx,ny,px,py){A.sawCutT=G.time;const k=115*B.invM;damage(B,.07*W2mul(A),px,py,'cut');B.vx+=nx*k*.6;B.vy+=ny*k-45;B.w+=rnd(-1.5,1.5);G.shake=Math.max(G.shake,5);
 burst(px,py,7,'#ffe28a',420,3,0.3);tone(1600,0.05,'square',0.04);}
// поворот машины вокруг заднего (side=-1) или переднего (side=1) колеса — чтобы нос реально отрывался от земли
function pivotRot(car,dw,side){const ws=car.circles.filter(q=>q.t==='wheel');if(!ws.length){car.w+=dw;return;}
 let q=ws[0];ws.forEach(o=>{if(o.lx*car.f*side>q.lx*car.f*side)q=o;});const cs=Math.cos(car.a),sn=Math.sin(car.a);
 const px=car.x+q.lx*cs-(q.ly+q.r)*sn,py=car.y+q.lx*sn+(q.ly+q.r)*cs,rx=car.x-px,ry=car.y-py;car.w+=dw;car.vx+=-dw*ry;car.vy+=dw*rx;}
function hpF(car){return 1-0.38*Math.min(1,car.dmg*0.8+car.burn*0.45);}
function toDef(car,px,py){const c=Math.cos(car.a),s=Math.sin(car.a),X=px-car.x,Y=py-car.y,lx=X*c+Y*s,ly=-X*s+Y*c;return[(lx+car.cx)*car.f,ly+car.cy];}
/* жизнь машины 1…0: удары и огонь вместе. Кончилась — машина взрывается и водитель вылетает */
const LIFE=FH_LIFE=2.4;function lifeOf(car){return clamp(1-(car.dmg+0.8*car.burn)/LIFE,0,1);}
function damage(car,amt,px,py,kind){if(!G||car.dead||car.sf>0||G.state!=='play'||!car.d.sprite)return;G.lastAct=G.time;const before=car.dmg,L0=lifeOf(car);car.dmg+=amt*(car.armor>0?0.7:1)*(car.res||1)/Math.sqrt(car.d.mass);
 const [dx,dy]=toDef(car,px,py);const sp=car.d.spr,K=(sp.w||256)/256,u=clamp(dx/sp.sc+sp.ox,10*K,(sp.w||256)-10*K)/K,v=clamp(dy/sp.sc+sp.oy,8*K,(sp.h||128)-8*K)/K;
 if(kind==='dent'){car.dents.push({u,v,r:clamp(10+amt*45,10,30)});if(car.dents.length>14)car.dents.shift();burst(px,py,5,'#9aa0ae',300,3,0.5);}
 else if(kind==='cut'&&Math.random()<0.5){car.cuts.push({u,v,a:rnd(-0.6,0.6),l:rnd(10,22)});if(car.cuts.length>24)car.cuts.shift();}
 car.dVer++;
 if(before<1.2&&car.dmg>=1.2)loseWheel(car,px,py);
 if(before<2.0&&car.dmg>=2.0)loseWheel(car,px,py);
 if(L0>0&&lifeOf(car)<=0&&carBoom)carBoom(car);}
function burnCar(car,amt){if(!G||car.dead||car.sf>0||G.state!=='play'||!car.d.sprite)return;const b0=car.burn,L0=lifeOf(car);car.burn=Math.min(1.4,car.burn+amt/Math.sqrt(car.d.mass));
 if(Math.floor(car.burn*12)!==Math.floor(b0*12))car.dVer++;if(b0<1.0&&car.burn>=1.0)loseWheel(car,car.x,car.y);if(L0>0&&lifeOf(car)<=0&&carBoom)carBoom(car);}
function loseWheel(car,px,py){const left=car.circles.filter(q=>q.t==='wheel');if(left.length<2)return;
 const cs=Math.cos(car.a),sn=Math.sin(car.a);let best=left[0],bd=1e9;left.forEach(q=>{const wx=car.x+q.lx*cs-q.ly*sn,wy=car.y+q.lx*sn+q.ly*cs,d=Math.hypot(wx-px,wy-py);if(d<bd){bd=d;best=q;}});
 car.circles=car.circles.filter(q=>q!==best);car.lostW[best.wi]=true;
 const wx=car.x+best.lx*cs-best.ly*sn,wy=car.y+best.lx*sn+best.ly*cs;
 G.loose.push({x:wx,y:wy,vx:car.vx+rnd(-260,260),vy:car.vy-rnd(350,600),a:car.wheelRot,w:rnd(-18,18),r:best.r,img:'wheel_'+car.d.sprite,burnt:car.burn>0.6,life:7});
 burst(wx,wy,16,'#ffb347',380,6,0.5);burst(wx,wy,10,'#3a3a3a',260,7,0.7);G.shake=Math.max(G.shake,10);SFX.boom();
 G.texts.push({x:wx,y:wy-60,s:'КОЛЕСО ОТЛЕТЕЛО!',col:'#ff8a3d',life:1.2});}
function hit(car){if(G.state!=='play'||car.dead)return;if(MODEhit&&MODEhit(car))return;if(car.weapon==='shield'||car.inv>0)return;
 if(car.armor>0){car.armor--;car.inv=0.8;const [hx,hy]=defToWorld(car,car.d.head[0],car.d.head[1]);burst(hx,hy,24,'#dfe3ea',460,6,0.6);
  const im=IMG['acc_'+car.acc];if(im){[-1,1].forEach(sd=>G.shards.push({ik:'acc_'+car.acc,side:sd,x:hx,y:hy,vx:car.vx*0.4+sd*rnd(160,260),vy:rnd(-520,-380),a:car.a,w:sd*rnd(6,11),r:car.d.head[2]||13,life:1.6}));}
  car.acc='none';G.texts.push({x:hx,y:hy-60,s:'ШЛЕМ СЛОМАН!',col:'#ffd23f',life:1.1});G.shake=Math.max(G.shake,12);SFX.glass();SFX.hit(0.7);return;}
 car.pending=true;}

/* ---------- ОРУЖИЕ ---------- */
function giveWeapon(car,type){
 dropWeapon(car);car.weapon=type;car.wT=WEAPONS[type].time;car.fireT=0.2;
 if(type==='saw'){const d=car.d,[fx,sy]=frontOf(d),W0=WART.saw,A0=FHW&&d.sprite?(a=>({ax:a[0],ay:a[1]}))(FHW.muzDef(car,'#saw',W0.anchor[0],W0.anchor[1])):d.mount?{ax:d.mount[0]-6,ay:d.mount[1]+4}:{ax:fx-10,ay:sy-8};
  car.sawDefA=A0;car.sawDef=[A0.ax+(W0.disc[0]-W0.anchor[0])*W0.s,A0.ay];car.circles.push({lx:car.f*car.sawDef[0]-car.cx,ly:car.sawDef[1]-car.cy,r:W0.R*W0.s*0.92,t:'saw',tmp:true});}
 SFX.pick();
}
function dropWeapon(car){car.circles=car.circles.filter(c=>!c.tmp);car.weapon=null;}
function fire(car){
 const [hx,hy]=car.d.head;const wp=car.wp?car.wp.hood:[hx+40,hy];const [px,py]=FHW&&car.d.sprite?FHW.muz(car,car.gadget==='cannon'?'cannon':'#cannon'):defToWorld(car,wp[0]+34,wp[1]-14);
 const [dx,dy]=FHW&&car.d.sprite?FHW.aim(car,car.gadget==='cannon'?'cannon':'#cannon'):[Math.cos(car.a)*car.f,Math.sin(car.a)*car.f];
 G.proj.push({x:px,y:py,vx:dx*1150+car.vx*0.4,vy:dy*1150+car.vy*0.4-80,r:10,owner:car.idx,life:2.4});
 car.vx-=dx*40*car.invM;car.vy-=dy*40*car.invM;
 burst(px,py,6,'#ffb347',200,5,0.25,0);SFX.cannon();
}

/* упёрлась и буксует (кнопка нажата, а машина стоит): плавно добавляем сцепление, бампер скользит вверх; через 2 с — маленький подскок. Соперника так не продавить */
/* зацепилась за соперника, встала на бок или на нос, колёса не достают до земли: тяги нет, а игрок жмёт. Через четверть секунды кузов сам начинает сползать туда, куда жмут */
function unhook(car,inp,dt){const foe=G.cars[1-car.idx],na=normA(car.a),away=!foe||Math.sign(foe.x-car.x)!==inp,v=Math.hypot(car.vx,car.vy);
 const on=inp&&G.state==='play'&&!car.sink&&!(car.frozenT>0)&&!(car.upT>0)&&(car.touch>0||car.ctc>0)&&((car.ctc>0&&away&&car.grounded<3)||(Math.abs(na)>1.05&&car.grounded<2))&&v<170;
 car.uhT=clamp((car.uhT||0)+(on?dt:-dt*2.5),0,.7);if(!(car.uhT>.22)||!inp)return;const k=Math.min(1,(car.uhT-.22)/.2);
 if(car.vx*inp<230)car.vx+=inp*1900*k*dt;if(car.vy>-90)car.vy-=(G.A.g*FEEL.g*.55+350)*k*dt;const w=clamp(-na*2.6,-2.8,2.8);car.w+=(w-car.w)*Math.min(1,dt*5)*k;}
function stallStep(car,inp,dt){unhook(car,inp,dt);if(car.ctc>0)car.ctc-=dt;
 const on=inp&&G.state==='play'&&G.gm!=='ball'&&!car.sink&&!(car.frozenT>0)&&!(car.ctc>0);
 if(!on||inp!==car.stI||car.stX===undefined||Math.hypot(car.x-car.stX,car.y-car.stY)>25){car.stX=car.x;car.stY=car.y;car.stT=0;car.stI=inp;}
 else if(car.touch>0)car.stT+=dt;
 car.stA=on?clamp((car.stA||0)+(car.stT>0.5?1.25:-1.5)*dt,0,1):0;
 if(car.stT>2&&Math.abs(normA(car.a))<1.75){car.stT=0;car.vy=Math.min(car.vy,-330);car.vx+=inp*150;car.w-=normA(car.a)*2.5;}}
function step(dt){
 const g=G.A.g*(G.gmul||1)*FEEL.g,active=G.state==='play'||G.state==='ko';
 if(G.state==='play'){G.time+=dt;G.mtime-=dt;}
 if(G.state==='play'&&!G.sdOn&&!G.noSD&&(G.time>SD_TIME||G.time-(G.lastAct||0)>SD_IDLE)){G.sdOn=true;G.sdT=0;SFX.ko();G.ceil=Math.min(...G.cars.map(c=>c.y))-1100;G.shake=Math.max(G.shake,12);}
 if(G.sdOn&&G.A.lavaSD){G.lavaY=Math.max(700,(G.lavaY||1100)-(30+G.sdT*14)*dt);}
 if(G.sdOn){G.sdT+=dt;const sp=G.sdT<1.6?0:(140+G.sdT*110);G.ceil=Math.min(900,G.ceil+sp*dt);if(G.state==='play'){G.shake=Math.max(G.shake,G.sdT<1.6?6:2.5);if(Math.random()<dt*30){const WW=G.A.w||1600;G.parts.push({x:rnd(40,WW-40),y:G.ceil+4,vx:rnd(-20,20),vy:rnd(40,160),life:0.9,max:0.9,col:Math.random()<0.5?'#8a8f9c':'#ffd23f',size:rnd(3,6),grav:600});}if(G.sdT>=1.6&&!G.sdClank){G.sdClank=1;SFX.hammer();SFX.boom();}}}
 for(const car of G.cars){
  const inp=active&&!car.dead?car.inp:0;car.inp=inp;
  {const spd=Math.hypot(car.vx,car.vy); // разгон по стене → лёгкий «полёт» на платформы
   if(car.grounded>0&&car.gny>-0.55&&spd>380&&car.vy<-120)car.wallT=0.22;else if(car.wallT>0)car.wallT-=dt;
   if(!G.A.cap&&car.prevG>0&&car.grounded===0&&car.wallT>0&&car.vy<-250&&!car.dead){/* на закруглённых картах стена сама переходит в потолок — траекторию за игрока не меняем */car.vy=Math.max(car.vy*1.1,-1900);const WWc=(G.A.w||1600)/2,ge=g*0.76;let tvx=car.vx*0.2+Math.sign(WWc-car.x)*140,bd=1e9;
    for(const P of (G.A.plats||[])){const py=P[2]-40,D=car.vy*car.vy-2*ge*(car.y-py);if(D<=0||car.y<py)continue;const t=(-car.vy+Math.sqrt(D))/ge,px=(P[0]+P[1])/2,dx=Math.abs(px-car.x);const need=(px-car.x)/t;if(dx<bd&&dx<800&&Math.abs(need)<400&&Math.sign(px-car.x)===Math.sign(WWc-car.x)){bd=dx;tvx=need;}}
    car.vx=tvx;car.floatT=1.0;car.wallT=0;if(G.state==='play')SFX.whoosh();}
   car.prevG=car.grounded;if(car.floatT>0){car.floatT-=dt;if(car.grounded>0)car.floatT=0;}}
  stallStep(car,inp,dt);
  car.vy+=g*dt*(car.gadget==='wings'&&car.grounded===0?0.55:1)*(car.floatT>0?0.7:car.grounded===0?0.93:1);
  /* БАЛАНС НА ЗЕМЛЕ, как в Drive Ahead (снято с видео 27.12): крутящий момент колёс качает кузов. ▶ поднимает правый край... то есть нос вперёд-вверх, ◀ — в другую сторону; чем дольше держишь, тем выше встаёт. Отпустил — плавно опускается */
  if(car.grounded>0&&car.gny<-0.5&&inp&&active&&!car.dead){car.bhT=inp===car.bhI?Math.min(2,(car.bhT||0)+dt):0;car.bhI=inp;
   const sl=Math.atan2(car.gnx,-car.gny),p=-normA(car.a-sl)*inp,fwd=inp*car.f>0,tg=fwd?0.30+0.34*clamp((car.bhT-0.45)/1.1,0,1):(0.24+0.18*clamp((car.bhT-0.4)/1,0,1))*clamp((car.vx*inp-40)/230,0,1);
   if(p<tg+0.5&&p>-0.9){const wt=-inp*clamp(3.4*(tg-p),-1.6,FEEL.bw);if(p<tg)pivotRot(car,(wt-car.w)*Math.min(1,dt*15),-inp*car.f);else car.w+=(wt-car.w)*Math.min(1,dt*8);}}
  else if(!inp)car.bhT=0;
  const freeRot=car.grounded===0; // только в воздухе: на стене вращение мешало сцеплению
  car.airT=freeRot?(car.airT||0)+dt:0;
  // стрелки в воздухе — баланс, как в Drive Ahead: коротко нажал — чуть выровнялся, держишь — сальто; отпустил — вращение быстро гаснет.
  // машину поднял соперник (колёса в воздухе, но касаемся его) — балансируем сразу, без ожидания
  // ВАЖНО: крутит только НОВОЕ нажатие, сделанное уже в воздухе. Газ, зажатый ещё на земле, машину не вертит — пока игрок не отпустит и не нажмёт снова
  {const up=freeRot||Math.abs(normA(car.a))-Math.acos(clamp(-car.gny,-1,1))>0.4; // в воздухе или нос/корма задраны над землёй (поднял соперник, стоит на двух колёсах)
   if(!up||!inp)car.tiA=0;else if(inp!==car.inP)car.tiA=1;}
  /* газ зажат ещё с земли: первые треть секунды летим как летели, потом машину плавно начинает крутить. Нажал заново в воздухе — слушается сразу */
  const til=!inp?0:car.tiA?inp:freeRot&&(car.airT>0.32||(car.airT>0.06&&Math.abs(normA(car.a))>2))?inp:0;
  if(til){if(inp!==car.inP)car.inT=0;car.inT=(car.inT||0)+dt;car.tiltT=0.35;}else{car.inT=0;if(car.tiltT>0)car.tiltT-=dt;}
  // оторвалась от земли сама (кочка, трамплин, толчок колёсами) — не уносим с собой вращение от газа
  if(freeRot&&car.airT>=0.05&&car.airT-dt<0.05&&!(car.touch>0)&&!til&&!(car.upT>0))car.w=clamp(car.w,-1.2,1.2);
  if(car.upT>0){car.upT-=dt;const na=normA(car.a);if(car.upT<=0&&freeRot&&inp===car.upI&&car.airT<1.4)car.upT=0.05;/* держит ту же стрелку — ровно до земли */if((!freeRot&&Math.abs(na)<1.2)||(inp&&inp!==car.upI))car.upT=0;car.w+=((Math.abs(na)>2?car.upD*5.2:clamp(-na*5,-5.2,5.2))-car.w)*Math.min(1,dt*10);} // встаём с крыши сами, куда бы игрок ни жал
  else if(freeRot){const k0=car.touch>0?1:clamp((car.airT-0.05)/0.12,0,1); // мелкая кочка — не полёт
   const boost=(car.pKind==='antigrav'?1.4:1)*(car.gadget==='wings'?1.3:1)*(car.perk==='spin'?1.35:1);
   if(til){const wmax=(FEEL.aw+FEEL.aw2*clamp((car.inT-0.15)/0.6,0,1))*boost,wt=-til*wmax; // ▶ крутит нос вверх, ◀ вниз: ~130° в секунду, держишь — до ~200°
    if(car.w*wt<0||Math.abs(car.w)<wmax)car.w+=(wt-car.w)*Math.min(1,dt*(car.tiA?11:4))*k0;}
   else car.w*=Math.exp(-(car.tiltT>0?8:Math.abs(car.w)>1.6?9:3.2)*dt)/* толчок, удар, стена — сама не раскручивается */;}
  if(car.weapon){
   car.wT-=dt;
   if(car.weapon==='rocket'){car.vx+=Math.cos(car.a)*car.f*1700*dt;car.vy+=Math.sin(car.a)*car.f*1700*dt;car.flame+=dt;
    if(car.flame>0.02){car.flame=0;const rear=Math.min(...car.d.body.map(b=>b[0]-b[2]));const [fx,fy]=FHW&&car.d.sprite?FHW.muz(car,car.gadget==='booster'?'booster':'#rocket'):defToWorld(car,rear-14,2);
     G.parts.push({x:fx,y:fy,vx:-Math.cos(car.a)*car.f*rnd(200,400)+rnd(-40,40),vy:-Math.sin(car.a)*car.f*rnd(200,400)+rnd(-40,40),life:0.35,max:0.35,col:Math.random()<0.5?'#ffd23f':'#ff6a2b',size:rnd(6,11),grav:-200});}}
   if(car.weapon==='cannon'&&active&&!car.dead){car.fireT-=dt;if(car.fireT<=0){car.fireT=0.5;fire(car);}}
   if(car.wT<=0)dropWeapon(car);
  }
  if(car.inv>0)car.inv-=dt;
  rocketStep(car,dt);if(car.cd>0)car.cd-=dt;if(car.hopCd>0)car.hopCd-=dt;
  if(active&&!car.dead){
   const pitch=-normA(car.a)*car.f; // >0 — нос поднят
   // лежим на крыше/боку — нажми любую стрелку: машина мягко перевалится и встанет на колёса. Только по нажатию, сама не прыгает
   if(((inp&&inp!==car.inP)||car.flipEdge)&&car.touch>0&&(car.grounded===0||Math.abs(normA(car.a))>2.2)&&Math.abs(normA(car.a))>1.45&&Math.hypot(car.vx,car.vy)<260&&!(car.hopCd>0)&&G.state==='play'){const ang=normA(car.a);car.vy=Math.min(car.vy,-300);car.upD=-Math.sign(ang)||1;car.hopCd=0.9;car.inT=0;car.upT=1.1;car.upI=inp;
    const [bx,by]=defToWorld(car,0,-10);burst(bx,by,8,'#d9c9a8',200,5,0.35);}
   // НИТРО
   if(car.boost&&car.nitro>0.03&&G.state==='play'){car.nitro=Math.max(0,car.nitro-dt/(1.7*car.d.nitro**0.5));car.nq=Math.min(1,(car.nq||0)+dt*3.5);/* тяга нарастает плавно, без пинка */const T=(0.4+0.6*car.nq)*1900*FEEL.n*Math.min(1.35,car.d.nitro)*(car.pKind==='nitro'?1.5:1)*clamp((1020-(car.vx*Math.cos(car.a)+car.vy*Math.sin(car.a))*car.f)/380,0,1); /* на большой скорости нитро уже не разгоняет */
    car.vx+=Math.cos(car.a)*car.f*T*dt;car.vy+=Math.sin(car.a)*car.f*T*dt;car.nOn=true;car.flame+=dt;
    if(car.flame>0.016){car.flame=0;const rear=Math.min(...car.d.body.map(b=>b[0]-b[2]));const [fx,fy]=defToWorld(car,rear-6,0);
     G.parts.push({x:fx,y:fy,vx:-Math.cos(car.a)*car.f*rnd(250,480)+rnd(-40,40),vy:-Math.sin(car.a)*car.f*rnd(250,480)+rnd(-40,40),life:0.3,max:0.3,col:pickR(['#7fe3ff','#ffffff','#ffd23f','#ff6a2b']),size:rnd(5,10),grav:-150});}
    if(Math.random()<0.08)noise(0.12,0.08,2400);}
   else{car.nOn=false;if(car.nq>0)car.nq=Math.max(0,car.nq-dt*5);if(!car.boost)car.nitro=Math.min(1,car.nitro+dt*(car.nitroU||1)/5.5);}
   // дым и огонь от повреждений
   if(car.dmg>0.55&&Math.random()<(car.dmg-0.4)*0.5){const [sx,sy]=defToWorld(car,rnd(-40,40),-20);G.parts.push({x:sx,y:sy,vx:rnd(-20,20),vy:rnd(-90,-40),life:0.9,max:0.9,col:pickR(['#555','#6e6e6e','#3d3d3d']),size:rnd(7,13),grav:-40});}
   if(car.burn>0.45&&Math.random()<car.burn*0.45){const [sx,sy]=defToWorld(car,rnd(-50,50),rnd(-25,5));G.parts.push({x:sx,y:sy,vx:rnd(-20,20),vy:rnd(-140,-60),life:0.4,max:0.4,col:pickR(['#ff6a2b','#ffd23f','#ff3b30']),size:rnd(5,10),grav:-200});}
  }
  car.inP=inp;car.flipEdge=0;
  if(active&&!car.dead){perkStep(car,dt);turretStep(car,dt);}
  sinkStep(car,dt);
  if(car.gadget&&active&&!car.dead&&G.state==='play'){
   const foe=G.cars[1-car.idx],g0=car.gadget,dxf=foe.x-car.x,dist=Math.hypot(dxf,foe.y-car.y),facing=Math.sign(dxf)===Math.sign(Math.cos(car.a)*car.f);
   if(car.bot&&ACTIVE[g0]&&car.cd<=0&&!foe.dead&&Math.random()<0.03){
    if((g0==='hammer'&&dist<250)||(g0==='saw'&&dist<240)||((g0==='cannon'||g0==='laser')&&facing&&dist<900)||(g0==='rocketl'&&dist<1000)||(g0==='mines'&&dist<520)||(W2bot&&W2bot(car,foe,g0,dist,facing)))useGadget(car);}
   if(g0==='flame'){const fx=Math.cos(car.a)*car.f,fy=Math.sin(car.a)*car.f;const [nx,ny]=defToWorld(car,car.gDef[0]+14,car.gDef[1]-2);const dx=foe.x-nx,dy=foe.y-ny,d=Math.hypot(dx,dy),al=dx*fx+dy*fy;
    car.flOn=!foe.dead&&d<300&&al>d*0.55;if(car.flOn){foe.vx+=fx*700*dt;foe.vy+=fy*700*dt-200*dt;burnCar(foe,0.3*dt);foe.flD=(foe.flD||0)+dt;if(foe.flD>=.1){foe.flD=0;damage(foe,.035*W2mul(car),foe.x,foe.y,'burn');}}
    if(Math.random()<(car.flOn?0.8:0.12))G.parts.push({x:nx,y:ny,vx:fx*rnd(car.flOn?450:120,car.flOn?750:220)+rnd(-60,60),vy:fy*rnd(car.flOn?450:120,car.flOn?750:220)+rnd(-60,60),life:0.32,max:0.32,col:pickR(['#ffd23f','#ff6a2b','#ff3b30']),size:rnd(6,13),grav:-300});}
  }
  if(car.lzC>0){car.lzC-=dt;if(car.lzC<=0){car.lzC=0;if(!car.dead)fireLaser(car);}}
  if(car.lzB>0)car.lzB-=dt;
  if(car.gadget==='hammer'){let T=car.ham;if(T>0){T+=dt;car.ham=T;}const UP=-0.6,DN=1.35;let th=0;
   if(T>0&&T<0.22)th=UP*Math.sin((T/0.22)*Math.PI/2);else if(T>=0.22&&T<0.34)th=UP+(DN-UP)*Math.pow((T-0.22)/0.12,2);else if(T>=0.34&&T<0.46)th=DN;else if(T>=0.46&&T<0.95)th=DN*(1-(T-0.46)/0.49);else if(T>=0.95)car.ham=0;
   car.hamSwing=T>=0.22&&T<0.46;car.hamTh=th;setHammer(car);}
  if(car.gadget==='saw'){if(car.sawOn>0)car.sawOn-=dt;if(car.sawTick>0)car.sawTick-=dt;const on=car.sawOn>0;
   car.sawSpin+=((on?34:2.5)-car.sawSpin)*Math.min(1,dt*(on?5:1.5));car.sawRot+=car.sawSpin*dt;car.sawExt+=((on?16:0)-car.sawExt)*Math.min(1,dt*10);setSaw(car);
   if(on&&Math.random()<0.15){const [wx,wy]=defToWorld(car,car.sawCen[0],car.sawCen[1]+24);G.parts.push({x:wx,y:wy,vx:rnd(-80,80),vy:rnd(-160,-40),life:0.25,max:0.25,col:'#ffe28a',size:2.5,grav:600});}}
  if(car.springT>0)car.springT-=dt;
  if(car.boostT>0){car.boostT-=dt;car.vx+=Math.cos(car.a)*car.f*1500*dt;car.vy+=Math.sin(car.a)*car.f*1500*dt;car.flame+=dt;
   if(car.flame>0.02){car.flame=0;const rear=Math.min(...car.d.body.map(b=>b[0]-b[2]));const [fx,fy]=FHW&&car.d.sprite&&car.gadget==='booster'?FHW.muz(car,'booster'):defToWorld(car,rear-14,2);
    G.parts.push({x:fx,y:fy,vx:-Math.cos(car.a)*car.f*rnd(200,400)+rnd(-40,40),vy:-Math.sin(car.a)*car.f*rnd(200,400)+rnd(-40,40),life:0.35,max:0.35,col:Math.random()<0.5?'#ffd23f':'#ff6a2b',size:rnd(6,11),grav:-200});}}
  car.w=clamp(car.w*(1-0.35*dt),-16,16);car.vx*=(1-0.03*dt);car.vy*=(1-0.03*dt);
  car.x+=car.vx*dt;car.y+=car.vy*dt;car.a=normA(car.a+car.w*dt);
  car.wheelRot+=(car.vx*Math.cos(car.a)+car.vy*Math.sin(car.a))/car.d.wheelR*dt;
  if(car.su){for(let i=0;i<car.su.length;i++){car.sv[i]+=(-900*car.su[i]-26*car.sv[i])*dt;car.su[i]=clamp(car.su[i]+car.sv[i]*dt,-5,9);}}
 }
 hzStep(dt);ambStep(dt);if(W2step)W2step(dt);if(MODEstep)MODEstep(dt);
 for(const car of G.cars){const x0=car.x,y0=car.y;worldCollide(car);kinCollide(car);const dx=car.x-x0,dy=car.y-y0,d=Math.hypot(dx,dy);if(d>14){car.x=x0+dx*14/d;car.y=y0+dy*14/d;}} // пила появилась в земле — выталкиваем плавно, а не рывком на 50 px
 for(const car of G.cars){if(car.touch===0)car.airRot=(car.airRot||0)+car.w*dt;else{const n=Math.floor(Math.abs(car.airRot||0)/5.6);
  if(n>0&&!car.dead&&!car.bot&&!G.demo&&G.state==='play'){const cc=n;if(!(G.net&&car.idx===1)){stat('flips',n);earn(cc);}G.texts.push({x:car.x,y:car.y-100,s:'САЛЬТО'+(n>1?' x'+n:'')+'! +'+cc+'🪙',col:'#ffd23f',life:1.3});SFX.pick();}
  car.airRot=0;}}
 carCar(G.cars[0],G.cars[1]);
 // снаряды
 for(let i=G.proj.length-1;i>=0;i--){
  const p=G.proj[i];let gone=false;const tgt=G.cars[1-p.owner];
  if(p.kind==='rocket'){
   /* самонаведение: цель не теряем никогда. Поворот с каждой долей секунды круче, на развороте ракета притормаживает — выходит красивая дуга, а не круги вокруг машины */
   p.t=(p.t||0)+dt;const sp=Math.hypot(p.vx,p.vy)||1;let ang=Math.atan2(p.vy,p.vx),slow=1;
   if(!tgt.dead&&!(tgt.out>0)&&!p.fr&&p.t>.1){const [tx,ty,by]=rocketAim(p,tgt),L=Math.hypot(tx-p.x,ty-p.y),q=Math.min(.35,L/900);
     const W=L>90?rocketWay(p,tx,ty)||ownWay(p,tx,ty):null;let da=normA((W?Math.atan2(W[1]-p.y,W[0]-p.x):Math.atan2(ty+tgt.vy*q*.6-p.y,tx+tgt.vx*q*.6-p.x))-ang);
     if(Math.abs(da)>1.4){if(!p.sd)p.sd=Math.sin(ang+1.57)<Math.sin(ang-1.57)?1:-1;if(da*p.sd<0)da+=6.2832*p.sd;}else p.sd=0; // разворот назад — через верх и в одну сторону, не мечется
     slow=.62+.38*Math.max(0,Math.cos(da));
     if(L>150){const ax=p.x+Math.cos(ang)*70,ay=p.y+Math.sin(ang)*70;let m=46,N=null;for(const s2 of segsNear(ax-50,ax+50)){const [qx,qy]=closest(ax,ay,s2),d=(ax-qx)*s2.nx+(ay-qy)*s2.ny,r=Math.hypot(ax-qx,ay-qy);if(r<60&&d<m){m=d;N=s2;}} // впереди земля или стена — огибает
      if(N){const u=normA(Math.atan2(N.ny,N.nx)-ang);da=Math.abs(u)>.5?Math.sign(u)*Math.max(.5,Math.abs(da)):da;}}
     const near=W&&W.length>2&&Math.hypot(W[0]-p.x,W[1]-p.y)<230,w=(near?9:Math.min(8.5,3.2+p.t*4))*dt;if(near)slow=Math.min(slow,.72);ang+=clamp(da,-w,w);if(by&&L<46)p.fr=1;}
   const want=(p.b?600:660)*slow,ns=sp<want?Math.min(want,sp+900*dt):Math.max(want,sp-1300*dt);p.vx=Math.cos(ang)*ns;p.vy=Math.sin(ang)*ns;
  }else if(p.kind==='bullet')p.vy+=120*dt;else p.vy+=(p.kind==='bomb'?1100:450)*dt;
  if(p.kind!=='rocket')p.t=(p.t||0)+dt;
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
  if(p.kind!=='bullet'&&(!p.cl||(p.x-G.cars[p.owner].x)**2+(p.y-G.cars[p.owner].y)**2<62500)){const q=ownHit(p);if(q){const me=G.cars[p.owner];gone=true;if(q.t==='head')W2hh(me);if(!G.pred)G.texts.push({x:me.x,y:me.y-100,s:'В СЕБЯ!',col:'#ff8a3d',life:1});
   if(p.kind==='rocket')rocketBoom(p,me);else if(p.kind==='bomb')explode(p.x,p.y,p.owner,560,me);else{damage(me,.16,p.x,p.y,'dent');me.vx+=p.vx*.2*me.invM;me.vy+=p.vy*.2*me.invM;burst(p.x,p.y,14,'#ffb347',380,7,.45);SFX.boom();}}}
  if(!gone&&p.life<=0){gone=true;if(p.kind==='rocket')rocketBoom(p);else if(p.kind==='bomb')explode(p.x,p.y,p.owner,560);}
  if(!gone)for(const s2 of G.arena.segs){const [qx,qy]=closest(p.x,p.y,s2);const dx=p.x-qx,dy=p.y-qy,d=Math.hypot(dx,dy);if(d<p.r){
   if(p.kind==='rocket'){rocketBoom(p);gone=true;break;}
   if(p.kind==='bullet'){burst(p.x,p.y,3,'#ffe28a',200,3,0.2);gone=true;break;}
   const nx=d>1e-4?dx/d:s2.nx,ny=d>1e-4?dy/d:s2.ny;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.5*vn*nx;p.vy-=1.5*vn*ny;p.life-=0.5;}p.x=qx+nx*p.r;p.y=qy+ny*p.r;}}
  if(!gone&&!tgt.dead){const cs=Math.cos(tgt.a),sn=Math.sin(tgt.a);
   for(const c of tgt.circles){const wx=tgt.x+c.lx*cs-c.ly*sn,wy=tgt.y+c.lx*sn+c.ly*cs;
    if(Math.hypot(p.x-wx,p.y-wy)<c.r+p.r){
     if(p.kind==='rocket'&&W2guard(tgt,p.x,p.y)){gone=true;break;}
     if(c.t==='head'){if(p.kind==='bullet')W2head(tgt,.42);else if(p.kind!=='rocket'&&p.kind!=='bomb'&&Math.hypot(p.x-wx,p.y-wy)>c.r*.55+p.r)W2head(tgt,2.6);else W2hh(tgt);}if(G.gm==='ball'&&FH_ballHit)FH_ballHit(tgt,p.kind==='bullet'?1:3,p.x,p.y);
     if(p.kind==='rocket')rocketBoom(p);else if(p.kind==='bomb')explode(p.x,p.y,p.owner,650);
     else if(p.kind==='bullet'){const rx=p.x-tgt.x,ry=p.y-tgt.y,Jx=p.vx*0.05,Jy=p.vy*0.05;tgt.vx+=Jx*tgt.invM;tgt.vy+=Jy*tgt.invM;tgt.w+=tgt.invI*(rx*Jy-ry*Jx)*0.6;if(p.dm)damage(tgt,p.dm,p.x,p.y,'dent');else if(Math.random()<0.25)damage(tgt,0.03,p.x,p.y,'dent');burst(p.x,p.y,4,'#ffe28a',260,3,0.25);}
     else{damage(tgt,0.2*(p.mu||1),p.x,p.y,'dent');const Jx=p.vx*0.2,Jy=p.vy*0.2,rx=p.x-tgt.x,ry=p.y-tgt.y;tgt.vx+=Jx*tgt.invM;tgt.vy+=Jy*tgt.invM;tgt.w+=tgt.invI*(rx*Jy-ry*Jx);
      burst(p.x,p.y,14,'#ffb347',380,7,0.45);G.shake=Math.max(G.shake,8);SFX.boom();}
     gone=true;break;}}}
  if(gone)G.proj.splice(i,1);
 }
 // мины
 for(let i=G.mines.length-1;i>=0;i--){const m=G.mines[i];m.life-=dt;m.arm-=dt;
  if(!m.landed){m.vy+=g*dt;m.y+=m.vy*dt;for(const s2 of G.arena.segs){const [qx,qy]=closest(m.x,m.y,s2);const dd=Math.hypot(m.x-qx,m.y-qy);if(dd<10){m.landed=true;const ux=dd>1e-4?(m.x-qx)/dd:s2.nx,uy=dd>1e-4?(m.y-qy)/dd:s2.ny;m.x=qx+ux*10;m.y=qy+uy*10;m.vy=0;break;}}}
  let boom=m.life<=0;
  if(m.fuse!=null){m.fuse-=dt;if(m.fuse<=0)boom=true;else if(Math.floor(m.fuse*12)%2===0&&!m.bp){m.bp=1;tone(1800,0.05,'square',0.05,1800);}else if(Math.floor(m.fuse*12)%2)m.bp=0;}
  if(m.arm<=0&&!boom&&m.fuse==null){const tgt=G.cars[1-m.owner];if(!tgt.dead){const cs=Math.cos(tgt.a),sn=Math.sin(tgt.a);for(const c of tgt.circles){const wx=tgt.x+c.lx*cs-c.ly*sn,wy=tgt.y+c.lx*sn+c.ly*cs;if(Math.hypot(wx-m.x,wy-m.y)<c.r+14){m.fuse=1.1;m.life=Math.max(m.life,2);G.texts.push({x:m.x,y:m.y-50,s:'ПИК-ПИК!',col:'#ff4b4b',life:0.8});break;}}}}
  if(boom){explode(m.x,m.y,m.owner,m.fuse!=null||m.life>0?760:0,null,m.mu);if(m.fuse!=null){const tgt=G.cars[1-m.owner];if(Math.hypot(tgt.x-m.x,tgt.y-m.y)<170)damage(tgt,0.18*(m.mu||1),m.x,m.y,'dent');}G.mines.splice(i,1);}
 }
 // бонусы-иконки
 for(let i=G.crates.length-1;i>=0;i--){
  const k=G.crates[i];k.life-=dt;k.ph+=dt;k.born+=dt;
  let taken=false;
  for(const car of G.cars){if(car.dead||taken)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);
   for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(Math.hypot(k.x-wx,k.y+Math.sin(k.ph*3)*8-wy)<c.r+k.r){giveWeapon(car,k.type);burst(k.x,k.y,22,'#ffd23f',380,6,0.6);burst(k.x,k.y,10,'#ffffff',260,5,0.5);taken=true;break;}}}
  if(taken||k.life<=0)G.crates.splice(i,1);
 }
 // отлетевшие головы
 (G.shards||[]).forEach(h=>{h.vy+=1400*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.a+=h.w*dt;h.life-=dt;});if(G.shards)G.shards=G.shards.filter(h=>h.life>0);
 for(const h of G.heads){h.vy+=g*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.a+=h.w*dt;
  for(const s of segsNear(h.x-h.r-4,h.x+h.r+4)){const [qx,qy]=closest(h.x,h.y,s);const dx=h.x-qx,dy=h.y-qy,d=Math.hypot(dx,dy);if(d<h.r&&d>1e-4){const nx=dx/d,ny=dy/d,vn=h.vx*nx+h.vy*ny;if(vn<0){h.vx-=1.55*vn*nx;h.vy-=1.55*vn*ny;h.vx*=0.9;h.w*=0.8;}h.x=qx+nx*h.r;h.y=qy+ny*h.r;}}}
 for(let i=G.rings.length-1;i>=0;i--){const r=G.rings[i];r.life-=dt;r.r+=900*dt;if(r.life<=0)G.rings.splice(i,1);}
 for(let i=G.loose.length-1;i>=0;i--){const h=G.loose[i];h.life-=dt;if(h.life<=0){G.loose.splice(i,1);continue;}h.vy+=g*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.a+=h.w*dt;
  for(const s of segsNear(h.x-h.r-4,h.x+h.r+4)){const [qx,qy]=closest(h.x,h.y,s);const dx=h.x-qx,dy=h.y-qy,d=Math.hypot(dx,dy);if(d<h.r&&d>1e-4){const nx=dx/d,ny=dy/d,vn=h.vx*nx+h.vy*ny;if(vn<0){h.vx-=1.45*vn*nx;h.vy-=1.45*vn*ny;h.vx*=0.97;h.w=h.vx/h.r;}h.x=qx+nx*h.r;h.y=qy+ny*h.r;}}}
 // итог раунда
 const dead=G.cars.filter(c=>c.pending);
 if(dead.length&&G.state==='play')ko(dead);
 G.cars.forEach(c=>c.pending=false);
}

function ko(dead){
 G.state='ko';G.koT=0;G.timeScale=0.28;G.shake=20;
 dead.forEach(c=>{c.dead=true;const hc=c.circles.find(q=>q.t==='head');if(hc){const cs=Math.cos(c.a),sn=Math.sin(c.a);const hx=c.x+hc.lx*cs-hc.ly*sn,hy=c.y+hc.lx*sn+hc.ly*cs;
  c.circles=c.circles.filter(q=>q.t!=='head');G.heads.push({x:hx,y:hy,vx:c.vx*0.5+rnd(-250,250),vy:-750,a:c.a,w:rnd(-14,14),r:hc.r,col:c.color,st:c.drv,acc:c.acc});
  burst(hx,hy,26,'#ffffff',520,7,0.8);burst(hx,hy,14,c.color,420,8,0.8);}});
 if(dead.length===2){G.banner={t:'НИЧЬЯ!',s:'оба получили по голове',col:'#ffffff'};}
 else{const wi=1-dead[0].idx;G.score[wi]++;const who=pname(wi);let sub=dead[0].spk?'НА ШИПЫ!':dead[0].cut?'РАСПИЛИЛО!':'ПО ГОЛОВЕ!';
  if(!G.demo&&!(G.mode==='bot'&&wi===1)&&!(G.net&&wi===1)){stat('kos',1);G.kos++;}
  if(!G.demo&&G.mode==='bot'&&wi===0){const c=[2,3,5][G.diff];earn(c);sub+='  +'+c+' 🪙';}
  G.banner={t:who+' +1',s:sub,col:PCOL[wi]};}
 G.hitStop=Math.max(G.hitStop||0,0.14); // короткая остановка в момент удара
 SFX.ko();
}

/* ---------- ЧАСТИЦЫ ---------- */
function burst(x,y,n,col,spd=300,size=5,life=0.6,grav=700){if(!G)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*spd;G.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-spd*0.25,life:life*(0.5+Math.random()*0.5),max:life,col,size:size*(0.6+Math.random()*0.8),grav});}}

/* ---------- ИГРОВОЙ ЦИКЛ ---------- */
let last=performance.now(),acc=0;
function flyers(){return [G.ball?[G.ball]:[],G.proj,G.dyn,G.heads,G.loose,G.shards||[],(G.hz&&G.hz.balls)||[]];} // мяч, снаряды, обломки: их тоже рисуем с G.alpha
/* нажатия, пришедшие по сети, — одинаково у хозяина и в предсказании на телефоне гостя */
function netIn(car,r){car.jw=!!r.j;car.inp=r.i||0;const a=!!r.a;if(a&&!car.actPrev)useGadget(car);car.actPrev=a;car.flip=r.f?1:0;car.boost=!!r.b;const pk=!!r.p;if(pk&&!car.pkPrev)usePerk(car);car.pkPrev=pk;const tq=!!r.q;if(tq&&!car.tqPrev)car.turReq=true;car.tqPrev=tq;}
function ctlTail(car,rdt){if(car.flip&&!car.flipPrev)car.flipEdge=1;car.flipPrev=car.flip?1:0;if(W2ctl)W2ctl(car,rdt);}
function update(rdt){
 for(const car of G.cars){
  if(car.bot){car.bot.t-=rdt;if(car.bot.t<=0){car.bot.t=DIFF[G.diff].react;car.bot.cur=botThink(car,G.cars[1-car.idx]);}car.inp=car.bot.cur;}
  else if(G.net&&(car.idx===1||G.net.srv)){netIn(car,netRin?netRin(car.idx):NET.rin||{});if(car.idx===1&&netPose)netPose(car);}
  else{const tq=pressed(car.idx+'T')||(car.idx===0&&keys.KeyQ);if(tq&&!car.tqPrev)car.turReq=true;car.tqPrev=tq;car.inp=playerInput(car.idx);const a=actionInput(car.idx);if(a&&!car.actPrev)useGadget(car);car.actPrev=a;car.flip=flipInput(car.idx)?1:0;car.boost=boostInput(car.idx);const pk=perkInput(car.idx);if(pk&&!car.pkPrev)usePerk(car);car.pkPrev=pk;}
  if(car.bot){const ang=normA(car.a),foe=G.cars[1-car.idx],fac=Math.sign(foe.x-car.x)===Math.sign(Math.cos(car.a)*car.f);
   if(car.bot.bT===undefined)car.bot.bT=0;car.bot.bT-=rdt;if(car.bot.bT<=0){car.bot.bT=rnd(0.3,0.9);car.boost=fac&&car.grounded>0&&Math.abs(ang)<0.5&&car.nitro>0.4&&Math.random()<[0.2,0.4,0.6][G.diff];
    const P=car.perk,dd=Math.hypot(foe.x-car.x,foe.y-car.y);if(P&&car.pcd<=0&&!foe.dead&&Math.random()<[0.15,0.3,0.5][G.diff]){
     if((['shock','flame','magnet'].includes(P)&&dd<350)||(['bite','dash','cannon'].includes(P)&&fac&&dd<600)||(P==='antigrav'&&car.grounded===0)||(['minigun','bomb','rocket'].includes(P)&&fac&&dd<700)||((P==='scoop'||P==='pinch')&&fac&&dd<230)||(P==='jump'&&dd<300)||(P==='shield'&&dd<250)||(P==='heavy'&&dd<200)||P==='nitrofill')usePerk(car);}}}
  ctlTail(car,rdt);
 }
 if(G.state==='count'){G.cT+=rdt*(G.tut&&G.round===1?0.55:1);const n=Math.floor(G.cT/0.7);if(n!==G.lastCnt&&n<3){G.lastCnt=n;SFX.count(false);}if(G.cT>=2.1){G.state='play';G.goT=0.8;SFX.count(true);}}
 if(G.goT>0)G.goT-=rdt;
 if(G.state==='ko'&&G.A.deco==='indoor'&&G.koT<1.4){for(const [x,dir] of [[57,1],[1543,-1]])for(let i=0;i<2;i++)G.parts.push({x:x+rnd(-6,6),y:490,vx:dir*rnd(40,160),vy:rnd(-750,-450),life:0.7,max:0.7,col:pickR(['#ffd23f','#ff6a2b','#fff3b0']),size:rnd(8,16),grav:500});}
 if(G.state==='ko'){G.koT+=rdt;if(G.koT>0.95)G.timeScale=Math.min(1,G.timeScale+rdt*2);
  if(G.koT>2.6){if(Math.max(...G.score)>=(G.winScore||WIN_SCORE)||(G.mtime<=0&&G.score[0]!==G.score[1]))matchEnd();else newRound();}}
 if(G.state==='play'&&G.mtime<=0&&!G.ot){if(G.score[0]!==G.score[1]){matchEnd();return;}G.ot=true;G.otT=1.8;SFX.count(true);}
 if(G.otT>0)G.otT-=rdt;
 if(G.state==='play'){G.crateT-=rdt;if(G.crateT<=0&&G.crates.length<1){G.crateT=rnd(9,14);spawnPickup();}}
 let sdt=rdt*G.timeScale;if(G.hitStop>0){G.hitStop-=rdt;sdt*=0.08;}acc+=sdt;let n=0;while(acc>=STEP&&n<14){for(const c of G.cars){c.px=c.x;c.py=c.y;c.pa=c.a;}for(const L of flyers())for(const o of L){o.px=o.x;o.py=o.y;}step(STEP);acc-=STEP;n++;}if(n>=14)acc=0;G.alpha=clamp(acc/STEP,0,1);
 for(let i=G.parts.length-1;i>=0;i--){const p=G.parts[i];p.vy+=p.grav*sdt;p.x+=p.vx*sdt;p.y+=p.vy*sdt;p.life-=sdt;if(p.life<=0)G.parts.splice(i,1);}
 for(let i=G.texts.length-1;i>=0;i--){const t=G.texts[i];t.y-=50*rdt;t.life-=rdt;if(t.life<=0)G.texts.splice(i,1);}
 G.shake*=Math.pow(0.004,rdt);
 updateCam(rdt,false);try{if(AC)soundStep();}catch(e){}
}
function earn(n){SAVE.coins+=n;G.earned+=n;save();}
function stat(k,n){SAVE.stats[k]=(SAVE.stats[k]||0)+n;}
function xpNeed(l){return 200+100*l;}
function addXP(n){SAVE.xp+=n;let lu=0;while(SAVE.xp>=xpNeed(SAVE.lvl)){SAVE.xp-=xpNeed(SAVE.lvl);SAVE.lvl++;SAVE.gems+=5;lu++;}return lu;}
function spawnPickup(){
 for(let tries=0;tries<20;tries++){const x=rnd(260,((G.A.w)||1600)-260);if(G.A.shape==='volcano'&&x>600&&x<1000)continue;if(G.A.shape==='ice'&&x>640&&x<960)continue;
  const gy=groundY(x,-2000);if(gy===null)continue;const air=Math.random()<0.55;const y=air?rnd(Math.max(260,gy-420),gy-170):gy-55;
  if(G.cars.some(c=>Math.hypot(c.x-x,c.y-y)<220))continue;
  G.crates.push({x,y,type:pickR(WKEYS),r:30,life:13,ph:rnd(0,6),born:0});return;}
}
function matchEnd(){
 if(G.demo){startMatch(true);return;}
 G.state='end';const wi=G.score[0]>G.score[1]?0:1;
 const who=G.mode==='bot'?(wi===0?'ПОБЕДА!':'ПОРАЖЕНИЕ'):(pname(wi)+' ПОБЕДИЛ!');
 document.getElementById('overT').textContent=who;const lose=G.mode==='bot'&&wi===1;$('resP').classList.toggle('lose',lose);$('over').classList.toggle('lose',lose);$('overB').innerHTML='<img src="assets/ui/'+(lose?'boom':'cup')+'.png">';
 if(G.mode==='bot'){earn(wi===0?[12,18,28][G.diff]:3);if(wi===0){SAVE.trophies=(SAVE.trophies||0)+1;stat('wins',1);if(G.diff===2)stat('hardWins',1);}}else{earn(6);stat('pvp',1);}
 stat('matches',1);const xg=(G.mode==='bot'?(wi===0?120:50):80)+20*G.kos;const lu=addXP(xg);save();
 $('overSc').innerHTML='<span style="color:#7fb6ff">'+G.score[0]+'</span><i>:</i><span style="color:#ff7a7a">'+G.score[1]+'</span>';
 document.getElementById('overS').innerHTML='<div class="rr"><img class="uii" src="assets/ui/coin.png"><b data-n="'+G.earned+'">0</b></div><div class="rr"><span class="xp">XP</span><b data-n="'+xg+'">0</b></div>'+(lu?'<div class="rr lvl">⭐ УРОВЕНЬ '+SAVE.lvl+'! +'+(5*lu)+' <img class="uii" src="assets/ui/gem.png"></div>':'');
 setTimeout(()=>document.querySelectorAll('#overS b[data-n]').forEach(b=>{const N=+b.dataset.n,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/900);b.textContent='+'+Math.round(N*k);if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);}),450);
 document.querySelectorAll('#overS b[data-n]').forEach(b=>{b.textContent='+'+b.dataset.n;});show('over');document.querySelectorAll('#overS b[data-n]').forEach(b=>{b.style.display='inline-block';b.style.width=(b.offsetWidth+2)+'px';b.style.textAlign='left';b.textContent='+0';}); /* место под итоговое число занято сразу — плашка не растёт, пока считает */{const myIdx=netMe(),iLost=(G.mode==='bot'||G.net)&&wi!==myIdx;if(!(uiSnd&&uiSnd(iLost?'ui_lose':'ui_victory',0.55)))SFX.win();}
}
let fcount=0;
function uiCover(){const v=id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide');};if(v('shop')||v('garage')||v('maps')||v('modes'))return 2;if(v('popg')||v('settings'))return 1;return 0;}
const FH_CAP60=('ontouchstart' in window)||navigator.maxTouchPoints>0; // телефоны 90/120 Гц: рисуем 60 кадров — плавно и без перегрева
let __was30=false,__skip30=false,__still=0,__stSz='';
let __rawL=0,__rawA=16.7,__skipT=false;
let __ferr=0;
function frame(now){
 try{frameBody(now);}catch(e){if(__ferr++<5)console.error('frame',e);try{drawErr('кадр',e,lctx);if(ctx!==lctx)drawErr('кадр',e,ctx);}catch(x){}} // ошибка в одном кадре не останавливает игру
 FH_raf=requestAnimationFrame(frame);
}
/* в редакторе на кнопках — твоя машина (оружие, способность, полный заряд), а не случайные машины заставки */
function editCars(f){const T=SEL.cars[0],pk=PERK_OF[T],gd=(playerLoadout(T,0)||{}).g,old=G.cars;G.cars=[0,1].map(i=>({idx:i,type:T,color:PCOL[i],perk:pk&&pk!=='spin'?pk:'dash',pcd:0,cd:0,nitro:1,gadget:gd&&ACTIVE[gd]?gd:'cannon'}));try{f();}finally{G.cars=old;}}
/* ровные часы: кадры на экране идут через равные промежутки, а вызовы — с дрожью в 1–4 мс. Движение считаем по ровным часам — без мелкого подёргивания и на 60, и на 30 кадрах (энергосбережение) */
let __clk=0,__per=16.7;FH_clk=()=>__clk||performance.now();
function clkStep(now,d){if(!(d>0)||d>250||!__clk||Math.abs(now-__clk)>120){__clk=now;return Math.min(0.05,Math.max(0,d)/1000);}
 if(d<60)__per+=(d-__per)*0.04;const n=Math.max(1,Math.round(d/__per)),q=n*__per,o=__clk;let e=now-(o+q);__clk=o+q+(Math.abs(e)>__per*1.2?e:e*0.12);if(__clk<=o)__clk=o+0.5;return Math.min(0.05,(__clk-o)/1000);}
function frameBody(now){
 {const ri=now-__rawL;__rawL=now;if(ri>0&&ri<60)__rawA+=(ri-__rawA)*0.05;} // частота экрана
 if(FH_CAP60&&__rawA<9.6){__skipT=!__skipT;if(__skipT)return;} // 120 Гц → рисуем через кадр (60); 60/90 Гц — каждый кадр
 if(FH_spin&&(!G||G.demo)){last=now;return;}
 const demo=!G||G.demo,slow30=__rawA<25&&((demo&&!editMode)||window.FH_batt||window.FH_auto30); // в меню и при «Экономии батареи» — 30 кадров; если телефон и так даёт 30, не режем дважды
 if(slow30!==__was30){__was30=slow30;__per=(slow30?2:1)*(FH_CAP60&&__rawA<9.6?2:1)*__rawA;__clk=0;} // частота сменилась — ровные часы начинаем заново
 if(slow30){__skip30=!__skip30;if(__skip30)return;}
 const raw=(now-last)/1000;last=now;const rdt=clkStep(now,raw*1000);
 if(window.srvPump)srvPump();if(netPump)netPump();
 if((G&&G.net&&G.net.role==='guest')||(NET&&(NET.role==='guest'||NET.srv)&&NET.on&&NET.snap)){netGuestFrame(rdt);}
 else if(G&&!paused&&G.state!=='end'&&!(G.demo&&window.FH_menuFrame))update(rdt);
 if(G&&G.net&&G.net.role==='host')netHostSend();
 if(window.FH_perfTick)FH_perfTick(raw,!!(G&&!G.demo&&!paused&&G.state!=='end'));
 if(G){const cov=G.demo&&uiCover(),sz1='m'+cv.width+'x'+cv.height+G.A.key;if(G.demo&&window.FH_menuFrame){if(cov!==2&&(cov!==1||sz1!==__stSz||(fcount++%30)===0)){__stSz=sz1;FH_menuFrame(now);if(editMode){ctx.setTransform(DPR,0,0,DPR,0,0);try{editCars(()=>drawButtons(ctx));}catch(e){drawErr('кнопки',e,ctx);}ctx.setTransform(1,0,0,1,0,0);}}} /* редактор кнопок поверх заставки меню */ else if(cov!==2&&(cov!==1||(fcount++&3)===0)){
   // пауза и таблица итогов: картинка стоит — рисуем несколько кадров и дальше только изредка (вдруг iPhone стёр холст)
   const st=!G.demo&&!editMode&&(paused||G.state==='end'),sz=cv.width+'x'+cv.height+paused+G.state;if(!st||sz!==__stSz){__still=0;__stSz=sz;}
   if(!st||__still<(paused?4:40)||__still%60===0)render();__still++;}}
}

/* ---------- ОТРИСОВКА ---------- */
function drawWheel(c,x,y,r,rot,rim){
 c.save();c.translate(x,y);
 const g=c.createRadialGradient(-r*0.35,-r*0.35,r*0.1,0,0,r);g.addColorStop(0,'#5a5a68');g.addColorStop(0.6,'#2a2a33');g.addColorStop(1,'#111116');
 c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=g;c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 c.rotate(rot);
 c.fillStyle='#1b1b22';for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.fillRect(r-5,-3.5,7,7);c.restore();}
 c.strokeStyle='#3c3c48';c.lineWidth=1.5;c.beginPath();c.arc(0,0,r-8,0,7);c.stroke();
 const rr=r*0.56,rg=c.createRadialGradient(-rr*0.35,-rr*0.4,1,0,0,rr);rg.addColorStop(0,'#ffffff');rg.addColorStop(0.35,rim);rg.addColorStop(1,shade(rim,-0.55));
 c.beginPath();c.arc(0,0,rr,0,7);c.fillStyle=rg;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
 c.fillStyle='rgba(0,0,0,.45)';for(let i=0;i<5;i++){c.save();c.rotate(i*1.2566);c.beginPath();c.ellipse(rr*0.58,0,rr*0.22,rr*0.14,0,0,7);c.fill();c.restore();}
 circ(c,0,0,rr*0.3,'#d9dce4',2);circ(c,0,0,rr*0.1,'#555',0);
 c.restore();
 c.save();c.beginPath();c.arc(x,y,r-2,Math.PI*1.1,Math.PI*1.45);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.stroke();c.restore();
}
function drawDriver(c,hx,hy,col){
 c.beginPath();c.moveTo(hx-11,hy+9);c.quadraticCurveTo(hx-16,hy+30,hx-9,hy+38);c.lineTo(hx+9,hy+38);c.quadraticCurveTo(hx+11,hy+22,hx+8,hy+9);c.closePath();
 c.fillStyle=lgrad(c,hy+8,hy+38,[[0,shade(col,0.25)],[1,shade(col,-0.55)]]);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
 line(c,[[hx+1,hy+16],[hx+13,hy+22],[hx+22,hy+17]],INK,9);line(c,[[hx+1,hy+16],[hx+13,hy+22],[hx+22,hy+17]],shade(col,-0.1),5.5);
 circ(c,hx+22,hy+17,3.5,'#2a2a30',2);
 c.save();c.translate(hx+25,hy+16);c.rotate(-0.45);c.beginPath();c.ellipse(0,0,3.5,10,0,0,7);c.lineWidth=4.5;c.strokeStyle='#1d1d22';c.stroke();c.restore();
}
function deadEyes(c,pts){c.strokeStyle=INK;c.lineWidth=2.5;pts.forEach(([ex,ey])=>{c.beginPath();c.moveTo(ex-3,ey-3);c.lineTo(ex+3,ey+3);c.moveTo(ex+3,ey-3);c.lineTo(ex-3,ey+3);c.stroke();});}
function faceEyes(c,x,y,r,dead){const e1=[x+r*0.38,y+r*0.22],e2=[x+r*0.86,y+r*0.22];if(dead)deadEyes(c,[e1,e2]);else[e1,e2].forEach(([ex,ey])=>{circ(c,ex,ey,r*0.2,'#fff',2);circ(c,ex+1.2,ey+0.5,r*0.1,INK,0);});}
const imgOk=im=>!!im&&(im.naturalWidth||im.width)>0;
function putImg(c,im,x,y,w,h){if(!imgOk(im))return false;let ok=true;c.save();try{c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,x,y,w,h);}catch(e){ok=false;}c.restore();return ok;}
function drawHead(c,x,y,r,col,dead,st,acc){
 st=st||'rookie';const A=acc&&ACCS[acc],hmI=A&&A.img?IMG['acc_'+acc]:null,S=r*2.5,hc=hmI&&A.seat?hatComp(st,acc):null;
 if(hc){const k=S/144;if(putImg(c,hc,x-S*0.5+hc.bx*k,y-S*0.55+hc.by*k,hc.bw*k,hc.bh*k))return;}
 const hd=IMG['head_'+st]; // закрытый шлем закрывает голову целиком; не вышло — просто голова, не вышла и она — рисованная ниже
 if(A&&!A.seat&&hmI&&putImg(c,hmI,x-S*0.5,y-S*0.55,S,S))return;
 if(putImg(c,hd,x-S*0.5,y-S*0.55,S,S)){if(!hmI)drawAcc(c,x,y,r,acc);return;}
 c.beginPath();c.arc(x+2,y+3,r,0,7);c.fillStyle='rgba(0,0,0,.25)';c.fill();
 if(st==='robot'){pipe(c,[[x-2,y-r],[x-2,y-r-9]],3);circ(c,x-2,y-r-11,3.5,dead?'#555':col,2);
  rrect(c,x-r,y-r,2*r,2*r,5,lgrad(c,y-r,y+r,[[0,'#e4e8f0'],[1,'#8a90a0']]),3.5);rrect(c,x-r*0.2,y-r*0.35,r*1.15,r*0.7,3,'#14141f',0);
  if(dead)deadEyes(c,[[x+r*0.15,y],[x+r*0.65,y]]);else{c.fillStyle=col;c.fillRect(x+r*0.02,y-r*0.15,r*0.3,r*0.3);c.fillRect(x+r*0.5,y-r*0.15,r*0.3,r*0.3);}
  c.fillStyle='#555';for(let i=0;i<4;i++)c.fillRect(x-r*0.1+i*r*0.28,y+r*0.55,r*0.16,r*0.22);return;}
 if(st==='astro'){circ(c,x,y,r+1.5,lgrad(c,y-r,y+r,[[0,'#ffffff'],[1,'#c4cad6']]),3.5);c.fillStyle=col;c.fillRect(x-r*0.9,y-r*0.12,r*0.5,r*0.25);
  c.beginPath();c.ellipse(x+r*0.35,y+r*0.05,r*0.62,r*0.55,0,0,7);c.fillStyle=lgrad(c,y-r*0.5,y+r*0.6,[[0,'#3b5bd6'],[1,'#101b4a']]);c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
  c.fillStyle='rgba(255,255,255,.7)';c.fillRect(x+r*0.05,y-r*0.35,r*0.25,r*0.12);if(dead)deadEyes(c,[[x+r*0.15,y+r*0.05],[x+r*0.6,y+r*0.05]]);return;}
 if(st==='ninja'){circ(c,x,y,r,lgrad(c,y-r,y+r,[[0,'#3a3a48'],[1,'#121218']]),3.5);line(c,[[x-r*0.8,y-r*0.3],[x-r*1.7,y-r*0.6],[x-r*2,y-r*0.1]],col,4);
  c.fillStyle=col;c.fillRect(x-r,y-r*0.62,2*r,r*0.3);rrect(c,x+r*0.05,y-r*0.1,r*0.95,r*0.5,3,'#ffcf9e',2);
  if(dead)deadEyes(c,[[x+r*0.35,y+r*0.15],[x+r*0.78,y+r*0.15]]);else{circ(c,x+r*0.35,y+r*0.15,2.2,INK,0);circ(c,x+r*0.78,y+r*0.15,2.2,INK,0);}return;}
 if(st==='cowboy'){const fg=c.createRadialGradient(x+r*0.4,y,1,x,y,r);fg.addColorStop(0,'#ffe0bd');fg.addColorStop(1,'#d8945f');circ(c,x,y,r,fg,3.5);faceEyes(c,x-2,y+2,r,dead);
  c.beginPath();c.ellipse(x,y-r*0.45,r*1.55,r*0.32,0,0,7);c.fillStyle='#8a5a2b';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
  rrect(c,x-r*0.75,y-r*1.45,r*1.5,r*1.05,5,'#a06a35',3);c.fillStyle=col;c.fillRect(x-r*0.75,y-r*0.65,r*1.5,r*0.22);return;}
 if(st==='viking'){[[-1,1]].forEach(()=>{});poly(c,[[x-r*0.7,y-r*0.5],[x-r*1.5,y-r*1.4],[x-r*1.1,y-r*0.3]],'#f4ecd6',2.5);poly(c,[[x+r*0.7,y-r*0.5],[x+r*1.5,y-r*1.4],[x+r*1.1,y-r*0.3]],'#f4ecd6',2.5);}
 if(st==='cat'){poly(c,[[x-r*0.85,y-r*0.4],[x-r*0.7,y-r*1.45],[x-r*0.05,y-r*0.85]],col,2.5);poly(c,[[x+r*0.85,y-r*0.4],[x+r*0.7,y-r*1.45],[x+r*0.05,y-r*0.85]],col,2.5);
  poly(c,[[x-r*0.65,y-r*0.6],[x-r*0.6,y-r*1.15],[x-r*0.25,y-r*0.8]],'#ffb3c8',0);poly(c,[[x+r*0.65,y-r*0.6],[x+r*0.6,y-r*1.15],[x+r*0.25,y-r*0.8]],'#ffb3c8',0);}
 if(st==='viking')col='#9aa1ae';
 drawHeadBase(c,x,y,r,col,dead);
}
// аксессуары поверх головы (смотрит вправо)
const ACCS={none:{name:'Без шлема',price:[0,'c']},
 hm_95:{name:'Шлем «95»',price:[900,'c'],img:1},hm_09:{name:'Шлем «09 регион»',price:[900,'c'],img:1},hm_bunny:{name:'Шлем с ушками',price:[1200,'c'],img:1},hm_open:{name:'Открытый шлем',price:[700,'c'],img:1,worn:1,seat:{l:[8,98],r:[128,76],rim:[[150,72],[122,72],[88,74],[72,86],[66,110],[60,130],[40,131],[34,300],[-300,300]],round:[[60,130],[20,123],[-40,176],[-300,400]],helm:1}},
 hm_glass:{name:'Прозрачный шлем',price:[1100,'c'],img:1,worn:1,seat:{bowl:1}},hm_enduro:{name:'Эндуро',price:[1300,'c'],img:1},hm_sparta:{name:'Спартанец',price:[1600,'c'],img:1,seat:{l:[85,160],r:[226,134],rim:[[320,126],[215,132],[160,140],[135,165],[126,200],[126,224],[110,236],[96,238],[84,520],[-400,520]],helm:1}},hm_mohawk:{name:'Гладиатор',price:[60,'g'],img:1,seat:{l:[84,166],r:[230,135],rim:[[330,128],[222,134],[165,142],[140,165],[128,190],[128,214],[110,234],[96,236],[84,520],[-400,520]],helm:1}},
 hm_knight:{name:'Рыцарь',price:[1800,'c'],img:1,seat:{l:[62,158],r:[214,128],rim:[[330,122],[225,120],[190,118],[130,136],[108,155],[98,190],[96,214],[90,232],[78,238],[66,520],[-400,520]],helm:1}},hm_pilot:{name:'Пилот',price:[1500,'c'],img:1},hm_carbon:{name:'Карбон',price:[70,'g'],img:1},hm_shark:{name:'Акула',price:[1400,'c'],img:1},
 hm_tiger:{name:'Тигровый шлем',price:[1400,'c'],img:1},hm_build:{name:'Строительная каска',price:[600,'c'],img:1,worn:1,seat:{l:[10,110],r:[130,92],rim:[[300,88],[130,94],[90,90],[60,94],[30,106],[4,118],[-300,150]]}},hm_gold:{name:'Золотой шлем',price:[80,'g'],img:1}};
const accSrc=k=>'assets/acc/'+k+'.png';
function loadAcc(k){const A=ACCS[k];if(!A.img)return;const im=new Image();im.onload=()=>{IMG['acc_'+k]=im;};im.src=accSrc(k);if(A.worn){const m=new Image();m.onload=()=>{IMG['accw_'+k]=m;};m.src='assets/acc/'+k+'_w.png';}}
Object.keys(ACCS).forEach(loadAcc);
/* ПОСАДКА ШАПОК. У каждой головы (координаты спрайта 144×144): l, r — где линия шапки касается затылка и лба; front — уши, которые торчат поверх шапки; round — срез для круглых голов без шеи; keep — ниже этой высоты шарф/ворот не режем; fill — чем дорисовать срезанный затылок; z, d — масштаб и сдвиг для отдельной шапки; cut — свой убор/рога/козырёк, убираются под любой шапкой; tail — хвосты и узлы, убираются под шлемом с назатыльником; bare — отдельный спрайт без своей шапки.
 У каждой шапки (seat): l, r — те же две точки на картинке шапки; rim — линия внутри меха/обода: всё, что у головы выше неё, срезается. Поэтому двойного контура и торчащих макушек не бывает. */
const HFIT={h_racer:{l:[7,52],r:[122,34]},h_dark:{t:[10,39,122,25],l:[6,56],r:[128,32]},h_ginger:{t:[14,38,111,26],l:[13,50],r:[114,30]},
 h_cap:{t:[26,40,126,30],l:[18,54],r:[136,42],cut:[[[0,0],[0,112],[24,106],[34,92],[50,72],[58,64],[82,56],[112,52],[128,54],[134,46],[144,46],[144,0]]],fill:[['#1b1724',[[20,40],[134,36],[134,58],[112,57],[84,62],[62,72],[50,82],[42,108],[33,102],[25,90],[19,70]]]],dome:[['#2f2a44',[[27.0,84.0],[25.0,73.0],[25.6,63.0],[28.6,54.2],[34.0,46.6],[42.0,40.0],[42.0,40.0],[37.2,48.5],[33.4,57.1],[30.4,65.9],[28.2,74.9],[27.0,84.0]],0],['#2f2a44',[[38.0,76.0],[38.0,66.4],[40.4,57.6],[45.2,49.6],[52.4,42.4],[62.0,36.0],[62.0,36.0],[55.6,44.3],[50.0,52.5],[45.2,60.5],[41.2,68.3],[38.0,76.0]],0],['#2f2a44',[[56.0,66.0],[57.6,58.0],[61.6,50.8],[68.0,44.4],[76.8,38.8],[88.0,34.0],[88.0,34.0],[80.0,40.7],[72.8,47.3],[66.4,53.7],[60.8,59.9],[56.0,66.0]],0],['#2f2a44',[[80.0,58.0],[83.8,51.9],[89.0,46.6],[95.4,42.2],[103.0,38.7],[112.0,36.0],[112.0,36.0],[105.6,40.2],[99.2,44.5],[92.8,48.9],[86.4,53.4],[80.0,58.0]],0],['#2f2a44',[[104.0,54.0],[106.3,50.3],[109.3,47.1],[112.9,44.3],[117.1,41.9],[122.0,40.0],[122.0,40.0],[119.0,43.1],[115.8,46.0],[112.2,48.8],[108.2,51.5],[104.0,54.0]],0],['#100d18',[[134,60],[112,58],[84,63],[62,73],[50,83],[42,108],[33,102],[24,90],[18,70],[20,50],[32,31],[55,17],[85,13],[110,19],[127,34],[133,48]]]]},
 h_girl2:{td:{hm_ice:[0,7],hm_elf:[0,7],hm_gift:[0,6],hm_build:[0,3]},t:[18,46,136,42],l:[17,56],r:[136,46],tail:[[[0,84],[26,84],[36,100],[52,108],[50,144],[0,144]]]},
 h_aviator:{t:[12,38,123,25],l:[6,52],r:[130,36]},h_beard:{t:[11,37,123,24],l:[7,52],r:[133,40]},
 h_dj:{t:[20,42,124,32],l:[14,54],r:[128,47],cut:[[[66,0],[66,62],[96,58],[124,64],[127,72],[144,74],[144,0]]],fill:[['#1b1724',[[60,40],[126,40],[126,66],[112,72],[80,70],[62,68]]]],dome:[['#2f2a44',[[66.0,62.0],[65.8,54.1],[67.8,47.1],[71.8,41.1],[77.8,36.1],[86.0,32.0],[86.0,32.0],[81.0,38.0],[76.6,44.0],[72.6,50.0],[69.0,56.0],[66.0,62.0]],0],['#2f2a44',[[84.0,62.0],[84.5,54.9],[86.7,48.7],[90.7,43.5],[96.5,39.3],[104.0,36.0],[104.0,36.0],[99.7,41.2],[95.5,46.4],[91.5,51.6],[87.7,56.8],[84.0,62.0]],0],['#2f2a44',[[104.0,62.0],[103.8,56.6],[104.6,51.9],[106.6,47.9],[109.8,44.6],[114.0,42.0],[114.0,42.0],[112.3,46.1],[110.5,50.2],[108.5,54.2],[106.3,58.1],[104.0,62.0]],0],['#100d18',[[48,14],[80,11],[104,16],[120,29],[127,44],[128,58],[124,68],[112,74],[80,72],[52,70]]]]},
 h_girl:{t:[46,52,131,42],l:[40,54],r:[137,42],tail:[[[0,0],[44,0],[52,30],[42,60],[44,96],[46,144],[0,144]]]},
 h_moto:{l:[7,48],r:[114,40]},
 h_bandana:{t:[30,43,127,31],l:[30,58],r:[136,46],tail:[[[0,40],[26,50],[33,66],[35,82],[40,96],[36,130],[0,130]]]},
 h_mohawk:{l:[27,64],r:[122,50],cut:[[[144,0],[144,52],[128,60],[121,57],[114,51],[104,46],[90,43],[62,46],[42,54],[31,64],[27,78],[28,94],[34,106],[40,116],[0,116],[0,0]]]},
 h_old:{td:{hm_ice:[0,6],hm_elf:[0,7],hm_gift:[0,5]},t:[12,46,133,38],l:[10,56],r:[133,40],tail:[[[0,74],[24,76],[34,86],[36,122],[0,122]]]},
 h_astro:{l:[14,44],r:[124,28],keep:94},h_bot:{t:[32,46,125,35],front:[[[6,0],[28,0],[30,16],[37,34],[42,50],[44,57],[34,58],[24,42],[8,20]]],l:[20,52],r:[134,42]},rookie:{l:[8,50],r:[122,36]},
 ninja:{t:[45,42,128,33],l:[36,56],r:[139,44],tail:[[[0,26],[36,44],[42,56],[42,72],[36,120],[0,124]]]},
 cowboy:{d:{hm_open:[0,7]},t:[36,48,110,40],l:[34,60],r:[111,50],keep:94,dome:[['#e2a06a',[[64,72],[66,56],[78,46],[104,44],[108,52],[109,72]],0],['#4a2c18',[[36,92],[31,74],[33,54],[44,37],[64,28],[86,28],[102,37],[110,52],[111,70],[80,84]]]],cut:[[[0,0],[0,96],[30,92],[35,84],[35,62],[44,50],[108,52],[109,84],[144,84],[144,0]]]},
 viking:{t:[42,41,110,31],l:[36,64],r:[125,50],keep:82,front:[[[0,0],[46,0],[40,24],[42,36],[56,48],[50,60],[30,70],[0,70]],[[106,48],[106,34],[118,20],[118,0],[144,0],[144,60],[118,60]]],hcut:[[[0,0],[40,0],[40,56],[34,62],[0,62]]]},
 robot:{keep:108,t:[40,51,115,42],l:[24,52],r:[125,42],front:[[[22,0],[42,0],[42,20],[37,24],[37,36],[40,48],[26,50],[24,36],[31,22],[22,18]]],hcut:[[[0,0],[42,0],[42,40],[32,51],[0,51]]]},
 astro:{l:[12,46],r:[122,28],keep:98},cat:{t:[24,42,114,28],l:[8,64],r:[122,50],keep:104,front:[[[10,0],[24,2],[54,24],[52,28],[46,33],[44,38],[30,47],[16,56],[11,50]],[[86,27],[112,6],[117,14],[116,31],[108,28],[99,25],[92,29],[87,30]]]}};
// водители в шлемах: под шапкой свой шлем прячем — сидит голова без него (под стеклянной колбой тоже)
Object.entries({h_racer:{t:[19,49,125,37],l:[10,56],r:[127,42]},h_moto:{t:[19,49,125,37],l:[10,58],r:[127,44]},h_astro:{t:[19,49,125,37],l:[10,56],r:[127,42],keep:100},rookie:{t:[19,49,125,37],l:[10,58],r:[127,44]},astro:{t:[19,49,125,37],l:[10,56],r:[127,42],keep:100}}).forEach(([k,f])=>{HFIT[k]=Object.assign(f,{bare:1,shell:1});const b=new Image();b.onload=()=>{IMG['bare_'+k]=b;};b.src='assets/drivers/'+k+'_b.png';});
/* t — точки касания для ШАПОК (на макушке: видно лоб, круглый затылок и уши), l/r — для шлемов с назатыльником; front — уши и рога поверх шапки, back — рога и антенны позади неё, dome — причёска вместо своей кепки, hcut — что убирать только под шлемом.
 Готовые картинки «голова в шапке»: не больше 16, лишние освобождаем (width=height=0). Недогруженное, пустое или сломанное в кэш не попадает — рисуется просто голова. */
const HATC=new Map(),HATF={};
function hatDrop(k){const e=HATC.get(k);HATC.delete(k);if(e)e.width=e.height=0;}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)[...HATC.keys()].forEach(hatDrop);}); // iPhone мог стереть холсты в фоне
/* нарисованы целиком: голова сразу в шапке, одной картинкой — щели под мехом быть не может */
const WORN={'h_deer|hm_santa':{src:'assets/drivers/w_deer_santa.png',bx:6,by:-14,bw:131}};for(const k in WORN){const i=new Image();i.src=WORN[k].src;WORN[k].im=i;}
function wornBuild(w){const i=w.im,e=document.createElement('canvas'),h=w.bw*i.naturalHeight/i.naturalWidth;e.width=Math.round(w.bw*1.6);e.height=Math.round(h*1.6);const c=e.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(i,0,0,e.width,e.height);e.bx=w.bx;e.by=w.by;e.bw=w.bw;e.bh=h;return e;}
function hatReady(st,acc){const w=WORN[st+'|'+acc];if(w&&imgOk(w.im))return true;return imgOk(IMG['head_'+st])&&(!HFIT[st]||!HFIT[st].bare||imgOk(IMG['bare_'+st]))&&imgOk(IMG['acc_'+acc])&&(!ACCS[acc].worn||imgOk(IMG['accw_'+acc]));}
function hatComp(st,acc){const k=st+'|'+acc,h=HATC.get(k);if(h){if(h.width>0){HATC.delete(k);HATC.set(k,h);return h;}HATC.delete(k);}
 if(HATF[k]>Date.now()||!hatReady(st,acc))return null;let e=null;const tmp=[];
 try{e=WORN[k]&&imgOk(WORN[k].im)?wornBuild(WORN[k]):hatBuild(st,acc,tmp);let a=1;try{a=e.getContext('2d').getImageData(Math.round((72-e.bx)*e.width/e.bw),Math.round((82-e.by)*e.height/e.bh),1,1).data[3];}catch(q){}if(!a)throw new Error('empty');}catch(q){e=null;}
 tmp.forEach(q=>{if(q!==e)q.width=q.height=0;});if(!e){HATF[k]=Date.now()+2000;return null;}
 while(HATC.size>=16)hatDrop(HATC.keys().next().value);HATC.set(k,e);return e;}
function hatBuild(st,acc,tmp){const A=ACCS[acc],T=A.seat,H=HFIT[st]||{l:[8,52],r:[126,36]},head=(!T.over&&IMG['bare_'+st])||IMG['head_'+st],hat=IMG['accw_'+acc]||IMG['acc_'+acc],Q=1.6;
 const mk=(w,h)=>{const e=document.createElement('canvas');tmp.push(e);e.width=Math.ceil(w*Q);e.height=Math.ceil(h*Q);const c=e.getContext('2d');c.imageSmoothingQuality='high';return[e,c];};
 const path=(c,P)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();};
 if(T.bowl){const [cv,c]=mk(164,164);cv.bx=-10;cv.by=-13;cv.bw=cv.width/Q;cv.bh=cv.height/Q;c.scale(Q,Q);const g=160/144;c.translate(2,2);c.scale(g,g);c.drawImage(IMG['acc_'+acc],0,0); // колба: сзади — вся, внутри голова, спереди — стекло и ворот
  c.save();c.beginPath();c.ellipse(80,68,51,51,0,0,7);c.rect(48,68,70,50);c.clip();const z=H.bowl||[0.69,30,22];c.drawImage((H.shell&&IMG['bare_'+st])||IMG['head_'+st],z[1],z[2],144*z[0],144*z[0]);c.restore();c.drawImage(hat,0,0);return cv;}
 const crown=!T.helm&&H.t,l=crown?H.t.slice(0,2):H.l,r=crown?H.t.slice(2):H.r,clipTo=L=>{c.beginPath();L.forEach(q=>{q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();});c.clip();},dx=T.r[0]-T.l[0],dy=T.r[1]-T.l[1],ex=r[0]-l[0],ey=r[1]-l[1],D=dx*dx+dy*dy;let a=(ex*dx+ey*dy)/D,b=(ey*dx-ex*dy)/D;
 const zz=(T.z||1)*((H.z||{})[acc]||1);a*=zz;b*=zz;const mx=(T.l[0]+T.r[0])/2,my=(T.l[1]+T.r[1])/2,o=(crown?(H.td||{})[acc]:(H.d||{})[acc])||[0,0],e0=(l[0]+r[0])/2-(a*mx-b*my)+o[0];let f0=(l[1]+r[1])/2-(b*mx+a*my)+o[1];
 const iw=hat.naturalWidth||hat.width,ih=hat.naturalHeight||hat.height,lay=()=>[[0,0],[iw,0],[iw,ih],[0,ih]].map(([X,Y])=>[a*X-b*Y+e0,b*X+a*Y+f0]);
 // настоящий нижний край шапки по столбцам (координаты головы): ниже него череп не режем никогда, поэтому щели между мехом и лбом быть не может
 const BX=-90,BW=330,B=new Float32Array(BW).fill(-1e4);{const [e,q]=mk(BW/Q,460/Q);q.setTransform(a,b,-b,a,e0-BX,f0+140);q.drawImage(hat,0,0);const d=q.getImageData(0,0,BW,460).data;for(let x=0;x<BW;x++)for(let y=459;y>=0;y--)if(d[(y*BW+x)*4+3]>170){B[x]=y+1-140;break;}
  if(crown&&!H.cut&&!T.over){q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,BW,460);q.drawImage(head,0,0,144,144);const h=q.getImageData(0,0,144,144).data,xl=a*T.l[0]-b*T.l[1]+e0,xr=a*T.r[0]-b*T.r[1]+e0;let g=0;
   for(let x=Math.round(xl+(xr-xl)*0.3);x<xl+(xr-xl)*0.7;x++){let y=0;while(y<143&&h[(y*144+x)*4+3]<170)y++;if(B[x-BX]>-900)g=Math.max(g,y+9-B[x-BX]);}
   g=Math.min(10,g);f0+=g;for(let i=0;i<BW;i++)B[i]+=g;}} // узкая голова: шапка садится ниже, край заходит на лоб
 const P=lay();
 const x0=Math.floor(Math.min(0,...P.map(p=>p[0]))),y0=Math.floor(Math.min(0,...P.map(p=>p[1]))),x1=Math.ceil(Math.max(144,...P.map(p=>p[0]))),y1=Math.ceil(Math.max(144,...P.map(p=>p[1])));
 const [cv,c]=mk(x1-x0,y1-y0);cv.bx=x0;cv.by=y0;cv.bw=cv.width/Q;cv.bh=cv.height/Q;c.setTransform(Q,0,0,Q,-x0*Q,-y0*Q);c.drawImage(head,0,0,144,144);
 let rim=(T.round&&H.keep?T.rim.slice(0,-3).concat(T.round):T.rim).map(([X,Y])=>[a*X-b*Y+e0,b*X+a*Y+f0]);
 if(crown){const R=rim.slice().sort((p,q)=>p[0]-q[0]),at=x=>{let i=1;while(i<R.length-1&&R[i][0]<x)i++;const p=R[i-1],q=R[i];return p[1]+(q[1]-p[1])*(x-p[0])/((q[0]-p[0])||1);},N=[];for(let x=BX+BW-1;x>=BX;x-=1.5){const h=B[Math.floor(x-BX)];N.push([x,h>-900?Math.min(at(x),h-4.5):at(x)]);}rim=[R[R.length-1]].concat(N,[R[0]]);}
 const top=[[rim[rim.length-1][0],-900],[rim[0][0],-900]],cuts=T.over?[]:[rim.concat(top)].concat(H.cut||[],T.helm?(H.hcut||[]).concat(H.tail||[]):[]),dome=!T.helm&&H.dome,fill=dome||H.fill;
 c.lineJoin='round';c.fillStyle='#000';c.globalCompositeOperation='destination-out';c.save();c.beginPath();c.rect(-900,-900,2900,T.helm&&H.keep?900+H.keep:2900);if(!T.helm)(H.tail||[]).forEach(q=>{q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();});c.clip('evenodd'); // под шапкой хвост цел; под шлемом цел шарф (ниже keep)
 cuts.forEach(q=>{path(c,q);c.fill();});
 c.globalCompositeOperation='source-atop';c.strokeStyle='#0a080e';c.lineWidth=7.5;(dome?cuts.slice(0,1):cuts).forEach(q=>{path(c,q);c.stroke();});c.restore(); // срез обводим, как весь спрайт
 if(fill&&!T.over){c.save();if(dome){c.beginPath();c.rect(-900,-900,2900,2900);cuts[0].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip('evenodd');}c.globalCompositeOperation='destination-over';fill.forEach(([col,q,ln])=>{if(dome&&ln!==0){const m=(i,j)=>[(q[i][0]+q[j][0])/2,(q[i][1]+q[j][1])/2],N=q.length,p0=m(N-1,0);c.beginPath();c.moveTo(p0[0],p0[1]);q.forEach((p,i)=>{const e=m(i,(i+1)%N);c.quadraticCurveTo(p[0],p[1],e[0],e[1]);});c.closePath();}else path(c,q);c.fillStyle=col;c.fill();if(ln===0)return;c.strokeStyle='#0a080e';c.lineWidth=7;c.stroke();});c.restore();}
 const put=(cc,s)=>{cc.save();cc.transform(a,b,-b,a,e0,f0+(s||0));cc.drawImage(hat,0,0);cc.restore();};
 if(!T.over){const [sh,s]=mk(x1-x0,y1-y0);s.setTransform(Q,0,0,Q,-x0*Q,-y0*Q);put(s,6);s.globalCompositeOperation='source-in';s.fillStyle='#1a1030';s.fillRect(x0,y0,x1-x0,y1-y0);c.globalCompositeOperation='source-atop';c.globalAlpha=0.34;c.drawImage(sh,x0,y0,cv.bw,cv.bh);c.globalAlpha=1;} // тень шапки на лице
 c.globalCompositeOperation='source-over';put(c);
 if(H.front&&!T.helm){c.save();clipTo(H.front);c.drawImage(head,0,0,144,144);c.restore();} // уши и рога поверх шапки
 if(H.back&&!T.helm&&acc!=='hm_deer'){c.save();c.globalCompositeOperation='destination-over';clipTo(H.back);c.drawImage(IMG['head_'+st],0,0,144,144);c.restore();} // рога и антенны позади
 hatSeal(cv,c,B,BX,x0,y0,Q,[T.l,T.r].map(p=>(a*p[0]-b*p[1]+e0-x0)*Q));
 const up=H.up||(T.helm&&H.hup);if(up){const k=up;cv.bx=72+(cv.bx-72)*k;cv.by=132+(cv.by-132)*k;cv.bw*=k;cv.bh*=k;} // без рогов/кивера голова снова в полный рост
 return cv;}
/* последняя страховка: всё, что просвечивает ВНУТРИ силуэта у края шапки, закрашиваем мехом/кожей самой головы (мелкие дырочки в рисунке — цветом контура). Большие просветы сбоку (под хвостом колпака, между рогами) настоящие — не трогаем */
function hatSeal(cv,c,B,BX,x0,y0,Q,X){const W=cv.width,Hh=cv.height,I=c.getImageData(0,0,W,Hh),d=I.data,L=new Uint8Array(W*Hh),st=[],A=i=>d[i*4+3],LIM=235;
 cv.hatB=new Float32Array(W);cv.hatX=X;for(let x=0;x<W;x++){const h=B[Math.floor(x/Q+x0-BX)];cv.hatB[x]=h>-900?(h-y0)*Q:-1;}
 // «снаружи» — куда можно дойти, не протискиваясь в щели уже 3 точек (узкая щель, открытая сбоку, — тоже щель)
 const S=new Uint8Array(W*Hh);for(let y=1;y<Hh-1;y++)for(let x=1,i=y*W+1;x<W-1;x++,i++)if(A(i)>=LIM){S[i]=S[i-1]=S[i+1]=S[i-W]=S[i+W]=1;}
 const F=new Uint8Array(W*Hh),fl=i=>{if(!F[i]&&!S[i]){F[i]=1;st.push(i);}};for(let x=0;x<W;x++){fl(x);fl((Hh-1)*W+x);}for(let y=0;y<Hh;y++){fl(y*W);fl(y*W+W-1);}
 while(st.length){const i=st.pop(),x=i%W;if(x>0)fl(i-1);if(x<W-1)fl(i+1);if(i>=W)fl(i-W);if(i<W*(Hh-1))fl(i+W);}
 for(let i=0;i<W*Hh;i++)if(F[i]){const x=i%W,y=i/W|0;for(let v=Math.max(0,y-2);v<=Math.min(Hh-1,y+2);v++)for(let u=Math.max(0,x-2);u<=Math.min(W-1,x+2);u++)L[v*W+u]=1;}
 const go=(i,m)=>{if(!L[i]&&A(i)<LIM){L[i]=m;st.push(i);}},run=(m,out)=>{while(st.length){const i=st.pop(),x=i%W;out.push(i);if(x>0)go(i-1,m);if(x<W-1)go(i+1,m);if(i>=W)go(i-W,m);if(i<W*(Hh-1))go(i+W,m);}};let ch=false;
 for(let i=0;i<W*Hh;i++){if(L[i]||A(i)>=LIM)continue;const q=[];go(i,2);run(2,q);let near=0;for(const j of q){const y=j/W|0,h=cv.hatB[j%W];if(h>0&&y>h-3*Q&&y<h+14*Q)near++;}
  const small=q.length<90*Q*Q;if(!small&&near<q.length*0.6)continue;if(q.length>420*Q*Q)continue;ch=true;
  for(const j of q){const x=j%W;let col=[16,12,20];if(near>q.length*0.5)for(let y=(j/W|0)+1,e=Math.min(Hh,y+16*Q|0);y<e;y++){const k=(y*W+x)*4;if(d[k+3]>=LIM&&d[k]+d[k+1]+d[k+2]>190){col=[d[k],d[k+1],d[k+2]];break;}}
   const k=j*4,al=d[k+3]/255;for(let t=0;t<3;t++)d[k+t]=d[k+t]*al+col[t]*(1-al);d[k+3]=255;}}
 if(ch)c.putImageData(I,0,0);}
// то же для маленьких окошек (магазин, гараж, табло): высокая шапка целиком вписана в рамку головы
function drawHeadUI(c,x,y,r,col,dead,st,acc){const A=acc&&ACCS[acc],hc=A&&A.img&&A.seat&&hatComp(st||'rookie',acc);if(!hc){drawHead(c,x,y,r,col,dead,st,acc);return;}
 const S=r*2.5,k=Math.min(S*1.06/hc.bh,S*1.4/hc.bw,S/144);if(!putImg(c,hc,x-hc.bw*k/2,y+S*0.47-hc.bh*k,hc.bw*k,hc.bh*k))drawHead(c,x,y,r,col,dead,st,'none');}
function drawAcc(c,x,y,r,acc){if(!acc||acc==='none')return;c.save();const K=r/14;c.lineJoin='round';
 if(acc==='shades'||acc==='star'){const y0=y-r*0.18;c.fillStyle=INK;c.fillRect(x-r*0.15,y0-2*K,r*1.15,3*K);
  if(acc==='shades'){rrect(c,x+r*0.2,y0-r*0.05,r*0.75,r*0.38,3*K,'#111',2.5);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(x+r*0.32,y0+r*0.02,r*0.22,r*0.08);}
  else{const st=(cx,cy,R)=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?R*0.45:R;c.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}c.closePath();c.fillStyle='#ff3bb0';c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();};st(x+r*0.62,y0+r*0.12,r*0.42);}}
 if(acc==='phones'){c.beginPath();c.arc(x,y-r*0.1,r*1.05,Math.PI*1.05,Math.PI*1.95);c.lineWidth=5*K;c.strokeStyle=INK;c.stroke();c.lineWidth=3*K;c.strokeStyle='#e33';c.stroke();
  circ(c,x-r*0.15,y+r*0.05,r*0.42,'#2a2d36',3);circ(c,x-r*0.15,y+r*0.05,r*0.22,'#59d7ff',2);}
 if(acc==='cap'){c.beginPath();c.ellipse(x,y-r*0.72,r*0.95,r*0.55,0,Math.PI,0);c.fillStyle='#e8402a';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
  c.beginPath();c.moveTo(x+r*0.6,y-r*0.75);c.lineTo(x+r*1.55,y-r*0.6);c.lineTo(x+r*0.6,y-r*0.55);c.closePath();c.fillStyle='#b82a18';c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(x-r*0.15,y-r*1.05,r*0.3,r*0.2);}
 if(acc==='chain'){c.beginPath();c.arc(x+r*0.1,y+r*0.75,r*0.6,0.2,Math.PI-0.2);c.lineWidth=4*K;c.strokeStyle='#8a6a10';c.stroke();c.lineWidth=2.5*K;c.strokeStyle='#ffd23f';c.stroke();circ(c,x+r*0.1,y+r*1.35,r*0.18,'#ffd23f',2);}
 if(acc==='party'){poly(c,[[x-r*0.55,y-r*0.75],[x+r*0.45,y-r*0.75],[x-r*0.1,y-r*2.0]],'#7a4cff',3);c.fillStyle='#ffd23f';c.fillRect(x-r*0.35,y-r*1.2,r*0.5,r*0.12);circ(c,x-r*0.1,y-r*2.05,r*0.16,'#ff3bb0',2);}
 if(acc==='crown'){poly(c,[[x-r*0.6,y-r*0.8],[x-r*0.6,y-r*1.4],[x-r*0.3,y-r*1.1],[x,y-r*1.5],[x+r*0.3,y-r*1.1],[x+r*0.6,y-r*1.4],[x+r*0.6,y-r*0.8]],'#ffd23f',3);circ(c,x,y-r*1.0,r*0.1,'#ff3b30',0);}
 if(acc==='horns'){poly(c,[[x-r*0.55,y-r*0.7],[x-r*0.85,y-r*1.45],[x-r*0.2,y-r*0.85]],'#ff3b30',2.5);poly(c,[[x+r*0.35,y-r*0.8],[x+r*0.6,y-r*1.5],[x+r*0.75,y-r*0.7]],'#ff3b30',2.5);}
 c.restore();}
function drawHeadBase(c,x,y,r,col,dead){
 c.beginPath();c.arc(x+2,y+3,r,0,7);c.fillStyle='rgba(0,0,0,.25)';c.fill();
 c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();
 c.fillStyle=lgrad(c,y-r,y+r,[[0,shade(col,0.55)],[0.45,col],[1,shade(col,-0.55)]]);c.fillRect(x-r-2,y-r-2,2*r+4,2*r+4);
 c.fillStyle='rgba(255,255,255,.9)';c.fillRect(x-r*0.55,y-r-2,r*0.28,r*1.2);
 const fg=c.createRadialGradient(x+r*0.55,y+r*0.15,r*0.1,x+r*0.35,y+r*0.35,r*0.95);fg.addColorStop(0,'#ffe4c4');fg.addColorStop(1,'#d8945f');
 c.beginPath();c.arc(x+r*0.42,y+r*0.38,r*0.78,0,7);c.fillStyle=fg;c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
 c.restore();
 c.beginPath();c.arc(x,y,r,0,7);c.lineWidth=3.5;c.strokeStyle=INK;c.stroke();
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x-r*0.3,y-r*0.55,r*0.35,r*0.16,-0.5,0,7);c.fill();
 // козырёк
 pathPoly(c,[[x+r*0.05,y-r*0.38],[x+r*1.25,y-r*0.3],[x+r*1.2,y-r*0.08],[x+r*0.1,y-r*0.12]]);c.fillStyle=lgrad(c,y-r*0.4,y-r*0.05,[[0,shade(col,0.2)],[1,shade(col,-0.5)]]);c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
 const e1=[x+r*0.38,y+r*0.22],e2=[x+r*0.86,y+r*0.22];
 if(dead){c.strokeStyle=INK;c.lineWidth=2.5;[e1,e2].forEach(([ex,ey])=>{c.beginPath();c.moveTo(ex-3,ey-3);c.lineTo(ex+3,ey+3);c.moveTo(ex+3,ey-3);c.lineTo(ex-3,ey+3);c.stroke();});
  c.beginPath();c.ellipse(x+r*0.62,y+r*0.72,3,4,0,0,7);c.fillStyle=INK;c.fill();}
 else{[e1,e2].forEach(([ex,ey])=>{circ(c,ex,ey,r*0.2,'#fff',2);circ(c,ex+1.2,ey+0.5,r*0.1,INK,0);circ(c,ex+0.4,ey-0.8,0.9,'#fff',0);});
  line(c,[[x+r*0.22,y+r*0.02],[x+r*0.52,y+r*0.08]],INK,2.2);line(c,[[x+r*0.72,y+r*0.08],[x+r*1.0,y+r*0.02]],INK,2.2);
  c.beginPath();c.arc(x+r*0.64,y+r*0.62,r*0.2,0.15,Math.PI-0.15);c.strokeStyle=INK;c.lineWidth=2;c.stroke();}
}
// быстрый поиск земли: отрезки «пол» разложены по корзинам по 64px (раньше перебирались все отрезки на каждый вызов)
function gyIndex(ar){const S=ar.segs;let I=ar.__gy;if(I&&I.n===S.length)return I;I={n:S.length,b:new Map(),dyn:[]};
 for(const s of S){if(s.bar!=null){I.dyn.push(s);continue;}if(!(s.ny<=-0.3))continue;const k0=Math.floor(s.minx/64),k1=Math.floor(s.maxx/64);for(let k=k0;k<=k1;k++){let L=I.b.get(k);if(!L)I.b.set(k,L=[]);L.push(s);}}
 ar.__gy=I;return I;}
function gyTest(list,x,above,best){for(const s of list){if(s.ny>-0.3||x<s.minx||x>s.maxx)continue;const t=(x-s.ax)/((s.bx-s.ax)||1e-6);const y=s.ay+(s.by-s.ay)*t;if(y>=above-10&&(best===null||y<best))best=y;}return best;}
function groundY(x,above){const I=gyIndex(G.arena);let best=null;const L=I.b.get(Math.floor(x/64));if(L)best=gyTest(L,x,above,best);if(I.dyn.length)best=gyTest(I.dyn,x,above,best);return best;}
function softShadow(c,x,y,rx,ry,al){if(rx<2||ry<0.5||al<0.01)return;c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(0,0,0,${al})`);g.addColorStop(0.55,`rgba(0,0,0,${al*0.7})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,7);c.fill();c.restore();}
function drawShadow(c,car){
 if(!G||!G.arena)return;const gy=groundY(car.x,car.y);if(gy===null)return;const h=gy-car.y;const k=clamp(1-h/520,0.12,1);
 const cs=Math.cos(car.a),sn=Math.sin(car.a);let x0=1e9,x1=-1e9;for(const q of car.circles){const wx=car.x+q.lx*cs-q.ly*sn;x0=Math.min(x0,wx-q.r);x1=Math.max(x1,wx+q.r);}
 if(x0>x1){x0=car.x-70;x1=car.x+70;}const cx=(x0+x1)/2+h*0.04,half=(x1-x0)/2*(0.75+0.35*(1-k))+8;
 softShadow(c,cx,gy-1,half,10*k+3,0.42*k);
 // контактные тени у колёс — темнее, когда колесо касается земли
 for(const q of car.circles){if(q.t!=='wheel')continue;const wx=car.x+q.lx*cs-q.ly*sn,wy=car.y+q.lx*sn+q.ly*cs,gg=groundY(wx,wy);if(gg==null)continue;const d=gg-(wy+q.r);if(d>60)continue;const kk=clamp(1-d/60,0,1);softShadow(c,wx,gg-1,q.r*1.25,5*kk+1.5,0.5*kk);}
}
function drawHeadShadow(c,h){if(!G||!G.arena||h.sinkY)return;const gy=groundY(h.x,h.y);if(gy===null)return;const d=gy-h.y;const k=clamp(1-d/420,0.1,1);softShadow(c,h.x+d*0.04,gy-1,h.r*(1.3+0.6*(1-k)),5*k+2,0.45*k);}
function drawSpriteWheels(c,car){const d=car.d,im=IMG['wheel_'+d.sprite]||IMG.wheel;
 d.wheels.forEach((w,i)=>{if(car.lostW&&car.lostW[i]){const [x,y]=w;line(c,[[x,y-4],[x+6,y+6]],'#2a2c38',7);line(c,[[x,y-4],[x+6,y+6]],'#9aa0ae',3);return;}const [x,y]=w,r=w[2]||d.wheelR,sy=car.su?car.su[i]:0;
  line(c,[[x,y],[x,y-r-4+sy]],'#2a2c38',9);line(c,[[x,y],[x,y-r-4+sy]],'#9aa0ae',4);
  c.save();c.translate(x,y);c.rotate(car.wheelRot*car.f*d.wheelR/r);if(im){c.imageSmoothingEnabled=!!d.spr.smooth;c.imageSmoothingQuality='high';c.drawImage(im,-r,-r,2*r,2*r);}else circ(c,0,0,r,'#1d1d24',3);c.restore();});}
function drawSpriteBody(c,car){const d=car.d;let im=IMG['car_'+d.sprite];if(!im)return;if(car.pnt&&FH_paint)im=FH_paint(car,im);const S=d.spr;
 let off=0,ang=0;if(car.su&&d.wheels.length>=2){const a=car.su[0],b=car.su[car.su.length-1];off=(a+b)/2;ang=Math.atan2(b-a,d.wheels[d.wheels.length-1][0]-d.wheels[0][0]);}
 let src=im,sq=1;if(car.dmg>0||car.burn>0||(car.skin&&car.skin!=='std')){src=dmgSprite(car,im);sq=1-0.13*Math.min(1,car.dmg);}
 const SW=S.w||256,SH=S.h||128;c.save();c.translate(0,off);c.rotate(ang);c.imageSmoothingEnabled=!!S.smooth;c.imageSmoothingQuality='high';const by=(SH-S.oy)*S.sc;c.translate(0,by);c.scale(1+0.04*(1-sq),sq);c.drawImage(src,-S.ox*S.sc,-S.oy*S.sc-by,SW*S.sc,SH*S.sc);c.restore();}
// спрайт машины с вмятинами, порезами и копотью (кэш по версии повреждений)
function dmgSprite(car,im){if(car.dOC&&car.dOCv===car.dVer)return car.dOC;const o=car.dOC||(car.dOC=document.createElement('canvas'));const SW=car.d.spr.w||256,SH=car.d.spr.h||128,K=SW/256;o.width=SW;o.height=SH;const x=o.getContext('2d');
 x.imageSmoothingEnabled=false;x.clearRect(0,0,SW,SH);x.drawImage(im,0,0,SW,SH);
 if(car.skin&&SKINS[car.skin]&&SKINS[car.skin].img){x.save();x.globalCompositeOperation='source-atop';stkDraw(x,car.type,car.skin,SW,SH,car.f<0);x.restore();}
 else if(car.skin&&car.skin!=='std'&&SKINS[car.skin]){const m=car.d.spr,wy=car.d.sprite.startsWith('gen_')?(GEN_META[car.d.sprite.slice(4)]||{}).wy:null,r0=car.d.wheelR/m.sc;drawSticker(x,car.skin,SW,SH,SW*0.5,wy?wy-r0*1.25:SH*0.48,SW*0.11);}
 x.globalCompositeOperation='source-atop';x.save();x.scale(K,K);
 const b=Math.min(1,car.burn);if(b>0){x.fillStyle=`rgba(22,14,10,${0.7*b})`;x.fillRect(0,0,256,SH/K);let sd=7;for(let i=0;i<60*b;i++){sd=(sd*9301+49297)%233280;const r1=sd/233280;sd=(sd*9301+49297)%233280;const r2=sd/233280;x.fillStyle=`rgba(0,0,0,${0.35+0.4*b})`;x.fillRect(Math.floor(r1*256/3)*3,Math.floor(r2*128/3)*3,6,3);}}
 car.dents.forEach(d=>{const g=x.createRadialGradient(d.u-d.r*0.25,d.v-d.r*0.25,1,d.u,d.v,d.r);g.addColorStop(0,'rgba(0,0,0,.65)');g.addColorStop(0.6,'rgba(30,30,40,.45)');g.addColorStop(0.85,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(d.u,d.v,d.r,d.r*0.75,0,0,7);x.fill();
  x.strokeStyle='rgba(15,15,20,.7)';x.lineWidth=2;x.beginPath();x.moveTo(d.u-d.r*0.5,d.v-d.r*0.2);x.lineTo(d.u+d.r*0.1,d.v+d.r*0.15);x.lineTo(d.u+d.r*0.45,d.v-d.r*0.25);x.stroke();});
 car.cuts.forEach(k=>{x.save();x.translate(k.u,k.v);x.rotate(k.a);x.fillStyle='rgba(10,10,14,.85)';x.fillRect(-k.l/2,-1.5,k.l,3);x.fillStyle='rgba(235,235,245,.55)';x.fillRect(-k.l/2,1.5,k.l,1.5);x.restore();});
 if(car.decals&&window.FH_decal)car.decals.forEach(d=>FH_decal(x,d));
 x.restore();x.globalCompositeOperation='source-over';car.dOCv=car.dVer;return o;}
function wimg(c,k,x,y,w,ax,ay,rot){const im=IMG['w_'+k];if(!im)return false;const h=w*im.height/im.width;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.imageSmoothingEnabled=true;c.drawImage(im,-w*ax,-h*ay,w,h);c.restore();return true;}
function drawCarBackGear(c,car,t){const g=car.gadget,wp=car.wp;if(!wp)return false;
 // сначала то, что «утоплено» в кузов (кузов нарисуется поверх нижней части)
 if(g==='rocketl')wimg(c,'rocketl',wp.deck[0],wp.deck[1]+5,44,0.5,1);
 if(g==='booster'){const fl=car.boostT>0;wimg(c,'booster',wp.rear[0]+16,wp.rear[1]+16,44,0.75,0.5);if(fl){const fx=wp.rear[0]-14,fy=wp.rear[1]+16;for(let i=0;i<3;i++)circ(c,fx-i*10-Math.random()*6,fy+rnd(-3,3),8-i*2,i?'#ffd23f':'#ffffff',0);}}
 if(g==='cannon')wimg(c,'cannon',wp.hood[0]+4,wp.hood[1]+8,58,0.42,1);
 if(g==='laser'){wimg(c,'laser',wp.hood[0]+4,wp.hood[1]+8,52,0.42,1);}
 if(g==='magnet')wimg(c,'magnet',wp.hood[0]+10,wp.hood[1]+6,40,0.4,1);
 if(car.pKind==='minigun'&&car.pT>0){const hx=car.d.head[0],hy=car.d.head[1],up=Math.min(1,(2.5-car.pT)*6);wimg(c,'turret',hx+30,hy+30-up*10,48,0.5,1);if(car.mgT>0.04)circ(c,hx+58,hy+6-up*10,7,'#fff2a8',0);} // выдвижной пулемёт перка
 if(car.turret&&wp.tur){const o=G&&G.cars?G.cars[1-car.idx]:null;let ang=0;if(o&&!o.dead&&G.state){const [ox,oy]=toDef(car,o.x,o.y);ang=clamp(Math.atan2(oy-wp.tur[1],Math.max(20,ox-wp.tur[0])),-0.6,0.5);}
  wimg(c,'turret',wp.tur[0],wp.tur[1]+12,38,0.5,1);if(car.turF>0){const [mx,my]=[wp.tur[0]+20,wp.tur[1]-8];circ(c,mx,my,6,'#fff2a8',0);}}
 return true;}
function drawCar(c,car,t){
 const d=car.d,dp=d.depth||7;
 c.save();c.translate(car.x,car.y);c.rotate(car.a);c.translate(-car.cx,-car.cy);c.scale(car.f,1);
 const [hx,hy,hr]=d.head;
 // дальние колёса (объём)
 if(!d.sprite)d.wheels.forEach(w=>{c.beginPath();c.arc(w[0]+dp*0.55,w[1]-dp,d.wheelR,0,7);c.fillStyle='#0d0d12';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();});
 if(d.sprite)drawSpriteWheels(c,car);
 if(car.drv!=='none')drawDriver(c,hx,hy,car.color);
const FW=!!(FHW&&d.sprite); // посадка по контуру — assets/js/wpnfit.js; ниже старый способ для машин без спрайта
 if(FW)FHW.draw(c,car,t,'under');else{
 if(car.gadget==='wings'&&IMG.w_wings&&car.wp){const fl=car.grounded?0:Math.sin(t*14)*0.06;wimg(c,'wings',car.wp.rear[0]+30,car.wp.rear[1]+4,60,0.5,1,fl);}
 else if(car.gadget==='wings'){const top=Math.min(...d.body.map(b=>b[1]-b[2]));const fl=car.grounded?0:Math.sin(t*14)*5;
  poly(c,[[-14,top+6],[-66,top-30+fl],[-98,top-24+fl],[-48,top+8]],'#eef1f8',3);poly(c,[[-26,top+6],[-72,top-16+fl],[-58,top+8]],'#c6ccdb',2.5);}
 if(car.gadget==='mines'&&IMG.w_mine&&car.wp){wimg(c,'mine',car.wp.rear[0]+16,car.wp.rear[1]+4,30,0.5,1);}
 else if(car.gadget==='mines'){const rear=Math.min(...d.body.map(b=>b[0]-b[2]));rrect(c,rear-6,-26,26,18,4,'#3a3f4a',3);c.fillStyle='#ffd23f';c.fillRect(rear-2,-20,18,4);}
 if(car.gadget==='spring'&&IMG.w_spring){const by=Math.max(...d.body.map(b=>b[1]+b[2]))-10,ext=car.springT>0?36:18,im=IMG.w_spring;c.drawImage(im,-18,by,36,ext);}
 else if(car.gadget==='spring'){const by=Math.max(...d.body.map(b=>b[1]+b[2]))-6,ext=car.springT>0?26:10;
  c.beginPath();c.moveTo(-8,by);for(let i=1;i<=6;i++)c.lineTo(i%2?8:-8,by+ext*i/6);c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.lineWidth=3;c.strokeStyle='#ffd23f';c.stroke();
  rrect(c,-16,by+ext,32,7,3,'#666',3);}
 if((car.weapon==='rocket'||car.gadget==='booster')&&!(IMG.w_booster&&car.wp)){const rear=Math.min(...d.body.map(b=>b[0]-b[2]));body3D(c,[[rear-14,-10],[rear+30,-10],[rear+34,-1],[rear+30,8],[rear-14,8]],'#e6e8ef',4);pathPoly(c,[[rear-14,-10],[rear-26,-1],[rear-14,8]]);c.fillStyle='#ff6a2b';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();}
 drawCarBackGear(c,car,t);}
 if(car.mirror&&car.mirrorT>0){car.mirrorT-=1/60;c.save();c.globalAlpha=car.mirrorT*1.6;c.fillStyle='rgba(180,235,255,.6)';c.beginPath();c.ellipse(hx,hy+20,90,55,0,0,7);c.fill();c.restore();}
 if(d.sprite){drawSpriteBody(c,car);drawSnowCap(c,car);if(FW)FHW.draw(c,car,t,'mid');if(W2car)W2car(c,car,t);}else{SKIN=car.skin&&car.skin!=='std'?{k:car.skin,col:car.color}:null;d.draw(c,car.color,car);SKIN=null;}
 if(!d.sprite)d.wheels.forEach(w=>drawWheel(c,w[0],w[1],d.wheelR,car.wheelRot*car.f,d.rim));
 if(!FW&&(car.weapon==='cannon'||car.gadget==='cannon')&&!(IMG.w_cannon&&car.wp)){pipe(c,[[hx+28,hy+10],[hx+28,hy+30]],5);body3D(c,[[hx+16,hy-2],[hx+68,hy-2],[hx+68,hy+11],[hx+16,hy+11]],'#4a4f5c',4);circ(c,hx+20,hy+4,9,'#2a2d36',3);circ(c,hx+17,hy+1,2.5,'rgba(255,255,255,.5)',0);}
 if(!car.dead&&car.drv!=='none'){drawHead(c,hx,hy,hr,car.color,false,car.drv,car.acc);
  if(false){c.beginPath();c.arc(hx,hy,hr+2.5,Math.PI*1.02,Math.PI*1.98);c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.lineWidth=5.5;c.strokeStyle='#cfd5df';c.stroke();
   for(let i=0;i<3;i++){const a=Math.PI*(1.2+i*0.3);circ(c,hx+Math.cos(a)*(hr+2.5),hy+Math.sin(a)*(hr+2.5),1.8,'#6b7280',0);}}}
 if(car.gadget==='roof'){line(c,[[hx-16,hy+16],[hx-16,hy-hr-10]],'#555',5);line(c,[[hx+16,hy+16],[hx+16,hy-hr-10]],'#555',5);metal(c,[[hx-28,hy-hr-22],[hx+28,hy-hr-22],[hx+24,hy-hr-8],[hx-24,hy-hr-8]],4);c.fillStyle='#ffd23f';for(let x=-22;x<20;x+=12)c.fillRect(hx+x,hy-hr-18,6,6);}
 if(FW)FHW.draw(c,car,t,'over');else{
 if(car.gadget==='magnet'&&!(IMG.w_magnet&&car.wp)){const mx=hx+62,hy0=hoodY(car.d,mx-10),my=hy0-20;pipe(c,[[mx-10,my],[mx-10,hy0+4]],5);c.beginPath();c.arc(mx,my,12,Math.PI/2,Math.PI*1.5);c.lineWidth=13;c.strokeStyle=INK;c.stroke();c.lineWidth=8;c.strokeStyle='#e63946';c.stroke();
  rrect(c,mx-2,my-17,10,9,2,'#d9dce4',2.5);rrect(c,mx-2,my+8,10,9,2,'#d9dce4',2.5);}
 if(car.gadget==='rocketl'&&!(IMG.w_rocketl&&car.wp)){pipe(c,[[hx-30,hy+20],[hx-30,hy]],5);body3D(c,[[hx-56,hy-16],[hx-18,hy-24],[hx-15,hy-10],[hx-53,hy-2]],'#5b7a3a',4);circ(c,hx-17,hy-20,4,'#ff4b4b',2);circ(c,hx-16,hy-12,4,'#ff4b4b',2);}
 if(car.gadget==='laser'&&!(IMG.w_laser&&car.wp)){pipe(c,[[hx+26,hy+22],[hx+26,hy+6]],5);body3D(c,[[hx+14,hy-4],[hx+40,hy-4],[hx+40,hy+8],[hx+14,hy+8]],'#3a3f55',4);circ(c,hx+42,hy+2,5,car.lzC>0&&Math.floor(t*20)%2?'#ffffff':'#ff3b30',2);}
 if(car.gadget==='drill'&&car.gDef&&IMG.w_drill){const [sx,sy]=car.gDef;c.save();c.translate(sx-14,sy);c.rotate(0);wimg(c,'drill',0,0,58,0.25,0.5);c.restore();}
 else if(car.gadget==='drill'&&car.gDef){const [sx,sy]=car.gDef;pipe(c,[[sx-34,sy],[sx-12,sy]],7);metal(c,[[sx-14,sy-15],[sx+30,sy],[sx-14,sy+15]],3);c.save();pathPoly(c,[[sx-14,sy-15],[sx+30,sy],[sx-14,sy+15]]);c.clip();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=3;const o=(t*80)%12;for(let x=-36;x<44;x+=12){c.beginPath();c.moveTo(sx+x+o-10,sy-16);c.lineTo(sx+x+o,sy+16);c.stroke();}c.restore();}
 if(car.gadget==='flame'&&car.gDef&&IMG.w_flame){const [sx,sy]=car.gDef;wimg(c,'flame',sx-6,sy-4,64,0.55,0.55);}
 else if(car.gadget==='flame'&&car.gDef){const [sx,sy]=car.gDef;rrect(c,sx-36,sy-14,26,22,9,'#d23a2a',3);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(sx-32,sy-10,18,3);pipe(c,[[sx-12,sy-3],[sx+12,sy-3]],8);circ(c,sx+14,sy-3,5,'#333',2);}
 if(car.gadget==='hammer'&&car.hamJ){const W0=WART.hammer,s0=W0.s,[jx,jy]=car.hamJ;if(IMG.hammer_arm&&IMG.hammer_base){c.save();c.imageSmoothingEnabled=true;c.translate(jx,jy);c.drawImage(IMG.hammer_base,-W0.joint[0]*s0,-W0.joint[1]*s0,W0.size[0]*s0,W0.size[1]*s0);c.rotate(car.hamTh);
  if(car.hamSwing){c.globalAlpha=0.35;c.save();c.rotate(-0.25);c.drawImage(IMG.hammer_arm,-W0.joint[0]*s0,-W0.joint[1]*s0,W0.size[0]*s0,W0.size[1]*s0);c.restore();c.globalAlpha=1;}
  c.drawImage(IMG.hammer_arm,-W0.joint[0]*s0,-W0.joint[1]*s0,W0.size[0]*s0,W0.size[1]*s0);c.restore();}else{const [hx2,hy2]=car.hamHead;line(c,[[jx,jy],[hx2,hy2]],'#a0673a',7);circ(c,hx2,hy2,W0.headR,'#6b7180',4);}}
 if(car.gadget==='ram'&&car.gDef&&IMG.w_ram){const [sx,sy]=car.gDef;wimg(c,'ram',sx-10,sy,52,0.42,0.5);}
 else if(car.gadget==='ram'&&car.gDef){const [sx,sy]=car.gDef;metal(c,[[sx-26,sy-14],[sx-6,sy-14],[sx+18,sy],[sx-6,sy+14],[sx-26,sy+14]],4);
  metal(c,[[sx-6,sy-9],[sx+24,sy-2],[sx-6,sy+5]],3);}
 if(car.gadget==='saw'&&car.sawA&&IMG.saw_disc&&IMG.saw_mount){const W0=WART.saw,s0=W0.s;c.save();c.imageSmoothingEnabled=true;c.translate(car.sawA.ax+car.sawExt,car.sawA.ay);
  c.save();c.translate((W0.disc[0]-W0.anchor[0])*s0,0);c.rotate(car.sawRot);c.drawImage(IMG.saw_disc,-W0.R*s0,-W0.R*s0,2*W0.R*s0,2*W0.R*s0);
  if(car.sawSpin>15){c.globalAlpha=0.35;c.rotate(0.2);c.drawImage(IMG.saw_disc,-W0.R*s0,-W0.R*s0,2*W0.R*s0,2*W0.R*s0);c.globalAlpha=1;}c.restore();
  c.drawImage(IMG.saw_mount,-W0.anchor[0]*s0,-W0.anchor[1]*s0,W0.mount[0]*s0,W0.mount[1]*s0);c.restore();}
 else if(car.gadget==='saw'&&car.gDef){const [sx,sy]=car.gDef;pipe(c,[[sx-30,sy],[sx,sy]],6);c.save();c.translate(sx,sy);c.rotate(t*20);
  c.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,rr=i%2?20:27;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();
  const sg=c.createRadialGradient(-6,-6,2,0,0,27);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#8d939e');c.fillStyle=sg;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();circ(c,0,0,6,'#666',2);c.restore();}
 if(car.weapon==='saw'&&car.sawDefA&&IMG.saw_disc&&IMG.saw_mount&&car.gadget!=='saw'){const W0=WART.saw,s0=W0.s;c.save();c.imageSmoothingEnabled=true;c.translate(car.sawDefA.ax,car.sawDefA.ay);
  c.save();c.translate((W0.disc[0]-W0.anchor[0])*s0,0);c.rotate(t*24);c.drawImage(IMG.saw_disc,-W0.R*s0,-W0.R*s0,2*W0.R*s0,2*W0.R*s0);c.globalAlpha=0.35;c.rotate(0.2);c.drawImage(IMG.saw_disc,-W0.R*s0,-W0.R*s0,2*W0.R*s0,2*W0.R*s0);c.restore();
  c.drawImage(IMG.saw_mount,-W0.anchor[0]*s0,-W0.anchor[1]*s0,W0.mount[0]*s0,W0.mount[1]*s0);c.restore();}
 else if(car.weapon==='saw'&&car.sawDef&&!car.sawDefA){const [sx,sy]=car.sawDef;pipe(c,[[sx-30,sy],[sx,sy]],6);c.save();c.translate(sx,sy);c.rotate(t*20);
  c.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,rr=i%2?20:27;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();
  const sg=c.createRadialGradient(-6,-6,2,0,0,27);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#8d939e');c.fillStyle=sg;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();circ(c,0,0,6,'#666',2);c.restore();}}
 c.restore();
 if(car.weapon==='shield'&&!car.dead){const [wx,wy]=defToWorld(car,hx,hy);const R=30+Math.sin(t*8)*2;const g=c.createRadialGradient(wx-8,wy-10,2,wx,wy,R);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(90,200,255,.25)');c.beginPath();c.arc(wx,wy,R,0,Math.PI*2);c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle='rgba(160,240,255,.95)';c.stroke();}
}
function drawIndoor(c,t,x0,y0,x1,y1){if(G&&G.A)G.A.tvOn=1;
 const A=G.A,CR=G.arena.crowd;
 // трибуны
 const cheer=G.state==='ko'||G.state==='end';const fi=cheer?(Math.floor(t*6)%2?2:1):(Math.floor(t*2.5)%2);
 c.drawImage(CR.frames[fi],CR.X0,CR.Y0,CR.Wd,CR.Hd);
 c.fillStyle='#07050f';c.fillRect(x0,y0,x1-x0,CR.Y0-y0+2);
 // верхние ярусы трибун — арена продолжается вверх
 for(let k=1;k<8;k++){const ty=CR.Y0-k*(CR.Hd-60);if(ty+CR.Hd<y0)break;if(ty>y1)continue;c.drawImage(CR.frames[(fi+k)%3],CR.X0,ty,CR.Wd,CR.Hd-60);c.fillStyle='rgba(7,5,15,'+Math.min(0.75,0.22+k*0.09)+')';c.fillRect(x0,ty,x1-x0,CR.Hd-60);
  c.fillStyle='#1a1626';c.fillRect(x0,ty+CR.Hd-70,x1-x0,16);c.fillStyle='rgba(255,251,232,.35)';for(let x=-300;x<1900;x+=74)c.fillRect(x,ty+CR.Hd-66,48,4);}
 // полосы света на трибунах
 [CR.Y0+150,CR.Y0+300].forEach(yy=>{for(let x=-300;x<1900;x+=74){c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x-4,yy-4,56,14);c.fillStyle='rgba(255,251,232,.75)';c.fillRect(x,yy,48,5);}});
 // бортик и рекламные щиты
 c.fillStyle='#14101f';c.fillRect(x0,690,x1-x0,140);
 const ads=[['HEAD CRASH','#ff4b4b','#fff'],['ГАЗУЙ!','#ffd23f','#14141f'],['TURBO','#3d8bff','#fff'],['BOOM COLA','#2fbf71','#fff'],['ПО ГОЛОВЕ!','#b36bff','#fff'],['МОТОР-ШОУ','#ff8a2b','#14141f']];
 c.fillStyle='#2a2440';c.fillRect(x0,724,x1-x0,8);
 for(let i=0;i<9;i++){const ad=ads[(i+3)%ads.length],x=-120+i*230;rrect(c,x,734,214,46,5,ad[1],4);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+6,738,202,5);txt(c,ad[0],x+107,758,24,ad[2],'center',ad[2]==='#fff'?4:0);c.fillStyle='rgba(10,6,25,.35)';c.fillRect(x,734,214,46);}
 // ферма под потолком
 c.fillStyle='#1a1626';c.fillRect(x0,30,x1-x0,46);
 c.strokeStyle='#6b6680';c.lineWidth=6;c.beginPath();c.moveTo(x0,34);c.lineTo(x1,34);c.moveTo(x0,72);c.lineTo(x1,72);
 for(let x=-400;x<2000;x+=56){c.moveTo(x,34);c.lineTo(x+28,72);c.lineTo(x+56,34);}c.stroke();
 c.strokeStyle='#38334a';c.lineWidth=3;c.beginPath();c.moveTo(x0,78);c.lineTo(x1,78);c.stroke();
 // табло-экран с прямой трансляцией
 line(c,[[700,76],[700,118]],'#6b6680',5);line(c,[[900,76],[900,118]],'#6b6680',5);
 rrect(c,622,112,356,196,10,'#2a2638',5);
 c.save();c.beginPath();c.rect(636,124,328,172);c.clip();c.imageSmoothingEnabled=false;c.drawImage(tv,636,124,328,184);
 c.fillStyle='rgba(0,0,0,.25)';for(let y=124;y<296;y+=6)c.fillRect(636,y,328,2);
 c.fillStyle='rgba(120,200,255,.12)';c.fillRect(636,124,328,172);c.restore();
 c.fillStyle='#ff3b30';c.beginPath();c.arc(650,138,5,0,7);c.fill();txt(c,'LIVE',660,139,14,'#fff','left',0);
 // прожекторы с лучами
 c.save();c.globalCompositeOperation='lighter';
 [[160,0.5],[520,1.7],[1080,2.6],[1440,3.9]].forEach(([lx,ph])=>{const a=Math.sin(t*0.7+ph)*0.35,len=900,ex=lx+Math.sin(a)*len,ey=80+Math.cos(a)*len;
  const g=c.createLinearGradient(lx,80,ex,ey);g.addColorStop(0,A.beam+'0.30)');g.addColorStop(1,A.beam+'0)');c.fillStyle=g;
  const px=Math.cos(a)*170,py=-Math.sin(a)*170;c.beginPath();c.moveTo(lx-10,80);c.lineTo(lx+10,80);c.lineTo(ex+px,ey+py);c.lineTo(ex-px,ey-py);c.closePath();c.fill();});
 c.restore();
 [[160,0.5],[520,1.7],[1080,2.6],[1440,3.9]].forEach(([lx])=>{rrect(c,lx-16,70,32,22,5,'#3b3650',4);circ(c,lx,90,9,'#fff7c2',3);});
 // пиротехника на стенах
 [[40,1],[1560,-1]].forEach(([wx,dir])=>{const x=wx+dir*2;rrect(c,dir>0?x:x-34,470,34,44,5,'#4a4560',4);c.fillStyle='#ffd23f';c.fillRect(dir>0?x+6:x-28,476,22,6);circ(c,dir>0?x+17:x-17,500,7,'#222',3);});
}
function drawIceBg(c,t,x0,y0,x1,y1){
 for(let i=0;i<3;i++){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.28;c.fillStyle=i===1?'#b06bff':'#3dffb0';c.beginPath();c.moveTo(x0,140+i*50);
  for(let x=x0;x<=x1;x+=30)c.lineTo(x,140+i*50+Math.sin(x*0.006+t*0.5+i)*40);for(let x=x1;x>=x0;x-=30)c.lineTo(x,220+i*50+Math.sin(x*0.006+t*0.5+i)*40+Math.sin(x*0.02+t)*12);c.fill();c.restore();}
 G.arena.deco.stars.forEach(([x,y,r],i)=>{if(y>420)return;c.globalAlpha=0.4+0.4*Math.sin(t*2+i);c.fillStyle='#fff';c.fillRect(x,y,r*1.5,r*1.5);});c.globalAlpha=1;
 c.fillStyle='#c9def5';c.beginPath();c.moveTo(x0,700);for(let x=x0;x<=x1;x+=60){const k=Math.abs(((x+400)%360)-180)/180;c.lineTo(x,380+k*200);}c.lineTo(x1,820);c.lineTo(x0,820);c.fill();
 c.fillStyle='#ffffff';c.beginPath();c.moveTo(x0,700);for(let x=x0;x<=x1;x+=60){const k=Math.abs(((x+400)%360)-180)/180;c.lineTo(x,380+k*200);}c.lineTo(x1,520);c.lineTo(x0,520);c.fill();
 c.fillStyle='#8fb2d8';c.beginPath();c.moveTo(x0,820);for(let x=x0;x<=x1;x+=40)c.lineTo(x,620-Math.sin(x*0.007+1)*50);c.lineTo(x1,820);c.fill();
 [[250,330],[1350,330]].forEach(([x,y])=>{line(c,[[x-50,y+70],[x-50,y+210]],'#2a3e66',8);line(c,[[x+50,y+70],[x+50,y+210]],'#2a3e66',8);rrect(c,x-90,y-10,180,90,8,lgrad(c,y,y+80,[[0,'#3b2a8a'],[1,'#22185a']]),5);
  txt(c,'FALL',x,y+18,30,'#e8e6ff','center',4);txt(c,'HEAD',x,y+50,30,'#ff9a4a','center',4);for(let i=0;i<7;i++)poly(c,[[x-84+i*26,y-10],[x-74+i*26,y-10],[x-79+i*26,y+6+(i%2)*8]],'#e8f6ff',2);});
 c.fillStyle='#ffffff';for(let i=0;i<90;i++){const x=((i*97+t*(18+i%3*10))%1900)-150,y=((i*53+t*(40+i%4*12))%960)-40;c.fillRect(x,y,3+i%3*2,3+i%3*2);}
}
function drawVolcanoBg(c,t,x0,y0,x1,y1){
 const gl=(G.hz&&G.hz.glow>0)?G.hz.glow/1.8:0;
 c.fillStyle='#2a0d10';c.beginPath();c.moveTo(x0,620);for(let x=x0;x<=x1;x+=50)c.lineTo(x,420+Math.abs(Math.sin(x*0.005))*160);c.lineTo(x1,820);c.lineTo(x0,820);c.fill();
 c.fillStyle='#1c0808';c.beginPath();c.moveTo(420,760);c.lineTo(700,250);c.lineTo(900,250);c.lineTo(1180,760);c.fill();
 const vg=c.createRadialGradient(800,250,10,800,250,260+gl*120);vg.addColorStop(0,'rgba(255,170,50,'+(0.8+gl*0.2)+')');vg.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=vg;c.beginPath();c.arc(800,250,380,0,7);c.fill();
 c.fillStyle='#ff6a1a';c.beginPath();c.moveTo(712,250);c.lineTo(750,380);c.lineTo(785,290);c.lineTo(820,440);c.lineTo(856,280);c.lineTo(888,250);c.fill();
 c.fillStyle='rgba(70,60,60,.55)';for(let i=0;i<6;i++){const k=((t*0.15+i/6)%1);circ(c,800+Math.sin(i*2)*60*k,250-k*260,40+k*70,'rgba(70,60,60,'+(0.5*(1-k))+')',0);}
 if(gl>0){for(let i=0;i<6;i++){const k=(t*2+i/6)%1;c.fillStyle='#ffd23f';c.fillRect(800+Math.sin(i*1.7)*200*k,250-Math.sin(k*Math.PI)*160,6,6);}}
 for(let i=0;i<50;i++){const y=900-((i*71+t*(50+i%5*15))%900),x=((i*131)%1700)-50+Math.sin(t*2+i)*14;c.fillStyle=i%2?'#ff8a2b':'#9a8a86';c.fillRect(x,y,5,5);}
}
function drawFactoryBg(c,t,x0,y0,x1,y1){
 c.fillStyle='#1d1820';c.fillRect(x0,y0,x1-x0,830-y0);
 for(let x=-200;x<1900;x+=260){rrect(c,x,170,180,240,6,'#14161f',4);c.fillStyle='rgba(90,140,255,.28)';c.fillRect(x+8,178,164,224);c.strokeStyle='#2a2d3a';c.lineWidth=5;c.beginPath();c.moveTo(x+90,178);c.lineTo(x+90,402);c.moveTo(x+8,290);c.lineTo(x+172,290);c.stroke();}
 for(let x=-130;x<1900;x+=260){c.fillStyle='#2e2a36';c.fillRect(x,90,46,740);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x+30,90,16,740);}
 line(c,[[x0,140],[x1,140]],'#4a3f3a',14);line(c,[[x0,450],[x1,450]],'#4a3f3a',10);
 for(let x=-100;x<1900;x+=200){circ(c,x,140,9,'#ff9a3a',3);const g=c.createRadialGradient(x,150,4,x,150,90);g.addColorStop(0,'rgba(255,160,60,.35)');g.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=g;c.beginPath();c.arc(x,150,90,0,7);c.fill();}
 rrect(c,x0,620,x1-x0,40,0,'#2a2630',0);c.fillStyle='#3a3540';for(let x=x0-((t*60)%40);x<x1;x+=40)c.fillRect(x,626,20,4);
 for(let x=-300;x<1900;x+=170){const xx=x+((t*60)%170);rrect(c,xx,586,60,34,3,['#a8401a','#3a5a8a','#6b7a3a'][Math.abs(Math.round(x/170))%3],3);}
 c.save();c.beginPath();c.rect(x0,700,x1-x0,26);c.clip();c.fillStyle='#ffd23f';c.fillRect(x0,700,x1-x0,26);c.fillStyle=INK;for(let x=Math.floor(x0/40)*40;x<x1;x+=40){c.beginPath();c.moveTo(x,726);c.lineTo(x+20,726);c.lineTo(x+40,700);c.lineTo(x+20,700);c.fill();}c.restore();
 if(Math.random()<0.3)G.parts&&G.parts.length<400&&G.parts.push({x:rnd(100,1500),y:450,vx:rnd(-100,100),vy:rnd(-200,-50),life:0.4,max:0.4,col:'#ffd23f',size:3,grav:900});
}
const BG_JPG=new Set(["arena", "arena_sky", "arena_top", "canyon", "canyon_sky", "canyon_top", "city", "city_sky", "city_top", "factory", "factory_top", "harbor", "harbor_sky", "harbor_top", "iceworld", "iceworld_sky", "iceworld_top", "jungle", "jungle_sky", "jungle_top", "koth", "koth_sky", "koth_top", "mesa", "mesa_sky", "mesa_top", "moon", "moon_sky", "moon_top", "soccer", "soccer_sky", "valley", "valley_sky", "valley_top", "volcano", "volcano_sky", "volcano_top", "waves", "waves_sky", "waves_top"]);const BGS={},BGF={};function bgImg(k){if(BGS[k]!==undefined)return BGS[k];BGS[k]=null;const im=new Image();im.onerror=()=>{BGF[k]=1;};im.onload=()=>{BGS[k]=im;if(typeof THUMBS!=='undefined')Object.keys(ARENAS).forEach(a=>{if(ARENAS[a].bg===k)delete THUMBS[a];});};im.src='assets/bg/'+k+(BG_JPG.has(k)?'.jpg':'.png');return null;}
setTimeout(()=>{if(typeof G!=='undefined'&&G&&G.A&&G.A.bg)bgImg(G.A.bg);},0); // только фон текущей карты: остальные грузятся, когда нужны
const GLOWS={};function glowSpr(col){if(GLOWS[col])return GLOWS[col];const o=document.createElement('canvas');o.width=o.height=64;const x=o.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);GLOWS[col]=o;return o;}
const BG_ANIM={"canyon":{"w":1152,"h":768,"L":[[91,280,9,"#fd695c"],[101,66,8,"#ed9534"],[892,481,15,"#ee583e"],[155,124,16,"#ef7a18"],[105,150,8,"#fe7862"],[527,205,7,"#e2514f"],[701,165,9,"#e34d47"],[899,159,8,"#e24e4a"],[488,560,10,"#e64f3d"],[91,116,11,"#eaa02c"],[850,559,16,"#de5b4c"],[497,559,8,"#e75640"],[565,548,12,"#f4593e"],[208,487,11,"#e93b12"],[196,353,13,"#fbdc07"],[93,97,8,"#f1b661"],[217,272,10,"#ff7800"],[103,279,14,"#ee5252"],[256,299,7,"#ffad09"],[128,168,7,"#e64c60"],[117,257,9,"#fd9148"],[258,284,16,"#fa8514"],[164,158,16,"#dd4d59"],[103,296,14,"#fb9f03"],[798,125,7,"#e14c47"],[83,209,16,"#ec5b5d"],[1040,362,8,"#f16e13"],[97,235,8,"#ffb038"],[452,458,16,"#cd4748"],[1021,278,16,"#c23b0d"],[948,426,16,"#ffa543"],[1078,410,12,"#ff7426"],[855,549,7,"#e2554d"],[218,317,10,"#f3821a"],[372,525,10,"#e2554a"],[1026,365,12,"#fbde60"],[233,317,15,"#c63f06"],[209,278,9,"#ffa714"],[109,94,8,"#f08d3a"],[591,202,7,"#e25150"],[1037,420,16,"#ff7716"],[129,65,7,"#e77e1d"],[161,101,7,"#f56605"],[118,166,9,"#f7862e"],[1048,482,7,"#e33418"]],"B":[],"F":[[1060,173,80,60]]},"city":{"w":1152,"h":768,"L":[[685,308,9,"#73b2f3"],[605,270,10,"#2aa0fc"],[1010,195,8,"#ee74ea"],[998,382,9,"#cc32f0"],[519,417,10,"#0ebef3"],[636,382,9,"#ff50fc"],[360,465,10,"#02bbe6"],[124,409,8,"#f613ad"],[227,405,9,"#5b75e7"],[729,323,10,"#f97bec"],[1062,311,9,"#68f8fa"],[525,403,9,"#7d85fb"],[321,481,10,"#7a97f2"],[530,371,9,"#1ccdf5"],[250,174,9,"#00f5fc"],[1005,314,13,"#9b4ae6"],[1084,271,15,"#bcffff"],[269,269,10,"#25b1ef"],[502,567,11,"#a869f7"],[1054,270,10,"#00cae8"],[799,498,13,"#4bfbfd"],[476,495,10,"#37c1ff"],[552,566,7,"#2cc6ee"],[129,132,7,"#ff7dc8"],[88,496,8,"#e447bb"],[815,76,7,"#84bff4"],[186,387,9,"#f920b6"],[43,372,9,"#f36f29"],[227,299,11,"#16e7fa"],[235,402,11,"#5171ea"],[505,464,16,"#e210b8"],[674,506,11,"#30f9fe"],[137,504,8,"#e3186f"],[734,384,13,"#8cfafd"],[639,356,10,"#645be6"],[725,317,16,"#f013d2"],[67,366,16,"#f51b78"],[773,403,12,"#fa6af7"],[1010,182,11,"#ff69eb"],[744,404,11,"#84f0fa"],[132,133,8,"#ff77cf"],[255,387,13,"#45f2fc"],[684,334,7,"#36c3ef"],[739,281,8,"#70ddf5"],[5,240,14,"#fe7099"]],"B":[[848,496,120],[836,373,120],[95,320,120],[814,114,120],[560,504,120],[273,522,120],[461,426,120],[98,333,120],[928,132,120],[398,338,120],[328,279,120],[277,432,120],[865,76,111],[196,423,111]],"M":1},"jungle":{"w":1152,"h":768,"L":[[242,381,9,"#e3944a"],[931,255,12,"#f0eb18"],[111,293,12,"#fffb71"],[103,89,16,"#fea101"],[1127,426,8,"#e8eb04"],[999,222,8,"#fce801"],[52,452,16,"#f2f907"],[888,276,8,"#d4e40a"],[815,219,16,"#fce841"],[1089,469,10,"#ffbf23"],[1090,503,10,"#efc234"],[1118,177,12,"#f1e500"],[944,249,15,"#f2e00a"],[429,60,14,"#ffff01"],[39,154,14,"#fb9a00"],[902,178,10,"#f89e48"],[818,261,8,"#f5b351"],[93,88,9,"#e78600"],[51,427,9,"#fff765"],[797,249,16,"#f9d13c"],[306,466,13,"#ec9e4d"],[924,377,7,"#d9e704"],[391,343,11,"#ffbd13"],[97,528,16,"#f2ea00"],[665,182,9,"#fbe977"],[412,10,8,"#faf302"],[38,213,13,"#f3b900"],[193,19,7,"#c9b900"],[75,478,8,"#e19a3c"],[247,539,8,"#d8da0b"],[1057,253,16,"#f29e1f"],[914,201,9,"#ed9649"],[332,555,9,"#e6ab4d"],[1143,339,10,"#94700f"],[932,353,12,"#cbdf20"],[37,509,10,"#ffff03"],[713,172,8,"#fff689"],[554,3,8,"#53b8e7"],[709,174,7,"#fbdc2b"],[683,179,10,"#efdf45"],[1021,137,14,"#f3ec17"],[312,133,16,"#fee78c"],[1040,534,10,"#fff40b"],[438,475,11,"#dae403"],[352,168,9,"#fbf904"]],"B":[],"W":[[714,384,42,146],[484,422,40,116]]},"valley":{"w":1152,"h":768,"L":[[899,192,8,"#4065e2"],[847,190,11,"#fb9ad0"],[73,477,7,"#8a8af9"],[1093,265,11,"#836cf8"],[151,183,9,"#454ee5"],[852,547,11,"#8aaaff"],[835,198,16,"#f277c9"],[240,430,11,"#fddd88"],[104,312,16,"#f98333"],[425,397,8,"#3e6ce9"],[389,518,16,"#4278ee"],[1112,372,9,"#eba265"],[1059,421,8,"#8ca1fc"],[127,338,13,"#fa7a32"],[152,271,7,"#e55729"],[425,252,8,"#4b5aeb"],[119,195,8,"#4b4ce2"],[161,259,13,"#ffdf4e"],[184,323,11,"#d05204"],[223,266,9,"#a389fd"],[392,553,12,"#7c9af8"],[791,212,10,"#fa84ce"],[664,323,7,"#4d91f4"],[972,216,10,"#5b7cea"],[210,250,12,"#8657f5"],[780,252,7,"#7d4ee2"],[80,348,8,"#6a87e5"],[530,209,7,"#5058e1"],[344,14,7,"#8d91fb"],[1062,288,10,"#6f86ed"],[889,504,16,"#3c77e7"],[1001,321,13,"#2b64e3"],[156,566,8,"#8e9ffc"],[843,198,7,"#e971dd"],[1037,191,10,"#5d92f9"],[415,218,10,"#f676c0"],[44,146,8,"#f68522"],[550,258,12,"#eb70e2"],[53,207,10,"#5150e1"],[112,506,16,"#5475f5"],[864,359,13,"#4e87ee"],[617,281,10,"#fa83da"],[726,55,7,"#03e2c2"],[357,550,9,"#8587fd"],[609,421,7,"#5279e7"]],"B":[],"S":[[178,158,"#e8ecf5",0.8]],"W":[[766,384,30,70]]},"volcano":{"w":1152,"h":768,"L":[[416,313,14,"#ffff10"],[158,558,8,"#e51c07"],[474,486,8,"#e34c3d"],[115,500,8,"#ff6616"],[112,420,11,"#fd3d0a"],[957,331,9,"#e7261c"],[31,465,8,"#f4795f"],[951,517,7,"#fe5916"],[642,553,10,"#ff2f01"],[589,206,7,"#e31e17"],[456,354,7,"#e22218"],[752,321,13,"#f8850a"],[849,342,7,"#e2221f"],[1129,428,14,"#f82504"],[509,250,10,"#e4170c"],[10,536,13,"#ee6401"],[852,505,8,"#fc330b"],[817,481,13,"#f32e10"],[697,546,7,"#fa300e"],[678,409,8,"#fc331b"],[225,513,8,"#ff7b13"],[529,307,10,"#ffd102"],[943,482,8,"#ff5928"],[122,325,8,"#ff8e08"],[1122,418,8,"#fe3a0a"],[531,315,7,"#ff8c01"],[1129,339,7,"#fc4008"],[1117,416,10,"#e82412"],[489,234,9,"#eb2504"],[864,445,16,"#fc440a"],[732,329,8,"#f7820a"],[412,352,9,"#e4201a"],[443,537,9,"#ea3e02"],[200,375,7,"#e2271f"],[1024,326,13,"#e2251d"],[473,346,10,"#ee2c16"],[1137,399,10,"#f83800"],[535,421,7,"#f93900"],[747,548,7,"#f73c20"],[1138,504,9,"#ff4b17"],[190,444,8,"#cd661d"],[149,525,16,"#b76004"],[147,514,8,"#e26511"],[636,388,8,"#ec1e06"],[418,518,7,"#f17502"]],"B":[[605,497,120],[615,289,120],[1029,531,120],[857,556,120],[204,573,102],[75,517,99],[619,579,99],[527,581,95],[102,569,90],[442,490,90],[1102,453,71],[350,449,70],[439,573,65],[651,361,59]],"S":[[599,280,"#5a4a4a",1.6],[599,280,"#ff9a4a",0.0]]},"iceworld":{"w":1152,"h":768,"L":[[718,562,7,"#86b1f8"],[562,388,16,"#017dee"],[845,350,13,"#027be9"],[178,168,10,"#4e98f3"],[1144,332,15,"#65a2f4"],[905,469,9,"#579bf8"],[162,188,13,"#73acfc"],[162,540,9,"#669bf9"],[802,443,14,"#016ce3"],[246,447,13,"#3196f8"],[270,444,7,"#3081e3"],[796,425,8,"#0070e6"],[991,405,11,"#39a9f8"],[1140,159,7,"#016fe6"],[1029,192,7,"#57b5e2"],[1083,566,16,"#6da5fe"],[23,421,8,"#7daefa"],[469,242,9,"#2763e5"],[10,286,11,"#0b71e5"],[140,350,7,"#036af5"],[1113,28,15,"#58a1f9"],[447,369,9,"#7df6fb"],[1008,471,8,"#88bdfa"],[980,283,8,"#00a3f9"],[1032,264,8,"#40a3fc"],[77,84,16,"#204eb4"],[678,415,16,"#86d4fd"],[862,545,11,"#8ab6fc"],[238,380,15,"#348af8"],[258,228,7,"#68a3fb"],[808,434,8,"#006de7"],[762,310,11,"#0c63e5"],[713,485,8,"#84bffc"],[321,139,7,"#6479ee"],[495,248,12,"#3589f8"],[723,390,16,"#3fa7fd"],[1037,353,7,"#3e85e7"],[582,278,8,"#4b7aea"],[320,178,9,"#2f61e0"],[719,414,10,"#0d6fcc"],[126,385,8,"#0075eb"],[26,211,13,"#5087eb"],[648,330,16,"#087af9"],[691,431,7,"#0697ed"],[59,280,9,"#87f2fd"]],"B":[]},"moon":{"w":1152,"h":768,"L":[[640,352,16,"#7e7dfc"],[618,385,8,"#e88b49"],[96,245,7,"#7f6cf0"],[509,134,7,"#890eee"],[792,265,9,"#798bf4"],[876,107,8,"#1c6ef8"],[578,372,7,"#4a4bd3"],[201,132,8,"#efd45d"],[857,63,16,"#267efe"],[1130,85,7,"#ae51e5"],[212,287,9,"#582bcd"],[234,329,9,"#fc9656"],[854,204,16,"#637ff3"],[137,441,16,"#fdf874"],[337,240,16,"#7680fd"],[451,130,10,"#fc72f9"],[493,89,8,"#f03fe9"],[555,136,7,"#762fef"],[53,167,16,"#fcfdd0"],[113,252,8,"#6b69e2"],[929,92,7,"#305aea"],[842,308,7,"#3b4de4"],[744,387,15,"#6772ee"],[489,231,8,"#e20f0b"],[840,68,15,"#1270f6"],[763,205,8,"#7d93f0"],[863,203,7,"#536bdb"],[575,366,9,"#637dec"],[949,164,7,"#737ef6"],[355,246,9,"#79b8fe"],[177,232,16,"#ec8305"],[664,390,16,"#f67f45"],[184,452,7,"#de5b07"],[844,216,10,"#757ef9"],[267,449,11,"#e67947"],[223,206,10,"#f89938"],[883,151,7,"#27d0f7"],[142,178,7,"#8a80fc"],[342,233,12,"#5ca5fa"],[776,128,16,"#2671fd"],[230,290,8,"#ec7219"],[212,321,10,"#ed6f1f"],[313,228,16,"#647af8"],[969,104,16,"#3842a8"],[328,230,16,"#86bbff"]],"B":[],"F":[[976,318,66,46]],"M":2},"arena":{"w":1152,"h":768,"L":[[576,475,7,"#e61348"],[315,367,8,"#fda475"],[1105,409,8,"#ea376b"],[473,528,9,"#ff8048"],[242,304,7,"#d835ed"],[17,392,8,"#fd4c4c"],[118,513,10,"#f96b49"],[1121,292,8,"#5f01e2"],[184,476,12,"#f64a0d"],[464,477,8,"#ec2b75"],[428,44,7,"#8301eb"],[564,337,8,"#cd0ce9"],[189,343,8,"#f5690b"],[1032,513,10,"#fa5657"],[825,446,7,"#ec7941"],[1129,497,9,"#ff5f57"],[663,503,9,"#e62e00"],[409,528,10,"#fa6150"],[985,519,9,"#e66c65"],[693,35,9,"#ba33ff"],[1119,500,8,"#f8897b"],[154,386,7,"#f68728"],[643,474,8,"#e52e6f"],[652,530,8,"#eb6b6a"],[474,224,16,"#a901ef"],[693,283,11,"#ef276b"],[510,503,11,"#f34c23"],[40,404,7,"#f6432e"],[185,102,7,"#af30e5"],[618,534,7,"#fc3f57"],[191,341,7,"#f9c789"],[1010,514,11,"#e85846"],[1000,434,7,"#f6474c"],[485,222,13,"#9e02ea"],[532,316,7,"#7712e2"],[166,385,10,"#f5993b"],[1145,393,9,"#f13c48"],[1114,362,13,"#fddaa7"],[480,353,14,"#6b02e9"],[8,500,10,"#fc6c66"],[47,287,13,"#7d05f8"],[961,439,8,"#f53881"],[68,517,7,"#ff8b82"],[1011,470,11,"#faaf82"],[339,411,8,"#e23564"]],"B":[[90,114,90],[246,216,70],[899,216,70],[1065,114,90]],"M":3},"waves":{"w":1152,"h":768,"L":[[36,230,11,"#c99965"],[1096,215,8,"#ec6136"],[547,459,7,"#f36a16"],[902,428,12,"#f47226"],[470,205,7,"#e2542d"],[1083,383,9,"#f88135"],[83,229,8,"#e87d22"],[261,180,10,"#e3502c"],[25,296,16,"#fa841a"],[446,454,13,"#ff821d"],[137,446,11,"#f28322"],[857,363,8,"#ffb234"],[941,415,9,"#ef7a25"],[1115,386,8,"#ea701e"],[454,379,16,"#f15716"],[895,562,14,"#ff9700"],[1063,228,8,"#f67e19"],[918,459,12,"#ffbf5d"],[665,374,7,"#ea592e"],[1017,380,7,"#d85716"],[667,365,12,"#e5572b"],[211,323,7,"#e3521e"],[111,398,16,"#9d6c27"],[248,355,8,"#ed5b21"],[1113,352,7,"#f88d1a"],[74,416,16,"#fb8c28"],[238,421,7,"#e77410"],[55,265,13,"#fc912b"],[32,15,9,"#e05d3f"],[926,466,16,"#fbce86"],[854,352,7,"#fa7d26"],[436,557,7,"#e8a06a"],[1035,566,8,"#f79004"],[66,242,9,"#ee6e1b"],[1103,222,9,"#eb6234"],[738,391,12,"#f5bb80"],[78,127,16,"#db542e"],[1099,268,8,"#fa7a36"],[1087,253,7,"#ff8d10"],[859,478,10,"#f26a1d"],[618,526,9,"#e9a364"],[404,401,7,"#e85726"],[1127,45,7,"#e44835"],[288,371,16,"#ce502e"],[327,469,7,"#c25514"]],"B":[[90,186,60],[1071,240,60]],"M":4},"harbor":{"w":1152,"h":768,"L":[[37,517,13,"#ffdf7f"],[1126,522,10,"#edc378"],[376,420,8,"#77410d"],[635,306,7,"#f09241"],[550,448,9,"#fee45b"],[1074,284,16,"#f8fff0"],[41,528,15,"#dc6421"],[975,303,8,"#f6b139"],[159,245,9,"#e88d63"],[208,271,10,"#e68014"],[779,461,11,"#efb50a"],[339,491,8,"#f0890c"],[1106,366,8,"#ffee6d"],[1007,533,8,"#ffec83"],[450,408,9,"#f89710"],[956,303,14,"#f26612"],[18,277,7,"#ffa24f"],[974,307,9,"#f37a14"],[290,337,16,"#f25b2b"],[1041,435,12,"#ffe38c"],[228,277,7,"#ffe40e"],[534,483,8,"#f17e06"],[766,523,8,"#f29e05"],[238,402,8,"#f7c31e"],[72,245,8,"#fec218"],[996,368,8,"#ea4730"],[1125,366,8,"#f3a40b"],[31,520,9,"#ffda8e"],[1052,334,16,"#fcec73"],[1059,427,16,"#e1a858"],[522,401,16,"#fbfff5"],[498,523,8,"#f78407"],[1097,544,7,"#ecca5a"],[892,377,11,"#fdbb09"],[178,534,16,"#ecad5a"],[989,373,11,"#f75638"],[41,330,14,"#ffb503"],[1102,339,16,"#fdd820"],[505,401,9,"#f19b21"],[4,300,7,"#e9a20e"],[793,461,10,"#f7ac08"],[1019,492,16,"#f59e3a"],[1123,378,8,"#f3ae5e"],[203,280,10,"#fcac0c"],[1066,398,16,"#ffe333"]],"B":[[81,105,60],[1080,156,60],[615,312,40]],"M":5,"LH":[831,330]},"mesa":{"w":1152,"h":768,"L":[[865,443,11,"#ef994b"],[1120,369,14,"#e56636"],[354,243,9,"#ee5030"],[861,155,12,"#f04158"],[846,361,13,"#ef5e1d"],[657,516,7,"#d4494d"],[1058,472,7,"#fa4a0a"],[941,442,9,"#ff873e"],[587,256,13,"#fb4539"],[840,429,10,"#e7767e"],[55,382,15,"#f7aa77"],[257,335,7,"#ed6d7d"],[7,367,8,"#eb8b0b"],[1140,395,8,"#e58606"],[1113,369,16,"#fcc222"],[229,345,8,"#f15e3c"],[87,413,8,"#ec8a70"],[794,474,8,"#ec4e38"],[592,345,11,"#e6802c"],[6,491,9,"#ffec9b"],[376,261,9,"#f44a4d"],[987,440,16,"#ea9e45"],[364,244,16,"#f9601b"],[1104,524,15,"#f9af76"],[757,416,14,"#f1716f"],[151,527,12,"#ed9b4f"],[1006,510,16,"#ff9809"],[798,339,8,"#e6474f"],[69,488,16,"#f5a10b"],[521,559,7,"#ff6611"],[179,84,10,"#e33a73"],[1090,447,10,"#de7256"],[1053,328,10,"#ffd758"],[972,458,16,"#febe26"],[81,213,10,"#e5a26f"],[799,219,10,"#e94245"],[32,226,16,"#e0486a"],[536,228,8,"#ef434c"],[161,530,8,"#f2a15c"],[689,496,10,"#e0474c"],[430,280,16,"#9c2d4c"],[760,178,9,"#e44063"],[762,441,15,"#ff9927"],[224,107,9,"#de376f"],[317,215,8,"#ed3f44"]],"B":[[779,290,120],[212,481,120],[522,497,114],[459,273,110],[867,507,86],[161,378,84],[713,192,84],[52,313,82],[986,301,81],[1000,397,76],[788,243,75],[491,441,74]],"S":[[48,300,"#ff9a4a",0],[999,384,"#ff9a4a",0],[48,296,"#5a4a4a",0.7],[999,380,"#5a4a4a",0.7]]}};
// оживление фонов: мигающие огни, пульс лавы, сияние, развевающийся флаг
function bgAnim(c,n,im,ww,hh,top,t){const D=BG_ANIM[n];if(!D)return;const kx=ww/D.w,ky=hh/D.h;
 c.save();c.globalCompositeOperation='lighter';
 D.L.forEach(([x,y,r,col],i)=>{const a=0.5+0.5*Math.sin(t*(1.6+(i%5)*0.7)+i*1.7);if(a<0.35)return;const X=x*kx,Y=top+y*ky,R=r*kx*1.6;c.globalAlpha=(a-0.35)*1.2;c.drawImage(glowSpr(col),X-R,Y-R,R*2,R*2);});
 (D.B||[]).forEach(([x,y,r],i)=>{const a=0.5+0.5*Math.sin(t*1.3+i);const X=x*kx,Y=top+y*ky,R=r*kx;c.globalAlpha=(0.35+a*0.45)*0.55;c.drawImage(glowSpr(n==='city'?'#ff50dc':(n==='arena'||n==='waves'||n==='harbor')?'#fff6d0':'#ff9628'),X-R,Y-R,R*2,R*2);});
 if(n==='valley'||n==='iceworld'){c.globalAlpha=0.18+0.12*Math.sin(t*0.9);const g=c.createLinearGradient(0,top,0,top+hh*0.45);g.addColorStop(0,'rgba(80,255,180,0)');g.addColorStop(0.5,'rgba(80,255,180,.5)');g.addColorStop(1,'rgba(160,80,255,0)');c.fillStyle=g;c.fillRect(0,top,ww,hh*0.45);}
 c.restore();
 // дым из вулкана / трубы (без состояния — по времени)
 (D.S||[]).forEach(([sx,sy,col,big])=>{const X=sx*kx,Y=top+sy*ky;if(big===0){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const ph=(t*0.55+i/10)%1;c.globalAlpha=(1-ph)*0.9;c.fillStyle=i%2?'#ffd23f':'#ff6a1a';c.fillRect(X+Math.sin(i*2.3+t)*30*ph*kx,Y-ph*160*ky,4,4);}c.restore();return;}
  for(let i=0;i<9;i++){const ph=(t*0.07*(big>1?1:1.6)+i/9)%1,r=(10+ph*60*big)*kx;c.globalAlpha=(1-ph)*0.45*(ph<0.1?ph*10:1);c.fillStyle=col;c.beginPath();c.arc(X+Math.sin(ph*4+i)*18*big*kx+ph*40*kx,Y-ph*260*big*ky,r,0,7);c.fill();}c.globalAlpha=1;});
 // водопады: бегущие блики
 (D.W||[]).forEach(([wx,wy,w,h])=>{const X=wx*kx,Y=top+wy*ky,Wd=w*kx,Hh=h*ky;c.save();c.beginPath();c.rect(X,Y,Wd,Hh);c.clip();c.fillStyle='rgba(255,255,255,.55)';
  for(let i=0;i<8;i++){const ph=((t*0.9+i/8)%1);c.fillRect(X+((i*37)%Math.max(4,w))*kx,Y+ph*Hh-10*ky,2.2*kx,12*ky);}c.restore();
  c.save();c.globalAlpha=0.35+0.2*Math.sin(t*3);c.fillStyle='#ffffff';c.beginPath();c.ellipse(X+Wd/2,Y+Hh,Wd*0.8,8*ky,0,0,7);c.fill();c.restore();});
 // движущиеся огни: летающие машины в городе, спутник на Луне
 if(D.M===1){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const ph=((t*0.05*(1+i*0.3)+i*0.23)%1),X=(i%2?ph:1-ph)*ww,Y=top+hh*(0.18+i*0.06);c.globalAlpha=0.9;c.drawImage(glowSpr(i%2?'#ff4bd8':'#4bf0ff'),X-10,Y-10,20,20);c.fillStyle='#fff';c.fillRect(X-2,Y-1,4,2);}c.restore();}
 if(D.M===3){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const sd=Math.floor(t*3+i*7.3);const r1=((sd*9301+49297)%233280)/233280,r2=((sd*4271+1237)%233280)/233280;if(((t*3+i*7.3)%1)>0.18)continue;c.globalAlpha=0.9;c.drawImage(glowSpr('#ffffff'),r1*ww-9,top+hh*(0.4+r2*0.22)-9,18,18);}c.restore();}
 if(D.M===4){c.save();c.fillStyle='rgba(240,200,140,.55)';for(let i=0;i<26;i++){const ph=((t*0.06*(1+(i%4)*0.4)+i*0.137)%1);c.fillRect(ph*ww,top+hh*(0.55+((i*0.37)%1)*0.3)+Math.sin(t*2+i)*6,3,3);}c.restore();}
 if(D.M===5){const [lx,ly]=D.LH,X=lx*kx,Y=top+ly*ky,an=Math.sin(t*0.8)*1.1+Math.PI;c.save();c.globalCompositeOperation='lighter';c.translate(X,Y);c.rotate(an);const g=c.createLinearGradient(0,0,520*kx,0);g.addColorStop(0,'rgba(255,240,180,.55)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(520*kx,-50*ky);c.lineTo(520*kx,50*ky);c.closePath();c.fill();c.restore();
  c.save();c.fillStyle='rgba(200,240,255,.35)';for(let i=0;i<18;i++){const ph=((t*0.08+i*0.173)%1);c.fillRect(ww*(0.6+ph*0.4),top+hh*(0.56+((i*0.31)%1)*0.04),10*kx,1.5*ky);}c.restore();}
 if(D.M===2){const ph=(t*0.03)%1,X=ph*ww,Y=top+hh*(0.12+0.06*Math.sin(ph*6));c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.5+0.5*Math.sin(t*8);c.drawImage(glowSpr('#ffffff'),X-8,Y-8,16,16);c.restore();}
 (D.F||[]).forEach(([fx,fy,fw,fh])=>{const X=fx*kx,Y=top+fy*ky,W=fw*kx,H=fh*ky,N=Math.ceil(fw/2);c.save();c.imageSmoothingEnabled=false;
  for(let i=0;i<N;i++){const u=i/N,off=Math.sin(t*5-u*6)*3.2*u;c.drawImage(im,fx+i*2,fy-2,2,fh+4,X+u*W,Y-2*ky+off*ky,W/N+0.6,H+4*ky);}c.restore();});}
const FADES={};function bgFade(n,im){if(FADES[n])return FADES[n];const o=document.createElement('canvas');o.width=im.width;o.height=im.height;const x=o.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='destination-in';
 const g=x.createLinearGradient(0,0,0,im.height);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(0.165,'rgba(0,0,0,.6)');g.addColorStop(0.3,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,0,o.width,o.height);FADES[n]=o;return o;}
const SEAMS={};function bgSeam(n,tp,ww){if(SEAMS[n])return SEAMS[n];const o=document.createElement('canvas');o.width=tp.width;o.height=64;const x=o.getContext('2d');x.drawImage(tp,0,0,tp.width,64);x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,0,o.width,64);SEAMS[n]=o;return o;}
const BGP={};function bgPair(k,im){if(BGP[k]&&BGP[k].src===im)return BGP[k].cv;const cv=document.createElement('canvas');cv.width=im.width*2;cv.height=im.height;const c=cv.getContext('2d');c.drawImage(im,0,0);c.save();c.translate(im.width*2,0);c.scale(-1,1);c.drawImage(im,0,0);c.restore();BGP[k]={src:im,cv};return cv;}
/* ===== быстрый фон: небо+картинка склеены один раз в один холст (без швов), дальше 1-2 рисования за кадр ===== */
const BGC={key:null,cv:null};function bgFree(){[BGC.cv,BGC.hi].forEach(o=>{if(o&&o.width)o.width=o.height=0;});BGC.key=null;BGC.cv=null;BGC.hi=null;}
function bgSkyTile(sk){const w=sk.width,h=sk.height,o=document.createElement('canvas');o.width=w*2;o.height=h;const x=o.getContext('2d');x.drawImage(sk,0,0);x.save();x.translate(w*2,0);x.scale(-1,1);x.drawImage(sk,0,0);x.restore();return o;}
function bgFadeBottom(src,frac){const o=document.createElement('canvas');o.width=src.width;o.height=src.height;const x=o.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,o.height);g.addColorStop(0,'#000');g.addColorStop(1-frac,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,o.width,o.height);return o;}
function bgComposite(A){const key=A.bg;if(BGC.key===key&&BGC.cv)return BGC;const im=bgImg(key);if(!im)return null;
 const sk=bgImg(key+'_sky'),tp=bgImg(key+'_top');if(!sk&&!BGF[key+'_sky']&&BGS[key+'_sky']===null)return null; // небо ещё грузится
 const hh=1150,s=im.height/hh,top=870-hh,YT=-1500,W2=im.width*2,Hpx=Math.round((870-YT)*s),imTop=Math.round((top-YT)*s);
 const cv=document.createElement('canvas');cv.width=W2;cv.height=Hpx;const x=cv.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 const gr=x.createLinearGradient(0,0,0,Hpx);gr.addColorStop(0,A.sky[0]);gr.addColorStop(1,A.sky[1]);x.fillStyle=gr;x.fillRect(0,0,W2,Hpx);
 if(sk){const pair=bgSkyTile(sk),sh=Math.round(sk.height*im.width/sk.width),soft=bgFadeBottom(pair,0.42),step=Math.round(sh*0.62);
  // небо рисуем ОДИН раз (без повторов и швов), а выше — плавный переход в ровный цвет верхушки неба
  const yb=imTop+Math.round(hh*0.3*s)+2,ty=yb-sh;let tc=[30,24,70];
  try{const q=document.createElement('canvas');q.width=1;q.height=1;const qx=q.getContext('2d');qx.drawImage(pair,0,0,pair.width,Math.max(2,Math.round(pair.height*0.06)),0,0,1,1);tc=qx.getImageData(0,0,1,1).data;}catch(e){}
  const TC='rgb('+tc[0]+','+tc[1]+','+tc[2]+')',TC0='rgba('+tc[0]+','+tc[1]+','+tc[2]+',0)';
  x.fillStyle=TC;x.fillRect(0,0,W2,Math.max(0,ty)+4);x.drawImage(pair,0,ty,W2,sh);
  const fz=Math.round(sh*0.5),g2=x.createLinearGradient(0,ty,0,ty+fz);g2.addColorStop(0,TC);g2.addColorStop(1,TC0);x.fillStyle=g2;x.fillRect(0,ty-1,W2,fz+1);}
 else if(tp)x.drawImage(tp,0,0,W2,imTop+2);
 const imF=sk?bgFade(key,im):im;x.drawImage(imF,0,imTop);x.save();x.translate(W2,0);x.scale(-1,1);x.drawImage(imF,0,imTop);x.restore();
 // мягкое затемнение вверх (как раньше) и низ картинки
 {const g=x.createLinearGradient(0,imTop-2400*s,0,imTop);g.addColorStop(0,'rgba(8,6,30,.5)');g.addColorStop(1,'rgba(8,6,30,0)');x.fillStyle=g;x.fillRect(0,0,W2,imTop);}
 {const g=x.createLinearGradient(0,imTop,0,imTop+hh*0.35*s);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=g;x.fillRect(0,imTop,W2,Hpx-imTop);}
 // цвет самого верха — им заливаем всё, что ещё выше
 let d=[20,16,40];try{const one=document.createElement('canvas');one.width=1;one.height=1;const ox=one.getContext('2d');ox.drawImage(cv,0,0,W2,4,0,0,1,1);d=ox.getImageData(0,0,1,1).data;}catch(e){}
 delete FADES[key];for(const k in BGP)delete BGP[k];if(window.FH_blank&&FH_blank(cv))return null;bgFree();BGC.key=key;BGC.cv=cv;BGC.hi=null;BGC.hiY=imTop;BGC.YT=YT;BGC.top=top;BGC.hh=hh;BGC.ww=im.width/s;BGC.col='rgb('+d[0]+','+d[1]+','+d[2]+')';return BGC;}
/* пиксельный фон увеличиваем ровно вдвое БЕЗ размытия — на крупных экранах пиксели остаются чёткими, а не мыльными */
function bgHi(B){if(window.bgHiOff||(window.FH_fx||0)>1)return null;if(B.hi!==null)return B.hi;if(window.FH_lowMem)return B.hi=false;try{const h=B.cv.height-B.hiY,o=document.createElement('canvas');o.width=B.cv.width*2;o.height=h*2;const x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(B.cv,0,B.hiY,B.cv.width,h,0,0,o.width,o.height);return B.hi=o;}catch(e){return B.hi=false;}}
function drawImgBg(c,t,x0,y0,x1,y1){const A=G.A;
 const B=c.canvas===cv?bgComposite(A):null;
 if(B){const im=bgImg(A.bg),ww=B.ww,top=B.top,hh=B.hh,par=0.45,ox=cam.x*(1-par)-ww/2;
  if(y0<B.YT){c.fillStyle=B.col;c.fillRect(x0,y0,x1-x0,B.YT-y0+Math.max(2,2/Math.abs(c.getTransform().d||1)));}
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';
  const kA=Math.floor((x0-ox)/ww)-1,kB=Math.ceil((x1-ox)/ww)+1;
  for(let k=kA-((kA%2+2)%2);k<=kB;k+=2){const x=ox+k*ww;if(x>x1||x+ww*2<x0)continue;const hi=bgHi(B);if(!hi){c.drawImage(B.cv,x-1,B.YT,ww*2+2,870-B.YT);continue;}
   const k1=(870-B.YT)/B.cv.height,ym=B.YT+B.hiY*k1;if(y0<ym)c.drawImage(B.cv,0,0,B.cv.width,B.hiY+2,x-1,B.YT,ww*2+2,(B.hiY+2)*k1);c.drawImage(hi,x-1,ym,ww*2+2,870-ym);}
  if(!window.FH_lowFx||!FH_lowFx){for(let k=kA;k<=kB;k++){const x=ox+k*ww;if(x>x1||x+ww<x0)continue;const fl=((k%2)+2)%2;c.save();c.translate(fl?x+ww:x,0);if(fl)c.scale(-1,1);bgAnim(c,A.bg,im,ww,hh,top,t);c.restore();}}
  if(y0<top){c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<140;i++){const sx=((i*397)%4000)-800,sy=top-120-((i*733)%3300);if(sy<y0||sy>top||sx<x0||sx>x1)continue;const a=Math.min(1,(top-sy)/900);c.globalAlpha=a*(0.5+0.5*Math.sin(t*2+i));c.fillRect(sx,sy,3,3);}c.globalAlpha=1;}
  if(A.shape==='volcano'&&G.hz&&G.hz.glow>0){c.fillStyle='rgba(255,120,30,'+(0.25*G.hz.glow/1.8)+')';c.fillRect(x0,y0,x1-x0,y1-y0);}
  if(A.wind&&G.hz&&G.hz.gust>0){c.fillStyle='rgba(230,170,110,.25)';c.fillRect(x0,y0,x1-x0,y1-y0);}
  return;}
 drawImgBgOld(c,t,x0,y0,x1,y1);}
function drawImgBgOld(c,t,x0,y0,x1,y1){const A=G.A,im=bgImg(A.bg),WW=A.w||1600;const g=c.createLinearGradient(0,y0,0,860);g.addColorStop(0,A.sky[0]);g.addColorStop(1,A.sky[1]);c.fillStyle=g;c.fillRect(x0,y0,x1-x0,y1-y0);
 if(!im)return;const hh=1150,ww=im.width*hh/im.height,top=870-hh,par=0.45,ox=cam.x*(1-par)-ww/2;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const ext=Math.max(0,top-y0+4);
 const sk=bgImg(A.bg+'_sky'),FH=hh*0.3,imF=sk?bgFade(A.bg,im):im;
 const pIm=bgPair(A.bg+'|f',imF),pSk=sk?bgPair(A.bg+'|s',sk):null,kA=Math.floor((x0-ox)/ww)-1,kB=Math.ceil((x1-ox)/ww)+1;
 for(let k=kA-((kA%2+2)%2);k<=kB;k+=2){const x=ox+k*ww; // пары «картинка+зеркало» склеены заранее в одном холсте — без щели-полосы
  if(pSk){const sh=ww*sk.height/sk.width;let yy=top+FH+2,i=0;while(yy>y0-2&&i<40){c.drawImage(pSk,x-1,yy-sh,ww*2+2,sh+2.5);yy-=sh;i++;}}
  else if(ext){const tp=bgImg(A.bg+'_top');if(tp)c.drawImage(tp,x,top-ext,ww*2,ext+2);}
  c.drawImage(pIm,x-1,top,ww*2+2,hh);}
 for(let k=kA;k<=kB;k++){const x=ox+k*ww,fl=((k%2)+2)%2;c.save();c.translate(fl?x+ww:x,0);if(fl)c.scale(-1,1);bgAnim(c,A.bg,im,ww,hh,top,t);c.restore();}
 if(ext){const gg=c.createLinearGradient(0,top-2400,0,top);gg.addColorStop(0,'rgba(8,6,30,.5)');gg.addColorStop(1,'rgba(8,6,30,0)');c.fillStyle=gg;c.fillRect(x0,Math.max(y0,top-2400),x1-x0,Math.min(2400,top-y0));if(top-2400>y0){c.fillStyle='rgba(8,6,30,.5)';c.fillRect(x0,y0,x1-x0,top-2400-y0);}}
 if(ext){c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<140;i++){const sx=((i*397)%4000)-800,sy=top-120-((i*733)%3300);if(sy<y0||sy>top)continue;const a=Math.min(1,(top-sy)/900);c.globalAlpha=a*(0.5+0.5*Math.sin(t*2+i));c.fillRect(sx,sy,3,3);}c.globalAlpha=1;}
 {const dg=c.createLinearGradient(0,top,0,top+hh*0.35);dg.addColorStop(0,'rgba(0,0,0,0)');dg.addColorStop(1,'rgba(0,0,0,.18)');c.fillStyle=dg;c.fillRect(x0,top,x1-x0,hh);} // плавно, без ступеньки на стыке с небом
 if(A.shape==='volcano'&&G.hz&&G.hz.glow>0){c.fillStyle='rgba(255,120,30,'+(0.25*G.hz.glow/1.8)+')';c.fillRect(x0,y0,x1-x0,y1-y0);}
 if(A.wind&&G.hz&&G.hz.gust>0){c.fillStyle='rgba(230,170,110,.25)';c.fillRect(x0,y0,x1-x0,y1-y0);}}
function drawBackground(c,t){
 const A=G.A,x0=cam.x+(-OX/SC-W/2)/cam.z-10,y0=cam.y+(-OY/SC-H/2)/cam.z-10,x1=cam.x+((cv.width-OX)/SC-W/2)/cam.z+10,y1=cam.y+((cv.height-OY)/SC-H/2)/cam.z+10;
 const D=G.arena.deco;
 if(A.deco==='img'){drawImgBg(c,t,x0,y0,x1,y1);return;}
 const gr=c.createLinearGradient(0,y0,0,820);gr.addColorStop(0,A.sky[0]);gr.addColorStop(1,A.sky[1]);c.fillStyle=gr;c.fillRect(x0,y0,x1-x0,y1-y0);
 if(A.deco==='indoor'){drawIndoor(c,t,x0,y0,x1,y1);return;}
 if(A.deco==='iceworld'){drawIceBg(c,t,x0,y0,x1,y1);return;}
 if(A.deco==='volcano'){drawVolcanoBg(c,t,x0,y0,x1,y1);return;}
 if(A.deco==='factory'){drawFactoryBg(c,t,x0,y0,x1,y1);return;}
 if(A.deco==='space'){D.stars.forEach(([x,y,r],i)=>{c.globalAlpha=0.5+0.5*Math.sin(t*2+i);c.fillStyle='#fff';c.fillRect(x,y,r*1.6,r*1.6);});c.globalAlpha=1;
  // Земля
  const ex=800,ey=250,er=160;const eg=c.createRadialGradient(ex,ey,er*0.8,ex,ey,er*1.35);eg.addColorStop(0,'rgba(90,160,255,.35)');eg.addColorStop(1,'rgba(90,160,255,0)');c.fillStyle=eg;c.beginPath();c.arc(ex,ey,er*1.35,0,7);c.fill();
  circ(c,ex,ey,er,lgrad(c,ey-er,ey+er,[[0,'#5aa8ff'],[1,'#1d4fb0']]),4);c.save();c.beginPath();c.arc(ex,ey,er,0,7);c.clip();
  c.fillStyle='#4cc46a';[[ex-60,ey-40,60,38,0.4],[ex+50,ey+30,52,30,-0.5],[ex-20,ey+90,40,20,0.2],[ex+90,ey-80,30,18,0.3]].forEach(([x,y,a,b,r])=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill();});
  c.fillStyle='rgba(255,255,255,.75)';const cl=(t*6)%400;[[ex-120+cl*0.3,ey-100,70,10],[ex-160+cl*0.4,ey+10,90,9],[ex-60+cl*0.2,ey+120,60,8]].forEach(([x,y,w,h])=>{c.fillRect(x,y,w,h);});
  c.fillStyle='rgba(0,0,20,.35)';c.beginPath();c.arc(ex+er*0.45,ey+er*0.3,er*1.05,0,7);c.fill();c.restore();
  // дальние холмы
  c.fillStyle='#4a4778';c.beginPath();c.moveTo(-400,700);for(let x=-400;x<=2000;x+=40)c.lineTo(x,600-Math.abs(Math.sin(x*0.006))*70-Math.sin(x*0.017)*14);c.lineTo(2000,820);c.lineTo(-400,820);c.fill();
  // лунная база слева
  const bx=130,by=600;rrect(c,bx-70,by-60,140,64,8,lgrad(c,by-60,by,[[0,'#c9cbe0'],[1,'#7d7fa8']]),4);c.beginPath();c.arc(bx+90,by-2,46,Math.PI,0);c.closePath();c.fillStyle=lgrad(c,by-48,by,[[0,'#e4e6f5'],[1,'#9a9cc4']]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  for(let i=0;i<4;i++){const lit=Math.floor(t*0.7+i)%5!==0;rrect(c,bx-58+i*30,by-46,20,18,3,lit?'#ffd96a':'#3a3d5c',2.5);}
  line(c,[[bx-30,by-60],[bx-30,by-120]],'#c9cbe0',5);circ(c,bx-30,by-124,6,Math.floor(t*2)%2?'#ff3b30':'#661010',2.5);line(c,[[bx+20,by-60],[bx+20,by-96]],'#c9cbe0',4);
  // антенна-тарелка справа
  const dx2=1450,dy2=610;rrect(c,dx2-60,dy2-50,120,54,6,lgrad(c,dy2-50,dy2,[[0,'#c9cbe0'],[1,'#7d7fa8']]),4);for(let i=0;i<3;i++)rrect(c,dx2-46+i*34,dy2-38,22,16,3,'#ffd96a',2.5);
  line(c,[[dx2,dy2-50],[dx2,dy2-96]],'#9a9cc4',6);c.save();c.translate(dx2,dy2-104);c.rotate(-0.5+Math.sin(t*0.4)*0.25);c.beginPath();c.ellipse(0,0,42,16,0,Math.PI,0);c.closePath();c.fillStyle='#e4e6f5';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();line(c,[[0,0],[0,-30]],'#9a9cc4',3);circ(c,0,-32,4,'#ff3b30',2);c.restore();
 }else{
  const O=A.out||{};
  if(O.sun)circ(c,O.sun[0],O.sun[1],O.sun[2],O.sunCol,0);
  if(A.deco==='lava'){c.fillStyle='#2a0d08';c.beginPath();c.moveTo(380,720);c.lineTo(700,300);c.lineTo(900,300);c.lineTo(1220,720);c.fill();
   const vg=c.createRadialGradient(800,300,10,800,300,260);vg.addColorStop(0,'rgba(255,140,40,.9)');vg.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=vg;c.beginPath();c.arc(800,300,260,0,7);c.fill();
   c.fillStyle='#ff6a1a';c.beginPath();c.moveTo(720,300);c.lineTo(760,420);c.lineTo(790,330);c.lineTo(830,470);c.lineTo(860,320);c.lineTo(880,300);c.fill();}
  c.fillStyle=O.h1||'rgba(40,110,170,.35)';c.beginPath();c.moveTo(x0,820);for(let x=x0;x<=x1;x+=40)c.lineTo(x,560-Math.sin(x*0.004)*90-Math.sin(x*0.011+1)*40);c.lineTo(x1,820);c.fill();
  c.fillStyle=O.h2||'rgba(30,90,140,.45)';c.beginPath();c.moveTo(x0,820);for(let x=x0;x<=x1;x+=40)c.lineTo(x,650-Math.sin(x*0.006+2)*60);c.lineTo(x1,820);c.fill();
  if(A.deco==='junk'){const cols=['#5a3a30','#4a3028','#6b4436'];for(let i=0;i<14;i++){const x=-200+i*150,base=640+(i%3)*20;for(let j=0;j<3+(i%3);j++){rrect(c,x+((j*37+i*13)%40)-20,base-j*34,110,30,8,cols[(i+j)%3],0);circ(c,x+((j*37+i*13)%40)+5,base-j*34+30,10,'#2a1a14',0);circ(c,x+((j*37+i*13)%40)+65,base-j*34+30,10,'#2a1a14',0);}}
   line(c,[[1300,700],[1300,260],[980,300]],'#3a2520',14);line(c,[[980,300],[980,420]],'#3a2520',4);rrect(c,955,420,50,30,4,'#3a2520',0);}
  if(O.clouds){D.clouds.forEach(cl=>{const x=((cl[0]+t*12*cl[2])%2000)-200,y=cl[1],s=cl[2];c.fillStyle='rgba(255,255,255,.85)';[[0,0,40],[35,-12,34],[70,0,38],[35,10,32]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(x+dx*s,y+dy*s,r*s,0,7);c.fill();});});}
  if(A.deco==='ice'){c.fillStyle='#ffffff';for(let i=0;i<90;i++){const x=((i*97+t*(18+i%3*10))%1900)-150,y=((i*53+t*(40+i%4*12))%960)-40;c.fillRect(x,y,4+i%3*2,4+i%3*2);}}
  if(A.deco==='lava'){for(let i=0;i<50;i++){const y=900-((i*71+t*(50+i%5*15))%900),x=((i*131)%1700)-50+Math.sin(t*2+i)*14;c.fillStyle=i%2?'#ff8a2b':'#ffd23f';c.fillRect(x,y,5,5);}}
 }
}
function drawPlat(c,pl,A){const x0=pl[0][0],x1=pl[1][0],y=pl[0][1],h=pl[2][1]-y;
 c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x0+10,y+h,x1-x0-20,10);
 for(const sx of [x0+30,x1-30]){c.fillStyle='#2a2d36';c.fillRect(sx-5,y+h,10,40);c.fillStyle='#5a6070';c.fillRect(sx-3,y+h,3,40);}
 pathPoly(c,pl);c.fillStyle='#3a3f4d';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 c.fillStyle=A.top;c.fillRect(x0+2,y+2,x1-x0-4,7);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x0+4,y+3,x1-x0-8,2);
 c.save();c.beginPath();c.rect(x0+6,y+10,x1-x0-12,h-12);c.clip();c.fillStyle='#ffd23f';c.fillRect(x0,y+10,x1-x0,h);c.fillStyle=INK;c.beginPath();for(let x=x0-20;x<x1;x+=18){c.moveTo(x,y+h);c.lineTo(x+9,y+h);c.lineTo(x+21,y+10);c.lineTo(x+12,y+10);c.closePath();}c.fill();c.restore();
 c.fillStyle='#c9ced8';c.beginPath();for(let x=x0+14;x<x1-8;x+=26){c.rect(x,y+4,3,3);}c.fill();}
function drawArenaStatic(c){
 const A=G.A;
 {const WW=A.w||1600,FY=(A.shape==='volcano'?752:820)-40;c.save();c.beginPath();c.rect(-70,-6000,WW+140,12000);c.rect(-8000,FY,20000,9000);c.clip();
  c.fillStyle=lgrad(c,500,900,[[0,shade(A.ground,0.12)],[1,shade(A.ground,-0.35)]]);c.fill(G.arena.path);c.restore();
  // за стенами — тот же мир, только приглушённый (без «коробки»)
  c.fillStyle=shade(A.ground,-0.35);const gc=c.fillStyle,gr=parseInt(gc.slice(1,3),16),gg=parseInt(gc.slice(3,5),16),gb=parseInt(gc.slice(5,7),16),RG=a=>'rgba('+gr+','+gg+','+gb+','+a+')';
  [[-70,-1],[WW+70,1]].forEach(([ex,sd])=>{const x0=sd<0?ex-8000:ex;
   let g=c.createLinearGradient(ex,0,ex+sd*700,0);g.addColorStop(0,'rgba(6,5,18,.45)');g.addColorStop(1,'rgba(6,5,18,.72)');c.fillStyle=g;c.fillRect(x0,-6000,8000,6000+FY);
   // стена и земля плавно переходят в фон ТЕМ ЖЕ цветом, что и сама стена (раньше у края была видна тёмная полоса)
   c.fillStyle=lgrad(c,500,900,[[0,shade(A.ground,0.12)],[1,shade(A.ground,-0.35)]]);
   const M=c.getTransform(),PX_=v=>(Math.round(v*M.a+M.e)-M.e)/M.a,PY_=v=>(Math.round(v*M.d+M.f)-M.f)/M.d;for(let i=0;i<26;i++){c.globalAlpha=1-i/26;const u=PX_(ex+sd*i*10)-(i?0:sd*3),v=PX_(ex+sd*(i+1)*10);c.fillRect(Math.min(u,v),-6000,Math.abs(v-u),6000+FY);} // края полосок — по целым пикселям, иначе мерцают
   for(let i=0;i<26;i++){c.globalAlpha=(i+1)/26;const u=PY_(FY-260+i*10),v=PY_(FY-250+i*10);c.fillRect(x0,u,8000,v-u);}c.globalAlpha=1;});}
 c.save();c.clip(G.arena.path);
 for(let i=0,n=Math.ceil(46*(A.w||1600)/1600);i<n;i++){const x=(i*173)%(A.w||1600),y=845+(i*37)%55,w=26+(i*7)%18;rrect(c,x,y,w,9,4,A.ground2,0);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+3,y+1,w-6,2);}
 if(A.deco==='indoor'){c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=6;c.beginPath();for(let x=-400;x<2000;x+=90){c.moveTo(x,830);c.lineTo(x+45,900);c.lineTo(x+90,830);}c.stroke();
  c.fillStyle='rgba(255,255,255,.18)';for(let x=-400;x<2000;x+=45){c.fillRect(x,836,5,5);c.fillRect(x,890,5,5);}
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-400,860,2400,4);}
 if(A.deco==='space')G.arena.deco.craters.forEach(([x,y,r])=>{c.beginPath();c.ellipse(x,y,r*1.6,r*0.5,0,0,7);c.fillStyle='rgba(0,0,0,.2)';c.fill();c.beginPath();c.ellipse(x,y+2,r*1.4,r*0.32,0,Math.PI,0);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.stroke();});
 c.restore();
 c.lineJoin='round';c.lineCap='round';
 c.save();c.translate(0,14);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=18;c.stroke(G.arena.edge);c.restore();
 const thick=A.deco==='indoor'?1.6:1;
 const EO=9*thick;c.save();c.translate(0,EO);
 c.strokeStyle=INK;c.lineWidth=24*thick;c.stroke(G.arena.edge);
 c.strokeStyle=shade(A.top,-0.3);c.lineWidth=17*thick;c.stroke(G.arena.edge);
 c.save();c.translate(0,-3*thick);c.strokeStyle=A.top;c.lineWidth=11*thick;c.stroke(G.arena.edge);c.restore();c.restore();
 c.save();c.translate(0,EO-6*thick);c.strokeStyle=shade(A.top,0.45);c.lineWidth=3;c.stroke(G.arena.edge);c.restore();
}
/* ===== земля/стены арены рисуются один раз в картинку (кэш); за кадр — пара копирований вместо десятков линий ===== */
const ARC={arena:null,cv:null,s:0};
function arenaCache(){const A=G.A,WW=A.w||1600,want=Math.min(1.6,Math.max(0.7,SC*1.5)),AM=window.FH_lowMem?6e6:9.5e6;
 if(ARC.arena===G.arena&&ARC.cv&&Math.abs(ARC.s-want)/want<0.3)return ARC;
 const X0=-870,X1=WW+870,Y0=-160,Y1=1000;let s=want;const area=(X1-X0)*(Y1-Y0);if(area*s*s>AM)s=Math.sqrt(AM/area);
 const o=ARC.cv&&ARC.arena===G.arena?ARC.cv:document.createElement('canvas');o.width=Math.ceil((X1-X0)*s);o.height=Math.ceil((Y1-Y0)*s);const x=o.getContext('2d');x.clearRect(0,0,o.width,o.height);x.setTransform(s,0,0,s,-X0*s,-Y0*s);
 try{drawArenaStatic(x);}catch(e){ARC.cv=null;return null;}
 ARC.arena=G.arena;ARC.cv=o;ARC.s=s;ARC.X0=X0;ARC.X1=X1;ARC.Y0=Y0;ARC.Y1=Y1;ARC.bot=shade(A.ground,-0.35);return ARC;}
function drawArena(c){
 const A=G.A;
 const R=c.canvas===cv?arenaCache():null;
 if(R){const x0=cam.x+(-OX/SC-W/2)/cam.z-10,y0=cam.y+(-OY/SC-H/2)/cam.z-10,x1=cam.x+((cv.width-OX)/SC-W/2)/cam.z+10,y1=cam.y+((cv.height-OY)/SC-H/2)/cam.z+10;
  const o=R.cv,cw=o.width,ch=o.height,W0=R.X1-R.X0,H0=R.Y1-R.Y0;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';
  // стыки — ровно по пикселям экрана: без нахлёста (тёмная линия) и без щели
  const M=c.getTransform(),PX=v=>(Math.round(v*M.a+M.e)-M.e)/M.a,PY=v=>(Math.round(v*M.d+M.f)-M.f)/M.d,aX=PX(R.X0),bX=PX(R.X1),aY=PY(R.Y0),lX=PX(x0),rX=PX(x1),tY=PY(y0);
  c.drawImage(o,aX,aY,bX-aX,R.Y1-aY);
  if(y0<R.Y0){c.drawImage(o,0,0,cw,1,aX,tY,bX-aX,aY-tY);if(x0<R.X0)c.drawImage(o,0,0,1,1,lX,tY,aX-lX,aY-tY);if(x1>R.X1)c.drawImage(o,cw-1,0,1,1,bX,tY,rX-bX,aY-tY);}
  if(x0<R.X0)c.drawImage(o,0,0,1,ch,lX,aY,aX-lX,R.Y1-aY);
  if(x1>R.X1)c.drawImage(o,cw-1,0,1,ch,bX,aY,rX-bX,R.Y1-aY);
  if(y1>R.Y1-6){c.fillStyle=R.bot;c.fillRect(x0,R.Y1-6,x1-x0,y1-R.Y1+7);} // с запасом: без тёмной линии на стыке
 }else{drawArenaStatic(c);}
 const thick=A.deco==='indoor'?1.6:1;
 if(A.shape==='lava'){const lg=c.createLinearGradient(0,842,0,868);lg.addColorStop(0,'#ffe066');lg.addColorStop(0.35,'#ff8a1a');lg.addColorStop(1,'#c2290f');c.fillStyle=lg;c.fillRect(650,844,300,24);
  const tt=performance.now()/1000;c.fillStyle='#fff3a0';for(let i=0;i<6;i++){const x=670+((i*53+tt*30)%270);circ(c,x,848+Math.sin(tt*3+i)*2,4+Math.sin(tt*4+i*2)*2,'#ffd23f',0);}
  c.save();c.globalCompositeOperation='lighter';const lgl=c.createLinearGradient(0,760,0,850);lgl.addColorStop(0,'rgba(255,120,30,0)');lgl.addColorStop(1,'rgba(255,120,30,.35)');c.fillStyle=lgl;c.fillRect(640,760,320,90);c.restore();}
 if(HAZ[A.shape]&&HAZ[A.shape].ground)HAZ[A.shape].ground(c,performance.now()/1000);
 if(G.hz&&G.hz.balls)G.hz.balls.forEach(b=>{c.save();c.translate(b.x,b.y);c.rotate(b.a);if(G.A.balls==='snow'){circ(c,0,0,b.r,'#f4fbff',4);c.fillStyle='#cfe4f5';c.fillRect(-b.r*0.5,b.r*0.2,b.r*0.6,b.r*0.25);c.fillRect(b.r*0.1,-b.r*0.5,b.r*0.3,b.r*0.2);}else{circ(c,0,0,b.r,'#8a7a6a',4);c.fillStyle='#6a5a4a';c.fillRect(-b.r*0.5,-b.r*0.1,b.r,b.r*0.16);c.fillRect(-b.r*0.08,-b.r*0.5,b.r*0.16,b.r);c.fillStyle='#b0a090';c.fillRect(-b.r*0.5,-b.r*0.55,b.r*0.3,b.r*0.15);}c.restore();});
 if(A.pads)A.pads.forEach(([px,pw])=>{const gy=groundY(px,500);if(gy===null)return;const t=performance.now()/1000,sq=Math.sin(t*6)*2;rrect(c,px-pw/2,gy-16+sq,pw,14,5,'#ff4fd8',3);c.fillStyle='#59d7ff';c.fillRect(px-pw/2+6,gy-13+sq,pw-12,4);c.fillStyle='#2a2d36';c.fillRect(px-pw/2+8,gy-4,8,6);c.fillRect(px+pw/2-16,gy-4,8,6);});
 if(G.arena.solids)G.arena.solids.forEach(pl=>{if(pl.plat){drawPlat(c,pl,A);return;}pathPoly(c,pl);c.fillStyle=lgrad(c,790,822,[[0,shade(A.top,-0.1)],[1,shade(A.ground,-0.2)]]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(pl[1][0]+4,pl[2][1]+3,14,3);});
}
function ambStep(dt){const A=G.A,key=A.__key!==undefined?A.__key:(A.__key=Object.keys(ARENAS).find(k=>ARENAS[k]===A)||''),vx0=cam.x-W/(2*cam.z)-60,vx1=cam.x+W/(2*cam.z)+60,vy0=cam.y-H/(2*cam.z)-60,vy1=cam.y+H/(2*cam.z)+60;
 const snow=A.deco==='iceworld'||A.snow;
 if(snow){while(G.flakes.length<170)G.flakes.push({x:rnd(vx0,vx1),y:rnd(vy0,vy1),vx:rnd(-20,20),vy:rnd(50,110),s:Math.random()<0.25?6:4,ph:rnd(0,6)});
  for(const f of G.flakes){f.ph+=dt;f.x+=(f.vx+Math.sin(f.ph*1.3)*25)*dt;f.y+=f.vy*dt;let gone=f.y>vy1||f.x<vx0-80||f.x>vx1+80;
   if(!gone)for(const car of G.cars){if(car.dead||Math.abs(f.x-car.x)>110||Math.abs(f.y-car.y)>80)continue;const [dx,dy]=toDef(car,f.x,f.y);if(Math.abs(dx)<70&&dy>(car.d.top||-40)-12&&dy<(car.d.top||-40)+14){car.snow=Math.min(1,(car.snow||0)+0.03);gone=true;break;}}
   if(!gone){const gy=groundY(f.x,f.y-4);if(gy!==null&&f.y>gy-2){gone=true;if(Math.random()<0.3)G.parts.push({x:f.x,y:gy-2,vx:0,vy:0,life:1.2,max:1.2,col:'#ffffff',size:2.5,grav:0});}}
   if(gone){f.x=rnd(vx0,vx1);f.y=vy0-rnd(0,60);}}}
  {const gk=grimeOf(A);if(gk&&gk!=='snow')G.cars.forEach(car=>{if(car.dead||(car.airT||0)>0.35)return;const sp=Math.hypot(car.vx,car.vy);if(sp>120)car.snow=Math.min(0.85,(car.snow||0)+dt*0.16*Math.min(1,sp/600));});}
  G.cars.forEach(car=>{if(!(car.snow>0))return;if(Math.abs(car.w)>8){const l=Math.min(car.snow,dt*0.5);car.snow-=l;if(Math.random()<0.5)snowFall(car,l*3);}if(Math.abs(normA(car.a))>2.1&&car.snow>0.05){snowFall(car,car.snow);car.snow=0;}});
 const E=G.amb,want={jungle:24,canyon:16,city:30,lava:70,moon:30,junk:18,stadium:14,hill:30,mesa:26,ramps:20}[key]||0;
 while(E.length<want){const o={x:rnd(vx0,vx1),y:rnd(vy0,vy1),ph:rnd(0,6),k:key};
  if(key==='lava'){if(Math.random()<0.5){o.vy=rnd(25,60);o.vx=rnd(-25,25);o.col=pickR(['#8a7f7c','#5f5552','#b0a6a2']);o.s=4;}else{o.vy=rnd(-90,-30);o.vx=rnd(-15,15);o.col=pickR(['#ffb21f','#ff6a2b','#ffd23f']);o.s=3;}}
  else if(key==='moon'){o.vy=rnd(-6,6);o.vx=rnd(-10,10);o.col='#dcdaf5';o.s=2;}
  else if(key==='junk'){o.vy=rnd(80,160);o.vx=0;o.col=pickR(['#ffd23f','#ffe28a']);o.s=2;o.x=rnd(vx0,vx1);o.y=vy0;}
  else if(key==='stadium'){o.vy=rnd(40,90);o.vx=rnd(-30,30);o.col=pickR(['#ff4b4b','#3d8bff','#ffd23f','#7cf29a','#ff7ab8']);o.s=4;o.y=vy0;}
  else if(key==='hill'){o.vy=rnd(-10,10);o.vx=rnd(160,260);o.col=pickR(['#d8b07a','#c99a6b']);o.s=2;o.x=vx0;}
  else if(key==='mesa'){o.vy=rnd(500,700);o.vx=-60;o.col=pickR(['#ff7ab8','#59d7ff']);o.s=2;o.y=vy0;}
  else if(key==='jungle'){o.vy=rnd(30,60);o.vx=rnd(-20,20);o.col=pickR(['#7cc24a','#c8ff6b','#4a8a2a']);o.s=4;o.y=vy0;}
  else if(key==='canyon'){o.vy=rnd(-10,10);o.vx=rnd(60,140);o.col='#e8b07a';o.s=2;o.x=vx0;}
  else if(key==='city'){o.vy=rnd(600,800);o.vx=-40;o.col=pickR(['#59d7ff','#ff4fd8','#9ab4ff']);o.s=2;o.y=vy0;o.k='mesa';}
  else if(key==='ramps'){o.vy=rnd(-15,15);o.vx=rnd(-15,15);o.col='#c8ff6b';o.s=3;}
  E.push(o);}
 for(let i=E.length-1;i>=0;i--){const o=E[i];o.ph+=dt;o.x+=o.vx*dt+Math.sin(o.ph)*8*dt;o.y+=o.vy*dt;if(o.y<vy0-80||o.y>vy1+80||o.x<vx0-100||o.x>vx1+100)E.splice(i,1);}}
function drawAmb(c){const lo=window.FH_fx||0;if(lo>1)return;if(G.flakes)for(let fi=0;fi<G.flakes.length;fi+=lo?2:1){const f=G.flakes[fi];c.fillStyle='#ffffff';c.fillRect(Math.round(f.x/2)*2,Math.round(f.y/2)*2,f.s,f.s);}
 if(G.amb)for(const o of G.amb){c.globalAlpha=o.k==='ramps'?0.5+0.5*Math.sin(o.ph*4):o.k==='moon'?0.6:1;c.fillStyle=o.col;c.fillRect(Math.round(o.x),Math.round(o.y),o.k==='mesa'?2:o.s,o.k==='mesa'?12:o.s);}c.globalAlpha=1;}
function snowFall(car,amt){if(!G||!(amt>0))return;const n=Math.min(26,Math.ceil(amt*30));for(let i=0;i<n;i++){const [x,y]=defToWorld(car,rnd(-60,60),(car.d.top??-30)-4);G.parts.push({x,y,vx:car.vx*0.6+rnd(-120,120),vy:car.vy*0.4+rnd(-220,-40),life:rnd(0.5,1),max:1,col:Math.random()<0.7?'#ffffff':'#d8ecff',size:rnd(4,8),grav:900});}}
const GRIME={snow:{c:['#bcd8f0','#ffffff'],cap:1},sand:{c:['#a8743a','#e2b46c'],cap:0.6,dots:'#c99a5a'},ash:{c:['#2e2b2b','#5a5452'],cap:0.55,dots:'#3a3434'},mud:{c:['#3e2a16','#6b4a2a'],cap:0.45,dots:'#4f3520'},dust:{c:['#8d8d9c','#cfd0da'],cap:0.6,dots:'#a6a7b4'}};
function grimeOf(A){if(!A)return null;if(A.snow||A.deco==='iceworld'||A.bg==='valley')return 'snow';return {mesa:'sand',canyon:'sand',volcano:'ash',jungle:'mud',moon:'dust',arena:'sand'}[A.bg]||null;}
function drawSnowCap(c,car){if(!(car.snow>0.02))return;const gk=grimeOf(G&&G.A)||'snow',GR=GRIME[gk],top=car.d.top??-30,h=Math.ceil(car.snow*13*GR.cap)+1;
 const tops=car.circles.filter(q=>q.t==='body');
 if(GR.dots){c.fillStyle=GR.dots;c.globalAlpha=Math.min(0.85,car.snow*1.1);c.beginPath();for(const q of tops){for(let i=0;i<6;i++){const a=(i*2.4+q.lx*0.07)%6.28,rr=q.r*(0.3+((i*37)%10)/14);const sz=3+(i%3)*2;c.rect(Math.round((car.f*(q.lx+car.cx)+Math.cos(a)*rr)/2)*2,Math.round((q.ly+car.cy+Math.sin(a)*rr*0.6+q.r*0.2)/2)*2,sz,sz);}}c.fill();c.globalAlpha=1;}
 for(const pass of [0,1]){c.fillStyle=GR.c[pass];
 c.beginPath();for(const q of tops){const dx=car.f*(q.lx+car.cx),dy=q.ly+car.cy-q.r;if(dy>top+18)continue;const w=q.r*1.3;for(let x=-w;x<w;x+=4){const hh=h*(1-Math.pow(x/w,2))*0.9+1-(pass?2:0);if(hh<=0)continue;c.rect(Math.round((dx+x)/2)*2,Math.round((dy-hh+2-(pass?2:0))/2)*2,4,Math.ceil(hh));}}c.fill();}
 c.fillStyle='rgba(200,230,255,.8)';}
function drawFX(c,t){
 if(!G.demo&&(G.state==='count'||G.state==='play'))G.cars.forEach(car=>{if(car.dead)return;const b=Math.sin(t*6)*5,x=car.x,y=car.y-128+b;poly(c,[[x-15,y-12],[x+15,y-12],[x,y+8]],lgrad(c,y-12,y+8,[[0,shade(car.color,0.4)],[1,shade(car.color,-0.3)]]),3.5);});
 G.mines.forEach(m=>{c.save();if(m.sinkY){c.beginPath();c.rect(m.x-60,m.sinkY-200,120,200);c.clip();}drawMine1(c,m,t);c.restore();});
 function drawMine1(c,m,t){if(IMG.w_mine){const bl=m.fuse!=null?(Math.floor(m.fuse*12)%2):(m.arm<=0&&Math.floor(t*3)%2);c.save();if(bl)c.filter='brightness(1.6)';c.drawImage(IMG.w_mine,m.x-18,m.y-14,36,21);c.restore();return;}c.beginPath();c.arc(m.x,m.y+2,12,Math.PI,0);c.closePath();c.fillStyle='#2a2d36';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();rrect(c,m.x-15,m.y+1,30,7,3,'#4a4f5c',2.5);circ(c,m.x,m.y-9,3.5,(m.arm<=0&&Math.floor(t*6)%2)?'#ff3b30':'#661010',2);};
 G.cars.forEach(car=>{
  if(G.lzBack&&G.lzBack.t>0&&car.idx===0){const L=G.lzBack;L.t-=1/60;c.save();c.strokeStyle='rgba(160,230,255,.9)';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(L.x0,L.y0);c.lineTo(L.x1,L.y1);c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();c.restore();}
  if(car.lzC>0||car.lzB>0){const [sx,sy]=laserOrigin(car);const [dx,dy]=FHW&&car.d.sprite?FHW.aim(car,'laser'):[Math.cos(car.a)*car.f,Math.sin(car.a)*car.f];
   if(car.lzC>0){c.save();c.globalAlpha=Math.floor(t*20)%2?0.9:0.35;c.setLineDash([12,8]);line(c,[[sx,sy],[sx+dx*1100,sy+dy*1100]],'#ff4b4b',3);c.restore();}
   if(car.lzB>0){const L=car.lzLen||1100;c.save();c.globalCompositeOperation='lighter';line(c,[[sx,sy],[sx+dx*L,sy+dy*L]],'rgba(255,60,60,.55)',20);line(c,[[sx,sy],[sx+dx*L,sy+dy*L]],'#ffffff',6);c.restore();}}
  if(car.magOn&&!car.dead){const foe=G.cars[1-car.idx];c.save();for(let i=0;i<3;i++){const k=((t*1.6+i/3)%1);c.globalAlpha=0.6*(1-k);c.beginPath();c.arc(foe.x+(car.x-foe.x)*k,foe.y+(car.y-foe.y)*k,32*(1-k)+8,0,7);c.lineWidth=4;c.strokeStyle='#ff6fae';c.stroke();}c.restore();}
 });
}
function drawCrate(c,k,t){
 const pop=Math.min(1,k.born*4),sc=pop<1?pop*1.25:1+Math.sin(t*6)*0.06,y=k.y+Math.sin(k.ph*3)*8;
 if(k.life<3&&Math.floor(t*10)%2)return;
 c.save();c.translate(k.x,y);c.scale(sc,sc);
 c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,0,4,0,0,58);g.addColorStop(0,'rgba(255,230,120,.75)');g.addColorStop(1,'rgba(255,200,60,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,58,0,7);c.fill();
 c.rotate(t*1.5);c.fillStyle='rgba(255,240,170,.35)';for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(0,0);c.lineTo(52,-7);c.lineTo(52,7);c.fill();}c.restore();
 circ(c,0,0,30,lgrad(c,-30,30,[[0,'#fff6c2'],[1,'#ffb21f']]),4);circ(c,0,0,23,'rgba(255,255,255,.35)',0);
 c.font='32px FHInter,system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(WEAPONS[k.type].icon,0,2);
 const ring=(t*1.2+k.ph)%1;c.globalAlpha=1-ring;c.beginPath();c.arc(0,0,30+ring*30,0,7);c.lineWidth=4;c.strokeStyle='#fff3b0';c.stroke();
 c.restore();
}
const CEIL_OF={canyon:'desert',city:'neon',jungle:'desert',valley:'ice',stadium:'stadium',moon:'moon',ice:'ice',lava:'volcano',junk:'factory',hill:'desert',ramps:'neon',mesa:'crystal'};
['stadium','moon','ice','volcano','factory','desert','neon','crystal'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['ceil_'+k]=im;};im.src='assets/ceil/'+k+'.png';});
function drawLavaRise(c,t){if(!(G.lavaY<1090))return;const y=G.lavaY;if(G.A.liquid==='swamp'){c.fillStyle='rgba(60,160,60,.25)';c.fillRect(-2000,y-40,8000,40);c.fillStyle='#3a8a3a';c.beginPath();c.moveTo(-2000,3000);for(let x=-2000;x<=6000;x+=16)c.lineTo(x,y+Math.round(Math.sin(x*0.02+t*2)*1)*4);c.lineTo(6000,3000);c.fill();c.fillStyle='#8ad04a';for(let x=-2000;x<6000;x+=24)if(((x/24)|0)%4===0)c.fillRect(x,y+2,10,4);c.fillStyle='#1e4a22';c.fillRect(-2000,y+40,8000,3000);return;}
 c.fillStyle='rgba(255,90,20,.25)';c.fillRect(-2000,y-40,6000,40);
 c.fillStyle='#ff5a14';c.beginPath();c.moveTo(-2000,3000);for(let x=-2000;x<=4000;x+=16)c.lineTo(x,y+Math.round(Math.sin(x*0.03+t*3)*4/4)*4);c.lineTo(4000,3000);c.fill();
 c.fillStyle='#ffb21f';for(let x=-2000;x<4000;x+=16){if(((x/16)|0)%3===0)c.fillRect(x,y+Math.round(Math.sin(x*0.03+t*3))*4+4,8,4);}
 c.fillStyle='#b8320a';c.fillRect(-2000,y+40,6000,3000);
 if(Math.random()<0.4)G.parts.push({x:rnd(cam.x-900,cam.x+900),y:y,vx:rnd(-20,20),vy:rnd(-200,-80),life:0.6,max:0.6,col:pickR(['#ffd23f','#ff6a2b']),size:rnd(3,6),grav:300});}
function drawCeiling(c){drawLavaRise(c,performance.now()/1000);
 if(!G.sdOn)return;const y=G.ceil;
 {const key=Object.keys(ARENAS).find(k=>ARENAS[k]===G.A),im=IMG['ceil_'+(CEIL_OF[key]||'stadium')];
  if(im){const hh=150,ww=im.width*hh/im.height,t=performance.now()/1000;c.fillStyle='#14141f';c.fillRect(-2000,y-hh*0.6-4000,5600,4000);
   for(let x=-1800;x<3600;x+=320){c.fillStyle='#3a3f4d';c.fillRect(x-22,y-hh*0.6-4000,44,4000);c.fillStyle='#8a90a0';c.fillRect(x-10,y-hh*0.6-4000,8,4000);c.fillStyle='#ffd23f';c.fillRect(x-26,y-hh*0.6-40,52,16);}
   c.imageSmoothingEnabled=true;for(let x=-2000;x<3600;x+=ww)c.drawImage(im,x,y-hh,ww+1,hh);
   const on=Math.floor(t*6)%2;for(let x=-1960;x<3600;x+=120){c.fillStyle=on^((x/120)&1)?'#ff3b30':'#5a1010';c.beginPath();c.arc(x,y-hh*0.55,9,0,7);c.fill();}
   const g=c.createLinearGradient(0,y,0,y+90);g.addColorStop(0,'rgba(255,60,40,.35)');g.addColorStop(1,'rgba(255,60,40,0)');c.fillStyle=g;c.fillRect(-2000,y,5600,90);return;}}
 c.fillStyle='#4a4f5c';c.fillRect(-400,-1600,2400,y-24+1600);c.fillStyle='#ffd23f';for(let x=-400;x<2000;x+=60){c.beginPath();c.moveTo(x,y-24);c.lineTo(x+30,y-24);c.lineTo(x+50,y-44);c.lineTo(x+20,y-44);c.fill();}
 c.fillStyle='#cfd3dc';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();for(let x=40;x<1560;x+=36){c.moveTo(x,y-24);c.lineTo(x+18,y);c.lineTo(x+36,y-24);}c.fill();c.stroke();
}
function star(c,x,y,r,fill){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.48:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=4;c.strokeStyle=INK;c.lineJoin='round';c.stroke();}
function crown(c,x,y,sz,on){const p=[[-1,0.55],[-1,-0.45],[-0.5,0],[0,-0.75],[0.5,0],[1,-0.45],[1,0.55]].map(([a,b])=>[x+a*sz,y+b*sz]);
 poly(c,p,on?lgrad(c,y-sz,y+sz,[[0,'#fff36b'],[1,'#f0a020']]):'rgba(0,0,0,.35)',3);if(!on){c.lineWidth=2.5;c.strokeStyle='rgba(255,255,255,.35)';pathPoly(c,p);c.stroke();}
 if(on){circ(c,x,y-sz*0.7,sz*0.14,'#fff',0);}}
function drawHUD(c,t){
 if(G.demo)return;
 for(let p=0;p<2;p++){const R=p===1,col=PCOL[p],w=500,h=86,y=12,x0=R?1600-20:20,s=R?-1:1;
  const pts=[[x0,y],[x0+s*w,y],[x0+s*(w-30),y+h],[x0,y+h]];
  poly(c,pts,lgrad(c,y,y+h,[[0,shade(col,-0.15)],[1,shade(col,-0.55)]]),4);
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(R?x0-w+20:x0+90,y+5,w-120,5);
  const ax=R?x0-90:x0;rrect(c,ax,y,90,h,10,lgrad(c,y,y+h,[[0,shade(col,0.2)],[1,shade(col,-0.4)]]),4);rrect(c,ax+7,y+7,76,h-14,8,'#1b1d2c',0);
  const car=G.cars[p];drawHeadUI(c,ax+45,y+h/2+4,25,col,!!(car&&car.dead),car?car.drv:'rookie',car?car.acc:'none');
  txt(c,pname(p).charAt(0)+pname(p).slice(1).toLowerCase(),R?x0-108:x0+108,y+26,26,'#ffffff',R?'right':'left',6);
  if(!(MODEhud&&MODEhud(c,p,R,x0,y)))STARrow(c,p);
  /* полоска жизни машины: кончилась — взрыв */
  if(car&&G.gm!=='ball'){const L=car.dead?0:lifeOf(car),k=car.lifeV=car.lifeV==null||G.state==='count'?L:car.lifeV+(L-car.lifeV)*.18,bw=350,bx=R?x0-96-bw:x0+96,by=y+h+7;rrect(c,bx,by,bw,17,8,'#14151f',4);const f=(v,col)=>{if(v>.012)rrect(c,R?bx+bw-(bw-6)*v-3:bx+3,by+3,(bw-6)*v,11,5,col,0);};if(k>L+.004)f(k,'#fff3c0');f(L,L>.55?'#56d64a':L>.28?'#ffc531':'#ff4b3e');}
 }
 const mt=Math.max(0,G.mtime),ts=G.ot?'ОВЕРТАЙМ':Math.floor(mt/60)+':'+String(Math.floor(mt%60)).padStart(2,'0');
 rrect(c,636,14,96,78,12,lgrad(c,14,92,[[0,'#69b8ff'],[1,'#2560c0']]),4);txt(c,String(G.score[0]),684,55,52,'#fff','center',7);
 rrect(c,868,14,96,78,12,lgrad(c,14,92,[[0,'#ff8a8a'],[1,'#c22a2a']]),4);txt(c,String(G.score[1]),916,55,52,'#fff','center',7);
 rrect(c,728,22,144,62,8,'#1b1d2c',4);txt(c,ts,800,54,G.ot?22:36,mt<=10&&!G.ot?(Math.floor(t*4)%2?'#ff4b4b':'#fff'):'#ffffff','center',5);
 if(G.sdOn&&!G.A.cap&&Math.floor(t*3)%2)txt(c,'⚠ САМОУНИЧТОЖЕНИЕ! ПОТОЛОК ДАВИТ!',800,190,32,'#ff4b4b','center',7);
 if(MODEhudTop)MODEhudTop(c,t);
}
function drawTutorial(c){
 const x=480,y=120,w=640,h=210;
 pathPoly(c,[[x+20,y],[x+w-20,y],[x+w,y+20],[x+w,y+h-20],[x+w-20,y+h],[x+20,y+h],[x,y+h-20],[x,y+20]]);c.fillStyle='rgba(20,22,36,.92)';c.fill();c.lineWidth=5;c.strokeStyle='#c4c9d8';c.stroke();
 pathPoly(c,[[x+w/2-150,y-28],[x+w/2+150,y-28],[x+w/2+170,y+16],[x+w/2-170,y+16]]);c.fillStyle='#1b1d2c';c.fill();c.lineWidth=4;c.stroke();
 txt(c,'УПРАВЛЕНИЕ',x+w/2,y-6,30,'#ffffff','center',0);
 line(c,[[x+w/3,y+30],[x+w/3,y+h-20]],'#4a4f63',3);line(c,[[x+2*w/3,y+30],[x+2*w/3,y+h-20]],'#4a4f63',3);
 [[-1,x+w/6-34],[1,x+w/6+34]].forEach(([d,bx])=>{const tp=steelBox(c,bx,y+80,28,26,8,false,4,null);line(c,[[bx-d*7,tp+12],[bx+d*9,tp+26],[bx-d*7,tp+40]],'#ffffff',7);});
 txt(c,'ДВИЖЕНИЕ',x+w/6,y+142,22,'#fff','center',0);txt(c,'(ВПЕРЁД / НАЗАД)',x+w/6,y+170,16,'#c4c9d8','center',0);
 [[-1,x+w/2-34],[1,x+w/2+34]].forEach(([d,bx])=>{c.lineCap='round';for(const [col,lw] of [['#14151f',13],['#ffd23f',7]]){c.beginPath();c.arc(bx,y+84,19,d>0?Math.PI*0.95:Math.PI*2.05,d>0?Math.PI*1.95:Math.PI*1.05,d<0);c.lineWidth=lw;c.strokeStyle=col;c.stroke();}poly(c,[[bx+d*28,y+78],[bx+d*8,y+78],[bx+d*19,y+94]],'#ffd23f',3);});
 txt(c,'БАЛАНС',x+w/2,y+142,22,'#fff','center',0);txt(c,'(СТРЕЛКИ В ПОЛЁТЕ)',x+w/2,y+170,16,'#c4c9d8','center',0);
 crown(c,x+5*w/6,y+66,24,true);txt(c,'АТАКА!',x+5*w/6,y+104,30,'#ffd23f','center',5);
 txt(c,'УДАРЬ ПО ГОЛОВЕ',x+5*w/6,y+142,20,'#fff','center',0);txt(c,'СОПЕРНИКА!',x+5*w/6,y+170,20,'#fff','center',0);
}
function drawWeaponBars(c){
 // таймеры оружия
 for(const car of G.cars){if(!car.weapon||car.dead)continue;const W0=WEAPONS[car.weapon],x=car.x,y=car.y-112;
  c.font='28px FHInter,system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(W0.icon,x-44,y);
  rrect(c,x-26,y-8,76,16,8,'rgba(0,0,0,.5)',3);rrect(c,x-24,y-6,72*clamp(car.wT/W0.time,0,1),12,6,car.color,0);}
}
function drawBanners(c,t){
 if(G.demo)return;
 if(G.state==='count'){if(G.tut&&G.round===1)drawTutorial(c);const n=3-Math.floor(G.cT/0.7);if(n>0){const k=(G.cT%0.7)/0.7,sz=200*(1.3-k*0.4);txt(c,String(n),806,486,sz,'#8a4a00','center',22);txt(c,String(n),800,478,sz,'#ffd23f','center',16);}}
 if(G.otT>0)txt(c,'ОВЕРТАЙМ! КТО ПЕРВЫЙ — ТОТ ПОБЕДИЛ',800,420,46,'#ffd23f','center',10);
 if(G.goT>0&&G.state==='play')txt(c,'В БОЙ!',800,400,140*(0.9+G.goT*0.2),'#ffd23f','center',14);
 if(G.state==='ko'&&G.banner&&G.koT>0.25){const k=Math.min(1,(G.koT-0.25)*4),dy=G.banner.col==="#ffffff"||G.banner.col==="#fff"?0:190;txt(c,G.banner.s,800,320+dy,(dy?40:54)*k,'#fff','center',9);txt(c,G.banner.t,800,420+dy*0.82,(dy?76:120)*k,G.banner.col,'center',14);}
}
function drawActBtn(c,b,on,edit){
 const s=b.r,x=b.x,y=b.y,car=G&&G.cars?G.cars[b.p]:null,dep=btnDep(b),off=on?dep*0.7:0;
 const ready=!car||car.cd<=0;c.save();c.globalAlpha=edit?1:0.95;
 c.beginPath();c.arc(x,y+dep,s,0,7);c.fillStyle='#8a4a00';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 const top=y+off;c.beginPath();c.arc(x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,ready?'#ffe066':'#9a9aa8'],[0.55,ready?'#ffb21f':'#7a7a88'],[0.56,ready?'#f09a00':'#6a6a78'],[1,ready?'#c97a00':'#585866']]);c.fill();c.stroke();
 if(car&&car.cd>0){c.beginPath();c.moveTo(x,top);c.arc(x,top,s-4,-Math.PI/2,-Math.PI/2+Math.PI*2*(car.cd/(car.cdMax||1)));c.closePath();c.fillStyle='rgba(0,0,0,.45)';c.fill();}
 c.font=Math.round(s*0.95)+'px FHInter,system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.fillText(car&&car.gadget&&GADGETS[car.gadget]?GADGETS[car.gadget].icon:'⚡',x,top+2);
 if(ready&&!edit&&car){const k=(performance.now()/700)%1;c.globalAlpha=1-k;c.beginPath();c.arc(x,top,s+k*14,0,7);c.lineWidth=3;c.strokeStyle='#fff3b0';c.stroke();}
 if(edit){c.globalAlpha=1;c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-s-8,y-s-8,2*s+16,2*s+dep+16);c.setLineDash([]);edLab(c,b,'удар');}
 c.restore();
}
// одинаковая 3D-«ножка» у всех кнопок боя
function btnDep(b){return b.dep||Math.max(5,b.r*0.18);}
function steelBox(c,x,y,w,h,rad,on,dep,border){
 rrect(c,x-w,y-h+dep,2*w,2*h,rad,'#2c2f3c',4);const top=y-h+(on?dep*0.7:0);
 rrect(c,x-w,top,2*w,2*h,rad,lgrad(c,top,top+2*h,[[0,on?'#f2f4fa':'#dfe3ec'],[0.5,on?'#c4cad8':'#aeb4c4'],[0.51,on?'#a9afbf':'#959bab'],[1,'#7b8193']]),4);
 rrect(c,x-w+5,top+5,2*w-10,2*h-10,rad*0.7,'rgba(0,0,0,0)',0);c.lineWidth=2.5;c.strokeStyle='rgba(255,255,255,.55)';c.stroke();
 if(border){c.lineWidth=3.5;c.strokeStyle=border;rrect(c,x-w-3,top-3,2*w+6,2*h+6,rad+2,'rgba(0,0,0,0)',0);c.stroke();}
 return top;}
function drawBoostBtn(c,b,on,edit){const s=b.r,x=b.x,y=b.y,car=G&&G.cars?G.cars[b.p]:null,n=car?car.nitro:1;
 c.save();const top=steelBox(c,x,y,s,s,s*0.3,on,btnDep(b),(G&&G.mode==='pvp')||edit?PCOL[b.p]:null);const cy=top+s;
 c.beginPath();c.arc(x,cy,s*0.78,-Math.PI/2,-Math.PI/2+Math.PI*2*n);c.lineWidth=Math.max(4,s*0.12);c.strokeStyle=n>0.3?'#59d7ff':'#ff5a4a';c.stroke();
 const k=s*0.42;if(IMG.ui_nitro){c.save();if(n<=0.03)c.filter='grayscale(1) brightness(.7)';const ni=IMG.ui_nitro,nr=(ni.naturalHeight||1)/(ni.naturalWidth||1),nw=Math.min(s*1.36,s*1.05/nr),nh=nw*nr;c.drawImage(ni,x-nw/2,cy-nh/2,nw,nh);c.restore();}else poly(c,[[x-k*0.15,cy-k],[x+k*0.55,cy-k*0.1],[x+k*0.1,cy-k*0.05],[x+k*0.3,cy+k],[x-k*0.55,cy+k*0.05],[x-k*0.1,cy]],n>0.03?'#ffd23f':'#7a7a7a',3);
 if(edit){c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-s-8,y-s-8,2*s+16,2*s+16);c.setLineDash([]);edLab(c,b,'нитро');}
 c.restore();}
function drawFlipBtn(c,b,on,edit){const s=b.r,x=b.x,y=b.y;c.save();const top=steelBox(c,x,y,s,s,s*0.3,on,btnDep(b),(G&&G.mode==='pvp')||edit?PCOL[b.p]:null),cy=top+s,im=IMG.ui_flip;
 if(im){const w=s*1.62,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,x-w/2,cy-h/2,w,h);}
 if(edit){c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-s-8,y-s-8,2*s+16,2*s+16);c.setLineDash([]);edLab(c,b,'переворот');}c.restore();}
function drawPerkBtn(c,b,on,edit){const s=b.r,x=b.x,y=b.y,car=G&&G.cars?G.cars[b.p]:null,dep=btnDep(b),off=on?dep*0.7:0,ready=!car||car.pcd<=0;
 c.save();c.beginPath();c.arc(x,y+dep,s,0,7);c.fillStyle='#3a1a6a';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();const top=y+off;
 c.beginPath();c.arc(x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,ready?'#d6a8ff':'#9a9aa8'],[0.55,ready?'#9b5cff':'#7a7a88'],[0.56,ready?'#7f3df0':'#6a6a78'],[1,ready?'#5b22c0':'#585866']]);c.fill();c.stroke();
 if(car&&car.pcd>0){c.beginPath();c.moveTo(x,top);c.arc(x,top,s-4,-Math.PI/2,-Math.PI/2+Math.PI*2*(car.pcd/(car.pcdMax||1)));c.closePath();c.fillStyle='rgba(0,0,0,.45)';c.fill();}
 c.font=Math.round(s*0.9)+'px FHInter,system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';const pim=car&&car.perk?IMG['ui_p_'+car.perk]:null;if(pim){const S2=s*1.25;if(!ready)c.globalAlpha=0.6;c.drawImage(pim,x-S2/2,top-S2/2,S2,S2);c.globalAlpha=1;}else c.fillText(car&&car.perk?PERKS[car.perk].icon:'✨',x,top+2);if(car&&car.perk&&!edit){const nm=PERKS[car.perk].name;let fs=Math.max(11,Math.round(s*0.36));c.font='900 '+fs+'px FHInter,system-ui,sans-serif';const tw=c.measureText(nm).width;if(tw>s*1.9)fs=fs*s*1.9/tw;if(fs>=10)txt(c,nm,x,top+s*0.74,fs,'#fff','center',4);} // подпись внутри кнопки — не лезет на соседей

 if(car&&car.pT>0){c.beginPath();c.arc(x,top,s+5,0,7);c.lineWidth=4;c.strokeStyle='#e9d4ff';c.stroke();}
 if(edit){c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-s-8,y-s-8,2*s+16,2*s+dep+16);c.setLineDash([]);edLab(c,b,'перк');}
 c.restore();}
function drawTurBtn(c,b,on){const car=G&&G.cars?G.cars[b.p]:null,s=b.r,ready=!car||car.turT<=0;const dep=btnDep(b);c.save();c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#1a2a3a';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();const top=b.y+(on?dep*0.7:0);c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,ready?'#9fd0ff':'#9a9aa8'],[1,ready?'#2f6fc0':'#585866']]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 if(car&&!ready){c.beginPath();c.moveTo(b.x,top);c.arc(b.x,top,s,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-car.turT/2.4));c.closePath();c.fillStyle='rgba(255,255,255,.25)';c.fill();}
 const im=IMG.w_turret;if(im){const w=s*1.3,h=w*im.height/im.width;c.drawImage(im,b.x-w/2,top-h/2,w,h);}c.restore();}
/* подпись кнопки в редакторе: на низком экране не налезает на соседнюю кнопку */
function edLab(c,b,t){const two=editMode&&editMode.layout==='pvp';if(CH<480){if(two)txt(c,'И'+(b.p+1),b.x,b.y-b.r*0.62,11,PCOL[b.p],'center',3);return;}txt(c,'И'+(b.p+1)+' '+t,b.x,b.y-b.r-22,15,PCOL[b.p],'center',4);}
function drawBtn3D(c,b,on,edit){if(b.tur)return drawTurBtn(c,b,on);if(b.perkB)return drawPerkBtn(c,b,on,edit);if(b.boost)return drawBoostBtn(c,b,on,edit);if(b.flip)return drawFlipBtn(c,b,on,edit);if(b.act)return drawActBtn(c,b,on,edit);
 const s=b.r,x=b.x,y=b.y,col=PCOL[b.p],w=s,h=s,dep=btnDep(b),rad=s*0.3;
 c.save();c.globalAlpha=edit?1:(on?1:0.93);
 const top=steelBox(c,x,y,w,h,rad,on,dep,(G&&G.mode==='pvp')||edit?col:null);
 const k=s*0.5,cy=top+h,d=b.d,ch=[[x-d*k*0.3,cy-k*0.8],[x+d*k*0.48,cy],[x-d*k*0.3,cy+k*0.8]];
 line(c,ch.map(q=>[q[0],q[1]+4]),'rgba(0,0,0,.3)',k*0.6+6);line(c,ch,'#3a3f4d',k*0.6+7);line(c,ch,'#ffffff',k*0.6);
 if(edit){c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-w-8,y-h-8,2*w+16,2*h+dep+16);c.setLineDash([]);txt(c,'И'+(b.p+1),x,y-h-22,16,col,'center',4);}
 c.restore();
}
function drawButtons(c){
 if(editMode){drawEditGuides(c);for(const b of buttons())drawBtn3D(c,b,false,true);return;}
 if(G.demo)return;
 for(const b of buttons())drawBtn3D(c,b,pressed(b.id),false);
 const pb=pauseBtn();const tp=steelBox(c,pb.x,pb.y,pb.r,pb.r,pb.r*0.3,false,5,null);rrect(c,pb.x-pb.r*0.45,tp+pb.r*0.5,pb.r*0.3,pb.r,2,'#3a3f4d',0);rrect(c,pb.x+pb.r*0.15,tp+pb.r*0.5,pb.r*0.3,pb.r,2,'#3a3f4d',0);
 if(CH>CW){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,CH/2-30,CW,60);c.font='700 18px FHInter,system-ui';c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText('Поверни устройство горизонтально ↻',CW/2,CH/2);}
}
function render(){
 const IP=[];if(G&&G.cars&&!(G.net&&G.net.role==='guest')&&G.state!=='end'){const al=G.alpha==null?1:G.alpha;for(const c of G.cars){if(c.px==null||Math.abs(c.x-c.px)>200||Math.abs(c.y-c.py)>200)continue;IP.push([c,c.x,c.y,c.a]);c.x=c.px+(c.x-c.px)*al;c.y=c.py+(c.y-c.py)*al;c.a=c.pa+normA(c.a-c.pa)*al;}
  for(const L of flyers())for(const o of L){if(o.px==null||Math.abs(o.x-o.px)>60||Math.abs(o.y-o.py)>60)continue;IP.push([o,o.x,o.y,o.a]);o.x=o.px+(o.x-o.px)*al;o.y=o.py+(o.y-o.py)*al;}}
 try{render0();}finally{for(const [c,x,y,a] of IP){c.x=x;c.y=y;c.a=a;}}
}
/* ошибка в одном слое не должна портить экран: снимаем забытые обрезки/повороты и рисуем остальное дальше */
const FH_errs={n:0,last:'',seen:{}};
function drawErr(name,e,C){FH_errs.n++;FH_errs.last=name+': '+(e&&e.message||e);const k=FH_errs.last;if(!FH_errs.seen[k]){FH_errs.seen[k]=1;console.error('слой',name,e);}
 for(let i=0;i<64;i++)C.restore();C.globalAlpha=1;C.globalCompositeOperation='source-over';try{C.filter='none';}catch(x){}C.imageSmoothingEnabled=false;C.shadowBlur=0;}
/* соперник или мяч за краем экрана — стрелка у края; высоко в воздухе — сколько до земли */
function drawPointers(c,t){const me=camMe();if(me===null||G.state==='end'||editMode)return;const F=G.cars[me],O=G.cars[1-me],sf=window.FH_SAFE||{},R=clamp(Math.min(CW,CH)*0.05,17,30);
 const X=x=>(OX+SC*(W/2+(x-cam.x)*cam.z))/DPR,Y=y=>(OY+SC*(H/2+(y-cam.y)*cam.z))/DPR,L=(sf.l||0)+R+8,Rt=CW-(sf.r||0)-R-8,T=CH*0.2+R,B=CH*0.7;
 const mark=(o,col,pic)=>{const x=X(o.x),y=Y(o.y),m=R*0.6;if(x>-m&&x<CW+m&&y>-m&&y<CH+m)return;const px=clamp(x,L,Rt),py=clamp(y,T,B),a=Math.atan2(y-py,x-px),d=Math.round(Math.hypot(o.x-F.x,o.y-F.y)/45);
  c.save();c.translate(px,py);c.save();c.rotate(a);c.beginPath();c.moveTo(R*1.5,0);c.lineTo(R*0.75,-R*0.66);c.lineTo(R*0.75,R*0.66);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.restore();
  c.beginPath();c.arc(0,0,R,0,7);c.fillStyle='#1b1d2cdd';c.fill();c.lineWidth=3;c.strokeStyle=col;c.stroke();pic(R);txt(c,d+' м',0,R+9,11,'#fff','center',4);c.restore();};
 if(O&&(!O.dead||G.state==='ko'))mark(O,PCOL[1-me],r=>drawHead(c,0,2,r*0.62,PCOL[1-me],false,O.drv||'h_racer'));
 if(G.ball&&G.gm==='ball')mark(G.ball,'#ffd23f',r=>{circ(c,0,0,r*0.6,'#fff',2);circ(c,0,0,r*0.22,'#1b1d2c',0);});
 if(F&&!F.dead&&F.touch===0&&!G.A.cap){const gy=groundY(F.x,F.y);if(gy!==null){const h=gy-F.y;if(Y(gy)>CH*0.82&&h>260){const x=clamp(X(F.x),CW*0.34,CW*0.66),y=CH-(sf.b||0)-30,q=Math.sin(t*8)*2;c.save();c.translate(x,y+q);c.beginPath();c.moveTo(-13,-6);c.lineTo(13,-6);c.lineTo(0,10);c.closePath();c.fillStyle='#ffd23f';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();txt(c,'земля '+Math.round(h/45)+' м',0,-17,14,'#fff','center',5);c.restore();}}}}
function render0(){
 const t=performance.now()/1000,sh=SAVE.shake===false?0:G.shake,k=1/PX,C=lctx;
 C.setTransform(1,0,0,1,0,0);C.fillStyle='#07050f';C.fillRect(0,0,low.width,low.height);
 if(!isFinite(cam.x+cam.y+cam.z)){cam.x=800;cam.y=450;cam.z=1;updateCam(0,true);}
 const z=cam.z,wx=(OX+SC*(W/2-cam.x*z)+(Math.random()-0.5)*sh*SC*2)*k,wy=(OY+SC*(H/2-cam.y*z)+(Math.random()-0.5)*sh*SC*2)*k,world=()=>C.setTransform(SC*z*k,0,0,SC*z*k,wx,wy);world();
 const LY=(name,f)=>{try{f();}catch(e){drawErr(name,e,C);world();}};
 LY('фон',()=>{drawBackground(C,t);drawArena(C);});
 LY('воздух',()=>{drawAmb(C);G.crates.forEach(q=>drawCrate(C,q,t));
 G.cars.forEach(car=>drawShadow(C,car));});
 G.cars.forEach(car=>LY('машина',()=>drawCar(C,car,t)));LY('машина2',()=>G.cars.forEach(car=>drawSinkOverlay(C,car)));
 LY('эффекты',()=>drawFX(C,t));if(W2world)LY('оружие',()=>W2world(C,t));if(MODEdraw)LY('режим',()=>MODEdraw(C,t));
 LY('ловушки',()=>drawHazards(C,t));
 LY('кольца',()=>{(G.rings||[]).forEach(r=>{C.beginPath();C.arc(r.x,r.y,r.r,0,7);C.lineWidth=8*r.life/0.45+2;C.strokeStyle=`rgba(255,240,160,${r.life/0.45})`;C.stroke();});});
 LY('щит',()=>{G.cars.forEach(car=>{if(car.pShield>0&&!car.dead){const hc=car.circles.find(q=>q.t==='head');if(hc){const cs=Math.cos(car.a),sn=Math.sin(car.a),hx=car.x+hc.lx*cs-hc.ly*sn,hy=car.y+hc.lx*sn+hc.ly*cs;C.beginPath();C.arc(hx,hy,hc.r+14,0,7);C.fillStyle='rgba(120,220,255,.25)';C.fill();C.lineWidth=3;C.strokeStyle='rgba(180,240,255,.9)';C.stroke();}}});});
 LY('детали',()=>{(G.loose||[]).forEach(h=>{const im=IMG[h.img]||IMG.wheel;C.save();C.translate(h.x,h.y);C.rotate(h.a);C.globalAlpha=Math.min(1,h.life);if(im){C.imageSmoothingEnabled=false;if(h.burnt)C.filter='brightness(0.35)';C.drawImage(im,-h.r,-h.r,2*h.r,2*h.r);C.filter='none';}C.restore();});});
 LY('головы',()=>{if(window.RAG&&RAG.live())return;G.heads.forEach(h=>drawHeadShadow(C,h));G.heads.forEach(h=>{C.save();if(h.sinkY){C.beginPath();C.rect(h.x-300,h.sinkY-600,600,600);C.clip();}C.translate(h.x,h.y);C.rotate(h.a);drawHead(C,0,0,h.r,h.col,true,h.st,h.acc);C.restore();});});
 LY('осколки',()=>{(G.shards||[]).forEach(h=>{const im=IMG[h.ik];if(!im)return;const S=h.r*2.5;C.save();C.globalAlpha=Math.min(1,h.life*1.5);C.translate(h.x,h.y);C.rotate(h.a);C.beginPath();if(h.side<0)C.rect(-S,-S,S,S*2);else C.rect(0,-S,S,S*2);C.clip();
  {const q=im.naturalHeight/im.naturalWidth;C.drawImage(im,-S*0.5,-S*0.05-S*q*0.5,S,S*q);}C.strokeStyle='#1a1a22';C.lineWidth=2;C.beginPath();C.moveTo(0,-S*0.5);C.lineTo(h.side*4,-S*0.2);C.lineTo(-h.side*3,S*0.05);C.lineTo(h.side*3,S*0.35);C.stroke();C.restore();});});
 LY('снаряды',()=>{G.proj.forEach(p=>{if(window.SHOTS&&SHOTS.proj(C,p,t))return;if(p.kind==='bullet'){C.save();C.strokeStyle='#fff2a8';C.lineWidth=5;C.lineCap='round';C.beginPath();C.moveTo(p.x,p.y);C.lineTo(p.x-p.vx*0.018,p.y-p.vy*0.018);C.stroke();C.restore();return;}if(p.kind==='bomb'){circ(C,p.x,p.y,p.r,'#22252e',3);circ(C,p.x-4,p.y-4,4,'rgba(255,255,255,.45)',0);C.strokeStyle='#c9a46a';C.lineWidth=3;C.beginPath();C.moveTo(p.x+4,p.y-p.r);C.lineTo(p.x+9,p.y-p.r-8);C.stroke();if(Math.random()<0.7)circ(C,p.x+9,p.y-p.r-9,3+Math.random()*3,Math.random()<0.5?'#ffd23f':'#ff6a2b',0);return;}if(p.kind==='rocket'){C.save();C.translate(p.x,p.y);C.rotate(Math.atan2(p.vy,p.vx));body3D(C,[[-16,-6],[8,-6],[18,0],[8,6],[-16,6]],'#e6e8ef',3);poly(C,[[-16,-6],[-24,-12],[-20,0],[-24,12],[-16,6]],'#ff4b4b',2.5);circ(C,-24,0,5,'#ffd23f',0);C.restore();}else{circ(C,p.x,p.y,p.r,'#2a2d36',3);circ(C,p.x-3,p.y-3,3,'rgba(255,255,255,.5)',0);}});});
 LY('искры',()=>{const ps=G.parts,stp=[1,2,3][window.FH_fx||0];ps.forEach((p,pi)=>{if(stp>1&&ps.length>24&&pi%stp)return;C.globalAlpha=clamp(p.life/p.max,0,1);C.fillStyle=p.col;const sz=p.size*(0.4+0.6*p.life/p.max);C.fillRect(p.x-sz,p.y-sz,sz*2,sz*2);});C.globalAlpha=1;});
 if(window.SHOTS)LY('взрывы',()=>SHOTS.top(C));
 LY('потолок',()=>{drawCeiling(C);drawWeaponBars(C);});
 LY('надписи',()=>{for(const tx of G.texts){C.globalAlpha=Math.min(1,tx.life*2);txt(C,tx.s,tx.x,tx.y,34,tx.col,'center',7);C.globalAlpha=1;}});
 if(G.A&&G.A.tvOn&&((__tvc=(__tvc||0)+1)%3)===0){tctx.imageSmoothingEnabled=true;tctx.drawImage(low,0,0,tv.width,tv.height);}
 C.setTransform(SC*k,0,0,SC*k,OX*k,OY*k);try{drawHUD(C,t);drawBanners(C,t);}catch(e){drawErr('табло',e,C);}
 C.setTransform(DPR*k,0,0,DPR*k,0,0);try{drawPointers(C,t);}catch(e){drawErr('стрелки',e,C);}
 C.setTransform(DPR*k,0,0,DPR*k,0,0);try{drawButtons(C);}catch(e){drawErr('кнопки',e,C);}
 ctx.setTransform(1,0,0,1,0,0);
}

/* ---------- МЕНЮ ---------- */
function show(id){document.getElementById(id).classList.remove('hide');}
function hide(id){document.getElementById(id).classList.add('hide');}
const $=id=>document.getElementById(id);
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),1700);}
function buySnd(){audio();if(uiSnd&&uiSnd('ui_buy',0.5))return;tone(660,0.1,'square',0.08);tone(990,0.15,'square',0.08,null,0.08);tone(1320,0.2,'square',0.07,null,0.16);}
function noMoney(cur){audio();tone(200,0.2,'square',0.08,120);toast(cur==='g'?'Не хватает кристаллов 💎':'Не хватает монет 🪙');}
function curIcon(cu){return cu==='g'?'💎':'🪙';}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
function pay(pr){const [n,cu]=pr;const k=cu==='g'?'gems':'coins';if(SAVE[k]<n){noMoney(cu);return false;}SAVE[k]-=n;stat('buys',1);save();buySnd();return true;}
function today(){return new Date().toDateString();}
/* ----- ЛОГОТИП ----- */
const GLYPH={F:['111111','110000','110000','111110','110000','110000','110000'],A:['011110','110011','110011','111111','110011','110011','110011'],
 L:['110000','110000','110000','110000','110000','110000','111111'],H:['110011','110011','110011','111111','110011','110011','110011'],
 E:['111111','110000','110000','111110','110000','110000','111111'],D:['111110','110011','110011','110011','110011','110011','111110']};
function wrench(c,x,y,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 rrect(c,-6,-4,48,14,5,'#c9ced8',4);circ(c,-12,3,15,'#c9ced8',4);c.fillStyle='rgba(0,0,0,0)';c.beginPath();c.moveTo(-30,-4);c.lineTo(-14,-2);c.lineTo(-14,8);c.lineTo(-30,10);c.closePath();c.fillStyle='#14141f';c.fill();
 c.fillStyle='rgba(255,255,255,.6)';c.fillRect(0,-1,36,3);c.restore();}
function makeLogo(cnv){
 const lines=[{t:'FALL',b:9,c:['#ffffff','#b9c0d8'],dx:-10},{t:'HEAD',b:11,c:['#ffe066','#ff7a1a'],dx:10}];
 const cells=l=>{let w=0;[...l.t].forEach((ch,i)=>{w+=GLYPH[ch][0].length+(i?1:0);});return w;};
 const padX=70,padY=26,gap=10;let W0=0,H0=padY*2;lines.forEach(l=>{W0=Math.max(W0,cells(l)*l.b+Math.abs(l.dx)*2);H0+=7*l.b;});H0+=gap;W0+=padX*2;
 cnv.width=W0;cnv.height=H0+12;const c=cnv.getContext('2d');c.imageSmoothingEnabled=false;
 // вспышка
 const cx=W0/2,cy=padY+7*lines[0].b+gap+7*lines[1].b*0.4;c.beginPath();for(let i=0;i<18;i++){const a=i*Math.PI/9-Math.PI/2,r=i%2?W0*0.2:W0*0.44+(i%4?0:18);c.lineTo(cx+Math.cos(a)*r*1.05,cy+Math.sin(a)*r*0.62);}c.closePath();
 c.fillStyle='#ffb21f';c.fill();c.lineWidth=5;c.strokeStyle='#14141f';c.stroke();
 c.beginPath();for(let i=0;i<18;i++){const a=i*Math.PI/9-Math.PI/2,r=i%2?W0*0.15:W0*0.32;c.lineTo(cx+Math.cos(a)*r*1.05,cy+Math.sin(a)*r*0.62);}c.closePath();c.fillStyle='#ffe066';c.fill();
 wrench(c,padX-8,padY+30,-0.6,1.1);wrench(c,W0-padX+8,padY+30,Math.PI+0.6,1.1);
 let y=padY;const rects=[];
 lines.forEach(l=>{const lw=cells(l)*l.b;let x=Math.round((W0-lw)/2)+l.dx;[...l.t].forEach(ch=>{const g=GLYPH[ch];g.forEach((row,ry)=>[...row].forEach((v,rx)=>{if(v==='1')rects.push({x:x+rx*l.b,y:y+ry*l.b,b:l.b,l,y0:y,top:ry===0||g[ry-1][rx]!=='1'});}));x+=(g[0].length+1)*l.b;});y+=7*l.b+gap;});
 const o=6;c.fillStyle='#6a1a10';rects.forEach(r=>c.fillRect(r.x-o,r.y-o+10,r.b+2*o,r.b+2*o));
 c.fillStyle='#14141f';rects.forEach(r=>c.fillRect(r.x-o,r.y-o,r.b+2*o,r.b+2*o));
 rects.forEach(r=>{const gr=c.createLinearGradient(0,r.y0,0,r.y0+7*r.l.b);gr.addColorStop(0,r.l.c[0]);gr.addColorStop(1,r.l.c[1]);c.fillStyle=gr;c.fillRect(r.x,r.y,r.b,r.b);
  if(r.top){c.fillStyle='rgba(255,255,255,.8)';c.fillRect(r.x,r.y,r.b,Math.max(2,r.b/4));}});
 return cnv;}
/* ----- главное меню ----- */
const DIFF_NAMES=['ЛЁГКИЙ','СРЕДНИЙ','СЛОЖНЫЙ'];
function drawAvatar(){const cnv=$('avatar'),c=cnv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,144,144);drawHeadUI(c,72,76,48,PCOL[0],false,SAVE.look[0].d,SAVE.look[0].a);}
function questReady(){return QUESTS.some(q=>(SAVE.stats[q.stat]||0)>=qTarget(q));}
function refreshMain(){
 $('mcoins').textContent=fmt(SAVE.coins);$('mgems').textContent=fmt(SAVE.gems);$('mLvl').textContent=SAVE.lvl;$('mXp').style.width=Math.round(100*SAVE.xp/xpNeed(SAVE.lvl))+'%';
 $('mArena').textContent=SEL.arena==='random'?'СЛУЧАЙНАЯ':ARENAS[SEL.arena].name.toUpperCase();$('mDiff').textContent=DIFF_NAMES[SEL.diff];
 $('bQ').classList.toggle('hide',!questReady());$('bC').classList.toggle('hide',SAVE.cal.last===today());$('bD').classList.toggle('hide',SAVE.bonusLast===today());
 const ready=Date.now()>=SAVE.chestNext;$('bS').classList.toggle('hide',!ready);$('chestT').textContent=ready?'':timeLeft(SAVE.chestNext);{const n=$('chestN'),h=ready?'Бесплатный<br>сундук':'Сундук';if(n.dataset.h!==h){n.dataset.h=h;n.innerHTML=h;}} // пока сундук закрыт — «Сундук» и ровно под ним время
 drawAvatar();document.querySelector('.prof .nm').textContent=SAVE.name||'Игрок';
}
function timeLeft(ts){let d=Math.max(0,ts-Date.now())/1000|0;const h=d/3600|0,m=(d%3600)/60|0,s2=d%60;return h+':'+String(m).padStart(2,'0')+':'+String(s2).padStart(2,'0');}
let __touching=0;addEventListener('touchstart',()=>{__touching=performance.now();},{passive:true,capture:true});
setInterval(()=>{if(!$('menu').classList.contains('hide')&&performance.now()-__touching>700)refreshMain();},1000); // не меняем меню под пальцем
function startGame(mode){audio();SEL.mode=mode;
 // «вдвоём на одном экране»: второму игроку достаётся случайная из твоих машин (отдельный гараж ему не нужен)
 if(mode==='pvp'&&!(NET&&NET.on)){const own=CAR_ORDER.filter(k=>SAVE.cars[k]&&SAVE.cars[k].own&&k!==SEL.cars[0]);SEL.cars[1]=own.length?pickR(own):SEL.cars[0];}
 saveSel();goFull();hide('menu');hide('popg');hide('maps');paused=false;startMatch(false);}
const THUMBS={};
function renderThumb(key){if(THUMBS[key])return THUMBS[key];const r=renderThumb0(key);for(const k in BGP)delete BGP[k];for(const k in FADES)delete FADES[k];return r;} // большие временные картинки фона сразу освобождаем — иначе память телефона забивается и игра вылетает
function renderThumb0(key){if(THUMBS[key])return THUMBS[key];const cv2=document.createElement('canvas');cv2.width=320;cv2.height=180;const sG=G,sC={x:cam.x,y:cam.y,z:cam.z};const A=ARENAS[key];
 try{G={A,arena:buildArena(A),cars:[],crates:[],proj:[],heads:[],mines:[],parts:[],texts:[],time:0,state:'menu',demo:true,shake:0,hz:{}};hzInit();const WW=A.w||1600,ks=320/WW;cam.x=WW/2;cam.y=450;cam.z=1;
  const c=cv2.getContext('2d');c.imageSmoothingEnabled=false;c.setTransform(ks,0,0,ks,0,(180-900*ks)/2);drawBackground(c,1);drawArena(c);drawHazards(c,1);}catch(e){console.warn(e);}
 G=sG;Object.assign(cam,sC);THUMBS[key]=cv2;return cv2;}
let mapMode='bot';
function openMaps(mode){mapMode=mode;SFX.click();hide('menu');hide('popg');show('maps');refreshMaps();}
let mapIdx=0;
function mapKeys(){return ['random'].concat(ARENA_KEYS);}
function mapSlide(d){const n=mapKeys().length;mapIdx=clamp(mapIdx+d,0,Math.max(0,n-3));$('mgrid').style.setProperty('--i',mapIdx);
 const dots=$('mDots');dots.innerHTML='';for(let i=0;i<=n-3;i++){const e=document.createElement('i');if(i===mapIdx)e.className='on';e.onclick=()=>{mapIdx=i;mapSlide(0);SFX.click();};dots.appendChild(e);}
 $('mPrev').classList.toggle('off',mapIdx<=0);$('mNext').classList.toggle('off',mapIdx>=n-3);}
function refreshMaps(keep){$('mMode').innerHTML=mapMode==='bot'?'🤖 <b>ИГРОК ПРОТИВ БОТА</b>':mapMode==='net'?'🌐 <b>ИГРА ПО СЕТИ</b>':'👥 <b>ВДВОЁМ НА ОДНОМ ЭКРАНЕ</b>';
 const gr=$('mgrid'),ks=mapKeys();gr.innerHTML='';
 ks.forEach((k,ii)=>{const el=document.createElement('div');el.className='mcard'+(SEL.arena===k?' sel':'');el.style.setProperty('--d',(ii%3)*0.07+'s');
  el.innerHTML='<div class="mthumb"><canvas width="320" height="180"></canvas>'+(SEL.arena===k?'<span class="mchk">✔</span>':'')+'</div><div class="nm">'+(k==='random'?'🎲 Случайная':ARENAS[k].name)+'</div><div class="ds">'+(k==='random'?'Каждый матч — новая карта':(ARENAS[k].desc||''))+'</div>';
  const c=el.querySelector('canvas').getContext('2d');
  if(k==='random'){c.fillStyle='#1b1d2c';c.fillRect(0,0,320,180);ARENA_KEYS.slice(0,4).forEach((kk,i)=>c.drawImage(renderThumb(kk),(i%2)*160,Math.floor(i/2)*90,160,90));c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,0,320,180);c.font='900 70px FHInter,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd23f';c.fillText('?',160,92);}
  else c.drawImage(renderThumb(k),0,0);
  el.onclick=()=>{SEL.arena=k;saveSel();SFX.click();gr.querySelectorAll('.mcard').forEach((c2,j)=>{const on=ks[j]===k;c2.classList.toggle('sel',on);const ch=c2.querySelector('.mchk');if(on&&!ch){const sp=document.createElement('span');sp.className='mchk';sp.textContent='✔';c2.querySelector('.mthumb').appendChild(sp);}if(!on&&ch)ch.remove();});};gr.appendChild(el);});
 if(!keep){const si=Math.max(0,ks.indexOf(SEL.arena));mapIdx=si-1;}mapSlide(0);
 const dr=$('mDiffRow');dr.innerHTML='';dr.classList.toggle('hide',mapMode!=='bot');
 if(mapMode==='bot')[[0,'Лёгкий','#7ee35a'],[1,'Средний','#ffd23f'],[2,'Сложный','#ff4b4b']].forEach(([v,l,col])=>{const b=document.createElement('button');b.className='dcard'+(SEL.diff===v?' on':'');b.style.setProperty('--c',col);
  b.innerHTML='<span class="dbot dbot'+v+'"></span><b>'+l+'</b><span class="dst">'+'★'.repeat(v+1)+'<i>'+'★'.repeat(2-v)+'</i></span>';b.onclick=()=>{SEL.diff=v;saveSel();SFX.click();dr.querySelectorAll('.dcard').forEach((d2,j)=>d2.classList.toggle('on',j===v));};dr.appendChild(b);});
}
$('mPrev').onclick=()=>{mapSlide(-1);SFX.click();};$('mNext').onclick=()=>{mapSlide(1);SFX.click();};
$('mBack').onclick=()=>{if(mapMode==='net')netClose(true);hide('maps');show('menu');refreshMain();};
$('mGo').onclick=()=>{hide('maps');if(mapMode==='net'){netHostStart();return;}startGame(mapMode);};
$('play1').onclick=()=>openMaps('bot');
function goFull(){try{const el=document.documentElement;const r=el.requestFullscreen?el.requestFullscreen():el.webkitRequestFullscreen&&el.webkitRequestFullscreen();if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}).catch(()=>{});}catch(e){}}
function togglePause(fromNet){if(!G||G.demo||G.state==='end')return;paused=!paused;if(G.net&&!fromNet)netSend({t:'pause',v:paused});paused?show('pause'):hide('pause');}
$('resume').onclick=()=>{paused=false;hide('pause');};
function toMenu(){if(G&&G.net)netClose(true);paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);}
$('toMenu1').onclick=toMenu;$('toMenu2').onclick=toMenu;
$('again').onclick=()=>{if(G&&G.net){netAgain();return;}hide('over');startMatch(false);};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.demo&&!G.net&&!paused&&G.state!=='end')togglePause();});
/* ----- окна ----- */
function popg(html){$('popgIn').innerHTML=html;show('popg');}
function closePop(){hide('popg');refreshMain();}
$('openMulti').onclick=()=>openWifi(); // игра только по сети: сразу «создать / присоединиться»
const QUESTS=[
 {stat:'wins',icon:'🏆',t:'Выиграй матчи у бота',base:3,rc:50},
 {stat:'kos',icon:'💥',t:'Ударь соперника по голове',base:10,rc:40},
 {stat:'flips',icon:'🔄',t:'Сделай сальто в воздухе',base:5,rc:30},
 {stat:'matches',icon:'🎮',t:'Сыграй матчи',base:5,rc:30},
 {stat:'pvp',icon:'👥',t:'Сыграй с другом по сети',base:2,rc:40},
 {stat:'hardWins',icon:'🔥',t:'Победи сложного бота',base:1,rg:3},
 {stat:'buys',icon:'🛒',t:'Купи что-нибудь в магазине',base:2,rc:30}];
function qTier(q){return SAVE.q[q.stat]||0;}
function qTarget(q){return q.base*(qTier(q)+1);}
const QICO={wins:'cup',kos:'boom',matches:'pad',pvp:'multi',buys:'shop',hardWins:'chest',flips:'nitro'};
function openQuests(quiet){if(!quiet)SFX.click();let h='<div class="ribbon"><img class="uii" src="assets/ui/cup.png">ЗАДАНИЯ</div><div class="qlist'+(quiet?' quiet':'')+'">';
 QUESTS.forEach((q,i)=>{const v=SAVE.stats[q.stat]||0,tg=qTarget(q),tr=qTier(q),done=v>=tg;const rw=q.rg?(q.rg+tr)+' 💎':Math.round(q.rc*(1+tr*0.5))+' 🪙';
  h+='<div class="qrow'+(done?' qdone':'')+'"><div class="qi">'+(QICO[q.stat]?'<img class="uii" src="assets/ui/'+QICO[q.stat]+'.png">':q.icon)+'</div><div class="qt">'+q.t+' <span style="opacity:.7">('+Math.min(v,tg)+'/'+tg+')</span><div class="qb"><i style="width:'+Math.round(100*Math.min(1,v/tg))+'%"></i></div></div>'+
   '<button class="pxbtn '+(done?'grn2':'navy')+'" data-q="'+i+'">'+(done?'Забрать ':'')+emo(rw)+'</button></div>';});
 popg(h+'</div><button class="pxbtn red2" style="padding:8px 18px" onclick="closePop()">Закрыть</button>');
 document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=QUESTS[+b.dataset.q];if((SAVE.stats[q.stat]||0)<qTarget(q)){toast('Ещё не выполнено');return;}
  const tr=qTier(q);if(q.rg)SAVE.gems+=q.rg+tr;else SAVE.coins+=Math.round(q.rc*(1+tr*0.5));SAVE.q[q.stat]=tr+1;save();buySnd();openQuests(true);});}
$('openQuests').onclick=openQuests;
const CAL_REW=[[40,'c'],[60,'c'],[2,'g'],[90,'c'],[120,'c'],[4,'g'],[10,'g']];
function openCal(){SFX.click();const can=SAVE.cal.last!==today(),cur=SAVE.cal.day%7,got=can?cur:(cur||(SAVE.cal.day?7:0)); // сколько дней этой недели уже забрано
 let h='<div class="ribbon"><img class="uii" src="assets/ui/cal.png">НАГРАДЫ ЗА ВХОД</div><div class="sub">Заходи каждый день — награды растут!</div><div class="cal">';
 const CALIMG=['c1','c2','g1','c3','c4','g2','g4'];
 CAL_REW.forEach(([n,cu],i)=>{const done=i<got,now=i===cur&&can;h+='<div class="cday'+(done?' done':'')+(now?' now':'')+(i===6?' big':'')+(cu==='g'?' gem':'')+'"><div class="cdn">ДЕНЬ '+(i+1)+'</div><div class="ci"><div class="cglow"></div><img src="assets/ui/'+CALIMG[i]+'.png">'+(done?'<span class="cok">✔</span>':'')+'</div><div class="cam">'+(cu==='g'?'<img class="uii" src="assets/ui/gem.png">':'<img class="uii" src="assets/ui/coin.png">')+n+'</div></div>';});
 popg(h+'</div>'+(can?'<button class="pxbtn grn2" style="padding:10px 26px;font-size:20px" id="calGet">Забрать</button> ':'<div class="sub">Следующая награда — завтра</div>')+'<button class="pxbtn red2" style="padding:8px 18px" onclick="closePop()">Закрыть</button>');
 if($('calGet'))$('calGet').onclick=()=>{if(SAVE.cal.last===today())return;const [n,cu]=CAL_REW[cur];if(cu==='g')SAVE.gems+=n;else SAVE.coins+=n;SAVE.cal.day++;SAVE.cal.last=today();save();buySnd();toast('+'+n+' '+curIcon(cu));uiSnd&&uiSnd('ui_win',0.5);openCal();};}
$('openCal').onclick=openCal;
function openGift(title,icon,can,onOpen,waitText){SFX.click();
 popg('<div class="ttl" style="font-size:28px">'+title+'</div><div class="gift'+(can?'':' open')+'" id="giftI">'+icon+'</div><div class="rew" id="giftR">'+(can?'':waitText)+'</div>'+
  (can?'<button class="pxbtn yel2" style="padding:10px 26px;font-size:20px" id="giftOpen">Открыть!</button> ':'')+'<button class="pxbtn red2" style="padding:8px 18px" onclick="closePop()">Закрыть</button>');
 if($('giftOpen'))$('giftOpen').onclick=()=>{const r=onOpen();$('giftI').classList.add('open');$('giftR').textContent=r;$('giftOpen').remove();save();buySnd();};}

// ---------- КЕЙС-РУЛЕТКА (сундук и ежедневный бонус) ----------
const RAR={c:['Обычное','#9aa4b8'],r:['Редкое','#3d8bff'],e:['Эпическое','#a855ff'],l:['Легенда','#ffb21f']};
function casePool(gold){const L=[];const add=(w,it)=>L.push([w,it]);
 add(gold?30:46,{t:'c',n:gold?[40,80]:[15,40],r:'c'});add(gold?20:16,{t:'c',n:gold?[100,180]:[50,90],r:'r'});
 add(gold?18:14,{t:'g',n:gold?[3,8]:[1,3],r:'r'});add(gold?8:4,{t:'g',n:gold?[10,20]:[4,8],r:'e'});
 add(8,{t:'skn',r:'r'});add(7,{t:'acc',r:'e'});add(gold?6:3,{t:'drv',r:'e'});add(gold?3:1,{t:'w',r:'l'});return L;}
function rollItem(gold){const P=casePool(gold);let tot=P.reduce((a,b)=>a+b[0],0),x=Math.random()*tot;for(const [w,it] of P){if((x-=w)<=0)return makeReward(it);}return makeReward(P[0][1]);}
function makeReward(it){const o={t:it.t,r:it.r};if(it.n)o.n=it.n[0]+Math.floor(Math.random()*(it.n[1]-it.n[0]+1));
 if(it.t==='skn')o.k=pickR(Object.keys(SKINS).filter(k=>k!=='std'));if(it.t==='acc')o.k=pickR(Object.keys(ACCS).filter(k=>k!=='none'));
 if(it.t==='drv')o.k=pickR(HEAD_IMGS.filter(k=>k!=='h_racer'));if(it.t==='w')o.k=pickR(GKEYS.filter(k=>GADGETS[k].price>=500));return o;}
function rewLabel(o){return o.t==='c'?'+'+o.n+' 🪙':o.t==='g'?'+'+o.n+' 💎':o.t==='skn'?'Наклейка «'+SKINS[o.k].name.replace(/[«»]/g,'')+'»':o.t==='acc'?ACCS[o.k].name:o.t==='drv'?'Водитель '+DRIVERS[o.k].name:GADGETS[o.k].icon+' '+GADGETS[o.k].name;}
const WPN_IMG={ram:'ram',drill:'drill',mines:'mine',flame:'flame',cannon:'cannon',rocketl:'rocketl',laser:'laser'};
function rewImg(o){if(o.t==='c')return 'assets/ui/c'+(o.n>=400?5:o.n>=200?4:o.n>=100?3:o.n>=50?2:1)+'.png';if(o.t==='g')return 'assets/ui/g'+(o.n>=40?5:o.n>=20?4:o.n>=10?3:o.n>=5?2:1)+'.png';
 if(o.t==='skn')return SKINS[o.k].img?'assets/stk/'+o.k+'.png':'assets/stk/s95.png';if(o.t==='acc')return ACCS[o.k].img?'assets/acc/'+o.k+'.png':null;if(o.t==='drv')return 'assets/drivers/'+(o.k==='h_ginger'?'h_khan':o.k)+'.png';
 if(o.t==='w')return WPN_IMG[o.k]?'assets/wpn/'+WPN_IMG[o.k]+'.png':o.k==='saw'||o.k==='hammer'?'assets/icons/i_'+o.k+'.png':null;return null;}
function rewHTML(o,i){const im=rewImg(o);if(im)return '<div class="citem r_'+o.r+'" style="--rc:'+RAR[o.r][1]+'"><div class="cglow"></div><img class="cimg" src="'+im+'"><div class="cnm">'+(o.t==='c'||o.t==='g'?'+'+o.n:rewLabel(o).replace(/^Водитель /,'').replace(/^Наклейка /,''))+'</div></div>';
 return rewHTML0(o,i);}
function rewHTML0(o,i){const ic=o.t==='c'?'🪙':o.t==='g'?'💎':o.t==='skn'?'🏷️':o.t==='w'?GADGETS[o.k].icon:'';
 return '<div class="citem" style="--rc:'+RAR[o.r][1]+';background:linear-gradient(#2e3560,'+RAR[o.r][1]+'55)">'+(ic?'<div class="ic">'+ic+'</div>':'<canvas width="96" height="64" data-i="'+i+'"></canvas>')+'<div>'+(o.t==='c'||o.t==='g'?(o.t==='c'?o.n:o.n):rewLabel(o).replace(/^Водитель /,'').replace(/^Наклейка /,''))+'</div></div>';}
function drawRewThumb(cv,o){const c=cv.getContext('2d');c.clearRect(0,0,96,64);if(o.t==='drv')drawHead(c,48,34,19,PCOL[0],false,o.k);if(o.t==='acc')drawHeadUI(c,48,36,17,PCOL[0],false,SAVE.look[0].d,o.k);}
function giveReward(o){if(o.t==='c')SAVE.coins+=o.n;else if(o.t==='g')SAVE.gems+=o.n;
 else{const bag=o.t==='skn'?SAVE.skn:o.t==='acc'?SAVE.acc:o.t==='drv'?SAVE.drv:SAVE.owned;if(bag[o.k]){SAVE.coins+=60;return' (уже было → +60 🪙)';}bag[o.k]=true;}return'';}
function openCase(gold){SFX.click();const title=gold?'🎁 ЕЖЕДНЕВНЫЙ БОНУС':'🧰 БЕСПЛАТНЫЙ СУНДУК',can=gold?SAVE.bonusLast!==today():Date.now()>=SAVE.chestNext;
 if(!can){popg('<div class="ribbon"><img class="uii" src="assets/ui/'+(gold?'gift':'chest')+'.png">'+title.replace(/^\S+ /,'')+'</div><div class="waitPic"><i></i><img src="assets/ui/'+(gold?'gift':'chest')+'_wait.png"></div><div class="rew waitT">'+(gold?'Новый подарок — завтра!':'Откроется через <b id="cLeft">'+timeLeft(SAVE.chestNext)+'</b>')+'</div><button class="pxbtn grn2" style="padding:8px 30px" onclick="closePop()">Хорошо</button>');
  if(!gold){const el=$('cLeft'),tm=setInterval(()=>{if(!el||!el.isConnected||$('popg').classList.contains('hide')){clearInterval(tm);return;}if(Date.now()>=SAVE.chestNext){clearInterval(tm);openCase(false);return;}el.textContent=timeLeft(SAVE.chestNext);},500);}return;}
 popg('<div class="ribbon"><img class="uii" src="assets/ui/'+(gold?'gift':'chest')+'.png">'+title.replace(/^\S+ /,'')+'</div><div class="sub">Нажми на '+(gold?'подарок':'сундук')+', чтобы открыть!</div><div class="chestBig" id="cBig"><div class="chray"></div><img src="assets/ui/'+(gold?'gift':'chest')+'.png"></div><div id="cArea"></div><div id="cBtns"><button class="pxbtn red2" style="padding:8px 18px" onclick="closePop()">Закрыть</button></div>');
 // Приз определяется и сохраняется СРАЗУ, прокрутка — только показ. Поэтому закрытие окна/вкладки не теряет и не удваивает приз.
 const big=$('cBig');big.onclick=()=>{big.onclick=null;if(gold?SAVE.bonusLast===today():Date.now()<SAVE.chestNext)return;
  if(gold)SAVE.bonusLast=today();else SAVE.chestNext=Date.now()+4*3600*1000;
  const N=18,WIN=13,items=[];for(let i=0;i<N;i++)items.push(rollItem(gold));const win=items[WIN],extra=giveReward(win);save();
  const gone=el=>!el.isConnected||$('popg').classList.contains('hide'),late=()=>{refreshMain();toast(rewLabel(win)+extra);};
  {const sb=big.previousElementSibling;if(sb)sb.style.visibility='hidden';}big.classList.add('boom');$('cBtns').innerHTML='';tone(300,0.3,'square',0.08,900);
  setTimeout(()=>{if(gone(big)){late();return;}big.remove();const wim=rewImg(win);
   // место под приз и кнопку занято заранее — окно не меняет размер, когда лента остановилась
   $('cArea').innerHTML='<div class="case'+(gold?' gold':'')+'"><canvas id="cStrip"></canvas></div><div id="cWin" class="cwait"><div class="caseWin" style="--rc:'+RAR[win.r][1]+'">'+(wim?'<img class="cwimg" src="'+wim+'">':'')+'<div style="font-size:13px;color:'+RAR[win.r][1]+'">'+RAR[win.r][0].toUpperCase()+'</div><div style="font-size:26px;font-weight:900">'+emo(rewLabel(win))+'</div><div style="font-size:13px;opacity:.85">'+extra+'</div></div></div>';
   $('cBtns').className='cwait';$('cBtns').innerHTML='<button class="pxbtn grn2 cgrab" disabled>✔ ЗАБРАТЬ</button>';
   /* ЛЕНТА НА ОДНОМ ХОЛСТЕ. Раньше это был слой из 30 карточек шириной ~12 000 точек: iPhone держит такой кусками и на ходу выбрасывает их — окно моргало.
      Теперь холст размером с окошко, каждый кадр рисуем только 6–7 видимых карточек.
      26.12: лента летела до 2500 точек в секунду — карточка перескакивала за кадр треть своей ширины, и глаз видел мигание (как колесо в кино). Теперь не быстрее ~11 точек за кадр,
      а фон, стрелка, рамка и тени — на том же НЕПРОЗРАЧНОМ холсте, поверх него ничего не лежит */
   const st=$('cStrip'),cw=$('cWin'),cb=$('cBtns'),btn=cb.firstChild,IW=132,target=WIN*IW+62+(Math.random()*70-35),R=Math.min(3,Math.max(2,devicePixelRatio||1)),VW=st.parentNode.clientWidth,VH=st.parentNode.clientHeight;
   st.width=Math.round(VW*R);st.height=Math.round(VH*R);const X=st.getContext('2d',{alpha:false}),im={},card={};
   const bg=document.createElement('canvas'),fg=document.createElement('canvas');for(const q of [bg,fg]){q.width=st.width;q.height=st.height;}
   {const x=bg.getContext('2d');x.scale(R,R);const g=x.createLinearGradient(0,0,0,VH);g.addColorStop(0,gold?'#3a2a08':'#1a1d42');g.addColorStop(1,gold?'#6a4a10':'#2c3070');x.fillStyle=g;x.fillRect(0,0,VW,VH);
    const f=fg.getContext('2d');f.scale(R,R);for(const [a,b] of [[0,80],[VW,VW-80]]){const h=f.createLinearGradient(a,0,b,0);h.addColorStop(0,'rgba(13,14,24,.92)');h.addColorStop(1,'rgba(13,14,24,0)');f.fillStyle=h;f.fillRect(Math.min(a,b),0,80,VH);}
    f.fillStyle='#0d0e18';f.fillRect(VW/2-4,0,8,VH);f.fillStyle='#ffd23f';f.fillRect(VW/2-2,0,4,VH);f.lineWidth=3;f.strokeStyle='#0d0e18';f.lineJoin='round';for(const [y,d] of [[0,1],[VH,-1]]){f.beginPath();f.moveTo(VW/2-15,y);f.lineTo(VW/2+15,y);f.lineTo(VW/2,y+17*d);f.closePath();f.stroke();f.fill();}}
   const pic=o=>{const u=rewImg(o);if(u&&!im[u]){im[u]=new Image();im[u].src=u;}return u?im[u]:null;};items.forEach(pic);
   const mk=(i)=>{const o=items[i],g=pic(o),lab=o.t==='c'||o.t==='g'?'+'+o.n:o.t==='w'?GADGETS[o.k].name:rewLabel(o).replace(/^Водитель /,'').replace(/^Наклейка /,''),k=o.t+(o.k||'')+lab;if(card[k])return card[k];if(g&&!(g.complete&&g.naturalWidth)&&!g.bad)return null;
    const c=document.createElement('canvas');c.width=124*R;c.height=142*R;const x=c.getContext('2d'),q=RAR[o.r][1];x.scale(R,R);x.beginPath();x.roundRect?x.roundRect(1.5,1.5,121,139,6):x.rect(1.5,1.5,121,139);x.fillStyle='#1c1f48';x.fill();
    const gr=x.createRadialGradient(62,60,4,62,60,86);gr.addColorStop(0,q+'cc');gr.addColorStop(.55,q+'44');gr.addColorStop(1,q+'00');x.fillStyle=gr;x.fill();x.lineWidth=2;x.strokeStyle=q;x.globalAlpha=.75;x.strokeRect(4,4,116,134);x.globalAlpha=1;x.lineWidth=3;x.strokeStyle='#0d0e18';x.stroke();
    if(g&&g.naturalWidth){const z=Math.min(86/g.naturalWidth,86/g.naturalHeight),w=g.naturalWidth*z,h=g.naturalHeight*z;x.drawImage(g,62-w/2,54-h/2,w,h);}
    else if(o.t==='acc'||o.t==='drv'){const t=document.createElement('canvas');t.width=96;t.height=64;drawRewThumb(t,o);x.drawImage(t,8,18,108,72);}
    else{x.font='46px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.t==='c'?'🪙':o.t==='g'?'💎':o.t==='w'?GADGETS[o.k].icon:'🏷️',62,54);}
    x.textAlign='center';x.textBaseline='middle';const big=o.t==='c'||o.t==='g';x.font='900 '+(big?20:13)+'px FHInter,system-ui,sans-serif';const L=[''];for(const w of lab.split(' ')){const y=(L[L.length-1]+' '+w).trim();if(L[L.length-1]&&x.measureText(y).width>110&&L.length<2)L.push(w);else L[L.length-1]=y;}
    x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#0d0e18';x.fillStyle='#fff';L.forEach((l,n)=>{const y=118+(n-(L.length-1)/2)*15;x.strokeText(l,62,y,112);x.fillText(l,62,y,112);});return card[k]=c;};
   const put=(p,win)=>{X.setTransform(R,0,0,R,0,0);X.drawImage(bg,0,0,VW,VH);const y=(VH-142)/2,a=Math.max(0,Math.floor((p-VW/2)/IW)),b=Math.min(N-1,Math.floor((p+VW/2)/IW));
    for(let i=a;i<=b;i++){const c=mk(i),x=i*IW-p+VW/2;if(c)X.drawImage(c,x,y,124,142);if(win&&i===WIN){X.lineWidth=5;X.strokeStyle='#ffd23f';X.strokeRect(x+1,y+1,122,140);}}X.drawImage(fg,0,0,VW,VH);FH_caseX=p;};
   let lastI=-1,t0=0;const free=()=>{FH_spin=0;for(const k in card)card[k].width=0;bg.width=fg.width=0;};put(62);
   const done=()=>{put(target,1);free();if(uiSnd)uiSnd('ui_reward',0.5);else buySnd();cw.className='';cb.className='';btn.disabled=false;btn.onclick=()=>{btn.onclick=null;closePop();};
    for(let i=0;i<40;i++){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;top:55%;width:10px;height:10px;z-index:30;pointer-events:none;background:'+pickR(['#ffd23f','#ff4b4b','#3d8bff','#7cf29a','#a855ff'])+';transition:transform 1.1s cubic-bezier(.2,.8,.3,1),opacity 1.1s';document.body.appendChild(d);
     requestAnimationFrame(()=>{d.style.transform='translate('+rnd(-380,380)+'px,'+rnd(-320,180)+'px) rotate('+rnd(0,720)+'deg)';d.style.opacity='0';});setTimeout(()=>d.remove(),1200);}};
   /* меню позади на время прокрутки замирает — телефон занят только лентой */
   FH_spin=1;
   const A0=.1,EZ=k=>{const v=2;return k<A0?v*k*k/(2*A0):v*A0/2+v*(1-A0)/2*(1-Math.pow(1-(k-A0)/(1-A0),2));}; // разгон, потом ровное торможение
   const step=now=>{if(gone(st)){free();late();return;}if(!t0)t0=now;const k=Math.min(1,(now-t0)/5200);if(k>=1){done();return;}
    const x=62+(target-62)*EZ(k);put(x);const i=Math.floor(x/IW);if(i!==lastI){lastI=i;if(!(uiSnd&&uiSnd('ui_tick',0.3)))tone(900+Math.random()*200,0.03,'square',0.04);}requestAnimationFrame(step);};
   // сначала все картинки и карточки полностью готовы, потом крутим: подгрузка на ходу и была «зависанием»
   const go=()=>{if(go.on)return;go.on=1;if(gone(st)){free();late();return;}for(const u in im)if(!im[u].naturalWidth)im[u].bad=1;for(let i=0;i<N;i++)mk(i);put(62);requestAnimationFrame(step);};
   setTimeout(go,900);Promise.all(Object.values(im).map(i=>i.decode?i.decode().catch(()=>0):0)).then(()=>requestAnimationFrame(go));},450);};}

$('openDaily').onclick=()=>openCase(true);
const _oldDaily=()=>openGift('🎁 ЕЖЕДНЕВНЫЙ БОНУС','🎁',SAVE.bonusLast!==today(),()=>{SAVE.bonusLast=today();const c=40+Math.floor(Math.random()*41);SAVE.coins+=c;let r='+'+c+' 🪙';if(Math.random()<0.35){const g=5+Math.floor(Math.random()*6);SAVE.gems+=g;r+='  +'+g+' 💎';}return r;},'Приходи завтра!');
$('openChest').onclick=()=>openCase(false);
const _oldChest=()=>openGift('🧰 БЕСПЛАТНЫЙ СУНДУК','🧰',Date.now()>=SAVE.chestNext,()=>{SAVE.chestNext=Date.now()+4*3600*1000;const c=80+Math.floor(Math.random()*121),g=2+Math.floor(Math.random()*4);SAVE.coins+=c;SAVE.gems+=g;return '+'+c+' 🪙  +'+g+' 💎';},'Откроется через '+timeLeft(SAVE.chestNext));
/* ----- превью ----- */
function drawCarTo(canvas,type,lo,scale,p=0){if(!canvas.dataset.hr&&canvas.width<200){const w=canvas.width,h=canvas.height,cw=canvas.clientWidth,ch=canvas.clientHeight;canvas.dataset.hr=3;canvas.width=w*3;canvas.height=h*3;if(!canvas.style.width){canvas.style.width=(cw||w)+'px';canvas.style.height=(ch||h)+'px';}}
 const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
 const car=makeCar(type,1,0,0,p);equipCar(car,lo.g,lo.up);
 // рамка машины целиком (кузов-спрайт, колёса, голова, оружие) — вписываем в карточку
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const ad=(x,y)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);};
 car.circles.forEach(q=>{if(['hammer','saw','ram','drill'].includes(q.t))return;ad(q.lx-q.r,q.ly-q.r);ad(q.lx+q.r,q.ly+q.r);});const d=car.d;
 if(d.sprite){const S=d.spr;ad(-S.ox*S.sc-car.cx,-S.oy*S.sc-car.cy);ad(((S.w||256)-S.ox)*S.sc-car.cx,((S.h||128)-S.oy)*S.sc-car.cy);}
 ad(d.head[0]-car.cx,d.head[1]-d.head[2]*(car.acc&&ACCS[car.acc]&&ACCS[car.acc].seat?3:1.9)-car.cy);
 if(car.gadget&&FHW&&d.sprite)try{const b=FHW.mount(car,car.gadget).box;if(b){ad(b[0]-car.cx,b[1]-car.cy);ad(b[2]-car.cx,b[3]-car.cy);}}catch(e){} // оружие тоже целиком в кадре
 if(FHW&&d.sprite&&FHW.parts)try{for(const k of FHW.parts(car)){const b=FHW.mount(car,k).box;ad(b[0]-car.cx,b[1]-car.cy);ad(b[2]-car.cx,b[3]-car.cy);}}catch(e){}

ad(x1+18,y0-14);
 const bw=x1-x0,bh=y1-y0,k=Math.min(scale*1.6*(canvas.dataset.hr?+canvas.dataset.hr:Math.max(1,canvas.width/150)),canvas.width*0.9/bw,canvas.height*0.86/bh);
 const tx=canvas.width/2-(x0+bw/2)*k,ty=canvas.height/2-(y0+bh/2)*k;canvas.__tf={k,tx,ty,car};c.setTransform(k,0,0,k,tx,ty);drawCar(c,car,performance.now()/1000);}
function lookUp(type,p,over){const lo=playerLoadout(type,p),up=Object.assign({},lo.up,over||{});if(over&&'g' in over&&!over.wpl&&FHW)up.wpl=FHW.places(type,over.g);return{g:over&&'g' in over?over.g:lo.g,up};}
/* ----- ГАРАЖ ----- */
let lastUp=null;
function stars(n,newIdx){let h='';for(let i=0;i<5;i++)h+='<span class="st'+(i<n?' f':'')+(i===newIdx?' new':'')+'">★</span>';return h;}
function carStats(type){const d=CARS[type],L=SAVE.cars[type].lvl-1;if(d.sprite)return[['Полёт',d.air/22]];return[['Скорость',d.speed*(1+0.05*L)/860],['Сцепление',d.mu*(1+0.08*L)/1.65],['Масса',d.mass*(1+0.06*L)/2.6],['Полёт',d.air/14]];}
function priceTxt(pr){return fmt(pr[0])+' '+curIcon(pr[1]);}
function refreshGarage(){
 SEL.gtab=0;$('garage').scrollLeft=0;const p=0,cur=SEL.cars[p];if(!SEL.gview)SEL.gview=cur;const view=SEL.gview,sc=SAVE.cars[view],d=CARS[view];
 $('gcoins').textContent=fmt(SAVE.coins);$('ggems').textContent=fmt(SAVE.gems);
 const peds=$('peds');peds.innerHTML='';
 CAR_ORDER.filter(k=>SAVE.cars[k].own).forEach(k=>{const c=SAVE.cars[k];const el=document.createElement('div');el.className='ped'+(k===cur?' sel':'')+(k===view?' view':'')+(c.own?'':' lock');
  const ni=lastUp&&lastUp.k===k?lastUp.i:-1;
  el.innerHTML='<div class="nmb">'+CARS[k].name+'</div><canvas width="96" height="50"></canvas><div class="pl">'+stars(c.lvl,ni)+'</div><div class="lv">'+(c.own?(k===cur?'✔ ВЫБРАНА':'УР '+c.lvl):'🔒 '+priceTxt(CAR_PRICE[k]))+'</div>'+(c.own?'':'<div class="lk">🔒</div>');
  drawCarTo(el.querySelector('canvas'),k,lookUp(k,p),0.4,p);
  el.onclick=()=>{SFX.click();SEL.gview=k;if(c.own){SEL.cars[p]=k;saveSel();}lastUp=null;refreshGarage();};
  peds.appendChild(el);});
 lastUp=null;
 let info='<div class="gbh">'+d.name+'</div><div class="gdesc">'+d.desc+'</div>';
 if(d.sprite){const bar=(l,v,c)=>'<div class="gst"><span>'+l+'</span><em><i style="width:'+Math.round(clamp(v,0.1,1)*100)+'%;background:'+c+'"></i></em></div>';
  info+=bar('Скорость',(d.speed/1480-0.65)/0.65,'#ffd23f')+bar('Разгон',(d.acc-0.6)/0.7,'#7cf29a')+bar('Броня',(d.mass-0.7)/1.0,'#9ab4ff')+bar('Сцепление',(d.grip0-0.75)/0.45,'#ff9a5a')+bar('Нитро',(d.nitro-0.7)/0.7,'#59d7ff');}
 carStats(view).forEach(([n,v])=>info+='<div class="stat"><span>'+n+'</span><div class="bar"><i style="width:'+Math.round(clamp(v,0.05,1)*100)+'%"></i></div></div>');
 {const pk=PERK_OF[SEL.gview||''];if(pk)info+='<div style="margin-top:6px;font-size:13px;font-weight:900;color:#d6a8ff"><img class="uii" src="assets/ui/p_'+pk+'.png"> '+PERKS[pk].name+'</div><div style="font-size:11px;opacity:.8">'+PERKS[pk].desc+'</div>';}
 $('gInfo').innerHTML=info;
 let act='';
 if(!sc.own)act='<div class="lbl">Машина закрыта</div><button class="pxbtn grn2" style="padding:10px 18px;font-size:19px" id="gBuy">Купить '+priceTxt(CAR_PRICE[view])+'</button>';
 else if(sc.lvl<5)act='<div class="gbh">Уровень '+sc.lvl+' → '+(sc.lvl+1)+'</div><div style="font-size:26px">'+stars(sc.lvl)+'</div><button class="pxbtn grn2" style="padding:10px 18px;font-size:19px" id="gUp">⬆ Улучшить '+fmt(LVL_PRICE[sc.lvl])+' 🪙</button><div class="gdesc">+2% скорость · +3% разгон · +7% сцепление · +12% нитро · −8% урона</div>';
 else act='<div class="gbh">Максимум!</div><div style="font-size:26px">'+stars(5)+'</div>';
 $('gAct').innerHTML=act;
 if($('gBuy'))$('gBuy').onclick=()=>{if(!pay(CAR_PRICE[view]))return;sc.own=true;SEL.cars[p]=view;saveSel();toast(d.name+' теперь твоя!');refreshGarage();};
 if($('gUp'))$('gUp').onclick=()=>{if(!pay([LVL_PRICE[sc.lvl],'c']))return;sc.lvl++;save();lastUp={k:view,i:sc.lvl-1};refreshGarage();};
 const eq=SAVE.equip[view],G0=eq&&SAVE.owned[eq]?GADGETS[eq]:null,lk=SAVE.look[p];
 const tile=(id,ic,l,v,cls)=>'<button class="gtile'+(cls||'')+'" id="'+id+'"><span class="gti">'+ic+'</span><span class="gtt"><small>'+l+'</small><b>'+v+'</b></span><span class="gtg">›</span></button>';
 $('gWpn').innerHTML='<div class="gbh">⚙ Снаряжение</div><div class="gtiles">'+(sc.own?tile('gSlot',G0?(FH_GI&&FH_GI[eq]?'<img src="assets/icons/i_'+FH_GI[eq]+'.png" style="width:30px;height:30px;object-fit:contain">':G0.icon):'🔫','Оружие',G0?G0.name:'нет',' gold'):'')+
  tile('gDrv','🧑','Водитель',DRIVERS[lk.d].name)+tile('gSkn','🎨','Наклейка',SKINS[carStk(view)].name)+tile('gAcc','🪖','Аксессуар',(ACCS[lk.a]||ACCS.none).name)+'</div>';
 if($('gSlot'))$('gSlot').onclick=()=>openPicker('w',view,p);$('gDrv').onclick=()=>openPicker('d',view,p);$('gSkn').onclick=()=>openPicker('s',view,p);$('gAcc').onclick=()=>openPicker('a',view,p);
}
function openPicker(kind,type,p){
 const gr=$('wpgrid');gr.innerHTML='';const lvl=SAVE.cars[type].lvl;
 const add=(label,on,draw,pick)=>{const el=document.createElement('div');el.className='wcard own'+(on?' eq':'');el.innerHTML='<canvas width="104" height="52"></canvas><div class="nm">'+label+'</div><button class="pbtn gold">'+(on?'✔ Выбрано':'Выбрать')+'</button>';draw(el.querySelector('canvas'));el.querySelector('button').onclick=()=>{pick();save();SFX.click();hide('wpick');refreshGarage();};gr.appendChild(el);};
 if(kind==='w'){$('wpTitle').textContent='ВЫБЕРИ ОРУЖИЕ';add('Без оружия',!SAVE.equip[type],cv=>drawCarTo(cv,type,lookUp(type,p,{g:null}),0.5,p),()=>{delete SAVE.equip[type];});
  GKEYS.filter(k=>SAVE.owned[k]).forEach(k=>add(GADGETS[k].icon+' '+GADGETS[k].name,SAVE.equip[type]===k,cv=>drawCarTo(cv,type,lookUp(type,p,{g:k}),0.5,p),()=>{SAVE.equip[type]=k;}));}
 if(kind==='d'){$('wpTitle').textContent='ВЫБЕРИ ВОДИТЕЛЯ';Object.keys(DRIVERS).filter(k=>SAVE.drv[k]).forEach(k=>add(DRIVERS[k].name,SAVE.look[p].d===k,cv=>{const c=cv.getContext('2d');c.clearRect(0,0,104,52);drawHead(c,52,30,15,PCOL[p],false,k,'none');},()=>{SAVE.look[p].d=k;}));}
 if(kind==='a'){$('wpTitle').textContent='ВЫБЕРИ АКСЕССУАР';Object.keys(ACCS).filter(k=>SAVE.acc[k]).forEach(k=>add(ACCS[k].name,SAVE.look[p].a===k,cv=>{const c=cv.getContext('2d');c.clearRect(0,0,104,52);drawHeadUI(c,52,30,15,PCOL[p],false,SAVE.look[p].d,k);},()=>{SAVE.look[p].a=k;}));}
 if(kind==='s'){$('wpTitle').textContent='НАКЛЕЙКА НА ЭТУ МАШИНУ';add('Без наклейки',carStk(type)==='std',cv=>drawCarTo(cv,type,lookUp(type,p,{skin:'std'}),0.5,p),()=>{assignStk('std',type);});Object.keys(SKINS).filter(k=>SAVE.skn[k]&&k!=='std').forEach(k=>{const o=stkCarOf(k);add(SKINS[k].name+(o&&o!==type?' (с «'+CARS[o].name+'»)':''),carStk(type)===k,cv=>drawCarTo(cv,type,lookUp(type,p,{skin:k}),0.5,p),()=>{assignStk(k,type);});});}
 const m=document.createElement('div');m.style.cssText='grid-column:1/-1;font-weight:800;padding:6px';m.innerHTML='Больше — в магазине! <button class="pbtn gold" id="toShop2">🛒 В магазин</button>';gr.appendChild(m);
 setTimeout(()=>{$('toShop2').onclick=()=>{hide('wpick');hide('garage');openShop(kind==='w'?'weapons':kind==='d'?'drivers':kind==='a'?'acc':'skins');};});
 show('wpick');}
$('wpClose').onclick=()=>hide('wpick');
$('openGarage').onclick=()=>{SFX.click();SEL.gview=SEL.cars[SEL.gtab];hide('menu');show('garage');refreshGarage();};
$('gBack').onclick=()=>{hide('garage');show('menu');refreshMain();};
SEL.gtab=0;
/* ----- МАГАЗИН ----- */
const SHOP_CATS=[['cars','<img class="uii" src="assets/ui/garage.png">','Машины'],['drivers','<img class="uii" src="assets/drivers/rookie.png">','Водители'],['skins','<img class="uii" src="assets/stk/s95.png">','Наклейки'],['acc','<img class="uii" src="assets/acc/hm_95.png">','Аксессуары'],['upgrades','<img class="uii" src="assets/ui/nitro.png">','Улучшения'],['weapons','<img class="uii" src="assets/ui/gear.png">','Оружие'],['gems','<img class="uii" src="assets/ui/gem.png">','Кристаллы'],['coins','<img class="uii" src="assets/ui/coin.png">','Монеты']];
let shopCat='cars',shopPage=0;
function openShop(cat){SFX.click();if(cat)shopCat=cat;shopPage=0;hide('menu');show('shop');refreshShop();}
const CARD_BG={o_starter:'stadium',o_ambulance:'neon',o_garbage:'build',c_military:'military',c_armored:'military',c_engineer:'build',c_racing:'stadium',c_cyber:'neon',g_buggy:'desert',o_dozer:'build',o_fire:'volcano',o_beetle:'farm',o_ice:'ice',o_dragon:'volcano',o_robot:'lab',o_pumpkin:'pumpkin',o_shark:'sea',o_monster:'stadium',o_racer:'stadium',o_crab:'sea',o_rover:'space',o_rocket:'space',o_tank3:'military',o_hotrod:'desert',g_pickup:'farm',g_rally:'desert',g_monster:'stadium',g_tractor:'farm',g_truck:'build',c_muscle:'neon',c_desert:'desert',c_police:'neon'};
function cardBg(k){return 'assets/cardbg/'+(CARD_BG[k]||'stadium')+'.jpg';}
function shopItems(){
 const p0=SEL.cars[0],L=[];
 if(shopCat==='cars')CAR_ORDER.forEach(k=>{const own=SAVE.cars[k].own,sel=SEL.cars[0]===k;L.push({bg:cardBg(k),nm:CARS[k].name,ds:CARS[k].desc+(PERK_OF[k]?' · <img class="uii" src="assets/ui/p_'+PERK_OF[k]+'.png"> '+PERKS[PERK_OF[k]].name:''),sel,draw:cv=>drawCarTo(cv,k,lookUp(k,0),0.62),
  btn:own?(sel?null:['ВЫБРАТЬ','blu2']):[priceTxt(CAR_PRICE[k]),'grn2'],act:()=>{if(own){SEL.cars[0]=k;saveSel();SFX.click();}else if(pay(CAR_PRICE[k])){SAVE.cars[k].own=true;SEL.cars[0]=k;saveSel();toast(CARS[k].name+' куплена!');}}});});
 if(shopCat==='drivers')Object.keys(DRIVERS).forEach(k=>{const D=DRIVERS[k],own=!!SAVE.drv[k],sel=SAVE.look[0].d===k;L.push({nm:D.name,sel,draw:cv=>{const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);drawHead(c,cv.width/2,cv.height/2+6,cv.height*0.36,PCOL[0],false,k,'none');},
  btn:own?(sel?null:['ВЫБРАТЬ','blu2']):[priceTxt(D.price),'grn2'],act:()=>{if(own){SAVE.look[0].d=k;save();SFX.click();}else if(pay(D.price)){SAVE.drv[k]=true;SAVE.look[0].d=k;save();toast(D.name+' в команде!');}}});});
 if(shopCat==='skins')Object.keys(SKINS).filter(k=>k!=='std').forEach(k=>{const S=SKINS[k],own=!!SAVE.skn[k],on=stkCarOf(k);L.push({nm:S.name,sel:!!on,ds:own?(on?'На машине: '+CARS[on].name:'Ещё не наклеена'):'Одна покупка — на одну машину',draw:cv=>drawCarTo(cv,'o_showcar',{g:null,up:{drv:'none',skin:k,acc:'none',lvl:1}},0.62),
  btn:own?[on?'📍 ПЕРЕКЛЕИТЬ':'📍 НАКЛЕИТЬ','blu2']:[priceTxt(S.price),'grn2'],act:()=>{if(own){SFX.click();openStkEd(k);}else if(pay(S.price)){SAVE.skn[k]=true;save();toast('Наклейка «'+S.name+'» куплена! Выбери машину');setTimeout(()=>openStkEd(k),250);}}});});
 if(shopCat==='acc')Object.keys(ACCS).forEach(k=>{const A=ACCS[k],own=!!SAVE.acc[k],sel=SAVE.look[0].a===k;L.push({nm:A.name,sel,draw:cv=>{const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);drawHeadUI(c,cv.width/2,cv.height*0.5+6,cv.height*0.36,PCOL[0],false,SAVE.look[0].d,k);},
  btn:own?(sel?null:['НАДЕТЬ','blu2']):[priceTxt(A.price),'grn2'],act:()=>{if(own){SAVE.look[0].a=k;save();SFX.click();}else if(pay(A.price)){SAVE.acc[k]=true;SAVE.look[0].a=k;save();toast(A.name+' куплено!');}}});});
 if(shopCat==='upgrades')Object.keys(UPG).forEach(k=>{const u=UPG[k],l=ugL(k),mx=l>=u.max;L.push({nm:u.name,stars:u.max>1?l:null,smax:u.max,ds:u.desc+(u.vis?'':' · для: '+CARS[window.ugCar?ugCar():SEL.cars[0]].name),img:'assets/ui/'+u.ico+'.png',ed:((k==='turret'||k==='mirror')&&l>0)?()=>openPlaceEd(k):null,
  draw:u.vis?cv=>{const t=window.ugCar?ugCar():p0,lo=lookUp(t,0,{g:null,ug:{[k]:Math.min(u.max,l+1)}});drawCarTo(cv,t,lo,.62);}:cv=>{const c=cv.getContext('2d'),im=IMG['ui_'+u.ico];if(im){const S=cv.height*0.82;c.drawImage(im,cv.width/2-S/2,cv.height/2-S/2,S,S);}},
  btn:mx?null:['⬆ '+fmt(u.price[l])+' 🪙','grn2'],selTxt:u.max>1?'★ МАКСИМУМ':'✔ КУПЛЕНО',sel:mx,act:()=>{if(pay([u.price[l],'c'])){(window.ugSet?ugSet(k,l+1):(SAVE.ug[k]=l+1));save();toast(u.name+(u.max>1?': уровень '+(l+1):' куплено!'));if(k==='turret')setTimeout(()=>openPlaceEd('turret'),300);}}});});
 if(shopCat==='weapons')GKEYS.forEach(k=>{const W0=GADGETS[k],own=!!SAVE.owned[k],on=SAVE.equip[p0]===k;L.push({nm:W0.name,ds:W0.desc,tag:W0.act?'⚡ КНОПКА':null,sel:on,draw:cv=>drawCarTo(cv,'o_starter',{g:k,up:{drv:SAVE.look[0].d||'h_racer',skin:'std',acc:'none',lvl:1}},0.62),
  btn:own?(on?null:['ПОСТАВИТЬ','blu2']):[fmt(W0.price)+' 🪙','grn2'],selTxt:'✔ НА МАШИНЕ',act:()=>{if(own){SAVE.equip[p0]=k;save();SFX.click();}else if(pay([W0.price,'c'])){SAVE.owned[k]=true;SAVE.equip[p0]=k;save();toast(W0.name+' куплено!');}}});});
 const pile=(icon,n)=>cv=>{const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);const key=icon==='star'?'ui_starter':'ui_'+(icon==='💎'?'g':'c')+Math.max(1,Math.min(5,n));const im=IMG[key];
  const g=c.createRadialGradient(cv.width/2,cv.height/2,4,cv.width/2,cv.height/2,cv.height*0.7);g.addColorStop(0,icon==='💎'?'rgba(90,190,255,.55)':'rgba(255,210,63,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height);
  if(im){const S=cv.height*0.92;c.drawImage(im,cv.width/2-S/2,cv.height/2-S/2,S,S);}};
 if(shopCat==='gems'){const iap=(nm,pr)=>()=>popg('<div class="ttl" style="font-size:26px">💳 ПОКУПКА</div><div class="sub" style="max-width:420px;margin:8px auto">«'+nm+'» за '+pr+'.<br>Оплата пройдёт через Google Play, когда игра выйдет на Android. В этой версии покупка недоступна.</div><button class="pxbtn grn2" style="padding:8px 22px" onclick="closePop()">Понятно</button>');
  if(!SAVE.starterBought)L.push({nm:'🔥 Стартовый набор',ds:'800 💎 + 20 000 🪙 + Дракон · один раз',tag:'−60%',draw:pile('star',5),btn:['5 990 ₸','yel2'],act:iap('Стартовый набор','5 990 ₸')});
  [[500,'4 990 ₸',2,null],[1200,'9 990 ₸',3,'+20%'],[2600,'19 990 ₸',4,'ХИТ +30%'],[7000,'49 990 ₸',5,'ВЫГОДНО +40%'],[15000,'99 990 ₸',6,'+50%']].forEach(([g,pr,n,tg])=>L.push({nm:fmt(g)+' кристаллов',ds:'',tag:tg||'',draw:pile('💎',n-1),btn:[pr,'yel2'],act:iap(fmt(g)+' 💎',pr)}));}
 if(shopCat==='gems')[[10,1000,1],[30,2700,2],[80,6500,3],[200,15000,4]].forEach(([g,c0,n])=>L.push({nm:g+' кристаллов',ds:'обмен монет',draw:pile('💎',n),btn:[fmt(c0)+' 🪙','grn2'],act:()=>{if(pay([c0,'c'])){SAVE.gems+=g;save();toast('+'+g+' 💎');}}}));
 if(shopCat==='coins'){const fr=Date.now()>=(SAVE.freeCoins||0);L.push({nm:'Бесплатно',ds:fr?'раз в 2 часа':'через '+timeLeft(SAVE.freeCoins),draw:pile('🪙',2),btn:fr?['+100 🪙','yel2']:null,selTxt:'⏳ ЖДИ',act:()=>{SAVE.freeCoins=Date.now()+2*3600*1000;SAVE.coins+=100;save();buySnd();toast('+100 🪙');}});
  [[1000,10,1],[3500,30,2],[10000,80,3],[30000,200,4]].forEach(([c0,g,n])=>L.push({nm:fmt(c0)+' монет',ds:'обмен кристаллов',draw:pile('🪙',n),btn:[g+' 💎','grn2'],act:()=>{if(pay([g,'g'])){SAVE.coins+=c0;save();toast('+'+fmt(c0)+' 🪙');}}}));}
 return L;}
/* ----- НАКЛЕЙКИ: одна покупка = одна машина ----- */
function carStk(type){const k=(SAVE.carStk||{})[type];return (k&&SKINS[k]&&SAVE.skn[k])?k:'std';}
function stkCarOf(k){const m=SAVE.carStk||{};return Object.keys(m).find(t=>m[t]===k)||null;}
function assignStk(k,type){SAVE.carStk=SAVE.carStk||{};Object.keys(SAVE.carStk).forEach(t=>{if(SAVE.carStk[t]===k)delete SAVE.carStk[t];});if(k&&k!=='std')SAVE.carStk[type]=k;else delete SAVE.carStk[type];}
function ownedCars(){return CAR_ORDER.filter(k=>SAVE.cars[k]&&SAVE.cars[k].own);}
/* ----- РАЗМЕЩЕНИЕ ТУРЕЛИ ----- */
let PLC=null;
function openPlaceEd(what,typeArg){const type=typeArg||SEL.cars[0],d=CARS[type],m=GEN_META[d.sprite.slice(4)];if(!m||!IMG['car_'+d.sprite]){toast('Подожди, машина загружается');return;}
 const SK=what==='mirror'?'mirPos':'turPos';SAVE[SK]=SAVE[SK]||{};const r0=Math.max(...m.wheels.map(w=>w[2]));const P=Object.assign({u:what==='mirror'?0.62:0.3,v:0.3},SAVE[SK][type]||{});PLC={type,m,P,what,SK};plFix();
 const cars=ownedCars().map(t=>'<button class="pxbtn '+(t===type?'yel2':'navy')+' stc" data-t="'+t+'"><canvas width="96" height="50"></canvas><span>'+CARS[t].name+'</span></button>').join('');
 popg('<div class="ribbon">📍 '+(what==='mirror'?'ОТРАЖАТЕЛЬ':'ТУРЕЛЬ')+'</div><div class="sub" style="margin:0 0 4px">Выбери машину и перетащи пальцем — ставится только на кузов машины</div><div class="stcars">'+cars+'</div><canvas id="plCv" width="760" height="340" style="width:min(700px,76vw);height:auto;background:#0d0e1855;border:3px solid #0d0e18;border-radius:6px;touch-action:none;cursor:grab"></canvas><br>'+
  '<button class="pxbtn navy" style="padding:8px 18px;margin:6px" id="plR">↺ Сброс</button><button class="pxbtn grn2" style="padding:8px 26px;margin:6px" id="plOk">✔ Сохранить</button>');
 document.querySelectorAll('.stc').forEach(b=>{const t=b.dataset.t;drawCarTo(b.querySelector('canvas'),t,lookUp(t,0),0.5);b.onclick=()=>{SFX.click();openPlaceEd(what,t);};});
 const cv=$('plCv');let drag=null;const map=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*cv.width/r.width,Y=(e.clientY-r.top)*cv.height/r.height;return [(X-PLC.ox)/PLC.k/m.w,(Y-PLC.oy)/PLC.k/m.h];};
 cv.onpointerdown=e=>{drag=map(e);drag.push(PLC.P.u,PLC.P.v);try{cv.setPointerCapture(e.pointerId);}catch(_){}};
 cv.onpointermove=e=>{if(!drag)return;const [u,v]=map(e);PLC.P.u=drag[2]+u-drag[0];PLC.P.v=drag[3]+v-drag[1];plFix();drawPlaceEd();};
 cv.onpointerup=cv.onpointercancel=()=>{drag=null;};
 $('plR').onclick=()=>{delete SAVE[SK][type];PLC.P={u:what==='mirror'?0.62:0.3,v:0.3};plFix();drawPlaceEd();};
 $('plOk').onclick=()=>{SAVE[SK][type]=PLC.P;save();hide('popg');buySnd();toast(what==='mirror'?'Отражатель установлен!':'Турель установлена!');};
 drawPlaceEd();}
// прилипает к ближайшему месту на контуре (и на выступах), где предмет ничего не задевает
function plFix(){const S=CARS[PLC.type].spr,P=PLC.P,m=FHW.near(PLC.type,PLC.what==='mirror'?'#mirror':'#turret',(P.u*S.w-S.ox)*S.sc,(P.v*S.h-S.oy)*S.sc);if(m){P.u=(m.a[0]/S.sc+S.ox)/S.w;P.v=(m.a[1]/S.sc+S.oy)/S.h;}}
function drawPlaceEd(){const cv=$('plCv');if(!cv||!PLC)return;const {type}=PLC,k=PLC.what==='mirror'?'#mirror':'#turret',old=SAVE[PLC.SK][type],c=cv.getContext('2d');
 // показываем ровно то, что будет в бою: та же drawCar с пробным местом
 SAVE[PLC.SK][type]=PLC.P;try{const lo=lookUp(type,0),up=Object.assign({},lo.up);up.ug=Object.assign({},up.ug);up.ug[PLC.what==='mirror'?'mirror':'turret']=1;const car=makeCar(type,1,0,0,0);equipCar(car,lo.g,up);car.shot=1;const S=car.d.spr,bw=S.w*S.sc,bh=S.h*S.sc;
  const kk=Math.min(cv.width*0.72/bw,cv.height*(PLC.what==='mirror'||up.ug.mirror?0.5:0.62)/bh),gb=(car.gadget&&(FHW.mount(car,car.gadget)||{}).box)||null,t0=cv.width/2-(S.w/2-S.ox)*S.sc*kk+car.cx*kk,tx=t0-(gb?Math.max(0,Math.min(cv.width*0.14,t0+(gb[2]-car.cx)*kk-cv.width+12)):0),ty=cv.height*0.93-FHW.prof(type).ground*kk+car.cy*kk;PLC.k=kk*S.sc;PLC.ox=tx-car.cx*kk-S.ox*S.sc*kk;PLC.oy=ty-car.cy*kk-S.oy*S.sc*kk;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(kk,0,0,kk,tx,ty);drawCar(c,car,0);
  const b=FHW.mount(car,k).box;c.translate(-car.cx,-car.cy);c.fillStyle='rgba(255,210,63,.8)';for(const q of FHW.rim(type,k))c.fillRect(q[0]-.7,q[1]-.7,1.4,1.4);c.setLineDash([5,4]);c.lineWidth=2;c.strokeStyle='#ffd23f';c.strokeRect(b[0]-3,b[1]-3,b[2]-b[0]+6,b[3]-b[1]+6);c.setLineDash([]);c.setTransform(1,0,0,1,0,0);}
 finally{if(old)SAVE[PLC.SK][type]=old;else delete SAVE[PLC.SK][type];}}
/* ----- РЕДАКТОР НАКЛЕЙКИ ----- */
let STK=null;
function openStkEd(k,typeArg){const type=typeArg||stkCarOf(k)||SEL.cars[0],d=CARS[type],m=GEN_META[d.sprite.slice(4)];if(!m||!IMG['car_'+d.sprite]){toast('Подожди, машина загружается');return;}
 SAVE.stk=SAVE.stk||{};const P=Object.assign({},stkPos(type,k,m.w,m.h));STK={k,type,m,P};const S=SKINS[k];
 if(S.img&&!IMG['stk_'+k]){const im=new Image();im.onload=()=>{IMG['stk_'+k]=im;drawStkEd();};im.src='assets/stk/'+k+'.png';}
 const cars=ownedCars().map(t=>'<button class="pxbtn '+(t===type?'yel2':'navy')+' stc" data-t="'+t+'"><canvas width="96" height="50"></canvas><span>'+CARS[t].name+'</span></button>').join('');
 const other=stkCarOf(k);
 popg('<div class="ribbon">📍 НАКЛЕЙКА «'+S.name+'»</div><div class="sub" style="margin:0 0 4px">Выбери машину из гаража'+(S.img?' и перетащи наклейку пальцем':'')+'. Одна наклейка — на одну машину'+(other&&other!==type?' (сейчас на «'+CARS[other].name+'», перенесётся)':'')+'</div>'+
  '<div class="stcars">'+cars+'</div><canvas id="stkCv" width="760" height="340" style="width:min(700px,76vw);height:auto;background:#0d0e1855;border:3px solid #0d0e18;border-radius:6px;touch-action:none;cursor:grab"></canvas>'+
  (S.img?'<div class="srow" style="max-width:560px;margin:6px auto"><span class="ico">🔍</span><div class="stx"><b>Размер</b></div><button class="pxbtn navy" style="width:44px;height:40px;padding:0;font-size:24px" id="stkM">−</button><input type="range" id="stkS" class="pxrange" min="40" max="220" step="5" value="'+Math.round(P.s*100)+'" style="touch-action:manipulation"><button class="pxbtn navy" style="width:44px;height:40px;padding:0;font-size:24px" id="stkP">+</button></div>':'')+
  '<button class="pxbtn navy" style="padding:8px 18px;margin:4px" id="stkR">↺ Сброс</button><button class="pxbtn grn2" style="padding:8px 26px;margin:4px" id="stkOk">✔ Сохранить</button>');
 document.querySelectorAll('.stc').forEach(b=>{const t=b.dataset.t;drawCarTo(b.querySelector('canvas'),t,lookUp(t,0,{skin:k}),0.5);b.onclick=()=>{SFX.click();openStkEd(k,t);};});
 const cv=$('stkCv');let drag=null;
 const map=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*cv.width/r.width,Y=(e.clientY-r.top)*cv.height/r.height;return [(X-STK.ox)/STK.sc/m.w,(Y-STK.oy)/STK.sc/m.h];};
 if(S.img){cv.onpointerdown=e=>{drag=map(e);drag.push(STK.P.u,STK.P.v);try{cv.setPointerCapture(e.pointerId);}catch(_){}};
 cv.onpointermove=e=>{if(!drag)return;const [u,v]=map(e);STK.P.u=clamp(drag[2]+u-drag[0],0.05,0.95);STK.P.v=clamp(drag[3]+v-drag[1],0.05,0.95);drawStkEd();};
 cv.onpointerup=cv.onpointercancel=()=>{drag=null;};
 $('stkS').oninput=()=>{STK.P.s=$('stkS').value/100;drawStkEd();};
 $('stkM').onclick=()=>{STK.P.s=Math.max(0.4,STK.P.s-0.1);$('stkS').value=Math.round(STK.P.s*100);drawStkEd();};$('stkP').onclick=()=>{STK.P.s=Math.min(2.2,STK.P.s+0.1);$('stkS').value=Math.round(STK.P.s*100);drawStkEd();};}
 $('stkR').onclick=()=>{delete SAVE.stk[type+'|'+k];Object.assign(STK.P,stkPos(type,k,m.w,m.h));if($('stkS'))$('stkS').value=Math.round(STK.P.s*100);drawStkEd();};
 $('stkOk').onclick=()=>{if(S.img)SAVE.stk[type+'|'+k]=STK.P;assignStk(k,type);save();hide('popg');buySnd();toast('Наклейка на «'+CARS[type].name+'»!');_quiet=true;refreshShop();if(!$('garage').classList.contains('hide'))refreshGarage();};
 drawStkEd();}
function drawStkEd(){const cv=$('stkCv');if(!cv||!STK)return;if(!SKINS[STK.k].img){const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);drawCarTo(cv,STK.type,lookUp(STK.type,0,{skin:STK.k}),0.9);return;}const c=cv.getContext('2d'),{m,type,k}=STK,d=CARS[type],im=IMG['car_'+d.sprite],wi=IMG['wheel_'+d.sprite];
 const kk=Math.min(cv.width*0.9/m.w,cv.height*0.9/m.h);STK.sc=kk;STK.ox=(cv.width-m.w*kk)/2;STK.oy=(cv.height-m.h*kk)/2;
 c.clearRect(0,0,cv.width,cv.height);const o=document.createElement('canvas');o.width=m.w;o.height=m.h;const x=o.getContext('2d');x.drawImage(im,0,0);
 const keep=SAVE.stk&&SAVE.stk[type+'|'+k];SAVE.stk=SAVE.stk||{};SAVE.stk[type+'|'+k]=STK.P;x.globalCompositeOperation='source-atop';stkDraw(x,type,k,m.w,m.h);if(keep)SAVE.stk[type+'|'+k]=keep;else delete SAVE.stk[type+'|'+k];
 c.imageSmoothingEnabled=true;c.save();c.translate(STK.ox,STK.oy);c.scale(kk,kk);
 if(wi)m.wheels.forEach(([wx,wy,wr])=>c.drawImage(wi,wx-wr,wy-wr,wr*2,wr*2));c.drawImage(o,0,0);
 const w=m.w*0.26*STK.P.s;c.setLineDash([8,6]);c.lineWidth=3/kk*1.5;c.strokeStyle='#ffd23f';c.strokeRect(STK.P.u*m.w-w/2-4,STK.P.v*m.h-w*0.45-4,w+8,w*0.9+8);c.restore();}
function emo(t){return String(t).replace(/🪙/g,'<img class="uii" src="assets/ui/coin.png">').replace(/💎/g,'<img class="uii" src="assets/ui/gem.png">');}
function refreshShop(){
 $('scoins').textContent=fmt(SAVE.coins);$('sgems').textContent=fmt(SAVE.gems);
 const cats=$('cats');cats.innerHTML='';SHOP_CATS.forEach(([k,ic,nm])=>{const b=document.createElement('button');b.className='pxbtn navy cat'+(k===shopCat?' on':'');b.innerHTML='<span class="ti">'+ic+'</span>'+nm;b.onclick=()=>{shopCat=k;shopPage=0;SFX.click();refreshShop();};cats.appendChild(b);});
 const items=shopItems(),PP=window.FH_perPage||6,pages=Math.max(1,Math.ceil(items.length/PP));shopPage=clamp(shopPage,0,pages-1);
 const gr=$('sgrid');gr.classList.toggle('quiet',!!_quiet);_quiet=false;
 // перерисовка без мигания: новый контент собираем и подменяем за один кадр
 gr.innerHTML='';
 items.slice(shopPage*PP,shopPage*PP+PP).forEach(it=>{const el=document.createElement('div');el.className='scard'+(it.sel?' sel':'')+(it.bg?' hasbg':'');if(it.bg)el.style.setProperty('--bg','url('+it.bg+')');
  el.innerHTML=(it.tag?'<div class="tag">'+it.tag+'</div>':'')+(it.ed?'<button class="pxbtn navy edb" title="Разместить">📍</button>':'')+'<div class="nm">'+it.nm+'</div><canvas width="360" height="182"></canvas>'+(it.stars!=null?'<div class="stars">'+'★'.repeat(it.stars)+'<span style="opacity:.3">'+'★'.repeat((it.smax||5)-it.stars)+'</span></div>':'')+(it.dl?'<div class="dl">'+it.dl+'</div>':'')+(it.ds?'<div class="ds">'+it.ds+'</div>':'')+(it.btn2?'<div class="brow">':'')+
   (it.btn?'<button class="pxbtn '+it.btn[1]+'">'+emo(it.btn[0])+'</button>':'<div class="selb">'+(it.selTxt||'✔ ВЫБРАНО')+'</div>')+(it.btn2?'<button class="pxbtn grn2 b2">'+emo(it.btn2)+'</button></div>':'');
  it.draw(el.querySelector('canvas'));const b2=el.querySelector('.b2');if(b2)b2.onclick=()=>{it.act2();_quiet=true;refreshShop();};const bt=el.querySelector('button:not(.edb):not(.b2)');if(bt)bt.onclick=()=>{it.act();_quiet=true;refreshShop();};const eb=el.querySelector('.edb');if(eb)eb.onclick=()=>it.ed();gr.appendChild(el);});
 $('dots').innerHTML=Array.from({length:pages},(_,i)=>'<i class="'+(i===shopPage?'on':'')+'"></i>').join('');
}
$('pPrev').onclick=()=>{shopPage--;refreshShop();};$('pNext').onclick=()=>{shopPage++;refreshShop();};
$('openShop').onclick=()=>openShop();$('addCoins').onclick=()=>openShop('coins');$('addGems').onclick=()=>openShop('gems');
document.querySelectorAll('#shop .plus').forEach(b=>b.onclick=()=>{shopCat=b.dataset.cat;shopPage=0;refreshShop();});
$('sBack').onclick=()=>{hide('shop');show('menu');refreshMain();};
/* ----- НАСТРОЙКИ ----- */
function optRow(id,list,cur,cb){const el=$(id);el.innerHTML='';list.forEach(([v,label])=>{const b=document.createElement('button');b.className='pbtn'+(v===cur?' on':'');b.textContent=label;b.onclick=()=>{cb(v);SFX.click();openSettings();};el.appendChild(b);});}
let resetArm=false;
function openSettings(){
 $('setName').value=SAVE.name||'Игрок';$('setSound').checked=SAVE.sound!==false;$('setMusic').checked=SAVE.music!==false;$('setShake').checked=SAVE.shake!==false;
 $('setVol').value=Math.round((SAVE.vol??0.8)*100);$('volT').textContent=$('setVol').value+'%';
 resetArm=false;$('resetAll').textContent='Сбросить';show('settings');}
$('setName').oninput=()=>{SAVE.name=$('setName').value.replace(/[<>]/g,'').trim().slice(0,14)||'Игрок';save();refreshMain();};
$('setSound').onchange=()=>{SAVE.sound=$('setSound').checked;save();SFX.click();};
$('setShake').onchange=()=>{SAVE.shake=$('setShake').checked;save();SFX.click();};
$('setMusic').onchange=()=>{SAVE.music=$('setMusic').checked;save();SFX.click();};
$('setVol').oninput=()=>{SAVE.vol=$('setVol').value/100;$('volT').textContent=$('setVol').value+'%';if(MASTER)MASTER.gain.value=SAVE.vol;save();};
$('setVol').onchange=()=>SFX.click();
$('resetAll').onclick=()=>{if(!resetArm){resetArm=true;$('resetAll').textContent='Точно?';return;}__wipe=true;try{localStorage.removeItem(SAVE_KEY);}catch(e){}location.reload();}; // пока страница перезагружается, игра не должна записать старый прогресс обратно
$('openSet2').onclick=openSettings;$('mapChip').onclick=()=>openMaps('bot');
$('setDone').onclick=()=>{hide('settings');refreshMain();};
makeLogo($('logo'));makeLogo($('logo2'));try{makeLogo($('bootLogo'));}catch(e){}
/* ----- РЕДАКТОР УПРАВЛЕНИЯ ----- */
function openCtrl(){editMode={layout:'bot',drag:null};nitroBtn();/* игры вдвоём на одном экране больше нет — раскладка одна */hide('menu');hide('settings');show('ctrlbar');setTimeout(edBar,30);setTimeout(edBar,250);}
const NIT={up:['Нитро: вверх','Держишь стрелку — потяни палец чуть вверх'],tap:['Нитро: дважды','Нажми стрелку два раза подряд и держи'],btn:['Нитро: кнопка','Нитро только своей кнопкой']};
function nitroBtn(){const b=document.getElementById('cNit');if(b)b.querySelector('span').textContent=NIT[FH_nitroMode()][0];}
document.getElementById('cNit').onclick=()=>{const K=Object.keys(NIT),k=K[(K.indexOf(FH_nitroMode())+1)%3];FH_nitroMode(k);SFX.click();nitroBtn();edBar();toast(NIT[k][1]);};
document.getElementById('openCtrl').onclick=openCtrl;
document.getElementById('cSm').onclick=()=>{const L=SAVE.layout[editMode.layout];L.s=clamp(L.s-0.1,0.6,1.6);save();edBar();};
document.getElementById('cBg').onclick=()=>{const L=SAVE.layout[editMode.layout];L.s=clamp(L.s+0.1,0.6,1.6);save();edBar();};
document.getElementById('cReset').onclick=()=>{SAVE.layout[editMode.layout]=defLayout()[editMode.layout];save();edBar();};
document.getElementById('cDone').onclick=()=>{editMode=null;save();hide('ctrlbar');show('menu');refreshMain();};


;/* ==== audio2 ==== */
/* ===== FALL HEAD — звуковой дизайн на сэмплах =====
 Сэмплы лежат в sfx.js (base64), поэтому работают и при открытии файла с диска, и в APK. */
const SB={};let sndInit=false;
// Каждый звук раскодируется отдельно; не получилось (телефону не хватило памяти, экран гас) — пробуем снова, а не остаёмся без звуков.
let sndBusy=0,sndAt=0,sndTry=0;
let sndAll=false; // всё раскодировано или уже не раскодируется — больше не проверяем (проверка шла по нескольку раз за кадр)
function sndLoad(){if(sndAll||!AC||!window.SND_DATA||sndBusy>0&&performance.now()-sndAt<8000)return;if(sndInit&&performance.now()-sndAt<Math.min(15000,1500*sndTry))return;
 const need=Object.keys(SND_DATA).filter(k=>!SB[k]);if(!need.length||sndTry>=8){sndAll=true;return;}sndInit=true;sndTry++;sndAt=performance.now();sndBusy=need.length;const A=AC;
 for(const k of need){const no=()=>{sndBusy--;};try{const s=atob(SND_DATA[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  A.decodeAudioData(u.buffer,b=>{SB[k]=b;sndBusy--;},no);}catch(e){no();}}}
FH_snd=()=>({st:AC?AC.state:'нет',ok:Object.keys(SB).length,all:Object.keys(window.SND_DATA||{}).length});
/* iPhone: переключатель «без звука» сбоку глушил все звуки игры (музыка меню при этом играла). Говорим системе, что это игра со звуком */
try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
{const _audio=audio;audio=function(){const r=_audio();try{sndLoad();}catch(e){}return r;};}
function sBuf(n){if(SB[n])return SB[n];const v=[];for(let i=0;i<6;i++)if(SB[n+'_'+i])v.push(SB[n+'_'+i]);return v.length?v[Math.floor(Math.random()*v.length)]:null;}
function panOf(x){if(typeof cam==='undefined'||!isFinite(x))return 0;return Math.max(-1,Math.min(1,(x-cam.x)/(W/2/cam.z)))*0.55;}
function sMuted(){return __appHidden||!AC||!G||G.pred||(typeof SAVE!=='undefined'&&SAVE.sound===false)||(G.demo&&document.hidden);}
const DV=()=>G&&G.demo?0.32:1; // фоновое демо в меню — тише
function sPlay(n,vol,rate,pan){if(sMuted())return;vol=(vol==null?0.3:vol)*DV();sndLoad();const b=sBuf(n);if(!b)return;
 const s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=(rate||1)*(0.94+Math.random()*0.12);
 const g=AC.createGain();g.gain.value=Math.min(1,vol);let node=s.connect(g);
 if(AC.createStereoPanner&&pan){const p=AC.createStereoPanner();p.pan.value=pan;node=node.connect(p);}node.connect(OUT());s.start();}
const SL={};
function sLoop(id,n,vol,rate,pan){if(!AC)return;sndLoad();let L=SL[id];
 if(!L){const b=SB[n];if(!b)return;const s=AC.createBufferSource();s.buffer=b;s.loop=true;const ln=(window.SND_LEN||{})[n],pad=ln?b.duration-ln:0;let l0=0;if(pad>.004){l0=Math.min(pad,1105/44100);s.loopStart=l0;s.loopEnd=l0+ln;}const g=AC.createGain();g.gain.value=0;
  let p=null;if(AC.createStereoPanner){p=AC.createStereoPanner();s.connect(g).connect(p).connect(OUT());}else s.connect(g).connect(OUT());
  s.start(0,l0+Math.random()*(ln||b.duration)*.98);L=SL[id]={s,g,p};}
 const t=AC.currentTime;L.g.gain.setTargetAtTime(Math.max(0,vol*DV()),t,0.07);if(rate)L.s.playbackRate.setTargetAtTime(Math.max(0.3,Math.min(3.5,rate)),t,0.06);
 if(L.p&&pan!=null)L.p.pan.setTargetAtTime(pan,t,0.1);L.used=true;}
function myCar(i){const car=G.cars[i];if(!car||car.bot)return false;if(G.net)return i===netMe();return true;}
/* петли ловушек и стихии: зовут каждый кадр, пока звучит */
const LQ={},LQN={water:['l_water',.34],lava:['l_lava',.42],saw:['l_saw',.26],spike:['l_spike',.26],belt:['l_belt',.12],beam:['hum',.22]};
FH_loop=function(k,v,r){const d=LQN[k];if(!d||(G&&G.pred))return;const q=LQ[k]||(LQ[k]={});q.b=d[0];q.v=d[1]*Math.max(0,Math.min(1,v==null?1:v));q.r=r||1;q.t=performance.now();};
let popT=0;
soundStep=function(){
 for(const k in SL)SL[k].used=false;
 const off=sMuted()||G.state==='end'||paused;
 if(!off){{const n=performance.now();for(const k in LQ){const q=LQ[k];if(n-q.t<140)sLoop('z'+k,q.b,q.v,q.r,0);}}let air=0;const A=G.A;
  G.cars.forEach((car,i)=>{if(car.dead||car.sink)return;
   const sp=Math.hypot(car.vx,car.vy),thr=Math.abs(car.inp)||0,inAir=car.grounded===0,pan=panOf(car.x),vm=myCar(i)?1:0.5;
   if(inAir)air=Math.max(air,sp);
   const rpm=0.78+Math.min(1.5,sp/750)+thr*(inAir?0.85:0.32)+(car.nOn?0.35:0);
   sLoop('ei'+i,'eng_idle',0.15*vm*(1-thr*0.65),rpm*0.92,pan);
   sLoop('er'+i,'eng_rev',0.12*vm*(0.2+thr*0.8+(car.nOn?0.2:0)),rpm*0.72,pan);
   if(car.nOn)sLoop('n'+i,'nitro',0.12*vm,1.05,pan);
   const drilling=car.drillHitT!=null&&G.time-car.drillHitT<0.18&&G.time>=car.drillHitT;
   if(car.gadget==='drill'){sLoop('dr'+i,'drill',(drilling?0.1:0.035)*vm,drilling?0.92:1.05,pan);if(drilling)sLoop('gr'+i,'grind',0.13*vm,1,pan);}
   if(car.gadget==='saw'||car.weapon==='saw'){const on=car.sawOn>0||car.weapon==='saw',spin=car.gadget==='saw'?(car.sawSpin||0):34;sLoop('sw'+i,'grinder',(0.025+Math.min(1,spin/34)*0.09)*vm,0.55+Math.min(1,spin/34)*0.5,pan);
    if(car.sawTick>0.02||(car.sawCutT!=null&&G.time-car.sawCutT<0.15&&G.time>=car.sawCutT))sLoop('sg'+i,'grindcut',0.16*vm,1,pan);}
   if(car.magOn||car.pKind==='magnet')sLoop('mg'+i,'hum',0.1*vm,1,pan);
   if(car.boostT>0)sLoop('bs'+i,'nitro',0.15*vm,1.3,pan);
   if(car.flOn||car.pKind==='flame')sLoop('fl'+i,'flame',0.2*vm,1,pan);if(car.pKind==='water')sLoop('wa'+i,'wind',0.14*vm,2.2,pan);
   if(car.pKind==='antigrav')loopSet('ag'+i,'sine',180,0.05,180+Math.sin(performance.now()/120)*40);else if(LOOPS['ag'+i])loopSet('ag'+i,'sine',180,0);
  });
  if(air>350)sLoop('wind','wind',Math.min(0.2,(air-350)/5000),0.75+Math.min(0.8,air/3000));
  const lavaMap=A.shape==='volcano'||A.liquid==='lava',lavaUp=G.lavaY<1000;
  if(lavaMap||lavaUp){sLoop('lava','lava',lavaUp?0.2:0.12,1);popT-=1/60;if(popT<=0){popT=0.6+Math.random()*2.2;sPlay('pop',0.07+Math.random()*0.08,0.7+Math.random()*0.6,(Math.random()-0.5)*0.8);}}
  if(A.snow||A.deco==='iceworld'||A.shape==='valley')sLoop('snowamb','snowamb',0.06,1);
 }
 for(const k in SL)if(!SL[k].used)SL[k].g.gain.setTargetAtTime(0,AC.currentTime,0.08);
 for(const k in LOOPS)if(off)LOOPS[k].g.gain.setTargetAtTime(0,AC?AC.currentTime:0,0.05);
};
/* разовые звуки */
let lastHit2=0,lastLand=0;
Object.assign(SFX,{
 hit(p){const n=performance.now();if(n-lastHit2<90)return;lastHit2=n;p=Math.min(1,p||0.5);sPlay(p>0.45?'hit':'hitl',0.12+0.26*p,0.85+0.3*(1-p));tone(110,0.12,'sine',0.12*p,45);},
 land(p,x){const n=performance.now();if(n-lastLand<70)return;lastLand=n;p=Math.min(1,p||0.5);const A=G&&G.A,sn=A&&(A.snow||A.deco==='iceworld'||A.shape==='valley');const pan=panOf(x);
  if(sn)sPlay('snow',0.18+0.3*p,0.85,pan);sPlay(p>0.55?'land':'soft',0.08+0.24*p,0.8+0.3*(1-p),pan);},
 boom(){sPlay('boom',0.34,0.95);},
 ko(){sPlay('punch',0.45,0.9);sPlay('boom',0.22,0.75);tone(700,0.5,'sawtooth',0.05,60);},
 hammer(){sPlay('whoosh',0.3,0.7);sPlay('hitl',0.1,0.7);},
 bang(){sPlay('bang',0.5,0.95+Math.random()*0.1);sPlay('hit',0.25,0.8);},
 cannon(){sPlay('cannon',0.42);},
 rocket(){sPlay('rocket',0.35);},
 laser(){sPlay('zap',0.35);sPlay('laserloop',0.25,1.2);},
 charge(){sPlay('charge',0.22);},
 zap(){sPlay('zap',0.3);},
 zapT(){sPlay('zap',0.32,0.55);sPlay('laserloop',0.22,0.7);},
 beepX(){sPlay('beep',0.3);setTimeout(()=>sPlay('beep',0.3),180);},
 boing(){sPlay('boing',0.4);},
 click2(){sPlay('click',0.3);sPlay('beep',0.12,1.2);},
 sawUp(){sPlay('charge',0.12,0.6);},
 clang(){sPlay('bell',0.16,1.1);sPlay('hitl',0.22,0.9);},
 shoot(){sPlay('mg',0.3,0.8);},
 mg(x){const n=performance.now();if(n-(SFX._mgT||0)<55)return;SFX._mgT=n;sPlay('mg',0.16,1+Math.random()*0.15,panOf(x));},
 splash(p){sPlay('splash',0.22+0.25*(p==null?0.7:Math.min(1,p)),1);},
 siren(){sPlay('siren',0.34,1);},water(){sPlay('sd_water',0.45,1);},lava(){sPlay('sd_lava',0.5,1);},sawIn(){sPlay('sd_saw',0.4,1);},spike(){sPlay('spike',0.3,1);},press(){sPlay('press',0.4,1);sPlay('hitl',0.15,0.7);},belt(){sPlay('belt',0.18,1);},creak(){sPlay('creak',0.28,1);},beam(){sPlay('beam',0.28,1);},starUp(){sPlay('star_up',0.4,1);},starIn(){sPlay('star_in',0.42,1);},
 sizzle(){sPlay('sizzle',0.35,1);sPlay('pop',0.3,0.8);},
 glass(){sPlay('glass',0.38,1);},
 wood(){sPlay('wood',0.32,0.9);},
 ice(){sPlay('icecrack',0.3,1);sPlay('glass',0.15,0.7);},
 whoosh(){sPlay('whoosh',0.22,0.9+Math.random()*0.3);},
 drill(){sPlay('mine',0.16,1.1);}
});

/* ===== звуки интерфейса ===== */
function uiSnd(n,v){if(typeof G!=='undefined'&&G&&G.pred)return true;/* предсказание у гостя — без звука */try{audio();if(!AC||(typeof SAVE!=='undefined'&&SAVE.sound===false))return true;sndLoad();const b=sBuf(n);if(!b)return false;const s=AC.createBufferSource();s.buffer=b;const g=AC.createGain();g.gain.value=v==null?0.4:v;s.connect(g).connect(OUT());s.start();return true;}catch(e){return false;}}
void 0;
{const _clk=SFX.click;let skip=0;SFX.click=function(){if(performance.now()<skip)return;if(!uiSnd('ui_click',0.35))_clk();};
 const MAP={openGarage:'ui_garage',openShop:'ui_coins',openQuests:'ui_quest',openCal:'ui_quest',openDaily:'ui_quest',openChest:'ui_chest',giftOpen:'ui_chest',openMulti:'ui_open',openSet2:'ui_open',openCtrl:'ui_open',play1:'ui_play',mGo:'ui_play',mBack:'ui_back',gBack:'ui_back',sBack:'ui_back',wpClose:'ui_back',wHost:'ui_open',wJoin:'ui_open',again:'ui_play',toMenu1:'ui_back',resume:'ui_click'};
 document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('button,.tab,.tog,.pxbtn,[id]');if(!el)return;let n=MAP[el.id];
  if(!n){if(el.classList.contains('tog')||el.closest('.tog'))n='ui_toggle';else if(el.classList.contains('tab')||el.closest('.tabs'))n='ui_tab';else if(/close|back/i.test(el.id+' '+el.className))n='ui_back';}
  if(n){uiSnd(n,n==='ui_play'?0.5:0.4);skip=performance.now()+250;}},true);}
/* ===== саундтрек меню ===== */
let MUS=null,musOn=true;const musNew=()=>{MUS=new Audio('assets/music/theme8d.m4a');MUS.loop=true;MUS.preload='metadata';MUS.addEventListener('ended',()=>{MUS.currentTime=0;if(musWant()>0)MUS.play().catch(()=>{});});};musNew();
// iPhone не даёт менять громкость <audio> (volume всегда 1): из-за этого не работали «Музыка» и «Громкость». Там ведём музыку через WebAudio.
let mv=0,mg=null;const hwVol=(()=>{try{MUS.volume=0.37;const ok=Math.abs(MUS.volume-0.37)<0.01;MUS.volume=0;return ok;}catch(e){return false;}})();
function musVol(v){mv=v;if(hwVol){MUS.volume=v;return;}if(!mg&&AC){try{const q=AC.createMediaElementSource(MUS);mg=AC.createGain();q.connect(mg);mg.connect(AC.destination);}catch(e){mg=null;}}if(mg)mg.gain.value=v;}
const musOk=()=>hwVol||!!mg;FH_mus=()=>({v:mv,hw:hwVol,wa:!!mg,paused:MUS.paused});
function musWant(){if(typeof SAVE==='undefined'||SAVE.music===false||document.hidden||__appHidden)return 0;const inMenu=!G||G.demo;/* песня только в меню, гараже и магазине; в бою, на паузе и на итогах — тишина (просьба 27.12) */if(!inMenu)return 0;return 0.42*(SAVE.vol!=null?SAVE.vol:0.8);}
setInterval(()=>{const w=musWant();const v=mv+(w-mv)*(w===0?0.5:0.18);musVol(Math.max(0,Math.min(1,Math.abs(w-v)<0.004?w:v)));
 if(w>0&&MUS.paused&&musOn&&musOk())MUS.play().catch(()=>{});if(w===0&&mv<0.005&&!MUS.paused)MUS.pause();},100);
const musStart=()=>{musOn=true;try{audio();}catch(e){}musVol(mv);if(musWant()>0&&MUS.paused&&musOk())MUS.play().catch(()=>{});};
setTimeout(()=>{if(musWant()>0&&musOk())MUS.play().catch(()=>{});try{if(window.AndroidBridge)audio();}catch(e){}},600);
['pointerdown','keydown','touchstart','touchend','pointerup','click'].forEach(ev=>document.addEventListener(ev,musStart,{passive:true}));
/* ===== фон: игра свёрнута / экран погашен — полная тишина ===== */
__appHidden=false;
__appPause=function(){__appHidden=true;try{MUS.pause();}catch(e){}try{if(AC&&AC.state==='running')AC.suspend();}catch(e){}
 try{if(G&&!G.demo&&!G.net&&!paused&&G.state!=='end')togglePause();}catch(e){}};
__appResume=function(){__appHidden=false;try{if(AC&&AC.state!=='running'&&AC.state!=='closed')AC.resume().catch(()=>{});}catch(e){}if(musWant()>0)MUS.play().catch(()=>{});};
document.addEventListener('visibilitychange',()=>{if(document.hidden)__appPause();else __appResume();});
window.addEventListener('pagehide',()=>__appPause());window.addEventListener('blur',()=>{if(window.AndroidBridge)__appPause();});
window.addEventListener('focus',()=>{if(__appHidden&&!document.hidden)__appResume();});

/* ===== сторож звука: если звуковой движок телефона замер (часы звука стоят, хотя он «работает») — собираем его заново ===== */
(function(){let ct=-1,bad=0,made=0;
 function rebuild(){const old=AC;AC=null;MASTER=null;mg=null;noiseBuf=null;for(const k in SL)delete SL[k];try{old.close().catch(()=>{});}catch(e){}
  try{MUS.pause();}catch(e){}if(!hwVol)musNew();made++;audio();}
 FH_sndFix=()=>{if(AC)rebuild();};FH_sndMade=()=>made;
 setInterval(()=>{if(!AC||document.hidden||__appHidden){ct=-1;bad=0;return;}if(AC.state!=='running'){ct=-1;AC.resume().catch(()=>{});return;}
  if(AC.currentTime===ct){if(++bad>=2){bad=0;if(made<6)rebuild();}}else bad=0;ct=AC?AC.currentTime:-1;},1500);})();

;/* ==== weapons2 ==== */
/* ===== FALL HEAD — новое оружие, защитные дополнения и бонусы с неба ===== */
/* УРОВНИ ОРУЖИЯ 1–5: во сколько раз больнее бьёт. u — урон за одно применение (или удар) на 1-м уровне в долях жизни (жизнь машины = 2,4), w — как это назвать в магазине */
const W2LV={ram:{m:[1,1.3,1.6,1.9,2.2],u:.083,w:'за таран'},saw:{m:[1,1.25,1.5,1.75,2],u:.29,w:'за секунду реза'},drill:{m:[1,1.25,1.5,1.75,2],u:.17,w:'в секунду'},mines:{m:[1,1.2,1.4,1.6,1.8],u:.16,w:'за мину'},
 hammer:{m:[1,1.5,2,2.5,3.1],u:.167,w:'за удар'},flame:{m:[1,1.3,1.6,1.9,2.2],u:.146,w:'в секунду'},cannon:{m:[1,1.3,1.6,1.9,2.2],u:.1,w:'за ядро'},rocketl:{m:[1,1.2,1.4,1.6,1.8],u:.15,w:'за залп'},
 laser:{m:[1,1.25,1.5,1.75,2],u:.17,w:'за луч'},shotgun:{m:[1,1.3,1.6,1.9,2.2],u:.12,w:'за залп в упор'},tesla:{m:[1,1.3,1.6,1.9,2.2],u:.05,w:'за разряд'},harpoon:{m:[1,1.3,1.6,1.9,2.2],u:.075,w:'за крюк'},
 shieldgen:{m:[1,1.12,1.24,1.36,1.5],u:0,w:'щит держится'},glove:{m:[1,1.3,1.6,1.9,2.2],u:.075,w:'за удар'},flail:{m:[1,1.25,1.5,1.75,2],u:.054,w:'за каждый удар ядра'},icer:{m:[1,1.25,1.5,1.75,2],u:.0875,w:'за 3 сосульки'},
 caneh:{m:[1,1.3,1.6,1.9,2.2],u:.067,w:'за крюк'},boomer:{m:[1,1.25,1.5,1.75,2],u:.1,w:'туда и обратно'},hole:{m:[1,1.25,1.5,1.75,2],u:.11,w:'за взрыв дыры'},salute:{m:[1,1.25,1.5,1.75,2],u:.13,w:'за 3 ракеты'},
 tapok:{m:[1,1.3,1.6,1.9,2.2],u:.125,w:'за шлепок'},piano:{m:[1,1.25,1.5,1.75,2],u:.21,w:'за рояль'},chick:{m:[1,1.25,1.5,1.75,2],u:.17,w:'за курицу'},swap:{m:[1,1.3,1.6,1.9,2.2],u:.1,w:'за обмен'}};
void 0;
W2mul=function(car){const d=car&&W2LV[car.gadget];return d?d.m[Math.max(1,Math.min(5,car.wl||1))-1]:1;};
/* железный капот: молот и всё, что падает сверху */
W2top=car=>car&&car.hoodA?.4:1;
/* ОРУЖИЕМ ПО ГОЛОВЕ: с полной жизни один удар не убивает — шлем трескается. Второй подряд или когда прошло полжизни — нокаут.
   dm0 — урон, который был до этого удара (четверть секунды назад) */
const W2BL={saw:1,hammer:1,drill:1,ram:1};void 0;
W2hh=function(car){if(!car||car.dead||car.inv>0||car.weapon==='shield')return;if(car.hhT>G.time)return;car.hhT=G.time+.3;if(Math.min(car.dmg,car.dm0==null?0:car.dm0)>=1.1)hit(car);else W2head(car,3);};
/* звуки нового оружия — из тех же сэмплов */
Object.assign(SFX,{slap(){sPlay('punch',.6,1.35);sPlay('hit',.3,1.4);sPlay('boing',.18,1.5);},
 piano(){sPlay('wood',.5,.7);sPlay('bang',.35,.8);sPlay('bell',.2,.6);[131,185,196,277,311,415,554].forEach((f,i)=>tone(f,1.1-i*.08,'triangle',.07,null,i*.012));},
 cluck(){[620,760,540,820].forEach((f,i)=>tone(f,.07,'square',.045,f*.7,i*.09));},
 swap(){sPlay('charge',.25,1.5);tone(300,.3,'sine',.1,1500);tone(1500,.3,'sine',.08,300,.05);}});
const W2DEF={
 shotgun:{name:'Дробовик',icon:'🔫',price:1000,desc:'Залп дробью: чем ближе, тем больнее',act:true,cd:1.6,mount:'hood',w:58},
 tesla:{name:'Тесла',icon:'⚡',price:1300,desc:'Молния: оружие, приём и нитро врага молчат 2,2 сек',act:true,cd:3.2,mount:'deck',w:40},
 harpoon:{name:'Гарпун',icon:'🪝',price:1250,desc:'Трос держит врага 2 сек. Газует прочь — сорвётся раньше',act:true,cd:4.5,mount:'hood',w:56},
 shieldgen:{name:'Щит',icon:'🛡️',price:1500,desc:'Купол 1,8 сек: голова цела, снаряды летят обратно. Коснулся врага — разряд −10%',act:true,cd:6,mount:'deck',w:40},
 glove:{name:'Кулак',icon:'🥊',price:900,desc:'Перчатка на пружине отбрасывает врага',act:true,cd:1.8,mount:'hood',w:50},
 flail:{name:'Ядро на цепи',icon:'⛓️',price:1000,desc:'Раскручивает ядро вокруг машины и сносит врага',act:true,cd:3.2,mount:'rear',w:34},
 icer:{name:'Сосулькомёт',icon:'🧊',price:1150,desc:'3 острые сосульки, шлем трескается с 2–3 попаданий',act:true,cd:2.4,mount:'hood',w:60},
 caneh:{name:'Леденец-крюк',icon:'🍭',price:1050,desc:'Крюк цепляет врага и подбрасывает кувырком',act:true,cd:2.2,mount:'hood',w:54},
 boomer:{name:'Бумеранг',icon:'🪃',price:1300,desc:'Летит и возвращается, режет дважды. Поймай его!',act:true,cd:3.6,mount:'hood',w:58},
 tapok:{name:'Мамин тапок',icon:'🩴',price:1700,desc:'Тапок сам находит врага, замахивается и шлёпает сверху',act:true,cd:4,mount:'deck',w:52},
 piano:{name:'Рояль с неба',icon:'🎹',price:2400,desc:'Роняет на врага рояль. Увидел тень — убегай!',act:true,cd:6.5,mount:'deck',w:44},
 chick:{name:'Бешеная курица',icon:'🐔',price:2000,desc:'Курица бежит за врагом и взрывается. Щит развернёт её обратно!',act:true,cd:5,mount:'hood',w:54},
 swap:{name:'Обменник',icon:'🔀',price:1900,desc:'Меняет вас местами! Сам летишь в лаву — попади во врага',act:true,cd:5,mount:'hood',w:56},
 hole:{name:'Чёрная дыра',icon:'🌀',price:1900,desc:'Чёрная дыра засасывает всех рядом. И тебя тоже!',act:true,cd:6.5,mount:'hood',w:58},
 salute:{name:'Салют',icon:'🎆',price:1600,desc:'3 праздничные ракеты с наведением',act:true,cd:4.5,mount:'deck',w:48}
};
Object.entries(W2DEF).forEach(([k,o])=>{GADGETS[k]={name:o.name,icon:o.icon,price:o.price,desc:o.desc,act:o.act};if(o.cd)ACTIVE[k]=o.cd;if(!GKEYS.includes(k))GKEYS.push(k);
 WPN_IMG[k]=k;const im=new Image();im.onload=()=>{IMG['w_'+k]=im;};im.src='assets/wpn/'+k+'.png';});
{const im=new Image();im.onload=()=>{IMG.w_flailb=im;};im.src='assets/wpn/flailb.png';}
['caneh_a','caneh_b'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['w_'+k]=im;};im.src='assets/wpn/'+k+'.png';});
['ice','fw0','fw1','fw2'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['pj_'+k]=im;};im.src='assets/wpn/pj_'+k+'.png';}); // снаряды
/* защитные дополнения (раздел «Улучшения») */
Object.assign(UPG,{
 plates:{name:'Бронеплиты',ico:'u_plates',desc:'−35% урона от любых ударов и пуль (не от огня)',max:1,price:[5500]}
});
['plates'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['ui_u_'+k]=im;};im.src='assets/ui/u_'+k+'.png';});

function w2circles(car){const cs=Math.cos(car.a),sn=Math.sin(car.a);return car.circles.map(c=>({c,x:car.x+c.lx*cs-c.ly*sn,y:car.y+c.lx*sn+c.ly*cs}));}
function w2hit(car,x,y,r){if(!car||car.dead)return null;let best=null,bd=1e9;for(const q of w2circles(car)){const d=Math.hypot(q.x-x,q.y-y)-q.c.r-r;if(d<0&&d<bd){bd=d;best=q;}}return best;}
/* ШЛЕМ ТРЕЩИТ: мелкие попадания в голову (пули, дробь, сосульки) не убивают сразу, а копятся. Набралось 5 — шлем не выдержал. Без попаданий трещины затягиваются */
W2head=function(car,n){if(!car||car.dead||car.inv>0||car.weapon==='shield')return;const b=car.hb||0;if(b<.4)car.hcT=G.time;car.hb=b+n;if(car.hb>=5&&G.time-(car.hcT||0)<1&&Math.min(car.dmg,car.dm0||0)<1.1)car.hb=4.9;/* один залп или луч с полной жизни не убивает: шлем держится хотя бы секунду */if(car.hb>=5){car.hb=0;hit(car);return;}if(b<2.5&&car.hb>=2.5)w2say(car,'ШЛЕМ ТРЕЩИТ!','#ffd23f');};
function w2say(car,s,col,l){if(G.pred)return;let y=car.y-95;for(let i=0;i<3;i++)if(G.texts.some(t=>Math.abs(t.x-car.x)<130&&Math.abs(t.y-y)<30))y-=34;/* надписи друг на друга не лезут */G.texts.push({x:car.x,y,s,col,life:l||1.1});}
function w2foe(car){return G.cars[1-car.idx];}
function w2fwd(car){return [Math.cos(car.a)*car.f,Math.sin(car.a)*car.f];}
function w2mount(car,m){const wp=car.wp||{};return wp[m]||wp.hood||[0,0];}
function w2muzzle(car,k){if(FHW&&car.d.sprite&&FHW.S[k])return FHW.muz(car,k);const o=W2DEF[k],p=w2mount(car,o.mount);return defToWorld(car,p[0]+o.w*0.55,p[1]-10);}
// точка на нарисованном оружии (пиксель картинки) → мир
function w2pt(car,k,px,py,dx,dy){if(FHW&&car.d.sprite)return FHW.muz(car,k,px,py);const r=w2mount(car,W2DEF[k].mount);return defToWorld(car,r[0]+dx,r[1]+dy);}
function w2E(){if(!G.w2||G.w2r!==G.round){G.w2=[];G.w2r=G.round;}return G.w2;}
/* противоракетная установка: сбивает каждую 3-ю (2-й уровень — каждую 2-ю) ракету, которая попала бы в машину */
W2guard=function(car,x,y){if(!(car&&car.guard>0)||car.dead)return false;const N=car.guard>1?2:3;car.gdN=(car.gdN||0)+1;if(car.gdN<N)return false;car.gdN=0;car.gdF=.32;car.gdX=x;car.gdY=y;burst(x,y,16,'#ffb347',360,6,.45);burst(x,y,10,'#bff6ff',300,4,.35);w2say(car,'РАКЕТА СБИТА!','#8ff0c8',1);SFX.mg(x);SFX.boom();return true;};
function w2flare(foe,x,y){return W2guard(foe,x,y);}
/* зеркальный щит отбивает и молнию теслы, и луч обменника; общий запас — 3 раза за раунд */
W2absorb=foe=>w2absorb(foe);function w2absorb(foe){if(foe.mirror&&foe.mirrorN>0){foe.mirrorN--;foe.mirrorT=.5;w2say(foe,'ОТРАЖЕНО!','#9fe2ff',1);burst(foe.x,foe.y-60,14,'#bfe9ff',300,4,0.4);if(foe.mirrorN<=0){foe.mirror=false;SFX.glass();w2say(foe,'ЗЕРКАЛО РАЗБИТО!','#ff9f9f',1.3);}else SFX.clang();return true;}return false;}

/* оснастка машины */
W2equip=function(car,up){if(car.gadget&&!GADGETS[car.gadget])car.gadget=null;const U=(up&&up.ug)||{};car.grip0=car.grip;car.plates=!!U.plates;car.wl=Math.max(1,Math.min(5,(up&&up.wl)|0||1));car.mirrorN=car.mirror?3:0;
 if(car.gadget==='flail'){const [x,y]=w2pt(car,'flail',126,50,0,0);car.fl={x:x-40*car.f,y:y+30,vx:0,vy:0,cd:0};}
 const P=(SAVE.mirPos||{})[car.type],d=car.d;if(car.mirror&&car.wp)car.wp.mir=P&&d.spr?[(P.u*d.spr.w-d.spr.ox)*d.spr.sc,(P.v*d.spr.h-d.spr.oy)*d.spr.sc]:[car.wp.hood[0]+14,car.wp.hood[1]-6];};
/* урон: бронеплиты */
{const _dmg=damage;damage=function(car,amt,px,py,kind){if(car&&car.plates&&(kind==='cut'||kind==='dent'))amt*=0.65;return _dmg(car,amt,px,py,kind);};}
/* отражатель: 3 заряда */
{const _fl=fireLaser;fireLaser=function(car){const foe=w2foe(car);const had=foe&&foe.mirror;const r=_fl(car);if(had&&foe.mirrorT>0.45){foe.mirrorN=(foe.mirrorN||0)-1;if(foe.mirrorN<=0){foe.mirror=false;SFX.glass();burst(foe.x,foe.y-50,22,'#bfe9ff',420,6,0.6);G.texts.push({x:foe.x,y:foe.y-110,s:'ЗЕРКАЛО РАЗБИТО!',col:'#ff9f9f',life:1.3});}}return r;};}
/* управление: оглушение, ЭМИ, масло */
W2ctl=function(car,dt){
 const inp=car.inp,tap=inp&&inp!==car.icP;car.icP=inp; // новое нажатие стрелки: раскачиваем лёд, рвём пузырь
 let gr=car.grip0||1;
 if(car.frozenT>0){if(tap)car.frozenT-=.16;car.boost=false;gr*=.45;if(car.frozenT<=0)w2thaw(car);}
 if(car.icI>0)car.icI-=dt;
 if(car.bubT>0&&tap)car.bubT-=.14;
 if(car.stunT>0){car.stunT-=dt;car.inp=0;car.boost=false;if(Math.random()<0.4){const [x,y]=defToWorld(car,rnd(-50,50),rnd(-40,0));G.parts.push({x,y,vx:rnd(-60,60),vy:rnd(-60,60),life:0.15,max:0.15,col:'#bfe9ff',size:3,grav:0});}}
 if(car.empT>0){car.empT-=dt;car.boost=false;car.turB=0;}
 if(car.slipT>0){car.slipT-=dt;gr*=0.16;}
 if(car.grip0)car.grip=gr;
};
W2thaw=c=>w2thaw(c);
function w2thaw(car){car.frozenT=0;car.icI=3;burst(car.x,car.y-10,22,'#dff8ff',420,7,.7);if(!G.pred)SFX.ice();}
/* применение оружия */
W2use=function(car,g,cd){const o=W2DEF[g];if(!o||!o.act)return false;const foe=w2foe(car),E=w2E(),[fx,fy]=FHW&&car.d.sprite&&['shotgun','harpoon','icer','boomer','hole','chick','swap'].includes(g)?FHW.aim(car,g):w2fwd(car);car.cd=cd;car.cdMax=cd;const [mx,my]=w2muzzle(car,g),mu=W2mul(car);if(W2new&&W2new(car,foe,g,E,mx,my,fx,fy,mu))return true;
 if(g==='shotgun'){for(let i=0;i<7;i++){const a=Math.atan2(fy,fx)+rnd(-0.22,0.22),v=rnd(1300,1600);E.push({k:'pel',x:mx,y:my,vx:Math.cos(a)*v+car.vx*0.3,vy:Math.sin(a)*v+car.vy*0.3,o:car.idx,life:0.32,mu});}
  car.vx-=fx*120;car.vy-=fy*120;burst(mx,my,10,'#ffd27a',300,5,0.25);G.shake=Math.max(G.shake,5);SFX.cannon();}
 else if(g==='tesla'){const d=Math.hypot(foe.x-car.x,foe.y-car.y);SFX.zapT&&SFX.zapT();if(!foe.dead&&d<440){E.push({k:'arc',x0:mx,y0:my,o:car.idx,t:0.3});if(!w2absorb(foe)){foe.stunT=.4;foe.empT=2.2;w2say(foe,'ОРУЖИЕ ОТКЛЮЧЕНО!','#9fe2ff',1.3);damage(foe,.12*mu,foe.x,foe.y,'dent');foe.vx+=(foe.x-car.x)/d*260;foe.vy-=120;if(Math.random()<0.25)foe.w+=rnd(-2,2);}}else E.push({k:'arc',x0:mx,y0:my,o:car.idx,t:0.2,miss:[mx+fx*300,my+fy*300-40]});}
 else if(g==='harpoon'){E.push({k:'hook',x:mx,y:my,vx:fx*1400+car.vx*0.3,vy:fy*1400+car.vy*0.3-40,o:car.idx,life:0.8,mu});SFX.rocket();}
 else if(g==='shieldgen'){car.inv=Math.max(car.inv||0,1.8*mu);car.pShield=Math.max(car.pShield||0,1.8*mu);SFX.charge();}
 else if(g==='flail'){car.flS=1.25;SFX.whoosh&&SFX.whoosh();}
 else if(g==='boomer'){E.push({k:'bmr',x:mx,y:my,vx:fx*1150+car.vx*0.3,vy:fy*1150+car.vy*0.2-30,o:car.idx,life:2.6,bt:0,hT:0,mu});car.vx-=fx*70;SFX.whoosh&&SFX.whoosh();SFX.shoot();}
 else if(g==='hole'){E.push({k:'hol',x:mx,y:my,vx:fx*760+car.vx*0.3,vy:fy*760+car.vy*0.2-110,o:car.idx,life:.5,op:0,mu});SFX.charge();}
 else if(g==='glove'||g==='caneh'){car.glT=g==='glove'?0.32:0.4;car.glHit=false;SFX.boing();}
 else if(g==='icer'){const a0=Math.atan2(fy,fx);for(let i=-1;i<2;i++){const a=a0+i*0.055;E.push({k:'icl',x:mx-fy*i*9,y:my+fx*i*9,vx:Math.cos(a)*1450+car.vx*0.3,vy:Math.sin(a)*1450+car.vy*0.3-25,o:car.idx,life:0.75,mu});}car.vx-=fx*90;car.vy-=fy*90;burst(mx,my,10,'#bfefff',280,4,0.3);SFX.ice();SFX.shoot();}
 else if(g==='salute'){for(let i=0;i<3;i++)E.push({k:'fw',n:i,x:mx,y:my,vx:fx*(430+i*40),vy:fy*430-430+i*70,o:car.idx,life:1.9,wt:i*0.17,mu});SFX.rocket();}
 return true;};
/* шаг симуляции */
/* насколько вылетают перчатка и крюк — и в физике, и на картинке */
W2EXT={glove:135,caneh:150};
W2step=function(dt){if(!G||!G.cars)return;const E=w2E(),grav=G.A.g||1500;
 if(G.state==='play'&&!G.demo&&!G.net){G.skyT=(G.skyT==null?16+Math.random()*8:G.skyT)-dt;if(G.skyT<=0){G.skyT=20+Math.random()*12;const tg=G.cars[Math.random()<0.5?0:1];if(tg&&!tg.dead){E.push({k:'anvil',spr:fallPick(),dir:Math.random()<0.5?-1:1,age:0,x:tg.x+(Math.random()-0.5)*80,tg:tg.idx,warn:1.6,o:-1});}}}
 for(const car of G.cars){if(car.dead)continue;const foe=w2foe(car);
  w2stat(car,foe,dt,grav);
  if(car.glT>0){car.glT-=dt;const cn=car.gadget==='caneh',gk=cn?'caneh':'glove',T0=cn?0.4:0.32,gL=cn?W2EXT.caneh:W2EXT.glove,ext=Math.sin(Math.min(1,(T0-car.glT)/T0)*Math.PI);car.glExt=ext;const h=w2mount(car,'hood'),FW=FHW&&car.d.sprite,gm=FW?FHW.muzDef(car,gk):[h[0]+30,h[1]-8],gA=FW?FHW.aimA(car,gk,90,0.65):0;const [gx,gy]=defToWorld(car,gm[0]+ext*gL*Math.cos(gA),gm[1]+ext*gL*Math.sin(gA));
   if(!car.glHit&&ext>0.15){const [hx1,hy1]=defToWorld(car,gm[0]+ext*gL*.5*Math.cos(gA),gm[1]+ext*gL*.5*Math.sin(gA)),q=w2hit(foe,gx,gy,cn?24:22)||w2hit(foe,hx1,hy1,16)||w2hit(foe,...defToWorld(car,gm[0]-14,gm[1]+6),18);if(q){car.glHit=true;const [fx,fy]=w2fwd(car);
    if(cn){foe.vx+=(car.vx-foe.vx)*0.4-fx*420*foe.invM;foe.vy=Math.min(foe.vy,0)-690;foe.w-=car.f*rnd(4,6.5);damage(foe,.16*W2mul(car),gx,gy,'dent');if(q.c.t==='head')W2hh(foe);burst(gx,gy,18,'#ff5a5a',380,6,0.4);G.texts.push({x:foe.x,y:foe.y-90,s:'ХОП!',col:'#ff8a8a',life:0.9});G.shake=Math.max(G.shake,9);SFX.clang();}
    else{foe.vx+=fx*1000*foe.invM;foe.vy+=fy*1000*foe.invM-320;foe.w+=car.f*rnd(1.5,3);damage(foe,.18*W2mul(car),gx,gy,'dent');w2say(foe,'БУМ!','#ffd23f',.8);if(q.c.t==='head')W2hh(foe);burst(gx,gy,16,'#ffd23f',360,6,0.4);G.shake=Math.max(G.shake,9);SFX.bang();}}}}else car.glExt=0;
  if(car.gadget==='flail'&&car.fl){const F=car.fl,[ax,ay]=w2pt(car,'flail',126,50,6,4),SW=car.flS>0;
   if(SW){car.flS-=dt;const R0=146;if(car.flA==null||!(car.flP>0))car.flA=Math.atan2(F.y-car.y,F.x-car.x);car.flP=1;car.flA+=13*dt*car.f;const X=car.x+Math.cos(car.flA)*R0,Y=car.y-8+Math.sin(car.flA)*R0*.92,k=Math.min(1,dt*22);F.vx=-Math.sin(car.flA)*car.f*1500;F.vy=Math.cos(car.flA)*car.f*1500;F.x+=(X-F.x)*k;F.y+=(Y-F.y)*k;if(car.flS<=0){car.flP=0;F.vx*=.4;F.vy*=.4;}}
   if(!SW)F.vy+=grav*dt;if(!SW){F.x+=F.vx*dt;F.y+=F.vy*dt;}F.vx*=Math.pow(0.6,dt);F.vy*=Math.pow(0.6,dt);
   const dx=F.x-ax,dy=F.y-ay,d=Math.hypot(dx,dy)||1,L=78;if(d>L&&!SW){const nx=dx/d,ny=dy/d;F.x=ax+nx*L;F.y=ay+ny*L;const vn=F.vx*nx+F.vy*ny;if(vn>0){F.vx-=vn*nx;F.vy-=vn*ny;}}
   const gy=groundY(F.x,F.y-30);if(gy!=null&&F.y>gy-14){F.y=gy-14;if(F.vy>0)F.vy*=-0.3;F.vx*=0.9;}
   F.cd-=dt;const q=w2hit(foe,F.x,F.y,15);if(q&&F.cd<=0){const rv=Math.hypot(F.vx-foe.vx,F.vy-foe.vy);if(rv>260){F.cd=0.35;const k=Math.min(900,rv*0.9);foe.vx+=(F.vx-foe.vx)/rv*k*foe.invM;foe.vy+=(F.vy-foe.vy)/rv*k*foe.invM;damage(foe,(SW?.13:Math.min(0.08,rv/9000))*W2mul(car),F.x,F.y,'dent');if(SW){F.cd=.5;foe.vy-=260;w2say(foe,'БДЫЩ!','#cfd5df',.8);}if(q.c.t==='head'&&rv>520)W2hh(foe);burst(F.x,F.y,10,'#cfd5df',300,5,0.35);SFX.bang();if(!SW){F.vx*=-0.4;F.vy*=-0.4;}}}}
 }
 for(let i=E.length-1;i>=0;i--){const e=E[i];let kill=false;const own=G.cars[e.o],foe=G.cars[1-e.o];
  if(e.wt>0){e.wt-=dt;if(!own||own.dead)kill=true;else{const [x,y]=w2muzzle(own,'salute');e.x=x;e.y=y;if(e.wt<=0){const [ux,uy]=w2fwd(own),v=e.k==='fw'?430+e.n*40:Math.hypot(e.vx,e.vy+90);e.vx=ux*v+own.vx*0.3;e.vy=uy*v+own.vy*0.3-(e.k==='fw'?430-e.n*70:110);if(e.k==='fw')SFX.rocket();else SFX.shoot();}}}
  else if(e.k==='fw'){e.life-=dt;const f=foe&&!foe.dead&&e.life<1.65;if(f){const dx=foe.x-e.x,dy=foe.y-20-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(1,dt*4.2);e.vx+=(dx/d*880-e.vx)*m;e.vy+=(dy/d*880-e.vy)*m;}else e.vy+=grav*0.15*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;
   if(!G.pred&&Math.random()<0.7)G.parts.push({x:e.x,y:e.y,vx:rnd(-30,30),vy:rnd(-30,30),life:0.35,max:0.35,col:pickR(['#ffd23f','#ffffff',FWC[e.n%3]]),size:rnd(3,6),grav:60});
   const gy=groundY(e.x,e.y-20),q=foe&&!foe.dead&&w2hit(foe,e.x,e.y,9);if(q||(gy!=null&&e.y>gy-4)||e.life<=0){kill=true;if(q&&w2flare(foe,e.x,e.y)){}else{w2boom(e.x,e.y,e.o,95,.9,.06,e.mu);for(const c of FWC)burst(e.x,e.y,9,c,460,5,0.8);}}}
  else if(e.k==='pel'||e.k==='hook'||e.k==='icl'){if(!e.stuck){if(e.k!=='pel')e.vy+=grav*(e.k==='icl'?0.1:0.25)*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;}e.life-=dt;
   if(!e.stuck){const gy=groundY(e.x,e.y-20);if(gy!=null&&e.y>gy-4){kill=true;if(e.k==='icl')burst(e.x,gy-4,5,'#bfefff',240,5,0.35);}}
   if(!e.stuck&&foe&&!foe.dead){const q=w2hit(foe,e.x,e.y,e.k==='pel'?4:e.k==='icl'?6:10);if(q){
    if(e.k==='pel'){const s=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/s*150*foe.invM;foe.vy+=e.vy/s*150*foe.invM-30;damage(foe,.042*(e.mu||1),e.x,e.y,'dent');if(q.c.t==='head')W2head(foe,1.3);burst(e.x,e.y,3,'#ffd27a',200,3,0.2);kill=true;}
    else if(e.k==='icl'){const v=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/v*200*foe.invM;foe.vy+=e.vy/v*200*foe.invM-40;damage(foe,.07*(e.mu||1),e.x,e.y,'cut');if(q.c.t==='head')W2head(foe,2.2);burst(e.x,e.y,9,'#bfefff',300,4,.4);SFX.ice();kill=true;}
    else if(e.k==='hook'){e.stuck=true;e.on=foe;const [lx,ly]=toDef(foe,e.x,e.y);e.lx=lx;e.ly=ly;e.pull=2;e.len=Math.hypot(own.x-foe.x,own.y-foe.y);damage(foe,.18*(e.mu||1),e.x,e.y,'dent');w2say(foe,'НА КРЮКЕ!','#ffcf8a');SFX.clang();}}}
   if(e.k==='hook'&&e.stuck&&e.on){const [x,y]=defToWorld(e.on,e.lx,e.ly);e.x=x;e.y=y;e.pull-=dt;const dx=own.x-foe.x,dy=own.y-foe.y,d=Math.hypot(dx,dy)||1;e.len=Math.max(155,Math.min(e.len,d)-300*dt); // трос наматывается; натянут — тащит обоих, но соперника сильнее
    if(d>e.len){const ux=dx/d,uy=dy/d,F=Math.min(3000,(d-e.len)*60),va=(foe.vx-own.vx)*ux+(foe.vy-own.vy)*uy;foe.vx+=ux*F*dt*foe.invM;foe.vy+=uy*F*dt*foe.invM;own.vx-=ux*F*.3*dt;if(va<0){foe.vx-=ux*va*.2*Math.min(1,dt*30);foe.vy-=uy*va*.2*Math.min(1,dt*30);}else if(va>650){foe.vx-=ux*(va-650)*.5;foe.vy-=uy*(va-650)*.5;}}
    if(foe.inp&&Math.sign(foe.inp)===Math.sign(foe.x-own.x)&&!foe.dead){e.pull-=dt*(foe.boost?2.4:1.1);if(e.pull<=0)w2say(foe,'СОРВАЛСЯ!','#7ee35a');}
    if(e.pull<=0||foe.dead||own.dead||own.frozenT>0||d>900)kill=true;}
   else if(e.life<=0)kill=true;}
  else if(e.k==='arc'){e.t-=dt;if(e.t<=0)kill=true;}
  else if(e.k==='bmr'){e.life-=dt;e.bt+=dt;if(e.hT>0)e.hT-=dt;const back=e.bt>.42;
   if(back&&own){const dx=own.x-e.x,dy=own.y-30-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(1,dt*(5+e.bt*3));e.vx+=(dx/d*1050-e.vx)*m;e.vy+=(dy/d*1050-e.vy)*m;if(d<72&&e.bt>.6){kill=true;if(!own.dead&&own.cd>0){own.cd*=.5;w2say(own,'ПОЙМАЛ!','#7ee35a',.8);SFX.click2();}}}
   e.x+=e.vx*dt;e.y+=e.vy*dt;const gy=groundY(e.x,e.y-20);if(gy!=null&&e.y>gy-10){e.y=gy-10;if(e.vy>0)e.vy*=-.5;}
   if(!kill&&!(e.hT>0)&&foe&&!foe.dead){const q=w2hit(foe,e.x,e.y,16);if(q){e.hT=.35;const v=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/v*330*foe.invM;foe.vy+=e.vy/v*200*foe.invM-170;damage(foe,.12*(e.mu||1),e.x,e.y,'cut');if(q.c.t==='head')W2head(foe,2.6);burst(e.x,e.y,14,'#ffe28a',380,4,.35);G.shake=Math.max(G.shake,7);w2say(foe,'ЧИК!','#ff8a8a',.7);SFX.clang();}}
   if(e.life<=0)kill=true;}
  else if(e.k==='hol'){if(!e.op){e.life-=dt;e.vy+=grav*.12*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;const gy=groundY(e.x,e.y-20),n=foe&&!foe.dead&&Math.hypot(foe.x-e.x,foe.y-e.y)<120;if(gy!=null&&e.y>gy-70)e.y=Math.min(e.y,gy-70);if(e.life<=0||n){e.op=1;e.t=1.6;e.vx=e.vy=0;SFX.charge();if(!G.pred)G.texts.push({x:e.x,y:e.y-110,s:'ЗАТЯГИВАЕТ!',col:'#d9a6ff',life:1.2});}}
   else{e.t-=dt;for(const c of G.cars){if(c.dead)continue;const dx=e.x-c.x,dy=e.y-c.y,d=Math.hypot(dx,dy)||1;if(d>340)continue;const me=c.idx===e.o?.45:1,f=3600*(1-d/420)*me*c.invM*dt;if(d>45){c.vx+=dx/d*f;c.vy+=dy/d*f;}c.vx*=1-1.1*dt*me;c.vy*=1-1.1*dt*me;c.w+=(dx>0?1:-1)*3*dt*me;
     if(e.t<=0){const k=(1-d/340)*me;c.vx-=dx/d*760*k*c.invM;c.vy-=(dy/d*500+420)*k*c.invM;damage(c,.27*k*(c.idx===e.o?.5:e.mu||1),c.x+dx/d*40,c.y,'dent');}}
    if(e.t<=0){kill=true;burst(e.x,e.y,30,'#c77dff',620,7,.6);burst(e.x,e.y,14,'#8ff0ff',420,5,.5);G.shake=Math.max(G.shake,12);SFX.boom();}}}
  else if(e.k==='ring'){e.r+=1400*dt;e.life-=dt;if(e.life<=0)kill=true;}
  else if(e.k==='anvil'){if(e.warn>0){e.warn-=dt;const c=G.cars[e.tg];if(e.warn>0.55&&c&&!c.dead)e.x+=(c.x-e.x)*Math.min(1,dt*6);if(e.warn<=0&&G.A.cap&&FALLEN){e.x=Math.max(330,Math.min((G.A.w||1600)-330,e.x));FALLEN.add(FALLEN.K[e.spr]?e.spr:'anvil',e.x,G.A.yT-60,0,420,0,(e.dir||1)*1.2);kill=true;}else if(e.warn<=0){e.y=(cam.y-H/2/cam.z)-120;e.vy=300;}}
   else{e.age=(e.age||0)+dt;e.vy+=3200*dt;e.y+=e.vy*dt;for(const c of G.cars){const q=w2hit(c,e.x,e.y,34);if(q){if(q.c.t==='head')hit(c);damage(c,0.2*W2top(c),e.x,e.y,'dent');c.vy+=900;c.stunT=Math.max(c.stunT||0,0.8);burst(e.x,e.y,26,e.spr==='icicle'?'#bfefff':'#9aa0ae',420,7,0.6);if(e.spr==='bomb'||e.spr==='meteor')burst(e.x,e.y,30,'#ff8a2b',520,9,0.7);G.shake=Math.max(G.shake,16);SFX.bang();kill=true;break;}}
    const gy=groundY(e.x,e.y-40);if(!kill&&gy!=null&&e.y>gy-30){burst(e.x,gy,22,e.spr==='icicle'?'#bfefff':'#c99a6b',380,7,0.6);if(e.spr==='bomb'||e.spr==='meteor')burst(e.x,gy,30,'#ff8a2b',520,9,0.7);G.shake=Math.max(G.shake,10);SFX.bang();kill=true;}if(e.y>3000)kill=true;}}
  else if(e.k==='strike'){if(e.warn>0){e.warn-=dt;const c=G.cars[e.tg];if(e.warn>0.6&&c&&!c.dead){e.x+=(c.x-e.x)*Math.min(1,dt*5);const gy=groundY(e.x,c.y-60);e.gy=gy==null?c.y+40:gy;}if(e.warn<=0){e.y=(cam.y-H/2/cam.z)-100;e.vy=900;SFX.rocket();}}
   else{e.vy+=2000*dt;e.y+=e.vy*dt;let boom=e.y>=(e.gy||900)-10;for(const c of G.cars)if(w2hit(c,e.x,e.y,14))boom=true;if(boom){if(w2flare(G.cars[e.tg],e.x,e.y)){}else w2boom(e.x,e.y,e.o,150);kill=true;}}}
  else if(W2ent)kill=W2ent(e,own,foe,dt,grav);
  if(kill)E.splice(i,1);}
};
/* что происходит с самой машиной: пузырь, трещины шлема, лазер, щит отбивает снаряды */
function w2stat(car,foe,dt,grav){
 if(!(car.dmT>G.time)){car.dmT=G.time+.25;car.dm0=car.dm1||0;car.dm1=car.dmg;}
 if(car.gdF>0)car.gdF-=dt;
 if(car.hb>0)car.hb=Math.max(0,car.hb-.8*dt);
 if(car.bbI>0)car.bbI-=dt;
 if(car.bubT>0){car.bubT-=dt;const hi=car.y<(G.A.yT||200)+130;car.vy-=grav*.93*dt;car.vy+=((hi?0:-170)-car.vy)*Math.min(1,dt*4);car.vx*=1-1.3*dt;car.w+=(car.f*1.05-car.w)*Math.min(1,dt*4);if(car.bubT<=0){car.bubT=0;burst(car.x,car.y,24,'#ffd6f4',420,6,.5);w2say(car,'ЧПОК!','#ffc7ee',.8);if(!G.pred)SFX.boing();}}
 if(car.lzB>0&&car.lzS)w2laser(car,foe,dt);
 if(car.pShield>0){const R=96;for(const p of G.proj)if(p.owner!==car.idx&&(p.x-car.x)**2+(p.y-car.y)**2<R*R){p.owner=car.idx;p.vx*=-1;p.vy=-Math.abs(p.vy)*.4-120;p.t=0;p.cl=0;if(p.life!=null)p.life=Math.max(p.life,1.2);w2say(car,'ОТБИТО!','#8fe6ff',.8);SFX.clang();}
  for(const e of G.w2)if(e.o===1-car.idx&&!e.stuck&&!(e.wt>0)&&(e.k==='pel'||e.k==='hook'||e.k==='icl'||e.k==='fw'||e.k==='chk'||e.k==='swp')&&(e.x-car.x)**2+(e.y-car.y)**2<R*R){if(e.k==='hook'){e.life=0;continue;}e.o=car.idx;e.vx*=-1;e.vy=e.vy*-.5-60;e.life=Math.max(e.life,.7);w2say(car,'ОТБИТО!','#8fe6ff',.8);SFX.clang();}}}
/* лазер: 0,55 с заряд, потом луч горит 0,9 с — где держишь, там и плавит. Голову прожигает за 0,4 с под лучом */
{const _f0=fireLaser;fireLaser=function(car){const foe=w2foe(car),R=w2ray(car,foe);if(R.c&&foe.mirror){car.lzS=0;return _f0(car);}car.lzB=.9;car.lzS=1;car.lzLen=R.L;SFX.laser();};}
function w2ray(car,foe){const [sx,sy]=laserOrigin(car),[dx,dy]=FHW&&car.d.sprite?FHW.aim(car,'laser'):w2fwd(car);let L=1100,c=null;if(foe&&!foe.dead)for(const q of w2circles(foe)){const t=(q.x-sx)*dx+(q.y-sy)*dy;if(t<0||t>L)continue;if(Math.hypot(q.x-(sx+dx*t),q.y-(sy+dy*t))<q.c.r+5){L=t;c=q.c;}}return{L,c,x:sx+dx*L,y:sy+dy*L,dx,dy};}
function w2laser(car,foe,dt){if(car.dead||car.frozenT>0||car.empT>0){car.lzB=0;return;}const R=w2ray(car,foe);car.lzLen=R.L;if(!R.c)return;foe.lzD=(foe.lzD||0)+dt;if(foe.lzD>=.1){foe.lzD=0;damage(foe,.045*W2mul(car),R.x,R.y,'cut');burst(R.x,R.y,5,'#ff7a5a',320,4,.3);}burnCar(foe,.5*dt);foe.vx+=R.dx*420*foe.invM*dt;foe.vy+=(R.dy*420-150)*foe.invM*dt;
 if(R.c.t==='head'){foe.lzH=(foe.lzH||0)+dt;if(foe.lzH>.4){foe.lzH=0;W2hh(foe);}}else if(foe.lzH>0)foe.lzH=Math.max(0,foe.lzH-dt*.5);}
/* заморожен / оглушён / в пузыре — кнопки оружия и приёма молчат, и видно почему */
function w2lock(car){const s=car.frozenT>0?'ВО ЛЬДУ!':car.empT>0?'ОТКЛЮЧЕНО!':0;if(s&&!(car.lkT>G.time)&&G.state==='play'){car.lkT=G.time+.7;w2say(car,s,'#bfefff',.7);}return !!s;}
{const _g=useGadget,_p=usePerk;useGadget=function(car){if(car&&!car.dead&&w2lock(car))return;return _g(car);};usePerk=function(car){if(car&&!car.dead&&w2lock(car))return;return _p(car);};}
/* удар сбивает лёд */
{const _d=damage;damage=function(car,a,x,y,k){if(car&&car.frozenT>0&&a>.03){car.frozenT-=.45;if(car.frozenT<=0)w2thaw(car);}return _d(car,a,x,y,k);};}
const FWC=['#ff4b5a','#ffd23f','#4fb4ff'];
FH_boom=(x,y)=>w2boom(x,y,-1,130,.8);
/* хозяина свой взрыв не трогает */
function w2boom(x,y,o,R,P,hk,mu){R=R||130;P=P||1;hk=hk||.3;burst(x,y,26,'#ffb347',480,8,0.55);burst(x,y,12,'#fff3b0',300,6,0.4);G.shake=Math.max(G.shake,13);SFX.boom();
 for(const c of G.cars){if(c.dead||c.idx===o)continue;let near=null,nd=1e9;for(const q of w2circles(c)){const d=Math.hypot(q.x-x,q.y-y)-q.c.r;if(d<nd){nd=d;near=q;}}if(nd>R)continue;const k=(1-nd/R)*P;const dx=c.x-x,dy=c.y-y,d=Math.hypot(dx,dy)||1;
  c.vx+=dx/d*1200*k*c.invM;c.vy+=dy/d*1200*k*c.invM-450*k;c.w+=rnd(-3,3)*k;damage(c,0.12*k*(mu||1),near.x,near.y,'dent');if(near.c.t==='head'){if(nd<R*hk)W2hh(c);else if(nd<R*.45)W2head(c,2);}}}
/* бот */
W2bot=function(car,foe,g,dist,facing){if(!W2DEF[g])return false;
 return (g==='shotgun'&&facing&&dist<420)||(g==='tesla'&&dist<420)||(g==='harpoon'&&facing&&dist>250&&dist<900)||(g==='shieldgen'&&dist<300)||(g==='flail'&&dist<260)||(g==='boomer'&&facing&&dist<520)||(g==='hole'&&facing&&dist>150&&dist<560)||(g==='glove'&&facing&&dist<230)||(g==='caneh'&&facing&&dist<240)||(g==='icer'&&facing&&dist<850)||(g==='salute'&&dist<900)||(g==='tapok'&&dist<900)||(g==='piano'&&dist<1100)||(g==='chick'&&facing&&dist<800)||(g==='swap'&&facing&&dist<700);};
/* отрисовка на машине (локальные координаты машины) */
W2car=function(c,car,t){const FW=FHW&&car.d.sprite,g=car.gadget,o=FW?null:W2DEF[g];
 if(o&&car.wp){const p=w2mount(car,o.mount);
  if(g==='glove'||g==='caneh'){const ext=(car.glExt||0)*70;if(ext>2){c.save();c.strokeStyle='#3a3f4d';c.lineWidth=8;c.beginPath();c.moveTo(p[0]+20,p[1]-14);for(let i=1;i<=8;i++)c.lineTo(p[0]+20+ext*i/8,p[1]-14+(i%2?-7:7));c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.restore();}
   if(!wimg(c,g,p[0]+4+ext,p[1]+8,o.w,0.3,1)){circ(c,p[0]+38+ext,p[1]-10,16,'#e83a3a',3);}}
  else if(g==='flail'){wimg(c,'flailb',p[0]+8,p[1]+8,26,0.5,1);}
  else if(!wimg(c,g,p[0]+(o.mount==='rear'?14:o.mount==='deck'?-6:4),p[1]+8,o.w,o.mount==='rear'?0.6:o.mount==='deck'?0.66:0.42,1)){rrect(c,p[0]-10,p[1]-22,o.w,18,5,'#4a4f5c',3);}
  if(g==='tesla'&&Math.random()<0.25){c.strokeStyle='#bfe9ff';c.lineWidth=2;c.beginPath();c.moveTo(p[0],p[1]-36);c.lineTo(p[0]+rnd(-14,14),p[1]-50);c.stroke();}
  if(g==='jet'&&car.jetT>0){for(let i=0;i<3;i++)circ(c,p[0]+14+rnd(-4,4),p[1]+24+i*10,9-i*2,i?'#ffd23f':'#ffffff',0);}}
 if(!FW&&car.mirror&&car.wp&&car.wp.mir&&G&&!G.demo&&G.cars&&G.cars.includes(car)){const [x,y]=car.wp.mir;const n=car.mirrorN||3;c.save();c.translate(x,y);rrect(c,-4,-30,10,30,3,'#5a6070',2.5);
  c.beginPath();c.moveTo(-12,-58);c.lineTo(12,-62);c.lineTo(14,-28);c.lineTo(-10,-26);c.closePath();const gr=c.createLinearGradient(-12,-60,14,-28);gr.addColorStop(0,'#eaffff');gr.addColorStop(0.5,'#8fd8ff');gr.addColorStop(1,'#3a7fc0');c.fillStyle=gr;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
  c.strokeStyle='rgba(30,40,60,.8)';c.lineWidth=1.5;if(n<=2){c.beginPath();c.moveTo(-6,-56);c.lineTo(2,-44);c.lineTo(-2,-34);c.stroke();}if(n<=1){c.beginPath();c.moveTo(10,-58);c.lineTo(4,-46);c.lineTo(11,-32);c.stroke();}c.restore();}
 if(car.plates){c.save();c.globalAlpha=0.95;const b=car.d.body;const ys=b.map(q=>q[1]),cy=(Math.min(...ys)+Math.max(...ys))/2;const xs=b.map(q=>q[0]);const x0=Math.min(...xs),x1=Math.max(...xs);
  for(let i=0;i<3;i++){const x=x0+(x1-x0)*(0.2+i*0.3);rrect(c,x-16,cy-8,32,20,4,'#6b7180',2.5);c.fillStyle='#aeb4c4';c.fillRect(x-12,cy-5,24,4);circ(c,x-11,cy+8,1.8,'#2c2f3c',0);circ(c,x+11,cy+8,1.8,'#2c2f3c',0);}c.restore();}
 if(car.empT>0&&Math.random()<0.5){c.strokeStyle='#9fe2ff';c.lineWidth=2;const x=rnd(-50,50);c.beginPath();c.moveTo(x,-40);c.lineTo(x+rnd(-10,10),-20);c.lineTo(x+rnd(-10,10),0);c.stroke();}
};
/* мировые эффекты */
W2world=function(c,t){if(!G||!G.w2)return;
 for(const car of G.cars)if(car.gadget==='flail'&&car.fl&&!car.dead){const F=car.fl,[ax,ay]=w2pt(car,'flail',126,50,6,4);c.strokeStyle='#3a3f4d';c.lineWidth=6;c.setLineDash([7,4]);c.beginPath();c.moveTo(ax,ay);c.lineTo(F.x,F.y);c.stroke();c.setLineDash([]);
  if(window.SHOTS&&SHOTS.flail(c,F))continue;
  if(IMG.w_flail){c.save();c.translate(F.x,F.y);c.rotate(Math.atan2(F.vy,F.vx));c.drawImage(IMG.w_flail,-22,-22,44,44);c.restore();}else{circ(c,F.x,F.y,15,'#4a4f5c',3);for(let i=0;i<8;i++){const a=i*0.785;line(c,[[F.x+Math.cos(a)*14,F.y+Math.sin(a)*14],[F.x+Math.cos(a)*22,F.y+Math.sin(a)*22]],'#cfd5df',4);}}}
 for(const e of G.w2){
  if(e.wt>0||window.SHOTS&&SHOTS.w2(c,e,t))continue;
  if(e.k==='icl'||e.k==='fw'){const im=IMG[e.k==='icl'?'pj_ice':'pj_fw'+(e.n%3)];if(im){const w=e.k==='icl'?46:44,h=w*im.height/im.width;c.save();c.translate(e.x,e.y);c.rotate(Math.atan2(e.vy,e.vx));if(e.k==='fw')circ(c,-w/2-3,0,5+Math.random()*3,'#ffe28a',0);c.drawImage(im,-w/2,-h/2,w,h);c.restore();}else circ(c,e.x,e.y,9,'#e6f4ff',3);}
  else if(e.k==='pel'){c.fillStyle='#fff2a8';c.fillRect(e.x-3,e.y-3,6,6);}
  else if(e.k==='hook'){const own=G.cars[e.o];const m=w2muzzle(own,'harpoon');c.strokeStyle='#2c2f3c';c.lineWidth=4;c.beginPath();c.moveTo(m[0],m[1]);c.lineTo(e.x,e.y);c.stroke();c.strokeStyle='#c9a46a';c.lineWidth=2;c.stroke();poly(c,[[e.x+12,e.y],[e.x-6,e.y-8],[e.x-2,e.y],[e.x-6,e.y+8]],'#cfd5df',2.5);}
  else if(e.k==='arc'){const own=G.cars[e.o],foe=G.cars[1-e.o];const m=w2muzzle(own,'tesla');const [x1,y1]=e.miss||[foe.x,foe.y];c.save();c.strokeStyle='#e6f7ff';c.lineWidth=4;c.shadowColor='#59d7ff';c.shadowBlur=14;c.beginPath();c.moveTo(m[0],m[1]);for(let i=1;i<=8;i++){const k=i/8;c.lineTo(m[0]+(x1-m[0])*k+(i<8?rnd(-18,18):0),m[1]+(y1-m[1])*k+(i<8?rnd(-18,18):0));}c.stroke();c.restore();}
  else if(e.k==='ring'){c.beginPath();c.arc(e.x,e.y,e.r,0,7);c.lineWidth=6;c.strokeStyle='rgba(150,220,255,'+(e.life/0.5)+')';c.stroke();}
  else if(e.k==='anvil'||e.k==='strike'){if(e.warn>0){if(e.k==='strike'&&Math.floor(t*10)%2){const gy=e.k==='strike'?(e.gy||800):(G.cars[e.tg]?G.cars[e.tg].y:800);c.save();c.strokeStyle='#ff3b30';c.lineWidth=5;c.beginPath();c.arc(e.x,gy,34,0,7);c.stroke();c.beginPath();c.moveTo(e.x-48,gy);c.lineTo(e.x+48,gy);c.moveTo(e.x,gy-48);c.lineTo(e.x,gy+48);c.stroke();c.restore();}}
   else if(e.k==='anvil')fallDraw(c,e,t);
   else if(FALLIMG.missile.complete&&FALLIMG.missile.naturalWidth)fallDraw(c,Object.assign(e,{spr:'missile'}),t);
   else{c.save();c.translate(e.x,e.y);c.rotate(Math.PI/2);rrect(c,-22,-7,44,14,6,'#e8e8f0',3);poly(c,[[22,-7],[34,0],[22,7]],'#ff3b30',3);for(let i=0;i<3;i++)circ(c,-26-i*9,rnd(-3,3),6-i,i?'#ffd23f':'#ffffff',0);c.restore();}}
 }};
/* спрайты падающих предметов (ChatGPT) */
const FALLIMG={};['anvil','bomb','boulder','crate','icicle','kettle','meteor','missile'].forEach(k=>{const i=new Image();i.src='assets/fall/'+k+'.png';FALLIMG[k]=i;});
const FALLW={anvil:96,kettle:78,boulder:84,bomb:74,icicle:56,meteor:78,missile:40,crate:80};
function fallPick(){const a=G.A||{},sh=a.shape||'';if(/moon|lava|volcano/.test(sh))return 'meteor';if(/ice|valley/.test(sh))return Math.random()<0.7?'icicle':'boulder';if(/jungle|canyon|mesa/.test(sh)&&Math.random()<0.5)return 'boulder';return pickR(['anvil','anvil','kettle','bomb','boulder']);}
function fallDraw(c,e,t){const k=e.spr||'anvil',im=FALLIMG[k];const w=FALLW[k]||80;
 const gy=groundY(e.x,e.y-40);if(gy!=null){const d=Math.max(0,gy-e.y),sc=Math.max(0.25,1-d/900);c.save();c.globalAlpha=0.45*sc;c.fillStyle='#000';c.beginPath();c.ellipse(e.x,gy-2,w*0.55*sc,8*sc,0,0,7);c.fill();c.restore();}
 c.save();c.translate(e.x,e.y);
 if(k==='meteor'||k==='missile'){for(let i=0;i<5;i++){const yy=-w*0.9-i*18-Math.random()*8;c.globalAlpha=0.55-i*0.1;circ(c,(Math.random()-0.5)*10,yy,(k==='meteor'?16:9)-i*2,i<2?'#fff3a0':'#ff8a2b',0);}c.globalAlpha=1;}
 if(k==='icicle'&&Math.floor(t*12)%3===0){c.globalAlpha=.8;circ(c,(Math.random()-0.5)*w*0.6,-w*0.6-Math.random()*20,3,'#e6fbff',0);c.globalAlpha=1;}
 const rot=(k==='boulder'||k==='bomb'||k==='kettle')?(e.age||0)*(k==='boulder'?5:3)*(e.dir||1):(k==='anvil'?Math.sin((e.age||0)*9)*0.12:0);c.rotate(rot);
 if(im&&im.complete&&im.naturalWidth){const h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-w/2,-h/2,w,h);}
 else{poly(c,[[-40,-10],[40,-10],[48,-24],[-30,-24]],'#4a4f5c',4);rrect(c,-18,-10,36,22,3,'#3a3f4d',4);rrect(c,-34,12,68,12,3,'#2c2f3c',4);}
 c.restore();}
/* бонусы с неба: ремонт, сюрприз-ловушка, ракетный удар */
Object.assign(WEAPONS,{repair:{name:'РЕМОНТ!',icon:'🔧',time:0},trap:{name:'СЮРПРИЗ…',icon:'🎁',time:0},strike:{name:'РАКЕТНЫЙ УДАР!',icon:'🎯',time:0}});
['repair','trap','strike'].forEach(k=>{if(!WKEYS.includes(k))WKEYS.push(k);});
{const _gw=giveWeapon;giveWeapon=function(car,type){const foe=w2foe(car);
 if(type==='repair'){car.dmg=Math.max(0,car.dmg-0.6);car.dents=car.dents.slice(-2);car.cuts=car.cuts.slice(-3);car.burn=0;car.dVer=(car.dVer||0)+1;burst(car.x,car.y-40,24,'#7ee35a',300,6,0.6);G.texts.push({x:car.x,y:car.y-110,s:'РЕМОНТ!',col:'#7ee35a',life:1.3});SFX.charge();return;}
 if(type==='trap'){w2E().push({k:'anvil',spr:fallPick(),dir:Math.random()<0.5?-1:1,age:0,x:car.x,tg:car.idx,warn:1.5,o:1-car.idx});G.texts.push({x:car.x,y:car.y-110,s:'ОЙ! БЕГИ!',col:'#ff6a5a',life:1.4});SFX.click2();return;}
 if(type==='strike'){for(let i=0;i<3;i++)w2E().push({k:'strike',x:foe.x+(i-1)*60,tg:foe.idx,warn:1.4+i*0.45,o:car.idx});G.texts.push({x:foe.x,y:foe.y-110,s:'РАКЕТЫ НАВОДЯТСЯ!',col:'#ff6a5a',life:1.6});SFX.beepX&&SFX.beepX();return;}
 return _gw(car,type);};}

;/* ==== modes ==== */
/* FALL HEAD — режимы игры: Классика, Выживание, Турнир, Испытания, На время, Царь горы, Футбол */
(function(){
const MI={};['ball','goal_blue','goal_red','flag','podium','cup','skull','hourglass'].forEach(k=>{const i=new Image();i.src='assets/modes/'+k+'.png';MI[k]=i;});
const ok=im=>im&&im.complete&&im.naturalWidth;
const GD=190,GH=250,GYF=820,BR=44;
SEL.gm='classic';SEL.chal=SEL.chal||'lowg';
if(!SAVE.modes)SAVE.modes={};const MS=SAVE.modes;MS.best=MS.best||{};

/* ---------- карты для режимов ---------- */
ARENAS.soccer={name:'Стадион',desc:'Футбольное поле с воротами',shape:'soccer',w:1900,g:1500,deco:'img',bg:'soccer',sky:['#070b24','#1b2a5a'],ground:'#3c9a3d',ground2:'#2d7a31',top:'#f4fff0',stand:'#16204a',tint:'rgba(60,120,255,.12)',beam:'rgba(220,240,255,',spawn:[620,1280]};
ARENAS.koth={name:'Вершина',desc:'Холм в центре — держи флаг',shape:'koth',w:1800,g:1500,deco:'img',bg:'koth',sky:["#682b8d","#7a3a9a"],ground:'#8e6a64',ground2:'#634750',top:'#ffd23f',stand:'#2a1a40',tint:'rgba(255,170,80,.12)',beam:'rgba(255,220,170,',spawn:[420,1380]};
const _mp=midProfile;midProfile=function(shape,A){if(shape==='koth'){const WW=A.w||1800,c=WW/2,p=[];for(let x=330;x<WW-320;x+=15){const d=Math.abs(x-c);let h=0;if(d<150)h=105;else if(d<330){const u=(d-150)/180;h=105*(0.5+0.5*Math.cos(Math.PI*u));}p.push([x,GYF-h]);}return p;}if(shape==='soccer')return [];return _mp(shape,A);};
function mkSegs(poly,solid){const out=[];for(let i=0;i<poly.length;i++){const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%poly.length];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.01)continue;out.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid});}return out;}
const _ba=buildArena;buildArena=function(A){const r=_ba(A);if(A.shape!=='soccer')return r;
 const L=40,RX=A.w-40,GY=GYF,F=60,pts=[[L,-3200]].concat(arcPts(L+F,GY-F,F,Math.PI,Math.PI/2,6),arcPts(RX-F,GY-F,F,Math.PI/2,0,6),[[RX,-3200]]);
 const segs=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.01)continue;segs.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by)});}
 // перекладины ворот — твёрдые, на них можно заехать
 [[L,L+GD+14],[RX-GD-14,RX]].forEach(([a,b])=>segs.push(...mkSegs([[a,GY-GH-16],[b,GY-GH-16],[b,GY-GH],[a,GY-GH]],true)));
 const path=new Path2D();path.moveTo(-4000,-3200);pts.forEach(p=>path.lineTo(p[0],p[1]));path.lineTo(5600,-3200);path.lineTo(5600,5000);path.lineTo(-4000,5000);path.closePath();
 const edge=new Path2D();edge.moveTo(pts[1][0],pts[1][1]-650);for(let i=1;i<pts.length-1;i++)edge.lineTo(pts[i][0],pts[i][1]);edge.lineTo(RX,GY-650);
 return Object.assign(r,{pts,segs,path,edge});};

/* ---------- описание режимов ---------- */
const MODES=[
 {k:'crown',n:'КОРОНА',ic:'assets/modes/crown.png',col:'#ffc21f',tag:'Бот · По сети',d:'На поле одна корона. Держи её 20 секунд! Врежешься в короля — корона твоя, попадёшь по голове — он взорвётся.',f:['1–2 минуты','Без остановок','Любая карта'],vs:['bot','net']},
 {k:'stars',n:'ЗВЕЗДОПАД',ic:'assets/modes/shoot.png',col:'#ff9d2b',tag:'Бот · По сети',d:'Собери больше звёзд за 75 секунд. Удар по голове выбивает из соперника три звезды — подбирай! В конце падают золотые, по 3 очка.',f:['75 секунд','Золотая звезда ×3','Без остановок'],vs:['bot','net']},
 {k:'bomb',n:'ГОРЯЧАЯ БОМБА',ic:'assets/modes/bomb.png',col:'#e2562a',tag:'Бот · По сети',d:'На одной из машин тикает бомба. Коснись соперника — и бомба у него! У кого взорвалась, тот проиграл раунд.',f:['До 4 побед','Без оружия','Фитиль всё короче'],vs:['bot','net']},
 {k:'arms',n:'ГОНКА ВООРУЖЕНИЙ',ic:'assets/modes/arms.png',col:'#5f8f3a',tag:'Бот · По сети',d:'У обоих одинаковое оружие. Попал по голове — получил следующее. Последний удар нужно сделать без оружия!',f:['5 ступеней','Оружие каждый матч другое','Честно: всё поровну'],vs:['bot','net']},
 {k:'classic',n:'КЛАССИКА',car:'o_hotrod',ic:'',col:'#ffb21f',tag:'Бот · По сети',d:'Бей соперника по голове. Кто первым возьмёт 3 короны — тот и победил.',f:['3 короны','Все карты','Оружие с неба'],vs:['bot','net']},
 {k:'ball',n:'ФУТБОЛ',ic:'assets/modes/ball.png',col:'#3fcf5a',tag:'Бот · По сети',d:'Машины без оружия, огромный мяч и ворота. Забей 5 голов! Бонусы висят в воздухе — прыгай за ними.',f:['Кнопка ПРЫЖОК','Суперсилы','Сальто-удар','Удар крышей','Стреляй по мячу'],vs:['bot','net']},
 {k:'koth',n:'ЦАРЬ ГОРЫ',ic:'assets/modes/flag.png',col:'#ff5a4a',tag:'Бот · По сети',d:'Займи вершину холма и держи флаг. Каждая секунда — очко. Набери 15 — и ты царь горы!',f:['+1 очко каждую секунду','Удар по голове +3','Сталкивай с холма'],vs:['bot','net']},
 {k:'time',n:'НА ВРЕМЯ',ic:'assets/modes/hourglass.png',col:'#4fc3ff',tag:'Бот · По сети',d:'90 секунд безумия. Каждый удар по голове — очко, а удар в полёте — сразу два!',f:['Быстрый респаун','Удар в полёте ×2','Больше оружия'],vs:['bot','net']},
 {k:'chal',n:'ИСПЫТАНИЯ',ic:'assets/ui/p_shock.png',col:'#b46bff',tag:'Бот · По сети',d:'Особые правила, которые меняют всю игру. Выбери испытание ниже.',f:['6 испытаний','Награда ×1.5'],vs:['bot','net'],chal:true},
 {k:'survival',n:'ВЫЖИВАНИЕ',ic:'assets/modes/skull.png',col:'#ff7a2b',tag:'Только соло',d:'Боты идут волнами и становятся всё злее. У тебя 3 жизни — сколько волн продержишься?',f:['3 жизни','Боты сильнее с каждой волной','Рекорд волн'],vs:['solo']},
 {k:'tour',n:'ТУРНИР',ic:'assets/modes/cup.png',col:'#ffd23f',tag:'Только соло',d:'8 соперников подряд, в финале — БОСС. В финале — огромный БОСС с бронёй.',f:['8 боёв подряд','Бои до 2 побед','Кубок и 30 💎'],vs:['solo']}
];
const CHALS=[
 {k:'lowg',n:'🌙 Низкая гравитация',d:'Машины летают как на Луне'},
 {k:'nonitro',n:'🚫 Без нитро',d:'Только мотор и мастерство'},
 {k:'mega',n:'🔥 Бесконечное нитро',d:'Нитро не кончается'},
 {k:'sky',n:'⚒ Дождь наковален',d:'С неба падает каждые 3 сек'},
 {k:'arms',n:'💥 Оружейный хаос',d:'Бонусы сыплются без остановки'},
 {k:'mix',n:'🎲 Микс',d:'Два случайных испытания'}];
const MNAME={};MODES.forEach(m=>MNAME[m.k]=m.n);FH_MODES={MODES,MNAME,CHALS};
const TOUR=[{n:'НОВИЧОК',car:'o_starter',d:0},{n:'ШУСТРИК',car:'g_rally',d:0},{n:'ЖЕЛЕЗЯКА',car:'c_armored',d:1},{n:'ПОДЖИГАТЕЛЬ',car:'o_dragon',d:1},{n:'ЛЕДЫШКА',car:'o_ice',d:1},{n:'КИБОРГ',car:'o_robot',d:2},{n:'ТАРАН',car:'o_dozer',d:2},{n:'БОСС',car:'g_truck',d:2,boss:true}];
const BUFFS=[{k:'helmet',n:'🪖 Шлем',w:'ШЛЕМ',c:'#9ab4ff'},{k:'nitro',n:'⚡ Турбо-нитро',w:'ТУРБО',c:'#59d7ff'},{k:'weapon',n:'🔫 Оружие на старте',w:'ПУШКА',c:'#ff8a2b'},{k:'coins',n:'🪙 Монеты ×2',w:'×2 🪙',c:'#ffd23f'},{k:'shield',n:'🛡 Щит на старте',w:'ЩИТ',c:'#7ee35a'},{k:'none',n:'😬 Пусто',w:'ПУСТО',c:'#8a8a9a'}];
const tourCar=o=>CARS[o.car]?o.car:pickR(CAR_ORDER);

/* ---------- запуск матча ---------- */
const _sm=startMatch;startMatch=function(demo){if(demo)return _sm(demo);const gm=SEL.gm||'classic';let bak=null;
 if(gm==='ball'||gm==='koth'){bak=SEL.arena;SEL.arena=gm==='ball'?'soccer':'koth';}
 else if(gm==='survival'||gm==='tour'){bak=SEL.arena;SEL.arena='random';}
 try{_sm(demo);}finally{if(bak!==null){SEL.arena=bak;saveSel();}}};
function initMode(){const gm=SEL.gm||'classic';G.gm=gm;
 if(gm==='ball'){G.winScore=5;G.noSD=true;G.mtime=180;}
 else if(gm==='koth'){G.winScore=1e9;G.noSD=true;G.mtime=150;G.kp=[0,0];G.kf=[0,0];G.kT=15;}
 else if(gm==='time'){G.winScore=1e9;G.noSD=true;G.mtime=90;}
 else if(gm==='survival'){G.winScore=1e9;G.mtime=1e9;G.wave=1;G.lives=3;G.waveNew=true;}
 else if(gm==='tour'){G.winScore=2;const st=MS.tour||{stage:0};const o=TOUR[Math.min(7,st.stage)];G.stage=st.stage;G.buff=st.buff||'none';G.diff=o.d;G.carTypes[1]=tourCar(o);G.loadout[1]=botLoadout(o.d);if(o.boss)G.loadout[1].up.armor=2;G.oppName=o.n;}
 else if(gm==='chal'){let ch=SEL.chal||'lowg';let list=[ch];if(ch==='mix'){const p=['lowg','nonitro','mega','sky','arms'].sort(()=>Math.random()-0.5);list=[p[0],p[1]].filter((x,i,a)=>!(x==='mega'&&a.includes('nonitro'))&&!(x==='nonitro'&&a.includes('mega')));}
  G.chals=list;if(list.includes('lowg'))G.gmul=0.5;}
 if((gm==='survival'||gm==='tour')&&!G.names){const me=(typeof myName==='function'?myName():'ИГРОК');G.names=[me,gm==='tour'?G.oppName:'ВОЛНА 1'];}}
const _nr=newRound;newRound=function(){
 if(G&&!G.demo&&!G.gm)initMode();
 if(G&&G.gm==='survival'&&G.waveNew){G.waveNew=false;const w=G.wave;G.diff=w<=2?0:w<=5?1:2;G.carTypes[1]=pickR(CAR_ORDER);G.loadout[1]=botLoadout(G.diff);if(w>=6)G.loadout[1].up.armor=1;if(w>=9)G.loadout[1].up.armor=2;if(G.names)G.names[1]='ВОЛНА '+w;}
 _nr();
 if(!G||G.demo)return;
 if(G.gm==='ball'){const WW=G.A.w;G.ball={x:WW/2,y:GYF-BR-1,vx:0,vy:0,a:0,w:0,r:BR,trail:[]};G.kick=[0,0];}
 if(G.gm==='tour'&&G.cars[0]){const c=G.cars[0],b=G.buff;if(b==='helmet')c.armor=(c.armor||0)+1;if(b==='nitro'){c.nitroU=2.2;c.nitro=1;}if(b==='weapon')giveWeapon(c,pickR(['cannon','saw']));if(b==='shield')giveWeapon(c,'shield');}
 if(G.gm==='survival'&&G.cars[1]){if(G.wave>=8)G.cars[1].nitroU=1.6;if(G.wave>=6)G.cars[1].armor=Math.max(G.cars[1].armor||0,G.wave>=9?2:1);}
 if(G.gm==='tour'&&G.cars[1]&&TOUR[Math.min(7,G.stage)].boss)G.cars[1].armor=2;};

/* ---------- удары и очки ---------- */
MODEhit=function(car){if(!G||G.gm!=='ball')return false;if(!(car.bam>0)){car.bam=0.6;const hc=car.circles.find(q=>q.t==='head');if(hc){const [hx,hy]=defToWorld(car,car.d.head[0],car.d.head[1]);G.texts.push({x:hx,y:hy-50,s:'БАМ!',col:'#fff',life:0.6});}}return true;};
const _ko=ko;ko=function(dead){const pre=G.score.slice();_ko(dead);if(G.demo)return;const gm=G.gm;
 if(dead.length!==1){if(gm==='survival'){G.lives--;G.banner={t:'НИЧЬЯ!',s:'−1 жизнь',col:'#fff'};}return;}
 const wi=1-dead[0].idx;
 if(gm==='time'){const hc=G.cars[wi];if(hc&&hc.grounded===0){G.score[wi]++;G.banner={t:pname(wi)+' +2',s:'УДАР В ПОЛЁТЕ!',col:PCOL[wi]};}}
 else if(gm==='koth'){G.score=pre;G.kp[wi]+=3;G.banner={t:pname(wi),s:'+3 СЕКУНДЫ НА ХОЛМЕ',col:PCOL[wi]};}
 else if(gm==='survival'){G.score=pre;if(wi===0){G.wave++;G.waveNew=true;const c=2+G.wave;earn(c);G.banner={t:'ВОЛНА '+(G.wave-1)+' ✔',s:'+'+c+' 🪙  дальше злее!',col:'#7ee35a'};try{uiSnd&&uiSnd('ui_wave',0.5);}catch(e){}}
  else{G.lives--;G.banner={t:'−1 ЖИЗНЬ',s:G.lives>0?'осталось: '+'❤'.repeat(G.lives):'ЖИЗНИ КОНЧИЛИСЬ',col:'#ff4b4b'};}}};
function goal(i){if(G.state!=='play'||G.pred)return;G.state='ko';G.koT=0;G.timeScale=0.4;G.shake=16;G.score[i]++;
 const b=G.ball,cx=i===1?40+GD/2:G.A.w-40-GD/2;burst(cx,GYF-120,40,'#ffffff',620,7,1);burst(cx,GYF-120,30,PCOL[i],560,8,1);burst(cx,GYF-160,26,'#ffd23f',500,6,1);
 G.banner={t:'ГОЛ!',s:pname(i)+' забивает! '+G.score[0]+':'+G.score[1],col:PCOL[i]};G.cheer=1;G.cheerSide=i;for(let k=0;k<90;k++)G.parts.push({x:rnd(cam.x-900,cam.x+900),y:rnd(-200,250),vx:rnd(-60,60),vy:rnd(60,220),life:3,max:3,col:pickR(['#ffd23f','#ffffff',PCOL[i],PCOL[i]]),size:rnd(5,9),grav:80});SFX.goal(i);}
SFX.goal=function(i){try{audio();const me=NET&&NET.on&&NET.role==='guest'?1:0;const local=G&&G.mode==='pvp'&&!G.net;const good=local||i===me;
 uiSnd(good?'ui_goal':'ui_miss',0.6);sPlay(good?'crowd_cheer':'crowd_groan',0.75);if(!good)setTimeout(()=>sPlay('crowd_cheer',0.25),300);if(good){noise(1.4,0.09,1400);[0,0.12,0.24].forEach(d=>tone(2600,0.09,'sine',0.05,2900,d));}else tone(300,0.5,'sawtooth',0.05,140);}catch(e){}};
SFX.ooh=function(){try{sPlay('crowd_ooh',0.6);}catch(e){}};
SFX.kick=function(v){try{sPlay('punch_'+(Math.random()<0.5?0:1),0.25+0.45*v,0.9+Math.random()*0.25);}catch(e){}};
SFX.bounce=function(v){try{sPlay('punch_1',0.05+0.3*v,1.35-0.25*v);}catch(e){}};
SFX.tick=function(hi){try{if(!(uiSnd&&uiSnd('ui_tick',hi?0.6:0.4)))tone(hi?1400:1000,0.05,'square',0.05);}catch(e){}};
SFX.whistle=function(){try{tone(2700,0.35,'sine',0.07,2500);tone(2720,0.35,'square',0.015,2520);}catch(e){}};

/* ---------- физика мяча, холм, испытания ---------- */
/* МЯЧ. Полый шар: тяжесть чуть мягче машинной (мяч «висит»), лёгкое сопротивление воздуха, подкрутка, отскок тем слабее, чем сильнее удар,
 трение в точке касания связывает скорость и вращение — мяч катится без проскальзывания. Всё состояние — числа в G.ball, без случайностей: гость считает то же самое */
const BP={g:0.8,drag:0.00021,mag:0.0036,mu:0.5,roll:46,rollK:0.16,I:0.6,soft:2100};
/* удар и трение о поверхность с нормалью n; (sx,sy) — скорость поверхности. Возвращает силу удара по нормали */
function ballContact(b,nx,ny,sx,sy,e,mu){const rx=b.vx-sx,ry=b.vy-sy,vn=rx*nx+ry*ny;if(vn>=0)return 0;const jn=-(1+e)*vn;b.vx+=nx*jn;b.vy+=ny*jn;
 const tx=-ny,ty=nx,u=rx*tx+ry*ty-b.w*b.r,m=mu*jn,j=clamp(-u*BP.I/(1+BP.I),-m,m);b.vx+=tx*j;b.vy+=ty*j;b.w-=j/(BP.I*b.r);return -vn;}
function ballSq(b,nx,ny,v){const k=Math.min(0.24,(v-260)/6500);if(k>(b.sq||0)){b.sq=k;b.sa=Math.atan2(ny,nx);}}
/* мяч не уходит за стены и пол и не продавливается сквозь крышу ворот (раньше это давало ложный гол); если машина его зажала — мягко отодвигаем машину */
function ballHold(b){const x0=40+b.r,x1=G.A.w-40-b.r,y1=GYF-b.r;let pin=false;
 if(b.x<x0){b.x=x0;pin=true;if(b.vx<0)b.vx*=-0.5;}else if(b.x>x1){b.x=x1;pin=true;if(b.vx>0)b.vx*=-0.5;}if(b.y>y1){b.y=y1;pin=true;if(b.vy>0)b.vy=0;}
 const S=b.bs||(b.bs=[0,0]),Q=G.arena.segs.__bars||G.arena.segs;for(let i=0;i<2;i++){let a=1e9,z=-1e9,t=1e9,u=-1e9;for(let j=0;j<Q.length;j++){const s=Q[j];if(s.bar!==i)continue;if(s.minx<a)a=s.minx;if(s.maxx>z)z=s.maxx;if(s.miny<t)t=s.miny;if(s.maxy>u)u=s.maxy;}
  if(b.x<a||b.x>z){S[i]=0;continue;}if(!S[i])S[i]=b.y<(t+u)/2?-1:1; // с какой стороны перекладины был мяч
  if(S[i]<0&&b.y>t-b.r){b.y=t-b.r;pin=true;if(b.vy>0)b.vy=0;}else if(S[i]>0&&b.y<u+b.r){b.y=u+b.r;pin=true;if(b.vy<0)b.vy=0;}}
 if(!pin)return;
 for(const car of G.cars){if(car.dead||Math.abs(car.x-b.x)>300||Math.abs(car.y-b.y)>300)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);let bp=5,bx=0,by=0;
  for(const c of car.circles){const dx=b.x-(car.x+c.lx*cs-c.ly*sn),dy=b.y-(car.y+c.lx*sn+c.ly*cs),d=Math.hypot(dx,dy)||1e-3,p=b.r+c.r-d;if(p>bp){bp=p;bx=dx/d;by=dy/d;}}
  if(bp>5){const m=Math.min(5,(bp-5)*0.35);car.x-=bx*m;car.y-=by*m;const v=car.vx*bx+car.vy*by;if(v>0){car.vx-=bx*v*0.12;car.vy-=by*v*0.12;}}}}
function ballStep(dt){const b=G.ball;if(!b)return;const g=G.A.g*(G.gmul||1);
 if(G.state==='count'){b.vx=b.vy=b.w=0;return;}
 if(b.sq>0)b.sq=b.sq<0.004?0:b.sq*(1-13*dt);
 {const sp=Math.hypot(b.vx,b.vy),k=BP.drag*sp+(sp>BP.soft?(sp-BP.soft)*0.004:0),mx=-BP.mag*b.w*b.vy,my=BP.mag*b.w*b.vx; // воздух + подкрутка
  b.vx+=(mx-b.vx*k)*dt;b.vy+=(g*BP.g+my-b.vy*k)*dt;b.w*=1-0.25*dt;}
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;
 const WW=G.A.w,dir=b.x<WW/2?1:-1,play=G.state==='play';
 const NS=segsNear(b.x-b.r-4,b.x+b.r+4);for(let si=0;si<NS.length;si++){const s=NS[si];if(b.x<s.minx-b.r||b.x>s.maxx+b.r||b.y<s.miny-b.r||b.y>s.maxy+b.r)continue;
  const ex=s.bx-s.ax,ey=s.by-s.ay,t=clamp(((b.x-s.ax)*ex+(b.y-s.ay)*ey)/(ex*ex+ey*ey||1),0,1),qx=s.ax+ex*t,qy=s.ay+ey*t,dx=b.x-qx,dy=b.y-qy,d=Math.sqrt(dx*dx+dy*dy);if(d>=b.r)continue;
  const nx=d>1e-4?dx/d:s.nx,ny=d>1e-4?dy/d:s.ny,v0=-(b.vx*nx+b.vy*ny);
  if(v0>0){if(s.solid&&v0>450&&!(G.oohT>0)&&play){G.oohT=2;SFX.ooh();G.cheer=Math.max(G.cheer||0,0.45);G.texts.push({x:b.x,y:b.y-70,s:'ШТАНГА!',col:'#ffffff',life:1});}
   // от травы: низкие отскоки гаснут, высокие — живые; ниже 38 px/с мяч просто катится
   ballContact(b,nx,ny,0,0,v0<38?0:0.84-0.18*Math.min(1,v0/1900),BP.mu);if(v0>260)ballSq(b,nx,ny,v0);if(v0>150&&SFX.bounce)SFX.bounce(Math.min(1,v0/1700));}
  if(ny<-0.7&&v0<38){const v=Math.abs(b.vx),f=Math.min(1,(BP.roll+v*BP.rollK)*dt/(v||1));b.vx-=b.vx*f;b.w-=b.w*f;if(s.solid)b.vx+=dir*300*dt;} // катится и останавливается; крыша ворот чуть покатая — мяч сам скатывается в поле
  b.x=qx+nx*b.r;b.y=qy+ny*b.r;}
 let sq=0,snx=0; // касание машин: одна усреднённая точка и один толчок за шаг, а не рывок от каждого кружка кузова
 for(const car of G.cars){if(car.dead||Math.abs(car.x-b.x)>300||Math.abs(car.y-b.y)>300)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);let sw=0,ax=0,ay=0,px=0,py=0,pen=0;
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,dx=b.x-wx,dy=b.y-wy,R=b.r+c.r;if(Math.abs(dx)>=R||Math.abs(dy)>=R)continue;const d=Math.sqrt(dx*dx+dy*dy);if(d>=R||d<1e-3)continue;
   const p=R-d,q=p*p;sw+=q;ax+=dx/d*q;ay+=dy/d*q;px+=(wx+dx/d*c.r)*q;py+=(wy+dy/d*c.r)*q;if(p>pen)pen=p;}
  if(!sw)continue;let l=Math.sqrt(ax*ax+ay*ay),nx,ny;if(l<sw*0.05){nx=0;ny=-1;}else{nx=ax/l;ny=ay/l;}
  const rx=px/sw-car.x,ry=py/sw-car.y,vcx=car.vx-car.w*ry,vcy=car.vy+car.w*rx,vr=(b.vx-vcx)*nx+(b.vy-vcy)*ny,out=Math.min(7,pen*0.3);
  b.x+=nx*out;b.y+=ny*out;if(sq&&nx*snx<-0.2)b.vy-=2600*dt;sq++;snx=nx; // зажат между двумя машинами — выскальзывает вверх
  if(vr>=0)continue;let m=1,trick=null;const hitV=-vr,ux=sn,uy=-cs,roof=nx*ux+ny*uy;
  if(hitV>160){if(car.grounded===0&&Math.abs(car.w)>5.5){m=1.55;trick='САЛЬТО-УДАР!';}else if(roof>0.55&&car.vy<-150){m=1.35;trick='УДАР КРЫШЕЙ!';}else if(car.nOn){m=1.28;trick='ПУШЕЧНЫЙ УДАР!';}}
  const e=(hitV<70?0:0.16+0.26*Math.min(1,hitV/1100)),bx0=b.vx,by0=b.vy;ballContact(b,nx,ny,vcx,vcy,(1+e)*m-1,0.35);
  if(hitV>220&&car.grounded>0&&ny<0.2&&b.y>GYF-b.r-30)b.vy-=Math.min(330,hitV*0.3); // удар с земли чуть подбрасывает мяч — удобно вести и навешивать
  if(trick==='УДАР КРЫШЕЙ!')b.vy-=180;
  const im=(1+e)*m*hitV;car.vx+=(bx0-b.vx)*0.1*car.invM;car.vy+=(by0-b.vy)*0.1*car.invM*(car.grounded>0?0.3:1);
  if(hitV>260)ballSq(b,nx,ny,hitV);if(im>240)SFX.kick(Math.min(1,im/1700));
  const k=G.kick[car.idx]||0;if(trick&&k<=0&&im>500){G.kick[car.idx]=0.7;G.texts.push({x:b.x,y:b.y-70,s:trick,col:trick[0]==='С'?'#ffd23f':trick[0]==='У'?'#7ee35a':'#59d7ff',life:1.1});burst(b.x,b.y,16,'#fff3b0',420,6,0.45);G.shake=Math.max(G.shake,8);SFX.pick&&SFX.pick();}}
 ballHold(b);
 if(G.oohT>0)G.oohT-=dt;G.kick[0]=Math.max(0,(G.kick[0]||0)-dt);G.kick[1]=Math.max(0,(G.kick[1]||0)-dt);
 // выстрелы по мячу
 for(let i=G.proj.length-1;i>=0;i--){const p=G.proj[i];if(Math.hypot(p.x-b.x,p.y-b.y)<p.r+b.r){
  if(p.kind==='rocket'||p.kind==='bomb'){G.proj.splice(i,1);explode(p.x,p.y,p.owner,560);continue;}
  const k=p.kind==='bullet'?0.07:0.5;b.vx+=p.vx*k;b.vy+=p.vy*k-(p.kind==='bullet'?20:120);b.w+=clamp(((p.y-b.y)*p.vx-(p.x-b.x)*p.vy)*-1e-4,-3,3);burst(p.x,p.y,p.kind==='bullet'?3:12,'#ffe28a',260,4,0.3);if(p.kind!=='bullet'){SFX.kick(0.8);G.texts.push({x:b.x,y:b.y-70,s:'В ЯБЛОЧКО!',col:'#ff8a2b',life:0.9});}G.proj.splice(i,1);}}
 for(const e of (G.w2||[])){if(e.k==='pel'&&!e.hb&&Math.hypot(e.x-b.x,e.y-b.y)<b.r+8){e.hb=1;b.vx+=(e.vx||0)*0.1;b.vy+=(e.vy||0)*0.1-30;}
  if(e.k==='beam'&&!e.hb){e.hb=1;const [qx,qy]=closest(b.x,b.y,{ax:e.x0,ay:e.y0,bx:e.x1,by:e.y1});if(Math.hypot(b.x-qx,b.y-qy)<b.r){const L=Math.hypot(e.x1-e.x0,e.y1-e.y0)||1;b.vx+=(e.x1-e.x0)/L*1300;b.vy+=(e.y1-e.y0)/L*1300-300;SFX.kick(1);}}}
 if(b.y>1400||b.x<-200||b.x>WW+200){b.x=WW/2;b.y=400;b.vx=b.vy=b.w=0;}
  const gl=b.x<WW/2,L0=gSize(gl?0:1),R0=L0,inL=gl&&b.y>GYF-L0.h+b.r*0.3&&b.x<40+L0.d-b.r*0.6,inR=!gl&&b.y>GYF-R0.h+b.r*0.3&&b.x>WW-40-R0.d+b.r*0.6;
 if(play){if(inL)goal(1);else if(inR)goal(0);}else if(inL||inR){b.vx*=1-7*dt;if(b.vy<0)b.vy*=1-7*dt;b.w*=1-4*dt;}} // после гола мяч гасит сетка
const GS0={d:GD,h:GH},gSize=i=>FH_goalSize?FH_goalSize(i):GS0;
function closest(px,py,s){const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy||1;let t=((px-s.ax)*dx+(py-s.ay)*dy)/l2;t=Math.max(0,Math.min(1,t));return [s.ax+dx*t,s.ay+dy*t];}
const _ex=explode;explode=function(x,y,owner,power){_ex(x,y,owner,power);const b=G&&G.ball;if(!b)return;const d=Math.hypot(b.x-x,b.y-y)||1;if(d<240){const k=(1-d/240)*power*1.5;b.vx+=(b.x-x)/d*k;b.vy+=(b.y-y)/d*k-k*0.5;}};
const _fl=fireLaser;fireLaser=function(car){_fl(car);const b=G&&G.ball;if(!b)return;const [sx,sy]=laserOrigin(car);const dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f;const t=(b.x-sx)*dx+(b.y-sy)*dy;if(t>0&&t<1100&&Math.hypot(b.x-(sx+dx*t),b.y-(sy+dy*t))<b.r+6){b.vx+=dx*1200;b.vy+=dy*1200-350;SFX.kick(1);G.texts.push({x:b.x,y:b.y-70,s:'ЛАЗЕРОМ!',col:'#ff4b4b',life:0.9});}};
function kothStep(dt){if(G.state!=='play'||G.pred)return;const c=G.A.w/2;const inZ=G.cars.map(car=>!car.dead&&Math.abs(car.x-c)<185&&car.y<GYF-55);
 G.kOwner=inZ[0]&&!inZ[1]?0:inZ[1]&&!inZ[0]?1:inZ[0]&&inZ[1]?2:-1;G.kf=G.kf||[0,0];
 if(G.kOwner===0||G.kOwner===1){const i=G.kOwner;G.kf[i]+=dt;G.kf[1-i]=0;G.lastAct=G.time;if(G.kf[i]>=1){G.kf[i]-=1;G.kp[i]++;const car=G.cars[i];G.texts.push({x:car.x,y:car.y-110,s:'+1',col:PCOL[i],life:0.8});SFX.tick&&SFX.tick(G.kp[i]>=G.kT-3);}}
 else{G.kf[0]=Math.max(0,G.kf[0]-dt*2);G.kf[1]=Math.max(0,G.kf[1]-dt*2);}
 G.score=[G.kp[0],G.kp[1]];if(G.ot&&G.kp[0]!==G.kp[1]){matchEnd();return;} // овертайм: кто первый взял секунду — тот и победил
 for(let i=0;i<2;i++)if(G.kp[i]>=G.kT){G.score[i]=Math.max(G.score[i],G.score[1-i]+1);matchEnd();return;}}
function botBall(){const b=G.ball;if(!b||G.state!=='play')return;for(const me of G.cars){if(!me.bot||me.dead||me.grounded===0)continue;const dir=me.idx===1?-1:1,dx=b.x-me.x,rel=-dx*dir,toward=Math.sign(me.vx)===Math.sign(dx)&&Math.abs(me.vx)>250;
  if(rel>=-30&&Math.abs(dx)<240&&toward&&b.y>GYF-140)me.wantJump=true; // не на той стороне — перепрыгиваем мяч
  else if(Math.abs(dx)<170&&b.y<me.y-80&&b.y>me.y-240&&Math.random()<[0.04,0.08,0.15][G.diff])me.wantJump=true;}} // мяч сверху — прыгаем и бьём
function jumpStep(dt){for(const car of G.cars){if(car.dead)continue;const want=car.bot?car.wantJump:car.jw;
  if(want&&(car.grounded>0||car.touch>0&&car.y>GYF-130)&&!(car.jCd>0)&&G.state==='play'){const ux=Math.sin(car.a),uy=-Math.cos(car.a),up=uy<-0.3?1:0.5;car.vx+=ux*110*up;car.vy=Math.max(-560,Math.min(car.vy,0)*.4+(uy*440*up-70));/* прыжок маленький: закрыть ворота и ударить по мячу, но не улететь */car.jCd=0.55;car.jumped=0.5;const [bx,by]=defToWorld(car,0,30);burst(bx,by,12,'#d9f5c9',280,5,0.4);SFX.boing&&SFX.boing();}
  if(car.jCd>0)car.jCd-=dt;if(car.jumped>0)car.jumped-=dt;car.wantJump=false;if(car.bam>0)car.bam-=dt;}}
jumpInput=function(p){if(!G||G.gm!=='ball')return false;let a=pressed(p+'J');if(p===0){a=a||keys.KeyW||((G.mode==='bot'||G.net)&&keys.ArrowUp);}else a=a||keys.ArrowUp;return !!a;};
/* кнопка ПРЫЖОК в футболе (для каждого игрока) */
const _bts=buttons;buttons=function(){const a=_bts();if(editMode||!G||G.demo||G.gm!=='ball'||!G.cars)return a;const key=(G.mode==='bot'||G.net)?'bot':'pvp',ME=netMe(),L=SAVE.layout[key],R0=clamp(Math.min(CW,CH)*0.08,36,70)*L.s;
 for(const pl of (key==='bot'?[0]:[0,1])){const fb=L.b.find(b=>b.id===pl+'A');if(!fb)continue;const fx=clamp(fb.fx,0,1)*CW,fy=clamp(fb.fy,0,1)*CH;let jx=fx,jy=fy;if(a.some(o=>Math.hypot(o.x-jx,o.y-jy)<R0*1.7))jy=fy+(fy>CH*0.5?-1:1)*R0*1.9;a.push({id:pl+'J',x:jx,y:jy,r:R0*0.95,jump:true,p:(pl+ME)%2});}return a;};
const _db=drawBtn3D;drawBtn3D=function(c,b,on,edit){if(!b.jump)return _db(c,b,on,edit);const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.save();c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#123a1a';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,'#b6ff8a'],[1,'#2f9e3a']]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(b.x,top-s*0.62);c.lineTo(b.x+s*0.42,top-s*0.08);c.lineTo(b.x+s*0.16,top-s*0.08);c.lineTo(b.x+s*0.16,top+s*0.3);c.lineTo(b.x-s*0.16,top+s*0.3);c.lineTo(b.x-s*0.16,top-s*0.08);c.lineTo(b.x-s*0.42,top-s*0.08);c.closePath();c.fill();c.stroke();
 c.font='900 '+Math.round(s*0.3)+'px FHInter,system-ui,sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeText('ПРЫЖОК',b.x,top+s*0.68);c.fillText('ПРЫЖОК',b.x,top+s*0.68);c.restore();};
MODEstep=function(dt){if(!G||G.demo||!G.gm)return;const gm=G.gm;
 if(gm==='ball'){botBall();jumpStep(dt);ballStep(dt);}
 if(gm==='koth')kothStep(dt);
 if(gm==='chal'){const L=G.chals||[];
  if(L.includes('nonitro'))G.cars.forEach(c=>{c.nitro=0;});
  if(L.includes('mega'))G.cars.forEach(c=>{c.nitro=1;});
  if(L.includes('sky')&&G.skyT>3.5)G.skyT=2.5+Math.random()*1.5;
  if(L.includes('arms')&&G.state==='play'){G.crateT=Math.min(G.crateT,2.5);if(G.crates.length<3&&Math.random()<dt*0.6)spawnPickup();}}
 if(gm==='time'&&G.state==='play'){G.crateT=Math.min(G.crateT,5);}};
/* бот в футболе и на холме */
const _bt=botThink;botThink=function(me,foe){if(!G||G.demo)return _bt(me,foe);
 if(G.gm==='ball'&&G.ball){const b=G.ball,dir=me.idx===1?-1:1,rel=(me.x-b.x)*dir;let tx;
  const own=me.idx===1?G.A.w-40-GD:40+GD;
  if(rel<-30)tx=b.x+dir*80;else tx=b.x-dir*170;
  if(Math.abs(b.x-own)<420&&rel>0)tx=b.x-dir*60;
  return _bt(me,{x:tx,y:me.y,dead:false});}
 if(G.gm==='koth'){const c=G.A.w/2;let tx=c+(me.idx?40:-40);if(Math.abs(me.x-c)<150&&!foe.dead&&Math.abs(foe.x-me.x)<320)tx=foe.x;return _bt(me,{x:tx,y:me.y,dead:false});}
 return _bt(me,foe);};
const _uc=updateCam;updateCam=function(dt,snap){if(G&&G.ball&&G.cars&&G.cars.length){const cs=G.cars;G.cars=cs.map(c=>c.out>0?{x:G.ball.x,y:G.ball.y,vx:0,vy:0,dead:true,circles:c.circles}:c).concat([{x:G.ball.x,y:Math.max(G.ball.y,150)},{x:160,y:GYF-40},{x:G.A.w-160,y:GYF-40}]);try{_uc(dt,snap);}finally{G.cars=cs;}}else _uc(dt,snap);};
/* быстрые раунды в режиме «на время» и конец выживания */
const _up=update;update=function(rdt){if(G&&!G.demo&&G.gm==='ball'&&G.cars){G.cars.forEach(c=>{if(!c.bot&&!(G.net&&(c.idx===1||G.net.srv)))c.jw=jumpInput(c.idx);});G.cheer=Math.max(0,(G.cheer||0)-rdt*0.35);}
 if(G&&!G.demo&&G.state==='ko'){if(G.gm==='time')G.koT+=rdt*0.9;if(G.gm==='survival'&&G.lives<=0&&G.koT>2.4){matchEnd();return;}}_up(rdt);};

/* ---------- отрисовка ---------- */
/* готовые картинки мяча: сам мяч небольшого размера, неподвижный свет поверх (блик не крутится вместе с мячом) и мягкая тень */
const BI={};function ballImg(){const mk=(w,h,f)=>{const e=document.createElement('canvas');e.width=w;e.height=h;f(e.getContext('2d'));return e;};
 if(!BI.sh||!BI.sh.width)BI.sh=mk(128,32,x=>{x.scale(1,0.25);const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(0.45,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);});
 if(!BI.li||!BI.li.width)BI.li=mk(176,176,x=>{x.beginPath();x.arc(88,88,86,0,7);x.clip();let g=x.createRadialGradient(62,52,20,88,88,96);g.addColorStop(0,'rgba(20,10,50,0)');g.addColorStop(0.6,'rgba(20,10,50,.05)');g.addColorStop(1,'rgba(20,10,50,.5)');x.fillStyle=g;x.fillRect(0,0,176,176);g=x.createRadialGradient(58,46,0,58,46,40);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,176,176);});
 BI.b=ok(MI.ball)?MI.ball:null;return BI;}
FH_warmBall=()=>{if(!BI.sh)ballImg();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)for(const k of ['sh','li'])if(BI[k]){BI[k].width=0;BI[k]=null;}}); // iPhone мог стереть холсты в фоне
MODEdraw=function(c,t){if(!G||!G.gm)return;
 if(G.gm==='ball'){const WW=G.A.w,b=G.ball;
  const drawGoal=(right)=>{const im=right?MI.goal_red:MI.goal_blue;if(!ok(im))return;const gs=FH_goalSize?FH_goalSize(right?1:0):{d:GD,h:GH},h=gs.h+24,w=Math.max(h*im.naturalWidth/im.naturalHeight,gs.d+68);c.save();if(right){c.translate(WW,0);c.scale(-1,1);}c.drawImage(im,40+gs.d+28-w,GYF-h+6,w,h);c.restore();};
  if(b){const h=Math.max(0,GYF-b.r-b.y),k=Math.max(0.18,1-h/760),im=ballImg();c.save();c.globalAlpha=0.5*k*k+0.06;const sw=b.r*(1.25+h/900),sh=9+h/90;c.drawImage(im.sh,b.x-sw,GYF-1-sh,sw*2,sh*2);c.restore(); // мягкая тень: мяч выше — тень шире и бледнее
   const q=b.sq||0,sp=Math.hypot(b.vx,b.vy),st=q>0.02?0:Math.min(0.05,Math.max(0,sp-900)/22000);c.save();c.translate(b.x,b.y);
   if(q>0.004||st>0){const an=q>0.02?b.sa||0:Math.atan2(b.vy,b.vx),kx=1-q+st,ky=1+q*0.6-st*0.6;c.rotate(an);c.translate(-b.r*q,0);c.scale(kx,ky);c.rotate(-an);}
   c.save();c.rotate(b.a);if(im.b)c.drawImage(im.b,-b.r*1.06,-b.r*1.06,b.r*2.12,b.r*2.12);else circ(c,0,0,b.r,'#fff',4);c.restore();c.drawImage(im.li,-b.r,-b.r,b.r*2,b.r*2);c.restore();
   if(b.y<-120){const yy=Math.max(-3000,cam.y-450/cam.z+40/cam.z);c.save();c.globalAlpha=0.8;circ(c,b.x,yy,14/cam.z,'#ffd23f',3);c.restore();}}
  drawGoal(false);drawGoal(true);}
 if(G.gm==='koth'){const cx=G.A.w/2,y=GYF-105,o=G.kOwner,col=o===0||o===1?PCOL[o]:o===2?'#ffffff':'#ffd23f';
  c.save();c.globalAlpha=0.25+0.15*Math.sin(t*5);c.fillStyle=col;c.fillRect(cx-150,y-6,300,10);c.globalAlpha=0.12;const g=c.createLinearGradient(0,y-220,0,y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col);c.fillStyle=g;c.fillRect(cx-150,y-220,300,220);c.restore();
  if(ok(MI.flag)){const h=170,w=h*MI.flag.naturalWidth/MI.flag.naturalHeight;c.save();c.translate(cx,y+4);c.rotate(Math.sin(t*2)*0.03);c.drawImage(MI.flag,-w*0.25,-h,w,h);c.restore();}
  if((o===0||o===1)&&G.kf){const k=G.kf[o]||0;c.save();c.lineWidth=10;c.strokeStyle='rgba(13,14,24,.6)';c.beginPath();c.arc(cx,y-230,30,0,7);c.stroke();c.strokeStyle=col;c.beginPath();c.arc(cx,y-230,30,-Math.PI/2,-Math.PI/2+Math.PI*2*k);c.stroke();c.restore();txt(c,String(G.kp[o]),cx,y-229,26,'#fff','center',5);}
  if(o===2&&Math.floor(t*4)%2)txt(c,'СПОРНО!',cx,y-200,30,'#fff','center',6);}};
/* живые болельщики: трибуны на фоне подпрыгивают, вспышки камер */
const _dib=drawImgBg;drawImgBg=function(c,t,x0,y0,x1,y1){_dib(c,t,x0,y0,x1,y1);if(!G||G.A.shape!=='soccer')return;const im=bgImg('soccer');if(!im)return;
 const hh=1150,ww=im.width*hh/im.height,top=870-hh,ox=cam.x*(1-0.45)-ww/2,kx=ww/im.width,ky=hh/im.height,kA=Math.floor((x0-ox)/ww)-1,kB=Math.ceil((x1-ox)/ww)+1,ex=Math.min(1,G.cheer||0);
 c.imageSmoothingEnabled=false;
 for(let k=kA;k<=kB;k++){const x=ox+k*ww,fl=((k%2)+2)%2;if(x>x1+10||x+ww<x0-10)continue;c.save();c.translate(fl?x+ww:x,0);if(fl)c.scale(-1,1);
  try{FH_crowd&&FH_crowd(c,t,im,ww,hh,top,kx,ky);}catch(e){}c.restore();}c.imageSmoothingEnabled=true;};
const _ss=soundStep;soundStep=function(){_ss();try{if(G&&G.A&&G.A.shape==='soccer'&&!sMuted()&&G.state!=='end'&&!paused)sLoop('crowd','crowd_amb',0.11+0.18*Math.min(1,G.cheer||0),1+0.08*(G.cheer||0));}catch(e){}};
const hudBar=(c,x,y,w,k,col,lbl)=>{rrect(c,x,y,w,22,8,'#0d0e18',3);if(k>0)rrect(c,x+3,y+3,Math.max(10,(w-6)*Math.min(1,k)),16,6,col,0);txt(c,lbl,x+w/2,y+12,16,'#fff','center',4);};
MODEhud=function(c,p,R,x0,y){if(!G||!G.gm)return false;const gm=G.gm;
 if(gm==='ball'){for(let i=0;i<G.winScore;i++){const xx=R?x0-128-i*56:x0+128+i*56;c.save();c.globalAlpha=i<G.score[p]?1:0.25;if(ok(MI.ball))c.drawImage(MI.ball,xx-19,y+43,38,38);c.restore();}return true;}
 if(gm==='koth'){const w=300;hudBar(c,R?x0-110-w:x0+110,y+50,w,(G.kp[p]+((G.kf||[0,0])[p]||0))/G.kT,PCOL[p],G.kp[p]+' / '+G.kT+' сек');return true;}
 if(gm==='time'){txt(c,'ОЧКИ: '+G.score[p],R?x0-118:x0+118,y+62,26,'#ffd23f',R?'right':'left',5);return true;}
 if(gm==='survival'){if(p===0)txt(c,'❤'.repeat(Math.max(0,G.lives))+'♡'.repeat(Math.max(0,3-G.lives)),x0+118,y+62,30,'#ff5a6a','left',5);else txt(c,'УР. '+['ЛЁГКИЙ','СРЕДНИЙ','ЗЛОЙ'][G.diff],x0-118,y+62,22,'#fff','right',5);return true;}
 return false;};
MODEhudTop=function(c,t){if(!G||G.demo||!G.gm||G.gm==='classic')return;
 if(G.gm==='survival'){rrect(c,636,14,328,78,12,lgrad(c,14,92,[[0,'#ff9a3a'],[1,'#b8400f']]),4);txt(c,'ВОЛНА '+G.wave,800,55,44,'#fff','center',7);}
 let s=MNAME[G.gm];if(G.gm==='ball')s='⚽ ФУТБОЛ · ДО '+G.winScore+' ГОЛОВ';else if(G.gm==='koth')s='🚩 ЦАРЬ ГОРЫ · СЕКУНДА НА ХОЛМЕ = ОЧКО · ДО '+G.kT;else if(G.gm==='time')s='⏱ НА ВРЕМЯ · КТО БОЛЬШЕ';else if(G.gm==='tour')s='🏆 ТУРНИР · БОЙ '+(G.stage+1)+' ИЗ 8';else if(G.gm==='chal')s='⚡ '+(G.chals||[]).map(k=>(CHALS.find(x=>x.k===k)||{n:k}).n).join(' + ');else if(G.gm==='survival')s='💀 ВЫЖИВАНИЕ · РЕКОРД: '+(MS.best.survival||0);
 c.font='900 18px FHInter,system-ui,sans-serif';const w=c.measureText(s).width+34;rrect(c,800-w/2,100,w,30,10,'rgba(13,14,24,.75)',3);txt(c,s,800,116,18,'#ffd23f','center',4);
 if(G.gm==='ball'&&G.state==='play'&&G.time<2.5)txt(c,'Зелёная кнопка (или W / ↑) — ПРЫЖОК! В воздухе держи стрелку — САЛЬТО-УДАР!',800,200,26,'#ffffff','center',6);};

/* ---------- итоги ---------- */
const _me=matchEnd;matchEnd=function(){if(!G||G.demo||!G.gm||G.gm==='classic'){_me();return;}const gm=G.gm;
 if(gm==='survival'){G.score=[1,0];}
 _me();if(!G||G.state!=='end')return;const wi=G.score[0]>G.score[1]?0:1;
 if(gm==='ball')$('overT').textContent=G.mode==='bot'?(wi===0?'ПОБЕДА! ⚽':'ПОРАЖЕНИЕ'):pname(wi)+' ЧЕМПИОН ⚽';
 if(gm==='koth')$('overT').textContent=(G.mode==='bot'?(wi===0?'ТЫ':'БОТ'):pname(wi))+' — ЦАРЬ ГОРЫ!';
 if(gm==='chal'&&wi===0){const c=Math.round(G.earned*0.5);earn(c);}
 if(gm==='survival'){const w=G.wave-1;const rec=w>(MS.best.survival||0);if(rec)MS.best.survival=w;earn(w*4);save();$('overT').textContent=(rec?'НОВЫЙ РЕКОРД! ':'')+'ВОЛН: '+w;$('resP').classList.remove('lose');$('over').classList.remove('lose');$('overSc').innerHTML='<span style="color:#ffd23f">💀 '+w+'</span>';$('overB').innerHTML='<img src="assets/modes/skull.png">';}
 if(gm==='tour'){const st=MS.tour||{stage:0};if(wi===0){if(G.buff==='coins')earn(G.earned);st.stage++;st.buff='none';if(st.stage>=8){MS.best.tour=(MS.best.tour||0)+1;SAVE.gems+=30;earn(300);MS.tour={stage:0};save();$('overT').textContent='ЧЕМПИОН ТУРНИРА!';$('overB').innerHTML='<img src="assets/modes/cup.png">';}else{MS.tour=st;save();$('overT').textContent='ЭТАП '+st.stage+' ИЗ 8 ✔';setTimeout(()=>{if(G&&G.gm==='tour'&&G.state==='end'){hide('over');tourOpen(true);}},1700);}}
  else{MS.tour={stage:0};save();$('overT').textContent='ВЫБЫЛ НА ЭТАПЕ '+(st.stage+1);}}
 if(typeof refreshMain==='function')try{refreshMain();}catch(e){}};
{const ag=$('again'),_ag=ag.onclick;ag.onclick=function(){if(G&&!G.net&&G.gm==='tour'){hide('over');tourOpen(true);return;}return _ag.apply(this,arguments);};}

/* ---------- экран «Режимы» ---------- */
const st=document.createElement('style');st.textContent=`
#modes .mwrap{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;position:relative}
#modes .mtrk{position:relative;height:min(58vh,430px);perspective:1200px}
#modes .mcard{position:absolute;left:50%;top:0;width:min(46vw,440px);height:100%;margin-left:calc(min(46vw,440px)/-2);border-radius:22px;border:4px solid #0d0e18;background:linear-gradient(180deg,var(--c) 0%,#2a1c6a 46%,#14123a 100%);box-shadow:inset 0 0 0 3px #ffffff30,0 10px 0 #0d0e18,0 18px 40px #0009;transition:transform .5s cubic-bezier(.2,.9,.25,1.15),opacity .4s,filter .4s;display:flex;flex-direction:column;align-items:center;padding:12px 16px;box-sizing:border-box;overflow:hidden;cursor:pointer;will-change:transform}
#modes .mcard::before{content:'';position:absolute;inset:-40%;background:repeating-conic-gradient(from 0deg,#ffffff12 0 10deg,transparent 10deg 20deg);animation:bootspin 26s linear infinite;pointer-events:none}
#modes .mcard.on{box-shadow:inset 0 0 0 3px #ffffffaa,0 10px 0 #0d0e18,0 0 40px var(--c)}
#modes .mart{position:relative;height:38%;display:flex;align-items:center;justify-content:center;width:100%}
#modes .mart canvas{background:none!important;border:none!important;border-radius:0!important;width:auto!important;aspect-ratio:auto!important;height:100%}
#modes .mart img{max-height:100%;max-width:70%;image-rendering:pixelated;filter:drop-shadow(0 8px 0 #0d0e18);animation:bob 2.2s ease-in-out infinite}
#modes .mcard h2{position:relative;margin:6px 0 2px;font-size:min(4vw,34px);font-weight:900;font-style:italic;color:#fff;text-shadow:3px 3px 0 #0d0e18;letter-spacing:1px}
#modes .mtag{position:relative;font-size:12px;font-weight:900;background:#0d0e18aa;border-radius:8px;padding:2px 10px;color:var(--c)}
#modes .mdesc{position:relative;font-size:min(1.7vw,14px);text-align:center;opacity:.92;margin:6px 0;line-height:1.3}
#modes .mfeat{position:relative;display:flex;flex-wrap:wrap;gap:5px;justify-content:center}
#modes .mfeat i{font-style:normal;font-size:11px;font-weight:900;background:#ffffff22;border:2px solid #ffffff33;border-radius:8px;padding:2px 7px}
#modes .mbest{position:relative;margin-top:auto;font-size:12px;font-weight:900;color:#ffd23f}
#modes .marrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:54px;height:74px;font-size:26px;padding:0}
#modes .mdots{display:flex;gap:7px;justify-content:center;margin:10px 0 4px}#modes .mdots b{width:11px;height:11px;border-radius:50%;background:#ffffff40;transition:.3s}#modes .mdots b.on{background:#ffd23f;width:28px;border-radius:6px}
#modes .mfoot2{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;padding:4px 12px 12px}
#modes .mfoot2 .pxbtn{padding:10px 20px;font-size:min(2.4vw,20px)}
#modes .chals{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 12px 6px}
#modes .chals button{font-size:13px;padding:6px 10px;border-radius:10px;border:3px solid #0d0e18;background:#3a3f80;color:#fff;font-weight:900;cursor:pointer}
#modes .chals button.on{background:linear-gradient(#d58cff,#8a3ee0);box-shadow:0 0 14px #b46bff}
.bb.mm{background:linear-gradient(180deg,#ff8a5a,#e0402a 55%,#b52a1a)!important}
.bb.mm .nw{position:absolute;top:-10px;right:-8px;font-size:12px;background:#ffd23f;color:#2a1500;border:3px solid #0d0e18;border-radius:8px;padding:1px 6px;transform:rotate(8deg);animation:bob 1.4s ease-in-out infinite}
.tlad{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:8px 0;min-width:min(720px,86vw)}
.tlad div{border:3px solid #0d0e18;border-radius:10px;padding:6px 2px;background:#2a2f5a;font-size:11px;font-weight:900;display:flex;flex-direction:column;align-items:center;gap:3px;opacity:.6}
.tlad div canvas{width:64px;height:34px;image-rendering:pixelated}
.tlad div.done{background:#2f7a3a;opacity:.85}.tlad div.cur{background:linear-gradient(#ffd23f,#e8890f);color:#241200;text-shadow:none!important;opacity:1;transform:scale(1.05);box-shadow:0 0 16px #ffd23f}.tlad div.boss{border-color:#ff4b4b}
.wheel{position:relative;width:200px;height:200px;margin:6px auto}
.wheel canvas{width:200px;height:200px;transition:transform 3.2s cubic-bezier(.12,.75,.12,1)}
.wheel::after{content:'▼';position:absolute;top:-16px;left:50%;transform:translateX(-50%);font-size:28px;color:#ffd23f;text-shadow:2px 2px 0 #0d0e18}
@media (max-height:560px){#modes .mtrk{height:52vh}#modes .mart{height:32%}#modes .mdesc{font-size:12px}}
`;document.head.appendChild(st);
const scr=document.createElement('div');scr.id='modes';scr.className='scr full hide';
scr.innerHTML='<div class="topbar"><button class="pxbtn navy sq" id="moBack">◀</button><div class="pxbtn navy stitle" style="cursor:default">🎮 РЕЖИМЫ</div><div class="sp"></div></div><div class="mwrap"><button class="pxbtn blu2 marrow" id="moPrev" style="left:10px">◀</button><div class="mtrk" id="moTrk"></div><button class="pxbtn blu2 marrow" id="moNext" style="right:10px">▶</button><div class="mdots" id="moDots"></div><div class="chals hide" id="moChal"></div><div class="mfoot2" id="moFoot"></div></div>';
document.body.appendChild(scr);
let cur=Math.max(0,MODES.findIndex(m=>m.k===(MS.last||'crown')));
function cards(){const T=$('moTrk');T.innerHTML='';MODES.forEach((m,i)=>{const d=document.createElement('div');d.className='mcard';d.style.setProperty('--c',m.col);
 const best=m.k==='survival'?'Рекорд: '+(MS.best.survival||0)+' волн':m.k==='tour'?((MS.tour&&MS.tour.stage)?'Прогресс: этап '+(MS.tour.stage+1)+' из 8':'Кубков: '+(MS.best.tour||0)):'';
 d.innerHTML='<div class="mart">'+(m.car?'':'<img src="'+m.ic+'">')+'</div><h2>'+m.n+'</h2><div class="mtag">'+m.tag+'</div><div class="mdesc">'+m.d+'</div><div class="mfeat">'+m.f.map(x=>'<i>'+x+'</i>').join('')+'</div><div class="mbest">'+best+'</div>';
 if(m.car&&FH_carCanvas){const cv=FH_carCanvas(m.car,300,156);cv.style.cssText='max-height:100%;max-width:78%;image-rendering:pixelated;filter:drop-shadow(0 8px 0 #0d0e18);animation:bob 2.2s ease-in-out infinite';d.querySelector('.mart').appendChild(cv);}
 d.onclick=()=>{if(i!==cur){cur=i;lay();try{uiSnd('ui_tab',0.35);}catch(e){}}};T.appendChild(d);});lay();}
function lay(){const cs=[...document.querySelectorAll('#modes .mcard')];const W=(cs[0]&&cs[0].offsetWidth)||440;cs.forEach((d,i)=>{const o=i-cur,a=Math.abs(o);d.classList.toggle('on',o===0);d.style.transform='translateX('+(o*W*0.78)+'px) translateZ('+(-a*160)+'px) rotateY('+(-o*18)+'deg) scale('+(o?0.8:1)+')';d.style.zIndex=10-a;d.style.opacity=a>2?0:a?0.55:1;d.style.filter=a?'brightness(.7)':'none';d.style.pointerEvents=a>2?'none':'auto';});
 $('moDots').innerHTML=MODES.map((m,i)=>'<b class="'+(i===cur?'on':'')+'"></b>').join('');
 const m=MODES[cur];const ch=$('moChal');ch.classList.toggle('hide',!m.chal);if(m.chal)ch.innerHTML=CHALS.map(x=>'<button data-k="'+x.k+'" class="'+(SEL.chal===x.k?'on':'')+'" title="'+x.d+'">'+x.n+'</button>').join('');
 ch.querySelectorAll('button').forEach(b=>b.onclick=()=>{SEL.chal=b.dataset.k;try{uiSnd('ui_toggle',0.4);}catch(e){}lay();});
 const F=$('moFoot');let h='';if(m.vs.includes('solo'))h='<button class="pxbtn yel2" data-v="solo">▶ '+(m.k==='tour'?((MS.tour&&MS.tour.stage)?'ПРОДОЛЖИТЬ ТУРНИР':'НАЧАТЬ ТУРНИР'):'НАЧАТЬ')+'</button>';
 else h=(m.k==='ball'?'<button class="pxbtn org2 pur2" data-v="pw">⚡ СУПЕРСИЛЫ</button>':'')+'<button class="pxbtn yel2" data-v="bot">🤖 С БОТОМ</button><button class="pxbtn pur2" data-v="net">🌐 ПО СЕТИ</button>';
 if(m.k==='tour'&&MS.tour&&MS.tour.stage)h+='<button class="pxbtn red2" data-v="reset" style="font-size:14px;padding:8px 12px">Заново</button>';
 F.innerHTML=h;F.querySelectorAll('button').forEach(b=>b.onclick=()=>go(m,b.dataset.v));}
function go(m,v){MS.last=m.k;save();SEL.gm=m.k;
 if(v==='reset'){MS.tour={stage:0};save();lay();return;}
 if(v==='pw'){openPowers&&openPowers(()=>{});return;}
 if(m.k==='tour'){hide('modes');tourOpen(false);return;}
 if(m.k==='survival'){hide('modes');startGame('bot');return;}
 hide('modes');
 if(v==='net'){if(typeof openWifi==='function'){show('menu');openWifi();}return;}
 if(m.k==='ball'||m.k==='koth'){if(v==='bot')diffPick(()=>startGame('bot'));else startGame('pvp');return;}
 openMaps(v);}
function diffPick(cb){popg('<div class="ribbon">СЛОЖНОСТЬ БОТА</div><div style="display:flex;gap:10px;margin:14px">'+[['Лёгкий','grn2'],['Средний','yel2'],['Сложный','red2']].map((x,i)=>'<button class="pxbtn '+x[1]+'" data-d="'+i+'" style="padding:12px 20px;font-size:20px">'+x[0]+'</button>').join('')+'</div><button class="pxbtn navy" id="dpBack" style="padding:8px 18px">Назад</button>');
 document.querySelectorAll('#popgIn [data-d]').forEach(b=>b.onclick=()=>{SEL.diff=+b.dataset.d;saveSel();hide('popg');cb();});$('dpBack').onclick=()=>{hide('popg');openModes();};}
FH_modeGo=k=>{const i=MODES.findIndex(m=>m.k===k);if(i>=0){cur=i;lay();}};
openModes=function(){hide('menu');hide('popg');show('modes');cards();try{uiSnd('ui_open',0.4);}catch(e){}};
$('moBack').onclick=()=>{hide('modes');show('menu');SEL.gm='classic';try{refreshMain();}catch(e){}};
$('moPrev').onclick=()=>{cur=(cur+MODES.length-1)%MODES.length;lay();try{uiSnd('ui_tab',0.35);}catch(e){}};
$('moNext').onclick=()=>{cur=(cur+1)%MODES.length;lay();try{uiSnd('ui_tab',0.35);}catch(e){}};
{let sx=null;const T=$('moTrk');T.addEventListener('pointerdown',e=>{sx=e.clientX;});T.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>50){d<0?$('moNext').onclick():$('moPrev').onclick();}});}
addEventListener('resize',()=>{if(!scr.classList.contains('hide'))lay();});
/* кнопка в меню */
{const bar=document.querySelector('#menu .mbot');const b=document.createElement('button');b.className='pxbtn red2 bb side mm';b.id='openModes';b.innerHTML='<span class="ti"><img class="uii" src="assets/modes/ball.png"></span>Режимы<span class="nw">NEW</span>';b.onclick=()=>openModes();const pl=$('play1');bar.insertBefore(b,pl);
 const css=document.createElement('style');css.textContent='.mbot .bb.side{width:min(21vw,250px)}.mbot .bb.main{width:min(29vw,330px)}';document.head.appendChild(css);}
{const p1=$('play1'),_p=p1.onclick;p1.onclick=function(){SEL.gm='classic';return _p.apply(this,arguments);};}
{const om=$('openMulti'),_o=om.onclick;om.onclick=function(){SEL.gm='classic';return _o.apply(this,arguments);};}
/* Wi-Fi: для футбола и холма карта фиксированная — сразу в бой */
const _om=openMaps;openMaps=function(mode){if(mode==='net'&&(SEL.gm==='ball'||SEL.gm==='koth')){hide('menu');hide('popg');netHostStart();return;}return _om(mode);};
const _rm=refreshMaps;refreshMaps=function(keep){_rm(keep);if(SEL.gm&&SEL.gm!=='classic'){const e=$('mMode');if(e)e.innerHTML+=' · <b style="color:#ffd23f">'+MNAME[SEL.gm]+'</b>';}};

/* ---------- турнир: лестница и колесо удачи ---------- */
function tourOpen(after){const st=MS.tour||(MS.tour={stage:0});SEL.gm='tour';const s=st.stage;
 let lad='<div class="tlad">'+TOUR.map((o,i)=>'<div class="'+(i<s?'done':i===s?'cur':'')+(o.boss?' boss':'')+'"><canvas width="96" height="50" data-c="'+tourCar(o)+'"></canvas>'+(i<s?'<img class="bi" src="assets/ui2/i_check.png" alt="">':'')+o.n+'</div>').join('')+'</div>';
 popg('<div class="ribbon"><img class="uii" src="assets/modes/cup.png">ТУРНИР · БОЙ '+(s+1)+' ИЗ 8</div>'+lad+'<div class="sub">Соперник: <b style="color:#ffd23f">'+TOUR[s].n+'</b> · '+['лёгкий','средний','сложный'][TOUR[s].d]+(TOUR[s].boss?' · ⚠ БРОНЯ ×2':'')+'</div><div style="display:flex;gap:10px;justify-content:center;margin-top:10px"><button class="pxbtn yel2" id="whGo" style="padding:10px 22px;font-size:20px">⚔ В БОЙ</button><button class="pxbtn navy" id="whBack" style="padding:10px 14px">Меню</button></div>');
 document.querySelectorAll('.tlad canvas').forEach(cv=>{try{drawCarTo(cv,cv.dataset.c,lookUp(cv.dataset.c,1),0.45,1);}catch(e){}});
 st.buff='none';save();
 $('whGo').onclick=()=>{hide('popg');SEL.gm='tour';startGame('bot');};
 $('whBack').onclick=()=>{hide('popg');hide('over');if(G&&!G.demo){try{startMatch(true);}catch(e){}}show('menu');SEL.gm='classic';try{refreshMain();}catch(e){}};}
void 0;
})();

;/* ==== ball2 ==== */
/* FALL HEAD — футбол как в Head Ball 2: суперсилы, бонусы сверху, болельщики, прожекторы, иконки ChatGPT */
(function(){
const IC={};['left','right','jump','nitro','freeze','biggoal','fire','magnet','wall','mgun','rlaunch','hammer','saw','cannon','bolt','ram','drill','mines','flame','laser','shotgun','tesla','harpoon','shieldgen','glove','flail','icer','caneh','salute'].forEach(k=>{const i=new Image();i.src='assets/icons/i_'+k+'.png';IC[k]=i;});
const FX={};['ice','shard1','shard2','shard3','puddle','fans0','fans1'].forEach(k=>{const i=new Image();i.src='assets/fx/'+k+'.png';FX[k]=i;});
const ok=im=>im&&im.complete&&im.naturalWidth;
FH_IC=IC;
const GYF=820,GD=190,GH=250;
/* ---------- суперсилы ---------- */
const PW={
 freeze:{n:'Заморозка',d:'Соперник превращается в ледышку на 2.5 сек',p:800,ic:'freeze',c:'#7fe3ff'},
 biggoal:{n:'Большие ворота',d:'Ворота соперника растут на 10 сек',p:1200,ic:'biggoal',c:'#ffd23f'},
 fire:{n:'Огненный удар',d:'Следующий удар — мяч летит огненной ракетой',p:600,ic:'fire',c:'#ff8a2b'},
 magnet:{n:'Магнит',d:'Мяч притягивается к твоей машине 4 сек',p:900,ic:'magnet',c:'#ff4b4b'},
 wall:{n:'Стена',d:'Кирпичная стена закрывает твои ворота 6 сек',p:1000,ic:'wall',c:'#c96a3a'}};
const PKEYS=Object.keys(PW);
if(!SAVE.pw)SAVE.pw={own:{fire:1},eq:['fire']};
const PSg=()=>{if(!SAVE.pw)SAVE.pw={own:{fire:1},eq:['fire']};return SAVE.pw;};
function myPowers(){return (PSg().eq||[]).filter(k=>PSg().own[k]).slice(0,2);}
FH_myPowers=myPowers;
/* игрок по сети отправляет свои суперсилы вместе с машиной */
const _pl=playerLoadout;playerLoadout=function(type,p){const o=_pl(type,p);try{o.pw=myPowers();}catch(e){}return o;};

/* ---------- чистые машины в футболе ---------- */
const _nr=newRound;newRound=function(){
 const ball=G&&!G.demo&&(G.gm==='ball'||(SEL.gm==='ball'&&!G.gm));
 if(ball&&G.loadout){G.loadout.forEach(l=>{if(!l)return;l.g=null;l.up=Object.assign({},l.up,{ug:{},armor:0});});}
 _nr();
 if(!G||G.demo||G.gm!=='ball')return;
 G.cars.forEach(c=>{c.gadget=null;c.perk=null;c.pcd=1e9;c.turret=false;c.mirror=false;c.armor=0;});
 if(!G.pw){G.pw=[0,1].map(i=>{const l=G.loadout[i]||{};if(G.mode==='bot'&&i===1){const a=PKEYS.slice().sort(()=>Math.random()-0.5);return a.slice(0,G.diff>=1?2:1);}if(G.mode==='pvp'&&!G.net)return myPowers();return (l.pw||myPowers()).slice(0,2);});G.pwUsed=[{},{}];}
 G.ice=[0,0];G.gbig=[0,0];G.fire=[0,0];G.mag=[0,0];G.wallT=[0,0];G.iceSh=[];G.skyCrT=4;G.botPwT=rnd(6,10);
 setBars();};
/* ---------- бонусы сверху: пулемёт и ракетница ---------- */
Object.assign(WEAPONS,{mgun:{name:'ПУЛЕМЁТ!',icon:'🔫',time:5},rlaunch:{name:'РАКЕТНИЦА!',icon:'🚀',time:6}});
const CRI={mgun:'mgun',rlaunch:'rlaunch',cannon:'cannon',rocket:'rlaunch',shield:'shieldgen',saw:'saw'};
{const _e=explode;explode=function(x,y,owner,power){_e(x,y,owner,power);if(G&&G.gm==='ball'&&!G.pred&&owner!=null&&G.cars){const t=G.cars[1-owner];if(t&&!t.dead&&Math.hypot(t.x-x,t.y-y)<115)FH_ballHit(t,3,x,y);}};}
const _dc=drawCrate;drawCrate=function(c,k,t){const im=CRI[k.type]?IC[CRI[k.type]]:null;if(!im||!ok(im))return _dc(c,k,t);
 const y=k.y+Math.sin(k.ph*3)*8;if(k.life<3&&Math.floor(t*10)%2)return;c.save();c.translate(k.x,y);const pop=Math.min(1,k.born*4);c.scale(pop,pop);
 c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,0,4,0,0,62);g.addColorStop(0,'rgba(255,230,120,.7)');g.addColorStop(1,'rgba(255,200,60,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,62,0,7);c.fill();c.restore();
 circ(c,0,0,34,lgrad(c,-34,34,[[0,'#fff6c2'],[1,'#ffb21f']]),4);const w=56,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-w/2,-h/2,w,h);
 const ring=(t*1.2+k.ph)%1;c.globalAlpha=1-ring;c.beginPath();c.arc(0,0,34+ring*30,0,7);c.lineWidth=4;c.strokeStyle='#fff3b0';c.stroke();c.restore();};
function skyCrate(){const WW=G.A.w;for(let i=0;i<12;i++){const x=rnd(420,WW-420);if(G.cars.some(c=>Math.abs(c.x-x)<160))continue;G.crates.push({x,y:rnd(470,540),type:Math.random()<0.55?'mgun':'rlaunch',r:32,life:14,ph:rnd(0,6),born:0});return;}}
/* ---------- попал из оружия — соперник взрывается и 5 секунд не играет ---------- */
const OUT=5,BULLETS=3;
FH_ballHit=function(car,n,x,y){if(G.pred||G.state!=='play'||car.dead||car.out>0||car.inv>0||car.weapon==='shield')return;car.bh=(car.bh||0)+n;car.bhT=1.6;if(car.bh>=BULLETS)outCar(car);};
function outCar(car){const x=car.x,y=car.y;for(let i=0;i<4;i++)try{loseWheel(car,i);}catch(e){}
 burst(x,y,34,'#ff8a2b',720,10,.9);burst(x,y,26,'#ffd23f',560,8,.8);burst(x,y,18,'#3a3a44',420,14,1.3,-60);burst(x,y,16,car.color,520,9,1.1);G.rings.push({x,y,r:20,life:.45});
 G.texts.push({x,y:y-90,s:'ПОДБИТ!',col:'#ff8a2b',life:1.3});G.shake=Math.max(G.shake,20);G.hitStop=Math.max(G.hitStop||0,.08);SFX.boom();
 dropWeapon(car);car.dead=true;car.out=OUT;car.bh=0;hold(car);}
function hold(car){car.x=car.idx?G.A.w-420:420;car.y=-2600;car.vx=car.vy=car.w=car.a=0;car.px=car.x;car.py=car.y;car.pa=0;}
function outStep(dt){for(const car of G.cars){if(car.bhT>0&&(car.bhT-=dt)<=0)car.bh=0;if(!(car.out>0))continue;const n0=Math.ceil(car.out);car.out-=dt;hold(car);const X=car.idx?G.A.w-420:420;
  if(car.out>0){const n=Math.ceil(car.out);if(!G.pred&&n<n0&&n>0&&n<4)G.texts.push({x:X,y:GYF-150,s:String(n),col:PCOL[car.idx],life:.9});continue;}
  if(G.pred){car.out=.001;continue;} // вернёт сервер
  const d=makeCar(G.carTypes[car.idx],car.idx?-1:1,X,GYF-330,car.idx);equipCar(d,G.loadout[car.idx].g,G.loadout[car.idx].up);d.gadget=null;d.perk=null;d.pcd=1e9;d.turret=false;d.mirror=false;d.armor=0;d.bot=car.bot;d.inv=1.6;d.out=0;d.actPrev=true;G.cars[car.idx]=d;
  burst(X,GYF-330,24,'#bfefff',420,7,.7);SFX.power&&SFX.power('wall');}}
function fireWeapons(car,dt){if(car.weapon==='mgun'){car.mgF=(car.mgF||0)-dt;if(car.mgF<=0){car.mgF=0.085;const [px,py]=defToWorld(car,car.d.head[0]+40,car.d.head[1]-6),dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f;G.proj.push({kind:'bullet',x:px,y:py,vx:dx*1450+car.vx*0.3+rnd(-30,30),vy:dy*1450+car.vy*0.3+rnd(-50,50)-40,r:6,owner:car.idx,life:0.9});if(Math.random()<0.5)SFX.mg?SFX.mg():tone(180,0.03,'square',0.03);}}
 if(car.weapon==='rlaunch'){car.rlF=(car.rlF||0)-dt;if(car.rlF<=0){car.rlF=1.1;fireRocket(car,1);}}}

/* ---------- ворота: увеличение и стена ---------- */
function bars(){return G.arena.segs.filter(s=>s.bar!=null);}
function setBars(){if(!G||!G.arena)return;const L=40,RX=G.A.w-40;
 for(const side of [0,1]){const big=G.gbig&&G.gbig[side]>0,d=GD+(big?90:0)+14,h=GH+(big?110:0);const a=side===0?L:RX-d,b=side===0?L+d:RX,poly=[[a,GYF-h-16],[b,GYF-h-16],[b,GYF-h],[a,GYF-h]];
  const ss=G.arena.segs.filter(s=>s.bar===side);if(!ss.length){for(let i=0;i<4;i++){const s={bar:side,solid:true};G.arena.segs.push(s);ss.push(s);}G.arena.segs.forEach(s=>{});}
  for(let i=0;i<4;i++){const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%4],dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);Object.assign(ss[i],{ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid:true});}}}
FH_setBars=setBars;
/* старые перекладины из modes.js помечаем, чтобы можно было двигать */
const _ba=buildArena;buildArena=function(A){const r=_ba(A);if(A.shape==='soccer'){const L=40,RX=A.w-40;r.segs.forEach(s=>{if(s.solid&&s.miny>=GYF-GH-17&&s.maxy<=GYF-GH+1){s.bar=(s.ax+s.bx)/2<A.w/2?0:1;}});}return r;};
const GSZ=[{d:GD,h:GH,big:false},{d:GD+90,h:GH+110,big:true}];FH_goalSize=function(side){return GSZ[G&&G.gbig&&G.gbig[side]>0?1:0];};

/* ---------- применение суперсил ---------- */
function usePower(i,slot){if(!G||G.gm!=='ball'||G.state!=='play')return;const k=(G.pw[i]||[])[slot];if(!k||G.pwUsed[i][k])return;const me=G.cars[i],foe=G.cars[1-i];if(!me||me.dead)return;
 G.pwUsed[i][k]=true;const P=PW[k];G.texts.push({x:me.x,y:me.y-130,s:P.n.toUpperCase()+'!',col:P.c,life:1.3});SFX.power(k);G.shake=Math.max(G.shake,6);
 if(k==='freeze'){G.ice[1-i]=2.5;foe.iceA=foe.a;burst(foe.x,foe.y,30,'#bfefff',420,7,0.7);}
 if(k==='biggoal'){G.gbig[1-i]=10;setBars();liftRoof(1-i);const gx=(1-i)===0?140:G.A.w-140;burst(gx,GYF-200,30,'#ffd23f',500,7,0.8);}
 if(k==='fire'){G.fire[i]=8;}
 if(k==='magnet'){G.mag[i]=4;}
 if(k==='wall'){G.wallT[i]=6;}}
/* ворота выросли на 110 px: кто был на крыше (или над ней) — остаётся сверху, а не оказывается внутри ворот (мяч давал мгновенный гол) */
function liftRoof(side){const t0=GYF-GH-16,x0=side===0?40:G.A.w-40-GD-104,x1=side===0?40+GD+104:G.A.w-40,t1=t0-110,b=G.ball;
 if(b&&b.x>x0&&b.x<x1&&b.y<t0+16){(b.bs||(b.bs=[0,0]))[side]=-1;b.y=Math.min(b.y,t1-b.r);if(b.vy>0)b.vy=0;b.px=null;}
 for(const c of G.cars)if(c.x>x0-60&&c.x<x1+60&&c.y<t0+10&&c.y>t1-60){c.y-=110;if(c.vy>0)c.vy=0;c.px=null;}}
FH_usePower=usePower;
function wallX(side){return side===0?40+GD+34:G.A.w-40-GD-34;}
SFX.power=function(k){try{if(k==='freeze'){sPlay('icecrack',0.5,1.3);tone(1800,0.25,'sine',0.05,600);}else if(k==='fire'){sPlay('flame',0.4);tone(220,0.4,'sawtooth',0.05,880);}else{uiSnd('ui_reward',0.45);}}catch(e){}};
SFX.iceBreak=function(){try{sPlay('glass_'+(Math.random()<0.5?0:1),0.55,0.9);sPlay('icecrack',0.4,0.8);}catch(e){}};

/* ---------- шаг: суперсилы, бонусы, бот ---------- */
const _ms=MODEstep;MODEstep=function(dt){_ms&&_ms(dt);if(!G||G.demo||G.gm!=='ball'||!G.ice)return;const b=G.ball;
 for(let i=0;i<2;i++){const car=G.cars[i];if(!car)continue;
  if(G.ice[i]>0){G.ice[i]-=dt;car.vx*=Math.pow(0.03,dt);car.w*=Math.pow(0.01,dt);if(car.grounded>0)car.vy*=Math.pow(0.2,dt);car.nitro=Math.min(car.nitro,0.2);
   if(G.ice[i]<=0){SFX.iceBreak();for(let s=0;s<9;s++)G.iceSh.push({x:car.x+rnd(-60,60),y:car.y+rnd(-50,30),vx:rnd(-380,380),vy:rnd(-620,-200),a:rnd(0,6),w:rnd(-9,9),k:1+(s%3),sz:rnd(22,40),life:1.8,melt:0});burst(car.x,car.y,26,'#e6fbff',420,6,0.6);}}
  if(G.gbig[i]>0){G.gbig[i]-=dt;if(G.gbig[i]<=0)setBars();}
  if(G.fire[i]>0)G.fire[i]-=dt;if(G.wallT[i]>0)G.wallT[i]-=dt;
  if(G.mag[i]>0&&b&&!car.dead){G.mag[i]-=dt;const [fx,fy]=defToWorld(car,car.d.head[0]+60,car.d.head[1]+20),dx=fx-b.x,dy=fy-b.y,d=Math.hypot(dx,dy)||1;if(d<900){b.vx+=dx/d*2200*dt;b.vy+=dy/d*2200*dt;b.vx*=1-1.5*dt;b.vy*=1-1.5*dt;}}
  fireWeapons(car,dt);unstick(car,i,dt);}
 // стена у ворот — только для мяча
 if(b)for(let side=0;side<2;side++){if(!(G.wallT[side]>0))continue;const x=wallX(side),top=GYF-GH-10;if(b.y>top-b.r&&Math.abs(b.x-x)<b.r+16){const sgn=side===0?1:-1;if((b.x-x)*sgn<b.r+16){b.x=x+sgn*(b.r+16);if(b.vx*sgn<0)b.vx=-b.vx*0.7;SFX.kick(0.7);}}}
 for(let i=G.iceSh.length-1;i>=0;i--){const s=G.iceSh[i];s.vy+=1500*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.w*dt;if(s.y>GYF-8){s.y=GYF-8;s.vy*=-0.25;s.vx*=0.6;s.w*=0.5;s.melt+=dt;}s.life-=dt;if(s.life<=0)G.iceSh.splice(i,1);}
 if(G.state==='play'){G.skyCrT-=dt;if(G.skyCrT<=0){G.skyCrT=rnd(8,12);if(G.crates.length<1)skyCrate();}G.crateT=99;
  G.botPwT-=dt;if(G.botPwT<=0){G.botPwT=rnd(5,9);for(const car of G.cars){if(!car.bot)continue;const i=car.idx,list=(G.pw[i]||[]).filter(k=>!G.pwUsed[i][k]);if(!list.length)continue;const own=i===1?G.A.w-300:300,near=b&&Math.abs(b.x-own)<500;
   const k=list.find(k=>(k==='wall'&&near)||(k==='freeze'&&b&&Math.abs(G.cars[1-i].x-b.x)<300)||(k==='biggoal'&&!near)||(k==='fire'&&b&&Math.abs(car.x-b.x)<400)||(k==='magnet'&&b&&Math.abs(car.x-b.x)<500));if(k&&Math.random()<[0.4,0.6,0.85][G.diff])usePower(i,G.pw[i].indexOf(k));}}}};
/* машина не застревает: лежит на крыше или встала на стенку ворот и не едет — сама подпрыгивает, встаёт на колёса и едет, куда жмут */
function unstick(car,i,dt){const a=Math.abs(normA(car.a));if(G.state!=='play'||car.dead||(G.ice&&G.ice[i]>0)){car.unT=0;car.unA=0;return;}
 if(car.unA>0){car.unA-=dt;const na=normA(car.a);if(Math.abs(na)<0.18&&car.unA<0.45){car.unA=0;car.w*=0.3;return;}
  car.w+=(clamp(-na*8,-10,10)-car.w)*Math.min(1,dt*16);if(car.inp)car.vx+=car.inp*900*dt;return;}
 if(car.unX===undefined||Math.hypot(car.x-car.unX,car.y-car.unY)>45){car.unX=car.x;car.unY=car.y;car.unT=0;return;}
 const roof=a>1.75,wall=a>0.8,flat=car.touch>0||car.grounded>0;
 if(!((roof||(wall&&car.inp))&&flat)){car.unT=Math.max(0,(car.unT||0)-dt);return;}
 car.unT=(car.unT||0)+dt;if(car.unT<(car.inp||car.jw?0.22:0.8))return;
 car.unT=0;car.unX=undefined;car.unA=0.6;car.vy=Math.min(car.vy,-430);const mid=Math.sign(G.A.w/2-car.x)||1,edge=car.x<170||car.x>G.A.w-170;car.vx+=car.inp?car.inp*260:edge?mid*200:0;
 const [bx,by]=defToWorld(car,0,-10);burst(bx,by,8,'#d9c9a8',200,5,0.35);}
/* огненный удар: перехватываем изменение скорости мяча после касания */
const _ms2=MODEstep;MODEstep=function(dt){const b=G&&G.ball;const pv0=b?b.vx:0,pv1=b?b.vy:0;if(G&&G.gm==='ball'&&!G.demo&&G.cars)outStep(dt);_ms2(dt);if(!b||!G.fire)return;
 for(let i=0;i<2;i++){if(!(G.fire[i]>0))continue;const car=G.cars[i];if(!car)continue;const d=Math.hypot(car.x-b.x,car.y-b.y);const dv=Math.hypot(b.vx-pv0,b.vy-pv1);if(d<220&&dv>250){b.vx*=2.1;b.vy=Math.min(b.vy*1.4,-200);G.fire[i]=0;G.fireBall=1.6;burst(b.x,b.y,30,'#ff8a2b',520,8,0.6);G.texts.push({x:b.x,y:b.y-80,s:'ОГНЕННЫЙ УДАР!',col:'#ff8a2b',life:1.2});SFX.power('fire');}}
 if(G.fireBall>0){G.fireBall-=dt;if(Math.random()<0.7)G.parts.push({x:b.x+rnd(-20,20),y:b.y+rnd(-20,20),vx:-b.vx*0.1+rnd(-40,40),vy:-b.vy*0.1+rnd(-60,0),life:0.4,max:0.4,col:pickR(['#ffd23f','#ff6a2b','#ff3b30']),size:rnd(8,16),grav:-200});}};
/* ворота больше — гол засчитывается по новому размеру */
const _gd=window.FH_goalDetect;
/* ---------- ввод суперсил ---------- */
function pwInput(p,slot){let a=pressed(p+'W'+slot);if(p===0)a=a||keys[slot?'Digit2':'Digit1']||keys[slot?'KeyX':'KeyZ'];else a=a||keys[slot?'KeyL':'KeyK']||keys[slot?'Numpad3':'Numpad2'];return !!a;}
FH_pwInput=pwInput;
const _up=update;update=function(rdt){if(G&&!G.demo&&G.gm==='ball'){warm();if(FH_warmBall)FH_warmBall();}if(G&&!G.demo&&G.gm==='ball'&&G.pw&&G.cars){G.cars.forEach(c=>{if(c.bot)return;const remote=G.net&&(c.idx===1||G.net.srv),rin=remote?NET.srvIn?NET.srvIn[c.idx]:NET.rin:null;for(const s of [0,1]){const v=remote?!!(rin&&rin['w'+s]):pwInput(c.idx,s);if(v&&!c['pw'+s])usePower(c.idx,s);c['pw'+s]=v;}});}_up(rdt);};
/* серая иконка потраченной суперсилы — один раз в холст: фильтр в каждом кадре до конца матча тормозил игру */
const GRAY={};function grayIc(k,im){const g=GRAY[k];if(g&&g.width)return g;const e=document.createElement('canvas');e.width=96;e.height=Math.max(1,Math.round(96*im.naturalHeight/im.naturalWidth));const x=e.getContext('2d');x.drawImage(im,0,0,e.width,e.height);x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,e.width,e.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0,e.width,e.height);return GRAY[k]=e;}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)for(const k in GRAY){GRAY[k].width=0;delete GRAY[k];}});
/* всё, что впервые появится посреди матча (лёд, осколки, стена, бонусы), раскодируем и рисуем в угол ещё на отсчёте — иначе первый показ = рывок */
let warmQ=null,warmC=null;function warm(){if(warmQ===null){warmQ=[...['ice','shard1','shard2','shard3','puddle'].map(k=>FX[k]),...['wall','biggoal','mgun','rlaunch','freeze','fire','magnet','jump'].map(k=>IC[k])];}
 if(!warmQ.length)return;const im=warmQ[0];if(!ok(im))return void warmQ.push(warmQ.shift());warmQ.shift();try{if(!warmC){warmC=document.createElement('canvas');warmC.width=warmC.height=32;}warmC.getContext('2d').drawImage(im,0,0,32,32);if(warmQ.length<8){const k=PKEYS[warmQ.length%PKEYS.length];if(ok(IC[PW[k].ic]))grayIc(PW[k].ic,IC[PW[k].ic]);}if(warmQ.length===1)glowSpr('#ffd23f');}catch(e){}if(!warmQ.length&&warmC){warmC.width=0;warmC=null;}}
/* кнопки суперсил рядом с прыжком */
const _bts=buttons;buttons=function(){const a=_bts();if(editMode||!G||G.demo||G.gm!=='ball'||!G.pw)return a;const R0=clamp(Math.min(CW,CH)*0.08,36,70)*SAVE.layout[(G.mode==='bot'||G.net)?'bot':'pvp'].s;
 a.filter(b=>b.jump).forEach(j=>{const i=j.p,list=G.pw[i]||[];list.forEach((k,s)=>{const side=j.x>CW/2?-1:1;a.push({id:j.id[0]+'W'+s,x:j.x+side*R0*(1.95+s*1.6),y:j.y-R0*0.15,r:R0*0.7,pw:k,p:i,slot:s});});});return a;};
const _db=drawBtn3D;drawBtn3D=function(c,b,on,edit){
 if(b.pw){const used=G&&G.pwUsed&&G.pwUsed[b.p]&&G.pwUsed[b.p][b.pw],P=PW[b.pw],s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.save();c.globalAlpha=used?0.45:1;c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#1b1d2c';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,used?'#777':'#fff3c0'],[1,used?'#444':P.c]]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  const im=IC[P.ic];if(ok(im)){const w=s*1.35,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(used?grayIc(P.ic,im):im,b.x-w/2,top-h/2,w,h);}
  if(!used&&!edit){const k=(performance.now()/800)%1;c.globalAlpha=1-k;c.beginPath();c.arc(b.x,top,s+k*12,0,7);c.lineWidth=3;c.strokeStyle=P.c;c.stroke();}c.restore();return;}
 if(b.jump&&ok(IC.jump)){const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.save();c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#123a1a';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,'#b6ff8a'],[1,'#2f9e3a']]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();const w=s*1.05,h=w*IC.jump.naturalHeight/IC.jump.naturalWidth;c.drawImage(IC.jump,b.x-w/2,top-h/2,w,h);c.restore();return;}
 if(!b.tur&&!b.perkB&&!b.boost&&!b.act&&!b.jump&&b.d&&ok(IC.left)){const s=b.r,x=b.x,y=b.y,col=PCOL[b.p],w=s,h=s,dep=btnDep(b),rad=s*0.3;c.save();c.globalAlpha=edit?1:(on?1:0.93);
  const top=steelBox(c,x,y,w,h,rad,on,dep,(G&&G.mode==='pvp')||edit?col:null);const im=b.d<0?IC.left:IC.right,iw=w*1.45,ih=iw*im.naturalHeight/im.naturalWidth;c.drawImage(im,x-iw/2,top+h-ih/2,iw,ih);
  if(edit){c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-w-8,y-h-8,2*w+16,2*h+dep+16);c.setLineDash([]);txt(c,'И'+(b.p+1),x,y-h-22,16,col,'center',4);}c.restore();return;}
 return _db(c,b,on,edit);};
/* иконки оружия на кнопке удара */
const GI={hammer:'hammer',saw:'saw',cannon:'cannon',rocketl:'rlaunch',tesla:'tesla',flame:'flame',ram:'ram',drill:'drill',mines:'mines',laser:'laser',shotgun:'shotgun',harpoon:'harpoon',shieldgen:'shieldgen',glove:'glove',flail:'flail',icer:'icer',caneh:'caneh',salute:'salute'};
FH_GI=GI;
['boomer','hole','tapok','piano','chick','swap'].forEach(k=>{GI[k]=k;const i=new Image();i.src='assets/wpn/'+k+'.png';IC[k]=i;});
const _da=drawActBtn;drawActBtn=function(c,b,on,edit){const car=G&&G.cars?G.cars[b.p]:null,k=car&&car.gadget&&GI[car.gadget],im=k&&IC[k];if(!im||!ok(im))return _da(c,b,on,edit);
 const em=GADGETS[car.gadget].icon;GADGETS[car.gadget].icon='';try{_da(c,b,on,edit);}finally{GADGETS[car.gadget].icon=em;}const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0),w=s*1.25,h=w*im.naturalHeight/im.naturalWidth;c.save();if(car.cd>0)c.globalAlpha=0.6;c.drawImage(im,b.x-w/2,top-h/2,w*1,h);c.restore();};
if(ok(IC.nitro))IMG.ui_nitro=IC.nitro;else IC.nitro.onload=()=>{IMG.ui_nitro=IC.nitro;};

/* ---------- отрисовка: лёд, осколки, стена, большие ворота ---------- */
const _md=MODEdraw;MODEdraw=function(c,t){_md&&_md(c,t);if(!G||G.gm!=='ball'||!G.ice)return;
 for(let i=0;i<2;i++){const car=G.cars[i];if(!car||!(G.ice[i]>0))continue;const k=Math.min(1,(2.5-G.ice[i])*6),wob=G.ice[i]<0.6?Math.sin(t*60)*3:0;
  if(ok(FX.ice)){const w=230*k,h=w*FX.ice.naturalHeight/FX.ice.naturalWidth;c.save();c.translate(car.x+wob,car.y-10);c.rotate(car.a*0.3);c.globalAlpha=0.92;c.drawImage(FX.ice,-w/2,-h/2-10,w,h);c.restore();}
  else{c.save();c.translate(car.x+wob,car.y-14);c.globalAlpha=0.75;rrect(c,-115*k,-80*k,230*k,150*k,18,'rgba(170,235,255,.75)',5);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-90*k,-64*k,30*k,100*k);c.restore();}
  if(G.ice[i]<0.6&&Math.random()<0.3)burst(car.x+rnd(-80,80),car.y-rnd(0,60),2,'#e6fbff',160,4,0.4);}
 for(const s of G.iceSh){const im=FX['shard'+s.k],a=Math.min(1,s.life/0.8),sc=1-Math.min(0.7,s.melt*0.6);c.save();c.globalAlpha=a;c.translate(s.x,s.y);c.rotate(s.a);if(ok(im)){const w=s.sz*sc,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-w/2,-h/2,w,h);}else{c.fillStyle='rgba(200,240,255,.85)';c.beginPath();c.moveTo(0,-s.sz/2*sc);c.lineTo(s.sz/3*sc,s.sz/3*sc);c.lineTo(-s.sz/3*sc,s.sz/4*sc);c.fill();}c.restore();
  if(s.melt>0.2){c.save();c.globalAlpha=a*0.6;if(ok(FX.puddle)){const w=s.sz*1.6*(0.5+s.melt),h=w*FX.puddle.naturalHeight/FX.puddle.naturalWidth;c.drawImage(FX.puddle,s.x-w/2,GYF-h*0.6,w,h);}else{c.fillStyle='rgba(150,220,255,.6)';c.beginPath();c.ellipse(s.x,GYF-2,s.sz*(0.5+s.melt),5,0,0,7);c.fill();}c.restore();}}
 for(let side=0;side<2;side++){if(G.wallT[side]>0&&ok(IC.wall)){const x=wallX(side),h=GH+10,w=70,a=Math.min(1,G.wallT[side]*2);c.save();c.globalAlpha=a;for(let y=GYF-h;y<GYF;y+=w*0.8)c.drawImage(IC.wall,x-w/2,y,w,w*0.8);c.restore();}
  if(G.gbig[side]>0){const gx=side===0?140:G.A.w-140;c.save();c.globalAlpha=0.5+0.4*Math.sin(t*8);if(ok(IC.biggoal)){const w=120,h=w*IC.biggoal.naturalHeight/IC.biggoal.naturalWidth;c.drawImage(IC.biggoal,gx-w/2,GYF-GH-210,w,h);}c.restore();txt(c,Math.ceil(G.gbig[side])+'',gx,GYF-GH-230,30,'#ffd23f','center',6);}}
 if(G.fire)for(let i=0;i<2;i++){if(G.fire[i]>0&&G.cars[i]&&Math.random()<0.5){const car=G.cars[i];G.parts.push({x:car.x+rnd(-50,50),y:car.y-rnd(10,50),vx:rnd(-30,30),vy:rnd(-160,-60),life:0.35,max:0.35,col:pickR(['#ffd23f','#ff6a2b']),size:rnd(5,9),grav:-100});}}};

/* ---------- болельщики и прожекторы ---------- */
/* передний ряд болельщиков (спрайты ChatGPT) за рекламными бортиками + свет прожекторов */
let fanCv=null;
function fanFrames(){if(fanCv)return fanCv;if(!ok(FX.fans0)||!ok(FX.fans1))return null;fanCv=[FX.fans0,FX.fans1];return fanCv;}
const FANW=[];
FH_crowd=function(c,t,im,ww,hh,top,kx,ky){const F=fanFrames();const ex=Math.min(1,G.cheer||0);
 if(F){const n=F[0].naturalWidth/6,fh=F[0].naturalHeight,scale=0.64*kx,sw=n*scale,yb=top+770*ky*(1152/1536)*1.0;
  for(let i=0;i<Math.ceil(ww/sw*1.05);i++){if(!FANW[i])FANW[i]={ph:Math.random()*6,up:0,nx:Math.random()*4,f:Math.floor(Math.random()*6)};const W=FANW[i];
   W.nx-=1/60;if(W.nx<=0){W.up=Math.random()<(0.12+ex*0.75)?rnd(0.6,1.6):0;W.nx=rnd(1,3.5)*(1-ex*0.6);}if(W.up>0)W.up-=1/60;
   const fr=W.up>0||ex>0.6?1:0,bob=Math.sin(t*(1.6+ex*5)+W.ph)*(1.2+ex*4)*ky,X=i*sw*0.86-sw*0.1;
   c.drawImage(F[fr],W.f*n,0,n,fh,X,yb-fh*scale+bob+44*ky,sw,fh*scale);}
  // бортики поверх ног болельщиков
  c.drawImage(im,0,578,im.width,70,0,top+578*ky,ww,70*ky);}
 // прожекторы: мягкие лучи на поле
 c.save();c.globalCompositeOperation='lighter';for(const [lx,ly,dir] of [[112,128,1],[1042,128,-1]]){const X=lx*kx,Y=top+ly*ky,flick=0.85+0.15*Math.sin(t*1.3+lx)+(ex>0.3?0.2*Math.sin(t*17+lx):0);
  const ang=Math.PI/2-dir*0.42+Math.sin(t*0.4+lx)*0.05,len=hh*0.85,sp=0.22;c.save();c.translate(X,Y);c.rotate(ang-Math.PI/2);const g=c.createLinearGradient(0,0,0,len);g.addColorStop(0,'rgba(255,248,210,'+(0.32*flick)+')');g.addColorStop(1,'rgba(255,248,210,0)');c.fillStyle=g;c.beginPath();c.moveTo(-30*kx,0);c.lineTo(30*kx,0);c.lineTo(len*sp,len);c.lineTo(-len*sp,len);c.closePath();c.fill();c.restore();
  c.globalAlpha=0.7*flick;c.drawImage(glowSpr('#fff6d0'),X-90*kx,Y-90*kx,180*kx,180*kx);c.globalAlpha=1;}
 // вспышки фотокамер
 const nF=ex>0.1?7:2;for(let i=0;i<nF;i++){const sd=Math.floor(t*(2+ex*5)+i*5.7),r1=((sd*9301+49297)%233280)/233280,r2=((sd*4271+1237)%233280)/233280;if(((t*(2+ex*5)+i*5.7)%1)>0.12)continue;c.globalAlpha=0.8;c.drawImage(glowSpr('#ffffff'),r1*ww-10,top+(360+r2*200)*ky-10,20,20);}
 c.restore();};

/* ---------- взрыв сильно разбитой машины ---------- */
carBoom=function(car){if(!G||G.gm==='ball'||car.dead||G.state!=='play')return;explode(car.x,car.y,1-car.idx,700);burst(car.x,car.y,40,'#ff8a2b',600,10,0.9);burst(car.x,car.y,30,'#3a3a3a',380,12,1.2,-80);G.shake=Math.max(G.shake,24);G.texts.push({x:car.x,y:car.y-120,s:'ВЗОРВАН!',col:'#ff4b4b',life:1.4});car.armor=0;car.inv=0;car.pending=true;SFX.boom();};

/* ---------- магазин суперсил ---------- */
openPowers=function(back){let h='<div class="ribbon"><img class="uii" src="assets/icons/i_fire.png">СУПЕРСИЛЫ ДЛЯ ФУТБОЛА</div><div class="sub">Каждую суперсилу можно применить 1 раз за матч. Бери с собой до 2-х.</div><div class="pwl">';
 PKEYS.forEach(k=>{const P=PW[k],own=PSg().own[k],eq=(PSg().eq||[]).includes(k);h+='<div class="pwr'+(eq?' on':'')+'" style="--c:'+P.c+'"><img src="assets/icons/i_'+P.ic+'.png"><div class="pwt"><b>'+P.n+'</b><small>'+P.d+'</small></div>'+(own?'<button class="pxbtn '+(eq?'red2':'grn2')+' pwb" data-k="'+k+'">'+(eq?'Снять':'Взять')+'</button>':'<button class="pxbtn yel2 pwbuy" data-k="'+k+'">'+P.p+' 🪙</button>')+'</div>';});
 popg(h+'</div><button class="pxbtn navy" style="padding:8px 18px;margin-top:8px" id="pwClose">Готово</button>');
 document.querySelectorAll('.pwbuy').forEach(b=>b.onclick=()=>{const k=b.dataset.k,P=PW[k];if(SAVE.coins<P.p){toast('Не хватает монет');try{uiSnd('ui_err',0.4);}catch(e){}return;}SAVE.coins-=P.p;PSg().own[k]=1;PSg().eq=(PSg().eq||[]).filter(x=>PSg().own[x]);if(PSg().eq.length<2)PSg().eq.push(k);save();try{uiSnd('ui_buy',0.5);}catch(e){}openPowers(back);});
 document.querySelectorAll('.pwb').forEach(b=>b.onclick=()=>{const k=b.dataset.k;PSg().eq=PSg().eq||[];if(PSg().eq.includes(k))PSg().eq=PSg().eq.filter(x=>x!==k);else{PSg().eq.push(k);if(PSg().eq.length>2)PSg().eq.shift();}save();try{uiSnd('ui_toggle',0.4);}catch(e){}openPowers(back);});
 $('pwClose').onclick=()=>{hide('popg');if(back)back();try{refreshMain();}catch(e){}};};
const st=document.createElement('style');st.textContent=`.pwl{display:flex;flex-direction:column;gap:8px;min-width:min(620px,86vw);max-height:56vh;overflow:auto;padding:4px}
.pwr{display:flex;align-items:center;gap:12px;padding:8px 12px;border:3px solid #0d0e18;border-radius:14px;background:linear-gradient(90deg,#2a2f62,#1d2048);box-shadow:inset 0 2px 0 #ffffff22}
.pwr.on{background:linear-gradient(90deg,color-mix(in srgb,var(--c) 45%,#2a2f62),#1d2048);box-shadow:inset 0 0 0 2px var(--c),0 0 14px color-mix(in srgb,var(--c) 60%,transparent)}
.pwr img{width:58px;height:46px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 3px 0 #0d0e18)}.pwt{flex:1;text-align:left;display:flex;flex-direction:column}.pwt b{font-size:17px;font-style:italic}.pwt small{font-size:12px;opacity:.85}
.pwr .pxbtn{padding:8px 14px;font-size:15px;min-width:96px}
.adu{padding:6px 10px!important;font-size:13px!important}.adm{font-weight:900;color:#ffd23f;font-size:13px}`;document.head.appendChild(st);

/* ---------- настоящие машины из игры: загрузка и карточка «Классика» ---------- */
function carCanvas(type,w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;try{drawCarTo(cv,type,lookUp(type,0),w/240,0);}catch(e){}return cv;}
FH_carCanvas=carCanvas;
function bootCars(){[['bCar','o_hotrod'],['bCar2','o_starter']].forEach(([id,t])=>{const el=document.getElementById(id);if(!el||!CARS[t])return;el.innerHTML='';const cv=carCanvas(t,160,84);cv.style.cssText='position:absolute;left:-16px;top:-18px;width:160px;height:84px;image-rendering:pixelated';el.appendChild(cv);const f=document.createElement('span');f.className='bfire';f.style.cssText='left:-14px;top:30px';el.appendChild(f);});}
/* машины на загрузке теперь готовые картинки в index.html — сразу новые, даже на слабом телефоне */
})();
/* кнопка суперсил в магазине */
(function(){const tb=document.querySelector('#shop .topbar');if(!tb||document.getElementById('sPw'))return;const b=document.createElement('button');b.id='sPw';b.className='pxbtn yel2';b.style.cssText='padding:6px 14px;font-size:min(2vw,17px);display:flex;align-items:center;gap:6px';b.innerHTML='<img src="assets/icons/i_fire.png" style="height:28px;image-rendering:pixelated">СУПЕРСИЛЫ ⚽';b.onclick=()=>{if(openPowers)openPowers(()=>{});};const t=tb.querySelector('.stitle');t.after(b);})();

;/* ==== net ==== */
/* ===== FALL HEAD — игра с другом по сети =====
 Подключение по КОДУ из 4 цифр. Хозяин создаёт игру и видит код, друг вводит код (или
 просто нажимает на игру в списке «рядом»).
 • Один Wi-Fi или точка доступа (интернет не нужен) — прямое соединение телефон↔телефон (в APK).
 • Через интернет из разных мест — бесплатный сервер-знакомство PeerJS, дальше напрямую (WebRTC).
 Хозяин считает физику, гость присылает нажатия и получает снимки мира. */
const NET={on:false,role:null,mode:null,pc:null,ctl:null,st:null,rin:null,seq:0,lastSeq:-1,snap:null,sfx:[],m:0,gm:-1,peer:null,lastSend:0,lastRx:0,hold:{a:0,p:0},ended:false,code:'',ws:null,tm:[]};
void 0;
const AB=()=>window.AndroidBridge&&AndroidBridge.lanHost?AndroidBridge:null;
const PJ={proto:'wss',host:'0.peerjs.com',key:'peerjs',pre:'fallhead-v2-'};
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
function netTimers(){NET.tm.forEach(t=>{clearTimeout(t);clearInterval(t);});NET.tm=[];}

/* ---- общий канал: отправка ---- */
function netSend(o){const s=JSON.stringify(o);try{if(NET.mode==='lan'){AB()&&AB().lanSend(s,false);return;}if(NET.ctl&&NET.ctl.readyState==='open')NET.ctl.send(s);}catch(e){}}
function netSendFast(o){netSendRaw(JSON.stringify(o));}
function netSendRaw(s){try{if(NET.mode==='lan'){AB()&&AB().lanSend(s,true);return;}const ch=NET.st&&NET.st.readyState==='open'?NET.st:null;if(ch&&ch.bufferedAmount<200000){
  /* прямое соединение: большой снимок сжимаем (6–8 КБ → ~1,5 КБ). Раньше он резался на 5–7 пакетов, и потеря любого губила весь снимок, а мобильная сеть забивалась */
  if(s.length>1000&&NET.pc&&!NET.pc.relay&&window.RL&&RL.canZ&&window.FH_inflate){if(zBusy>1)return;zBusy++;RL.zip(s).then(b=>{if(ch.readyState==='open')ch.send(b);}).catch(()=>{}).finally(()=>zBusy--);return;}
  ch.send(s);}}catch(e){}}
let zBusy=0;
/* нажатия гостя: через посредника шлём сразу при изменении, иначе не чаще 12 раз в секунду */
let inKey='',inAt=0;function netInput(o){if(NET.srv&&window.srvInput){srvInput(o);return;}const g=window.FH_pred&&FH_pred.pose?FH_pred.pose():null;if(rlOn&&rlOn()){const k=JSON.stringify(Object.assign({},o,{k:0})),n=performance.now();if(k===inKey&&n-inAt<(g?48:80))return;inKey=k;inAt=n;}else{const k=JSON.stringify(Object.assign({},o,{k:0})),n=performance.now();if(k===inKey&&n-inAt<30)return;inKey=k;inAt=n;}if(g)o.g=g;o.n=NET.outN=(NET.outN||0)+1;o.c=Math.round(FH_clk?FH_clk():performance.now());/* время нажатия по часам гостя — хозяин вернёт его в снимке */netSendFast(o);}
function myName(){return (SAVE.name||'ИГРОК').toUpperCase().slice(0,14);}

/* ---- приём из локальной сети (Android) ---- */
function netPump(){const B=AB();if(!B||(!NET.role))return;let s;try{s=B.lanPoll();}catch(e){return;}if(!s)return;
 const L=s.split('\n');let lastS=-1;for(let i=L.length-1;i>=0;i--)if(L[i].startsWith('{"t":"s"')){lastS=i;break;}
 for(let li=0;li<L.length;li++){const line=L[li];
  if(line.startsWith('{"t":"s"')&&li!==lastS)continue; // устаревшие снимки не разбираем
  if(line==='\u0001open'){
   if(NET.on&&NET.rc){NET.rc=0;NET.lastRx=performance.now();if(NET.role==='guest')netSend({t:'hello',name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)});toast('Связь восстановлена ✔');continue;} // тот же друг вернулся — игра продолжается
   if(NET.role==='host'){if(NET.on){NET.on=false;NET.peer=null;netTimers();} netUse('lan');continue;} // новый друг
   // гость: соединились по сети, но «подключено» только когда хозяин ответит
   NET.mode='lan';netSend({t:'hello',name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)});joinStatus('Соединяемся с другом… ⏳');
   const tm=setTimeout(()=>{if(!NET.on&&NET.role==='guest'){try{AB()&&AB().lanClose();AB()&&AB().lanDiscover(true);}catch(e){}joinFail('Друг не ответил — попробуй ещё раз');}},5000);NET.tm.push(tm);continue;}
  if(line==='\u0001close'){if(NET.mode==='lan'&&NET.on){if(!NET.rc){NET.rc=performance.now();toast('Связь прервалась — переподключаемся… 📶');}netRejoin();}continue;}
  if(line==='\u0001fail'){if(NET.on&&NET.rc){netRejoin();continue;}if(NET.role==='guest'&&!NET.on)joinFail('Не получилось подключиться к игре рядом');continue;}
  if(NET.mode!=='lan')continue;let m;try{m=JSON.parse(line);}catch(e){continue;}
  if(m.t==='busy'){joinFail('У друга уже идёт игра с кем-то');continue;}
  if(m.t==='hello'&&NET.role==='guest'&&!NET.on){NET.peer=m;netUse('lan');continue;}
  netOnMsg(m);}
}
void 0;
/* автопереподключение по Wi-Fi: гость сам стучится к тому же другу, хозяин ждёт; 15 с — потом выход */
function netRejoin(){if(NET.role!=='guest'||!NET.lanAddr)return;clearTimeout(NET.rjT);NET.rjT=setTimeout(()=>{if(NET.on&&NET.rc&&AB()){try{AB().lanJoin(NET.lanAddr.ip,NET.lanAddr.port|0);}catch(e){}}},900);}
setInterval(()=>{if(!NET.on||!NET.rc)return;const lim=NET.away?120000:NET.mode==='lan'?15000:45000,left=Math.ceil((lim-(performance.now()-NET.rc))/1000);
 if(left<=0){NET.rc=0;netLost();}else if(NET.mode==='rtc'&&G&&G.net&&performance.now()-NET.rc>1500)netBan(left);},500);
setInterval(()=>{try{netPump();}catch(e){}},60); // сообщения забираем и когда игра на паузе/в меню
/* игру свернули (звонок, ответ в WhatsApp): ставим паузу обоим и ждём друга до 2 минут, а не выкидываем */
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){NET.hidAt=performance.now();if(NET.on){if(G&&G.net&&!paused&&G.state!=='end'&&!NET.rc)togglePause();netSend({t:'away',v:1});}return;}
 const was=NET.hidAt?performance.now()-NET.hidAt:0;NET.lastRx=performance.now();NET.hidAt=0;
 if(NET.on&&!NET.rc){netSend({t:'away',v:0});
  if(NET.mode==='rtc'&&was>8000){const pc=NET.pc,t0=NET.lastRx;setTimeout(()=>{if(NET.pc===pc&&NET.on&&!NET.rc&&NET.lastRx<=t0)rtcDown(pc);},2500);}}
 else if(NET.role==='host'&&!NET.on&&was>3000){window.rlStop&&rlStop();hostRoom(1);} // пока хозяин отправлял ссылку, Safari мог закрыть комнату — открываем заново с тем же кодом
});
addEventListener('pagehide',e=>{if(NET.on&&!e.persisted)netSend({t:NET.role==='guest'&&NET.mode==='rtc'?'gone':'bye'});}); // гость закрыл/обновил страницу — хозяин держит комнату с тем же кодом

/* соединение установлено (первым сработавшим способом) */
function netUse(mode){if(NET.on)return;NET.mode=mode;NET.on=true;NET.lastRx=performance.now();
 if(mode==='lan'){pjClose();try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;}
 else{try{AB()&&AB().lanStopHost();AB()&&AB().lanDiscover(false);}catch(e){}pjClose(NET.role==='host'&&!(NET.pc&&NET.pc.relay));} // комната остаётся, только чтобы ответить третьему «занято»
 netTimers();
 netSend(helloMsg());
 // поддержка связи: пустое сообщение раз в секунду, чтобы не считать друга пропавшим в меню
 let tick=performance.now();
 NET.tm.push(setInterval(()=>{if(!NET.on)return;const now=performance.now();if(now-tick>3000)NET.lastRx=Math.max(NET.lastRx,now-1000);tick=now; // телефон «спал» — это не обрыв
  netSend({t:'ping'});if(NET.rc)return;const q=now-NET.lastRx;
  if(NET.away&&!(rlOn&&rlOn())){if(q>120000)netLost();}else if(NET.mode==='rtc'){if(q>4500)rtcDown(NET.pc);}else if(q>16000)netLost();},1000));
 netConnected();}

/* ---- обрыв интернет-соединения: мир замирает, комната с тем же кодом открывается снова, гость сам возвращается ---- */
function netBan(t){let b=$('netBan');if(!t){if(b)b.remove();return;}
 if(!b){b=document.createElement('div');b.id='netBan';b.innerHTML='<div class="nbc"><b>📶 Друг отключился</b><p>Ждём, вдруг вернётся: <i></i> сек</p><button class="pxbtn red2">Выйти в меню</button></div>';document.body.appendChild(b);
  b.querySelector('button').onclick=()=>{try{SFX.click();}catch(e){}toMenu();netBan('');};}
 b.querySelector('i').textContent=t;}
/* друг пропал, пока мы в комнате (бой не идёт) */
function netGone(){if($('wGone'))return;wifiPop('<div class="wbig" id="wGone" style="color:#ffd23f">📶 Друг отключился</div><div class="wsub">Ждём, пока вернётся…'+(NET.role==='host'?'<br>Код игры прежний: <b>'+NET.code+'</b>':'')+'</div>');}
function rtcDown(pc){if(!NET.on||NET.mode!=='rtc'||NET.rc||NET.pc!==pc)return;
 NET.rc=performance.now();NET.rin=null;NET.rcP=paused;if(G&&G.net)paused=true;
 NET.pc=null;NET.ctl=null;NET.st=null;try{pc&&pc.close();}catch(e){}
 if(!(G&&G.net))netGone(); // в бою окно «друг отключился» показываем, только если связь не вернулась за 1,5 с
 if(NET.role==='host')hostRoom(1);else guestRejoin();}
function rtcBack(){NET.rc=0;NET.away=false;NET.lastRx=performance.now();NET.ack=0;NET.snapN=0;netBan('');pjClose();if(G&&G.net)paused=NET.rcP;
 netSend(helloMsg());toast('Связь восстановлена ✔');
 if(NET.role==='host'){if(G&&G.net){netSend(startMsg());netSend({t:'pause',v:paused});}else{netSend({t:'lobby'});if($('wGone'))netLobby();}}else if($('wGone'))netGuestWait();}
/* версия игры: если у друга осталась открытой старая страница, управление и физика не совпадут — обновляем её сами */
const FH_V=(()=>{const s=document.querySelector('script[src*="net.js"]'),m=s&&/v=(\d+)/.exec(s.src);return m?m[1]:'';})();void 0;
let verRe='';
function verCheck(m){if(!FH_V||NET.rc||(G&&G.net))return;if(!m.v){toast('У друга старая версия — пусть закроет вкладку и откроет игру заново');return;}if(m.v===FH_V)return;
 if(m.v<FH_V){toast('Игра у друга обновляется…');
  if(NET.role==='guest'&&verRe!==m.v){verRe=m.v;const c=NET.code; // хозяин перезагрузится и откроет комнату с тем же кодом — сами заходим обратно (один раз)
   setTimeout(()=>{if((G&&G.net)||NET.on||$('menu').classList.contains('hide'))return;openWifi();$('wJoin').click();const i=$('wCodeIn');if(i)i.value=c;joinCode(c,{wait:60});},3500);}
  return;}
 let was='';try{was=sessionStorage.getItem('fh_up')||'';sessionStorage.setItem('fh_up',m.v);}catch(e){return;}if(was===m.v)return; // уже пробовали — не зацикливаемся
 toast('Вышла новая версия — обновляю…');const g=NET.role==='guest',c=NET.code;try{save();}catch(e){}setTimeout(()=>{if(G&&G.net){try{sessionStorage.removeItem('fh_up');}catch(e){}return;}/* друг успел начать бой — не выдёргиваем, обновимся в следующий раз */if(!g&&c)try{sessionStorage.setItem('fh_host',c);}catch(e){}location.href=location.origin+location.pathname+(g&&c?'?join='+c:'');},900);}
function helloMsg(){const o={t:'hello',v:FH_V,name:myName(),type:SEL.cars[0],lo:playerLoadout(SEL.cars[0],0)};if(FHW&&FHW.pack)o.mt=FHW.pack(o.type,o.lo);if(NET.role==='host')o.sid=NET.sid;return o;}
function startMsg(){return{t:'start',srv:NET.srv?1:0,m:NET.srv?NET.gm:NET.m,arena:Object.keys(ARENAS).find(k=>ARENAS[k]===G.A),names:G.names};}

function netReset(){IQ.q=[];IQ.base=null;IQ.dl=null;NET.away=false;NET.inN=0;netBan('');NET.rc=0;NET.ack=0;NET.on=false;NET.peer=null;NET.rin=null;NET.snap=null;NET.lastSeq=-1;NET.gm=-1;NET.sfx=[];NET.ended=false;netPre=null;}
function netShut(){NET.gen=(NET.gen||0)+1;netTimers();pjClose();try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;NET.ctl=null;NET.st=null;try{AB()&&AB().lanClose();}catch(e){}NET.mode=null;}
function netLost(){if(!NET.role)return;const was=NET.on;const inGame=G&&G.net;NET.role=null;netShut();netReset();
 if(inGame){paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);}
 hide('popg');hide('maps');if(!inGame){show('menu');refreshMain();}
 toast(was?'Связь с другом потеряна 📶':'Не удалось подключиться');}
function netClose(silent){if(NET.on)netSend({t:'bye'});const r=NET.role,pc=NET.pc;NET.role=null;
 // «пока» должно успеть уйти; закрываем именно ЭТО соединение — новое, созданное сразу после, не трогаем
 NET.pc=null;if(pc)setTimeout(()=>{try{pc.close();}catch(e){}},300);const lan=NET.mode==='lan'||AB();NET.gen=(NET.gen||0)+1;netTimers();pjClose();NET.ctl=null;NET.st=null;NET.mode=null;
 if(lan)setTimeout(()=>{if(!NET.role)try{AB()&&AB().lanClose();}catch(e){}},150);netReset();if(!silent&&r)toast('Отключено');}

/* ---- интернет: сервер-знакомство PeerJS + WebRTC ---- */
function pjClose(keepRelay){if(!keepRelay&&window.rlStop)rlStop();const w=NET.ws;NET.ws=null;if(w){try{w.onclose=null;w.close();}catch(e){}}}
function pjOpen(id,tok){return new Promise((res,rej)=>{let ws;try{ws=new WebSocket(PJ.proto+'://'+PJ.host+'/peerjs?key='+PJ.key+'&id='+encodeURIComponent(id)+'&token='+(tok||Math.random().toString(36).slice(2))+'&version=1.5.4');}catch(e){rej('noweb');return;}
 const to=setTimeout(()=>{try{ws.close();}catch(e){}rej('timeout');},9000);let ok=false;
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}
  if(!ok){if(m.type==='OPEN'){ok=true;clearTimeout(to);const hb=setInterval(()=>{try{ws.readyState===1&&ws.send('{"type":"HEARTBEAT"}');}catch(x){}},5000);ws.addEventListener('close',()=>clearInterval(hb));res(ws);}
   else if(m.type==='ID-TAKEN'){clearTimeout(to);rej('taken');}else if(m.type==='ERROR'){clearTimeout(to);rej('err');}return;}
  ws.onpj&&ws.onpj(m);};
 ws.onerror=()=>{if(!ok){clearTimeout(to);rej('neterr');}};ws.onclose=()=>{if(!ok){clearTimeout(to);rej('closed');}};});}
function pjSend(ws,type,dst,payload){try{ws.send(JSON.stringify({type,dst,payload}));}catch(e){}}
function waitIce(pc,ms){return new Promise(res=>{if(pc.iceGatheringState==='complete')return res();const t=setTimeout(res,ms||3000);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);res();}});});}
function rtcMake(){try{NET.pc&&NET.pc.close();}catch(e){}const pc=NET.pc=new RTCPeerConnection({iceServers:ICE});
 NET.ctl=pc.createDataChannel('ctl',{negotiated:true,id:0,ordered:true});
 NET.st=pc.createDataChannel('st',{negotiated:true,id:1,ordered:false,maxRetransmits:0});
 const onm=e=>{if(NET.pc===pc&&NET.mode==='rtc'){let m;try{m=JSON.parse(typeof e.data==='string'?e.data:FH_inflate(new Uint8Array(e.data)));}catch(x){return;}netOnMsg(m);}};
 NET.st.binaryType='arraybuffer';NET.ctl.onmessage=onm;NET.st.onmessage=onm;
 NET.ctl.onopen=()=>{if(NET.pc!==pc)return;if(NET.on&&NET.rc)rtcBack();else if(!NET.on)netUse('rtc');};
 NET.ctl.onclose=()=>{rtcDown(pc);};
 pc.onconnectionstatechange=()=>{if(NET.pc!==pc)return;const s=pc.connectionState;if(s==='failed'||s==='closed')rtcDown(pc);if(s==='failed'&&!NET.on&&NET.role==='guest')joinFail('Интернет-соединение не получилось. Попробуйте один Wi-Fi или точку доступа',1);};
 return pc;}

/* ---- окно ---- */
function wifiPop(inner,noClose){popg('<div class="ribbon"><img class="uii" src="assets/ui/multi.png">ИГРА ПО СЕТИ</div>'+inner+(noClose?'':'<button class="pxbtn red2" style="padding:8px 22px;margin-top:8px" id="wClose">Закрыть</button>'));
 const c=$('wClose');if(c)c.onclick=()=>{netClose(true);closePop();};}
function openWifi(){SFX.click();netClose(true);netShut();NET.role=null;
 wifiPop((window.FH_WEB?'<div class="wsub">Играйте откуда угодно: рядом или из разных городов.<br>Нужен интернет у обоих.</div>':'<div class="wsub">Друг рядом — будьте в одной Wi-Fi сети или включи на одном телефоне <b>точку доступа</b> (интернет не нужен).<br>Друг далеко — просто включите интернет и введите код.</div>')+
  '<div class="opt" style="gap:14px;margin-top:10px"><button class="pxbtn pur2 bb side" id="wHost"><span class="ti">🏠</span>Создать игру</button><button class="pxbtn navy bb side" id="wJoin"><span class="ti">🔗</span>Присоединиться</button></div>');
 $('wHost').onclick=wifiHost;$('wJoin').onclick=wifiJoin;}

/* ---- хозяин ---- */
function newCode(){const p=FH_preCode;FH_preCode=null;if(p)return p;return String(1000+Math.floor(Math.random()*9000));}
async function wifiHost(){SFX.click();netShut();netReset();NET.role='host';const code=NET.code=newCode();const B=AB();
 wifiPop('<div class="wsub">Твой код игры:</div><div class="wcodeBig" id="wCode">'+code.split('').map(d=>'<i>'+d+'</i>').join('')+'</div>'+
  '<div class="wstat" id="wLan">'+(B?'📶 Wi-Fi / точка доступа: <b>ждём друга…</b>':'')+'</div>'+
  '<div class="wstat" id="wNetS">🌐 Интернет: <b>подключаемся…</b></div>'+
  '<div class="wsub small">Друг жмёт «Присоединиться» — игра появится у него в списке. Или пусть введёт код <b>'+code+'</b>.</div>');
 if(B){try{const r=JSON.parse(B.lanHost(code,myName()));if(r.ok){const e=$('wLan');if(e&&r.ip)e.innerHTML+='<small> (адрес: '+r.ip.split(',')[0]+')</small>';}else{const e=$('wLan');if(e)e.innerHTML='📶 Wi-Fi: <b>не включён</b> — включи Wi-Fi или точку доступа';}}catch(e){}}
 NET.tok=Math.random().toString(36).slice(2)+Date.now().toString(36);NET.sid=Math.random().toString(36).slice(2);NET.roomOk=false;
 hostRoom(0);
}
/* интернет-комната с кодом игры: сама открывается снова, если связь с сервером пропала (тот же код, тот же ключ) */
async function hostRoom(n){const gen=NET.gen,my=NET.roomN=(NET.roomN||0)+1;const alive=()=>NET.role==='host'&&NET.gen===gen&&NET.roomN===my&&(!NET.on||NET.rc);
 const say=t=>{const e=$('wNetS');if(e)e.innerHTML='🌐 Интернет: <b>'+t+'</b>';};if(!alive())return;pjClose(1);if(window.rlHost)rlHost(NET.code);
 try{if(window.FH_FORCE_RELAY)throw 'force';const ws=await pjOpen(PJ.pre+NET.code,NET.tok);if(!alive()){try{ws.close();}catch(e){}return;}
  NET.ws=ws;NET.roomOk=true;say('готово, ждём друга…');ws.onpj=m=>hostOffer(ws,m);
  const down=()=>{if(NET.ws===ws&&alive()){NET.ws=null;say('переподключаемся…');setTimeout(()=>{if(alive())hostRoom(n+1);},1000);}};
  ws.addEventListener('close',down);if(ws.readyState>1)down();}
 catch(err){if(!alive())return;
  if(err==='taken'&&!NET.roomOk&&!AB()){NET.code=newCode();const cb=$('wCode');if(cb)cb.innerHTML=NET.code.split('').map(d=>'<i>'+d+'</i>').join('');
   const hb=[...document.querySelectorAll('#popgIn .wsub.small b')].pop();if(hb)hb.textContent=NET.code;hostRoom(n+1);return;}
  if(!window.FH_FORCE_RELAY&&!(window.rlHost&&/ждём|соедин/i.test(($('wNetS')||{}).textContent||'')))say('нет связи — пробуем ещё…'+(AB()?' (по Wi-Fi/точке доступа играть можно)':''));setTimeout(()=>{if(alive())hostRoom(n+1);},window.FH_FORCE_RELAY?600000:20000);}}
async function hostOffer(ws,m){if(m.type!=='OFFER'||NET.role!=='host'||(NET.on&&!NET.rc))return;const rj=m.payload&&m.payload.rj;
 if(NET.on&&NET.rc&&rj!==NET.sid){ // друг перезагрузил страницу и зашёл по коду заново — начинаем с выбора режима
  netTimers();NET.on=false;netReset();netToMenu();}
 try{const pc=rtcMake();await pc.setRemoteDescription(m.payload.sdp);await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc,2500);if(NET.pc!==pc)return;pjSend(ws,'ANSWER',m.src,{sdp:pc.localDescription});}catch(x){}}
function netToMenu(){if(!(G&&G.net))return;paused=false;hide('pause');hide('over');hide('maps');show('menu');try{refreshMain();}catch(e){}startMatch(true);}

/* ---- гость ---- */
function wifiJoin(){SFX.click();netShut();netReset();NET.role='guest';const B=AB();
 wifiPop((B?'<div class="wsub">Игры рядом (один Wi-Fi или точка доступа):</div><div class="wlist" id="wList"><div class="wsub small">Ищем… ⏳</div></div>':'')+
  '<div class="wsub">'+(B?'Нет в списке? ':'')+'Введи код, который видит друг:</div>'+
  '<div class="wbtns"><input class="pxin wcodein" id="wCodeIn" inputmode="numeric" maxlength="15" placeholder="0000" autocomplete="off"><button class="pxbtn yel2 wsm" id="wGo">Подключиться</button></div><div class="wsub small" id="wJs"></div>');
 const go=()=>{const v=($('wCodeIn').value||'').trim();if(!v){toast('Введи код');return;}joinCode(v);};
 $('wGo').onclick=go;$('wCodeIn').onkeydown=e=>{if(e.key==='Enter')go();};
 if(B){try{B.lanDiscover(true);}catch(e){}
  const upd=()=>{if(NET.role!=='guest'||NET.on)return;let L=[];try{L=JSON.parse(B.lanList());}catch(e){}NET.found=L;const box=$('wList');if(!box)return;
   const key=L.map(g=>g.ip+g.code).join();if(box.dataset.k===key)return;box.dataset.k=key;
   box.innerHTML=L.length?L.map((g,i)=>'<button class="pxbtn grn2 wgame" data-i="'+i+'"><span>'+(g.name||'ИГРОК')+'</span><small>код '+g.code+'</small></button>').join(''):'<div class="wsub small">Ищем… ⏳ Друг должен нажать «Создать игру»</div>';
   box.querySelectorAll('.wgame').forEach(b=>b.onclick=()=>{const g=L[+b.dataset.i];if(g)joinLan(g);});};
  upd();NET.tm.push(setInterval(upd,600));}
}
function joinStatus(t){const e=$('wJs');if(e)e.innerHTML=t;}
function joinFail(msg,soft){if(NET.on||NET.role!=='guest')return;if(soft&&window.rlTrying&&rlTrying())return;NET.offN=(NET.offN||0)+1; /* поиск окончен: старые таймеры больше не меняют текст */try{NET.pc&&NET.pc.close();}catch(e){}NET.pc=null;pjClose();joinStatus('<b style="color:#ff8a8a">'+msg+'</b>');toast(msg);}
function joinLan(g){SFX.click();NET.lanAddr={ip:g.ip,port:g.port|0};joinStatus('Подключаемся к '+(g.name||'другу')+'… ⏳');try{AB().lanJoin(g.ip,g.port|0);}catch(e){joinFail('Ошибка подключения');}}
async function joinCode(v,opt){SFX.click();const B=AB();
 // IP-адрес вручную (запасной вариант)
 if(/^\d{1,3}(\.\d{1,3}){3}$/.test(v)){if(!B){joinFail('Адрес работает только в приложении');return;}joinLan({ip:v,port:47778,name:v});return;}
 const code=v.replace(/\D/g,'');if(code.length!==4){toast('Код — это 4 цифры');return;}
 // сначала ищем среди игр рядом
 const near=(NET.found||[]).find(g=>g.code===code);if(near){joinLan(near);return;}
 joinStatus('Ищем игру '+code+'… ⏳');
 if(B){await new Promise(r=>setTimeout(r,1300));if(NET.on||NET.role!=='guest')return;let L=[];try{L=JSON.parse(B.lanList());}catch(e){}const g=L.find(g=>g.code===code);if(g){joinLan(g);return;}}
 // через интернет
 NET.code=code;NET.waited=0;NET.waitTo=opt&&opt.wait?performance.now()+opt.wait*1000:0;guestOffer(false);
}
/* гость стучится в комнату. rj — возвращение после обрыва */
async function guestOffer(rj){const code=NET.code,gen=NET.gen,my=NET.offN=(NET.offN||0)+1;const alive=()=>NET.role==='guest'&&NET.gen===gen&&NET.offN===my&&(rj?NET.rc:!NET.on);
 const again=ms=>{if(alive())setTimeout(()=>{if(alive())guestOffer(rj);},ms);};
 const fail=(msg,end)=>{if(!alive())return;if(!end&&window.rlTrying&&rlTrying())return;if(rj){again(1500);return;}
  if(NET.waitTo>performance.now()){NET.waited=1;joinStatus('Ждём, пока друг вернётся в игру… ⏳');again(2000);return;} // пришли по ссылке, а хозяин ещё в мессенджере
  joinFail(msg);};
 pjClose();const tEnd=performance.now()+(rj?12000:18000);if(window.rlGuest){rlGuest(code,rj,alive);
  // общий срок: пока ищем через посредника, ошибки прямого соединения не показываем
  NET.tm.push(setTimeout(()=>{if(alive())fail('Игра с кодом '+code+' не найдена. Проверь код и чтобы у друга было открыто окно с кодом',1);},tEnd-performance.now()));
  // быстрые честные ответы: кода точно нет / нет интернета
  if(!rj)NET.tm.push(setTimeout(()=>{if(!alive()||rlFound())return;const n=rlOpen(),P=NET.pc;if(n&&!(P&&P.remoteDescription))fail('Игра с кодом '+code+' не найдена. Проверь код',1);else if(!n&&NET.pjBad===my)fail('Нет связи с интернетом',1);},7200));}
 let ws;try{if(window.FH_FORCE_RELAY)throw 'force';ws=await pjOpen('fhg-'+Math.random().toString(36).slice(2,10));}catch(e){NET.pjBad=my;fail(AB()?'Игра с таким кодом не найдена рядом, а интернета нет':'Нет интернета');return;}
 if(!alive()){try{ws.close();}catch(e){}return;}
 NET.ws=ws;if(!rj&&!NET.waited)joinStatus('Ищем друга… ⏳');
 const pc=rtcMake();await pc.setLocalDescription(await pc.createOffer());await waitIce(pc,3000);if(NET.pc!==pc||!alive())return;
 ws.onpj=async m=>{if(m.type==='ANSWER'&&NET.pc===pc){try{await pc.setRemoteDescription(m.payload.sdp);}catch(e){}}else if(m.type==='EXPIRE'||m.type==='ERROR'){NET.expd=my;fail('Игра с кодом '+code+' не найдена');}};
 const pl={sdp:pc.localDescription,type:'data',connectionId:'fh'+Date.now()};if(rj)pl.rj=NET.sid||'-';pjSend(ws,'OFFER',PJ.pre+code,pl);
 if(!window.rlGuest)NET.tm.push(setTimeout(()=>{if(NET.pc===pc)fail('Игра с кодом '+code+' не отвечает. Проверь код');},rj?8000:16000));}
function guestRejoin(){if(NET.role==='guest'&&NET.rc&&NET.mode==='rtc')guestOffer(true);}

/* ---- после подключения: хозяин выбирает режим ---- */
const NET_MODES=[['classic','КЛАССИКА','assets/ui2/i_fight.png'],['ball','ФУТБОЛ','assets/modes/ball.png'],['koth','ЦАРЬ ГОРЫ','assets/modes/flag.png'],['time','НА ВРЕМЯ','assets/modes/hourglass.png']];
function netConnected(){try{SFX_RAW.pick&&SFX_RAW.pick();}catch(e){}
 if(NET.role==='host'){const w=()=>{if(!NET.on)return;if(!NET.peer){NET.tm.push(setTimeout(w,100));return;}toast('Друг подключился: '+(NET.peer.name||'')+' 🎉');netLobby();};w();}
 else netGuestWait();}
function netLobby(){if(!NET.on)return;if(G&&G.net&&!G.demo&&G.state!=='end'&&$('over').classList.contains('hide')&&$('menu').classList.contains('hide'))return; /* бой уже идёт — окно комнаты поверх него не нужно */if(NET.rc){netGone();return;}netSend({t:'lobby'});const via=NET.mode==='lan'?'📶 по Wi-Fi':rlOn&&rlOn()?'🌐 через сервер':'🌐 напрямую';
 wifiPop('<div class="wbig">✔ '+(NET.peer&&NET.peer.name||'ДРУГ')+' в игре!</div><div class="wsub small">'+via+'</div><div class="wsub">Выбери режим:</div><div class="wmodes">'+
  NET_MODES.map(([k,n,ic])=>'<button class="pxbtn '+(SEL.gm===k?'yel2':'navy')+' wmode" data-k="'+k+'"><img src="'+ic+'" onerror="this.style.display=\'none\'"><span>'+n+'</span></button>').join('')+'</div>');
 document.querySelectorAll('.wmode').forEach(b=>b.onclick=()=>{SFX.click();SEL.gm=b.dataset.k;hide('popg');openMaps('net');});}
function netGuestWait(){if(G&&G.net&&NET.gm===G.netM&&G.state!=='end')return; /* бой уже идёт — окно ожидания поверх него не нужно */wifiPop('<div class="wbig">✔ Подключено!</div><div class="wsub">Друг выбирает режим и карту…<br>Твоя машина — та, что выбрана в гараже.</div>');}
{const _tp=togglePause;togglePause=function(fromNet){if(NET.rc&&!fromNet&&G&&G.net)return;return _tp.apply(this,arguments);};} // пока восстанавливаем связь — пауза не переключается
/* «Назад» с выбора карты — в комнату к другу, а не разрыв связи */
{const mb=$('mBack'),_mb=mb.onclick;mb.onclick=function(){if(mapMode==='net'&&NET.on){hide('maps');show('menu');refreshMain();netLobby();return;}return _mb.apply(this,arguments);};}
/* «Меню» после матча по сети — назад в комнату, а не разрыв */
{const _tm=toMenu;toMenu=function(){if(window.srvStop)srvStop();if(G&&G.net&&NET.on&&(NET.rc||NET.away)){NET.rc=0;netClose(true);netBan('');const r=_tm.apply(this,arguments);hide('popg');hide('maps');toast('Ты вышел из игры с другом');return r;} // друг ушёл — выходим сразу в главное меню
 if(G&&G.net&&NET.on){paused=false;hide('pause');hide('over');show('menu');refreshMain();startMatch(true);if(NET.role==='host')netLobby();else{NET.gm=-1;NET.snap=null;netSend({t:'leave'});netGuestWait();}return;}return _tm.apply(this,arguments);};}

function netOnMsg(m){NET.lastRx=performance.now();
 switch(m.t){
  case 'ping':break;
  case 'dg':NET.dg=m;NET.dgAt=performance.now();break; // как дела на телефоне друга
  case 'hello':NET.peer=m;verCheck(m);if(NET.role==='guest'&&m.sid)NET.sid=m.sid;break;
  case 'away':NET.away=!!m.v;toast(m.v?'Друг свернул игру — ждём его… 📱':'Друг вернулся ✔');break;
  case 'leave':if(NET.role==='host'&&G&&G.net){if(window.srvStop)srvStop();netToMenu();toast('Друг вышел в меню');netLobby();}break;
  case 'lobby':if(NET.role==='guest'){if(G&&G.net){paused=false;hide('pause');hide('over');show('menu');try{refreshMain();}catch(e){}startMatch(true);}netGuestWait();}break;
  case 'in':if(m.n&&NET.inN&&m.n<NET.inN)break;NET.inN=m.n||0;if(typeof m.c==='number')inPush(m);else NET.rin=m;if(m.k>0)NET.ack=m.k;break;
  case 's':if(NET.role==='guest'){if(m.m!==NET.gm||m.q<=NET.lastSeq)return;NET.lastSeq=m.q;NET.snap=m;niPush(m);}break;
  case 'start':if(NET.role==='guest')netGuestStart(m);break;
  case 'pause':if(document.hidden&&!m.v){netSend({t:'pause',v:true});break;}if(G&&G.net&&paused!==m.v)togglePause(true);break; // свёрнутую игру нельзя «продолжить» с другого телефона
  case 'again':if(NET.role==='host'&&G&&G.state==='end')netAgain();break;
  case 'gone':if(NET.role==='host')rtcDown(NET.pc);break;
  case 'bye':NET.on=false;netLost();break;
 }
}

/* нажатия гостя применяем по ИХ часам: связь дрожит, но каждое нажатие действует ровно столько, сколько гость держал кнопку.
 Поэтому предсказание на телефоне гостя совпадает с боем хозяина, и машину не дёргает */
const IQN=()=>({q:[],base:null,jit:0,dl:null,at:0,rin:null}),IQ=IQN(),IQS=[IQN(),IQ]; // [создатель комнаты, друг]: на сервере нажатия обоих приходят одинаково
function inPush(m,i){const Q=IQS[i==null?1:i],n=performance.now(),d=n-m.c;if(Q.base===null||Math.abs(d-Q.base)>3000||n-Q.last>4000){Q.q=[];Q.base=d;Q.jit=15;Q.dl=d+15;Q.at=n;}
 Q.last=n;Q.base=Math.min(Q.base+0.05,d);Q.jit=Math.max(Q.jit*0.994,Math.min(130,d-Q.base));Q.q.push(m);if(Q.q.length>80)Q.q.shift();}
function netRin(i){const Q=IQS[i==null?1:i],n=performance.now();if(Q.dl===null)return Q===IQ&&NET.rin||{};const w=Q.base+Math.min(130,Q.jit*0.9+4),fd=Math.min(100,n-Q.at);Q.at=n;Q.dl+=Math.max(-fd*0.03,Math.min(fd*0.08,w-Q.dl));
 while(Q.q.length&&Q.q[0].c+Q.dl<=n)Q.rin=Q.q.shift();if(Q!==IQ)return Q.rin||{};NET.rin=Q.rin||NET.rin;return NET.rin||{};}
void 0;
/* хозяин принимает положение машины гостя: он сам её ведёт. Подтягиваем за 2–3 сообщения, чтобы и у хозяина она шла ровно */
let gpD=null;const HS=NET.hs={x:0,y:0,a:0,vx:0,vy:0,va:0,t:0};
FH_hs=()=>hsRun();function hsRun(){const n=performance.now(),dt=Math.min(.1,(n-HS.t)/1000);HS.t=n;if(!(dt>0))return;const w=2/.16,e=Math.exp(-w*dt);for(const [p,v] of [['x','vx'],['y','vy'],['a','va']]){const x=HS[p],u=HS[v],q=u+w*x;HS[p]=(x+q*dt)*e;HS[v]=(u-w*q*dt)*e;}}
{const _r=render;render=function(){const c=G&&G.net&&G.net.role==='host'&&!NET.srv&&G.cars&&G.cars[1];if(!c||c.dead||G.state!=='play'){HS.x=HS.y=HS.a=HS.vx=HS.vy=HS.va=0;return _r.apply(this,arguments);}
 hsRun();const x=c.x,y=c.y,a=c.a;c.x+=HS.x;c.y+=HS.y;c.a+=HS.a;try{return _r.apply(this,arguments);}finally{c.x=x;c.y=y;c.a=a;}};}
netPose=function(car){const r=NET.rin,g=r&&r.g;if(!g||g===gpD||!car||car.dead||G.state!=='play'||NET.srv)return;gpD=g;if((g[7]|0)!==(car.ev|0))return;
 const e=Math.max(0,Math.min(180,performance.now()-IQ.dl-g[0]))/1000,x=g[1]+g[4]*e,y=g[2]+g[5]*e,a=g[3]+g[6]*e,dx=x-car.x,dy=y-car.y,d=Math.hypot(dx,dy);if(!(d<230))return;
 /* бой считаем по точному месту, а на экране разница тает мягко, вместе со скоростью (HS — поправка картинки) */
 const da=Math.atan2(Math.sin(a-car.a),Math.cos(a-car.a));hsRun();HS.x-=dx;HS.y-=dy;HS.a-=da;HS.vx-=g[4]-car.vx;HS.vy-=g[5]-car.vy;HS.va-=g[6]-car.w;if(Math.hypot(HS.x,HS.y)>300)HS.x=HS.y=HS.vx=HS.vy=0;
 car.x=x;car.y=y;car.a+=da;car.vx=g[4];car.vy=g[5];car.w=g[6];NET.gpE=(NET.gpE||0)*.97+d*.03;};
{const _d=damage;let last=0;damage=function(car,amt){const r=_d.apply(this,arguments);if(amt>.05&&car&&G&&!G.pred&&G.net&&G.net.role==='host'&&car.idx===1&&!car.dead&&!(Math.abs(G.time-(car.evT==null?-9:car.evT))<.12)){car.evT=G.time;car.ev=(car.ev|0)+1;}return r;};}
/* сильный толчок без урона (приём соперника, крюк-леденец): гость его сам не видел, поэтому один раз берёт движение у хозяина */
{const bump=(f,m)=>function(){const c=G&&!G.pred&&G.net&&G.net.role==='host'&&G.state==='play'&&G.cars?G.cars[1]:null;if(!c||c.dead)return f.apply(this,arguments);const x=c.vx,y=c.vy,e=c.ev|0,r=f.apply(this,arguments);
  if((c.ev|0)===e&&!c.dead&&Math.hypot(c.vx-x,c.vy-y)>m&&!(Math.abs(G.time-(c.evT==null?-9:c.evT))<.12)){c.evT=G.time;c.ev=e+1;}return r;};
 usePerk=bump(usePerk,140);perkStep=bump(perkStep,300);W2step=bump(W2step,300);}

/* ---- хозяин ---- */
const SNAP_SKIP=new Set(['on','d','dOC','dOCv','A','arena','kin','kc','bot','loadout','net','names','amb','flakes','tut','xpg','earned']);
function snapRep(k,v){if(k==='earned'||k==='xpg')return undefined;/* монеты у каждого свои */if(k==='on'&&v&&typeof v==='object'&&v.circles)return v.idx;/* к кому прилипла бомба/гарпун — номер машины */if(SNAP_SKIP.has(k)&&(v===null||typeof v==='object'||typeof v==='string'))return undefined; /* числа с тем же именем нужны: у пресса на «Заводе» есть своё поле bot — без него у гостя обрывался каждый кадр */if(typeof v==='number')return Math.round(v*100)/100;
 if(k==='circles'&&NET.snapN>8&&(NET.snapN%8)!==1)return undefined; // форма машины меняется редко — раз в ~0.25 с
 if(k==='parts'&&Array.isArray(v)){const M=rlOn&&rlOn()?14:45;if(v.length>M)return v.slice(-M);} // искры/пыль — только свежие
 if(v&&typeof v==='object'&&(v instanceof HTMLCanvasElement||v instanceof HTMLImageElement||(window.OffscreenCanvas&&v instanceof OffscreenCanvas)))return undefined;return v;}
function netHostStart(){
 if(NET.on&&NET.rc){toast('Друг отключился — ждём, пока вернётся');hide('maps');show('menu');netGone();return;}
 if(!NET.on||!NET.peer){toast('Друг не подключён');openWifi();return;}
 if(window.srvStart&&srvStart())return; // бой считает сервер, оба телефона в равных условиях
 netHostLocal();}
function netHostLocal(){if(window.srvStop)srvStop();
 netPre=g=>{g.net={role:'host'};g.tut=false;g.names=[myName(),(NET.peer.name||'ДРУГ').toUpperCase()];if(g.names[0]===g.names[1])g.names=g.names.map((n,i)=>n+' '+(i+1)); // одинаковые имена — чтобы было ясно, кто победил
 
  if(NET.peer.type&&CARS[NET.peer.type]){g.carTypes[1]=NET.peer.type;g.loadout[1]=NET.peer.lo?JSON.parse(JSON.stringify(NET.peer.lo)):g.loadout[1];/* копия: футбол снимает оружие, а у друга оно должно остаться на следующий бой */}};
 NET.m++;NET.snapN=0;NET.rin=null;startGame('pvp');netSend(startMsg());
}
function netAgain(){
 if(NET.role==='host'){if(window.srvStart&&srvStart()){hide('over');return;}hide('over');if(NET.srv||(G&&G.net&&G.net.role!=='host')){netHostLocal();return;}NET.m++;NET.snapN=0;NET.rin=null;paused=false;startMatch(false);netSend(startMsg());}
 else{netSend({t:'again'});toast('Ждём друга… 📶');}
}
function netHostSend(){
 if(!NET.on||NET.role!=='host'||NET.rc)return;const now=performance.now();
 const RL=rlOn&&rlOn(),un=NET.ack?NET.seq-NET.ack:99,
  /* прямая связь и друг успевает: снимок в каждом кадре (60 в секунду вместо 30) — друг видит бой на несколько миллисекунд свежее и поправки мельче. Чуть что не так — сразу обычные 30 */
  quick=!RL&&un<(NET.fast?16:7)&&!(NET.st&&NET.st.bufferedAmount>3000);NET.fast=quick;if(now-NET.lastSend<(RL?58:quick?13:28))return; // через посредника — 15 снимков в секунду, плавность дорисовывает гость
 /* далёкий друг или мобильная сеть: снимки ещё в пути, и это нормально. Раньше уже при 6–12 неподтверждённых (задержка ~0,37 с) поток падал до 4 снимков в секунду —
    у друга «моментами» всё дёргалось и замирало. Теперь по-настоящему притормаживаем, только если друг отстал больше чем на секунду, и то до 8 в секунду */
 if(NET.ack&&NET.seq-NET.ack>(RL?18:34)&&now-NET.lastSend<125)return;
 // связь просела и прошлые снимки ещё не ушли — новые не копим в очередь, иначе друг видит бой с нарастающим опозданием
 if(NET.st&&NET.st.bufferedAmount>(RL?6000:40000)&&now-NET.lastSend<600)return;
 NET.lastSend=now;NET.snapN=(NET.snapN||0)+1;
 let s;try{s=JSON.stringify(G,snapRep);}catch(e){return;}
 const sfx=NET.sfx.length?JSON.stringify(NET.sfx):'[]';NET.sfx=[];
 const msg='{"t":"s","m":'+NET.m+',"T":'+Math.round(now)+(IQ.dl!==null?',"c":'+Math.round(now-IQ.dl):'')+',"q":'+(++NET.seq)+',"x":'+sfx+',"g":'+s+'}';
 netSendRaw(msg);
}

/* ---- гость ---- */
function netGuestStart(m){
 if(window.srvStop&&!m.srv)srvStop();if(G&&G.net&&G.netM===m.m&&NET.gm===m.m){hide('popg');return;} // тот же матч после восстановления связи
 if(window.FH_pred)FH_pred.reset();NET.gm=m.m;NET.lastSeq=-1;NET.snap=null;NET.ended=false;NET.pendStart=m;
 paused=false;audio();goFull();['menu','popg','maps','over','pause','garage','shop','settings','modes'].forEach(i=>{if($(i))hide(i);});
}
/* плавность: у каждого снимка есть метка времени хозяина. Гость складывает снимки в очередь и показывает их ровно по часам
 с небольшим запасом (запас сам подстраивается под связь). Снимок пришёл раньше или позже — движение всё равно ровное */
const NI={buf:[],off:null,jit:0,iv:33,dl:45,pt:0,m:-1,la:0,rl:0};
const niPose=o=>[o.x,o.y,o.a||0,o.vx||0,o.vy||0,o.w||0,o.grounded>0?1:0];
function niPush(m){const g=m.g;if(!g||!g.cars)return;const now=performance.now();if(NI.m!==m.m||now-NI.la>1500){NI.buf=[];NI.off=null;NI.pt=0;NI.m=m.m;}NI.la=now;
 const T=typeof m.T==='number'?m.T:now,d=now-T,L=NI.buf[NI.buf.length-1];if(L&&T<=L.T)return;
 NI.off=NI.off===null?d:Math.min(NI.off+0.15,d);NI.jit=Math.max(NI.jit*0.985,Math.min(200,d-NI.off));if(L&&T-L.T<300)NI.iv+=(T-L.T-NI.iv)*0.15;
 NI.buf.push({T,c:g.cars.map(niPose),h:(g.heads||[]).map(niPose),b:g.ball?[niPose(g.ball)]:[]});if(NI.buf.length>14)NI.buf.shift();}
function niStep(){const B=NI.buf;if(!B.length||NI.off===null)return;const now=performance.now(),want=Math.min(230,NI.iv+NI.jit*0.85+6),fd=Math.min(100,now-(NI.rl||now));NI.rl=now;
 NI.dl+=Math.max(-fd*0.06,Math.min(fd*0.12,want-NI.dl)); // запас меняем плавно — глазу незаметно
 const pt=NI.pt=Math.max(NI.pt,now-NI.off-NI.dl);let k=B.length-1;while(k>0&&B[k].T>pt)k--;const A=B[k],C=B[k+1],go=!paused&&(G.state==='play'||G.state==='ko');
 const q=C?Math.max(0,Math.min(1,(pt-A.T)/(C.T-A.T))):0,e=!C&&go?Math.max(0,Math.min(0.1,(pt-A.T)/1000))*(G.timeScale||1):0;
 const S=(list,f)=>(list||[]).forEach((o,i)=>{const a=A[f][i],c=C&&C[f][i];if(!o||!a)return;
  if(c){if(Math.hypot(c[0]-a[0],c[1]-a[1])>320){const z=q<0.5?a:c;o.x=z[0];o.y=z[1];o.a=z[2];return;}let da=c[2]-a[2];if(Math.abs(da)>2.5)da=Math.atan2(Math.sin(da),Math.cos(da));o.x=a[0]+(c[0]-a[0])*q;o.y=a[1]+(c[1]-a[1])*q;o.a=a[2]+da*q;}
  else{o.x=a[0]+a[3]*e;o.y=a[1]+(a[6]?0:a[4]*e);o.a=a[2]+(a[6]||Math.abs(a[5])>12?0:a[5]*e);}});
 S(G.cars,'c');S(G.heads,'h');if(G.ball)S([G.ball],'b');}
function applySnap(sn){
 const s=sn.g;{const o=G&&G.net&&G.netM===sn.m&&G.cars||[];if(!s.cars||s.cars.some((c,i)=>!c.circles&&!(o[i]&&o[i].type===c.type&&o[i].circles)))return;} // без формы машин рисовать нечего — ждём следующий снимок
 if(!G||!G.net||G.netM!==sn.m){const st=NET.pendStart||{};const A=ARENAS[st.arena]||ARENAS.stadium;
  G={net:NET.srv?{role:'guest',me:NET.role==='host'?0:1}:{role:'guest'},netM:sn.m,names:st.names||['ДРУГ','Я'],A,arena:buildArena(A),demo:false,mode:'pvp',cars:[],parts:[],texts:[],amb:[],flakes:[],earned:0,kos:0,xpg:0};NET.ended=false;['popg','pause','over','maps','menu'].forEach(hide);}
 const old=G.cars||[];
 const cars=s.cars.map((c,i)=>{c.d=CARS[c.type];const o=old[i];if(o&&o.type===c.type){if(o.dOC){c.dOC=o.dOC;c.dOCv=o.dOCv;}if(!c.circles&&o.circles)c.circles=o.circles;}return c;});
 for(const k in s)if(k!=='cars')G[k]=s[k];
 G.cars=cars;G.demo=false;
 for(const e of G.w2||[])if(e&&typeof e.on==='number')e.on=cars[e.on]||null;
 // сальто своей машины: монеты получает тот, кто крутил
 {if(NET.srv)G.kos=(G.score||[0,0])[netMe()];const c=cars[netMe()],r=c?Math.abs(c.airRot||0):0,n=Math.floor((NET.air||0)/5.6);if(c&&!c.dead&&G.state==='play'&&r<1&&n>0&&c.touch>0){stat('flips',n);earn(n);}NET.air=r;}
 try{hzBuild();}catch(e){}
 if(!G.camInit){G.camInit=1;updateCam(0,true);}
 (sn.x||[]).forEach(([k,a])=>{try{SFX_RAW[k]&&SFX_RAW[k].apply(null,a);}catch(e){}});
}
function netGuestFrame(rdt){
 let sn=null;if(NET.snap){sn=NET.snap;NET.snap=null;applySnap(sn);if(!G||G.netM!==sn.m)sn=null;}
 if(!G||!G.cars||!G.cars.length)return;
 // ввод: короткие нажатия держим минимум 120 мс, чтобы не потерялись
 const now=performance.now(),a=actionInput(0),p=perkInput(0);if(a)NET.hold.a=now+120;if(p)NET.hold.p=now+120;
 if(pressed('0T'))NET.hold.t=now+120;const inp={t:'in',k:NET.lastSeq,q:!paused&&(pressed('0T')||now<(NET.hold.t||0)),i:paused?0:playerInput(0),a:!paused&&(a||now<NET.hold.a),p:!paused&&(p||now<NET.hold.p),f:!paused&&flipInput(0)?1:0,j:!paused&&!!(jumpInput&&jumpInput(0)),w0:!paused&&!!(FH_pwInput&&G&&G.gm==='ball'&&FH_pwInput(0,0)),w1:!paused&&!!(FH_pwInput&&G&&G.gm==='ball'&&FH_pwInput(0,1)),b:!paused&&boostInput(0)};if(window.FH_predInput)FH_predInput({i:inp.i,a:inp.a,p:inp.p,f:inp.f,j:inp.j,b:inp.b,q:inp.q});netInput(inp);
 if(window.FH_predFrame)FH_predFrame(sn,rdt);else niStep();
 // искры и надписи живут сами между снимками
 for(let i=G.parts.length-1;i>=0;i--){const p=G.parts[i];p.vy+=(p.grav||0)*rdt;p.x+=p.vx*rdt;p.y+=p.vy*rdt;p.life-=rdt;if(!(p.life>0))G.parts.splice(i,1);}
 for(const t of G.texts)t.y-=50*rdt;
 if(G.state==='end'&&!NET.ended&&G.netM===NET.gm){ // только текущий матч: иначе после «Реванша» итоги выскакивали поверх новой игры
  NET.ended=true;try{matchEnd();}catch(e){}}
 try{ambStep(rdt);}catch(e){}
 updateCam(rdt,false);try{if(AC)soundStep();}catch(e){}
}
/* звуки хозяина пересылаем гостю */
const SFX_RAW={};
Object.keys(SFX).forEach(k=>{const f=SFX[k];SFX_RAW[k]=f;if(k==='click'||k==='win')return;SFX[k]=function(...a){if(NET.on&&NET.role==='host'&&G&&G.net&&G.net.role==='host')NET.sfx.push([k,a.map(v=>typeof v==='number'?Math.round(v*100)/100:v)]);return f.apply(this,a);};});

$('toMenu1').onclick=()=>toMenu();$('toMenu2').onclick=()=>toMenu();
$('resume').onclick=()=>{if(NET.rc&&G&&G.net){toast('Друг ещё не вернулся — подожди или выйди в меню');return;}paused=false;hide('pause');if(G&&G.net)netSend({t:'pause',v:false});};
(function(){const st=document.createElement('style');st.textContent=`
#netBan{position:fixed;inset:0;z-index:9500;display:grid;place-items:center;background:#0a0818b0;font-family:FHInter,system-ui,sans-serif;color:#fff;text-align:center}
#netBan .nbc{background:#1b1d2c;border:4px solid #ffd23f;border-radius:16px;padding:14px 26px 18px;box-shadow:0 7px 0 #0d0e18;max-width:86vw}#netBan b{font-size:22px;font-weight:900}#netBan p{margin:6px 0 12px;font-size:15px;font-weight:700}#netBan i{font-style:normal;color:#ffd23f;font-weight:900}
#netBan button{padding:10px 26px;font-size:18px}
#popgIn .wsub{font-size:14px;line-height:1.35;opacity:.92;margin:6px 4px;text-align:center}
#popgIn .wstep{font-size:15px;line-height:1.3;margin:6px 2px;text-align:left}
#popgIn .wstep b{display:inline-grid;place-items:center;width:24px;height:24px;background:#ffd23f;color:#1b1d2c;border-radius:6px;margin-right:4px}
#popgIn .wrow{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;max-width:720px}
#popgIn .wcol{display:flex;flex-direction:column;gap:6px;min-width:240px;max-width:340px}
#popgIn .wqr{background:#fff;padding:6px;border-radius:10px;box-shadow:0 0 0 4px #1b1d2c,0 0 24px rgba(255,210,63,.5);line-height:0}
#popgIn .qrcv{width:var(--qs,260px);height:auto;image-rendering:pixelated;display:block}
#popgIn .wcode{position:absolute;left:-9999px;width:10px;height:10px;opacity:0}
#popgIn .wbtns{display:flex;gap:8px;justify-content:center;align-items:center}
#popgIn .wsm{padding:7px 14px;font-size:14px}
#popgIn .wpaste{flex:1;min-width:0;font-size:13px;padding:7px 9px}
#popgIn .wscan{position:relative;min-height:56px;display:grid;place-items:center;border-radius:10px;overflow:hidden}
#popgIn .wscan.big{width:min(360px,70vw);height:min(250px,46vh);background:#0b0c14;margin:6px auto}
#popgIn .scanv{width:100%;height:100%;object-fit:cover;display:block;min-height:150px}
#popgIn .scanfr{position:absolute;inset:14% 22%;border:3px dashed #ffd23f;border-radius:10px;animation:popIn .6s ease infinite alternate}
#popgIn .wcodeBig{display:flex;gap:10px;justify-content:center;margin:4px 0 8px}
#popgIn .wcodeBig i{font-style:normal;display:grid;place-items:center;width:64px;height:78px;font-size:52px;font-weight:900;color:#1b1d2c;background:#ffd23f linear-gradient(#fff6c8,#ffd23f 60%,#f0a818);border:4px solid #0d0e18;border-radius:12px;box-shadow:inset 0 4px 0 #fff8,0 6px 0 #0d0e18;animation:popIn .4s}
#popgIn .wstat{font-size:15px;margin:3px 0;text-align:center}#popgIn .wstat small{opacity:.75}
#popgIn .wsub.small{font-size:12.5px;opacity:.8}
#popgIn .wlist{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:52px;max-width:640px;margin:2px auto 6px}
#popgIn .wgame{display:flex;flex-direction:column;align-items:center;padding:8px 18px;font-size:17px;line-height:1.1}#popgIn .wgame small{font-size:12px;opacity:.9}
#popgIn .wcodein{width:150px;font-size:30px;text-align:center;letter-spacing:8px;padding:6px 8px;font-weight:900}
#popgIn .wmodes{display:flex;gap:10px;flex-wrap:nowrap;justify-content:center;margin:6px 0}
#popgIn .wmode{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;flex:1 1 0;min-width:112px;font-size:15px}#popgIn .wmode img{width:54px;height:54px;object-fit:contain;filter:drop-shadow(2px 3px 0 #0d0e18)}
#popgIn .wbig{font-size:30px;font-weight:900;color:#7ee35a;margin:10px}
`;document.head.appendChild(st);})();
/* кнопка «Назад» на Android */
__androidBack=function(){const vis=id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide');};
 const pick=id=>{const e=document.getElementById(id);if(e){e.click();return true;}return false;};
 if(vis('popg')){try{closePop();}catch(e){hide('popg');}return true;}
 if(vis('settings')){if(!pick('setDone'))hide('settings');return true;}
 if(G&&!G.demo&&G.state!=='end'){if(paused){paused=false;hide('pause');if(G.net)netSend({t:'pause',v:false});}else togglePause();return true;}
 if(vis('over')){try{toMenu();}catch(e){}return true;}
 if(vis('maps')){pick('mBack');return true;}
 if(vis('garage')){pick('gBack');return true;}
 if(vis('shop')){pick('sBack')||hide('shop');show('menu');return true;}
 return false;};

;/* ==== newyear ==== */
/* ===== FALL HEAD — НОВЫЙ ГОД + окна «Пауза» и «Итоги» =====
 Навсегда: 4 зимние карты, 11 водителей (Снеговик, Дед Мороз, Снегурочка, Олень…), 9 шапок и шлемов, 5 наклеек, новые окна паузы и итогов.
 По дате (15 декабря — 14 января): украшенное меню и «Новогодний набор». Проверка: ?ny=1 / ?ny=0 */
(function(){
const N='assets/ny/',U='assets/ui2/';
const q=/[?&]ny=([01])/.exec(location.search),now=new Date(),mo=now.getMonth(),da=now.getDate();
const NY=q?q[1]==='1':((mo===11&&da>=15)||(mo===0&&da<=14));
FH_NY=NY;if(NY)document.documentElement.classList.add('ny');
const END=(()=>{const d=new Date();const y=d.getMonth()===0&&d.getDate()<=14?d.getFullYear():d.getFullYear()+1;return new Date(y,0,14,23,59,59).getTime();})();
const left=()=>{const s=Math.max(0,END-Date.now())/1000|0,d=s/86400|0,h=(s%86400)/3600|0,m=(s%3600)/60|0;return d>0?d+'д '+h+'ч':h+'ч '+String(m).padStart(2,'0')+'м';};
const pic=n=>{const im=new Image();im.src=n;return im;};
const lazy={};const L=n=>lazy[n]||(lazy[n]=pic(N+n+'.png'));

/* ---------- новые предметы ---------- */
// водители: [имя, цена, посадка шапки (см. HFIT в index.html), есть ли «голая» голова без своей шапки/рогов]
const ND={
 /* звери (27.12) */
 h_caesar:['Цезарь',[1500,'c'],{t:[30,46,118,37],l:[22,50],r:[121,40],keep:98,front:[[[24,8],[29,3],[40,12],[62,29],[50,44],[31,54],[23,42]],[[90,29],[113,7],[121,12],[119,42],[108,41]]]}],
 h_belyash:['Беляш',[1300,'c'],{t:[48,44,112,34],l:[44,48],r:[116,37],keep:96,front:[[[1,17],[17,13],[47,33],[47,50],[22,53],[5,38]],[[112,30],[132,13],[142,17],[131,45],[114,47]],[[42,10],[49,6],[62,14],[70,26],[60,31],[52,30]],[[90,8],[97,6],[104,18],[104,26],[95,20]]]}],
 h_burka:['Красотуля',[1700,'c'],{t:[50,38,110,32],l:[42,46],r:[112,39],keep:94,front:[[[2,38],[14,31],[40,36],[43,50],[32,56],[30,74],[13,72],[14,52]],[[110,40],[134,30],[142,36],[130,54],[112,54]],[[34,10],[40,4],[45,20],[59,26],[56,37],[40,34]],[[98,24],[108,16],[105,6],[112,6],[116,20],[110,34],[102,34]]]}],
 h_angus:['Ангусёнок',[1900,'c'],{t:[54,38,108,33],l:[46,48],r:[114,39],keep:92,front:[[[2,32],[12,23],[36,26],[48,38],[48,52],[26,54],[10,44]],[[110,34],[126,22],[140,27],[132,46],[114,52]]]}],
 h_milord:['Милорд',[70,'g'],{t:[34,48,112,40],l:[28,54],r:[115,45],keep:90,front:[[[36,8],[40,4],[62,24],[52,38],[40,48],[34,34]],[[90,25],[110,8],[118,10],[117,40],[106,38]]]}],
 h_snow:['Снеговик',[80,'g'],{td:{hm_santa:[0,-4],hm_top:[0,-3]},t:[15,40,110,30],l:[11,48],r:[114,30],keep:84}],
 h_moroz:['Дед Мороз',[120,'g'],{t:[15,50,122,39],l:[14,58],r:[125,44],bare:1,keep:110,d:{hm_santa:[0,-4]}}],
 h_snegur:['Снегурочка',[100,'g'],{t:[30,52,105,44],l:[28,58],r:[112,48],bare:1,up:1.18,keep:92}],
 h_deer:['Олень',[70,'g'],{t:[42,50,103,43],l:[34,58],r:[106,50],bare:1,hup:1.22,keep:94,back:[[[0,0],[72,0],[72,50],[62,52],[56,44],[48,40.5],[0,40.5]],[[84,0],[144,0],[144,42],[106,46],[98,50],[90,50]]],front:[[[20,20],[46,24],[61,40],[62,50],[54,60],[40,64],[20,60]],[[84,44],[88,37],[96,29],[104,26],[113,29],[113,50],[109,57],[104,55],[98,49.5],[91,47]]],tail:[[[0,0],[62,0],[62,40],[58,58],[34,64],[0,64]]],hcut:[[[90,0],[90,44],[106,50],[144,50],[144,0]]]}],
 h_nut:['Щелкунчик',[90,'g'],{t:[27,40,113,37],l:[24,62],r:[118,58],bare:1,up:1.12,keep:98}],
 h_yeti:['Йети',[80,'g'],{t:[33,42,113,31],l:[20,46],r:[122,34],keep:100,front:[[[25,12],[41,12],[43,22],[46,28],[51,29],[54,34],[52,41],[47,46],[40,47],[34,44],[29,40],[24,30]],[[103,8],[119,8],[120,33],[115,32],[109,27],[104,23],[102,17]]],hcut:[[[0,0],[56,0],[56,38],[48,47],[0,47]],[[98,0],[98,34],[122,34],[122,0]]]}],
 h_owl:['Полярная сова',[1900,'c'],{td:{hm_santa:[0,-4],hm_top:[0,-3]},t:[21,36,120,26],l:[10,44],r:[114,28],keep:92}],
 h_bear:['Белый медведь',[2200,'c'],{t:[24,42,112,30],l:[14,48],r:[110,34],keep:86,front:[[[22,20],[26,11],[33,5],[44,4],[52,8],[57,14],[58,24],[56,33],[50,39],[42,41],[33,39],[27,33],[23,30]],[[90,14],[96,7],[108,6],[117,15],[117,28],[112,34],[107,33],[102,26],[95,20],[90,18]]],hcut:[[[90,0],[90,30],[108,36],[116,40],[130,30],[130,0]]]}],
 h_peng:['Пингвин',[1600,'c'],{t:[20,41,106,32],l:[13,52],r:[116,38],keep:88,d:{hm_santa:[0,-3]}}],
 h_elf:['Эльф',[1300,'c'],{keep:106,t:[33,56,122,50],l:[32,62],r:[126,52],bare:1}],
 h_cookie:['Пряник',[1000,'c'],{td:{hm_santa:[0,-4],hm_top:[0,-3]},t:[20,46,120,39],l:[15,52],r:[123,38],keep:108}]};
for(const k in ND){const [name,price,fit]=ND[k];DRIVERS[k]={name,price};HEAD_IMGS.push(k);HFIT[k]=fit;const im=new Image();im.onload=()=>{IMG['head_'+k]=im;if(SAVE.look[0].d===k)try{drawAvatar();}catch(e){}};im.src='assets/drivers/'+k+'.png';if(fit.bare){const b=new Image();b.onload=()=>{IMG['bare_'+k]=b;};b.src='assets/drivers/'+k+'_b.png';}}
const NS={s_flake:['Снежинка',[40,'g']],s_deer:['Красный нос',[50,'g']],s_ny:['«С Новым годом!»',[800,'c']],s_tree:['Ёлка',[600,'c']],s_cane:['Леденцы',[500,'c']]};
for(const k in NS){SKINS[k]={name:NS[k][0],price:NS[k][1],img:1};const im=new Image();im.onload=()=>{IMG['stk_'+k]=im;};im.src='assets/stk/'+k+'.png';}
const NA={hm_santa:['Шапка Мороза',[60,'g'],{l:[62,112],r:[188,94],rim:[[400,82],[188,98],[160,92],[130,95],[95,102],[62,116],[-300,150]]}],
 hm_ice:['Ледяная корона',[90,'g'],{l:[19.7,136.2],r:[169.9,122.7],rim:[[332.0,102.4],[173.3,120.4],[154.7,117.0],[129.4,112.5],[106.9,114.2],[84.4,118.7],[61.9,127.2],[42.2,137.3],[22.5,137.3],[-230.7,181.2]]}],
 hm_ball:['Шлем-шар',[70,'g']],
 hm_top:['Цилиндр',[50,'g'],{l:[34, 107],r:[132, 89],rim:[[600,49],[155,89],[132,87],[83,95],[36,105],[5,113],[-400,173]]}],
 hm_gift:['Шлем-подарок',[1500,'c'],{l:[12.2,136.0],r:[162.1,125.5],rim:[[343.4,101.1],[162.1,121.4],[140.0,120.8],[122.6,122.0],[105.2,124.3],[81.9,133.6],[58.7,146.4],[29.6,145.2],[9.3,139.4],[-237.6,188.2]],z:1.1}],
 hm_deer:['Оленья шапка',[1300,'c'],{l:[16.0,141.9],r:[176.3,122.5],rim:[[372.0,95.0],[175.1,117.9],[131.6,115.6],[94.4,119.0],[57.2,125.9],[19.5,138.5],[-257.5,180.8]],flap:1}],
 hm_ush:['Ушанка',[1200,'c'],{l:[17, 81],r:[131, 67],rim:[[600,29],[134,69],[104,68],[74,72],[42,79],[14,87],[-400,147]],flap:1}],
 hm_elf:['Колпак эльфа',[900,'c'],{l:[69.8,125.5],r:[205.5,104.4],rim:[[375.8,77.5],[206.2,96.7],[177.3,95.4],[145.3,98.6],[113.3,112.7],[87.7,130.0],[69.8,130.0],[-264.4,205.5]]}],
 hm_knit:['Шапка с помпоном',[700,'c'],{l:[15, 100],r:[130, 85],rim:[[600,44],[133,84],[103,83],[73,87],[41,94],[13,102],[-400,162]]}]};
for(const k in NA){ACCS[k]={name:NA[k][0],price:NA[k][1],img:1};if(NA[k][2])ACCS[k].seat=NA[k][2];loadAcc(k);}

if(NY)[[DRIVERS,ND],[ACCS,NA],[SKINS,NS]].forEach(([o,n])=>{const e=Object.entries(o),f=e.filter(([k])=>n[k]);e.forEach(([k])=>delete o[k]);e.filter(([k])=>!n[k]).forEach(([k,x],i)=>{o[k]=x;if(i===0)f.forEach(([q,y])=>{o[q]=y;});});}); // в праздники новинки — первыми в магазине
/* ---------- карты ---------- */
const BGK=k=>'../ny/'+k;
Object.assign(ARENAS,{
 ny_square:{name:'Новогодняя площадь',desc:'Главная ёлка города: помост, крыши ларьков, с неба падают огромные шары',shape:'nysq',w:2000,g:1500,deco:'img',bg:BGK('square'),sky:['#05071f','#161c62'],ground:'#8fb0e0',ground2:'#7a9ad0',top:'#ffffff',snow:true,ny:'ball',spawn:[480,1520],plats:[[330,560,540],[1440,1670,540],[880,1120,430]]},
 ny_workshop:{name:'Мастерская подарков',desc:'Цех Деда Мороза: батуты, ступени из ящиков и летящие подарки',shape:'nywork',w:2200,g:1480,deco:'img',bg:BGK('workshop'),sky:['#120a10','#381e22'],ground:'#7a4030',ground2:'#5e2e24',top:'#ff5a4a',ny:'gift',spawn:[520,1680],pads:[[1100,110]],plats:[[620,820,500],[1380,1580,500],[980,1220,310]]},
 ny_village:{name:'Зимняя деревня',desc:'Сугробы и каток посередине, с гор катятся снежные комья',shape:'nyvil',w:2400,g:1450,deco:'img',bg:BGK('village'),sky:['#030618','#143078'],ground:'#7ea4d8',ground2:'#6a90c6',top:'#f4fbff',snow:true,balls:'snow',surf:x=>(x>960&&x<1440)?0.35:1,spawn:[560,1840],plats:[[470,650,520],[1750,1930,520],[1100,1300,400]]},
 ny_castle:{name:'Снежный замок',desc:'Крепостные зубцы под луной и падающие сосульки',shape:'nycas',w:2200,g:1460,deco:'img',bg:BGK('castle'),sky:['#050822','#182660'],ground:'#6a7eb8',ground2:'#5668a2',top:'#e6f0ff',snow:true,ny:'ice',spawn:[520,1680],plats:[[660,840,500],[1360,1540,500],[1000,1200,380]]}});
const MK=['ny_square','ny_workshop','ny_village','ny_castle'];
if(NY)ARENA_KEYS.unshift(...MK);else ARENA_KEYS.push(...MK);
if(SAVE.sel&&MK.includes(SAVE.sel.arena))SEL.arena=SAVE.sel.arena; // выбранная новогодняя карта запоминается
MK.forEach(k=>{const b=ARENAS[k].bg;BG_JPG.add(b);BG_JPG.add(b+'_sky');BGS[b+'_top']=null;BGF[b+'_top']=1;CEIL_OF[k]=k==='ny_workshop'?'factory':'ice';});
// фоны новых карт грузятся только когда нужны (не при запуске игры)
{const _bi=bgImg;let boot=true;bgImg=function(k){if(boot&&BGS[k]===undefined&&String(k).startsWith('../ny/'))return null;return _bi(k);};setTimeout(()=>setTimeout(()=>{boot=false;if(G&&G.A&&G.A.bg)bgImg(G.A.bg);},0),0);}
const S=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const _mp=midProfile;midProfile=function(shape,A){const GY=820,p=[],W0=(A&&A.w)||1600;
 if(shape==='nysq'){for(let x=330;x<W0-320;x+=15)p.push([x,GY-85*(S(x,760,850)-S(x,1150,1240))-32*bump(x,600,120)-32*bump(x,1400,120)]);return p;}
 if(shape==='nywork'){[[320,0],[600,0],[650,-55],[830,-55],[880,0],[1010,0],[1040,14],[1160,14],[1190,0],[1320,0],[1370,-55],[1550,-55],[1600,0],[W0-320,0]].forEach(([x,y])=>p.push([x,GY+y]));return p;}
 if(shape==='nyvil'){for(let x=330;x<W0-320;x+=18)p.push([x,GY-95*bump(x,720,230)-95*bump(x,W0-720,230)-30*Math.min(1,1.5*bump(x,480,110))*0.6+26*(S(x,930,1010)-S(x,1390,1470))]);return p;}
 if(shape==='nycas'){[[320,0],[560,0],[610,-50],[760,-50],[800,-95],[930,-95],[980,-40],[1220,-40],[1270,-95],[1400,-95],[1440,-50],[1590,-50],[1640,0],[W0-320,0]].forEach(([x,y])=>p.push([x,GY+y]));return p;}
 return _mp(shape,A);};
// падающие шары / подарки / сосульки: предупреждение → падение
const FALLK={ball:{r:24,m:1.1,cols:['#ff4b4b','#ffd23f','#4bb8ff','#b05cf0']},gift:{r:23,m:1.2,cols:['#ff5a4a','#2e82f0','#3cab58','#b05cf0']},ice:{r:14,m:1.2,cols:['#dff4ff']}};
const nyHaz={init(h){h.ft=rnd(5,7);},
 step(h,dt){if(G.state!=='play')return;(h.q=h.q||[]);h.ft-=dt;
  if(h.ft<=0){h.ft=rnd(5.5,8.5);const A=G.A,w=A.w,n=A.ny==='gift'?2:1;for(let i=0;i<n;i++){const near=Math.random()<0.55?pickR(G.cars).x+rnd(-160,160):rnd(200,w-200);const x=clamp(near,170,w-170),gy=groundY(x,60);h.q.push({x,t:1.3});warnAt(x,190,1.3,'down');G.warn[G.warn.length-1].gy=gy;}}
  for(let i=h.q.length-1;i>=0;i--){const o=h.q[i];o.t-=dt;if(o.t<=0){h.q.splice(i,1);const K=FALLK[G.A.ny]||FALLK.ice,c=Math.floor(Math.random()*K.cols.length);G.dyn.push({x:o.x,y:-60,vx:0,vy:80,r:K.r,kill:true,m:K.m,life:5,col:K.cols[c],ny:G.A.ny,nc:c,vr:G.A.ny==='ice'?0:rnd(-3,3)});}}}};
['nysq','nywork','nycas'].forEach(s=>HAZ[s]=nyHaz);
HAZ.nyvil={ground(c,t){const y=846;c.save();c.beginPath();c.rect(1000,838,400,14);c.clip();c.fillStyle='#a4e4ff';c.fillRect(1000,838,400,14);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<9;i++)c.fillRect(1000+((i*61+t*14)%400),y-6+(i%3)*4,26,2);c.restore();}};
const _dh=drawHazards;drawHazards=function(c,t){_dh(c,t);if(!G.dyn)return;for(const o of G.dyn){if(!o.ny)continue;c.save();c.translate(o.x,o.y);c.rotate(o.rot||0);
  if(o.ny==='gift'){const im=L('gift'+(o.nc%4));if(im.width){const w=62,h=w*im.height/im.width;c.imageSmoothingEnabled=false;c.drawImage(im,-w/2,-h/2-4,w,h);}}
  else if(o.ny==='ball'){circ(c,0,0,o.r,lgrad(c,-o.r,o.r,[[0,'#ffffff'],[0.25,o.col],[1,shade(o.col,-0.5)]]),4);c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-13,-14,8,8);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-o.r+3,-2,o.r*2-6,5);rrect(c,-7,-o.r-9,14,10,3,'#ffd23f',3);}
  else poly(c,[[-15,-22],[15,-22],[0,34]],lgrad(c,-22,34,[[0,'#ffffff'],[1,'#7fc4f8']]),3.5);
  c.restore();}};
// живые огни фонов
{const bz=(a,c,s,n,out)=>{const C=['#ff4b4b','#ffe45a','#4bd0ff','#6aff7a','#ff7ae0'];for(let i=1;i<n;i+=2){const t=i/n,mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2+s*2;out.push([(1-t)**2*a[0]+2*t*(1-t)*mx+t*t*c[0],(1-t)**2*a[1]+2*t*(1-t)*my+t*t*c[1]+7,13,C[i%5]]);}return out;};
 const mk=(k,L)=>{BG_ANIM[BGK(k)]={w:1152,h:768,L};};
 const pts=(P,s)=>P.map(([x,y],i)=>[x,y,s,['#ff4b4b','#ffe45a','#4bd0ff','#6aff7a','#ff7ae0'][i%5]]);
 mk('square',[[576,192,60,'#ffe890'],[337,454,44,'#ffb040'],[818,454,44,'#ffb040'],[55,532,34,'#ffb040'],[1094,532,34,'#ffb040'],...pts([[547,322],[592,391],[515,401],[648,358],[470,482],[560,503],[670,560],[700,497],[640,488],[520,565]],16)]);
 mk('workshop',[[73,246,60,'#ffb040'],[396,268,44,'#ffb040'],[620,264,44,'#ffb040'],[868,268,44,'#ffb040'],[1080,246,60,'#ffb040'],[260,548,70,'#ff7a20'],...pts([[150,195],[230,200],[330,196],[430,165],[500,140],[700,165],[790,200],[900,198],[990,175]],14)]);
 mk('village',[[270,540,44,'#ffb040'],[674,540,44,'#ffb040'],[1096,540,44,'#ffb040'],[832,540,26,'#ffb040'],[150,420,30,'#ffe890'],[362,590,30,'#ffe890'],[0,0,0,'#fff']]);
 mk('castle',[[78,430,30,'#bfe8ff'],[1112,410,30,'#bfe8ff'],[360,650,22,'#dff4ff'],[800,650,22,'#dff4ff']]);}
// луна над деревней — одна (фон повторяется зеркально)
{const _bg=drawImgBg;drawImgBg=function(c){_bg.apply(this,arguments);if(G.A.bg!==BGK('village'))return;const im=L('moon');if(!im.width)return;const u=1150/768,x=cam.x*0.55-862.5+911*u,y=-280+(94.5+75)*u,w=im.width*u;const g=c.createRadialGradient(x,y,w*0.3,x,y,w*1.5);g.addColorStop(0,'rgba(200,215,255,.35)');g.addColorStop(1,'rgba(200,215,255,0)');c.fillStyle=g;c.fillRect(x-w*1.5,y-w*1.5,w*3,w*3);c.drawImage(im,x-w/2,y-w/2,w,w);};}
// карточка карты: метка «НОВОЕ»
{let seen=!NY;const need=()=>MK.filter(k=>!ARENAS[k].cap&&(!bgImg(ARENAS[k].bg)|!bgImg(ARENAS[k].bg+'_sky')));
 const _rm=refreshMaps;refreshMaps=function(){const wait=need();_rm.apply(this,arguments);const ks=mapKeys();if(!seen){seen=true;mapIdx=0;mapSlide(0);} // первый раз за праздники — сразу показываем новые карты
  if(wait.length){let n=0;const iv=setInterval(()=>{if(++n>60||$('maps').classList.contains('hide')){clearInterval(iv);return;}if(need().length)return;clearInterval(iv);wait.forEach(k=>delete THUMBS[k]);document.querySelectorAll('#mgrid .mcard').forEach((el,i)=>{if(!wait.includes(ks[i])&&ks[i]!=='random')return;const c=el.querySelector('canvas').getContext('2d');if(ks[i]==='random'){ARENA_KEYS.slice(0,4).forEach((kk,j)=>c.drawImage(renderThumb(kk),(j%2)*160,(j>>1)*90,160,90));c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,0,320,180);c.font='900 70px FHInter,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd23f';c.fillText('?',160,92);}else c.drawImage(renderThumb(ks[i]),0,0);});},150);}
  document.querySelectorAll('#mgrid .mcard').forEach((el,i)=>{if(MK.includes(ks[i])){const s=document.createElement('span');s.className='nynew';s.textContent='НОВОЕ';el.querySelector('.mthumb').appendChild(s);}});};}
// за меню едут новогодние карты (по кругу)
if(NY){let i=Math.floor(Math.random()*4);CAR_ARENA_DEMO=function(){return MK[i++%4];};if(G&&G.demo&&!G.net){try{startMatch(true);}catch(e){}}}

/* ---------- пиксельная надпись, как логотип ---------- */
const PAL={gold:['#fffbe0','#ffe871','#ffc62a','#ff9a12','#d86a06'],red:['#ffe0d0','#ff9a80','#ff4b3a','#d0202c','#8e1020'],ice:['#ffffff','#e0f4ff','#9ad4ff','#4aa0f0','#2866c8'],steel:['#ffffff','#dfe6f4','#b4bed4','#7e8aa8','#566080']};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function pxText(cv,s,pal,H0){H0=H0||24;s=s.toUpperCase();const F='italic 900 '+H0+'px FHInter,system-ui,sans-serif',h=Math.round(H0*1.05)+12,base=Math.round(H0*0.86)+3,gw=H0*2;
 // буквы ставим по одной с равным ВИДИМЫМ просветом (иначе «ПОРА ЖЕНИЕ»)
 const o=document.createElement('canvas');o.width=gw;o.height=h;let x=o.getContext('2d',{willReadFrequently:true});const gl=[...s].map(ch=>{if(ch===' ')return null;x.clearRect(0,0,gw,h);x.font=F;x.textBaseline='alphabetic';x.fillStyle='#000';x.fillText(ch,H0*0.4|0,base);const a=x.getImageData(0,0,gw,h).data,L=[],R=[],m=new Uint8Array(gw*h);
  for(let j=0;j<h;j++){L[j]=1e3;R[j]=-1e3;for(let i=0;i<gw;i++)if(a[(j*gw+i)*4+3]>120){m[j*gw+i]=1;L[j]=Math.min(L[j],i);R[j]=i;}}return{m,L,R};});
 const cap=H0*0.3,want=H0*0.17,pos=[];let X=0,pr=null,sp=0;
 for(const g of gl){if(!g){sp+=Math.round(H0*0.34);pos.push(0);continue;}if(!pr){X=6-Math.min(...g.L);}else{let best=null;for(let d=X-H0;d<X+gw;d++){let sum=0,n=0,mn=1e3;for(let j=0;j<h;j++){if(pr.R[j]<-900&&g.L[j]>900)continue;let rr=pr.R[j],ll=g.L[j];const v=(rr<-900||ll>900)?cap:d+ll-(X+rr)-1;mn=Math.min(mn,v);sum+=Math.min(cap,v);n++;}if(mn>=2&&sum/n>=want){best=d;break;}}X=(best===null?X+H0*0.7|0:best)+sp;}
  pos.push(X);pr=g;sp=0;}
 let w=0;gl.forEach((g,i)=>{if(g)w=Math.max(w,pos[i]+Math.max(...g.R)+9);});const M=new Uint8Array(w*h);gl.forEach((g,k)=>{if(!g)return;for(let j=0;j<h;j++)for(let i=0;i<gw;i++)if(g.m[j*gw+i]){const q=i+pos[k];if(q>=0&&q<w)M[j*w+q]=1;}});
 const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&M[j*w+i]===1;
 let t=h,b=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(on(i,j)){t=Math.min(t,j);b=Math.max(b,j);}
 t=Math.max(t,base-Math.round(H0*0.73));cv.width=w;cv.height=h;const c=cv.getContext('2d'),D=c.createImageData(w,h),P=PAL[pal].map(hex),put=(i,j,r)=>{const k=(j*w+i)*4;D.data[k]=r[0];D.data[k+1]=r[1];D.data[k+2]=r[2];D.data[k+3]=255;};
 const ink=[13,14,24],side=P[4].map(v=>v*0.62|0);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let m=0;
  if(on(i,j))m=1;else{for(let e=1;e<=3&&!m;e++)if(on(i,j-e))m=2;if(!m||m===2){}if(!m){for(let e=-1;e<=4&&!m;e++)for(let d=-1;d<=1&&!m;d++)if(on(i+d,j-e))m=3;}}
  if(m===1){const v=Math.max(0.12,(j-t)/(b-t))*4.6-0.2+(((i+j)&1)?0.22:-0.22),hl=!on(i,j-1)&&!on(i-1,j-1)&&on(i,j+4);put(i,j,hl?[255,255,255]:P[Math.max(0,Math.min(4,Math.round(v)))]);}else if(m===2)put(i,j,side);else if(m===3)put(i,j,ink);}
 c.putImageData(D,0,0);return cv;}
FH_pxText=pxText;
const fontOk=(document.fonts&&document.fonts.load)?document.fonts.load('italic 900 24px FHInter','ПОБЕДА').catch(()=>{}):Promise.resolve();
const clean=s=>s.replace(/[^\p{L}\p{N}\s!?:.,«»—\-+]/gu,'').trim();
/* длинное имя не обрезаем троеточием, а уменьшаем, пока не влезет */
function fitName(b,s){b.classList.add('nofit');b.textContent=s;b.style.fontSize='';const w=b.clientWidth,q=b.scrollWidth;if(w>0&&q>w)b.style.setProperty('font-size',Math.max(.6,w/q*.95)*parseFloat(getComputedStyle(b).fontSize)+'px','important');}
function headOn(cv,car,p,dead){cv.width=cv.height=150;const c=cv.getContext('2d');c.clearRect(0,0,150,150);if(!car)return;drawHeadUI(c,75,82,47,PCOL[p],false,car.drv,car.acc);}

/* ---------- ПАУЗА: стальная вывеска на цепях ---------- */
{const pz=$('pause'),rs=$('resume'),tm=$('toMenu1');const el=document.createElement('div');el.className='pzwrap';
 el.innerHTML='<i class="pzch a"></i><i class="pzch b"></i><div class="pzplate"><canvas class="pzt"></canvas><div class="pzsc"><div class="pzh w"><canvas></canvas></div><b class="pn a"></b><span class="pzn"></span><b class="pn b"></b><div class="pzh r"><canvas></canvas></div></div><div class="pzrow"></div><div class="pztg"></div></div>';
 pz.innerHTML='';pz.appendChild(el);const row=el.querySelector('.pzrow');
 tm.className='pxbtn blu2 pzsq';tm.innerHTML='<img src="'+U+'i_home.png"><span>Меню</span>';rs.className='pxbtn grn2 pzgo nofit';rs.innerHTML='<img src="'+U+'i_play.png"><span>Продолжить</span>';
 const re=document.createElement('button');re.className='pxbtn yel2 pzsq';re.id='pzAgain';re.innerHTML='<img src="'+U+'i_again.png"><span>Заново</span>';row.append(tm,rs,re);
 re.onclick=()=>{if(!G||G.net)return;paused=false;hide('pause');SFX.click();if(G.gm==='tour'||G.gm==='survival'){startMatch(false);return;}startMatch(false);};
 const tg=el.querySelector('.pztg');[['sound','i_snd','Звуки'],['music','i_music','Музыка'],['vib','i_vibro','Вибро']].forEach(([k,ic,nm])=>{const b=document.createElement('button');b.className='pxbtn navy pztb nofit';b.dataset.k=k;b.innerHTML='<img src="'+U+ic+'.png"><span>'+nm+'</span><i></i>';b.onclick=()=>{SAVE[k]=SAVE[k]===false;save();sync();SFX.click();};tg.appendChild(b);});
 function sync(){tg.querySelectorAll('button').forEach(b=>b.classList.toggle('no',SAVE[b.dataset.k]===false));}
 let was=true;function fill(){const h=pz.classList.contains('hide');if(h===was)return;was=h;if(h)return;sync();fontOk.then(()=>pxText(el.querySelector('.pzt'),'Пауза','gold',26));pxText(el.querySelector('.pzt'),'Пауза','gold',26);
  if(!G||!G.cars)return;const hs=el.querySelectorAll('.pzh canvas');headOn(hs[0],G.cars[0],0);headOn(hs[1],G.cars[1],1);
  el.querySelector('.pzn').innerHTML='<em>'+(G.score?G.score[0]:0)+'</em>:<em>'+(G.score?G.score[1]:0)+'</em>';re.style.display=(G.net||G.gm==='tour')?'none':'';fitName(el.querySelector('.pn.a'),pname(0));fitName(el.querySelector('.pn.b'),pname(1));}
 new MutationObserver(fill).observe(pz,{attributes:true,attributeFilter:['class']});}

/* ---------- ИТОГИ: стальная лента через весь экран ---------- */
const RS=$('resP'),OV=$('over');let fxOn=0;
{const T=$('overT'),B=$('overB'),Sc=$('overSc'),R=$('overS'),bt=RS.querySelector('.resbtns');
 T.classList.remove('ribbon');T.classList.add('ovsrc');
 const top=document.createElement('div');top.className='ovtop';const s1=document.createElement('img'),s2=document.createElement('img');s1.className='ovst a';s2.className='ovst b';top.append(s1,B,s2);
 const cv=document.createElement('canvas');cv.className='ovtitle';const band=document.createElement('div');band.className='ovband';
 const mid=document.createElement('div');mid.className='ovmid';const side=k=>{const d=document.createElement('div');d.className='ovside '+k;d.innerHTML='<div class="ovcar"><canvas width="360" height="200"></canvas></div><div class="ovfr"><canvas></canvas><img class="ovcrown" src="'+N+'crown.png"></div><b></b>';return d;};
 const A=side('w'),Z=side('r');mid.append(A,Sc,Z);const fx=document.createElement('canvas');fx.className='ovfx';OV.insertBefore(fx,RS);
 RS.append(top,cv,T,band,R,bt);band.appendChild(mid);
 const title=()=>{const lose=RS.classList.contains('lose');let s=clean(T.textContent);const go=()=>{pxText(cv,s,lose?'red':RS.classList.contains('draw')?'steel':'gold',28);};go();fontOk.then(go);};
 new MutationObserver(title).observe(T,{childList:true,characterData:true,subtree:true});
 let was=true;new MutationObserver(()=>{const h=OV.classList.contains('hide');if(h===was)return;was=h;if(h){fxOn=0;return;}open();}).observe(OV,{attributes:true,attributeFilter:['class']});
 function open(){if(!G)return;const sc=G.score||[0,0],solo=G.gm==='survival',draw=!solo&&sc[0]===sc[1];RS.classList.toggle('draw',draw);if(draw){T.textContent='НИЧЬЯ';RS.classList.remove('lose');OV.classList.remove('lose');B.innerHTML='<img src="'+U+'i_fight.png">';}
  if(G.net){const me=netMe(),l=!draw&&sc[me]<sc[1-me];RS.classList.toggle('lose',l);OV.classList.toggle('lose',l);if(!draw)T.textContent=l?'ПОРАЖЕНИЕ':'ПОБЕДА!';B.innerHTML='<img src="assets/modes/'+(l?'skull':'cup')+'.png">';}
  title();const lose=RS.classList.contains('lose');s1.src=s2.src=N+(lose||draw?'star0':'star1')+'.png';RS.classList.toggle('solo',solo);
  const wi=draw?-1:sc[0]>sc[1]?0:1;[A,Z].forEach((d,i)=>{d.classList.toggle('win',i===wi);d.classList.toggle('los',wi>=0&&i!==wi);fitName(d.querySelector('b'),pname(i));headOn(d.querySelector('.ovfr canvas'),G.cars&&G.cars[i],i);
   try{const ct=G.carTypes[i],cc=d.querySelector('.ovcar canvas');cc.dataset.hr=1;const q=G.cars&&G.cars[i]||{},lo=(G.loadout&&G.loadout[i])||{g:q.gadget,up:{ug:{},skin:q.skin,drv:q.drv,acc:q.acc,wpl:q.wpl}};drawCarTo(cc,ct||q.type,lo,99,i);}catch(e){}});
  // повтор анимации
  RS.style.animation='none';RS.querySelectorAll('*').forEach(e=>{e.style.animation='none';});void RS.offsetWidth;RS.style.animation='';RS.querySelectorAll('*').forEach(e=>{e.style.animation='';});
  const zero=solo&&(G.wave||1)<=1;if(zero)s1.src=s2.src=N+'star0.png';confetti(lose||zero?'l':draw?'d':'w');}
 function confetti(kind){const id=++fxOn||(fxOn=1),w=fx.width=Math.max(160,innerWidth/2|0),h=fx.height=Math.max(90,innerHeight/2|0),c=fx.getContext('2d'),low=window.FH_lowFx,n=low?26:60,C=kind==='w'?['#ffd23f','#ff4b4b','#4bb8ff','#7ee35a','#ffffff','#ff7ae0']:kind==='l'?['#5a2030','#8e2030','#3a2030','#ff6a3a']:['#c8d4ee','#ffffff'];
  const P=[];for(let i=0;i<n;i++)P.push({x:Math.random()*w,y:-Math.random()*h*1.2,v:18+Math.random()*34,s:2+(Math.random()*2|0),c:C[Math.random()*C.length|0],p:Math.random()*6});let t0=performance.now(),acc=0;
  const f=t=>{if(id!==fxOn||OV.classList.contains('hide'))return;requestAnimationFrame(f);const dt=t-t0;if(dt<30||FH_spin)return;t0=t;const k=Math.min(0.08,dt/1000);c.clearRect(0,0,w,h);for(const o of P){o.p+=k*5;o.y+=o.v*k*(kind==='l'?0.6:1);o.x+=Math.sin(o.p*0.6)*10*k;if(o.y>h+4){o.y=-6;o.x=Math.random()*w;}c.fillStyle=o.c;const ww=kind==='w'?Math.max(1,Math.abs(Math.sin(o.p))*o.s*1.6):o.s;c.fillRect(o.x|0,o.y|0,Math.ceil(ww),o.s);}};requestAnimationFrame(f);}
}

/* ---------- НОВОГОДНЕЕ МЕНЮ ---------- */
const menu=$('menu');
if(NY){
 // логотип в снегу и в шапке
 const hat=pic(N+'hat_logo.png'); // шапка без «дна»: в неё входит сама буква
 const _ml=makeLogo;function snowLogo(cnv,big){_ml(cnv);const lines=[{t:'FALL',b:9,dx:-10},{t:'HEAD',b:11,dx:10}];const cells=l=>{let w=0;[...l.t].forEach((ch,i)=>{w+=GLYPH[ch][0].length+(i?1:0);});return w;};
  const src=document.createElement('canvas');src.width=cnv.width;src.height=cnv.height;src.getContext('2d').drawImage(cnv,0,0);const up=big?34:0;cnv.height=src.height+up;const c=cnv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(src,0,up);
  let y=26+up,sd=7;const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
  lines.forEach((l,li)=>{const lw=cells(l)*l.b;let x=Math.round((src.width-lw)/2)+l.dx;[...l.t].forEach((ch,ci)=>{const g=GLYPH[ch],p=l.b/3;if(big&&hat.width&&!li&&!ci){x+=(g[0].length+1)*l.b;return;} // под шапкой снега нет
    for(let rx=0;rx<g[0].length;rx++){let ry=0;while(ry<7&&g[ry][rx]!=='1')ry++;const X=x+rx*l.b,Y=y+ry*l.b;if(ry>2)continue;for(let k=0;k<3;k++){const d=2+(R()*3.2|0),u=(k===1?2:1)+(R()*1.6|0);const xx=Math.round(X+k*p),ww=Math.ceil(p);c.fillStyle='#0d0e18';c.fillRect(xx,Math.round(Y-(u+1)*p),ww,Math.ceil(p));c.fillStyle='#ffffff';c.fillRect(xx,Math.round(Y-u*p),ww,Math.ceil(u*p+(d-1)*p*0.8));c.fillStyle='#a8ccf4';c.fillRect(xx,Math.round(Y+(d-1)*p*0.8),ww,Math.ceil(p*0.8));}}
    x+=(g[0].length+1)*l.b;});y+=7*l.b+10;});
  if(big&&hat.width){ // шапка НАДЕТА на букву «F»: мех охватывает верх буквы, под ним — тень на букве
   const b=9,g=GLYPH.F,w=g[0].length*b,x0=Math.round((src.width-cells(lines[0])*b)/2)-10,y0=26+up,sc=(w+17)/145,cx=x0+w/2,put=(dy,cc)=>{cc.save();cc.translate(cx,y0+b*1.15+dy);cc.rotate(-0.05);cc.drawImage(hat,-125*sc,-121*sc,200*sc,140*sc);cc.restore();};
   const sh=document.createElement('canvas');sh.width=cnv.width;sh.height=cnv.height;const q=sh.getContext('2d');q.globalAlpha=0.5;put(9,q);q.globalAlpha=0.75;put(4.5,q);q.globalAlpha=1;q.globalCompositeOperation='source-in';q.fillStyle='#1a1440';q.fillRect(0,0,sh.width,sh.height);
   c.save();c.beginPath();g.forEach((row,ry)=>[...row].forEach((v,rx)=>{if(v==='1')c.rect(x0+rx*b,y0+ry*b,b,b);}));c.clip();c.globalAlpha=0.62;c.drawImage(sh,0,0);c.restore();
   put(0,c);}
  return cnv;}
 makeLogo=function(cnv){return snowLogo(cnv,cnv.id==='logo');};
 const redo=()=>{['logo','logo2'].forEach(i=>{const e=$(i);if(e)makeLogo(e);});};redo();hat.onload=redo;
 // слои: снег, гирлянда, сугроб, ёлка, подарки
 const deco=document.createElement('div');deco.className='nydeco';deco.innerHTML='<i class="nysn a"></i><i class="nysn b"></i><i class="nyg a"></i><i class="nyg b"></i><i class="nydrift"></i><img class="nytree" src="'+N+'tree.png"><div class="nygifts"><img src="'+N+'gifts.png"></div>';
 menu.insertBefore(deco,menu.firstChild);
 menu.querySelectorAll('.mtile,.bb').forEach(b=>b.classList.add('nycap'));
 const roomy=()=>{const w=window.UIW||innerWidth;deco.classList.toggle('wide',w>1420);const tr=deco.querySelector('.nytree'),l=menu.querySelector('.mcol .mtile:last-of-type'),D=deco.getBoundingClientRect(),k=D.height/Math.max(1,deco.offsetHeight);if(l&&k){const free=(D.bottom-l.getBoundingClientRect().bottom)/k-(46-(innerHeight-D.bottom)/k-16)-12;const db=-(innerHeight-D.bottom)/k-16;deco.querySelector('.nydrift').style.bottom=db+'px';tr.style.bottom=deco.querySelector('.nygifts').style.bottom=(db+46)+'px';tr.style.height=Math.min(172,free)+'px';tr.style.visibility=free<84?'hidden':'';}};roomy();setTimeout(roomy,600);addEventListener('resize',()=>setTimeout(roomy,50));
 // меню закрыто — анимации украшений стоят
}
/* ---------- НОВОГОДНИЙ НАБОР ---------- */
const PK=[['drv','h_snow',80],['drv','h_deer',70],['acc','hm_santa',60],['acc','hm_top',50],['skn','s_flake',40]],PSRC={drv:'assets/drivers/',acc:'assets/acc/',skn:'assets/stk/'},PNM={drv:DRIVERS,acc:ACCS,skn:SKINS};
const needs=()=>PK.filter(([o,k])=>!SAVE[o][k]);
let PACK=90,OLD=310;const price=()=>{OLD=needs().reduce((a,x)=>a+x[2],0)+10;PACK=Math.max(60,Math.round(OLD*0.081)*10);/* весь набор — 250 кристаллов */}; // старым покупателям набора — доплата только за новые вещи
const packOn=()=>{price();return NY&&SAVE.nyPack!==2&&needs().length>0&&Date.now()<END;};
function offerTile(){let b=$('nyOffer');if(!packOn()){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.id='nyOffer';b.className='nyof';b.innerHTML='<img class="nyog" src="'+N+'gift0.png"><img class="nyos" src="'+N+'snowhat.png"><span class="nyob">−'+Math.round(100-PACK/OLD*100)+'%</span><span class="nyol">НАБОР</span><small></small>';b.onclick=openPack;menu.querySelectorAll('.mcol')[1].appendChild(b);}b.querySelector('small').textContent=left();b.querySelector('.nyob').textContent='−'+Math.round(100-PACK/OLD*100)+'%';}
function openPack(){SFX.click();if(!packOn())return;const T={drv:'водитель',acc:'на голову',skn:'наклейка'};
 const it=(im,t,s,o)=>'<div class="nyit"><i><img src="'+im+'"></i><b>'+t+'</b><small>'+(o?'уже есть':s)+'</small></div>';
 popg('<div class="nypk"><div class="nyhero"><i class="nyray"></i><img src="'+N+'snowhat.png"><span class="nyburst">−'+Math.round(100-PACK/OLD*100)+'%</span><div class="nytm">До конца: <b id="nyT">'+left()+'</b></div></div><div class="nyr"><canvas id="nyTtl"></canvas><div class="nyits">'+
  PK.map(([o,k])=>it(PSRC[o]+k+'.png',PNM[o][k].name,T[o],SAVE[o][k])).join('')+it('assets/ui/c4.png','1 000','монет',0)+
  '</div><div class="nybuy"><button class="pxbtn red2" id="nyNo">Закрыть</button><button class="pxbtn grn2" id="nyYes"><s>'+OLD+'</s> '+PACK+' <img src="assets/ui/gem.png"></button></div></div></div>');
 $('popgIn').classList.add('nypop');const c=$('nyTtl');pxText(c,'Новогодний набор','ice',18);fontOk.then(()=>c.isConnected&&pxText(c,'Новогодний набор','ice',18));
 $('nyNo').onclick=closePop;$('nyYes').onclick=()=>{if(!packOn())return closePop();if(!pay([PACK,'g']))return;SAVE.nyPack=2;PK.forEach(([o,k])=>{SAVE[o][k]=true;});SAVE.coins+=1000;SAVE.look[0].d='h_snow';save();offerTile();
  popg('<div class="nydone"><canvas id="nyTtl"></canvas><div class="nyits">'+PK.map(([o,k])=>'<div class="nyit"><i><img src="'+PSRC[o]+k+'.png"></i></div>').join('')+'<div class="nyit"><i><img src="assets/ui/c4.png"></i></div></div><p>Снеговик уже за рулём. Олень, шапки и наклейка ждут в гараже.</p><button class="pxbtn grn2" style="padding:8px 30px;font-size:22px" id="nyOk">Отлично!</button></div>');pxText($('nyTtl'),'Набор твой!','gold',20);$('nyOk').onclick=closePop;try{uiSnd('ui_win',0.5);}catch(e){}refreshMain();};}
FH_nyPack=openPack;
{const _p=popg;popg=function(h){$('popgIn').classList.remove('nypop');return _p(h);};}
offerTile();{const _r=refreshMain;refreshMain=function(){_r();offerTile();const t=$('nyT');if(t)t.textContent=left();};}

/* ---------- стили ---------- */
const st=document.createElement('style');st.textContent=`
.nynew{position:absolute;left:6px;top:6px;background:#e62e32;color:#fff;font-weight:900;font-size:13px;padding:2px 9px;border:3px solid #0d0e18;transform:rotate(-4deg)}
/* пауза */
#pause{background:rgba(6,8,26,.68);overflow:hidden}
.pzwrap{position:relative;margin:auto;top:22px;transform-origin:50% -300px;animation:pzdrop .7s cubic-bezier(.25,1.35,.45,1) both}
@keyframes pzdrop{0%{transform:translateY(-120%) rotate(-3deg)}55%{transform:translateY(0) rotate(1.6deg)}75%{transform:rotate(-.8deg)}100%{transform:none}}
.pzch{position:absolute;bottom:calc(100% - 26px);width:36px;height:900px;background:url(${N}chain.png) 0 100%/36px 40px repeat-y}.pzch.a{left:84px}.pzch.b{right:84px}
.pzplate{position:relative;width:min(700px,94vw);box-sizing:border-box;border:36px solid transparent;border-image:url(${N}plate.png) 48 fill/36px stretch;image-rendering:pixelated;display:flex;flex-direction:column;align-items:center;gap:14px;padding:14px 6px 2px}
.pzt{position:absolute;z-index:1;top:-104px;left:50%;height:104px;transform:translateX(-50%);image-rendering:pixelated}
.pzsc{display:flex;align-items:center;justify-content:center;gap:12px;width:100%}
.pzh{width:74px;height:74px;flex:none;background:url(${N}frm_w.png) center/100% 100%;display:flex;align-items:center;justify-content:center;image-rendering:pixelated}.pzh.r{background-image:url(${N}frm_r.png)}.pzh canvas{width:54px;height:54px;image-rendering:auto}.pzh.r canvas{transform:scaleX(-1)}
.pn{flex:1;min-width:0;font-weight:900;font-size:21px;text-transform:uppercase;text-shadow:2px 2px 0 #0d0e18;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8cc4ff}.pn.a{text-align:left}.pn.b{text-align:right;color:#ff9a8c}
.pzn{font-weight:900;font-style:italic;font-size:46px;line-height:1;text-shadow:3px 3px 0 #0d0e18;white-space:nowrap}.pzn em{font-style:inherit;color:#ffd23f;margin:0 8px}
.pzrow{display:flex;align-items:stretch;justify-content:center;gap:14px;width:100%}
.pzrow .pxbtn{display:flex;align-items:center;justify-content:center;gap:4px;padding:2px;overflow:hidden}
.pzsq{flex:0 0 146px;height:124px;flex-direction:column;font-size:20px}.pzsq img{height:56px}html .pzgo{flex:1 1 auto;height:124px;font-size:23.5px;gap:12px!important;animation:pzpulse 1.4s ease-in-out infinite}.pzgo img{height:46px}
@keyframes pzpulse{50%{transform:scale(1.03)}}
.pztg{display:flex;gap:12px;justify-content:center}html .pztb{position:relative;width:172px;height:76px;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 4px;font-size:19px}.pztb img{height:34px}.pztb.no img{filter:grayscale(1) brightness(.6)}.pztb.no span{opacity:.5}.pztb.no i{position:absolute;left:12px;width:44px;top:46%;height:7px;background:#ff3b30;border:2px solid #0d0e18;transform:rotate(-38deg)}
/* итоги */
#over{overflow:hidden}
.ovfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated}
#resP{width:100%!important;max-width:none;padding:0!important;border:0!important;border-image:none!important;background:none!important;filter:none!important;display:flex;flex-direction:column;align-items:center;animation:none}
#resP .ovsrc{position:absolute;opacity:0;pointer-events:none;height:0;overflow:hidden}
.ovtop{display:flex;align-items:flex-end;justify-content:center;height:88px;margin-bottom:-16px;position:relative;z-index:1}
#resP .resbadge{position:relative;left:auto;top:auto;transform:none;width:104px;height:104px;animation:ovpop .5s .25s cubic-bezier(.2,1.8,.4,1) both}
.ovst{width:62px;image-rendering:pixelated;animation:ovpop .45s .45s cubic-bezier(.2,1.8,.4,1) both}.ovst.b{animation-delay:.58s}.ovst.a{margin-right:4px}.ovst.b{margin-left:4px}
@keyframes ovpop{from{transform:scale(0) rotate(-50deg);opacity:0}to{transform:none;opacity:1}}
.ovtitle{height:116px;max-width:92vw;object-fit:contain;image-rendering:pixelated;position:relative;z-index:2;animation:ovslam .42s cubic-bezier(.3,1.5,.5,1) both}
@keyframes ovslam{from{transform:scale(2.6);opacity:0}to{transform:none;opacity:1}}
.ovband{position:relative;width:100%;height:222px;margin-top:-30px;display:flex;align-items:center;justify-content:center}
.ovband::before{content:'';position:absolute;top:0;bottom:0;left:-400px;right:-400px;background:url(${N}band_w.png) 50% 0/137px 100% repeat-x;image-rendering:pixelated;box-shadow:0 14px 0 rgba(6,6,18,.45);animation:ovslide .45s .08s cubic-bezier(.2,.9,.3,1) both}
#resP.lose .ovband::before{background-image:url(${N}band_l.png)}
@keyframes ovslide{from{transform:translateX(-110%)}to{transform:none}}
.ovmid{position:relative;display:flex;align-items:center;justify-content:center;gap:26px;padding-top:12px}
.ovside{position:relative;display:flex;align-items:center;gap:6px;animation:ovl .45s .3s cubic-bezier(.2,1.2,.4,1) both}.ovside.r{flex-direction:row-reverse;animation-name:ovr}
@keyframes ovl{from{transform:translateX(-300px);opacity:0}to{transform:none;opacity:1}}@keyframes ovr{from{transform:translateX(300px);opacity:0}to{transform:none;opacity:1}}
.ovcar canvas{display:block;width:270px;height:150px;margin:0 -14px 10px;image-rendering:auto}.ovside.r .ovcar canvas{transform:scaleX(-1)}
.ovfr{position:relative;z-index:1;width:118px;height:118px;flex:none;background:url(${N}frm_w.png) center/100% 100%;image-rendering:pixelated;display:flex;align-items:center;justify-content:center;margin-bottom:30px}.ovside.r .ovfr{background-image:url(${N}frm_r.png)}
.ovfr canvas{width:94px;height:94px;image-rendering:auto}.ovside.r .ovfr canvas{transform:scaleX(-1)}
.ovside>b{position:absolute;bottom:4px;right:0;z-index:2;width:118px;text-align:center;font-size:19px;text-shadow:2px 2px 0 #0d0e18;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ovside.r>b{right:auto;left:0}
.ovcrown{display:none;position:absolute;top:-30px;left:50%;width:72px;margin-left:-36px;animation:bob 1.4s ease-in-out infinite}.ovside.win .ovcrown{display:block}
.ovside.los .ovfr{filter:grayscale(.75) brightness(.7)}.ovside.los .ovcar canvas{filter:grayscale(.7) brightness(.6);transform:rotate(180deg) scaleX(-1)}.ovside.r.los .ovcar canvas{transform:rotate(180deg)}
#resP .resscore{font-size:100px;line-height:1;margin:0;white-space:nowrap;min-width:210px;text-shadow:5px 5px 0 #0d0e18,-3px -3px 0 #0d0e18,3px -3px 0 #0d0e18,-3px 3px 0 #0d0e18;animation:ovslam .4s .5s cubic-bezier(.3,1.5,.5,1) both}
#resP .resscore i{font-style:italic;margin:0 12px 0 20px;opacity:.75}#resP.solo .ovside{display:none}
#resP .resrew{margin:20px 0 12px;gap:14px;flex-wrap:nowrap}#resP .rr{border:0;border-radius:0;border-style:solid;border-width:10px 14px;border-image:url(${U}row.png) 34 40 fill/10px 14px stretch;background:none;padding:0 14px;font-size:28px;width:auto;white-space:nowrap}#resP .rr .uii{width:36px;height:36px}#resP .rr .xp{font-size:19px;background:#7ee35a;text-shadow:none}
#resP .resbtns{gap:18px}#resP .rbtn{height:88px;min-width:250px;font-size:28px;padding:0 18px;display:flex;align-items:center;justify-content:center}#resP .rbtn .bi{height:44px;margin-right:10px}#resP #again{min-width:310px;font-size:32px}
#resP #again{animation:fadeUp .4s .8s both,pzp2 1.5s 1.4s ease-in-out infinite}@keyframes pzp2{50%{transform:scale(1.03)}}#resP #toMenu2{animation:fadeUp .4s .95s both}
@media (max-aspect-ratio:3/2){.ovcar canvas{width:216px;height:120px}.ovmid{gap:14px}#resP .resscore{font-size:86px;min-width:170px}}
/* новогоднее меню */
.nydeco{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:visible}.nysn{image-rendering:pixelated}
.nysn{position:absolute;inset:-640px 0 0 0;will-change:transform}.nysn.a{background:url(${N}snow0.png) 0 0/640px;animation:nyfall 16s linear infinite}.nysn.b{background:url(${N}snow1.png) 0 0/640px;animation:nyfall 9s linear infinite}
@keyframes nyfall{to{transform:translate3d(0,640px,0)}}
.nydeco{clip-path:inset(0 -200px -60px -200px)}.nydeco::before{content:'';position:absolute;inset:0 -200px -60px;background:radial-gradient(ellipse at 50% 48%,rgba(8,10,44,.5),rgba(8,10,44,.22) 60%,rgba(8,10,44,.34))}
.nyg{position:absolute;left:-200px;right:-200px;top:-6px;height:52px;background:url(${N}garl0.png) 50% 0/252px 52px repeat-x}.nyg.b{background-image:url(${N}garl1.png);animation:nybl 1.3s steps(1) infinite}@keyframes nybl{50%{opacity:0}}
.nydrift{z-index:1;position:absolute;left:-200px;right:-200px;bottom:-60px;height:128px;background:url(${N}drift.png) 50% 0/690px 128px repeat-x}
.nytree,.nygifts{display:none;position:absolute;bottom:14px}.nydeco.wide .nytree{display:block;left:10px;height:172px}.nydeco.wide .nygifts{display:flex;right:16px;align-items:flex-end}.nygifts img{height:112px}
#menu .nycap{overflow:visible!important}
#menu .nycap::before{content:'';position:absolute;pointer-events:none;background:0 0/100% auto no-repeat;z-index:1}
#menu .mtile.nycap::before{background-image:url(${N}cap_s.png);left:-9px;right:-9px;top:-16px;height:56px}
#menu .bb.side.nycap::before{background-image:url(${N}cap_m.png);left:-8px;right:-8px;top:-18px;height:60px}
#menu .bb.main.nycap::before{background-image:url(${N}cap_l.png);left:-8px;right:-8px;top:-20px;height:60px}
#menu .nycap .ti{position:relative;z-index:2}#menu .mtile.nycap .ti{margin-top:12px}#menu .bb.side.nycap .ti{margin-top:8px}
#menu .badge,#menu .nw{z-index:2}
/* плашка набора */
.nyof{font:inherit;color:#fff;cursor:pointer;pointer-events:auto;position:relative;align-self:flex-end;width:calc(100% + 26px);height:min(14vw,118px);margin:14px 0 0 -26px;box-sizing:border-box;border:0;border-style:solid;border-width:10px 13px 14px 13px;border-image:url(${U}b_red.png) 40 44 48 44 fill/10px 13px 14px 13px stretch;background:none;animation:nypeek 5s ease-in-out infinite}
@keyframes nypeek{0%,70%,100%{transform:none}76%{transform:translateX(-16px)}80%{transform:translateX(-10px) rotate(-2deg)}84%{transform:translateX(-16px) rotate(1deg)}92%{transform:translateX(-14px)}}
.nyos{position:absolute;left:-30px;top:-26px;width:92px;image-rendering:auto;filter:drop-shadow(0 4px 0 #0d0e1888)}.nyog{position:absolute;right:-4px;top:-22px;width:54px;image-rendering:pixelated;display:none}
.nyob{position:absolute;right:-6px;top:-14px;width:72px;height:72px;display:flex;align-items:center;justify-content:center;background:url(${N}burst.png) center/100% 100%;font-weight:900;font-size:17px;text-shadow:2px 2px 0 #0d0e18;transform:rotate(8deg)}
.nyol{white-space:nowrap;position:absolute;left:0;right:0;bottom:14px;text-align:center;font-weight:900;font-size:22px;line-height:1;text-shadow:2px 2px 0 #0d0e18,-1px -1px 0 #0d0e18}.nyof small{position:absolute;left:0;right:0;bottom:-5px;text-align:center;font-weight:900;font-size:19px;line-height:1;color:#ffe45a;text-shadow:2px 2px 0 #0d0e18}
/* окно набора */
#popgIn.nypop,#popgIn:has(.nydone){max-height:none}
.nypk{display:flex;gap:16px;width:min(980px,88vw)}
.nyhero{position:relative;flex:0 0 34%;min-height:390px;background:linear-gradient(#0d0e1800 60%,#0d0e18cc),url(${N}pack.jpg) 50% 50%/cover;border:4px solid #0d0e18;overflow:hidden;display:flex;align-items:center;justify-content:center}
.nyhero>img{position:relative;width:86%;image-rendering:auto;animation:bob 2.4s ease-in-out infinite;filter:drop-shadow(0 8px 0 #0d0e1899)}
.nyray{position:absolute;inset:-60%;background:repeating-conic-gradient(#fff3 0 9deg,transparent 9deg 20deg);animation:spin 24s linear infinite}
.nyburst{position:absolute;left:4px;top:4px;width:112px;height:112px;display:flex;align-items:center;justify-content:center;background:url(${N}burst.png) center/100% 100%;font-weight:900;font-size:27px;text-shadow:3px 3px 0 #0d0e18;transform:rotate(-10deg)}
.nytm{position:absolute;left:0;right:0;bottom:8px;font-weight:900;font-size:19px;text-shadow:2px 2px 0 #0d0e18}.nytm b{color:#ffe45a}
.nyr{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px}#nyTtl{height:76px;max-width:100%;object-fit:contain;image-rendering:pixelated}
.nyits{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;width:100%}.nyit{display:grid;justify-items:center;text-align:center;align-items:center;border-style:solid;border-width:9px 12px;border-image:url(${U}row.png) 34 40 fill/9px 12px stretch;padding:0 4px 7px}
.nyit i{width:76px;height:70px;display:flex;align-items:center;justify-content:center;background:radial-gradient(#4aa0f088,transparent 70%)}.nyit i img{max-width:70px;max-height:66px;object-fit:contain}.nyit b{font-size:18px;line-height:1.05;align-self:end;text-shadow:2px 2px 0 #0d0e18}.nyit small{font-size:15px;line-height:1.1;align-self:start;color:#b8d0ff}
.nybuy{display:flex;gap:14px;align-items:stretch}.nybuy .pxbtn{height:80px;font-size:22px;padding:0 16px;display:flex;align-items:center;gap:10px}#nyYes{font-size:36px;min-width:300px;justify-content:center}#nyYes s{font-size:29px;color:#fff;text-decoration:none;position:relative;opacity:.9}#nyYes s::after{content:'';position:absolute;left:-5px;right:-5px;top:52%;height:4px;background:#ff2a20;transform:rotate(-12deg)}#nyYes img{height:42px;margin:0}
.nydone{display:flex;flex-direction:column;align-items:center;gap:12px}.nydone .nyits{grid-template-columns:repeat(6,1fr)}.nydone .nyit{display:flex}.nydone p{margin:0;font-weight:800;font-size:20px}
#menu .plus{overflow:visible}#menu .plus::before{content:'';position:absolute;inset:-14px -8px;pointer-events:auto}
#popg:not(.hide)~.toast,body:has(#popg:not(.hide)) .toast{top:auto!important;bottom:26px!important}
/* гирлянда на остальных экранах */
html.ny .scr.full{overflow:visible}html.ny .scr.full .topbar{position:relative}html.ny .scr.full .topbar::before{content:'';position:absolute;left:-60px;right:-60px;top:-6px;height:38px;background:url(${N}garl0.png) 50% 0/184px 38px repeat-x;pointer-events:none;opacity:.95;z-index:-1}
html.ny .pzplate{border-width:46px 40px 42px;padding:4px 2px 0;border-image:url(${N}plate_ny.png) 72 62 66 62 fill/46px 40px 42px 40px stretch;image-rendering:auto}
`;document.head.appendChild(st);
})();

;/* ==== nycars ==== */
/* ===== FALL HEAD — новогодние машины и две обычные новинки =====
 Устроены так же, как GEN_CARS в index.html: кузов и колесо — PNG в assets/cars/gen, здесь замеры и характеристики.
 В праздники (FH_NY) новогодние стоят в магазине первыми, после праздников остаются в конце списка и работают как обычно. */
(function(){
const META={
 ny_ice:{"w":457,"h":211,"sc":0.385,"wheels":[[126.1,197.4,51.7],[317.7,197.4,51.7]],"head":[205.5,59.2],"front":450,"rear":6,"roof":5,"body":[[36.6,129.4,28.6],[36.6,58.6,28.6],[91.4,127.4,28.6],[91.4,40.6,28.6],[146.2,118.4,28.6],[146.2,85.6,28.6],[201.1,176.4,28.6],[201.1,74.6,28.6],[255.9,176.4,28.6],[255.9,115.6,28.6],[310.8,115.4,28.6],[310.8,73.6,28.6],[365.6,141.4,28.6],[365.6,54.6,28.6],[420.4,121.4,28.6],[420.4,78.6,28.6]],"wy":197.4},
 ny_sled:{"w":461,"h":254,"sc":0.378,"wheels":[[133.0,239.6,51.1],[324.5,239.6,51.1]],"head":[216.0,74.7],"front":454,"rear":5,"roof":5,"body":[[36.9,219.2,28.8],[36.9,79.8,28.8],[92.2,178.2,28.8],[92.2,34.8,28.8],[147.5,159.2,28.8],[147.5,59.8,28.8],[202.8,219.2,28.8],[202.8,88.8,28.8],[258.2,219.2,28.8],[258.2,142.8,28.8],[313.5,158.2,28.8],[368.8,180.2,28.8],[368.8,111.8,28.8],[424.1,214.2,28.8]],"wy":239.6},
 ny_ginger:{"w":454,"h":235,"sc":0.374,"wheels":[[111,227,53],[337,227,53]],"head":[214,83],"front":441,"rear":3,"roof":13,"body":[[36.3,186.6,28.4],[36.3,46.4,28.4],[90.8,147.6,28.4],[90.8,67.4,28.4],[145.3,153.6,28.4],[145.3,70.4,28.4],[199.8,203.6,28.4],[199.8,87.4,28.4],[254.2,203.6,28.4],[254.2,142.4,28.4],[308.7,151.6,28.4],[308.7,116.4,28.4],[363.2,149.6,28.4],[417.7,190.6,28.4],[417.7,150.4,28.4]],"wy":227},
 ny_plow:{"w":469,"h":251,"sc":0.4,"wheels":[[103.8,225.3,51.7],[291.7,225.3,51.7]],"head":[229.1,75.3],"front":463,"rear":5,"roof":6,"body":[[37.5,198.7,29.3],[37.5,134.3,29.3],[93.8,142.7,29.3],[93.8,70.3,29.3],[150.1,166.7,29.3],[150.1,35.3,29.3],[206.4,196.7,29.3],[206.4,90.3,29.3],[262.6,150.7,29.3],[318.9,148.7,29.3],[375.2,214.7,29.3],[375.2,140.3,29.3],[431.5,204.7,29.3],[431.5,137.3,29.3]],"wy":225.3},
 ny_tree:{"w":452,"h":269,"sc":0.3783,"wheels":[[102.5,261.6,51.5],[334.2,261.1,52.0]],"head":[202,137],"front":438,"rear":6,"roof":3,"body":[[36.2,219.8,28.2],[36.2,110.2,28.2],[90.4,174.8,28.2],[90.4,40.2,28.2],[144.6,197.8,28.2],[144.6,94.2,28.2],[198.9,236.8,28.2],[198.9,128.2,28.2],[253.1,237.8,28.2],[253.1,183.2,28.2],[307.4,176.8,28.2],[361.6,176.8,28.2],[415.8,218.8,28.2],[415.8,178.2,28.2]],"wy":261.3},
 bath:{"w":456,"h":216,"sc":0.376,"wheels":[[109,191,52],[331,191,52]],"head":[204,55],"front":443,"rear":11,"roof":7,"body":[[36.5,126.5,28.5],[91.2,111.5,28.5],[91.2,36.5,28.5],[145.9,121.5,28.5],[145.9,68.5,28.5],[200.6,184.5,28.5],[200.6,59.5,28.5],[255.4,184.5,28.5],[255.4,114.5,28.5],[310.1,116.0,25.0],[364.8,119.5,28.5],[419.5,131.5,28.5]],"wy":191},
 pirate:{"w":456,"h":283,"sc":0.382,"wheels":[[102.6,267.5,51.1],[321.4,267.5,51.1]],"head":[177.6,129.9],"front":450,"rear":5,"roof":6,"body":[[36.5,241.5,28.5],[36.5,136.5,28.5],[91.2,186.5,28.5],[91.2,47.5,28.5],[145.9,206.5,28.5],[145.9,53.5,28.5],[200.6,247.5,28.5],[200.6,59.5,28.5],[255.4,247.5,28.5],[255.4,161.5,28.5],[310.1,186.5,28.5],[310.1,154.5,28.5],[364.8,206.5,28.5],[364.8,97.5,28.5],[419.5,197.5,28.5],[419.5,107.5,28.5]],"wy":267.5},
 rhino:{"w":456,"h":150,"sc":0.385,"wheels":[[94,139,49],[300,139,49]],"head":[178,24],"front":449,"rear":5,"roof":4,"body":[[28.5,103.5,28.5],[28.5,79.5,28.5],[85.5,77.5,28.5],[85.5,51.5,28.5],[142.5,118.5,28.5],[142.5,34.5,28.5],[199.5,115.5,28.5],[199.5,73.5,28.5],[256.5,115.5,28.5],[256.5,40.5,28.5],[313.5,87.5,28.5],[313.5,54.5,28.5],[370.5,109.5,28.5],[370.5,63.5,28.5],[427.5,115.5,28.5]],"wy":139},
 ufo:{"w":456,"h":146,"sc":0.385,"wheels":[[107,140,49],[331,140,49]],"head":[180,24],"front":449,"rear":5,"roof":4,"body":[[28.5,89.5,28.5],[85.5,87.5,28.5],[85.5,66.5,28.5],[142.5,110.5,28.5],[142.5,36.5,28.5],[199.5,116.5,28.5],[199.5,72.5,28.5],[256.5,115.5,28.5],[256.5,36.5,28.5],[313.5,79.5,28.5],[313.5,63.5,28.5],[370.5,110.5,28.5],[370.5,71.5,28.5],[427.5,90.5,28.5],[427.5,59.5,28.5]],"wy":140}};
// m — картинка, p — перк, pr — цена, bg — фон карточки
const NEW={
 n_sled:{m:'ny_sled',ny:1,name:'Сани Деда Мороза',desc:'Быстрые сани с мешком подарков',mass:1.1,top:1.15,acc:1.12,grip:1.0,air:1.15,nitro:1.2,p:'dash',pr:[260,'g'],bg:'ice'},
 n_ice:{m:'ny_ice',ny:1,name:'Ледяной дракон',desc:'Не скользит на льду, мощный разгон и нитро',mass:1.15,top:1.06,acc:1.04,grip:1.05,air:1.15,nitro:1.15,iceGrip:true,p:null,pr:[320,'g'],bg:'ice'},
 n_ginger:{m:'ny_ginger',ny:1,name:'Пряничный домик',desc:'Сам себя чинит глазурью',mass:1.2,top:1.0,acc:1.02,grip:1.1,air:1.0,nitro:1.05,p:'repair',pr:[4500,'c'],bg:'stadium'},
 n_plow:{m:'ny_plow',ny:1,name:'Снегоуборщик',desc:'Тяжёлый, с отвалом для сугробов и врагов',mass:1.8,top:0.86,acc:0.88,grip:1.25,air:0.65,nitro:1.0,iceGrip:true,p:'scoop',pr:[7500,'c'],bg:'ice'},
 n_tree:{m:'ny_tree',ny:1,name:'Ёлочный пикап',desc:'Везёт ёлку и подарки',mass:1.35,top:0.92,acc:0.9,grip:1.02,air:0.95,nitro:1.1,p:'shock',pr:[5500,'c'],bg:'farm'},
 n_bath:{m:'bath',name:'Ванна',desc:'С душем, пеной и уточкой',mass:1.1,top:1.02,acc:1.05,grip:1.0,air:1.15,nitro:1.05,p:'water',pr:[4000,'c'],bg:'sea'},
 n_pirate:{m:'pirate',name:'Пиратский корабль',desc:'Палит из бортовой пушки',mass:1.35,top:0.98,acc:0.98,grip:1.1,air:0.9,nitro:1.05,p:'cannon',pr:[8500,'c'],bg:'sea'},
 n_rhino:{m:'rhino',name:'Носорог',desc:'Броня и рог: разогнался — держись',mass:1.45,top:.98,acc:1.0,grip:1.12,air:.9,nitro:1.1,p:'dash',pr:[7000,'c'],bg:'desert'},
 n_ufo:{m:'ufo',name:'НЛО',desc:'Захватывает соперника лучом и тащит к себе',mass:1.1,top:1.04,acc:1.04,grip:1.05,air:1.15,nitro:1.1,p:'magnet',pr:[240,'g'],bg:'space'}
};
Object.assign(GEN_META,META);const ks=Object.keys(NEW);
for(const k of ks){const o=NEW[k],f='gen_'+o.m;GEN_CARS[k]=o;CARS[k]=buildGenCar(k,o);if(o.iceGrip)CARS[k].iceGrip=true;
 for(const w of ['car','wheel']){const im=new Image();im.onload=()=>{IMG[w+'_'+f]=im;};im.src='assets/cars/gen/'+f+(w==='car'?'_body':'_wheel')+'.png';}
 PERK_OF[k]=o.p;CAR_PRICE[k]=o.pr;CARD_BG[k]=o.bg;if(!CAR_KEYS.includes(k))CAR_KEYS.push(k);
 if(!SAVE.cars[k])SAVE.cars[k]={own:false,lvl:1};}
// порядок в магазине и гараже
const ny=ks.filter(k=>NEW[k].ny),usual=ks.filter(k=>!NEW[k].ny);
if(FH_NY)CAR_ORDER.unshift(...ny);
CAR_ORDER.push(...usual);if(!FH_NY)CAR_ORDER.push(...ny);
// index.html читает выбор до загрузки этого файла и новую машину не узнаёт — возвращаем её
try{const s=SAVE.sel&&SAVE.sel.cars;if(Array.isArray(s))s.slice(0,2).forEach((k,i)=>{if(NEW[k]&&SAVE.cars[k].own)SEL.cars[i]=k;});}catch(e){}
FH_NYCARS=ny;
})();

;/* ==== wpnfit ==== */
/* ===== FALL HEAD — посадка оружия по контуру машины =====
 Контур берётся с самой картинки кузова (непрозрачные пиксели), а не с физических кругов.
 У каждого оружия своя опора (пиксели на его PNG): подошва станины, задняя плита тарана и т.п.
 Место ищется один раз на пару «машина+оружие» и запоминается; каждый кадр только рисуем.
 Координаты — «чертёж» машины: x вперёд, y вниз. */
(function(){
/* kind: top — стоит на кузове, front — на переднем бампере, rear — сзади, belly — под днищем.
   foot:[x0,x1,y] — подошва в пикселях картинки; side:[x,y0,y1] — плита, которой прижато к борту;
   muz — дуло/точка удара; mir — картинка смотрит назад; lv — ствол держим почти ровно */
const S={
 cannon:{im:'w_cannon',kind:'top',z:'hood',w:58,foot:[10,142,121],muz:[199,37],lv:1},
 laser:{im:'w_laser',kind:'top',z:'hood',w:52,foot:[165,282,313],muz:[427,126],lv:1},
 flame:{im:'w_flame',kind:'top',z:'hood',w:60,foot:[30,106,113],muz:[199,48],lv:1},
 shotgun:{im:'w_shotgun',kind:'top',z:'hood',w:58,foot:[70,182,193],muz:[333,72],lv:1},
 harpoon:{im:'w_harpoon',kind:'top',z:'hood',w:56,foot:[46,156,192],muz:[380,67],lv:1},
 glove:{im:'w_glove',kind:'top',z:'hood',w:50,foot:[36,144,203],muz:[275,88],lv:1},
 chick:{im:'w_chick',kind:'top',z:'hood',w:58,foot:[14,221,193],muz:[236,78],lv:1},
 swap:{im:'w_swap',kind:'top',z:'hood',w:58,foot:[13,214,182],muz:[236,74],lv:1},
 tapok:{im:'w_tapok',kind:'top',z:'deck',w:54,foot:[15,228,202],muz:[70,60]},
 piano:{im:'w_piano',kind:'top',z:'deck',w:46,foot:[1,184,190],muz:[190,106]},
 boomer:{im:'w_boomer',kind:'top',z:'hood',w:58,foot:[66,201,225],muz:[330,105],lv:1},
 hole:{im:'w_hole',kind:'top',z:'hood',w:58,foot:[62,192,177],muz:[290,66],lv:1},
 icer:{im:'w_icer',kind:'top',z:'hood',w:60,foot:[47,146,215],muz:[330,99],lv:1},
 caneh:{im:'w_caneh',kind:'top',z:'hood',w:56,foot:[9,149,187],muz:[277,69],lv:1},
 salute:{im:'w_salute',kind:'top',z:'deck',w:36,foot:[8,195,217],muz:[117,8],lv:1},
 rocketl:{im:'w_rocketl',kind:'top',z:'deck',w:44,foot:[30,140,160],muz:[199,78],lv:1},
 tesla:{im:'w_tesla',kind:'top',z:'deck',w:40,foot:[41,166,230],muz:[335,108],lv:1},
 shieldgen:{im:'w_shieldgen',kind:'top',z:'deck',w:40,foot:[23,236,266],muz:[132,120]},
 mines:{im:'w_mine',kind:'top',z:'rear',w:30,foot:[45,155,113],muz:[100,60]},
 flail:{im:'w_flailb',kind:'top',z:'rear',w:26,foot:[23,131,163],muz:[126,50],mir:1},
 booster:{im:'w_booster',kind:'rear',w:44,side:[3,47,92],foot:[60,170,136],muz:[190,76],mir:1},
 ram:{im:'w_ram',kind:'front',w:52,side:[3,38,116],foot:[5,80,132],muz:[123,71]},
 drill:{im:'w_drill',kind:'front',w:58,side:[3,28,96],foot:[10,88,117],muz:[97,60]},
 saw:{im:'saw_mount',kind:'front',w:WART.saw.mount[0]*WART.saw.s,side:[20,84,190],foot:[18,101,193],muz:[210,112],ex:'disc'},
 hammer:{im:'hammer_base',kind:'top',z:'hood',w:WART.hammer.size[0]*WART.hammer.s,foot:[21,128,229],muz:[75,188],ex:'hammer_arm',lv:1},
 '#turret':{im:'w_turret',kind:'top',z:'deck',w:38,foot:[1,136,147],muz:[199,56],lv:1},
 '#mini':{im:'w_turret',kind:'top',z:'hood',w:44,foot:[1,136,147],muz:[199,56],lv:1},
 '#mirror':{im:'w_mirror',kind:'top',z:'hood',w:32,foot:[2,148,186],muz:[100,90]},
 '#guard':{im:'w_guard',kind:'top',z:'deck',w:34,foot:[1,137,156],muz:[148,78]},
 '#spoil':{im:'w_spoil',kind:'top',z:'rear',w:46,foot:[42,198,130],muz:[20,50]}
};
S['#cannon']=Object.assign({},S.cannon);S['#rocket']=Object.assign({},S.booster);S['#saw']=Object.assign({},S.saw);
/* хлипкие детали: тарелка, флаг, верхушка ёлки. По умолчанию оружие туда не ставим (игрок сам — может).
   Прямоугольник в долях картинки [x0,y0,x1,y1] и штраф */
const FRAIL={o_rover:[0,0,.46,.32,90],o_robot:[0,0,.4,.4,60],o_dragon:[0,0,.5,.3,25],n_pirate:[.1,0,.46,.33,90],n_sled:[0,0,.38,.28,90],n_plow:[.08,0,.37,.22,90],n_ice:[0,0,.3,.45,60],n_tree:[.12,0,.4,.3,90],n_bath:[0,0,.32,.3,70]};
// заднее оружие этих машин — на кронштейне сзади: сверху мешают тарелка, душ, флаг
const BACKK={n_bath:1,o_rover:1,n_pirate:1,n_sled:1,n_plow:1,n_ice:1};
function frail(P,x,y){const f=FRAIL[P.type];if(!f)return 0;const u=(x-P.x0)*Q/P.W,v=(y-P.y0)*Q/P.H;return u>=f[0]&&u<=f[2]&&v>=f[1]&&v<=f[3]?f[4]:0;}
const Q=2; // клеток на единицу чертежа
/* ---------- маска кузова ---------- */
const PF={},CUT={o_rocket:0.21};
/* точечно: где общая логика упирается в рог, фонарь, тарелку — другая зона; NT — не ставить на лестницу */
const ZN={o_beetle:{hood:'deck'},o_pumpkin:{deck:'hood',wings:'hood'},c_armored:{deck:'hood'},o_rover:{deck:'hood',wings:'hood'},o_robot:{wings:'hood'},n_pirate:{deck:'hood',wings:'hood'},n_sled:{deck:'hood',wings:'hood'},n_plow:{deck:'hood',wings:'hood'},n_ice:{deck:'hood',wings:'hood'},n_tree:{deck:'hood',mines:'hood',wings:'hood'},n_bath:{deck:'hood',wings:'hood'}},NT={o_fire:'hood'};
function prof(type){const d=CARS[type],im=d.sprite&&IMG['car_'+d.sprite];let P=PF[type];if(P&&(P.real||!im))return P;
 let x0,y0,W,H,A=null;
 if(im){const sp=d.spr,w=(sp.w||256)*sp.sc,h=(sp.h||128)*sp.sc;x0=-sp.ox*sp.sc;y0=-sp.oy*sp.sc;W=Math.ceil(w*Q);H=Math.ceil(h*Q);
  try{const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w*Q,h*Q);const a=x.getImageData(0,0,W,H).data;A=new Uint8Array(W*H);for(let i=0;i<W*H;i++)A[i]=a[i*4+3]>120?1:0;}catch(e){A=null;}}
 const real=!!im;
 if(!A){const b=d.body;x0=Math.min(...b.map(q=>q[0]-q[2]));y0=Math.min(...b.map(q=>q[1]-q[2]));W=Math.ceil((Math.max(...b.map(q=>q[0]+q[2]))-x0)*Q);H=Math.ceil((Math.max(...b.map(q=>q[1]+q[2]))-y0)*Q);A=new Uint8Array(W*H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=x0+i/Q,y=y0+j/Q;for(const q of b)if((x-q[0])**2+(y-q[1])**2<q[2]*q[2]){A[j*W+i]=1;break;}}}
 const A0=A.slice(); // всё нарисованное: с этим оружие не должно пересекаться
 // нарисованное пламя и т.п. опорой не считается
 const CT=CUT[type];if(CT)for(let j=0;j<H;j++)for(let i=0;i<W*CT;i++)A[j*W+i]=0;
 const inW=(x,y)=>d.wheels.some(w=>(x-w[0])**2+(y-w[1])**2<((w[2]||d.wheelR)+4)**2);
 // «крепкие» поверхности без антенн и труб: [0] — корпус, [1] — ещё и спойлеры, стрела, лестница
 const tops=[14,7].map(minV=>{const B=A.slice(),run=(n,m,at,min,wh)=>{for(let a=0;a<n;a++){let s=-1;for(let b=0;b<=m;b++){const on=b<m&&(B[at(a,b)]||(wh&&s>=0&&inW(x0+a/Q,y0+b/Q)));if(on){if(s<0)s=b;}else if(s>=0){if(b-s<min)for(let k=s;k<b;k++)B[at(a,k)]=0;s=-1;}}}};
  const wd=minV>10?15:10;run(H,W,(a,b)=>a*W+b,wd*Q);run(W,H,(a,b)=>b*W+a,minV*Q,true);run(H,W,(a,b)=>a*W+b,wd*Q);
  const top=new Float32Array(W).fill(NaN);for(let i=0;i<W;i++)for(let j=0;j<H;j++)if(B[j*W+i]){top[i]=y0+j/Q;break;}return top;});
 const ground=Math.max(...d.wheels.map(w=>w[1]+(w[2]||d.wheelR)));
 let l=W,r=0;for(let i=0;i<W;i++){let n=0;for(let j=0;j<H;j++)n+=A[j*W+i];if(n>3*Q){l=Math.min(l,i);r=Math.max(r,i);}}
 P={type,d,x0,y0,W,H,A,A0,real,ground,xl:x0+l/Q,xr:x0+r/Q,by:d.spr?((d.spr.h||128)-d.spr.oy)*d.spr.sc:0};
 P.at=(x,y)=>{const i=Math.floor((x-x0)*Q),j=Math.floor((y-y0)*Q);return i>=0&&j>=0&&i<W&&j<H&&A[j*W+i]===1;};
 P.hit=(x,y)=>{const i=Math.floor((x-x0)*Q),j=Math.floor((y-y0)*Q);return i>=0&&j>=0&&i<W&&j<H&&A0[j*W+i]===1;};
 P.wh=(x,y)=>d.wheels.some(w=>(x-w[0])**2+(y-w[1])**2<(w[2]||d.wheelR)**2);
 P.T=(x,thin)=>{const i=Math.floor((x-x0)*Q);return i>=0&&i<W?tops[thin?1:0][i]:NaN;};
 // верхняя кромка кузова рядом с высотой y (точно по пикселям)
 P.edge=(x,y,R)=>{let best=NaN;for(let k=0;k<=R*Q;k++){for(const s of k?[-1,1]:[1]){const yy=y+s*k/Q;if(P.at(x,yy)&&!P.at(x,yy-1/Q)){let n=0;while(n<6&&P.at(x,yy+n/Q))n++;if(n>=6)return yy;}}}return best;};
 P.F=(y,dir)=>{for(let i=0;i<W;i++){const x=dir>0?x0+(W-1-i)/Q:x0+i/Q;if(P.at(x,y)&&P.at(x-dir,y)&&P.at(x-2*dir,y))return x;}return NaN;};
 // ближайшая к x боковая кромка на высоте y (dir: 1 — смотрит вперёд, -1 — назад)
 P.ex=(y,x,dir)=>{let v=x+dir*8;if(P.at(v,y)){for(let k=0;k<12*Q;k++){v+=dir/Q;if(!P.at(v,y))return v;}return NaN;}for(let k=0;k<36*Q;k++){if(P.at(v,y)&&P.at(v-dir,y)&&P.at(v-2*dir,y))return v;v-=dir/Q;}return NaN;};
 PF[type]=P;return P;}
/* ---------- все места крепления: контур вместе с рогами, клешнями, спойлерами ----------
 Каждая точка — [x,y,способ]: t — стоит сверху, h — подвешено снизу, f/r — на кронштейне к передней/задней кромке.
 Способ однозначно следует из точки, поэтому в сохранении достаточно [x,y] — как и раньше. */
function morph(M,W,H,r,want){const run=(n,m,at)=>{const o=new Uint8Array(m);for(let a=0;a<n;a++){let c=0;for(let b=-r;b<m;b++){const i=b+r,j=b-r-1;if(i<m&&M[at(a,i)]===want)c++;if(j>=0&&src[j]===want)c--;if(b>=0)o[b]=c>0?want:1-want;if(i<m)src[i]=M[at(a,i)];}for(let b=0;b<m;b++)M[at(a,b)]=o[b];}};let src=new Uint8Array(Math.max(W,H));
 run(H,W,(a,b)=>a*W+b);run(W,H,(a,b)=>b*W+a);}
function contour(P){if(P.ct)return P.ct;const g=8,W=P.W+2*g,H=P.H+2*g,M=new Uint8Array(W*H);for(let j=0;j<P.H;j++)for(let i=0;i<P.W;i++)M[(j+g)*W+i+g]=P.A[j*P.W+i];
 morph(M,W,H,4,1);morph(M,W,H,4,0);morph(M,W,H,3,0);morph(M,W,H,3,1); // решётки заделать, антенны и усики убрать
 const O=new Uint8Array(W*H),st=[0];O[0]=1;while(st.length){const c=st.pop(),i=c%W,j=(c/W)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b;if(x<0||y<0||x>=W||y>=H)continue;const n=y*W+x;if(!O[n]&&!M[n]){O[n]=1;st.push(n);}}}
 const out=[],seen=new Set();for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const n=j*W+i;if(!M[n]||!(O[n-1]||O[n+1]||O[n-W]||O[n+W]))continue;const x=P.x0+(i-g)/Q,y=P.y0+(j-g)/Q;if(y>P.ground-12)continue;const b=Math.round(x/1.6)+'|'+Math.round(y/1.6);if(seen.has(b))continue;seen.add(b);
  let nx=0,ny=0;for(let v=-8;v<=8;v+=2)for(let u=-8;u<=8;u+=2){if(u*u+v*v>70)continue;const a=i+u,q=j+v,s=a<0||q<0||a>=W||q>=H||!M[q*W+a]?1:-1;nx+=u*s;ny+=v*s;}const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
  out.push([Math.round(x*10)/10,Math.round(y*10)/10,ny<-0.55?'t':ny>0.62?'h':nx>0?'f':'r']);}
 if(P.real||window.FH_SRV)P.ct=out;return out;}
/* не пересекается ли оружие с машиной: рогом, кузовом, шлемом, колёсами, землёй */
function clean(P,m){const pts=shape(m.k),n=pts.length||1,[hx,hy]=P.d.head,cs=Math.cos(m.rot),sn=Math.sin(m.rot);let b=0,h=0,w=0;const hit=CUT[P.type]&&m.k==='jet'?P.at:P.hit; // турбина Ракеты стоит на месте нарисованного пламени, целиком перед ним
 const B=n*0.004,HH=n*0.01,WW=n*0.03;
 for(const p of pts){const X=(p[0]-m.ox)*m.s*m.mir,Y=(p[1]-m.oy)*m.s,x=m.x+X*cs-Y*sn,y=m.y+X*sn+Y*cs;
  if(!(m.mode==='t'&&Math.abs(Y)<2.6)&&!(m.mode==='s'&&Math.abs(X)<2.4)&&hit(x,y)&&++b>B)return false;
  if((x-hx)**2+(y-hy+1.5)**2<20*20&&++h>HH)return false;if(P.wh(x,y)&&++w>WW)return false;if(y>P.ground-3)return false;}
 return true;}
const SC=[1,.9,.8,.7,.6],OFF=[0,3,6,10];
function cand(P,k,q,sc,off){const s=S[k],[x,y,o]=q,dir=o==='f'?1:-1;let m;
 if(o==='t'){m=sitTop(P,k,x,sc,y,false,s.lv?0.22:0.4).m;m.y-=off;return m;}
 if(o==='h'){m=mk(k,x,y,0,sc,true);m.mode='h';const b=boxOf(m);m.x+=x-(b[0]+b[2])/2;m.y+=y+2.5+off-b[1];return m;}
 if(s.kind!=='top')return sitEdge(P,k,x,y,dir,sc,off);
 m=mk(k,x,y+3,0,sc,true);m.mode=o;const b=boxOf(m),fx=(s.foot[1]-s.foot[0])/2*m.s;m.x+=dir>0?x+2+off-Math.min(b[0],m.x-fx):x-2-off-Math.max(b[2],m.x+fx);return m;}
function can(k,o){const s=S[k];return o==='f'?s.kind!=='rear':o==='r'?s.kind!=='front'&&!s.lv:true;}
function place(P,k,q){if(!can(k,q[2]))return null;for(const sc of SC)for(const off of OFF){const m=cand(P,k,q,sc,off);if(clean(P,m)){m.a=[q[0],q[1]];m.o=q[2];return m;}}return null;}
const RM=new Map();
function rim(type,k){const P=prof(type),key=type+'|'+k,c=RM.get(key);if(c)return c;const out=contour(P).filter(q=>place(P,k,q));if(P.real&&shape(k).ok)RM.set(key,out);return out;}
// ближайшее к точке доступное место (в обеих осях)
function near(type,k,x,y){const P=prof(type),r=RM.get(type+'|'+k),D=q=>(q[0]-x)**2+((q[1]-y)*0.8)**2;if(r){let b=null,bd=1e18;for(const q of r){const d=D(q);if(d<bd){bd=d;b=q;}}return b&&place(P,k,b);}
 for(const q of contour(P).map(q=>[D(q),q]).sort((a,b)=>a[0]-b[0])){const m=place(P,k,q[1]);if(m)return m;}return null;}
/* ---------- силуэт оружия: редкая сетка непрозрачных точек ---------- */
const WS={};
function shape(k){const s=S[k];if(s.pts&&(s.pts.ok||window.FH_SRV))return s.pts;const im=s.im&&IMG[s.im];const iw=s.iw||(im?im.width:200),ih=s.ih||(im?im.height:140);const b=[0,0,iw,ih],out=[];const n=26,st=Math.max(iw,ih)/n;let a=null;
 const cw=Math.ceil(iw/st),ch=Math.ceil(ih/st);if(im){try{const o=document.createElement('canvas');o.width=cw;o.height=ch;const x=o.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,cw,ch);if(s.ex&&IMG[s.ex])x.drawImage(IMG[s.ex],0,0,cw,ch);a=x.getImageData(0,0,cw,ch).data;}catch(e){a=null;}}
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const x=(i+.5)*st,y=(j+.5)*st;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;const D=WART.saw;if(a&&a[(j*cw+i)*4+3]<110&&!(s.ex==='disc'&&Math.hypot(x-D.disc[0],y-D.disc[1])<D.R))continue;out.push([x,y]);}
 out.iw=iw;out.ih=ih;out.ok=!!im||!s.im;s.pts=out;return out;}
/* ---------- расстановка ---------- */
const EMB=1.6; // насколько подошва «вжата» в контур (толщина обводки)
// точка картинки оружия → чертёж
function pt(m,px,py){const X=(px-m.ox)*m.s*m.mir,Y=(py-m.oy)*m.s,c=Math.cos(m.rot),n=Math.sin(m.rot);return [m.x+X*c-Y*n,m.y+X*n+Y*c];}
function mk(k,x,y,rot,sc,onTop){const s=S[k],sh=shape(k),f=s.foot,sd=s.side,top=onTop||s.kind==='top';const m={k,x,y,rot,s:s.w*sc/sh.iw,mir:s.mir?-1:1,ox:top?(f[0]+f[1])/2:s.kind==='belly'?sh.iw/2:sd[0],oy:top?f[2]:s.kind==='belly'?0:(sd[1]+sd[2])/2,top,mode:top?'t':'s'};return m;}
function boxOf(m){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of shape(m.k)){const [x,y]=pt(m,p[0],p[1]);a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);}return [a,b,c,d];}
function overlapCost(P,m,occ,lift){const d=P.d,[hx,hy]=d.head,pts=shape(m.k);let body=0,head=0,oc=0,low=0;const cs=Math.cos(m.rot),sn=Math.sin(m.rot);
 for(const p of pts){const X=(p[0]-m.ox)*m.s*m.mir,Y=(p[1]-m.oy)*m.s,x=m.x+X*cs-Y*sn,y=m.y+X*sn+Y*cs;
  if((x-hx)**2+(y-hy+1.5)**2<20*20)head++;if(!(m.top&&Y>-lift)&&!(!m.top&&Math.abs(X)<lift)&&(P.hit(x,y)||P.wh(x,y)))body++;if(y>P.ground-3)low++;
  for(const o of occ)if(x>o[0]&&x<o[2]&&y>o[1]&&y<o[3]){oc++;break;}}
 const n=pts.length||1;return (m.top?110:70)*body/n+400*head/n+130*oc/n+300*low/n;}
// поставить на верхнюю кромку, центр подошвы в x
function sitTop(P,k,x,sc,yref,thin,LM){const s=S[k],sh=shape(k),hw=(s.foot[1]-s.foot[0])/2*s.w*sc/sh.iw,N=8,xs=[],ys=[];let miss=0;
 for(let i=0;i<=N;i++){const X=x-hw+2*hw*i/N;let t=yref!=null?P.edge(X,yref,12):P.T(X,thin);if(yref==null&&!isNaN(t)){const e=P.edge(X,t,4);if(!isNaN(e))t=e;}if(isNaN(t))miss++;else{xs.push(X);ys.push(t);}}
 if(xs.length<3){if(yref==null)return null;return {m:mk(k,x,yref+EMB,0,sc,true),miss:N+1,rough:0,sl:0,hw};}
 const mx=xs.reduce((a,b)=>a+b)/xs.length,my=ys.reduce((a,b)=>a+b)/ys.length;let sxy=0,sxx=0;xs.forEach((v,i)=>{sxy+=(v-mx)*(ys[i]-my);sxx+=(v-mx)**2;});const sl=sxx?sxy/sxx:0;
 const lim=LM||(s.lv?0.1:0.2),rot=clamp(Math.atan(sl)*(LM?1:s.lv?0.6:0.9),-lim,lim),tg=Math.tan(rot);
 // линия подошвы касается самых высоких точек (две верхние пропускаем — это заклёпки и мелочь)
 const h=xs.map((v,i)=>ys[i]-(v-x)*tg).sort((a,b)=>a-b),y=h[Math.min(1,h.length-1)];const rough=h.reduce((a,v)=>a+Math.abs(v-y),0)/h.length;
 return {m:mk(k,x,Math.min(y,h[0]+3)+EMB*Math.cos(rot),rot,sc,true),miss,rough,sl,hw,gap:h[h.length-1]-y};}
function sitSide(P,k,y,dir,sc,xref){const s=S[k],sh=shape(k),q=s.w*sc/sh.iw,hh=(s.side[2]-s.side[1])/2*q,N=8,F=[];let miss=0,wh=0;
 for(let i=0;i<=N;i++){const Y=y-hh+2*hh*i/N;let f=P.F(Y,dir);let w=NaN;for(const a of P.d.wheels){const r=a[2]||P.d.wheelR,dy=Y-a[1];if(Math.abs(dy)<r){const v=a[0]+dir*Math.sqrt(r*r-dy*dy);if(isNaN(w)||v*dir>w*dir)w=v;}}
  if(!isNaN(w)&&(isNaN(f)||w*dir>f*dir+1)){f=w;wh++;}if(isNaN(f))miss++;else F.push(f*dir);}
 if(F.length<3&&xref==null)return null;F.sort((a,b)=>b-a);const mx=F[0]||0,x=xref!=null?xref*dir:Math.max(F[Math.floor(F.length*0.25)],mx-4);
 const rough=F.reduce((a,v)=>a+Math.min(30,Math.abs(v-x)),0)/(F.length||1);return {m:mk(k,(x-EMB)*dir,y,0,sc),miss,rough,wh};}
// прижать плиту (таран, бур, ускоритель) к местной кромке: нос, рог, клешня
function sitEdge(P,k,x,y,dir,sc,off){const s=S[k],q=s.w*sc/shape(k).iw,hh=(s.side[2]-s.side[1])/2*q,V=[],Y=[];for(let i=0;i<=8;i++){const yy=y-hh+2*hh*i/8,f=P.ex(yy,x,dir);if(!isNaN(f)&&Math.abs(f-x)<12){V.push(f);Y.push(yy);}}
 let rot=0;if(V.length>4){const my=Y.reduce((a,b)=>a+b)/Y.length,mx=V.reduce((a,b)=>a+b)/V.length;let a=0,b=0;V.forEach((v,i)=>{a+=(Y[i]-my)*(v-mx);b+=(Y[i]-my)**2;});rot=clamp(-Math.atan(a/(b||1))*0.7,-0.25,0.25);}
 let e=x*dir;V.forEach((v,i)=>{e=Math.max(e,(v+(Y[i]-y)*Math.tan(rot))*dir);});return mk(k,(e-EMB+off)*dir,y,rot,sc);}
function solve(type,k,occ,fix){const P=prof(type),s=S[k],d=P.d,[hx,hy]=d.head;let best=null,bc=1e18;const tryIt=(r,c)=>{if(r&&c<bc){bc=c;best=r;}};
 // место выбрал игрок: ближайшее доступное к сохранённой точке (старые сохранения — такие же [x,y])
 if(fix){const m=near(type,k,fix[0],fix[1]);if(m)return finish(P,{m});}
 if(BACKK[type]&&s.z==='rear'&&!occ.length&&k!=='wings'){const m=near(type,k,P.xl-4,hy+34);if(m)return finish(P,{m});}
 // сначала дешёвая оценка, потом по очереди от лучшего — точная проверка на пересечения
 const L=[];
 const bestOf=lim=>{L.sort((a,b)=>a[0]-b[0]);for(const [c0,r,l] of L){if(c0>=bc)break;if(clean(P,r.m))tryIt(r,c0+overlapCost(P,r.m,occ,l)+blocked(P,r.m));}return bc<=lim;};
 if(s.kind!=='top'){const dir=s.kind==='front'?1:-1,fw=d.wheels.reduce((a,w)=>w[0]*dir>a[0]*dir?w:a),pref=s.kind==='front'?(d.mount?d.mount[1]:0):fw[1]-(fw[2]||d.wheelR)-6;
  for(const sc of [1,.9,.82])for(let y=P.y0;y<P.ground-6;y+=1.5){const r=sitSide(P,k,y,dir,sc);if(!r)continue;const c0=r.rough*1.6+r.miss*7+r.wh*3+Math.abs(y-pref)*0.45+(1-sc)*60;L.push([c0,r,5]);}}
 if(s.kind==='top'||!bestOf(38)){const z0=s.z||(s.kind==='front'?'hood':'rear'),zn=ZN[type]||{},z=zn[k]||zn[z0]||z0,pen=s.kind==='top'?0:22;const pref=z==='hood'?Math.min(P.xr-28,hx+48):z==='deck'?(P.xl+hx)/2-6:P.xl+18;
  for(const sc of [1,.9,.8])for(let x=P.xl+4;x<P.xr-4;x+=1.5)for(const thin of [false,true]){if(thin&&(NT[type]===z||P.T(x,true)===P.T(x)))continue;const r=sitTop(P,k,x,sc,undefined,thin);if(!r)continue;const b0=r.m.x-((s.foot[0]+s.foot[1])/2)*r.m.s;
   const c0=(pen+r.rough*2.2+Math.max(0,r.gap-5)*2.6+Math.abs(r.sl)*14+r.miss*9+Math.abs(x-pref)*0.22+((z==='hood')!==(x>hx)?(z==='rear'?40:22):0)+(thin?7:0)+Math.max(0,hy-6-r.m.y)*0.8+Math.max(0,P.xl-b0-6)*0.35+(1-sc)*70)+frail(P,r.m.x,r.m.y)+(k==='#spoil'&&r.m.x>hx-12?160:0);L.push([c0,r,4]);}}
 bestOf(0);
 // на обычных местах всё время что-то мешает — ищем по всему контуру, вместе с выступами
 if(bc>(k==='#spoil'?48:70)){const z0=s.z||(s.kind==='front'?'hood':'rear'),z=(ZN[type]||{})[k]||(ZN[type]||{})[z0]||z0,px=s.kind==='front'?P.xr:s.kind==='rear'?P.xl:z==='hood'?Math.min(P.xr-28,hx+48):z==='deck'?(P.xl+hx)/2-6:P.xl+18;
  for(const [c0,q] of contour(P).map(q=>[24+Math.abs(q[0]-px)*0.25+Math.max(0,hy-6-q[1])*0.5+(q[2]==='h'?40:q[2]==='t'?0:16)+Math.max(0,q[1]-hy-45)*0.5+frail(P,q[0],q[1])+(k==='#spoil'&&q[0]>hx-12?160:0),q]).sort((a,b)=>a[0]-b[0])){if(c0>=bc)break;const m=place(P,k,q);if(m)tryIt({m},c0+overlapCost(P,m,occ,4)+blocked(P,m)+(1-m.s*shape(k).iw/s.w)*50);}}
 if(!best&&L.length)best=L[0][1];
 if(!best)best={m:mk(k,midX(P),P.y0,0,1,true)};
 best.m.cost=bc;return finish(P,best);}
// ствол не должен упираться в собственный рог или трубу
function blocked(P,m){const s=S[m.k];if(!s.lv||!m.top)return 0;const [x,y]=pt(m,s.muz[0],s.muz[1]),t=Math.tan(m.rot);for(let d=3;d<60;d+=2)if(P.hit(x+d,y+d*t))return 14;return 0;}
function midX(P){return (P.xl+P.xr)/2;}
// площадка-кронштейн: повторяет кромку кузова и закрывает любой просвет под подошвой
function finish(P,r){const m=r.m,s=S[m.k],b=[];m.box=boxOf(m);
 if(m.mode==='h'){const w=Math.min(9,(m.box[2]-m.box[0])*0.22),cy=(m.box[1]+m.box[3])/2;m.bars=[];const a=m.a?m.a[0]:m.x; // подвес: две тяги от низа выступа к середине оружия
  for(const X of [a-w,a+w]){let t=NaN;for(let k=0;k<26*Q;k++){const yy=m.box[1]+2-k/Q;if(P.at(X,yy)&&P.at(X,yy-1)){t=yy;break;}}if(!isNaN(t))m.bars.push([X-m.x,t-1.5-m.y,cy-m.y]);}
  if(!m.bars.length)m.bars.push([a-m.x,(m.a?m.a[1]:m.box[1])-2-m.y,cy-m.y]);
 }else if(m.mode==='f'||m.mode==='r'){const dir=m.mode==='f'?1:-1,fx=(s.foot[1]-s.foot[0])/2*m.s+1.5,o=m.x+dir*fx,y=m.y,e=v=>{const x=P.ex(v,m.a[0],dir);return isNaN(x)||Math.abs(x-m.a[0])>16?m.a[0]:x;}; // полка с косынкой
  b.push([e(y-1)-dir*2,y-1.4],[o,y-1.4],[o,y+2.2],[e(y+11)-dir*2,y+11],[e(y+5)-dir*2,y+5]);
 }else if(m.top){const c=Math.cos(m.rot),n=Math.sin(m.rot),hw=(s.foot[1]-s.foot[0])/2*m.s+1.5,yl=X=>m.y+(X-m.x)*Math.tan(m.rot);const L=[],N=Math.max(6,Math.round(hw));let any=0;
  for(let i=0;i<=N;i++){const X=m.x-hw+2*hw*i/N,y=yl(X);let t=NaN;for(let k=-3*Q;k<26*Q;k++){const yy=y+k/Q;if(P.at(X,yy)&&P.at(X,yy+1)&&P.at(X,yy+2)){t=yy;break;}}L.push([X,y,t]);if(!isNaN(t))any++;}
  // колонкам за краем кузова кромки нет — полка сужается к ближайшей опоре
  let lo=L.findIndex(q=>!isNaN(q[2])),hi=L.length-1;while(hi>=0&&isNaN(L[hi][2]))hi--;
  if(any)for(let i=0;i<L.length;i++){const q=L[i];if(isNaN(q[2])){const j=i<lo?lo:i>hi?hi:i,e=L[j];q[2]=j===i?q[1]+2:Math.max(q[1]+1,Math.min(e[2],q[1]+9)-Math.abs(i-j)*1.4);}}
  else for(const q of L)q[2]=q[1]+2;
  // высоко над кузовом — не глухая стенка, а площадка на стойках
  const S0=L.slice(lo<0?0:lo,hi+1).filter(q=>q[2]-q[1]<30),dr=S0.length?Math.max(...S0.map(q=>q[2]-q[1])):0;
  if(any&&dr>7){const n=S0.length-1,pk=n>8?[1,n>>1,n-1]:n>3?[1,n-1]:[n>>1];m.legs=pk.map(i=>S0[i]).filter(q=>q[2]-q[1]>2.5).map(q=>[q[0]-m.x,q[1]+1-m.y,q[2]+1.6-m.y]);for(const q of L)q[2]=q[1]+2.2;}
  b.push([L[0][0],L[0][1]-1.4],[L[L.length-1][0],L[L.length-1][1]-1.4]);for(let i=L.length-1;i>=0;i--)b.push([L[i][0],Math.max(L[i][1]+1.2,L[i][2]+1.4)]);
 }else{const dir=s.kind==='front'?1:-1,hh=(s.side[2]-s.side[1])/2*m.s,L=[],N=Math.max(6,Math.round(hh));for(let i=0;i<=N;i++){const Y=m.y-hh+2*hh*i/N;let f=P.ex(Y,m.x,dir);if(isNaN(f)||(m.x-f)*dir>26)f=NaN;L.push([f,Y]);}
  const ok=L.map((q,i)=>isNaN(q[0])?-1:i).filter(i=>i>=0);if(ok.length){const a=ok[0],z=ok[ok.length-1];for(let i=0;i<L.length;i++)if(isNaN(L[i][0])){const j=i<a?a:i>z?z:ok.reduce((p,v)=>Math.abs(v-i)<Math.abs(p-i)?v:p);L[i][0]=m.x-dir*Math.max(1,(m.x-L[j][0])*dir-Math.abs(i-j)*1.6);}
   b.push([m.x+dir*1.4,L[0][1]],[m.x+dir*1.4,L[L.length-1][1]]);for(let i=L.length-1;i>=0;i--)b.push([dir>0?Math.min(m.x-1.2,L[i][0]-1.4):Math.max(m.x+1.2,L[i][0]+1.4),L[i][1]]);}}
 m.br=b.map(q=>[q[0]-m.x,q[1]-m.y]);m.real=P.real&&shape(m.k).ok;return m;}
/* днище для пружины: самый широкий просвет между колёсами */
function belly(type){const P=prof(type);if(P.spr)return P.spr;const w=P.d.wheels.slice().sort((a,b)=>a[0]-b[0]);let g=[0,-1];for(let i=1;i<w.length;i++){const a=w[i-1][0]+(w[i-1][2]||P.d.wheelR),b=w[i][0]-(w[i][2]||P.d.wheelR);if(b-a>g[1])g=[(a+b)/2,b-a];}
 const W=clamp(g[1]-3,8,36);let y=-1e9;for(let x=g[0]-W/2;x<=g[0]+W/2;x+=1)for(let j=P.H-1;j>=0;j--){const yy=P.y0+j/Q;if(P.at(x,yy)){y=Math.max(y,yy);break;}}
 const v={x:g[0],y:Math.min(y-2,P.ground-10),w:W,g:P.ground};if(P.real)P.spr=v;return v;}
/* ---------- выдача точек крепления (с кэшем) ---------- */
const MC=new Map();
/* места, выбранные игроком, едут вместе со снаряжением: playerLoadout → up.wpl → car.wpl → снимок для гостя.
   Только числа: {g:оружие, w:[x,y], t:[x,y] — турель, m:[x,y] — отражатель} */
function places(type,g){const d=CARS[type],o={},n=v=>Math.round(v*10)/10;if(!d||!d.spr)return o;const w=g&&(SAVE.wpPos||{})[type+'|'+g];if(Array.isArray(w)){o.g=g;o.w=[n(w[0]),n(w[1])];}
 for(const [k,s] of [['t','turPos'],['m','mirPos']]){const P=(SAVE[s]||{})[type];if(P)o[k]=[n((P.u*d.spr.w-d.spr.ox)*d.spr.sc),n((P.v*d.spr.h-d.spr.oy)*d.spr.sc)];}
 return safe(o);}
function safe(o){const r={};if(!o||typeof o!=='object')return r;for(const k of ['w','t','m']){const v=o[k];if(Array.isArray(v)&&Number.isFinite(v[0])&&Number.isFinite(v[1])&&Math.abs(v[0])<500&&Math.abs(v[1])<500)r[k]=[v[0],v[1]];}if(r.w&&typeof o.g==='string'&&S[o.g])r.g=o.g;else delete r.w;return r;}
function fixOf(car,k){const L=car.wpl;if(!L)return null;return k==='#turret'?L.t:k==='#mirror'?L.m:L.g===k?L.w:null;}
function get(type,k,occ,okey,fix){const key=type+'|'+k+'|'+(okey||'')+'|'+(fix?fix[0]+','+fix[1]:'');let m=MC.get(key);if(m&&(m.real||window.FH_SRV))return m;FH_solves=(FH_solves||0)+1;m=solve(type,k,occ||[],fix);if(MC.size>1500)MC.clear();MC.set(key,m);return m;}
// что стоит на машине и где; занятые места не пересекаются
/* бой на сервере: картинок там нет, поэтому каждый телефон сам считает места своего оружия и отдаёт готовые числа */
const NUM=['x','y','rot','s','mir','ox','oy'];
function pack(type,lo){const o={};try{const u=lo&&lo.up||{},g=lo&&lo.g||null,U=u.ug||{},car={type,d:CARS[type],gadget:g,turret:!!U.turret,mirror:!!U.mirror,guard:U.guard|0,spoil:!!U.spoil,wpl:safe(u.wpl)};if(!car.d||!car.d.sprite)return o;
 for(const k of [g,'#cannon','#saw','#rocket','#mini',U.turret?'#turret':0,U.mirror?'#mirror':0]){if(!k||!S[k])continue;const m=mount(car,k),q={mode:m.mode,top:!!m.top};for(const n of NUM)q[n]=Math.round(m[n]*1e4)/1e4;q.box=m.box.map(v=>Math.round(v*10)/10);o[k]=q;}}catch(e){}return o;}
function unpack(o){const r={};if(o&&typeof o==='object')for(const k in o){const m=o[k];if(!S[k]||!m||!NUM.every(n=>Number.isFinite(m[n]))||!Array.isArray(m.box))continue;const q={k,mode:String(m.mode),top:!!m.top,real:true,br:[],box:m.box.slice(0,4).map(Number)};for(const n of NUM)q[n]=m[n];r[k]=q;}return r;}
const SEQ=[['#turret','turret'],['#mirror','mirror'],['#spoil','spoil'],['#guard','guard']],parts=car=>SEQ.filter(q=>car[q[1]]).map(q=>q[0]);
function mount(car,k){if(window.FH_SRV&&G&&G.loadout){const L=G.loadout[car.idx],m=L&&L.mt&&L.mt[k];if(m)return m;}const g=car.gadget&&S[car.gadget]?car.gadget:null,fx=fixOf(car,k);if(k===g||!g&&k==='#turret')return get(car.type,k,null,'',fx);
 const base=g?[mount(car,g)]:[];for(const [q,f] of SEQ){if(q===k)break;if(car[f])base.push(mount(car,q));} // каждая следующая деталь обходит уже стоящие
 let key='';for(const m of base)key+=m.k+(m.x|0)+','+(m.y|0)+';';return get(car.type,k,base.map(m=>m.box),key,fx);}
/* кузов качается на подвеске и проседает от повреждений — оружие едет вместе с ним */
function bodyMap(car,x,y,su){const P=PF[car.type];let ang=0;if(car.dmg>0&&P){const sq=1-0.13*Math.min(1,car.dmg);x*=1+0.04*(1-sq);y=P.by+(y-P.by)*sq;}
 if(su&&car.su&&car.d.wheels.length>1){const W=car.d.wheels,a=car.su[0],b=car.su[car.su.length-1],off=(a+b)/2;ang=Math.atan2(b-a,W[W.length-1][0]-W[0][0]);const c=Math.cos(ang),s=Math.sin(ang);return [x*c-y*s,x*s+y*c+off,ang];}
 return [x,y,ang];}
function bodyAng(car){return bodyMap(car,0,0,true)[2];}
function muzDef(car,k,px,py){const m=mount(car,k),s=S[k],q=pt(m,px==null?s.muz[0]:px,py==null?s.muz[1]:py),b=bodyMap(car,m.x,m.y,true),dx=q[0]-m.x,dy=q[1]-m.y,c=Math.cos(b[2]),n=Math.sin(b[2]);return [b[0]+dx*c-dy*n,b[1]+dx*n+dy*c];}
function muz(car,k,px,py){const p=muzDef(car,k,px,py);return defToWorld(car,p[0],p[1]);}
/* ствол стоит выше, чем была старая точка выстрела — чуть опускаем прицел, чтобы попадать на той же дальности.
   Угол относительно оси машины, + это вниз */
function aimA(car,k,dist,lim){const p=muzDef(car,k),h=Math.max(-46,(car.wp&&car.wp.hood?car.wp.hood[1]:car.d.head[1])-12)/* высокая машина целит ниже — иначе залп летит над врагом */;const r=mount(car,k).rot,a=clamp(Math.atan2(h-p[1],p[1]<-74?(dist?55:170):dist||260),-0.05,p[1]<-74?(lim?0.95:0.32):lim||0.22);return Math.abs(r)>0.12?clamp(a,r-0.2,r+0.2):a;} // наклонённый игроком ствол стреляет туда, куда смотрит
function aim(car,k){const a=aimA(car,k),c=Math.cos(car.a),s=Math.sin(car.a),x=Math.cos(a)*car.f,y=Math.sin(a);return [x*c-y*s,x*s+y*c];}
/* зоны удара (таран, бур, пила, молот) — ровно там, где нарисовано */
function sync(car){const g=car.gadget;if(!car.d||!car.d.sprite)return;
 if(car.weapon==='saw'){const q=car.circles.find(c=>c.tmp&&c.t==='saw');if(q){const p=muzDef(car,'#saw');q.lx=car.f*p[0]-car.cx;q.ly=p[1]-car.cy;q.r=WART.saw.R*mount(car,'#saw').s*0.92;}}
 if(!g||!S[g])return;const m=mount(car,g),p=muzDef(car,g);
 if(g==='ram'||g==='drill'){car.gDef=p;const c=car.circles.find(q=>q.t===g);if(c){c.lx=car.f*p[0]-car.cx;c.ly=p[1]-car.cy;}}
 else if(g==='flame')car.gDef=[p[0]-14,p[1]+2];
 else if(g==='saw'&&car.sawA){const a=muzDef(car,g,WART.saw.anchor[0],WART.saw.anchor[1]);car.sawA={ax:a[0],ay:a[1]};car.wRot=m.rot+bodyAng(car);car.wSc=m.s/WART.saw.s;if(car.sawC)car.sawC.r=WART.saw.R*m.s*0.92;setSaw(car);}
 else if(g==='hammer'&&car.hamJ){car.hamJ=p;car.wRot=m.rot+bodyAng(car);car.wSc=m.s/WART.hammer.s;if(car.hamC)car.hamC.r=WART.hammer.headR*car.wSc;setHammer(car);}}
/* ---------- рисование ---------- */
function plate(c,m){if(m.bars){for(const [x,a,b] of m.bars){line(c,[[x,a],[x,b]],INK,5.5);line(c,[[x,a],[x,b]],'#8b92a0',2.8);}for(const [x,a] of m.bars)circ(c,x,a+0.5,2.6,'#565c69',1.6);return;}if(!m.br.length)return;if(m.legs){const G=m.legs;for(const [w,col] of [[5.6,INK],[2.8,'#8b92a0']]){for(const [x,a,b] of G)line(c,[[x,a],[x,b]],col,w);if(w<5)for(let i=1;i<G.length;i++)if(Math.min(G[i][2]-G[i][1],G[i-1][2]-G[i-1][1])>8)line(c,[[G[i-1][0],G[i-1][2]-2],[G[i][0],G[i][1]+2]],'#565c69',2);}}c.beginPath();m.br.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle='#565c69';c.fill();c.lineJoin='round';c.lineWidth=1.8;c.strokeStyle=INK;c.stroke();
 if(m.top){c.beginPath();c.moveTo(m.br[0][0]+1,m.br[0][1]+1.5);c.lineTo(m.br[1][0]-1,m.br[1][1]+1.5);c.lineWidth=1;c.strokeStyle='#aab0bd';c.stroke();}}
function at(c,car,m){const b=bodyMap(car,m.x,m.y,true);c.translate(b[0],b[1]);c.rotate(b[2]);}
function spr(c,m,im,dx,crop){c.save();c.rotate(m.rot);c.scale(m.mir,1);c.imageSmoothingEnabled=true;const s=m.s;if(crop)c.drawImage(im,crop[0],0,crop[1]-crop[0],im.height,(crop[0]-m.ox)*s+(dx||0),-m.oy*s,(crop[1]-crop[0])*s,im.height*s);else c.drawImage(im,(-m.ox)*s+(dx||0),-m.oy*s,im.width*s,im.height*s);c.restore();}
function loc(m,px,py){const q=pt(m,px,py);return [q[0]-m.x,q[1]-m.y];}
function jetFire(c,x,y,dx,dy){for(let i=0;i<3;i++)circ(c,x+dx*i*10+rnd(-2,2),y+dy*i*10+rnd(-2,2),8-i*2,i?'#ffd23f':'#ffffff',0);}
function sawDraw(c,car,m,rot,ext,fast){const W0=WART.saw,s0=m.s,X=ext||0;
 if(X>0.5){for(const py of [100,172]){const [a,b]=loc(m,28,py);line(c,[[a-4,b],[a+X+2,b]],INK,6);line(c,[[a-4,b],[a+X+2,b]],'#aab0bd',3);}}
 const [dx,dy]=loc(m,W0.disc[0],W0.disc[1]);c.save();c.imageSmoothingEnabled=true;c.translate(dx+X,dy);c.rotate(rot);const R=W0.R*s0;c.drawImage(IMG.saw_disc,-R,-R,2*R,2*R);if(fast){c.globalAlpha=0.35;c.rotate(0.2);c.drawImage(IMG.saw_disc,-R,-R,2*R,2*R);}c.restore();
 spr(c,m,IMG.saw_mount,X);}
function item(c,car,k,t){const s=S[k],im=IMG[s.im];const m=mount(car,k);c.save();at(c,car,m);
 plate(c,m);
 if(k==='#mirror'){spr(c,m,im);mirrorCrack(c,car,m);}
 else if(k==='#guard'){spr(c,m,im);const N=car.guard>1?2:3,on=(car.gdN||0)>=N-1,[x,y]=loc(m,72,102);circ(c,x,y,3.4,on?'#5dff8a':'#3a4a40',1.4);} // зелёный глазок — следующую ракету собьёт
 else if(k==='saw'||k==='#saw'){if(IMG.saw_disc)sawDraw(c,car,m,k==='saw'?(car.sawRot||0):t*24,k==='saw'?car.sawExt:0,k==='#saw'||car.sawSpin>15);}
 else if(k==='hammer'){spr(c,m,im);const W0=WART.hammer,arm=IMG.hammer_arm;const [jx,jy]=loc(m,W0.joint[0],W0.joint[1]);const s0=m.s;c.translate(jx,jy);c.imageSmoothingEnabled=true;c.rotate(m.rot+(car.hamTh||0));const dr=()=>c.drawImage(arm,-W0.joint[0]*s0,-W0.joint[1]*s0,W0.size[0]*s0,W0.size[1]*s0);
  if(car.hamSwing){c.save();c.globalAlpha=0.35;c.rotate(-0.25);dr();c.restore();}dr();}
 else if(k==='caneh'){const e=(car.glExt||0)*W2EXT.caneh,A=IMG.w_caneh_a,B=IMG.w_caneh_b;if(e>2&&A&&B){const an=aimA(car,k,90,0.65)-bodyAng(car),ex=e*Math.cos(an),ey=e*Math.sin(an),[x0,y0]=loc(m,80,92);c.beginPath();c.moveTo(x0,y0);for(let i=1;i<=8;i++)c.lineTo(x0+ex*i/8,y0+ey*i/8+(i%2?-6:6));c.strokeStyle='#3a3f4d';c.lineWidth=7;c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.save();c.translate(ex,ey);spr(c,m,A);c.restore();spr(c,m,B);}else spr(c,m,im);} // трость вылетает на пружине, лафет стоит
 else if(k==='glove'){const cut=103,e=(car.glExt||0)*W2EXT.glove;if(e>2){const A=aimA(car,k,90,0.65)-bodyAng(car),ex=e*Math.cos(A),ey=e*Math.sin(A),[x0,y0]=loc(m,150,88);c.beginPath();c.moveTo(x0-3,y0);for(let i=1;i<=8;i++)c.lineTo(x0+ex*i/8,y0+ey*i/8+(i%2?-7:7));c.strokeStyle='#3a3f4d';c.lineWidth=7;c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.save();c.translate(ex,ey);spr(c,m,im,0,[cut,im.width]);c.restore();spr(c,m,im,0,[0,cut]);}else spr(c,m,im);}
 else if(k==='wings'){c.save();if(!car.grounded&&G&&G.cars&&G.cars.includes(car))c.rotate(Math.sin(t*14)*0.03);spr(c,m,im);c.restore();}
 else spr(c,m,im);
 // эффекты у дула
 if(k==='booster'||k==='#rocket'){if(k==='#rocket'||car.boostT>0){const [x,y]=loc(m,s.muz[0],s.muz[1]);jetFire(c,x-4,y,-1,0);}}
 else if(k==='jet'&&car.jetT>0){const [x,y]=loc(m,118,225);jetFire(c,x,y,0,1);}
 else if(k==='tesla'&&Math.random()<0.25){const [x,y]=loc(m,200,30);c.strokeStyle='#bfe9ff';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+rnd(-14,14),y-14);c.stroke();}
 else if((k==='#turret'&&car.turF>0)||(k==='#mini'&&car.mgT>0.04)){const [x,y]=loc(m,s.muz[0],s.muz[1]);circ(c,x+2,y,6,'#fff2a8',0);}
 c.restore();}
/* зеркало трескается с каждым отбитым лучом */
function mirrorCrack(c,car,m){const n=car.mirrorN==null?3:car.mirrorN;if(n>2)return;const L=(...P)=>line(c,P.map(q=>loc(m,q[0],q[1])),'rgba(30,45,70,.9)',1.5);L([70,25],[84,70],[66,110]);L([84,70],[118,84]);if(n<2){L([66,110],[90,150]);L([66,110],[48,90]);L([118,84],[100,130]);}}
const has=k=>S[k]&&(!S[k].im||IMG[S[k].im]);
/* слой: under — до кузова, mid — после кузова под шлемом, over — поверх всего */
function draw(c,car,t,layer){const d=car.d,g=car.gadget;if(!d.sprite)return;
 if(layer==='under'){if(g==='spring'&&IMG.w_spring){const b=belly(car.type),m=bodyMap(car,b.x,b.y,true),mx=clamp(b.g-m[1]-1,5,18),e=car.springT>0?36:mx;c.imageSmoothingEnabled=true;c.drawImage(IMG.w_spring,m[0]-b.w/2,m[1],b.w,e);}
  if(car.pKind==='minigun'&&car.pT>0&&has('#mini')){const up=Math.min(1,(2.5-car.pT)*6);if(up<1){c.save();c.translate(0,(1-up)*22);item(c,car,'#mini',t);c.restore();}}}
 const fr=k=>k==='saw'||k==='hammer'||k==='drill'||k==='ram'||k==='#saw';const L=[];
 for(const q of ['#spoil','#guard','#turret','#mirror'])if(car[SEQ.find(z=>z[0]===q)[1]])L.push(q);
 if(PARTS){if(layer==='mid')PARTS.mid(c,car,t);}
 if(car.pKind==='minigun'&&car.pT>0&&(2.5-car.pT)*6>=1)L.push('#mini');
 if(g&&S[g])L.push(g);const w=car.weapon;if(w==='cannon'&&g!=='cannon')L.push('#cannon');if(w==='rocket'&&g!=='booster')L.push('#rocket');if(w==='saw'&&g!=='saw')L.push('#saw');
 // оружие нигде не проходит сквозь рога и трубы, поэтому рисуется целиком перед кузовом
 if(layer==='under')return;for(const k of L)if(has(k)&&layer===(fr(k)?'over':'mid'))item(c,car,k,t);}
FHW={parts,pack,unpack,S,aim,aimA,get,mount,muz,muzDef,sync,draw,prof,belly,bodyMap,pt,item,has,clear(){MC.clear();RM.clear();},
 places,safe,rim,near,contour:t=>contour(prof(t))};
/* кузов качнулся, помялся, картинка догрузилась — зоны удара остаются на нарисованном оружии */
const ZG={ram:1,drill:1,saw:1,hammer:1,flame:1};
const _st=W2step;let wq=0;W2step=function(dt){
 // пока идёт отсчёт — заранее найти места для того, что падает с неба, чтобы кадр не споткнулся в бою
 if(G&&G.cars&&G.state==='count'){const k=['#cannon','#saw','#rocket','#mini'][(wq>>1)%4],car=G.cars[wq%2];wq=(wq+1)%8;if(car&&car.d&&car.d.sprite&&has(k))mount(car,k);}
 if(G&&G.cars)for(const car of G.cars)if(car&&!car.dead&&(ZG[car.gadget]||car.weapon==='saw'))sync(car);return _st(dt);};
})();

;/* ==== mech ==== */
/* ===== FALL HEAD — КОМПАКТНЫЕ АРЕНЫ И МЕХАНИЗМЫ =====
 Арена — «капсула»: дыра с круглыми стенами в сплошной породе, вся видна на экране. Описание арены — только данные:
  hole: углы контура [x,y,скругление] (пол слева направо → правая стена вверх → потолок → левая стена вниз)
  isl:  висячие островки, такие же углы (верх слева направо, дальше по часовой)
  mech: механизмы {t:'saw'|'belt'|'lift'|'bar'|'ball'|'beam'|'roll'|'drop'|'press'|'trap'|'mines'|'spikes', …}
  liq:  жидкость {k:'water'|'acid'|'lava', y: уровень}; во «внезапной смерти» она поднимается
  bg / mat: картинка assets/arena/<bg>.jpg 1600×900 и бесшовная текстура породы assets/arena/mat_<mat>.jpg 512×512
  sd:   чем кончается затянувшийся раунд: 'water'|'acid'|'lava' (поднимается liq), 'saws' (две огромные пилы с боков), 'ceil' (потолок с шипами);
        sdT — секунда раунда, на которой звучит сирена (по умолчанию 27). Всё движение — функция G.sdT, см. FH_SD ниже.
 СЕТЬ: положение механизма — чистая функция времени боя G.hz.mt, а то, что запоминается (наклон качелей, открытый люк, мины), —
 простые числа в G.hz.m. Поэтому телефон гостя считает то же самое, что и хозяин. */
(function(){
const DT=STEP,TAU=Math.PI*2,GF=820;
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};

/* ---------- контур со скруглёнными углами ---------- */
function roundPoly(V,closed){const out=[],n=V.length;
 for(let i=0;i<n;i++){const [x,y,r]=V[i],p=V[(i+n-1)%n],q=V[(i+1)%n];let ax=p[0]-x,ay=p[1]-y,bx=q[0]-x,by=q[1]-y;const la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);ax/=la;ay/=la;bx/=lb;by/=lb;
  const dot=cl(ax*bx+ay*by,-1,1),th=Math.acos(dot);if(!r||th>3.12){out.push([x,y]);continue;}
  let t=r/Math.tan(th/2);t=Math.min(t,la*0.5,lb*0.5);const R=t*Math.tan(th/2),turn=Math.PI-th;
  const hx=ax+bx,hy=ay+by,hl=Math.hypot(hx,hy)||1,d=R/Math.sin(th/2),cx=x+hx/hl*d,cy=y+hy/hl*d;
  const a0=Math.atan2(y+ay*t-cy,x+ax*t-cx);let da=Math.atan2(y+by*t-cy,x+bx*t-cx)-a0;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;
  const k=Math.max(2,Math.ceil(Math.max(turn/0.14,R*turn/40)));for(let j=0;j<=k;j++){const a=a0+da*j/k;out.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}}
 return out;}
function segsOf(P,solid){const S=[];for(let i=0;i<P.length;i++){const [ax,ay]=P[i],[bx,by]=P[(i+1)%P.length],dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.5)continue;
 S.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid:!!solid});}return S;}
const toPath=(p,P)=>{p.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)p.lineTo(P[i][0],P[i][1]);p.closePath();};
const _ba=buildArena;buildArena=function(A){if(!A.cap)return _ba(A);
 const H=roundPoly(A.hole),I=(A.isl||[]).map(v=>roundPoly(v)),segs=segsOf(H,false),solids=[];
 I.forEach(P=>{const s=segsOf(P,true);P.sg=s;P.plat=true;P.x0=Math.min(...P.map(p=>p[0]));P.x1=Math.max(...P.map(p=>p[0]));P.y0=Math.min(...P.map(p=>p[1]));P.y1=Math.max(...P.map(p=>p[1]));s.forEach(q=>q.P=P);segs.push(...s);if(!P.big)solids.push(P);});
 if(A.shape==='soccer')for(const [a,b,i] of [[40,244,0],[A.w-244,A.w-40,1]])segs.push(...segsOf([[a,554],[b,554],[b,570],[a,570]],true).map(s=>(s.bar=i,s))); // перекладины ворот: двигает их ball2.js (setBars)
 const hole=new Path2D();toPath(hole,H);const isl=new Path2D();I.forEach(P=>toPath(isl,P));
 const edge=new Path2D();toPath(edge,H);I.forEach(P=>toPath(edge,P));const path=new Path2D();path.rect(-4000,-3200,9600,8200);toPath(path,H);I.forEach(P=>toPath(path,P));
 return {pts:H,segs,path,edge,hole,isl,cap:true,deco:{stars:[],clouds:[],craters:[]},solids:solids.filter(convex),crowd:null};};
function convex(P){const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=P[(i+2)%n];if((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])<-0.5)return false;}return true;}

/* ---------- АРЕНЫ ---------- */
const X0=4,X1=1596,Y0=122; // 26.12: крыша выше на 126, стены шире ещё на 128
const cap=(fl,ce)=>[[X0,GF,260],...(fl||[]),[X1,GF,260],[X1,Y0,260],...(ce||[]),[X0,Y0,260]];
const bmp=(x,w,h,r)=>[[x-w,GF,r||w],[x,GF-h,r||w*0.8],[x+w,GF,r||w]];
const lens=(x,y,w,h)=>[[x-w,y,h],[x,y-h*0.7,w],[x+w,y,h],[x+w,y+h*1.6,h],[x,y+h*1.9,w],[x-w,y+h*1.6,h]];
const RIM={sand:['#ff9a1f','#ffe27a'],clay:['#ff7a2a','#ffd08a'],basalt:['#ff4a14','#ffc23a'],crystal:['#c24bff','#ffd8ff'],moon:['#9a8cff','#f0eaff'],ice:['#38b6ff','#eafaff'],stone:['#8fb2c8','#f2faff'],moss:['#8ed624','#efff9a'],metal:['#ff9a2a','#ffe9a8'],wood:['#ffa53a','#ffeab0'],cloth:['#ff4a5a','#ffe08a'],snow:['#7fc4ff','#ffffff']};
const COL={sand:'#8a4612',clay:'#6e3018',basalt:'#2a1512',crystal:'#2c1a44',moon:'#3a3654',ice:'#1f4a7a',stone:'#39424c',moss:'#24331c',metal:'#2c3038',wood:'#4a2c16',cloth:'#4e1220',snow:'#5b7fae'};
const D={
 stadium:{desc:'Песчаная чаша: разгоняйся по стенам до потолка. Из пола в центре выскакивает пила',mat:'sand',hole:cap([...bmp(600,75,30),...bmp(1000,75,30)]),
  mech:[{t:'saw',x:800,y:826,r:62,T:12,on:3.4,warn:1.4,ph:2}],liq:'water'},
 moon:{desc:'Слабая гравитация и кружащийся спутник в центре',mat:'moon',g:380,slow:0.75,moon:1,hole:cap([...bmp(560,90,26),...bmp(1040,90,26)]),
  mech:[{t:'bar',x:800,y:545,L:150,h:30,n:2,om:0.55,skin:'sat',hub:35}],liq:'lava'},
 ice:{desc:'Ледяная полынья с плавучими льдинами, с потолка срываются сосульки',mat:'ice',snow:true,surf:x=>x>540&&x<1060?0.45:0.8,hole:cap([[545,GF,60],[690,928,70],[910,928,70],[1055,GF,60]]),
  mech:[{t:'lift',x:800,y:832,w:250,h:22,ax:70,ay:3,T:7,skin:'ice'},{t:'drop',xs:[520,660,800,940,1080],T:4.2,skin:'ice'}],liq:'water',ly:852},
 lava:{desc:'Вулкан в центре: дрожит — и бьёт столбом лавы до потолка',mat:'basalt',hole:cap([[590,GF,90],[722,738,26],[756,738,8],[772,772,8],[828,772,8],[844,738,8],[878,738,26],[1010,GF,90]]),
  mech:[{t:'beam',x:800,w:78,y:772,T:8.5,on:2,warn:1.6,ph:2,skin:'lava'}],liq:'lava'},
 hill:{desc:'Волны, а с боков на рычагах выезжают две огромные пилы',mat:'clay',hole:[[X0,800,230],[450,762,190],[640,838,170],[800,796,130],[960,838,170],[1150,762,190],[X1,800,230],[X1,Y0,230],[X0,Y0,230]],spawn:[600,1000],
  mech:[{t:'saw',arm:-1,x:-24,ax:424,y:512,r:70,T:8.5,ph:0.6},{t:'saw',arm:1,x:1624,ax:-424,y:512,r:70,T:8.5,ph:4.85}],liq:'water'},
 ramps:{desc:'Остров в море: трамплин посередине, плавучие мины, шипы по краям. Вода прибывает!',mat:'stone',sx:40,spawn:[460,1140],hole:[[40,1120,0],[1560,1120,0],[1560,136,90],[40,136,90]],
  isl:[[[335,700,60],[670,700,60],[800,648,26],[930,700,60],[1265,700,60],[1465,850,80],[1465,1110,0],[135,1110,0],[135,850,80]]],
  mech:[{t:'mines',xs:[92,1508,170,1430],T:14},{t:'spikes',x:40,y:330,w:420,d:'r'},{t:'spikes',x:1560,y:330,w:420,d:'l'}],liq:'water',ly:806,yc:136},
 mesa:{desc:'Плато с люком: створки распахнутся — и полетишь на шипы',mat:'clay',spawn:[420,1180],hole:cap([[470,GF,80],[570,742,60],[690,742,6],[700,908,6],[900,908,6],[910,742,6],[1030,742,60],[1130,GF,80]]),
  mech:[{t:'trap',x0:693,x1:907,y:742,T:8,on:2.6,warn:1.4,bot:905,ph:1},{t:'spikes',x:702,y:908,w:196,d:'u'}],liq:'lava',ly:960},
 canyon:{desc:'С потолка каньона качается чугунный шар — проскочи под ним',mat:'sand',hole:cap(bmp(800,150,42)),
  mech:[{t:'ball',px:800,py:126,L:516,A:0.95,T:3.8,r:46,skin:'rock'}],liq:'acid'},
 city:{desc:'Неоновые лучи по очереди поднимают машины к потолку, наверху — полка',mat:'crystal',hole:cap([]),shelf:'shelfn',isl:[[[635,548,12],[965,548,12],[965,576,12],[635,576,12]]],
  mech:[{t:'beam',x:562,w:108,y:GF,T:7,on:2.6,warn:1.2,ph:3.2,skin:'neon'},{t:'beam',x:1038,w:108,y:GF,T:7,on:2.6,warn:1.2,ph:-0.3,skin:'neon'}],liq:'acid'},
 jungle:{desc:'Яма с кислотой, а по ней плавает бревно. Не касайся зелёного!',mat:'moss',hole:cap([[600,GF,40],[660,915,40],[940,915,40],[1000,GF,40]]),
  mech:[{t:'lift',x:800,y:816,w:170,h:26,ax:105,ay:0,T:6.5,skin:'log'}],liq:'acid',ly:847},
 valley:{desc:'По долине от стены к стене катается гигантский снежный ком',mat:'snow',snow:true,surf:()=>0.8,hole:[[X0,790,240],[480,800,300],[800,846,500],[1120,800,300],[X1,790,240],[X1,Y0,240],[X0,Y0,240]],
  mech:[{t:'roll',cx:800,A:500,T:9,r:50,ph:0}],liq:'water'},
 ny_square:{desc:'Сцена под главной ёлкой: с гирлянды срываются огромные шары',mat:'snow',snow:true,hole:cap([[610,GF,60],[680,772,50],[920,772,50],[990,GF,60]]),
  mech:[{t:'drop',xs:[470,600,735,865,1000,1130],T:2.9,skin:'ball'}],liq:'water'},
 ny_workshop:{desc:'Ленты в цехе Деда Мороза меняют ход, сверху падают подарки',mat:'metal',hole:cap([]),
  mech:[{t:'belt',x0:430,x1:735,y:GF,v:300,rev:9},{t:'belt',x0:865,x1:1170,y:GF,v:-300,rev:9},{t:'belt',x0:630,x1:970,y:566,v:240,rev:7,air:1},{t:'drop',xs:[500,800,1100],T:5.2,skin:'gift'}],liq:'water'},
 ny_village:{desc:'Ледяная мельница: проезжай под лопастями или катайся на них',mat:'snow',snow:true,surf:x=>x>560&&x<1040?0.5:1,hole:cap([...bmp(560,100,30),...bmp(1040,100,30)]),
  mech:[{t:'bar',x:800,y:535,L:166,h:20,n:4,om:0.62,skin:'mill',hub:29}],liq:'water'},
 ny_castle:{desc:'Ворота замка падают с грохотом — не стой под решёткой',mat:'ice',snow:true,hole:cap([[520,GF,40],[560,782,30],[640,782,30],[680,GF,40],[920,GF,40],[960,782,30],[1040,782,30],[1080,GF,40]]),
  mech:[{t:'press',x:800,w:150,y0:140,y1:750,at:6,T:7.5,warn:1.4,ph:1,skin:'gate'}],liq:'water'},
 sawmill:{name:'Лесопилка',desc:'По щели в полу разъезжает большая пила, спасайся на бревне',mat:'wood',nw:1,g:1500,shelf:'shelfw',hole:cap([]),isl:[[[640,566,17],[960,566,17],[960,600,17],[640,600,17]]],
  mech:[{t:'saw',x:800,x0:610,x1:990,y:830,r:66,T:11,on:4,warn:1.5,ph:0}],liq:'water'},
 circus:{name:'Цирк',desc:'Большие качели: прыгни на край — и соперник улетит под купол, а там качается шар',mat:'cloth',nw:1,g:1500,hole:cap([[558,GF,8],[566,905,24],[1034,905,24],[1042,GF,8]]),
  mech:[{t:'bar',x:800,y:830,L:231,h:20,n:1,seesaw:1,max:0.27,sy:905,skin:'plank'},{t:'ball',px:800,py:126,L:379,A:0.95,T:3,r:36,skin:'circus'}],liq:'water'},
 junk:{name:'Завод',desc:'Ленты тянут под пресс, а под прессом из пола выскакивает пила — жми против хода!',mat:'metal',nw:1,g:1500,hole:cap([]),
  mech:[{t:'belt',x0:430,x1:712,y:GF,v:270,rev:12},{t:'belt',x0:888,x1:1170,y:GF,v:-270,rev:12},{t:'saw',x:800,y:828,r:58,T:11,on:3.4,warn:1.4,ph:-.6},{t:'press',x:800,w:140,y0:140,y1:750,at:6,T:9,warn:1.4,ph:2}],liq:'acid'}};
/* НОВЫЕ АРЕНЫ (26.12): at — секунда боя, с которой механизм просыпается */
const N6={
 lab:{name:'Лаборатория',desc:'Между катушками бьют молнии, по потолку ездит лазер. Под конец с боков сходятся лазерные стены',mat:'crystal',nw:1,shelf:'shelfn',hole:cap([]),isl:[[[640,548,12],[960,548,12],[960,576,12],[640,576,12]]],
  mech:[{t:'tesla',x0:640,x1:960,y:GF,h:78,T:8.5,on:2,warn:1,at:6},{t:'laser',x0:230,x1:1370,T:10,on:3.6,warn:1.2,at:13}],liq:'acid',sds:['lwall']},
 dungeon:{name:'Подземелье',desc:'Два топора-маятника и огонь из пола. Замешкаетесь — стены с шипами раздавят обоих',mat:'stone',nw:1,hole:cap(bmp(800,120,44)),
  mech:[{t:'axe',px:540,L:581,A:.78,T:3.7,r:40,at:5},{t:'axe',px:1060,L:581,A:.78,T:3.7,r:40,at:9,ph:1.85},{t:'flame',x:800,y:776,w:54,len:250,T:7,on:2,warn:.9,at:12}],liq:'water',sds:['swall','ceil']},
 scrap:{name:'Шредер',desc:'Ленты тянут к люку, а под люком крутятся зубья. Провалился — в металлолом!',mat:'metal',nw:1,spawn:[330,1270],hole:cap([[600,GF,8],[612,960,30],[988,960,30],[1000,GF,8]]),
  mech:[{t:'trap',x0:603,x1:997,y:GF,T:9,on:2,warn:1.3,bot:940,ph:0,at:14},{t:'grind',x:710,y:930,r:78,dir:1},{t:'grind',x:890,y:930,r:78,dir:-1},{t:'belt',x0:330,x1:590,y:GF,v:170},{t:'belt',x0:1010,x1:1270,y:GF,v:-170}],liq:'water',sds:['saws']},
 metro:{name:'Метро',desc:'По путям с грохотом проносится длинный поезд. Услышал гул — на полку, на стену или прямо на крышу вагона!',mat:'stone',nw:1,shelf:'shelfw',hole:cap([]),isl:[[[560,566,17],[1040,566,17],[1040,600,17],[560,600,17]]],
  mech:[{t:'train',y:GF,L:2480,cars:3,h:150,T:15,run:3.5,warn:1.7,at:9}],liq:'water',sds:['swall']},
 dragon:{name:'Логово дракона',desc:'Из пола бьют струи пламени, под потолком качается топор, а лава медленно поднимается',mat:'basalt',nw:1,hole:cap([...bmp(560,95,30),...bmp(1040,95,30)]),
  mech:[{t:'flame',x:560,y:792,w:58,len:300,T:7,on:2.2,warn:.9,at:5},{t:'flame',x:1040,y:792,w:58,len:300,T:7,on:2.2,warn:.9,at:5,ph:3.5},{t:'axe',px:800,L:566,A:.7,T:3.9,r:40,at:12}],liq:'lava'},
 gym:{name:'Боксёрский зал',desc:'Из стен вылетают огромные перчатки и отправляют в полёт через весь ринг',mat:'cloth',nw:1,hole:cap(bmp(800,130,36)),
  mech:[{t:'fist',s:1,x:48,y:712,r:44,ext:330,T:5.5,at:4},{t:'fist',s:-1,x:1552,y:712,r:44,ext:330,T:5.5,at:4,ph:2.75},{t:'fist',s:1,x:16,y:440,r:44,ext:300,T:6.5,at:13,ph:1},{t:'fist',s:-1,x:1584,y:440,r:44,ext:300,T:6.5,at:13,ph:4.2}],liq:'water',sds:['swall']}};
Object.assign(D,N6);
/* арены режимов: в список карт не входят, внезапной смерти там нет (noSD).
   картинки фона: assets/arena/koth.jpg и soccer.jpg */
Object.assign(D,{
 koth:{hid:1,mat:'clay',spawn:[330,1270],hole:cap([[455,GF,100],[585,715,70],[1015,715,70],[1145,GF,100]]),mech:[],liq:'water'},
 soccer:{hid:1,mat:'moss',shape:'soccer',flat:1,w:1900,wide:1900,yT:150,spawn:[620,1280],hole:[[40,GF,60],[1860,GF,60],[1860,150,150],[40,150,150]],mech:[],liq:'water',ly:3000}});
/* ТРИ ВИДА КАРТ. L — вода/лава: медленно поднимается, больше ничего. F — с неба падают предметы и остаются лежать препятствиями. S — пилы: снизу, с боков, а под конец сходятся и сужают дорогу */
const KIND={L:['ny_square','ice','ramps','lava','jungle','dragon'],F:['moon','mesa','canyon','valley','ny_village','city','circus'],S:['stadium','hill','sawmill','junk','ny_castle','ny_workshop','lab','dungeon','scrap','metro','gym']};
for(const z in KIND)for(const k of KIND[z]){const d=D[k];d.kind=z;d.sds=d.sds||(z==='L'?[d.liq]:z==='F'?['rain']:k==='ny_castle'?['saws','ceil']:['saws']);d.mech=d.mech.filter(m=>m.t!=='drop');if(z!=='L')d.ly=3000;}
const side=(y,r,T,ax)=>[{t:'saw',arm:-1,x:-64,ax:(ax||340)+124,y,r,T,sl:5.5,ph:2},{t:'saw',arm:1,x:1664,ax:-(ax||340)-124,y,r,T,sl:5.5,ph:2+T/2}];
const rain=(skin,T,xs)=>({t:'drop',ph:T-1.2,xs:xs||[470,630,800,970,1130],T,skin});
const floorSaw=(x,x0,x1,r,T,on,ph)=>({t:'saw',x,x0,x1,y:828,r,T,on,warn:1.4,ph});
const PLUS={stadium:side(520,62,15),sawmill:side(470,56,17,300),junk:side(500,58,14,330),ny_castle:side(560,58,13,320),ny_workshop:[floorSaw(800,800,800,56,11,3.4,.4),...side(660,50,17,280)],
 moon:[rain('moon',3.6,[430,600,1000,1170])],mesa:[rain('mesa',3.6,[440,560,1040,1160])],canyon:[rain('rock',3.6,[430,560,1040,1170])],valley:[rain('snow',3.6)],ny_village:[rain('ny',3.6,[430,520,1080,1170])],city:[rain('city',3.6,[420,680,920,1180])],circus:[rain('sweet',3.6,[430,500,1100,1170])]};
const DESC={stadium:'Песчаная чаша: пила выскакивает из пола, ещё две — с боков. Под конец они сходятся!',ice:'Ледяная полынья с плавучей льдиной. Долго не можете решить, кто сильнее, — придёт вода',ny_square:'Сцена под главной ёлкой. Затянете бой — площадь медленно уйдёт под воду',ny_workshop:'Ленты в цехе Деда Мороза меняют ход, между ними — пила. Не дай себя распилить',ny_castle:'Ворота замка падают с грохотом, а из стен выезжают пилы',lava:'Вулкан в центре бьёт столбом лавы. Медлить нельзя: лава поднимается',jungle:'Яма с кислотой и плавучее бревно. Кислота медленно прибывает',ny_village:'Ледяная мельница, а с неба валятся ёлочные шары и подарки — и остаются на дороге',city:'Неоновые лучи поднимают машины, сверху падают покрышки, бочки и кондиционеры',valley:'По долине катается снежный ком, а сверху сыплются ледяные глыбы',moon:'Слабая гравитация, спутник и метеориты: каждый упавший камень — новое препятствие',mesa:'Плато с люком над шипами. С неба летят камни и бетонные блоки',canyon:'Чугунный шар на цепи и камнепад: дорога быстро зарастает валунами',circus:'Большие качели, шар под куполом и цирковой реквизит, который падает прямо на арену',hill:'Волны, а с боков на рычагах выезжают две огромные пилы и потихоньку сходятся'};
for(const k in DESC)D[k].desc=DESC[k];
for(const k in PLUS)D[k].mech.push(...PLUS[k]);
/* с потолка опускаются пилы, из пола бьёт пар, кран с магнитом: просыпаются не сразу (at — секунда боя) */
const ds=(x,at,T,o)=>Object.assign({t:'dsaw',x,r:62,T,at,hold:1.3},o),st=(x,at,T)=>({t:'steam',x,w:96,len:470,T,on:1.7,warn:1,at}),mg=(x,at,T)=>({t:'magnet',x,R:640,T,on:2.4,warn:1,at});
const MORE={stadium:[ds(440,16,11),ds(1160,21.5,11)],ny_workshop:[ds(400,17,12),ds(1200,23,12)],ny_castle:[ds(390,15,11),ds(1210,20.5,11)],gym:[ds(800,18,9,{bot:790})],metro:[ds(330,18,12),ds(1270,24,12)],lab:[ds(470,22,13),ds(1130,28.5,13)],hill:[ds(800,17,10,{bot:800})],
 canyon:[st(420,9,8),st(1180,13,8)],valley:[st(430,10,8),st(1170,14,8)],ny_village:[st(380,10,9),st(1220,14.5,9)],mesa:[ds(330,17,11,{sw:90}),ds(1270,22.5,11,{sw:-90})],moon:[ds(330,18,12),ds(1270,24,12)],circus:[{t:'flame',x:470,y:GF,w:54,len:260,T:7,on:1.8,warn:.9,at:9},{t:'flame',x:1130,y:GF,w:54,len:260,T:7,on:1.8,warn:.9,at:12.5}],
 scrap:[mg(400,10,10),mg(1200,15,10)],junk:[mg(420,9,10),mg(1180,14,10)],jungle:[st(360,8,8),st(1240,12,8)],city:[mg(800,11,11)],lava:[{t:'flame',x:380,y:GF,w:54,len:300,T:7,on:1.8,warn:.9,at:8},{t:'flame',x:1220,y:GF,w:54,len:300,T:7,on:1.8,warn:.9,at:11.5}],ice:[st(330,9,8),st(1270,13,8)],ny_square:[st(400,9,8),st(1200,13,8)]};
for(const k in MORE)D[k].mech.push(...MORE[k]);
const NEWK=[];
/* за главным меню остаются прежние широкие виды (там едут две машины, боя нет) */
const MENU=(FH_NY?['ny_square','ny_workshop','ny_village','ny_castle']:['stadium','ramps','hill','mesa','city','valley']).filter(k=>ARENAS[k]).map(k=>{ARENAS['menu_'+k]=Object.assign({},ARENAS[k]);delete ARENAS['menu_'+k].__key;return 'menu_'+k;});
{let i=Math.floor(Math.random()*MENU.length);CAR_ARENA_DEMO=function(){return MENU[i++%MENU.length];};}
for(const k in D){const d=D[k],A=ARENAS[k]||(ARENAS[k]={});['plats','pads','balls','wind','lavaSD','ny','liquid','surf','stand','tint','beam'].forEach(q=>delete A[q]);
 Object.assign(A,{g:A.g||1500,deco:'img',w:1600,shape:'cap_'+k,cap:1,spawn:[360,1240],yT:Y0,yB:GF,sky:['#0a0818','#181230']},d,{key:k,bg:'../arena/'+(d.art||k),liq:{k:d.liq||'water',y:d.ly||908}});
 if(d.liq==='lava')A.liquid='lava';A.ground=COL[d.mat];A.ground2=COL[d.mat];A.top=RIM[d.mat][0];if(!A.snow)delete A.snow;BG_JPG.add(A.bg);[A.bg+'_sky',A.bg+'_top'].forEach(q=>{BGS[q]=null;BGF[q]=1;});
 if(!d.hid&&!ARENA_KEYS.includes(k))NEWK.push(k);}
ARENA_KEYS.splice(FH_NY?4:0,0,...NEWK);
{const F=Object.keys(N6);const r=ARENA_KEYS.filter(k=>!F.includes(k));ARENA_KEYS.length=0;ARENA_KEYS.push(...F,...r);} // свежие карты — первыми
Object.assign(CEIL_OF,{sawmill:'factory',circus:'stadium'});
const _pk=perkOf;perkOf=function(t){return PERK_OF[t]==='antigrav'&&typeof G!=='undefined'&&G&&G.A&&G.A.moon?'antigrav':_pk(t);};

/* ---------- время и состояние ---------- */
const hash=n=>{let t=Math.imul(n^0x9E37,0x6D2B79F5);t^=t>>>15;t=Math.imul(t,0x2C1B3C6D);t^=t>>>12;return (t>>>0)/4294967296;};
let curL=0,curA=null,MM=[],P=[],KI=[];
function setRect(k,x0,y0,x1,y1){const S=k.segs,f=(s,ax,ay,bx,by)=>{s.ax=ax;s.ay=ay;s.bx=bx;s.by=by;s.minx=ax<bx?ax:bx;s.maxx=ax>bx?ax:bx;s.miny=ay<by?ay:by;s.maxy=ay>by?ay:by;};f(S[0],x0,y0,x1,y0);f(S[1],x1,y0,x1,y1);f(S[2],x1,y1,x0,y1);f(S[3],x0,y1,x0,y0);}
/* Корона и Звездопад идут без остановки, поэтому пилы, огонь, топоры и молнии там выходят в 2,6 раза реже, а бьющие без перерыва качаются спокойнее */
const RARE={saw:1,dsaw:1,flame:1,laser:1,tesla:1,train:1,beam:1,steam:1,drop:1,fist:1,press:1,trap:1};
const calm=M=>RARE[M.t]&&M.T?Object.assign({},M,{T:M.T*2.6}):M;
function ensure(A){const L=G&&!G.demo&&(G.gm==='crown'||G.gm==='stars')?1:0;if(curA===A&&curL===L)return;curA=A;curL=L;MM=(A.mech||[]).map(M=>L?calm(M):M);P=MM.map(()=>({x:0,y:0,vx:0,vy:0,e:0,w:0,a:0,on:0}));KI=MM.map(M=>['belt','lift','trap','press','train'].includes(M.t)?{segs:rectSegs(0,0,10,10),vx:0,vy:0,hit:false,crush:M.t==='press',mech:1}:null);
 MM.forEach(M=>{if(M.t==='roll'&&!M.tab)M.tab=rollTab(A,M);if(M.t==='drop'&&!M.gy)M.gy=M.xs.map(x=>floorAt(A,x));if(M.t==='drop'&&!M.cy)M.cy=M.xs.map(x=>ceilAt(A,x));});}
const segC=A=>A.__sg||(A.__sg=segsOf(roundPoly(A.hole),false));
function floorAt(A,x){let b=0;for(const s of segC(A))if(s.ny<-0.3&&x>=s.minx&&x<=s.maxx){const y=s.ay+(s.by-s.ay)*(x-s.ax)/((s.bx-s.ax)||1);if(y>b)b=y;}return b;}
function ceilAt(A,x){let b=1e4;for(const s of segC(A))if(s.ny>0.3&&x>=s.minx&&x<=s.maxx){const y=s.ay+(s.by-s.ay)*(x-s.ax)/((s.bx-s.ax)||1);if(y<b)b=y;}return b;}
function rollTab(A,M){const T=[],S=segC(A);for(let i=0;i<=100;i++){const x=M.cx-M.A+M.A*2*i/100;let y=480;for(;y<900;y+=1.5){let hit=false;for(const s of S){if(x+M.r<s.minx||x-M.r>s.maxx||y+M.r<s.miny||y-M.r>s.maxy)continue;const q=closest(x,y,s);if((x-q[0])**2+(y-q[1])**2<M.r*M.r){hit=true;break;}}if(hit)break;}T.push(y);}return T;}
const _hi=hzInit;hzInit=function(){_hi();const A=G.A;if(!A.cap)return;G.hz.mt=0;G.hz.wp=Math.round(Math.random()*600);G.hz.wl=A.liq.y;{const S=(A.sds||[A.liq.k]).filter((k,i,a)=>a.length<2||k!==G.lastSd);G.hz.sd=G.lastSd=S[Math.floor(Math.random()*S.length)];G.hz.sT=(A.kind==='F'?22:17)+Math.floor(Math.random()*4);}G.hz.db=[];G.hz.m=(A.mech||[]).map(M=>M.t==='trap'?{o:0,a:0}:M.seesaw?{a:0,w:0}:M.t==='mines'?{c:M.xs.map(()=>0)}:M.t==='drop'?{k:-1}:0);hzBuild();};
const cyc=(M,t)=>{const u=t+(M.ph||0),k=Math.floor(u/M.T);return [u-k*M.T,k];};
/* где механизм в момент t (секунды боя): только формулы, без случайностей */
function place(i,t){const M=MM[i],p=P[i];p.vx=p.vy=0;p.e=1;p.on=0;p.w=0;
 switch(M.t){
 case 'saw':{let x=M.x,y=M.y;if(M.on){const [u,k]=cyc(M,t),off=M.T-M.on,x0=M.x0||M.x,x1=M.x1||M.x,A=k&1?x1:x0,B=k&1?x0:x1;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/0.3),sm((M.T-u)/0.4)):0;const q=sm((u-off-0.5)/(M.on-1.1));x=A+(B-A)*q;p.vx=q>0&&q<1?(B-A)/(M.on-1.1):0;y+=(1-p.e)*(M.r*2+16);}
   else if(M.sl){const [u]=cyc(M,t),v=u-(M.T-M.sl),q=v>0&&t-v>2?TAU*v/M.sl:0,b=away('saws');x+=M.ax*(0.5-0.5*Math.cos(q))*b;p.vx=M.ax*0.5*Math.sin(q)*TAU/M.sl*b;p.on=2;p.e=q>0?b*Math.min(1,Math.abs(x-M.x)/60):0;}
   else if(M.ax){const f=TAU/M.T,q=f*(t+M.ph),b=away('saws');x+=M.ax*(0.5-0.5*Math.cos(q))*b-(1-b)*Math.sign(M.ax)*M.r;p.vx=M.ax*0.5*Math.sin(q)*f*b;p.on=2;p.e=b;}else p.on=2;p.x=x;p.y=y;break;}
 /* пила на цепи: опускается с потолка до пола, пилит и уезжает обратно */
 case 'dsaw':{p.x=M.x;p.y=Y0-M.r-30;p.e=0;p.a=t*14;if(t<M.at)break;const [u,k]=cyc(M,t-M.at),b=away('ceil')*away('swall')*away('saws'),bot=(M.bot||GF)-M.r+14,H=bot-p.y;let q=0,v=0;
  if(u<.9)q=.13*sm(u/.5);else if(u<1.75){const z=(u-.9)/.85;q=.13+.87*z*z;v=H*1.74*z/.85;}else if(u<1.75+M.hold)q=1;else if(u<3.35+M.hold)q=1-sm((u-1.75-M.hold)/1.6);
  p.x=M.x+(M.sw||0)*sm((u-1.75)/M.hold)*(k&1?-1:1)*(q>.02?1:0);p.y+=H*q*b;p.vy=v*b;p.e=q*b;p.on=q>0?2:0;break;}
 case 'steam':case 'magnet':{p.x=M.x;p.e=0;if(t<M.at)break;const [u]=cyc(M,t-M.at+M.T-M.on-M.warn),off=M.T-M.on;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/.2),sm((M.T-u)/.3)):0;break;}
 case 'grind':p.x=M.x;p.y=M.y;p.on=2;p.a=t*M.dir*3.2;break;
 case 'axe':{const b=sm((t-M.at)/1.6)*away('ceil')*away('swall'),f=TAU/M.T,q=f*(t+(M.ph||0)),L=(M.L+90)*b-90,th=M.A*Math.sin(q)*b,om=M.A*f*Math.cos(q)*b;p.e=b;p.a=th;p.x=M.px+L*Math.sin(th);p.y=Y0+L*Math.cos(th);p.vx=L*Math.cos(th)*om;p.vy=-L*Math.sin(th)*om;p.on=b>.2?2:0;break;}
 case 'tesla':case 'flame':case 'laser':{if(t<M.at){p.x=M.x0||M.x;p.e=0;break;}const [u,k]=cyc(M,t-M.at+M.T-M.on-M.warn),off=M.T-M.on;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/.18),sm((M.T-u)/.25)):p.on===1?0:0;p.k=k;
  if(M.t==='laser'){const A=k&1?M.x1:M.x0,B=k&1?M.x0:M.x1,q=sm((u-off+.2)/(M.on-.2));p.x=A+(B-A)*q;p.yb=topAt(p.x);}else p.x=M.x;break;}
 case 'fist':{let q=0,v=0;if(t>M.at){const [u]=cyc(M,t-M.at);if(u<.45)q=-.08*Math.sin(u/.45*Math.PI);else if(u<.59){q=(u-.45)/.14;v=M.ext/.14;}else if(u<.95)q=1;else if(u<2){q=1-sm((u-.95)/1.05);}p.on=u>.4&&u<.95?2:0;}q*=away('swall');p.x=M.x+M.s*M.ext*q;p.y=M.y;p.vx=M.s*v;p.e=q;break;}
 case 'train':{p.y=M.y;p.e=0;p.x=-3000;if(t<M.at)break;const [u,k]=cyc(M,t-M.at+M.T-M.run-M.warn),off=M.T-M.run,d=k&1?-1:1;p.k=d;if(u>off){const w=1600+M.L+400,q=(u-off)/M.run;p.on=2;p.e=1;p.x=800+d*(q-.5)*w;p.vx=d*w/M.run;}else p.on=u>off-M.warn?1:0;break;}
 case 'belt':{const f=cl((t-0.2)/0.8,0,1);if(M.rev){const u=t/M.rev,k=Math.floor(u),r=(u-k)*M.rev,s=k&1?-1:1;p.on=r>M.rev-1.3?1:0;p.vx=M.v*s*f*cl((M.rev-r)/0.35,0,1)*cl(r/0.35+(k?0:1),0,1);}else p.vx=M.v*f;break;}
 case 'lift':{const f=TAU/M.T,q=f*t+(M.ph||0);p.x=M.x+(M.ax||0)*Math.sin(q);p.y=M.y+(M.ay||0)*Math.sin(q*1.7);p.vx=(M.ax||0)*f*Math.cos(q);p.vy=(M.ay||0)*f*1.7*Math.cos(q*1.7);if(M.skin==='ice'||M.skin==='log'){const o=G.hz.wl-M_L(G.A);if(o<0){p.y+=o;if(G.sdOn&&G.sdT>SDW&&G.hz.wl>G.A.yT+10)p.vy-=liqV(G.sdT-SDW);}}break;}
 case 'ball':{const f=TAU/M.T,q=f*t,b=away('ceil'),L=M.L*b,th=M.A*Math.sin(q),om=M.A*f*Math.cos(q);p.e=b;p.a=th;p.x=M.px+L*Math.sin(th);p.y=M.py+L*Math.cos(th)-(1-b)*M.r*2;p.vx=L*Math.cos(th)*om;p.vy=-L*Math.sin(th)*om;break;}
 case 'roll':{const f=TAU/M.T,q=f*t+M.ph;p.x=M.cx+M.A*Math.sin(q);p.vx=M.A*f*Math.cos(q);const u=cl((p.x-M.cx+M.A)/(2*M.A)*100,0,99.99),j=u|0;p.y=M.tab[j]+(M.tab[j+1]-M.tab[j])*(u-j);p.vy=(M.tab[j+1]-M.tab[j])/(M.A/50)*p.vx;p.a=(p.x-M.cx)/M.r;break;}
 case 'bar':if(!M.seesaw){p.a=M.om*t;p.w=M.om;}else{const s=G.hz.m[i];p.a=s.a/1000;p.w=s.w/100;}break;
 case 'beam':{const [u]=cyc(M,t),off=M.T-M.on;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/0.25),sm((M.T-u)/0.35)):0;break;}
 case 'press':{if(t<(M.at||0)){p.x=M.x;p.y=M.y0-(1-away('ceil'))*20;p.on=0;break;}const [u]=cyc(M,t),d=M.T-2.6;const H=M.y1-M.y0;p.on=u>d-M.warn&&u<d?1:u>=d?2:0;let y=M.y0,v=0;if(u>=d&&u<d+0.32){const q=(u-d)/0.32;y+=H*q*q;v=H*2*q/0.32;}else if(u>=d+0.32&&u<d+0.95)y=M.y1;else if(u>=d+0.95){const q=(u-d-0.95)/1.65;y=M.y1-H*q;v=-H/1.65;}else if(p.on===1)y+=Math.sin(Math.PI*(u-d+M.warn)/M.warn)*6;{const b=away('ceil');if(b<1){y=M.y0-20+(y-M.y0+20)*b;v*=b;p.on=0;}}p.x=M.x;p.y=y;p.vy=v;break;}
 case 'drop':{const [u,k]=cyc(M,t),n=M.xs.length,sd=Math.floor((G&&G.hz&&G.hz.wp||0)*10),j=Math.floor(hash(k*7+n+sd*31)*n)%n,W=1.3;p.k=k;p.n=k+sd;p.j=j;p.x=M.xs[j];const y0=M.cy[j]+14;p.a=0;if(t<1||k<0){p.on=0;break;}if(u<W){p.on=1;p.y=y0;p.a=Math.sin(u/W*TAU*2)*.1*sm(u/.3);p.e=sm(u/.4);}else p.on=0;break;}
 }return p;}
const M_L=A=>A.liq.y;
/* куда упрётся луч сверху: полка или пол */
let tA=null,tT=null;function topAt(x){if(tA!==curA){tA=curA;tT=[];const S=segC(curA),I=(curA.isl||[]).map(v=>[Math.min(...v.map(p=>p[0])),Math.max(...v.map(p=>p[0])),Math.min(...v.map(p=>p[1]))]);for(let i=0;i<=160;i++){const X=i*10;let y=floorAt(curA,X)||GF;for(const q of I)if(X>q[0]&&X<q[1])y=Math.min(y,q[2]);tT.push(y);}}return tT[cl(Math.round(x/10),0,160)];}
/* ---------- ВНЕЗАПНАЯ СМЕРТЬ: сирена → 2,6 с на подготовку → ловушка идёт, раунд всегда кончается ---------- */
const SDW=2.6,SAWR=215,SDEND={rain:55,saws:62,lwall:62,swall:62,ceil:50,L:85};
const SIDE={saws:1,lwall:1,swall:1};
const away=k=>G.sdOn&&G.hz.sd===k?1-sm(G.sdT/2):1; // то, что мешало бы ловушке, втягивается
const liqV=u=>6.5+Math.min(9,u*.16); // скорость подъёма жидкости
/* передний край левой пилы (правая — зеркально) и высота острия шипов: только от времени */
function sawX(sT){const u=sT-SDW,w=G&&G.A&&G.A.sx||X0;if(u<0)return w-60;const d=150+X0-w,T=d/62,a=sm(u/T)*d,v=Math.max(0,u-T);return Math.min(930,w-60+a+v*9+v*v*0.16);}
function ceilY(sT){const u=sT-SDW;if(u<0)return Y0-30+sm(sT/1.2)*14;const v=Math.max(0,u-1.2);return Math.min(758,Y0-16+sm(u/1.2)*52+v*8+v*v*0.2);}
const FH_SD={W:SDW,R:SAWR,sawX,ceilY,sawY:A=>A.sawY||572,side:k=>!!SIDE[k],on:()=>!!(G&&G.A&&G.A.cap&&G.sdOn),act:()=>G.sdT>SDW};
const snd=(k,a)=>{if(!G.pred&&SFX[k])SFX[k](a);};
const at=(M,t,dt,u0)=>{const [u]=cyc(M,t);return u>=u0&&u-dt<u0;}; // цикл механизма только что прошёл отметку u0
/* пила коснулась машины — разрубила: взрыв, раунд проигран. Шлем и щит не спасают */
function slice(car,x,y){if(car.dead||car.sf>0||G.state!=='play'||G.pred||G.demo||car.pending)return;if(window.FH_soft&&FH_soft(car,x,y))return;if(car.inv>0&&G.time<3)return;car.armor=0;car.inv=0;if(car.weapon==='shield')dropWeapon(car);car.dmg=Math.max(car.dmg||0,2.6);car.cut=1;car.mk=1;hit(car);
 for(const o of G.cars)if(o!==car&&!o.dead&&!o.pending)o.inv=Math.max(o.inv||0,.05);burst(x,y,30,'#ffe28a',760,5,.5);burst(x,y,14,'#ff8a2b',560,7,.6);G.shake=Math.max(G.shake,18);SFX.hit(1);snd('sawIn');}
function sdHit(car,q){if(car.dead)return;if(q&&G.sdT>14){car.armor=0;car.inv=0;if(car.weapon==='shield')dropWeapon(car);}car.mk=1;hit(car);}
function sdStep(dt){const A=G.A,h=G.hz,T0=G.sdT,k=h.sd;
 G.ceil=-9000;if(G.shake===2.5||G.shake===6)G.shake=T0<SDW?1.5:0.5;const L=G.parts[G.parts.length-1];if(L&&L.y<-5000)G.parts.pop();
 if(T0<SDW)return;const u=T0-SDW;if(u<dt*1.5&&!h.sa){h.sa=1;if(k!=='rain')snd(k==='water'?'water':k==='swall'?'press':SIDE[k]?'sawIn':k==='ceil'?'spike':'lava',1);G.shake=Math.max(G.shake,9);}
 if(k==='rain'){const n=Math.max(.45,1.6-u*.03);h.rn=(h.rn||0)+dt;if(h.rn>n&&FALLEN){h.rn-=n;h.rk=(h.rk||0)+1;const q=h.rk*31+(h.sT|0)*7,x=360+hash(q)*880,M=MM.find(m=>m.t==='drop');FALLEN.add(FALLEN.pick(M?M.skin:'junk',Math.floor(hash(q+3)*97)),x,ceilAt(A,x)+20,(hash(q+5)-.5)*260,60,0,(hash(q+9)-.5)*7);}}
 else if(!SIDE[k]&&k!=='ceil')h.wl=Math.max((A.yc||A.yT)+10,h.wl-liqV(u)*dt);
 if(T0>(SDEND[k]||SDEND.L)&&!G.pred)for(const c of G.cars)sdHit(c,1);} // страховка: дольше раунд не длится
/* гигантские пилы и потолок с шипами против машины */
function sdCollide(car){const A=G.A,k=G.hz.sd,sT=G.sdT;if(sT<SDW||(!SIDE[k]&&k!=='ceil'))return;const cs=Math.cos(car.a),sn=Math.sin(car.a);
 if(k==='lwall'||k==='swall'){const f=sawX(sT);for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(wx-c.r*.8<f||wx+c.r*.8>1600-f){const s=wx<800?1:-1;car.vx=Math.max(Math.abs(car.vx),260)*s;slice(car,s>0?f:1600-f,wy);break;}}}
 else if(k==='saws'){const f=sawX(sT),v=(sawX(sT+0.02)-f)/0.02,y=FH_SD.sawY(A);
  for(const s of [-1,1]){const x=s<0?f-SAWR:1600-f+SAWR;if(Math.abs(car.x-x)>SAWR+190)continue;
   for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,dx=wx-x,dy=wy-y,d2=dx*dx+dy*dy,rr=c.r+SAWR;if(d2>=rr*rr)continue;if(c.tmp)continue;const d=Math.sqrt(d2)||1e-3,nx=dx/d,ny=dy/d,px=x+nx*SAWR,py=y+ny*SAWR;
    slice(car,px,py);const cut=!(car.mcd>0);kick(car,wx,wy,c,nx,ny,rr-d,-s*v,0,0.3,cut?360:0);
    if(cut){car.vx+=ny*s*170;car.vy-=nx*s*170;ouch(car,0.26,px,py,'cut');car.sawCutT=G.time;if(!G.pred){burst(px,py,12,'#ffe28a',560,4,0.4);burst(px,py,5,'#ff8a2b',420,5,0.4);SFX.hit(0.8);}}}}
 }else{const y=ceilY(sT),v=(ceilY(sT+0.02)-y)/0.02;if(car.y-150>y)return;
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,pen=y-(wy-c.r);if(pen<=0)continue;
   if(!car.dead&&!c.tmp&&!(car.inv>0&&sT<14)){onSpikes(car);kick(car,wx,wy,c,0,1,Math.min(16,pen),0,v,0,60);break;}if(c.t==='head')sdHit(car,1);const cut=!(car.mcd>0);kick(car,wx,wy,c,0,1,Math.min(16,pen),0,v,0.1,cut?160:0);
   if(cut){ouch(car,0.16,wx,y,'cut');if(!G.pred){burst(wx,y,8,'#ffe28a',380,3,0.35);snd('spike',0.4);}}}}}
const _hb=hzBuild;hzBuild=function(){_hb();const A=G.A;if(!A.cap||!G.hz.m)return;ensure(A);const t=G.hz.mt||0;
 for(let i=0;i<MM.length;i++){const M=MM[i],p=place(i,t),K=KI[i];if(!K)continue;K.hit=false;K.vx=p.vx;K.vy=p.vy;
  if(M.t==='belt')setRect(K,M.x0,M.y-3,M.x1,M.air?M.y+26:M.y+14);
  else if(M.t==='train'){setRect(K,p.x-M.L/2+(p.k<0?250:10),p.y-M.h,p.x+M.L/2-(p.k<0?10:250),p.y-M.h+26);if(p.on===2){K.vx=p.vx*.22;K.vy=0;}} // крыша вагонов — твёрдая: можно запрыгнуть и ехать поверх
  else if(M.t==='lift')setRect(K,p.x-M.w/2,p.y,p.x+M.w/2,p.y+M.h);
  else if(M.t==='press')setRect(K,p.x-M.w/2,Math.min(M.y0-60,p.y-60),p.x+M.w/2,p.y);
  else if(M.t==='trap'){if(G.hz.m[i].o)continue;setRect(K,M.x0,M.y,M.x1,M.y+16);}
  G.kin.push(K);}};

/* ---------- шаг: люки, качели, жидкость, лучи ---------- */
const inPlay=()=>G.state==='play';
const KILL={saw:1,grind:1,dsaw:1,axe:1,fist:1,tesla:1,laser:1,flame:1,train:1,mines:1,spikes:1,ball:1,roll:1,drop:1,beam:1,steam:1,magnet:1};
/* опасность места для возрождения: 0 — сюда не достаёт ни один механизм */
function danger(x,y){let q=0;if(!G.A.cap||!G.hz||!G.hz.m)return 0;const R=(a,b,m)=>{if(x>a-m&&x<b+m)q+=1+Math.min(1,Math.min(x-a+m,b+m-x)/200);};
 for(const M of MM){const t=M.t,r=M.r||0;if(t==='saw'){if(M.arm)R(M.arm<0?-99:M.ax,M.arm<0?M.ax:1e4,r+90);else R(M.x0||M.x,M.x1||M.x,r+90);}else if(t==='dsaw')R(M.x-Math.abs(M.sw||0),M.x+Math.abs(M.sw||0),r+90);else if(t==='grind')R(M.x,M.x,r+90);
  else if(t==='trap')R(M.x0,M.x1,60);else if(t==='press'||t==='flame'||t==='beam'||t==='steam')R(M.x-(M.w||60)/2,M.x+(M.w||60)/2,80);else if(t==='roll')R(M.cx-M.A,M.cx+M.A,r);else if(t==='axe'||t==='ball'){const s=(M.L||0)*Math.sin(M.A||0);R(M.px-s,M.px+s,r+50);}
  else if(t==='bar')R(M.x-M.L,M.x+M.L,20);else if(t==='drop')(M.xs||[]).forEach(a=>R(a,a,60));else if(M.x0!=null&&KILL[t])R(M.x0,M.x1,70);else if(M.x!=null&&KILL[t]&&t!=='magnet')R(M.x,M.x,(M.w||80)/2+90);}
 return q;}
FH_danger=danger;
const _hs=hzStep;hzStep=function(dt){const A=G.A,h=G.hz;if(A.cap&&h.m){ensure(A);if(G.state!=='count')h.mt+=dt;const t=h.mt;
  if(inPlay()&&!G.sdOn&&!G.noSD&&G.time>(h.sT||27)&&!G.demo){G.sdOn=true;G.sdT=0;}
  if(G.sdOn&&inPlay())sdStep(dt);
  if(inPlay()&&FALLEN)for(let i=0;i<MM.length;i++){const M=MM[i];if(M.t!=='drop'||t<1.4||!at(M,t,dt,1.3)||(G.sdOn&&h.sd==='ceil'))continue;const p=place(i,t-dt),z=hash(p.k*13+5)-.5;FALLEN.add(FALLEN.pick(M.skin,p.n),p.x,M.cy[p.j]+24,z*(M.skin==='ice'?0:170),30,0,M.skin==='ice'?0:z*5);}
  if(inPlay()&&!G.pred&&!G.demo)for(const M of MM){ // звуки механизмов — в тот самый миг цикла
   if(M.t==='press'&&t>(M.at||0)&&at(M,t,dt,M.T-2.28)&&away('ceil')>0.9){snd('press');G.shake=Math.max(G.shake,5);}else if(M.t==='belt'&&M.rev&&Math.floor(t/M.rev)!==Math.floor((t-dt)/M.rev))snd('belt');
   else if(M.t==='beam'&&at(M,t,dt,M.T-M.on))snd('beam');else if(M.t==='dsaw'&&t>M.at&&at(M,t-M.at,dt,.9))snd('sawIn');else if((M.t==='steam'||M.t==='magnet')&&t>M.at&&at(M,t-M.at+M.T-M.on-M.warn,dt,M.T-M.on))snd('beam');else if((M.t==='tesla'||M.t==='laser')&&P[MM.indexOf(M)].on===2&&G.hz['z'+MM.indexOf(M)]!==P[MM.indexOf(M)].k){G.hz['z'+MM.indexOf(M)]=P[MM.indexOf(M)].k;snd('beam');}else if(M.t==='train'&&t>M.at){const u=(t-M.at+M.T-M.run-M.warn)%M.T,o=M.T-M.run-M.warn;if(u>=o&&u-dt<o){snd('belt');}if(u>=o+M.warn&&u-dt<o+M.warn){snd('press');}if(u>o)G.shake=Math.max(G.shake,u>o+M.warn?7:2);}else if(M.t==='trap'&&at(M,t,dt,M.T-M.on-M.warn))snd('creak');}
  if(G.loose&&A.liq.k!=='water')for(const o of G.loose)if(o.y>h.wl+8)o.life=Math.min(o.life,0.2); // обломки в лаве и кислоте сгорают
  for(let i=0;i<MM.length;i++){const M=MM[i],s=h.m[i];
   if(M.t==='trap'){const [u]=cyc(M,t),op=u>M.T-M.on&&t>(M.at||0);s.wr=!op&&t>(M.at||0)-1&&u>M.T-M.on-M.warn?1:0;if(op&&!s.o){s.o=1;if(!G.pred){SFX.clang();}}else if(!op&&s.o&&!carIn(M.x0,M.x1,M.y-4,M.bot)){s.o=0;if(!G.pred)SFX.wood();}s.a=cl(s.a+(s.o?5:-6)*dt,0,1);}
   else if(M.seesaw){let a=s.a/1000,w=s.w/100;w+=-a*5*dt;w*=1-0.9*dt;a+=w*dt;if(a>M.max){a=M.max;if(w>0)w*=-0.15;}if(a<-M.max){a=-M.max;if(w<0)w*=-0.15;}s.a=a*1000;s.w=cl(w,-5.5,5.5)*100;}
   else if(M.t==='mines')for(let j=0;j<s.c.length;j++)if(s.c[j]>0)s.c[j]-=dt;}
 }
 _hs(dt);if(A.cap&&h.m)for(const car of G.cars)carStep(car,dt);};
/* волна: несколько бегущих синусов. Лава тяжёлая и медленная. Одна и та же и для физики, и для картинки */
const wave=(x,t0)=>{const t=t0+(G&&G.hz&&G.hz.wp||0);return curA&&curA.liq.k==='lava'?Math.sin(x*0.0085+t*0.7)*6+Math.sin(x*0.021-t*1.05)*3:Math.sin(x*0.0061+t*0.95)*4.5+Math.sin(x*0.0137-t*1.75)*4.5+Math.sin(x*0.031+t*2.7)*2.2;}; // wp — случайный сдвиг раунда (от хозяина), чтобы волна не доставала всегда одну и ту же сторону
const slope=(x,t)=>(wave(x+30,t)-wave(x-30,t))/60;
FH_wave=wave;
/* лава и кислота: первые два касания жгут и подбрасывают, третье за раунд — взрыв. Считает только хозяин, в снимки не попадает */
const DIP=new WeakMap(),WDG=new WeakMap();
function carStep(car,dt){const h=G.hz,t=h.mt;car.wallT=0; // в капсуле едем по стене и потолку сами — без старого «броска» к центру
 if(car.mcd>0)car.mcd-=dt;const cs=Math.cos(car.a),sn=Math.sin(car.a);
 // прижим только на СТЕНЕ (без него колёсам не за что держаться). К потолку не липнем: заехал по дуге с разгона, прокатился чуть-чуть и падаешь — как в Drive Ahead
 if(!G.A.flat&&car.inp&&!car.dead&&car.grounded>0&&car.gny>-0.72&&car.gny<0.5){const sp=Math.hypot(car.vx,car.vy),F=cl((sp-230)/200,0,1)*(G.A.g||1500)*FEEL.g*.9*cl((.5-car.gny)/.35,0,1);if(F>0){const cx=cl(car.x,264,1336);let nx=cx-car.x,ny=car.y<Y0+260?Y0+260-car.y:0;const l=Math.hypot(nx,ny)||1;car.vx-=nx/l*F*dt;car.vy-=ny/l*F*dt;}}
 // жидкость
 let sub=0,tot=0,headIn=0;const wl=h.wl+wave(car.x,t),kind=G.A.liq.k;
 if(car.y+140>wl){for(const c of car.circles){if(c.tmp)continue;const wy=car.y+c.lx*sn+c.ly*cs,r2=c.r*c.r;tot+=r2;const s=cl((wy+c.r-wl)/(2*c.r),0,1);sub+=s*r2;if(c.t==='head'&&s>0.75)headIn=1;}sub/=tot||1;}
 // цирк: машина может заклиниться между краем качелей и стенкой ямы — через секунду её выталкивает наверх сквозь доску
 for(const M of MM)if(M.seesaw){const st=car.inp&&!car.dead&&car.y>GF-45&&Math.abs(car.x-M.x)<M.L+60&&Math.hypot(car.vx,car.vy)<90,w0=WDG.get(car)||0,q=st||w0<0?w0+dt:0;if(q>1){const na=normA(car.a);car.vy=-800;car.vx=Math.abs(car.x-M.x)>M.L-60?-Math.sign(car.x-M.x)*60:car.inp*120;car.w=-na*2.4;WDG.set(car,-.55);}else WDG.set(car,q);}
 if(sub>0){
  if(kind==='water'){const g=G.A.g*(G.gmul||1)*FEEL.g;if(!(car.wet>0)&&car.vy>220)snd('splash',cl(car.vy/900,0.25,1));
   // сначала машина плавает, как поплавок, потом набирает воды (flt 0→1 за ~9 с, тяжёлая быстрее), кренится мотором вниз и тонет. Нитро выталкивает и сушит
   const nit=car.nOn&&!car.dead;car.flt=cl((car.flt||0)+(nit?-0.5:sub>0.25?0.11*Math.sqrt(car.m||1):0)*dt,0,1);const fl=car.flt,sink=fl*fl*(3-2*fl);
   car.vy-=g*(2.2-(car.dead?0.9:1.32*sink))*sub*dt;car.vx*=1-1.5*sub*dt;car.vy*=1-(3.4+sink)*sub*dt;
   const tilt=slope(car.x,t)*1.6+(car.f||1)*0.5*sink+Math.sin(t*1.7+car.idx*2)*0.07,na=normA(car.a-tilt);car.w+=(cl(-na*3.4,-2.6,2.6)-car.w)*Math.min(1,5*sub*dt);car.tiA=0;car.airT=0;
   if(car.inp&&!car.dead){const tv=car.inp*(300-110*sink)*(car.spd||1);if((tv-car.vx)*car.inp>0)car.vx+=car.inp*Math.min(950*dt,Math.abs(tv-car.vx));}
   if(nit){car.vy-=g*0.75*Math.min(1,sub*1.6)*dt;if(car.vy<-560)car.vy=-560;}
   if(headIn&&!car.dead){car.drn=(car.drn||0)+dt;if(car.drn>(G.sdOn?.7:1.5))G.sdOn?sdHit(car,1):hit(car);}else car.drn=0;
  }else if(sub>0.03){const top=G.sdOn?-430:-900;if(!car.dead){burnCar(car,(kind==='lava'?0.9:0.55)*dt);if(car.vy>-150&&!(car.mcd>0)){car.vy=top;car.vx+=(800-car.x)*0.25;car.w*=0.4;car.mcd=0.25;if(!G.pred){SFX.sizzle();burst(car.x,wl,14,kind==='lava'?'#ff8a1a':'#a8f03a',380,6,0.6);{const n=(DIP.get(car)||0)+1;DIP.set(car,n);if(n>=3&&!(car.inv>0)&&G.state==='play'&&!car.pending&&G.gm!=='ball'){car.mk=1;car.pending=true;spikeBoom(car);}}if(G.sdOn)damage(car,kind==='lava'?0.3:0.22,car.x,wl,'dent');}}if(headIn)G.sdOn?sdHit(car,1):hit(car);}
   else{car.vx*=1-2*dt;car.vy*=1-4*dt;if(sub>0.7)car.vy+=(60-car.vy)*Math.min(1,4*dt);}}
 }else{car.drn=0;if(car.flt>0)car.flt=Math.max(0,car.flt-0.3*dt);}
 car.wet=sub;
 for(let i=0;i<MM.length;i++){const M=MM[i],p=P[i];
  if(M.t==='beam'&&p.e>0.2){const dx=car.x-M.x,hw=M.w/2+34;if(Math.abs(dx)<hw&&car.y<M.y+20){const lv=M.skin==='lava',tp=G.A.yT+150,k=cl((car.y-tp)/200,-0.3,1)*(Math.abs(dx)<M.w/2?1:0.7);const tv=-(lv?980:760)*k;if(car.vy>tv)car.vy+=(tv-car.vy)*Math.min(1,(lv?9:7)*dt);car.w*=1-2.5*dt;car.vx+=-dx*1.5*dt;
    if(lv&&!car.dead)burnCar(car,0.7*dt);}}
 }}

/* ---------- столкновения ---------- */
const FAKE={lx:0,ly:0,r:0,t:'body'};
function kick(car,wx,wy,c,nx,ny,pen,vx,vy,e,min){const px=wx-nx*c.r,py=wy-ny*c.r,rx=px-car.x,ry=py-car.y;const vn=(car.vx-car.w*ry-vx)*nx+(car.vy+car.w*rx-vy)*ny;
 const need=Math.max(vn<0?-(1+e)*vn:0,min-vn>0?min-vn:0);if(need>0){const rn=(rx*ny-ry*nx)*0.45,j=Math.min(1500,need)/(car.invM+car.invI*rn*rn);car.vx+=j*nx*car.invM;car.vy+=j*ny*car.invM;car.w+=car.invI*rn*j;}
 if(pen>0){car.x+=nx*pen*0.5;car.y+=ny*pen*0.5;}return vn;}
function ouch(car,am,px,py,kind){if(car.mcd>0)return false;car.mcd=0.15;if(!G.pred){damage(car,am,px,py,kind);G.shake=Math.max(G.shake,6);}return true;}
const _kc=kinCollide;kinCollide=function(car){const A=G.A;if(!A.cap||!G.hz.m){_kc(car);return;}ensure(A);if(G.sdOn&&G.state==='play')sdCollide(car);
 for(const K of KI)if(K)K.hit=false;const vx0=car.vx;_kc(car);
 for(const K of KI)if(K&&K.hit&&K.vx&&car.grounded>0){const a=(car.inp?420:1500)*DT;car.vx+=cl(K.vx-car.vx,-a,a);} // лента и платформа везут машину с собой
 for(let i=0;i<MM.length;i++){const M=MM[i],p=P[i];let R=0;if(car.sf>0&&KILL[M.t])continue; // только что возродился — пилы и ловушки проходят сквозь
  switch(M.t){
  case 'saw':if(p.e<0.05)continue;R=M.r;break;case 'ball':if(p.e<0.1)continue;case 'roll':R=M.r;break;case 'drop':if(p.on!==2||G.hz.m[i].k===p.k)continue;R=M.skin==='ice'?15:26;break;
  case 'bar':barHit(car,M,p,i);continue;case 'dsaw':if(p.e<.06)continue;R=M.r;break;case 'steam':case 'magnet':pullHit(car,M,p);continue;case 'grind':R=M.r;break;case 'axe':axeHit(car,M,p);continue;case 'fist':if(p.e<.03)continue;R=M.r;break;case 'tesla':case 'laser':case 'flame':case 'train':zapHit(car,M,p);continue;case 'mines':minesHit(car,M,G.hz.m[i]);continue;case 'spikes':spikesHit(car,M);continue;default:continue;}
  const ddx=car.x-p.x,ddy=car.y-p.y,far=R+170;if(ddx*ddx+ddy*ddy>far*far)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;let dx=wx-p.x,dy=wy-p.y;const d2=dx*dx+dy*dy,rr=c.r+R;if(d2>=rr*rr)continue;const d=Math.sqrt(d2)||1e-3,nx=dx/d,ny=dy/d,pen=rr-d,px=p.x+nx*R,py=p.y+ny*R;
   if(M.t==='fist'){const go=p.on===2;if(c.t==='head'&&go){car.mk=1;hit(car);}kick(car,wx,wy,c,nx,ny,pen,p.vx*.4,0,.2,0);if(go&&!(car.fsT>G.time)){car.fsT=G.time+.8;if(car.fsT>1e8)car.fsT=0;car.vx=M.s*1050;car.vy=Math.min(car.vy,-430);car.w+=M.s*2.2;if(!G.pred){damage(car,.22,px,py,'dent');burst(px,py,18,'#ffd23f',620,6,.45);G.rings.push({x:px,y:py,r:14,life:.35});G.shake=Math.max(G.shake,14);SFX.hit(1);SFX.boom();}}break;}
   else if(M.t==='saw'||M.t==='grind'||M.t==='dsaw'){if(c.tmp)continue;slice(car,px,py);
     const cut=!(car.mcd>0);kick(car,wx,wy,c,nx,ny,pen,p.vx,p.vy,0.3,cut?(M.safe?200:330):0);if(cut){const dr=M.dir||(p.vx<0?-1:1);car.vx+=-ny*dr*(M.safe?150:210);car.vy+=nx*dr*(M.safe?150:210);ouch(car,M.safe?0.03:0.1,px,py,'cut');car.sawCutT=G.time;if(!G.pred){burst(px,py,7,'#ffe28a',420,3,0.35);SFX.hit(0.5);}}}
   else if(M.t==='drop'){G.hz.m[i].k=p.k;if(c.t==='head'){car.mk=1;hit(car);}kick(car,wx,wy,c,nx,ny,0,0,p.vy,0.1,0);if(!G.pred){damage(car,0.14,px,py,'dent');SFX.hit(1);M.skin==='ice'?SFX.ice():SFX.glass();burst(p.x,p.y,16,M.skin==='ice'?'#dff4ff':'#ffd23f',360,6,0.5);G.shake=Math.max(G.shake,8);}break;}
   else{const sp=Math.hypot(p.vx,p.vy);if(c.t==='head'&&sp>60){car.mk=1;hit(car);}const vn=kick(car,wx,wy,c,nx,ny,pen,p.vx,p.vy,0.25,0);if(vn<-220&&ouch(car,Math.min(0.22,-vn/4500),px,py,'dent')&&!G.pred)SFX.hit(1);}
  }}};
/* гейзер подбрасывает к потолку, магнит притягивает и через пару секунд роняет */
function pullHit(car,M,p){if(p.on!==2||p.e<.2||car.sink)return;const g=(G.A.g||1500)*FEEL.g,dx=car.x-M.x;
 if(M.t==='steam'){if(Math.abs(dx)>M.w*.75||car.y<GF-M.len)return;const k=cl(1-(GF-car.y)/M.len,0,1);if(car.vy>-980)car.vy-=(g*1.1+3600*k)*p.e*DT;car.vx-=dx*1.2*DT;return;}
 const dy=car.y-(Y0+120),d=Math.hypot(dx,dy);if(Math.abs(dx)>230||d>M.R)return;const f=(g*1.25+900*(1-d/M.R))*p.e;if(car.vy>-620)car.vy-=f*DT;car.vx-=cl(dx*7,-900,900)*DT;if(dy<70){car.vy*=1-6*DT;car.vx*=1-3*DT;}}
/* топор режет всем лезвием: середина и два рога */
const AXP=[[0,4,34],[-52,-10,26],[52,-10,26],[-92,-44,16],[92,-44,16]];
function axeHit(car,M,p){if(p.e<.35||car.dead)return;const dx=car.x-p.x,dy=car.y-p.y;if(dx*dx+dy*dy>300*300)return;const ca=Math.cos(-p.a),sa=Math.sin(-p.a),cs=Math.cos(car.a),sn=Math.sin(car.a);
 for(const [bx,by,r] of AXP){const X=p.x+bx*ca-by*sa,Y=p.y+bx*sa+by*ca;for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,ex=wx-X,ey=wy-Y,q=c.r*.9+r;if(ex*ex+ey*ey>=q*q)continue;car.vx+=p.vx*.8;car.vy=Math.min(car.vy,-240);slice(car,X,Y);return;}}}
/* молния, лазер, огонь, поезд */
function zapHit(car,M,p){if(p.on!==2||(p.e<.4&&M.t!=='train'))return;const cs=Math.cos(car.a),sn=Math.sin(car.a);let x0,x1,y0,y1;
 if(M.t==='tesla'){x0=M.x0;x1=M.x1;y0=M.y-M.h-5;y1=M.y-M.h+5;}else if(M.t==='laser'){x0=p.x-6;x1=p.x+6;y0=Y0;y1=p.yb;}else if(M.t==='flame'){x0=M.x-M.w*.42;x1=M.x+M.w*.42;y0=M.y-M.len*p.e;y1=M.y+10;}else{x0=p.x-M.L/2;x1=p.x+M.L/2;y0=M.y-M.h+38;y1=M.y+20;}
 if(car.x<x0-150||car.x>x1+150||car.y<y0-150||car.y>y1+150)return;
 for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,qx=cl(wx,x0,x1),qy=cl(wy,y0,y1),dx=wx-qx,dy=wy-qy,r=c.r*.85;if(dx*dx+dy*dy>=r*r)continue;
  if(M.t==='flame'){if(!car.dead){burnCar(car,1.15*DT);car.vy-=900*DT;if(!G.pred&&hash((G.time*60)|0)<.04)SFX.sizzle();}return;}
  if(M.t==='train'){const s=Math.sign(p.vx)||1;if(!car.dead){car.vx=s*1150;car.vy=-620;car.w+=s*5;if(!G.pred){SFX.boom();G.shake=Math.max(G.shake,22);}}else if(car.y>y0){car.vx=s*900;car.vy=Math.min(car.vy,-300);}slice(car,qx,qy);return;}
  if(!car.dead){car.vy=Math.min(car.vy,-260);if(!G.pred)burst(qx,qy,20,M.t==='tesla'?'#8fe6ff':'#ff5a5a',520,5,.5);}slice(car,qx,qy);return;}}
function barHit(car,M,p,i){if(M.seesaw&&(WDG.get(car)||0)<0)return; // её как раз выталкивает из ямы: доска не мешает
 const L=M.L,dx=car.x-M.x,dy=car.y-M.y,far=L+170;if(dx*dx+dy*dy>far*far)return;
 if(M.hub)for(const c of car.circles){const cs=Math.cos(car.a),sn=Math.sin(car.a),wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,ex=wx-M.x,ey=wy-M.y,d=Math.hypot(ex,ey);if(d>=c.r+M.hub||d<1e-3)continue;
  const nx=ex/d,ny=ey/d,bx=-p.w*ny*M.hub,by=p.w*nx*M.hub;car.vx-=bx;car.vy-=by;staticContact(car,c,wx,wy,nx,ny,Math.min(8,c.r+M.hub-d));car.vx+=bx;car.vy+=by;}
 const s=M.seesaw?G.hz.m[i]:null,arms=M.seesaw?1:M.n===2?1:M.n===4?2:M.n;
 for(let q=0;q<arms;q++){const a=p.a+q*Math.PI/arms,ca=Math.cos(a),sa=Math.sin(a),hh=M.h/2;
  for(const c of car.circles){const cs=Math.cos(car.a),sn=Math.sin(car.a),wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,rx=wx-M.x,ry=wy-M.y,lx=rx*ca+ry*sa,ly=-rx*sa+ry*ca;
   if(lx<-L-c.r||lx>L+c.r||ly<-hh-c.r||ly>hh+c.r)continue;let nx,ny,pen;const qx=cl(lx,-L,L),qy=cl(ly,-hh,hh),ex=lx-qx,ey=ly-qy,d=Math.hypot(ex,ey);
   if(d>1e-3){if(d>=c.r)continue;nx=ex/d;ny=ey/d;pen=c.r-d;}else{const side=(-(car.x-M.x)*sa+(car.y-M.y)*ca)<0?-1:1;nx=0;ny=side;pen=c.r+hh-side*ly;}
   const Nx=nx*ca-ny*sa,Ny=nx*sa+ny*ca,cx=wx-Nx*c.r-M.x,cy=wy-Ny*c.r-M.y,om=s?s.w/100:p.w,bx=-om*cy,by=om*cx;
   car.vx-=bx;car.vy-=by;const v0x=car.vx,v0y=car.vy;staticContact(car,c,wx,wy,Nx,Ny,Math.min(8,pen));
   if(s){const jx=(car.vx-v0x)*car.m,jy=(car.vy-v0y)*car.m;s.w=cl(s.w-(cx*jy-cy*jx)/30000*(Math.abs(jy)>60?190:100),-550,550);}
   car.vx+=bx;car.vy+=by;}}}
function mineAt(M,j,t){return [M.xs[j]+Math.sin(t*0.6+j*2)*14,G.hz.wl+wave(M.xs[j],t)-4];}
function minesHit(car,M,s){if(car.y<G.hz.wl-190)return;const t=G.hz.mt;for(let j=0;j<s.c.length;j++){if(s.c[j]>0)continue;const [x,y]=mineAt(M,j,t);if(Math.abs(car.x-x)>150)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(Math.hypot(wx-x,wy-y)<c.r+21){s.c[j]=M.T;const k=car.x<x?-1:1;car.vy=Math.min(car.vy,-760);car.vx+=(Math.abs(800-car.x)>300?Math.sign(800-car.x):k)*330;car.w+=k*1.2;if(c.t==='head'){car.mk=1;hit(car);}
    if(!G.pred){damage(car,0.4,x,y,'dent');burst(x,y,26,'#ff8a2b',520,9,0.7);burst(x,y,14,'#ffe28a',380,6,0.5);burst(x,y,16,'#bfeaff',420,6,0.8);G.rings.push({x,y,r:16,life:0.4});G.shake=Math.max(G.shake,14);SFX.boom();SFX.splash();}break;}}}}
function spikeBoom(car){const x=car.x,y=car.y;damage(car,.9,x,y+20,'dent');burnCar(car,1);burst(x,y,34,'#ff8a2b',620,11,.8);burst(x,y,22,'#ffe28a',480,7,.6);burst(x,y,14,'#4a4650',360,12,1);G.rings.push({x,y,r:20,life:.45});G.shake=Math.max(G.shake,20);SFX.boom();try{snd('spike',.6);}catch(e){}}
/* боковые шипы: первые 6 секунд рвут и отбрасывают (иначе раунд кончался бы, не начавшись), потом любое касание — взрыв */
/* напоролась на шипы: взрыв. Решает только хозяин */
function onSpikes(car){if(G.pred||car.sf>0||G.state!=='play'||car.dead||car.pending)return;car.mk=1;car.spk=1;car.pending=true;spikeBoom(car);}
function spikesHit(car,M){const v=M.d==='l'||M.d==='r',x0=v?(M.d==='r'?M.x:M.x-26):M.x,x1=v?x0+26:M.x+M.w,y0=v?M.y:M.d==='u'?M.y-28:M.y,y1=v?M.y+M.w:y0+28;if(car.x<x0-150||car.x>x1+150||car.y<y0-150||car.y>y1+150)return;const cs=Math.cos(car.a),sn=Math.sin(car.a),nx=M.d==='r'?1:M.d==='l'?-1:0,ny=M.d==='u'?-1:M.d==='d'?1:0;
 for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(wx+c.r<x0||wx-c.r>x1||wy+c.r<y0||wy-c.r>y1)continue;if(!car.dead&&!(car.inv>0)&&!(MODEhit&&G.gm==='ball')&&(ny||G.time>6)){/* шипы — всегда взрыв, без отскока: и в полу, и на стенах */onSpikes(car);if(ny){car.vx*=.3;car.vy=-60;}else{car.vx=nx*90;car.vy*=.5;}car.mcd=.15;return;}if(ny&&car.dead){kick(car,wx,wy,c,nx,ny,0,0,0,0,40);return;}if(c.t==='head'){car.mk=1;hit(car);}const u=!(car.mcd>0);kick(car,wx,wy,c,nx,ny,0,0,0,0.2,u?(ny?830:520):0);if(u){ouch(car,ny?0.12:0.35,wx-nx*c.r,wy-ny*c.r,'cut');if(!G.pred)SFX.hit(0.7);}break;}}

/* ---------- бот не лезет под механизм ---------- */
const _bt=botThink;botThink=function(me,foe){let d=_bt(me,foe);
 if(G.A.cap&&!me.dead){if(me.wet>0.25&&G.A.liq.k==='water')return Math.abs(foe.x-me.x)<40?0:Math.sign(foe.x-me.x); // в воде — плывём к сопернику
  if(G.sdOn&&SIDE[G.hz.sd]&&me.grounded>0){const e=sawX(G.sdT)+150+Math.abs(me.vx)*0.2;if(me.x<e&&d<0)return 1;if(me.x>1600-e&&d>0)return -1;}}
 if(!G.A.cap||!G.hz.m||me.grounded===0||!d)return d;ensure(G.A);const v=Math.abs(me.vx);
 for(let i=0;i<MM.length;i++){const M=MM[i],p=P[i];let x=null,r=0;if(M.t==='saw'&&!M.safe&&!M.arm&&p.on){x=p.x;r=M.r+110;}else if(M.t==='trap'&&(G.hz.m[i].o||G.hz.m[i].wr)){x=800;r=(M.x1-M.x0)/2+95;}else if(M.t==='press'&&p.on){x=M.x;r=M.w/2+100;}else if(M.t==='beam'&&M.skin==='lava'&&p.on){x=M.x;r=170;}else if(M.t==='ball'&&M.L>300&&Math.abs(p.a)<0.55){x=M.px;r=250;}else if(M.t==='drop'&&p.on===1){x=p.x;r=110;}else if(M.t==='tesla'&&p.on){x=(M.x0+M.x1)/2;r=(M.x1-M.x0)/2+90;}else if(M.t==='flame'&&p.on){x=M.x;r=120;}else if(M.t==='laser'&&p.on===2){x=p.x;r=130;}else if(M.t==='dsaw'&&p.e>0){x=p.x;r=130;}else if(M.t==='axe'&&p.e>.5&&Math.abs(p.a)<.4){x=M.px;r=170;}
  if(x===null)continue;const dx=x-me.x;if(Math.abs(dx)<r+v*0.25&&dx*d>0)return Math.abs(dx)<r*0.6?-d:v>150?-d:0;}
 return d;};
/* бонусы — только внутри капсулы */
const _sp=spawnPickup;spawnPickup=function(){const n=G.crates.length;_sp();if(G.gm==='ball'&&G.crates.length>n){const k=G.crates[n];k.y=Math.max(k.y,820-rnd(80,185));return;}/* прыжок маленький — бонусы висят пониже */if(!G.A.cap||G.crates.length===n)return;const k=G.crates[n];for(let q=0;q<12;q++){if(k.y>G.A.yT+60&&k.y<G.hz.wl-30&&!MM.some((M,i)=>(M.t==='bar'&&Math.hypot(k.x-M.x,k.y-M.y)<M.L+20)||(M.t==='press'&&Math.abs(k.x-M.x)<110)||(M.t==='grind'&&Math.abs(k.x-M.x)<130)||(M.t==='dsaw'&&Math.abs(k.x-M.x)<95)||(M.t==='flame'&&Math.abs(k.x-M.x)<60)))return;k.x=rnd(380,(G.A.w||1600)-380);k.y=floorAt(G.A,k.x)-(Math.random()<0.5?55:rnd(150,300));}};

/* ================= КАМЕРА: ближе к машинам, плавно идёт за ними ================= */
const _uc=updateCam;let kz=0,CV={x:0,y:0,z:0},mL=0,VX=0,VY=0,FN=0;
/* пружина без перелёта: скорость камеры меняется плавно — ни рывков, ни дрожи */
const glide=(k,to,T,dt)=>{const w=2/T,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=cam[k]-to,v=(CV[k]+w*d)*dt;CV[k]=(CV[k]-w*v)*e;cam[k]=to+(d+v)*e;};
updateCam=function(dt,snap){if(!G||!G.A||!G.A.cap||G.demo||!G.cars||G.cars.length<2){_uc(dt,snap);return;}
 const A=G.A,W2=cv.width/SC,H2=cv.height/SC,WW=A.w||1600,L=Math.min(W2/(A.wide||1710),H2/(A.yB-A.yT+185)),me=camMe(),bl=G.ball,vw=c=>bl&&c.out>0?{x:bl.x,y:Math.max(bl.y,A.yT+150),vx:0,vy:0,dead:true,out:1}:c/* подбит в футболе: сама машина спрятана высоко в небе — смотрим за мячом */,a=vw(G.cars[0]),b=vw(G.cars[1]),F=me===null?null:me?b:a,O=F?(me?a:b):null;
 const ko_=G.state==='ko'&&G.heads.length?1:0;kz+=(ko_-kz)*(snap?1:1-Math.exp(-4*dt));const H=ko_?G.heads[0]:null;
 let x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);if(bl){x0=Math.min(x0,bl.x);x1=Math.max(x1,bl.x);y0=Math.min(y0,Math.max(bl.y,A.yT));y1=Math.max(y1,bl.y);}
 // как в прежней версии: своя машина всегда крупно (видно 720–880 единиц в ширину), соперник далеко — на краю экрана стрелка
 const zF=Math.min(W2/(x1-x0+430),H2/(y1-y0+230)),far=(F?Math.max(L*1.06,W2/(bl?1580:1370)):L)*(F?1-.13*FN:1),near=Math.max(far,F?W2/(bl?1340:1170):L*1.5);let z=cl(zF,far,near);if(ko_)z=Math.max(z,far*1.06);
 const hw=W2/(2*z),hh=H2/(2*z),sv=snap?0:1-Math.exp(-12*dt);if(F){VX+=((F.dead?0:cl(F.vx,-1100,1100))-VX)*sv;VY+=((F.dead?0:cl(F.vy,-1100,1100))-VY)*sv;}else VX=VY=0;if(snap)VX=VY=0;let cx=(x0+x1)/2,cy=(y0+y1)/2-hh*.02;if(H){cx+=(H.x-cx)*.35;cy+=(H.y-cy)*.25;}
 if(F){if(FN>0&&G.hz.sd==='ceil')cy-=hh*.35*FN;const px=F.x+VX*.2,py=F.y+VY*.3;cx=cl(cx,px-hw*.6,px+hw*.6);cy=cl(cy,py-hh*.36,py+hh*.36);} // смотрим чуть вперёд по ходу — быстрая машина не вылетает из кадра
 // не показываем пустоту за скалой; пол держим выше кнопок
 const ex=A.wide?20:95,lim=(q,h,w)=>{const lx=(A.wide?0:X0)-ex+w,rx=(A.wide?WW:X1)+ex-w,ty=A.yT-70+h,by=A.yB+(A.wide?150:165)-h;q.x=lx>rx?WW/2:cl(q.x,lx,rx);q.y=ty>by?(ty+by)/2:cl(q.y,ty,by);},q={x:cx,y:cy};lim(q,hh,hw);cx=q.x;cy=q.y;
 if(snap){cam.x=cx;cam.y=cy;cam.z=z;CV.x=CV.y=CV.z=0;kz=0;FN=0;return;}dt=Math.min(dt,.05);if(dt<=0)return;
 {const on=G.sdOn&&G.state==='play'&&(SIDE[G.hz.sd]||G.hz.sd==='ceil')?1:0;FN+=(on-FN)*(1-Math.exp(-1.6*dt));} // пилы с боков или шипы сверху — отъезжаем чуть-чуть, чтобы видеть их заранее
 glide('z',z,z<cam.z?.6:1.1,dt);const h1=H2/(2*cam.z),w1=W2/(2*cam.z),ey=F?cl((Math.abs(F.y-cam.y)/h1-.45)/.4,0,1):0,ex1=F?cl((Math.abs(F.x-cam.x)/w1-.64)/.25,0,1):0;glide('x',cx,.42-.2*ex1,dt);glide('y',cy,.42-.24*ey,dt);
 if(F&&!(F.out||bl&&F.inv>.9)){const mx=w1*.86,my=h1*.76,nx=cl(cam.x,F.x-mx,F.x+mx),ny=cl(cam.y,F.y-my,F.y+my);if(nx!==cam.x){cam.x=nx;CV.x+=(F.vx-CV.x)*Math.min(1,dt*14);}if(ny!==cam.y){cam.y=ny;CV.y+=(F.vy-CV.y)*Math.min(1,dt*14);}}
 lim(cam,h1,w1);
 FH_camL=L;};
FH_camMax=()=>{const A=G&&G.A;if(!A||!A.cap)return 1.6;const W2=cv.width/SC,L=Math.min(W2/(A.wide||1710),cv.height/SC/(A.yB-A.yT+185));return camMe()===null?L*1.5:Math.max(L*1.12,W2/(A.wide?1340:1170));};

MECH={away,P:()=>P,M:()=>MM,D,ensure,place,wave,mineAt,RIM,COL,floorAt,hash,NEWK:Object.keys(N6),roundPoly};
})();

;/* ==== fallen ==== */
/* ===== ВСЁ, ЧТО ПАДАЕТ С НЕБА =====
 Игрушки, подарки, сосульки, наковальни, валуны… Предмет — настоящее тело: падает, бьётся о землю, отскакивает, катится, плавает, его можно толкнуть машиной; потом тает.
 Живёт в G.hz.db простыми числами (хозяин шлёт гостю), случайностей в движении нет — поэтому у обоих телефонов одинаково. */
(function(){
const M=MECH,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
/* r — радиус, w — ширина картинки, e — прыгучесть, m — тяжесть (0..1), fl — плавает, pop — что в конце */
const K={xred:{r:25,w:53,o:[.5,.597],e:.58,m:.12,fl:1,c:'#ff6a5a'},xblue:{r:25,w:53,o:[.5,.597],e:.58,m:.12,fl:1,c:'#6ab4ff'},xgold:{r:25,w:53,o:[.5,.597],e:.58,m:.12,fl:1,c:'#ffd23f'},xviol:{r:25,w:53,o:[.5,.597],e:.58,m:.12,fl:1,c:'#c08aff'},
 gred:{r:25,q:1.10,w:60,o:[.5,.55],e:.34,m:.16,fl:1,box:1,c:'#ff6a5a'},ggreen:{r:25,q:1.10,w:60,o:[.5,.55],e:.34,m:.16,fl:1,box:1,c:'#6fd86a'},gblue:{r:25,q:1.10,w:60,o:[.5,.55],e:.34,m:.16,fl:1,box:1,c:'#6ab4ff'},
 icicle:{r:16,w:40,e:.1,m:.2,ice:1,up:1,c:'#dff4ff'},shard:{r:8,w:18,e:.42,m:.03,ice:1,c:'#dff4ff'},
 anvil:{r:30,q:0.63,w:88,e:.16,m:.75,up:1,box:1,c:'#aab2c2'},kettle:{r:30,o:[.5,.64],w:62,e:.24,m:.7,box:1,c:'#aab2c2'},boulder:{r:35,w:74,e:.34,m:.7,c:'#c9b08a'},crate:{r:31,q:1.00,w:66,e:.3,m:.3,fl:1,box:1,c:'#d8a05a'},
 bomb:{r:27,o:[.41,.63],w:66,e:.4,m:.4,boom:1,c:'#ffb03a'},meteor:{r:28,o:[.46,.64],w:80,e:.26,m:.6,fire:1,c:'#ff9a3a'},cane:{r:24,w:44,e:.44,m:.15,fl:1,box:1,c:'#ff8a8a'},iceb:{r:34,q:1.05,w:72,e:0.3,m:.6,box:1,c:'#dff4ff'},tires:{r:31,q:0.96,w:66,e:.42,m:.45,box:1,c:'#8a90a0'},block:{r:31,q:0.64,w:84,e:0.22,m:.85,up:1,box:1,c:'#c8ccd4'},barrel:{r:31,q:1.47,w:58,e:0.36,m:.5,up:1,box:1,c:'#d8803a'},acu:{r:32,q:0.86,w:78,e:0.28,m:.6,box:1,c:'#d8dee8'},drum:{r:32,q:0.98,w:72,e:.4,m:.4,box:1,c:'#ff6a5a'},moonr:{r:34,w:76,e:.3,m:.65,c:'#c8c4e0'},crates:{r:32,q:1.11,w:70,e:0.36,m:.45,fl:1,box:1,c:'#d8b07a'},missile:{r:16,w:40,e:0,m:.5,up:1,c:'#ffb03a'}};
const SETS={moon:['moonr','meteor','moonr'],mesa:['boulder','block'],snow:['iceb','crates'],ny:['xred','gred','crates','xgold','ggreen','xblue','gblue','iceb'],city:['tires','acu','barrel','block'],ball:['xred','xgold','xblue','xviol'],gift:['gred','ggreen','gblue'],ice:['icicle'],rock:['boulder'],junk:['anvil','crate','kettle'],crate:['crate'],meteor:['meteor'],sweet:['drum','kettle','crate','drum']};
const IM={};for(const k in K){if(k==='shard')continue;const i=new Image();i.src='assets/fall/'+k+'.png';IM[k]=i;}IM.shard=IM.icicle;
const ok=i=>i&&i.complete&&i.naturalWidth>0;
/* упавшее остаётся на дороге препятствием до конца раунда; тают только осколки. Больше NMAX не лежит — самый старый рассыпается */
const LIFE=4.2,FADE=.7,NMAX=7,nmax=()=>G.A.key==='circus'?4:NMAX;const tmp=k=>k==='shard'||!G.A||G.A.kind!=='F'; // на картах с водой и пилами оружие-наковальня после удара убирается: там дорогу ничего не загромождает
function add(k,x,y,vx,vy,a,w){const h=G.hz,D=h.db||(h.db=[]);{let n=0,f=-1;for(let i=0;i<D.length;i++)if(!tmp(D[i].k)&&!(D[i].z>0)){n++;if(f<0)f=i;}if(!tmp(k)&&n>=nmax()&&f>=0)D[f].z=.01;if(D.length>=14)D.shift();}h.di=(h.di||0)+1;D.push({k,i:h.di,x,y,vx:vx||0,vy:vy||0,a:a||0,w:w||0,l:0,g:0,c:0});}
const snd=f=>{if(!G.pred&&!G.demo)f();};
function shatter(o){snd(()=>{SFX.ice&&SFX.ice();burst(o.x,o.y,14,'#dff4ff',300,5,.5);});for(let i=0;i<3;i++)add('shard',o.x+(i-1)*9,o.y-8,(i-1)*150+o.vx*.3,-190-i%2*110,i*2,(i-1)*7);}
let PX=0,PY=0;const NOSEG=[];
/* доска качелей, лопасти, спутник, катящийся ком, шар на цепи, пилы и катки: предмет лежит на них, съезжает и отлетает */
function gear(o,q,push){const ms=M.M(),P=M.P();for(let i=0;i<ms.length;i++){const m=ms[i],p=P[i];let R=0,w=0,cx=p.x,cy=p.y;
  if(m.t==='bar'){const dx=o.x-m.x,dy=o.y-m.y,far=m.L+q.r+20;if(dx*dx+dy*dy>far*far)continue;const n=m.n===4?2:1,s=m.seesaw?G.hz.m[i]:null,om=s?s.w/100:p.w,hh=m.h/2;
    for(let z=0;z<n;z++){const a=p.a+z*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),rx=o.x-m.x,ry=o.y-m.y,lx=rx*ca+ry*sa,ly=-rx*sa+ry*ca,kx=cl(lx,-m.L,m.L),ky=cl(ly,-hh,hh),ex=lx-kx,ey=ly-ky,d=Math.hypot(ex,ey);if(d>=q.r)continue;
     let nx=0,ny=ly<0?-1:1,pen=q.r+hh-Math.abs(ly);if(d>1e-3){nx=ex/d;ny=ey/d;pen=q.r-d;}const tx=kx*ca-ky*sa,ty=kx*sa+ky*ca;push(nx*ca-ny*sa,nx*sa+ny*ca,pen,-om*ty,om*tx);
     if(s){const k=q.m*.6*(Math.abs(PY)>60?190:100)/30000;s.w=cl(s.w-(tx*PY-ty*PX)*k,-550,550);}}
    if(!m.hub)continue;R=m.hub;w=p.w;cx=m.x;cy=m.y;}
  else if(m.t==='roll'){R=m.r;w=p.vx/m.r;}else if(m.t==='ball'&&p.e>.3)R=m.r;else if(m.t==='saw'&&p.e>.3){R=m.r;if(m.safe)w=m.dir*4;}else continue;
  const dx=o.x-cx,dy=o.y-cy,d=Math.hypot(dx,dy);if(d>=R+q.r||d<1e-3)continue;const nx=dx/d,ny=dy/d;push(nx,ny,Math.min(9,R+q.r-d),(p.vx||0)-ny*w*R,(p.vy||0)+nx*w*R);}}
function step(dt){const h=G.hz,D=h.db;if(!D||!D.length)return;const g=(G.A.g||1500)*(G.gmul||1),wl=h.wl,lk=G.A.liq.k,t=h.mt;
 for(let i=D.length-1;i>=0;i--){const o=D[i],q=K[o.k];if(!q){D.splice(i,1);continue;}o.l+=dt;if(o.g)o.g+=dt;if(o.c>0)o.c-=dt;if(o.z>0)o.z+=dt;let dead=o.z>.6||(tmp(o.k)&&(o.g>LIFE||o.l>14))||o.y>1500;
  if(G.sdOn&&FH_SD.side(h.sd)&&!dead){const f=FH_SD.sawX(G.sdT);if(o.x-q.r<f||o.x+q.r>1600-f){dead=true;snd(()=>{burst(o.x,o.y,18,q.c,520,7,.6);SFX.hit(.6);});}}
  o.vy+=g*dt;const sp=Math.hypot(o.vx,o.vy);if(sp>1500){o.vx*=1500/sp;o.vy*=1500/sp;}
  const ys=wl+M.wave(o.x,t);if(o.y+q.r>ys){const s=cl((o.y+q.r-ys)/(2*q.r),0,1);if(lk==='water'){if(!o.wt){o.wt=1;if(o.vy>150)snd(()=>SFX.splash(.4));}o.vy-=g*(q.fl?2:.55)*s*dt;o.vx*=1-1.6*s*dt;o.vy*=1-4*s*dt;o.w*=1-2*s*dt;if(!o.g)o.g=.01;}else if(s>.5){snd(()=>{SFX.sizzle&&SFX.sizzle();burst(o.x,ys,10,lk==='lava'?'#ff8a1a':'#a8f03a',280,5,.5);});dead=true;}}
  o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.w*dt;
  /* земля, стены, ленты и платформы */
  let hitN=0;
  /* касание: выталкиваем по нормали, отскок и трение относительно скорости опоры (mvx,mvy) */
  const push=(nx,ny,pen,mvx,mvy)=>{
   o.x+=nx*pen;o.y+=ny*pen;const vx0=o.vx,vy0=o.vy,rx=o.vx-mvx,ry=o.vy-mvy,vn=rx*nx+ry*ny;if(vn<0){const e=vn<-90?q.e:0,tx=-ny,ty=nx;let vt=rx*tx+ry*ty;const slip=vt-o.w*q.r,f=vn<-90?.28:Math.min(1,9*dt);vt-=slip*f*.5;o.w+=slip*f/q.r;if(q.box&&vn>-90){vt*=1-3.2*dt;o.w*=1-5*dt;}else if(vn>-90)vt*=1-.7*dt;
     o.vx=mvx+tx*vt-nx*e*vn;o.vy=mvy+ty*vt-ny*e*vn;if(ny<-.4)hitN=Math.max(hitN,-vn);}
   PX=o.vx-vx0;PY=o.vy-vy0;};
  const hitS=(s,mvx,mvy)=>{if(o.x+q.r<s.minx||o.x-q.r>s.maxx||o.y+q.r<s.miny||o.y-q.r>s.maxy)return;const p=closest(o.x,o.y,s),dx=o.x-p[0],dy=o.y-p[1],d=Math.hypot(dx,dy);let nx,ny,pen;if(!s.solid&&dx*s.nx+dy*s.ny<0){nx=s.nx;ny=s.ny;pen=q.r+d;}else{if(d>=q.r)return;if(d<1e-4){nx=s.nx;ny=s.ny;}else{nx=dx/d;ny=dy/d;}pen=q.r-d;}push(nx,ny,pen,mvx,mvy);};
  /* настоящий кубик: у каждого угла своё касание — ударился углом, закрутился, отскочил, перевалился и лёг на грань */
  const box=q.q;if(box){const hw=q.w*.46,hh=hw*box,I=(hw*hw+hh*hh)/3,cs=Math.cos(o.a),sn=Math.sin(o.a);let touch=0;
   for(let z=0;z<4;z++){const lx=z===0||z===3?-hw:hw,ly=z<2?-hh:hh,rx=lx*cs-ly*sn,ry=lx*sn+ly*cs,X=o.x+rx,Y=o.y+ry;let best=null,bd=40,bp=0; // ближайшая поверхность к углу; если угол за ней — это касание
    const near=(s,k)=>{if(X<s.minx-40||X>s.maxx+40||Y<s.miny-40||Y>s.maxy+40||(s.ny>.35&&o.l<.8))return;const dx=s.bx-s.ax,dy=s.by-s.ay,u=cl(((X-s.ax)*dx+(Y-s.ay)*dy)/(dx*dx+dy*dy||1),0,1),h=Math.hypot(X-s.ax-dx*u,Y-s.ay-dy*u),d=(X-s.ax)*s.nx+(Y-s.ay)*s.ny;if(h<bd-.01||(h<bd+.01&&d<0&&!best)){bd=h;bp=-d;best=d<0?[s,k]:null;}};
    for(const s of segsNear(X-40,X+40))near(s,null);for(const k of G.kin||[])if(k.mech&&!(k.crush&&o.l<1))for(const s of k.segs)near(s,k);
    if(!best)continue;const [s,k]=best,nx=s.nx,ny=s.ny,mvx=k?k.vx||0:0,mvy=k?k.vy||0:0,ux=o.vx-o.w*ry-mvx,uy=o.vy+o.w*rx-mvy,vn=ux*nx+uy*ny;touch++;o.x+=nx*bp*.5;o.y+=ny*bp*.5;
    if(vn<0){const rn=rx*ny-ry*nx,e=vn<-110?q.e:0,jn=-(1+e)*vn/(1+rn*rn/I);o.vx+=nx*jn;o.vy+=ny*jn;o.w+=rn*jn/I;
     const tx=-ny,ty=nx,rt=rx*ty-ry*tx,vt=(o.vx-o.w*ry-mvx)*tx+(o.vy+o.w*rx-mvy)*ty,lim=jn*.55,jt=Math.max(-lim,Math.min(lim,-vt/(1+rt*rt/I)));o.vx+=tx*jt;o.vy+=ty*jt;o.w+=rt*jt/I;if(ny<-.3)hitN=Math.max(hitN,-vn);}}
   if(touch>1){o.w*=1-3*dt;o.vx*=1-1.2*dt;if(Math.abs(o.vx)<9&&Math.abs(o.vy)<14&&Math.abs(o.w)<.12){o.vx*=.9;o.w*=.8;}}
   o.w=Math.max(-14,Math.min(14,o.w));}
  for(const s of box?NOSEG:segsNear(o.x-q.r-4,o.x+q.r+4))if(!(s.ny>.35&&o.l<.8))hitS(s,0,0);
  /* предметы не проходят друг сквозь друга: сталкиваются, разлетаются, ложатся кучкой */
  for(let j=0;j<i;j++){const p=D[j],Q=K[p.k];if(!Q||tmp(p.k)||tmp(o.k))continue;const dx=o.x-p.x,dy=o.y-p.y,R=(q.r+Q.r)*1.02;if(Math.abs(dx)>R||Math.abs(dy)>R)continue;const d2=dx*dx+dy*dy;if(d2>=R*R||d2<1e-3)continue;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,m=.2+q.m,M2=.2+Q.m,k=M2/(m+M2),pn=(R-d)*.35;o.x+=nx*pn*k;o.y+=ny*pn*k;p.x-=nx*pn*(1-k);p.y-=ny*pn*(1-k);
   const vn=(o.vx-p.vx)*nx+(o.vy-p.vy)*ny;if(vn<0){const e=vn<-120?.35:0,j2=-(1+e)*vn;o.vx+=nx*j2*k;o.vy+=ny*j2*k;p.vx-=nx*j2*(1-k);p.vy-=ny*j2*(1-k);const tv=(o.vx-p.vx)*-ny+(o.vy-p.vy)*nx;o.w+=tv*.0015;p.w+=tv*.0015;if(vn<-260)snd(()=>{SFX.hit&&SFX.hit(.35);burst(o.x-nx*q.r,o.y-ny*q.r,5,q.c,240,4,.35);});}}for(const k of box?NOSEG:G.kin||[])if(k.mech&&!(k.crush&&o.l<1))for(const s of k.segs)hitS(s,k.vx||0,k.vy||0);
  if(o.l>.15)gear(o,q,push);
  if(hitN>0){const first=!o.g;if(first)o.g=.01;if(hitN>140){snd(()=>{const v=cl(hitN/1100,.15,1);burst(o.x,o.y+q.r-4,first?12:5,first?q.c:'#d8cdb8',first?300:150,first?5:4,.4);if(first&&q.m>.35){G.shake=Math.max(G.shake,7*v);SFX.hit&&SFX.hit(.5+v*.5);}else if(q.fl&&!q.box)sPlay('hitl',.10+.16*v,1.7);else if(q.fl)sPlay('wood',.10+.14*v,1.25);else SFX.land&&SFX.land(v,o.x);});}
   if(o.k==='icicle'){shatter(o);dead=true;}if(q.fire&&first)snd(()=>{burst(o.x,o.y,22,'#ff8a2b',460,8,.6);SFX.boom();});
   // коробки и наковальни стараются лечь на бок ровно
   if(q.box&&!q.q&&hitN<130){const st=o.up?TAU:Math.PI/2,ta=Math.round(o.a/(q.up?TAU:st))*(q.up?TAU:st);o.w+=(ta-o.a)*60*dt;o.w*=1-6*dt;}}
  if(q.boom&&o.g>1.1){dead=true;if(!G.pred&&typeof FH_boom==='function')FH_boom(o.x,o.y);}
  /* машины */
  if(!dead)for(const car of G.cars){if(Math.abs(car.x-o.x)>190||Math.abs(car.y-o.y)>190)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,dx=o.x-wx,dy=o.y-wy,R=q.r+c.r,d2=dx*dx+dy*dy;if(d2>=R*R)continue;const d=Math.sqrt(d2)||1e-3,nx=dx/d,ny=dy/d,cvx=car.vx-car.w*(wy-car.y),cvy=car.vy+car.w*(wx-car.x),vn=(o.vx-cvx)*nx+(o.vy-cvy)*ny;
    o.x=wx+nx*R;o.y=wy+ny*R;if(vn<0){const hard=vn<-330&&!o.g&&!(o.c>0);if(hard){o.c=.4;if(c.t==='head'){car.mk=1;hit(car);}snd(()=>{damage(car,.05+q.m*.16,wx+nx*c.r,wy+ny*c.r,'dent');SFX.hit(.5+q.m*.5);burst(o.x,o.y,10,q.c,320,5,.45);G.shake=Math.max(G.shake,3+q.m*9);});}
      const mo=o.g?.3+q.m*1.15:.06+q.m*.5,tm=mo+(car.m||1),j=-(1.35)*vn;o.vx+=nx*j*(car.m||1)/tm;o.vy+=ny*j*(car.m||1)/tm;const jc=Math.min(420,j*mo/tm);car.vx-=nx*jc;car.vy-=ny*jc;o.w+=(nx*cvy-ny*cvx)*(q.q?.0065:.004);if(q.ice&&hard&&o.k==='icicle'){shatter(o);dead=true;}}break;}if(dead)break;}
  if(dead){const k=D.indexOf(o);if(k>=0)D.splice(k,1);}}}
const _hs=hzStep;hzStep=function(dt){_hs(dt);if(G.A.cap&&G.hz&&G.hz.m)step(dt);};
function pose(c,k,x,y,a,w,al){const im=IM[k];if(!ok(im))return;const h=w*im.naturalHeight/im.naturalWidth;c.save();if(al<1)c.globalAlpha=al;c.translate(x,y);if(a)c.rotate(a);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const f=K[k].o||[.5,.5];c.drawImage(im,-w*f[0],-h*f[1],w,h);c.restore();}
function draw(c,t){const D=G.hz&&G.hz.db;if(!D)return;for(const o of D){const q=K[o.k];if(!q)continue;const al=tmp(o.k)?cl((LIFE-o.g)/FADE,0,1):o.z>0?cl(1-o.z/.6,0,1):1,gy=groundY(o.x,o.y-10);
  if(gy!=null&&gy<G.hz.wl+6){const ex=q.q?q.w*.46*Math.max(Math.abs(Math.cos(o.a)),Math.abs(Math.sin(o.a))*q.q):q.r*.9,d=Math.max(0,gy-o.y-q.r),z=cl(1-d/560,.1,1),gl=groundY(o.x-14,o.y-10),gr=groundY(o.x+14,o.y-10),ang=gl!=null&&gr!=null&&Math.abs(gr-gl)<26?Math.atan2(gr-gl,28):0; // мягкая тень издалека + плотная у самой земли, лежит по склону
   c.save();c.translate(o.x,gy);c.rotate(ang);c.fillStyle='#04030c';c.globalAlpha=.3*z*al;c.beginPath();c.ellipse(5*z,1,ex*(1.75-.45*z),9*z+1,0,0,7);c.fill();c.globalAlpha=.55*z*z*al;c.beginPath();c.ellipse(2,0,ex*(1.12-.1*z),5*z+1,0,0,7);c.fill();c.restore();}
  if(q.fire&&!o.g){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const s=70-i*9;c.globalAlpha=.7-i*.12;c.drawImage(glowSpr(i<2?'#ffd23f':'#ff7a1a'),o.x-o.vx*.02*i-s/2,o.y-i*21-s/2-8,s,s);}c.restore();}
  if(q.boom&&o.g&&Math.floor(o.g*14)&1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.7;c.drawImage(glowSpr('#ff5030'),o.x-48,o.y-48,96,96);c.restore();}
  pose(c,o.k,o.x,o.y,o.a,q.w,al);}}
FALLEN={K,SETS,add,draw,pose,pick:(skin,n)=>{const S=SETS[skin]||SETS.junk;return S[((n%S.length)+S.length)%S.length];}};
})();

;/* ==== carparts ==== */
/* ===== FALL HEAD — ДЕТАЛИ, КОТОРЫЕ ВИДНО НА МАШИНЕ (27.12.2026) =====
 Железный капот, железный спойлер, зенитка от ракет, зеркальный щит, подвеска и цвет. Покупаются для каждой машины отдельно (цвет — один раз на все).
 Правила (что от чего защищает) работают и на сервере; числа лежат в самой машине (guard, hoodA, spoil, shk, pnt), поэтому друг по сети видит и чувствует то же самое. */
(function(){
const OLD=Object.assign({},UPG);for(const k in UPG)delete UPG[k];
Object.assign(UPG,{
 guard:{name:'Зенитка',ico:'u_guard',vis:1,desc:'Сбивает каждую 3-ю ракету, на уровне 2 — каждую вторую',max:2,price:[5000,7000]},
 hood:{name:'Железный капот',ico:'u_hood',vis:1,desc:'−60% урона от молота и всего, что падает сверху',max:1,price:[4500]},
 spoil:{name:'Железный спойлер',ico:'u_spoil',vis:1,desc:'−40% урона, когда бьют сзади',max:1,price:[4000]},
 mirror:Object.assign({},OLD.mirror,{name:'Зеркальный щит',vis:1,desc:'Отбивает лазер, теслу и обменник: 3 раза за раунд',price:[7000]}),
 susp:{name:'Подвеска',ico:'u_susp',vis:1,desc:'Меньше урона от мин и падений: −20, −35, −50%',max:3,price:[1200,2400,4000]},
 plates:Object.assign({},OLD.plates,{vis:1}),turret:Object.assign({},OLD.turret,{vis:1}),
 motor:Object.assign({},OLD.motor,{desc:'+2% скорости и +3% разгона за уровень'}),tires:OLD.tires,nitro:OLD.nitro,charge:OLD.charge});
['guard','hood','spoil','susp'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['ui_u_'+k]=im;};im.src='assets/ui/u_'+k+'.png';});
['spoil','guard','mirror','susp1','susp2','susp3'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['w_'+k]=im;};im.src='assets/wpn/'+k+'.png';});
/* цвета: h — оттенок, s — сочность, v — яркость; h2 — второй цвет (перелив от носа к корме) */
const PAINT=FH_PAINT={
 red:{name:'Красный',c:'#f0303a',h:357,s:1,price:[400,'c']},orange:{name:'Оранжевый',c:'#ff8a1f',h:27,s:1.05,price:[400,'c']},yellow:{name:'Жёлтый',c:'#ffd52e',h:48,s:1,v:1.08,price:[400,'c']},
 green:{name:'Зелёный',c:'#3fc94a',h:124,s:.9,price:[400,'c']},mint:{name:'Бирюза',c:'#20d3c2',h:174,s:.95,price:[600,'c']},blue:{name:'Синий',c:'#2f6dff',h:220,s:1.05,price:[400,'c']},
 violet:{name:'Фиолетовый',c:'#9148ff',h:266,s:1,price:[600,'c']},pink:{name:'Розовый',c:'#ff5fb4',h:327,s:.85,v:1.08,price:[600,'c']},black:{name:'Чёрный',c:'#30323c',h:230,s:.14,v:.42,price:[900,'c']},
 white:{name:'Белый',c:'#f4f6ff',h:225,s:.06,v:1.3,price:[700,'c']},gold:{name:'Золото',c:'#ffc531',c2:'#a86a10',h:43,s:1.15,v:1.12,h2:32,price:[50,'g']},
 lava:{name:'Лава',c:'#ffcf2a',c2:'#e8202a',h:50,s:1.15,v:1.1,h2:-4,price:[60,'g']},ocean:{name:'Хамелеон',c:'#22e0d0',c2:'#a03cff',h:170,s:1.05,h2:285,price:[80,'g']}};
/* что надето — в саму машину */
{const _e=W2equip;W2equip=function(car,up){const U=(up&&up.ug)||{},n=(v,m)=>Math.max(0,Math.min(m,v|0));_e(car,up);car.guard=n(U.guard,2);car.gdN=0;car.hoodA=U.hood?1:0;car.spoil=U.spoil?1:0;car.shk=n(U.susp,3);car.pnt=up&&PAINT[up.pnt]?up.pnt:0;};}
/* откуда ударили: сзади — спойлер, снизу — подвеска */
const SK=[1,.8,.65,.5];
{const _d=damage;damage=function(car,a,px,py,k){if(car&&!car.dead&&(car.spoil||car.shk)&&k!=='burn'&&car.d&&car.d.wheels){const [x,y]=toDef(car,px,py),W=car.d.wheels;if(car.spoil&&x<Math.min(...W.map(w=>w[0]))+4)a*=.6;if(car.shk&&y>W[0][1]-8)a*=SK[car.shk];}return _d(car,a,px,py,k);};}
/* боты посильнее тоже приезжают с железом и крашеные */
{const _b=botLoadout;botLoadout=function(diff){const l=_b(diff),u=l.up,p=[0,.18,.4][diff]||0,R=()=>Math.random();u.wl=[1,2,4][diff]||1;const G0=u.ug=Object.assign({},u.ug);for(const [k,m] of [['guard',2],['hood',1],['spoil',1],['mirror',1],['susp',3]])if(R()<p)G0[k]=1+Math.floor(R()*m);if(R()<.45)u.pnt=pickR(Object.keys(PAINT));return l;};}
if(window.FH_SRV)return;
/* ---------- капот: броня повторяет контур носа, поэтому сидит на любой машине ---------- */
function hoodPath(P){if(P.hoodP)return P.hoodP;const d=P.d,hx=d.head[0],x1=P.xr-2,x0=Math.max(hx+17,x1-82),L=[];
 for(let x=x0;x<=x1;x+=2){let t=P.T(x);if(isNaN(t))t=P.T(x,true);if(!isNaN(t)){const e=P.edge(x,t,4);L.push([x,isNaN(e)?t:e]);}}
 if(L.length<5)return P.real?P.hoodP=[]:[];
 // уступы (мотор, шея дракона, стойка) — броня лежит на самом длинном ровном куске
 {const G=[[]];L.forEach((q,i)=>{if(i&&(Math.abs(q[1]-L[i-1][1])>5||q[0]-L[i-1][0]>6))G.push([]);G[G.length-1].push(q);});const b=G.sort((a,b)=>b.length-a.length)[0];if(b.length>=13)L.splice(0,L.length,...b);}
 // рога, фары и прочие выступы сглаживаем: берём середину из соседних
 const S=L.map((q,i)=>{const w=L.slice(Math.max(0,i-4),i+5).map(z=>z[1]).sort((a,b)=>a-b);return [q[0],w[w.length>>1]];}),O=S.map((q,i)=>{const w=S.slice(Math.max(0,i-3),i+4);return [q[0],w.reduce((a,z)=>a+z[1],0)/w.length];});
 if(P.real)P.hoodP=O;return O;}
function hood(c,car){const P=FHW.prof(car.type),L=hoodPath(P);if(L.length<5)return;const b=FHW.bodyMap(car,0,0,true),n=L.length,T=13;c.save();c.translate(b[0],b[1]);c.rotate(b[2]);
 let a=1e9,z=-1e9;for(const q of L){a=Math.min(a,q[1]);z=Math.max(z,q[1]);}const g=c.createLinearGradient(0,a-2,0,z+T);g.addColorStop(0,'#dfe5ef');g.addColorStop(.45,'#8d95a6');g.addColorStop(1,'#4b515f');
 c.beginPath();c.moveTo(L[0][0]-2,L[0][1]+T-3);c.lineTo(L[0][0],L[0][1]-3);for(const q of L)c.lineTo(q[0],q[1]-3);c.lineTo(L[n-1][0]+3,L[n-1][1]+2);c.lineTo(L[n-1][0]+1,L[n-1][1]+T+3);for(let i=n-1;i>=0;i--)c.lineTo(L[i][0],L[i][1]+T);c.closePath();c.fillStyle=g;c.fill();c.lineJoin='round';c.lineWidth=2.8;c.strokeStyle=INK;c.stroke();
 c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]-.4):c.moveTo(q[0]+1,q[1]-.4));c.lineWidth=1.5;c.strokeStyle='rgba(255,255,255,.75)';c.stroke();
 const m=n>>1;line(c,[[L[m][0],L[m][1]-2],[L[m][0]-2,L[m][1]+T-1]],'rgba(20,22,32,.65)',1.6);
 for(let i=2;i<n-1;i+=Math.max(4,Math.round(n/6)))circ(c,L[i][0],L[i][1]+T*.5,1.9,'#e8ecf4',1.1);c.restore();}
/* ---------- подвеска: пружина от ступицы к кузову на каждом колесе ---------- */
function shocks(c,car){const im=IMG['w_susp'+car.shk];if(!im)return;const W=car.d.wheels;W.forEach((w,i)=>{if(car.lostW&&car.lostW[i])return;const r=w[2]||car.d.wheelR,s=car.su?car.su[i]||0:0,y1=w[1]+4,y0=w[1]-r*1.28-5+s,h=y1-y0,k=Math.min(1.1,r/19),bw=43*.27*k;c.imageSmoothingEnabled=true;c.drawImage(im,w[0]-bw/2,y0,im.width/43*bw,h);});}
PARTS={mid(c,car){if(car.shk)shocks(c,car);if(car.hoodA)hood(c,car);},hoodPath};
/* ---------- цвет: меняем только краску кузова, хром, стёкла и огни остаются как были ---------- */
const PC=new Map();(FH_drops=FH_drops||[]).push(()=>{PC.forEach(o=>{o.width=0;});PC.clear();}); // телефон стёр холсты — красим заново
function rgb(h,s,v){h=((h%360)+360)%360/60;const f=h%1,i=h|0,p=v*(1-s),q=v*(1-s*f),t=v*(1-s*(1-f));return i===0?[v,t,p]:i===1?[q,v,p]:i===2?[p,v,t]:i===3?[p,q,v]:i===4?[t,p,v]:[v,p,q];}
FH_paint=function(car,im){const D=PAINT[car.pnt];if(!D||!im||!(im.naturalWidth||im.width))return im;const key=car.type+'|'+car.pnt,h0=PC.get(key);if(h0){PC.delete(key);PC.set(key,h0);return h0;}
 const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;let o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);let I;try{I=x.getImageData(0,0,W,H);}catch(e){return im;}
 const d=I.data,N=W*H,B=new Float32Array(36);let op=0,cc=0;const hs=(r,g,b)=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),c=M-m;let h=0;if(c){h=M===r?(g-b)/c%6:M===g?(b-r)/c+2:(r-g)/c+4;h*=60;if(h<0)h+=360;}return [h,M?c/M:0,M/255];};
 for(let i=0;i<N;i+=3){const k=i*4;if(d[k+3]<128)continue;op++;const [h,s,v]=hs(d[k],d[k+1],d[k+2]);if(s>.3&&v>.25){cc++;B[h/10|0]+=s*v;}}
 let bi=0,bv=-1;for(let i=0;i<36;i++){const v=B[i]+.7*(B[(i+1)%36]+B[(i+35)%36]);if(v>bv){bv=v;bi=i;}}const hue=bi*10+5,grey=cc<op*.3;
 for(let i=0;i<N;i++){const k=i*4;if(d[k+3]<20)continue;const [h,s,v]=hs(d[k],d[k+1],d[k+2]);let q=0,S=s,V=v;
  if(grey){if(s<.3&&v>.3){q=Math.min(1,(v-.3)*6)*Math.min(1,(.3-s)*10);S=.82-.35*Math.max(0,v-.75);V=v*.96;}}
  else{let e=Math.abs(h-hue);if(e>180)e=360-e;if(e<42&&s>.18&&v>.1)q=Math.min(1,(42-e)/12)*Math.min(1,(s-.18)*8);}
  if(q<=0)continue;const u=(i%W)/W,T=D.h2==null?D.h:D.h2+(D.h-D.h2)*Math.max(0,Math.min(1,u*1.3-.15+((i/W|0)/H-.5)*.3)),n=rgb(T,Math.min(1,S*D.s),Math.min(1,D.v>1.2?.1+1.12*v:V*(D.v||1)));
  for(let j=0;j<3;j++)d[k+j]=d[k+j]*(1-q)+n[j]*255*q;}
 x.putImageData(I,0,0);{const o2=document.createElement('canvas');o2.width=W;o2.height=H;o2.getContext('2d').drawImage(o,0,0);o.width=0;o=o2;}while(PC.size>=12){const f=PC.keys().next().value;PC.get(f).width=0;PC.delete(f);}PC.set(key,o);return o;};
})();

;/* ==== newguns ==== */
/* ===== FALL HEAD — НОВОЕ ОРУЖИЕ (27.12.2026): тапок, рояль, курица, обменник =====
 Здесь только правила боя — файл работает и на сервере. Снаряды живут в общем списке G.w2, поэтому другу по сети они приходят сами вместе со снимком боя. */
(function(){
const say=(c,s,col,l)=>w2say(c,s,col,l),near=(c,x,y,r)=>c&&!c.dead&&!(c.out>0)?w2hit(c,x,y,r):null;
/* машина переехала рывком: гость должен один раз взять её место у хозяина (ev — тот же счётчик, что у взрывов) */
function moved(c){if(G.net&&G.net.role==='host'&&!G.pred&&c.idx===1){c.evT=G.time;c.ev=(c.ev|0)+1;}}
/* высота, на которую можно подняться над точкой x, не упираясь в полку или потолок */
function roof(x,y,up){for(let h=40;h<=up;h+=20){const g=groundY(x,y-h-10);if(g!=null&&g<y-30)return y-h+34;}return Math.max(y-up,(G.A.cap?(G.A.yT||0)+50:-3000));}
W2new=function(car,foe,g,E,mx,my,fx,fy,mu){
 if(g==='tapok'){E.push({k:'tap',x:mx,y:my,vx:fx*300,vy:-520,o:car.idx,t:0,st:0,a:0,d:car.f,mu});SFX.whoosh&&SFX.whoosh();SFX.boing();}
 else if(g==='piano'){E.push({k:'pia',x:foe.x,y:roof(foe.x,foe.y,430),vy:0,o:car.idx,warn:.95,a:0,mu});SFX.beepX&&SFX.beepX();}
 else if(g==='chick'){E.push({k:'chk',x:mx,y:my,vx:fx*560+car.vx*.3,vy:fy*560-60,o:car.idx,life:5.5,hp:0,g:0,mu});car.vx-=fx*60;burst(mx,my,10,'#ffffff',240,5,.5,200);SFX.cannon();SFX.cluck();}
 else if(g==='swap'){E.push({k:'swp',x:mx,y:my,vx:fx*1050+car.vx*.3,vy:fy*1050+car.vy*.2,o:car.idx,life:.85,mu});SFX.zap();}
 else return false;
 return true;};
/* шаг снаряда: true — исчез */
W2ent=function(e,own,foe,dt,grav){
 if(e.k==='tap'){e.t+=dt;if(e.t>4)return true;
  if(e.st===0){ // летит к врагу и поднимается над ним
   e.a+=e.d*14*dt;if(!foe||foe.dead){e.vy+=grav*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;return e.t>1.6;}
   const X=foe.x,Y=roof(foe.x,foe.y,170),dx=X-e.x,dy=Y-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(1,dt*(4+e.t*5));e.vx+=(dx/d*Math.min(1150,d*7)-e.vx)*m;e.vy+=(dy/d*Math.min(1150,d*7)-e.vy)*m;e.x+=e.vx*dt;e.y+=e.vy*dt;
   if(d<46||e.t>1.7){e.st=1;e.w=.26;e.d=foe.x>=own.x?1:-1;SFX.whoosh&&SFX.whoosh();}return false;}
  if(e.st===1){e.w-=dt;e.a=-e.d*.95;if(foe&&!foe.dead)e.x+=(foe.x-e.x)*Math.min(1,dt*9);e.y-=60*dt;if(e.w<=0){e.st=2;e.vx=foe?cl(foe.vx*.35,-260,260):0;e.vy=900;}return false;}
  e.a+=(e.d*.12-e.a)*Math.min(1,dt*16);e.vy+=2600*dt;e.x+=e.vx*dt;e.y+=e.vy*dt; // шлепок
  const q=near(foe,e.x,e.y,20)||near(foe,e.x-26,e.y,14)||near(foe,e.x+26,e.y,14);
  if(q){damage(foe,.3*(e.mu||1)*W2top(foe),e.x,e.y+12,'dent');if(q.c.t==='head')W2hh(foe);foe.vy=Math.min(foe.vy,0)-520*foe.invM;foe.vx+=e.d*520*foe.invM;foe.w+=e.d*6.5;say(foe,'ШЛЁП!','#ff9fd0',1);burst(e.x,e.y,20,'#ff9fd0',420,6,.45);burst(e.x,e.y,10,'#ffffff',300,5,.35);G.shake=Math.max(G.shake,14);G.hitStop=Math.max(G.hitStop||0,.05);SFX.slap();return true;}
  const gy=groundY(e.x,e.y-34);if(gy!=null&&e.y>gy-12){burst(e.x,gy-4,14,'#ffd0e8',280,5,.4);G.shake=Math.max(G.shake,6);SFX.slap();return true;}
  return e.y>1500;}
 if(e.k==='pia'){
  if(e.warn>0){e.warn-=dt;if(foe&&!foe.dead){if(e.warn>.22)e.x+=cl(foe.x-e.x,-560*dt,560*dt);const Y=roof(e.x,foe.y,235);if(e.warn>.3)e.y+=(Y-e.y)*Math.min(1,dt*4);}e.a=Math.sin(e.warn*9)*.1;return false;}
  e.vy+=2300*dt;e.y+=e.vy*dt;e.a*=1-3*dt;const q=near(foe,e.x-30,e.y+14,30)||near(foe,e.x+30,e.y+14,30);
  if(q){damage(foe,.5*(e.mu||1)*W2top(foe),e.x,foe.y-20,'dent');if(q.c.t==='head')W2hh(foe);foe.vy+=620*foe.invM;foe.vx+=(foe.x>e.x?1:-1)*320*foe.invM;foe.w+=(foe.x>e.x?1:-1)*3;foe.stunT=Math.max(foe.stunT||0,.7);say(foe,'ТРЯМ-БЛЯМ!','#ffe28a',1.2);keysFly(e.x,e.y);G.shake=Math.max(G.shake,18);G.hitStop=Math.max(G.hitStop||0,.06);SFX.piano();return true;}
  const gy=groundY(e.x,e.y-60);if(gy!=null&&e.y>gy-36){keysFly(e.x,gy-20);G.shake=Math.max(G.shake,12);SFX.piano();return true;}
  return e.y>1600;}
 if(e.k==='chk'){e.life-=dt;if(e.hp>0)e.hp-=dt;const gy=groundY(e.x,e.y-34),on=gy!=null&&e.y>gy-20;
  if(on&&e.vy>=0){e.y=gy-18;e.vy=0;const s=foe&&!foe.dead?Math.sign(foe.x-e.x)||1:Math.sign(e.vx)||1;e.vx+=(s*470-e.vx)*Math.min(1,dt*7);if(e.g===0&&!G.pred)SFX.cluck();e.g=1;
   const g2=groundY(e.x+s*46,e.y-130),d=foe?Math.hypot(foe.x-e.x,foe.y-e.y):999; // ступенька впереди или враг выше — прыгает
   if(!(e.hp>0)&&(g2==null||g2<e.y-24||foe&&foe.y<e.y-70&&Math.abs(foe.x-e.x)<190||d<150)){e.vy=d<150?-260:-700;e.hp=.7;if(Math.random()<.5)SFX.cluck();}}
  else e.vy+=grav*.8*dt;
  e.x+=e.vx*dt;e.y+=e.vy*dt;const W=G.A.w||1600;if(e.x<60||e.x>W-60){e.x=cl(e.x,60,W-60);e.vx*=-1;}
  const q=near(foe,e.x,e.y,17);
  if(q||e.life<=0){if(q){damage(foe,.41*(e.mu||1),e.x,e.y,'dent');if(q.c.t==='head')W2hh(foe);const s=Math.sign(foe.x-e.x)||1;foe.vx+=s*430*foe.invM;foe.vy-=600*foe.invM;foe.w+=s*3;say(foe,'КУД-КУДАХ!','#ffffff',1.1);}else w2boom(e.x,e.y,e.o,130,1.4,.2,e.mu);
   burst(e.x,e.y,34,'#ffffff',420,7,1.1,120);burst(e.x,e.y,14,'#ff8a2b',420,7,.5);G.shake=Math.max(G.shake,12);SFX.boom();SFX.cluck();return true;}
  return e.y>1500;}
 if(e.k==='swp'){e.life-=dt;if(foe&&!foe.dead){const dx=foe.x-e.x,dy=foe.y-12-e.y,d=Math.hypot(dx,dy)||1,v=Math.hypot(e.vx,e.vy)||1;if(d<330&&dx*e.vx+dy*e.vy>0){const m=Math.min(1,dt*7);e.vx+=(dx/d*v-e.vx)*m;e.vy+=(dy/d*v-e.vy)*m;}} // рядом с врагом чуть доворачивает
  e.x+=e.vx*dt;e.y+=e.vy*dt;const q=near(foe,e.x,e.y,20),gy=groundY(e.x,e.y-24);
  if(q){if(w2absorb(foe))return true;if(G.pred||own.dead||own.sink||foe.sink)return true; // места меняет только хозяин боя
   const x=own.x,y=own.y,vx=own.vx,vy=own.vy;burst(x,y,24,'#7ff0ff',420,6,.5);burst(foe.x,foe.y,24,'#c78aff',420,6,.5);own.x=foe.x;own.y=foe.y-10;own.vx=foe.vx*.4;own.vy=Math.min(0,foe.vy*.4)-120;foe.x=x;foe.y=y-10;foe.vx=vx*.4;foe.vy=Math.min(0,vy*.4)-120;
   for(const c of [own,foe]){c.px=c.x;c.py=c.y;c.airT=.1;}own.inv=Math.max(own.inv||0,.5);damage(foe,.24*(e.mu||1),foe.x,foe.y,'burn');foe.w+=(own.f||1)*4;foe.stunT=Math.max(foe.stunT||0,.35);moved(own);moved(foe);
   say(foe,'ОБМЕН!','#8ff0ff',1.1);G.shake=Math.max(G.shake,10);SFX.swap();return true;}
  if(gy!=null&&e.y>gy-6){burst(e.x,gy-6,10,'#7ff0ff',260,4,.3);return true;}
  return e.life<=0;}
 return true;};
/* щит тоже кусается: коснулся врага под куполом — разряд */
{const _st=step;step=function(dt){_st(dt);if(!G||G.state!=='play'||G.pred)return;for(const c of G.cars){if(!(c.pShield>0)||c.gadget!=='shieldgen'||c.dead||c.szT>G.time)continue;const f=G.cars[1-c.idx];if(!f||f.dead||f.inv>0)continue;const dx=f.x-c.x,dy=f.y-c.y,d=Math.hypot(dx,dy)||1;if(d>150)continue;c.szT=G.time+.7;damage(f,.24*W2mul(c),f.x-dx/d*40,f.y-dy/d*20,'dent');f.vx+=dx/d*420*f.invM;f.vy-=260*f.invM;burst(f.x-dx/d*50,f.y-dy/d*30,16,'#8fe6ff',420,5,.4);G.shake=Math.max(G.shake,6);SFX.zap&&SFX.zap();}};}
function cl(v,a,b){return v<a?a:v>b?b:v;}
function keysFly(x,y){for(let i=0;i<4;i++)burst(x-45+i*30,y,7,i%2?'#ffffff':'#16161e',430,8,.9);burst(x,y,14,'#c98a3a',380,7,.7);}
/* рисунок */
const IM={};['tapok','piano','chick0','chick1'].forEach(k=>{const i=new Image();i.src='assets/shot/'+k+'.png';IM[k]=i;});
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function pic(c,k,x,y,a,w,fx){const im=IM[k];if(!ok(im)){circ(c,x,y,w*.3,'#ffb0d8',3);return;}const h=w*im.naturalHeight/im.naturalWidth;c.save();c.translate(x,y);c.rotate(a);if(fx<0)c.scale(-1,1);c.imageSmoothingEnabled=true;c.drawImage(im,-w/2,-h/2,w,h);c.restore();}
function draw(c,e,t){
 if(e.k==='tap'){const big=e.st===0?.8+Math.min(.35,e.t*.4):1.15;if(e.st===2){c.globalAlpha=.3;pic(c,'tapok',e.x-(e.vx||0)*.03,e.y-e.vy*.03,e.a,104*big,e.d);c.globalAlpha=1;}pic(c,'tapok',e.x,e.y,e.a,104*big,e.d);return true;}
 if(e.k==='pia'){const gy=groundY(e.x,e.y+40);if(gy!=null){const k=Math.max(.25,1-(gy-e.y)/760);softShadow(c,e.x,gy-2,78*k+14,11*k+3,.55*k+.12);} // только тень под роялем — по ней и видно, куда упадёт
  if(e.warn>0){c.strokeStyle='#14141f';c.lineWidth=4;c.beginPath();c.moveTo(e.x,e.y-50);c.lineTo(e.x+Math.sin(e.warn*9)*8,e.y-900);c.stroke();c.strokeStyle='#d8a45a';c.lineWidth=2;c.stroke();}
  pic(c,'piano',e.x,e.y,e.a||0,128,1);return true;}
 if(e.k==='chk'){const f=e.g?Math.floor(t*12)%2:1;pic(c,'chick'+f,e.x,e.y-6+(f?-2:0),e.g?0:Math.atan2(e.vy,Math.abs(e.vx))*.4*(e.vx<0?-1:1),56,e.vx<0?-1:1);if(e.life<1.2&&Math.floor(t*12)%2){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6;c.drawImage(glowSpr('#ff7040'),e.x-26,e.y-32,52,52);c.restore();}return true;}
 if(e.k==='swp'){c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#5ad8ff'),e.x-34,e.y-34,68,68);c.restore();for(let i=0;i<2;i++){c.beginPath();c.ellipse(e.x,e.y,19-i*6,11,t*(i?-9:9),0,7);c.lineWidth=6-i;c.strokeStyle='#241a48';c.stroke();c.lineWidth=3;c.strokeStyle=i?'#c78aff':'#8ff6ff';c.stroke();}circ(c,e.x,e.y,5,'#ffffff',0);return true;}
 return false;}
if(window.SHOTS){const _w=SHOTS.w2;SHOTS.w2=function(c,e,t){return draw(c,e,t)||_w(c,e,t);};}
/* луч противоракетной установки */
{const _w=W2world;W2world=function(c,t){if(_w)_w(c,t);if(!G||!G.cars||!FHW)return;for(const car of G.cars)if(car.guard&&car.gdF>0&&!car.dead){const [x,y]=FHW.muz(car,'#guard');c.save();c.globalAlpha=Math.min(1,car.gdF*4);c.lineCap='round';c.strokeStyle='#14141f';c.lineWidth=7;c.setLineDash([16,9]);c.lineDashOffset=-t*400;c.beginPath();c.moveTo(x,y);c.lineTo(car.gdX,car.gdY);c.stroke();c.strokeStyle='#fff2a8';c.lineWidth=4;c.stroke();c.restore();circ(c,x,y,9,'#fff2a8',0);}};}
})();

/* бой на сервере: оба игрока присылают нажатия, сервер считает физику и рассылает одно и то же состояние обоим */
NET.on=true;NET.role='host';NET.mode='rtc';rlOn=()=>true;let seq=0;NET.srvIn=[null,null];
const nm=(s,d)=>String(s||d).slice(0,24).toUpperCase();
return {ARENAS,CARS,ARENA_KEYS,GK:Object.keys(GADGETS),get G(){return G;},
 start(o){const P=o.p||[];if(o.sv){SAVE.turPos=o.sv.turPos||{};if(o.sv.turLvl)SAVE.turLvl=o.sv.turLvl;}
  NET.m=o.m;NET.snapN=0;NET.rin=null;NET.sfx=[];IQS.forEach(q=>{q.q=[];q.base=q.dl=null;q.rin=null;});NET.srvIn=[null,null];paused=false;
  SEL.gm=o.gm||'classic';SEL.arena=ARENAS[o.ar]||o.ar==='random'?o.ar:'stadium';SEL.cars=[0,1].map(i=>P[i]&&CARS[P[i].type]?P[i].type:CAR_ORDER[0]);
  netPre=g=>{g.net={role:'host',srv:1};g.tut=false;g.names=[nm(P[0]&&P[0].name,'ИГРОК'),nm(P[1]&&P[1].name,'ДРУГ')];if(g.names[0]===g.names[1])g.names=g.names.map((n,i)=>n+' '+(i+1));[0,1].forEach(i=>{if(P[i]&&P[i].lo){g.loadout[i]=JSON.parse(JSON.stringify(P[i].lo));g.loadout[i].mt=FHW.unpack(P[i].mt);}});};
  startGame('pvp');if(o.sc){G.score=o.sc.slice(0,2).map(Number);if(o.mt>0)G.mtime=o.mt;}
  return {arena:Object.keys(ARENAS).find(k=>ARENAS[k]===G.A),names:G.names};},
 input(i,m){inPush(m,i);},
 tick(dt){for(let i=0;i<2;i++)NET.srvIn[i]=netRin(i);if(G.state!=='end')update(dt);G.parts.length=Math.min(G.parts.length,60);},
 snap(sim,z){NET.snapN++;const g=JSON.stringify(G,snapRep),x=JSON.stringify(NET.sfx.slice(-24)),n=performance.now();NET.sfx=[];
  return '{"t":"s","m":'+NET.m+',"T":'+Math.round(n)+',"c":['+IQS.map(q=>q.dl===null?'null':Math.round(n-q.dl)).join(',')+'],"q":'+(++seq)+',"sim":'+Math.round(sim*1000)+',"z":'+z+',"x":'+x+',"g":'+g+'}';}};

}
