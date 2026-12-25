/* FALL HEAD — новый гараж: большие машины, живое превью, улучшения и обвес на КАЖДУЮ машину отдельно; режим разработчика без открытых покупок */
(function(){
const U='assets/ui2/';
/* ---------- улучшения на конкретную машину ---------- */
window.ugCar=function(){return (typeof SEL!=='undefined'&&(SEL.gview||SEL.cars[SEL.gtab||0]))||Object.keys(CARS)[0];};
function cug(){if(!SAVE.cug){SAVE.cug={};if(SAVE.ug&&Object.keys(SAVE.ug).length){const t=ugCar();SAVE.cug[t]=Object.assign({},SAVE.ug);}}return SAVE.cug;}
ugL=function(k,t){const m=cug()[t||ugCar()];return (m&&m[k])||0;};
window.ugSet=function(k,v,t){const C=cug(),tt=t||ugCar();(C[tt]=C[tt]||{})[k]=v;};
{const ADD=['turret','mirror','plates','rod','heater','flares'];const _pl=playerLoadout;playerLoadout=function(type,p){const lo=_pl(type,p);if(lo&&lo.up){const ug=Object.assign({},cug()[type]||{});ADD.forEach(k=>{if(((SAVE.addOff||{})[type]||{})[k])delete ug[k];});lo.up.ug=ug;}return lo;};
 addOn=function(type,k){return ugL(k,type)>0&&!((SAVE.addOff||{})[type]||{})[k];};
 const _oa=openAddons;openAddons=function(type){SEL.gview=type;_oa(type);};}

/* ---------- режим разработчика: только деньги, всё остальное покупаешь сам ---------- */
devAll=function(){SAVE.coins=999999;SAVE.gems=999999;};
if(SAVE.dev&&!SAVE.devV2){const S=SAVE;Object.keys(S.cars||{}).forEach(k=>{if(CAR_PRICE[k]){S.cars[k].own=false;S.cars[k].lvl=1;}else if(S.cars[k])S.cars[k].lvl=1;});
 S.owned={};S.equip={};S.ug={};S.cug={};S.addOff={};S.turLvl=1;S.drv={rookie:true};Object.keys(DRIVERS).forEach(k=>{if(DRIVERS[k].price&&DRIVERS[k].price[0]===0)S.drv[k]=true;});
 S.acc={none:true};S.skn={std:true};S.carStk={};(S.look||[]).forEach(l=>{l.d=S.drv[l.d]?l.d:'rookie';l.a='none';});
 const free=Object.keys(CARS).filter(k=>!CAR_PRICE[k]);if(SEL&&SEL.cars)SEL.cars=SEL.cars.map(c=>S.cars[c]&&S.cars[c].own?c:(free[0]||c));S.devV2=true;save();try{saveSel();}catch(e){}}
{const _on=devOn;devOn=function(){_on();SAVE.devV2=true;save();};}

/* ---------- стиль нового гаража ---------- */
const st=document.createElement('style');st.textContent=`
#garage .peds{gap:12px;padding:8px 64px 6px!important}
#garage .ped{width:clamp(150px,15vw,240px)!important;border-style:solid;border-width:10px;border-image:url(${U}tile.png) 40 fill / 10px stretch;padding:4px 6px 6px;filter:brightness(.82);transition:transform .2s,filter .2s}
#garage .ped.view{filter:none;transform:translateY(-4px) scale(1.04);border-image-source:url(${U}b_yel.png);border-image-slice:40 44 48 44 fill}
#garage .ped canvas{width:100%!important;height:auto!important;aspect-ratio:2/1}
#garage .ped .pl{height:auto!important;background:none!important;border:none!important;box-shadow:none!important;font-size:14px;letter-spacing:1px;color:#ffd23f;text-shadow:1px 1px 0 #0d0e18}
#garage .ped .lv{margin-top:2px!important}
#garage .ped .nmb{font-size:clamp(12px,1.1vw,16px)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#garage .gpanel{grid-template-columns:minmax(0,.9fr) minmax(0,1.35fr) minmax(0,1.1fr)!important;max-width:1400px!important}
#garage .gpanel>.box{border-style:solid!important;border-width:20px!important;border-radius:0!important;background:none!important;box-shadow:none!important;border-image:url(${U}panel.png) 52 fill / 20px stretch!important;padding:2px 4px!important}
#garage .gpanel>.box::before{display:none}
#garage .gbh{background:url(${U}ribbon.png) center/100% 100% no-repeat!important;box-shadow:none!important;color:#fff!important;text-shadow:2px 2px 0 #0d0e18!important;padding:6px 30px 14px!important;border-radius:0!important}
#gStage{position:relative;width:100%;flex:1 1 auto;min-height:120px;display:flex;align-items:flex-end;justify-content:center}
#gStage canvas{width:100%;height:100%;position:absolute;inset:0;image-rendering:pixelated}
#gStage .pod{position:absolute;bottom:0;left:50%;width:78%;transform:translateX(-50%);opacity:.95;pointer-events:none}
#gAct .lvrow{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}
#garage .gtile{border-style:solid!important;border-width:8px 11px 11px!important;border-radius:0!important;background:none!important;box-shadow:none!important;border-image:url(${U}b_blu.png) 40 44 48 44 fill / 8px 11px 11px stretch!important}
#garage .gtile.gold{border-image-source:url(${U}b_yel.png)!important}
#garage .gti{background:#0005!important}
#wpick .pvbox{position:relative;width:min(560px,80vw);height:min(220px,28vh);margin:4px auto 6px;border-style:solid;border-width:16px;border-image:url(${U}panel.png) 52 fill / 16px stretch}
#wpick .pvbox canvas{width:100%;height:100%;image-rendering:pixelated}
#wpick .pvbox .pvn{position:absolute;left:0;right:0;bottom:-4px;text-align:center;font-weight:900;color:#ffd23f;text-shadow:2px 2px 0 #0d0e18}
#wpick .wcard{border-style:solid!important;border-width:10px!important;border-radius:0!important;background:none!important;box-shadow:none!important;border-image:url(${U}tile.png) 40 fill / 10px stretch!important}
#wpick .wcard.eq,#wpick .wcard.pv{border-image-source:url(${U}b_yel.png)!important;border-image-slice:40 44 48 44 fill!important}
#wpick .wcard canvas{width:100%;height:auto;aspect-ratio:2/1}
`;document.head.appendChild(st);

/* ---------- большое живое превью машины в центре ---------- */
let pvOver=null,pvT=0;
function drawStage(){const cv=$('gStageCv');if(!cv)return;const r=cv.getBoundingClientRect();const w=Math.max(200,Math.round(r.width*Math.min(2,devicePixelRatio||1))),h=Math.max(100,Math.round(r.height*Math.min(2,devicePixelRatio||1)));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;cv.dataset.hr=1;}
 const t=SEL.gview,p=SEL.gtab||0;try{drawCarTo(cv,t,lookUp(t,p,pvOver||undefined),1.2,p);}catch(e){}}
const _rg=refreshGarage;refreshGarage=function(){_rg.apply(this,arguments);try{
 const act=$('gAct');if(act&&!$('gStage')){const s=document.createElement('div');s.id='gStage';s.innerHTML='<img class="pod" src="assets/modes/podium.png"><canvas id="gStageCv"></canvas>';act.prepend(s);}
 // уровень + кнопка компактно под машиной
 requestAnimationFrame(drawStage);
 const GI={gDrv:'assets/drivers/rookie.png',gSkn:'assets/stk/s95.png',gAcc:'assets/acc/hm_95.png',gAdd:'assets/ui/u_plates.png',gSlot:'assets/ui/gear.png'};
 Object.entries(GI).forEach(([id,src])=>{const b=$(id);if(!b)return;const g=b.querySelector('.gti');if(g&&!g.querySelector('img'))g.innerHTML='<img src="'+src+'" style="width:30px;height:30px;object-fit:contain;filter:drop-shadow(1px 2px 0 #0d0e18)">';});
 // большие картинки машин в карусели
 document.querySelectorAll('#peds .ped canvas').forEach((cv,i)=>{cv.dataset.hr='';cv.width=200;cv.height=100;cv.dataset.hr=1;});
 const own=CAR_ORDER.filter(k=>SAVE.cars[k].own);document.querySelectorAll('#peds .ped').forEach((el,i)=>{const k=own[i],cv=el.querySelector('canvas');if(k&&cv){cv.width=400;cv.height=200;cv.dataset.hr=1;try{drawCarTo(cv,k,lookUp(k,SEL.gtab||0),0.9,SEL.gtab||0);}catch(e){}}});
 const v=document.querySelector('#peds .ped.view');if(v){const P=v.parentNode;P.scrollLeft+=v.getBoundingClientRect().left-P.getBoundingClientRect().left-(P.clientWidth-v.offsetWidth)/2;} /* двигаем только ленту машин, а не весь экран */
}catch(e){console.warn(e);}};
addEventListener('resize',()=>{if(!$('garage').classList.contains('hide'))drawStage();});

/* ---------- выбор наклейки/оружия/водителя/шлема с живым превью ---------- */
const _op=openPicker;openPicker=function(kind,type,p){_op(kind,type,p);try{
 const pop=document.querySelector('#wpick .popin');let box=pop.querySelector('.pvbox');if(!box){box=document.createElement('div');box.className='pvbox';box.innerHTML='<canvas></canvas><div class="pvn"></div>';$('wpTitle').after(box);}
 const cv=box.querySelector('canvas'),nm=box.querySelector('.pvn');
 // список вариантов в том же порядке, что и карточки
 let keys=[];if(kind==='w')keys=[null].concat(GKEYS.filter(k=>SAVE.owned[k]));
 if(kind==='d')keys=Object.keys(DRIVERS).filter(k=>SAVE.drv[k]);if(kind==='a')keys=Object.keys(ACCS).filter(k=>SAVE.acc[k]);
 if(kind==='s')keys=['std'].concat(Object.keys(SKINS).filter(k=>SAVE.skn[k]&&k!=='std'));
 const ov=k=>kind==='w'?{g:k}:kind==='d'?{drv:k}:kind==='a'?{acc:k}:{skin:k};
 const show=(k,label)=>{const r=cv.getBoundingClientRect();cv.width=Math.max(300,Math.round(r.width*1.5));cv.height=Math.max(120,Math.round(r.height*1.5));cv.dataset.hr=1;try{drawCarTo(cv,type,lookUp(type,p,ov(k)),1.2,p);}catch(e){}nm.textContent=label||'';};
 const cards=[...document.querySelectorAll('#wpgrid .wcard')];
 cards.forEach((el,i)=>{const k=keys[i];if(k===undefined)return;const label=(el.querySelector('.nm')||{}).textContent;
  const pv=()=>{cards.forEach(c=>c.classList.remove('pv'));el.classList.add('pv');show(k,label);};
  el.addEventListener('pointerenter',pv);el.querySelector('canvas').addEventListener('click',pv);el.querySelector('.nm')&&el.querySelector('.nm').addEventListener('click',pv);
  const cv2=el.querySelector('canvas');cv2.width=208;cv2.height=104;cv2.dataset.hr=1;try{if(kind==='d'||kind==='a'){const c=cv2.getContext('2d');c.clearRect(0,0,208,104);drawHeadUI(c,104,58,32,PCOL[p],false,kind==='d'?k:SAVE.look[p].d,kind==='a'?k:SAVE.look[p].a);}else drawCarTo(cv2,type,lookUp(type,p,ov(k)),0.6,p);}catch(e){}});
 const cur=cards.find(c=>c.classList.contains('eq'));requestAnimationFrame(()=>{if(cur)cur.dispatchEvent(new Event('pointerenter'));else show(undefined);});
}catch(e){console.warn(e);}};

/* ---------- мультиплеер: красивое меню выбора ---------- */
})();
