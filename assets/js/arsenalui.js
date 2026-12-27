/* ===== FALL HEAD — магазин и гараж: уровни оружия и цвет машины (27.12.2026) ===== */
(function(){
const WUP=[0,400,800,1400,2200],lvl=k=>Math.max(1,Math.min(5,((SAVE.wlv||{})[k])|0||1)),P=window.FH_PAINT;
/* уровень оружия и цвет едут вместе со снаряжением: свой бой, друг по сети, превью */
{const _pl=playerLoadout;playerLoadout=function(type,p){const lo=_pl(type,p),q=(SAVE.pnt||{})[type];if(lo&&lo.up){if(lo.g)lo.up.wl=lvl(lo.g);lo.up.pnt=q&&P[q]&&(SAVE.pntOwn||{})[q]?q:0;}return lo;};}
/* честная цифра: сколько жизни снимает оружие на этом уровне (машина соперника без брони) */
function dmgTxt(k,l){const d=W2LV[k];if(!d)return '';if(k==='shieldgen')return (1.8*d.m[l-1]).toFixed(1).replace('.',',')+' сек';return '−'+Math.round(d.u*d.m[l-1]*(k==='rocketl'&&l>4?4/3:1)*100)+'%';}
window.FH_wpnDmg=dmgTxt;
function upWpn(k){const l=lvl(k);if(l>=5||!pay([WUP[l],'c']))return false;(SAVE.wlv=SAVE.wlv||{})[k]=l+1;save();toast(GADGETS[k].name+': уровень '+(l+1)+' · '+dmgTxt(k,l+1)+(k==='shieldgen'?'':' жизни'));return true;}
const car0=()=>window.ugCar?ugCar():SEL.cars[0];
function setPaint(type,k){SAVE.pnt=SAVE.pnt||{};if(k)SAVE.pnt[type]=k;else delete SAVE.pnt[type];save();}
const ownP=k=>!!(SAVE.pntOwn||{})[k];
function buyPaint(k,type){if(!ownP(k)){if(!pay(P[k].price))return false;(SAVE.pntOwn=SAVE.pntOwn||{})[k]=true;toast('Цвет «'+P[k].name+'» твой!');}setPaint(type,k);return true;}
SHOP_CATS.splice(3,0,['paint','<img class="uii" src="assets/ui/paint.png">','Цвет']);
{const _si=shopItems;shopItems=function(){const p0=SEL.cars[0];
 if(shopCat==='weapons')return GKEYS.map(k=>{const D=GADGETS[k],own=!!SAVE.owned[k],on=SAVE.equip[p0]===k,l=lvl(k),mx=l>=5;
  return {nm:D.name,stars:own?l:null,sel:on,tag:D.act?'⚡ КНОПКА':null,ds:D.desc,dl:'<b>'+dmgTxt(k,l)+'</b>'+(own&&!mx?' ➜ <b class="g">'+dmgTxt(k,l+1)+'</b>':'')+' <span>'+(k==='shieldgen'?'держится щит':'жизни '+W2LV[k].w)+'</span>',
   draw:cv=>drawCarTo(cv,'o_starter',{g:k,up:{drv:SAVE.look[0].d||'h_racer',skin:'std',acc:'none',lvl:1}},.62),
   btn:own?(on?null:[mx?'ПОСТАВИТЬ':'НАДЕТЬ','blu2']):[fmt(D.price)+' 🪙','grn2'],selTxt:own&&!mx?'✔ СТОИТ':'✔ НА МАШИНЕ',btn2:own&&!mx?'⬆ '+WUP[l]+' 🪙':null,act2:()=>upWpn(k),
   act:()=>{if(own){SAVE.equip[p0]=k;save();SFX.click();}else if(pay([D.price,'c'])){SAVE.owned[k]=true;SAVE.equip[p0]=k;save();toast(D.name+' куплено!');}}};});
 if(shopCat==='paint'){const t=car0(),cur=(SAVE.pnt||{})[t]||0,dr=k=>cv=>drawCarTo(cv,t,lookUp(t,0,{pnt:k,g:null}),.62);
  return [{nm:'Заводской',ds:CARS[t].name,sel:!cur,draw:dr(0),btn:cur?['ВЕРНУТЬ','blu2']:null,selTxt:'✔ СТОИТ',act:()=>{setPaint(t,0);SFX.click();}}].concat(Object.keys(P).map(k=>({nm:P[k].name,sel:cur===k,draw:dr(k),btn:cur===k?null:ownP(k)?['ПОКРАСИТЬ','blu2']:[priceTxt(P[k].price),'grn2'],selTxt:'✔ СТОИТ',act:()=>{if(ownP(k))SFX.click();buyPaint(k,t);}})));}
 return _si();};}
/* окно «Цвет» из гаража */
function openPaint(type){SFX.click();const cur=(SAVE.pnt||{})[type]||0,K=[0].concat(Object.keys(P));
 popg('<div class="ribbon"><img class="uii" src="assets/ui/paint.png">ЦВЕТ МАШИНЫ</div><div class="pwl pntl">'+K.map(k=>'<button class="pntc'+(k===cur?' on':'')+'" data-k="'+k+'"><canvas width="240" height="120" data-hr="1"></canvas><b>'+(k?P[k].name:'Заводской')+'</b><small>'+(k===cur?'✔ стоит':!k||ownP(k)?'поставить':priceTxt(P[k].price))+'</small></button>').join('')+'</div><button class="pxbtn grn2" id="pntOk">✔ Готово</button>');
 document.querySelectorAll('.pntc').forEach((b,i)=>{const k=K[i];drawCarTo(b.querySelector('canvas'),type,lookUp(type,0,{pnt:k,g:null}),.9,0);b.onclick=()=>{if(k?!buyPaint(k,type):(setPaint(type,0),false))return;const y=document.querySelector('#popgIn .w4c'),s=y?y.scrollTop:0;openPaint(type);const z=document.querySelector('#popgIn .w4c');if(z)z.scrollTop=s;};});
 $('pntOk').onclick=()=>{closePop();try{refreshGarage();}catch(e){}};}
window.FH_openPaint=openPaint;
{const _rg=refreshGarage;refreshGarage=function(){_rg.apply(this,arguments);try{const type=SEL.gview,T=document.querySelector('#gWpn .gtiles');if(!T||!SAVE.cars[type]||!SAVE.cars[type].own)return;
  const g=SAVE.equip[type],sl=$('gSlot');if(sl&&g&&GADGETS[g]&&SAVE.owned[g]&&!sl.querySelector('.wlb')){const i=document.createElement('i');i.className='wlb';i.textContent=lvl(g)+'★';sl.appendChild(i);}
  if(!$('gPnt')){const q=(SAVE.pnt||{})[type],b=document.createElement('button');b.className='gtile';b.id='gPnt';b.innerHTML='<span class="gti"><img src="assets/ui/paint.png" style="width:30px;height:30px;object-fit:contain"></span><span class="gtt"><small>Цвет</small><b>'+(q&&P[q]?P[q].name:'Заводской')+'</b></span><span class="gtg">›</span>';b.onclick=()=>openPaint(type);T.appendChild(b);}
 }catch(e){console.warn(e);}};}
/* в выборе оружия: уровень на карточке и кнопка «Усилить» */
{const _op=openPicker;openPicker=function(kind,type,p){_op.apply(this,arguments);if(kind!=='w')return;try{const A=document.querySelector('#wpick .pvacts'),cards=[...document.querySelectorAll('#wpgrid .wcard')],keys=[null].concat(GKEYS.filter(k=>SAVE.owned[k]));
  const lab=()=>cards.forEach((el,i)=>{const k=keys[i],n=el.querySelector('.nm');if(k)n.innerHTML=GADGETS[k].name+'<br><i class="wst">'+'★'.repeat(lvl(k))+'</i>';});lab();
  const b=document.createElement('button');b.id='wpUp';b.className='pxbtn grn2';if(A)A.prepend(b);const upd=()=>{const k=SAVE.equip[type],l=k&&lvl(k);b.style.display=k&&SAVE.owned[k]?'':'none';if(!k)return;b.disabled=l>=5;b.innerHTML=l>=5?'★ МАКСИМУМ '+dmgTxt(k,5):emo('⬆ '+dmgTxt(k,l)+' ➜ '+dmgTxt(k,l+1)+' · '+WUP[l]+' 🪙');};
  b.onclick=()=>{if(upWpn(SAVE.equip[type])){lab();upd();try{refreshGarage();}catch(e){}}};cards.forEach(el=>el.addEventListener('click',()=>setTimeout(upd,0)));upd();}catch(e){console.warn(e);}};}
const u=n=>'calc('+n+'*var(--u))',st=document.createElement('style');st.textContent=`
html #shop .cats #sPw{grid-column:auto!important;display:flex!important;align-items:center;flex-direction:column!important;gap:${u(1)}!important;font-size:max(${u(11.5)},calc(11.2*var(--r)))!important;height:auto!important;max-height:${u(84)};line-height:1}
html #shop .scard .dl{font-size:max(${u(13)},calc(11.2*var(--r)));font-weight:900;line-height:1.3;text-align:center;color:#fff;text-shadow:1px 1px 0 #0d0e18}html.uibig #modes .dvs p{display:none}
html #shop .scard .dl b{color:#ff9a8a;font-size:1.12em}html #shop .scard .dl b.g{color:#ffd23f}html #shop .scard .dl span{opacity:.9;font-weight:800;font-size:.9em}
html #shop .scard .brow{display:flex;gap:${u(4)};width:96%;align-items:center;justify-content:center;flex:0 0 auto}
html #shop .scard .brow>*{flex:1 1 0;min-width:0!important;box-sizing:border-box;margin:0!important}
html.tight #shop .scard .brow .pxbtn{font-size:${u(11.5)}!important}html #shop .scard .brow .pxbtn{height:max(${u(44)},calc(44*var(--r)));font-size:${u(12.5)}!important;padding:0!important;gap:0;border-width:${u(7)} ${u(6)} ${u(10)}!important;border-image-width:1!important;white-space:nowrap}
html #shop .scard .brow .pxbtn .uii{width:${u(15)};height:${u(15)};margin:0}html #shop .cats #sPw img{height:${u(26)}!important;margin:0!important}
html #shop .scard .brow .selb{height:${u(38)};justify-content:center;padding:0 ${u(2)}!important;font-size:${u(12.5)}!important}
@media (max-width:760px){html #shop .scard .brow .b2 .uii{display:none}html #shop .scard .brow .pxbtn,html #shop .scard .brow .selb{font-size:calc(11.2*var(--r))!important}html #shop .scard .brow .pxbtn{border-left-width:${u(3)}!important;border-right-width:${u(3)}!important}html #shop .scard .brow .selb{white-space:nowrap;gap:2px}}
html #garage .gtile{position:relative}html #garage .wlb{position:absolute;right:${u(3)};top:${u(-1)};font:900 ${u(12)}/1 FHInter,system-ui,sans-serif;color:#0d0e18;font-style:normal}
html #wpick .wst{font-style:normal;color:#ffd23f;font-size:.95em;letter-spacing:0}html #wpick #wpUp[disabled]{opacity:1;filter:saturate(.5)}
html .w4 .pntl{grid-template-columns:repeat(auto-fill,minmax(${u(128)},1fr))!important}
.pntc{font:inherit;color:#fff;background:#0d0e1866;border:2px solid #0d0e18;border-radius:10px;box-shadow:inset 0 0 0 2px #4b4f86;padding:4px 4px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;cursor:pointer}
.pntc.on{box-shadow:inset 0 0 0 2px #7ee35a,0 0 10px #7ee35a55}.pntc canvas{width:100%;height:auto;aspect-ratio:2/1}.pntc b{font-size:max(${u(13.5)},calc(11.5*var(--r)));line-height:1.05}.pntc small{font-size:max(${u(12.5)},calc(11.2*var(--r)));font-weight:800;display:flex;align-items:center;gap:3px}.pntc small .uii{width:${u(15)};height:${u(15)}}
`;document.head.appendChild(st);
})();
