/* ===== FALL HEAD — НОВЫЙ ГОД + окна «Пауза» и «Итоги» =====
 Навсегда: 4 зимние карты, 11 водителей (Снеговик, Дед Мороз, Снегурочка, Олень…), 9 шапок и шлемов, 5 наклеек, новые окна паузы и итогов.
 По дате (15 декабря — 14 января): украшенное меню и «Новогодний набор». Проверка: ?ny=1 / ?ny=0 */
(function(){
const N='assets/ny/',U='assets/ui2/';
const q=/[?&]ny=([01])/.exec(location.search),now=new Date(),mo=now.getMonth(),da=now.getDate();
const NY=q?q[1]==='1':((mo===11&&da>=15)||(mo===0&&da<=14));
window.FH_NY=NY;if(NY)document.documentElement.classList.add('ny');
const END=(()=>{const d=new Date();const y=d.getMonth()===0&&d.getDate()<=14?d.getFullYear():d.getFullYear()+1;return new Date(y,0,14,23,59,59).getTime();})();
const left=()=>{const s=Math.max(0,END-Date.now())/1000|0,d=s/86400|0,h=(s%86400)/3600|0,m=(s%3600)/60|0;return d>0?d+'д '+h+'ч':h+'ч '+String(m).padStart(2,'0')+'м';};
const pic=n=>{const im=new Image();im.src=n;return im;};
const lazy={};const L=n=>lazy[n]||(lazy[n]=pic(N+n+'.png'));

/* ---------- новые предметы ---------- */
// водители: [имя, цена, посадка шапки (см. HFIT в index.html), есть ли «голая» голова без своей шапки/рогов]
const ND={
 /* звери (27.12) */
 h_caesar:['Цезарь',[1500,'c'],{t:[30,46,118,37],l:[22,50],r:[121,40],keep:98,front:[[[24,8],[29,3],[40,12],[62,29],[50,44],[31,54],[23,42]],[[90,29],[113,7],[121,12],[119,42],[108,41]]]}],
 h_belyash:['Беляш',[1300,'c'],{t:[48,44,112,34],l:[44,48],r:[116,37],keep:96,front:[[[1,17],[17,13],[47,33],[47,50],[22,53],[5,38]],[[112,30],[132,13],[142,17],[131,45],[114,47]],[[42,10],[49,6],[62,14],[70,26],[60,31],[52,30]],[[90,8],[97,6],[104,18],[104,26],[95,20]]]}],
 h_burka:['Красотуля',[1700,'c'],{t:[50,38,110,32],l:[42,46],r:[112,39],keep:94,front:[[[2,38],[14,31],[40,36],[43,50],[32,56],[30,74],[13,72],[14,52]],[[110,40],[134,30],[142,36],[130,54],[112,54]],[[34,10],[40,4],[45,20],[59,26],[56,37],[40,34]],[[98,24],[108,16],[105,6],[112,6],[116,20],[110,34],[102,34]]]}],
 h_angus:['Ангусёнок',[1900,'c'],{t:[54,38,108,33],l:[46,48],r:[114,39],keep:92,front:[[[2,32],[12,23],[36,26],[48,38],[48,52],[26,54],[10,44]],[[110,34],[126,22],[140,27],[132,46],[114,52]]]}],
 h_milord:['Милорд',[70,'g'],{t:[34,48,112,40],l:[28,54],r:[115,45],keep:90,front:[[[36,8],[40,4],[62,24],[52,38],[40,48],[34,34]],[[90,25],[110,8],[118,10],[117,40],[106,38]]]}],
 h_snow:['Снеговик',[80,'g'],{td:{hm_santa:[0,-4],hm_top:[0,-3]},t:[15,40,110,30],l:[11,48],r:[114,30],keep:84}],
 h_moroz:['Дед Мороз',[120,'g'],{t:[15,50,122,39],l:[14,58],r:[125,44],bare:1,keep:110,d:{hm_santa:[0,-4]}}],
 h_snegur:['Снегурочка',[100,'g'],{t:[30,52,105,44],l:[28,58],r:[112,48],bare:1,up:1.18,keep:92}],
 h_deer:['Олень',[70,'g'],{t:[42,50,103,43],l:[34,58],r:[106,50],bare:1,hup:1.22,keep:94,back:[[[0,0],[72,0],[72,50],[62,52],[56,44],[48,40.5],[0,40.5]],[[84,0],[144,0],[144,42],[106,46],[98,50],[90,50]]],front:[[[20,20],[46,24],[61,40],[62,50],[54,60],[40,64],[20,60]],[[84,44],[88,37],[96,29],[104,26],[113,29],[113,50],[109,57],[104,55],[98,49.5],[91,47]]],tail:[[[0,0],[62,0],[62,40],[58,58],[34,64],[0,64]]],hcut:[[[90,0],[90,44],[106,50],[144,50],[144,0]]]}],
 h_nut:['Щелкунчик',[90,'g'],{t:[27,40,113,37],l:[24,62],r:[118,58],bare:1,up:1.12,keep:98}],
 h_yeti:['Йети',[80,'g'],{t:[33,42,113,31],l:[20,46],r:[122,34],keep:100,front:[[[25,12],[41,12],[43,22],[46,28],[51,29],[54,34],[52,41],[47,46],[40,47],[34,44],[29,40],[24,30]],[[103,8],[119,8],[120,33],[115,32],[109,27],[104,23],[102,17]]],hcut:[[[0,0],[56,0],[56,38],[48,47],[0,47]],[[98,0],[98,34],[122,34],[122,0]]]}],
 h_owl:['Полярная сова',[1900,'c'],{td:{hm_santa:[0,-4],hm_top:[0,-3]},t:[21,36,120,26],l:[10,44],r:[114,28],keep:92}],
 h_bear:['Белый медведь',[2200,'c'],{t:[24,42,112,30],l:[14,48],r:[110,34],keep:86,front:[[[22,20],[26,11],[33,5],[44,4],[52,8],[57,14],[58,24],[56,33],[50,39],[42,41],[33,39],[27,33],[23,30]],[[90,14],[96,7],[108,6],[117,15],[117,28],[112,34],[107,33],[102,26],[95,20],[90,18]]],hcut:[[[90,0],[90,30],[108,36],[116,40],[130,30],[130,0]]]}],
 h_peng:['Пингвин',[1600,'c'],{t:[20,41,106,32],l:[13,52],r:[116,38],keep:88,d:{hm_santa:[0,-3]}}],
 h_elf:['Эльф',[1300,'c'],{keep:106,t:[33,56,122,50],l:[32,62],r:[126,52],bare:1}],
 h_cookie:['Пряник',[1000,'c'],{td:{hm_santa:[0,-4],hm_top:[0,-3]},t:[20,46,120,39],l:[15,52],r:[123,38],keep:108}]};
for(const k in ND){const [name,price,fit]=ND[k];DRIVERS[k]={name,price};HEAD_IMGS.push(k);HFIT[k]=fit;const im=new Image();im.onload=()=>{IMG['head_'+k]=im;if(SAVE.look[0].d===k)try{drawAvatar();}catch(e){}};im.src='assets/drivers/'+k+'.png';if(fit.bare){const b=new Image();b.onload=()=>{IMG['bare_'+k]=b;};b.src='assets/drivers/'+k+'_b.png';}}
const NS={s_flake:['Снежинка',[40,'g']],s_deer:['Красный нос',[50,'g']],s_ny:['«С Новым годом!»',[800,'c']],s_tree:['Ёлка',[600,'c']],s_cane:['Леденцы',[500,'c']]};
for(const k in NS){SKINS[k]={name:NS[k][0],price:NS[k][1],img:1};const im=new Image();im.onload=()=>{IMG['stk_'+k]=im;};im.src='assets/stk/'+k+'.png';}
const NA={hm_santa:['Шапка Мороза',[60,'g'],{l:[62,112],r:[188,94],rim:[[400,82],[188,98],[160,92],[130,95],[95,102],[62,116],[-300,150]]}],
 hm_ice:['Ледяная корона',[90,'g'],{l:[19.7,136.2],r:[169.9,122.7],rim:[[332.0,102.4],[173.3,120.4],[154.7,117.0],[129.4,112.5],[106.9,114.2],[84.4,118.7],[61.9,127.2],[42.2,137.3],[22.5,137.3],[-230.7,181.2]]}],
 hm_ball:['Шлем-шар',[70,'g']],
 hm_top:['Цилиндр',[50,'g'],{l:[34, 107],r:[132, 89],rim:[[600,49],[155,89],[132,87],[83,95],[36,105],[5,113],[-400,173]]}],
 hm_gift:['Шлем-подарок',[1500,'c'],{l:[12.2,136.0],r:[162.1,125.5],rim:[[343.4,101.1],[162.1,121.4],[140.0,120.8],[122.6,122.0],[105.2,124.3],[81.9,133.6],[58.7,146.4],[29.6,145.2],[9.3,139.4],[-237.6,188.2]],z:1.1}],
 hm_deer:['Оленья шапка',[1300,'c'],{l:[16.0,141.9],r:[176.3,122.5],rim:[[372.0,95.0],[175.1,117.9],[131.6,115.6],[94.4,119.0],[57.2,125.9],[19.5,138.5],[-257.5,180.8]],flap:1}],
 hm_ush:['Ушанка',[1200,'c'],{l:[17, 81],r:[131, 67],rim:[[600,29],[134,69],[104,68],[74,72],[42,79],[14,87],[-400,147]],flap:1}],
 hm_elf:['Колпак эльфа',[900,'c'],{l:[69.8,125.5],r:[205.5,104.4],rim:[[375.8,77.5],[206.2,96.7],[177.3,95.4],[145.3,98.6],[113.3,112.7],[87.7,130.0],[69.8,130.0],[-264.4,205.5]]}],
 hm_knit:['Шапка с помпоном',[700,'c'],{l:[15, 100],r:[130, 85],rim:[[600,44],[133,84],[103,83],[73,87],[41,94],[13,102],[-400,162]]}]};
for(const k in NA){ACCS[k]={name:NA[k][0],price:NA[k][1],img:1};if(NA[k][2])ACCS[k].seat=NA[k][2];loadAcc(k);}

if(NY)[[DRIVERS,ND],[ACCS,NA],[SKINS,NS]].forEach(([o,n])=>{const e=Object.entries(o),f=e.filter(([k])=>n[k]);e.forEach(([k])=>delete o[k]);e.filter(([k])=>!n[k]).forEach(([k,x],i)=>{o[k]=x;if(i===0)f.forEach(([q,y])=>{o[q]=y;});});}); // в праздники новинки — первыми в магазине
/* ---------- карты ---------- */
const BGK=k=>'../ny/'+k;
Object.assign(ARENAS,{
 ny_square:{name:'Новогодняя площадь',desc:'Главная ёлка города: помост, крыши ларьков, с неба падают огромные шары',shape:'nysq',w:2000,g:1500,deco:'img',bg:BGK('square'),sky:['#05071f','#161c62'],ground:'#8fb0e0',ground2:'#7a9ad0',top:'#ffffff',snow:true,ny:'ball',spawn:[480,1520],plats:[[330,560,540],[1440,1670,540],[880,1120,430]]},
 ny_workshop:{name:'Мастерская подарков',desc:'Цех Деда Мороза: батуты, ступени из ящиков и летящие подарки',shape:'nywork',w:2200,g:1480,deco:'img',bg:BGK('workshop'),sky:['#120a10','#381e22'],ground:'#7a4030',ground2:'#5e2e24',top:'#ff5a4a',ny:'gift',spawn:[520,1680],pads:[[1100,110]],plats:[[620,820,500],[1380,1580,500],[980,1220,310]]},
 ny_village:{name:'Зимняя деревня',desc:'Сугробы и каток посередине, с гор катятся снежные комья',shape:'nyvil',w:2400,g:1450,deco:'img',bg:BGK('village'),sky:['#030618','#143078'],ground:'#7ea4d8',ground2:'#6a90c6',top:'#f4fbff',snow:true,balls:'snow',surf:x=>(x>960&&x<1440)?0.35:1,spawn:[560,1840],plats:[[470,650,520],[1750,1930,520],[1100,1300,400]]},
 ny_castle:{name:'Снежный замок',desc:'Крепостные зубцы под луной и падающие сосульки',shape:'nycas',w:2200,g:1460,deco:'img',bg:BGK('castle'),sky:['#050822','#182660'],ground:'#6a7eb8',ground2:'#5668a2',top:'#e6f0ff',snow:true,ny:'ice',spawn:[520,1680],plats:[[660,840,500],[1360,1540,500],[1000,1200,380]]}});
const MK=['ny_square','ny_workshop','ny_village','ny_castle'];
if(NY)ARENA_KEYS.unshift(...MK);else ARENA_KEYS.push(...MK);
if(SAVE.sel&&MK.includes(SAVE.sel.arena))SEL.arena=SAVE.sel.arena; // выбранная новогодняя карта запоминается
MK.forEach(k=>{const b=ARENAS[k].bg;BG_JPG.add(b);BG_JPG.add(b+'_sky');BGS[b+'_top']=null;BGF[b+'_top']=1;CEIL_OF[k]=k==='ny_workshop'?'factory':'ice';});
// фоны новых карт грузятся только когда нужны (не при запуске игры)
{const _bi=bgImg;let boot=true;bgImg=function(k){if(boot&&BGS[k]===undefined&&String(k).startsWith('../ny/'))return null;return _bi(k);};setTimeout(()=>setTimeout(()=>{boot=false;if(G&&G.A&&G.A.bg)bgImg(G.A.bg);},0),0);}
const S=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const _mp=midProfile;midProfile=function(shape,A){const GY=820,p=[],W0=(A&&A.w)||1600;
 if(shape==='nysq'){for(let x=330;x<W0-320;x+=15)p.push([x,GY-85*(S(x,760,850)-S(x,1150,1240))-32*bump(x,600,120)-32*bump(x,1400,120)]);return p;}
 if(shape==='nywork'){[[320,0],[600,0],[650,-55],[830,-55],[880,0],[1010,0],[1040,14],[1160,14],[1190,0],[1320,0],[1370,-55],[1550,-55],[1600,0],[W0-320,0]].forEach(([x,y])=>p.push([x,GY+y]));return p;}
 if(shape==='nyvil'){for(let x=330;x<W0-320;x+=18)p.push([x,GY-95*bump(x,720,230)-95*bump(x,W0-720,230)-30*Math.min(1,1.5*bump(x,480,110))*0.6+26*(S(x,930,1010)-S(x,1390,1470))]);return p;}
 if(shape==='nycas'){[[320,0],[560,0],[610,-50],[760,-50],[800,-95],[930,-95],[980,-40],[1220,-40],[1270,-95],[1400,-95],[1440,-50],[1590,-50],[1640,0],[W0-320,0]].forEach(([x,y])=>p.push([x,GY+y]));return p;}
 return _mp(shape,A);};
// падающие шары / подарки / сосульки: предупреждение → падение
const FALLK={ball:{r:24,m:1.1,cols:['#ff4b4b','#ffd23f','#4bb8ff','#b05cf0']},gift:{r:23,m:1.2,cols:['#ff5a4a','#2e82f0','#3cab58','#b05cf0']},ice:{r:14,m:1.2,cols:['#dff4ff']}};
const nyHaz={init(h){h.ft=rnd(5,7);},
 step(h,dt){if(G.state!=='play')return;(h.q=h.q||[]);h.ft-=dt;
  if(h.ft<=0){h.ft=rnd(5.5,8.5);const A=G.A,w=A.w,n=A.ny==='gift'?2:1;for(let i=0;i<n;i++){const near=Math.random()<0.55?pickR(G.cars).x+rnd(-160,160):rnd(200,w-200);const x=clamp(near,170,w-170),gy=groundY(x,60);h.q.push({x,t:1.3});warnAt(x,190,1.3,'down');G.warn[G.warn.length-1].gy=gy;}}
  for(let i=h.q.length-1;i>=0;i--){const o=h.q[i];o.t-=dt;if(o.t<=0){h.q.splice(i,1);const K=FALLK[G.A.ny]||FALLK.ice,c=Math.floor(Math.random()*K.cols.length);G.dyn.push({x:o.x,y:-60,vx:0,vy:80,r:K.r,kill:true,m:K.m,life:5,col:K.cols[c],ny:G.A.ny,nc:c,vr:G.A.ny==='ice'?0:rnd(-3,3)});}}}};
['nysq','nywork','nycas'].forEach(s=>HAZ[s]=nyHaz);
HAZ.nyvil={ground(c,t){const y=846;c.save();c.beginPath();c.rect(1000,838,400,14);c.clip();c.fillStyle='#a4e4ff';c.fillRect(1000,838,400,14);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<9;i++)c.fillRect(1000+((i*61+t*14)%400),y-6+(i%3)*4,26,2);c.restore();}};
const _dh=drawHazards;drawHazards=function(c,t){_dh(c,t);if(!G.dyn)return;for(const o of G.dyn){if(!o.ny)continue;c.save();c.translate(o.x,o.y);c.rotate(o.rot||0);
  if(o.ny==='gift'){const im=L('gift'+(o.nc%4));if(im.width){const w=62,h=w*im.height/im.width;c.imageSmoothingEnabled=false;c.drawImage(im,-w/2,-h/2-4,w,h);}}
  else if(o.ny==='ball'){circ(c,0,0,o.r,lgrad(c,-o.r,o.r,[[0,'#ffffff'],[0.25,o.col],[1,shade(o.col,-0.5)]]),4);c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-13,-14,8,8);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-o.r+3,-2,o.r*2-6,5);rrect(c,-7,-o.r-9,14,10,3,'#ffd23f',3);}
  else poly(c,[[-15,-22],[15,-22],[0,34]],lgrad(c,-22,34,[[0,'#ffffff'],[1,'#7fc4f8']]),3.5);
  c.restore();}};
// живые огни фонов
{const bz=(a,c,s,n,out)=>{const C=['#ff4b4b','#ffe45a','#4bd0ff','#6aff7a','#ff7ae0'];for(let i=1;i<n;i+=2){const t=i/n,mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2+s*2;out.push([(1-t)**2*a[0]+2*t*(1-t)*mx+t*t*c[0],(1-t)**2*a[1]+2*t*(1-t)*my+t*t*c[1]+7,13,C[i%5]]);}return out;};
 const mk=(k,L)=>{BG_ANIM[BGK(k)]={w:1152,h:768,L};};
 const pts=(P,s)=>P.map(([x,y],i)=>[x,y,s,['#ff4b4b','#ffe45a','#4bd0ff','#6aff7a','#ff7ae0'][i%5]]);
 mk('square',[[576,192,60,'#ffe890'],[337,454,44,'#ffb040'],[818,454,44,'#ffb040'],[55,532,34,'#ffb040'],[1094,532,34,'#ffb040'],...pts([[547,322],[592,391],[515,401],[648,358],[470,482],[560,503],[670,560],[700,497],[640,488],[520,565]],16)]);
 mk('workshop',[[73,246,60,'#ffb040'],[396,268,44,'#ffb040'],[620,264,44,'#ffb040'],[868,268,44,'#ffb040'],[1080,246,60,'#ffb040'],[260,548,70,'#ff7a20'],...pts([[150,195],[230,200],[330,196],[430,165],[500,140],[700,165],[790,200],[900,198],[990,175]],14)]);
 mk('village',[[270,540,44,'#ffb040'],[674,540,44,'#ffb040'],[1096,540,44,'#ffb040'],[832,540,26,'#ffb040'],[150,420,30,'#ffe890'],[362,590,30,'#ffe890'],[0,0,0,'#fff']]);
 mk('castle',[[78,430,30,'#bfe8ff'],[1112,410,30,'#bfe8ff'],[360,650,22,'#dff4ff'],[800,650,22,'#dff4ff']]);}
// луна над деревней — одна (фон повторяется зеркально)
{const _bg=drawImgBg;drawImgBg=function(c){_bg.apply(this,arguments);if(G.A.bg!==BGK('village'))return;const im=L('moon');if(!im.width)return;const u=1150/768,x=cam.x*0.55-862.5+911*u,y=-280+(94.5+75)*u,w=im.width*u;const g=c.createRadialGradient(x,y,w*0.3,x,y,w*1.5);g.addColorStop(0,'rgba(200,215,255,.35)');g.addColorStop(1,'rgba(200,215,255,0)');c.fillStyle=g;c.fillRect(x-w*1.5,y-w*1.5,w*3,w*3);c.drawImage(im,x-w/2,y-w/2,w,w);};}
// карточка карты: метка «НОВОЕ»
{let seen=!NY;const need=()=>MK.filter(k=>!ARENAS[k].cap&&(!bgImg(ARENAS[k].bg)|!bgImg(ARENAS[k].bg+'_sky')));
 const _rm=refreshMaps;refreshMaps=function(){const wait=need();_rm.apply(this,arguments);const ks=mapKeys();if(!seen){seen=true;mapIdx=0;mapSlide(0);} // первый раз за праздники — сразу показываем новые карты
  if(wait.length){let n=0;const iv=setInterval(()=>{if(++n>60||$('maps').classList.contains('hide')){clearInterval(iv);return;}if(need().length)return;clearInterval(iv);wait.forEach(k=>delete THUMBS[k]);document.querySelectorAll('#mgrid .mcard').forEach((el,i)=>{if(!wait.includes(ks[i])&&ks[i]!=='random')return;const c=el.querySelector('canvas').getContext('2d');if(ks[i]==='random'){ARENA_KEYS.slice(0,4).forEach((kk,j)=>c.drawImage(renderThumb(kk),(j%2)*160,(j>>1)*90,160,90));c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,0,320,180);c.font='900 70px FHInter,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd23f';c.fillText('?',160,92);}else c.drawImage(renderThumb(ks[i]),0,0);});},150);}
  document.querySelectorAll('#mgrid .mcard').forEach((el,i)=>{if(MK.includes(ks[i])){const s=document.createElement('span');s.className='nynew';s.textContent='НОВОЕ';el.querySelector('.mthumb').appendChild(s);}});};}
// за меню едут новогодние карты (по кругу)
if(NY){let i=Math.floor(Math.random()*4);CAR_ARENA_DEMO=function(){return MK[i++%4];};if(G&&G.demo&&!G.net){try{startMatch(true);}catch(e){}}}

/* ---------- пиксельная надпись, как логотип ---------- */
const PAL={gold:['#fffbe0','#ffe871','#ffc62a','#ff9a12','#d86a06'],red:['#ffe0d0','#ff9a80','#ff4b3a','#d0202c','#8e1020'],ice:['#ffffff','#e0f4ff','#9ad4ff','#4aa0f0','#2866c8'],steel:['#ffffff','#dfe6f4','#b4bed4','#7e8aa8','#566080']};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function pxText(cv,s,pal,H0){H0=H0||24;s=s.toUpperCase();const F='italic 900 '+H0+'px FHInter,system-ui,sans-serif',h=Math.round(H0*1.05)+12,base=Math.round(H0*0.86)+3,gw=H0*2;
 // буквы ставим по одной с равным ВИДИМЫМ просветом (иначе «ПОРА ЖЕНИЕ»)
 const o=document.createElement('canvas');o.width=gw;o.height=h;let x=o.getContext('2d',{willReadFrequently:true});const gl=[...s].map(ch=>{if(ch===' ')return null;x.clearRect(0,0,gw,h);x.font=F;x.textBaseline='alphabetic';x.fillStyle='#000';x.fillText(ch,H0*0.4|0,base);const a=x.getImageData(0,0,gw,h).data,L=[],R=[],m=new Uint8Array(gw*h);
  for(let j=0;j<h;j++){L[j]=1e3;R[j]=-1e3;for(let i=0;i<gw;i++)if(a[(j*gw+i)*4+3]>120){m[j*gw+i]=1;L[j]=Math.min(L[j],i);R[j]=i;}}return{m,L,R};});
 const cap=H0*0.3,want=H0*0.17,pos=[];let X=0,pr=null,sp=0;
 for(const g of gl){if(!g){sp+=Math.round(H0*0.34);pos.push(0);continue;}if(!pr){X=6-Math.min(...g.L);}else{let best=null;for(let d=X-H0;d<X+gw;d++){let sum=0,n=0,mn=1e3;for(let j=0;j<h;j++){if(pr.R[j]<-900&&g.L[j]>900)continue;let rr=pr.R[j],ll=g.L[j];const v=(rr<-900||ll>900)?cap:d+ll-(X+rr)-1;mn=Math.min(mn,v);sum+=Math.min(cap,v);n++;}if(mn>=2&&sum/n>=want){best=d;break;}}X=(best===null?X+H0*0.7|0:best)+sp;}
  pos.push(X);pr=g;sp=0;}
 let w=0;gl.forEach((g,i)=>{if(g)w=Math.max(w,pos[i]+Math.max(...g.R)+9);});const M=new Uint8Array(w*h);gl.forEach((g,k)=>{if(!g)return;for(let j=0;j<h;j++)for(let i=0;i<gw;i++)if(g.m[j*gw+i]){const q=i+pos[k];if(q>=0&&q<w)M[j*w+q]=1;}});
 const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&M[j*w+i]===1;
 let t=h,b=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(on(i,j)){t=Math.min(t,j);b=Math.max(b,j);}
 t=Math.max(t,base-Math.round(H0*0.73));cv.width=w;cv.height=h;const c=cv.getContext('2d'),D=c.createImageData(w,h),P=PAL[pal].map(hex),put=(i,j,r)=>{const k=(j*w+i)*4;D.data[k]=r[0];D.data[k+1]=r[1];D.data[k+2]=r[2];D.data[k+3]=255;};
 const ink=[13,14,24],side=P[4].map(v=>v*0.62|0);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let m=0;
  if(on(i,j))m=1;else{for(let e=1;e<=3&&!m;e++)if(on(i,j-e))m=2;if(!m||m===2){}if(!m){for(let e=-1;e<=4&&!m;e++)for(let d=-1;d<=1&&!m;d++)if(on(i+d,j-e))m=3;}}
  if(m===1){const v=Math.max(0.12,(j-t)/(b-t))*4.6-0.2+(((i+j)&1)?0.22:-0.22),hl=!on(i,j-1)&&!on(i-1,j-1)&&on(i,j+4);put(i,j,hl?[255,255,255]:P[Math.max(0,Math.min(4,Math.round(v)))]);}else if(m===2)put(i,j,side);else if(m===3)put(i,j,ink);}
 c.putImageData(D,0,0);return cv;}
window.FH_pxText=pxText;
const fontOk=(document.fonts&&document.fonts.load)?document.fonts.load('italic 900 24px FHInter','ПОБЕДА').catch(()=>{}):Promise.resolve();
const clean=s=>s.replace(/[^\p{L}\p{N}\s!?:.,«»—\-+]/gu,'').trim();
/* длинное имя не обрезаем троеточием, а уменьшаем, пока не влезет */
function fitName(b,s){b.classList.add('nofit');b.textContent=s;b.style.fontSize='';const w=b.clientWidth,q=b.scrollWidth;if(w>0&&q>w)b.style.setProperty('font-size',Math.max(.6,w/q*.95)*parseFloat(getComputedStyle(b).fontSize)+'px','important');}
function headOn(cv,car,p,dead){cv.width=cv.height=150;const c=cv.getContext('2d');c.clearRect(0,0,150,150);if(!car)return;drawHeadUI(c,75,82,47,PCOL[p],false,car.drv,car.acc);}

/* ---------- ПАУЗА: стальная вывеска на цепях ---------- */
{const pz=$('pause'),rs=$('resume'),tm=$('toMenu1');const el=document.createElement('div');el.className='pzwrap';
 el.innerHTML='<i class="pzch a"></i><i class="pzch b"></i><div class="pzplate"><canvas class="pzt"></canvas><div class="pzsc"><div class="pzh w"><canvas></canvas></div><b class="pn a"></b><span class="pzn"></span><b class="pn b"></b><div class="pzh r"><canvas></canvas></div></div><div class="pzrow"></div><div class="pztg"></div></div>';
 pz.innerHTML='';pz.appendChild(el);const row=el.querySelector('.pzrow');
 tm.className='pxbtn blu2 pzsq';tm.innerHTML='<img src="'+U+'i_home.png"><span>Меню</span>';rs.className='pxbtn grn2 pzgo nofit';rs.innerHTML='<img src="'+U+'i_play.png"><span>Продолжить</span>';
 const re=document.createElement('button');re.className='pxbtn yel2 pzsq';re.id='pzAgain';re.innerHTML='<img src="'+U+'i_again.png"><span>Заново</span>';row.append(tm,rs,re);
 re.onclick=()=>{if(!G||G.net)return;paused=false;hide('pause');SFX.click();if(G.gm==='tour'||G.gm==='survival'){startMatch(false);return;}startMatch(false);};
 const tg=el.querySelector('.pztg');[['sound','i_snd','Звуки'],['music','i_music','Музыка'],['vib','i_vibro','Вибро']].forEach(([k,ic,nm])=>{const b=document.createElement('button');b.className='pxbtn navy pztb nofit';b.dataset.k=k;b.innerHTML='<img src="'+U+ic+'.png"><span>'+nm+'</span><i></i>';b.onclick=()=>{SAVE[k]=SAVE[k]===false;save();sync();SFX.click();};tg.appendChild(b);});
 function sync(){tg.querySelectorAll('button').forEach(b=>b.classList.toggle('no',SAVE[b.dataset.k]===false));}
 let was=true;function fill(){const h=pz.classList.contains('hide');if(h===was)return;was=h;if(h)return;sync();fontOk.then(()=>pxText(el.querySelector('.pzt'),'Пауза','gold',26));pxText(el.querySelector('.pzt'),'Пауза','gold',26);
  if(!G||!G.cars)return;const hs=el.querySelectorAll('.pzh canvas');headOn(hs[0],G.cars[0],0);headOn(hs[1],G.cars[1],1);fitName(el.querySelector('.pn.a'),pname(0));fitName(el.querySelector('.pn.b'),pname(1));
  el.querySelector('.pzn').innerHTML='<em>'+(G.score?G.score[0]:0)+'</em>:<em>'+(G.score?G.score[1]:0)+'</em>';re.style.display=(G.net||G.gm==='tour')?'none':'';}
 new MutationObserver(fill).observe(pz,{attributes:true,attributeFilter:['class']});}

/* ---------- ИТОГИ: стальная лента через весь экран ---------- */
const RS=$('resP'),OV=$('over');let fxOn=0;
{const T=$('overT'),B=$('overB'),Sc=$('overSc'),R=$('overS'),bt=RS.querySelector('.resbtns');
 T.classList.remove('ribbon');T.classList.add('ovsrc');
 const top=document.createElement('div');top.className='ovtop';const s1=document.createElement('img'),s2=document.createElement('img');s1.className='ovst a';s2.className='ovst b';top.append(s1,B,s2);
 const cv=document.createElement('canvas');cv.className='ovtitle';const band=document.createElement('div');band.className='ovband';
 const mid=document.createElement('div');mid.className='ovmid';const side=k=>{const d=document.createElement('div');d.className='ovside '+k;d.innerHTML='<div class="ovcar"><canvas width="360" height="200"></canvas></div><div class="ovfr"><canvas></canvas><img class="ovcrown" src="'+N+'crown.png"></div><b></b>';return d;};
 const A=side('w'),Z=side('r');mid.append(A,Sc,Z);const fx=document.createElement('canvas');fx.className='ovfx';OV.insertBefore(fx,RS);
 RS.append(top,cv,T,band,R,bt);band.appendChild(mid);
 const title=()=>{const lose=RS.classList.contains('lose');let s=clean(T.textContent);const go=()=>{pxText(cv,s,lose?'red':RS.classList.contains('draw')?'steel':'gold',28);};go();fontOk.then(go);};
 new MutationObserver(title).observe(T,{childList:true,characterData:true,subtree:true});
 let was=true;new MutationObserver(()=>{const h=OV.classList.contains('hide');if(h===was)return;was=h;if(h){fxOn=0;return;}open();}).observe(OV,{attributes:true,attributeFilter:['class']});
 function open(){if(!G)return;const sc=G.score||[0,0],solo=G.gm==='survival',draw=!solo&&sc[0]===sc[1];RS.classList.toggle('draw',draw);if(draw){T.textContent='НИЧЬЯ';RS.classList.remove('lose');OV.classList.remove('lose');B.innerHTML='<img src="'+U+'i_fight.png">';}
  if(G.net){const me=netMe(),l=!draw&&sc[me]<sc[1-me];RS.classList.toggle('lose',l);OV.classList.toggle('lose',l);if(!draw)T.textContent=l?'ПОРАЖЕНИЕ':'ПОБЕДА!';B.innerHTML='<img src="assets/modes/'+(l?'skull':'cup')+'.png">';}
  title();const lose=RS.classList.contains('lose');s1.src=s2.src=N+(lose||draw?'star0':'star1')+'.png';RS.classList.toggle('solo',solo);
  const wi=draw?-1:sc[0]>sc[1]?0:1;[A,Z].forEach((d,i)=>{d.classList.toggle('win',i===wi);d.classList.toggle('los',wi>=0&&i!==wi);fitName(d.querySelector('b'),pname(i));headOn(d.querySelector('.ovfr canvas'),G.cars&&G.cars[i],i);
   try{const ct=G.carTypes[i],cc=d.querySelector('.ovcar canvas');cc.dataset.hr=1;const q=G.cars&&G.cars[i]||{},lo=(G.loadout&&G.loadout[i])||{g:q.gadget,up:{ug:{},skin:q.skin,drv:q.drv,acc:q.acc,wpl:q.wpl}};drawCarTo(cc,ct||q.type,lo,99,i);}catch(e){}});
  // повтор анимации
  RS.style.animation='none';RS.querySelectorAll('*').forEach(e=>{e.style.animation='none';});void RS.offsetWidth;RS.style.animation='';RS.querySelectorAll('*').forEach(e=>{e.style.animation='';});
  const zero=solo&&(G.wave||1)<=1;if(zero)s1.src=s2.src=N+'star0.png';confetti(lose||zero?'l':draw?'d':'w');}
 function confetti(kind){const id=++fxOn||(fxOn=1),w=fx.width=Math.max(160,innerWidth/2|0),h=fx.height=Math.max(90,innerHeight/2|0),c=fx.getContext('2d'),low=window.FH_lowFx,n=low?26:60,C=kind==='w'?['#ffd23f','#ff4b4b','#4bb8ff','#7ee35a','#ffffff','#ff7ae0']:kind==='l'?['#5a2030','#8e2030','#3a2030','#ff6a3a']:['#c8d4ee','#ffffff'];
  const P=[];for(let i=0;i<n;i++)P.push({x:Math.random()*w,y:-Math.random()*h*1.2,v:18+Math.random()*34,s:2+(Math.random()*2|0),c:C[Math.random()*C.length|0],p:Math.random()*6});let t0=performance.now(),acc=0;
  const f=t=>{if(id!==fxOn||OV.classList.contains('hide'))return;requestAnimationFrame(f);const dt=t-t0;if(dt<30||window.FH_spin)return;t0=t;const k=Math.min(0.08,dt/1000);c.clearRect(0,0,w,h);for(const o of P){o.p+=k*5;o.y+=o.v*k*(kind==='l'?0.6:1);o.x+=Math.sin(o.p*0.6)*10*k;if(o.y>h+4){o.y=-6;o.x=Math.random()*w;}c.fillStyle=o.c;const ww=kind==='w'?Math.max(1,Math.abs(Math.sin(o.p))*o.s*1.6):o.s;c.fillRect(o.x|0,o.y|0,Math.ceil(ww),o.s);}};requestAnimationFrame(f);}
}

/* ---------- НОВОГОДНЕЕ МЕНЮ ---------- */
const menu=$('menu');
if(NY){
 // логотип в снегу и в шапке
 const hat=pic(N+'hat_logo.png'); // шапка без «дна»: в неё входит сама буква
 const _ml=makeLogo;function snowLogo(cnv,big){_ml(cnv);const lines=[{t:'FALL',b:9,dx:-10},{t:'HEAD',b:11,dx:10}];const cells=l=>{let w=0;[...l.t].forEach((ch,i)=>{w+=GLYPH[ch][0].length+(i?1:0);});return w;};
  const src=document.createElement('canvas');src.width=cnv.width;src.height=cnv.height;src.getContext('2d').drawImage(cnv,0,0);const up=big?34:0;cnv.height=src.height+up;const c=cnv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(src,0,up);
  let y=26+up,sd=7;const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
  lines.forEach((l,li)=>{const lw=cells(l)*l.b;let x=Math.round((src.width-lw)/2)+l.dx;[...l.t].forEach((ch,ci)=>{const g=GLYPH[ch],p=l.b/3;if(big&&hat.width&&!li&&!ci){x+=(g[0].length+1)*l.b;return;} // под шапкой снега нет
    for(let rx=0;rx<g[0].length;rx++){let ry=0;while(ry<7&&g[ry][rx]!=='1')ry++;const X=x+rx*l.b,Y=y+ry*l.b;if(ry>2)continue;for(let k=0;k<3;k++){const d=2+(R()*3.2|0),u=(k===1?2:1)+(R()*1.6|0);const xx=Math.round(X+k*p),ww=Math.ceil(p);c.fillStyle='#0d0e18';c.fillRect(xx,Math.round(Y-(u+1)*p),ww,Math.ceil(p));c.fillStyle='#ffffff';c.fillRect(xx,Math.round(Y-u*p),ww,Math.ceil(u*p+(d-1)*p*0.8));c.fillStyle='#a8ccf4';c.fillRect(xx,Math.round(Y+(d-1)*p*0.8),ww,Math.ceil(p*0.8));}}
    x+=(g[0].length+1)*l.b;});y+=7*l.b+10;});
  if(big&&hat.width){ // шапка НАДЕТА на букву «F»: мех охватывает верх буквы, под ним — тень на букве
   const b=9,g=GLYPH.F,w=g[0].length*b,x0=Math.round((src.width-cells(lines[0])*b)/2)-10,y0=26+up,sc=(w+17)/145,cx=x0+w/2,put=(dy,cc)=>{cc.save();cc.translate(cx,y0+b*1.15+dy);cc.rotate(-0.05);cc.drawImage(hat,-125*sc,-121*sc,200*sc,140*sc);cc.restore();};
   const sh=document.createElement('canvas');sh.width=cnv.width;sh.height=cnv.height;const q=sh.getContext('2d');q.globalAlpha=0.5;put(9,q);q.globalAlpha=0.75;put(4.5,q);q.globalAlpha=1;q.globalCompositeOperation='source-in';q.fillStyle='#1a1440';q.fillRect(0,0,sh.width,sh.height);
   c.save();c.beginPath();g.forEach((row,ry)=>[...row].forEach((v,rx)=>{if(v==='1')c.rect(x0+rx*b,y0+ry*b,b,b);}));c.clip();c.globalAlpha=0.62;c.drawImage(sh,0,0);c.restore();
   put(0,c);}
  return cnv;}
 makeLogo=function(cnv){return snowLogo(cnv,cnv.id==='logo');};
 const redo=()=>{['logo','logo2'].forEach(i=>{const e=$(i);if(e)makeLogo(e);});};redo();hat.onload=redo;
 // слои: снег, гирлянда, сугроб, ёлка, подарки
 const deco=document.createElement('div');deco.className='nydeco';deco.innerHTML='<i class="nysn a"></i><i class="nysn b"></i><i class="nyg a"></i><i class="nyg b"></i><i class="nydrift"></i><img class="nytree" src="'+N+'tree.png"><div class="nygifts"><img src="'+N+'gifts.png"></div>';
 menu.insertBefore(deco,menu.firstChild);
 menu.querySelectorAll('.mtile,.bb').forEach(b=>b.classList.add('nycap'));
 const roomy=()=>{const w=window.UIW||innerWidth;deco.classList.toggle('wide',w>1420);const tr=deco.querySelector('.nytree'),l=menu.querySelector('.mcol .mtile:last-of-type'),D=deco.getBoundingClientRect(),k=D.height/Math.max(1,deco.offsetHeight);if(l&&k){const free=(D.bottom-l.getBoundingClientRect().bottom)/k-(46-(innerHeight-D.bottom)/k-16)-12;const db=-(innerHeight-D.bottom)/k-16;deco.querySelector('.nydrift').style.bottom=db+'px';tr.style.bottom=deco.querySelector('.nygifts').style.bottom=(db+46)+'px';tr.style.height=Math.min(172,free)+'px';tr.style.visibility=free<84?'hidden':'';}};roomy();setTimeout(roomy,600);addEventListener('resize',()=>setTimeout(roomy,50));
 // меню закрыто — анимации украшений стоят
}
/* ---------- НОВОГОДНИЙ НАБОР ---------- */
const PK=[['drv','h_snow',80],['drv','h_deer',70],['acc','hm_santa',60],['acc','hm_top',50],['skn','s_flake',40]],PSRC={drv:'assets/drivers/',acc:'assets/acc/',skn:'assets/stk/'},PNM={drv:DRIVERS,acc:ACCS,skn:SKINS};
const needs=()=>PK.filter(([o,k])=>!SAVE[o][k]);
let PACK=90,OLD=310;const price=()=>{OLD=needs().reduce((a,x)=>a+x[2],0)+10;PACK=Math.max(60,Math.round(OLD*0.081)*10);/* весь набор — 250 кристаллов */}; // старым покупателям набора — доплата только за новые вещи
const packOn=()=>{price();return NY&&SAVE.nyPack!==2&&needs().length>0&&Date.now()<END;};
function offerTile(){let b=$('nyOffer');if(!packOn()){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.id='nyOffer';b.className='nyof';b.innerHTML='<img class="nyog" src="'+N+'gift0.png"><img class="nyos" src="'+N+'snowhat.png"><span class="nyob">−'+Math.round(100-PACK/OLD*100)+'%</span><span class="nyol">НАБОР</span><small></small>';b.onclick=openPack;menu.querySelectorAll('.mcol')[1].appendChild(b);}b.querySelector('small').textContent=left();b.querySelector('.nyob').textContent='−'+Math.round(100-PACK/OLD*100)+'%';}
function openPack(){SFX.click();if(!packOn())return;const T={drv:'водитель',acc:'на голову',skn:'наклейка'};
 const it=(im,t,s,o)=>'<div class="nyit"><i><img src="'+im+'"></i><b>'+t+'</b><small>'+(o?'уже есть':s)+'</small></div>';
 popg('<div class="nypk"><div class="nyhero"><i class="nyray"></i><img src="'+N+'snowhat.png"><span class="nyburst">−'+Math.round(100-PACK/OLD*100)+'%</span><div class="nytm">До конца: <b id="nyT">'+left()+'</b></div></div><div class="nyr"><canvas id="nyTtl"></canvas><div class="nyits">'+
  PK.map(([o,k])=>it(PSRC[o]+k+'.png',PNM[o][k].name,T[o],SAVE[o][k])).join('')+it('assets/ui/c4.png','1 000','монет',0)+
  '</div><div class="nybuy"><button class="pxbtn red2" id="nyNo">Закрыть</button><button class="pxbtn grn2" id="nyYes"><s>'+OLD+'</s> '+PACK+' <img src="assets/ui/gem.png"></button></div></div></div>');
 $('popgIn').classList.add('nypop');const c=$('nyTtl');pxText(c,'Новогодний набор','ice',18);fontOk.then(()=>c.isConnected&&pxText(c,'Новогодний набор','ice',18));
 $('nyNo').onclick=closePop;$('nyYes').onclick=()=>{if(!packOn())return closePop();if(!pay([PACK,'g']))return;SAVE.nyPack=2;PK.forEach(([o,k])=>{SAVE[o][k]=true;});SAVE.coins+=1000;SAVE.look[0].d='h_snow';save();offerTile();
  popg('<div class="nydone"><canvas id="nyTtl"></canvas><div class="nyits">'+PK.map(([o,k])=>'<div class="nyit"><i><img src="'+PSRC[o]+k+'.png"></i></div>').join('')+'<div class="nyit"><i><img src="assets/ui/c4.png"></i></div></div><p>Снеговик уже за рулём. Олень, шапки и наклейка ждут в гараже.</p><button class="pxbtn grn2" style="padding:8px 30px;font-size:22px" id="nyOk">Отлично!</button></div>');pxText($('nyTtl'),'Набор твой!','gold',20);$('nyOk').onclick=closePop;try{uiSnd('ui_win',0.5);}catch(e){}refreshMain();};}
window.FH_nyPack=openPack;
{const _p=popg;popg=function(h){$('popgIn').classList.remove('nypop');return _p(h);};}
offerTile();{const _r=refreshMain;refreshMain=function(){_r();offerTile();const t=$('nyT');if(t)t.textContent=left();};}

/* ---------- стили ---------- */
const st=document.createElement('style');st.textContent=`
.nynew{position:absolute;left:6px;top:6px;background:#e62e32;color:#fff;font-weight:900;font-size:13px;padding:2px 9px;border:3px solid #0d0e18;transform:rotate(-4deg)}
/* пауза */
#pause{background:rgba(6,8,26,.68);overflow:hidden}
.pzwrap{position:relative;margin:auto;top:22px;transform-origin:50% -300px;animation:pzdrop .7s cubic-bezier(.25,1.35,.45,1) both}
@keyframes pzdrop{0%{transform:translateY(-120%) rotate(-3deg)}55%{transform:translateY(0) rotate(1.6deg)}75%{transform:rotate(-.8deg)}100%{transform:none}}
.pzch{position:absolute;bottom:calc(100% - 26px);width:36px;height:900px;background:url(${N}chain.png) 0 100%/36px 40px repeat-y}.pzch.a{left:84px}.pzch.b{right:84px}
.pzplate{position:relative;width:min(700px,94vw);box-sizing:border-box;border:36px solid transparent;border-image:url(${N}plate.png) 48 fill/36px stretch;image-rendering:pixelated;display:flex;flex-direction:column;align-items:center;gap:14px;padding:14px 6px 2px}
.pzt{position:absolute;z-index:1;top:-104px;left:50%;height:104px;transform:translateX(-50%);image-rendering:pixelated}
.pzsc{display:flex;align-items:center;justify-content:center;gap:12px;width:100%}
.pzh{width:74px;height:74px;flex:none;background:url(${N}frm_w.png) center/100% 100%;display:flex;align-items:center;justify-content:center;image-rendering:pixelated}.pzh.r{background-image:url(${N}frm_r.png)}.pzh canvas{width:54px;height:54px;image-rendering:auto}.pzh.r canvas{transform:scaleX(-1)}
.pn{flex:1;min-width:0;font-weight:900;font-size:21px;text-transform:uppercase;text-shadow:2px 2px 0 #0d0e18;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8cc4ff}.pn.a{text-align:left}.pn.b{text-align:right;color:#ff9a8c}
.pzn{font-weight:900;font-style:italic;font-size:46px;line-height:1;text-shadow:3px 3px 0 #0d0e18;white-space:nowrap}.pzn em{font-style:inherit;color:#ffd23f;margin:0 8px}
.pzrow{display:flex;align-items:stretch;justify-content:center;gap:14px;width:100%}
.pzrow .pxbtn{display:flex;align-items:center;justify-content:center;gap:4px;padding:2px;overflow:hidden}
.pzsq{flex:0 0 146px;height:124px;flex-direction:column;font-size:20px}.pzsq img{height:56px}html .pzgo{flex:1 1 auto;height:124px;font-size:23.5px;gap:12px!important;animation:pzpulse 1.4s ease-in-out infinite}.pzgo img{height:46px}
@keyframes pzpulse{50%{transform:scale(1.03)}}
.pztg{display:flex;gap:12px;justify-content:center}html .pztb{position:relative;width:172px;height:76px;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 4px;font-size:19px}.pztb img{height:34px}.pztb.no img{filter:grayscale(1) brightness(.6)}.pztb.no span{opacity:.5}.pztb.no i{position:absolute;left:12px;width:44px;top:46%;height:7px;background:#ff3b30;border:2px solid #0d0e18;transform:rotate(-38deg)}
/* итоги */
#over{overflow:hidden}
.ovfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated}
#resP{width:100%!important;max-width:none;padding:0!important;border:0!important;border-image:none!important;background:none!important;filter:none!important;display:flex;flex-direction:column;align-items:center;animation:none}
#resP .ovsrc{position:absolute;opacity:0;pointer-events:none;height:0;overflow:hidden}
.ovtop{display:flex;align-items:flex-end;justify-content:center;height:88px;margin-bottom:-16px;position:relative;z-index:1}
#resP .resbadge{position:relative;left:auto;top:auto;transform:none;width:104px;height:104px;animation:ovpop .5s .25s cubic-bezier(.2,1.8,.4,1) both}
.ovst{width:62px;image-rendering:pixelated;animation:ovpop .45s .45s cubic-bezier(.2,1.8,.4,1) both}.ovst.b{animation-delay:.58s}.ovst.a{margin-right:4px}.ovst.b{margin-left:4px}
@keyframes ovpop{from{transform:scale(0) rotate(-50deg);opacity:0}to{transform:none;opacity:1}}
.ovtitle{height:116px;max-width:92vw;object-fit:contain;image-rendering:pixelated;position:relative;z-index:2;animation:ovslam .42s cubic-bezier(.3,1.5,.5,1) both}
@keyframes ovslam{from{transform:scale(2.6);opacity:0}to{transform:none;opacity:1}}
.ovband{position:relative;width:100%;height:222px;margin-top:-30px;display:flex;align-items:center;justify-content:center}
.ovband::before{content:'';position:absolute;top:0;bottom:0;left:-400px;right:-400px;background:url(${N}band_w.png) 50% 0/137px 100% repeat-x;image-rendering:pixelated;box-shadow:0 14px 0 rgba(6,6,18,.45);animation:ovslide .45s .08s cubic-bezier(.2,.9,.3,1) both}
#resP.lose .ovband::before{background-image:url(${N}band_l.png)}
@keyframes ovslide{from{transform:translateX(-110%)}to{transform:none}}
.ovmid{position:relative;display:flex;align-items:center;justify-content:center;gap:26px;padding-top:12px}
.ovside{position:relative;display:flex;align-items:center;gap:6px;animation:ovl .45s .3s cubic-bezier(.2,1.2,.4,1) both}.ovside.r{flex-direction:row-reverse;animation-name:ovr}
@keyframes ovl{from{transform:translateX(-300px);opacity:0}to{transform:none;opacity:1}}@keyframes ovr{from{transform:translateX(300px);opacity:0}to{transform:none;opacity:1}}
.ovcar canvas{display:block;width:270px;height:150px;margin:0 -14px 10px;image-rendering:auto}.ovside.r .ovcar canvas{transform:scaleX(-1)}
.ovfr{position:relative;z-index:1;width:118px;height:118px;flex:none;background:url(${N}frm_w.png) center/100% 100%;image-rendering:pixelated;display:flex;align-items:center;justify-content:center;margin-bottom:30px}.ovside.r .ovfr{background-image:url(${N}frm_r.png)}
.ovfr canvas{width:94px;height:94px;image-rendering:auto}.ovside.r .ovfr canvas{transform:scaleX(-1)}
.ovside>b{position:absolute;bottom:4px;right:0;z-index:2;width:118px;text-align:center;font-size:19px;text-shadow:2px 2px 0 #0d0e18;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ovside.r>b{right:auto;left:0}
.ovcrown{display:none;position:absolute;top:-30px;left:50%;width:72px;margin-left:-36px;animation:bob 1.4s ease-in-out infinite}.ovside.win .ovcrown{display:block}
.ovside.los .ovfr{filter:grayscale(.75) brightness(.7)}.ovside.los .ovcar canvas{filter:grayscale(.7) brightness(.6);transform:rotate(180deg) scaleX(-1)}.ovside.r.los .ovcar canvas{transform:rotate(180deg)}
#resP .resscore{font-size:100px;line-height:1;margin:0;white-space:nowrap;min-width:210px;text-shadow:5px 5px 0 #0d0e18,-3px -3px 0 #0d0e18,3px -3px 0 #0d0e18,-3px 3px 0 #0d0e18;animation:ovslam .4s .5s cubic-bezier(.3,1.5,.5,1) both}
#resP .resscore i{font-style:italic;margin:0 12px 0 20px;opacity:.75}#resP.solo .ovside{display:none}
#resP .resrew{margin:20px 0 12px;gap:14px;flex-wrap:nowrap}#resP .rr{border:0;border-radius:0;border-style:solid;border-width:10px 14px;border-image:url(${U}row.png) 34 40 fill/10px 14px stretch;background:none;padding:0 14px;font-size:28px;width:auto;white-space:nowrap}#resP .rr .uii{width:36px;height:36px}#resP .rr .xp{font-size:19px;background:#7ee35a;text-shadow:none}
#resP .resbtns{gap:18px}#resP .rbtn{height:88px;min-width:250px;font-size:28px;padding:0 18px;display:flex;align-items:center;justify-content:center}#resP .rbtn .bi{height:44px;margin-right:10px}#resP #again{min-width:310px;font-size:32px}
#resP #again{animation:fadeUp .4s .8s both,pzp2 1.5s 1.4s ease-in-out infinite}@keyframes pzp2{50%{transform:scale(1.03)}}#resP #toMenu2{animation:fadeUp .4s .95s both}
@media (max-aspect-ratio:3/2){.ovcar canvas{width:216px;height:120px}.ovmid{gap:14px}#resP .resscore{font-size:86px;min-width:170px}}
/* новогоднее меню */
.nydeco{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:visible}.nysn{image-rendering:pixelated}
.nysn{position:absolute;inset:-640px 0 0 0;will-change:transform}.nysn.a{background:url(${N}snow0.png) 0 0/640px;animation:nyfall 16s linear infinite}.nysn.b{background:url(${N}snow1.png) 0 0/640px;animation:nyfall 9s linear infinite}
@keyframes nyfall{to{transform:translate3d(0,640px,0)}}
.nydeco{clip-path:inset(0 -200px -60px -200px)}.nydeco::before{content:'';position:absolute;inset:0 -200px -60px;background:radial-gradient(ellipse at 50% 48%,rgba(8,10,44,.5),rgba(8,10,44,.22) 60%,rgba(8,10,44,.34))}
.nyg{position:absolute;left:-200px;right:-200px;top:-6px;height:52px;background:url(${N}garl0.png) 50% 0/252px 52px repeat-x}.nyg.b{background-image:url(${N}garl1.png);animation:nybl 1.3s steps(1) infinite}@keyframes nybl{50%{opacity:0}}
.nydrift{z-index:1;position:absolute;left:-200px;right:-200px;bottom:-60px;height:128px;background:url(${N}drift.png) 50% 0/690px 128px repeat-x}
.nytree,.nygifts{display:none;position:absolute;bottom:14px}.nydeco.wide .nytree{display:block;left:10px;height:172px}.nydeco.wide .nygifts{display:flex;right:16px;align-items:flex-end}.nygifts img{height:112px}
#menu .nycap{overflow:visible!important}
#menu .nycap::before{content:'';position:absolute;pointer-events:none;background:0 0/100% auto no-repeat;z-index:1}
#menu .mtile.nycap::before{background-image:url(${N}cap_s.png);left:-9px;right:-9px;top:-16px;height:56px}
#menu .bb.side.nycap::before{background-image:url(${N}cap_m.png);left:-8px;right:-8px;top:-18px;height:60px}
#menu .bb.main.nycap::before{background-image:url(${N}cap_l.png);left:-8px;right:-8px;top:-20px;height:60px}
#menu .nycap .ti{position:relative;z-index:2}#menu .mtile.nycap .ti{margin-top:12px}#menu .bb.side.nycap .ti{margin-top:8px}
#menu .badge,#menu .nw{z-index:2}
/* плашка набора */
.nyof{font:inherit;color:#fff;cursor:pointer;pointer-events:auto;position:relative;align-self:flex-end;width:calc(100% + 26px);height:min(14vw,118px);margin:14px 0 0 -26px;box-sizing:border-box;border:0;border-style:solid;border-width:10px 13px 14px 13px;border-image:url(${U}b_red.png) 40 44 48 44 fill/10px 13px 14px 13px stretch;background:none;animation:nypeek 5s ease-in-out infinite}
@keyframes nypeek{0%,70%,100%{transform:none}76%{transform:translateX(-16px)}80%{transform:translateX(-10px) rotate(-2deg)}84%{transform:translateX(-16px) rotate(1deg)}92%{transform:translateX(-14px)}}
.nyos{position:absolute;left:-30px;top:-26px;width:92px;image-rendering:auto;filter:drop-shadow(0 4px 0 #0d0e1888)}.nyog{position:absolute;right:-4px;top:-22px;width:54px;image-rendering:pixelated;display:none}
.nyob{position:absolute;right:-6px;top:-14px;width:72px;height:72px;display:flex;align-items:center;justify-content:center;background:url(${N}burst.png) center/100% 100%;font-weight:900;font-size:17px;text-shadow:2px 2px 0 #0d0e18;transform:rotate(8deg)}
.nyol{white-space:nowrap;position:absolute;left:0;right:0;bottom:14px;text-align:center;font-weight:900;font-size:22px;line-height:1;text-shadow:2px 2px 0 #0d0e18,-1px -1px 0 #0d0e18}.nyof small{position:absolute;left:0;right:0;bottom:-5px;text-align:center;font-weight:900;font-size:19px;line-height:1;color:#ffe45a;text-shadow:2px 2px 0 #0d0e18}
/* окно набора */
#popgIn.nypop,#popgIn:has(.nydone){max-height:none}
.nypk{display:flex;gap:16px;width:min(980px,88vw)}
.nyhero{position:relative;flex:0 0 34%;min-height:390px;background:linear-gradient(#0d0e1800 60%,#0d0e18cc),url(${N}pack.jpg) 50% 50%/cover;border:4px solid #0d0e18;overflow:hidden;display:flex;align-items:center;justify-content:center}
.nyhero>img{position:relative;width:86%;image-rendering:auto;animation:bob 2.4s ease-in-out infinite;filter:drop-shadow(0 8px 0 #0d0e1899)}
.nyray{position:absolute;inset:-60%;background:repeating-conic-gradient(#fff3 0 9deg,transparent 9deg 20deg);animation:spin 24s linear infinite}
.nyburst{position:absolute;left:4px;top:4px;width:112px;height:112px;display:flex;align-items:center;justify-content:center;background:url(${N}burst.png) center/100% 100%;font-weight:900;font-size:27px;text-shadow:3px 3px 0 #0d0e18;transform:rotate(-10deg)}
.nytm{position:absolute;left:0;right:0;bottom:8px;font-weight:900;font-size:19px;text-shadow:2px 2px 0 #0d0e18}.nytm b{color:#ffe45a}
.nyr{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px}#nyTtl{height:76px;max-width:100%;object-fit:contain;image-rendering:pixelated}
.nyits{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;width:100%}.nyit{display:grid;justify-items:center;text-align:center;align-items:center;border-style:solid;border-width:9px 12px;border-image:url(${U}row.png) 34 40 fill/9px 12px stretch;padding:0 4px 7px}
.nyit i{width:76px;height:70px;display:flex;align-items:center;justify-content:center;background:radial-gradient(#4aa0f088,transparent 70%)}.nyit i img{max-width:70px;max-height:66px;object-fit:contain}.nyit b{font-size:18px;line-height:1.05;align-self:end;text-shadow:2px 2px 0 #0d0e18}.nyit small{font-size:15px;line-height:1.1;align-self:start;color:#b8d0ff}
.nybuy{display:flex;gap:14px;align-items:stretch}.nybuy .pxbtn{height:80px;font-size:22px;padding:0 16px;display:flex;align-items:center;gap:10px}#nyYes{font-size:36px;min-width:300px;justify-content:center}#nyYes s{font-size:29px;color:#fff;text-decoration:none;position:relative;opacity:.9}#nyYes s::after{content:'';position:absolute;left:-5px;right:-5px;top:52%;height:4px;background:#ff2a20;transform:rotate(-12deg)}#nyYes img{height:42px;margin:0}
.nydone{display:flex;flex-direction:column;align-items:center;gap:12px}.nydone .nyits{grid-template-columns:repeat(6,1fr)}.nydone .nyit{display:flex}.nydone p{margin:0;font-weight:800;font-size:20px}
#menu .plus{overflow:visible}#menu .plus::before{content:'';position:absolute;inset:-14px -8px;pointer-events:auto}
#popg:not(.hide)~.toast,body:has(#popg:not(.hide)) .toast{top:auto!important;bottom:26px!important}
/* гирлянда на остальных экранах */
html.ny .scr.full{overflow:visible}html.ny .scr.full .topbar{position:relative}html.ny .scr.full .topbar::before{content:'';position:absolute;left:-60px;right:-60px;top:-6px;height:38px;background:url(${N}garl0.png) 50% 0/184px 38px repeat-x;pointer-events:none;opacity:.95;z-index:-1}
html.ny .pzplate{border-width:46px 40px 42px;padding:4px 2px 0;border-image:url(${N}plate_ny.png) 72 62 66 62 fill/46px 40px 42px 40px stretch;image-rendering:auto}
`;document.head.appendChild(st);
})();
