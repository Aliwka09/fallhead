/* FALL HEAD — футбол как в Head Ball 2: суперсилы, бонусы сверху, болельщики, прожекторы, иконки ChatGPT */
(function(){
const IC={};['left','right','jump','nitro','freeze','biggoal','fire','magnet','wall','mgun','rlaunch','hammer','saw','cannon','bolt','ram','spring','drill','mines','flame','laser','shotgun','tesla','cryo','harpoon','oil','sticky','shieldgen','glove','flail','icer','caneh','salute'].forEach(k=>{const i=new Image();i.src='assets/icons/i_'+k+'.png';IC[k]=i;});
const FX={};['ice','shard1','shard2','shard3','puddle','fans0','fans1'].forEach(k=>{const i=new Image();i.src='assets/fx/'+k+'.png';FX[k]=i;});
const ok=im=>im&&im.complete&&im.naturalWidth;
window.FH_IC=IC;
const GYF=820,GD=190,GH=250;
/* ---------- суперсилы ---------- */
const PW={
 freeze:{n:'Заморозка',d:'Соперник превращается в ледышку на 2.5 сек',p:800,ic:'freeze',c:'#7fe3ff'},
 biggoal:{n:'Большие ворота',d:'Ворота соперника растут на 10 сек',p:1200,ic:'biggoal',c:'#ffd23f'},
 fire:{n:'Огненный удар',d:'Следующий удар — мяч летит огненной ракетой',p:600,ic:'fire',c:'#ff8a2b'},
 magnet:{n:'Магнит',d:'Мяч притягивается к твоей машине 4 сек',p:900,ic:'magnet',c:'#ff4b4b'},
 wall:{n:'Стена',d:'Кирпичная стена закрывает твои ворота 6 сек',p:1000,ic:'wall',c:'#c96a3a'}};
const PKEYS=Object.keys(PW);
if(!SAVE.pw)SAVE.pw={own:{fire:1},eq:['fire']};
const PSg=()=>{if(!SAVE.pw)SAVE.pw={own:{fire:1},eq:['fire']};return SAVE.pw;};
function myPowers(){return (PSg().eq||[]).filter(k=>PSg().own[k]).slice(0,2);}
window.FH_myPowers=myPowers;
/* игрок по сети отправляет свои суперсилы вместе с машиной */
const _pl=playerLoadout;playerLoadout=function(type,p){const o=_pl(type,p);try{o.pw=myPowers();}catch(e){}return o;};

/* ---------- чистые машины в футболе ---------- */
const _nr=newRound;newRound=function(){
 const ball=G&&!G.demo&&(G.gm==='ball'||(SEL.gm==='ball'&&!G.gm));
 if(ball&&G.loadout){G.loadout.forEach(l=>{if(!l)return;l.g=null;l.up=Object.assign({},l.up,{ug:{},armor:0});});}
 _nr();
 if(!G||G.demo||G.gm!=='ball')return;
 G.cars.forEach(c=>{c.gadget=null;c.perk=null;c.pcd=1e9;c.turret=false;c.mirror=false;c.armor=0;});
 if(!G.pw){G.pw=[0,1].map(i=>{const l=G.loadout[i]||{};if(G.mode==='bot'&&i===1){const a=PKEYS.slice().sort(()=>Math.random()-0.5);return a.slice(0,G.diff>=1?2:1);}if(G.mode==='pvp'&&!G.net)return myPowers();return (l.pw||myPowers()).slice(0,2);});G.pwUsed=[{},{}];}
 G.ice=[0,0];G.gbig=[0,0];G.fire=[0,0];G.mag=[0,0];G.wallT=[0,0];G.iceSh=[];G.skyCrT=4;G.botPwT=rnd(6,10);
 setBars();};
/* ---------- бонусы сверху: пулемёт и ракетница ---------- */
Object.assign(WEAPONS,{mgun:{name:'ПУЛЕМЁТ!',icon:'🔫',time:5},rlaunch:{name:'РАКЕТНИЦА!',icon:'🚀',time:6}});
const CRI={mgun:'mgun',rlaunch:'rlaunch',cannon:'cannon',rocket:'rlaunch',shield:'shieldgen',saw:'saw'};
{const _e=explode;explode=function(x,y,owner,power){_e(x,y,owner,power);if(G&&G.gm==='ball'&&!G.pred&&owner!=null&&G.cars){const t=G.cars[1-owner];if(t&&!t.dead&&Math.hypot(t.x-x,t.y-y)<115)FH_ballHit(t,3,x,y);}};}
const _dc=drawCrate;drawCrate=function(c,k,t){const im=CRI[k.type]?IC[CRI[k.type]]:null;if(!im||!ok(im))return _dc(c,k,t);
 const y=k.y+Math.sin(k.ph*3)*8;if(k.life<3&&Math.floor(t*10)%2)return;c.save();c.translate(k.x,y);const pop=Math.min(1,k.born*4);c.scale(pop,pop);
 c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,0,4,0,0,62);g.addColorStop(0,'rgba(255,230,120,.7)');g.addColorStop(1,'rgba(255,200,60,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,62,0,7);c.fill();c.restore();
 circ(c,0,0,34,lgrad(c,-34,34,[[0,'#fff6c2'],[1,'#ffb21f']]),4);const w=56,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-w/2,-h/2,w,h);
 const ring=(t*1.2+k.ph)%1;c.globalAlpha=1-ring;c.beginPath();c.arc(0,0,34+ring*30,0,7);c.lineWidth=4;c.strokeStyle='#fff3b0';c.stroke();c.restore();};
function skyCrate(){const WW=G.A.w;for(let i=0;i<12;i++){const x=rnd(420,WW-420);if(G.cars.some(c=>Math.abs(c.x-x)<160))continue;G.crates.push({x,y:rnd(470,540),type:Math.random()<0.55?'mgun':'rlaunch',r:32,life:14,ph:rnd(0,6),born:0});return;}}
/* ---------- попал из оружия — соперник взрывается и 5 секунд не играет ---------- */
const OUT=5,BULLETS=3;
window.FH_ballHit=function(car,n,x,y){if(G.pred||G.state!=='play'||car.dead||car.out>0||car.inv>0||car.weapon==='shield')return;car.bh=(car.bh||0)+n;car.bhT=1.6;if(car.bh>=BULLETS)outCar(car);};
function outCar(car){const x=car.x,y=car.y;for(let i=0;i<4;i++)try{loseWheel(car,i);}catch(e){}
 burst(x,y,34,'#ff8a2b',720,10,.9);burst(x,y,26,'#ffd23f',560,8,.8);burst(x,y,18,'#3a3a44',420,14,1.3,-60);burst(x,y,16,car.color,520,9,1.1);G.rings.push({x,y,r:20,life:.45});
 G.texts.push({x,y:y-90,s:'ПОДБИТ!',col:'#ff8a2b',life:1.3});G.shake=Math.max(G.shake,20);G.hitStop=Math.max(G.hitStop||0,.08);SFX.boom();
 dropWeapon(car);car.dead=true;car.out=OUT;car.bh=0;hold(car);}
function hold(car){car.x=car.idx?G.A.w-420:420;car.y=-2600;car.vx=car.vy=car.w=car.a=0;car.px=car.x;car.py=car.y;car.pa=0;}
function outStep(dt){for(const car of G.cars){if(car.bhT>0&&(car.bhT-=dt)<=0)car.bh=0;if(!(car.out>0))continue;const n0=Math.ceil(car.out);car.out-=dt;hold(car);const X=car.idx?G.A.w-420:420;
  if(car.out>0){const n=Math.ceil(car.out);if(!G.pred&&n<n0&&n>0&&n<4)G.texts.push({x:X,y:GYF-150,s:String(n),col:PCOL[car.idx],life:.9});continue;}
  if(G.pred){car.out=.001;continue;} // вернёт сервер
  const d=makeCar(G.carTypes[car.idx],car.idx?-1:1,X,GYF-330,car.idx);equipCar(d,G.loadout[car.idx].g,G.loadout[car.idx].up);d.gadget=null;d.perk=null;d.pcd=1e9;d.turret=false;d.mirror=false;d.armor=0;d.bot=car.bot;d.inv=1.6;d.out=0;d.actPrev=true;G.cars[car.idx]=d;
  burst(X,GYF-330,24,'#bfefff',420,7,.7);SFX.power&&SFX.power('wall');}}
function fireWeapons(car,dt){if(car.weapon==='mgun'){car.mgF=(car.mgF||0)-dt;if(car.mgF<=0){car.mgF=0.085;const [px,py]=defToWorld(car,car.d.head[0]+40,car.d.head[1]-6),dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f;G.proj.push({kind:'bullet',x:px,y:py,vx:dx*1450+car.vx*0.3+rnd(-30,30),vy:dy*1450+car.vy*0.3+rnd(-50,50)-40,r:6,owner:car.idx,life:0.9});if(Math.random()<0.5)SFX.mg?SFX.mg():tone(180,0.03,'square',0.03);}}
 if(car.weapon==='rlaunch'){car.rlF=(car.rlF||0)-dt;if(car.rlF<=0){car.rlF=1.1;fireRocket(car,1);}}}

/* ---------- ворота: увеличение и стена ---------- */
function bars(){return G.arena.segs.filter(s=>s.bar!=null);}
function setBars(){if(!G||!G.arena)return;const L=40,RX=G.A.w-40;
 for(const side of [0,1]){const big=G.gbig&&G.gbig[side]>0,d=GD+(big?90:0)+14,h=GH+(big?110:0);const a=side===0?L:RX-d,b=side===0?L+d:RX,poly=[[a,GYF-h-16],[b,GYF-h-16],[b,GYF-h],[a,GYF-h]];
  const ss=G.arena.segs.filter(s=>s.bar===side);if(!ss.length){for(let i=0;i<4;i++){const s={bar:side,solid:true};G.arena.segs.push(s);ss.push(s);}G.arena.segs.forEach(s=>{});}
  for(let i=0;i<4;i++){const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%4],dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);Object.assign(ss[i],{ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid:true});}}}
window.FH_setBars=setBars;
/* старые перекладины из modes.js помечаем, чтобы можно было двигать */
const _ba=buildArena;buildArena=function(A){const r=_ba(A);if(A.shape==='soccer'){const L=40,RX=A.w-40;r.segs.forEach(s=>{if(s.solid&&s.miny>=GYF-GH-17&&s.maxy<=GYF-GH+1){s.bar=(s.ax+s.bx)/2<A.w/2?0:1;}});}return r;};
const GSZ=[{d:GD,h:GH,big:false},{d:GD+90,h:GH+110,big:true}];window.FH_goalSize=function(side){return GSZ[G&&G.gbig&&G.gbig[side]>0?1:0];};

/* ---------- применение суперсил ---------- */
function usePower(i,slot){if(!G||G.gm!=='ball'||G.state!=='play')return;const k=(G.pw[i]||[])[slot];if(!k||G.pwUsed[i][k])return;const me=G.cars[i],foe=G.cars[1-i];if(!me||me.dead)return;
 G.pwUsed[i][k]=true;const P=PW[k];G.texts.push({x:me.x,y:me.y-130,s:P.n.toUpperCase()+'!',col:P.c,life:1.3});SFX.power(k);G.shake=Math.max(G.shake,6);
 if(k==='freeze'){G.ice[1-i]=2.5;foe.iceA=foe.a;burst(foe.x,foe.y,30,'#bfefff',420,7,0.7);}
 if(k==='biggoal'){G.gbig[1-i]=10;setBars();liftRoof(1-i);const gx=(1-i)===0?140:G.A.w-140;burst(gx,GYF-200,30,'#ffd23f',500,7,0.8);}
 if(k==='fire'){G.fire[i]=8;}
 if(k==='magnet'){G.mag[i]=4;}
 if(k==='wall'){G.wallT[i]=6;}}
/* ворота выросли на 110 px: кто был на крыше (или над ней) — остаётся сверху, а не оказывается внутри ворот (мяч давал мгновенный гол) */
function liftRoof(side){const t0=GYF-GH-16,x0=side===0?40:G.A.w-40-GD-104,x1=side===0?40+GD+104:G.A.w-40,t1=t0-110,b=G.ball;
 if(b&&b.x>x0&&b.x<x1&&b.y<t0+16){(b.bs||(b.bs=[0,0]))[side]=-1;b.y=Math.min(b.y,t1-b.r);if(b.vy>0)b.vy=0;b.px=null;}
 for(const c of G.cars)if(c.x>x0-60&&c.x<x1+60&&c.y<t0+10&&c.y>t1-60){c.y-=110;if(c.vy>0)c.vy=0;c.px=null;}}
window.FH_usePower=usePower;
function wallX(side){return side===0?40+GD+34:G.A.w-40-GD-34;}
SFX.power=function(k){try{if(k==='freeze'){sPlay('icecrack',0.5,1.3);tone(1800,0.25,'sine',0.05,600);}else if(k==='fire'){sPlay('flame',0.4);tone(220,0.4,'sawtooth',0.05,880);}else{uiSnd('ui_reward',0.45);}}catch(e){}};
SFX.iceBreak=function(){try{sPlay('glass_'+(Math.random()<0.5?0:1),0.55,0.9);sPlay('icecrack',0.4,0.8);}catch(e){}};

/* ---------- шаг: суперсилы, бонусы, бот ---------- */
const _ms=window.MODEstep;window.MODEstep=function(dt){_ms&&_ms(dt);if(!G||G.demo||G.gm!=='ball'||!G.ice)return;const b=G.ball;
 for(let i=0;i<2;i++){const car=G.cars[i];if(!car)continue;
  if(G.ice[i]>0){G.ice[i]-=dt;car.vx*=Math.pow(0.03,dt);car.w*=Math.pow(0.01,dt);if(car.grounded>0)car.vy*=Math.pow(0.2,dt);car.nitro=Math.min(car.nitro,0.2);
   if(G.ice[i]<=0){SFX.iceBreak();for(let s=0;s<9;s++)G.iceSh.push({x:car.x+rnd(-60,60),y:car.y+rnd(-50,30),vx:rnd(-380,380),vy:rnd(-620,-200),a:rnd(0,6),w:rnd(-9,9),k:1+(s%3),sz:rnd(22,40),life:1.8,melt:0});burst(car.x,car.y,26,'#e6fbff',420,6,0.6);}}
  if(G.gbig[i]>0){G.gbig[i]-=dt;if(G.gbig[i]<=0)setBars();}
  if(G.fire[i]>0)G.fire[i]-=dt;if(G.wallT[i]>0)G.wallT[i]-=dt;
  if(G.mag[i]>0&&b&&!car.dead){G.mag[i]-=dt;const [fx,fy]=defToWorld(car,car.d.head[0]+60,car.d.head[1]+20),dx=fx-b.x,dy=fy-b.y,d=Math.hypot(dx,dy)||1;if(d<900){b.vx+=dx/d*2200*dt;b.vy+=dy/d*2200*dt;b.vx*=1-1.5*dt;b.vy*=1-1.5*dt;}}
  fireWeapons(car,dt);unstick(car,i,dt);}
 // стена у ворот — только для мяча
 if(b)for(let side=0;side<2;side++){if(!(G.wallT[side]>0))continue;const x=wallX(side),top=GYF-GH-10;if(b.y>top-b.r&&Math.abs(b.x-x)<b.r+16){const sgn=side===0?1:-1;if((b.x-x)*sgn<b.r+16){b.x=x+sgn*(b.r+16);if(b.vx*sgn<0)b.vx=-b.vx*0.7;SFX.kick(0.7);}}}
 for(let i=G.iceSh.length-1;i>=0;i--){const s=G.iceSh[i];s.vy+=1500*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.w*dt;if(s.y>GYF-8){s.y=GYF-8;s.vy*=-0.25;s.vx*=0.6;s.w*=0.5;s.melt+=dt;}s.life-=dt;if(s.life<=0)G.iceSh.splice(i,1);}
 if(G.state==='play'){G.skyCrT-=dt;if(G.skyCrT<=0){G.skyCrT=rnd(8,12);if(G.crates.length<1)skyCrate();}G.crateT=99;
  G.botPwT-=dt;if(G.botPwT<=0){G.botPwT=rnd(5,9);for(const car of G.cars){if(!car.bot)continue;const i=car.idx,list=(G.pw[i]||[]).filter(k=>!G.pwUsed[i][k]);if(!list.length)continue;const own=i===1?G.A.w-300:300,near=b&&Math.abs(b.x-own)<500;
   const k=list.find(k=>(k==='wall'&&near)||(k==='freeze'&&b&&Math.abs(G.cars[1-i].x-b.x)<300)||(k==='biggoal'&&!near)||(k==='fire'&&b&&Math.abs(car.x-b.x)<400)||(k==='magnet'&&b&&Math.abs(car.x-b.x)<500));if(k&&Math.random()<[0.4,0.6,0.85][G.diff])usePower(i,G.pw[i].indexOf(k));}}}};
/* машина не застревает: лежит на крыше или встала на стенку ворот и не едет — сама подпрыгивает, встаёт на колёса и едет, куда жмут */
function unstick(car,i,dt){const a=Math.abs(normA(car.a));if(G.state!=='play'||car.dead||(G.ice&&G.ice[i]>0)){car.unT=0;car.unA=0;return;}
 if(car.unA>0){car.unA-=dt;const na=normA(car.a);if(Math.abs(na)<0.18&&car.unA<0.45){car.unA=0;car.w*=0.3;return;}
  car.w+=(clamp(-na*8,-10,10)-car.w)*Math.min(1,dt*16);if(car.inp)car.vx+=car.inp*900*dt;return;}
 if(car.unX===undefined||Math.hypot(car.x-car.unX,car.y-car.unY)>45){car.unX=car.x;car.unY=car.y;car.unT=0;return;}
 const roof=a>1.75,wall=a>0.8,flat=car.touch>0||car.grounded>0;
 if(!((roof||(wall&&car.inp))&&flat)){car.unT=Math.max(0,(car.unT||0)-dt);return;}
 car.unT=(car.unT||0)+dt;if(car.unT<(car.inp||car.jw?0.22:0.8))return;
 car.unT=0;car.unX=undefined;car.unA=0.6;car.vy=Math.min(car.vy,-430);const mid=Math.sign(G.A.w/2-car.x)||1,edge=car.x<170||car.x>G.A.w-170;car.vx+=car.inp?car.inp*260:edge?mid*200:0;
 const [bx,by]=defToWorld(car,0,-10);burst(bx,by,8,'#d9c9a8',200,5,0.35);}
/* огненный удар: перехватываем изменение скорости мяча после касания */
const _ms2=window.MODEstep;window.MODEstep=function(dt){const b=G&&G.ball;const pv0=b?b.vx:0,pv1=b?b.vy:0;if(G&&G.gm==='ball'&&!G.demo&&G.cars)outStep(dt);_ms2(dt);if(!b||!G.fire)return;
 for(let i=0;i<2;i++){if(!(G.fire[i]>0))continue;const car=G.cars[i];if(!car)continue;const d=Math.hypot(car.x-b.x,car.y-b.y);const dv=Math.hypot(b.vx-pv0,b.vy-pv1);if(d<220&&dv>250){b.vx*=2.1;b.vy=Math.min(b.vy*1.4,-200);G.fire[i]=0;G.fireBall=1.6;burst(b.x,b.y,30,'#ff8a2b',520,8,0.6);G.texts.push({x:b.x,y:b.y-80,s:'ОГНЕННЫЙ УДАР!',col:'#ff8a2b',life:1.2});SFX.power('fire');}}
 if(G.fireBall>0){G.fireBall-=dt;if(Math.random()<0.7)G.parts.push({x:b.x+rnd(-20,20),y:b.y+rnd(-20,20),vx:-b.vx*0.1+rnd(-40,40),vy:-b.vy*0.1+rnd(-60,0),life:0.4,max:0.4,col:pickR(['#ffd23f','#ff6a2b','#ff3b30']),size:rnd(8,16),grav:-200});}};
/* ворота больше — гол засчитывается по новому размеру */
const _gd=window.FH_goalDetect;
/* ---------- ввод суперсил ---------- */
function pwInput(p,slot){let a=pressed(p+'W'+slot);if(p===0)a=a||keys[slot?'Digit2':'Digit1']||keys[slot?'KeyX':'KeyZ'];else a=a||keys[slot?'KeyL':'KeyK']||keys[slot?'Numpad3':'Numpad2'];return !!a;}
window.FH_pwInput=pwInput;
const _up=update;update=function(rdt){if(G&&!G.demo&&G.gm==='ball'){warm();if(window.FH_warmBall)FH_warmBall();}if(G&&!G.demo&&G.gm==='ball'&&G.pw&&G.cars){G.cars.forEach(c=>{if(c.bot)return;const remote=G.net&&(c.idx===1||G.net.srv),rin=remote?NET.srvIn?NET.srvIn[c.idx]:NET.rin:null;for(const s of [0,1]){const v=remote?!!(rin&&rin['w'+s]):pwInput(c.idx,s);if(v&&!c['pw'+s])usePower(c.idx,s);c['pw'+s]=v;}});}_up(rdt);};
/* серая иконка потраченной суперсилы — один раз в холст: фильтр в каждом кадре до конца матча тормозил игру */
const GRAY={};function grayIc(k,im){const g=GRAY[k];if(g&&g.width)return g;const e=document.createElement('canvas');e.width=96;e.height=Math.max(1,Math.round(96*im.naturalHeight/im.naturalWidth));const x=e.getContext('2d');x.drawImage(im,0,0,e.width,e.height);x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,e.width,e.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0,e.width,e.height);return GRAY[k]=e;}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)for(const k in GRAY){GRAY[k].width=0;delete GRAY[k];}});
/* всё, что впервые появится посреди матча (лёд, осколки, стена, бонусы), раскодируем и рисуем в угол ещё на отсчёте — иначе первый показ = рывок */
let warmQ=null,warmC=null;function warm(){if(warmQ===null){warmQ=[...['ice','shard1','shard2','shard3','puddle'].map(k=>FX[k]),...['wall','biggoal','mgun','rlaunch','freeze','fire','magnet','jump'].map(k=>IC[k])];}
 if(!warmQ.length)return;const im=warmQ[0];if(!ok(im))return void warmQ.push(warmQ.shift());warmQ.shift();try{if(!warmC){warmC=document.createElement('canvas');warmC.width=warmC.height=32;}warmC.getContext('2d').drawImage(im,0,0,32,32);if(warmQ.length<8){const k=PKEYS[warmQ.length%PKEYS.length];if(ok(IC[PW[k].ic]))grayIc(PW[k].ic,IC[PW[k].ic]);}if(warmQ.length===1)glowSpr('#ffd23f');}catch(e){}if(!warmQ.length&&warmC){warmC.width=0;warmC=null;}}
/* кнопки суперсил рядом с прыжком */
const _bts=buttons;buttons=function(){const a=_bts();if(editMode||!G||G.demo||G.gm!=='ball'||!G.pw)return a;const R0=clamp(Math.min(CW,CH)*0.08,36,70)*SAVE.layout[(G.mode==='bot'||G.net)?'bot':'pvp'].s;
 a.filter(b=>b.jump).forEach(j=>{const i=j.p,list=G.pw[i]||[];list.forEach((k,s)=>{const side=j.x>CW/2?-1:1;a.push({id:j.id[0]+'W'+s,x:j.x+side*R0*(1.95+s*1.6),y:j.y-R0*0.15,r:R0*0.7,pw:k,p:i,slot:s});});});return a;};
const _db=drawBtn3D;drawBtn3D=function(c,b,on,edit){
 if(b.pw){const used=G&&G.pwUsed&&G.pwUsed[b.p]&&G.pwUsed[b.p][b.pw],P=PW[b.pw],s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.save();c.globalAlpha=used?0.45:1;c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#1b1d2c';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,used?'#777':'#fff3c0'],[1,used?'#444':P.c]]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  const im=IC[P.ic];if(ok(im)){const w=s*1.35,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(used?grayIc(P.ic,im):im,b.x-w/2,top-h/2,w,h);}
  if(!used&&!edit){const k=(performance.now()/800)%1;c.globalAlpha=1-k;c.beginPath();c.arc(b.x,top,s+k*12,0,7);c.lineWidth=3;c.strokeStyle=P.c;c.stroke();}c.restore();return;}
 if(b.jump&&ok(IC.jump)){const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.save();c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#123a1a';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,'#b6ff8a'],[1,'#2f9e3a']]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();const w=s*1.05,h=w*IC.jump.naturalHeight/IC.jump.naturalWidth;c.drawImage(IC.jump,b.x-w/2,top-h/2,w,h);c.restore();return;}
 if(!b.tur&&!b.perkB&&!b.boost&&!b.act&&!b.jump&&b.d&&ok(IC.left)){const s=b.r,x=b.x,y=b.y,col=PCOL[b.p],w=s,h=s,dep=btnDep(b),rad=s*0.3;c.save();c.globalAlpha=edit?1:(on?1:0.93);
  const top=steelBox(c,x,y,w,h,rad,on,dep,(G&&G.mode==='pvp')||edit?col:null);const im=b.d<0?IC.left:IC.right,iw=w*1.45,ih=iw*im.naturalHeight/im.naturalWidth;c.drawImage(im,x-iw/2,top+h-ih/2,iw,ih);
  if(edit){c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(x-w-8,y-h-8,2*w+16,2*h+dep+16);c.setLineDash([]);txt(c,'И'+(b.p+1),x,y-h-22,16,col,'center',4);}c.restore();return;}
 return _db(c,b,on,edit);};
/* иконки оружия на кнопке удара */
const GI={hammer:'hammer',saw:'saw',cannon:'cannon',rocketl:'rlaunch',tesla:'tesla',cryo:'cryo',flame:'flame',ram:'ram',spring:'spring',drill:'drill',mines:'mines',laser:'laser',shotgun:'shotgun',harpoon:'harpoon',oil:'oil',sticky:'sticky',shieldgen:'shieldgen',glove:'glove',flail:'flail',icer:'icer',caneh:'caneh',salute:'salute',rail:'laser'};
window.FH_GI=GI;
['bubble','boomer','hole'].forEach(k=>{GI[k]=k;const i=new Image();i.src='assets/wpn/'+k+'.png';IC[k]=i;});
const _da=drawActBtn;drawActBtn=function(c,b,on,edit){const car=G&&G.cars?G.cars[b.p]:null,k=car&&car.gadget&&GI[car.gadget],im=k&&IC[k];if(!im||!ok(im))return _da(c,b,on,edit);
 const em=GADGETS[car.gadget].icon;GADGETS[car.gadget].icon='';try{_da(c,b,on,edit);}finally{GADGETS[car.gadget].icon=em;}const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0),w=s*1.25,h=w*im.naturalHeight/im.naturalWidth;c.save();if(car.cd>0)c.globalAlpha=0.6;c.drawImage(im,b.x-w/2,top-h/2,w*1,h);c.restore();};
if(ok(IC.nitro))IMG.ui_nitro=IC.nitro;else IC.nitro.onload=()=>{IMG.ui_nitro=IC.nitro;};

/* ---------- отрисовка: лёд, осколки, стена, большие ворота ---------- */
const _md=window.MODEdraw;window.MODEdraw=function(c,t){_md&&_md(c,t);if(!G||G.gm!=='ball'||!G.ice)return;
 for(let i=0;i<2;i++){const car=G.cars[i];if(!car||!(G.ice[i]>0))continue;const k=Math.min(1,(2.5-G.ice[i])*6),wob=G.ice[i]<0.6?Math.sin(t*60)*3:0;
  if(ok(FX.ice)){const w=230*k,h=w*FX.ice.naturalHeight/FX.ice.naturalWidth;c.save();c.translate(car.x+wob,car.y-10);c.rotate(car.a*0.3);c.globalAlpha=0.92;c.drawImage(FX.ice,-w/2,-h/2-10,w,h);c.restore();}
  else{c.save();c.translate(car.x+wob,car.y-14);c.globalAlpha=0.75;rrect(c,-115*k,-80*k,230*k,150*k,18,'rgba(170,235,255,.75)',5);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-90*k,-64*k,30*k,100*k);c.restore();}
  if(G.ice[i]<0.6&&Math.random()<0.3)burst(car.x+rnd(-80,80),car.y-rnd(0,60),2,'#e6fbff',160,4,0.4);}
 for(const s of G.iceSh){const im=FX['shard'+s.k],a=Math.min(1,s.life/0.8),sc=1-Math.min(0.7,s.melt*0.6);c.save();c.globalAlpha=a;c.translate(s.x,s.y);c.rotate(s.a);if(ok(im)){const w=s.sz*sc,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-w/2,-h/2,w,h);}else{c.fillStyle='rgba(200,240,255,.85)';c.beginPath();c.moveTo(0,-s.sz/2*sc);c.lineTo(s.sz/3*sc,s.sz/3*sc);c.lineTo(-s.sz/3*sc,s.sz/4*sc);c.fill();}c.restore();
  if(s.melt>0.2){c.save();c.globalAlpha=a*0.6;if(ok(FX.puddle)){const w=s.sz*1.6*(0.5+s.melt),h=w*FX.puddle.naturalHeight/FX.puddle.naturalWidth;c.drawImage(FX.puddle,s.x-w/2,GYF-h*0.6,w,h);}else{c.fillStyle='rgba(150,220,255,.6)';c.beginPath();c.ellipse(s.x,GYF-2,s.sz*(0.5+s.melt),5,0,0,7);c.fill();}c.restore();}}
 for(let side=0;side<2;side++){if(G.wallT[side]>0&&ok(IC.wall)){const x=wallX(side),h=GH+10,w=70,a=Math.min(1,G.wallT[side]*2);c.save();c.globalAlpha=a;for(let y=GYF-h;y<GYF;y+=w*0.8)c.drawImage(IC.wall,x-w/2,y,w,w*0.8);c.restore();}
  if(G.gbig[side]>0){const gx=side===0?140:G.A.w-140;c.save();c.globalAlpha=0.5+0.4*Math.sin(t*8);if(ok(IC.biggoal)){const w=120,h=w*IC.biggoal.naturalHeight/IC.biggoal.naturalWidth;c.drawImage(IC.biggoal,gx-w/2,GYF-GH-210,w,h);}c.restore();txt(c,Math.ceil(G.gbig[side])+'',gx,GYF-GH-230,30,'#ffd23f','center',6);}}
 if(G.fire)for(let i=0;i<2;i++){if(G.fire[i]>0&&G.cars[i]&&Math.random()<0.5){const car=G.cars[i];G.parts.push({x:car.x+rnd(-50,50),y:car.y-rnd(10,50),vx:rnd(-30,30),vy:rnd(-160,-60),life:0.35,max:0.35,col:pickR(['#ffd23f','#ff6a2b']),size:rnd(5,9),grav:-100});}}};

/* ---------- болельщики и прожекторы ---------- */
/* передний ряд болельщиков (спрайты ChatGPT) за рекламными бортиками + свет прожекторов */
let fanCv=null;
function fanFrames(){if(fanCv)return fanCv;if(!ok(FX.fans0)||!ok(FX.fans1))return null;fanCv=[FX.fans0,FX.fans1];return fanCv;}
const FANW=[];
window.FH_crowd=function(c,t,im,ww,hh,top,kx,ky){const F=fanFrames();const ex=Math.min(1,G.cheer||0);
 if(F){const n=F[0].naturalWidth/6,fh=F[0].naturalHeight,scale=0.64*kx,sw=n*scale,yb=top+770*ky*(1152/1536)*1.0;
  for(let i=0;i<Math.ceil(ww/sw*1.05);i++){if(!FANW[i])FANW[i]={ph:Math.random()*6,up:0,nx:Math.random()*4,f:Math.floor(Math.random()*6)};const W=FANW[i];
   W.nx-=1/60;if(W.nx<=0){W.up=Math.random()<(0.12+ex*0.75)?rnd(0.6,1.6):0;W.nx=rnd(1,3.5)*(1-ex*0.6);}if(W.up>0)W.up-=1/60;
   const fr=W.up>0||ex>0.6?1:0,bob=Math.sin(t*(1.6+ex*5)+W.ph)*(1.2+ex*4)*ky,X=i*sw*0.86-sw*0.1;
   c.drawImage(F[fr],W.f*n,0,n,fh,X,yb-fh*scale+bob+44*ky,sw,fh*scale);}
  // бортики поверх ног болельщиков
  c.drawImage(im,0,578,im.width,70,0,top+578*ky,ww,70*ky);}
 // прожекторы: мягкие лучи на поле
 c.save();c.globalCompositeOperation='lighter';for(const [lx,ly,dir] of [[112,128,1],[1042,128,-1]]){const X=lx*kx,Y=top+ly*ky,flick=0.85+0.15*Math.sin(t*1.3+lx)+(ex>0.3?0.2*Math.sin(t*17+lx):0);
  const ang=Math.PI/2-dir*0.42+Math.sin(t*0.4+lx)*0.05,len=hh*0.85,sp=0.22;c.save();c.translate(X,Y);c.rotate(ang-Math.PI/2);const g=c.createLinearGradient(0,0,0,len);g.addColorStop(0,'rgba(255,248,210,'+(0.32*flick)+')');g.addColorStop(1,'rgba(255,248,210,0)');c.fillStyle=g;c.beginPath();c.moveTo(-30*kx,0);c.lineTo(30*kx,0);c.lineTo(len*sp,len);c.lineTo(-len*sp,len);c.closePath();c.fill();c.restore();
  c.globalAlpha=0.7*flick;c.drawImage(glowSpr('#fff6d0'),X-90*kx,Y-90*kx,180*kx,180*kx);c.globalAlpha=1;}
 // вспышки фотокамер
 const nF=ex>0.1?7:2;for(let i=0;i<nF;i++){const sd=Math.floor(t*(2+ex*5)+i*5.7),r1=((sd*9301+49297)%233280)/233280,r2=((sd*4271+1237)%233280)/233280;if(((t*(2+ex*5)+i*5.7)%1)>0.12)continue;c.globalAlpha=0.8;c.drawImage(glowSpr('#ffffff'),r1*ww-10,top+(360+r2*200)*ky-10,20,20);}
 c.restore();};

/* ---------- взрыв сильно разбитой машины ---------- */
window.carBoom=function(car){if(!G||G.gm==='ball'||car.dead||G.state!=='play')return;explode(car.x,car.y,1-car.idx,700);burst(car.x,car.y,40,'#ff8a2b',600,10,0.9);burst(car.x,car.y,30,'#3a3a3a',380,12,1.2,-80);G.shake=Math.max(G.shake,24);G.texts.push({x:car.x,y:car.y-120,s:'ВЗОРВАН!',col:'#ff4b4b',life:1.4});car.armor=0;car.inv=0;car.pending=true;SFX.boom();};

/* ---------- магазин суперсил ---------- */
window.openPowers=function(back){let h='<div class="ribbon"><img class="uii" src="assets/icons/i_fire.png">СУПЕРСИЛЫ ДЛЯ ФУТБОЛА</div><div class="sub">Каждую суперсилу можно применить 1 раз за матч. Бери с собой до 2-х.</div><div class="pwl">';
 PKEYS.forEach(k=>{const P=PW[k],own=PSg().own[k],eq=(PSg().eq||[]).includes(k);h+='<div class="pwr'+(eq?' on':'')+'" style="--c:'+P.c+'"><img src="assets/icons/i_'+P.ic+'.png"><div class="pwt"><b>'+P.n+'</b><small>'+P.d+'</small></div>'+(own?'<button class="pxbtn '+(eq?'red2':'grn2')+' pwb" data-k="'+k+'">'+(eq?'Снять':'Взять')+'</button>':'<button class="pxbtn yel2 pwbuy" data-k="'+k+'">'+P.p+' 🪙</button>')+'</div>';});
 popg(h+'</div><button class="pxbtn navy" style="padding:8px 18px;margin-top:8px" id="pwClose">Готово</button>');
 document.querySelectorAll('.pwbuy').forEach(b=>b.onclick=()=>{const k=b.dataset.k,P=PW[k];if(SAVE.coins<P.p){toast('Не хватает монет');try{uiSnd('ui_err',0.4);}catch(e){}return;}SAVE.coins-=P.p;PSg().own[k]=1;PSg().eq=(PSg().eq||[]).filter(x=>PSg().own[x]);if(PSg().eq.length<2)PSg().eq.push(k);save();try{uiSnd('ui_buy',0.5);}catch(e){}openPowers(back);});
 document.querySelectorAll('.pwb').forEach(b=>b.onclick=()=>{const k=b.dataset.k;PSg().eq=PSg().eq||[];if(PSg().eq.includes(k))PSg().eq=PSg().eq.filter(x=>x!==k);else{PSg().eq.push(k);if(PSg().eq.length>2)PSg().eq.shift();}save();try{uiSnd('ui_toggle',0.4);}catch(e){}openPowers(back);});
 $('pwClose').onclick=()=>{hide('popg');if(back)back();try{refreshMain();}catch(e){}};};
const st=document.createElement('style');st.textContent=`.pwl{display:flex;flex-direction:column;gap:8px;min-width:min(620px,86vw);max-height:56vh;overflow:auto;padding:4px}
.pwr{display:flex;align-items:center;gap:12px;padding:8px 12px;border:3px solid #0d0e18;border-radius:14px;background:linear-gradient(90deg,#2a2f62,#1d2048);box-shadow:inset 0 2px 0 #ffffff22}
.pwr.on{background:linear-gradient(90deg,color-mix(in srgb,var(--c) 45%,#2a2f62),#1d2048);box-shadow:inset 0 0 0 2px var(--c),0 0 14px color-mix(in srgb,var(--c) 60%,transparent)}
.pwr img{width:58px;height:46px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 3px 0 #0d0e18)}.pwt{flex:1;text-align:left;display:flex;flex-direction:column}.pwt b{font-size:17px;font-style:italic}.pwt small{font-size:12px;opacity:.85}
.pwr .pxbtn{padding:8px 14px;font-size:15px;min-width:96px}
.adu{padding:6px 10px!important;font-size:13px!important}.adm{font-weight:900;color:#ffd23f;font-size:13px}`;document.head.appendChild(st);

/* ---------- настоящие машины из игры: загрузка и карточка «Классика» ---------- */
function carCanvas(type,w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;try{drawCarTo(cv,type,lookUp(type,0),w/240,0);}catch(e){}return cv;}
window.FH_carCanvas=carCanvas;
function bootCars(){[['bCar','o_hotrod'],['bCar2','o_starter']].forEach(([id,t])=>{const el=document.getElementById(id);if(!el||!CARS[t])return;el.innerHTML='';const cv=carCanvas(t,160,84);cv.style.cssText='position:absolute;left:-16px;top:-18px;width:160px;height:84px;image-rendering:pixelated';el.appendChild(cv);const f=document.createElement('span');f.className='bfire';f.style.cssText='left:-14px;top:30px';el.appendChild(f);});}
/* машины на загрузке теперь готовые картинки в index.html — сразу новые, даже на слабом телефоне */
})();
/* кнопка суперсил в магазине */
(function(){const tb=document.querySelector('#shop .topbar');if(!tb||document.getElementById('sPw'))return;const b=document.createElement('button');b.id='sPw';b.className='pxbtn yel2';b.style.cssText='padding:6px 14px;font-size:min(2vw,17px);display:flex;align-items:center;gap:6px';b.innerHTML='<img src="assets/icons/i_fire.png" style="height:28px;image-rendering:pixelated">СУПЕРСИЛЫ ⚽';b.onclick=()=>{if(window.openPowers)openPowers(()=>{});};const t=tb.querySelector('.stitle');t.after(b);})();
