/* ===== FALL HEAD — НОВОЕ ОРУЖИЕ (27.12.2026): тапок, рояль, курица, обменник =====
 Здесь только правила боя — файл работает и на сервере. Снаряды живут в общем списке G.w2, поэтому другу по сети они приходят сами вместе со снимком боя. */
(function(){
const say=(c,s,col,l)=>w2say(c,s,col,l),near=(c,x,y,r)=>c&&!c.dead&&!(c.out>0)?w2hit(c,x,y,r):null;
/* машина переехала рывком: гость должен один раз взять её место у хозяина (ev — тот же счётчик, что у взрывов) */
function moved(c){if(G.net&&G.net.role==='host'&&!G.pred&&c.idx===1){c.evT=G.time;c.ev=(c.ev|0)+1;}}
/* высота, на которую можно подняться над точкой x, не упираясь в полку или потолок */
function roof(x,y,up){for(let h=40;h<=up;h+=20){const g=groundY(x,y-h-10);if(g!=null&&g<y-30)return y-h+34;}return Math.max(y-up,(G.A.cap?(G.A.yT||0)+50:-3000));}
window.W2new=function(car,foe,g,E,mx,my,fx,fy,mu){
 if(g==='tapok'){E.push({k:'tap',x:mx,y:my,vx:fx*300,vy:-520,o:car.idx,t:0,st:0,a:0,d:car.f,mu});SFX.whoosh&&SFX.whoosh();SFX.boing();}
 else if(g==='piano'){E.push({k:'pia',x:foe.x,y:roof(foe.x,foe.y,430),vy:0,o:car.idx,warn:.95,a:0,mu});SFX.beepX&&SFX.beepX();}
 else if(g==='chick'){E.push({k:'chk',x:mx,y:my,vx:fx*560+car.vx*.3,vy:fy*560-60,o:car.idx,life:5.5,hp:0,g:0,mu});car.vx-=fx*60;burst(mx,my,10,'#ffffff',240,5,.5,200);SFX.cannon();SFX.cluck();}
 else if(g==='swap'){E.push({k:'swp',x:mx,y:my,vx:fx*1050+car.vx*.3,vy:fy*1050+car.vy*.2,o:car.idx,life:.85,mu});SFX.zap();}
 else return false;
 return true;};
/* шаг снаряда: true — исчез */
window.W2ent=function(e,own,foe,dt,grav){
 if(e.k==='tap'){e.t+=dt;if(e.t>4)return true;
  if(e.st===0){ // летит к врагу и поднимается над ним
   e.a+=e.d*14*dt;if(!foe||foe.dead){e.vy+=grav*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;return e.t>1.6;}
   const X=foe.x,Y=roof(foe.x,foe.y,170),dx=X-e.x,dy=Y-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(1,dt*(4+e.t*5));e.vx+=(dx/d*Math.min(1150,d*7)-e.vx)*m;e.vy+=(dy/d*Math.min(1150,d*7)-e.vy)*m;e.x+=e.vx*dt;e.y+=e.vy*dt;
   if(d<46||e.t>1.7){e.st=1;e.w=.26;e.d=foe.x>=own.x?1:-1;SFX.whoosh&&SFX.whoosh();}return false;}
  if(e.st===1){e.w-=dt;e.a=-e.d*.95;if(foe&&!foe.dead)e.x+=(foe.x-e.x)*Math.min(1,dt*9);e.y-=60*dt;if(e.w<=0){e.st=2;e.vx=foe?cl(foe.vx*.35,-260,260):0;e.vy=900;}return false;}
  e.a+=(e.d*.12-e.a)*Math.min(1,dt*16);e.vy+=2600*dt;e.x+=e.vx*dt;e.y+=e.vy*dt; // шлепок
  const q=near(foe,e.x,e.y,20)||near(foe,e.x-26,e.y,14)||near(foe,e.x+26,e.y,14);
  if(q){damage(foe,.3*(e.mu||1)*W2top(foe),e.x,e.y+12,'dent');if(q.c.t==='head')W2hh(foe);foe.vy=Math.min(foe.vy,0)-520*foe.invM;foe.vx+=e.d*520*foe.invM;foe.w+=e.d*6.5;say(foe,'ШЛЁП!','#ff9fd0',1);burst(e.x,e.y,20,'#ff9fd0',420,6,.45);burst(e.x,e.y,10,'#ffffff',300,5,.35);G.shake=Math.max(G.shake,14);G.hitStop=Math.max(G.hitStop||0,.05);SFX.slap();return true;}
  const gy=groundY(e.x,e.y-34);if(gy!=null&&e.y>gy-12){burst(e.x,gy-4,14,'#ffd0e8',280,5,.4);G.shake=Math.max(G.shake,6);SFX.slap();return true;}
  return e.y>1500;}
 if(e.k==='pia'){
  if(e.warn>0){e.warn-=dt;if(foe&&!foe.dead){if(e.warn>.22)e.x+=cl(foe.x-e.x,-560*dt,560*dt);const Y=roof(e.x,foe.y,235);if(e.warn>.3)e.y+=(Y-e.y)*Math.min(1,dt*4);}e.a=Math.sin(e.warn*9)*.1;return false;}
  e.vy+=2300*dt;e.y+=e.vy*dt;e.a*=1-3*dt;const q=near(foe,e.x-30,e.y+14,30)||near(foe,e.x+30,e.y+14,30);
  if(q){damage(foe,.5*(e.mu||1)*W2top(foe),e.x,foe.y-20,'dent');if(q.c.t==='head')W2hh(foe);foe.vy+=620*foe.invM;foe.vx+=(foe.x>e.x?1:-1)*320*foe.invM;foe.w+=(foe.x>e.x?1:-1)*3;foe.stunT=Math.max(foe.stunT||0,.7);say(foe,'ТРЯМ-БЛЯМ!','#ffe28a',1.2);keysFly(e.x,e.y);G.shake=Math.max(G.shake,18);G.hitStop=Math.max(G.hitStop||0,.06);SFX.piano();return true;}
  const gy=groundY(e.x,e.y-60);if(gy!=null&&e.y>gy-36){keysFly(e.x,gy-20);G.shake=Math.max(G.shake,12);SFX.piano();return true;}
  return e.y>1600;}
 if(e.k==='chk'){e.life-=dt;if(e.hp>0)e.hp-=dt;const gy=groundY(e.x,e.y-34),on=gy!=null&&e.y>gy-20;
  if(on&&e.vy>=0){e.y=gy-18;e.vy=0;const s=foe&&!foe.dead?Math.sign(foe.x-e.x)||1:Math.sign(e.vx)||1;e.vx+=(s*470-e.vx)*Math.min(1,dt*7);if(e.g===0&&!G.pred)SFX.cluck();e.g=1;
   const g2=groundY(e.x+s*46,e.y-130),d=foe?Math.hypot(foe.x-e.x,foe.y-e.y):999; // ступенька впереди или враг выше — прыгает
   if(!(e.hp>0)&&(g2==null||g2<e.y-24||foe&&foe.y<e.y-70&&Math.abs(foe.x-e.x)<190||d<150)){e.vy=d<150?-260:-700;e.hp=.7;if(Math.random()<.5)SFX.cluck();}}
  else e.vy+=grav*.8*dt;
  e.x+=e.vx*dt;e.y+=e.vy*dt;const W=G.A.w||1600;if(e.x<60||e.x>W-60){e.x=cl(e.x,60,W-60);e.vx*=-1;}
  const q=near(foe,e.x,e.y,17);
  if(q||e.life<=0){if(q){damage(foe,.41*(e.mu||1),e.x,e.y,'dent');if(q.c.t==='head')W2hh(foe);const s=Math.sign(foe.x-e.x)||1;foe.vx+=s*430*foe.invM;foe.vy-=600*foe.invM;foe.w+=s*3;say(foe,'КУД-КУДАХ!','#ffffff',1.1);}else w2boom(e.x,e.y,e.o,130,1.4,.2,e.mu);
   burst(e.x,e.y,34,'#ffffff',420,7,1.1,120);burst(e.x,e.y,14,'#ff8a2b',420,7,.5);G.shake=Math.max(G.shake,12);SFX.boom();SFX.cluck();return true;}
  return e.y>1500;}
 if(e.k==='swp'){e.life-=dt;if(foe&&!foe.dead){const dx=foe.x-e.x,dy=foe.y-12-e.y,d=Math.hypot(dx,dy)||1,v=Math.hypot(e.vx,e.vy)||1;if(d<330&&dx*e.vx+dy*e.vy>0){const m=Math.min(1,dt*7);e.vx+=(dx/d*v-e.vx)*m;e.vy+=(dy/d*v-e.vy)*m;}} // рядом с врагом чуть доворачивает
  e.x+=e.vx*dt;e.y+=e.vy*dt;const q=near(foe,e.x,e.y,20),gy=groundY(e.x,e.y-24);
  if(q){if(w2absorb(foe))return true;if(G.pred||own.dead||own.sink||foe.sink)return true; // места меняет только хозяин боя
   const x=own.x,y=own.y,vx=own.vx,vy=own.vy;burst(x,y,24,'#7ff0ff',420,6,.5);burst(foe.x,foe.y,24,'#c78aff',420,6,.5);own.x=foe.x;own.y=foe.y-10;own.vx=foe.vx*.4;own.vy=Math.min(0,foe.vy*.4)-120;foe.x=x;foe.y=y-10;foe.vx=vx*.4;foe.vy=Math.min(0,vy*.4)-120;
   for(const c of [own,foe]){c.px=c.x;c.py=c.y;c.airT=.1;}own.inv=Math.max(own.inv||0,.5);damage(foe,.24*(e.mu||1),foe.x,foe.y,'burn');foe.w+=(own.f||1)*4;foe.stunT=Math.max(foe.stunT||0,.35);moved(own);moved(foe);
   say(foe,'ОБМЕН!','#8ff0ff',1.1);G.shake=Math.max(G.shake,10);SFX.swap();return true;}
  if(gy!=null&&e.y>gy-6){burst(e.x,gy-6,10,'#7ff0ff',260,4,.3);return true;}
  return e.life<=0;}
 return true;};
/* щит тоже кусается: коснулся врага под куполом — разряд */
{const _st=step;step=function(dt){_st(dt);if(!G||G.state!=='play'||G.pred)return;for(const c of G.cars){if(!(c.pShield>0)||c.gadget!=='shieldgen'||c.dead||c.szT>G.time)continue;const f=G.cars[1-c.idx];if(!f||f.dead||f.inv>0)continue;const dx=f.x-c.x,dy=f.y-c.y,d=Math.hypot(dx,dy)||1;if(d>150)continue;c.szT=G.time+.7;damage(f,.24*W2mul(c),f.x-dx/d*40,f.y-dy/d*20,'dent');f.vx+=dx/d*420*f.invM;f.vy-=260*f.invM;burst(f.x-dx/d*50,f.y-dy/d*30,16,'#8fe6ff',420,5,.4);G.shake=Math.max(G.shake,6);SFX.zap&&SFX.zap();}};}
function cl(v,a,b){return v<a?a:v>b?b:v;}
function keysFly(x,y){for(let i=0;i<4;i++)burst(x-45+i*30,y,7,i%2?'#ffffff':'#16161e',430,8,.9);burst(x,y,14,'#c98a3a',380,7,.7);}
/* рисунок */
const IM={};['tapok','piano','chick0','chick1'].forEach(k=>{const i=new Image();i.src='assets/shot/'+k+'.png';IM[k]=i;});
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function pic(c,k,x,y,a,w,fx){const im=IM[k];if(!ok(im)){circ(c,x,y,w*.3,'#ffb0d8',3);return;}const h=w*im.naturalHeight/im.naturalWidth;c.save();c.translate(x,y);c.rotate(a);if(fx<0)c.scale(-1,1);c.imageSmoothingEnabled=true;c.drawImage(im,-w/2,-h/2,w,h);c.restore();}
function draw(c,e,t){
 if(e.k==='tap'){const big=e.st===0?.8+Math.min(.35,e.t*.4):1.15;if(e.st===2){c.globalAlpha=.3;pic(c,'tapok',e.x-(e.vx||0)*.03,e.y-e.vy*.03,e.a,104*big,e.d);c.globalAlpha=1;}pic(c,'tapok',e.x,e.y,e.a,104*big,e.d);return true;}
 if(e.k==='pia'){const gy=groundY(e.x,e.y+40);if(gy!=null){const k=Math.max(.25,1-(gy-e.y)/760);softShadow(c,e.x,gy-2,78*k+14,11*k+3,.55*k+.12);} // только тень под роялем — по ней и видно, куда упадёт
  if(e.warn>0){c.strokeStyle='#14141f';c.lineWidth=4;c.beginPath();c.moveTo(e.x,e.y-50);c.lineTo(e.x+Math.sin(e.warn*9)*8,e.y-900);c.stroke();c.strokeStyle='#d8a45a';c.lineWidth=2;c.stroke();}
  pic(c,'piano',e.x,e.y,e.a||0,128,1);return true;}
 if(e.k==='chk'){const f=e.g?Math.floor(t*12)%2:1;pic(c,'chick'+f,e.x,e.y-6+(f?-2:0),e.g?0:Math.atan2(e.vy,Math.abs(e.vx))*.4*(e.vx<0?-1:1),56,e.vx<0?-1:1);if(e.life<1.2&&Math.floor(t*12)%2){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6;c.drawImage(glowSpr('#ff7040'),e.x-26,e.y-32,52,52);c.restore();}return true;}
 if(e.k==='swp'){c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#5ad8ff'),e.x-34,e.y-34,68,68);c.restore();for(let i=0;i<2;i++){c.beginPath();c.ellipse(e.x,e.y,19-i*6,11,t*(i?-9:9),0,7);c.lineWidth=6-i;c.strokeStyle='#241a48';c.stroke();c.lineWidth=3;c.strokeStyle=i?'#c78aff':'#8ff6ff';c.stroke();}circ(c,e.x,e.y,5,'#ffffff',0);return true;}
 return false;}
if(window.SHOTS){const _w=SHOTS.w2;SHOTS.w2=function(c,e,t){return draw(c,e,t)||_w(c,e,t);};}
/* луч противоракетной установки */
{const _w=window.W2world;window.W2world=function(c,t){if(_w)_w(c,t);if(!G||!G.cars||!window.FHW)return;for(const car of G.cars)if(car.guard&&car.gdF>0&&!car.dead){const [x,y]=FHW.muz(car,'#guard');c.save();c.globalAlpha=Math.min(1,car.gdF*4);c.lineCap='round';c.strokeStyle='#14141f';c.lineWidth=7;c.setLineDash([16,9]);c.lineDashOffset=-t*400;c.beginPath();c.moveTo(x,y);c.lineTo(car.gdX,car.gdY);c.stroke();c.strokeStyle='#fff2a8';c.lineWidth=4;c.stroke();c.restore();circ(c,x,y,9,'#fff2a8',0);}};}
})();
