/* ===== FALL HEAD — качество графики под железо =====
 Авто: игра сама смотрит, тянет ли устройство. Если кадры тормозят — чуть снижает
 разрешение картинки (цвета и арт остаются те же), если всё плавно — держит максимум.
 Выбор запоминается, так что на слабом телефоне со второго запуска сразу плавно. */
(function(){
 const LV=[3.7e6,2.5e6,1.5e6,0.95e6,0.6e6];           // сколько точек рисуем на экране
 const NAMES=['Высокая','Средняя','Низкая','Минимум','Экономия'];
 const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
 const touch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
 const mem=navigator.deviceMemory||4,cores=navigator.hardwareConcurrency||4;
 const guess=!touch?0:(mem>=8&&cores>=8)?0:(mem>=4&&cores>=6)?1:2;
 let mode=ls('fh_qmode')||'auto';                 // auto | 0..3
 let lvl=mode==='auto'?(ls('fh_qauto')!=null?+ls('fh_qauto'):guess):+mode;
 if(!(lvl>=0&&lvl<=4))lvl=guess;
 function applyLvl(){window.FH_pixBudget=LV[lvl];window.FH_lowFx=lvl>=2;try{if(typeof resize==='function'){resize();if(typeof resizeLow==='function')resizeLow();}}catch(e){}}
 applyLvl();
 // замер плавности только во время самой игры
 let n=0,sum=0,good=0,cool=0;
 window.FH_perfTick=function(rdt,active){
  if(mode!=='auto'||!active||document.hidden){n=0;sum=0;return;}
  if(rdt>0.25)return;                              // пауза/сворачивание — не считаем
  sum+=rdt;n++;if(cool>0){cool--;if(cool===0){n=0;sum=0;}return;}
  if(n<50)return;const avg=sum/n*1000;n=0;sum=0;
  if(avg>20.5&&lvl<4){lvl+=avg>34&&lvl<3?2:1;good=0;cool=40;ls('fh_qauto',lvl);applyLvl();}
  else if(avg<17.6){if(++good>=4&&lvl>0&&lvl>guess-1){lvl--;good=0;cool=60;ls('fh_qauto',lvl);applyLvl();}}
  else good=0;
 };
 window.FH_quality={names:NAMES,get mode(){return mode;},get lvl(){return lvl;},
  set(m){mode=m;ls('fh_qmode',m);if(m!=='auto')lvl=+m;else lvl=ls('fh_qauto')!=null?+ls('fh_qauto'):guess;applyLvl();}};
})();
