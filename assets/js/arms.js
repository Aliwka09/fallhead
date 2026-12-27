/* ===== FALL HEAD — уборка в магазине (26.12.2026) =====
 Лишнее оружие и машины-двойники убраны. Кто их купил — получает назад всё до монеты: цену и вложенное в уровни.
 Работает и со старыми сохранениями, и с аккаунтом, загруженным с сервера: выполняется при каждом запуске, но вернуть можно только то, что есть. */
(function(){
const GW={wings:['Крылья',450],booster:['Ускоритель',750],magnet:['Магнит',850],emp:['ЭМИ',1400],jet:['Турбина',800],snowgun:['Снежкомёт',950],
 /* 27.12: по замерам урона не дают — рельсотрон, пружина, липкая бомба, масло, криопушка, пузырь */
 rail:['Рельсотрон',2200,1],spring:['Пружина',550,1],sticky:['Липкая бомба',1100,1],oil:['Масло',700,1],cryo:['Криопушка',1200,1],bubble:['Пузырь',1150,1]};
/* улучшения, которые вошли в новые: громоотвод — в зеркальный щит, ловушки — в зенитку, обогрев больше не нужен */
const GU={rod:['Громоотвод',4500],heater:['Обогрев',4000],flares:['Ловушки',6000]};
const BEST=['rocketl','flail','saw','boomer','hammer','cannon','salute','drill','laser','icer','mines','tesla','ram','glove','caneh','harpoon','shotgun','flame','shieldgen','hole','tapok','piano','chick','swap'];
function clean(S){let c=0,g=0;const L=[];if(!S||typeof S!=='object')return null;S.owned=S.owned||{};S.equip=S.equip||{};
 for(const k in GW)if(S.owned[k]){c+=GW[k][1];L.push(GW[k][0]);delete S.owned[k];}
 /* стояло на машине — ставим другое из купленных; нет ничего — дарим молот */
 for(const t in S.equip){const w=GW[S.equip[t]];if(!w)continue;delete S.equip[t];if(!w[2])continue;let n=BEST.find(k=>S.owned[k]&&GADGETS[k]);if(!n){n='hammer';S.owned.hammer=true;}S.equip[t]=n;}
 for(const m of [S.ug].concat(Object.values(S.cug||{})))if(m&&typeof m==='object')for(const k in GU)if(m[k]){if(m!==S.ug||!S.cug){c+=GU[k][1];if(!L.includes(GU[k][0]))L.push(GU[k][0]);}delete m[k];}
 for(const k in S.wpPos||{})if(GW[k.split('|')[1]])delete S.wpPos[k];
 for(const k of GONE_CARS){const q=S.cars&&S.cars[k];if(!q)continue;if(q.own){const P=CAR_PRICE[k];if(P[1]==='g')g+=P[0];else c+=P[0];for(let i=1;i<(q.lvl||1);i++)c+=LVL_PRICE[i]||0;L.push(CARS[k].name);}q.own=false;q.lvl=1;delete S.equip[k];}
 if(!L.length)return null;S.coins=(S.coins||0)+c;S.gems=(S.gems||0)+g;return{c,g,L};}
window.FH_cleanShop=clean;
try{if(SAVE.devBak)clean(SAVE.devBak);const R=clean(SAVE);
 if(R){SEL.cars=SEL.cars.map(k=>GONE_CARS.includes(k)?'o_starter':k);saveSel();if(!SAVE.dev)SAVE.goneMsg=R;save();}
 if(SAVE.goneMsg){const iv=setInterval(()=>{if(!G||!G.demo||document.getElementById('boot')&&document.getElementById('boot').parentNode||!$('popg').classList.contains('hide'))return;clearInterval(iv);const m=SAVE.goneMsg;delete SAVE.goneMsg;save();
  popg('<div class="ribbon">ДЕНЬГИ ВЕРНУЛИСЬ</div><div class="sub" style="max-width:520px">Убрали слабое, добавили мощное и весёлое.<br>Больше нет: <b>'+m.L.join(', ')+'</b></div><div class="rew">'+(m.c?'+'+fmt(m.c)+' 🪙 ':'')+(m.g?'+'+m.g+' 💎':'')+'</div><button class="pxbtn grn2" style="padding:8px 30px" onclick="closePop()">Отлично</button>');try{refreshMain();}catch(e){}},700);}
}catch(e){console.warn('уборка',e);}
})();
