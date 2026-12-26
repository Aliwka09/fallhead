/* ===== FALL HEAD — уборка в магазине (26.12.2026) =====
 Лишнее оружие и машины-двойники убраны. Кто их купил — получает назад всё до монеты: цену и вложенное в уровни.
 Работает и со старыми сохранениями, и с аккаунтом, загруженным с сервера: выполняется при каждом запуске, но вернуть можно только то, что есть. */
(function(){
const GW={wings:['Крылья',450],booster:['Ускоритель',750],magnet:['Магнит',850],emp:['ЭМИ',1400],jet:['Турбина',800],snowgun:['Снежкомёт',950]};
function clean(S){let c=0,g=0;const L=[];if(!S||typeof S!=='object')return null;S.owned=S.owned||{};S.equip=S.equip||{};
 for(const k in GW)if(S.owned[k]){c+=GW[k][1];L.push(GW[k][0]);delete S.owned[k];}
 for(const t in S.equip)if(GW[S.equip[t]])delete S.equip[t];
 for(const k in S.wpPos||{})if(GW[k.split('|')[1]])delete S.wpPos[k];
 for(const k of GONE_CARS){const q=S.cars&&S.cars[k];if(!q)continue;if(q.own){const P=CAR_PRICE[k];if(P[1]==='g')g+=P[0];else c+=P[0];for(let i=1;i<(q.lvl||1);i++)c+=LVL_PRICE[i]||0;L.push(CARS[k].name);}q.own=false;q.lvl=1;delete S.equip[k];}
 if(!L.length)return null;S.coins=(S.coins||0)+c;S.gems=(S.gems||0)+g;return{c,g,L};}
window.FH_cleanShop=clean;
try{if(SAVE.devBak)clean(SAVE.devBak);const R=clean(SAVE);
 if(R){SEL.cars=SEL.cars.map(k=>GONE_CARS.includes(k)?'o_starter':k);saveSel();if(!SAVE.dev)SAVE.goneMsg=R;save();}
 if(SAVE.goneMsg){const iv=setInterval(()=>{if(!G||!G.demo||document.getElementById('boot')&&document.getElementById('boot').parentNode||!$('popg').classList.contains('hide'))return;clearInterval(iv);const m=SAVE.goneMsg;delete SAVE.goneMsg;save();
  popg('<div class="ribbon">ДЕНЬГИ ВЕРНУЛИСЬ</div><div class="sub" style="max-width:520px">Убрали лишнее и сделали новое, интереснее.<br>Больше нет: <b>'+m.L.join(', ')+'</b></div><div class="rew">'+(m.c?'+'+fmt(m.c)+' 🪙 ':'')+(m.g?'+'+m.g+' 💎':'')+'</div><button class="pxbtn grn2" style="padding:8px 30px" onclick="closePop()">Отлично</button>');try{refreshMain();}catch(e){}},700);}
}catch(e){console.warn('уборка',e);}
})();
