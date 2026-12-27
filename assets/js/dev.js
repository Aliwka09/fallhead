/* ===== FALL HEAD — режим разработчика =====
 Вход: открой «Настройки» и 7 раз быстро нажми на надпись «НАСТРОЙКИ».
 Пароль хранится только в виде хэша (window.DEV_KEY из devkey.js или на этом устройстве). */
async function devHash(p){let h=new TextEncoder().encode('fallhead#'+p);for(let i=0;i<4000;i++)h=new Uint8Array(await crypto.subtle.digest('SHA-256',h));return Array.from(h).map(b=>b.toString(16).padStart(2,'0')).join('');}
function devKey(){return window.DEV_KEY||localStorage.getItem('fh_devkey')||'';}
function devAll(){const S=SAVE;S.coins=999999;S.gems=999999;
 Object.keys(CARS).forEach(k=>{if(CAR_PRICE[k]){S.cars[k]=S.cars[k]||{own:false,lvl:1};S.cars[k].own=true;S.cars[k].lvl=5;}});
 Object.keys(GADGETS).forEach(k=>S.owned[k]=1);S.ug=S.ug||{};Object.keys(UPG).forEach(k=>S.ug[k]=UPG[k].max);
 Object.keys(DRIVERS).forEach(k=>S.drv[k]=true);S.acc=S.acc||{};Object.keys(ACCS).forEach(k=>S.acc[k]=true);S.skn=S.skn||{};Object.keys(SKINS).forEach(k=>S.skn[k]=true);}
function devOn(){if(SAVE.dev)return;const bak=JSON.parse(JSON.stringify(SAVE));delete bak.devBak;SAVE.devBak=bak;SAVE.dev=true;devAll();save();toast('🛠 Режим разработчика включён');try{refreshMain();}catch(e){}}
function devOff(){if(!SAVE.dev)return;const bak=SAVE.devBak;if(bak){const keep={name:SAVE.name,sound:SAVE.sound,music:SAVE.music,vol:SAVE.vol,shake:SAVE.shake,layout:SAVE.layout};SAVE=Object.assign(bak,keep);}SAVE.dev=false;delete SAVE.devBak;try{FH_giveOff();}catch(e){}save();toast('Режим разработчика выключен — прогресс возвращён');try{refreshMain();}catch(e){}}
/* небольшое преимущество: нитро тратится на 35% медленнее, способность заряжается быстрее */
{const _eq=window.W2equip;window.W2equip=function(car,up){if(_eq)_eq(car,up);if(SAVE.dev&&!car.bot&&G&&!G.demo&&(!G.net||car.idx===netMe())&&(G.mode!=='pvp'||G.net||car.idx===0)){car.devB=true;car.chargeU=(car.chargeU||1)*0.75;}};}
{const _ctl=window.W2ctl;window.W2ctl=function(car,dt){if(_ctl)_ctl(car,dt);if(car.devB&&car.boost&&car.nitro>0.03&&G.state==='play'){car.nitro=Math.min(1,car.nitro+dt/(1.7*car.d.nitro**0.5)*0.35);}};}
function devPop(){const has=!!devKey();
 popg('<div class="ribbon">🛠 РАЗРАБОТЧИК</div>'+(SAVE.dev?
  '<div class="sub">Режим разработчика включён: всё открыто, 999 999 монет и кристаллов.</div><button class="pxbtn grn2" style="padding:12px 24px;margin:8px" id="dvGift">Подарить монеты другу</button><br><button class="pxbtn red2" style="padding:10px 22px;margin:8px" id="dvOff">Выключить и вернуть прогресс</button><br>':
  (has?'<div class="sub">Введи пароль разработчика</div>':'<div class="sub">Пароль ещё не задан. Придумай пароль (минимум 6 знаков) и введи его 2 раза.<br>Игра скачает файл <b>fallhead_devkey.js</b> — напиши Claude «готов», и пароль заработает на всех устройствах.</div>')+
  '<input class="pxin" id="dvP" type="password" placeholder="пароль" style="margin:6px;font-size:18px;width:240px"><br>'+(has?'':'<input class="pxin" id="dvP2" type="password" placeholder="ещё раз" style="margin:6px;font-size:18px;width:240px"><br>')+
  '<button class="pxbtn grn2" style="padding:10px 26px;margin:6px" id="dvGo">'+(has?'Войти':'Сохранить пароль')+'</button><br>')+
  '<button class="pxbtn navy" style="padding:8px 18px" onclick="closePop()">Закрыть</button>');
 if($('dvGift'))$('dvGift').onclick=()=>FH_give();
 if($('dvOff'))$('dvOff').onclick=()=>{devOff();closePop();};
 if($('dvGo'))$('dvGo').onclick=async()=>{const p=$('dvP').value;if(!has){if(p.length<6){toast('Минимум 6 знаков');return;}if(p!==$('dvP2').value){toast('Пароли не совпадают');return;}
   const h=await devHash(p);localStorage.setItem('fh_devkey',h);const blob=new Blob(['window.DEV_KEY="'+h+'";\n'],{type:'text/javascript'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fallhead_devkey.js';document.body.appendChild(a);a.click();a.remove();
   toast('Пароль сохранён!');devOn();closePop();return;}
  const h=await devHash(p);if(h===devKey()){devOn();closePop();}else{toast('Неверный пароль');try{uiSnd('ui_err',0.4);}catch(e){}}};}
{let n=0,t=0;const rb=document.querySelector('#settings .ribbon');if(rb)rb.addEventListener('pointerdown',()=>{const now=Date.now();n=now-t<700?n+1:1;t=now;if(n>=7){n=0;hide('settings');devPop();}});}
