/* ===== FALL HEAD — мгновенный отклик у гостя =====
 Физику боя по-прежнему решает телефон хозяина. Но раньше гость видел свою машину только после того, как нажатие
 сходит к хозяину и вернётся (0,3–1 с). Теперь телефон гостя сам сразу считает обе машины той же самой физикой,
 а каждый снимок хозяина — это правда в прошлом: берём её, заново проигрываем свои нажатия с того момента до «сейчас»
 и плавно убираем разницу. Удары, урон, очки, смерть решает только хозяин. */
(function(){
let df=null,W=null,H=[],simT=0,rem=0,ct0=0,cost=0,slow=0,slowAt=0,used=false,base=null;
const pure=[null,null],SP=new Map(),okv=isFinite,normD=a=>Math.atan2(Math.sin(a),Math.cos(a));
// эти объекты рисуются прямо из предсказанного мира; остальное копируем, чтобы не испортить счёт и табло
const SHARE=new Set(['A','arena','net','cars','hz','proj','heads','loose','mines','ball','crates','w2','dyn','kin','kc','warn']);
const BACK=['hz','proj','heads','loose','mines','ball','crates','w2','dyn','kin','kc','warn'];
function world(R){const w={};for(const k in R){const v=R[k];w[k]=SHARE.has(k)||!v||typeof v!=='object'?v:Array.isArray(v)?v.slice():Object.assign({},v);}
 w.pred=true;w.net=R.net;w.fx3={deb:[],smk:[],spk:[]};['parts','texts','rings','shards','flakes','amb','iceSh'].forEach(k=>{if(k in w||k!=='iceSh')w[k]=[];});return w;}
const nop=()=>{};
/* выполнить f внутри предсказанного мира: без звука, искр, урона, очков и случайностей */
function inside(f){const R=G,mr=Math.random,sv=[hit,ko,damage,burnCar,explode,loseWheel,earn,stat,save,toast,matchEnd,newRound,spawnPickup,giveWeapon,ambStep,mapFx,burst];
 G=W;Math.random=()=>0.5;hit=ko=damage=burnCar=explode=loseWheel=earn=stat=save=toast=matchEnd=newRound=spawnPickup=giveWeapon=ambStep=mapFx=burst=nop;
 try{f();}finally{[hit,ko,damage,burnCar,explode,loseWheel,earn,stat,save,toast,matchEnd,newRound,spawnPickup,giveWeapon,ambStep,mapFx,burst]=sv;Math.random=mr;G=R;}}
/* СВОЯ МАШИНА — МОЯ (26.12, как мяч в Party Golf). Раньше гость только угадывал свою машину и каждые 30–60 мс получал поправку — это и были рывки «у друга».
 Теперь телефон гостя ведёт свою машину сам и отправляет хозяину её положение (pose), хозяин его принимает. Поправок нет вообще.
 Исключение — удар, который решил хозяин (взрыв, попадание): у машины растёт счётчик ev, гость берёт положение хозяина один раз и снова ведёт сам */
let PH=[],pin=0,evN=null,bad=0,own=false;
const POSE=['x','y','a','vx','vy','w'],getP=(c,t)=>[t,c.x,c.y,c.a,c.vx,c.vy,c.w],setP=(c,p)=>{for(let i=0;i<6;i++)c[POSE[i]]=p[i+1];};
function at(t){let i=PH.length-1;while(i>0&&PH[i-1][0]>=t)i--;const b=PH[i],a=PH[i-1]||b;if(!b)return null;if(b[0]<=t||a===b)return b;const q=(t-a[0])/(b[0]-a[0]);return q<=0?a:a.map((v,k)=>k===3?v+normD(b[3]-v)*q:v+(b[k]-v)*q);}
function pinTick(){const me=W.cars[netMe()];if(!me)return;const L=PH[PH.length-1];
 if(pin&&L&&simT<=L[0]+.5){if(!me.dead){const p=at(simT);if(p)setP(me,p);}}
 else{PH.push(getP(me,simT));if(PH.length>260)PH.splice(0,60);}}
function simTo(t1){let h=0;while(h<H.length-1&&H[h+1].t<=simT+9)h++;
 while(simT<t1-0.5){const ms=Math.min(16.7,t1-simT),dt=ms/1000;while(h<H.length-1&&H[h+1].t<=simT+9)h++;
  {const me=W.cars[netMe()];if(H[h]&&!me.dead)netIn(me,H[h].r);}W.cars.forEach(c=>ctlTail(c,dt));
  let s=dt*(W.timeScale||1);if(W.hitStop>0){W.hitStop-=dt;s*=0.08;}rem+=s;while(rem>=STEP){step(STEP);rem-=STEP;}simT+=ms;pinTick();}
 W.parts.length=0;W.texts.length=0;}
const okCar=c=>c&&isFinite(c.x+c.y+c.a+c.vx+c.vy+c.w);
window.FH_pred={on:!/[?&]pred=0/.test(location.search),lead:0,err:[0,0],last:[0,0],get cost(){return cost;},get active(){return !!W;},get own(){return own;},pose(){if(!own||!W||G.state!=='play')return null;const L=PH[PH.length-1];return L&&!W.cars[netMe()].dead?[Math.round(L[0]),...L.slice(1).map(v=>Math.round(v*100)/100),evN|0]:null;},reset(){PH=[];own=false;evN=null;bad=0;W=null;df=null;H=[];SP.clear();}};
const NOW=()=>window.FH_clk?FH_clk():performance.now(); // ровные часы кадров: без дрожи в пару миллисекунд
/* свои нажатия запоминаем с точным временем */
window.FH_predInput=function(r){const n=NOW(),k=JSON.stringify(r),L=H[H.length-1];if(!L||L.k!==k)H.push({t:n,r:Object.assign({},r),k});while(H.length>2&&H[1].t<n-2600)H.shift();};
/* кадр: sn — только что применённый снимок (или null). true — позиции поставлены */
/* глубже 450 мс вперёд не заглядываем: при плохой связи это дорого и всё равно не угадать. Картинка просто чуть отстанет, но останется ровной */
let cut=0;const DEEP=450;
window.FH_predFrame=function(sn,rdt){const P=FH_pred;cut+=(Math.max(0,P.lead-DEEP)-cut)*Math.min(1,rdt*2);const now=NOW()-cut;
 if(slow>=6&&!slowAt)slowAt=now;if(slowAt&&now-slowAt>20000){slow=3;slowAt=0;} // был слишком медленным — через 20 с пробуем снова
 const ok0=P.on&&!slowAt&&G.state==='play'&&!paused&&G.cars.length===2,can=ok0&&(sn?typeof sn.c==='number':!!W);
 let jump=false;
 if(!can){own=false;PH=[];if(W){W=null;jump=true;}niStep();show(rdt,jump);return false;}
 if(sn){const ct=Math.max(now-DEEP-80,Math.min(now,sn.c));P.lead+=((now+cut-Math.min(now+cut,sn.c))-P.lead)*0.1;
  // старый предсказанный мир доводим до «сейчас», чтобы сравнивать положения в один и тот же момент
  if(W){unshow();try{inside(()=>simTo(now));mark(W.cars,W.ball,W.hz,rdt);W.cars.forEach((c,i)=>{pure[i]={x:c.x,y:c.y};});}catch(e){}}
  W=world(G);W.cars.forEach(c=>{c.invM=1/(c.m||1);c.invI=1/(c.I||1000);});simT=ct;ct0=now;rem=0;jump=true;
  {const me=W.cars[netMe()],p=PH.length>2&&PH[0][0]<=ct?at(ct):null,far=p?Math.hypot(p[1]-me.x,p[2]-me.y):1e9;bad=far>230?bad+1:0;
   pin=p&&!me.dead&&own&&(me.ev|0)===evN&&bad<4?1:0;if(pin){setP(me,p);}else{PH=[getP(me,ct)];bad=0;evN=me.ev|0;}own=!me.dead;const st=FH_pred.st=FH_pred.st||{n:0,pin:0,far:0,ev:0,noh:0};st.n++;if(pin)st.pin++;else if(!p)st.noh++;else if(far>230)st.far++;else st.ev++;}
  const t0=performance.now();try{inside(()=>{hzBuild();if(W.gm==='ball'&&window.FH_setBars)FH_setBars();simTo(now);});}catch(e){fail(e);niStep();show(rdt,true);return false;}
  const d=performance.now()-t0;cost+=(d-cost)*0.1;if(d>45)slow+=1;else if(slow>0)slow-=0.05;} // совсем слабый телефон — работаем по-старому
 else{unshow();if(now-ct0<1400)try{inside(()=>simTo(now));}catch(e){fail(e);niStep();show(rdt,true);return false;}else simT=now;}
 if(!W.cars.every(okCar)){W=null;niStep();show(rdt,true);return false;}
 for(const k of BACK)if(W[k]!==undefined)G[k]=W[k];G.cars=W.cars;show(rdt,jump);return true;};
function fail(e){W=null;slow+=1;if(window.FH_errs&&!FH_errs.seen['п'+e.message]){FH_errs.seen['п'+e.message]=1;FH_errs.n++;FH_errs.last='предсказание: '+e.message;console.error('pred',e);}}
/* ПРУЖИНЫ. Новый снимок почти всегда чуть расходится с тем, что уже на экране. Раньше разница таяла рывком: место плавное, а скорость прыгала — это и было «дёргание».
 Теперь у каждой машины, мяча и предмета есть поправка с местом И скоростью: на экране ничего не прыгает и не меняет скорость скачком, поправка мягко уходит сама */
const LIM=1500;
function spr(k){let o=SP.get(k);if(!o)SP.set(k,o={x:0,y:0,a:0,vx:0,vy:0,va:0,d:null,j:0});return o;}
function each(f,cars,ball,hz){cars.forEach((c,i)=>f('c'+i,c,i===netMe()?.13:.2));if(ball)f('b',ball,.17);if(hz&&hz.db)for(const o of hz.db)if(o.i)f('o'+o.i,o,.2);}
function run(o,T,dt){const w=2/T,e=Math.exp(-w*dt);for(const [p,v] of AX){const x=o[p],u=o[v],q=u+w*x;o[p]=(x+q*dt)*e;o[v]=(u-w*q*dt)*e;}}
const AX=[['x','vx'],['y','vy'],['a','va']];
/* где объект был бы на экране прямо сейчас по старому предсказанию */
function mark(cars,ball,hz,rdt){each((k,c,T)=>{const o=spr(k);run(o,o.T||T,rdt);o.d={x:c.x+o.x,y:c.y+o.y,a:(c.a||0)+o.a,vx:(c.vx||0)+o.vx,vy:(c.vy||0)+o.vy,va:(c.w||0)+o.va};o.m=1;},cars,ball,hz);}
const cap=(v,m)=>v<-m?-m:v>m?m:v;
function show(rdt,jump){const fresh=G.state==='count';base=[]; // fresh: новый раунд, машины переставлены на старт
 const past=!W,seen=new Set();
 each((k,c,T)=>{const o=spr(k),d=o.d;seen.add(k);base.push([c,c.x,c.y,c.a]);let done=0;
  if(jump&&d){o.x=d.x-c.x;o.y=d.y-c.y;o.a=normD(d.a-(c.a||0));o.vx=cap(d.vx-(c.vx||0),LIM);o.vy=cap(d.vy-(c.vy||0),LIM);o.va=cap(d.va-(c.w||0),14);done=o.m;const e=Math.hypot(o.x,o.y);
   if(k[0]==='c'){const i=+k[1];if(pure[i]){FH_pred.last[i]=Math.hypot(pure[i].x-c.x,pure[i].y-c.y);pure[i]=null;if(e<=800&&W)FH_pred.err[i]+=(FH_pred.last[i]-FH_pred.err[i])*.05;}}
   if(e>800||fresh)o.x=o.y=o.a=o.vx=o.vy=o.va=0;o.T=e>90?Math.max(T,.3):T;}
  else if(!d){o.x=o.y=o.a=o.vx=o.vy=o.va=0;o.T=T;}
  if(!done)run(o,o.T||T,rdt);o.m=0; // при новом снимке кадр уже учтён в mark()
  const px=c.x,py=c.y;c.x+=o.x;c.y+=o.y;c.a=(c.a||0)+o.a;
  o.d={x:c.x,y:c.y,a:c.a,vx:(c.vx||0)+o.vx,vy:(c.vy||0)+o.vy,va:(c.w||0)+o.va};},G.cars,G.ball,G.hz);
 for(const k of SP.keys())if(!seen.has(k))SP.delete(k);}
function unshow(){if(base)for(const [c,x,y,a] of base){c.x=x;c.y=y;c.a=a;}base=null;}
})();
