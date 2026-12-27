/* ===== FALL HEAD — СУНДУКИ: прокрутка приза =====
 На айфоне окно с лентой моргало, и сквозь него было видно главное меню: Safari выбрасывал слой окна и собирал его заново.
 Теперь на время прокрутки меню и окно ВЫКЛЮЧЕНЫ, а всё — фон, лента, приз — рисуется на одном непрозрачном холсте во весь экран. Просвечивать нечему и моргать нечему. */
(function(){
const IW=132,CH=142,HID=['menu','popg','c'];let act=null;
const hideAll=on=>{for(const id of HID){const e=document.getElementById(id);if(e)e.style.visibility=on?'hidden':'';}document.documentElement.style.background=document.body.style.background=on?'#1b1040':'';};
window.FH_box=()=>act;
/* items — карточки, win — номер выигрыша, o — {gold, extra, done} */
function spin(items,win,o){const cvs=document.createElement('canvas'),X=cvs.getContext('2d',{alpha:false}),q0=items[win];cvs.id='spinC';cvs.style.cssText='position:fixed;left:0;top:0;z-index:9000;display:block;background:#1b1040;touch-action:none';
 let R=1,W=0,H=0,bg=null,fg=null,K=1;const im={},card={},pic=u=>{if(!u)return null;if(!im[u]){im[u]=new Image();im[u].src=u;}return im[u];};items.forEach(x=>pic(rewImg(x)));const head=pic('assets/ui/'+(o.gold?'gift':'chest')+'.png');
 const lab=x=>x.t==='c'||x.t==='g'?'+'+x.n:x.t==='w'?GADGETS[x.k].name:rewLabel(x).replace(/^Водитель /,'').replace(/^Наклейка /,'').replace(/[«»]/g,'');
 const txt=(c,s,x,y,f,col,mw)=>{c.font='900 '+f+'px FHInter,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=f*.28;c.strokeStyle='#0d0e18';c.fillStyle=col||'#fff';c.strokeText(s,x,y,mw);c.fillText(s,x,y,mw);};
 const fit=(c,g,x,y,s)=>{const z=Math.min(s/g.naturalWidth,s/g.naturalHeight),w=g.naturalWidth*z,h=g.naturalHeight*z;c.drawImage(g,x-w/2,y-h/2,w,h);};
 const face=(c,x,cx,cy,s)=>{const g=pic(rewImg(x));if(g&&g.naturalWidth)fit(c,g,cx,cy,s);else if(x.t==='acc'||x.t==='drv'){const t=document.createElement('canvas');t.width=96;t.height=64;drawRewThumb(t,x);c.drawImage(t,cx-s*.62,cy-s*.42,s*1.25,s*.84);}
  else{c.font=Math.round(s*.55)+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(x.t==='c'?'🪙':x.t==='g'?'💎':x.t==='w'?GADGETS[x.k].icon:'🏷️',cx,cy);}};
 function size(){W=innerWidth;H=innerHeight;cvs.style.width=W+'px';cvs.style.height=H+'px';R=Math.min(3,Math.max(2,devicePixelRatio||1));if(W*H*R*R>4e6)R=Math.sqrt(4e6/(W*H));cvs.width=Math.round(W*R);cvs.height=Math.round(H*R);K=Math.max(.8,Math.min(1.5,H/390));for(const k in card){card[k].width=0;delete card[k];}
  bg=bg||document.createElement('canvas');fg=fg||document.createElement('canvas');const SH=170*K;bg.width=cvs.width;bg.height=cvs.height;fg.width=cvs.width;fg.height=Math.round(SH*R);
  const c=bg.getContext('2d');c.scale(R,R);const g=c.createRadialGradient(W/2,H*.45,20,W/2,H*.45,W*.6);g.addColorStop(0,o.gold?'#7a4a16':'#4a2a92');g.addColorStop(1,o.gold?'#2a1608':'#1b1040');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.translate(W/2,H*.45);c.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<14;i++){c.rotate(Math.PI/7);c.beginPath();c.moveTo(0,0);c.lineTo(W,-W*.1);c.lineTo(W,W*.1);c.fill();}c.restore();
  const y=sy();c.fillStyle='#0d0e18';c.fillRect(0,y-6*K,W,SH+14*K);const q=c.createLinearGradient(0,y,0,y+SH);q.addColorStop(0,o.gold?'#3a2a08':'#1a1d42');q.addColorStop(1,o.gold?'#6a4a10':'#2c3070');c.fillStyle=q;c.fillRect(0,y,W,SH);
  if(head.naturalWidth)fit(c,head,W/2-c0(c)/2-26*K,y/2,44*K);txt(c,o.title,W/2+8*K,y/2,26*K,'#ffd23f');
  const f=fg.getContext('2d');f.scale(R,R);for(const [a,b] of [[0,90],[W,W-90]]){const l=f.createLinearGradient(a,0,b,0);l.addColorStop(0,'rgba(13,14,24,.95)');l.addColorStop(1,'rgba(13,14,24,0)');f.fillStyle=l;f.fillRect(Math.min(a,b),0,90,SH);}
  f.fillStyle='#0d0e18';f.fillRect(W/2-4,0,8,SH);f.fillStyle='#ffd23f';f.fillRect(W/2-2,0,4,SH);f.lineWidth=3;f.strokeStyle='#0d0e18';for(const [Y,d] of [[0,1],[SH,-1]]){f.beginPath();f.moveTo(W/2-16,Y);f.lineTo(W/2+16,Y);f.lineTo(W/2,Y+18*d);f.closePath();f.stroke();f.fill();}}
 const c0=c=>{c.font='900 '+26*K+'px FHInter,system-ui,sans-serif';return c.measureText(o.title).width;},sy=()=>H*.45-85*K;
 function mk(i){const x=items[i],key=x.t+(x.k||'')+lab(x);if(card[key])return card[key];const g=pic(rewImg(x));if(g&&!(g.complete&&g.naturalWidth)&&!g.bad)return null;const c=document.createElement('canvas'),s=R*K;c.width=Math.round(124*s);c.height=Math.round(CH*s);const z=c.getContext('2d'),col=RAR[x.r][1];z.scale(s,s);
  z.fillStyle='#262a5c';z.fillRect(0,0,124,CH);const r=z.createRadialGradient(62,58,4,62,58,80);r.addColorStop(0,col+'99');r.addColorStop(1,col+'11');z.fillStyle=r;z.fillRect(0,0,124,CH);z.lineWidth=3;z.strokeStyle='#0d0e18';z.strokeRect(1.5,1.5,121,CH-3);z.lineWidth=2;z.strokeStyle=col;z.strokeRect(4.5,4.5,115,CH-9);
  face(z,x,62,54,86);const w=lab(x).split(' '),L=[''],big=x.t==='c'||x.t==='g';z.font='900 13px FHInter,system-ui,sans-serif';for(const a of w){const y=(L[L.length-1]+' '+a).trim();if(L[L.length-1]&&z.measureText(y).width>108&&L.length<2)L.push(a);else L[L.length-1]=y;}L.forEach((l,n)=>txt(z,l,62,118+(n-(L.length-1)/2)*15,big?20:13,'#fff',112));return card[key]=c;}
 let lt=performance.now(),st='spin',t0=0,tE=0,li=-1,px=62,dead=0;const tg=win*IW+62+(Math.random()*70-35),A=.1,ez=k=>k<A?k*k/A:A+(1-A)*(1-Math.pow(1-(k-A)/(1-A),2)),CF=[];
 function draw(now){if(innerWidth!==W||innerHeight!==H)size();X.setTransform(R,0,0,R,0,0);X.drawImage(bg,0,0,W,H);const y=sy(),VW=W/K,a=Math.max(0,Math.floor((px-VW/2)/IW)),b=Math.min(items.length-1,Math.floor((px+VW/2)/IW));
  if(st==='spin'||now-tE<420){for(let i=a;i<=b;i++){const c=mk(i);if(c){const x=((i*IW-px)+VW/2)*K;X.drawImage(c,x,y+14*K,124*K,CH*K);if(st!=='spin'&&i===win&&((now-tE)/105&1)===0){X.lineWidth=5*K;X.strokeStyle='#ffd23f';X.strokeRect(x,y+14*K,124*K,CH*K);}}}X.drawImage(fg,0,y,W,170*K);}
  else{const k=Math.min(1,(now-tE-420)/380),s=1+.25*Math.sin(Math.PI*k)*(1-k)-(1-k)*.5,col=RAR[q0.r][1],cy=y+85*K;const g=X.createRadialGradient(W/2,cy-14*K,5,W/2,cy-14*K,190*K);g.addColorStop(0,col+'bb');g.addColorStop(1,col+'00');X.fillStyle=g;X.fillRect(0,y,W,170*K);
   X.save();X.translate(W/2,cy-20*K);X.scale(s,s);face(X,q0,0,0,112*K);X.restore();txt(X,emoT(rewLabel(q0)),W/2,cy+52*K,23*K,'#fff',W*.8);txt(X,RAR[q0.r][0].toUpperCase(),W/2,cy+74*K,12*K,col);if(o.extra)txt(X,emoT(o.extra),W/2,y+186*K,13*K,'#ffd23f');}
  for(const p of CF){const q=(now-p.t)/1100;if(q<0||q>1)continue;const e=1-Math.pow(1-q,3);X.globalAlpha=1-q;X.fillStyle=p.c;X.save();X.translate(W/2+p.x*e,H*.45+p.y*e+90*q*q);X.rotate(p.a*q);X.fillRect(-5,-5,10,10);X.restore();}X.globalAlpha=1;}
 const emoT=s=>s;
 function prize(now){st='win';tE=now;try{uiSnd('ui_reward',.45);}catch(e){}for(let i=0;i<40;i++)CF.push({t:now+400,x:rnd(-1,1)*W*.42,y:rnd(-1,.5)*H*.5,a:rnd(-9,9),c:pickR(['#ffd23f','#ff4b4b','#3d8bff','#7cf29a','#a855ff'])});btn();}
 function step(now){try{step0(now);}catch(e){console.warn(e);end();}} // сбой в рисовании не оставляет игрока под глухим экраном
 function step0(now){if(dead)return;if(!cvs.isConnected){end();return;}lt=performance.now();if(!t0)t0=now;if(st==='spin'){const k=Math.min(1,(now-t0)/5200);px=62+(tg-62)*ez(k);const i=Math.floor(px/IW);if(i!==li){li=i;try{uiSnd('ui_tick',.3);}catch(e){}}if(k>=1)prize(now);}
  draw(now);if(st==='win'&&now-tE>2600){return;}requestAnimationFrame(step);} // приз показан — дальше картинка стоит, телефон отдыхает
 let B=null;function btn(){B=document.createElement('button');B.className='pxbtn grn2';B.textContent='Забрать';B.style.cssText='position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9001;padding:12px 44px;font-size:22px;min-height:52px';setTimeout(()=>{if(!dead){document.documentElement.appendChild(B);B.onclick=end;}},520);}
 function end(){if(dead)return;dead=1;act=null;window.FH_spin=0;hideAll(false);cvs.remove();if(B)B.remove();for(const k in card)card[k].width=0;for(const c of [cvs,bg,fg])if(c)c.width=c.height=0;o.done&&o.done();}
 /* экран повернули, когда приз уже показан и картинка стоит, — рисуем заново под новый размер; кадры встали (возврат из фона) — показываем приз без прокрутки */
 const tick=setInterval(()=>{if(dead){clearInterval(tick);return;}if(document.hidden||!cvs.isConnected)return;try{const n=performance.now();if(st==='win'){if(innerWidth!==W||innerHeight!==H)draw(n);}else{if(t0&&n-lt>1500&&n-t0>5200){px=tg;prize(n-3000);draw(n);}}}catch(e){end();}},500);
 act={end,get st(){return st;},get x(){return px;}};window.FH_spin=1;
 // сначала готовим все картинки, потом показываем и крутим
 const all=Object.values(im);let go=0;const start=()=>{if(go||dead)return;go=1;try{begin();}catch(e){console.warn(e);end();}},begin=()=>{size();for(let i=0;i<items.length;i++)mk(i);draw(performance.now());document.documentElement.appendChild(cvs);hideAll(true);requestAnimationFrame(step);};
 Promise.all(all.map(g=>(g.decode?g.decode():Promise.resolve()).catch(()=>{g.bad=!g.naturalWidth;}))).then(start);setTimeout(start,1800);}
function roll(gold,title,done){const N=18,win=13,items=[];for(let i=0;i<N;i++)items.push(rollItem(gold));const extra=(giveReward(items[win])||'').trim();save();spin(items,win,{gold,title,extra,done});}
window.FH_roll=roll;
openCase=function(gold){if(act)return;SFX.click();const nm=gold?'Ежедневный бонус':'Бесплатный сундук',ic=gold?'gift':'chest',can=gold?SAVE.bonusLast!==today():Date.now()>=SAVE.chestNext;
 if(!can){popg('<div class="ribbon"><img class="uii" src="assets/ui/'+ic+'.png">'+nm+'</div><div class="waitPic"><i></i><img src="assets/ui/'+ic+'_wait.png"></div><div class="rew waitT">'+(gold?'Новый подарок — завтра!':'Откроется через <b id="cLeft">'+timeLeft(SAVE.chestNext)+'</b>')+'</div><button class="pxbtn grn2" style="padding:8px 30px" onclick="closePop()">Хорошо</button>');
  if(!gold){const el=$('cLeft'),tm=setInterval(()=>{if(!el||!el.isConnected||$('popg').classList.contains('hide')){clearInterval(tm);return;}if(Date.now()>=SAVE.chestNext){clearInterval(tm);openCase(false);return;}el.textContent=timeLeft(SAVE.chestNext);},500);}return;}
 popg('<div class="ribbon"><img class="uii" src="assets/ui/'+ic+'.png">'+nm+'</div><div class="sub">Нажми на '+(gold?'подарок':'сундук')+', чтобы открыть!</div><div class="chestBig" id="cBig"><img src="assets/ui/'+ic+'_b.png"></div><div id="cBtns"><button class="pxbtn red2" style="padding:8px 18px" onclick="closePop()">Закрыть</button></div>');
 // приз определяется и сохраняется сразу: закрытие вкладки не теряет и не удваивает его
 const big=$('cBig');big.onclick=()=>{big.onclick=null;if(act||(gold?SAVE.bonusLast===today():Date.now()<SAVE.chestNext))return;if(gold)SAVE.bonusLast=today();else SAVE.chestNext=Date.now()+4*3600*1000;try{uiSnd('ui_chest',.45);}catch(e){}roll(gold,nm,()=>{closePop();});};};
$('openDaily').onclick=()=>openCase(true);$('openChest').onclick=()=>openCase(false);
})();
