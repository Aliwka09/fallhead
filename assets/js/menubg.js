/* ===== фон главного меню =====
 Раньше за меню шёл настоящий бой: физика, взрывы, погода — на телефоне кадры проседали.
 Теперь карта рисуется ОДИН раз в картинку, а поверх спокойно катаются две машины. Это в разы легче. */
(function(){
let M=null,last=0;const free=()=>{if(M&&M.o)M.o.width=M.o.height=0;M=null;};window.FH_menuDrop=free;(window.FH_drops=window.FH_drops||[]).push(free);
const bgKey=()=>G.A&&G.A.bg,ready=()=>{const k=bgKey();return !k||!!bgImg(k);};
function build(){ // статичная сцена: камера стоит на месте
 const WW=G.A.w||1600,vw=cv.width/SC,vh=cv.height/SC,z=clamp(Math.max(vw/(WW*0.74),vh/900),0.62,1.6);
 const gy=groundY(WW/2,300)||760;cam.z=z;cam.x=WW/2;const yg=Math.max(...[-300,-150,0,150,300].map(d=>groundY(WW/2+d,300)||gy));
 cam.y=yg-(cv.height*0.74/SC-H/2-OY/SC)/z; // земля — на уровне верха нижних кнопок
 const o=M&&M.o||document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d',{alpha:false});c.imageSmoothingEnabled=false;
 c.fillStyle='#07050f';c.fillRect(0,0,o.width,o.height);const T=[SC*z,0,0,SC*z,OX+SC*(W/2-cam.x*z),OY+SC*(H/2-cam.y*z)];c.setTransform(...T);
 let okd=ready();try{drawBackground(c,1);drawArena(c);}catch(e){console.warn('меню-фон',e);}
 if(okd){try{if(ARC.cv){ARC.cv.width=ARC.cv.height=0;ARC.cv=null;ARC.arena=null;}bgFree();for(const k in BGP){BGP[k].cv.width=0;delete BGP[k];}for(const k in FADES){FADES[k].width=0;delete FADES[k];}}catch(e){}} // карта уже в одной картинке — заготовки (50 МБ) отпускаем
 M={G,w:cv.width,h:cv.height,sc:SC,o,T,ok:okd,at:performance.now(),x0:cam.x-vw/2/z,x1:cam.x+vw/2/z,cars:M&&M.G===G?M.cars:null};
 if(!M.cars){const a=M.x0,b=M.x1;M.cars=G.cars.map((car,i)=>({car,dir:i?-1:1,v:0,vm:i?215:255,x:i?b-(b-a)*0.16:a+(b-a)*0.16,wait:i*0.6,y:null,a:0,ph:i*2}));}
}
/* высота и наклон машины по колёсам; земля сглажена, поэтому без тряски */
function sit(q,dt){const car=q.car,ws=car.circles.filter(c=>c.t==='wheel');let L=ws[0],R=ws[0];ws.forEach(w=>{if(w.lx<L.lx)L=w;if(w.lx>R.lx)R=w;});
 const top=(q.y==null?300:q.y-70),gL=groundY(q.x+L.lx,top),gR=groundY(q.x+R.lx,top);if(gL==null||gR==null)return;
 const yl=gL-L.r-L.ly,yr=gR-R.r-R.ly,y=(yl+yr)/2,a=Math.atan2(yr-yl+0,Math.max(20,R.lx-L.lx)),k=q.y==null?1:1-Math.exp(-14*dt);q.y=q.y==null?y:q.y+(y-q.y)*k;q.a+=(a-q.a)*k;}
function face(q){const c=q.car,f=q.dir;if(c.f===f)return;const n=makeCar(c.type,f,q.x,q.y||690,c.idx);equipCar(n,G.loadout[c.idx].g,G.loadout[c.idx].up);n.wheelRot=c.wheelRot;q.car=n;G.cars[c.idx]=n;}
window.FH_menuFrame=function(now){
 const dt=Math.min(0.05,(now-last)/1000||0.016);last=now;
 if(!M||M.G!==G||M.w!==cv.width||M.h!==cv.height||M.sc!==SC||(!M.ok&&ready()&&now-M.at>250))build();
 const c=lctx;c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.drawImage(M.o,0,0);c.setTransform(...M.T);const t=now/1000;
 for(const q of M.cars){const out=q.dir>0?q.x>M.x1+150:q.x<M.x0-150;
  if(out){q.v=0;q.wait=1.2+Math.random()*2.2;q.dir*=-1;q.x=q.dir>0?M.x0-140:M.x1+140;q.y=null;face(q);sit(q,dt);} // уехала за край — вернётся с той же стороны
  else if(q.wait>0)q.wait-=dt;else{q.v+=(q.vm-q.v)*(1-Math.exp(-1.4*dt));q.x+=q.dir*q.v*dt;}
  sit(q,dt);const car=q.car;car.x=q.x;car.y=q.y+(q.v>20?Math.sin(t*9+q.ph)*0.8:0);car.a=q.a;car.grounded=2;car.wheelRot+=q.v*dt/(car.d.wheelR||24);
  if(q.x<M.x0-170||q.x>M.x1+170||q.y==null)continue;
  try{drawShadow(c,car);drawCar(c,car,t);}catch(e){drawErr('меню',e,c);c.setTransform(...M.T);}}
 c.setTransform(1,0,0,1,0,0);
};
})();
