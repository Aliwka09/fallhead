/* ===== FALL HEAD — СОРЕВНОВАНИЕ (27.12.2026) =====
 Серия до 3 или до 5 побед: каждый матч — новый режим и новая карта. Счёт серии, кубок, реванш, счёт личных встреч и награда.
 СЕТЬ НЕ ТРОНУТА: состояние серии лежит в G.sr и приезжает гостю внутри обычного снимка боя; «Дальше» и «Реванш» гостя — старое сообщение 'again'; следующий матч — старый netAgain. */
(function(){
const U=s=>s.replace(/(-?(?:\d+\.\d+|\d+|\.\d+))u(?![\w%])/g,(a,n)=>'calc('+n+'*var(--u))').replace(/(-?(?:\d+\.\d+|\d+|\.\d+))r(?![\w%])/g,(a,n)=>'calc('+n+'*var(--r))');
const M='assets/modes/',ICN={classic:M+'duel.png',ball:M+'ball.png',koth:M+'flag.png',time:M+'hourglass.png',crown:M+'crown.png',stars:M+'shoot.png',bomb:M+'bomb.png',arms:M+'arms.png',chal:'assets/ui/p_shock.png'};
const NM=k=>FH_MODES.MNAME[k]||'',NEWM=['crown','stars','bomb','arms'],ALL=[...NEWM,'classic','ball','koth','time'];
/* карты, где режиму просторно и не мешает лава в центре */
const POOL={crown:['moon','canyon','valley','ny_village','city','ny_square','dragon','gym','ice','hill'],stars:['moon','canyon','valley','ny_village','city','ny_square','dragon','gym','ice','metro'],bomb:['moon','canyon','valley','ny_village','city','ny_square']};
const esc=s=>String(s).replace(/[<>&"]/g,''),shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const aName=k=>(ARENAS[k]&&ARENAS[k].name)||'',snd=(n,v)=>{try{uiSnd(n,v||.45);}catch(e){}};
const host=()=>window.NET&&NET.on&&NET.role==='host',guest=()=>!!(G&&G.net&&G.net.role==='guest');

/* ---------- личные встречи: у каждого на своём телефоне ---------- */
if(!SAVE.vid){SAVE.vid=Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);save();}
if(!SAVE.vs||typeof SAVE.vs!=='object')SAVE.vs={};
/* свой номер едет другу вместе с описанием машины — как суперсилы футбола: поменял имя, а счёт остался */
{const _pl=playerLoadout;playerLoadout=function(type,p){const o=_pl(type,p);if(!p)o.vid=SAVE.vid;return o;};}
function pal(mk){const P=window.NET&&NET.peer;if(!P)return null;const v=P.lo&&P.lo.vid,n=String(P.name||'ДРУГ').slice(0,14),k=v&&v!==SAVE.vid?'i'+v:'n'+n;let r=SAVE.vs[k];
 if(!r&&mk){const L=Object.keys(SAVE.vs);if(L.length>=20)delete SAVE.vs[L.sort((a,b)=>(SAVE.vs[a].t||0)-(SAVE.vs[b].t||0))[0]];r=SAVE.vs[k]={n,g:[0,0],s:[0,0],t:0};}if(r)r.n=n;return r||{n,g:[0,0],s:[0,0],t:0};}
const recTxt=r=>!r||!(r.g[0]+r.g[1])?'Вы ещё не играли — самое время начать счёт!':'Счёт встреч с '+esc(r.n)+': <b>'+r.g[0]+' : '+r.g[1]+'</b>'+(r.s[0]+r.s[1]?' · серии <b>'+r.s[0]+' : '+r.s[1]+'</b>':'');

/* ---------- награда: каждая следующая серия за день приносит меньше, потом ноль; одна серия — одна награда ---------- */
const PAY={w:[100,60,40,20,10],l:[40,25,15,10],b:[50,30,20,10]};
function day(){const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();}
function purse(){const d=day();let r=SAVE.srw;if(!r)r=SAVE.srw={d:0,w:0,l:0,b:0,id:''};if(d>r.d){r.d=d;r.w=r.l=r.b=0;}return r;} // часы назад не помогут: день сбрасывается только вперёд
function reward(S,k){const r=purse();if(r.id===S.id)return 0;r.id=S.id;const n=Math.round((PAY[k][r[k]]||0)*(S.n>3?1.5:1));r[k]++;if(n)SAVE.coins+=n;save();return n;}

/* ---------- серия ---------- */
let CS=null,arm=0;
function playlist(N){let L=shuf(NEWM).slice(0,1),last='';const rest=shuf(ALL.filter(k=>k!==L[0]));L=L.concat(rest);while(L.length<N)L=L.concat(shuf(ALL).filter((k,i)=>i||k!==L[L.length-1]));
 const used=[];return L.slice(0,N).map(k=>{let a=k==='ball'?'soccer':k==='koth'?'koth':'';if(!a){let P=(POOL[k]||ARENA_KEYS).filter(x=>ARENA_KEYS.includes(x));if(!P.length)P=ARENA_KEYS;const F=P.filter(x=>!used.includes(x));a=pickR(F.length?F:P);used.push(a);}last=a;return {k,m:a};});}
window.FH_srAttach=g=>{if(arm&&CS)g.sr=CS;};
function launch(f){const S=CS,P=S.pl[S.i];S.rd=[0,0];S.nx=0;const bak=SEL.arena;SEL.gm=P.k;SEL.arena=P.m;arm=1;try{f();}finally{arm=0;SEL.arena=bak;saveSel();}}
function begin(n,net){CS={id:Math.random().toString(36).slice(2,10),n,w:[0,0],i:0,pl:playlist(2*n-1),r:[],dn:0,nx:0,rd:[0,0],net:net?1:0};const r=net&&pal();CS.wh=r?r.n:'';
 if(net){hide('menu');hide('popg');launch(netHostStart);if(!(G&&G.sr===CS))CS=null;}else{hide('modes');launch(()=>startGame('bot'));}}
const _na=netAgain;
function next(){if(!CS||!G)return;if(CS.dn){const n=CS.n,net=CS.net;if(net){CS=null;const o=newS(n,1);CS=o;launch(_na);}else{CS=newS(n,0);hide('over');launch(()=>startMatch(false));}return;}
 if(CS.net)launch(_na);else{hide('over');paused=false;launch(()=>startMatch(false));}}
function newS(n,net){const r=net&&pal();return {id:Math.random().toString(36).slice(2,10),n,w:[0,0],i:0,pl:playlist(2*n-1),r:[],dn:0,nx:0,rd:[0,0],net,wh:r?r.n:''};}
/* гость нажал «Дальше» / «Реванш» — отмечаем готовность; обычный матч — как раньше */
netAgain=function(){if(G&&G.sr&&host()){if(CS&&G.state==='end'){CS.rd[1]=1;if(CS.dn&&!CS.rd[0])snd('ui_open',.4);ready();}return;}return _na.apply(this,arguments);};
/* дальше, реванш и выход решает только хозяин комнаты (просьба 27.12) */
function ready(){if(CS&&CS.rd[0])next();}
function press(){if(guest())return;SFX.click();if(!G||!G.sr||G.state!=='end')return;{CS.rd[0]=1;if(!CS.net)CS.rd[1]=1;ready();}paint();}
/* отсчёт до следующего матча ведёт хозяин; пока друг свернул игру или связь рвётся — ждём */
let mine=0,lt=0;setInterval(()=>{const n=performance.now(),dt=Math.min(1,(n-lt)/1000);lt=n;document.documentElement.classList.toggle('insr',!!(G&&G.sr&&!G.demo));
 if(!G||!G.sr||G.state!=='end')return;if(!guest()&&CS&&G.sr===CS&&!CS.dn&&!CS.net&&!document.hidden){CS.nx=Math.max(0,CS.nx-dt);if(CS.nx<=0){next();return;}}
 paint();},250);

/* ---------- конец матча ---------- */
const _me=matchEnd;matchEnd=function(){const g=G,live=g&&!g.demo,was=live&&g.state;_me.apply(this,arguments);if(!live||G!==g||g.state!=='end')return;if(was==='end'&&!guest())return;
 try{done(g);}catch(e){console.warn('серия',e);}};
function done(g){const me=netMe(),sc=g.score||[0,0],wi=sc[0]>sc[1]?0:1,S=g.sr,pv=g.net&&pal(true);let r=pv;mine=0;info=null;
 if(r){r.g[wi===me?0:1]++;r.t=Date.now();}
 if(!S){OV.classList.remove('duo');if(r){save();note(recTxt(r));}return;}
 if(!guest()){S.w[wi]++;S.r.push(wi);S.i++;S.dn=S.w[wi]>=S.n?1:0;S.nx=9;S.rd=[0,0];}
 let coins=0;if(S.dn){const win=wi===me;if(r)r.s[win?0:1]++;coins=g.net?reward(S,win?'w':'l'):win?reward(S,'b'):0;}
 save();info={S,wi,me,sc:sc.slice(),coins,gm:g.gm,rec:g.net?recTxt(r):'',dn:S.dn};build();try{refreshMain();}catch(e){}}

/* ---------- экран между матчами и кубок ---------- */
const OV=$('over'),box=document.createElement('div');box.id='duo';OV.appendChild(box);let info=null;
const nt=document.createElement('div');nt.id='vsNote';$('resP').appendChild(nt);
function note(h){nt.innerHTML=h;}
{const _sh=show;show=function(id){if(id==='over'){OV.classList.toggle('duo',!!(G&&G.sr));nt.innerHTML='';}return _sh(id);};}
function face(i,cls){const c=G.cars&&G.cars[i];return '<div class="dsd '+cls+'"><canvas width="170" height="170" data-f="'+i+'"></canvas><b>'+esc(pname(i))+'</b><div class="dps">'+Array.from({length:info.S.n},(_,k)=>'<i class="'+(k<info.S.w[i]?'on':'')+'"></i>').join('')+'</div></div>';}
function build(){const I=info,S=I.S,w=I.wi,mode=NM(I.gm),lose=(G.net||G.mode==='bot')&&w!==I.me;OV.classList.add('duo');box.className=S.dn?'fin':'mid';
 if(!S.dn){const P=S.pl[S.i];box.innerHTML='<div class="dt">СЕРИЯ ДО '+S.n+' ПОБЕД</div><div class="drow">'+face(0,w===0?'win':'')+'<div class="dsc"><em>'+S.w[0]+'</em><u>:</u><em class="r">'+S.w[1]+'</em></div>'+face(1,w===1?'win':'')+'</div><div class="dres">'+esc(mode)+' '+I.sc[0]+' : '+I.sc[1]+' — выигрывает <b style="color:'+(w?'#ff9a8c':'#8cc4ff')+'">'+esc(pname(w))+'</b></div>'+
   '<div class="dnx"><img src="'+ICN[P.k]+'"><div><small>'+(Math.max(...S.w)===S.n-1?(S.w[0]===S.w[1]?'РЕШАЮЩИЙ МАТЧ!':'МАТЧ ЗА КУБОК!'):'ДАЛЬШЕ')+'</small><b>'+NM(P.k)+'</b><span>'+esc(aName(P.m))+'</span></div></div><div class="dbt"><button class="pxbtn blu2" data-a="menu">Меню</button><button class="pxbtn grn2" data-a="go"></button></div><div class="drd"></div>';}
 else{const ct=(G.cars[w]&&G.cars[w].type)||'';box.innerHTML='<div class="dcup"><i class="dray"></i><img src="'+M+'trophy.png"></div><div class="dfin"><div class="dt">'+(lose?'КУБОК У СОПЕРНИКА':G.mode==='bot'||G.net?'КУБОК ТВОЙ!':'ПОБЕДИТЕЛЬ СЕРИИ')+'</div><div class="dwn"><canvas width="170" height="170" data-f="'+w+'"></canvas><div><b>'+esc(pname(w))+'</b><div class="dsc"><em>'+S.w[0]+'</em><u>:</u><em class="r">'+S.w[1]+'</em></div></div></div><div class="dhist">'+S.r.map((x,i)=>'<span class="'+(x?'r':'b')+'"><img src="'+ICN[S.pl[i].k]+'"></span>').join('')+'</div>'+
   (I.rec?'<div class="drec">'+I.rec+'</div>':'')+'<div class="dcn">'+(I.coins?'<img src="assets/ui/coin.png">+'+I.coins:(lose&&!G.net)?'Почти! Попробуй ещё раз':'Награды за серии на сегодня закончились')+'</div><div class="dbt"><button class="pxbtn blu2" data-a="menu">Меню</button><button class="pxbtn grn2" data-a="go"></button></div><div class="drd"></div></div>';}
 box.querySelectorAll('canvas[data-f]').forEach(cv=>{const i=+cv.dataset.f,c=G.cars&&G.cars[i];if(c)try{drawHeadUI(cv.getContext('2d'),85,94,54,PCOL[i],false,c.drv,c.acc);}catch(e){}});
 box.querySelector('[data-a=menu]').onclick=()=>{SFX.click();toMenu();};box.querySelector('[data-a=go]').onclick=press;paint();}
function paint(){if(!info||!G||!G.sr||G.state!=='end'||OV.classList.contains('hide'))return;const S=G.sr,b=box.querySelector('[data-a=go]'),r=box.querySelector('.drd');if(!b)return;const me=guest()?1:0,my=S.rd[me]||(guest()&&mine),fo=S.rd[1-me];
 const t=S.dn?'Реванш':G.net?'Дальше':'Дальше · '+Math.ceil(S.nx);if(b.textContent!==t)b.textContent=t;b.classList.toggle('wait',!!my);
 const q='';if(r.textContent!==q)r.textContent=q;}

/* ---------- выход ---------- */
{const _tm=toMenu;toMenu=function(){if(CS&&!CS.net)CS=null;info=null;return _tm.apply(this,arguments);};$('toMenu1').onclick=()=>toMenu();$('toMenu2').onclick=()=>toMenu();}
{const _nl=netLost;netLost=function(){const S=G&&G.sr,un=S&&!S.dn&&S.net&&(S.w[0]||S.w[1]);const r=_nl.apply(this,arguments);CS=null;info=null;if(un)setTimeout(()=>toast('Серия остановилась на счёте '+S.w[0]+' : '+S.w[1]),900);return r;};}
/* бой на сервере (?srv=1, выключен) новых режимов и серий не знает — их считает телефон хозяина, как и всё сейчас */
{const _ss=window.srvStart;if(_ss)window.srvStart=function(){if(arm||(window.FH_duel&&FH_duel.MY[SEL.gm]))return false;return _ss.apply(this,arguments);};}

/* ---------- комната с другом ---------- */
const tile=(k,cls)=>'<button class="pxbtn '+cls+' wmode" data-k="'+k+'"><img src="'+ICN[k]+'"><span>'+NM(k)+'</span></button>';
{const _nl=netLobby;netLobby=function(){const r=_nl.apply(this,arguments),W=document.querySelector('#popgIn .wmodes');if(!W||W.dataset.d||!host())return r;W.dataset.d=1;const S=CS&&CS.net&&!CS.dn&&CS.wh===(pal()||{}).n?CS:null;if(!S)CS=null;
  const P=$('popgIn');P.classList.add('dlob');const sub=[...P.querySelectorAll('.wsub')].pop();if(sub)sub.innerHTML=recTxt(pal());
  const top=document.createElement('div');top.className='dtop'+(S?' two':'');top.innerHTML='<img src="'+M+'trophy.png"><div class="dtx"><b>СОРЕВНОВАНИЕ</b><span>Каждый матч — новый режим и карта</span></div>'+(S?'<button class="pxbtn grn2" data-c="1">Продолжить '+S.w[0]+' : '+S.w[1]+'</button>':'')+'<button class="pxbtn yel2" data-n="3">До 3 побед</button><button class="pxbtn yel2" data-n="5">До 5 побед</button>';W.before(top);
  W.innerHTML=[...NEWM.map(k=>tile(k,'pur2')),...['classic','ball','koth','time','chal'].map(k=>tile(k,'navy'))].join('');
  top.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{SFX.click();begin(+b.dataset.n,true);});const c=top.querySelector('[data-c]');if(c)c.onclick=()=>{SFX.click();hide('popg');hide('menu');launch(netHostStart);};
  W.querySelectorAll('.wmode').forEach(b=>b.onclick=()=>{SFX.click();CS=null;const k=b.dataset.k;if(k==='chal'){W.innerHTML=FH_MODES.CHALS.map(x=>'<button class="pxbtn pur2 wmode" data-c="'+x.k+'"><span>'+x.n+'</span></button>').join('');W.querySelectorAll('.wmode').forEach(z=>z.onclick=()=>{SFX.click();SEL.chal=z.dataset.c;SEL.gm='chal';hide('popg');openMaps('net');});return;}SEL.gm=k;hide('popg');openMaps('net');});
  return r;};}
{const _p=popg;popg=function(h){$('popgIn').classList.remove('dlob');return _p(h);};}
{const _gw=netGuestWait;netGuestWait=function(){const r=_gw.apply(this,arguments),p=$('popgIn'),e=p&&p.querySelector('.wsub');if(e&&window.NET&&NET.on&&NET.peer&&!p.querySelector('.dgr')&&/выбирает/.test(p.textContent)){const d=document.createElement('div');d.className='wsub dgr';d.innerHTML=recTxt(pal());e.after(d);}return r;};}

/* ---------- друг видит, что выбирает хозяин, но сам не нажимает ---------- */
const VIEW=['classic','ball','koth','time','chal'];let LOB={};
const say2=o=>{if(host()&&window.NET&&NET.on){LOB=o;netSend(Object.assign({t:'lob'},o));}};
{const _nl=netLobby;netLobby=function(){const r=_nl.apply(this,arguments);if(host()&&document.querySelector('#popgIn .wmodes'))say2({});return r;};}
{const _om=openMaps;openMaps=function(m){const r=_om.apply(this,arguments);if(m==='net')say2({k:SEL.gm,c:SEL.gm==='chal'?SEL.chal:'',m:SEL.arena});return r;};}
document.addEventListener('click',e=>{if(!host()||!e.target.closest)return;const w=e.target.closest('#popgIn .wmode');if(w&&w.dataset.k==='chal')say2({k:'chal'});if(e.target.closest('#maps')&&mapMode==='net')setTimeout(()=>{if(!$('maps').classList.contains('hide')&&SEL.arena!==LOB.m)say2({k:SEL.gm,c:LOB.c,m:SEL.arena});},30);},true);
{const _m=netOnMsg;netOnMsg=function(m){if(m&&m.t==='lob'){NET.lastRx=performance.now();if(NET.role==='guest'){LOB=m;look();}return;}if(m&&m.t==='again'&&host())return;/* реванш и «Дальше» — только у хозяина */if(m&&m.t==='lobby')LOB={};return _m.apply(this,arguments);};}
function look(){const P=$('popgIn'),g=P&&P.querySelector('.dview');if(!g)return;g.querySelectorAll('.wmode').forEach(b=>{const on=b.dataset.k===LOB.k;b.classList.toggle('sel',on);b.classList.toggle('off',!!LOB.k&&!on);});
 const nm=esc(NET.peer&&NET.peer.name||'Друг'),h=P.querySelector('.dwho');if(h){const c=LOB.c&&FH_MODES.CHALS.find(x=>x.k===LOB.c),t=!LOB.k?nm+' выбирает режим…':'<b>'+NM(LOB.k)+(c?' · '+esc(c.n):'')+'</b> — '+(LOB.m?'карта: <b>'+(LOB.m==='random'?'случайная':esc(aName(LOB.m)))+'</b>':nm+' выбирает карту…');if(h.innerHTML!==t)h.innerHTML=t;}}
{const _gw=netGuestWait;netGuestWait=function(){const r=_gw.apply(this,arguments),P=$('popgIn'),e=P&&P.querySelector('.wsub');if(!e||!(window.NET&&NET.on)||P.querySelector('.dview')||!/выбирает/.test(P.textContent))return r;
 P.classList.add('dlob');e.className='wsub dwho';e.textContent='';const d=document.createElement('div');d.className='wmodes dview';d.innerHTML=[...NEWM.map(k=>tile(k,'pur2')),...VIEW.map(k=>tile(k,'navy'))].join('');const q=P.querySelector('.dgr')||e;q.after(d);look();return r;};}
/* итоги у друга: без кнопок. Если хозяин надолго пропал — через 40 секунд появится выход, чтобы не застрять */
const wt=document.createElement('div');wt.className='dwait';OV.appendChild(wt);let endAt=0;
setInterval(()=>{const g=guest()&&G&&G.net&&!G.demo&&!OV.classList.contains('hide');if(!g){endAt=0;if(OV.classList.contains('gwt'))OV.classList.remove('gwt','gwx');return;}if(!endAt){endAt=performance.now();wt.textContent='Ждём: '+(NET.peer&&NET.peer.name||'друг')+' выбирает — дальше или выход';}
 OV.classList.add('gwt');OV.classList.toggle('gwx',performance.now()-endAt>40000);},100);
{const st=document.createElement('style');st.textContent='#over .dwait{display:none;position:absolute;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;padding:7px 18px;border-radius:12px;background:#0d0e18e6;color:#fff;font:800 15px FHInter,system-ui,sans-serif;white-space:nowrap}#over.gwt .dwait{display:block}#over.gwt #again,#over.gwt [data-a=go]{display:none!important}#over.gwt:not(.gwx) #toMenu2,#over.gwt:not(.gwx) [data-a=menu]{display:none!important}#popgIn .dview{pointer-events:none}#popgIn .dview .wmode.sel{filter:brightness(1.25);outline:3px solid #ffd23f;outline-offset:1px}#popgIn .dview .wmode.off{opacity:.45}';document.head.appendChild(st);}

/* ---------- окно «Режимы»: вкладка «Соревнование» ---------- */
const mo=$('modes'),bar=mo.querySelector('.topbar'),tabs=document.createElement('div');tabs.className='dtabs';tabs.innerHTML='<button data-t="0">Соревнование</button><button data-t="1">Все режимы</button>';bar.insertBefore(tabs,bar.querySelector('.sp'));
const pn=document.createElement('div');pn.className='dpan';mo.appendChild(pn);let tab=0,N0=SAVE.srN===5?5:3;
function setTab(t){tab=t;mo.classList.toggle('dl0',!t);tabs.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===t));if(!t)panel();else FH_modeGo(null);}
function panel(){const L=Object.values(SAVE.vs).filter(r=>r.g&&r.g[0]+r.g[1]).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,3),R=purse(),nx=PAY.w[R.w]||0;
 pn.innerHTML='<div class="dbig"><div class="dhd"><img src="'+M+'trophy.png"><div><b>КТО КОГО?</b><span>Серия матчей: каждый раз новый режим и новая карта. Победителю — кубок'+(nx?' и '+Math.round(nx*(N0>3?1.5:1))+' монет':'')+'.</span></div></div>'+
  '<div class="dseg"><button data-n="3" class="'+(N0===3?'on':'')+'">До 3 побед</button><button data-n="5" class="'+(N0===5?'on':'')+'">До 5 побед</button></div>'+
  '<div class="dgo"><button class="pxbtn grn2" data-v="net">С другом</button><button class="pxbtn yel2" data-v="bot">С ботом</button></div>'+
  '<div class="dseg s"><span>Бот:</span>'+['Лёгкий','Средний','Сложный'].map((x,i)=>'<button data-b="'+i+'" class="'+(SEL.diff===i?'on':'')+'">'+x+'</button>').join('')+'</div>'+
  '<div class="dvs">'+(L.length?L.map(r=>'<div><b>'+esc(r.n)+'</b><i>'+r.g[0]+' : '+r.g[1]+'</i><small>'+(r.s[0]+r.s[1]?'кубки '+r.s[0]+' : '+r.s[1]:'')+'</small></div>').join(''):'<p>Сыграй с другом — здесь появится ваш общий счёт</p>')+'</div></div>'+
  '<div class="dnew">'+NEWM.map(k=>'<button data-m="'+k+'"><img src="'+ICN[k]+'"><b>'+NM(k)+'</b></button>').join('')+'</div>';
 pn.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{N0=SAVE.srN=+b.dataset.n;save();snd('ui_toggle',.4);panel();});pn.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{SEL.diff=+b.dataset.b;saveSel();snd('ui_toggle',.4);panel();});
 pn.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{snd('ui_tab',.35);setTab(1);FH_modeGo(b.dataset.m);});
 pn.querySelector('[data-v=bot]').onclick=()=>{SFX.click();begin(N0,false);};pn.querySelector('[data-v=net]').onclick=()=>{hide('modes');show('menu');openWifi();};}
tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{snd('ui_tab',.35);setTab(+b.dataset.t);});
{const _o=openModes;openModes=function(){const r=_o.apply(this,arguments);setTab(0);return r;};}

const st=document.createElement('style');st.textContent=U(`
html.insr #pzAgain{display:none!important}
#duo{display:none}#over.duo #resP{display:none!important}
#over.duo #duo{display:flex;position:relative;z-index:2;color:#fff;font-family:FHInter,system-ui,sans-serif;font-weight:900;text-align:center;text-shadow:2u 2u 0 #0d0e18}#over.duo .ovfx{z-index:3;pointer-events:none}
#duo.mid{flex-direction:column;align-items:center;gap:4u;width:min(640u,94%)}
#duo .dt{font-size:25u;font-style:italic;color:#ffd23f;letter-spacing:1px}
#duo .drow{display:flex;align-items:center;justify-content:space-between;width:100%}
#duo .dsd{display:flex;flex-direction:column;align-items:center;flex:1 1 0;min-width:0}#duo .dsd canvas{width:74u;height:74u}#duo .dsd.win canvas{filter:drop-shadow(0 0 9u #ffd23f)}#duo .dsd b{font-size:19u;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#duo .dps{display:flex;gap:5u;margin-top:4u}#duo .dps i{width:26u;height:26u;background:url(assets/hud/star_e.png) center/contain no-repeat}#duo .dps i.on{background-image:url(assets/hud/star_y.png)}
#duo .dsc{display:flex;align-items:center;gap:10u;font-size:76u;line-height:1;font-style:italic}#duo .dsc em{color:#7fb6ff}#duo .dsc em.r{color:#ff7a7a}#duo .dsc u{text-decoration:none;font-size:.7em}
#duo .dres{font-size:15u}#duo .dnx{display:flex;align-items:center;gap:12u;background:#17163f;border:3u solid #0d0e18;border-radius:14u;padding:6u 22u 6u 12u;text-align:left;box-shadow:inset 0 0 0 2u #ffffff26}
#duo .dnx img{width:58u;height:58u;object-fit:contain}#duo .dnx small{display:block;font-size:13u;color:#ffd23f}#duo .dnx b{display:block;font-size:23u;line-height:1.05}#duo .dnx span{font-size:14u;opacity:.85}
#duo .dbt{display:flex;gap:12u;justify-content:center;margin-top:3u}#duo .dbt .pxbtn{font-size:19u;min-height:46u;padding:6u 24u}#duo .dbt .pxbtn.wait{opacity:.6}#duo .drd{font-size:14u;color:#b8ff9a}#duo .drd:empty{display:none}
#duo.fin{align-items:center;gap:20u;justify-content:center;width:96%}
#duo .dcup{position:relative;width:250u;height:250u;flex:0 0 auto;display:flex;align-items:center;justify-content:center}#duo .dcup img{position:relative;width:216u;animation:duoCup .7s cubic-bezier(.2,1.6,.4,1) both}@keyframes duoCup{0%{transform:scale(0) rotate(-25deg)}100%{transform:none}}
#duo .dray{position:absolute;inset:-14%;border-radius:50%;background:radial-gradient(#ffd23f88,transparent 66%)}
#duo .dfin{display:flex;flex-direction:column;align-items:center;gap:6u;min-width:0;max-width:430u}#duo.fin .dt{font-size:29u;white-space:nowrap}#duo .dwn{display:flex;align-items:center;gap:10u}#duo .dwn canvas{width:88u;height:88u}#duo .dwn b{font-size:22u}#duo .dwn .dsc{font-size:46u;justify-content:center}
#duo .dhist{display:flex;gap:4u}#duo .dhist span{width:34u;height:34u;border-radius:8u;border:2u solid #0d0e18;display:flex;align-items:center;justify-content:center}#duo .dhist .b{background:#2f6fd6}#duo .dhist .r{background:#d63c3c}#duo .dhist img{width:26u;height:26u;object-fit:contain}
#duo .drec{font-size:14.5u;background:#0d0e18aa;border-radius:9u;padding:3u 12u}#duo .drec b,#vsNote b,#popgIn .wsub b{color:#ffd23f}#duo .dcn{font-size:19u;display:flex;align-items:center;gap:6u}#duo .dcn img{height:28u}
#vsNote{font:900 14u FHInter,system-ui,sans-serif;color:#fff;text-align:center;text-shadow:1u 1u 0 #0d0e18}#vsNote:empty{display:none}
#popgIn.dlob{max-width:96vw!important;width:min(760u,96%)}#popgIn.dlob .wbig{font-size:19u;margin:2u}#popgIn.dlob .wsub{margin:2u;font-size:13u}
#popgIn .dtop{display:flex;align-items:center;gap:8u;background:linear-gradient(#5a3fd0,#33208a);border:3u solid #0d0e18;border-radius:13u;padding:5u 9u;margin:5u 0;box-shadow:inset 0 0 0 2u #ffd23f88}#popgIn .dtop>img{height:56u}#popgIn .dtx{flex:1;text-align:left;min-width:0}#popgIn .dtx b{display:block;font-size:20u;color:#ffd23f}#popgIn .dtx span{font-size:12.5u;font-weight:700}#popgIn .dtop .pxbtn{font-size:14.5u;min-height:46u;padding:4u 11u;flex:0 0 auto}
#popgIn .dtop.two .dtx b{font-size:15u}#popgIn .dtop.two .dtx span{display:none}#popgIn.dlob .wmodes{display:grid!important;grid-template-columns:repeat(12,1fr);gap:6u;margin:5u 0}#popgIn.dlob .wmode{grid-column:span 3;flex-direction:row!important;justify-content:center;min-width:0!important;padding:4u 5u!important;height:54u;font-size:13u!important;gap:5u!important;line-height:1.05}#popgIn.dlob .wmode img{width:38u!important;height:38u!important}#popgIn.dlob .wmode span{min-width:0;white-space:normal!important}
#popgIn.dlob .wmode:nth-child(n+5){grid-column:auto/span 4}#popgIn.dlob .wmode:nth-child(n+8){grid-column:auto/span 6}
#modes .dtabs{display:flex;gap:6u;margin-left:8u}#modes .dtabs button{font:900 15u FHInter,system-ui,sans-serif;color:#fff;background:#23264f;border:3u solid #0d0e18;border-radius:10u;padding:0 14u;min-height:44r;height:44u;text-shadow:1u 1u 0 #0d0e18}#modes .dtabs button.on{background:#ffc21f;color:#2a1600;text-shadow:none}
#modes .dpan{display:none}#modes.dl0 .mwrap{display:none!important}#modes.dl0 .dpan{display:flex;flex:1;min-height:0;gap:10u;padding:4u 10u 8u;color:#fff;font-family:FHInter,system-ui,sans-serif;font-weight:900;align-items:stretch;justify-content:center}
#modes .dbig{flex:1.15 1 0;max-width:470u;display:flex;flex-direction:column;justify-content:space-evenly;gap:5u;background:linear-gradient(170deg,#5a3fd0,#2a1c6a 60%,#17143f);border:3u solid #0d0e18;border-radius:16u;padding:8u 12u;box-shadow:inset 0 0 0 2.5u #ffd23faa,0 6u 0 #0d0e18}
#modes .dhd{display:flex;align-items:center;gap:10u}#modes .dhd img{height:84u}#modes .dhd b{display:block;font-size:29u;font-style:italic;color:#ffd23f;text-shadow:2u 2u 0 #0d0e18}#modes .dhd span{font-size:13.5u;line-height:1.2;font-weight:700;display:block}
#modes .dseg{display:flex;gap:5u;align-items:center}#modes .dseg button{flex:1;font:900 15u FHInter,system-ui,sans-serif;color:#fff;background:#1b1a4a;border:2.5u solid #0d0e18;border-radius:9u;min-height:40r;height:40u}#modes .dseg button.on{background:#ffc21f;color:#2a1600}#modes .dseg.s button{font-size:13u;height:36u}#modes .dseg span{font-size:13u}
#modes .dgo{display:flex;gap:8u}#modes .dgo .pxbtn{flex:1;font-size:20u;min-height:52u}
#modes .dvs{display:flex;flex-direction:column;gap:3u;font-size:13.5u}#modes .dvs div{display:flex;gap:8u;align-items:center;background:#0d0e1877;border-radius:7u;padding:2u 9u}#modes .dvs b{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#modes .dvs i{font-style:normal;color:#ffd23f;font-size:16u}#modes .dvs small{font-size:12u;opacity:.85}#modes .dvs p{margin:0;text-align:center;opacity:.85}
#modes .dnew{flex:1 1 0;max-width:400u;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8u}#modes .dnew button{position:relative;font:inherit;color:#fff;border:3u solid #0d0e18;border-radius:14u;background:linear-gradient(#4a3cb8,#221a63);box-shadow:inset 0 0 0 2u #ffffff2e,0 5u 0 #0d0e18;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3u;padding:5u;min-height:0;overflow:hidden}#modes .dnew img{flex:1 1 0;min-height:0;max-width:82%;object-fit:contain}#modes .dnew b{font-size:15.5u;text-shadow:2u 2u 0 #0d0e18;line-height:1.05}
`);document.head.appendChild(st);
window.FH_series={begin,next,get cs(){return CS;},pal,reward,purse,playlist,recTxt,get info(){return info;}};
})();
