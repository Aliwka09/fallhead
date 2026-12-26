/* ===== FALL HEAD — новое оружие, защитные дополнения и бонусы с неба ===== */
const W2DEF={
 shotgun:{name:'Дробовик',icon:'🔫',price:1000,desc:'Залп дробью: вблизи очень сильный',act:true,cd:1.6,mount:'hood',w:58},
 tesla:{name:'Тесла',icon:'⚡',price:1300,desc:'Молния: оружие, приём и нитро врага молчат 2,2 сек',act:true,cd:3.2,mount:'deck',w:40},
 cryo:{name:'Криопушка',icon:'❄️',price:1200,desc:'Враг во льду 2,5 сек: скользит, еле едет и не стреляет',act:true,cd:5,mount:'hood',w:54},
 harpoon:{name:'Гарпун',icon:'🪝',price:1250,desc:'Трос держит врага 2 сек. Газует прочь — сорвётся раньше',act:true,cd:4.5,mount:'hood',w:56},
 oil:{name:'Масло',icon:'🛢️',price:700,desc:'Лужа позади: на ней теряют сцепление',act:true,cd:4.5,mount:'rear',w:38},
 sticky:{name:'Липкая бомба',icon:'🟢',price:1100,desc:'Бомба прилипает и взрывается',act:true,cd:4,mount:'deck',w:50},
 shieldgen:{name:'Щит',icon:'🛡️',price:1500,desc:'Купол 1,8 сек: голова цела, снаряды летят обратно',act:true,cd:6,mount:'deck',w:40},
 glove:{name:'Кулак',icon:'🥊',price:900,desc:'Перчатка на пружине отбрасывает врага',act:true,cd:1.8,mount:'hood',w:50},
 rail:{name:'Рельсотрон',icon:'🔷',price:2200,desc:'Мощнейший выстрел. Шлем выдержит только один',act:true,cd:5,mount:'hood',w:66},
 flail:{name:'Ядро на цепи',icon:'⛓️',price:1000,desc:'Раскручивает ядро вокруг машины и сносит врага',act:true,cd:3.2,mount:'rear',w:34},
 icer:{name:'Сосулькомёт',icon:'🧊',price:1150,desc:'3 острые сосульки, шлем трескается с 2–3 попаданий',act:true,cd:2.4,mount:'hood',w:60},
 caneh:{name:'Леденец-крюк',icon:'🍭',price:1050,desc:'Крюк цепляет врага и подбрасывает кувырком',act:true,cd:2.2,mount:'hood',w:54},
 bubble:{name:'Пузырь',icon:'🫧',price:1150,desc:'Ловит врага в пузырь и поднимает в воздух на 1,8 сек',act:true,cd:5,mount:'hood',w:56},
 boomer:{name:'Бумеранг',icon:'🪃',price:1300,desc:'Летит и возвращается, режет дважды. Поймай его!',act:true,cd:3.6,mount:'hood',w:58},
 hole:{name:'Чёрная дыра',icon:'🌀',price:1900,desc:'Чёрная дыра засасывает всех рядом. И тебя тоже!',act:true,cd:6.5,mount:'hood',w:58},
 salute:{name:'Салют',icon:'🎆',price:1600,desc:'3 праздничные ракеты с наведением',act:true,cd:4.5,mount:'deck',w:48}
};
Object.entries(W2DEF).forEach(([k,o])=>{GADGETS[k]={name:o.name,icon:o.icon,price:o.price,desc:o.desc,act:o.act};if(o.cd)ACTIVE[k]=o.cd;if(!GKEYS.includes(k))GKEYS.push(k);
 WPN_IMG[k]=k;const im=new Image();im.onload=()=>{IMG['w_'+k]=im;};im.src='assets/wpn/'+k+'.png';});
{const im=new Image();im.onload=()=>{IMG.w_flailb=im;};im.src='assets/wpn/flailb.png';}
['caneh_a','caneh_b'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['w_'+k]=im;};im.src='assets/wpn/'+k+'.png';});
['ice','fw0','fw1','fw2'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['pj_'+k]=im;};im.src='assets/wpn/pj_'+k+'.png';}); // снаряды
/* защитные дополнения (раздел «Улучшения») */
Object.assign(UPG,{
 plates:{name:'Бронеплиты',ico:'u_plates',desc:'−35% урона от пилы, бура, молота, кулака и ядра',max:1,price:[5500]},
 rod:{name:'Громоотвод',ico:'u_rod',desc:'Поглощает 3 удара теслы',max:1,price:[4500]},
 heater:{name:'Обогрев',ico:'u_heater',desc:'Не замерзаешь и меньше скользишь по маслу',max:1,price:[4000]},
 flares:{name:'Ловушки',ico:'u_flares',desc:'Сбивают 2 ракеты, гарпун или липкую бомбу',max:1,price:[6000]}});
UPG.mirror.desc='Отбивает лазер и рельсотрон. Хватает на 3 раза';
['plates','rod','heater','flares'].forEach(k=>{const im=new Image();im.onload=()=>{IMG['ui_u_'+k]=im;};im.src='assets/ui/u_'+k+'.png';});

function w2circles(car){const cs=Math.cos(car.a),sn=Math.sin(car.a);return car.circles.map(c=>({c,x:car.x+c.lx*cs-c.ly*sn,y:car.y+c.lx*sn+c.ly*cs}));}
function w2hit(car,x,y,r){if(!car||car.dead)return null;let best=null,bd=1e9;for(const q of w2circles(car)){const d=Math.hypot(q.x-x,q.y-y)-q.c.r-r;if(d<0&&d<bd){bd=d;best=q;}}return best;}
/* ШЛЕМ ТРЕЩИТ: мелкие попадания в голову (пули, дробь, сосульки) не убивают сразу, а копятся. Набралось 5 — шлем не выдержал. Без попаданий трещины затягиваются */
window.W2head=function(car,n){if(!car||car.dead||car.inv>0||car.weapon==='shield')return;const b=car.hb||0;car.hb=b+n;if(car.hb>=5){car.hb=0;hit(car);return;}if(b<2.5&&car.hb>=2.5)w2say(car,'ШЛЕМ ТРЕЩИТ!','#ffd23f');};
function w2say(car,s,col,l){if(!G.pred)G.texts.push({x:car.x,y:car.y-95,s,col,life:l||1.1});}
function w2foe(car){return G.cars[1-car.idx];}
function w2fwd(car){return [Math.cos(car.a)*car.f,Math.sin(car.a)*car.f];}
function w2mount(car,m){const wp=car.wp||{};return wp[m]||wp.hood||[0,0];}
function w2muzzle(car,k){if(window.FHW&&car.d.sprite&&FHW.S[k])return FHW.muz(car,k);const o=W2DEF[k],p=w2mount(car,o.mount);return defToWorld(car,p[0]+o.w*0.55,p[1]-10);}
// точка на нарисованном оружии (пиксель картинки) → мир
function w2pt(car,k,px,py,dx,dy){if(window.FHW&&car.d.sprite)return FHW.muz(car,k,px,py);const r=w2mount(car,W2DEF[k].mount);return defToWorld(car,r[0]+dx,r[1]+dy);}
function w2E(){if(!G.w2||G.w2r!==G.round){G.w2=[];G.w2r=G.round;}return G.w2;}
function w2flare(foe,x,y){if(foe.flares>0){foe.flares--;burst(x,y,20,'#ffb347',380,6,0.5);burst(x,y,10,'#ffffff',260,4,0.4);G.texts.push({x:foe.x,y:foe.y-90,s:'ЛОВУШКА!',col:'#ffb347',life:1});SFX.boom();return true;}return false;}
function w2absorb(foe){if(foe.rod>0){foe.rod--;G.texts.push({x:foe.x,y:foe.y-90,s:'ГРОМООТВОД!',col:'#9fe2ff',life:1});burst(foe.x,foe.y-60,14,'#bfe9ff',300,4,0.4);return true;}return false;}

/* оснастка машины */
window.W2equip=function(car,up){const U=(up&&up.ug)||{};car.grip0=car.grip;car.plates=!!U.plates;car.rod=U.rod?3:0;car.heater=!!U.heater;car.flares=U.flares?2:0;car.mirrorN=car.mirror?3:0;
 if(car.gadget==='flail'){const [x,y]=w2pt(car,'flail',126,50,0,0);car.fl={x:x-40*car.f,y:y+30,vx:0,vy:0,cd:0};}
 const P=(SAVE.mirPos||{})[car.type],d=car.d;if(car.mirror&&car.wp)car.wp.mir=P&&d.spr?[(P.u*d.spr.w-d.spr.ox)*d.spr.sc,(P.v*d.spr.h-d.spr.oy)*d.spr.sc]:[car.wp.hood[0]+14,car.wp.hood[1]-6];};
/* урон: бронеплиты */
{const _dmg=damage;damage=function(car,amt,px,py,kind){if(car&&car.plates&&(kind==='cut'||kind==='dent'))amt*=0.65;return _dmg(car,amt,px,py,kind);};}
/* отражатель: 3 заряда */
{const _fl=fireLaser;fireLaser=function(car){const foe=w2foe(car);const had=foe&&foe.mirror;const r=_fl(car);if(had&&foe.mirrorT>0.45){foe.mirrorN=(foe.mirrorN||0)-1;if(foe.mirrorN<=0){foe.mirror=false;SFX.glass();burst(foe.x,foe.y-50,22,'#bfe9ff',420,6,0.6);G.texts.push({x:foe.x,y:foe.y-110,s:'ОТРАЖАТЕЛЬ СЛОМАН!',col:'#ff9f9f',life:1.3});}}return r;};}
/* управление: оглушение, ЭМИ, масло */
window.W2ctl=function(car,dt){
 const inp=car.inp,tap=inp&&inp!==car.icP;car.icP=inp; // новое нажатие стрелки: раскачиваем лёд, рвём пузырь
 if(car.frozenT>0&&car.heater)car.frozenT=0;
 let gr=car.grip0||1;
 if(car.frozenT>0){if(tap)car.frozenT-=.16;car.boost=false;gr*=.45;if(car.frozenT<=0)w2thaw(car);}
 if(car.icI>0)car.icI-=dt;
 if(car.bubT>0&&tap)car.bubT-=.14;
 if(car.stunT>0){car.stunT-=dt;car.inp=0;car.boost=false;if(Math.random()<0.4){const [x,y]=defToWorld(car,rnd(-50,50),rnd(-40,0));G.parts.push({x,y,vx:rnd(-60,60),vy:rnd(-60,60),life:0.15,max:0.15,col:'#bfe9ff',size:3,grav:0});}}
 if(car.empT>0){car.empT-=dt;car.boost=false;car.turB=0;}
 if(car.slipT>0){car.slipT-=dt;gr*=car.heater?0.6:0.16;}
 if(car.grip0)car.grip=gr;
};
window.W2thaw=c=>w2thaw(c);
function w2thaw(car){car.frozenT=0;car.icI=3;burst(car.x,car.y-10,22,'#dff8ff',420,7,.7);if(!G.pred)SFX.ice();}
/* применение оружия */
window.W2use=function(car,g,cd){const o=W2DEF[g];if(!o||!o.act)return false;const foe=w2foe(car),E=w2E(),[fx,fy]=window.FHW&&car.d.sprite&&['shotgun','cryo','harpoon','icer','bubble','boomer','hole'].includes(g)?FHW.aim(car,g):w2fwd(car);car.cd=cd;car.cdMax=cd;const [mx,my]=w2muzzle(car,g);
 if(g==='shotgun'){for(let i=0;i<7;i++){const a=Math.atan2(fy,fx)+rnd(-0.22,0.22),v=rnd(1300,1600);E.push({k:'pel',x:mx,y:my,vx:Math.cos(a)*v+car.vx*0.3,vy:Math.sin(a)*v+car.vy*0.3,o:car.idx,life:0.32});}
  car.vx-=fx*120;car.vy-=fy*120;burst(mx,my,10,'#ffd27a',300,5,0.25);G.shake=Math.max(G.shake,5);SFX.cannon();}
 else if(g==='tesla'){const d=Math.hypot(foe.x-car.x,foe.y-car.y);SFX.zapT&&SFX.zapT();if(!foe.dead&&d<440){E.push({k:'arc',x0:mx,y0:my,o:car.idx,t:0.3});if(!w2absorb(foe)){foe.stunT=.4;foe.empT=2.2;w2say(foe,'ОРУЖИЕ ОТКЛЮЧЕНО!','#9fe2ff',1.3);damage(foe,0.06,foe.x,foe.y,'dent');foe.vx+=(foe.x-car.x)/d*260;foe.vy-=120;if(Math.random()<0.25)foe.w+=rnd(-2,2);}}else E.push({k:'arc',x0:mx,y0:my,o:car.idx,t:0.2,miss:[mx+fx*300,my+fy*300-40]});}
 else if(g==='cryo'){E.push({k:'ice',x:mx,y:my,vx:fx*950+car.vx*0.3,vy:fy*950+car.vy*0.3-60,o:car.idx,life:1.4});SFX.zap();}
 else if(g==='harpoon'){E.push({k:'hook',x:mx,y:my,vx:fx*1400+car.vx*0.3,vy:fy*1400+car.vy*0.3-40,o:car.idx,life:0.8});SFX.rocket();}
 else if(g==='oil'){const [ox,oy]=w2pt(car,'oil',null,null,-10,0);const gy=groundY(ox,oy-20);E.push({k:'oil',x:ox,y:gy==null?oy+40:gy,w:200,life:4.5,o:car.idx,grace:0.8});burst(ox,oy,12,'#2a2418',200,6,0.5);SFX.splash();}
 else if(g==='sticky'){E.push({k:'stk',x:mx,y:my,vx:fx*700+car.vx*0.4,vy:fy*700+car.vy*0.4-380,o:car.idx,life:3,fuse:2});SFX.shoot();}
 else if(g==='shieldgen'){car.inv=Math.max(car.inv||0,1.8);car.pShield=Math.max(car.pShield||0,1.8);SFX.charge();}
 else if(g==='flail'){car.flS=1.25;SFX.whoosh&&SFX.whoosh();}
 else if(g==='bubble'){E.push({k:'bub',x:mx,y:my,vx:fx*640+car.vx*0.3,vy:fy*640+car.vy*0.2-20,r:16,o:car.idx,life:1.5});SFX.boing();}
 else if(g==='boomer'){E.push({k:'bmr',x:mx,y:my,vx:fx*1150+car.vx*0.3,vy:fy*1150+car.vy*0.2-30,o:car.idx,life:2.6,bt:0,hT:0});car.vx-=fx*70;SFX.whoosh&&SFX.whoosh();SFX.shoot();}
 else if(g==='hole'){E.push({k:'hol',x:mx,y:my,vx:fx*760+car.vx*0.3,vy:fy*760+car.vy*0.2-110,o:car.idx,life:.5,op:0});SFX.charge();}
 else if(g==='glove'||g==='caneh'){car.glT=g==='glove'?0.32:0.4;car.glHit=false;SFX.boing();}
 else if(g==='icer'){const a0=Math.atan2(fy,fx);for(let i=-1;i<2;i++){const a=a0+i*0.055;E.push({k:'icl',x:mx-fy*i*9,y:my+fx*i*9,vx:Math.cos(a)*1450+car.vx*0.3,vy:Math.sin(a)*1450+car.vy*0.3-25,o:car.idx,life:0.75});}car.vx-=fx*90;car.vy-=fy*90;burst(mx,my,10,'#bfefff',280,4,0.3);SFX.ice();SFX.shoot();}
 else if(g==='salute'){for(let i=0;i<3;i++)E.push({k:'fw',n:i,x:mx,y:my,vx:fx*(430+i*40),vy:fy*430-430+i*70,o:car.idx,life:1.9,wt:i*0.17});SFX.rocket();}
 else if(g==='rail'){car.railC=0.55;SFX.charge();}
 return true;};
function w2rail(car){const foe=w2foe(car),[dx,dy]=window.FHW&&car.d.sprite?FHW.aim(car,'rail'):w2fwd(car),[sx,sy]=w2muzzle(car,'rail');let best=1600,bq=null;
 if(!foe.dead)for(const q of w2circles(foe)){const t=(q.x-sx)*dx+(q.y-sy)*dy;if(t<0||t>best)continue;const of=Math.hypot(q.x-(sx+dx*t),q.y-(sy+dy*t));if(of<q.c.r+6){best=t;bq=q;q.of=of;}}
 const ex=sx+dx*best,ey=sy+dy*best;w2E().push({k:'beam',o:car.idx,x0:sx,y0:sy,x1:ex,y1:ey,t:0.3});SFX.cannon();SFX.zap();G.shake=Math.max(G.shake,10);car.vx-=dx*260;car.vy-=dy*260;
 if(!bq)return;
 if(foe.mirror&&foe.mirrorN>0){foe.mirrorT=0.5;foe.mirrorN--;const [hx,hy]=defToWorld(car,car.d.head[0],car.d.head[1]);w2E().push({k:'beam',o:car.idx+2,x0:ex,y0:ey,x1:hx,y1:hy,t:0.3});car.vx-=dx*900*car.invM;damage(car,0.15,hx,hy,'cut');if(Math.random()<0.5)hit(car);G.texts.push({x:ex,y:ey-60,s:'ОТРАЖЕНО!',col:'#9fe2ff',life:1});
  if(foe.mirrorN<=0){foe.mirror=false;SFX.glass();G.texts.push({x:foe.x,y:foe.y-110,s:'ОТРАЖАТЕЛЬ СЛОМАН!',col:'#ff9f9f',life:1.3});}return;}
 if(bq.c.t==='head')W2head(foe,4);damage(foe,0.18,ex,ey,'dent');w2say(foe,'БА-БАХ!','#9fdcff',.9);foe.vx+=dx*1100*foe.invM;foe.vy+=dy*1100*foe.invM-200;foe.w+=rnd(-2,2);burst(ex,ey,24,'#8fd8ff',480,6,0.5);}
/* шаг симуляции */
/* насколько вылетают перчатка и крюк — и в физике, и на картинке */
window.W2EXT={glove:135,caneh:150};
window.W2step=function(dt){if(!G||!G.cars)return;const E=w2E(),grav=G.A.g||1500;
 if(G.state==='play'&&!G.demo&&!G.net){G.skyT=(G.skyT==null?16+Math.random()*8:G.skyT)-dt;if(G.skyT<=0){G.skyT=20+Math.random()*12;const tg=G.cars[Math.random()<0.5?0:1];if(tg&&!tg.dead){E.push({k:'anvil',spr:fallPick(),dir:Math.random()<0.5?-1:1,age:0,x:tg.x+(Math.random()-0.5)*80,tg:tg.idx,warn:1.6,o:-1});}}}
 for(const car of G.cars){if(car.dead)continue;const foe=w2foe(car);
  if(car.railC>0){car.railC-=dt;if(car.railC<=0)w2rail(car);}
  w2stat(car,foe,dt,grav);
  if(car.glT>0){car.glT-=dt;const cn=car.gadget==='caneh',gk=cn?'caneh':'glove',T0=cn?0.4:0.32,gL=cn?W2EXT.caneh:W2EXT.glove,ext=Math.sin(Math.min(1,(T0-car.glT)/T0)*Math.PI);car.glExt=ext;const h=w2mount(car,'hood'),FW=window.FHW&&car.d.sprite,gm=FW?FHW.muzDef(car,gk):[h[0]+30,h[1]-8],gA=FW?FHW.aimA(car,gk,90,0.65):0;const [gx,gy]=defToWorld(car,gm[0]+ext*gL*Math.cos(gA),gm[1]+ext*gL*Math.sin(gA));
   if(!car.glHit&&ext>0.15){const [hx1,hy1]=defToWorld(car,gm[0]+ext*gL*.5*Math.cos(gA),gm[1]+ext*gL*.5*Math.sin(gA)),q=w2hit(foe,gx,gy,cn?24:22)||w2hit(foe,hx1,hy1,16)||w2hit(foe,...defToWorld(car,gm[0]-14,gm[1]+6),18);if(q){car.glHit=true;const [fx,fy]=w2fwd(car);
    if(cn){foe.vx+=(car.vx-foe.vx)*0.4-fx*420*foe.invM;foe.vy=Math.min(foe.vy,0)-760;foe.w-=car.f*rnd(5,8);damage(foe,0.05,gx,gy,'dent');if(q.c.t==='head')hit(foe);burst(gx,gy,18,'#ff5a5a',380,6,0.4);G.texts.push({x:foe.x,y:foe.y-90,s:'ХОП!',col:'#ff8a8a',life:0.9});G.shake=Math.max(G.shake,9);SFX.clang();}
    else{foe.vx+=fx*1000*foe.invM;foe.vy+=fy*1000*foe.invM-320;foe.w+=car.f*rnd(1.5,3);damage(foe,0.09,gx,gy,'dent');w2say(foe,'БУМ!','#ffd23f',.8);if(q.c.t==='head')hit(foe);burst(gx,gy,16,'#ffd23f',360,6,0.4);G.shake=Math.max(G.shake,9);SFX.bang();}}}}else car.glExt=0;
  if(car.gadget==='flail'&&car.fl){const F=car.fl,[ax,ay]=w2pt(car,'flail',126,50,6,4),SW=car.flS>0;
   if(SW){car.flS-=dt;const R0=146;if(car.flA==null||!(car.flP>0))car.flA=Math.atan2(F.y-car.y,F.x-car.x);car.flP=1;car.flA+=13*dt*car.f;const X=car.x+Math.cos(car.flA)*R0,Y=car.y-8+Math.sin(car.flA)*R0*.92,k=Math.min(1,dt*22);F.vx=-Math.sin(car.flA)*car.f*1500;F.vy=Math.cos(car.flA)*car.f*1500;F.x+=(X-F.x)*k;F.y+=(Y-F.y)*k;if(car.flS<=0){car.flP=0;F.vx*=.4;F.vy*=.4;}}
   if(!SW)F.vy+=grav*dt;if(!SW){F.x+=F.vx*dt;F.y+=F.vy*dt;}F.vx*=Math.pow(0.6,dt);F.vy*=Math.pow(0.6,dt);
   const dx=F.x-ax,dy=F.y-ay,d=Math.hypot(dx,dy)||1,L=78;if(d>L&&!SW){const nx=dx/d,ny=dy/d;F.x=ax+nx*L;F.y=ay+ny*L;const vn=F.vx*nx+F.vy*ny;if(vn>0){F.vx-=vn*nx;F.vy-=vn*ny;}}
   const gy=groundY(F.x,F.y-30);if(gy!=null&&F.y>gy-14){F.y=gy-14;if(F.vy>0)F.vy*=-0.3;F.vx*=0.9;}
   F.cd-=dt;const q=w2hit(foe,F.x,F.y,15);if(q&&F.cd<=0){const rv=Math.hypot(F.vx-foe.vx,F.vy-foe.vy);if(rv>260){F.cd=0.35;const k=Math.min(900,rv*0.9);foe.vx+=(F.vx-foe.vx)/rv*k*foe.invM;foe.vy+=(F.vy-foe.vy)/rv*k*foe.invM;damage(foe,SW?.13:Math.min(0.08,rv/9000),F.x,F.y,'dent');if(SW){F.cd=.5;foe.vy-=260;w2say(foe,'БДЫЩ!','#cfd5df',.8);}if(q.c.t==='head'&&rv>520)hit(foe);burst(F.x,F.y,10,'#cfd5df',300,5,0.35);SFX.bang();if(!SW){F.vx*=-0.4;F.vy*=-0.4;}}}}
 }
 for(let i=E.length-1;i>=0;i--){const e=E[i];let kill=false;const own=G.cars[e.o],foe=G.cars[1-e.o];
  if(e.wt>0){e.wt-=dt;if(!own||own.dead)kill=true;else{const [x,y]=w2muzzle(own,'salute');e.x=x;e.y=y;if(e.wt<=0){const [ux,uy]=w2fwd(own),v=e.k==='fw'?430+e.n*40:Math.hypot(e.vx,e.vy+90);e.vx=ux*v+own.vx*0.3;e.vy=uy*v+own.vy*0.3-(e.k==='fw'?430-e.n*70:110);if(e.k==='fw')SFX.rocket();else SFX.shoot();}}}
  else if(e.k==='fw'){e.life-=dt;const f=foe&&!foe.dead&&e.life<1.65;if(f){const dx=foe.x-e.x,dy=foe.y-20-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(1,dt*4.2);e.vx+=(dx/d*880-e.vx)*m;e.vy+=(dy/d*880-e.vy)*m;}else e.vy+=grav*0.15*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;
   if(!G.pred&&Math.random()<0.7)G.parts.push({x:e.x,y:e.y,vx:rnd(-30,30),vy:rnd(-30,30),life:0.35,max:0.35,col:pickR(['#ffd23f','#ffffff',FWC[e.n%3]]),size:rnd(3,6),grav:60});
   const gy=groundY(e.x,e.y-20),q=foe&&!foe.dead&&w2hit(foe,e.x,e.y,9);if(q||(gy!=null&&e.y>gy-4)||e.life<=0){kill=true;if(q&&w2flare(foe,e.x,e.y)){}else{w2boom(e.x,e.y,e.o,95,0.5,.06);for(const c of FWC)burst(e.x,e.y,9,c,460,5,0.8);}}}
  else if(e.k==='pel'||e.k==='ice'||e.k==='hook'||e.k==='stk'||e.k==='icl'){if(!e.stuck){if(e.k!=='pel')e.vy+=grav*(e.k==='stk'?0.9:e.k==='icl'?0.1:e.k==='ice'?0.12:0.25)*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;}e.life-=dt;
   if(e.k==='stk'){e.fuse-=dt;if(e.stuck){const [x,y]=e.on?defToWorld(e.on,e.lx,e.ly):[e.x,e.y];e.x=x;e.y=y;}
    if(e.fuse<=0){kill=true;w2boom(e.x,e.y,e.o);}}
   if(!e.stuck){const gy=groundY(e.x,e.y-20);if(gy!=null&&e.y>gy-4){if(e.k==='stk'){e.stuck=true;e.on=null;e.y=gy-6;}else{kill=true;if(e.k==='icl'||e.k==='ice')burst(e.x,gy-4,e.k==='ice'?14:5,'#bfefff',240,5,0.35);}}}
   if(!e.stuck&&foe&&!foe.dead){const q=w2hit(foe,e.x,e.y,e.k==='pel'?4:e.k==='icl'?6:e.k==='ice'?14:10);if(q){
    if(e.k!=='pel'&&e.k!=='icl'&&w2flare(foe,e.x,e.y)){kill=true;}
    else if(e.k==='pel'){const s=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/s*150*foe.invM;foe.vy+=e.vy/s*150*foe.invM-30;damage(foe,0.022,e.x,e.y,'dent');if(q.c.t==='head')W2head(foe,1.3);burst(e.x,e.y,3,'#ffd27a',200,3,0.2);kill=true;}
    else if(e.k==='icl'){const v=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/v*200*foe.invM;foe.vy+=e.vy/v*200*foe.invM-40;damage(foe,.055,e.x,e.y,'cut');if(q.c.t==='head')W2head(foe,2.2);burst(e.x,e.y,9,'#bfefff',300,4,.4);SFX.ice();kill=true;}
    else if(e.k==='ice'){const v=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/v*170*foe.invM;foe.vy-=70;if(foe.heater)w2say(foe,'ОБОГРЕВ СПАС!','#ffb347');else if(foe.icI>0)w2say(foe,'ЕЩЁ НЕ ОСТЫЛ!','#dff8ff');else{foe.frozenT=2.5;foe.burn=Math.max(0,(foe.burn||0)-.4);foe.lzC=foe.railC=foe.sawOn=foe.flS=foe.glT=0;foe.rq=0;w2say(foe,'ЗАМОРОЖЕН!','#bfefff',1.3);G.shake=Math.max(G.shake,7);}burst(e.x,e.y,26,'#bff3ff',380,6,0.6);SFX.ice();kill=true;}
    else if(e.k==='hook'){e.stuck=true;e.on=foe;const [lx,ly]=toDef(foe,e.x,e.y);e.lx=lx;e.ly=ly;e.pull=2;e.len=Math.hypot(own.x-foe.x,own.y-foe.y);w2say(foe,'НА КРЮКЕ!','#ffcf8a');SFX.clang();}
    else if(e.k==='stk'){e.stuck=true;e.on=foe;const [lx,ly]=toDef(foe,e.x,e.y);e.lx=lx;e.ly=ly;e.fuse=Math.min(e.fuse,1.8);SFX.click2();}}}
   if(e.k==='hook'&&e.stuck&&e.on){const [x,y]=defToWorld(e.on,e.lx,e.ly);e.x=x;e.y=y;e.pull-=dt;const dx=own.x-foe.x,dy=own.y-foe.y,d=Math.hypot(dx,dy)||1;e.len=Math.max(155,Math.min(e.len,d)-300*dt); // трос наматывается; натянут — тащит обоих, но соперника сильнее
    if(d>e.len){const ux=dx/d,uy=dy/d,F=Math.min(3000,(d-e.len)*60),va=(foe.vx-own.vx)*ux+(foe.vy-own.vy)*uy;foe.vx+=ux*F*dt*foe.invM;foe.vy+=uy*F*dt*foe.invM;own.vx-=ux*F*.3*dt;if(va<0){foe.vx-=ux*va*.2*Math.min(1,dt*30);foe.vy-=uy*va*.2*Math.min(1,dt*30);}else if(va>650){foe.vx-=ux*(va-650)*.5;foe.vy-=uy*(va-650)*.5;}}
    if(foe.inp&&Math.sign(foe.inp)===Math.sign(foe.x-own.x)&&!foe.dead){e.pull-=dt*(foe.boost?2.4:1.1);if(e.pull<=0)w2say(foe,'СОРВАЛСЯ!','#7ee35a');}
    if(e.pull<=0||foe.dead||own.dead||own.frozenT>0||d>900)kill=true;}
   else if(e.life<=0&&!(e.k==='stk'))kill=true;}
  else if(e.k==='oil'){e.life-=dt;e.grace-=dt;for(const c of G.cars){if(c.dead||(c.idx===e.o&&e.grace>0))continue;if(Math.abs(c.x-e.x)<e.w/2+30&&Math.abs(c.y-e.y)<90&&(c.airT||0)<0.2){if(!(c.slipT>0)){w2say(c,'СКОЛЬЗКО!','#c8b8ff');if(Math.abs(c.vx)>160)c.vx*=1.12;}c.slipT=1;}}if(e.life<=0)kill=true;}
  else if(e.k==='arc'||e.k==='beam'){e.t-=dt;if(e.t<=0)kill=true;}
  else if(e.k==='bub'){e.life-=dt;e.r=Math.min(34,e.r+40*dt);e.vx*=Math.exp(-.7*dt);e.vy*=Math.exp(-1.2*dt);e.x+=e.vx*dt;e.y+=e.vy*dt;const gy=groundY(e.x,e.y-20);if(e.life<=0||(gy!=null&&e.y>gy-8))kill=true;
   else if(foe&&!foe.dead&&w2hit(foe,e.x,e.y,e.r*.8)){kill=true;if(w2flare(foe,e.x,e.y)){}else if(foe.bbI>0)w2say(foe,'ЛОПНУЛ!','#ffc7ee');else{foe.bubT=1.8;foe.bbI=4.5;foe.vx*=.4;w2say(foe,'В ПУЗЫРЕ!','#ffc7ee',1.2);SFX.boing();}}
   if(kill)burst(e.x,e.y,14,'#ffd6f4',260,5,.4);}
  else if(e.k==='bmr'){e.life-=dt;e.bt+=dt;if(e.hT>0)e.hT-=dt;const back=e.bt>.42;
   if(back&&own){const dx=own.x-e.x,dy=own.y-30-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(1,dt*(5+e.bt*3));e.vx+=(dx/d*1050-e.vx)*m;e.vy+=(dy/d*1050-e.vy)*m;if(d<72&&e.bt>.6){kill=true;if(!own.dead&&own.cd>0){own.cd*=.5;w2say(own,'ПОЙМАЛ!','#7ee35a',.8);SFX.click2();}}}
   e.x+=e.vx*dt;e.y+=e.vy*dt;const gy=groundY(e.x,e.y-20);if(gy!=null&&e.y>gy-10){e.y=gy-10;if(e.vy>0)e.vy*=-.5;}
   if(!kill&&!(e.hT>0)&&foe&&!foe.dead){const q=w2hit(foe,e.x,e.y,16);if(q){e.hT=.35;const v=Math.hypot(e.vx,e.vy)||1;foe.vx+=e.vx/v*330*foe.invM;foe.vy+=e.vy/v*200*foe.invM-170;damage(foe,.12,e.x,e.y,'cut');if(q.c.t==='head')W2head(foe,2.6);burst(e.x,e.y,14,'#ffe28a',380,4,.35);G.shake=Math.max(G.shake,7);w2say(foe,'ЧИК!','#ff8a8a',.7);SFX.clang();}}
   if(e.life<=0)kill=true;}
  else if(e.k==='hol'){if(!e.op){e.life-=dt;e.vy+=grav*.12*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;const gy=groundY(e.x,e.y-20),n=foe&&!foe.dead&&Math.hypot(foe.x-e.x,foe.y-e.y)<120;if(gy!=null&&e.y>gy-70)e.y=Math.min(e.y,gy-70);if(e.life<=0||n){e.op=1;e.t=1.6;e.vx=e.vy=0;SFX.charge();if(!G.pred)G.texts.push({x:e.x,y:e.y-110,s:'ЗАТЯГИВАЕТ!',col:'#d9a6ff',life:1.2});}}
   else{e.t-=dt;for(const c of G.cars){if(c.dead)continue;const dx=e.x-c.x,dy=e.y-c.y,d=Math.hypot(dx,dy)||1;if(d>340)continue;const me=c.idx===e.o?.45:1,f=3600*(1-d/420)*me*c.invM*dt;if(d>45){c.vx+=dx/d*f;c.vy+=dy/d*f;}c.vx*=1-1.1*dt*me;c.vy*=1-1.1*dt*me;c.w+=(dx>0?1:-1)*3*dt*me;
     if(e.t<=0){const k=(1-d/340)*me;c.vx-=dx/d*760*k*c.invM;c.vy-=(dy/d*500+420)*k*c.invM;damage(c,.16*k,c.x-dx/d*-40,c.y,'dent');}}
    if(e.t<=0){kill=true;burst(e.x,e.y,30,'#c77dff',620,7,.6);burst(e.x,e.y,14,'#8ff0ff',420,5,.5);G.shake=Math.max(G.shake,12);SFX.boom();}}}
  else if(e.k==='ring'){e.r+=1400*dt;e.life-=dt;if(e.life<=0)kill=true;}
  else if(e.k==='anvil'){if(e.warn>0){e.warn-=dt;const c=G.cars[e.tg];if(e.warn>0.55&&c&&!c.dead)e.x+=(c.x-e.x)*Math.min(1,dt*6);if(e.warn<=0&&G.A.cap&&window.FALLEN){e.x=Math.max(330,Math.min((G.A.w||1600)-330,e.x));FALLEN.add(FALLEN.K[e.spr]?e.spr:'anvil',e.x,G.A.yT-60,0,420,0,(e.dir||1)*1.2);kill=true;}else if(e.warn<=0){e.y=(cam.y-H/2/cam.z)-120;e.vy=300;}}
   else{e.age=(e.age||0)+dt;e.vy+=3200*dt;e.y+=e.vy*dt;for(const c of G.cars){const q=w2hit(c,e.x,e.y,34);if(q){if(q.c.t==='head')hit(c);damage(c,0.2,e.x,e.y,'dent');c.vy+=900;c.stunT=Math.max(c.stunT||0,0.8);burst(e.x,e.y,26,e.spr==='icicle'?'#bfefff':'#9aa0ae',420,7,0.6);if(e.spr==='bomb'||e.spr==='meteor')burst(e.x,e.y,30,'#ff8a2b',520,9,0.7);G.shake=Math.max(G.shake,16);SFX.bang();kill=true;break;}}
    const gy=groundY(e.x,e.y-40);if(!kill&&gy!=null&&e.y>gy-30){burst(e.x,gy,22,e.spr==='icicle'?'#bfefff':'#c99a6b',380,7,0.6);if(e.spr==='bomb'||e.spr==='meteor')burst(e.x,gy,30,'#ff8a2b',520,9,0.7);G.shake=Math.max(G.shake,10);SFX.bang();kill=true;}if(e.y>3000)kill=true;}}
  else if(e.k==='strike'){if(e.warn>0){e.warn-=dt;const c=G.cars[e.tg];if(e.warn>0.6&&c&&!c.dead){e.x+=(c.x-e.x)*Math.min(1,dt*5);const gy=groundY(e.x,c.y-60);e.gy=gy==null?c.y+40:gy;}if(e.warn<=0){e.y=(cam.y-H/2/cam.z)-100;e.vy=900;SFX.rocket();}}
   else{e.vy+=2000*dt;e.y+=e.vy*dt;let boom=e.y>=(e.gy||900)-10;for(const c of G.cars)if(w2hit(c,e.x,e.y,14))boom=true;if(boom){if(w2flare(G.cars[e.tg],e.x,e.y)){}else w2boom(e.x,e.y,e.o,150);kill=true;}}}
  if(kill)E.splice(i,1);}
};
/* что происходит с самой машиной: пузырь, трещины шлема, лазер, щит отбивает снаряды */
function w2stat(car,foe,dt,grav){
 if(car.hb>0)car.hb=Math.max(0,car.hb-.8*dt);
 if(car.bbI>0)car.bbI-=dt;
 if(car.bubT>0){car.bubT-=dt;const hi=car.y<(G.A.yT||200)+130;car.vy-=grav*.93*dt;car.vy+=((hi?0:-170)-car.vy)*Math.min(1,dt*4);car.vx*=1-1.3*dt;car.w+=(car.f*1.05-car.w)*Math.min(1,dt*4);if(car.bubT<=0){car.bubT=0;burst(car.x,car.y,24,'#ffd6f4',420,6,.5);w2say(car,'ЧПОК!','#ffc7ee',.8);if(!G.pred)SFX.boing();}}
 if(car.lzB>0&&car.lzS)w2laser(car,foe,dt);
 if(car.pShield>0){const R=96;for(const p of G.proj)if(p.owner!==car.idx&&(p.x-car.x)**2+(p.y-car.y)**2<R*R){p.owner=car.idx;p.vx*=-1;p.vy=-Math.abs(p.vy)*.4-120;p.t=0;p.cl=0;if(p.life!=null)p.life=Math.max(p.life,1.2);w2say(car,'ОТБИТО!','#8fe6ff',.8);SFX.clang();}
  for(const e of G.w2)if(e.o===1-car.idx&&!e.stuck&&!(e.wt>0)&&(e.k==='pel'||e.k==='ice'||e.k==='hook'||e.k==='stk'||e.k==='icl'||e.k==='fw'||e.k==='bub')&&(e.x-car.x)**2+(e.y-car.y)**2<R*R){if(e.k==='hook'){e.life=0;continue;}e.o=car.idx;e.vx*=-1;e.vy=e.vy*-.5-60;e.life=Math.max(e.life,.7);w2say(car,'ОТБИТО!','#8fe6ff',.8);SFX.clang();}}}
/* лазер: 0,55 с заряд, потом луч горит 0,9 с — где держишь, там и плавит. Голову прожигает за 0,4 с под лучом */
{const _f0=fireLaser;fireLaser=function(car){const foe=w2foe(car),R=w2ray(car,foe);if(R.c&&foe.mirror){car.lzS=0;return _f0(car);}car.lzB=.9;car.lzS=1;car.lzLen=R.L;SFX.laser();};}
function w2ray(car,foe){const [sx,sy]=laserOrigin(car),[dx,dy]=window.FHW&&car.d.sprite?FHW.aim(car,'laser'):w2fwd(car);let L=1100,c=null;if(foe&&!foe.dead)for(const q of w2circles(foe)){const t=(q.x-sx)*dx+(q.y-sy)*dy;if(t<0||t>L)continue;if(Math.hypot(q.x-(sx+dx*t),q.y-(sy+dy*t))<q.c.r+5){L=t;c=q.c;}}return{L,c,x:sx+dx*L,y:sy+dy*L,dx,dy};}
function w2laser(car,foe,dt){if(car.dead||car.frozenT>0||car.empT>0){car.lzB=0;return;}const R=w2ray(car,foe);car.lzLen=R.L;if(!R.c)return;foe.lzD=(foe.lzD||0)+dt;if(foe.lzD>=.1){foe.lzD=0;damage(foe,.045,R.x,R.y,'cut');burst(R.x,R.y,5,'#ff7a5a',320,4,.3);}burnCar(foe,.5*dt);foe.vx+=R.dx*420*foe.invM*dt;foe.vy+=(R.dy*420-150)*foe.invM*dt;
 if(R.c.t==='head'){foe.lzH=(foe.lzH||0)+dt;if(foe.lzH>.4){foe.lzH=0;hit(foe);}}else if(foe.lzH>0)foe.lzH=Math.max(0,foe.lzH-dt*.5);}
/* заморожен / оглушён / в пузыре — кнопки оружия и приёма молчат, и видно почему */
function w2lock(car){const s=car.frozenT>0?'ВО ЛЬДУ!':car.empT>0?'ОТКЛЮЧЕНО!':0;if(s&&!(car.lkT>G.time)&&G.state==='play'){car.lkT=G.time+.7;w2say(car,s,'#bfefff',.7);}return !!s;}
{const _g=useGadget,_p=usePerk;useGadget=function(car){if(car&&!car.dead&&w2lock(car))return;return _g(car);};usePerk=function(car){if(car&&!car.dead&&w2lock(car))return;return _p(car);};}
/* удар сбивает лёд */
{const _d=damage;damage=function(car,a,x,y,k){if(car&&car.frozenT>0&&a>.03){car.frozenT-=.45;if(car.frozenT<=0)w2thaw(car);}return _d(car,a,x,y,k);};}
const FWC=['#ff4b5a','#ffd23f','#4fb4ff'];
window.FH_boom=(x,y)=>w2boom(x,y,-1,130,.8);
function w2boom(x,y,o,R,P,hk){R=R||130;P=P||1;hk=hk||.3;burst(x,y,26,'#ffb347',480,8,0.55);burst(x,y,12,'#fff3b0',300,6,0.4);G.shake=Math.max(G.shake,13);SFX.boom();
 for(const c of G.cars){if(c.dead)continue;let near=null,nd=1e9;for(const q of w2circles(c)){const d=Math.hypot(q.x-x,q.y-y)-q.c.r;if(d<nd){nd=d;near=q;}}if(nd>R)continue;const k=(1-nd/R)*P;const dx=c.x-x,dy=c.y-y,d=Math.hypot(dx,dy)||1;
  c.vx+=dx/d*1200*k*c.invM;c.vy+=dy/d*1200*k*c.invM-450*k;c.w+=rnd(-3,3)*k;damage(c,0.12*k,near.x,near.y,'dent');if(near.c.t==='head'){if(nd<R*hk)hit(c);else if(nd<R*.45)W2head(c,2);}}}
/* бот */
window.W2bot=function(car,foe,g,dist,facing){if(!W2DEF[g])return false;
 return (g==='shotgun'&&facing&&dist<420)||(g==='tesla'&&dist<420)||(g==='cryo'&&facing&&dist<800)||(g==='harpoon'&&facing&&dist>250&&dist<900)||(g==='oil'&&!facing&&dist<500)||(g==='sticky'&&facing&&dist<650)||(g==='shieldgen'&&dist<300)||(g==='flail'&&dist<260)||(g==='bubble'&&facing&&dist<560)||(g==='boomer'&&facing&&dist<520)||(g==='hole'&&facing&&dist>150&&dist<560)||(g==='glove'&&facing&&dist<230)||(g==='caneh'&&facing&&dist<240)||(g==='icer'&&facing&&dist<850)||(g==='salute'&&dist<900)||(g==='rail'&&facing&&dist<1100);};
/* отрисовка на машине (локальные координаты машины) */
window.W2car=function(c,car,t){const FW=window.FHW&&car.d.sprite,g=car.gadget,o=FW?null:W2DEF[g];
 if(o&&car.wp){const p=w2mount(car,o.mount);
  if(g==='glove'||g==='caneh'){const ext=(car.glExt||0)*70;if(ext>2){c.save();c.strokeStyle='#3a3f4d';c.lineWidth=8;c.beginPath();c.moveTo(p[0]+20,p[1]-14);for(let i=1;i<=8;i++)c.lineTo(p[0]+20+ext*i/8,p[1]-14+(i%2?-7:7));c.stroke();c.strokeStyle='#cfd5df';c.lineWidth=3;c.stroke();c.restore();}
   if(!wimg(c,g,p[0]+4+ext,p[1]+8,o.w,0.3,1)){circ(c,p[0]+38+ext,p[1]-10,16,'#e83a3a',3);}}
  else if(g==='flail'){wimg(c,'flailb',p[0]+8,p[1]+8,26,0.5,1);}
  else if(!wimg(c,g,p[0]+(o.mount==='rear'?14:o.mount==='deck'?-6:4),p[1]+8,o.w,o.mount==='rear'?0.6:o.mount==='deck'?0.66:0.42,1)){rrect(c,p[0]-10,p[1]-22,o.w,18,5,'#4a4f5c',3);}
  if(g==='rail'&&car.railC>0){c.save();c.globalCompositeOperation='lighter';circ(c,p[0]+o.w*0.6,p[1]-14,8+Math.random()*6,'rgba(120,210,255,.8)',0);c.restore();}
  if(g==='tesla'&&Math.random()<0.25){c.strokeStyle='#bfe9ff';c.lineWidth=2;c.beginPath();c.moveTo(p[0],p[1]-36);c.lineTo(p[0]+rnd(-14,14),p[1]-50);c.stroke();}
  if(g==='jet'&&car.jetT>0){for(let i=0;i<3;i++)circ(c,p[0]+14+rnd(-4,4),p[1]+24+i*10,9-i*2,i?'#ffd23f':'#ffffff',0);}}
 if(!FW&&car.mirror&&car.wp&&car.wp.mir&&G&&!G.demo&&G.cars&&G.cars.includes(car)){const [x,y]=car.wp.mir;const n=car.mirrorN||3;c.save();c.translate(x,y);rrect(c,-4,-30,10,30,3,'#5a6070',2.5);
  c.beginPath();c.moveTo(-12,-58);c.lineTo(12,-62);c.lineTo(14,-28);c.lineTo(-10,-26);c.closePath();const gr=c.createLinearGradient(-12,-60,14,-28);gr.addColorStop(0,'#eaffff');gr.addColorStop(0.5,'#8fd8ff');gr.addColorStop(1,'#3a7fc0');c.fillStyle=gr;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
  c.strokeStyle='rgba(30,40,60,.8)';c.lineWidth=1.5;if(n<=2){c.beginPath();c.moveTo(-6,-56);c.lineTo(2,-44);c.lineTo(-2,-34);c.stroke();}if(n<=1){c.beginPath();c.moveTo(10,-58);c.lineTo(4,-46);c.lineTo(11,-32);c.stroke();}c.restore();}
 if(car.plates){c.save();c.globalAlpha=0.95;const b=car.d.body;const ys=b.map(q=>q[1]),cy=(Math.min(...ys)+Math.max(...ys))/2;const xs=b.map(q=>q[0]);const x0=Math.min(...xs),x1=Math.max(...xs);
  for(let i=0;i<3;i++){const x=x0+(x1-x0)*(0.2+i*0.3);rrect(c,x-16,cy-8,32,20,4,'#6b7180',2.5);c.fillStyle='#aeb4c4';c.fillRect(x-12,cy-5,24,4);circ(c,x-11,cy+8,1.8,'#2c2f3c',0);circ(c,x+11,cy+8,1.8,'#2c2f3c',0);}c.restore();}
 if(car.empT>0&&Math.random()<0.5){c.strokeStyle='#9fe2ff';c.lineWidth=2;const x=rnd(-50,50);c.beginPath();c.moveTo(x,-40);c.lineTo(x+rnd(-10,10),-20);c.lineTo(x+rnd(-10,10),0);c.stroke();}
};
/* луч рельсотрона у гостя: предсказание пересчитывается с каждым снимком, и луч то пропадал, то появлялся. Показался — рисуем его ровно 0,3 с */
const BMS={};function beamSeen(e){const n=performance.now(),b=BMS[e.o];if(!b||n-b.at>900||n<b.at)BMS[e.o]={at:n-(0.3-e.t)*1000,e};}
function beamDraw(c,e,k){c.save();c.globalAlpha=Math.min(1,k);c.strokeStyle='#8fd8ff';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(e.x0,e.y0);c.lineTo(e.x1,e.y1);c.stroke();c.strokeStyle='#ffffff';c.lineWidth=5;c.stroke();c.restore();}
/* мировые эффекты */
window.W2world=function(c,t){if(!G||!G.w2)return;const GST=G.net&&G.net.role==='guest';
 for(const car of G.cars)if(car.gadget==='flail'&&car.fl&&!car.dead){const F=car.fl,[ax,ay]=w2pt(car,'flail',126,50,6,4);c.strokeStyle='#3a3f4d';c.lineWidth=6;c.setLineDash([7,4]);c.beginPath();c.moveTo(ax,ay);c.lineTo(F.x,F.y);c.stroke();c.setLineDash([]);
  if(window.SHOTS&&SHOTS.flail(c,F))continue;
  if(IMG.w_flail){c.save();c.translate(F.x,F.y);c.rotate(Math.atan2(F.vy,F.vx));c.drawImage(IMG.w_flail,-22,-22,44,44);c.restore();}else{circ(c,F.x,F.y,15,'#4a4f5c',3);for(let i=0;i<8;i++){const a=i*0.785;line(c,[[F.x+Math.cos(a)*14,F.y+Math.sin(a)*14],[F.x+Math.cos(a)*22,F.y+Math.sin(a)*22]],'#cfd5df',4);}}}
 if(GST){for(const e of G.w2)if(e.k==='beam')beamSeen(e);for(const k in BMS){const b=BMS[k],a=(performance.now()-b.at)/300;if(a<1)beamDraw(c,b.e,1-a);}}
 for(const e of G.w2){
  if(e.wt>0||window.SHOTS&&SHOTS.w2(c,e,t))continue;
  if(e.k==='icl'||e.k==='fw'){const im=IMG[e.k==='icl'?'pj_ice':'pj_fw'+(e.n%3)];if(im){const w=e.k==='icl'?46:44,h=w*im.height/im.width;c.save();c.translate(e.x,e.y);c.rotate(Math.atan2(e.vy,e.vx));if(e.k==='fw')circ(c,-w/2-3,0,5+Math.random()*3,'#ffe28a',0);c.drawImage(im,-w/2,-h/2,w,h);c.restore();}else circ(c,e.x,e.y,9,'#e6f4ff',3);}
  else if(e.k==='pel'){c.fillStyle='#fff2a8';c.fillRect(e.x-3,e.y-3,6,6);}
  else if(e.k==='ice'){circ(c,e.x,e.y,10,'#bff3ff',3);circ(c,e.x-3,e.y-3,3,'#ffffff',0);}
  else if(e.k==='hook'){const own=G.cars[e.o];const m=w2muzzle(own,'harpoon');c.strokeStyle='#2c2f3c';c.lineWidth=4;c.beginPath();c.moveTo(m[0],m[1]);c.lineTo(e.x,e.y);c.stroke();c.strokeStyle='#c9a46a';c.lineWidth=2;c.stroke();poly(c,[[e.x+12,e.y],[e.x-6,e.y-8],[e.x-2,e.y],[e.x-6,e.y+8]],'#cfd5df',2.5);}
  else if(e.k==='stk'){const bl=Math.floor(t*(e.fuse<0.8?14:6))%2;circ(c,e.x,e.y,12,bl?'#a6ff4d':'#4fc21a',3);circ(c,e.x-4,e.y-4,3,'rgba(255,255,255,.6)',0);}
  else if(e.k==='oil'){c.save();c.globalAlpha=Math.min(1,e.life);c.fillStyle='#1a1610';c.beginPath();c.ellipse(e.x,e.y+2,e.w/2,9,0,0,7);c.fill();c.fillStyle='rgba(120,90,200,.35)';c.beginPath();c.ellipse(e.x-20,e.y,e.w/5,3,0,0,7);c.fill();c.restore();}
  else if(e.k==='arc'){const own=G.cars[e.o],foe=G.cars[1-e.o];const m=w2muzzle(own,'tesla');const [x1,y1]=e.miss||[foe.x,foe.y];c.save();c.strokeStyle='#e6f7ff';c.lineWidth=4;c.shadowColor='#59d7ff';c.shadowBlur=14;c.beginPath();c.moveTo(m[0],m[1]);for(let i=1;i<=8;i++){const k=i/8;c.lineTo(m[0]+(x1-m[0])*k+(i<8?rnd(-18,18):0),m[1]+(y1-m[1])*k+(i<8?rnd(-18,18):0));}c.stroke();c.restore();}
  else if(e.k==='beam'){if(!GST)beamDraw(c,e,e.t/0.3);}
  else if(e.k==='ring'){c.beginPath();c.arc(e.x,e.y,e.r,0,7);c.lineWidth=6;c.strokeStyle='rgba(150,220,255,'+(e.life/0.5)+')';c.stroke();}
  else if(e.k==='anvil'||e.k==='strike'){if(e.warn>0){if(e.k==='strike'&&Math.floor(t*10)%2){const gy=e.k==='strike'?(e.gy||800):(G.cars[e.tg]?G.cars[e.tg].y:800);c.save();c.strokeStyle='#ff3b30';c.lineWidth=5;c.beginPath();c.arc(e.x,gy,34,0,7);c.stroke();c.beginPath();c.moveTo(e.x-48,gy);c.lineTo(e.x+48,gy);c.moveTo(e.x,gy-48);c.lineTo(e.x,gy+48);c.stroke();c.restore();}}
   else if(e.k==='anvil')fallDraw(c,e,t);
   else if(FALLIMG.missile.complete&&FALLIMG.missile.naturalWidth)fallDraw(c,Object.assign(e,{spr:'missile'}),t);
   else{c.save();c.translate(e.x,e.y);c.rotate(Math.PI/2);rrect(c,-22,-7,44,14,6,'#e8e8f0',3);poly(c,[[22,-7],[34,0],[22,7]],'#ff3b30',3);for(let i=0;i<3;i++)circ(c,-26-i*9,rnd(-3,3),6-i,i?'#ffd23f':'#ffffff',0);c.restore();}}
 }};
/* спрайты падающих предметов (ChatGPT) */
const FALLIMG={};['anvil','bomb','boulder','crate','icicle','kettle','meteor','missile'].forEach(k=>{const i=new Image();i.src='assets/fall/'+k+'.png';FALLIMG[k]=i;});
const FALLW={anvil:96,kettle:78,boulder:84,bomb:74,icicle:56,meteor:78,missile:40,crate:80};
function fallPick(){const a=G.A||{},sh=a.shape||'';if(/moon|lava|volcano/.test(sh))return 'meteor';if(/ice|valley/.test(sh))return Math.random()<0.7?'icicle':'boulder';if(/jungle|canyon|mesa/.test(sh)&&Math.random()<0.5)return 'boulder';return pickR(['anvil','anvil','kettle','bomb','boulder']);}
function fallDraw(c,e,t){const k=e.spr||'anvil',im=FALLIMG[k];const w=FALLW[k]||80;
 const gy=groundY(e.x,e.y-40);if(gy!=null){const d=Math.max(0,gy-e.y),sc=Math.max(0.25,1-d/900);c.save();c.globalAlpha=0.45*sc;c.fillStyle='#000';c.beginPath();c.ellipse(e.x,gy-2,w*0.55*sc,8*sc,0,0,7);c.fill();c.restore();}
 c.save();c.translate(e.x,e.y);
 if(k==='meteor'||k==='missile'){for(let i=0;i<5;i++){const yy=-w*0.9-i*18-Math.random()*8;c.globalAlpha=0.55-i*0.1;circ(c,(Math.random()-0.5)*10,yy,(k==='meteor'?16:9)-i*2,i<2?'#fff3a0':'#ff8a2b',0);}c.globalAlpha=1;}
 if(k==='icicle'&&Math.floor(t*12)%3===0){c.globalAlpha=.8;circ(c,(Math.random()-0.5)*w*0.6,-w*0.6-Math.random()*20,3,'#e6fbff',0);c.globalAlpha=1;}
 const rot=(k==='boulder'||k==='bomb'||k==='kettle')?(e.age||0)*(k==='boulder'?5:3)*(e.dir||1):(k==='anvil'?Math.sin((e.age||0)*9)*0.12:0);c.rotate(rot);
 if(im&&im.complete&&im.naturalWidth){const h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,-w/2,-h/2,w,h);}
 else{poly(c,[[-40,-10],[40,-10],[48,-24],[-30,-24]],'#4a4f5c',4);rrect(c,-18,-10,36,22,3,'#3a3f4d',4);rrect(c,-34,12,68,12,3,'#2c2f3c',4);}
 c.restore();}
/* бонусы с неба: ремонт, сюрприз-ловушка, ракетный удар */
Object.assign(WEAPONS,{repair:{name:'РЕМОНТ!',icon:'🔧',time:0},trap:{name:'СЮРПРИЗ…',icon:'🎁',time:0},strike:{name:'РАКЕТНЫЙ УДАР!',icon:'🎯',time:0}});
['repair','trap','strike'].forEach(k=>{if(!WKEYS.includes(k))WKEYS.push(k);});
{const _gw=giveWeapon;giveWeapon=function(car,type){const foe=w2foe(car);
 if(type==='repair'){car.dmg=Math.max(0,car.dmg-0.6);car.dents=car.dents.slice(-2);car.cuts=car.cuts.slice(-3);car.burn=0;car.dVer=(car.dVer||0)+1;burst(car.x,car.y-40,24,'#7ee35a',300,6,0.6);G.texts.push({x:car.x,y:car.y-110,s:'РЕМОНТ!',col:'#7ee35a',life:1.3});SFX.charge();return;}
 if(type==='trap'){w2E().push({k:'anvil',spr:fallPick(),dir:Math.random()<0.5?-1:1,age:0,x:car.x,tg:car.idx,warn:1.5,o:1-car.idx});G.texts.push({x:car.x,y:car.y-110,s:'ОЙ! БЕГИ!',col:'#ff6a5a',life:1.4});SFX.click2();return;}
 if(type==='strike'){for(let i=0;i<3;i++)w2E().push({k:'strike',x:foe.x+(i-1)*60,tg:foe.idx,warn:1.4+i*0.45,o:car.idx});G.texts.push({x:foe.x,y:foe.y-110,s:'РАКЕТЫ НАВОДЯТСЯ!',col:'#ff6a5a',life:1.6});SFX.beepX&&SFX.beepX();return;}
 return _gw(car,type);};}
