/* ===== FALL HEAD — ГЛАВНОЕ МЕНЮ =====
 Картинка-герой на весь экран, внизу один ряд: гараж, магазин, задания, награды, сундуки, режимы и большая «Играть». Над рядом — звёздная дорожка: бей по голове, копи звёзды, забирай призы. */
(function(){
const m=$('menu');if(!m)return;m.classList.add('m2');
const N='\\s*(-?[\\d.]+)u',U=s=>s.replace(new RegExp('font-size:'+N,'g'),(a,n)=>'font-size:max('+n+'u,11r)').replace(/(-?(?:\d+\.\d+|\d+|\.\d+))u(?![\w%])/g,(a,n)=>'calc('+n+'*var(--u))').replace(/(-?(?:\d+\.\d+|\d+|\.\d+))r(?![\w%])/g,(a,n)=>'calc('+n+'*var(--r))');
const mid=m.querySelector('.mmid'),bot=m.querySelector('.mbot'),cols=mid.querySelectorAll('.mcol'),L=cols[0],R=cols[1],mk=(c,p)=>{const d=document.createElement('div');d.className=c;p&&p.appendChild(d);return d;};
/* ряд маленьких плиток */
const tiles=mk('mtiles');['openGarage','openShop','openQuests','openCal','openChest','openDaily'].forEach(id=>{const b=$(id);if(!b)return;b.classList.remove('bb','side','blu2');b.classList.add('mtile','navy');tiles.appendChild(b);});
L.appendChild($('logo'));
const duo=mk('mduo'),mo=$('openModes'),mu=$('openMulti'),pl=$('play1');[mo,mu].forEach(b=>b&&duo.appendChild(b));
const go=mk('mgo2');go.appendChild($('mapChip'));go.appendChild(pl);bot.innerHTML='';bot.append(tiles,duo,go);
{const c=$('mapChip');[...c.childNodes].forEach(n=>{if(n.nodeType===3)n.textContent=n.textContent.replace(/БОТ:\s*/,'');});const u=c.querySelector('u');if(u){if(u.previousSibling)u.previousSibling.textContent=' ✎';u.remove();}
 [...c.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim()){const s=document.createElement('span');s.textContent=n.textContent;if(/·/.test(n.textContent))s.className='sep';n.replaceWith(s);}});}
/* длинное название карты: сначала шрифт чуть мельче, потом прячем сложность — троеточия не будет */
let chK='';function chip(){const c=$('mapChip'),a=$('mArena');if(!c.clientWidth)return;const k=a.textContent+$('mDiff').textContent+innerWidth+window.FH_u;const ov=()=>a.scrollWidth>a.clientWidth+1||c.scrollWidth>c.clientWidth+1;if(k===chK&&!ov())return;chK=k;c.classList.add('nofit');c.classList.remove('nod','two');const go=()=>{c.style.fontSize='';const f=parseFloat(getComputedStyle(c).fontSize),min=Math.max(f*.78,10.6/(window.UK||1));for(let z=f;ov()&&z>min;)c.style.setProperty('font-size',(z=Math.max(min,z*.94)).toFixed(1)+'px','important');return !ov();};if(!go()){c.classList.add('nod');if(!go())c.classList.add('two');}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{chK='';chip();});
{const d=$('openDaily'),w=document.createTreeWalker(d,4);let q=0,n;const Z=[];while(n=w.nextNode())if(n.textContent.trim()&&n.textContent.trim()!=='!')Z.push(n);Z.forEach(x=>{x.textContent=q++?'':'Подарок';});d.querySelectorAll('br').forEach(b=>b.remove());}
/* ---- звёздная дорожка ---- */
const T=[{n:5,c:50,i:'assets/ui/c2.png'},{n:12,box:1,i:'assets/ui/chest.png'},{n:20,c:120,i:'assets/ui/c4.png'}],MAX=20;
const S=()=>{if(!SAVE.trk||typeof SAVE.trk.n!=='number')SAVE.trk={n:0,g:0};return SAVE.trk;};
const tr=mk('strk');tr.innerHTML='<div class="stbar"><i></i><span class="stst"><img src="assets/ui/star.png"><b></b></span>'+T.map((t,i)=>'<button class="stp" data-i="'+i+'" style="left:'+(100*t.n/MAX)+'%"><img src="'+t.i+'"><b>'+(t.c?'+'+t.c:'Сундук')+'</b><em>'+t.n+'</em></button>').join('')+'</div>';m.insertBefore(tr,bot);
function lay(){const s=S(),n=Math.min(MAX,s.n);tr.querySelector('.stbar i').style.width=100*n/MAX+'%';const b=tr.querySelector('.stst b');if(b.textContent!==String(s.n))b.textContent=s.n;tr.querySelectorAll('.stp').forEach((e,i)=>{const got=!!(s.g&(1<<i)),can=!got&&s.n>=T[i].n;e.classList.toggle('got',got);e.classList.toggle('can',can);});}
function take(i){const s=S(),t=T[i];if(s.g&(1<<i))return;if(s.n<t.n){toast('Нужно звёзд: '+t.n+'. Звезда — за каждый удар по голове');try{uiSnd('ui_err',.35);}catch(e){}return;}
 s.g|=1<<i;const fin=()=>{if(s.g===7){s.n=Math.max(0,s.n-MAX);s.g=0;}save();refreshMain();};if(t.c){SAVE.coins+=t.c;try{uiSnd('ui_reward',.45);}catch(e){}toast('+'+t.c+' 🪙');fin();}else{fin();FH_roll(false,'Звёздный сундук',()=>refreshMain());}}
tr.querySelectorAll('.stp').forEach(b=>b.onclick=()=>take(+b.dataset.i));
{const _s=stat;stat=function(k,n){_s.apply(this,arguments);if(k==='kos')S().n=Math.min(99,S().n+n);};}
{const _r=refreshMain;refreshMain=function(){_r.apply(this,arguments);const n=$('chestN');if(n&&n.innerHTML!=='Сундук'){n.innerHTML='Сундук';n.dataset.h='Сундук';}lay();chip();};}
/* ---- фон: одна картинка, рисуется один раз ---- */
const ny=()=>!!document.querySelector('#menu .nydeco'),im=new Image();let ok=0,sig='';im.onload=()=>{ok=1;sig='';};im.src='assets/menu/'+(ny()?'bg_ny':'bg')+'.jpg';const old=window.FH_menuFrame;
window.FH_menuFrame=function(now){if(!ok){old&&old(now);return;}const s=cv.width+'x'+cv.height;const c=lctx;if(s===sig&&(fcountM++%20))return;sig=s;const w=cv.width,h=cv.height,k=Math.max(w/im.naturalWidth,h/im.naturalHeight),W0=im.naturalWidth*k,H0=im.naturalHeight*k;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=true;c.drawImage(im,(w-W0)/2,(h-H0)*.12,W0,H0);const g=c.createLinearGradient(0,h*.62,0,h);g.addColorStop(0,'rgba(13,10,30,0)');g.addColorStop(1,'rgba(13,10,30,.72)');c.fillStyle=g;c.fillRect(0,h*.62,w,h*.38);};
let fcountM=0;
const st=document.createElement('style');st.textContent=U(`
html #menu.m2 .nytree,html #menu.m2 .nygifts,html #menu.m2 .nydrift,html #menu.m2 .nyg{display:none!important}
html #menu.m2{background:none!important}html #menu.m2::before,html #menu.m2::after{opacity:0!important}
html #menu.m2 .mmid{flex:1 1 0;padding:2u 7u 0;align-items:flex-start;justify-content:space-between;min-height:0}
html #menu.m2 .mcol{width:auto!important;flex:0 0 auto;justify-content:flex-start}
html #menu.m2 #logo{height:min(118u,30*var(--vh))!important;width:auto;max-width:none;margin:2u 0 0 6u!important;animation:none;align-self:flex-start}
html #menu.m2 .nyof{width:104u;height:66u;flex:0 0 auto;margin:12u 4u 0 0}
html #menu.m2 .mbot{padding:0 6u 6u;gap:6u;align-items:flex-end;justify-content:space-between}
html #menu.m2 .mtiles{display:flex;gap:4u;align-items:flex-end;flex:1 1 auto;min-width:0}
html #menu.m2 .mtile{flex:1 1 0!important;width:auto!important;min-width:0;max-width:84u!important;height:70u!important;max-height:none!important;min-height:44r;flex-direction:column!important;justify-content:flex-end!important;gap:1u!important;text-align:center!important;font-size:min(11.5u,calc(1.42*var(--vw)))!important;letter-spacing:-.2px!important;padding:0 0 1u!important;overflow:visible!important;white-space:normal!important}
html #menu.m2 .mtile .ti .uii{width:37u!important;height:37u!important;margin-top:-6u}
html #menu.m2 .mtile .mtx{line-height:1}html #menu.m2 .mtile small{font-size:11.5u!important;position:static}
html #menu.m2 .mtile.nycap::before{height:20u!important;top:-6u!important;clip-path:none}
html #menu.m2 .badge{left:auto!important;right:-3u!important;top:-6u!important;width:19u;height:19u;font-size:12u}
html #menu.m2 .mduo,html #menu.m2 .mgo2,html #menu.m2 .mbot .bb{min-width:0!important}
html #menu.m2 .mduo{display:flex;flex-direction:column;gap:5u;flex:0 0 min(160u,calc(19*var(--vw)))}
html #menu.m2 .mduo .bb{height:44u!important;min-height:44r;width:100%!important;max-width:none!important;flex:0 0 auto!important;flex-direction:row!important;gap:3u!important;font-size:min(11.5u,calc(1.45*var(--vw)))!important;padding:0 2u!important;overflow:visible!important}
html #menu.m2 .mduo .bb .ti .uii{width:min(24u,calc(3*var(--vw)))!important;height:min(24u,calc(3*var(--vw)))!important}html #menu.m2 .mduo .bb.nycap::before{height:12u!important;top:-6u!important;background-size:100% 26u}html #menu.m2 .mduo .bb .ti{margin:0!important}
html #menu.m2 .bb.mm .nw{display:none}
html.roomy #menu.m2 .mbot .mduo .bb.side{font-size:min(11.5u,calc(1.45*var(--vw)))!important}html.roomy #menu.m2 .mbot .mduo .bb.side .ti .uii{width:22u!important;height:22u!important}
html #menu.m2 .nyof .nyos{width:44u!important;left:-14u!important;top:-9u!important;height:auto!important}html #menu.m2 .nyof .nyol{left:26u!important;right:2u!important;font-size:12.5u!important;text-align:center}html #menu.m2 .nyof small{left:26u!important;right:2u!important;text-align:center}
html #menu.m2 .mgo2{display:flex;flex-direction:column;gap:4u;flex:0 0 min(196u,calc(22.5*var(--vw)));align-items:stretch}
html #menu.m2 .mgo2 .bb.main{height:70u!important;width:100%!important;max-width:none!important;flex:0 0 auto!important;font-size:min(29u,calc(3.1*var(--vw)))!important}
html #menu.m2 .mapchip{position:relative!important;left:auto;bottom:auto!important;transform:none;font-size:max(10.3r,min(11.5u,calc(1.4*var(--vw))));padding:3u 4u;text-align:center;overflow:hidden}
html #menu.m2 .mapchip{display:flex;align-items:center;justify-content:center;gap:3u}html #menu.m2 .mapchip #mArena{overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}
html #menu.m2 .mapchip::before{display:none}
html #menu.m2 .strk{position:relative;flex:0 0 auto;margin:0 auto 9u;width:min(400u,56*var(--vw));height:62u;z-index:2}
html #menu.m2 .stbar{position:absolute;left:0;right:0;bottom:0;height:18u;background:#2a2e5ccc;border:2.5u solid #0d0e18;border-radius:6u;box-shadow:inset 0 2u 0 #ffffff22}
html #menu.m2 .stbar>i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#ffe680,#ffb21f 55%,#f09a10);border-radius:3u;transition:width .5s}
html #menu.m2 .stst{position:absolute;left:-20u;bottom:-10u;width:40u;height:40u;display:flex;align-items:center;justify-content:center}html #menu.m2 .stst img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2u 0 #0d0e18)}
html #menu.m2 .stst b{position:relative;font-size:15u;color:#fff;text-shadow:1.5u 1.5u 0 #0d0e18,-1u -1u 0 #0d0e18,1u -1u 0 #0d0e18,-1u 1u 0 #0d0e18}
html #menu.m2 .stp{position:absolute;bottom:17u;transform:translateX(-50%);width:58u;height:46u;border:0;padding:0;background:#14163acc;border-radius:7u;box-shadow:0 0 0 2u #0d0e18;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;color:#fff;font:900 11u FHInter,system-ui,sans-serif}
html #menu.m2 .stp:last-child{transform:translateX(-88%)}
html #menu.m2 .stp img{width:31u;height:29u;object-fit:contain;filter:drop-shadow(0 1.5u 0 #0d0e18)}html #menu.m2 .stp b{font-size:11u;text-shadow:1u 1u 0 #0d0e18;line-height:1.1}
html #menu.m2 .stp em{position:absolute;bottom:-17u;left:0;right:0;font-style:normal;font-size:11.5u;text-align:center;text-shadow:1u 1u 0 #0d0e18,-1u -1u 0 #0d0e18}
html #menu.m2 .stp.got{opacity:.5}html #menu.m2 .stp.got::after{content:"✔";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:26u;color:#7ee35a;text-shadow:2u 2u 0 #0d0e18}
html #menu.m2 .stp.can{background:#2f8a3acc;box-shadow:0 0 0 2u #0d0e18,0 0 0 4u #7ee35a;animation:bob 1.2s ease-in-out infinite}
html #menu.m2 .stp:last-child.can{animation:none}
`);document.head.appendChild(st);lay();
})();
