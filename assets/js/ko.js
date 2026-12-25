/* ===== FALL HEAD — НОКАУТ =====
 Удар → вспышка и веер звёзд → водитель вылетает целиком (голова, туловище, руки, ноги) и кувыркается → шлем летит отдельно →
 машина глохнет и дымит → оранжевый взрыв: кузов на куски, колёса, искры, дымные кольца → большая звезда победителю.
 Всё это только картинка: каждый телефон считает её у себя по одной и той же точке удара, в сеть ничего не уходит и на бой не влияет. */
(function(){
const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v;
let key='',dolls=[],cars=[],hats=[],age=0,last=0,acc=0;const MAXP=150,PT=[];let np=0;for(let i=0;i<MAXP;i++)PT.push({k:0,x:0,y:0,vx:0,vy:0,a:0,w:0,s:0,l:0,m:1,c:'',g:0});
const RIP=[];
function part(k,x,y,vx,vy,s,l,c,g){const p=np<MAXP?PT[np++]:PT[(Math.random()*MAXP)|0];p.k=k;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.s=s;p.l=p.m=l;p.c=c;p.g=g||0;p.a=R(0,6);p.w=R(-9,9);return p;}
/* кто во что одет: [костюм, штаны, руки] */
const SUIT={h_elf:['#2f9a3c','#c8303a','#f0b27c'],h_moroz:['#d0242f','#a01820','#ffffff'],h_snegur:['#3a8ee8','#e8f2ff','#ffffff'],h_snow:['#f4f8ff','#dfeaf8','#6a4426'],h_deer:['#8a5a30','#6a4220','#4a2c14'],h_bear:['#f0f4fa','#d8e2ee','#ffffff'],h_peng:['#26304e','#f4f6fa','#26304e'],h_cookie:['#b0692a','#8a4e1c','#c98238'],h_bot:['#9aa2b4','#5c6478','#d8dee8'],robot:['#9aa2b4','#5c6478','#d8dee8'],h_astro:['#eef1f6','#c8ccd8','#eef1f6'],astro:['#eef1f6','#c8ccd8','#eef1f6'],h_dark:[null,'#2c3040','#8a5434'],ninja:['#2a2a36','#1c1c26','#e8a878'],h_moto:[null,'#23262f','#2a2d36'],h_racer:[null,'#e8ecf4','#2a2d36'],cat:[null,'#d8782a','#f09a40']};
/* голова чуть крупнее обычной — за водителем легко следить */
const HS=1.35;
function spawn(){dolls=[];cars=[];hats=[];np=0;age=0;acc=0;
 G.heads.slice(0,2).forEach((h,i)=>{const cr=G.cars.filter(c=>c.dead)[i]||G.cars.find(c=>c.dead)||G.cars[0],a=cr.a||0,ux=Math.sin(a),uy=-Math.cos(a),sd=Math.sign(h.vx)||1,su=SUIT[h.st]||[null,'#2c3348','#f0b27c'];
  const P=[],at=(d,o)=>P.push({x:h.x-ux*d+uy*o,y:h.y-uy*d-ux*o,ox:0,oy:0,r:d===0?14:5});
  at(0,0);at(20,0);at(44,0);at(26,13);at(32,24);at(26,-13);at(32,-24);at(56,8);at(70,11);at(56,-8);at(70,-11);
  let vx=cl(h.vx*1.1,-420,420)+sd*170,vy=-960;const wl=G.A.cap?G.A.yT:-400;if(h.y-wl<260)vy=-480;
  const om=sd*R(7,11);P.forEach(p=>{const rx=p.x-h.x,ry=p.y-h.y-30;p.vx=vx-om*ry*0.55+R(-40,40);p.vy=vy+om*rx*0.55+R(-40,40);});
  const D={P,c:h.col,st:h.st,acc:h.acc,su,r:h.r*HS,wet:0,rest:0,flip:sd};
  const A=ACCS[h.acc];if(A&&A.img&&h.acc!=='none'){D.acc='none';hats.push({k:'acc_'+h.acc,x:h.x+ux*16,y:h.y+uy*16,vx:vx*0.5-sd*160,vy:vy-140,a:a,w:-sd*R(8,14),r:h.r,sk:0});}
  dolls.push(D);
  // вспышка + звёзды
  part(9,h.x,h.y,0,0,120,.16,'#fff');part(8,h.x,h.y,0,0,30,.42,'#fff3b0');
  for(let q=0;q<16;q++){const b=q/16*TAU+R(-.2,.2),s=R(240,560);part(1,h.x,h.y,Math.cos(b)*s,Math.sin(b)*s-120,R(9,17),R(.8,1.35),q%3?'#ffd83a':'#fff0a0',620);}
  for(let q=0;q<10;q++){const b=R(0,TAU),s=R(300,700);part(2,h.x,h.y,Math.cos(b)*s,Math.sin(b)*s,R(2,4),R(.25,.5),'#fff6c8',300);}
  for(let q=0;q<7;q++)part(3,h.x+R(-16,16),h.y+R(-12,12),R(-70,70),R(-110,-20),R(9,17),R(.5,.9),'#f4f1ff',-60);
 });
 G.cars.forEach(c=>{if(!c.dead)return;const big=c.dmg>=2.4||c.sink;cars.push({i:c.idx,t:c.sink?99:big?0.06:0.72,sm:0,boom:false,pc:[]});});}
function stp(p,g,dt){p.vy+=g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
/* столкновение точки с ареной и механизмами */
function solid(p,r,e){for(const s of segsNear(p.x-r-4,p.x+r+4)){if(p.x+r<s.minx||p.x-r>s.maxx||p.y+r<s.miny||p.y-r>s.maxy)continue;const dx=s.bx-s.ax,dy=s.by-s.ay,u=cl(((p.x-s.ax)*dx+(p.y-s.ay)*dy)/(dx*dx+dy*dy),0,1),ex=p.x-s.ax-dx*u,ey=p.y-s.ay-dy*u,d=Math.hypot(ex,ey),o=ex*s.nx+ey*s.ny;
   if(d>=r&&!(o<0&&d<26))continue;let nx=s.nx,ny=s.ny,pen=r-o;if(o>0&&d>1e-3){nx=ex/d;ny=ey/d;pen=r-d;}p.x+=nx*pen;p.y+=ny*pen;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=(1+e)*vn*nx;p.vy-=(1+e)*vn*ny;const f=0.93;p.vx=p.vx*f;p.vy=ny<-.5?p.vy:p.vy*f;p.hit=1;}}
 if(G.A.cap&&window.MECH&&G.hz&&G.hz.m){const M=MECH.M(),P=MECH.P();for(let i=0;i<M.length;i++){const m=M[i],q=P[i];
   if((m.t==='saw'&&q.e>.3)||m.t==='ball'||m.t==='roll'){const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||1;if(d<m.r+r){const nx=dx/d,ny=dy/d;p.x=q.x+nx*(m.r+r);p.y=q.y+ny*(m.r+r);const k=m.t==='saw'?620:360;p.vx=nx*k-ny*300*(m.dir||1)+(q.vx||0)*.5;p.vy=ny*k+nx*300*(m.dir||1)-120;p.hit=2;}}
   else if(m.t==='beam'&&q.e>.3&&Math.abs(p.x-m.x)<m.w/2&&p.y<m.y)p.vy+=(-700-p.vy)*.05;
   else if(m.t==='lift'){if(p.x>q.x-m.w/2&&p.x<q.x+m.w/2&&p.y+r>q.y&&p.y<q.y+m.h){p.y=q.y-r;if(p.vy>0)p.vy*=-.35;p.vx*=.95;}}}}}
function water(p,r,dt){if(!G.A.cap||!G.hz||G.hz.wl===undefined)return 0;const y=G.hz.wl+MECH.wave(p.x,AV.T||0);if(p.y+r<y)return 0;const k=cl((p.y+r-y)/(2*r),0,1);p.vy-=(G.A.g*1.55)*k*dt;p.vx*=1-2.2*k*dt;p.vy*=1-4.5*k*dt;return k;}
function splash(x,v){if(RIP.length>7)RIP.shift();RIP.push({x,t:0,h:Math.min(34,v*.045)});const y=G.hz.wl,k=G.A.liq.k,c=k==='water'?'#dffaff':k==='acid'?'#d8ff70':'#ffd23f';for(let i=0;i<12;i++)part(4,x+R(-16,16),y,R(-190,190),R(-430,-130),R(3,7),R(.4,.8),c,1200);if(!(G.net&&G.net.role==='guest'))SFX.splash();}
const LK=[[0,1,23],[1,2,27],[1,3,16],[3,4,15],[1,5,16],[5,6,15],[2,7,16],[7,8,16],[2,9,16],[9,10,16]];
function doll(D,g,dt){const P=D.P;let gr=0,w=0;
 for(let i=0;i<P.length;i++){const p=P[i];p.ox=p.x;p.oy=p.y;p.vy+=g*dt;
  if(!D.gr&&age<2.2&&(i===4||i===6||i===8||i===10)){const f=Math.sin(age*26+i*1.7)*1500;p.vx+=f*dt;p.vy+=Math.cos(age*22+i)*1100*dt;} // машет руками и ногами
  const k=water(p,p.r,dt);w+=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.nx=p.x;p.ny=p.y;}
 for(let it=0;it<3;it++){for(const [a,b,L] of LK){const p=P[a],q=P[b],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,k=(d-L)/d*.5,wa=a===0?.6:1,wb=2-wa;p.x+=dx*k*wa;p.y+=dy*k*wa;q.x-=dx*k*wb;q.y-=dy*k*wb;}
  {const p=P[0],q=P[2],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;if(d<43){const k=(d-43)/d*.5;p.x+=dx*k;p.y+=dy*k;q.x-=dx*k;q.y-=dy*k;}}}
 for(const p of P){p.vx+=(p.x-p.nx)/dt*.92;p.vy+=(p.y-p.ny)/dt*.92;const v=Math.hypot(p.vx,p.vy);if(v>1500){p.vx*=1500/v;p.vy*=1500/v;}p.hit=0;const vy=p.vy;solid(p,p.r,p===P[0]?.55:.3);if(p.hit){gr++;if(p===P[0]&&vy>320&&!(D.bk>age)){D.bk=age+.2;for(let i=0;i<5;i++)part(3,p.x+R(-14,14),p.y+10,R(-120,120),R(-60,0),R(6,11),R(.3,.55),'#e8dcc8',-40);part(1,p.x,p.y-14,R(-120,120),-260,11,.6,'#ffd83a',700);}if(p.hit===2&&!(D.bk>age)){D.bk=age+.15;for(let i=0;i<8;i++)part(1,p.x,p.y,R(-300,300),R(-420,-60),R(8,14),R(.6,1),'#ffd83a',700);}}}
 if(w>0.3&&!(D.wet>0.3)&&P[1].vy>120)splash(P[1].x,P[1].vy);D.wet=w;D.gr=gr>1;D.rest=gr>1?D.rest+dt:D.rest;}
/* ---- машина: дым, потом взрыв на куски ---- */
function breakCar(C,car){C.boom=true;C.x=car.x;C.y=car.y;const o=document.createElement('canvas'),K=2,S=200;o.width=o.height=S*K;const x=o.getContext('2d');x.scale(K,K);x.translate(S/2,S/2);const sv=[car.x,car.y,car.a,car.circles,car.weapon],lw=car.lostW;car.x=car.y=car.a=0;C.raw=1;car.lostW={0:1,1:1,2:1,3:1,4:1};try{RAWCAR(x,car,0);}catch(e){}[car.x,car.y,car.a]=sv;car.lostW=lw;C.raw=0;
 // копоть
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(30,16,14,.42)';x.fillRect(0,0,S*K,S*K);
 const cs=Math.cos(car.a),sn=Math.sin(car.a),cut=[[-100,-24,'a'],[-24,26,'b'],[26,100,'c']];
 cut.forEach(([a,b],i)=>{const w=b-a,q=document.createElement('canvas');q.width=(w+16)*K;q.height=S*K;const z=q.getContext('2d');z.scale(K,K);z.beginPath();const zz=[0,38,66,92,112,140,200];zz.forEach((y,j)=>z.lineTo(8+(i?((j&1)?-7:6):-8),y));for(let j=zz.length-1;j>=0;j--)z.lineTo(8+w+(i<2?((j&1)?-7:6):8),zz[j]);z.closePath();z.clip();z.drawImage(o,(a+S/2-8)*K,0,(w+16)*K,S*K,0,0,w+16,S);
  const m=(a<-60?-50:b>60?50:0);C.pc.push({cv:q,cx:m-(a-8),x:car.x+m*cs,y:car.y+m*sn,vx:car.vx*.3+m*cs*7+R(-90,90),vy:-R(420,640)+m*sn*4,a:car.a,w:R(-5,5)+m*.05,r:19,h:S,w0:w+16});});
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
 if(!G.heads.length){if(key){key='';dolls=[];cars=[];hats=[];np=0;RIP.length=0;}}
 else{const k=(G.netM||0)+'|'+G.round+'|'+(G.kosN||0);if(k!==key&&(G.state==='ko'||G.state==='end')){key=k;spawn();}}
 for(let i=RIP.length-1;i>=0;i--){RIP[i].t+=rd;if(RIP[i].t>1.6)RIP.splice(i,1);}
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
function limb(c,a,b,d,w,col,tip,tr){c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.strokeStyle=INK;c.lineWidth=w+5;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();c.beginPath();c.arc(d.x,d.y,tr,0,TAU);c.fillStyle=tip;c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();}
function drawDoll(c,D,t){const P=D.P,su=D.su,body=su[0]||D.c,h=P[0],n=P[1],q=P[2];
 limb(c,n,P[5],P[6],7,shade(body,-.25),su[2],5);limb(c,q,P[9],P[10],8,shade(su[1],-.2),'#1d2030',6);limb(c,q,P[7],P[8],8,su[1],'#262a3c',6.5);
 c.lineCap='round';c.beginPath();c.moveTo(n.x,n.y);c.lineTo(q.x,q.y);c.strokeStyle=INK;c.lineWidth=25;c.stroke();c.strokeStyle=body;c.lineWidth=19;c.stroke();c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=5;c.stroke();
 {const dx=q.x-n.x,dy=q.y-n.y,l=Math.hypot(dx,dy)||1;c.save();c.translate(q.x-dx/l*3,q.y-dy/l*3);c.rotate(Math.atan2(dy,dx)+Math.PI/2);c.fillStyle=INK;c.fillRect(-10,-3,20,6);c.fillStyle='#ffd23f';c.fillRect(-3,-3,6,6);c.restore();}
 limb(c,n,P[3],P[4],7.5,body,su[2],5.5);
 const a=Math.atan2(h.x-n.x,-(h.y-n.y));c.save();c.translate(h.x,h.y);c.rotate(a);drawHead(c,0,0,D.r,D.c,true,D.st,D.acc);
 c.restore();
 if(age>.7)for(let i=0;i<3;i++){const b=t*5+i*TAU/3,z=Math.sin(b);c.globalAlpha=z<0?.55:1;const s=13+z*3;c.drawImage(starS('#ffd83a'),h.x+Math.cos(b)*25-s/2,h.y-24+z*6-s/2,s,s);}c.globalAlpha=1;}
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
/* большая звезда победителю и разлёт маленьких */
const _bn0=drawBanners,_bn=(c,t)=>{_bn0(c,t);};drawBanners=function(c,t){const up=G.state==='ko'&&G.A.cap;if(!up){DB(c,t);return;}c.save();c.translate(800,232);c.scale(.68,.68);c.translate(-800,-390);try{DB(c,t);}finally{c.restore();}};
const DB=function(c,t){if(!G.demo&&G.state==='ko'&&G.banner&&G.koT>.25&&G.banner.col!=='#ffffff'){const u=G.koT-.25,k=u<.22?1.35*Math.sin(u/.22*Math.PI/2):1+.35*Math.exp(-(u-.22)*9),col=G.banner.col,o=sp('big'+col,440,x=>{starP(x,196);x.lineWidth=30;x.strokeStyle=INK;x.stroke();x.fillStyle=lgrad(x,-190,170,[[0,shade(col,.5)],[.5,col],[1,shade(col,-.3)]]);x.fill();x.lineWidth=9;x.strokeStyle=shade(col,.6);x.save();x.scale(.88,.88);starP(x,196);x.stroke();x.restore();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.moveTo(-6,-150);x.lineTo(20,-62);x.lineTo(-40,-62);x.fill();}),s=330*k,fa=G.koT>2.2?Math.max(0,1-(G.koT-2.2)*3):1;
  c.save();c.globalAlpha=.9*fa;for(let i=0;i<16;i++){const a=i*2.4,d=80+u*(420+(i*97)%330)*Math.max(.35,1-u*.25),z=(26+(i*13)%30)*Math.max(0,1-u*.6);if(z<2)continue;c.save();c.translate(800+Math.cos(a)*d*1.35,400+Math.sin(a)*d*.8+u*u*60);c.rotate(a+u*4);c.drawImage(o,-z,-z,2*z,2*z);c.restore();}
  c.globalAlpha=fa;c.translate(800,372);c.rotate(Math.sin(u*7)*.05*Math.exp(-u));c.drawImage(o,-s/2,-s/2,s,s);c.restore();}
 _bn(c,t);};
(window.FH_drops=window.FH_drops||[]).push(()=>{for(const k in SPR){SPR[k].width=SPR[k].height=0;delete SPR[k];}for(const C of cars){for(const p of C.pc)if(p.cv)p.cv.width=p.cv.height=0;C.pc=C.pc.filter(p=>!p.cv);}});
window.RAG={live,draw(c,t){if(c.canvas!==cv)return;frame();if(!key)return;parts(c,0);parts(c,1);
  for(const C of cars)for(const p of C.pc){c.save();c.translate(p.x,p.y);c.rotate(p.a);if(p.cv)c.drawImage(p.cv,-p.cx,-p.h/2,p.w0,p.h);else{const im=IMG[p.im]||IMG.wheel;if(im)c.drawImage(im,-p.r,-p.r,2*p.r,2*p.r);}c.restore();}
  for(const h of hats){const im=IMG[h.k];if(!im)continue;const S=h.r*3;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.drawImage(im,-S/2,-S/2*im.naturalHeight/im.naturalWidth,S,S*im.naturalHeight/im.naturalWidth);c.restore();}
  for(const D of dolls)drawDoll(c,D,t);parts(c,2);},
 bump(x){let v=0;for(const r of RIP){const d=Math.abs(x-r.x),q=r.t*230,e=(d-q)/38;if(e>-3&&e<3)v+=r.h*Math.exp(-e*e)*Math.exp(-r.t*2.2)*Math.cos(e*1.3);}return v;},
 splash,get age(){return age;},get dolls(){return dolls;},get np(){return np;}};
/* всплеск, когда в воду падает машина */
const wasW=[0,0];const _dc=drawArena;drawArena=function(c){_dc(c);if(c.canvas!==cv||!G.A.cap||!G.cars)return;G.cars.forEach((q,i)=>{const w=q.wet||0;if(w>.12&&!(wasW[i]>.02)&&q.vy>140){if(RIP.length>7)RIP.shift();RIP.push({x:q.x,t:0,h:Math.min(40,q.vy*.05)});const k=G.A.liq.k,cc=k==='water'?'#dffaff':k==='acid'?'#d8ff70':'#ffd23f';for(let j=0;j<14;j++)part(4,q.x+R(-50,50),G.hz.wl,R(-160,160),R(-420,-140),R(4,8),R(.4,.8),cc,1200);}wasW[i]=w;});if(!key&&np&&!paused){const dt=1/60;for(let i=np-1;i>=0;i--){const p=PT[i];p.l-=dt;if(p.l<=0){PT[i]=PT[np-1];PT[np-1]=p;np--;continue;}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}parts(c,2);}};
})();
