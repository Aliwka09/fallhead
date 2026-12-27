/* ===== FALL HEAD — крупный интерфейс под любой экран =====
 Все размеры здесь в единицах «u» (см. uiscale.js): на телефоне 1u ≈ 1 точка экрана, поэтому
 44u — кнопка под палец, 13u — читаемый текст. Настройка «Размер меню» меняет саму единицу u.
 «r» — ровно одна точка экрана. Записи вида 12u / 3r превращаются в calc() функцией U. */
(function(){
const A='assets/ui2/';
const N='(\\d+\\.\\d+|\\d+)u(?![\\w%])';
// даже при «Размер меню: Меньше» текст не мельче 11 точек, а кнопки не меньше 44
const U=s=>s.replace(new RegExp('font-size:'+N,'g'),(m,n)=>+n<11?m:'font-size:max('+n+'u,11.2r)').replace(new RegExp('([;{]|min-)(width|height):'+N,'g'),(m,a,p,n)=>+n>=44&&+n<52?a+p+':max('+n+'u,44r)':m).replace(/(-?(?:\d+\.\d+|\d+|\.\d+))u(?![\w%])/g,(m,n)=>'calc('+n+'*var(--u))').replace(/(-?(?:\d+\.\d+|\d+|\.\d+))r(?![\w%])/g,(m,n)=>'calc('+n+'*var(--r))');
const st=document.createElement('style');st.id='ui4';st.textContent=U(`
/* ---------- общее: рамки кнопок тоньше, область касания не меньше 44 ---------- */
html .topbar{padding:3u 6u!important;gap:6u!important;align-items:center;flex:0 0 auto;z-index:3}
html .topbar .pxbtn,html .w4h .pxbtn{height:44u;min-height:44r;box-sizing:border-box;padding:0 10u!important;font-size:14u!important;border-width:7u 9u 10u!important;border-image-width:1!important;display:flex;align-items:center;justify-content:center;gap:6u;flex:0 0 auto;margin:0!important}
html .topbar .sq{width:48u;padding:0!important;font-size:22u!important}
html .topbar .stitle{font-size:16u!important;padding:0 8u!important}
html .topbar .stitle .uii,html .topbar .stitle img{height:22u;width:auto;margin:0}
html .topbar .pxbtn img{height:24u!important;width:auto;margin:0}
html .topbar .cur{height:40u;box-sizing:border-box;border-width:3u;border-radius:8u;padding:0 8u;gap:5u;font-size:15.5u;position:relative;box-shadow:inset 0 2u 0 #ffffff25,0 3u 0 #0d0e18;flex:0 0 auto}
html .topbar .cur b{min-width:0;white-space:nowrap}html .topbar .cur .ic .uii{width:21u;height:21u;display:block}
html .topbar .cur:has(.plus){padding-right:3u}
html .topbar .plus{width:30u!important;height:30u!important;min-height:0;padding:0!important;font-size:19u!important;border-width:5u!important;overflow:visible!important}
html .plus::before{content:"";position:absolute;inset:auto;left:50%;top:50%;width:46u!important;height:46u!important;min-width:44r;min-height:44r;transform:translate(-50%,-50%);pointer-events:auto}
html.narrow .topbar .stitle img,html.narrow .topbar .stitle .uii{display:none}
html .minilogo{display:none!important}

/* ---------- ГАРАЖ: слева характеристики, в центре машина и лента, справа крупное снаряжение ---------- */
html #garage:not(.hide){display:grid!important;grid-template:auto minmax(0,1fr) auto/minmax(0,186u) minmax(0,1fr) minmax(0,196u);grid-template-areas:"top top top" "info act wpn" "info peds wpn";gap:4u 7u;overflow:clip!important;padding:0}
html #garage>.topbar{grid-area:top}html #garage>.hint{display:none!important}
html #garage>.gpanel{display:contents!important}
html #garage .gpanel>.box{margin:0!important;border-width:13u!important;border-image-width:1!important;box-sizing:border-box;min-width:0!important;gap:3u;padding:0 1u!important}
html #garage #gInfo{grid-area:info;margin:0 0 5u 6u!important;overflow-y:auto;overflow-x:hidden;justify-content:space-evenly;scrollbar-width:none}
html #garage #gAct{grid-area:act;position:relative;display:flex!important;flex-direction:column;align-items:center!important;justify-content:flex-end!important;overflow:hidden}
html #garage #gWpn{grid-area:wpn;border:0!important;border-image:none!important;margin:0 6u 5u 0!important;padding:0!important;overflow:visible;display:flex;align-items:stretch!important}
html #garage .gbh{font-size:14u!important;padding:2u 18u 7u!important;margin:0!important;white-space:normal;line-height:1.05;overflow:visible;flex:0 0 auto}
html #garage #gWpn>.gbh{display:none}
html #garage #gInfo .gdesc{font-size:12u!important;line-height:1.15;opacity:.95}
html #garage .gst,html #garage .stat{font-size:12.5u!important;gap:6u;flex:0 0 auto}
html #garage .gst span,html #garage .stat span{flex:0 0 76u;overflow:visible;text-overflow:clip;opacity:1;width:auto}
html #garage .gst em{height:9u;border-radius:5u}html #garage .bar{height:9u;min-width:0;border-radius:5u}
html #garage #gInfo>div[style*="font-size:13px"]{font-size:13u!important;margin-top:0!important;line-height:1.1}
html #garage #gInfo>div[style*="font-size:13px"] img{width:20u!important;height:20u!important}
html #garage #gInfo>div[style*="font-size:11px"]{font-size:11.5u!important;line-height:1.15;opacity:.9!important}
html #garage #gAct>#gStage{flex:1 1 0!important;min-height:0!important}
html #garage #gAct>.gbh{position:absolute;top:-2u;left:50%;transform:translateX(-50%);z-index:2;font-size:13u!important;padding:1u 26u 6u!important;white-space:nowrap}
html #garage #gAct .gdesc,html #garage #gAct>div[style*="font-size:26px"]{display:none}
html #garage #gUp,html #garage #gBuy{flex:0 0 auto;height:44u;min-height:44r;padding:0 16u!important;font-size:16u!important;border-width:7u 9u 10u!important;border-image-width:1!important;display:flex;align-items:center;gap:5u}
html #garage #gUp img,html #garage #gBuy img{width:21u!important;height:21u!important;margin:0}
/* снаряжение: пять больших кнопок на всю высоту */
html #garage .gtiles{display:flex;flex-direction:column;gap:4u;flex:1 1 0;min-height:0;height:100%}
html #garage .gtile{flex:1 1 0;min-height:44r;max-height:76u;width:100%;box-sizing:border-box;padding:0 4u 0 2u!important;gap:8u;border-width:7u 9u 9u!important;border-image-width:1!important;overflow:hidden}
html #garage .gti{flex:0 0 auto!important;width:auto!important;height:100%!important;aspect-ratio:1/1;max-height:50u;min-height:32u;border-radius:8u;font-size:27u}
html #garage .gti img{width:88%!important;height:88%!important;object-fit:contain}
html #garage .gtile.lite .gtt small{display:none}html #garage .gtile.lite .gtt b{font-size:13.5u!important;line-height:1}
html.tight #garage>.topbar{padding:1u 6u!important}html.tight #garage:not(.hide){row-gap:2u}html.tight #garage .gtiles{gap:2u}html.tight #garage #gWpn{margin-bottom:2u!important}html.tight.uibig #garage>.topbar .pxbtn{height:max(38u,44r)}html.tight.uibig #garage>.topbar .cur{height:36u}
html.tight #garage #gAct>.gbh,html.tight #garage #gInfo .gdesc{display:none}html.tight #garage>div:has(>#peds){height:66u!important;min-height:44r}html.tight #garage .ped canvas{height:33u!important}html.tight #garage .ped .nmb{font-size:11u!important}html.tight #garage #gInfo .gst,html.tight #garage #gInfo .stat{font-size:12u!important}
html #garage #gStage .pod{max-height:96%;object-fit:contain;object-position:bottom}
html #garage .gtt{gap:1u}html #garage .gtt small{font-size:11.5u!important;line-height:1.05;opacity:.95;letter-spacing:.2u}
html #garage .gtt b{font-size:15u!important;line-height:1.05;white-space:normal;overflow:visible;text-shadow:1u 1u 0 #0d0e18aa;overflow-wrap:anywhere}
html #garage .gtile.gold .gtt b{text-shadow:none}
html #garage .gtg{font-size:22u;flex:0 0 auto}
/* лента машин */
html #garage>div:has(>#peds){grid-area:peds;display:flex;align-items:stretch;gap:4u;min-width:0;height:80u;margin-bottom:5u;order:0}
html #garage>div:has(>#peds)>.pxbtn{position:static!important;transform:none!important;width:44u!important;min-width:44r;height:auto!important;flex:0 0 auto;font-size:20u!important;border-width:7u 8u 10u!important;border-image-width:1!important}
html #garage>div:has(>#peds)>.pxbtn:active{filter:brightness(.85)}
html #garage>div:has(>#peds)>.pxbtn:first-child{order:0}html #garage #peds{order:1;flex:1 1 0;min-width:0;padding:0!important;gap:5u!important;align-items:stretch;justify-content:safe center;scroll-snap-type:x proximity}html #garage>div:has(>#peds)>.pxbtn:last-child{order:2}
html #garage .ped{width:124u!important;height:100%;box-sizing:border-box;border-width:8u!important;border-image-width:1!important;padding:0!important;transform:none!important;justify-content:flex-end;filter:brightness(.88);scroll-snap-align:center}
html #garage .ped.view{filter:none}
html #garage .ped canvas{position:absolute;left:0;right:0;top:1u;width:100%!important;height:46u!important;aspect-ratio:auto!important;object-fit:contain}
html #garage .ped .pl{display:none!important}
html #garage .ped .nmb{position:relative;font-size:12u!important;line-height:1;margin:0;text-transform:none;letter-spacing:0;white-space:normal;overflow:visible;text-align:center;text-shadow:1u 1u 0 #0d0e18,-1u 0 0 #0d0e18,0 -1u 0 #0d0e18,1u 0 0 #0d0e18}
html #garage .ped .lv{position:absolute;left:-3u;top:-3u;margin:0!important;transform:none;font-size:11u!important;line-height:1.1;padding:1u 4u;border-radius:5u;z-index:2;white-space:nowrap}
html #garage .ped.sel .lv{background:#2f8a19;color:#fff;text-shadow:1u 1u 0 #0d0e18}

/* ---------- ОКНА: заголовок и кнопки в одной строке сверху, содержимое — на всё остальное место ---------- */
html .popin.w4{display:flex!important;flex-direction:column;box-sizing:border-box;width:min(900u,100% - 8r)!important;max-width:none!important;max-height:calc(100% - 6r)!important;border-width:14u!important;border-image-width:1!important;padding:0 4u 2u!important;overflow:hidden!important;margin:0}
html .popin.w4.full{height:calc(100% - 6r)}
html .w4h{display:flex;align-items:center;gap:6u;flex:0 0 auto;margin:-3u 0 3u;position:relative;z-index:3}
html .w4h>.ribbon,html .w4h>.ttl{flex:0 1 auto;min-width:0!important;margin:0 auto!important;padding:3u 34u 9u!important;font-size:17u!important;line-height:1.05;white-space:nowrap;animation:none;transform:none;clip-path:none;letter-spacing:0;display:flex;align-items:center;justify-content:center;gap:6u;text-align:center}
html .w4h>.ribbon img,html .w4h>.ribbon .ico{width:22u!important;height:22u!important;flex:0 0 22u!important}
html .w4h .pxbtn{padding:0 12u!important}html .w4h .pxbtn img{height:22u!important;margin:0!important}
html .w4h .pxbtn[disabled]{opacity:.5}
html .w4c{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-width:thin;overscroll-behavior:contain}
html .w4 .sub,html .w4 .qhead{font-size:12.5u!important;line-height:1.2;margin:0 0 4u!important;opacity:.92;flex:0 0 auto}
html .w4 .sub .uii{width:16u;height:16u}
html .w4c .pxbtn{min-height:44u;box-sizing:border-box;border-width:7u 9u 10u!important;border-image-width:1!important;padding:0 8u!important;font-size:13.5u!important}

/* настройки */
html #settings .popin.w4{width:min(860u,100% - 8r)!important;height:min(100% - 6r,392u);text-align:left}
html #settings .w4c{display:grid;grid-template-columns:repeat(auto-fit,minmax(216u,1fr));grid-auto-rows:minmax(46u,64u);gap:4u 6u;align-content:start;grid-auto-flow:row dense}
html #settings .srow{margin:0!important;padding:0 3u!important;gap:7u;border-width:6u 8u!important;border-image-width:1!important;box-sizing:border-box;min-width:0;animation:none;cursor:default}
html #settings .srow:has(.fseg){grid-column:1/-1}
html #settings .srow:has(.tog){cursor:pointer}
html #settings .ico{width:28u!important;height:28u!important;flex:0 0 28u!important;filter:drop-shadow(1u 2u 0 #0d0e18)}
html #settings .w4h .ico{width:22u!important;height:22u!important;flex-basis:22u!important}
html #settings .stx{min-width:0}html #settings .stx b{font-size:14u!important;line-height:1.05;text-shadow:1u 1u 0 #0d0e18}
html #settings .stx small{display:none!important;font-size:11.5u!important;line-height:1.1;opacity:.85}
html #settings #volT,html:not(.tight) #settings #gfxT{display:block!important}
html #settings .tog{width:62u!important;height:44u!important;flex:0 0 62u;margin:-6u 0}
html #settings .tog i{width:62u!important;height:32u!important;top:6u!important;inset:6u auto auto 0!important}
html #settings .pxin{width:auto;flex:1 1 90u;min-width:0;height:44u;box-sizing:border-box;margin:-4u 0;font-size:16u!important;padding:0 8u;border-width:2u}
html #settings .srow:has(.pxin) .stx{flex:0 0 auto}
html .w4 .pxrange{width:auto!important;flex:1 1 100u;min-width:0;height:44u;margin:-5u 0;box-sizing:border-box;border-width:13u 8u;border-image-width:13u 8u;border-image-outset:0;touch-action:pan-y}
html .w4 .pxrange::-webkit-slider-thumb{width:32u;height:32u}
html #settings .srow:has(.pxrange) .stx{flex:0 0 74u}
html #settings .srow .sbtn{height:44u;min-height:44r;margin:-5u -4u -5u 0;font-size:13.5u!important;text-transform:none;letter-spacing:0;padding:0 6u!important;flex:0 0 auto}
html #settings .fseg{flex:1 1 auto!important;max-width:470u;gap:4u;margin:-4u 0}
html #settings .srow:has(.fseg) .stx{flex:1 1 104u}
html #settings .fseg button{flex:1 1 0;height:44u;min-height:44r;font-size:14u!important;padding:0 2u!important;border-width:2u;border-radius:8u;white-space:nowrap}

/* задания */
html .w4 .qlist2{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(300u,1fr))!important;gap:4u 6u!important;margin:0;min-width:0}
html .w4 .q2{padding:0 2u!important;gap:7u;border-width:6u 8u!important;border-image-width:1!important;min-height:56u!important;margin:0}
html .w4 .q2 .qic{flex:0 0 44u;height:44u;border-width:5u;border-image-width:1;box-sizing:border-box}html .w4 .q2 .qic img{width:30u;height:30u}
html .w4 .q2 .qtt{font-size:13u!important;line-height:1.1;white-space:normal;overflow:visible;text-shadow:1u 1u 0 #0d0e18}
html .w4 .q2 .qlv{font-size:11u!important;padding:0 5u;margin-left:5u;border-radius:5u;vertical-align:0;white-space:nowrap}
html .w4 .q2 .qbar{height:18u;margin-top:3u;border-width:4u 7u;border-image-width:1;box-sizing:border-box}html .w4 .q2 .qbar b{font-size:11.5u!important}
html .w4 .q2 .pxbtn{min-width:78u;font-size:14u!important;display:flex;align-items:center;justify-content:center;gap:4u;flex:0 0 auto;margin:-3u -3u -3u 0;padding:0 4u!important}
html .w4 .q2 .pxbtn img{height:19u;margin:0}
/* награды за вход */
html .w4 .cal{gap:5u;margin:2u 0;grid-template-columns:repeat(7,minmax(0,1fr))}
html .w4 .cday{min-width:0;padding:5u 1u 7u;border-width:2u;border-radius:9u;gap:3u;box-shadow:inset 0 0 0 1.5u #5b6bd0,0 3u 0 #0d0e18}
html .w4 .cday.big{margin:0;color:#fff}html .w4 .cday.now{animation:none}
html .w4 .cday .cdn{font-size:13u;text-shadow:1u 1u 0 #0d0e18}html .w4 .cday .ci{width:100%;height:78u}html .w4 .cday .ci img{width:74u!important;height:74u!important;max-width:100%}
html .w4 .cday .cam{font-size:18u}html .w4 .cday .cam .uii{width:20u;height:20u}html .w4 .cday .cok{width:26u;height:26u;font-size:16u;border-width:2u}
/* обвес и суперсилы */
html .w4 .adl,html .w4 .pwl{max-height:none!important;overflow:visible!important;margin:0;padding:0;min-width:0!important;display:grid;grid-template-columns:repeat(auto-fit,minmax(340u,1fr));gap:5u 6u}
html .w4 .adr,html .w4 .pwr{padding:3u 6u;gap:7u;border-width:2u;border-radius:10u;min-width:0}
html .w4 .adr>img,html .w4 .pwr>img{width:42u;height:42u;flex:0 0 42u}
html .w4 .adt,html .w4 .pwt{min-width:0}html .w4 .adt b,html .w4 .pwt b{font-size:14u!important;line-height:1.05;display:block}html .w4 .adt small,html .w4 .pwt small{font-size:11.5u!important;line-height:1.12;display:block}
html .w4 .adr .pxbtn,html .w4 .pwr .pxbtn{font-size:13u!important;min-width:0;padding:0 5u!important;flex:0 0 auto}
html .w4 .adr .pxbtn img,html .w4 .pwr .pxbtn img{height:17u;width:auto;margin:0}
html .w4 .adr.wide{grid-column:1/-1}html .w4 .adm{font-size:13u}html .w4 .adl>.sub{grid-column:1/-1}
/* сундук и бонус */
html .w4 .chestBig{width:min(170u,46*var(--vh));height:min(170u,46*var(--vh))}
html .w4 .rew{font-size:22u;min-height:0}
/* редакторы места */
html .w4 .w4c.ed{display:flex;flex-direction:column;align-items:center;overflow:hidden}
html .w4 .w4c.ed>.sub{align-self:stretch}
html .w4 .edv{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
html .w4 .edv canvas{border-width:2u!important;box-sizing:border-box}
html .w4 .w4c.ed:has(.stcars){display:grid;grid-template:auto minmax(0,1fr) auto/158u minmax(0,1fr);grid-template-areas:'s s' 'c v' 'c r';column-gap:7u;align-items:stretch}html .w4 .ed:has(.stcars)>.sub{grid-area:s}html .w4 .ed:has(.stcars)>.edv{grid-area:v;height:100%;overflow:hidden}html .w4 .ed:has(.stcars)>.srow{grid-area:r}
html .w4 .stcars{grid-area:c;min-height:0;flex-direction:column;overflow-x:hidden!important;overflow-y:auto!important;max-width:none;width:auto;margin:0;box-sizing:border-box;padding:0;gap:4u;touch-action:pan-y;scrollbar-width:none}
html .w4 .stc{flex:0 0 auto;width:100%;box-sizing:border-box;height:48u;min-width:76u;flex-direction:row;font-size:12u!important;gap:4u;padding:0 5u!important;display:flex;align-items:center}
html .w4 .stc canvas{width:50u!important;height:26u!important;flex:0 0 auto}html .w4 .stc span{font-size:12u!important;text-transform:none;max-width:74u;line-height:1;white-space:normal;text-align:left}
html .w4 .ed .srow{flex:0 0 auto;width:min(460u,100%);max-width:none!important;margin:4u auto 0!important;padding:0 2u!important;gap:6u;border-width:5u 8u!important;border-image-width:1!important;box-sizing:border-box;animation:none}
html .w4 .ed .srow .stx{flex:0 0 auto}html .w4 .ed .srow .stx b{font-size:14u}html .w4 .ed .srow .ico{width:22u;height:22u;flex-basis:22u;font-size:18u}
html .w4 .ed .srow .pxbtn{width:48u!important;height:44u!important;padding:0!important;font-size:22u!important;margin:-3u 0;flex:0 0 auto}
/* выбор оружия / водителя / наклейки / шлема: слева большая машина, справа крупные карточки */
html #wpick .popin.w4{width:min(1100u,100% - 8r)!important}
html #wpick .w4c{display:flex;gap:8u;overflow:hidden}
html #wpick .pvl{flex:0 0 36%;min-width:0;display:flex;flex-direction:column;gap:4u}
html #wpick .pvbox{flex:1 1 0;min-height:0;width:auto;height:auto;margin:0;border-width:11u;border-image-width:1;overflow:hidden}
html #wpick .pvbox canvas{position:absolute;inset:0;width:100%;height:100%}
html #wpick .pvbox .pvn{font-size:15u;bottom:0;text-shadow:1.5u 1.5u 0 #0d0e18,-1u -1u 0 #0d0e18}
html #wpick .pvacts{display:flex;flex-direction:column;gap:4u;flex:0 0 auto}
html.tight #wpick .pvacts{flex-direction:row}html.tight #wpick .pvacts .pxbtn{flex:1 1 0;min-width:0}
html #wpick .pvacts .pxbtn{width:100%;white-space:nowrap}
html #wpick .wgrid{flex:1 1 0;min-width:0;max-width:none!important;margin:0;padding:0 2u 4u;grid-template-columns:repeat(auto-fill,minmax(118u,1fr));gap:5u;overflow-y:auto;align-content:start;touch-action:pan-y;overscroll-behavior:contain;scrollbar-width:thin}
html #wpick .wcard{border-width:8u!important;border-image-width:1!important;padding:0!important;gap:2u;cursor:pointer;min-height:122u;box-sizing:border-box;justify-content:space-between}
html #wpick .wcard canvas{width:100%!important;height:54u!important;aspect-ratio:auto;object-fit:contain}
html #wpick .wcard .nm{font-size:12.5u;line-height:1.02;text-align:center;text-transform:none;text-shadow:1u 1u 0 #0d0e18,-1u 0 0 #0d0e18,0 -1u 0 #0d0e18}
html #wpick .wcard .pbtn{pointer-events:none;font-size:11.5u;padding:2u 0;border-width:2u;border-radius:6u;box-shadow:none;transform:none;text-shadow:1u 1u 0 #14141f;background:#0d0e18aa}
html #wpick .wcard.eq .pbtn{background:#2f8a19}
html #wpick .wcard.pv:not(.eq){border-image-source:url(${A}tile.png)!important}

/* ---------- МАГАЗИН ---------- */
html #shop .shopwrap{padding:2u 6u 5u;gap:6u}
html #shop .sgrid.one{grid-template-rows:minmax(0,1fr)}html.tight #shop .cat{border-width:4u 5u 5u!important}html.tight #shop .cat .ti .uii{width:22u!important;height:22u!important}
html.tight.uibig #shop .cats{grid-auto-rows:44u}html.tight.uibig #shop .cat{max-height:none}
html #shop .cats #sPw{grid-column:1/-1;width:auto;height:auto;min-height:44r;max-height:64u;box-sizing:border-box;padding:0!important;font-size:13.5u!important;text-transform:none;letter-spacing:0;justify-content:center;border-width:6u 8u 8u!important;border-image-width:1!important}html #shop .cats #sPw img{height:26u!important}
html #shop .cats{overflow-y:auto;overflow-x:hidden;scrollbar-width:none;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr);gap:4u!important;width:178u}
html #shop .cat{flex-direction:column;justify-content:center;height:auto!important;min-height:44r;max-height:84u;padding:0!important;gap:1u;font-size:11.5u!important;letter-spacing:0;text-transform:none;border-width:5u 6u 7u!important;border-image-width:1!important;line-height:1;text-align:center;text-shadow:1u 1u 0 #0d0e18,-1u 0 0 #0d0e18}
html #shop .cat .ti{font-size:0;line-height:0}html #shop .cat .ti .uii{width:27u;height:27u}html.nar3 #shop .stitle{display:none!important}html.tight #shop .pager .dots{gap:2u}html.tight #shop .pager .dots i{width:7u;height:7u}
html #shop .cat.on{border-image-source:url(${A}b_yel.png)!important}
html #shop .spanel{padding:4u;border-width:3u;border-radius:10u;box-shadow:inset 0 0 0 2u #0d0e18}
html #shop .sgrid{gap:5u}
html #shop .scard{padding:3u 4u 4u;border-width:2u;border-radius:8u;box-shadow:inset 0 0 0 2u #0d0e18;gap:2u}
html #shop .scard .nm{white-space:normal;font-size:13u!important;line-height:1.05;text-shadow:1u 1u 0 #0d0e18;text-transform:none;letter-spacing:0;max-width:100%}
html #shop .scard canvas{min-height:0!important;flex:1 1 0;height:0;width:96%;max-width:none;border-width:2u!important;margin:0;box-sizing:border-box}
html #shop .scard .ds{display:none;font-size:11u;line-height:1.05;margin:0;opacity:.9}html #shop .scard .ds .uii{width:14u;height:14u}
html #shop .sgrid.dsc .ds{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
html #shop .scard .stars{font-size:14u;line-height:1;text-shadow:1u 1u 0 #0d0e18}
html #shop .scard>.pxbtn:not(.edb){width:96%;min-height:44r;height:44u;box-sizing:border-box;font-size:14.5u!important;padding:0 2u!important;border-width:7u 9u 10u!important;border-image-width:1!important;flex:0 0 auto}
html #shop .scard>.pxbtn .uii{width:18u;height:18u}
html #shop .scard .selb{font-size:13u;padding:0 6u;height:34u;display:flex;align-items:center;border-radius:8u;background:#2f8a1999}
html #shop .scard:has(.edb) .selb{margin-left:50u;height:44u;font-size:12u;padding:0 4u}
html #shop .scard .tag{font-size:11u;top:20u;right:7u;padding:1u 5u;border-width:1.5u;border-radius:5u}
html #shop .scard .edb{left:4u;top:auto;bottom:4u;width:46u!important;height:46u!important;font-size:20u!important;border-width:7u!important;border-image-width:1!important}
html #shop .pager{margin:0;gap:5u;flex:0 1 auto}html #shop .pager .pxbtn{width:48u;height:44u;font-size:20u!important;padding:0!important}
html #shop .pager .dots{gap:4u}html #shop .pager .dots i{width:9u;height:9u;border-width:1.5u;box-sizing:border-box}

/* ---------- ВЫБОР КАРТЫ ---------- */
html #maps .nowp{border-width:7u 9u!important;border-image-width:1!important;font-size:12.5u!important;padding:0 4u;box-shadow:none;transform:none}html #maps .nowp b{font-size:12.5u}html #maps #mMode img{height:20u!important}
html #maps .mslide{padding:0 6u;gap:6u;max-width:1300u}
html #maps .marr{width:46u;min-width:44r;height:86u;flex:0 0 auto;font-size:22u;border-width:7u 8u 10u!important;border-image-width:1!important}
html #maps .mview{padding:7u 2u 5u;height:100%;box-sizing:border-box;display:flex;align-items:center}
html #maps .mtrack{gap:8u;transform:translateX(calc(var(--i,0) * -1 * (100% + 8u) / 3));width:100%;align-items:stretch;max-height:100%}
html #maps .mtrack .mcard{flex:0 0 calc((100% - 16u) / 3);padding:4u;border-width:2u;gap:2u;box-shadow:inset 0 0 0 2u #0d0e18,0 3u 0 #0d0e18}
html #maps .mcard.sel{transform:translateY(-2u);box-shadow:inset 0 0 0 2u #ffc83a,0 3u 0 #0d0e18,0 0 14u #ffc83a99}
html #maps .mcard canvas{border-width:2u;aspect-ratio:auto;height:min(15.5*var(--vw),35*var(--vh));object-fit:cover}
html #maps .mcard .nm{font-size:13.5u;line-height:1.05;text-transform:none;text-shadow:1u 1u 0 #0d0e18}html #maps .mcard .ds{font-size:11.5u;line-height:1.1;opacity:.92}
html.tight #maps .mcard canvas{height:calc(32*var(--vh))}html.tight.uibig #maps .mcard .ds{display:none}
html #maps .mchk{width:26u;height:26u;font-size:16u;border-width:2u;right:4u;top:4u}
html #maps .nynew{font-size:11u;padding:1u 6u;border-width:2u;left:4u;top:4u}
html #maps .mdots{margin:0;gap:5u;pointer-events:none}html #maps .mdots i{width:9u;height:9u;border-width:1.5u;box-sizing:border-box}
html.tight #maps .mdots{display:none}
html #maps .mfoot{padding:2u 6u 6u;gap:6u;flex-wrap:nowrap}html #maps .diffs{gap:5u}
html #maps .dcard{height:48u;min-height:44r;padding:0 5u 0 2u!important;gap:5u;border-width:7u 9u 10u!important;border-image-width:1!important;transform:none}
html #maps .dbot{width:28u!important;height:28u!important}html #maps .dcard b{font-size:13u;text-transform:none;text-shadow:1u 1u 0 #0d0e18}html #maps .dcard .dst{font-size:12u}
html #maps .dcard.on b{color:#fff}html #maps .dcard.on .dst{color:#fff;text-shadow:1u 1u 0 #0d0e18}
html #maps .mgo{height:52u;min-height:44r;padding:0 18u;font-size:20u;border-width:8u 10u 11u!important;border-image-width:1!important;display:flex;align-items:center}
html.narrow #maps .dst{display:none}

/* ---------- РЕЖИМЫ ---------- */
html #modes .mwrap{justify-content:space-evenly}
html #modes .mtrk{height:auto!important;flex:1 1 0;min-height:0;max-height:300u;margin:2u 0 6u}
html #modes .mcard{width:min(430u,64%)!important;margin-left:calc(min(430u,64%)/-2)!important;left:50%;border-width:3u;border-radius:14u;display:grid;grid-template-columns:34% 1fr;grid-template-rows:auto auto 1fr auto auto;column-gap:10u;justify-items:center;align-items:center;padding:7u 12u!important}
html #modes .mart{grid-column:1;grid-row:1/4;height:100%;min-height:0;max-height:none}html #modes .mart img{max-width:100%;max-height:120u}html #modes .mart canvas{object-fit:contain;max-width:100%}
html #modes .mcard h2{grid-column:2;margin:0;font-size:24u;text-shadow:2u 2u 0 #0d0e18;line-height:1.05;text-align:center}html #modes .mtag{grid-column:2;font-size:12u;padding:1u 7u}
html #modes .mdesc{grid-column:2;font-size:13.5u;margin:2u 0;line-height:1.18}
html #modes .mfeat{grid-column:1/3;gap:4u;margin-top:2u}html #modes .mfeat i{font-size:11.5u;padding:1u 6u;border-width:1.5u}html #modes .mbest{grid-column:1/3;font-size:13u;margin-top:2u}
html.tight.uibig #modes .mfeat{display:none}html.tight.uibig #modes .mdesc{font-size:12u}
html #modes .marrow{width:48u;min-width:44r;height:80u;font-size:22u;top:38%;border-width:7u 8u 10u!important;border-image-width:1!important}
html #modes .mdots{margin:0 0 3u;gap:5u}html #modes .mdots b{width:8u;height:8u}html #modes .mdots b.on{width:20u}
html #modes .mfoot2{padding:0 6u 6u;gap:6u;flex-wrap:nowrap}html #modes .mfoot2 .pxbtn{height:48u;min-height:44r;font-size:15u!important;padding:0 12u!important;border-width:7u 9u 10u!important;border-image-width:1!important;display:flex;align-items:center}
html #modes .mfoot2 .pxbtn img{height:24u;margin-right:5u}
html #modes .chals{gap:4u;margin:0 6u 4u;flex-wrap:nowrap}html #modes .chals button{height:44u;min-height:44r;font-size:12.5u;line-height:1.05;padding:0 7u;border-width:2u}

/* ---------- ГЛАВНОЕ МЕНЮ ---------- */
html #menu .mtop{padding:4u 7u 0;gap:6u;align-items:center}
html #menu .prof{min-width:0;padding:3u 12u 3u 3u;gap:7u;border-width:3u;border-radius:9u;height:48u;box-sizing:border-box}html #menu .prof canvas{width:36u;height:36u;border-width:2u;border-radius:7u}
html #menu .prof .nm{font-size:15.5u;line-height:1.1;text-shadow:1u 1u 0 #0d0e18;max-width:160u;overflow:hidden;text-overflow:clip;white-space:nowrap}html #menu .prof .lvr{font-size:12.5u;gap:6u;white-space:nowrap}html #menu .xpb{width:92u;height:10u;border-width:1.5u}
html #menu .cur{height:42u;box-sizing:border-box;border-width:3u;border-radius:9u;padding:0 4u 0 7u;gap:5u;font-size:16u;text-shadow:1u 1u 0 #0d0e18}html #menu .cur b{min-width:0;white-space:nowrap}html #menu .cur .ic .uii{width:22u;height:22u;display:block}
html #menu .plus{width:30u;height:30u;font-size:19u;border-width:5u!important;border-image-width:1!important}
html #menu .gear{width:48u;height:46u;min-width:44r;min-height:44r;border-width:7u!important;border-image-width:1!important}html #menu .gear .uii{width:28u;height:28u}
html #menu .mmid{padding:3u 7u 0;align-items:stretch}
html #menu .mcol{gap:5u;justify-content:center;min-height:0;width:104u}
html #menu .mtile{width:100%;height:auto;flex:1 1 0;min-height:44r;max-height:76u;box-sizing:border-box;font-size:12u!important;line-height:1;letter-spacing:0;padding:0 1u!important;gap:1u;border-width:7u 8u 9u!important;border-image-width:1!important;text-transform:none;text-shadow:1u 1u 0 #0d0e18,-1u 0 0 #0d0e18}
html #menu .mtile .ti{font-size:0;line-height:0}html #menu .mtile .ti .uii{width:34u;height:34u}html #menu .mtile.nycap .ti{margin-top:0}
html #menu .mtile small{font-size:12.5u;line-height:1.1}
html #menu .badge{width:20u;height:20u;font-size:13u;border-width:2u;top:-5u;right:-4u}
html #menu .mbot{padding:3u 7u 7u;gap:7u}
html #menu .bb{border-width:8u 10u 11u!important;border-image-width:1!important;box-sizing:border-box;letter-spacing:0}
html #menu .bb.side{height:64u;width:auto;flex:1 1 0;max-width:210u;font-size:15.5u!important;padding:0 2u!important}
html #menu .bb.main{height:74u;width:auto;flex:1.3 1 0;max-width:290u;font-size:27u!important;gap:8u;padding:0 4u!important}
html #menu .bb.side .ti{font-size:0;line-height:0}html #menu .bb .ti .uii{width:33u;height:33u}html #menu .bb.main .ti{font-size:32u}html #menu .bb.main .ti img.bi{height:34u;margin:0}
html #menu .bb.side.nycap .ti{margin-top:1u}
html #menu .mapchip{bottom:85u;font-size:12.5u;padding:4u 10u;border-width:2u;border-radius:8u}
html #menu .mapchip::before{content:"";position:absolute;left:0;right:0;bottom:0;height:44u;width:100%}
html #menu .mapchip .uii,html #menu .mapchip img{width:17u;height:17u}
html #menu .bb.mm .nw{font-size:11u;top:-5u;right:-3u;border-width:2u;border-radius:6u;padding:1u 5u;text-shadow:none}
html #menu .mtile.nycap::before{left:-5u;right:-5u;top:-7u;height:24u}html #menu .bb.side.nycap::before{left:-5u;right:-5u;top:-9u;height:26u}html #menu .bb.main.nycap::before{left:-5u;right:-5u;top:-10u;height:30u}
html #menu .nyof{width:100%;height:auto;flex:1 1 0;min-height:44r;max-height:76u;margin:0;border-width:7u 8u 9u;border-image-width:1}
html #menu .nyos{width:52u;left:-16u;top:-12u}html #menu .nyob{width:44u;height:44u;font-size:12u;right:-5u;top:-9u}
@media (max-height:335px){html:not(.roomy) #menu .nyob{width:35u;height:35u;font-size:10u;right:-15u;top:-13u}}
html #menu .nyol{font-size:14u;bottom:8u;left:18u}html #menu .nyof small{font-size:12u;bottom:-5u;left:18u}
html.tight #menu .mtile{flex-direction:row;gap:4u;text-align:left}html.tight #menu .mcol{width:122u}html.tight #menu .mtile .ti .uii{width:29u;height:29u}
html.tight #menu .mtile.nycap::before{height:9u;top:-5u;background-size:100% 26u;clip-path:none}html.tight #menu .bb.nycap::before{height:15u!important;top:-8u!important}
html.tight #menu .badge{width:17u;height:17u;font-size:11u;top:-6u;right:auto;left:-6u}
html.tight #menu .mtile small{position:static}
html.tight.uibig #menu .mcol{width:134u}html.tight.uibig #menu .mtile{font-size:11u!important}
html.roomy #menu .mcol{width:130u;gap:9u}html.roomy #menu .mtile,html.roomy #menu .nyof{max-height:106u}html.roomy #menu .mtile{font-size:14.5u!important}html.roomy #menu .mtile .ti .uii{width:54u;height:54u}html.roomy #menu .bb.side{height:86u;font-size:18u!important}html.roomy #menu .bb.side .ti .uii{width:48u;height:48u}html.roomy #menu .bb.main{height:98u;font-size:34u!important}html.roomy #menu .mapchip{bottom:110u;font-size:14u}html.roomy #menu .nyol{font-size:19u}html.roomy #menu .nyof small{font-size:15u}html.roomy #menu .nyos{width:70u}
html.roomy #garage .gtile{max-height:98u}html.roomy #garage .gti{max-height:62u}html.roomy #garage>div:has(>#peds){height:100u}html.roomy #garage .ped{width:150u!important}html.roomy #garage .ped canvas{height:62u!important}
html #menu #logo{max-height:100%;object-fit:contain;width:auto;max-width:44%;flex:0 1 auto;min-width:0;align-self:center;height:min(230u,46*var(--vh));margin:0 auto 14u}

/* ---------- остальные окна (сундук, сложность, турнир…), пауза, итоги ---------- */
html .popin:not(.w4) .pxbtn{min-height:44r;font-size:max(18px,13r)}html .popin:not(.w4) .sub{font-size:max(15px,12r)!important}
html .popin:not(.w4) .chestBig{width:min(190px,38*var(--vh));height:min(190px,38*var(--vh))}
html .tlad{min-width:0;width:min(900px,calc(92*var(--vw)))}html .tlad div{font-size:max(13px,11.5r);line-height:1.05;text-align:center;justify-content:center}
html #pause .pztb{height:max(76px,46r);font-size:max(19px,12.5r)!important;width:max(172px,108r)}html #pause .pzsq{height:max(124px,60r);font-size:max(20px,12.5r)!important}html #pause .pzplate{width:min(max(700px,440r),94*var(--vw))}html #pause .pzgo{height:max(124px,60r);font-size:max(23.5px,14r)!important}html #pause .pn{font-size:max(21px,13r)}
html #resP .rbtn{height:max(88px,47r)!important}html #resP .rr .xp{font-size:max(19px,12r)!important}html #resP .ovside>b{font-size:max(19px,12r)}

/* ---------- редактор кнопок управления ---------- */
html #ctrlbar{zoom:var(--uk,1)!important;gap:5u!important;padding:9u 20u!important;border:0!important;background:none!important;border-image:url(assets/ui/ed_panel.png) 58 66 58 66 fill/22u 25u/0 stretch!important;border-style:solid!important;border-width:0;border-radius:0;max-width:calc(var(--sw)/var(--uk) - 8u)!important;width:max-content;flex-wrap:nowrap!important;top:18u;transition:opacity .15s}
html #ctrlbar #cSm img{height:13u}
html #ctrlbar.drag{opacity:.12;pointer-events:none}
html #ctrlbar .seg{padding:0;margin:0 5u 0 0;gap:4u;background:none}
html #ctrlbar .edt,html #ctrlbar .seg button{display:inline-flex;align-items:center;justify-content:center;gap:5u;height:40u;min-height:42r;min-width:42u;padding:0 7u!important;font:900 12.5u/1 FHInter,system-ui,sans-serif!important;color:#fff;text-shadow:0 1.5u 0 #0d0e18;border:2.5u solid #0d0e18!important;border-radius:8u!important;background:linear-gradient(#5a86ff,#2f55d8 55%,#2443b4)!important;box-shadow:inset 0 2u 0 #ffffff55,inset 0 -4u 0 #0003,0 3u 0 #0d0e18!important;white-space:nowrap}
html #ctrlbar .edt:active,html #ctrlbar .seg button:active{transform:translateY(2u);box-shadow:inset 0 2u 0 #ffffff33,0 1u 0 #0d0e18!important}
html #ctrlbar .seg button{background:linear-gradient(#4a4f8c,#2c3068)!important;opacity:.85}
html #ctrlbar .seg button.on{background:linear-gradient(#ffe680,#ffc21f 55%,#f09a10)!important;color:#2a1600;text-shadow:0 1u 0 #fff6;opacity:1}
html #ctrlbar .edt.ok{background:linear-gradient(#8cf06a,#3fbf38 55%,#2b9a2a)!important;padding:0 11u 0 8u!important;margin-left:5u}
html #ctrlbar img{height:26u;width:auto;max-width:44u;pointer-events:none;filter:drop-shadow(0 1.5u 0 #0d0e18aa)}
`);
document.head.appendChild(st);

/* ---------- перестройка окон ---------- */
const mk=(c,p)=>{const d=document.createElement('div');d.className=c;if(p)p.appendChild(d);return d;};
// заголовок + кнопки из окна — в верхнюю строку, остальное — в прокручиваемую область
function frame(p,btns){const h=mk('w4h'),c=mk('w4c'),t=[...p.children].find(e=>e.matches('.ribbon,.ttl'));
 const rest=[...p.childNodes].filter(e=>e!==t&&!btns.includes(e)&&e.nodeName!=='BR');rest.forEach(e=>c.appendChild(e));
 p.append(h,c);if(t)h.appendChild(t);btns.forEach(b=>{b.style.cssText='';h.appendChild(b);});p.classList.add('w4');return c;}
const ED='#wpCv,#plCv,#stkCv';
function arrange(){const p=$('popgIn');p.classList.remove('w4','full');if(p.querySelector('.nypk,.nydone'))return;
 if(!p.querySelector('.qlist2,.adl,.cal,.pwl,'+ED))return;
 const btns=[...p.children].filter(e=>e.matches('button.pxbtn'));const c=frame(p,btns);
 const cv=c.querySelector(ED);if(cv){if(window.ResizeObserver)setTimeout(()=>{if(cv.parentNode)new ResizeObserver(fitEd).observe(cv.parentNode);},0);p.classList.add('full');c.classList.add('ed');const v=mk('edv');cv.before(v);v.appendChild(cv);fitEd();}
 c.querySelectorAll('.adr').forEach(r=>{if(r.querySelectorAll('button').length>1)r.classList.add('wide');});}
// холст редактора — во всё свободное место, без искажения
function fitEd(){const cv=document.querySelector('#popgIn .edv '+'canvas');if(!cv)return;const v=cv.parentNode,w=v.clientWidth,h=v.clientHeight;if(!w||!h)return;const a=cv.width/cv.height,W=Math.min(w,h*a);cv.style.width=W+'px';cv.style.height=(W/a)+'px';}
{const _p=popg;popg=function(html){const r=_p.apply(this,arguments);try{arrange();}catch(e){console.warn(e);}return r;};}
addEventListener('resize',()=>requestAnimationFrame(fitEd));
{const _a=window.FH_uiApply;window.FH_uiApply=function(){_a();requestAnimationFrame(()=>{fitEd();try{if(!$('garage').classList.contains('hide'))refreshGarage();}catch(e){}});};}

/* ---------- настройки ---------- */
{const p=document.querySelector('#settings .popin');const c=frame(p,[$('setDone')]);
 const row=id=>{const e=$(id);return e&&e.closest('.srow');},ic=(id,src)=>{const r=row(id);if(r){const i=r.querySelector('.ico');i.className='ico';i.style.backgroundImage='url('+src+')';}};
 ic('setStat',A+'i_wifi.png');ic('setGfx','assets/ui/u_motor.png');ic('setUi','assets/ui/gear.png');
 // вибрации в Safari на iPhone нет вообще — строку и кнопку на паузе честно прячем
 window.FH_canVib=!!((window.AndroidBridge&&AndroidBridge.vibrate)||(navigator.vibrate&&!/iPhone|iPad|iPod/.test(navigator.userAgent)));
 if(!window.FH_canVib){const r=row('setVib');if(r)r.remove();const b=document.querySelector('.pztb[data-k="vib"]');if(b)b.remove();}
 // нажать можно на всю строку, а не только на сам переключатель
 c.addEventListener('click',e=>{const r=e.target.closest('.srow');if(!r||e.target.closest('label,button,input'))return;const t=r.querySelector('.tog input');if(t)t.click();});}

/* ---------- выбор снаряжения ---------- */
{const p=document.querySelector('#wpick .popin');frame(p,[$('wpClose')]);p.classList.add('full');$('wpClose').textContent='✔ Готово';$('wpClose').className='pxbtn grn2';
 let keep=false;const SH=()=>document.documentElement.classList.contains('tight');const _h=hide;hide=function(id){if(keep&&id==='wpick')return;return _h.apply(this,arguments);};
 const _o=openPicker;openPicker=function(kind,type,pl){_o.apply(this,arguments);try{
  const c=p.querySelector('.w4c');let L=c.querySelector('.pvl');if(!L){L=mk('pvl');c.prepend(L);mk('pvacts',L);}
  const box=p.querySelector('.pvbox'),ac=L.querySelector('.pvacts');if(box&&box.parentNode!==L)L.prepend(box);ac.innerHTML='';
  const gr=$('wpgrid');['wpMove','toShop2'].forEach(id=>{const b=$(id);if(!b||!gr.contains(b))return;const w=b.parentNode;if(id==='toShop2'){b.className='pxbtn yel2';b.textContent=SH()?'🛒 Ещё':'🛒 Ещё в магазине';}else b.textContent=SH()?'📍 Место':'📍 Подвинуть';b.style.cssText='';ac.appendChild(b);w.remove();});
  // кнопка «Подвинуть» нужна и после смены оружия в этом же окне
  if(kind==='w'){let b=$('wpMove');if(!b){b=document.createElement('button');b.id='wpMove';b.className='pxbtn yel2';b.textContent=SH()?'📍 Место':'📍 Подвинуть';b.onclick=()=>{SFX.click();hide('wpick');openWpnPlace(type,pl);};ac.prepend(b);}b.className='pxbtn blu2';}
  const mv=()=>{const b=$('wpMove');if(b){const g=SAVE.equip[type];b.style.display=!g||g==='roof'||g==='spring'?'none':'';}};mv();
  const cards=[...gr.querySelectorAll('.wcard')];
  // вся карточка — одна большая кнопка: нажал — надел, машина слева сразу показывает результат, окно не закрывается
  cards.forEach(el=>{const b=el.querySelector('button');el.addEventListener('click',e=>{if(e.target===b)return;keep=true;try{b.onclick();}finally{keep=false;}
    cards.forEach(x=>{const on=x===el;x.classList.toggle('eq',on);x.querySelector('button').textContent=on?'✔ Выбрано':'Выбрать';});el.dispatchEvent(new Event('pointerenter'));mv();});});
  const cur=gr.querySelector('.eq');gr.scrollTop=0;if(cur)requestAnimationFrame(()=>{gr.scrollTop=Math.max(0,cur.offsetTop-gr.offsetTop-gr.clientHeight/2+cur.offsetHeight/2);});
 }catch(e){console.warn(e);}};}

/* длинное имя не обрезаем: сначала чуть мельче, потом убираем верхнюю строчку (значок и так понятен) */
function fitTiles(){document.querySelectorAll('#garage .gtile').forEach(t=>{t.classList.remove('lite');const b=t.querySelector('.gtt b'),g=t.querySelector('.gtt');b.style.removeProperty('font-size');if(!t.clientHeight)return;
 const over=()=>g.scrollHeight>t.clientHeight+1||b.scrollWidth>b.clientWidth+1;if(over()){const f=parseFloat(getComputedStyle(b).fontSize);b.style.setProperty('font-size',(f*0.86).toFixed(1)+'px','important');if(over()){b.style.removeProperty('font-size');t.classList.add('lite');}}});}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{fitTiles();}catch(e){}});
/* ---------- гараж: значки показывают то, что надето ---------- */
{const _r=refreshGarage;refreshGarage=function(){_r.apply(this,arguments);try{const lk=SAVE.look[0],view=SEL.gview,sk=carStk(view);
  const set=(id,src)=>{const b=$(id),i=b&&b.querySelector('.gti img');if(!i||!src)return;const old=i.getAttribute('src');i.onerror=()=>{i.onerror=null;i.src=old;};i.src=src;};
  set('gDrv',rewImg({t:'drv',k:lk.d}));if(sk!=='std'&&SKINS[sk].img)set('gSkn','assets/stk/'+sk+'.png');if(lk.a!=='none'&&ACCS[lk.a]&&ACCS[lk.a].img)set('gAcc','assets/acc/'+lk.a+'.png');
  fitTiles();
  // выбранная машина — по центру ленты
  {const P=$('peds'),v=P.querySelector('.ped.view');if(v)requestAnimationFrame(()=>{P.style.scrollBehavior='auto';P.scrollLeft=v.offsetLeft-P.offsetLeft-(P.clientWidth-v.offsetWidth)/2;P.style.scrollBehavior='smooth';});}
  const up=$('gUp');if(up)up.innerHTML=emo(up.innerHTML).replace('⬆ ','');
  document.querySelectorAll('#peds .ped.sel .lv').forEach(e=>e.textContent='✔ УР '+SAVE.cars[SEL.cars[0]].lvl);
 }catch(e){console.warn(e);}};}

{const P=$('peds'),bs=P.parentNode.querySelectorAll(':scope>.pxbtn'),upd=()=>{bs[0].classList.toggle('off',P.scrollLeft<3);bs[1].classList.toggle('off',P.scrollLeft>P.scrollWidth-P.clientWidth-3);};P.addEventListener('scroll',upd,{passive:true});const _r=refreshGarage;refreshGarage=function(){_r.apply(this,arguments);setTimeout(upd,60);};}
/* ---------- магазин: листание страниц — в верхней строке, товарам больше места ---------- */
{const pg=document.querySelector('#shop .pager'),lg=$('logo2'),pw=$('sPw');Object.defineProperty(window,'FH_perPage',{get:()=>{const c=document.documentElement.classList;return c.contains('tight')||(['upgrades','weapons'].includes(shopCat)&&!c.contains('roomy'))?3:6;}}); // низкий экран: 3 крупные карточки вместо 6 мелких
 addEventListener('resize',()=>{if(!$('shop').classList.contains('hide'))setTimeout(refreshShop,30);});if(pg&&lg)lg.after(pg);
 {const s=mk('sp');pg.before(s);const e=mk('sp');pg.after(e);}
 const _s=refreshShop;refreshShop=function(){_s.apply(this,arguments);if(pw){pw.innerHTML='<img src="assets/icons/i_fire.png">Суперсилы';pw.style.cssText='';$('cats').appendChild(pw);}$('sgrid').classList.toggle('one',FH_perPage===3);$('sgrid').classList.toggle('dsc',shopCat==='upgrades'||shopCat==='weapons'||shopCat==='skins');const one=$('dots').children.length<2;pg.style.visibility=one?'hidden':'';
  $('pPrev').classList.toggle('off',shopPage<=0);$('pNext').classList.toggle('off',shopPage>=$('dots').children.length-1);};}
window.FH_uiApply();

/* ---------- кнопки боя: один стиль. Квадратные — ехать (стрелки), круглые с «ножкой» — действия (нитро, удар, сила, турель, прыжок, наклон) ---------- */
function disc(c,b,on,foot,st){const s=b.r,dep=btnDep(b),top=b.y+(on?dep*0.7:0);c.beginPath();c.arc(b.x,b.y+dep,s,0,7);c.fillStyle=foot;c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
 c.beginPath();c.arc(b.x,top,s,0,7);c.fillStyle=lgrad(c,top-s,top+s,st);c.fill();c.stroke();return top;}
function icon(c,im,x,y,box,rot){const w=im.naturalWidth||im.width||1,h=im.naturalHeight||im.height||1,k=box/Math.max(w,h);c.save();c.translate(x,y);if(rot)c.rotate(rot);c.drawImage(im,-w*k/2,-h*k/2,w*k,h*k);c.restore();}
const okI=im=>im&&(im.naturalWidth||im.width)>0;
function editBox(c,b,t){const s=b.r;c.save();c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#fff';c.strokeRect(b.x-s-8,b.y-s-8,2*s+16,2*s+btnDep(b)+16);c.setLineDash([]);edLab(c,b,t);c.restore();}
const _d=drawBtn3D;drawBtn3D=function(c,b,on,edit){const s=b.r,car=G&&G.cars?G.cars[b.p]:null;
 if(b.boost&&okI(IMG.ui_nitro)){const n=car?car.nitro:1,e=n<=0.03;c.save();const top=disc(c,b,on,'#0b3a5a',[[0,e?'#9a9aa8':'#a8ecff'],[0.55,e?'#7a7a88':'#3fb4ee'],[0.56,e?'#6a6a78':'#2a9ade'],[1,e?'#585866':'#1668a8']]);
  // запас нитро — дуга по краю
  c.lineWidth=Math.max(4,s*0.13);c.strokeStyle='rgba(8,20,40,.55)';c.beginPath();c.arc(b.x,top,s*0.83,0,7);c.stroke();c.strokeStyle=n>0.3?'#f4fdff':'#ff5a4a';c.beginPath();c.arc(b.x,top,s*0.83,-Math.PI/2,-Math.PI/2+Math.PI*2*n);c.stroke();
  if(e)c.globalAlpha=0.6;icon(c,IMG.ui_nitro,b.x,top,s*1.3);c.restore();if(edit)editBox(c,b,'нитро');ring(c,b,top,edit);return;}
 return _d(c,b,on,edit);};
// «вдвоём»: цветной ободок игрока, как у стрелок
function ring(c,b,top,edit){if(!((G&&G.mode==='pvp')||edit))return;c.save();c.beginPath();c.arc(b.x,top,b.r+4,0,7);c.lineWidth=3.5;c.strokeStyle=PCOL[b.p];c.stroke();c.restore();}

/* ---------- правки значков и надписей ---------- */
{const s2=document.createElement('style');s2.textContent=U(`
/* тень надписи — ровный тонкий контур: при мелком шрифте сдвиг на 2 точки выглядел второй надписью */
html .pxbtn{text-shadow:.09em .1em 0 #0d0e18,-.05em -.05em 0 #0d0e18,.06em -.05em 0 #0d0e18,-.05em .06em 0 #0d0e18}
html .ribbon,html .ttl{text-shadow:.08em .09em 0 #0d0e18,-.05em -.05em 0 #0d0e18,.05em -.05em 0 #0d0e18,-.05em .05em 0 #0d0e18!important}
/* галочки: картинка вместо значка ✔ (на iPhone он почти чёрный) */
html .selb .bi,html .pbtn .bi,html .wbig .bi,html .ped .lv .bi,html .tlad .bi{height:1.15em;width:auto;vertical-align:-.22em;margin:0 .25em 0 0}
html .cok .bi,html .mchk .bi{height:1.05em!important;width:auto;margin:0;display:block}html .w4 .cday .ci .cok .bi{width:auto!important;height:1.05em!important;max-width:none;position:static;transform:none;animation:none}
html #menu.m2 .stp.got::after{content:"";background:url(assets/ui2/i_check.png) center 38%/24u auto no-repeat}
html .tlad .bi{margin:0;height:1.3em}
html #garage .ped.sel .nmb{color:#fff}
html #shop .cats #sPw{display:flex;flex-direction:row;align-items:center;gap:6u;line-height:1}
html #shop .cats #sPw img{margin:0}
/* имя игрока в настройках — поле шире, имя видно целиком */
html #settings .srow:has(#setName){grid-column:span 2}
html .w4 .w4c.ed:has(.stcars){grid-template-columns:174u minmax(0,1fr)}html .w4 .stc canvas{width:44u!important}html .w4 .stc span{max-width:96u}
html #modes .mart canvas{width:150%!important;max-width:none!important;max-height:none!important;height:auto!important;margin:0 -25%;flex:0 0 auto}
html #pause .pn{white-space:normal;line-height:1;text-overflow:clip}
html .tlad{grid-template-columns:repeat(8,auto)!important;width:auto;max-width:100%;gap:4px}html .tlad div{font-size:max(12px,10.8r);letter-spacing:-.02em;padding:6px 3px;min-width:0}
html #menu.m2 .mtile{font-size:max(10.4r,min(11.5u,calc(1.42*var(--vw))))!important}
html #menu.m2 #openChest:has(#chestT:not(:empty)) .ti .uii{width:30u!important;height:30u!important;margin-top:0}
html #popgIn .wsub{font-size:max(14px,11.5r)}html #popgIn .wsub.small{font-size:max(12.5px,11r)}
/* «Размер меню: Крупнее» и узкие экраны: ничего не режем и не вылезаем */
html #shop .sgrid.dsc .ds{-webkit-line-clamp:5}html.uibig #shop .scard .tag{top:26u}html.uibig #shop .sgrid.one .tag{top:42u}
html.uibig.narrow #menu.m2 .mtile{border-width:7u 2u 9u!important;font-size:10.2r!important;letter-spacing:-.6r!important}html.uibig.narrow #menu.m2 .mtiles{gap:2u}html.uibig.narrow #menu .prof{padding-right:6u;gap:4u;flex:0 0 auto}html.uibig.narrow #menu .xpb{width:34u}html.uibig.narrow #menu .mtop{gap:4u}html.uibig.narrow #menu #acTag{margin-left:2u}html.uibig.narrow #menu.m2 .mtile.nycap::before{left:-1u;right:-1u}html.uibig.narrow #menu .cur{gap:3u;font-size:14u}
html #menu.m2 .mapchip.nod .sep,html #menu.m2 .mapchip.nod #mDiff{display:none}html #menu.m2 .mapchip.two #mArena{white-space:normal;line-height:1.02;text-overflow:clip}
html.uibig.narrow #garage:not(.hide){grid-template-columns:minmax(0,158u) minmax(0,1fr) minmax(0,164u)}html.uibig.narrow #garage .gst span,html.uibig.narrow #garage .stat span{flex-basis:70u}html.uibig.narrow #garage .gti{max-height:38u}
html.uibig.narrow #garage #gUp,html.uibig.narrow #garage #gBuy{padding:0 4u!important;font-size:13u!important;max-width:100%;box-sizing:border-box}
html.tight.uibig #garage #gInfo>div[style*="font-size:11px"]{display:none}html.uibig.narrow #garage .ped{width:98u!important}
html.uibig.narrow .w4h>.ribbon{padding:3u 18u 9u!important;font-size:14u!important}html.uibig.narrow .w4h .pxbtn{padding:0 5u!important;font-size:12.5u!important}
html.uibig.narrow #shop .topbar .cur{padding:0 3u;font-size:13u;gap:3u}html.uibig.narrow #shop .pager .dots{display:none}html.uibig.narrow #shop .topbar{gap:4u!important}
html.uismall #shop .cats{width:204u}html.uismall .w4 .w4c.ed:has(.stcars){grid-template-columns:200u minmax(0,1fr)}html.uismall .w4 .stc span{max-width:120u}html.uismall.phone #garage .ped canvas{height:38u!important}
html #popgIn .wmode span{font-size:max(1em,10.6r)}
html #resP .ovside>b{width:186px;right:-34px;text-overflow:clip}html #resP .ovside.r>b{right:auto;left:-34px}
`);document.head.appendChild(s2);}
})();
