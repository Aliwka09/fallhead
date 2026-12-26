/* ===== «чёрный ящик» сетевого боя: где и когда дёргалось. Только цифры, без имён. Уходит на наш же сервер после матча ===== */
(function(){
let D=null,lf=0,seq=-1,sT=0;const vis=()=>!document.hidden;
const _f=frameBody;frameBody=function(now){const t=performance.now();_f(now);const w=performance.now()-t;
 const on=G&&G.net&&!G.demo&&window.NET&&NET.on;if(!on){if(D)send();lf=0;return;}
 const id=NET.m||G.netM;if(!D||D.id!==id){if(D)send();D={id,t0:now,n:0,ms:0,w:0,wx:0,bad:0,gap:0,ev:[],h:new Array(6).fill(0),nn:0,ng:0,nx:0,nb:0,lead:0,ln:0};lf=0;seq=-1;sT=0;}
 if(G.state==='end'){if(!D.sent)send();return;}if(paused||!vis()){lf=0;sT=0;return;}
 const s=Math.round((now-D.t0)/1000);
 if(lf){const d=now-lf;if(d<5000){D.n++;D.ms+=d;D.w+=w;D.wx=Math.max(D.wx,w);D.gap=Math.max(D.gap,d);D.h[d<20?0:d<28?1:d<37?2:d<60?3:d<150?4:5]++;if(d>150){D.bad++;if(D.ev.length<14)D.ev.push('к'+s+':'+Math.round(d));}}}lf=now;
 const q=NET.role==='guest'?NET.lastSeq:NET.inN;if(q!==seq){if(sT){const d=now-sT;D.nn++;D.ng+=d;D.nx=Math.max(D.nx,d);if(d>300){D.nb++;if(D.ev.length<14)D.ev.push('с'+s+':'+Math.round(d));}}seq=q;sT=now;}
 if(window.FH_pred&&FH_pred.active){D.lead+=FH_pred.lead;D.ln++;}};
function send(){const d=D;if(!d||d.sent||d.n<300){D=d&&d.n<300?null:d;return;}d.sent=1;const r=x=>Math.round(x*10)/10;
 const o={v:(document.querySelector('script[src*="net.js"]').src.match(/v=(\d+)/)||[])[1],r:NET.role,c:NET.mode==='lan'?'wifi':window.rlOn&&rlOn()?'relay':'direct',gm:G&&G.gm,ar:G&&G.A&&G.A.key,sec:Math.round(d.ms/1000),fps:r(1000*d.n/d.ms),h:d.h,gap:Math.round(d.gap),bad:d.bad,cpu:r(d.w/d.n),cpux:Math.round(d.wx),net:d.nn?Math.round(d.ng/d.nn):0,netx:Math.round(d.nx),netb:d.nb,lead:d.ln?Math.round(d.lead/d.ln):0,up:window.FH_up?FH_up.s+' '+FH_up.kind+' '+FH_up.rtt+' n'+FH_up.n+' b'+FH_up.back+' t'+FH_up.turn:'',a30:window.FH_auto30?1:0,q:window.FH_quality?FH_quality.lvl:-1,scr:screen.width+'x'+screen.height+'@'+devicePixelRatio,ios:(navigator.userAgent.match(/(?:OS|Version)[ \/](\d+[_.]\d+)/)||[])[1]||'',err:window.FH_errs?FH_errs.n+' '+(FH_errs.last||'').slice(0,90):'',ev:d.ev.join(' ')};
 window.FH_diag=o;if(!/^https/.test(location.protocol)&&!window.FH_DIAG_TEST)return;try{fetch('/api/diag',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o),keepalive:true}).catch(()=>{});}catch(e){}}
})();
