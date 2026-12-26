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
 magnet:{im:'w_magnet',kind:'top',z:'hood',w:40,foot:[1,126,160],muz:[199,60],lv:1},
 flame:{im:'w_flame',kind:'top',z:'hood',w:60,foot:[30,106,113],muz:[199,48],lv:1},
 shotgun:{im:'w_shotgun',kind:'top',z:'hood',w:58,foot:[70,182,193],muz:[333,72],lv:1},
 cryo:{im:'w_cryo',kind:'top',z:'hood',w:54,foot:[41,145,212],muz:[325,88],lv:1},
 harpoon:{im:'w_harpoon',kind:'top',z:'hood',w:56,foot:[46,156,192],muz:[380,67],lv:1},
 glove:{im:'w_glove',kind:'top',z:'hood',w:50,foot:[36,144,203],muz:[275,88],lv:1},
 rail:{im:'w_rail',kind:'top',z:'hood',w:66,foot:[34,148,193],muz:[372,79],lv:1},
 snowgun:{im:'w_snowgun',kind:'top',z:'hood',w:50,foot:[19,193,222],muz:[259,112],lv:1},
 icer:{im:'w_icer',kind:'top',z:'hood',w:60,foot:[47,146,215],muz:[330,99],lv:1},
 caneh:{im:'w_caneh',kind:'top',z:'hood',w:56,foot:[9,149,187],muz:[277,69],lv:1},
 salute:{im:'w_salute',kind:'top',z:'deck',w:36,foot:[8,195,217],muz:[117,8],lv:1},
 rocketl:{im:'w_rocketl',kind:'top',z:'deck',w:44,foot:[30,140,160],muz:[199,78],lv:1},
 tesla:{im:'w_tesla',kind:'top',z:'deck',w:40,foot:[41,166,230],muz:[335,108],lv:1},
 sticky:{im:'w_sticky',kind:'top',z:'deck',w:50,foot:[41,153,210],muz:[326,82],lv:1},
 shieldgen:{im:'w_shieldgen',kind:'top',z:'deck',w:40,foot:[23,236,266],muz:[132,120]},
 emp:{im:'w_emp',kind:'top',z:'deck',w:44,foot:[13,153,278],muz:[240,110],lv:1},
 wings:{im:'w_wings',kind:'top',z:'rear',w:60,foot:[48,184,127],muz:[100,60]},
 mines:{im:'w_mine',kind:'top',z:'rear',w:30,foot:[45,155,113],muz:[100,60]},
 oil:{im:'w_oil',kind:'top',z:'rear',w:38,foot:[40,130,207],muz:[300,190],mir:1},
 flail:{im:'w_flailb',kind:'top',z:'rear',w:26,foot:[23,131,163],muz:[126,50],mir:1},
 booster:{im:'w_booster',kind:'rear',w:44,side:[3,47,92],foot:[60,170,136],muz:[190,76],mir:1},
 jet:{im:'w_jet',kind:'rear',w:40,side:[8,48,126],foot:[60,190,170],muz:[118,215],mir:1},
 ram:{im:'w_ram',kind:'front',w:52,side:[3,38,116],foot:[5,80,132],muz:[123,71]},
 drill:{im:'w_drill',kind:'front',w:58,side:[3,28,96],foot:[10,88,117],muz:[97,60]},
 saw:{im:'saw_mount',kind:'front',w:WART.saw.mount[0]*WART.saw.s,side:[20,84,190],foot:[18,101,193],muz:[210,112],ex:'disc'},
 hammer:{im:'hammer_base',kind:'top',z:'hood',w:WART.hammer.size[0]*WART.hammer.s,foot:[21,128,229],muz:[75,188],ex:'hammer_arm',lv:1},
 '#turret':{im:'w_turret',kind:'top',z:'deck',w:38,foot:[1,136,147],muz:[199,56],lv:1},
 '#mini':{im:'w_turret',kind:'top',z:'hood',w:44,foot:[1,136,147],muz:[199,56],lv:1},
 '#mirror':{kind:'top',z:'hood',w:26,iw:26,ih:62,foot:[8,18,62],muz:[13,20]}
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
   const c0=(pen+r.rough*2.2+Math.max(0,r.gap-5)*2.6+Math.abs(r.sl)*14+r.miss*9+Math.abs(x-pref)*0.22+((z==='hood')!==(x>hx)?(z==='rear'?40:22):0)+(thin?7:0)+Math.max(0,hy-6-r.m.y)*0.8+Math.max(0,P.xl-b0-6)*0.35+(1-sc)*70)+frail(P,r.m.x,r.m.y);L.push([c0,r,4]);}}
 bestOf(0);
 // на обычных местах всё время что-то мешает — ищем по всему контуру, вместе с выступами
 if(bc>70){const z0=s.z||(s.kind==='front'?'hood':'rear'),z=(ZN[type]||{})[k]||(ZN[type]||{})[z0]||z0,px=s.kind==='front'?P.xr:s.kind==='rear'?P.xl:z==='hood'?Math.min(P.xr-28,hx+48):z==='deck'?(P.xl+hx)/2-6:P.xl+18;
  for(const [c0,q] of contour(P).map(q=>[24+Math.abs(q[0]-px)*0.25+Math.max(0,hy-6-q[1])*0.5+(q[2]==='h'?40:q[2]==='t'?0:16)+Math.max(0,q[1]-hy-45)*0.5+frail(P,q[0],q[1]),q]).sort((a,b)=>a[0]-b[0])){if(c0>=bc)break;const m=place(P,k,q);if(m)tryIt({m},c0+overlapCost(P,m,occ,4)+blocked(P,m)+(1-m.s*shape(k).iw/s.w)*50);}}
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
function get(type,k,occ,okey,fix){const key=type+'|'+k+'|'+(okey||'')+'|'+(fix?fix[0]+','+fix[1]:'');let m=MC.get(key);if(m&&(m.real||window.FH_SRV))return m;window.FH_solves=(window.FH_solves||0)+1;m=solve(type,k,occ||[],fix);if(MC.size>1500)MC.clear();MC.set(key,m);return m;}
// что стоит на машине и где; занятые места не пересекаются
/* бой на сервере: картинок там нет, поэтому каждый телефон сам считает места своего оружия и отдаёт готовые числа */
const NUM=['x','y','rot','s','mir','ox','oy'];
function pack(type,lo){const o={};try{const u=lo&&lo.up||{},g=lo&&lo.g||null,U=u.ug||{},car={type,d:CARS[type],gadget:g,turret:!!U.turret,mirror:!!U.mirror,wpl:safe(u.wpl)};if(!car.d||!car.d.sprite)return o;
 for(const k of [g,'#cannon','#saw','#rocket','#mini',U.turret?'#turret':0,U.mirror?'#mirror':0]){if(!k||!S[k])continue;const m=mount(car,k),q={mode:m.mode,top:!!m.top};for(const n of NUM)q[n]=Math.round(m[n]*1e4)/1e4;q.box=m.box.map(v=>Math.round(v*10)/10);o[k]=q;}}catch(e){}return o;}
function unpack(o){const r={};if(o&&typeof o==='object')for(const k in o){const m=o[k];if(!S[k]||!m||!NUM.every(n=>Number.isFinite(m[n]))||!Array.isArray(m.box))continue;const q={k,mode:String(m.mode),top:!!m.top,real:true,br:[],box:m.box.slice(0,4).map(Number)};for(const n of NUM)q[n]=m[n];r[k]=q;}return r;}
function mount(car,k){if(window.FH_SRV&&G&&G.loadout){const L=G.loadout[car.idx],m=L&&L.mt&&L.mt[k];if(m)return m;}const g=car.gadget&&S[car.gadget]?car.gadget:null,fx=fixOf(car,k);if(k===g||!g&&k==='#turret')return get(car.type,k,null,'',fx);
 const base=g?[mount(car,g)]:[];if(k!=='#turret'&&car.turret)base.push(mount(car,'#turret'));if(k!=='#turret'&&k!=='#mirror'&&car.mirror)base.push(mount(car,'#mirror'));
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
 if(k==='#mirror')mirrorDraw(c,car);
 else if(k==='saw'||k==='#saw'){if(IMG.saw_disc)sawDraw(c,car,m,k==='saw'?(car.sawRot||0):t*24,k==='saw'?car.sawExt:0,k==='#saw'||car.sawSpin>15);}
 else if(k==='hammer'){spr(c,m,im);const W0=WART.hammer,arm=IMG.hammer_arm;const [jx,jy]=loc(m,W0.joint[0],W0.joint[1]);const s0=m.s;c.translate(jx,jy);c.imageSmoothingEnabled=true;c.rotate(m.rot+(car.hamTh||0));const dr=()=>c.drawImage(arm,-W0.joint[0]*s0,-W0.joint[1]*s0,W0.size[0]*s0,W0.size[1]*s0);
  if(car.hamSwing){c.save();c.globalAlpha=0.35;c.rotate(-0.25);dr();c.restore();}dr();}
 else if(k==='caneh'){const e=(car.glExt||0)*85,A=IMG.w_caneh_a,B=IMG.w_caneh_b;if(e>2&&A&&B){const an=aimA(car,k,90,0.65)-bodyAng(car),ex=e*Math.cos(an),ey=e*Math.sin(an),[x0,y0]=loc(m,80,92);c.beginPath();c.moveTo(x0,y0);for(let i=1;i<=8;i++)c.lineTo(x0+ex*i/8,y0+ey*i/8+(i%2?-6:6));c.strokeStyle='#3a3f4d';c.lineWidth=7;c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.save();c.translate(ex,ey);spr(c,m,A);c.restore();spr(c,m,B);}else spr(c,m,im);} // трость вылетает на пружине, лафет стоит
 else if(k==='glove'){const cut=103,e=(car.glExt||0)*70;if(e>2){const A=aimA(car,k,90,0.65)-bodyAng(car),ex=e*Math.cos(A),ey=e*Math.sin(A),[x0,y0]=loc(m,150,88);c.beginPath();c.moveTo(x0-3,y0);for(let i=1;i<=8;i++)c.lineTo(x0+ex*i/8,y0+ey*i/8+(i%2?-7:7));c.strokeStyle='#3a3f4d';c.lineWidth=7;c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.save();c.translate(ex,ey);spr(c,m,im,0,[cut,im.width]);c.restore();spr(c,m,im,0,[0,cut]);}else spr(c,m,im);}
 else if(k==='wings'){c.save();if(!car.grounded&&G&&G.cars&&G.cars.includes(car))c.rotate(Math.sin(t*14)*0.03);spr(c,m,im);c.restore();}
 else spr(c,m,im);
 // эффекты у дула
 if(k==='booster'||k==='#rocket'){if(k==='#rocket'||car.boostT>0){const [x,y]=loc(m,s.muz[0],s.muz[1]);jetFire(c,x-4,y,-1,0);}}
 else if(k==='jet'&&car.jetT>0){const [x,y]=loc(m,118,225);jetFire(c,x,y,0,1);}
 else if(k==='rail'&&car.railC>0){const [x,y]=loc(m,s.muz[0],s.muz[1]);c.globalCompositeOperation='lighter';circ(c,x,y,8+Math.random()*6,'rgba(120,210,255,.8)',0);}
 else if(k==='tesla'&&Math.random()<0.25){const [x,y]=loc(m,200,30);c.strokeStyle='#bfe9ff';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+rnd(-14,14),y-14);c.stroke();}
 else if((k==='#turret'&&car.turF>0)||(k==='#mini'&&car.mgT>0.04)){const [x,y]=loc(m,s.muz[0],s.muz[1]);circ(c,x+2,y,6,'#fff2a8',0);}
 c.restore();}
function mirrorDraw(c,car){const n=car.mirrorN||3;c.save();c.translate(-1,0);rrect(c,-4,-30,10,30,3,'#5a6070',2.5);
 c.beginPath();c.moveTo(-12,-58);c.lineTo(12,-62);c.lineTo(14,-28);c.lineTo(-10,-26);c.closePath();const gr=c.createLinearGradient(-12,-60,14,-28);gr.addColorStop(0,'#eaffff');gr.addColorStop(0.5,'#8fd8ff');gr.addColorStop(1,'#3a7fc0');c.fillStyle=gr;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
 c.strokeStyle='rgba(30,40,60,.8)';c.lineWidth=1.5;if(n<=2){c.beginPath();c.moveTo(-6,-56);c.lineTo(2,-44);c.lineTo(-2,-34);c.stroke();}if(n<=1){c.beginPath();c.moveTo(10,-58);c.lineTo(4,-46);c.lineTo(11,-32);c.stroke();}c.restore();}
const has=k=>S[k]&&(!S[k].im||IMG[S[k].im]);
/* слой: under — до кузова, mid — после кузова под шлемом, over — поверх всего */
function draw(c,car,t,layer){const d=car.d,g=car.gadget;if(!d.sprite)return;
 if(layer==='under'){if(g==='spring'&&IMG.w_spring){const b=belly(car.type),m=bodyMap(car,b.x,b.y,true),mx=clamp(b.g-m[1]-1,5,18),e=car.springT>0?36:mx;c.imageSmoothingEnabled=true;c.drawImage(IMG.w_spring,m[0]-b.w/2,m[1],b.w,e);}
  if(car.pKind==='minigun'&&car.pT>0&&has('#mini')){const up=Math.min(1,(2.5-car.pT)*6);if(up<1){c.save();c.translate(0,(1-up)*22);item(c,car,'#mini',t);c.restore();}}}
 const fr=k=>k==='saw'||k==='hammer'||k==='drill'||k==='ram'||k==='#saw';const L=[];
 if(car.turret)L.push('#turret');if(car.mirror&&G&&!G.demo&&G.cars&&G.cars.includes(car)||car.mirror&&car.shot)L.push('#mirror');
 if(car.pKind==='minigun'&&car.pT>0&&(2.5-car.pT)*6>=1)L.push('#mini');
 if(g&&S[g])L.push(g);const w=car.weapon;if(w==='cannon'&&g!=='cannon')L.push('#cannon');if(w==='rocket'&&g!=='booster')L.push('#rocket');if(w==='saw'&&g!=='saw')L.push('#saw');
 // оружие нигде не проходит сквозь рога и трубы, поэтому рисуется целиком перед кузовом
 if(layer==='under')return;for(const k of L)if(has(k)&&layer===(fr(k)?'over':'mid'))item(c,car,k,t);}
window.FHW={pack,unpack,S,aim,aimA,get,mount,muz,muzDef,sync,draw,prof,belly,bodyMap,pt,item,has,clear(){MC.clear();RM.clear();},
 places,safe,rim,near,contour:t=>contour(prof(t))};
/* кузов качнулся, помялся, картинка догрузилась — зоны удара остаются на нарисованном оружии */
const ZG={ram:1,drill:1,saw:1,hammer:1,flame:1};
const _st=window.W2step;let wq=0;window.W2step=function(dt){
 // пока идёт отсчёт — заранее найти места для того, что падает с неба, чтобы кадр не споткнулся в бою
 if(G&&G.cars&&G.state==='count'){const k=['#cannon','#saw','#rocket','#mini'][(wq>>1)%4],car=G.cars[wq%2];wq=(wq+1)%8;if(car&&car.d&&car.d.sprite&&has(k))mount(car,k);}
 if(G&&G.cars)for(const car of G.cars)if(car&&!car.dead&&(ZG[car.gadget]||car.weapon==='saw'))sync(car);return _st(dt);};
})();
