/* ===== FALL HEAD — качество графики под железо =====
 Авто: игра сама смотрит, тянет ли устройство. Если кадры тормозят — чуть снижает
 разрешение картинки (цвета и арт остаются те же), если всё плавно — держит максимум.
 Выбор запоминается, так что на слабом телефоне со второго запуска сразу плавно. */
(function(){
 const phone=Math.min(screen.width,screen.height)<500;
 const LV=phone?[3.7e6,2.0e6,1.35e6,1.05e6,0.85e6]:[3.7e6,2.5e6,1.5e6,1.05e6,0.6e6]; // сколько точек рисуем на экране
 // на телефоне уровень — это прежде всего чёткость: 3x (родная у iPhone 13/15 и новых), 2.5x, 2x, 1.6x, 1.3x
 const PX=phone?[3,2.5,2,1.6,1.3]:[3,3,2,1.6,1.25],FX=[0,0,1,2,2]; // эффекты: 0 — все, 1 — меньше искр и снега, фон без движения, 2 — только главное
 const NAMES=['Высокая','Высокая−','Средняя','Низкая+','Низкая'];
 const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
 const touch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const mem=navigator.deviceMemory||4,cores=navigator.hardwareConcurrency||4;
 window.FH_lowMem=!ios&&mem<=2;
 /* телефон в «Авто» больше не рисует в полном 3x: на ладони разницы с 2,5x не видно, а точек (и нагрева) на треть меньше. 3x — в настройках «Высокая» */
 const guess=!touch?0:ios?(phone?1:0):(mem>=8&&cores>=8)?0:(mem>=4&&cores>=6)?1:2,KEY='fh_qauto4'; // новый ключ: старая версия могла запомнить мыльную картинку зря
 let mode=ls('fh_qmode')||'auto';                 // auto | 0..3
 let lvl=mode==='auto'?(ls(KEY)!=null?+ls(KEY):guess):+mode;
 if(!(lvl>=0&&lvl<=4))lvl=guess;
 function applyLvl(){window.FH_pixBudget=LV[lvl];window.FH_maxDpr=PX[lvl];window.FH_fx=FX[lvl];window.FH_lowFx=lvl>=2;try{if(typeof resize==='function'){resize();if(typeof resizeLow==='function')resizeLow();}}catch(e){}}
 if(mode==='auto'&&phone&&lvl<guess)lvl=guess;
 applyLvl();
 window.FH_batt=ls('fh_batt')==='1';window.FH_setBatt=v=>{window.FH_batt=!!v;ls('fh_batt',v?'1':'0');}; // «Экономия батареи»: 30 кадров
 // замер плавности только во время самой игры
 let n=0,sum=0,good=0,bad=0,cool=0,probe=null,noDrop=false,top=0;
 const go=l=>{lvl=l;good=bad=0;cool=30;applyLvl();},keep=()=>ls(KEY,lvl);
 /* РОВНЫЙ ХОД. Нагретый телефон начинает скакать между 60 и 40 кадрами — глазу это «лаги», а смена чёткости посреди боя пересобирала карту и давала замирание.
    Теперь на телефоне в бою чёткость не трогаем совсем: если 60 кадров не держатся ~2,5 с — переходим на ровные 30 (как в энергосбережении) и даём телефону остыть.
    Через 6 минут, между матчами, пробуем 60 снова. Чёткость, если надо, снижаем только в меню */
 let rough=0,at30=0,want=0;window.FH_auto30=0;
 setInterval(()=>{if(!G||!G.demo)return;if(window.FH_auto30&&performance.now()-at30>360000){window.FH_auto30=0;rough=0;}
  if(want&&mode==='auto'&&lvl<4){want=0;go(lvl+1);keep();}},1500);
 window.FH_perfTick=function(rdt,active){
  if(mode!=='auto'||!active||window.FH_batt||document.hidden){n=0;sum=0;return;}
  if(rdt>0.25)return;                              // сворачивание — не считаем
  if(cool>0){cool--;n=0;sum=0;return;}
  sum+=rdt;n++;if(n<60)return;const avg=sum/n*1000;n=0;sum=0;
  if(touch){if(window.FH_auto30){if(avg>43&&!want){want=1;}return;} // даже 30 не держит — после матча снизим чёткость
   if(avg>29&&avg<37)return; // телефон сам держит 30 (энергосбережение) — это ровно, ничего не меняем
   if(avg>19.4){if(++rough>=2){window.FH_auto30=1;at30=performance.now();}}else if(rough>0)rough-=.5;return;}
  if(probe){const P=probe;probe=null;
   if(P.up){if(avg>20.5){top=P.from;go(P.from);keep();return;}keep();}      // повысили — не тянет: назад и больше не пробуем (без дёрганья туда-сюда)
   else if(avg>P.avg*0.88){noDrop=true;go(P.from);return;}                  // снизили — плавнее не стало (энергосбережение держит 30 кадров): возвращаем чёткость
   else keep();}
  if(avg>20.5){good=0;if(++bad>=2&&!noDrop&&lvl<4){probe={from:lvl,avg};go(lvl+1);}}
  else{bad=0;if(avg<17.6){if(++good>=6&&lvl>top&&lvl>(phone?guess:Math.max(0,guess-1))){probe={from:lvl,up:1};go(lvl-1);}}else good=0;}
 };
 window.FH_quality={names:NAMES,get mode(){return mode;},get lvl(){return lvl;},get stuck(){return noDrop;},
  set(m){mode=m;ls('fh_qmode',m);noDrop=false;probe=null;top=0;if(m!=='auto')lvl=+m;else lvl=ls(KEY)!=null?+ls(KEY):guess;applyLvl();}};
})();
