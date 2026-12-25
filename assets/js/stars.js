/* ===== ЗВЁЗДЫ ПОБЕД =====
 Нокаут → в центре вырастает большая звезда цвета победителя → летит по дуге в верхний угол и встаёт в ряд выигранных попыток. */
(function(){
const PIC={};for(const k of 'brye'){const im=new Image();im.src='assets/hud/star_'+k+'.png';PIC[k]=im;}
const ok=im=>im&&im.complete&&im.naturalWidth>0,cl=(v,a,b)=>v<a?a:v>b?b:v,OUT0=.25,HOLD=.72,FLY=.52;
const who=()=>{if(!G||G.state!=='ko'||!G.banner)return -1;return G.banner.col===PCOL[0]?0:G.banner.col===PCOL[1]?1:-1;};
function star(c,k,x,y,s,a){const im=PIC[k];if(!ok(im))return false;c.save();c.translate(x,y);if(a)c.rotate(a);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,-s/2,-s/2,s,s);c.restore();return true;}
const step=()=>(G.winScore||WIN_SCORE)>5?52:64;
const slot=(p,i)=>[p?1600-20-128-i*step():20+128+i*step(),74];
/* ряд в шапке: пустые гнёзда и выигранные звёзды; последняя встаёт, только когда долетела */
window.STARrow=function(c,p){const N=G.winScore||WIN_SCORE,w=who(),u=G.koT-OUT0-HOLD-FLY,sc=G.score[p],n=w===p&&u<0?sc-1:sc;
 for(let i=0;i<N;i++){const [x,y]=slot(p,i),on=i<n;let s=50;if(on&&w===p&&i===sc-1)s*=1+.7*Math.exp(-u*7)*Math.abs(Math.cos(u*13));
  if(!star(c,on?(p?'r':'b'):'e',x,y,s))crown(c,x,y,19,on);}};
let rung='',up='';
window.STARbig=function(c,t){const w=who();if(w<0&&!(G.state==='ko'&&G.banner&&G.banner.col!=='#ffffff'&&G.banner.col!=='#fff'))return;const u=G.koT-OUT0;if(u<0)return;const k=w<0?'y':w?'r':'b',id=(G.netM||0)+'|'+G.round+'|'+G.score.join();
 if(up!==id){up=id;if(u<.6&&window.SFX&&SFX.starUp)SFX.starUp();}
 // веер маленьких звёзд из центра
 for(let i=0;i<16;i++){const a=i*2.4,d=80+u*(430+(i*97)%330)*Math.max(.35,1-u*.25),z=(30+(i*13)%34)*Math.max(0,1-u*.7);if(z>3)star(c,k,800+Math.cos(a)*d*1.35,400+Math.sin(a)*d*.8+u*u*60,2*z,a+u*4);}
 const pop=u<.2?1.3*Math.sin(u/.2*Math.PI/2):1+.3*Math.exp(-(u-.2)*9),X=800,Y=315;
 if(u<HOLD||w<0){if(w<0&&u>1.6)return;c.save();if(w<0)c.globalAlpha=cl((1.6-u)*4,0,1);const s=270*pop*(u>HOLD-.12&&w>=0?1+.12*(u-HOLD+.12)/.12:1);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=.35;c.drawImage(glowSpr(w<0?'#ffd23f':PCOL[w]),X-s,Y-s,2*s,2*s);c.restore();star(c,k,X,Y,s,Math.sin(u*7)*.06*Math.exp(-u));c.restore();return;}
 const v=G.score[w],i=cl(v-1,0,99),far=(G.winScore||WIN_SCORE)>20,[tx,ty]=far?[w?1600-240:240,70]:slot(w,i),q=cl((u-HOLD)/FLY,0,1);
 if(q<1){const e=q*q*(3-2*q)*.55+q*q*.45,pt=f=>[X+(tx-X)*f,Y+(ty-Y)*f+Math.sin(f*Math.PI)*-70];for(let j=5;j>=0;j--){const f=cl(e-j*.045,0,1),[x,y]=pt(f);c.globalAlpha=j?.32-.05*j:1;star(c,k,x,y,302+(50-302)*Math.pow(f,.75),j?0:e*Math.PI*2);}c.globalAlpha=1;return;}
 // прилетела: вспышка и искры у гнезда
 if(rung!==id){rung=id;if(window.SFX&&SFX.starIn&&G.koT<2.2)SFX.starIn();}
 const z=u-HOLD-FLY;if(z<.6){const f=z/.6;c.save();c.globalAlpha=1-f;c.lineWidth=9*(1-f)+1;c.strokeStyle='#fff';c.beginPath();c.arc(tx,ty,24+f*70,0,7);c.stroke();c.globalAlpha=1;for(let j=0;j<8;j++){const a=j*.785+.4,d=22+f*95;star(c,'y',tx+Math.cos(a)*d,ty+Math.sin(a)*d+f*f*40,22*(1-f),a+f*5);}c.restore();}
};
})();
