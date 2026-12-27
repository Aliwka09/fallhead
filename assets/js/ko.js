/* ===== FALL HEAD — НОКАУТ =====
 Удар → вспышка и веер звёзд → водитель вылетает целиком (голова, туловище, руки, ноги) и кувыркается → шлем летит отдельно →
 машина глохнет и дымит → оранжевый взрыв: кузов на куски, колёса, искры, дымные кольца → большая звезда победителю.
 Всё это только картинка: каждый телефон считает её у себя по одной и той же точке удара, в сеть ничего не уходит и на бой не влияет. */
(function(){
const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v;
let key='',dolls=[],cars=[],hats=[],age=0,last=0,acc=0;const MAXP=150,PT=[];let np=0;for(let i=0;i<MAXP;i++)PT.push({k:0,x:0,y:0,vx:0,vy:0,a:0,w:0,s:0,l:0,m:1,c:'',g:0});
function part(k,x,y,vx,vy,s,l,c,g){const p=np<MAXP?PT[np++]:PT[(Math.random()*MAXP)|0];p.k=k;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.s=s;p.l=p.m=l;p.c=c;p.g=g||0;p.a=R(0,6);p.w=R(-9,9);return p;}
/* голова чуть крупнее обычной — за водителем легко следить */
const HS=1.42,Z=.86; // Z — рост тела
const freePc=()=>{for(const C of cars)for(const p of C.pc)if(p.cv){p.cv.width=p.cv.height=0;p.cv=null;}};
function spawn(){freePc();dolls=[];cars=[];hats=[];np=0;age=0;acc=0;
 G.heads.slice(0,2).forEach((h,i)=>{const cr=G.cars.filter(c=>c.dead)[i]||G.cars.find(c=>c.dead)||G.cars[0],a=cr.a||0,ux=Math.sin(a),uy=-Math.cos(a),sd=Math.sign(h.vx)||1;
  const P=[],at=(d,o)=>P.push({x:h.x-(ux*d-uy*o)*Z,y:h.y-(uy*d+ux*o)*Z,ox:0,oy:0,r:d===0?14:d===20||d===50?8:7});
  at(0,0);at(20,0);at(50,0);at(34,-28);at(34,28);at(78,10);at(78,-12);
  let vx=cl(h.vx*1.1,-420,420)+sd*170,vy=-560;const wl=G.A.cap?G.A.yT:-400;if(h.y-wl<260)vy=-340;
  const om=sd*R(3.2,5.2);P.forEach(p=>{const rx=p.x-h.x,ry=p.y-h.y-30;p.vx=vx-om*ry*0.55+R(-40,40);p.vy=vy+om*rx*0.55+R(-40,40);});
  const D={air:1,slp:0,calm:0,tk:0,P,c:h.col,st:h.st,acc:h.acc,r:h.r*HS,wet:0,rest:0,flip:sd};
  const A=ACCS[h.acc];if(A&&A.img&&h.acc!=='none'){D.acc='none';hats.push({k:'acc_'+h.acc,x:h.x+ux*16,y:h.y+uy*16,vx:vx*0.5-sd*160,vy:vy-140,a:a,w:-sd*R(8,14),r:h.r,sk:0});}
  dolls.push(D);
  // вспышка + звёзды
  part(9,h.x,h.y,0,0,120,.16,'#fff');part(8,h.x,h.y,0,0,30,.42,'#fff3b0');
  for(let q=0;q<16;q++){const b=q/16*TAU+R(-.2,.2),s=R(240,560);part(1,h.x,h.y,Math.cos(b)*s,Math.sin(b)*s-120,R(9,17),R(.8,1.35),q%3?'#ffd83a':'#fff0a0',620);}
  for(let q=0;q<10;q++){const b=R(0,TAU),s=R(300,700);part(2,h.x,h.y,Math.cos(b)*s,Math.sin(b)*s,R(2,4),R(.25,.5),'#fff6c8',300);}
  for(let q=0;q<7;q++)part(3,h.x+R(-16,16),h.y+R(-12,12),R(-70,70),R(-110,-20),R(9,17),R(.5,.9),'#f4f1ff',-60);
 });
 G.cars.forEach(c=>{if(!c.dead)return;const big=lifeOf(c)<=0||c.sink;cars.push({i:c.idx,t:c.sink?99:big?0.06:0.72,sm:0,boom:false,pc:[]});});}
function stp(p,g,dt){p.vy+=g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
/* столкновение точки с ареной и механизмами */
function solid(p,r,e){for(const s of segsNear(p.x-r-4,p.x+r+4)){if(p.x+r<s.minx||p.x-r>s.maxx||p.y+r<s.miny||p.y-r>s.maxy)continue;const dx=s.bx-s.ax,dy=s.by-s.ay,u=cl(((p.x-s.ax)*dx+(p.y-s.ay)*dy)/(dx*dx+dy*dy),0,1),ex=p.x-s.ax-dx*u,ey=p.y-s.ay-dy*u,d=Math.hypot(ex,ey),o=ex*s.nx+ey*s.ny;
   if(d>=r&&!(o<0&&d<26))continue;let nx=s.nx,ny=s.ny,pen=r-o;if(o>0&&d>1e-3){nx=ex/d;ny=ey/d;pen=r-d;}p.x+=nx*pen;p.y+=ny*pen;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=(1+e)*vn*nx;p.vy-=(1+e)*vn*ny;const f=0.93;p.vx=p.vx*f;p.vy=ny<-.5?p.vy:p.vy*f;p.hit=1;}}
 if(G.A.cap&&window.MECH&&G.hz&&G.hz.m){const M=MECH.M(),P=MECH.P();for(let i=0;i<M.length;i++){const m=M[i],q=P[i];
   if(((m.t==='saw'||m.t==='dsaw')&&q.e>.3)||m.t==='ball'||m.t==='roll'){const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||1;if(d<m.r+r){const nx=dx/d,ny=dy/d;p.x=q.x+nx*(m.r+r);p.y=q.y+ny*(m.r+r);const k=m.t==='saw'?620:360;p.vx=nx*k-ny*300*(m.dir||1)+(q.vx||0)*.5;p.vy=ny*k+nx*300*(m.dir||1)-120;p.hit=2;}}
   else if(m.t==='beam'&&q.e>.3&&Math.abs(p.x-m.x)<m.w/2&&p.y<m.y)p.vy+=(-700-p.vy)*.05;
   else if(m.t==='lift'){if(p.x>q.x-m.w/2&&p.x<q.x+m.w/2&&p.y+r>q.y&&p.y<q.y+m.h){p.y=q.y-r;if(p.vy>0)p.vy*=-.35;p.vx*=.95;}}}}}
function water(p,r,dt){if(!G.A.cap||!G.hz||G.hz.wl===undefined)return 0;const y=G.hz.wl+MECH.wave(p.x,AV.T||0);if(p.y+r<y)return 0;const k=cl((p.y+r-y)/(2*r),0,1);p.vy-=(G.A.g*1.55)*k*dt;p.vx*=1-2.2*k*dt;p.vy*=1-4.5*k*dt;return k;}
function splash(x,v){window.FH_ripple&&FH_ripple(x,v);if(!(G.net&&G.net.role==='guest'))SFX.splash&&SFX.splash(Math.min(1,v/900));}
/* точки: 0 голова, 1 шея, 2 таз, 3-4 кисти, 5-6 ступни. LK — постоянная длина, LM — ближе нельзя: поза всегда читается, руки и ноги не складываются в туловище */
const LK=[[0,1,22],[1,2,30],[1,3,34],[1,4,34],[2,5,28],[2,6,28]],LM=[[0,2,49],[1,5,50],[1,6,50],[3,4,26],[5,6,15],[0,3,25],[0,4,25],[2,3,22],[2,4,22]];for(const l of LK.concat(LM))l[2]*=Z;
/* Тело — тряпичная кукла. Скорость берём из того, куда точка на самом деле попала после суставов и пола (а не складываем толчки),
   поэтому упавший не трясётся и не вертится сам: стукнулся, проехал чуть-чуть, лёг и уснул. Просыпается, только если его задели, залило или под ним открылся люк */
function floor(p,r){let nx=0,ny=0;for(const s of segsNear(p.x-r-4,p.x+r+4)){if(p.x+r<s.minx||p.x-r>s.maxx||p.y+r<s.miny||p.y-r>s.maxy)continue;const dx=s.bx-s.ax,dy=s.by-s.ay,u=cl(((p.x-s.ax)*dx+(p.y-s.ay)*dy)/(dx*dx+dy*dy),0,1),ex=p.x-s.ax-dx*u,ey=p.y-s.ay-dy*u,d=Math.hypot(ex,ey),o=ex*s.nx+ey*s.ny;
  if(d>=r&&!(o<0&&d<26))continue;let mx=s.nx,my=s.ny,pen=r-o;if(o>0&&d>1e-3){mx=ex/d;my=ey/d;pen=r-d;}p.x+=mx*pen;p.y+=my*pen;nx+=mx;ny+=my;}
 if(nx||ny){const l=Math.hypot(nx,ny)||1;p.cx=nx/l;p.cy=ny/l;p.ct=1;}}
const PRB={x:0,y:0,vx:0,vy:0,ct:0,hit:0};
function doll(D,g,dt){const P=D.P;
 if(D.slp){if((D.tk=(D.tk+1)%8)===0){let sup=0;for(const p of P){PRB.x=p.x;PRB.y=p.y+2.5;PRB.ct=0;floor(PRB,p.r);if(PRB.ct)sup++;PRB.x=p.x;PRB.y=p.y;PRB.vx=PRB.vy=0;PRB.hit=0;solid(PRB,p.r,0);if(PRB.hit===2){D.slp=0;p.vx=PRB.vx;p.vy=PRB.vy;}}
   if(!sup||(G.A.cap&&G.hz&&G.hz.wl!==undefined&&P[2].y+8>G.hz.wl))D.slp=0;if(!D.slp)D.calm=0;}D.gr=1;D.rest+=dt;if(D.slp)return;}
 let gr=0,w=0;for(const p of P){p.ox=p.x;p.oy=p.y;p.ct=0;p.vy+=g*dt;w+=water(p,p.r,dt);p.wx=p.vx;p.wy=p.vy;p.x+=p.vx*dt;p.y+=p.vy*dt;}
 if(D.air&&age<1.1){ // пока летит — слегка машет руками; после касания земли мышцы выключены навсегда
  const n=P[1],q=P[2],dx=q.x-n.x,dy=q.y-n.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,pull=(p,o,an,L)=>{const c=Math.cos(an)*L*Z,s=Math.sin(an)*L*Z;p.x+=(o.x+ux*c+uy*s-p.x)*.05;p.y+=(o.y+uy*c-ux*s-p.y)*.05;};
  for(let i=0;i<2;i++){const s=i?-1:1,b=age*13+i*2.4;pull(P[3+i],n,s*(1.75+.45*Math.sin(b)),34);pull(P[6-i],q,s*(.5+.25*Math.sin(b*.8+1)),28);}}
 for(let it=0;it<5;it++){
  for(const [a,b,L] of LK){const p=P[a],q=P[b],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,k=(d-L)/d*.5;p.x+=dx*k;p.y+=dy*k;q.x-=dx*k;q.y-=dy*k;}
  for(const [a,b,L] of LM){const p=P[a],q=P[b],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;if(d<L){const k=(d-L)/d*.22;p.x+=dx*k;p.y+=dy*k;q.x-=dx*k;q.y-=dy*k;}}
  for(const p of P)floor(p,p.r);}
 let mv=0;for(const p of P){p.vx=(p.x-p.ox)/dt;p.vy=(p.y-p.oy)/dt;let v=Math.hypot(p.vx,p.vy);if(v>1400){p.vx*=1400/v;p.vy*=1400/v;}
  if(p.ct){gr++;const v0=p.wx*p.cx+p.wy*p.cy,vn=p.vx*p.cx+p.vy*p.cy,tx=-p.cy,ty=p.cx,vt=p.vx*tx+p.vy*ty,f=Math.sign(vt)*Math.max(0,Math.abs(vt)*.972-g*.75*dt),b=v0<-320?-v0*.2:Math.min(0,vn);p.vx=tx*f+p.cx*b;p.vy=ty*f+p.cy*b;
   if(p===P[0]&&v0<-320&&!(D.bk>age)){D.bk=age+.3;for(let i=0;i<5;i++)part(3,p.x+R(-14,14),p.y+10,R(-120,120),R(-60,0),R(6,11),R(.3,.55),'#e8dcc8',-40);}}
  p.hit=0;const x0=p.x,y0=p.y;solid(p,p.r,0);if(p.hit===2){gr=0;D.calm=0;if(!(D.bk>age)){D.bk=age+.15;for(let i=0;i<8;i++)part(1,p.x,p.y,R(-300,300),R(-420,-60),R(8,14),R(.6,1),'#ffd83a',700);}}else{p.x=x0;p.y=y0;}
  mv=Math.max(mv,Math.hypot(p.vx,p.vy));}
 if(gr){D.air=0; // лёжа тело быстро теряет остаток вращения и скорости
  const k=gr>2?Math.pow(.02,dt):Math.pow(.25,dt);for(const p of P){p.vx*=k;if(p.vy<0||gr>2)p.vy*=k;}}
 D.calm=gr>1&&mv<70&&w<.3?D.calm+dt:0;if(D.calm>.18){D.slp=1;for(const p of P)p.vx=p.vy=0;}
 if(w>0.3&&!(D.wet>0.3)&&P[1].vy>120)splash(P[1].x,P[1].vy);D.wet=w;D.gr=gr>1;D.rest=gr>1?D.rest+dt:D.rest;}
/* ---- машина: дым, потом взрыв на куски ---- */
function breakCar(C,car){C.boom=true;C.x=car.x;C.y=car.y;const o=document.createElement('canvas'),K=2,S=200;o.width=o.height=S*K;const x=o.getContext('2d');x.scale(K,K);x.translate(S/2,S/2);const sv=[car.x,car.y,car.a,car.circles,car.weapon],lw=car.lostW;car.x=car.y=car.a=0;C.raw=1;car.lostW={0:1,1:1,2:1,3:1,4:1};try{RAWCAR(x,car,0);}catch(e){}[car.x,car.y,car.a]=sv;car.lostW=lw;C.raw=0;
 // копоть
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(30,16,14,.42)';x.fillRect(0,0,S*K,S*K);
 const cs=Math.cos(car.a),sn=Math.sin(car.a),cut=[[-100,-24,'a'],[-24,26,'b'],[26,100,'c']];
 cut.forEach(([a,b],i)=>{const w=b-a,q=document.createElement('canvas');q.width=(w+16)*K;q.height=S*K;const z=q.getContext('2d');z.scale(K,K);z.beginPath();const zz=[0,38,66,92,112,140,200];zz.forEach((y,j)=>z.lineTo(8+(i?((j&1)?-7:6):-8),y));for(let j=zz.length-1;j>=0;j--)z.lineTo(8+w+(i<2?((j&1)?-7:6):8),zz[j]);z.closePath();z.clip();z.drawImage(o,(a+S/2-8)*K,0,(w+16)*K,S*K,0,0,w+16,S);
  const m=(a<-60?-50:b>60?50:0);C.pc.push({cv:q,cx:m-(a-8),x:car.x+m*cs,y:car.y+m*sn,vx:car.vx*.3+m*cs*7+R(-90,90),vy:-R(420,640)+m*sn*4,a:car.a,w:R(-5,5)+m*.05,r:19,h:S,w0:w+16});});
 o.width=o.height=0;
 const f=car.d.sprite;(car.d.wheels||[]).forEach((w,i)=>{if(car.lostW[i])return;const [wx,wy]=defToWorld(car,w[0],w[1]);C.pc.push({im:'wheel_'+f,x:wx,y:wy,vx:car.vx*.3+(wx-car.x)*6+R(-80,80),vy:-R(380,720),a:0,w:R(-14,14),r:(w[2]||car.d.wheelR||20)});});
 const X=car.x,Y=car.y;part(9,X,Y,0,0,170,.14,'#fff');for(let i=0;i<20;i++){const b=R(0,TAU),s=R(40,330);part(5,X+Math.cos(b)*14,Y+Math.sin(b)*10,Math.cos(b)*s,Math.sin(b)*s-90,R(16,36),R(.35,.8),'',-120);}
 for(let i=0;i<12;i++){const b=R(0,TAU),s=R(30,150);part(3,X,Y,Math.cos(b)*s,Math.sin(b)*s-80,R(16,30),R(.8,1.5),i&1?'#3a3236':'#5a5054',-90);}
 for(let i=0;i<18;i++){const b=R(0,TAU),s=R(380,860);part(2,X,Y,Math.cos(b)*s,Math.sin(b)*s-100,R(2,4.5),R(.3,.7),i%3?'#ffb03a':'#fff0b0',500);}
 for(let i=0;i<9;i++)part(6,X,Y,R(-420,420),R(-620,-160),R(4,8),R(.8,1.3),i&1?'#4a4f5c':car.color,1300);part(8,X,Y,0,0,40,.5,'#ff9a3a');part(8,X,Y,0,0,20,.7,'#8a7a80');
 if(!(G.net&&G.net.role==='guest'))SFX.boom();}
function tick(dt,g){for(const D of dolls)doll(D,g,dt);
 for(const h of hats){h.vy+=g*.8*dt;water(h,10,dt);h.x+=h.vx*dt;h.y+=h.vy*dt;h.a+=h.w*dt;h.hit=0;solid(h,h.r*.8,.45);if(h.hit)h.w*=.8;}
 for(const C of cars)for(const p of C.pc){stp(p,g,dt);water(p,p.r,dt);p.a+=p.w*dt;p.hit=0;solid(p,p.r,.35);if(p.hit)p.w*=.82;}}
function frame(){const n=performance.now(),rd=Math.min(.05,(n-last)/1000);last=n;if(!G||!G.heads)return;
 if(!G.heads.length){if(key){freePc();key='';dolls=[];cars=[];hats=[];np=0;}}
 else{const k=(G.netM||0)+'|'+G.round+'|'+(G.kosN||0);if(k!==key&&(G.state==='ko'||G.state==='end')){key=k;spawn();}}
 if(!key||paused)return;const slow=age<.14?.12:age<.36?.5:1,dt=rd*slow;age+=rd;acc+=Math.min(dt,.05);const g=(G.A.g||1500)*(G.gmul||1);let q=0;while(acc>=1/120&&q<7){tick(1/120,g);acc-=1/120;q++;}if(q>=7)acc=0;
 for(const C of cars){const car=G.cars[C.i];if(!car)continue;if(!C.boom){C.sm-=dt;if(C.sm<0&&!car.sink){C.sm=.05;const [x,y]=defToWorld(car,R(-10,50),-14);part(3,x,y,R(-24,24),R(-130,-70),R(8,15),R(.6,1),Math.random()<.6?'#4a4448':'#77706e',-50);if(age>.35)part(5,x,y,R(-20,20),R(-60,-20),R(7,13),R(.2,.35),'',-120);}if(age>C.t)breakCar(C,car);}
  else for(const p of C.pc)if(p.cv&&age<2.2&&Math.random()<rd*14)part(3,p.x,p.y,R(-15,15),R(-70,-30),R(6,12),R(.5,.8),'#4a4448',-40);}
 for(let i=np-1;i>=0;i--){const p=PT[i];p.l-=dt;if(p.l<=0){PT[i]=PT[np-1];PT[np-1]=p;np--;continue;}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;if(p.k===3||p.k===5){p.vx*=1-2*dt;p.vy*=1-1.6*dt;}}}
/* ---- рисование ---- */
const SPR={};function sp(k,s,f){let o=SPR[k];if(!o){o=SPR[k]=document.createElement('canvas');o.width=o.height=s;const x=o.getContext('2d');x.translate(s/2,s/2);x.lineJoin='round';f(x);}return o;}
const starP=(x,r)=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q);}x.closePath();};
const starS=c=>sp('st'+c,48,x=>{starP(x,20);x.fillStyle=INK;x.lineWidth=7;x.strokeStyle=INK;x.stroke();x.fillStyle=c;x.fill();x.beginPath();x.moveTo(0,-15);x.lineTo(4,-5);x.lineTo(-5,-5);x.fillStyle='#fff';x.fill();x.fillStyle='rgba(180,90,0,.35)';x.fillRect(-7,7,14,4);});
const fireS=i=>sp('fi'+i,64,x=>{const C=[['#fff8d0','#ffe04a'],['#ffd23f','#ff8a1a'],['#ff7a1a','#c8300a'],['#6a3a30','#3a2624']][i];for(const [q,c] of [[28,C[1]],[19,C[0]]]){x.fillStyle=c;for(let y=-q;y<q;y+=4){const w=Math.round(Math.sqrt(Math.max(0,q*q-y*y))/4)*4;x.fillRect(-w,y,2*w,4);}}});
const puffS=c=>sp('pu'+c,64,x=>{for(const [q,k,o] of [[28,-.22,0],[24,0,-2],[12,.25,-8]]){x.fillStyle=k?shade(c,k):c;for(let y=-q;y<q;y+=4){const w=Math.round(Math.sqrt(Math.max(0,q*q-y*y))/4)*4;x.fillRect(-w+o,y+o,2*w,4);}}});
/* ---- тело: маленькое, своё для каждой головы (Gemini, assets/body/all.png — 9×3 костюмов). Большая голова, крошечное тело: руки и ноги качаются на суставах ---- */
const BD=new Image();BD.decoding='async';BD.src='assets/body/all.png';BD.onerror=()=>setTimeout(()=>{BD.src='assets/body/all.png?r='+Date.now();},2000);
const CW0=208,CH0=184,BM={h_racer:0,h_racer_b:0,h_moto:1,h_moto_b:1,h_girl2:2,h_khan:3,rookie:3,rookie_b:3,h_astro:4,h_astro_b:4,astro:4,astro_b:4,h_bot:5,robot:5,ninja:6,cowboy:7,viking:8,h_moroz:9,h_moroz_b:9,h_elf:10,h_elf_b:10,h_snegur:11,h_snegur_b:11,h_nut:12,h_nut_b:12,h_snow:13,h_cookie:14,h_peng:15,h_deer:16,h_deer_b:16,h_yeti:17,h_bear:18,cat:19,h_owl:20,h_dark:21,h_beard:21,h_ginger:22,h_ginger2:22,h_cap:23,h_dj:23,h_mohawk:24,h_bandana:24,h_old:25,h_aviator:25,h_girl:26,h_caesar:27,h_belyash:28,h_burka:29,h_angus:30,h_milord:31};
/* части: [прямоугольник в клетке, сустав] — руки и ноги рисуются под туловищем, срез прячется под ним */
const BP=[[0,30,64,96,66,46],[144,30,64,96,142,46],[20,118,86,66,88,126],[102,118,86,66,120,126]],AN=[[-1,.52],[1,.52],[-.42,1],[.42,1]];
function drawBody(c,D){if(!BD.naturalWidth)return;const P=D.P,n=P[1],q=P[2],i=BM[D.st]===undefined?0:BM[D.st],X=(i%9)*CW0,Y=((i/9)|0)*CH0,k=58/170,ax=Math.atan2(q.y-n.y,q.x-n.x),fw=i===13||i===15||i===20?.35:1;
 c.save();c.translate(n.x,n.y);c.rotate(ax-Math.PI/2);c.scale(k*.6,k*1.02);c.translate(-CW0/2,-14);
 for(let j=2;j>=0;j-=2)for(let e=0;e<2;e++){const b=BP[j+e],p=P[j?(e?5:6):(e?3:4)],o=j?q:n,w=Math.atan2(p.y-o.y,p.x-o.x)-ax+Math.PI/2,z=Math.atan2(AN[j+e][1],AN[j+e][0]);let d=w-z;d=Math.atan2(Math.sin(d),Math.cos(d));d=(cl(d,j?-.4:-.6,j?.4:.6)+(j?(e?.14:-.14):(e?.5:-.5)))*fw;
  c.save();c.translate(b[4],b[5]);c.rotate(d);c.drawImage(BD,X+b[0],Y+b[1],b[2],b[3],b[0]-b[4],b[1]-b[5],b[2],b[3]);c.restore();}
 c.drawImage(BD,X+56,Y,96,30,56,0,96,30);c.drawImage(BD,X+56,Y+30,96,100,56,30,96,100);c.restore();}
function drawDoll(c,D,t){const P=D.P,h=P[0],n=P[1];
 drawBody(c,D);
 const a=Math.atan2(h.x-n.x,-(h.y-n.y));c.save();c.translate(h.x,h.y);c.rotate(a);drawHead(c,0,0,D.r,D.c,true,D.st,D.acc);
 c.restore();
 if(age>.7)for(let i=0;i<3;i++){const b=t*5+i*TAU/3,z=Math.sin(b);c.globalAlpha=z<0?.55:1;const s=13+z*3;c.drawImage(starS('#ffd83a'),h.x+Math.cos(b)*25-s/2,h.y-28+z*6-s/2,s,s);}c.globalAlpha=1;}
function parts(c,lay){for(let i=0;i<np;i++){const p=PT[i],k=p.l/p.m;if((p.k===3?0:p.k===5||p.k===6?1:2)!==lay)continue;
 if(p.k===3){c.globalAlpha=Math.min(.8,k*1.3);const s=p.s*(2.1-k);c.drawImage(puffS(p.c),p.x-s,p.y-s,2*s,2*s);}
 else if(p.k===5){const f=k>.72?0:k>.45?1:k>.2?2:3,s=p.s*(1.5-k*.6);c.globalAlpha=Math.min(1,k*3);c.drawImage(fireS(f),p.x-s,p.y-s,2*s,2*s);}
 else if(p.k===1){c.globalAlpha=Math.min(1,k*3);c.save();c.translate(p.x,p.y);c.rotate(p.a);const s=p.s*1.25;c.drawImage(starS(p.c),-s,-s,2*s,2*s);c.restore();}
 else if(p.k===8){c.globalAlpha=k;c.beginPath();c.arc(p.x,p.y,p.s+(1-k)*150,0,TAU);c.lineWidth=3+13*k;c.strokeStyle=p.c;c.stroke();}
 else if(p.k===9){const s=p.s*(1.3-k*.3);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,k*1.6);c.drawImage(glowSpr('#ffffff'),p.x-s*1.5,p.y-s*1.5,3*s,3*s);c.restore();c.save();c.globalAlpha=Math.min(1,k*2);c.translate(p.x,p.y);c.rotate(.3);c.beginPath();for(let q=0;q<20;q++){const a=q*TAU/20,r=q%2?s*.34:s*(.72+.25*((q*7)%5)/5);c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=7;c.strokeStyle='#ffd83a';c.stroke();c.restore();}
 else{c.globalAlpha=Math.min(1,k*2.5);c.fillStyle=p.c;if(p.k===2){c.strokeStyle=p.c;c.lineWidth=p.s;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);c.stroke();}else if(p.k===6){c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=INK;c.fillRect(-p.s-2,-p.s*.6-2,2*p.s+4,p.s*1.2+4);c.fillStyle=p.c;c.fillRect(-p.s,-p.s*.6,2*p.s,p.s*1.2);c.restore();}else c.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s);}}
 c.globalAlpha=1;}
const live=()=>!!key&&dolls.length>0;
const RAWCAR=drawCar;drawCar=function(c,car,t){if(key)for(const C of cars)if(C.i===car.idx&&C.boom&&!C.raw&&c.canvas===cv)return;return RAWCAR(c,car,t);};
const _ds=drawShadow;drawShadow=function(c,car){if(key)for(const C of cars)if(C.i===car.idx&&C.boom)return;return _ds(c,car);};
/* большая звезда победителю летит в ряд побед — stars.js */
const _bn=drawBanners;drawBanners=function(c,t){if(!G.demo&&G.state==='ko'){try{STARbig(c,t);}catch(e){c.globalAlpha=1;}}_bn(c,t);};
(window.FH_drops=window.FH_drops||[]).push(()=>{for(const k in SPR){SPR[k].width=SPR[k].height=0;delete SPR[k];}for(const C of cars){for(const p of C.pc)if(p.cv)p.cv.width=p.cv.height=0;C.pc=C.pc.filter(p=>!p.cv);}});
window.RAG={live,drawDoll,draw(c,t){if(c.canvas!==cv)return;frame();if(!key)return;parts(c,0);parts(c,1);
  for(const C of cars)for(const p of C.pc){c.save();c.translate(p.x,p.y);c.rotate(p.a);if(p.cv)c.drawImage(p.cv,-p.cx,-p.h/2,p.w0,p.h);else{const im=IMG[p.im]||IMG.wheel;if(im)c.drawImage(im,-p.r,-p.r,2*p.r,2*p.r);}c.restore();}
  for(const h of hats){const im=IMG[h.k];if(!im)continue;const S=h.r*3;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.drawImage(im,-S/2,-S/2*im.naturalHeight/im.naturalWidth,S,S*im.naturalHeight/im.naturalWidth);c.restore();}
  for(const D of dolls)drawDoll(c,D,t);parts(c,2);},
 splash,get age(){return age;},get dolls(){return dolls;},get np(){return np;}};
})();
