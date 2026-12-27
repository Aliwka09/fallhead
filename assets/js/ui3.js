/* FALL HEAD — единый стиль интерфейса из ChatGPT-ассетов (assets/ui2), иконки, настройки, задания, вибрация */
(function(){
const U='assets/ui2/';
const BTN={navy:'b_navy',yel2:'b_yel',blu2:'b_blu',pur2:'b_pur',grn2:'b_grn',red2:'b_red',dark2:'b_gray',org2:'b_yel'};
let css=`
.pxbtn{border-style:solid!important;border-width:10px 13px 14px 13px!important;border-color:transparent;border-radius:0!important;box-shadow:none!important;background:none!important;
 border-image:url(${U}b_navy.png) 40 44 48 44 fill / 10px 13px 14px 13px stretch;text-shadow:2px 2px 0 #0d0e18,-1px -1px 0 #0d0e18;filter:drop-shadow(0 3px 0 rgba(13,14,24,.55))}
.pxbtn:active{transform:translateY(3px);filter:brightness(.92)}
.pxbtn::after{display:none!important}
.pxbtn.sq{border-image-source:url(${U}tile.png)!important;border-image-slice:40 40 46 40 fill!important}
${Object.entries(BTN).map(([c,f])=>`.pxbtn.${c},.dcard.${c}{border-image-source:url(${U}${f}.png)!important}`).join('\n')}
.bb.mm{background:none!important;border-image-source:url(${U}b_red.png)!important;overflow:visible!important}
.pxbtn img.bi{height:1.35em;width:auto;vertical-align:-0.32em;margin-right:7px;image-rendering:auto;filter:drop-shadow(1px 2px 0 #0d0e18)}
.pxbtn .ti img.bi,.bb .ti img.bi{height:42px;margin:0}
/* окна */
.popin,.respanel{border-style:solid!important;border-width:22px!important;border-radius:0!important;background:none!important;border-image:url(${U}panel.png) 52 fill / 22px stretch!important;box-shadow:none!important;filter:drop-shadow(0 10px 18px rgba(0,0,0,.55))}
.respanel{padding:46px 18px 14px!important}
.respanel.lose{filter:drop-shadow(0 10px 18px rgba(0,0,0,.55)) drop-shadow(0 0 22px rgba(255,60,60,.55))}
.ribbon{background:url(${U}ribbon.png) center/100% 100% no-repeat!important;border:none!important;box-shadow:none!important;padding:12px 64px 30px!important;margin:-6px auto 6px!important;color:#fff!important;text-shadow:2px 2px 0 #0d0e18,-1px -1px 0 #0d0e18!important;min-width:260px;justify-content:center;align-items:center;gap:8px;font-style:italic;font-weight:900}
.ribbon::before,.ribbon::after{display:none!important}
.respanel.lose .resrib{background:url(${U}ribbon.png) center/100% 100% no-repeat!important;filter:hue-rotate(-48deg) saturate(1.6) brightness(.95)}
.srow,.qrow{border-style:solid!important;border-width:10px 14px!important;border-radius:0!important;background:none!important;box-shadow:none!important;border-image:url(${U}row.png) 34 40 fill / 10px 14px stretch!important}
.qdone{filter:drop-shadow(0 0 10px rgba(126,227,90,.85))}
/* переключатели и ползунок */
.tog i{background:url(${U}tog_off.png) center/contain no-repeat!important;border:none!important;box-shadow:none!important;width:72px!important;height:37px!important;border-radius:0!important}
.tog i::before,.tog i::after{display:none!important}
.tog input:checked+i{background-image:url(${U}tog_on.png)!important}
.pxrange{-webkit-appearance:none;appearance:none;height:22px;border-style:solid;border-width:7px 10px;border-image:url(${U}bar.png) 40 46 fill / 7px 10px stretch;background:none!important;border-radius:0!important}
.pxrange::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border:none;border-radius:50%;background:url(${U}knob_c.png) center/contain no-repeat;box-shadow:none}
.pxrange::-moz-range-thumb{width:30px;height:30px;border:none;background:url(${U}knob_c.png) center/contain no-repeat}
/* иконки настроек */
.ico{background-size:contain!important;filter:drop-shadow(2px 3px 0 #0d0e18)}
.ico-set{background-image:url(assets/ui/gear.png)!important}.ico-name{background-image:url(${U}i_pencil.png)!important}
.ico-snd{background-image:url(${U}i_snd.png)!important}.ico-mus{background-image:url(${U}i_music.png)!important}.ico-vol{background-image:url(${U}i_vol.png)!important}
.ico-vib{background-image:url(${U}i_vibro.png)!important}.ico-pad{background-image:url(${U}i_pad.png)!important}.ico-trash{background-image:url(${U}i_trash.png)!important}
/* сложность бота */
.dcard{border-style:solid!important;border-width:10px 13px 14px 13px!important;border-radius:0!important;background:none!important;box-shadow:none!important;border-image:url(${U}b_navy.png) 40 44 48 44 fill / 10px 13px 14px 13px stretch!important}
.dcard.on{border-image-source:url(${U}b_yel.png)!important;transform:translateY(-3px);filter:drop-shadow(0 0 10px var(--c))}
.dbot{background-size:contain!important;background-repeat:no-repeat!important;background-position:center!important;width:40px!important;height:40px!important}
.dbot0{background-image:url(${U}i_bot0.png)!important}.dbot1{background-image:url(${U}i_bot1.png)!important}.dbot2{background-image:url(${U}i_bot2.png)!important}
#mMode{display:inline-flex;align-items:center;gap:8px;border-style:solid;border-width:8px 11px 11px;border-image:url(${U}b_navy.png) 40 44 48 44 fill / 8px 11px 11px stretch;padding:2px 10px;color:#ffd23f}
#mMode img{height:30px}
/* задания */
.qlist2{display:flex;flex-direction:column;gap:6px;min-width:min(88vw,680px);margin:4px 0 8px}
.q2{display:flex;align-items:center;gap:12px;padding:4px 6px}
.q2 .qic{flex:0 0 58px;height:58px;border-style:solid;border-width:8px;border-image:url(${U}tile.png) 40 fill / 8px stretch;display:flex;align-items:center;justify-content:center}
.q2 .qic img{width:38px;height:38px;object-fit:contain;filter:drop-shadow(1px 2px 0 #0d0e18)}
.q2 .qmid{flex:1;min-width:0;text-align:left}
.q2 .qtt{font-weight:900;font-size:15px;text-shadow:2px 2px 0 #0d0e18;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.q2 .qlv{display:inline-block;font-size:11px;font-weight:900;padding:1px 8px;border-radius:7px;margin-left:6px;color:#0d0e18;vertical-align:2px;text-shadow:none}
.q2 .qbar{position:relative;height:24px;margin-top:5px;border-style:solid;border-width:6px 10px;border-image:url(${U}bar.png) 40 46 fill / 6px 10px stretch}
.q2 .qbar i{position:absolute;left:0;top:0;bottom:0;background:repeating-linear-gradient(90deg,#7ee35a 0 12px,#5cc23a 12px 24px);box-shadow:inset 0 3px 0 #ffffff55;transition:width .6s}
.q2 .qbar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:12px;text-shadow:1px 1px 0 #0d0e18,-1px -1px 0 #0d0e18}
.q2 .pxbtn{min-width:112px;font-size:15px;padding:4px 8px}
.q2 .pxbtn img{height:22px;vertical-align:-5px;margin-left:4px}
.qhead{font-size:13px;opacity:.85;margin:-2px 0 4px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);




/* ----- эмодзи на кнопках → иконки ChatGPT ----- */
const EMO={'🤖':'i_bot','👥':'i_duo','📶':'i_wifi','📱':'i_duo','🔁':'i_again','✔':'i_check','🔒':'i_lock','🎮':'i_pad','⚔':'i_fight','🏠':'i_home'};
const img=n=>'<img class="bi" src="'+U+n+'.png" alt="">';
function iconize(root){(root||document).querySelectorAll('.pxbtn,.ti,#mMode,.selb,.pbtn,.cok,.mchk,.wbig,.ped .lv').forEach(b=>{if(b.dataset.ic===b.innerHTML.length+'')return;let h=b.innerHTML,o=h;
  for(const [e,n] of Object.entries(EMO))if(h.includes(e))h=h.split(e+'️').join(img(n)).split(e).join(img(n));
  if(/^\s*▶\s*В БОЙ/.test(h))h=h.replace('▶',img('i_fight'));else if(/^\s*▶/.test(h))h=h.replace('▶',img('i_play'));
  if(h!==o)b.innerHTML=h;b.dataset.ic=b.innerHTML.length+'';});}
window.FH_iconize=iconize;
let qd=0;new MutationObserver(()=>{if(qd)return;qd=requestAnimationFrame(()=>{qd=0;iconize();});}).observe(document.body,{childList:true,subtree:true});
iconize();
// кнопки итогов
const ag=$('again'),tm=$('toMenu2');if(ag)ag.innerHTML=img('i_again')+'Реванш';if(tm)tm.innerHTML=img('i_home')+'Меню';

/* ----- настройки: иконки + вибрация ----- */
{const rows=[...document.querySelectorAll('#settings .srow')];const mus=rows.find(r=>/Музыка/.test(r.textContent));if(mus){const ic=mus.querySelector('.ico');if(ic)ic.className='ico ico-mus';}
 const sh=rows.find(r=>/Тряска/.test(r.textContent));if(sh){sh.querySelector('small').textContent='Камера трясётся при ударах';
  const v=document.createElement('div');v.className='srow';v.innerHTML='<span class="ico ico-vib"></span><div class="stx"><b>Вибрация</b><small>Телефон вибрирует при ударах и падениях</small></div><label class="tog"><input type="checkbox" id="setVib"><i></i></label>';sh.after(v);
  $('setVib').onchange=()=>{SAVE.vib=$('setVib').checked;save();if(SAVE.vib)vib(60);SFX.click();};}
 const _os=openSettings;openSettings=function(){_os();const c=$('setVib');if(c)c.checked=SAVE.vib!==false;};$('openSet2').onclick=openSettings;}
let vibT=0;
function vib(ms){if(SAVE.vib===false)return;const now=performance.now();if(now-vibT<70)return;vibT=now;ms=Math.round(Math.max(10,Math.min(400,ms)));
 try{if(window.AndroidBridge&&AndroidBridge.vibrate){AndroidBridge.vibrate(ms);return;}}catch(e){}try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}}
window.FH_vib=vib;
const human=car=>car&&!car.bot&&!G.demo&&(!G.net||car.idx===netMe());
const _hit=hit;hit=function(car){const was=car&&!car.dead&&G.state==='play';_hit(car);if(was&&G&&!G.demo&&car.pending)vib(human(car)?220:90);};
const _dm=damage;damage=function(car,amt,px,py,kind){_dm(car,amt,px,py,kind);if(G&&!G.demo&&human(car))vib(20+amt*260);};
const _ex=explode;explode=function(x,y,o,p){_ex(x,y,o,p);if(G&&!G.demo&&G.cars&&G.cars.some(c=>human(c)&&Math.hypot(c.x-x,c.y-y)<320))vib(140);};
// приземление после прыжка/полёта
const _up=update;update=function(rdt){const pre=G&&G.cars&&!G.demo?G.cars.map(c=>[c.grounded,c.vy]):null;_up(rdt);
 if(pre&&G&&G.cars)G.cars.forEach((c,i)=>{const p=pre[i];if(p&&p[0]===0&&c.grounded>0&&p[1]>650&&human(c))vib(Math.min(70,(p[1]-500)/12));});};

/* ----- задания: красивее и экономнее ----- */
const QD={matches:{lv:'Лёгкое',col:'#7ee35a',base:3,step:2,rc:15},flips:{lv:'Лёгкое',col:'#7ee35a',base:5,step:5,rc:15},pvp:{lv:'Лёгкое',col:'#7ee35a',base:1,step:1,rc:20},
 buys:{lv:'Среднее',col:'#ffd23f',base:2,step:2,rc:25},wins:{lv:'Среднее',col:'#ffd23f',base:3,step:3,rc:35},kos:{lv:'Среднее',col:'#ffd23f',base:10,step:10,rc:30},
 hardWins:{lv:'Сложное',col:'#ff6a5a',base:1,step:2,rg:1}};
const QI={wins:'assets/modes/cup.png',kos:'assets/ui/boom.png',flips:'assets/ui/nitro.png',matches:U+'i_pad.png',pvp:U+'i_duo.png',hardWins:U+'i_bot2.png',buys:'assets/ui/shop.png'};
qTarget=function(q){const d=QD[q.stat];if(!d)return q.base*(qTier(q)+1);const t=qTier(q);return d.base+d.step*t+Math.floor(d.step*t*t*0.15);};
const qRew=q=>{const d=QD[q.stat]||{},t=Math.min(qTier(q),6);return d.rg?{n:d.rg+(t>=3?1:0),g:1}:{n:Math.round((d.rc||q.rc||20)*(1+t*0.12)/5)*5,g:0};};
openQuests=function(quiet){if(!quiet)SFX.click();let h='<div class="ribbon"><img class="uii" src="'+U+'i_quest.png">ЗАДАНИЯ</div><div class="qhead">Выполняй задания — награда растёт понемногу с каждым уровнем</div><div class="qlist2">';
 QUESTS.forEach((q,i)=>{const v=SAVE.stats[q.stat]||0,tg=qTarget(q),done=v>=tg,d=QD[q.stat]||{lv:'',col:'#fff'},r=qRew(q),pct=Math.round(100*Math.min(1,v/tg));
  h+='<div class="qrow q2'+(done?' qdone':'')+'"><div class="qic"><img src="'+(QI[q.stat]||U+'i_quest.png')+'"></div><div class="qmid"><div class="qtt">'+q.t+'<span class="qlv" style="background:'+d.col+'">'+d.lv+' · ур.'+(qTier(q)+1)+'</span></div><div class="qbar"><i style="width:'+pct+'%"></i><b>'+Math.min(v,tg)+' / '+tg+'</b></div></div>'+
   '<button class="pxbtn '+(done?'grn2':'navy')+'" data-q="'+i+'">'+(done?'Забрать ':'')+r.n+'<img src="assets/ui/'+(r.g?'gem':'coin')+'.png"></button></div>';});
 popg(h+'</div><button class="pxbtn red2" style="padding:6px 22px" onclick="closePop()">Закрыть</button>');
 document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=QUESTS[+b.dataset.q];if((SAVE.stats[q.stat]||0)<qTarget(q)){toast('Ещё не выполнено');try{uiSnd('ui_err',0.4);}catch(e){}return;}
  const r=qRew(q);if(r.g)SAVE.gems+=r.n;else SAVE.coins+=r.n;SAVE.q[q.stat]=qTier(q)+1;save();try{uiSnd('ui_reward',0.5);}catch(e){buySnd();}openQuests(true);try{refreshMain();}catch(e){}});};
$('openQuests').onclick=()=>openQuests();
/* ----- итоги матча: значки ----- */
const _me=matchEnd;matchEnd=function(){_me();try{const b=$('overB'),lose=$('resP').classList.contains('lose');if(b&&/boom|cup\.png/.test(b.innerHTML))b.innerHTML='<img src="'+(lose?'assets/modes/skull.png':'assets/modes/cup.png')+'">';}catch(e){}};
})();
