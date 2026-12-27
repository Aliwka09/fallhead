/* ===== Гараж: доп. оборудование на каждую машину (вкл/выкл, перестановка) + ручная турель ===== */
const ADDONS=['guard','hood','spoil','mirror','susp','plates','turret'];
function addOn(type,k){return ugL(k)>0&&!((SAVE.addOff||{})[type]||{})[k];}
{const _pl=playerLoadout;playerLoadout=function(type,p){const lo=_pl(type,p);if(lo&&lo.up&&lo.up.ug){ADDONS.forEach(k=>{if(!addOn(type,k))delete lo.up.ug[k];});}return lo;};}
function openAddons(type){SFX.click();const own=ADDONS.filter(k=>ugL(k)>0);
 let h='<div class="ribbon">🧰 ДОП. ОБОРУДОВАНИЕ</div><div class="sub">'+CARS[type].name+' — включи, что поставить на эту машину</div><div class="adl">';
 if(!own.length)h+='<div class="sub">У тебя пока нет дополнений. Купи их в 🛒 Магазин → Улучшения.</div>';
 own.forEach(k=>{const u=UPG[k],on=addOn(type,k);h+='<div class="adr'+(on?' on':'')+'"><img src="assets/ui/'+u.ico+'.png"><div class="adt"><b>'+u.name+'</b><small>'+u.desc+'</small></div>'+
   ((k==='turret'||k==='mirror')&&on?'<button class="pxbtn navy adp" data-k="'+k+'">📍 Место</button>':'')+(k==='turret'?((SAVE.turLvl||1)<3?'<button class="pxbtn yel2 adu">⬆ Ур.'+((SAVE.turLvl||1)+1)+' · '+[0,0,1500,4000][(SAVE.turLvl||1)+1]+' 🪙</button>':'<span class="adm">МАКС</span>'):'')+'<button class="pxbtn '+(on?'red2':'grn2')+' adb" data-k="'+k+'">'+(on?'Снять':'Поставить')+'</button></div>';});
 if(own.includes('turret'))h+='<div class="sub">🔫 Пулемёт ур. '+(SAVE.turLvl||1)+': '+['','пули царапают','пули мнут кузов','пробивает — машина дымит и взрывается'][SAVE.turLvl||1]+'</div>';
 popg(h+'</div><button class="pxbtn navy" style="padding:8px 18px;margin-top:8px" id="adClose">Готово</button>');
 document.querySelectorAll('.adb').forEach(b=>b.onclick=()=>{const k=b.dataset.k;SAVE.addOff=SAVE.addOff||{};const o=SAVE.addOff[type]=SAVE.addOff[type]||{};if(o[k])delete o[k];else o[k]=true;save();window._quiet=true;openAddons(type);});
 document.querySelectorAll('.adu').forEach(b=>b.onclick=()=>{const L=SAVE.turLvl||1,c=[0,0,1500,4000][L+1];if(SAVE.coins<c){toast('Не хватает монет');return;}SAVE.coins-=c;SAVE.turLvl=L+1;save();try{uiSnd('ui_buy',0.5);}catch(e){}window._quiet=true;openAddons(type);});
 document.querySelectorAll('.adp').forEach(b=>b.onclick=()=>{openPlaceEd(b.dataset.k,type);});
 $('adClose').onclick=()=>{closePop();try{refreshGarage();}catch(e){}};}
{const _rg=refreshGarage;refreshGarage=function(){_rg.apply(this,arguments);try{const box=$('gWpn');if(!box||$('gAdd'))return;const type=SEL.gview||SEL.cars[SEL.gtab||0];if(!SAVE.cars[type]||!SAVE.cars[type].own)return;
  const n=ADDONS.filter(k=>addOn(type,k)).length;const d=document.createElement('div');d.innerHTML='<button class="gtile" id="gAdd"><span class="gti">🛡</span><span class="gtt"><small>Обвес</small><b>'+n+' из '+ADDONS.length+'</b></span><span class="gtg">›</span></button>';
  (box.querySelector('.gtiles')||box).append(...d.childNodes);$('gAdd').onclick=()=>openAddons(type);}catch(e){console.warn(e);}};}
(function(){const st=document.createElement('style');st.textContent=`
.adl{display:flex;flex-direction:column;gap:8px;max-height:56vh;overflow:auto;margin:8px 0;min-width:min(620px,86vw)}
.adr{display:flex;align-items:center;gap:10px;background:#0d0e1866;border:3px solid #0d0e18;border-radius:10px;padding:6px 10px;box-shadow:inset 0 0 0 2px #4b4f86}
.adr.on{box-shadow:inset 0 0 0 2px #7ee35a,0 0 10px #7ee35a55}
.adr img{width:48px;height:48px;object-fit:contain}.adt{flex:1;text-align:left}.adt small{display:block;opacity:.8;font-size:12px}
.adr .pxbtn{padding:7px 14px;font-size:14px}`;document.head.appendChild(st);})();
