/* FALL HEAD — эффекты из ChatGPT-спрайтов: огонь, дым, искры, обломки, вмятины; лава поглощает предметы; потолок высоты */
(function(){
const F={};['fire0','fire1','fire2','fire3','fire4','fire5','smoke0','smoke1','smoke2','smoke3','spark0','spark1','nut','bolt','gear','spring','plate_r','plate_b','lamp','pipe','dent','hole','scratch','bubble']
 .forEach(k=>{const i=new Image();i.src='assets/fx2/'+k+'.png';F[k]=i;});
const ok=i=>i&&i.complete&&i.naturalWidth;
const PARTS=['nut','bolt','gear','spring','plate_r','plate_b','lamp','pipe'];
const fireFrame=t=>F['fire'+(Math.floor(t*14)%6)];
function drawFire(c,x,y,h,t,ph){const im=F['fire'+(Math.floor(t*14+ph*6)%6)];if(!ok(im))return;const w=h*im.naturalWidth/im.naturalHeight;c.drawImage(im,x-w/2,y-h,w,h);}
function L(){return G.fx3||(G.fx3={deb:[],smk:[],spk:[]});}
const CEIL_Y=-430;

/* ---------- жидкости: где поверхность лавы/воды ---------- */
function liquidAt(x,y){if(!G||!G.A)return null;const sh=G.A.shape;
 if(G.lavaY<1000&&y>G.lavaY)return {y:G.lavaY,k:G.A.liquid==='swamp'?'swamp':'lava'};
 if(sh==='volcano'&&x>642&&x<958&&y>872-4)return {y:872,k:'lava'};
 if(sh==='ice'&&x>668&&x<932&&y>GY_ICE+62-4)return {y:GY_ICE+62,k:'water'};
 return null;}
window.FH_liquidAt=liquidAt;
window.FH_decal=function(x,d){const im=F[d.ty];if(!ok(im))return;const w=d.w,h=w*im.naturalHeight/im.naturalWidth;x.save();x.translate(d.u,d.v);x.rotate(d.ty==='scratch'?d.r*0.12-0.2:d.r);x.globalAlpha=0.92;x.drawImage(im,-w/2,-h/2,w,h);x.restore();};
function sizzle(x,y,k,n){if(k==='lava'){burst(x,y,n,'#ff8a1a',300,6,0.5,500);burst(x,y,Math.ceil(n/2),'#ffd23f',220,5,0.4,500);L().smk.push({x,y:y-10,vx:0,vy:-60,s:0.35,life:1.4,max:1.4,im:'smoke'+(Math.random()*4|0)});try{SFX.sizzle&&SFX.sizzle();}catch(e){}}
 else{burst(x,y,n,'#bfeaff',260,5,0.5,600);try{SFX.splash&&SFX.splash();}catch(e){}}}

/* ---------- урон: вмятины, дырки, царапины, обломки, искры ---------- */
const _dm=damage;damage=function(car,amt,px,py,kind){const before=car.dmg;_dm(car,amt,px,py,kind);if(!G||G.demo||car.dead||!car.d.sprite||before===car.dmg)return;
 const [dx,dy]=toDef(car,px,py);car.decals=car.decals||[];const sp=car.d.spr,K=(sp.w||256)/256,u=clamp(dx/sp.sc+sp.ox,10*K,(sp.w||256)-10*K)/K,v=clamp(dy/sp.sc+sp.oy,8*K,(sp.h||128)-8*K)/K;
 let ty=null;if(kind==='cut')ty=Math.random()<0.4?'scratch':null;else if(kind==='dent')ty=amt>=0.2?'dent':(Math.random()<0.5?'hole':null);
 if(ty){car.decals.push({ty,u,v,r:Math.random()*6.28,w:ty==='dent'?34+Math.min(20,amt*30):ty==='hole'?15:42});if(car.decals.length>16)car.decals.shift();car.dVer++;}
 const S=L();
 if(kind==='cut'){for(let i=0;i<3;i++)S.spk.push({x:px,y:py,vx:rnd(-380,380),vy:rnd(-420,-80),life:0.28,max:0.28,s:rnd(0.18,0.32),im:'spark'+(Math.random()<0.5?0:1)});}
 if(kind==='dent'){S.spk.push({x:px,y:py,vx:0,vy:0,life:0.16,max:0.16,s:amt>=0.2?0.55:0.25,im:'spark1'});}
 // кусочки машины отлетают (чем сильнее удар — тем чаще)
 const pc=kind==='cut'?0.12:amt>=0.2?0.9:0.22;if(Math.random()<pc){const n=amt>=0.2?2:1;for(let i=0;i<n;i++)S.deb.push({x:px,y:py,vx:car.vx*0.4+rnd(-260,260),vy:car.vy*0.4-rnd(240,520),a:rnd(0,6),w:rnd(-14,14),im:pickR(PARTS),s:rnd(0.26,0.4),r:9,life:6});}};

/* ---------- обновление каждый кадр ---------- */
const _up=update;update=function(rdt){_up(rdt);if(!G||!G.cars)return;const dt=Math.min(0.05,rdt||0.016);const S=L(),g=(G.A&&G.A.g||1500)*(G.gmul||1);
 // потолок высоты на всех картах
 for(const car of G.cars){if(car.dead||G.demo)continue;if(car.y<CEIL_Y){car.y=CEIL_Y;if(car.vy<0){if(car.vy<-250){S.spk.push({x:car.x,y:CEIL_Y-40,vx:0,vy:0,life:0.2,max:0.2,s:0.5,im:'spark1'});G.shake=Math.max(G.shake||0,5);try{SFX.hit&&SFX.hit(0.3);}catch(e){}}car.vy=Math.abs(car.vy)*0.25;}}}
 // дым и огонь от повреждённых машин
 for(const car of G.cars){if(car.dead||!car.d||!car.d.sprite)continue;const d=car.dmg||0,b=car.burn||0;
  if(d>0.75||b>0.3){const rate=(d>1.5?7:3)+b*6;if(Math.random()<rate*dt){const [sx,sy]=defToWorld(car,rnd(-40,50),rnd(-30,0));S.smk.push({x:sx,y:sy,vx:rnd(-20,20)-car.vx*0.1,vy:rnd(-110,-60),s:rnd(0.18,0.3)+Math.min(0.2,d*0.08),life:1.5,max:1.5,im:'smoke'+(Math.random()*4|0),dark:d>1.5||b>0.6});}}
  // машина разваливается: при сильном уроне иногда теряет детали сама
  if(d>1.6&&!G.demo&&G.state==='play'&&Math.random()<dt*0.5){const [sx,sy]=defToWorld(car,rnd(-50,50),rnd(-25,10));S.deb.push({x:sx,y:sy,vx:car.vx*0.5+rnd(-120,120),vy:car.vy*0.5-rnd(100,250),a:rnd(0,6),w:rnd(-10,10),im:pickR(PARTS),s:rnd(0.24,0.36),r:9,life:6});}}
 // обломки: падают, отскакивают, тонут в лаве
 for(let i=S.deb.length-1;i>=0;i--){const p=S.deb[i];p.life-=dt;if(p.life<=0){S.deb.splice(i,1);continue;}
  if(p.sinkY){p.y+=30*dt;p.vx*=0.9;if(p.y>p.sinkY+40)S.deb.splice(i,1);continue;}
  p.vy+=g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;
  const lq=liquidAt(p.x,p.y);if(lq){p.sinkY=lq.y;sizzle(p.x,lq.y,lq.k,4);continue;}
  for(const s of segsNear(p.x-14,p.x+14)){if(p.x<s.minx-12||p.x>s.maxx+12||p.y<s.miny-12||p.y>s.maxy+12)continue;const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy||1;let u=((p.x-s.ax)*dx+(p.y-s.ay)*dy)/l2;u=Math.max(0,Math.min(1,u));const qx=s.ax+dx*u,qy=s.ay+dy*u,ddx=p.x-qx,ddy=p.y-qy,d=Math.hypot(ddx,ddy);
   if(d<p.r&&d>1e-4){const nx=ddx/d,ny=ddy/d,vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.4*vn*nx;p.vy-=1.4*vn*ny;p.vx*=0.75;p.w*=0.6;}p.x=qx+nx*p.r;p.y=qy+ny*p.r;}}}
 if(S.deb.length>40)S.deb.splice(0,S.deb.length-40);
 for(let i=S.smk.length-1;i>=0;i--){const p=S.smk[i];p.life-=dt;if(p.life<=0){S.smk.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy*=1-0.6*dt;p.s+=dt*0.18;}
 if(S.smk.length>70)S.smk.splice(0,S.smk.length-70);
 for(let i=S.spk.length-1;i>=0;i--){const p=S.spk[i];p.life-=dt;if(p.life<=0){S.spk.splice(i,1);continue;}p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
 // лава/вода поглощает головы, мины и колёса
 for(const h of (G.heads||[])){if(h.sinkY){h.vy=45;h.vx*=0.85;h.w*=0.9;h.y=Math.min(h.y,h.sinkY+h.r*2.6);if(h.lk==='lava'&&Math.random()<dt*14)burst(h.x+rnd(-10,10),h.sinkY,1,'#ffd23f',120,5,0.4,-200);continue;}
  const lq=liquidAt(h.x,h.y+h.r*0.3);if(lq){h.sinkY=lq.y;h.lk=lq.k;h.vy=40;h.vx*=0.3;sizzle(h.x,lq.y,lq.k,12);}}
 for(let i=(G.mines||[]).length-1;i>=0;i--){const m=G.mines[i];if(m.sinkY){m.landed=true;m.vy=0;m.fuse=null;m.arm=99;m.life=99;m.y+=35*dt;if(m.y>m.sinkY+40)G.mines.splice(i,1);continue;}
  const lq=liquidAt(m.x,m.y);if(lq){m.sinkY=lq.y;m.landed=true;m.fuse=null;sizzle(m.x,lq.y,lq.k,8);}}
 for(let i=(G.loose||[]).length-1;i>=0;i--){const w=G.loose[i];const lq=liquidAt(w.x,w.y);if(lq){sizzle(w.x,lq.y,lq.k,8);G.loose.splice(i,1);}}
 // пузыри лавы на поверхности
 if(G.A&&G.A.shape==='volcano'&&Math.random()<dt*1.6)S.smk.push({x:rnd(670,930),y:872,vx:0,vy:0,s:rnd(0.12,0.2),life:0.9,max:0.9,im:'bubble',bub:1});
 // огонь вокруг машины, тонущей в лаве
 for(const car of G.cars){if(car.sink==='lava'&&Math.random()<dt*10)burst(car.x+rnd(-70,70),car.sinkY,2,pickR(['#ffd23f','#ff8a1a']),240,6,0.5,-150);}
};

/* ---------- отрисовка поверх машин ---------- */
const _w=window.W2world;window.W2world=function(c,t){if(_w)_w(c,t);if(!G||!G.cars)return;const S=L();
 // огонь на горящих машинах — анимированное пламя
 for(const car of G.cars){const b=Math.min(1.4,car.burn||0),sk=car.sink==='lava';if(b<0.25&&!sk)continue;
  const n=sk?5:b>0.9?4:b>0.5?3:2,hh=sk?110:40+b*55;
  for(let i=0;i<n;i++){const u=(i+0.5)/n,[x,y]=defToWorld(car,-70+140*u,-10);const yy=sk?Math.min(y,car.sinkY+8):y;drawFire(c,x,yy+8,hh*(0.75+0.25*Math.sin(t*7+i*2)),t,i*0.37);}}
 // лава/вода поверх тонущих голов и мин (поверхность)
 for(const h of (G.heads||[])){if(!h.sinkY||h.lk!=='lava')continue;drawFire(c,h.x,h.sinkY+6,55+10*Math.sin(t*9),t,h.x*0.01);}
 // обломки
 for(const p of S.deb){const im=F[p.im];if(!ok(im))continue;const w=im.naturalWidth*p.s,h=im.naturalHeight*p.s;c.save();if(p.sinkY){c.beginPath();c.rect(p.x-60,p.sinkY-120,120,120);c.clip();}c.translate(p.x,p.y);c.rotate(p.a);if(p.life<1)c.globalAlpha=p.life;c.drawImage(im,-w/2,-h/2,w,h);c.restore();}
 // дым и пузыри
 for(const p of S.smk){const im=F[p.im];if(!ok(im))continue;const k=p.life/p.max,w=im.naturalWidth*p.s,h=im.naturalHeight*p.s;c.save();if(p.bub){const sc=0.4+0.8*(1-k);c.globalAlpha=Math.min(1,k*2);c.drawImage(im,p.x-w*sc/2,p.y-h*sc*0.8,w*sc,h*sc);c.restore();continue;}
  c.globalAlpha=Math.min(0.8,k*1.2)*(p.dark?0.9:0.6);if(!p.dark)c.filter='brightness(1.5)';c.drawImage(im,p.x-w/2,p.y-h/2,w,h);c.restore();}
 // искры
 c.save();c.globalCompositeOperation='lighter';for(const p of S.spk){const im=F[p.im];if(!ok(im))continue;const k=p.life/p.max,w=im.naturalWidth*p.s*(0.6+0.6*k),h=im.naturalHeight*p.s*(0.6+0.6*k);c.globalAlpha=Math.min(1,k*1.6);c.drawImage(im,p.x-w/2,p.y-h/2,w,h);}c.restore();
};
/* новый раунд — чистим эффекты и наклейки */
const _nr=newRound;newRound=function(){_nr();if(G){G.fx3={deb:[],smk:[],spk:[]};(G.cars||[]).forEach(c=>c.decals=[]);}};
})();
