/* ===== FALL HEAD — мгновенный отклик у гостя =====
 Физику боя по-прежнему решает телефон хозяина. Но раньше гость видел свою машину только после того, как нажатие
 сходит к хозяину и вернётся (0,3–1 с). Теперь телефон гостя сам сразу считает обе машины той же самой физикой,
 а каждый снимок хозяина — это правда в прошлом: берём её, заново проигрываем свои нажатия с того момента до «сейчас»
 и плавно убираем разницу. Удары, урон, очки, смерть решает только хозяин. */
(function(){
let df=null,W=null,H=[],simT=0,rem=0,ct0=0,cost=0,slow=0,slowAt=0,used=false,base=null;
const pure=[null,null],off=[0,1].map(()=>({x:0,y:0,a:0})),disp=[null,null],bOff={x:0,y:0};let bDisp=null;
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
function simTo(t1){let h=0;while(h<H.length-1&&H[h+1].t<=simT+9)h++;
 while(simT<t1-0.5){const ms=Math.min(16.7,t1-simT),dt=ms/1000;while(h<H.length-1&&H[h+1].t<=simT+9)h++;
  if(H[h]&&!W.cars[1].dead)netIn(W.cars[1],H[h].r);W.cars.forEach(c=>ctlTail(c,dt));
  let s=dt*(W.timeScale||1);if(W.hitStop>0){W.hitStop-=dt;s*=0.08;}rem+=s;while(rem>=STEP){step(STEP);rem-=STEP;}simT+=ms;}
 W.parts.length=0;W.texts.length=0;}
const okCar=c=>c&&isFinite(c.x+c.y+c.a+c.vx+c.vy+c.w);
window.FH_pred={on:!/[?&]pred=0/.test(location.search),lead:0,err:[0,0],last:[0,0],get cost(){return cost;},get active(){return !!W;},reset(){W=null;df=null;H=[];disp[0]=disp[1]=bDisp=null;}};
/* свои нажатия запоминаем с точным временем */
window.FH_predInput=function(r){const n=performance.now(),k=JSON.stringify(r),L=H[H.length-1];if(!L||L.k!==k)H.push({t:n,r:Object.assign({},r),k});while(H.length>2&&H[1].t<n-2600)H.shift();};
/* кадр: sn — только что применённый снимок (или null). true — позиции поставлены */
window.FH_predFrame=function(sn,rdt){const now=performance.now(),P=FH_pred;
 if(slow>=6&&!slowAt)slowAt=now;if(slowAt&&now-slowAt>20000){slow=3;slowAt=0;} // был слишком медленным — через 20 с пробуем снова
 const ok0=P.on&&!slowAt&&G.state==='play'&&!paused&&G.cars.length===2,can=ok0&&(sn?typeof sn.c==='number':!!W);
 let jump=false;
 if(!can){if(W){W=null;jump=true;}niStep();show(rdt,jump);return false;}
 if(sn){const ct=Math.max(now-1100,Math.min(now,sn.c));P.lead+=((now-ct)-P.lead)*0.1;
  // старый предсказанный мир доводим до «сейчас», чтобы сравнивать положения в один и тот же момент
  if(W){unshow();try{inside(()=>simTo(now));const kk=Math.exp(-9*rdt);W.cars.forEach((c,i)=>{const o=off[i];disp[i]={x:c.x+o.x*kk,y:c.y+o.y*kk,a:c.a+o.a*kk};pure[i]={x:c.x,y:c.y};});if(W.ball)bDisp={x:W.ball.x+bOff.x*kk,y:W.ball.y+bOff.y*kk};}catch(e){}}
  W=world(G);W.cars.forEach(c=>{c.invM=1/(c.m||1);c.invI=1/(c.I||1000);});simT=ct;ct0=now;rem=0;jump=true;
  const t0=performance.now();try{inside(()=>{hzBuild();if(W.gm==='ball'&&window.FH_setBars)FH_setBars();simTo(now);});}catch(e){fail(e);niStep();show(rdt,true);return false;}
  const d=performance.now()-t0;cost+=(d-cost)*0.1;if(d>45)slow+=1;else if(slow>0)slow-=0.05;} // совсем слабый телефон — работаем по-старому
 else{unshow();if(now-ct0<1400)try{inside(()=>simTo(now));}catch(e){fail(e);niStep();show(rdt,true);return false;}else simT=now;}
 if(!W.cars.every(okCar)){W=null;niStep();show(rdt,true);return false;}
 for(const k of BACK)if(W[k]!==undefined)G[k]=W[k];G.cars=W.cars;show(rdt,jump);return true;};
function fail(e){W=null;slow+=1;if(window.FH_errs&&!FH_errs.seen['п'+e.message]){FH_errs.seen['п'+e.message]=1;FH_errs.n++;FH_errs.last='предсказание: '+e.message;console.error('pred',e);}}
/* рисуем с поправкой: разница между тем, что было на экране, и новой правдой тает за ~0,15 с */
function show(rdt,jump){const k=Math.exp(-9*rdt);const fresh=G.state==='count';base=[]; // fresh: новый раунд, машины переставлены на старт
 G.cars.forEach((c,i)=>{const o=off[i],d=disp[i];if(!o)return;base.push([c,c.x,c.y,c.a]);
  if(jump&&d){o.x=d.x-c.x;o.y=d.y-c.y;o.a=normA(d.a-c.a);{const e=Math.hypot(o.x,o.y);if(pure[i]){FH_pred.last[i]=Math.hypot(pure[i].x-c.x,pure[i].y-c.y);pure[i]=null;} /* чистая ошибка предсказания */if(e>800||fresh)o.x=o.y=o.a=0;else if(W)FH_pred.err[i]+=(FH_pred.last[i]-FH_pred.err[i])*0.05;}}else if(!d)o.x=o.y=o.a=0;
  const q=Math.hypot(o.x,o.y)>90?Math.exp(-6.5*rdt):k; // большая поправка (смерть, скачок связи) — плавно за 0,3 с, без телепорта
  o.x*=q;o.y*=q;o.a*=q;c.x+=o.x;c.y+=o.y;c.a+=o.a;disp[i]={x:c.x,y:c.y,a:c.a};});
 const b=G.ball;if(b){if(jump&&bDisp){bOff.x=bDisp.x-b.x;bOff.y=bDisp.y-b.y;if(Math.hypot(bOff.x,bOff.y)>700||fresh)bOff.x=bOff.y=0;}{const L=Math.hypot(bOff.x,bOff.y),q=L>0.01?1-Math.min(L*(1-k),(L>320?1500:560)*rdt)/L:0;bOff.x*=q;bOff.y*=q;} /* поправка мяча — не быстрее 560 px/с: без видимых скачков */base.push([b,b.x,b.y,b.a]);b.x+=bOff.x;b.y+=bOff.y;bDisp={x:b.x,y:b.y};}else bDisp=null;}
function unshow(){if(base)for(const [c,x,y,a] of base){c.x=x;c.y=y;c.a=a;}base=null;}
})();
