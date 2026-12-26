/* ===== FALL HEAD — СНАРЯДЫ И ВЗРЫВЫ =====
 Ракеты, бомбы, ядра, пули, гарпун — рисованные (Gemini), с живым пламенем из сопла, дымным следом и покадровым взрывом.
 Это только картинка: каждый телефон ведёт следы сам, по тому, что видно на экране. В сеть ничего не уходит, на бой не влияет.
 У гостя снаряды приходят заново с каждым снимком, поэтому узнаём их по месту и скорости — след не рвётся. */
(function(){
const IM={},ok=i=>i&&i.complete&&i.naturalWidth>0,N=['rocket','rocketb','bomb','ball','bullet','hook','sticky','iceorb','fw0','fw1','fw2','snow','icicle','flail'];
for(let i=0;i<6;i++)N.push('boom'+i);for(let i=0;i<4;i++)N.push('jet'+i,'puff'+i);
N.forEach(k=>{const i=new Image();i.src='assets/shot/'+k+'.png';IM[k]=i;});
const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a);
/* s — ширина на экране, tail — откуда бьёт пламя (доля длины от центра), jet — длина пламени, step — дым через столько точек пути, boom — размер взрыва */
const K={rocket:{w:68,tail:.47,jet:46,step:15,puff:15,boom:190},rocketb:{w:80,tail:.47,jet:54,step:17,puff:19,boom:220},bomb:{w:46,boom:210,fuse:1},ball:{w:29,boom:86},stk:{w:52,boom:200},strike:{w:0,step:16,puff:16,boom:210},fw:{w:44,tail:.45,jet:24,step:18,puff:9,boom:130},ice:{w:32,step:26,puff:8}};
const MP=64,PF=[];let pn=0;for(let i=0;i<MP;i++)PF.push({l:0});
let T=[],B=[],key='',last=0,id=0,outs=[0,0],cp=[null,null];
function puff(x,y,vx,vy,s,l,al){const p=PF[pn=(pn+1)%MP];p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.s=s;p.l=p.m=l;p.al=al;p.a=R(0,TAU);p.w=R(-1.5,1.5);p.i=Math.random()*4|0;}
function boom(x,y,s){if(!isFinite(x+y)||y>1500||y<-1500)return;if(B.some(b=>b.t<.12&&Math.hypot(b.x-x,b.y-y)<40))return;if(B.length>7)B.shift();SHOTS.n++;B.push({x,y,s:s*R(.92,1.08),t:0,a:R(-.5,.5)});const n=(window.FH_fx||0)>1?2:s>120?5:2;for(let i=0;i<n;i++)puff(x+R(-22,22),y+R(-18,10),R(-70,70),R(-90,-20),s*R(.13,.2),R(.6,1.1),.6);}
const kindOf=p=>p.kind==='rocket'?(c=>c&&c.perk==='rocket'&&c.gadget!=='rocketl'&&c.weapon!=='rlaunch'?'rocketb':'rocket')(G.cars[p.owner]):p.kind==='bomb'?'bomb':p.kind==='bullet'?null:'ball';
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
window.SHOTS={n:0,IM,boom,flail:(c,F)=>pic(c,'flail',F.x,F.y,(F.x*.02+F.y*.013)%TAU,50),
 proj(c,p,t){if(p.kind==='bullet')return pic(c,'bullet',p.x,p.y,Math.atan2(p.vy,p.vx),36,0,.8);const k=kindOf(p),q=K[k];
  if(k==='bomb'){if(!pic(c,'bomb',p.x,p.y-3,(p.x*.012)%TAU,q.w))return false;return true;}
  if(k==='ball')return pic(c,'ball',p.x,p.y,(p.x*.03)%TAU,Math.max(q.w,p.r*2.2));
  return flying(c,k,q,p.x,p.y,p.vx,p.vy,t,p.__s);},
 w2(c,e,t){if(e.k==='pel')return pic(c,'bullet',e.x,e.y,Math.atan2(e.vy,e.vx),20,0,.8);
  if(e.k==='ice')return pic(c,'iceorb',e.x,e.y,t*7,K.ice.w);
  if(e.k==='stk'){const h=e.stuck?0:(e.x*.02)%TAU;if(!pic(c,'sticky',e.x,e.y,h,K.stk.w*(1+(e.fuse<.8?.12*Math.sin(t*34):0))))return false;if(Math.floor(t*(e.fuse<.8?14:6))%2){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.75;c.drawImage(glowSpr('#ff5030'),e.x-20,e.y-20,40,40);c.restore();}return true;}
  if(e.k==='fw')return flying(c,'fw'+(e.n%3),K.fw,e.x,e.y,e.vx,e.vy,t,e.n);
  if(e.k==='snw')return pic(c,'snow',e.x,e.y,t*9,27);
  if(e.k==='icl')return pic(c,'icicle',e.x,e.y,Math.atan2(e.vy,e.vx),48);
  if(e.k==='hook'){if(!ok(IM.hook))return false;const own=G.cars[e.o];if(!own)return false;const m=w2muzzle(own,'harpoon'),dx=e.x-m[0],dy=e.y-m[1],a=Math.atan2(dy,dx),sag=e.stuck?0:Math.min(26,Math.hypot(dx,dy)*.06);
   c.lineCap='round';for(const [col,w,d] of [['#14141f',6,0],['#d8a45a',3.2,0],['#8a5a24',3.2,1]]){c.strokeStyle=col;c.lineWidth=w;if(d)c.setLineDash([4,7]);c.beginPath();c.moveTo(m[0],m[1]);c.quadraticCurveTo(m[0]+dx/2,m[1]+dy/2+sag,e.x-Math.cos(a)*16,e.y-Math.sin(a)*16);c.stroke();}c.setLineDash([]);return pic(c,'hook',e.x,e.y,a,46,Math.cos(a)<0,.7);}
  return false;}};
{const _w=window.W2world;window.W2world=function(c,t){if(G&&G.cars&&G.A){try{step();}catch(e){}smoke(c);}if(_w)_w(c,t);};}
window.SHOTS.top=booms;
})();
