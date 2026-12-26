/* ===== FALL HEAD — СНАРЯДЫ И ВЗРЫВЫ =====
 Ракеты, бомбы, ядра, пули, гарпун — рисованные (Gemini), с живым пламенем из сопла, дымным следом и покадровым взрывом.
 Это только картинка: каждый телефон ведёт следы сам, по тому, что видно на экране. В сеть ничего не уходит, на бой не влияет.
 У гостя снаряды приходят заново с каждым снимком, поэтому узнаём их по месту и скорости — след не рвётся. */
(function(){
const IM={},ok=i=>i&&i.complete&&i.naturalWidth>0,N=['rocket','rocketb','bomb','ball','bullet','hook','sticky','iceorb','fw0','fw1','fw2','icicle','flail','boomer','hole','icecrust'];
for(let i=0;i<6;i++)N.push('boom'+i);for(let i=0;i<4;i++)N.push('jet'+i,'puff'+i);
N.forEach(k=>{const i=new Image();i.src='assets/shot/'+k+'.png';IM[k]=i;});
const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a);
/* s — ширина на экране, tail — откуда бьёт пламя (доля длины от центра), jet — длина пламени, step — дым через столько точек пути, boom — размер взрыва */
const K={rocket:{w:28,tail:.46,jet:19,step:9,puff:7,boom:92},rocketb:{w:36,tail:.46,jet:24,step:11,puff:9,boom:102},bomb:{w:34,boom:150,fuse:1},ball:{w:24,boom:64},stk:{w:36,boom:150},strike:{w:0,step:16,puff:13,boom:165},fw:{w:32,tail:.45,jet:18,step:12,puff:7,boom:100},ice:{w:32,step:26,puff:8}};
const MP=64,PF=[];let pn=0;for(let i=0;i<MP;i++)PF.push({l:0});
let T=[],B=[],key='',last=0,id=0,outs=[0,0],cp=[null,null];
function puff(x,y,vx,vy,s,l,al){const p=PF[pn=(pn+1)%MP];p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.s=s;p.l=p.m=l;p.al=al;p.a=R(0,TAU);p.w=R(-1.5,1.5);p.i=Math.random()*4|0;}
function boom(x,y,s){if(!isFinite(x+y)||y>1500||y<-1500)return;if(B.some(b=>b.t<.12&&Math.hypot(b.x-x,b.y-y)<40))return;if(B.length>7)B.shift();SHOTS.n++;B.push({x,y,s:s*R(.92,1.08),t:0,a:R(-.5,.5)});const n=(window.FH_fx||0)>1?2:s>120?5:2;for(let i=0;i<n;i++)puff(x+R(-22,22),y+R(-18,10),R(-70,70),R(-90,-20),s*R(.13,.2),R(.6,1.1),.6);}
const kindOf=p=>p.kind==='rocket'?(p.b?'rocketb':'rocket'):p.kind==='bomb'?'bomb':p.kind==='bullet'?null:'ball';
function seen(k,e,now,dt){let b=null,bd=150;for(const q of T){if(q.on===now||q.k!==k||q.o!==(e.owner!=null?e.owner:e.o))continue;const z=(now-q.at)/1000,d=Math.hypot(e.x-q.x-q.vx*z,e.y-q.y-q.vy*z);if(d<bd){bd=d;b=q;}}
 if(!b){b={k,o:e.owner!=null?e.owner:e.o,x:e.x,y:e.y,id:id++,d:0,mute:B.some(q=>q.t<.3&&Math.hypot(q.x-e.x,q.y-e.y)<130)};T.push(b);}
 const q=K[k],dx=e.x-b.x,dy=e.y-b.y,L=Math.hypot(dx,dy);b.vx=e.vx||0;b.vy=e.vy||0;
 if(q.step&&L<220&&dt>0&&!b.mute){const v=Math.hypot(b.vx,b.vy)||1,ux=b.vx/v,uy=b.vy/v,tl=(q.tail||0)*q.w+(q.jet||0)*.75;b.d+=L;let n=0;while(b.d>q.step&&n<5){b.d-=q.step;n++;const f=L?Math.min(1,b.d/L):0;puff(e.x-dx*f-ux*tl+R(-2,2),e.y-dy*f-uy*tl+R(-2,2),-b.vx*.05+R(-14,14),-b.vy*.05-R(4,26),q.puff*R(.8,1.2),R(.45,.8),k==='ball'||k==='ice'?.3:.72);}if(b.d>q.step)b.d=0;}
 b.x=e.x;b.y=e.y;b.on=now;b.at=now;return b;}
function step(){const now=performance.now(),raw=(now-last)/1000,dt=typeof paused!=='undefined'&&paused?0:Math.max(0,Math.min(.05,raw))*(G.timeScale<1?Math.max(.45,G.timeScale):1);last=now;
 const kk=(G.netM||0)+'|'+(G.gm||'')+'|'+G.A.key+(G.demo?'d':'');if(kk!==key||raw>1){key=kk;T=[];B=[];PF.forEach(p=>p.l=0);outs=[0,0];}
 if(G.state==='count'){T=[];}
 for(const p of G.proj||[]){const k=kindOf(p);if(k)p.__s=seen(k,p,now,dt).id;}
 for(const e of G.w2||[]){if(e.wt>0)continue;if(e.k==='stk'||e.k==='ice'||e.k==='fw')seen(e.k,e,now,dt);else if(e.k==='strike'&&!(e.warn>0))seen('strike',{x:e.x,y:e.y,vx:0,vy:e.vy||900,o:e.o},now,dt);}
 for(let i=T.length-1;i>=0;i--){const q=T[i];if(q.on===now)continue;if(now-q.at>(G.net?75:20)){T.splice(i,1);if(!q.mute&&K[q.k].boom&&G.state!=='count')boom(q.x,q.y,K[q.k].boom);}}
 (G.cars||[]).forEach((c,i)=>{const o=c.out>0?1:0;if(o&&!outs[i]&&cp[i])boom(cp[i][0],cp[i][1],270);outs[i]=o;if(!o)cp[i]=[c.x,c.y];});
 for(const p of PF)if(p.l>0){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-1.8*dt;p.a+=p.w*dt;}
 for(let i=B.length-1;i>=0;i--){B[i].t+=dt;if(B[i].t>.56)B.splice(i,1);}}
function pic(c,k,x,y,a,w,fy,ax){const im=IM[k];if(!ok(im))return false;const h=w*im.naturalHeight/im.naturalWidth;c.save();c.translate(x,y);if(a)c.rotate(a);if(fy)c.scale(1,-1);c.imageSmoothingEnabled=true;c.drawImage(im,-w*(ax==null?.5:ax),-h/2,w,h);c.restore();return true;}
/* ракета не должна лететь «вверх ногами»: влево — отражаем по вертикали */
function flying(c,k,q,x,y,vx,vy,t,n){const a=Math.atan2(vy,vx),fl=Math.cos(a)<0;if(!ok(IM[k]))return false;if(q.jet){const f=(Math.floor(t*22)+(n||0))%4,l=q.jet*(.85+.3*Math.abs(Math.sin(t*31+(n||0))));pic(c,'jet'+f,x-Math.cos(a)*q.w*q.tail,y-Math.sin(a)*q.w*q.tail,a,l,fl,.93);}return pic(c,k,x,y,a,q.w,fl);}
function smoke(c){for(const p of PF){if(!(p.l>0))continue;const im=IM['puff'+p.i];if(!ok(im))continue;const k=p.l/p.m,s=p.s*(1.9-1.05*k)*1.25;c.globalAlpha=p.al*Math.min(1,k*1.7);c.save();c.translate(p.x,p.y);c.rotate(p.a);c.drawImage(im,-s/2,-s/2,s,s*im.naturalHeight/im.naturalWidth);c.restore();}c.globalAlpha=1;}
const FT=[0,.045,.1,.18,.29,.41,.56],FS=[.5,.72,.95,1.08,1.12,1.16];
function booms(c){for(const b of B){let f=0;while(f<5&&b.t>=FT[f+1])f++;const im=IM['boom'+f];if(!ok(im)){circ(c,b.x,b.y,b.s*.3*(1-b.t),'#ffb347',0);continue;}const k=(b.t-FT[f])/(FT[f+1]-FT[f]),s=b.s*(FS[f]+((FS[f+1]||1.2)-FS[f])*k),h=s*im.naturalHeight/im.naturalWidth;c.save();c.globalAlpha=f===5?1-k:f===4?.95:1;c.translate(b.x,b.y-(f>3?(b.t-.29)*60:0));c.rotate(b.a);c.drawImage(im,-s/2,-h/2,s,h);c.restore();}}
/* мыльный пузырь: рисуем сами — он прозрачный, внутри видно машину */
function bubble(c,x,y,r,t){c.save();c.translate(x,y);const w=1+.05*Math.sin(t*9);c.scale(w,2-w);const g=c.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.72,'rgba(255,170,230,.1)');g.addColorStop(.9,'rgba(140,225,255,.42)');g.addColorStop(1,'rgba(255,150,230,.75)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.lineWidth=Math.max(2,r*.035);c.strokeStyle='rgba(255,235,255,.9)';c.stroke();c.lineCap='round';c.lineWidth=r*.09;c.strokeStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(0,0,r*.76,3.5,4.4);c.stroke();c.beginPath();c.arc(0,0,r*.76,.5,.75);c.stroke();c.restore();}
/* состояние машины видно издалека: ледяная корка с сосульками, лёд на колёсах, пузырь, трещины на шлеме, глухое оружие. Полоска сверху — сколько ещё осталось */
function bar(c,car,k,col){const x=car.x-34,y=car.y-84;c.save();rrect(c,x-3,y-3,74,12,5,'#14141f',0);rrect(c,x,y,Math.max(4,68*Math.min(1,k)),6,3,col,0);c.restore();}
function states(c,t){for(const car of G.cars){if(!car||car.dead||car.out>0)continue;
  if(car.frozenT>0){const cs=Math.cos(car.a),sn=Math.sin(car.a),sh=car.frozenT<.5?Math.sin(t*60)*2.5:0,d=car.d,W=Math.max(150,(d.spr?d.spr.w*d.spr.sc:170)*1.06);c.save();c.translate(car.x+sh,car.y);c.rotate(car.a);c.scale(car.f,1);c.translate(-car.cx,-car.cy);
    c.globalAlpha=.5;for(const w of d.wheels){const r=(w[2]||d.wheelR)+3;c.beginPath();c.arc(w[0],w[1],r,0,TAU);c.fillStyle='#bfeaff';c.fill();}c.globalAlpha=.95;c.strokeStyle='#effbff';c.lineWidth=4;for(const w of d.wheels){const r=(w[2]||d.wheelR)+2;c.beginPath();c.arc(w[0],w[1],r,0,TAU);c.stroke();c.beginPath();for(let i=0;i<6;i++){const a=i*1.047+.3;c.moveTo(w[0],w[1]);c.lineTo(w[0]+Math.cos(a)*r*.85,w[1]+Math.sin(a)*r*.85);}c.lineWidth=2.5;c.stroke();c.lineWidth=4;}
    c.globalAlpha=.93;const im=IM.icecrust;if(ok(im)){const h=W*im.naturalHeight/im.naturalWidth;c.imageSmoothingEnabled=true;c.drawImage(im,-W/2,d.wheels[0][1]-(d.wheels[0][2]||d.wheelR)-h*.62,W,h);}c.restore();bar(c,car,car.frozenT/2.5,'#8fe6ff');}
  else if(car.empT>0){bar(c,car,car.empT/2.2,'#ffe14a');c.save();c.strokeStyle='#e8f8ff';c.lineWidth=2.5;c.globalCompositeOperation='lighter';for(let j=0;j<2;j++){const k=(t*14|0)+j*5,a=k*2.4;c.beginPath();let x=car.x+Math.cos(a)*62,y=car.y-18+Math.sin(a)*30;c.moveTo(x,y);for(let i=0;i<4;i++){x+=Math.sin(k*3.1+i*5)*20;y+=Math.cos(k*1.7+i*3)*14;c.lineTo(x,y);}c.stroke();}c.restore();}
  if(car.pKind==='magnet'&&car.pT>0){const f=G.cars[1-car.idx],dx=f.x-car.x,dy=f.y-car.y,d=Math.hypot(dx,dy)||1;if(!f.dead&&d<600){const nx=-dy/d,ny=dx/d,g=c.createLinearGradient(car.x,car.y,f.x,f.y);g.addColorStop(0,'rgba(120,255,140,.75)');g.addColorStop(1,'rgba(120,255,220,.18)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.moveTo(car.x+nx*8,car.y-14+ny*8);c.lineTo(f.x+nx*62,f.y+ny*62);c.lineTo(f.x-nx*62,f.y-ny*62);c.lineTo(car.x-nx*8,car.y-14-ny*8);c.fill();c.strokeStyle='rgba(200,255,210,.8)';for(let i=0;i<5;i++){const k=1-((t*1.6+i/5)%1),w=8+54*k,X=car.x+dx*k,Y=car.y-14+(dy+14)*k;c.lineWidth=2+2*k;c.beginPath();c.moveTo(X+nx*w,Y+ny*w);c.lineTo(X-nx*w,Y-ny*w);c.stroke();}c.restore();}}
  if(car.bubT>0)bubble(c,car.x,car.y-8,108*Math.min(1,(1.8-car.bubT)*7+.3),t);
  if(car.pShield>0){c.save();const a=Math.min(1,car.pShield*3)*(.75+.2*Math.sin(t*14));c.globalAlpha=a;c.lineWidth=5;c.strokeStyle='#8fe6ff';c.beginPath();c.arc(car.x,car.y-6,98,0,TAU);c.stroke();c.globalAlpha=a*.16;c.fillStyle='#8fe6ff';c.fill();c.restore();}
  if(car.hb>1.2){const h=car.circles.find(q=>q.t==='head');if(h){const cs=Math.cos(car.a),sn=Math.sin(car.a),x=car.x+h.lx*cs-h.ly*sn,y=car.y+h.lx*sn+h.ly*cs,n=car.hb>2.5?5:3;c.save();c.strokeStyle='#14141f';c.lineWidth=2.4;c.lineCap='round';c.beginPath();for(let i=0;i<n;i++){const a=i*TAU/n+.5;c.moveTo(x-3,y-4);c.lineTo(x-3+Math.cos(a)*7,y-4+Math.sin(a)*7);c.lineTo(x-3+Math.cos(a+.35)*15,y-4+Math.sin(a+.35)*15);}c.stroke();c.strokeStyle='#fff';c.lineWidth=.9;c.stroke();c.restore();}}
 }}
window.SHOTS={n:0,IM,boom,flail:(c,F)=>pic(c,'flail',F.x,F.y,(F.x*.02+F.y*.013)%TAU,50),
 proj(c,p,t){if(p.kind==='bullet')return pic(c,'bullet',p.x,p.y,Math.atan2(p.vy,p.vx),27,0,.8);const k=kindOf(p),q=K[k];
  if(k==='bomb'){if(!pic(c,'bomb',p.x,p.y-3,(p.x*.02)%TAU,q.w))return false;return true;}
  if(k==='ball')return pic(c,'ball',p.x,p.y,(p.x*.03)%TAU,Math.max(q.w,p.r*2.2));
  return flying(c,k,q,p.x,p.y,p.vx,p.vy,t,p.__s);},
 w2(c,e,t){if(e.k==='pel')return pic(c,'bullet',e.x,e.y,Math.atan2(e.vy,e.vx),20,0,.8);
  if(e.k==='ice')return pic(c,'iceorb',e.x,e.y,t*7,K.ice.w);
  if(e.k==='stk'){const h=e.stuck?0:(e.x*.02)%TAU;if(!pic(c,'sticky',e.x,e.y,h,K.stk.w*(1+(e.fuse<.8?.12*Math.sin(t*34):0))))return false;if(Math.floor(t*(e.fuse<.8?14:6))%2){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.75;c.drawImage(glowSpr('#ff5030'),e.x-15,e.y-15,30,30);c.restore();}return true;}
  if(e.k==='fw')return flying(c,'fw'+(e.n%3),K.fw,e.x,e.y,e.vx,e.vy,t,e.n);
  if(e.k==='bmr'){c.globalAlpha=.35;pic(c,'boomer',e.x-(e.vx||0)*.018,e.y-(e.vy||0)*.018,t*26-.6,58);c.globalAlpha=1;return pic(c,'boomer',e.x,e.y,t*26,58);}
  if(e.k==='bub'){bubble(c,e.x,e.y,e.r,t);return true;}
  if(e.k==='hol'){if(!e.op)return pic(c,'hole',e.x,e.y,-t*9,46);const k=Math.min(1,(1.6-e.t)*5)*(e.t<.12?e.t/.12:1),s=(190+10*Math.sin(t*13))*k;c.save();c.strokeStyle='#c9a0ff';c.lineCap='round';for(let i=0;i<9;i++){const f=1-((t*1.5+i/9)%1),a=i*.7+f*3.2,r=60+f*250;c.globalAlpha=(1-f)*.75*k;c.lineWidth=2+3*(1-f);c.beginPath();c.arc(e.x,e.y,r,a,a+.5);c.stroke();}c.globalAlpha=.45*k;c.drawImage(glowSpr('#8a3cff'),e.x-s,e.y-s,s*2,s*2);c.restore();return pic(c,'hole',e.x,e.y,-t*7,Math.max(4,s));}
  if(e.k==='icl')return pic(c,'icicle',e.x,e.y,Math.atan2(e.vy,e.vx),38);
  if(e.k==='hook'){if(!ok(IM.hook))return false;const own=G.cars[e.o];if(!own)return false;const m=w2muzzle(own,'harpoon'),dx=e.x-m[0],dy=e.y-m[1],a=Math.atan2(dy,dx),sag=e.stuck?0:Math.min(26,Math.hypot(dx,dy)*.06);
   c.lineCap='round';for(const [col,w,d] of [['#14141f',6,0],['#d8a45a',3.2,0],['#8a5a24',3.2,1]]){c.strokeStyle=col;c.lineWidth=w;if(d)c.setLineDash([4,7]);c.beginPath();c.moveTo(m[0],m[1]);c.quadraticCurveTo(m[0]+dx/2,m[1]+dy/2+sag,e.x-Math.cos(a)*12,e.y-Math.sin(a)*12);c.stroke();}c.setLineDash([]);return pic(c,'hook',e.x,e.y,a,36,Math.cos(a)<0,.7);}
  return false;}};
{const _w=window.W2world;window.W2world=function(c,t){if(G&&G.cars&&G.A){try{step();}catch(e){}smoke(c);}if(_w)_w(c,t);if(G&&G.cars)states(c,t);};}
window.SHOTS.top=booms;
})();
