/* FALL HEAD — режимы игры: Классика, Выживание, Турнир, Испытания, На время, Царь горы, Футбол */
(function(){
const MI={};['ball','goal_blue','goal_red','flag','podium','cup','skull','hourglass'].forEach(k=>{const i=new Image();i.src='assets/modes/'+k+'.png';MI[k]=i;});
const ok=im=>im&&im.complete&&im.naturalWidth;
const GD=190,GH=250,GYF=820,BR=44;
SEL.gm='classic';SEL.chal=SEL.chal||'lowg';
if(!SAVE.modes)SAVE.modes={};const MS=SAVE.modes;MS.best=MS.best||{};

/* ---------- карты для режимов ---------- */
ARENAS.soccer={name:'Стадион',desc:'Футбольное поле с воротами',shape:'soccer',w:1900,g:1500,deco:'img',bg:'soccer',sky:['#070b24','#1b2a5a'],ground:'#3c9a3d',ground2:'#2d7a31',top:'#f4fff0',stand:'#16204a',tint:'rgba(60,120,255,.12)',beam:'rgba(220,240,255,',spawn:[620,1280]};
ARENAS.koth={name:'Вершина',desc:'Холм в центре — держи флаг',shape:'koth',w:1800,g:1500,deco:'img',bg:'koth',sky:["#682b8d","#7a3a9a"],ground:'#8e6a64',ground2:'#634750',top:'#ffd23f',stand:'#2a1a40',tint:'rgba(255,170,80,.12)',beam:'rgba(255,220,170,',spawn:[420,1380]};
const _mp=midProfile;midProfile=function(shape,A){if(shape==='koth'){const WW=A.w||1800,c=WW/2,p=[];for(let x=330;x<WW-320;x+=15){const d=Math.abs(x-c);let h=0;if(d<150)h=105;else if(d<330){const u=(d-150)/180;h=105*(0.5+0.5*Math.cos(Math.PI*u));}p.push([x,GYF-h]);}return p;}if(shape==='soccer')return [];return _mp(shape,A);};
function mkSegs(poly,solid){const out=[];for(let i=0;i<poly.length;i++){const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%poly.length];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.01)continue;out.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid});}return out;}
const _ba=buildArena;buildArena=function(A){const r=_ba(A);if(A.shape!=='soccer')return r;
 const L=40,RX=A.w-40,GY=GYF,F=60,pts=[[L,-3200]].concat(arcPts(L+F,GY-F,F,Math.PI,Math.PI/2,6),arcPts(RX-F,GY-F,F,Math.PI/2,0,6),[[RX,-3200]]);
 const segs=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.01)continue;segs.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by)});}
 // перекладины ворот — твёрдые, на них можно заехать
 [[L,L+GD+14],[RX-GD-14,RX]].forEach(([a,b])=>segs.push(...mkSegs([[a,GY-GH-16],[b,GY-GH-16],[b,GY-GH],[a,GY-GH]],true)));
 const path=new Path2D();path.moveTo(-4000,-3200);pts.forEach(p=>path.lineTo(p[0],p[1]));path.lineTo(5600,-3200);path.lineTo(5600,5000);path.lineTo(-4000,5000);path.closePath();
 const edge=new Path2D();edge.moveTo(pts[1][0],pts[1][1]-650);for(let i=1;i<pts.length-1;i++)edge.lineTo(pts[i][0],pts[i][1]);edge.lineTo(RX,GY-650);
 return Object.assign(r,{pts,segs,path,edge});};

/* ---------- описание режимов ---------- */
const MODES=[
 {k:'crown',n:'КОРОНА',ic:'assets/modes/crown.png',col:'#ffc21f',tag:'Бот · По сети',d:'На поле одна корона. Держи её 20 секунд! Врежешься в короля — корона твоя, попадёшь по голове — он взорвётся.',f:['1–2 минуты','Без остановок','Любая карта'],vs:['bot','net']},
 {k:'stars',n:'ЗВЕЗДОПАД',ic:'assets/modes/shoot.png',col:'#ff9d2b',tag:'Бот · По сети',d:'Собери больше звёзд за 75 секунд. Удар по голове выбивает из соперника три звезды — подбирай! В конце падают золотые, по 3 очка.',f:['75 секунд','Золотая звезда ×3','Без остановок'],vs:['bot','net']},
 {k:'bomb',n:'ГОРЯЧАЯ БОМБА',ic:'assets/modes/bomb.png',col:'#e2562a',tag:'Бот · По сети',d:'На одной из машин тикает бомба. Коснись соперника — и бомба у него! У кого взорвалась, тот проиграл раунд.',f:['До 4 побед','Без оружия','Фитиль всё короче'],vs:['bot','net']},
 {k:'arms',n:'ГОНКА ВООРУЖЕНИЙ',ic:'assets/modes/arms.png',col:'#5f8f3a',tag:'Бот · По сети',d:'У обоих одинаковое оружие. Попал по голове — получил следующее. Последний удар нужно сделать без оружия!',f:['5 ступеней','Оружие каждый матч другое','Честно: всё поровну'],vs:['bot','net']},
 {k:'classic',n:'КЛАССИКА',car:'o_hotrod',ic:'',col:'#ffb21f',tag:'Бот · По сети',d:'Бей соперника по голове. Кто первым возьмёт 3 короны — тот и победил.',f:['3 короны','Все карты','Оружие с неба'],vs:['bot','net']},
 {k:'ball',n:'ФУТБОЛ',ic:'assets/modes/ball.png',col:'#3fcf5a',tag:'Бот · По сети',d:'Машины без оружия, огромный мяч и ворота. Забей 5 голов! Бонусы висят в воздухе — прыгай за ними.',f:['Кнопка ПРЫЖОК','Суперсилы','Сальто-удар','Удар крышей','Стреляй по мячу'],vs:['bot','net']},
 {k:'koth',n:'ЦАРЬ ГОРЫ',ic:'assets/modes/flag.png',col:'#ff5a4a',tag:'Бот · По сети',d:'Займи вершину холма и держи флаг. Каждая секунда — очко. Набери 15 — и ты царь горы!',f:['+1 очко каждую секунду','Удар по голове +3','Сталкивай с холма'],vs:['bot','net']},
 {k:'time',n:'НА ВРЕМЯ',ic:'assets/modes/hourglass.png',col:'#4fc3ff',tag:'Бот · По сети',d:'90 секунд безумия. Каждый удар по голове — очко, а удар в полёте — сразу два!',f:['Быстрый респаун','Удар в полёте ×2','Больше оружия'],vs:['bot','net']},
 {k:'chal',n:'ИСПЫТАНИЯ',ic:'assets/ui/p_shock.png',col:'#b46bff',tag:'Бот · По сети',d:'Особые правила, которые меняют всю игру. Выбери испытание ниже.',f:['6 испытаний','Награда ×1.5'],vs:['bot','net'],chal:true},
 {k:'survival',n:'ВЫЖИВАНИЕ',ic:'assets/modes/skull.png',col:'#ff7a2b',tag:'Только соло',d:'Боты идут волнами и становятся всё злее. У тебя 3 жизни — сколько волн продержишься?',f:['3 жизни','Боты сильнее с каждой волной','Рекорд волн'],vs:['solo']},
 {k:'tour',n:'ТУРНИР',ic:'assets/modes/cup.png',col:'#ffd23f',tag:'Только соло',d:'8 соперников подряд, в финале — БОСС. В финале — огромный БОСС с бронёй.',f:['8 боёв подряд','Бои до 2 побед','Кубок и 30 💎'],vs:['solo']}
];
const CHALS=[
 {k:'lowg',n:'🌙 Низкая гравитация',d:'Машины летают как на Луне'},
 {k:'nonitro',n:'🚫 Без нитро',d:'Только мотор и мастерство'},
 {k:'mega',n:'🔥 Бесконечное нитро',d:'Нитро не кончается'},
 {k:'sky',n:'⚒ Дождь наковален',d:'С неба падает каждые 3 сек'},
 {k:'arms',n:'💥 Оружейный хаос',d:'Бонусы сыплются без остановки'},
 {k:'mix',n:'🎲 Микс',d:'Два случайных испытания'}];
const MNAME={};MODES.forEach(m=>MNAME[m.k]=m.n);window.FH_MODES={MODES,MNAME,CHALS};
const TOUR=[{n:'НОВИЧОК',car:'o_starter',d:0},{n:'ШУСТРИК',car:'g_rally',d:0},{n:'ЖЕЛЕЗЯКА',car:'c_armored',d:1},{n:'ПОДЖИГАТЕЛЬ',car:'o_dragon',d:1},{n:'ЛЕДЫШКА',car:'o_ice',d:1},{n:'КИБОРГ',car:'o_robot',d:2},{n:'ТАРАН',car:'o_dozer',d:2},{n:'БОСС',car:'g_truck',d:2,boss:true}];
const BUFFS=[{k:'helmet',n:'🪖 Шлем',w:'ШЛЕМ',c:'#9ab4ff'},{k:'nitro',n:'⚡ Турбо-нитро',w:'ТУРБО',c:'#59d7ff'},{k:'weapon',n:'🔫 Оружие на старте',w:'ПУШКА',c:'#ff8a2b'},{k:'coins',n:'🪙 Монеты ×2',w:'×2 🪙',c:'#ffd23f'},{k:'shield',n:'🛡 Щит на старте',w:'ЩИТ',c:'#7ee35a'},{k:'none',n:'😬 Пусто',w:'ПУСТО',c:'#8a8a9a'}];
const tourCar=o=>CARS[o.car]?o.car:pickR(CAR_ORDER);

/* ---------- запуск матча ---------- */
const _sm=startMatch;startMatch=function(demo){if(demo)return _sm(demo);const gm=SEL.gm||'classic';let bak=null;
 if(gm==='ball'||gm==='koth'){bak=SEL.arena;SEL.arena=gm==='ball'?'soccer':'koth';}
 else if(gm==='survival'||gm==='tour'){bak=SEL.arena;SEL.arena='random';}
 try{_sm(demo);}finally{if(bak!==null){SEL.arena=bak;saveSel();}}};
function initMode(){const gm=SEL.gm||'classic';G.gm=gm;
 if(gm==='ball'){G.winScore=5;G.noSD=true;G.mtime=180;}
 else if(gm==='koth'){G.winScore=1e9;G.noSD=true;G.mtime=150;G.kp=[0,0];G.kf=[0,0];G.kT=15;}
 else if(gm==='time'){G.winScore=1e9;G.noSD=true;G.mtime=90;}
 else if(gm==='survival'){G.winScore=1e9;G.mtime=1e9;G.wave=1;G.lives=3;G.waveNew=true;}
 else if(gm==='tour'){G.winScore=2;const st=MS.tour||{stage:0};const o=TOUR[Math.min(7,st.stage)];G.stage=st.stage;G.buff=st.buff||'none';G.diff=o.d;G.carTypes[1]=tourCar(o);G.loadout[1]=botLoadout(o.d);if(o.boss)G.loadout[1].up.armor=2;G.oppName=o.n;}
 else if(gm==='chal'){let ch=SEL.chal||'lowg';let list=[ch];if(ch==='mix'){const p=['lowg','nonitro','mega','sky','arms'].sort(()=>Math.random()-0.5);list=[p[0],p[1]].filter((x,i,a)=>!(x==='mega'&&a.includes('nonitro'))&&!(x==='nonitro'&&a.includes('mega')));}
  G.chals=list;if(list.includes('lowg'))G.gmul=0.5;}
 if((gm==='survival'||gm==='tour')&&!G.names){const me=(typeof myName==='function'?myName():'ИГРОК');G.names=[me,gm==='tour'?G.oppName:'ВОЛНА 1'];}}
const _nr=newRound;newRound=function(){
 if(G&&!G.demo&&!G.gm)initMode();
 if(G&&G.gm==='survival'&&G.waveNew){G.waveNew=false;const w=G.wave;G.diff=w<=2?0:w<=5?1:2;G.carTypes[1]=pickR(CAR_ORDER);G.loadout[1]=botLoadout(G.diff);if(w>=6)G.loadout[1].up.armor=1;if(w>=9)G.loadout[1].up.armor=2;if(G.names)G.names[1]='ВОЛНА '+w;}
 _nr();
 if(!G||G.demo)return;
 if(G.gm==='ball'){const WW=G.A.w;G.ball={x:WW/2,y:GYF-BR-1,vx:0,vy:0,a:0,w:0,r:BR,trail:[]};G.kick=[0,0];}
 if(G.gm==='tour'&&G.cars[0]){const c=G.cars[0],b=G.buff;if(b==='helmet')c.armor=(c.armor||0)+1;if(b==='nitro'){c.nitroU=2.2;c.nitro=1;}if(b==='weapon')giveWeapon(c,pickR(['cannon','saw']));if(b==='shield')giveWeapon(c,'shield');}
 if(G.gm==='survival'&&G.cars[1]){if(G.wave>=8)G.cars[1].nitroU=1.6;if(G.wave>=6)G.cars[1].armor=Math.max(G.cars[1].armor||0,G.wave>=9?2:1);}
 if(G.gm==='tour'&&G.cars[1]&&TOUR[Math.min(7,G.stage)].boss)G.cars[1].armor=2;};

/* ---------- удары и очки ---------- */
window.MODEhit=function(car){if(!G||G.gm!=='ball')return false;if(!(car.bam>0)){car.bam=0.6;const hc=car.circles.find(q=>q.t==='head');if(hc){const [hx,hy]=defToWorld(car,car.d.head[0],car.d.head[1]);G.texts.push({x:hx,y:hy-50,s:'БАМ!',col:'#fff',life:0.6});}}return true;};
const _ko=ko;ko=function(dead){const pre=G.score.slice();_ko(dead);if(G.demo)return;const gm=G.gm;
 if(dead.length!==1){if(gm==='survival'){G.lives--;G.banner={t:'НИЧЬЯ!',s:'−1 жизнь',col:'#fff'};}return;}
 const wi=1-dead[0].idx;
 if(gm==='time'){const hc=G.cars[wi];if(hc&&hc.grounded===0){G.score[wi]++;G.banner={t:pname(wi)+' +2',s:'УДАР В ПОЛЁТЕ!',col:PCOL[wi]};}}
 else if(gm==='koth'){G.score=pre;G.kp[wi]+=3;G.banner={t:pname(wi),s:'+3 СЕКУНДЫ НА ХОЛМЕ',col:PCOL[wi]};}
 else if(gm==='survival'){G.score=pre;if(wi===0){G.wave++;G.waveNew=true;const c=2+G.wave;earn(c);G.banner={t:'ВОЛНА '+(G.wave-1)+' ✔',s:'+'+c+' 🪙  дальше злее!',col:'#7ee35a'};try{uiSnd&&uiSnd('ui_wave',0.5);}catch(e){}}
  else{G.lives--;G.banner={t:'−1 ЖИЗНЬ',s:G.lives>0?'осталось: '+'❤'.repeat(G.lives):'ЖИЗНИ КОНЧИЛИСЬ',col:'#ff4b4b'};}}};
function goal(i){if(G.state!=='play'||G.pred)return;G.state='ko';G.koT=0;G.timeScale=0.4;G.shake=16;G.score[i]++;
 const b=G.ball,cx=i===1?40+GD/2:G.A.w-40-GD/2;burst(cx,GYF-120,40,'#ffffff',620,7,1);burst(cx,GYF-120,30,PCOL[i],560,8,1);burst(cx,GYF-160,26,'#ffd23f',500,6,1);
 G.banner={t:'ГОЛ!',s:pname(i)+' забивает! '+G.score[0]+':'+G.score[1],col:PCOL[i]};G.cheer=1;G.cheerSide=i;for(let k=0;k<90;k++)G.parts.push({x:rnd(cam.x-900,cam.x+900),y:rnd(-200,250),vx:rnd(-60,60),vy:rnd(60,220),life:3,max:3,col:pickR(['#ffd23f','#ffffff',PCOL[i],PCOL[i]]),size:rnd(5,9),grav:80});SFX.goal(i);}
SFX.goal=function(i){try{audio();const me=window.NET&&NET.on&&NET.role==='guest'?1:0;const local=G&&G.mode==='pvp'&&!G.net;const good=local||i===me;
 uiSnd(good?'ui_goal':'ui_miss',0.6);sPlay(good?'crowd_cheer':'crowd_groan',0.75);if(!good)setTimeout(()=>sPlay('crowd_cheer',0.25),300);if(good){noise(1.4,0.09,1400);[0,0.12,0.24].forEach(d=>tone(2600,0.09,'sine',0.05,2900,d));}else tone(300,0.5,'sawtooth',0.05,140);}catch(e){}};
SFX.ooh=function(){try{sPlay('crowd_ooh',0.6);}catch(e){}};
SFX.kick=function(v){try{sPlay('punch_'+(Math.random()<0.5?0:1),0.25+0.45*v,0.9+Math.random()*0.25);}catch(e){}};
SFX.bounce=function(v){try{sPlay('punch_1',0.05+0.3*v,1.35-0.25*v);}catch(e){}};
SFX.tick=function(hi){try{if(!(window.uiSnd&&uiSnd('ui_tick',hi?0.6:0.4)))tone(hi?1400:1000,0.05,'square',0.05);}catch(e){}};
SFX.whistle=function(){try{tone(2700,0.35,'sine',0.07,2500);tone(2720,0.35,'square',0.015,2520);}catch(e){}};

/* ---------- физика мяча, холм, испытания ---------- */
/* МЯЧ. Полый шар: тяжесть чуть мягче машинной (мяч «висит»), лёгкое сопротивление воздуха, подкрутка, отскок тем слабее, чем сильнее удар,
 трение в точке касания связывает скорость и вращение — мяч катится без проскальзывания. Всё состояние — числа в G.ball, без случайностей: гость считает то же самое */
const BP={g:0.8,drag:0.00021,mag:0.0036,mu:0.5,roll:46,rollK:0.16,I:0.6,soft:2100};
/* удар и трение о поверхность с нормалью n; (sx,sy) — скорость поверхности. Возвращает силу удара по нормали */
function ballContact(b,nx,ny,sx,sy,e,mu){const rx=b.vx-sx,ry=b.vy-sy,vn=rx*nx+ry*ny;if(vn>=0)return 0;const jn=-(1+e)*vn;b.vx+=nx*jn;b.vy+=ny*jn;
 const tx=-ny,ty=nx,u=rx*tx+ry*ty-b.w*b.r,m=mu*jn,j=clamp(-u*BP.I/(1+BP.I),-m,m);b.vx+=tx*j;b.vy+=ty*j;b.w-=j/(BP.I*b.r);return -vn;}
function ballSq(b,nx,ny,v){const k=Math.min(0.24,(v-260)/6500);if(k>(b.sq||0)){b.sq=k;b.sa=Math.atan2(ny,nx);}}
/* мяч не уходит за стены и пол и не продавливается сквозь крышу ворот (раньше это давало ложный гол); если машина его зажала — мягко отодвигаем машину */
function ballHold(b){const x0=40+b.r,x1=G.A.w-40-b.r,y1=GYF-b.r;let pin=false;
 if(b.x<x0){b.x=x0;pin=true;if(b.vx<0)b.vx*=-0.5;}else if(b.x>x1){b.x=x1;pin=true;if(b.vx>0)b.vx*=-0.5;}if(b.y>y1){b.y=y1;pin=true;if(b.vy>0)b.vy=0;}
 const S=b.bs||(b.bs=[0,0]),Q=G.arena.segs.__bars||G.arena.segs;for(let i=0;i<2;i++){let a=1e9,z=-1e9,t=1e9,u=-1e9;for(let j=0;j<Q.length;j++){const s=Q[j];if(s.bar!==i)continue;if(s.minx<a)a=s.minx;if(s.maxx>z)z=s.maxx;if(s.miny<t)t=s.miny;if(s.maxy>u)u=s.maxy;}
  if(b.x<a||b.x>z){S[i]=0;continue;}if(!S[i])S[i]=b.y<(t+u)/2?-1:1; // с какой стороны перекладины был мяч
  if(S[i]<0&&b.y>t-b.r){b.y=t-b.r;pin=true;if(b.vy>0)b.vy=0;}else if(S[i]>0&&b.y<u+b.r){b.y=u+b.r;pin=true;if(b.vy<0)b.vy=0;}}
 if(!pin)return;
 for(const car of G.cars){if(car.dead||Math.abs(car.x-b.x)>300||Math.abs(car.y-b.y)>300)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);let bp=5,bx=0,by=0;
  for(const c of car.circles){const dx=b.x-(car.x+c.lx*cs-c.ly*sn),dy=b.y-(car.y+c.lx*sn+c.ly*cs),d=Math.hypot(dx,dy)||1e-3,p=b.r+c.r-d;if(p>bp){bp=p;bx=dx/d;by=dy/d;}}
  if(bp>5){const m=Math.min(5,(bp-5)*0.35);car.x-=bx*m;car.y-=by*m;const v=car.vx*bx+car.vy*by;if(v>0){car.vx-=bx*v*0.12;car.vy-=by*v*0.12;}}}}
function ballStep(dt){const b=G.ball;if(!b)return;const g=G.A.g*(G.gmul||1);
 if(G.state==='count'){b.vx=b.vy=b.w=0;return;}
 if(b.sq>0)b.sq=b.sq<0.004?0:b.sq*(1-13*dt);
 {const sp=Math.hypot(b.vx,b.vy),k=BP.drag*sp+(sp>BP.soft?(sp-BP.soft)*0.004:0),mx=-BP.mag*b.w*b.vy,my=BP.mag*b.w*b.vx; // воздух + подкрутка
  b.vx+=(mx-b.vx*k)*dt;b.vy+=(g*BP.g+my-b.vy*k)*dt;b.w*=1-0.25*dt;}
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;
 const WW=G.A.w,dir=b.x<WW/2?1:-1,play=G.state==='play';
 const NS=segsNear(b.x-b.r-4,b.x+b.r+4);for(let si=0;si<NS.length;si++){const s=NS[si];if(b.x<s.minx-b.r||b.x>s.maxx+b.r||b.y<s.miny-b.r||b.y>s.maxy+b.r)continue;
  const ex=s.bx-s.ax,ey=s.by-s.ay,t=clamp(((b.x-s.ax)*ex+(b.y-s.ay)*ey)/(ex*ex+ey*ey||1),0,1),qx=s.ax+ex*t,qy=s.ay+ey*t,dx=b.x-qx,dy=b.y-qy,d=Math.sqrt(dx*dx+dy*dy);if(d>=b.r)continue;
  const nx=d>1e-4?dx/d:s.nx,ny=d>1e-4?dy/d:s.ny,v0=-(b.vx*nx+b.vy*ny);
  if(v0>0){if(s.solid&&v0>450&&!(G.oohT>0)&&play){G.oohT=2;SFX.ooh();G.cheer=Math.max(G.cheer||0,0.45);G.texts.push({x:b.x,y:b.y-70,s:'ШТАНГА!',col:'#ffffff',life:1});}
   // от травы: низкие отскоки гаснут, высокие — живые; ниже 38 px/с мяч просто катится
   ballContact(b,nx,ny,0,0,v0<38?0:0.84-0.18*Math.min(1,v0/1900),BP.mu);if(v0>260)ballSq(b,nx,ny,v0);if(v0>150&&SFX.bounce)SFX.bounce(Math.min(1,v0/1700));}
  if(ny<-0.7&&v0<38){const v=Math.abs(b.vx),f=Math.min(1,(BP.roll+v*BP.rollK)*dt/(v||1));b.vx-=b.vx*f;b.w-=b.w*f;if(s.solid)b.vx+=dir*300*dt;} // катится и останавливается; крыша ворот чуть покатая — мяч сам скатывается в поле
  b.x=qx+nx*b.r;b.y=qy+ny*b.r;}
 let sq=0,snx=0; // касание машин: одна усреднённая точка и один толчок за шаг, а не рывок от каждого кружка кузова
 for(const car of G.cars){if(car.dead||Math.abs(car.x-b.x)>300||Math.abs(car.y-b.y)>300)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);let sw=0,ax=0,ay=0,px=0,py=0,pen=0;
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,dx=b.x-wx,dy=b.y-wy,R=b.r+c.r;if(Math.abs(dx)>=R||Math.abs(dy)>=R)continue;const d=Math.sqrt(dx*dx+dy*dy);if(d>=R||d<1e-3)continue;
   const p=R-d,q=p*p;sw+=q;ax+=dx/d*q;ay+=dy/d*q;px+=(wx+dx/d*c.r)*q;py+=(wy+dy/d*c.r)*q;if(p>pen)pen=p;}
  if(!sw)continue;let l=Math.sqrt(ax*ax+ay*ay),nx,ny;if(l<sw*0.05){nx=0;ny=-1;}else{nx=ax/l;ny=ay/l;}
  const rx=px/sw-car.x,ry=py/sw-car.y,vcx=car.vx-car.w*ry,vcy=car.vy+car.w*rx,vr=(b.vx-vcx)*nx+(b.vy-vcy)*ny,out=Math.min(7,pen*0.3);
  b.x+=nx*out;b.y+=ny*out;if(sq&&nx*snx<-0.2)b.vy-=2600*dt;sq++;snx=nx; // зажат между двумя машинами — выскальзывает вверх
  if(vr>=0)continue;let m=1,trick=null;const hitV=-vr,ux=sn,uy=-cs,roof=nx*ux+ny*uy;
  if(hitV>160){if(car.grounded===0&&Math.abs(car.w)>5.5){m=1.55;trick='САЛЬТО-УДАР!';}else if(roof>0.55&&car.vy<-150){m=1.35;trick='УДАР КРЫШЕЙ!';}else if(car.nOn){m=1.28;trick='ПУШЕЧНЫЙ УДАР!';}}
  const e=(hitV<70?0:0.16+0.26*Math.min(1,hitV/1100)),bx0=b.vx,by0=b.vy;ballContact(b,nx,ny,vcx,vcy,(1+e)*m-1,0.35);
  if(hitV>220&&car.grounded>0&&ny<0.2&&b.y>GYF-b.r-30)b.vy-=Math.min(330,hitV*0.3); // удар с земли чуть подбрасывает мяч — удобно вести и навешивать
  if(trick==='УДАР КРЫШЕЙ!')b.vy-=180;
  const im=(1+e)*m*hitV;car.vx+=(bx0-b.vx)*0.1*car.invM;car.vy+=(by0-b.vy)*0.1*car.invM*(car.grounded>0?0.3:1);
  if(hitV>260)ballSq(b,nx,ny,hitV);if(im>240)SFX.kick(Math.min(1,im/1700));
  const k=G.kick[car.idx]||0;if(trick&&k<=0&&im>500){G.kick[car.idx]=0.7;G.texts.push({x:b.x,y:b.y-70,s:trick,col:trick[0]==='С'?'#ffd23f':trick[0]==='У'?'#7ee35a':'#59d7ff',life:1.1});burst(b.x,b.y,16,'#fff3b0',420,6,0.45);G.shake=Math.max(G.shake,8);SFX.pick&&SFX.pick();}}
 ballHold(b);
 if(G.oohT>0)G.oohT-=dt;G.kick[0]=Math.max(0,(G.kick[0]||0)-dt);G.kick[1]=Math.max(0,(G.kick[1]||0)-dt);
 // выстрелы по мячу
 for(let i=G.proj.length-1;i>=0;i--){const p=G.proj[i];if(Math.hypot(p.x-b.x,p.y-b.y)<p.r+b.r){
  if(p.kind==='rocket'||p.kind==='bomb'){G.proj.splice(i,1);explode(p.x,p.y,p.owner,560);continue;}
  const k=p.kind==='bullet'?0.07:0.5;b.vx+=p.vx*k;b.vy+=p.vy*k-(p.kind==='bullet'?20:120);b.w+=clamp(((p.y-b.y)*p.vx-(p.x-b.x)*p.vy)*-1e-4,-3,3);burst(p.x,p.y,p.kind==='bullet'?3:12,'#ffe28a',260,4,0.3);if(p.kind!=='bullet'){SFX.kick(0.8);G.texts.push({x:b.x,y:b.y-70,s:'В ЯБЛОЧКО!',col:'#ff8a2b',life:0.9});}G.proj.splice(i,1);}}
 for(const e of (G.w2||[])){if(e.k==='pel'&&!e.hb&&Math.hypot(e.x-b.x,e.y-b.y)<b.r+8){e.hb=1;b.vx+=(e.vx||0)*0.1;b.vy+=(e.vy||0)*0.1-30;}
  if(e.k==='beam'&&!e.hb){e.hb=1;const [qx,qy]=closest(b.x,b.y,{ax:e.x0,ay:e.y0,bx:e.x1,by:e.y1});if(Math.hypot(b.x-qx,b.y-qy)<b.r){const L=Math.hypot(e.x1-e.x0,e.y1-e.y0)||1;b.vx+=(e.x1-e.x0)/L*1300;b.vy+=(e.y1-e.y0)/L*1300-300;SFX.kick(1);}}}
 if(b.y>1400||b.x<-200||b.x>WW+200){b.x=WW/2;b.y=400;b.vx=b.vy=b.w=0;}
  const gl=b.x<WW/2,L0=gSize(gl?0:1),R0=L0,inL=gl&&b.y>GYF-L0.h+b.r*0.3&&b.x<40+L0.d-b.r*0.6,inR=!gl&&b.y>GYF-R0.h+b.r*0.3&&b.x>WW-40-R0.d+b.r*0.6;
 if(play){if(inL)goal(1);else if(inR)goal(0);}else if(inL||inR){b.vx*=1-7*dt;if(b.vy<0)b.vy*=1-7*dt;b.w*=1-4*dt;}} // после гола мяч гасит сетка
const GS0={d:GD,h:GH},gSize=i=>window.FH_goalSize?FH_goalSize(i):GS0;
function closest(px,py,s){const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy||1;let t=((px-s.ax)*dx+(py-s.ay)*dy)/l2;t=Math.max(0,Math.min(1,t));return [s.ax+dx*t,s.ay+dy*t];}
const _ex=explode;explode=function(x,y,owner,power){_ex(x,y,owner,power);const b=G&&G.ball;if(!b)return;const d=Math.hypot(b.x-x,b.y-y)||1;if(d<240){const k=(1-d/240)*power*1.5;b.vx+=(b.x-x)/d*k;b.vy+=(b.y-y)/d*k-k*0.5;}};
const _fl=fireLaser;fireLaser=function(car){_fl(car);const b=G&&G.ball;if(!b)return;const [sx,sy]=laserOrigin(car);const dx=Math.cos(car.a)*car.f,dy=Math.sin(car.a)*car.f;const t=(b.x-sx)*dx+(b.y-sy)*dy;if(t>0&&t<1100&&Math.hypot(b.x-(sx+dx*t),b.y-(sy+dy*t))<b.r+6){b.vx+=dx*1200;b.vy+=dy*1200-350;SFX.kick(1);G.texts.push({x:b.x,y:b.y-70,s:'ЛАЗЕРОМ!',col:'#ff4b4b',life:0.9});}};
function kothStep(dt){if(G.state!=='play'||G.pred)return;const c=G.A.w/2;const inZ=G.cars.map(car=>!car.dead&&Math.abs(car.x-c)<185&&car.y<GYF-55);
 G.kOwner=inZ[0]&&!inZ[1]?0:inZ[1]&&!inZ[0]?1:inZ[0]&&inZ[1]?2:-1;G.kf=G.kf||[0,0];
 if(G.kOwner===0||G.kOwner===1){const i=G.kOwner;G.kf[i]+=dt;G.kf[1-i]=0;G.lastAct=G.time;if(G.kf[i]>=1){G.kf[i]-=1;G.kp[i]++;const car=G.cars[i];G.texts.push({x:car.x,y:car.y-110,s:'+1',col:PCOL[i],life:0.8});SFX.tick&&SFX.tick(G.kp[i]>=G.kT-3);}}
 else{G.kf[0]=Math.max(0,G.kf[0]-dt*2);G.kf[1]=Math.max(0,G.kf[1]-dt*2);}
 G.score=[G.kp[0],G.kp[1]];if(G.ot&&G.kp[0]!==G.kp[1]){matchEnd();return;} // овертайм: кто первый взял секунду — тот и победил
 for(let i=0;i<2;i++)if(G.kp[i]>=G.kT){G.score[i]=Math.max(G.score[i],G.score[1-i]+1);matchEnd();return;}}
function botBall(){const b=G.ball;if(!b||G.state!=='play')return;for(const me of G.cars){if(!me.bot||me.dead||me.grounded===0)continue;const dir=me.idx===1?-1:1,dx=b.x-me.x,rel=-dx*dir,toward=Math.sign(me.vx)===Math.sign(dx)&&Math.abs(me.vx)>250;
  if(rel>=-30&&Math.abs(dx)<240&&toward&&b.y>GYF-140)me.wantJump=true; // не на той стороне — перепрыгиваем мяч
  else if(Math.abs(dx)<170&&b.y<me.y-80&&b.y>me.y-240&&Math.random()<[0.04,0.08,0.15][G.diff])me.wantJump=true;}} // мяч сверху — прыгаем и бьём
function jumpStep(dt){for(const car of G.cars){if(car.dead)continue;const want=car.bot?car.wantJump:car.jw;
  if(want&&(car.grounded>0||car.touch>0&&car.y>GYF-130)&&!(car.jCd>0)&&G.state==='play'){const ux=Math.sin(car.a),uy=-Math.cos(car.a),up=uy<-0.3?1:0.5;car.vx+=ux*110*up;car.vy=Math.max(-560,Math.min(car.vy,0)*.4+(uy*440*up-70));/* прыжок маленький: закрыть ворота и ударить по мячу, но не улететь */car.jCd=0.55;car.jumped=0.5;const [bx,by]=defToWorld(car,0,30);burst(bx,by,12,'#d9f5c9',280,5,0.4);SFX.boing&&SFX.boing();}
  if(car.jCd>0)car.jCd-=dt;if(car.jumped>0)car.jumped-=dt;car.wantJump=false;if(car.bam>0)car.bam-=dt;}}
window.jumpInput=function(p){if(!G||G.gm!=='ball')return false;let a=pressed(p+'J');if(p===0){a=a||keys.KeyW||((G.mode==='bot'||G.net)&&keys.ArrowUp);}else a=a||keys.ArrowUp;return !!a;};
/* кнопка ПРЫЖОК в футболе (для каждого игрока) */
const _bts=buttons;buttons=function(){const a=_bts();if(editMode||!G||G.demo||G.gm!=='ball'||!G.cars)return a;const key=(G.mode==='bot'||G.net)?'bot':'pvp',ME=netMe(),L=SAVE.layout[key],R0=clamp(Math.min(CW,CH)*0.08,36,70)*L.s;
 for(const pl of (key==='bot'?[0]:[0,1])){const fb=L.b.find(b=>b.id===pl+'A');if(!fb)continue;const fx=clamp(fb.fx,0,1)*CW,fy=clamp(fb.fy,0,1)*CH;let jx=fx,jy=fy;if(a.some(o=>Math.hypot(o.x-jx,o.y-jy)<R0*1.7))jy=fy+(fy>CH*0.5?-1:1)*R0*1.9;a.push({id:pl+'J',x:jx,y:jy,r:R0*0.95,jump:true,p:(pl+ME)%2});}return a;};
const _db=drawBtn3D;drawBtn3D=function(c,b,on,edit){if(!b.jump)return _db(c,b,on,edit);const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.save();c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle='#123a1a';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,[[0,'#b6ff8a'],[1,'#2f9e3a']]);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(b.x,top-s*0.62);c.lineTo(b.x+s*0.42,top-s*0.08);c.lineTo(b.x+s*0.16,top-s*0.08);c.lineTo(b.x+s*0.16,top+s*0.3);c.lineTo(b.x-s*0.16,top+s*0.3);c.lineTo(b.x-s*0.16,top-s*0.08);c.lineTo(b.x-s*0.42,top-s*0.08);c.closePath();c.fill();c.stroke();
 c.font='900 '+Math.round(s*0.3)+'px FHInter,system-ui,sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeText('ПРЫЖОК',b.x,top+s*0.68);c.fillText('ПРЫЖОК',b.x,top+s*0.68);c.restore();};
window.MODEstep=function(dt){if(!G||G.demo||!G.gm)return;const gm=G.gm;
 if(gm==='ball'){botBall();jumpStep(dt);ballStep(dt);}
 if(gm==='koth')kothStep(dt);
 if(gm==='chal'){const L=G.chals||[];
  if(L.includes('nonitro'))G.cars.forEach(c=>{c.nitro=0;});
  if(L.includes('mega'))G.cars.forEach(c=>{c.nitro=1;});
  if(L.includes('sky')&&G.skyT>3.5)G.skyT=2.5+Math.random()*1.5;
  if(L.includes('arms')&&G.state==='play'){G.crateT=Math.min(G.crateT,2.5);if(G.crates.length<3&&Math.random()<dt*0.6)spawnPickup();}}
 if(gm==='time'&&G.state==='play'){G.crateT=Math.min(G.crateT,5);}};
/* бот в футболе и на холме */
const _bt=botThink;botThink=function(me,foe){if(!G||G.demo)return _bt(me,foe);
 if(G.gm==='ball'&&G.ball){const b=G.ball,dir=me.idx===1?-1:1,rel=(me.x-b.x)*dir;let tx;
  const own=me.idx===1?G.A.w-40-GD:40+GD;
  if(rel<-30)tx=b.x+dir*80;else tx=b.x-dir*170;
  if(Math.abs(b.x-own)<420&&rel>0)tx=b.x-dir*60;
  return _bt(me,{x:tx,y:me.y,dead:false});}
 if(G.gm==='koth'){const c=G.A.w/2;let tx=c+(me.idx?40:-40);if(Math.abs(me.x-c)<150&&!foe.dead&&Math.abs(foe.x-me.x)<320)tx=foe.x;return _bt(me,{x:tx,y:me.y,dead:false});}
 return _bt(me,foe);};
const _uc=updateCam;updateCam=function(dt,snap){if(G&&G.ball&&G.cars&&G.cars.length){const cs=G.cars;G.cars=cs.map(c=>c.out>0?{x:G.ball.x,y:G.ball.y,vx:0,vy:0,dead:true,circles:c.circles}:c).concat([{x:G.ball.x,y:Math.max(G.ball.y,150)},{x:160,y:GYF-40},{x:G.A.w-160,y:GYF-40}]);try{_uc(dt,snap);}finally{G.cars=cs;}}else _uc(dt,snap);};
/* быстрые раунды в режиме «на время» и конец выживания */
const _up=update;update=function(rdt){if(G&&!G.demo&&G.gm==='ball'&&G.cars){G.cars.forEach(c=>{if(!c.bot&&!(G.net&&(c.idx===1||G.net.srv)))c.jw=jumpInput(c.idx);});G.cheer=Math.max(0,(G.cheer||0)-rdt*0.35);}
 if(G&&!G.demo&&G.state==='ko'){if(G.gm==='time')G.koT+=rdt*0.9;if(G.gm==='survival'&&G.lives<=0&&G.koT>2.4){matchEnd();return;}}_up(rdt);};

/* ---------- отрисовка ---------- */
/* готовые картинки мяча: сам мяч небольшого размера, неподвижный свет поверх (блик не крутится вместе с мячом) и мягкая тень */
const BI={};function ballImg(){const mk=(w,h,f)=>{const e=document.createElement('canvas');e.width=w;e.height=h;f(e.getContext('2d'));return e;};
 if(!BI.sh||!BI.sh.width)BI.sh=mk(128,32,x=>{x.scale(1,0.25);const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(0.45,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);});
 if(!BI.li||!BI.li.width)BI.li=mk(176,176,x=>{x.beginPath();x.arc(88,88,86,0,7);x.clip();let g=x.createRadialGradient(62,52,20,88,88,96);g.addColorStop(0,'rgba(20,10,50,0)');g.addColorStop(0.6,'rgba(20,10,50,.05)');g.addColorStop(1,'rgba(20,10,50,.5)');x.fillStyle=g;x.fillRect(0,0,176,176);g=x.createRadialGradient(58,46,0,58,46,40);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,176,176);});
 BI.b=ok(MI.ball)?MI.ball:null;return BI;}
window.FH_warmBall=()=>{if(!BI.sh)ballImg();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)for(const k of ['sh','li'])if(BI[k]){BI[k].width=0;BI[k]=null;}}); // iPhone мог стереть холсты в фоне
window.MODEdraw=function(c,t){if(!G||!G.gm)return;
 if(G.gm==='ball'){const WW=G.A.w,b=G.ball;
  const drawGoal=(right)=>{const im=right?MI.goal_red:MI.goal_blue;if(!ok(im))return;const gs=window.FH_goalSize?FH_goalSize(right?1:0):{d:GD,h:GH},h=gs.h+24,w=Math.max(h*im.naturalWidth/im.naturalHeight,gs.d+68);c.save();if(right){c.translate(WW,0);c.scale(-1,1);}c.drawImage(im,40+gs.d+28-w,GYF-h+6,w,h);c.restore();};
  if(b){const h=Math.max(0,GYF-b.r-b.y),k=Math.max(0.18,1-h/760),im=ballImg();c.save();c.globalAlpha=0.5*k*k+0.06;const sw=b.r*(1.25+h/900),sh=9+h/90;c.drawImage(im.sh,b.x-sw,GYF-1-sh,sw*2,sh*2);c.restore(); // мягкая тень: мяч выше — тень шире и бледнее
   const q=b.sq||0,sp=Math.hypot(b.vx,b.vy),st=q>0.02?0:Math.min(0.05,Math.max(0,sp-900)/22000);c.save();c.translate(b.x,b.y);
   if(q>0.004||st>0){const an=q>0.02?b.sa||0:Math.atan2(b.vy,b.vx),kx=1-q+st,ky=1+q*0.6-st*0.6;c.rotate(an);c.translate(-b.r*q,0);c.scale(kx,ky);c.rotate(-an);}
   c.save();c.rotate(b.a);if(im.b)c.drawImage(im.b,-b.r*1.06,-b.r*1.06,b.r*2.12,b.r*2.12);else circ(c,0,0,b.r,'#fff',4);c.restore();c.drawImage(im.li,-b.r,-b.r,b.r*2,b.r*2);c.restore();
   if(b.y<-120){const yy=Math.max(-3000,cam.y-450/cam.z+40/cam.z);c.save();c.globalAlpha=0.8;circ(c,b.x,yy,14/cam.z,'#ffd23f',3);c.restore();}}
  drawGoal(false);drawGoal(true);}
 if(G.gm==='koth'){const cx=G.A.w/2,y=GYF-105,o=G.kOwner,col=o===0||o===1?PCOL[o]:o===2?'#ffffff':'#ffd23f';
  c.save();c.globalAlpha=0.25+0.15*Math.sin(t*5);c.fillStyle=col;c.fillRect(cx-150,y-6,300,10);c.globalAlpha=0.12;const g=c.createLinearGradient(0,y-220,0,y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col);c.fillStyle=g;c.fillRect(cx-150,y-220,300,220);c.restore();
  if(ok(MI.flag)){const h=170,w=h*MI.flag.naturalWidth/MI.flag.naturalHeight;c.save();c.translate(cx,y+4);c.rotate(Math.sin(t*2)*0.03);c.drawImage(MI.flag,-w*0.25,-h,w,h);c.restore();}
  if((o===0||o===1)&&G.kf){const k=G.kf[o]||0;c.save();c.lineWidth=10;c.strokeStyle='rgba(13,14,24,.6)';c.beginPath();c.arc(cx,y-230,30,0,7);c.stroke();c.strokeStyle=col;c.beginPath();c.arc(cx,y-230,30,-Math.PI/2,-Math.PI/2+Math.PI*2*k);c.stroke();c.restore();txt(c,String(G.kp[o]),cx,y-229,26,'#fff','center',5);}
  if(o===2&&Math.floor(t*4)%2)txt(c,'СПОРНО!',cx,y-200,30,'#fff','center',6);}};
/* живые болельщики: трибуны на фоне подпрыгивают, вспышки камер */
const _dib=drawImgBg;drawImgBg=function(c,t,x0,y0,x1,y1){_dib(c,t,x0,y0,x1,y1);if(!G||G.A.shape!=='soccer')return;const im=bgImg('soccer');if(!im)return;
 const hh=1150,ww=im.width*hh/im.height,top=870-hh,ox=cam.x*(1-0.45)-ww/2,kx=ww/im.width,ky=hh/im.height,kA=Math.floor((x0-ox)/ww)-1,kB=Math.ceil((x1-ox)/ww)+1,ex=Math.min(1,G.cheer||0);
 c.imageSmoothingEnabled=false;
 for(let k=kA;k<=kB;k++){const x=ox+k*ww,fl=((k%2)+2)%2;if(x>x1+10||x+ww<x0-10)continue;c.save();c.translate(fl?x+ww:x,0);if(fl)c.scale(-1,1);
  try{window.FH_crowd&&FH_crowd(c,t,im,ww,hh,top,kx,ky);}catch(e){}c.restore();}c.imageSmoothingEnabled=true;};
const _ss=soundStep;soundStep=function(){_ss();try{if(G&&G.A&&G.A.shape==='soccer'&&!sMuted()&&G.state!=='end'&&!paused)sLoop('crowd','crowd_amb',0.11+0.18*Math.min(1,G.cheer||0),1+0.08*(G.cheer||0));}catch(e){}};
const hudBar=(c,x,y,w,k,col,lbl)=>{rrect(c,x,y,w,22,8,'#0d0e18',3);if(k>0)rrect(c,x+3,y+3,Math.max(10,(w-6)*Math.min(1,k)),16,6,col,0);txt(c,lbl,x+w/2,y+12,16,'#fff','center',4);};
window.MODEhud=function(c,p,R,x0,y){if(!G||!G.gm)return false;const gm=G.gm;
 if(gm==='ball'){for(let i=0;i<G.winScore;i++){const xx=R?x0-128-i*56:x0+128+i*56;c.save();c.globalAlpha=i<G.score[p]?1:0.25;if(ok(MI.ball))c.drawImage(MI.ball,xx-19,y+43,38,38);c.restore();}return true;}
 if(gm==='koth'){const w=300;hudBar(c,R?x0-110-w:x0+110,y+50,w,(G.kp[p]+((G.kf||[0,0])[p]||0))/G.kT,PCOL[p],G.kp[p]+' / '+G.kT+' сек');return true;}
 if(gm==='time'){txt(c,'ОЧКИ: '+G.score[p],R?x0-118:x0+118,y+62,26,'#ffd23f',R?'right':'left',5);return true;}
 if(gm==='survival'){if(p===0)txt(c,'❤'.repeat(Math.max(0,G.lives))+'♡'.repeat(Math.max(0,3-G.lives)),x0+118,y+62,30,'#ff5a6a','left',5);else txt(c,'УР. '+['ЛЁГКИЙ','СРЕДНИЙ','ЗЛОЙ'][G.diff],x0-118,y+62,22,'#fff','right',5);return true;}
 return false;};
window.MODEhudTop=function(c,t){if(!G||G.demo||!G.gm||G.gm==='classic')return;
 if(G.gm==='survival'){rrect(c,636,14,328,78,12,lgrad(c,14,92,[[0,'#ff9a3a'],[1,'#b8400f']]),4);txt(c,'ВОЛНА '+G.wave,800,55,44,'#fff','center',7);}
 let s=MNAME[G.gm];if(G.gm==='ball')s='⚽ ФУТБОЛ · ДО '+G.winScore+' ГОЛОВ';else if(G.gm==='koth')s='🚩 ЦАРЬ ГОРЫ · СЕКУНДА НА ХОЛМЕ = ОЧКО · ДО '+G.kT;else if(G.gm==='time')s='⏱ НА ВРЕМЯ · КТО БОЛЬШЕ';else if(G.gm==='tour')s='🏆 ТУРНИР · БОЙ '+(G.stage+1)+' ИЗ 8';else if(G.gm==='chal')s='⚡ '+(G.chals||[]).map(k=>(CHALS.find(x=>x.k===k)||{n:k}).n).join(' + ');else if(G.gm==='survival')s='💀 ВЫЖИВАНИЕ · РЕКОРД: '+(MS.best.survival||0);
 c.font='900 18px FHInter,system-ui,sans-serif';const w=c.measureText(s).width+34;rrect(c,800-w/2,100,w,30,10,'rgba(13,14,24,.75)',3);txt(c,s,800,116,18,'#ffd23f','center',4);
 if(G.gm==='ball'&&G.state==='play'&&G.time<2.5)txt(c,'Зелёная кнопка (или W / ↑) — ПРЫЖОК! В воздухе держи стрелку — САЛЬТО-УДАР!',800,200,26,'#ffffff','center',6);};

/* ---------- итоги ---------- */
const _me=matchEnd;matchEnd=function(){if(!G||G.demo||!G.gm||G.gm==='classic'){_me();return;}const gm=G.gm;
 if(gm==='survival'){G.score=[1,0];}
 _me();if(!G||G.state!=='end')return;const wi=G.score[0]>G.score[1]?0:1;
 if(gm==='ball')$('overT').textContent=G.mode==='bot'?(wi===0?'ПОБЕДА! ⚽':'ПОРАЖЕНИЕ'):pname(wi)+' ЧЕМПИОН ⚽';
 if(gm==='koth')$('overT').textContent=(G.mode==='bot'?(wi===0?'ТЫ':'БОТ'):pname(wi))+' — ЦАРЬ ГОРЫ!';
 if(gm==='chal'&&wi===0){const c=Math.round(G.earned*0.5);earn(c);}
 if(gm==='survival'){const w=G.wave-1;const rec=w>(MS.best.survival||0);if(rec)MS.best.survival=w;earn(w*4);save();$('overT').textContent=(rec?'НОВЫЙ РЕКОРД! ':'')+'ВОЛН: '+w;$('resP').classList.remove('lose');$('over').classList.remove('lose');$('overSc').innerHTML='<span style="color:#ffd23f">💀 '+w+'</span>';$('overB').innerHTML='<img src="assets/modes/skull.png">';}
 if(gm==='tour'){const st=MS.tour||{stage:0};if(wi===0){if(G.buff==='coins')earn(G.earned);st.stage++;st.buff='none';if(st.stage>=8){MS.best.tour=(MS.best.tour||0)+1;SAVE.gems+=30;earn(300);MS.tour={stage:0};save();$('overT').textContent='ЧЕМПИОН ТУРНИРА!';$('overB').innerHTML='<img src="assets/modes/cup.png">';}else{MS.tour=st;save();$('overT').textContent='ЭТАП '+st.stage+' ИЗ 8 ✔';setTimeout(()=>{if(G&&G.gm==='tour'&&G.state==='end'){hide('over');tourOpen(true);}},1700);}}
  else{MS.tour={stage:0};save();$('overT').textContent='ВЫБЫЛ НА ЭТАПЕ '+(st.stage+1);}}
 if(typeof refreshMain==='function')try{refreshMain();}catch(e){}};
{const ag=$('again'),_ag=ag.onclick;ag.onclick=function(){if(G&&!G.net&&G.gm==='tour'){hide('over');tourOpen(true);return;}return _ag.apply(this,arguments);};}

/* ---------- экран «Режимы» ---------- */
const st=document.createElement('style');st.textContent=`
#modes .mwrap{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;position:relative}
#modes .mtrk{position:relative;height:min(58vh,430px);perspective:1200px}
#modes .mcard{position:absolute;left:50%;top:0;width:min(46vw,440px);height:100%;margin-left:calc(min(46vw,440px)/-2);border-radius:22px;border:4px solid #0d0e18;background:linear-gradient(180deg,var(--c) 0%,#2a1c6a 46%,#14123a 100%);box-shadow:inset 0 0 0 3px #ffffff30,0 10px 0 #0d0e18,0 18px 40px #0009;transition:transform .5s cubic-bezier(.2,.9,.25,1.15),opacity .4s,filter .4s;display:flex;flex-direction:column;align-items:center;padding:12px 16px;box-sizing:border-box;overflow:hidden;cursor:pointer;will-change:transform}
#modes .mcard::before{content:'';position:absolute;inset:-40%;background:repeating-conic-gradient(from 0deg,#ffffff12 0 10deg,transparent 10deg 20deg);animation:bootspin 26s linear infinite;pointer-events:none}
#modes .mcard.on{box-shadow:inset 0 0 0 3px #ffffffaa,0 10px 0 #0d0e18,0 0 40px var(--c)}
#modes .mart{position:relative;height:38%;display:flex;align-items:center;justify-content:center;width:100%}
#modes .mart canvas{background:none!important;border:none!important;border-radius:0!important;width:auto!important;aspect-ratio:auto!important;height:100%}
#modes .mart img{max-height:100%;max-width:70%;image-rendering:pixelated;filter:drop-shadow(0 8px 0 #0d0e18);animation:bob 2.2s ease-in-out infinite}
#modes .mcard h2{position:relative;margin:6px 0 2px;font-size:min(4vw,34px);font-weight:900;font-style:italic;color:#fff;text-shadow:3px 3px 0 #0d0e18;letter-spacing:1px}
#modes .mtag{position:relative;font-size:12px;font-weight:900;background:#0d0e18aa;border-radius:8px;padding:2px 10px;color:var(--c)}
#modes .mdesc{position:relative;font-size:min(1.7vw,14px);text-align:center;opacity:.92;margin:6px 0;line-height:1.3}
#modes .mfeat{position:relative;display:flex;flex-wrap:wrap;gap:5px;justify-content:center}
#modes .mfeat i{font-style:normal;font-size:11px;font-weight:900;background:#ffffff22;border:2px solid #ffffff33;border-radius:8px;padding:2px 7px}
#modes .mbest{position:relative;margin-top:auto;font-size:12px;font-weight:900;color:#ffd23f}
#modes .marrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:54px;height:74px;font-size:26px;padding:0}
#modes .mdots{display:flex;gap:7px;justify-content:center;margin:10px 0 4px}#modes .mdots b{width:11px;height:11px;border-radius:50%;background:#ffffff40;transition:.3s}#modes .mdots b.on{background:#ffd23f;width:28px;border-radius:6px}
#modes .mfoot2{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;padding:4px 12px 12px}
#modes .mfoot2 .pxbtn{padding:10px 20px;font-size:min(2.4vw,20px)}
#modes .chals{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 12px 6px}
#modes .chals button{font-size:13px;padding:6px 10px;border-radius:10px;border:3px solid #0d0e18;background:#3a3f80;color:#fff;font-weight:900;cursor:pointer}
#modes .chals button.on{background:linear-gradient(#d58cff,#8a3ee0);box-shadow:0 0 14px #b46bff}
.bb.mm{background:linear-gradient(180deg,#ff8a5a,#e0402a 55%,#b52a1a)!important}
.bb.mm .nw{position:absolute;top:-10px;right:-8px;font-size:12px;background:#ffd23f;color:#2a1500;border:3px solid #0d0e18;border-radius:8px;padding:1px 6px;transform:rotate(8deg);animation:bob 1.4s ease-in-out infinite}
.tlad{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:8px 0;min-width:min(720px,86vw)}
.tlad div{border:3px solid #0d0e18;border-radius:10px;padding:6px 2px;background:#2a2f5a;font-size:11px;font-weight:900;display:flex;flex-direction:column;align-items:center;gap:3px;opacity:.6}
.tlad div canvas{width:64px;height:34px;image-rendering:pixelated}
.tlad div.done{background:#2f7a3a;opacity:.85}.tlad div.cur{background:linear-gradient(#ffd23f,#e8890f);color:#241200;text-shadow:none!important;opacity:1;transform:scale(1.05);box-shadow:0 0 16px #ffd23f}.tlad div.boss{border-color:#ff4b4b}
.wheel{position:relative;width:200px;height:200px;margin:6px auto}
.wheel canvas{width:200px;height:200px;transition:transform 3.2s cubic-bezier(.12,.75,.12,1)}
.wheel::after{content:'▼';position:absolute;top:-16px;left:50%;transform:translateX(-50%);font-size:28px;color:#ffd23f;text-shadow:2px 2px 0 #0d0e18}
@media (max-height:560px){#modes .mtrk{height:52vh}#modes .mart{height:32%}#modes .mdesc{font-size:12px}}
`;document.head.appendChild(st);
const scr=document.createElement('div');scr.id='modes';scr.className='scr full hide';
scr.innerHTML='<div class="topbar"><button class="pxbtn navy sq" id="moBack">◀</button><div class="pxbtn navy stitle" style="cursor:default">🎮 РЕЖИМЫ</div><div class="sp"></div></div><div class="mwrap"><button class="pxbtn blu2 marrow" id="moPrev" style="left:10px">◀</button><div class="mtrk" id="moTrk"></div><button class="pxbtn blu2 marrow" id="moNext" style="right:10px">▶</button><div class="mdots" id="moDots"></div><div class="chals hide" id="moChal"></div><div class="mfoot2" id="moFoot"></div></div>';
document.body.appendChild(scr);
let cur=Math.max(0,MODES.findIndex(m=>m.k===(MS.last||'crown')));
function cards(){const T=$('moTrk');T.innerHTML='';MODES.forEach((m,i)=>{const d=document.createElement('div');d.className='mcard';d.style.setProperty('--c',m.col);
 const best=m.k==='survival'?'Рекорд: '+(MS.best.survival||0)+' волн':m.k==='tour'?((MS.tour&&MS.tour.stage)?'Прогресс: этап '+(MS.tour.stage+1)+' из 8':'Кубков: '+(MS.best.tour||0)):'';
 d.innerHTML='<div class="mart">'+(m.car?'':'<img src="'+m.ic+'">')+'</div><h2>'+m.n+'</h2><div class="mtag">'+m.tag+'</div><div class="mdesc">'+m.d+'</div><div class="mfeat">'+m.f.map(x=>'<i>'+x+'</i>').join('')+'</div><div class="mbest">'+best+'</div>';
 if(m.car&&window.FH_carCanvas){const cv=FH_carCanvas(m.car,300,156);cv.style.cssText='max-height:100%;max-width:78%;image-rendering:pixelated;filter:drop-shadow(0 8px 0 #0d0e18);animation:bob 2.2s ease-in-out infinite';d.querySelector('.mart').appendChild(cv);}
 d.onclick=()=>{if(i!==cur){cur=i;lay();try{uiSnd('ui_tab',0.35);}catch(e){}}};T.appendChild(d);});lay();}
function lay(){const cs=[...document.querySelectorAll('#modes .mcard')];const W=(cs[0]&&cs[0].offsetWidth)||440;cs.forEach((d,i)=>{const o=i-cur,a=Math.abs(o);d.classList.toggle('on',o===0);d.style.transform='translateX('+(o*W*0.78)+'px) translateZ('+(-a*160)+'px) rotateY('+(-o*18)+'deg) scale('+(o?0.8:1)+')';d.style.zIndex=10-a;d.style.opacity=a>2?0:a?0.55:1;d.style.filter=a?'brightness(.7)':'none';d.style.pointerEvents=a>2?'none':'auto';});
 $('moDots').innerHTML=MODES.map((m,i)=>'<b class="'+(i===cur?'on':'')+'"></b>').join('');
 const m=MODES[cur];const ch=$('moChal');ch.classList.toggle('hide',!m.chal);if(m.chal)ch.innerHTML=CHALS.map(x=>'<button data-k="'+x.k+'" class="'+(SEL.chal===x.k?'on':'')+'" title="'+x.d+'">'+x.n+'</button>').join('');
 ch.querySelectorAll('button').forEach(b=>b.onclick=()=>{SEL.chal=b.dataset.k;try{uiSnd('ui_toggle',0.4);}catch(e){}lay();});
 const F=$('moFoot');let h='';if(m.vs.includes('solo'))h='<button class="pxbtn yel2" data-v="solo">▶ '+(m.k==='tour'?((MS.tour&&MS.tour.stage)?'ПРОДОЛЖИТЬ ТУРНИР':'НАЧАТЬ ТУРНИР'):'НАЧАТЬ')+'</button>';
 else h=(m.k==='ball'?'<button class="pxbtn org2 pur2" data-v="pw">⚡ СУПЕРСИЛЫ</button>':'')+'<button class="pxbtn yel2" data-v="bot">🤖 С БОТОМ</button><button class="pxbtn pur2" data-v="net">🌐 ПО СЕТИ</button>';
 if(m.k==='tour'&&MS.tour&&MS.tour.stage)h+='<button class="pxbtn red2" data-v="reset" style="font-size:14px;padding:8px 12px">Заново</button>';
 F.innerHTML=h;F.querySelectorAll('button').forEach(b=>b.onclick=()=>go(m,b.dataset.v));}
function go(m,v){MS.last=m.k;save();SEL.gm=m.k;
 if(v==='reset'){MS.tour={stage:0};save();lay();return;}
 if(v==='pw'){window.openPowers&&openPowers(()=>{});return;}
 if(m.k==='tour'){hide('modes');tourOpen(false);return;}
 if(m.k==='survival'){hide('modes');startGame('bot');return;}
 hide('modes');
 if(v==='net'){if(typeof openWifi==='function'){show('menu');openWifi();}return;}
 if(m.k==='ball'||m.k==='koth'){if(v==='bot')diffPick(()=>startGame('bot'));else startGame('pvp');return;}
 openMaps(v);}
function diffPick(cb){popg('<div class="ribbon">СЛОЖНОСТЬ БОТА</div><div style="display:flex;gap:10px;margin:14px">'+[['Лёгкий','grn2'],['Средний','yel2'],['Сложный','red2']].map((x,i)=>'<button class="pxbtn '+x[1]+'" data-d="'+i+'" style="padding:12px 20px;font-size:20px">'+x[0]+'</button>').join('')+'</div><button class="pxbtn navy" id="dpBack" style="padding:8px 18px">Назад</button>');
 document.querySelectorAll('#popgIn [data-d]').forEach(b=>b.onclick=()=>{SEL.diff=+b.dataset.d;saveSel();hide('popg');cb();});$('dpBack').onclick=()=>{hide('popg');openModes();};}
window.FH_modeGo=k=>{const i=MODES.findIndex(m=>m.k===k);if(i>=0){cur=i;lay();}};
window.openModes=function(){hide('menu');hide('popg');show('modes');cards();try{uiSnd('ui_open',0.4);}catch(e){}};
$('moBack').onclick=()=>{hide('modes');show('menu');SEL.gm='classic';try{refreshMain();}catch(e){}};
$('moPrev').onclick=()=>{cur=(cur+MODES.length-1)%MODES.length;lay();try{uiSnd('ui_tab',0.35);}catch(e){}};
$('moNext').onclick=()=>{cur=(cur+1)%MODES.length;lay();try{uiSnd('ui_tab',0.35);}catch(e){}};
{let sx=null;const T=$('moTrk');T.addEventListener('pointerdown',e=>{sx=e.clientX;});T.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>50){d<0?$('moNext').onclick():$('moPrev').onclick();}});}
addEventListener('resize',()=>{if(!scr.classList.contains('hide'))lay();});
/* кнопка в меню */
{const bar=document.querySelector('#menu .mbot');const b=document.createElement('button');b.className='pxbtn red2 bb side mm';b.id='openModes';b.innerHTML='<span class="ti"><img class="uii" src="assets/modes/ball.png"></span>Режимы<span class="nw">NEW</span>';b.onclick=()=>openModes();const pl=$('play1');bar.insertBefore(b,pl);
 const css=document.createElement('style');css.textContent='.mbot .bb.side{width:min(21vw,250px)}.mbot .bb.main{width:min(29vw,330px)}';document.head.appendChild(css);}
{const p1=$('play1'),_p=p1.onclick;p1.onclick=function(){SEL.gm='classic';return _p.apply(this,arguments);};}
{const om=$('openMulti'),_o=om.onclick;om.onclick=function(){SEL.gm='classic';return _o.apply(this,arguments);};}
/* Wi-Fi: для футбола и холма карта фиксированная — сразу в бой */
const _om=openMaps;openMaps=function(mode){if(mode==='net'&&(SEL.gm==='ball'||SEL.gm==='koth')){hide('menu');hide('popg');netHostStart();return;}return _om(mode);};
const _rm=refreshMaps;refreshMaps=function(keep){_rm(keep);if(SEL.gm&&SEL.gm!=='classic'){const e=$('mMode');if(e)e.innerHTML+=' · <b style="color:#ffd23f">'+MNAME[SEL.gm]+'</b>';}};

/* ---------- турнир: лестница и колесо удачи ---------- */
function tourOpen(after){const st=MS.tour||(MS.tour={stage:0});SEL.gm='tour';const s=st.stage;
 let lad='<div class="tlad">'+TOUR.map((o,i)=>'<div class="'+(i<s?'done':i===s?'cur':'')+(o.boss?' boss':'')+'"><canvas width="96" height="50" data-c="'+tourCar(o)+'"></canvas>'+(i<s?'<img class="bi" src="assets/ui2/i_check.png" alt="">':'')+o.n+'</div>').join('')+'</div>';
 popg('<div class="ribbon"><img class="uii" src="assets/modes/cup.png">ТУРНИР · БОЙ '+(s+1)+' ИЗ 8</div>'+lad+'<div class="sub">Соперник: <b style="color:#ffd23f">'+TOUR[s].n+'</b> · '+['лёгкий','средний','сложный'][TOUR[s].d]+(TOUR[s].boss?' · ⚠ БРОНЯ ×2':'')+'</div><div style="display:flex;gap:10px;justify-content:center;margin-top:10px"><button class="pxbtn yel2" id="whGo" style="padding:10px 22px;font-size:20px">⚔ В БОЙ</button><button class="pxbtn navy" id="whBack" style="padding:10px 14px">Меню</button></div>');
 document.querySelectorAll('.tlad canvas').forEach(cv=>{try{drawCarTo(cv,cv.dataset.c,lookUp(cv.dataset.c,1),0.45,1);}catch(e){}});
 st.buff='none';save();
 $('whGo').onclick=()=>{hide('popg');SEL.gm='tour';startGame('bot');};
 $('whBack').onclick=()=>{hide('popg');hide('over');if(G&&!G.demo){try{startMatch(true);}catch(e){}}show('menu');SEL.gm='classic';try{refreshMain();}catch(e){}};}
window.tourOpen=tourOpen;
})();
