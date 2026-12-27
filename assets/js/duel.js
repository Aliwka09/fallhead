/* ===== FALL HEAD — РЕЖИМЫ ДЛЯ ДВОИХ (27.12.2026) =====
 Корона, Звездопад, Горячая бомба, Гонка вооружений.
 СЕТЬ НЕ ТРОНУТА. Всё состояние режима лежит в G.du простыми числами: хозяин и так шлёт гостю весь G снимком, поэтому гостю ничего отдельно отправлять не нужно.
 Правила считает только хозяин (в предсказании гостя, G.pred, режим молчит). Картинку каждый телефон рисует сам по G.du. */
(function(){
const MI={};['crown','shoot','bomb','arms','trophy','duel','ball','flag','hourglass'].forEach(k=>{const i=new Image();i.src='assets/modes/'+k+'.png';MI[k]=i;});
const SI=new Image();SI.src='assets/hud/star_y.png';
const ok=i=>i&&i.complete&&i.naturalWidth>0,MY={crown:1,stars:1,bomb:1,arms:1},LONG={crown:1,stars:1};
const live=k=>G&&!G.demo&&G.du&&(k?G.gm===k:MY[G.gm]);
/* оружие для гонки: от простого к злому, последняя ступень — без оружия */
const TIER=[['shotgun','cannon','rocketl'],['glove','saw','drill','ram'],['laser','tesla','harpoon','mines','chick'],['hammer','flail','piano','tapok']];
const gName=k=>k&&GADGETS[k]?GADGETS[k].name:'Голыми руками';

/* ---------- старт матча ---------- */
const _nr=newRound;newRound=function(){
 const first=G&&!G.demo&&!G.gm;if(first&&window.FH_srAttach)FH_srAttach(G);
 const gm=first?SEL.gm:G&&G.gm,my=G&&!G.demo&&MY[gm],S=G&&G.sr;
 if(my){
  if(first){G.tut=false;
   if(gm==='arms'){const L=TIER.map(t=>pickR(t.filter(k=>GADGETS[k]))).filter(Boolean);if(S)L.splice(1+Math.floor(Math.random()*3),1);L.push('');G.du={k:'arms',a:L};}
   G.loadout.forEach(l=>{if(!l)return;l.up=Object.assign({},l.up);if(gm==='bomb'||gm==='arms'){l.g=null;l.up.ug={};l.up.armor=0;l.up.acc=l.up.acc||'none';}});}
  if(gm==='arms')G.loadout.forEach((l,i)=>{l.g=G.du.a[Math.min(G.score[i],G.du.a.length-1)]||null;});}
 _nr();
 if(!G||G.demo)return;
 if(first){
  if(gm==='crown'){G.du={k:'crown',o:-1,x:0,y:0,vx:0,vy:0,cd:0,t:0,p:[0,0],n:S?15:20};G.winScore=1e9;G.noSD=true;G.mtime=S?80:110;crownSpawn();}
  else if(gm==='stars'){G.du={k:'stars',s:[],id:0,sp:.2,gt:0};G.winScore=1e9;G.noSD=true;G.mtime=S?60:75;}
  else if(gm==='bomb'){G.winScore=S?3:4;G.noSD=true;G.mtime=240;}
  else if(gm==='arms'){G.winScore=G.du.a.length;G.mtime=260;}
  else if(S){ // те же старые режимы, но короче — серия идёт бодро
   if(gm==='classic')G.winScore=2;else if(gm==='ball'){G.winScore=3;G.mtime=100;}else if(gm==='koth'){G.kT=10;G.mtime=90;}else if(gm==='time')G.mtime=60;else if(gm==='chal')G.winScore=2;}}
 if(gm==='bomb'){const s=G.score,o=s[0]===s[1]?(G.round===1?Math.floor(Math.random()*2):1-(G.du?G.du.o0||0:0)):s[0]>s[1]?0:1,f=Math.max(8,14-G.round);
  G.du={k:'bomb',o,o0:o,f,F:f,cd:.6,b:0};G.cars.forEach(c=>{c.perk=null;c.pcd=1e9;c.turret=false;c.mirror=false;c.armor=0;c.armorMax=0;});}
};

/* ---------- геометрия ---------- */
const crc=(car,f)=>{const cs=Math.cos(car.a),sn=Math.sin(car.a);for(const c of car.circles)if(f(car.x+c.lx*cs-c.ly*sn,car.y+c.lx*sn+c.ly*cs,c.r,c))return true;return false;};
const near=(car,x,y,r)=>!car.dead&&Math.abs(car.x-x)<230&&Math.abs(car.y-y)<230&&crc(car,(a,b,q)=>(a-x)**2+(b-y)**2<(q+r)**2);
/* машины касаются: скорость сближения, иначе −1 */
function touch(A,B){if(A.dead||B.dead||Math.abs(A.x-B.x)>300||Math.abs(A.y-B.y)>300)return -1;let v=-1;
 crc(A,(ax,ay,ar)=>{crc(B,(bx,by,br)=>{const dx=bx-ax,dy=by-ay,r=ar+br+7;if(dx*dx+dy*dy<r*r){const d=Math.hypot(dx,dy)||1;v=Math.max(v,((A.vx-B.vx)*dx+(A.vy-B.vy)*dy)/d,0);}return false;});return false;});return v;}
const wet=()=>G.A.cap&&G.hz&&G.hz.wl!==undefined?G.hz.wl:3000;
/* пол под полками: до полки посреди карты доехать нельзя, корона и звёзды на ней — тупик */
function floor(x){let y=groundY(x,G.A.cap?(G.A.yT||120)+60:-2000);for(let i=0;i<3&&y!==null;i++){const n=groundY(x,y+60);if(n===null||n>842)break;y=n;}return y;}
const clear=(x,y)=>[-34,0,34].every(d=>{const g=groundY(x+d,y-46);return g===null||g>y+18;});
/* место на суше, подальше от машин, куда точно можно доехать */
function spot(minD,mid){const w=G.A.w||1600;for(let n=0;n<40;n++){const x=mid?w/2+(n%2?-1:1)*n*16:rnd(230,w-230),gy=land(x);if(gy===null)continue;if(minD&&n<30&&G.cars.some(c=>Math.hypot(c.x-x,c.y-gy)<minD))continue;return [x,gy];}return shore(w/2);}
/* полёт, отскок от пола и стен */
/* КОРОНА И ЗВЁЗДЫ НЕ ПАДАЮТ НА ЗЕМЛЮ (просьба 27.12): висят в воздухе на высоте машины. Над водой, ямой, шипами или люком — сами отплывают к ближайшему твёрдому берегу */
const lids=()=>window.MECH&&G.A.cap?MECH.M().filter(M=>M.t==='trap'):[];
const land=x=>{if(lids().some(M=>x>M.x0-46&&x<M.x1+46))return null;const y=floor(x);return y!==null&&y<=842&&y<=wet()-20?y:null;}; // твёрдый безопасный пол под этой точкой
const firm=x=>land(x-50)!==null&&land(x+50)!==null?land(x):null; // не над самой кромкой: за короной не надо свешиваться
function shore(x){const y=firm(x);if(y!==null)return [x,y];const w=G.A.w||1600;for(let d=16;d<w;d+=16){const a=x-d>180?firm(x-d):null,b=x+d<w-180?firm(x+d):null;if(a!==null)return [x-d,a];/* поровну — всегда влево, иначе зависнет посреди ямы */if(b!==null)return [x+d,b];}return [w/2,560];}
const HOV=78;
/* полка под предметом (до неё не доехать): где её ближайший край. Потолок над предметом — сквозь него не пролетает */
const ledge=(x,y)=>[-34,0,34].reduce((m,d)=>{const t=groundY(x+d,y),g=floor(x+d);return t!==null&&g!==null&&t<g-60&&(m===null||t<m)?t:m;},null);
function edge(x,y){for(let d=16;d<700;d+=16)for(const q of[x-d,x+d])if(q>190&&q<(G.A.w||1600)-190&&ledge(q,y)===null)return q;return x;}
function roof(x,y){let m=null;for(const s of G.arena.segs)if(s.ny>.3&&x>=s.minx&&x<=s.maxx){const q=s.ay+(s.by-s.ay)*(x-s.ax)/((s.bx-s.ax)||1e-6);if(q<=y+30&&(m===null||q>m))m=q;}return m;}
function fly(o,r,dt){const w=G.A.w||1600,q=cl(o.x,190,w-190);let [sx,gy]=shore(q),y=gy-HOV;const t=o.y<y-20?ledge(q,o.y):null;if(t!==null){sx=edge(q,o.y);y=t-40;} // над полкой — сначала к её краю, потом вниз
 o.vx*=Math.exp(-3*dt);if(Math.abs(sx-o.x)>10)o.vx+=(Math.sign(sx-o.x)*300-o.vx)*Math.min(1,dt*5);o.x+=o.vx*dt; // к берегу
 if(o.y<y-3){o.vy=Math.min(620,o.vy+1500*dt);o.y=Math.min(y,o.y+o.vy*dt);}else{o.vy=0;o.y+=cl((y-o.y)*6,-700,700)*dt;}
 if(o.y<y-3){const c=roof(o.x,o.y);if(c!==null&&o.y<c+36){o.y=Math.min(y,c+36,o.y+600*dt);o.vy=Math.max(0,o.vy);}}return true;}
const cl=(v,a,b)=>v<a?a:v>b?b:v;
/* новое касание машин. Раньше ждали сильного удара и корона переходила со второго раза; теперь считается каждое касание, даже лёгкое */
function bump(D,A,B,dt){const c=!A.dead&&!B.dead&&(A.ctc>.27&&Math.abs(A.x-B.x)<300||touch(A,B)>=0);if(c){if(!(D.tc>0))D.nw=1;D.tc=.25;}/* дребезг сцепившихся машин — одно касание, новое — после четверти секунды врозь */else if(D.tc>0)D.tc=Math.max(0,D.tc-dt);else D.nw=0;if(c&&D.nw&&!(D.cd>0)){D.nw=0;return true;}return false;}
const say=(x,y,s,col,life)=>G.texts.push({x,y,s,col,life:life||1});

/* ---------- подбит — взрыв, и через полторы секунды снова в бою (без остановки игры) ---------- */
const OUT=1.5;
function hold(c){c.x=c.idx?(G.A.w||1600)-420:420;c.y=-2600;c.vx=c.vy=c.w=c.a=0;c.px=c.x;c.py=c.y;c.pa=0;}
function wreck(c){const x=c.x,y=c.y,hc=c.circles.find(q=>q.t==='head');
 if(hc){const cs=Math.cos(c.a),sn=Math.sin(c.a),hx=x+hc.lx*cs-hc.ly*sn,hy=y+hc.lx*sn+hc.ly*cs;G.heads.push({x:hx,y:hy,vx:c.vx*.4+rnd(-220,220),vy:-720,a:c.a,w:rnd(-12,12),r:hc.r,col:c.color,st:c.drv,acc:c.acc,own:c.idx});}
 for(let i=0;i<4;i++)try{loseWheel(c,i);}catch(e){}
 burst(x,y,30,'#ff8a2b',720,10,.8);burst(x,y,22,'#ffd23f',560,8,.7);burst(x,y,16,'#3a3a44',420,14,1.2,-60);burst(x,y,14,c.color,520,9,1);G.rings.push({x,y,r:20,life:.45});
 G.shake=Math.max(G.shake,18);G.hitStop=Math.max(G.hitStop||0,.08);SFX.boom();
 dropWeapon(c);c.dead=true;c.out=OUT;c.ox=x;c.oy=Math.min(y,840);hold(c);}
/* после взрыва — 5 секунд полной защиты: пилы, шипы, огонь и соперник не ранят. Появляемся у земли, вдали от механизмов и от врага */
const SAFE=5;
function rebirth(foe,w,x0){let b=null,m=1e9;for(let x=220;x<=w-220;x+=40){const y=floor(x);if(y===null||y>842||y>wet()-20||!clear(x,y-6)&&n0(x,y))continue;const d=foe.dead?600:Math.abs(foe.x-x),q=(window.FH_danger?FH_danger(x,y):0)*900+Math.max(0,520-d)*1.6+Math.max(0,360-d)*14/* вплотную к врагу — никогда */+[-150,-100,-50,50,100,150].reduce((n,k)=>{const g=land(x+k);return n+(g===null||g-y>30&&land(x+2*k)===null?500:Math.abs(k)<60&&Math.abs(g-y)>14?400:0);},0)/* не на скате и не у самой воды, ямы, люка: скатится */+Math.abs(x-x0)*.05;if(q<m){m=q;b=[x,Math.max(y-130,(G.A.yT||120)+120)];}}return b||[x0,560];}
const n0=(x,y)=>[-60,0,60].some(d=>{const g=groundY(x+d,y-46);return g===null||g<y-60;});
{const _u=useGadget;useGadget=function(c){const a=c&&c.cd,r=_u.apply(this,arguments);if(c&&c.sf>0&&c.sf<SAFE-.6&&c.cd>a){c.sf=0;c.inv=Math.min(c.inv,.2);}return r;};} // выстрелил сам — защита кончилась, иначе нечестно
function outStep(dt){for(const c of G.cars)c.mk=0;for(const c of G.cars)if(c.sf>0){c.sf=Math.max(0,c.sf-dt);if(c.sf>0&&!c.dead)c.inv=Math.max(c.inv||0,c.sf);}
 for(const c of G.cars){if(!(c.out>0))continue;hold(c);if(G.pred){c.out=Math.max(.001,c.out-dt);continue;}c.out-=dt;if(c.out>0)continue;
  const i=c.idx,foe=G.cars[1-i],w=G.A.w||1600,sp=G.A.spawn||[420,w-420],[X,Y]=rebirth(foe,w,sp[i]);
  const d=makeCar(G.carTypes[i],X<w/2?1:-1,X,Y,i);equipCar(d,G.loadout[i].g,G.loadout[i].up);d.bot=c.bot;d.inv=d.sf=SAFE;d.out=0;d.actPrev=d.pkPrev=true;d.ev=(c.ev|0)+1;d.decals=[];G.cars[i]=d;
  G.heads=G.heads.filter(h=>h.own!==i);burst(X,Y,22,'#bfefff',420,7,.7);SFX.whoosh&&SFX.whoosh();}}

/* ---------- нокаут ---------- */
const _ko=ko;ko=function(dead){
 if(!live())return _ko(dead);
 if(!LONG[G.gm]){_ko(dead);if(dead.length!==1)return;const wi=1-dead[0].idx;
  if(G.gm==='bomb')G.banner={t:pname(wi)+' +1',s:G.du.b?pname(dead[0].idx)+' ВЗОРВАЛСЯ!':dead[0].spk?'НА ШИПЫ!':dead[0].cut?'РАСПИЛИЛО!':'ПОПАЛ В ЛОВУШКУ!',col:PCOL[wi]};
  if(G.gm==='arms'&&G.score[wi]<G.winScore){const k=G.du.a[G.score[wi]];G.banner.s=k?'ДАЛЬШЕ: '+gName(k).toUpperCase():'ПОСЛЕДНИЙ УДАР — БЕЗ ОРУЖИЯ!';}
  return;}
 const D=G.du;for(const c of dead){if(c.dead)continue;const x=c.x,y=Math.min(c.y,800),wi=1-c.idx;
  if(D.k==='crown'&&D.o===c.idx){D.o=-1;D.x=x;D.y=y-50;D.vx=rnd(-160,160);D.vy=-620;D.t=0;D.cd=.25;}
  if(D.k==='stars'){const n=Math.min(c.cut||c.spk?1:3,G.score[c.idx])/* погиб от ловушки — теряет одну звезду, от соперника — три */;G.score[c.idx]-=n;for(let i=0;i<n;i++)D.s.push({i:++D.id,x:x+rnd(-20,20),y:y-40,vx:(i-(n-1)/2)*260+rnd(-60,60),vy:rnd(-760,-560),k:1,t:0,f:0});say(x,y-120,n?'−'+n+' ★':'БАБАХ!','#ffd23f',1.3);}
  else say(x,y-120,'БАБАХ!','#ffd23f',1.1);
  wreck(c);
  if(dead.length===1&&!(G.mode==='bot'&&wi===1)&&!(G.net&&wi===1)){stat('kos',1);G.kos++;}}
};

/* ---------- корона ---------- */
/* место короны — как можно ближе к середине карты, где под ней твёрдый пол и не достают механизмы */
function crownSpawn(){const D=G.du,w=G.A.w||1600;let b=null,m=1e9;for(let x=w/2-280;x<=w/2+280;x+=20){const y=land(x);if(y===null||!clear(x,y-6)&&n0(x,y))continue;const q=Math.abs(x-w/2)+(window.FH_danger?FH_danger(x,y):0)*70;if(q<m){m=q;b=[x,y];}}const [x,gy]=b||shore(w/2);D.o=-1;D.x=x;D.y=gy-HOV;D.vx=0;D.vy=0;D.t=0;D.cd=0;}
function crownStep(dt){const D=G.du;if(D.cd>0)D.cd-=dt;
 if(D.o<0){D.t+=dt;fly(D,26,dt);/* сама по карте не перескакивает: где потеряли, там и висит (просьба 27.12) */
  if(!(D.cd>0)){const L=G.cars.filter(c=>near(c,D.x,D.y,34));if(L.length)take(L.length>1?(Math.hypot(L[0].x-D.x,L[0].y-D.y)<Math.hypot(L[1].x-D.x,L[1].y-D.y)?0:1):L[0].idx);}return;}
 const me=G.cars[D.o],foe=G.cars[1-D.o];if(me.dead){D.o=-1;D.x=me.ox||me.x;D.y=(me.oy||me.y)-40;D.vy=-500;D.t=0;return;}
 D.x=me.x;D.y=me.y;G.lastAct=G.time;
 const p0=Math.floor(D.p[D.o]);D.p[D.o]=Math.min(D.n,D.p[D.o]+dt);const p1=Math.floor(D.p[D.o]);
 if(p1>p0){say(me.x,me.y-130,'+1',PCOL[D.o],.7);SFX.tick&&SFX.tick(p1>=D.n-5);}
 if(bump(D,me,foe,dt))take(1-D.o,1);}
function take(i,st){const D=G.du,c=G.cars[i];D.o=i;D.cd=.45;D.t=0;say(c.x,c.y-150,st?'ОТОБРАЛ!':'КОРОНА!','#ffd23f',1.1);burst(c.x,c.y-60,22,'#ffd23f',420,7,.7);G.shake=Math.max(G.shake,6);SFX.pick();}

/* ---------- звездопад ---------- */
const HOT=15;
function starsStep(dt){const D=G.du,S=D.s;D.sp-=dt;const fin=G.mtime<HOT||G.ot;
 if(fin){D.gt-=dt;if(D.gt<=0&&!S.some(s=>s.k===3)){D.gt=G.ot?6:4;const [x,gy]=spot(240,G.ot&&!S.length),y=gy-rnd(90,170);S.push({i:++D.id,x,y:clear(x,y)?y:gy-60,vx:0,vy:0,k:3,t:0,f:1});}}
 if(D.sp<=0&&!G.ot){D.sp=1.15;if(S.filter(s=>s.f).length<5){const [x,gy]=spot(200),y=Math.max((G.A.yT||120)+130,gy-(Math.random()<.5?48:rnd(100,220)));if(!clear(x,y))D.sp=.05;else if(roof(x,y)>y-46)D.sp=.05;else if(!S.some(s=>Math.abs(s.x-x)<90))S.push({i:++D.id,x,y,vx:0,vy:0,k:1,t:0,f:1});}}
 for(let i=S.length-1;i>=0;i--){const s=S[i];s.t+=dt;if(!s.f&&!fly(s,20,dt)||s.t>(s.f?13:8)){S.splice(i,1);continue;}if(s.t<(s.f?.25:.45))continue;
  const c=G.cars.find(c=>near(c,s.x,s.y,s.k===3?40:30));if(!c)continue;S.splice(i,1);G.score[c.idx]+=s.k;G.lastAct=G.time;say(s.x,s.y-46,'+'+s.k,s.k===3?'#ffd23f':PCOL[c.idx],.9);burst(s.x,s.y,s.k===3?26:12,'#ffd23f',s.k===3?460:320,6,.55);SFX.pick();}}

/* ---------- горячая бомба ---------- */
function bombStep(dt){const D=G.du;G.crateT=99;for(const c of G.cars)c.mk=0;if(D.o<0)return;if(D.cd>0)D.cd-=dt;const me=G.cars[D.o],foe=G.cars[1-D.o];
 const a=D.f;D.f-=dt;const st=D.f<3?.25:D.f<6?.5:1;if(Math.floor(a/st)!==Math.floor(D.f/st)&&D.f>0)SFX.tick&&SFX.tick(D.f<3);
 if(D.f<=0){D.f=0;D.b=1;const x=me.x,y=me.y;burst(x,y-30,40,'#ff8a2b',820,11,.9);burst(x,y-30,26,'#fff3b0',620,8,.6);G.rings.push({x,y:y-30,r:20,life:.45});SFX.boom();if(!foe.dead){const dx=foe.x-x,d=Math.abs(dx)||1;if(d<420){foe.vx+=Math.sign(dx)*420*(1-d/420);foe.vy-=260*(1-d/420);}}
  me.dmg=Math.max(me.dmg||0,2.6);me.armor=0;foe.pending=false;me.pending=true;D.o=-1;return;}
 if(bump(D,me,foe,dt)){D.o=1-D.o;D.cd=.5;if(D.f<1.5&&(D.sv=(D.sv||0)+1)<3)D.f=1.5;const dir=Math.sign(foe.x-me.x)||1;me.vx-=dir*150;say(foe.x,foe.y-150,'ЛОВИ!','#ff8a2b',.9);burst((me.x+foe.x)/2,(me.y+foe.y)/2-20,16,'#ffd23f',420,6,.4);G.shake=Math.max(G.shake,7);SFX.kick?SFX.kick(1):SFX.hit(.8);}}
/* Корона и Звездопад: пила, топор, молния не убивают сразу, а снимают треть жизни и отбрасывают; полторы секунды после этого машину не трогают */
function soft(car,x,y){if(!live()||!LONG[G.gm])return false;if(car.sf>0||car.dead)return true;const px=x==null?car.x:x;damage(car,.8,px,y==null?car.y:y,'cut');if(car.pending||car.dead)return true;car.sf=1.5;car.inv=Math.max(car.inv||0,1.5);
 const d=Math.sign(car.x-px)||(car.x<(G.A.w||1600)/2?1:-1);car.vx=d*Math.max(520,Math.abs(car.vx)*.6);car.vy=Math.min(car.vy,-520);burst(px,y==null?car.y:y,20,'#ffe28a',620,5,.5);G.shake=Math.max(G.shake,12);SFX.hit(1);return true;}
window.FH_soft=soft;
const _mh=window.MODEhit;window.MODEhit=function(car){if(car.mk&&live()&&LONG[G.gm]){car.mk=0;return soft(car);}if(live('bomb')){if(car.mk)return false;if(!(car.bam>G.time)){car.bam=G.time+.7;say(car.x,car.y-110,'БАМ!','#fff',.6);}return true;}return _mh?_mh(car):false;};

/* ---------- шаг ---------- */
const _ms=window.MODEstep;window.MODEstep=function(dt){_ms&&_ms(dt);if(!live())return;if(LONG[G.gm])outStep(dt);if(G.pred||G.state!=='play')return;
 const m0=G.mtime+dt,m1=G.mtime;if(LONG[G.gm]&&!G.ot&&m1<5&&m1>0&&Math.ceil(m1)!==Math.ceil(m0))SFX.tick&&SFX.tick(true);
 if(G.gm==='crown'){crownStep(dt);const D=G.du;G.score=[Math.floor(D.p[0]),Math.floor(D.p[1])];for(let i=0;i<2;i++)if(D.p[i]>=D.n){G.score[i]=D.n;if(G.score[1-i]>=D.n)G.score[1-i]=D.n-1;matchEnd();return;}}
 else if(G.gm==='stars')starsStep(dt);else if(G.gm==='bomb')bombStep(dt);
 if(LONG[G.gm]&&G.ot&&G.score[0]!==G.score[1])matchEnd();};

/* ---------- бот ---------- */
function flee(me,foe){const w=G.A.w||1600,b=me.bot;if(b.fl>G.time)return me.x+b.fd*600;let d=Math.sign(me.x-foe.x)||1;if((me.x<330&&d<0)||(me.x>w-330&&d>0)){d=-d;b.fl=G.time+1.1;b.fd=d;}return me.x+d*600;}
const _bt=botThink;botThink=function(me,foe){if(!live()||G.gm==='arms')return _bt(me,foe);const D=G.du;let tx=foe.x,ty=me.y;
 if(foe.dead&&G.gm!=='stars'&&!(G.gm==='crown'&&D.o<0))tx=(G.A.w||1600)/2;
 else if(G.gm==='crown'){if(D.o===me.idx)tx=flee(me,foe);else if(D.o<0)tx=D.x;}
 else if(G.gm==='bomb'){if(D.o!==me.idx)tx=flee(me,foe);}
 else{let b=1e9;for(const s of D.s){const d=(Math.abs(s.x-me.x)+Math.abs(s.y-me.y)*1.3)/(s.k===3?2.2:1);if(d<b){b=d;tx=s.x;}}if(!foe.dead&&G.score[foe.idx]>0&&Math.abs(foe.x-me.x)<b*.8)tx=foe.x;if(Math.abs(tx-me.x)<60)tx=me.x+(me.vx>=0?1:-1)*220;}
 if(D.k!=='bomb'&&!me.dead&&ledge(me.x,me.y-20)!==null){const it=D.k==='crown'?(D.o<0?D:null):D.s.find(s=>s.x===tx);if(it&&it.y>me.y+90){const q=edge(me.x,me.y-20);if(q!==me.x)tx=me.x+Math.sign(q-me.x)*500;}} // стоит на полке, а корона под ней — съезжает
 return _bt(me,{x:tx,y:ty,vx:0,vy:0,dead:false});};

/* ---------- камера: пока моя машина взорвана, смотрим на место взрыва ---------- */
const _uc=updateCam;updateCam=function(dt,snap){if(live()&&G.cars&&G.cars.some(c=>c.out>0)){const cs=G.cars;G.cars=cs.map(c=>c.out>0?{x:c.ox||800,y:c.oy||600,vx:0,vy:0,dead:true,touch:1,circles:c.circles}:c);try{_uc(dt,snap);}finally{G.cars=cs;}}else _uc(dt,snap);};

/* ---------- рисование ---------- */
const SM={m:-1,p:{}};
/* предметы у гостя приходят 15–30 раз в секунду — между снимками ведём их плавно */
function smooth(k,x,y){if(!(G.net&&G.net.role==='guest'))return [x,y];if(SM.m!==G.netM){SM.m=G.netM;SM.p={};}const o=SM.p[k];if(!o||Math.hypot(o[0]-x,o[1]-y)>220){SM.p[k]=[x,y];return SM.p[k];}o[0]+=(x-o[0])*.35;o[1]+=(y-o[1])*.35;return o;}
function pic(c,im,x,y,w,a){if(!ok(im))return;const h=w*im.naturalHeight/im.naturalWidth;c.save();c.imageSmoothingEnabled=true;c.translate(x,y);if(a)c.rotate(a);c.drawImage(im,-w/2,-h/2,w,h);c.restore();}
function glow(c,x,y,r,col,a){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.drawImage(glowSpr(col),x-r,y-r,2*r,2*r);c.restore();}
const up=(car,k)=>{const [hx,hy]=defToWorld(car,car.d.head[0],car.d.head[1]);return [hx+Math.sin(car.a)*k,hy-Math.cos(car.a)*k];};
const _md=window.MODEdraw;window.MODEdraw=function(c,t){_md&&_md(c,t);if(!live())return;const D=G.du;
 for(const car of G.cars)if(car.inv>0&&!car.dead&&LONG[G.gm]&&G.time>2){c.save();c.globalAlpha=.35+.25*Math.sin(t*18);c.beginPath();c.arc(car.x,car.y-14,86,0,7);c.lineWidth=4;c.strokeStyle='#bfefff';c.stroke();c.restore();}
 if(D.k==='crown'){const o=D.o>=0?G.cars[D.o]:null;if(o&&!o.dead){delete SM.p.c;/* у гостя выпавшая корона появится сразу на месте, а не приплывёт от прошлого */const [x,y]=up(o,(o.d.head[2]||13)+15);glow(c,x,y,70,'#ffd23f',.35+.12*Math.sin(t*5));pic(c,MI.crown,x,y,60,o.a);}
  else if(!o){const [x,y]=smooth('c',D.x,D.y);glow(c,x,y,110,'#ffd23f',.5+.15*Math.sin(t*6));pic(c,MI.crown,x,y-6,78,Math.sin(t*3)*.08);const q=Math.sin(t*6)*7;c.save();c.translate(x,y-78+q);c.beginPath();c.moveTo(-15,-12);c.lineTo(15,-12);c.lineTo(0,10);c.closePath();c.fillStyle='#ffd23f';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.restore();}}
 if(D.k==='stars')for(const s of D.s){const [x,y]=smooth('s'+s.i,s.x,s.y),left=(s.f?13:8)-s.t;if(left<2&&Math.floor(t*9)%2)continue;const big=s.k===3,pop=Math.min(1,s.t*5+.2),yy=y+(s.f?Math.sin(t*3+s.i)*6:0);glow(c,x,yy,big?110:58,'#ffd23f',big?.55:.38);pic(c,big&&ok(MI.shoot)?MI.shoot:SI,x,yy,(big?104:54)*pop*(big?1+.06*Math.sin(t*9):1),big?0:Math.sin(t*2+s.i)*.18);if(big)txt(c,'×3',x+38,yy+34,28,'#fff','center',6);}
 if(D.k==='bomb'&&D.o>=0){const o=G.cars[D.o];if(o&&!o.dead){const [x,y0]=up(o,0),y=y0-74,hot=1-Math.min(1,D.f/6),q=1+(.05+.13*hot)*Math.abs(Math.sin(t*(4+hot*12)));glow(c,x,y,90+50*hot,'#ff8a2b',.3+.35*hot);pic(c,MI.bomb,x,y,92*q,Math.sin(t*(3+hot*20))*.07);
   if(Math.random()<.5)G.parts.push({x:x+26,y:y-42,vx:rnd(-70,70),vy:rnd(-160,-30),life:.3,max:.3,col:pickR(['#ffd23f','#ff8a2b','#fff']),size:rnd(3,6),grav:200});
   txt(c,String(Math.ceil(D.f)),x,y-72,D.f<4?54:42,D.f<4?'#ff8a2b':'#fff','center',9);}}};

/* шапка */
const IC=k=>{const g=window.FH_GI&&FH_GI[k],I=window.FH_IC;return g&&I&&ok(I[g])?I[g]:null;};
const _mhd=window.MODEhud;window.MODEhud=function(c,p,R,x0,y){if(!live())return _mhd?_mhd(c,p,R,x0,y):false;const D=G.du,X=d=>R?x0-d:x0+d;
 if(D.k==='crown'){const w=290,x=R?X(118)-w:X(118),v=D.p[p],yy=y+48;rrect(c,x,yy,w,26,9,'#0d0e18',3);if(v>0)rrect(c,x+3,yy+3,Math.max(10,(w-6)*Math.min(1,v/D.n)),20,7,D.o===p?'#ffd23f':PCOL[p],0);txt(c,Math.floor(v)+' / '+D.n+' сек',x+w/2,yy+14,18,'#fff','center',5);if(D.o===p)pic(c,MI.crown,R?x-24:x+w+24,yy+10,44);return true;}
 if(D.k==='stars'){pic(c,SI,X(140),y+62,40);txt(c,'× '+G.score[p],X(168),y+62,32,'#ffd23f',R?'right':'left',6);return true;}
 if(D.k==='arms'){D.a.forEach((k,i)=>{const x=X(128+i*64),yy=y+62,dn=i<G.score[p],on=i===G.score[p];c.save();c.globalAlpha=dn?.6:on?1:.8;circ(c,x,yy,on?26:21,dn?'#2f9e3a':on?'#ffd23f':'#1b1d2c',3);const im=k?IC(k):MI.duel;if(im)pic(c,im,x,yy,on?42:32);c.restore();if(dn)txt(c,'✔',x,yy+2,24,'#fff','center',5);});return true;}
 return false;};
const RULE={crown:['crown',()=>'ДЕРЖИ КОРОНУ '+G.du.n+' СЕКУНД!','Врежься в короля — и она твоя'],stars:['shoot',()=>'СОБЕРИ БОЛЬШЕ ЗВЁЗД!','Удар по голове выбивает из соперника три'],bomb:['bomb',()=>'ОТДАЙ БОМБУ!','Коснись соперника, пока не взорвалась'],
 arms:['arms',()=>'ПОПАЛ ПО ГОЛОВЕ — НОВОЕ ОРУЖИЕ!','Последний удар — без оружия'],ball:['ball',()=>'ЗАБЕЙ '+G.winScore+(G.winScore>4?' ГОЛОВ!':' ГОЛА!'),'Гони мяч в чужие ворота'],koth:['flag',()=>'СТОЙ НА ВЕРШИНЕ '+G.kT+' СЕКУНД!','Столкни соперника с холма'],time:['hourglass',()=>'БЕЙ ПО ГОЛОВЕ! КТО БОЛЬШЕ?','Удар в полёте — сразу два очка'],classic:['duel',()=>'БЕЙ ПО ГОЛОВЕ! ДО '+(G.winScore||WIN_SCORE)+' ПОБЕД','']};
const _mt=window.MODEhudTop;window.MODEhudTop=function(c,t){_mt&&_mt(c,t);if(!G||G.demo)return;
 const S=G.sr;if(S){const y=G.gm==='classic'?100:134,s='СЕРИЯ  '+S.w[0]+' : '+S.w[1]+'  ДО '+S.n;c.font='900 24px FHInter,system-ui,sans-serif';const w=c.measureText(s).width+34;rrect(c,800-w/2,y,w,36,11,'rgba(13,14,24,.8)',3);txt(c,s,800,y+19,24,'#fff','center',4);}
 if(G.state==='count'&&G.round===1&&RULE[G.gm]&&!G.tut&&(S||G.gm!=='classic')){const r=RULE[G.gm],s=r[1](),k=Math.min(1,(G.cT||0)*5);c.font='900 44px FHInter,system-ui,sans-serif';const w=Math.max(c.measureText(s).width,420)+190,y=236;c.save();c.translate(800,y+60);c.scale(.8+.2*k,.8+.2*k);c.translate(-800,-y-60);rrect(c,800-w/2,y,w,120,22,'rgba(20,18,58,.92)',5);pic(c,MI[r[0]],800-w/2+78,y+60,104);txt(c,s,800+62,y+(r[2]?46:62),44,'#ffd23f','center',8);if(r[2])txt(c,r[2],800+62,y+90,25,'#fff','center',5);c.restore();}
 if(live()&&LONG[G.gm]&&G.state==='play'){const m=G.mtime;if(!G.ot&&m>0&&m<=5){const k=1-(m%1);c.save();c.globalAlpha=.85-.5*k;txt(c,String(Math.ceil(m)),800,300,150+50*k,'#ffd23f','center',14);c.restore();}
  if(G.gm==='stars'&&!G.ot&&m<HOT&&m>HOT-2)txt(c,'ЗОЛОТЫЕ ЗВЁЗДЫ — ПО 3 ОЧКА!',800,215,44,'#ffd23f','center',9);
  if(G.gm==='crown'&&G.du.o>=0&&!G.ot){const l=G.du.n-G.du.p[G.du.o];if(l<=5&&l>0&&m>5)txt(c,pname(G.du.o)+': ЕЩЁ '+Math.ceil(l)+'!',800,215,46,PCOL[G.du.o],'center',9);}}};
/* стрелка у края экрана к короне и золотой звезде */
const _dp=drawPointers;drawPointers=function(c,t){_dp(c,t);if(!live()||G.state==='end'||editMode)return;const D=G.du;let o=null,im=null;if(D.k==='crown'&&D.o<0){o=D;im=MI.crown;}else if(D.k==='stars'){o=D.s.find(s=>s.k===3);im=SI;}if(!o)return;
 const x=(OX+SC*(W/2+(o.x-cam.x)*cam.z))/DPR,y=(OY+SC*(H/2+(o.y-cam.y)*cam.z))/DPR,R=clamp(Math.min(CW,CH)*.05,17,30);if(x>0&&x<CW&&y>CH*.14&&y<CH)return;const f=window.FH_SAFE||{},px=clamp(x,(f.l||0)+R+8,CW-(f.r||0)-R-8),py=clamp(y,CH*.26,CH*.66),a=Math.atan2(y-py,x-px);
 c.save();c.translate(px,py);c.save();c.rotate(a);c.beginPath();c.moveTo(R*1.5,0);c.lineTo(R*.75,-R*.66);c.lineTo(R*.75,R*.66);c.closePath();c.fillStyle='#ffd23f';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.restore();circ(c,0,0,R,'#1b1d2cdd',3);pic(c,im,0,0,R*1.5);c.restore();};
window.FH_duel={MY,MI,RULE,gName,touch,wreck};
})();
