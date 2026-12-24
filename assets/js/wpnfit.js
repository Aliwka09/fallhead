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
const Q=2; // клеток на единицу чертежа
/* ---------- маска кузова ---------- */
const PF={},CUT={o_rocket:0.21};
/* точечно: где общая логика упирается в рог, фонарь, тарелку — другая зона; NT — не ставить на лестницу */
const ZN={o_beetle:{hood:'deck'},o_pumpkin:{deck:'hood',wings:'hood'},c_armored:{deck:'hood'},o_rover:{wings:'hood'},o_robot:{wings:'hood'}},NT={o_fire:'hood'};
function prof(type){const d=CARS[type],im=d.sprite&&IMG['car_'+d.sprite];let P=PF[type];if(P&&(P.real||!im))return P;
 let x0,y0,W,H,A=null;
 if(im){const sp=d.spr,w=(sp.w||256)*sp.sc,h=(sp.h||128)*sp.sc;x0=-sp.ox*sp.sc;y0=-sp.oy*sp.sc;W=Math.ceil(w*Q);H=Math.ceil(h*Q);
  try{const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w*Q,h*Q);const a=x.getImageData(0,0,W,H).data;A=new Uint8Array(W*H);for(let i=0;i<W*H;i++)A[i]=a[i*4+3]>120?1:0;}catch(e){A=null;}}
 const real=!!im;
 if(!A){const b=d.body;x0=Math.min(...b.map(q=>q[0]-q[2]));y0=Math.min(...b.map(q=>q[1]-q[2]));W=Math.ceil((Math.max(...b.map(q=>q[0]+q[2]))-x0)*Q);H=Math.ceil((Math.max(...b.map(q=>q[1]+q[2]))-y0)*Q);A=new Uint8Array(W*H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=x0+i/Q,y=y0+j/Q;for(const q of b)if((x-q[0])**2+(y-q[1])**2<q[2]*q[2]){A[j*W+i]=1;break;}}}
 // нарисованное пламя и т.п. опорой не считается
 const CT=CUT[type];if(CT)for(let j=0;j<H;j++)for(let i=0;i<W*CT;i++)A[j*W+i]=0;
 const inW=(x,y)=>d.wheels.some(w=>(x-w[0])**2+(y-w[1])**2<((w[2]||d.wheelR)+4)**2);
 // «крепкие» поверхности без антенн и труб: [0] — корпус, [1] — ещё и спойлеры, стрела, лестница
 const tops=[14,7].map(minV=>{const B=A.slice(),run=(n,m,at,min,wh)=>{for(let a=0;a<n;a++){let s=-1;for(let b=0;b<=m;b++){const on=b<m&&(B[at(a,b)]||(wh&&s>=0&&inW(x0+a/Q,y0+b/Q)));if(on){if(s<0)s=b;}else if(s>=0){if(b-s<min)for(let k=s;k<b;k++)B[at(a,k)]=0;s=-1;}}}};
  const wd=minV>10?15:10;run(H,W,(a,b)=>a*W+b,wd*Q);run(W,H,(a,b)=>b*W+a,minV*Q,true);run(H,W,(a,b)=>a*W+b,wd*Q);
  const top=new Float32Array(W).fill(NaN);for(let i=0;i<W;i++)for(let j=0;j<H;j++)if(B[j*W+i]){top[i]=y0+j/Q;break;}return top;});
 const ground=Math.max(...d.wheels.map(w=>w[1]+(w[2]||d.wheelR)));
 let l=W,r=0;for(let i=0;i<W;i++){let n=0;for(let j=0;j<H;j++)n+=A[j*W+i];if(n>3*Q){l=Math.min(l,i);r=Math.max(r,i);}}
 P={type,d,x0,y0,W,H,A,real,ground,xl:x0+l/Q,xr:x0+r/Q,by:d.spr?((d.spr.h||128)-d.spr.oy)*d.spr.sc:0};
 P.at=(x,y)=>{const i=Math.floor((x-x0)*Q),j=Math.floor((y-y0)*Q);return i>=0&&j>=0&&i<W&&j<H&&A[j*W+i]===1;};
 P.wh=(x,y)=>d.wheels.some(w=>(x-w[0])**2+(y-w[1])**2<(w[2]||d.wheelR)**2);
 P.T=(x,thin)=>{const i=Math.floor((x-x0)*Q);return i>=0&&i<W?tops[thin?1:0][i]:NaN;};
 // верхняя кромка кузова рядом с высотой y (точно по пикселям)
 P.edge=(x,y,R)=>{let best=NaN;for(let k=0;k<=R*Q;k++){for(const s of k?[-1,1]:[1]){const yy=y+s*k/Q;if(P.at(x,yy)&&!P.at(x,yy-1/Q)){let n=0;while(n<6&&P.at(x,yy+n/Q))n++;if(n>=6)return yy;}}}return best;};
 P.F=(y,dir)=>{for(let i=0;i<W;i++){const x=dir>0?x0+(W-1-i)/Q:x0+i/Q;if(P.at(x,y)&&P.at(x-dir,y)&&P.at(x-2*dir,y))return x;}return NaN;};
 PF[type]=P;return P;}
/* ---------- силуэт оружия: редкая сетка непрозрачных точек ---------- */
const WS={};
function shape(k){const s=S[k];if(s.pts&&s.pts.ok)return s.pts;const im=s.im&&IMG[s.im];const iw=s.iw||(im?im.width:200),ih=s.ih||(im?im.height:140);const b=[0,0,iw,ih],out=[];const n=26,st=Math.max(iw,ih)/n;let a=null;
 const cw=Math.ceil(iw/st),ch=Math.ceil(ih/st);if(im){try{const o=document.createElement('canvas');o.width=cw;o.height=ch;const x=o.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,cw,ch);if(s.ex&&IMG[s.ex])x.drawImage(IMG[s.ex],0,0,cw,ch);a=x.getImageData(0,0,cw,ch).data;}catch(e){a=null;}}
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const x=(i+.5)*st,y=(j+.5)*st;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;const D=WART.saw;if(a&&a[(j*cw+i)*4+3]<110&&!(s.ex==='disc'&&Math.hypot(x-D.disc[0],y-D.disc[1])<D.R))continue;out.push([x,y]);}
 out.iw=iw;out.ih=ih;out.ok=!!im||!s.im;s.pts=out;return out;}
/* ---------- расстановка ---------- */
const EMB=1.6; // насколько подошва «вжата» в контур (толщина обводки)
// точка картинки оружия → чертёж
function pt(m,px,py){const X=(px-m.ox)*m.s*m.mir,Y=(py-m.oy)*m.s,c=Math.cos(m.rot),n=Math.sin(m.rot);return [m.x+X*c-Y*n,m.y+X*n+Y*c];}
function mk(k,x,y,rot,sc,onTop){const s=S[k],sh=shape(k),f=s.foot,sd=s.side,top=onTop||s.kind==='top';const m={k,x,y,rot,s:s.w*sc/sh.iw,mir:s.mir?-1:1,ox:top?(f[0]+f[1])/2:s.kind==='belly'?sh.iw/2:sd[0],oy:top?f[2]:s.kind==='belly'?0:(sd[1]+sd[2])/2,top};return m;}
function boxOf(m){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of shape(m.k)){const [x,y]=pt(m,p[0],p[1]);a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);}return [a,b,c,d];}
function overlapCost(P,m,occ,lift){const d=P.d,[hx,hy]=d.head,pts=shape(m.k);let body=0,head=0,oc=0,low=0;const cs=Math.cos(m.rot),sn=Math.sin(m.rot);
 for(const p of pts){const X=(p[0]-m.ox)*m.s*m.mir,Y=(p[1]-m.oy)*m.s,x=m.x+X*cs-Y*sn,y=m.y+X*sn+Y*cs;
  if((x-hx)**2+(y-hy+1.5)**2<20*20)head++;if(!(m.top&&Y>-lift)&&!(!m.top&&Math.abs(X)<lift)&&(P.at(x,y)||P.wh(x,y)))body++;if(y>P.ground-3)low++;
  for(const o of occ)if(x>o[0]&&x<o[2]&&y>o[1]&&y<o[3]){oc++;break;}}
 const n=pts.length||1;m.under=m.top&&body/n>0.03;return (m.top?110:70)*body/n+400*head/n+130*oc/n+300*low/n;}
// поставить на верхнюю кромку, центр подошвы в x
function sitTop(P,k,x,sc,yref,thin){const s=S[k],sh=shape(k),hw=(s.foot[1]-s.foot[0])/2*s.w*sc/sh.iw,N=8,xs=[],ys=[];let miss=0;
 for(let i=0;i<=N;i++){const X=x-hw+2*hw*i/N;let t=yref!=null?P.edge(X,yref,12):P.T(X,thin);if(yref==null&&!isNaN(t)){const e=P.edge(X,t,4);if(!isNaN(e))t=e;}if(isNaN(t))miss++;else{xs.push(X);ys.push(t);}}
 if(xs.length<3){if(yref==null)return null;return {m:mk(k,x,yref+EMB,0,sc,true),miss:N+1,rough:0,sl:0,hw};}
 const mx=xs.reduce((a,b)=>a+b)/xs.length,my=ys.reduce((a,b)=>a+b)/ys.length;let sxy=0,sxx=0;xs.forEach((v,i)=>{sxy+=(v-mx)*(ys[i]-my);sxx+=(v-mx)**2;});const sl=sxx?sxy/sxx:0;
 const lim=s.lv?0.1:0.2,rot=clamp(Math.atan(sl)*(s.lv?0.6:0.9),-lim,lim),tg=Math.tan(rot);
 // линия подошвы касается самых высоких точек (две верхние пропускаем — это заклёпки и мелочь)
 const h=xs.map((v,i)=>ys[i]-(v-x)*tg).sort((a,b)=>a-b),y=h[Math.min(1,h.length-1)];const rough=h.reduce((a,v)=>a+Math.abs(v-y),0)/h.length;
 return {m:mk(k,x,Math.min(y,h[0]+3)+EMB*Math.cos(rot),rot,sc,true),miss,rough,sl,hw,gap:h[h.length-1]-y};}
function sitSide(P,k,y,dir,sc,xref){const s=S[k],sh=shape(k),q=s.w*sc/sh.iw,hh=(s.side[2]-s.side[1])/2*q,N=8,F=[];let miss=0,wh=0;
 for(let i=0;i<=N;i++){const Y=y-hh+2*hh*i/N;let f=P.F(Y,dir);let w=NaN;for(const a of P.d.wheels){const r=a[2]||P.d.wheelR,dy=Y-a[1];if(Math.abs(dy)<r){const v=a[0]+dir*Math.sqrt(r*r-dy*dy);if(isNaN(w)||v*dir>w*dir)w=v;}}
  if(!isNaN(w)&&(isNaN(f)||w*dir>f*dir+1)){f=w;wh++;}if(isNaN(f))miss++;else F.push(f*dir);}
 if(F.length<3&&xref==null)return null;F.sort((a,b)=>b-a);const mx=F[0]||0,x=xref!=null?xref*dir:Math.max(F[Math.floor(F.length*0.25)],mx-4);
 const rough=F.reduce((a,v)=>a+Math.min(30,Math.abs(v-x)),0)/(F.length||1);return {m:mk(k,(x-EMB)*dir,y,0,sc),miss,rough,wh};}
function solve(type,k,occ,fix){const P=prof(type),s=S[k],d=P.d,[hx,hy]=d.head;let best=null,bc=1e18;const tryIt=(r,c)=>{if(r&&c<bc){bc=c;best=r;}};
 if(fix){ // место выбрал игрок: x не трогаем, только прижимаем к кромке
  if(s.kind!=='top'){const dir=s.kind==='front'?1:-1,f=P.F(fix[1],dir);if(!isNaN(f)&&Math.abs(f-fix[0])<6)best=sitSide(P,k,fix[1],dir,1,fix[0]);}
  if(!best)best=sitTop(P,k,fix[0],1,fix[1]==null?undefined:fix[1],true)||sitTop(P,k,fix[0],1,fix[1]==null?hy+20:fix[1]);
  overlapCost(P,best.m,occ,4);return finish(P,best);}
 if(s.kind!=='top'){const dir=s.kind==='front'?1:-1,fw=d.wheels.reduce((a,w)=>w[0]*dir>a[0]*dir?w:a),pref=s.kind==='front'?(d.mount?d.mount[1]:0):fw[1]-(fw[2]||d.wheelR)-6;
  for(const sc of [1,.9,.82])for(let y=P.y0;y<P.ground-6;y+=1.5){const r=sitSide(P,k,y,dir,sc);if(!r)continue;const c0=r.rough*1.6+r.miss*7+r.wh*3+Math.abs(y-pref)*0.45+(1-sc)*60;if(c0<bc)tryIt(r,c0+overlapCost(P,r.m,occ,5));}}
 if(s.kind==='top'||bc>38){const z0=s.z||(s.kind==='front'?'hood':'rear'),zn=ZN[type]||{},z=zn[k]||zn[z0]||z0,pen=s.kind==='top'?0:22;const pref=z==='hood'?Math.min(P.xr-28,hx+48):z==='deck'?(P.xl+hx)/2-6:P.xl+18;
  for(const sc of [1,.9,.8])for(let x=P.xl+4;x<P.xr-4;x+=1.5)for(const thin of [false,true]){if(thin&&(NT[type]===z||P.T(x,true)===P.T(x)))continue;const r=sitTop(P,k,x,sc,undefined,thin);if(!r)continue;const b0=r.m.x-((s.foot[0]+s.foot[1])/2)*r.m.s;
   const c0=(pen+r.rough*2.2+Math.max(0,r.gap-5)*2.6+Math.abs(r.sl)*14+r.miss*9+Math.abs(x-pref)*0.22+((z==='hood')!==(x>hx)?(z==='rear'?40:22):0)+(thin?7:0)+Math.max(0,hy-6-r.m.y)*0.8+Math.max(0,P.xl-b0-6)*0.35+(1-sc)*70);if(c0<bc)tryIt(r,c0+overlapCost(P,r.m,occ,4));}}
 if(!best)best={m:mk(k,midX(P),P.y0,0,1,true)};
 best.m.cost=bc;return finish(P,best);}
function midX(P){return (P.xl+P.xr)/2;}
// площадка-кронштейн: повторяет кромку кузова и закрывает любой просвет под подошвой
function finish(P,r){const m=r.m,s=S[m.k],b=[];m.box=boxOf(m);
 if(m.top){const c=Math.cos(m.rot),n=Math.sin(m.rot),hw=(s.foot[1]-s.foot[0])/2*m.s+1.5,yl=X=>m.y+(X-m.x)*Math.tan(m.rot);const L=[],N=Math.max(6,Math.round(hw));let any=0;
  for(let i=0;i<=N;i++){const X=m.x-hw+2*hw*i/N,y=yl(X);let t=NaN;for(let k=-3*Q;k<26*Q;k++){const yy=y+k/Q;if(P.at(X,yy)&&P.at(X,yy+1)&&P.at(X,yy+2)){t=yy;break;}}L.push([X,y,t]);if(!isNaN(t))any++;}
  // колонкам за краем кузова кромки нет — полка сужается к ближайшей опоре
  let lo=L.findIndex(q=>!isNaN(q[2])),hi=L.length-1;while(hi>=0&&isNaN(L[hi][2]))hi--;
  if(any)for(let i=0;i<L.length;i++){const q=L[i];if(isNaN(q[2])){const j=i<lo?lo:i>hi?hi:i,e=L[j];q[2]=j===i?q[1]+2:Math.max(q[1]+1,Math.min(e[2],q[1]+9)-Math.abs(i-j)*1.4);}}
  else for(const q of L)q[2]=q[1]+2;
  b.push([L[0][0],L[0][1]-1.4],[L[L.length-1][0],L[L.length-1][1]-1.4]);for(let i=L.length-1;i>=0;i--)b.push([L[i][0],Math.max(L[i][1]+1.2,L[i][2]+1.4)]);
 }else{const dir=s.kind==='front'?1:-1,hh=(s.side[2]-s.side[1])/2*m.s,L=[],N=Math.max(6,Math.round(hh));for(let i=0;i<=N;i++){const Y=m.y-hh+2*hh*i/N;let f=P.F(Y,dir);if(isNaN(f)||(m.x-f)*dir>26)f=NaN;L.push([f,Y]);}
  const ok=L.map((q,i)=>isNaN(q[0])?-1:i).filter(i=>i>=0);if(ok.length){const a=ok[0],z=ok[ok.length-1];for(let i=0;i<L.length;i++)if(isNaN(L[i][0])){const j=i<a?a:i>z?z:ok.reduce((p,v)=>Math.abs(v-i)<Math.abs(p-i)?v:p);L[i][0]=m.x-dir*Math.max(1,(m.x-L[j][0])*dir-Math.abs(i-j)*1.6);}
   b.push([m.x+dir*1.4,L[0][1]],[m.x+dir*1.4,L[L.length-1][1]]);for(let i=L.length-1;i>=0;i--)b.push([dir>0?Math.min(m.x-1.2,L[i][0]-1.4):Math.max(m.x+1.2,L[i][0]+1.4),L[i][1]]);}}
 m.br=b.map(q=>[q[0]-m.x,q[1]-m.y]);m.real=P.real&&shape(m.k).ok;return m;}
/* днище для пружины: самый широкий просвет между колёсами */
function belly(type){const P=prof(type);if(P.spr)return P.spr;const w=P.d.wheels.slice().sort((a,b)=>a[0]-b[0]);let g=[0,-1];for(let i=1;i<w.length;i++){const a=w[i-1][0]+(w[i-1][2]||P.d.wheelR),b=w[i][0]-(w[i][2]||P.d.wheelR);if(b-a>g[1])g=[(a+b)/2,b-a];}
 const W=clamp(g[1]-3,14,36);let y=-1e9;for(let x=g[0]-W/2;x<=g[0]+W/2;x+=1)for(let j=P.H-1;j>=0;j--){const yy=P.y0+j/Q;if(P.at(x,yy)){y=Math.max(y,yy);break;}}
 const v={x:g[0],y:Math.min(y-2,P.ground-10),w:W,g:P.ground};if(P.real)P.spr=v;return v;}
/* ---------- выдача точек крепления (с кэшем) ---------- */
const MC=new Map();
function fixOf(type,k){if(k==='#turret'||k==='#mirror'){const P=(SAVE[k==='#turret'?'turPos':'mirPos']||{})[type],d=CARS[type];return P&&d.spr?[(P.u*d.spr.w-d.spr.ox)*d.spr.sc,null]:null;}
 const pv=window.FH_wpPreview;if(pv&&pv.type===type&&pv.g===k)return pv.P;return (SAVE.wpPos||{})[type+'|'+k]||null;}
function get(type,k,occ,okey){const fix=fixOf(type,k),key=type+'|'+k+'|'+(okey||'')+'|'+(fix?fix.join():'');let m=MC.get(key);if(m&&m.real)return m;m=solve(type,k,occ||[],fix);if(MC.size>1500)MC.clear();MC.set(key,m);return m;}
// что стоит на машине и где; занятые места не пересекаются
function mount(car,k){const g=car.gadget&&S[car.gadget]?car.gadget:null,base=g&&k!==g?[get(car.type,g)]:[];if(k===g||!g&&k==='#turret')return get(car.type,k);
 if(k!=='#turret'&&car.turret)base.push(mount(car,'#turret'));if(k!=='#turret'&&k!=='#mirror'&&car.mirror)base.push(mount(car,'#mirror'));
 return get(car.type,k,base.map(m=>m.box),(g||'')+(car.turret&&k!=='#turret'?'+t':'')+(car.mirror&&k!=='#turret'&&k!=='#mirror'?'+m':''));}
/* кузов качается на подвеске и проседает от повреждений — оружие едет вместе с ним */
function bodyMap(car,x,y,su){const P=PF[car.type];let ang=0;if(car.dmg>0&&P){const sq=1-0.13*Math.min(1,car.dmg);x*=1+0.04*(1-sq);y=P.by+(y-P.by)*sq;}
 if(su&&car.su&&car.d.wheels.length>1){const W=car.d.wheels,a=car.su[0],b=car.su[car.su.length-1],off=(a+b)/2;ang=Math.atan2(b-a,W[W.length-1][0]-W[0][0]);const c=Math.cos(ang),s=Math.sin(ang);return [x*c-y*s,x*s+y*c+off,ang];}
 return [x,y,ang];}
function bodyAng(car){return bodyMap(car,0,0,true)[2];}
function muzDef(car,k,px,py){const m=mount(car,k),s=S[k],q=pt(m,px==null?s.muz[0]:px,py==null?s.muz[1]:py),b=bodyMap(car,m.x,m.y,true),dx=q[0]-m.x,dy=q[1]-m.y,c=Math.cos(b[2]),n=Math.sin(b[2]);return [b[0]+dx*c-dy*n,b[1]+dx*n+dy*c];}
function muz(car,k,px,py){const p=muzDef(car,k,px,py);return defToWorld(car,p[0],p[1]);}
/* ствол стоит выше, чем была старая точка выстрела — чуть опускаем прицел, чтобы попадать на той же дальности.
   Угол относительно оси машины, + это вниз */
function aimA(car,k,dist,lim){const p=muzDef(car,k),h=(car.wp&&car.wp.hood?car.wp.hood[1]:car.d.head[1])-12;return clamp(Math.atan2(h-p[1],dist||260),-0.05,lim||0.22);}
function aim(car,k){const a=aimA(car,k),c=Math.cos(car.a),s=Math.sin(car.a),x=Math.cos(a)*car.f,y=Math.sin(a);return [x*c-y*s,x*s+y*c];}
/* зоны удара (таран, бур, пила, молот) — ровно там, где нарисовано */
function sync(car){const g=car.gadget;if(!car.d||!car.d.sprite)return;
 if(car.weapon==='saw'){const q=car.circles.find(c=>c.tmp&&c.t==='saw');if(q){const p=muzDef(car,'#saw');q.lx=car.f*p[0]-car.cx;q.ly=p[1]-car.cy;q.r=WART.saw.R*mount(car,'#saw').s*0.92;}}
 if(!g||!S[g])return;const m=mount(car,g),p=muzDef(car,g);
 if(g==='ram'||g==='drill'){car.gDef=p;const c=car.circles.find(q=>q.t===g);if(c){c.lx=car.f*p[0]-car.cx;c.ly=p[1]-car.cy;}}
 else if(g==='flame')car.gDef=[p[0]-14,p[1]+2];
 else if(g==='saw'&&car.sawA){const a=muzDef(car,g,WART.saw.anchor[0],WART.saw.anchor[1]);car.sawA={ax:a[0],ay:a[1]};car.wRot=m.rot+bodyAng(car);car.wSc=m.s/WART.saw.s;if(car.sawC)car.sawC.r=WART.saw.R*m.s*0.92;setSaw(car);}
 else if(g==='hammer'&&car.hamJ){car.hamJ=p;car.wRot=bodyAng(car);car.wSc=m.s/WART.hammer.s;if(car.hamC)car.hamC.r=WART.hammer.headR*car.wSc;setHammer(car);}}
/* ---------- рисование ---------- */
function plate(c,m){if(!m.br.length)return;c.beginPath();m.br.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle='#565c69';c.fill();c.lineJoin='round';c.lineWidth=1.8;c.strokeStyle=INK;c.stroke();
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
 else if(k==='hammer'){spr(c,m,im);const W0=WART.hammer,arm=IMG.hammer_arm;const [jx,jy]=loc(m,W0.joint[0],W0.joint[1]);const s0=m.s;c.translate(jx,jy);c.imageSmoothingEnabled=true;c.rotate(car.hamTh||0);const dr=()=>c.drawImage(arm,-W0.joint[0]*s0,-W0.joint[1]*s0,W0.size[0]*s0,W0.size[1]*s0);
  if(car.hamSwing){c.save();c.globalAlpha=0.35;c.rotate(-0.25);dr();c.restore();}dr();}
 else if(k==='glove'){const e=(car.glExt||0)*70;if(e>2){const A=aimA(car,'glove',90,0.65)-bodyAng(car),ex=e*Math.cos(A),ey=e*Math.sin(A),[x0,y0]=loc(m,150,88);c.beginPath();c.moveTo(x0-3,y0);for(let i=1;i<=8;i++)c.lineTo(x0+ex*i/8,y0+ey*i/8+(i%2?-7:7));c.strokeStyle='#3a3f4d';c.lineWidth=7;c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.save();c.translate(ex,ey);spr(c,m,im,0,[103,im.width]);c.restore();spr(c,m,im,0,[0,103]);}else spr(c,m,im);}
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
 // труба, мигалка, антенна оказываются ПЕРЕД оружием, если стоят у него на пути
 for(const k of L)if(has(k)&&layer===(mount(car,k).under?'under':fr(k)?'over':'mid'))item(c,car,k,t);}
window.FHW={S,aim,aimA,get,mount,muz,muzDef,sync,draw,prof,belly,bodyMap,pt,item,has,clear(){MC.clear();},
 // кромка кузова для редактора: точки, куда можно поставить это оружие
 rim(type,k){const P=prof(type),out=[];for(let x=P.xl+3;x<P.xr-3;x+=1){let t=P.T(x,true);if(isNaN(t))continue;const e=P.edge(x,t,4);out.push([x,isNaN(e)?t:e]);}
  if(S[k]&&S[k].kind!=='top'){const dir=S[k].kind==='front'?1:-1;for(let y=P.y0;y<P.ground-16;y+=1){const f=P.F(y,dir);if(!isNaN(f))out.push([f,y]);}}return out;}};
/* кузов качнулся, помялся, картинка догрузилась — зоны удара остаются на нарисованном оружии */
const ZG={ram:1,drill:1,saw:1,hammer:1,flame:1};
const _st=window.W2step;window.W2step=function(dt){if(G&&G.cars)for(const car of G.cars)if(car&&!car.dead&&(ZG[car.gadget]||car.weapon==='saw'))sync(car);return _st(dt);};
})();
