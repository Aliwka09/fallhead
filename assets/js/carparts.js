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
const PAINT=window.FH_PAINT={
 red:{name:'Красный',c:'#f0303a',h:357,s:1,price:[400,'c']},orange:{name:'Оранжевый',c:'#ff8a1f',h:27,s:1.05,price:[400,'c']},yellow:{name:'Жёлтый',c:'#ffd52e',h:48,s:1,v:1.08,price:[400,'c']},
 green:{name:'Зелёный',c:'#3fc94a',h:124,s:.9,price:[400,'c']},mint:{name:'Бирюза',c:'#20d3c2',h:174,s:.95,price:[600,'c']},blue:{name:'Синий',c:'#2f6dff',h:220,s:1.05,price:[400,'c']},
 violet:{name:'Фиолетовый',c:'#9148ff',h:266,s:1,price:[600,'c']},pink:{name:'Розовый',c:'#ff5fb4',h:327,s:.85,v:1.08,price:[600,'c']},black:{name:'Чёрный',c:'#30323c',h:230,s:.14,v:.42,price:[900,'c']},
 white:{name:'Белый',c:'#f4f6ff',h:225,s:.06,v:1.3,price:[700,'c']},gold:{name:'Золото',c:'#ffc531',c2:'#a86a10',h:43,s:1.15,v:1.12,h2:32,price:[50,'g']},
 lava:{name:'Лава',c:'#ffcf2a',c2:'#e8202a',h:50,s:1.15,v:1.1,h2:-4,price:[60,'g']},ocean:{name:'Хамелеон',c:'#22e0d0',c2:'#a03cff',h:170,s:1.05,h2:285,price:[80,'g']}};
/* что надето — в саму машину */
{const _e=window.W2equip;window.W2equip=function(car,up){const U=(up&&up.ug)||{},n=(v,m)=>Math.max(0,Math.min(m,v|0));_e(car,up);car.guard=n(U.guard,2);car.gdN=0;car.hoodA=U.hood?1:0;car.spoil=U.spoil?1:0;car.shk=n(U.susp,3);car.pnt=up&&PAINT[up.pnt]?up.pnt:0;};}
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
window.PARTS={mid(c,car){if(car.shk)shocks(c,car);if(car.hoodA)hood(c,car);},hoodPath};
/* ---------- цвет: меняем только краску кузова, хром, стёкла и огни остаются как были ---------- */
const PC=new Map();(window.FH_drops=window.FH_drops||[]).push(()=>{PC.forEach(o=>{o.width=0;});PC.clear();}); // телефон стёр холсты — красим заново
function rgb(h,s,v){h=((h%360)+360)%360/60;const f=h%1,i=h|0,p=v*(1-s),q=v*(1-s*f),t=v*(1-s*(1-f));return i===0?[v,t,p]:i===1?[q,v,p]:i===2?[p,v,t]:i===3?[p,q,v]:i===4?[t,p,v]:[v,p,q];}
window.FH_paint=function(car,im){const D=PAINT[car.pnt];if(!D||!im||!(im.naturalWidth||im.width))return im;const key=car.type+'|'+car.pnt,h0=PC.get(key);if(h0){PC.delete(key);PC.set(key,h0);return h0;}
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
