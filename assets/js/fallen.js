/* ===== ВСЁ, ЧТО ПАДАЕТ С НЕБА =====
 Игрушки, подарки, сосульки, наковальни, валуны… Предмет — настоящее тело: падает, бьётся о землю, отскакивает, катится, плавает, его можно толкнуть машиной; потом тает.
 Живёт в G.hz.db простыми числами (хозяин шлёт гостю), случайностей в движении нет — поэтому у обоих телефонов одинаково. */
(function(){
const M=window.MECH,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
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
  if(q.boom&&o.g>1.1){dead=true;if(!G.pred&&typeof window.FH_boom==='function')FH_boom(o.x,o.y);}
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
window.FALLEN={K,SETS,add,draw,pose,pick:(skin,n)=>{const S=SETS[skin]||SETS.junk;return S[((n%S.length)+S.length)%S.length];}};
})();
