/* ===== FALL HEAD — ОБЪЁМНАЯ ЖИДКОСТЬ И ВНЕЗАПНАЯ СМЕРТЬ (картинка) =====
 Физика и время — в mech.js (FH_SD), здесь только рисование; у каждого телефона своё, в сеть ничего не уходит.
 Вода/кислота: задняя волна за машинами → толща с градиентом поверх машин → лучи, блики, пузыри → гребень с пеной → брызги и круги.
 Поверхность — бегущие волны (те же, что в физике) + пружинный ряд столбиков: по нему расходятся волны от машин.
 Качество FH_fx: 0 — всё, 1 — без лучей и бликов, 2 — толща, гребень и брызги. Холсты: один на роль, заготовлены один раз, FH_drops их забывает. */
(function(){
const M=window.MECH,S=window.FH_SD,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,hash=M.hash,sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
const fxq=()=>window.FH_fx||0;
/* ---------- заготовки ---------- */
const CV={};function role(k,w,h,f){let o=CV[k];if(o&&o.width)return o;o=CV[k]=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');x.lineJoin='round';f(x,w,h);return o;}
let GR={},GRc=null; // градиенты в координатах «от поверхности»: создаются один раз на холст
(window.FH_drops=window.FH_drops||[]).push(()=>{for(const k in CV){CV[k].width=CV[k].height=0;delete CV[k];}GR={};GRc=null;});
function grad(c,k,y0,y1,st){if(GRc!==c){GR={};GRc=c;}let g=GR[k];if(!g){g=GR[k]=c.createLinearGradient(0,y0,0,y1);for(let i=0;i<st.length;i+=2)g.addColorStop(st[i],st[i+1]);}return g;}
const bubble=()=>role('bub',32,32,x=>{x.strokeStyle='rgba(235,255,255,.95)';x.lineWidth=3;x.beginPath();x.arc(16,16,12,0,TAU);x.fillStyle='rgba(190,245,255,.28)';x.fill();x.stroke();x.fillStyle='#fff';x.fillRect(9,8,6,5);x.fillRect(8,12,3,4);});
/* ячейки Вороного, бесшовные по X и Y: f(зазор до границы, номер ячейки, x, y) → [r,g,b,a]. Считается один раз, несколько миллисекунд */
function cells(x,w,h,nx,ny,sd,sq,f){const P=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const id=i+j*nx+50;P.push([(i+.5+(hash(id*7+sd)-.5)*.95)*w/nx,(j+.5+(hash(id*13+sd)-.5)*.95)*h/ny,id]);}
 const im=x.createImageData(w,h),d=im.data,R=w/nx*2.2;let o=0;for(let y=0;y<h;y++)for(let X=0;X<w;X++,o+=4){const wx=X+Math.sin(y*TAU/h*2+X*TAU/w*3)*sq,wy=y+Math.sin(X*TAU/w*4+1)*sq;let a=1e9,b=1e9,id=0;for(const p of P){let dy=Math.abs(wy-p[1]);if(dy>h/2)dy=h-dy;if(dy>R)continue;let dx=Math.abs(wx-p[0]);if(dx>w/2)dx=w-dx;const q=dx*dx+dy*dy;if(q<a){b=a;a=q;id=p[2];}else if(q<b)b=q;}
  const c=f(Math.sqrt(b)-Math.sqrt(a),id,X,y);d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=c[3];}x.putImageData(im,0,0);}
/* блики: тонкая живая сетка света, гаснет с глубиной */
const caust=()=>role('caus',288,120,(x,w,h)=>cells(x,w,h,8,4,3,3.5,(e,id,X,y)=>{const k=cl(1-e/7,0,1),v=y/h;return [220,255,250,255*(k*k*.38+k*.07)*cl(v*5,0,1)*Math.pow(1-v,1.3)];}));
/* корка лавы в глубине: неровные тёмные плиты, между ними горят трещины */
const crust=()=>role('crust',384,168,(x,w,h)=>cells(x,w,h,7,4,11,5,(e,id,X,y)=>{const q=hash(id*3),n=hash((X>>2)+(y>>2)*97);if(e<3.2)return [255,190+60*(1-e/3.2),70,235];if(e<8){const u=(e-3.2)/4.8;return [255-90*u,120-84*u,20,205];}const dk=q<.25?.55:1;return [92+q*34+n*14,20+q*12+n*6,12,(150+q*70)*dk];}));
/* плавающая плита корки у поверхности */
const PLN=5,plate=i=>role('pl'+i,150,64,(x)=>{const w=110+i*7,P=[];for(let k=0;k<12;k++){const a=k*TAU/12,q=.86+.2*hash(k*3+i*17);P.push([75+Math.cos(a)*w*.5*q,30+Math.sin(a)*17*q]);}x.beginPath();P.forEach(p=>x.lineTo(p[0],p[1]+7));x.closePath();x.fillStyle='#ff7a14';x.fill();x.lineWidth=6;x.strokeStyle='#ffd23f';x.stroke();x.beginPath();P.forEach(p=>x.lineTo(p[0],p[1]));x.closePath();x.fillStyle='#38161a';x.fill();x.lineWidth=3;x.strokeStyle='#1c090e';x.stroke();x.save();x.clip();x.fillStyle='#5e2a26';x.fillRect(0,0,150,24);x.fillStyle='#7c3a30';x.fillRect(38,15,34,5);x.fillRect(82,19,20,4);x.strokeStyle='#ff9a2a';x.lineWidth=3;x.beginPath();x.moveTo(62+i*4,8);x.lineTo(70,26);x.lineTo(58+i*5,36);x.lineTo(66,56);x.moveTo(70,26);x.lineTo(100,31);x.lineTo(124,26);x.stroke();x.restore();});
/* ---------- вид жидкостей ---------- */
const K={
 water:{back:['rgba(34,112,186,.50)','rgba(12,44,132,.50)'],body:[0,'rgba(96,226,232,.40)',.10,'rgba(52,176,222,.44)',.42,'rgba(24,98,206,.52)',1,'rgba(8,34,128,.80)'],lit:'rgba(190,255,250,.42)',crest:'#f4ffff',foam:'#ffffff',bline:'rgba(140,220,240,.75)',drop:'#e6fdff',drop2:'#8fe4f6'},
 acid:{back:['rgba(74,150,20,.60)','rgba(16,64,10,.62)'],body:[0,'rgba(214,255,70,.62)',.10,'rgba(142,226,26,.60)',.42,'rgba(62,150,16,.66)',1,'rgba(14,66,12,.90)'],lit:'rgba(246,255,150,.55)',crest:'#fbffc0',foam:'#e6ff6a',bline:'rgba(190,255,70,.8)',drop:'#eaff80',drop2:'#a6ee2a'},
 lava:{back:['rgba(206,58,8,.96)','rgba(90,8,6,.98)'],body:[0,'rgba(255,196,48,.97)',.06,'rgba(255,128,20,.96)',.30,'rgba(214,52,10,.96)',1,'rgba(92,8,8,.98)'],lit:'rgba(255,244,160,.85)',crest:'#fff3b0',foam:'#ffd23f',bline:'rgba(255,150,40,.95)',drop:'#ffe27a',drop2:'#ff8a1a'}};
/* ---------- пружинный ряд ---------- */
const X0=-280,ST=20,N=132,hh=new Float32Array(N),hv=new Float32Array(N);
const idx=x=>cl(Math.round((x-X0)/ST),1,N-2);
function push(x,v,w){const i=idx(x),r=w||2;for(let k=-r;k<=r;k++){const j=i+k;if(j>0&&j<N-1)hv[j]+=v*(1-Math.abs(k)/(r+1));}}
function springs(dt,heavy){const n=2,d=Math.min(dt,.04)/n,C=heavy?900:3000,E=heavy?22:26,D=heavy?3.4:1.9;for(let q=0;q<n;q++){for(let i=1;i<N-1;i++)hv[i]+=((hh[i-1]+hh[i+1]-2*hh[i])*C*.5-hh[i]*E-hv[i]*D)*d;for(let i=1;i<N-1;i++){hh[i]=cl(hh[i]+hv[i]*d,-46,64);}hh[0]=hh[1];hh[N-1]=hh[N-2];}}
const lift=x=>{const u=(x-X0)/ST,i=u|0;return i<0||i>=N-1?0:hh[i]+(hh[i+1]-hh[i])*(u-i);};
/* ---------- брызги и круги ---------- */
const DN=170,dp=new Float32Array(DN*7);let dn=0;const RN=8,ring=new Float32Array(RN*4);let rn=0;
function drop(x,y,vx,vy,s,l){let i=dn<DN?dn++:(hash((x*7+y)|0)*DN)|0;i*=7;dp[i]=x;dp[i+1]=y;dp[i+2]=vx;dp[i+3]=vy;dp[i+4]=s;dp[i+5]=l;dp[i+6]=l;}
function splash(x,v,big){const y=vW,k=cl(v/700,.25,1.5),q=fxq(),n=Math.round((big?30:12)*k*[1,.7,.45][q]);push(x,v*(big?.55:.3),big?3:1);
 for(let i=0;i<n;i++){const s=i&1?1:-1,a=Math.random();drop(x+s*(8+a*46*(big?1:.4)),y-4,s*(40+a*230)*k,-(190+Math.random()*430)*k,3+Math.random()*5*(big?1.25:1),.5+Math.random()*.55);}
 const j=(rn++%RN)*4;ring[j]=x;ring[j+1]=.0001;ring[j+2]=big?1:.5;ring[j+3]=1;}
window.FH_ripple=splash;
/* ---------- время картинки ---------- */
let vW=0,vS=0,lA=null,last=0,dtF=0;const was=[0,0],wb=[0,0];
function tick(T){const n=performance.now();dtF=cl((n-last)/1000,0,.05);last=n;if(paused&&!window.FH_step)dtF=0;if(window.FH_step)dtF=window.FH_step;const h=G.hz;
 if(lA!==G.arena||h.wl-vW>60){lA=G.arena;vW=h.wl;hh.fill(0);hv.fill(0);dn=0;ring.fill(0);was[0]=was[1]=0;}
 vW+=(h.wl-vW)*Math.min(1,dtF*14);
 if(!G.sdOn)vS=0;else{const e=G.sdT-vS;vS=Math.abs(e)>.5?G.sdT:vS+dtF*(G.state==='play'?(G.timeScale||1):0)+e*.12;}
 const lava=G.A.liq.k==='lava';springs(dtF,lava);
 if(G.cars&&dtF>0&&!G.demo)for(let i=0;i<G.cars.length&&i<2;i++){const c=G.cars[i],w=c.wet||0;
  if(w>.03){if(!(was[i]>.03)&&c.vy>110)splash(c.x,c.vy,true);else if(was[i]>.35&&w<.3&&c.vy<-160)splash(c.x,-c.vy*.7,true);
   if(w<.95){const sx=c.vx;push(c.x+(sx>0?45:-45),cl(Math.abs(sx)*.02+Math.abs(c.vy)*.012,0,9),1);if(Math.abs(sx)>150&&!lava&&Math.random()<dtF*16)drop(c.x+(sx>0?52:-52),vW-4,sx*.5+Math.random()*60,-120-Math.random()*190,3+Math.random()*3,.5);}}
  was[i]=w;}
 for(let i=0;i<dn;i++){const o=i*7;dp[o+5]-=dtF;if(dp[o+5]<=0||(dp[o+3]>0&&dp[o+1]>vW+8)){if(dp[o+3]>0&&dp[o+5]>0)push(dp[o],-dp[o+4]*3,0);dn--;for(let k=0;k<7;k++)dp[o+k]=dp[dn*7+k];i--;continue;}dp[o+3]+=(lava?900:1250)*dtF;dp[o]+=dp[o+2]*dtF;dp[o+1]+=dp[o+3]*dtF;}
 for(let i=0;i<RN;i++)if(ring[i*4+1]>0){ring[i*4+1]+=dtF;if(ring[i*4+1]>1.1)ring[i*4+1]=0;}
 if(!paused&&window.FH_loop&&G.state==='play'&&!G.demo)loops();}
function loops(){const k=G.A.liq.k;if(G.sdOn&&vS>S.W){const a=cl((vS-S.W)/1.5,0,1);if(S.side(G.hz.sd))FH_loop('saw',.5*a,.9+vS*.012);else if(G.hz.sd==='ceil')FH_loop('spike',.4*a,1);else FH_loop(k==='water'?'water':'lava',.45*a,k==='acid'?1.25:1);}
 else if(k==='lava')FH_loop('lava',.14,1);
 const ms=M.M(),P=M.P();for(let i=0;i<ms.length;i++){if(ms[i].t==='belt'){FH_loop('belt',.08,.8+Math.abs(P[i].vx)/900);break;}}
 for(let i=0;i<ms.length;i++)if(ms[i].t==='beam'&&P[i].on===2){FH_loop('beam',.3*P[i].e,ms[i].skin==='lava'?.7:1);break;}}
/* ---------- границы экрана в мире ---------- */
let bx0=0,bx1=0,byb=0;
function bounds(c){if(c.canvas===cv){bx0=cam.x-W/2/cam.z-OX/SC/cam.z-16;bx1=bx0+cv.width/SC/cam.z+40;byb=cam.y+(cv.height-OY)/SC/cam.z-H/2/cam.z+10;}else{bx0=-260;bx1=1860;byb=1180;}}
const surf=(x,t)=>M.wave(x,t)-lift(x);
/* путь тела жидкости: верх по волне, низ за экраном (координаты от уровня y) */
function body(c,t,off,st){const a=Math.floor(bx0/st)*st;c.beginPath();c.moveTo(a,byb-vW+30);for(let x=a;x<=bx1+st;x+=st)c.lineTo(x,surf(x,t)+off);c.lineTo(bx1+st,byb-vW+30);c.closePath();}
function line(c,t,off,st){const a=Math.floor(bx0/st)*st;c.beginPath();for(let x=a;x<=bx1+st;x+=st)x===a?c.moveTo(x,surf(x,t)+off):c.lineTo(x,surf(x,t)+off);}
const bwave=(x,t,lv)=>lv?Math.sin(x*.0105-t*.55+1)*9+Math.sin(x*.027+t*.8)*4-13:Math.sin(x*.0092-t*1.25+1)*9+Math.sin(x*.0236+t*1.6)*4-14+Math.sin(x*.05-t*2.1)*1.5;
/* рисованная поверхность (Gemini): полоса 336+40 × 96, четыре кадра. Режем на узкие столбики по целым пикселям экрана и наклоняем каждый по волне — без швов и без лишних холстов */
const PP=k=>window.AV&&AV.pic?AV.pic(k):null,RL=300,RS=RL/336,RV={water:30,acid:11,lava:13},RF={water:7,acid:5,lava:4.5};
let lbI=null;const lbody=()=>{if(!lbI){lbI=new Image();lbI.src='assets/arena/mat_lbody.jpg';}return lbI.complete&&lbI.naturalWidth?lbI:null;};
function ribbon(c,t,k,f,ph,wd){const o=PP('l'+k);if(!o)return false;const m=c.getTransform();if(!(m.a>0))return false;const n=Math.max(8,Math.round(wd*m.a)),w=n/m.a,du=w/RS,off=t*RV[k]+ph,fr=((t*RF[k]+ph)|0)%4,xe=bx1*m.a+m.e;c.save();c.imageSmoothingEnabled=true;let X=Math.floor(bx0*m.a+m.e),x=(X-m.e)/m.a,y=f(x);
 for(;X<xe;X+=n){const x1=(X+n-m.e)/m.a,y1=f(x1),u=(((x-off)%RL)+RL)%RL/RS;c.setTransform(m.a,(y1-y)/w*m.d,0,m.d,X,m.f+y*m.d);c.drawImage(o,u,fr*96+.5,du,95,0,-13*RS,w,95*RS);x=x1;y=y1;}c.restore();return true;}
const DC={water:0,acid:2,lava:4};
/* ---------- ЗАДНИЙ слой: за машинами ---------- */
function back(c,A,t){tick(t);bounds(c);if(vW>byb+30)return;const k=A.liq.k,Q=K[k],lv=k==='lava',st=fxq()>1?40:24;c.save();c.translate(0,vW);const a=Math.floor(bx0/st)*st;
 const bot=lv&&PP('llava')&&lbody()?Math.min(70,byb-vW+30):byb-vW+30;c.beginPath();c.moveTo(a,bot);for(let x=a;x<=bx1+st;x+=st)c.lineTo(x,bwave(x,t,lv)-lift(x)*.5);c.lineTo(bx1+st,bot);c.closePath();
 c.fillStyle=grad(c,k+'b',-20,300,[0,Q.back[0],1,Q.back[1]]);c.fill();
 c.beginPath();for(let x=a;x<=bx1+st;x+=st){const y=bwave(x,t,lv)-lift(x)*.5+1.5;x===a?c.moveTo(x,y):c.lineTo(x,y);}c.lineJoin='round';c.strokeStyle=Q.bline;c.lineWidth=4;c.stroke();
 if(fxq()<2){c.globalAlpha=.4;c.lineWidth=9;c.translate(0,8);c.stroke();}
 c.restore();}
/* ---------- ПЕРЕДНИЙ слой: поверх машин ---------- */
function front(c,A,t){bounds(c);if(vW<=byb+40){const k=A.liq.k,Q=K[k],q=fxq(),lv=k==='lava',st=q>1?32:20,D=byb-vW;c.save();c.translate(0,vW);c.lineJoin='round';
 if(lv)glow(c,t,q);
 const rb=!!PP('l'+k);if(!(lv&&rb&&lbody())){body(c,t,rb?12:0,st);c.fillStyle=grad(c,k,-8,470,Q.body);c.fill();}/* толща лавы — своя непрозрачная картинка, под ней ничего не рисуем */
 if(lv)lava(c,t,q,st,D,rb);else water(c,t,q,st,D,Q,k,rb);
 rings(c,t,Q);c.restore();}
 drops(c,A);}
function water(c,t,q,st,D,Q,k,rb){const ac=k==='acid';
 if(q<1&&!rb&&D>60){ // лучи света сквозь толщу
  c.save();c.fillStyle=grad(c,k+'r',0,360,[0,ac?'rgba(250,255,170,.20)':'rgba(215,255,255,.30)',1,'rgba(200,255,255,0)']);const L=Math.min(360,D);for(let i=0;i<6;i++){const x=((i*337+t*13)%(bx1-bx0+300))+bx0-100,w=26+20*Math.sin(t*.5+i*2),y0=surf(x+w/2,t)+9;c.globalAlpha=.55+.45*Math.sin(t*.8+i*1.7);c.beginPath();c.moveTo(x,y0);c.lineTo(x+w+18,y0);c.lineTo(x+w-L*.32,L);c.lineTo(x-34-L*.32,L);c.closePath();c.fill();}c.restore();}
 if(q<2&&D>40){ // блики
  const o=caust(),w=520,hk=Math.min(190,D);c.save();if(q)c.globalAlpha=.55;const p=((t*22)%w+w)%w;for(let x=Math.floor((bx0-p)/w)*w+p;x<bx1;x+=w)c.drawImage(o,x,17+Math.sin(t*.9)*3,w,hk);c.restore();}
 // пузыри: из глубины и от утонувших машин
 {const o=bubble(),n=q>1?8:q?16:28;for(let i=0;i<n;i++){const T=2.6+hash(i*3)*3.4,u=t/T+hash(i*7+1),j=Math.floor(u),f=u-j,x=bx0+hash(i*19+j*5)*(bx1-bx0)+Math.sin(t*2.4+i)*7,dep=Math.min(D,300)*(.25+.75*hash(i*11+j));const y=dep*(1-f)+4;if(y<surf(x,t)+7)continue;const s=(3+hash(i*5+j*3)*8)*(.6+f*.5);c.globalAlpha=cl(f*4,0,1)*.75;c.drawImage(o,x-s,y-s,2*s,2*s);}
  if(G.cars)for(let ci=0;ci<G.cars.length;ci++){const car=G.cars[ci];if(!(car.wet>.3))continue;const m=q>1?4:9,dy=car.y-vW;for(let i=0;i<m;i++){const u=t*(1+hash(i)*.7)+i*.31+ci*.5,f=u-Math.floor(u),x=car.x+(hash(i*7+Math.floor(u)*3)-.5)*92+Math.sin(t*5+i)*4,y=dy+22-f*(dy+30);if(y<surf(x,t)+5)continue;const s=3+hash(i+Math.floor(u))*6;c.globalAlpha=.85;c.drawImage(o,x-s,y-s,2*s,2*s);}}
  c.globalAlpha=1;}
 if(rb){if(ac&&q<2)bursts(c,t,q,k);ribbon(c,t,k,x=>surf(x,t),0,q>1?48:32);if(ac&&q<2){c.fillStyle=grad(c,'mist',-90,0,[0,'rgba(170,255,60,0)',1,'rgba(180,255,70,.20)']);c.fillRect(bx0,-90,bx1-bx0,92);}return;}
 // пока картинка не загрузилась — гребень кодом: светлая кромка внутри → белая линия → хлопья пены на верхушках
 line(c,t,9,st);c.strokeStyle=Q.lit;c.lineWidth=15;c.stroke();
 line(c,t,1,st);c.strokeStyle=Q.crest;c.lineWidth=4.5;c.stroke();
 if(q<2){c.save();c.translate(0,17);c.setLineDash(ac?[14,30,7,24]:[42,58,18,46]);c.lineDashOffset=-t*30;c.globalAlpha=.55;c.lineWidth=3;c.stroke();c.restore();}
 c.fillStyle=Q.foam;const F=q>1?64:ac?26:34,o=((t*(ac?9:24))%F+F)%F,a=Math.floor((bx0-o)/F),sh=Math.floor(t*(ac?9:24)/F);c.beginPath();for(let i=a;i*F+o<bx1;i++){const h=hash(i-sh),x=i*F+o+h*18,z=surf(x,t),top=cl(-z*.5,0,6)+Math.min(9,Math.abs(lift(x))*.4);if(h<.38&&top<4)continue;const w=(ac?6:9)+h*13+top*1.6,e=2+h*2+top*.42;for(let k=-1;k<=1;k++){const X=x+k*w*.72,y=surf(X,t);c.rect(X-w*.42,y-(k?e*.62:e)-1,w*.84,(k?e*.62:e)+3);}}c.fill();
 if(ac&&q<2){c.fillStyle=grad(c,'mist',-90,0,[0,'rgba(170,255,60,0)',1,'rgba(180,255,70,.20)']);c.fillRect(bx0,-90,bx1-bx0,92);bursts(c,t,q,k);}}
function lava(c,t,q,st,D,rb){const lb=lbody(),o=lb||crust(),w=lb?RL:640,th=lb?RL*lb.height/lb.width:280;
 if(D>14){c.save();c.beginPath();const a=Math.floor(bx0/40)*40;c.moveTo(a,D+30);for(let x=a;x<=bx1+40;x+=40)c.lineTo(x,surf(x,t)+(rb?11:17));c.lineTo(bx1+40,D+30);c.closePath();c.clip();const p=((t*9)%w+w)%w,yy=(rb?-8:16)+Math.sin(t*.5)*4;for(let x=Math.floor((bx0-p)/w)*w+p;x<bx1;x+=w)for(let y=yy;y<D+20;y+=th)c.drawImage(o,x,y,w+.7,th+.7);
  c.globalAlpha=1;c.fillStyle=grad(c,'ldp',30,420,[0,'rgba(50,4,10,0)',1,'rgba(38,3,12,.72)']);c.fillRect(bx0,20,bx1-bx0,D+10); // вглубь темнее
c.restore();}
 if(rb){bursts(c,t,q,'lava');ribbon(c,t,'lava',x=>surf(x,t),0,q>1?48:32);embers(c,t,q);return;}
 line(c,t,7,st);c.strokeStyle='rgba(255,226,96,.8)';c.lineWidth=16;c.stroke();line(c,t,1,st);c.strokeStyle='#fff6c8';c.lineWidth=5;c.stroke();
 // плиты корки качаются на волнах
 const F=q>1?210:138,d=((t*11)%F+F)%F,i0=Math.floor((bx0-d)/F);for(let i=i0;i*F+d<bx1+80;i++){const id=i-Math.floor(t*11/F);if(hash(id*11)<.22)continue;const x=i*F+d+hash(id*7)*44,y=surf(x,t),a=(surf(x+34,t)-surf(x-34,t))/68,s=.5+hash(id*3)*.75,o2=plate(((id%PLN)+PLN)%PLN);c.save();c.translate(x,y+11);c.rotate(a+Math.sin(t*.8+id)*.05);c.drawImage(o2,-75*s,-32*s,150*s,64*s);c.restore();}
 bursts(c,t,q,'lava');embers(c,t,q);}
/* искры-угольки */
function embers(c,t,q){const n=q>1?8:q?18:34;for(let i=0;i<n;i++){const T=1.5+hash(i*3)*2.2,u=t/T+hash(i*5),j=Math.floor(u),f=u-j,x=bx0+hash(i*23+j*7)*(bx1-bx0)+Math.sin(t*2+i*2)*16*f,y=-f*(120+hash(i+j)*170),s=(2+hash(i*9+j)*3.4)*(1-f*.6);c.globalAlpha=(1-f)*.95;c.fillStyle=i%3?'#ff9a2a':'#fff0a0';c.beginPath();c.arc(x,y,s,0,TAU);c.fill();}c.globalAlpha=1;}
/* пузырь вздувается у поверхности и лопается каплями */
function bursts(c,t,q,k){const o=PP('ldrops');if(!o)return;const n=q>1?3:7,sx=DC[k]*32;for(let i=0;i<n;i++){const T=1.7+hash(i*5+2)*1.6,u=t/T+i*.37,j=Math.floor(u),f=u-j,x=bx0+60+hash(i*31+j*13)*(bx1-bx0-120),r=(9+hash(i+j*3)*15),y=surf(x,t);
 if(f<.62){const z=r*sm(f/.62);c.drawImage(o,sx,0,32,32,x-z*1.15,y-z*.75,z*2.3,z*2.3);}
 else{const g=(f-.62)/.38;c.globalAlpha=1-g;for(let e=0;e<5;e++){const z=hash(e*3+j+i*7),s=(e-2)/2+(z-.5)*.5,s2=(3.4+z*3.4)*(1-g*.4);c.drawImage(o,sx+32,0,32,32,x+s*r*(1+g*2)-s2,y-r*.8-g*(25+z*150)+g*g*(80+z*70)-s2,2*s2,2*s2);}c.globalAlpha=1;}}}
/* зарево: свет лавы на породе, машинах и воздухе */
function glow(c,t,q){const hg=q>1?110:190;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.82+.18*Math.sin(t*2.3);c.fillStyle=grad(c,'gl'+hg,-hg,10,[0,'rgba(255,90,10,0)',.6,'rgba(255,96,14,.16)',1,'rgba(255,140,30,.48)']);c.fillRect(bx0,-hg,bx1-bx0,hg+12);
 if(q<2&&G.cars){const o=glowSpr('#ff7a1a');for(const car of G.cars){const d=vW-car.y;if(d>-40&&d<210){c.globalAlpha=.75*(1-Math.max(0,d)/210);c.drawImage(o,car.x-95,car.y-vW-28,190,110);}}}c.restore();}
function rings(c,t,Q){c.strokeStyle=Q.crest;for(let i=0;i<RN;i++){const o=i*4,a=ring[o+1];if(!(a>0))continue;const f=a/1.1,y=surf(ring[o],t)+3;for(let k=0;k<2;k++){const g=f-k*.18;if(g<=0)continue;c.globalAlpha=(1-f)*.85;c.lineWidth=4*(1-f)+1.5;c.beginPath();c.ellipse(ring[o],y,(20+150*g)*ring[o+2],(5+17*g)*ring[o+2],0,0,TAU);c.stroke();}}c.globalAlpha=1;}
/* брызги: рисованные капли, летят остриём назад */
function drops(c,A){if(!dn)return;const o=PP('ldrops');if(!o)return;const sx=DC[A.liq.k]*32,m=c.getTransform();for(let i=0;i<dn;i++){const q=i*7,f=dp[q+5]/dp[q+6],s=dp[q+4]*(.6+.6*f)*1.35,vx=dp[q+2],vy=dp[q+3],v=Math.hypot(vx,vy);if(v<150){c.drawImage(o,sx,0,32,32,dp[q]-s,dp[q+1]-s,2*s,2*s);continue;}const a=vx/v*s,b=vy/v*s;/* остриё (−y картинки) смотрит против скорости */c.setTransform(m.a*b,-m.d*a,m.a*a,m.d*b,m.a*dp[q]+m.e,m.d*dp[q+1]+m.f);c.drawImage(o,sx+32,0,32,32,-1,-1.25,2,2.5);}c.setTransform(m);}
/* ================= ВНЕЗАПНАЯ СМЕРТЬ ================= */
const SAWK=1.4;
const bigSaw=()=>role('saw',Math.ceil((2*S.R+30)*SAWK),Math.ceil((2*S.R+30)*SAWK),(x,w)=>{const R=S.R;x.scale(SAWK,SAWK);x.translate(w/2/SAWK,w/2/SAWK);const n=22,TP=e=>{x.beginPath();for(let i=0;i<n;i++){const a=i*TAU/n,q=TAU/n;x.lineTo(Math.cos(a)*(R-30+e),Math.sin(a)*(R-30+e));x.lineTo(Math.cos(a+q*.34)*(R-20+e),Math.sin(a+q*.34)*(R-20+e));x.lineTo(Math.cos(a+q*.80)*(R+6+e),Math.sin(a+q*.80)*(R+6+e));x.lineTo(Math.cos(a+q*.86)*(R-22+e),Math.sin(a+q*.86)*(R-22+e));}x.closePath();};
 TP(0);let g=x.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#dfe6f4');g.addColorStop(.35,'#8e98ae');g.addColorStop(.5,'#6b7489');g.addColorStop(.65,'#99a3b8');g.addColorStop(1,'#4d5568');x.fillStyle=g;x.fill();x.lineWidth=7;x.strokeStyle=INK;x.stroke();
 x.save();TP(-6);x.clip();x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.7)';TP(-7);x.stroke();x.restore(); // острая светлая кромка
 g=x.createRadialGradient(0,0,20,0,0,R-34);g.addColorStop(0,'#5c657a');g.addColorStop(.75,'#7a849a');g.addColorStop(1,'#a9b3c8');x.fillStyle=g;x.beginPath();x.arc(0,0,R-42,0,TAU);x.fill();x.lineWidth=3;x.strokeStyle='rgba(18,18,30,.55)';x.stroke();
 for(const q of [.68,.56,.44]){x.beginPath();x.arc(0,0,R*q,0,TAU);x.lineWidth=2;x.strokeStyle='rgba(18,20,34,.22)';x.stroke();}
 for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6);x.beginPath();x.moveTo(R*.36,-13);x.lineTo(R*.66,-24);x.lineTo(R*.70,18);x.lineTo(R*.38,14);x.closePath();x.fillStyle='#1a1b28';x.fill();x.lineWidth=3;x.strokeStyle='rgba(230,238,255,.35)';x.stroke();x.restore();}
 x.beginPath();x.arc(0,0,R*.27,0,TAU);x.fillStyle='#c9242e';x.fill();x.lineWidth=6;x.strokeStyle=INK;x.stroke();x.beginPath();x.arc(0,0,R*.21,0,TAU);x.lineWidth=5;x.strokeStyle='#ff7a6a';x.stroke();
 for(let i=0;i<6;i++){const a=i*TAU/6+.4;circ(x,Math.cos(a)*R*.19,Math.sin(a)*R*.19,6,'#ffd23f',2.5);}circ(x,0,0,15,'#ffd23f',4.5);circ(x,0,0,5,'#14141f',0);
 // запёкшаяся ржавчина и царапины
 x.globalAlpha=.35;x.strokeStyle='#ffffff';x.lineWidth=2;for(let i=0;i<14;i++){const a=hash(i)*TAU,r=R*(.45+.32*hash(i+40));x.beginPath();x.arc(0,0,r,a,a+.18+.3*hash(i+9));x.stroke();}});
function saws(c,A,t){const f=S.sawX(vS),y=S.sawY(A),R=S.R,P=window.AV&&AV.pic,bs=P&&P('bigsaw'),o=bs||bigSaw(),D=bs?2*R+14:(2*R+30),u=vS-S.W,ar=G.arena;c.save();if(ar.hole)c.clip(ar.hole);
 for(const s of [-1,1]){const x=s<0?f-R:1600-f+R,w=s<0?(A.sx||4)-30:1630-(A.sx||4),l=Math.min(w,x),L=Math.abs(x-w);
  // телескопическая штанга
  if((s<0?x>w:x<w)&&!(window.GEAR&&GEAR.girder(c,w,y,x,y,70))){c.fillStyle=INK;c.fillRect(l,y-31,L,62);c.fillStyle='#565e72';c.fillRect(l,y-25,L,50);c.fillStyle='#8b94a8';c.fillRect(l,y-25,L,15);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(l,y-22,L,4);c.fillStyle='rgba(10,10,24,.35)';c.fillRect(l,y+12,L,13);for(let q=0;q<L;q+=74){const X=s<0?w+q:w-q;c.fillStyle=INK;c.fillRect(X-9,y-37,18,74);c.fillStyle='#ffd23f';c.fillRect(X-5,y-33,10,66);}}
  c.save();c.translate(x,y);c.rotate(-s*t*(u>0?9.5:3));c.drawImage(o,-D/2,-D/2,D,D);c.restore();
  // вращающийся блик, чтобы читалась скорость
  c.save();c.translate(x,y);c.rotate(.9);c.globalAlpha=.17;c.fillStyle='#fff';for(let k=0;k<2;k++){c.rotate(Math.PI);c.beginPath();c.moveTo(0,0);c.arc(0,0,R-34,-.24,.24);c.closePath();c.fill();}c.restore();
  if(u>0){c.fillStyle='#ffd98a';for(const Y of [y-R+4,y+R-6]){const n=fxq()>1?4:9;for(let i=0;i<n;i++){const v=t*(2.4+hash(i)*2)+hash(i*7+(s+1)*3),j=Math.floor(v),g=v-j,X=x+(hash(i*5+j)-.5)*70-s*g*(120+hash(i+j)*150),yy=Y+(Y<y?1:-1)*(g*50-g*g*(Y<y?-120:40)),z=5*(1-g);c.fillStyle=i%3?'#ffc04a':'#fff6d0';c.fillRect(X-z,yy-z*.5,2*z,z);}}}}
 c.restore();}
/* потолок с шипами: плита на гидравлике, свой вид у замка, каньона и снежной долины */
const CK={ny_castle:['#54688f','#2d3c62','#e6f4ff','#7fb4ee','#9fd8ff'],canyon:['#8a5226','#4a2610','#ffe9c0','#c07a34','#ffb347'],valley:['#6d9fd6','#33598f','#ffffff','#86c4ff','#dff4ff']};
const TW=192,ceilT=k=>role('ceil_'+k,TW*2,152*2,x=>{const [a,b,hi,md,tr]=CK[k]||CK.ny_castle;x.scale(2,2);
 let g=x.createLinearGradient(0,0,0,100);g.addColorStop(0,b);g.addColorStop(1,a);x.fillStyle=g;x.fillRect(0,0,TW,100);
 x.fillStyle='rgba(8,8,24,.45)';for(let r=0;r<3;r++){x.fillRect(0,r*30+4,TW,3);for(let q=0;q<4;q++)x.fillRect(((q+(r&1)*.5)*48)%TW,r*30+4,3,30);}x.fillStyle='rgba(255,255,255,.16)';for(let r=0;r<3;r++)x.fillRect(0,r*30+8,TW,3);
 for(let i=0;i<4;i++){const X=24+i*48;x.beginPath();x.moveTo(X-19,104);x.lineTo(X+19,104);x.lineTo(X,148);x.closePath();g=x.createLinearGradient(X-19,0,X+19,0);g.addColorStop(0,hi);g.addColorStop(.45,md);g.addColorStop(1,b);x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.moveTo(X-11,107);x.lineTo(X-5,107);x.lineTo(X-2,132);x.fill();}
 x.fillStyle=INK;x.fillRect(0,88,TW,20);x.fillStyle='#ffd23f';x.fillRect(0,92,TW,12);x.fillStyle=INK;for(let i=0;i<8;i++){x.beginPath();x.moveTo(i*24,104);x.lineTo(i*24+12,104);x.lineTo(i*24+24,92);x.lineTo(i*24+12,92);x.fill();}x.fillStyle=tr;x.fillRect(0,85,TW,3);});
function ceil(c,A,t){const y=S.ceilY(vS),u=vS-S.W,gm=window.AV&&AV.pic('ceil'),o=gm||ceilT(A.key),j=0;c.save();if(G.arena.hole)c.clip(G.arena.hole);
 // тень от плиты
 c.save();c.translate(0,y);c.fillStyle=grad(c,'csh',0,90,[0,'rgba(5,4,18,.5)',1,'rgba(5,4,18,0)']);c.fillRect(-20,-20,1640,110);c.restore();
 if(gm){c.imageSmoothingEnabled=true;const w=122,h=w*gm.height/gm.width;for(let x=-24;x<1624;x+=w-3)c.drawImage(gm,x+j,y-h+5,w,h);}else for(let x=-64;x<1624;x+=TW)c.drawImage(o,x+j,y-146,TW+1,152);
 const top=A.yT-10,hT=y-146-top;if(hT>0){c.fillStyle='#14131f';c.fillRect(-20,top,1640,hT+1);c.fillStyle='rgba(255,255,255,.05)';for(let yy=y-170;yy>top;yy-=26)c.fillRect(-20,yy,1640,3);for(let i=0;i<4;i++){const x=300+i*333;if(gm&&GEAR.girder(c,x,top,x,y-138,52))continue;c.fillStyle=INK;c.fillRect(x-24,top,48,hT);c.fillStyle='#6b7489';c.fillRect(x-18,top,36,hT);c.fillStyle='#c9d2e2';c.fillRect(x-14,top,9,hT);c.fillStyle='rgba(10,10,24,.4)';c.fillRect(x+7,top,11,hT);c.fillStyle=INK;c.fillRect(x-32,y-164,64,20);c.fillStyle='#ffd23f';c.fillRect(x-28,y-160,56,12);}}
 const on=Math.floor(t*6)&1;if(!gm)for(let i=0;i<8;i++){const x=212+i*168;circ(c,x,y-68,8,(i&1)^on?'#ff3b30':'#5a1216',3);}
 if(u>0&&fxq()<2)for(let i=0;i<14;i++){const v=t*(1.1+hash(i)*.8)+hash(i*9),k=Math.floor(v),g=v-k,x=190+hash(i*17+k*5)*1220,z=2+hash(i+k)*4;c.globalAlpha=1-g;c.fillStyle=i&1?'#b9b2c6':'#ffd98a';c.fillRect(x-z,y-20+g*g*260-z,2*z,2*z);}
 c.restore();}
/* сцена до машин: штанги/пилы идут поверх механизмов, но под водителями не прячемся — рисуем впереди */
// предупреждений нет: вода, лава, пилы и потолок приходят сами
/* сходящиеся стены: с шипами или лазерные */
function wall(c,A,t){const f=S.sawX(vS),y0=A.yT-20,y1=A.yB+60;c.save();if(G.arena.hole)c.clip(G.arena.hole);for(const s of [-1,1]){c.save();c.translate(s<0?f:1600-f,0);if(s>0)c.scale(-1,1);
  if(G.hz.sd==='swall'){const q=window.GEAR&&wIm();const h=250;c.save();const pt=wPat(c,A);c.fillStyle='#14141f';c.fillRect(-1000,y0,940,y1-y0);if(pt){c.fillStyle=pt;c.fillRect(-1000,y0,960,y1-y0);c.fillStyle='rgba(6,5,18,.38)';c.fillRect(-1000,y0,960,y1-y0);}if(q){const w=h*q.width/q.height;for(let y=y0;y<y1;y+=h-2)c.drawImage(q,-w+6,y,w,h);}c.restore();}
  else{c.fillStyle='rgba(120,0,20,.32)';c.fillRect(-1000,y0,1000,y1-y0);c.globalCompositeOperation='lighter';for(const [w,col] of [[46,'rgba(255,40,60,.16)'],[20,'rgba(255,50,70,.5)'],[6,'#fff']]){const k=w*(1+.1*Math.sin(t*38+s));c.fillStyle=col;c.fillRect(-k/2,y0,k,y1-y0);}c.fillStyle='rgba(255,120,130,.5)';for(let i=0;i<9;i++){const y=y0+((i*97+t*160)%(y1-y0));c.fillRect(-160+((i*53)%120),y,2,46);}}
  c.restore();}c.restore();}
/* за шипами — та же порода, что и вокруг арены, а не чёрная пустота */
let wP=null,wPk='';function wPat(c,A){const im=window.AV&&AV.mat&&AV.mat(A.mat);if(!im)return null;if(wPk!==A.mat){wPk=A.mat;wP=c.createPattern(im,'repeat');try{wP.setTransform(new DOMMatrix().scale(.74));}catch(e){}}return wP;}
let wI=null;const wIm=()=>{if(!wI){wI=new Image();wI.src='assets/arena/m_wallsp.png';}return wI.complete&&wI.naturalWidth?wI:null;};
window.LIQ={back,front,sd(c,A,t){if(!S.on()||c.canvas!==cv)return;if(G.hz.sd==='saws')saws(c,A,t);else if(G.hz.sd==='ceil')ceil(c,A,t);else if(G.hz.sd==='swall'||G.hz.sd==='lwall')wall(c,A,t);},get y(){return vW;},surf,splash};
})();
