/* ===== счётчик «кадры и связь» (Настройки) — показывает, отчего дёргается: телефон или интернет ===== */
(function(){
 const F=[],S=[];let last=0,seq=-1,sAt=0,box=null;
 const on=()=>!!SAVE.showStat,prune=(a,n)=>{while(a.length&&n-a[0][0]>10000)a.shift();};
 const _fb=frameBody;frameBody=function(now){if(!on())return _fb(now);const t=performance.now();_fb(now);const w=performance.now()-t;
  const play=G&&!G.demo&&!paused&&!document.hidden;if(play&&last&&now-last<3000)F.push([now,now-last,w]);last=play?now:0;prune(F,now);
  if(play&&window.NET&&NET.on&&NET.role==='guest'){if(NET.lastSeq!==seq){if(sAt&&now-sAt<5000)S.push([now,now-sAt]);seq=NET.lastSeq;sAt=now;}}else{sAt=0;S.length=0;}prune(S,now);};
 setInterval(()=>{const vis=on()&&G&&!G.demo;if(!vis){if(box)box.style.display='none';return;}
  if(!box){box=document.createElement('div');box.style.cssText='position:fixed;left:50%;bottom:calc(4px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:40;pointer-events:none;background:#000a;color:#fff;font:700 11px/1.35 FHInter,system-ui,sans-serif;padding:3px 9px;border-radius:7px;white-space:nowrap;text-align:center';document.body.appendChild(box);}
  box.style.display='';if(F.length<10||paused)return;const mx=(a,i)=>Math.round(Math.max(0,...a.map(x=>x[i]))),two=F.filter(x=>last-x[0]<2000),fps=Math.round(1000*two.length/Math.max(1,two.reduce((s,x)=>s+x[1],0)));
  let t='кадры '+fps+'/с · худший '+mx(F,1)+' мс (расчёт '+mx(F,2)+') · графика '+(window.FH_quality?FH_quality.lvl:'?')+'/'+DPR.toFixed(1);
  if(window.NET&&NET.on){t+='<br>'+(NET.mode==='lan'?'Wi-Fi':window.rlOn&&rlOn()?'через сервер':'напрямую')+(NET.role==='guest'?' · снимки '+(S.length?Math.round(S.length/Math.max(1,(S[S.length-1][0]-S[0][0])/1000)):0)+'/с · худшая пауза '+mx(S,1)+' мс'+(window.FH_pred&&FH_pred.active?'<br>кнопки: сразу · опережаем на '+Math.round(FH_pred.lead)+' мс, расчёт '+FH_pred.cost.toFixed(1):''):' · хозяин комнаты');}
  if(window.FH_errs&&FH_errs.n)t+='<br><span style="color:#ff9a9a">ошибок '+FH_errs.n+' · '+FH_errs.last.slice(0,70).replace(/</g,'')+'</span>';
  box.innerHTML=t;},500);
 const row=document.getElementById('openCtrl');if(row){const r=document.createElement('div');r.className='srow';r.innerHTML='<span class="ico ico-pad"></span><div class="stx"><b>Кадры и связь</b><small>Цифры в бою: почему дёргается</small></div><label class="tog"><input type="checkbox" id="setStat"><i></i></label>';
  row.closest('.srow').after(r);const c=r.querySelector('input');c.checked=on();c.onchange=()=>{SAVE.showStat=c.checked;save();};}
})();
