/* ===== FALL HEAD — ЗАДАНИЯ =====
 Раньше уровень задания считался от всего, что сделано за всю игру: наиграл 200 боёв — и жми «Забрать» пятнадцать раз подряд.
 Теперь: каждый день 4 новых задания, счёт с нуля, награда за каждое — ОДИН раз. Сделал все — приз дня. Плюс «Достижения»: после награды счёт следующего уровня тоже идёт с нуля. */
(function(){
const U='assets/ui2/',A='assets/ui/',M='assets/modes/';
/* [счётчик, текст, [сколько по дням], монеты, картинка, кристаллы] */
const POOL=[['kos','Попади сопернику по голове',[6,8,10,12],40,A+'boom.png'],['wins','Выиграй бои',[2,3,4],45,M+'cup.png'],['matches','Сыграй бои',[3,4,5],30,U+'i_pad.png'],['flips','Сделай сальто в воздухе',[3,4,6],35,A+'nitro.png'],
 ['maps','Сыграй на разных картах',[3,4],40,A+'multi.png'],['goals','Забей голы в футболе',[3,5],45,M+'ball.png'],['shots','Ударь оружием',[10,15,20],35,'assets/wpn/cannon.png'],['clean','Победи и не пропусти ни одного удара',[1],60,A+'star.png'],
 ['hardWins','Победи сложного бота',[1,2],0,U+'i_bot2.png',2],['pvp','Сыграй с другом',[1,2],45,U+'i_duo.png'],['mode','Выиграй в любом особом режиме',[1],50,M+'cup.png'],['nitro','Проедь на нитро, секунд',[15,25,40],30,A+'nitro.png']];
const ACH=[['kos','Удары по голове',[25,50,100,200],60],['wins','Победы над ботом',[10,20,40,80],80],['matches','Сыгранные бои',[20,40,80,150],60],['flips','Сальто',[15,30,60,120],50],['pvp','Бои с другом',[5,10,20,40],80],['hardWins','Победы над сложным ботом',[3,6,12,25],0,3],['goals','Голы',[10,25,50,100],60],['buys','Покупки в магазине',[2,4,8,12],50]];
const val=k=>SAVE.stats[k]||0,rnd=(s)=>{let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return()=>{x=(x*1103515245+12345)>>>0;return(x>>>8)/16777216;};};
const imgOf=k=>(POOL.find(p=>p[0]===k)||[])[4]||A+'shop.png';
/* новый день — новые задания */
function daily(){const d=today();if(!SAVE.dq||SAVE.dq.d!==d){const r=rnd(d+(SAVE.name||'')),old=(SAVE.dq&&SAVE.dq.l||[]).map(q=>q.k),P=POOL.slice(),L=[];
  while(L.length<4&&P.length){const i=Math.floor(r()*P.length),q=P.splice(i,1)[0];if(old.includes(q[0])&&P.length>5-L.length&&r()<.6)continue;L.push({k:q[0],n:q[2][Math.floor(r()*q[2].length)],b:val(q[0]),g:0});}
  SAVE.dq={d,l:L,all:0,m:[]};save();}return SAVE.dq;}
function ach(){if(!SAVE.ach)SAVE.ach={};let ch=0;for(const a of ACH)if(!SAVE.ach[a[0]]){SAVE.ach[a[0]]={l:0,b:val(a[0])};ch=1;}if(ch)save();return SAVE.ach;}
const dDone=q=>Math.min(q.n,Math.max(0,val(q.k)-q.b)),aT=(a,l)=>a[2][Math.min(l,a[2].length-1)]*(l>=a[2].length?1+l-a[2].length+1:1);
const any=()=>{const D=daily(),H=ach();return D.l.some(q=>!q.g&&dDone(q)>=q.n)||(!D.all&&D.l.every(q=>q.g))||ACH.some(a=>val(a[0])-H[a[0]].b>=aT(a,H[a[0]].l));};
questReady=any;window.FH_quests={daily,ach,any,POOL,ACH};
/* ---- окно ---- */
let tab=0;const left=()=>{const n=new Date(),e=new Date(n);e.setHours(24,0,0,0);const m=Math.max(1,Math.round((e-n)/60000));return Math.floor(m/60)+' ч '+m%60+' мин';};
const row=(img,t,v,n,state,rew,id)=>'<div class="qrow q2'+(state===1?' qdone':'')+(state===2?' qgot':'')+'"><div class="qic"><img src="'+img+'"></div><div class="qmid"><div class="qtt">'+t+'</div><div class="qbar"><i style="width:'+Math.round(100*Math.min(1,v/n))+'%"></i><b>'+(state===2?'Готово':Math.min(v,n)+' / '+n)+'</b></div></div>'+
 (state===2?'<div class="qok">✔</div>':'<button class="pxbtn '+(state===1?'grn2':'navy')+'" data-w="'+id+'">'+(state===1?'Забрать ':'')+rew+'</button>')+'</div>';
const R=(c,g)=>g?g+'<img src="assets/ui/gem.png">':c+'<img src="assets/ui/coin.png">';
openQuests=function(quiet){if(!quiet)SFX.click();const D=daily(),H=ach();let h='<div class="ribbon"><img class="uii" src="'+U+'i_quest.png">ЗАДАНИЯ</div><div class="qtabs"><button class="qtb'+(tab?'':' on')+'" data-t="0">На сегодня</button><button class="qtb'+(tab?' on':'')+'" data-t="1">Достижения</button><span>'+(tab?'После награды счёт начинается заново':'Новые задания через '+left())+'</span></div><div class="qlist2">';
 if(!tab){D.l.forEach((q,i)=>{const p=POOL.find(x=>x[0]===q.k);if(!p)return;const v=dDone(q);h+=row(p[4],p[1],v,q.n,q.g?2:v>=q.n?1:0,R(p[3]+(q.n>p[2][0]?10:0),p[5]),'d'+i);});
  const c=D.l.filter(q=>q.g).length;h+=row(A+'chest.png','Выполни все четыре — приз дня',c,4,D.all?2:c>=4?1:0,R(0,5),'a');}
 else ACH.forEach((a,i)=>{const q=H[a[0]],n=aT(a,q.l),v=Math.max(0,val(a[0])-q.b);h+=row(imgOf(a[0]),a[1]+' <span class="qlv">ур. '+(q.l+1)+'</span>',v,n,v>=n?1:0,R(a[3]+q.l*20,a[4]?a[4]+Math.min(q.l,5):0),'h'+i);});
 popg(h+'</div><button class="pxbtn red2" style="padding:6px 22px" onclick="closePop()">Закрыть</button>');
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(+b.dataset.t===tab)return;tab=+b.dataset.t;try{uiSnd('ui_tab',.4);}catch(e){}openQuests(true);});
 document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>claim(b.dataset.w));};
let lock=0;
function claim(id){const n=performance.now();if(n-lock<250)return;lock=n;const D=daily(),H=ach(),no=()=>{toast('Ещё не выполнено');try{uiSnd('ui_err',.35);}catch(e){}};let c=0,g=0;
 if(id==='a'){if(D.all)return;if(!D.l.every(q=>q.g))return no();D.all=1;g=5;}
 else if(id[0]==='d'){const q=D.l[+id.slice(1)],p=q&&POOL.find(x=>x[0]===q.k);if(!p||q.g)return;if(dDone(q)<q.n)return no();q.g=1;if(p[5])g=p[5];else c=p[3]+(q.n>p[2][0]?10:0);}
 else{const a=ACH[+id.slice(1)],q=H[a[0]];if(val(a[0])-q.b<aT(a,q.l))return no();if(a[4])g=a[4]+Math.min(q.l,5);else c=a[3]+q.l*20;q.l++;q.b=val(a[0]);}
 SAVE.coins+=c;SAVE.gems+=g;save();try{uiSnd('ui_reward',.45);}catch(e){}toast('+'+(g?g+' 💎':c+' 🪙'));openQuests(true);try{refreshMain();}catch(e){}}
$('openQuests').onclick=()=>{tab=0;openQuests();};
/* ---- новые счётчики: только картинка и счёт, на бой и сеть не влияют ---- */
{const _g=window.useGadget;if(_g)useGadget=function(car){const cd=car&&car.cd;const r=_g.apply(this,arguments);if(car&&!car.bot&&G&&!G.demo&&!G.pred&&car.cd>cd&&car.idx===netMe())stat('shots',1);return r;};}
{const _m=matchEnd;matchEnd=function(){const live=G&&!G.demo,g=G,D=live&&daily();_m.apply(this,arguments);if(!live)return;try{const me=netMe(),sc=g.score||[0,0],win=sc[me]>sc[1-me];
  if(!D.m)D.m=[];const mk=g.A&&g.A.key;if(mk&&!D.m.includes(mk)){D.m.push(mk);stat('maps',1);}if(g.gm==='ball')stat('goals',sc[me]|0);if(win&&!sc[1-me])stat('clean',1);if(win&&g.gm&&g.gm!=='classic')stat('mode',1);save();}catch(e){}};}
{let acc=0;const _u=update;update=function(dt){_u.apply(this,arguments);if(G&&G.cars&&!G.demo&&!G.pred&&G.state==='play'&&!paused){const c=G.cars[netMe()];if(c&&!c.bot&&c.nOn){acc+=dt||0;if(acc>=1){acc-=1;stat('nitro',1);}}}};}
const st=document.createElement('style');st.textContent=`.qtabs{display:flex;align-items:center;gap:6px;margin:0 0 5px;flex-wrap:wrap}.qtabs span{margin-left:auto;font-size:13px;font-weight:800;color:#ffd23f;text-shadow:1px 1px 0 #0d0e18}
.qtb{font:900 14px FHInter,system-ui,sans-serif;color:#fff;background:#23264f;border:3px solid #0d0e18;border-radius:8px;padding:7px 14px;min-height:40px;text-shadow:1px 1px 0 #0d0e18}.qtb.on{background:#ffc21f;color:#2a1600;text-shadow:none}
.q2 .qlv{background:#7ee35a}.qgot{opacity:.62}.qok{flex:0 0 78px;text-align:center;font:900 28px system-ui;color:#7ee35a;text-shadow:2px 2px 0 #0d0e18}`;document.head.appendChild(st);
try{daily();ach();}catch(e){console.warn('задания',e);}
})();
