/* ===== FALL HEAD — КОМПАКТНЫЕ АРЕНЫ И МЕХАНИЗМЫ =====
 Арена — «капсула»: дыра с круглыми стенами в сплошной породе, вся видна на экране. Описание арены — только данные:
  hole: углы контура [x,y,скругление] (пол слева направо → правая стена вверх → потолок → левая стена вниз)
  isl:  висячие островки, такие же углы (верх слева направо, дальше по часовой)
  mech: механизмы {t:'saw'|'belt'|'lift'|'bar'|'ball'|'beam'|'roll'|'drop'|'press'|'trap'|'mines'|'spikes', …}
  liq:  жидкость {k:'water'|'acid'|'lava', y: уровень}; во «внезапной смерти» она поднимается
  bg / mat: картинка assets/arena/<bg>.jpg 1600×900 и бесшовная текстура породы assets/arena/mat_<mat>.jpg 512×512
  sd:   чем кончается затянувшийся раунд: 'water'|'acid'|'lava' (поднимается liq), 'saws' (две огромные пилы с боков), 'ceil' (потолок с шипами);
        sdT — секунда раунда, на которой звучит сирена (по умолчанию 27). Всё движение — функция G.sdT, см. FH_SD ниже.
 СЕТЬ: положение механизма — чистая функция времени боя G.hz.mt, а то, что запоминается (наклон качелей, открытый люк, мины), —
 простые числа в G.hz.m. Поэтому телефон гостя считает то же самое, что и хозяин. */
(function(){
const DT=STEP,TAU=Math.PI*2,GF=820;
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};

/* ---------- контур со скруглёнными углами ---------- */
function roundPoly(V,closed){const out=[],n=V.length;
 for(let i=0;i<n;i++){const [x,y,r]=V[i],p=V[(i+n-1)%n],q=V[(i+1)%n];let ax=p[0]-x,ay=p[1]-y,bx=q[0]-x,by=q[1]-y;const la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);ax/=la;ay/=la;bx/=lb;by/=lb;
  const dot=cl(ax*bx+ay*by,-1,1),th=Math.acos(dot);if(!r||th>3.12){out.push([x,y]);continue;}
  let t=r/Math.tan(th/2);t=Math.min(t,la*0.5,lb*0.5);const R=t*Math.tan(th/2),turn=Math.PI-th;
  const hx=ax+bx,hy=ay+by,hl=Math.hypot(hx,hy)||1,d=R/Math.sin(th/2),cx=x+hx/hl*d,cy=y+hy/hl*d;
  const a0=Math.atan2(y+ay*t-cy,x+ax*t-cx);let da=Math.atan2(y+by*t-cy,x+bx*t-cx)-a0;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;
  const k=Math.max(2,Math.ceil(Math.max(turn/0.14,R*turn/40)));for(let j=0;j<=k;j++){const a=a0+da*j/k;out.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}}
 return out;}
function segsOf(P,solid){const S=[];for(let i=0;i<P.length;i++){const [ax,ay]=P[i],[bx,by]=P[(i+1)%P.length],dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l<0.5)continue;
 S.push({ax,ay,bx,by,nx:dy/l,ny:-dx/l,minx:Math.min(ax,bx),maxx:Math.max(ax,bx),miny:Math.min(ay,by),maxy:Math.max(ay,by),solid:!!solid});}return S;}
const toPath=(p,P)=>{p.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)p.lineTo(P[i][0],P[i][1]);p.closePath();};
const _ba=buildArena;buildArena=function(A){if(!A.cap)return _ba(A);
 const H=roundPoly(A.hole),I=(A.isl||[]).map(v=>roundPoly(v)),segs=segsOf(H,false),solids=[];
 I.forEach(P=>{const s=segsOf(P,true);P.sg=s;P.plat=true;P.x0=Math.min(...P.map(p=>p[0]));P.x1=Math.max(...P.map(p=>p[0]));P.y0=Math.min(...P.map(p=>p[1]));P.y1=Math.max(...P.map(p=>p[1]));s.forEach(q=>q.P=P);segs.push(...s);if(!P.big)solids.push(P);});
 if(A.shape==='soccer')for(const [a,b,i] of [[40,244,0],[A.w-244,A.w-40,1]])segs.push(...segsOf([[a,554],[b,554],[b,570],[a,570]],true).map(s=>(s.bar=i,s))); // перекладины ворот: двигает их ball2.js (setBars)
 const hole=new Path2D();toPath(hole,H);const isl=new Path2D();I.forEach(P=>toPath(isl,P));
 const edge=new Path2D();toPath(edge,H);I.forEach(P=>toPath(edge,P));const path=new Path2D();path.rect(-4000,-3200,9600,8200);toPath(path,H);I.forEach(P=>toPath(path,P));
 return {pts:H,segs,path,edge,hole,isl,cap:true,deco:{stars:[],clouds:[],craters:[]},solids:solids.filter(convex),crowd:null};};
function convex(P){const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=P[(i+2)%n];if((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])<-0.5)return false;}return true;}

/* ---------- АРЕНЫ ---------- */
const X0=4,X1=1596,Y0=122; // 26.12: крыша выше на 126, стены шире ещё на 128
const cap=(fl,ce)=>[[X0,GF,260],...(fl||[]),[X1,GF,260],[X1,Y0,260],...(ce||[]),[X0,Y0,260]];
const bmp=(x,w,h,r)=>[[x-w,GF,r||w],[x,GF-h,r||w*0.8],[x+w,GF,r||w]];
const lens=(x,y,w,h)=>[[x-w,y,h],[x,y-h*0.7,w],[x+w,y,h],[x+w,y+h*1.6,h],[x,y+h*1.9,w],[x-w,y+h*1.6,h]];
const RIM={sand:['#ff9a1f','#ffe27a'],clay:['#ff7a2a','#ffd08a'],basalt:['#ff4a14','#ffc23a'],crystal:['#c24bff','#ffd8ff'],moon:['#9a8cff','#f0eaff'],ice:['#38b6ff','#eafaff'],stone:['#8fb2c8','#f2faff'],moss:['#8ed624','#efff9a'],metal:['#ff9a2a','#ffe9a8'],wood:['#ffa53a','#ffeab0'],cloth:['#ff4a5a','#ffe08a'],snow:['#7fc4ff','#ffffff']};
const COL={sand:'#8a4612',clay:'#6e3018',basalt:'#2a1512',crystal:'#2c1a44',moon:'#3a3654',ice:'#1f4a7a',stone:'#39424c',moss:'#24331c',metal:'#2c3038',wood:'#4a2c16',cloth:'#4e1220',snow:'#5b7fae'};
const D={
 stadium:{desc:'Песчаная чаша: разгоняйся по стенам до потолка. Из пола в центре выскакивает пила',mat:'sand',hole:cap([...bmp(600,75,30),...bmp(1000,75,30)]),
  mech:[{t:'saw',x:800,y:826,r:62,T:12,on:3.4,warn:1.4,ph:2}],liq:'water'},
 moon:{desc:'Слабая гравитация и кружащийся спутник в центре',mat:'moon',g:380,slow:0.75,moon:1,hole:cap([...bmp(560,90,26),...bmp(1040,90,26)]),
  mech:[{t:'bar',x:800,y:545,L:150,h:30,n:2,om:0.55,skin:'sat',hub:35}],liq:'lava'},
 ice:{desc:'Ледяная полынья с плавучими льдинами, с потолка срываются сосульки',mat:'ice',snow:true,surf:x=>x>540&&x<1060?0.45:0.8,hole:cap([[545,GF,60],[690,928,70],[910,928,70],[1055,GF,60]]),
  mech:[{t:'lift',x:800,y:832,w:250,h:22,ax:70,ay:3,T:7,skin:'ice'},{t:'drop',xs:[520,660,800,940,1080],T:4.2,skin:'ice'}],liq:'water',ly:852},
 lava:{desc:'Вулкан в центре: дрожит — и бьёт столбом лавы до потолка',mat:'basalt',hole:cap([[590,GF,90],[722,738,26],[756,738,8],[772,772,8],[828,772,8],[844,738,8],[878,738,26],[1010,GF,90]]),
  mech:[{t:'beam',x:800,w:78,y:772,T:8.5,on:2,warn:1.6,ph:2,skin:'lava'}],liq:'lava'},
 hill:{desc:'Волны, а с боков на рычагах выезжают две огромные пилы',mat:'clay',hole:[[X0,800,230],[450,762,190],[640,838,170],[800,796,130],[960,838,170],[1150,762,190],[X1,800,230],[X1,Y0,230],[X0,Y0,230]],spawn:[600,1000],
  mech:[{t:'saw',arm:-1,x:-24,ax:424,y:512,r:70,T:8.5,ph:0.6},{t:'saw',arm:1,x:1624,ax:-424,y:512,r:70,T:8.5,ph:4.85}],liq:'water'},
 ramps:{desc:'Остров в море: трамплин посередине, плавучие мины, шипы по краям. Вода прибывает!',mat:'stone',sx:40,spawn:[460,1140],hole:[[40,1120,0],[1560,1120,0],[1560,136,90],[40,136,90]],
  isl:[[[335,700,60],[670,700,60],[800,648,26],[930,700,60],[1265,700,60],[1465,850,80],[1465,1110,0],[135,1110,0],[135,850,80]]],
  mech:[{t:'mines',xs:[92,1508,170,1430],T:14},{t:'spikes',x:40,y:330,w:420,d:'r'},{t:'spikes',x:1560,y:330,w:420,d:'l'}],liq:'water',ly:806,yc:136},
 mesa:{desc:'Плато с люком: створки распахнутся — и полетишь на шипы',mat:'clay',spawn:[420,1180],hole:cap([[470,GF,80],[570,742,60],[690,742,6],[700,908,6],[900,908,6],[910,742,6],[1030,742,60],[1130,GF,80]]),
  mech:[{t:'trap',x0:693,x1:907,y:742,T:8,on:2.6,warn:1.4,bot:905,ph:1},{t:'spikes',x:702,y:908,w:196,d:'u'}],liq:'lava',ly:960},
 canyon:{desc:'С потолка каньона качается чугунный шар — проскочи под ним',mat:'sand',hole:cap(bmp(800,150,42)),
  mech:[{t:'ball',px:800,py:126,L:516,A:0.95,T:3.8,r:46,skin:'rock'}],liq:'acid'},
 city:{desc:'Неоновые лучи по очереди поднимают машины к потолку, наверху — полка',mat:'crystal',hole:cap([]),shelf:'shelfn',isl:[[[635,548,12],[965,548,12],[965,576,12],[635,576,12]]],
  mech:[{t:'beam',x:562,w:108,y:GF,T:7,on:2.6,warn:1.2,ph:3.2,skin:'neon'},{t:'beam',x:1038,w:108,y:GF,T:7,on:2.6,warn:1.2,ph:-0.3,skin:'neon'}],liq:'acid'},
 jungle:{desc:'Яма с кислотой, а по ней плавает бревно. Не касайся зелёного!',mat:'moss',hole:cap([[600,GF,40],[660,915,40],[940,915,40],[1000,GF,40]]),
  mech:[{t:'lift',x:800,y:816,w:170,h:26,ax:105,ay:0,T:6.5,skin:'log'}],liq:'acid',ly:847},
 valley:{desc:'По долине от стены к стене катается гигантский снежный ком',mat:'snow',snow:true,surf:()=>0.8,hole:[[X0,790,240],[480,800,300],[800,846,500],[1120,800,300],[X1,790,240],[X1,Y0,240],[X0,Y0,240]],
  mech:[{t:'roll',cx:800,A:500,T:9,r:50,ph:0}],liq:'water'},
 ny_square:{desc:'Сцена под главной ёлкой: с гирлянды срываются огромные шары',mat:'snow',snow:true,hole:cap([[610,GF,60],[680,772,50],[920,772,50],[990,GF,60]]),
  mech:[{t:'drop',xs:[470,600,735,865,1000,1130],T:2.9,skin:'ball'}],liq:'water'},
 ny_workshop:{desc:'Ленты в цехе Деда Мороза меняют ход, сверху падают подарки',mat:'metal',hole:cap([]),
  mech:[{t:'belt',x0:430,x1:735,y:GF,v:300,rev:9},{t:'belt',x0:865,x1:1170,y:GF,v:-300,rev:9},{t:'belt',x0:630,x1:970,y:566,v:240,rev:7,air:1},{t:'drop',xs:[500,800,1100],T:5.2,skin:'gift'}],liq:'water'},
 ny_village:{desc:'Ледяная мельница: проезжай под лопастями или катайся на них',mat:'snow',snow:true,surf:x=>x>560&&x<1040?0.5:1,hole:cap([...bmp(560,100,30),...bmp(1040,100,30)]),
  mech:[{t:'bar',x:800,y:535,L:166,h:20,n:4,om:0.62,skin:'mill',hub:29}],liq:'water'},
 ny_castle:{desc:'Ворота замка падают с грохотом — не стой под решёткой',mat:'ice',snow:true,hole:cap([[520,GF,40],[560,782,30],[640,782,30],[680,GF,40],[920,GF,40],[960,782,30],[1040,782,30],[1080,GF,40]]),
  mech:[{t:'press',x:800,w:150,y0:140,y1:750,at:6,T:7.5,warn:1.4,ph:1,skin:'gate'}],liq:'water'},
 sawmill:{name:'Лесопилка',desc:'По щели в полу разъезжает большая пила, спасайся на бревне',mat:'wood',nw:1,g:1500,shelf:'shelfw',hole:cap([]),isl:[[[640,566,17],[960,566,17],[960,600,17],[640,600,17]]],
  mech:[{t:'saw',x:800,x0:610,x1:990,y:830,r:66,T:11,on:4,warn:1.5,ph:0}],liq:'water'},
 circus:{name:'Цирк',desc:'Большие качели: прыгни на край — и соперник улетит под купол, а там качается шар',mat:'cloth',nw:1,g:1500,hole:cap([[558,GF,8],[566,905,24],[1034,905,24],[1042,GF,8]]),
  mech:[{t:'bar',x:800,y:830,L:231,h:20,n:1,seesaw:1,max:0.27,sy:905,skin:'plank'},{t:'ball',px:800,py:126,L:379,A:0.95,T:3,r:36,skin:'circus'}],liq:'water'},
 junk:{name:'Завод',desc:'Ленты тянут под пресс, а под прессом из пола выскакивает пила — жми против хода!',mat:'metal',nw:1,g:1500,hole:cap([]),
  mech:[{t:'belt',x0:430,x1:712,y:GF,v:270,rev:12},{t:'belt',x0:888,x1:1170,y:GF,v:-270,rev:12},{t:'saw',x:800,y:828,r:58,T:11,on:3.4,warn:1.4,ph:-.6},{t:'press',x:800,w:140,y0:140,y1:750,at:6,T:9,warn:1.4,ph:2}],liq:'acid'}};
/* НОВЫЕ АРЕНЫ (26.12): at — секунда боя, с которой механизм просыпается */
const N6={
 lab:{name:'Лаборатория',desc:'Между катушками бьют молнии, по потолку ездит лазер. Под конец с боков сходятся лазерные стены',mat:'crystal',nw:1,shelf:'shelfn',hole:cap([]),isl:[[[640,548,12],[960,548,12],[960,576,12],[640,576,12]]],
  mech:[{t:'tesla',x0:640,x1:960,y:GF,h:78,T:8.5,on:2,warn:1,at:6},{t:'laser',x0:230,x1:1370,T:10,on:3.6,warn:1.2,at:13}],liq:'acid',sds:['lwall']},
 dungeon:{name:'Подземелье',desc:'Два топора-маятника и огонь из пола. Замешкаетесь — стены с шипами раздавят обоих',mat:'stone',nw:1,hole:cap(bmp(800,120,44)),
  mech:[{t:'axe',px:540,L:581,A:.78,T:3.7,r:40,at:5},{t:'axe',px:1060,L:581,A:.78,T:3.7,r:40,at:9,ph:1.85},{t:'flame',x:800,y:776,w:54,len:250,T:7,on:2,warn:.9,at:12}],liq:'water',sds:['swall','ceil']},
 scrap:{name:'Шредер',desc:'Ленты тянут к люку, а под люком крутятся зубья. Провалился — в металлолом!',mat:'metal',nw:1,spawn:[330,1270],hole:cap([[600,GF,8],[612,960,30],[988,960,30],[1000,GF,8]]),
  mech:[{t:'trap',x0:603,x1:997,y:GF,T:9,on:2,warn:1.3,bot:940,ph:0,at:14},{t:'grind',x:710,y:930,r:78,dir:1},{t:'grind',x:890,y:930,r:78,dir:-1},{t:'belt',x0:330,x1:590,y:GF,v:170},{t:'belt',x0:1010,x1:1270,y:GF,v:-170}],liq:'water',sds:['saws']},
 metro:{name:'Метро',desc:'По путям с грохотом проносится длинный поезд. Услышал гул — на полку, на стену или прямо на крышу вагона!',mat:'stone',nw:1,shelf:'shelfw',hole:cap([]),isl:[[[560,566,17],[1040,566,17],[1040,600,17],[560,600,17]]],
  mech:[{t:'train',y:GF,L:2480,cars:3,h:150,T:15,run:3.5,warn:1.7,at:9}],liq:'water',sds:['swall']},
 dragon:{name:'Логово дракона',desc:'Из пола бьют струи пламени, под потолком качается топор, а лава медленно поднимается',mat:'basalt',nw:1,hole:cap([...bmp(560,95,30),...bmp(1040,95,30)]),
  mech:[{t:'flame',x:560,y:792,w:58,len:300,T:7,on:2.2,warn:.9,at:5},{t:'flame',x:1040,y:792,w:58,len:300,T:7,on:2.2,warn:.9,at:5,ph:3.5},{t:'axe',px:800,L:566,A:.7,T:3.9,r:40,at:12}],liq:'lava'},
 gym:{name:'Боксёрский зал',desc:'Из стен вылетают огромные перчатки и отправляют в полёт через весь ринг',mat:'cloth',nw:1,hole:cap(bmp(800,130,36)),
  mech:[{t:'fist',s:1,x:48,y:712,r:44,ext:330,T:5.5,at:4},{t:'fist',s:-1,x:1552,y:712,r:44,ext:330,T:5.5,at:4,ph:2.75},{t:'fist',s:1,x:16,y:440,r:44,ext:300,T:6.5,at:13,ph:1},{t:'fist',s:-1,x:1584,y:440,r:44,ext:300,T:6.5,at:13,ph:4.2}],liq:'water',sds:['swall']}};
Object.assign(D,N6);
/* арены режимов: в список карт не входят, внезапной смерти там нет (noSD).
   картинки фона: assets/arena/koth.jpg и soccer.jpg */
Object.assign(D,{
 koth:{hid:1,mat:'clay',spawn:[330,1270],hole:cap([[455,GF,100],[585,715,70],[1015,715,70],[1145,GF,100]]),mech:[],liq:'water'},
 soccer:{hid:1,mat:'moss',shape:'soccer',flat:1,w:1900,wide:1900,yT:150,spawn:[620,1280],hole:[[40,GF,60],[1860,GF,60],[1860,150,150],[40,150,150]],mech:[],liq:'water',ly:3000}});
/* ТРИ ВИДА КАРТ. L — вода/лава: медленно поднимается, больше ничего. F — с неба падают предметы и остаются лежать препятствиями. S — пилы: снизу, с боков, а под конец сходятся и сужают дорогу */
const KIND={L:['ny_square','ice','ramps','lava','jungle','dragon'],F:['moon','mesa','canyon','valley','ny_village','city','circus'],S:['stadium','hill','sawmill','junk','ny_castle','ny_workshop','lab','dungeon','scrap','metro','gym']};
for(const z in KIND)for(const k of KIND[z]){const d=D[k];d.kind=z;d.sds=d.sds||(z==='L'?[d.liq]:z==='F'?['rain']:k==='ny_castle'?['saws','ceil']:['saws']);d.mech=d.mech.filter(m=>m.t!=='drop');if(z!=='L')d.ly=3000;}
const side=(y,r,T,ax)=>[{t:'saw',arm:-1,x:-64,ax:(ax||340)+124,y,r,T,sl:5.5,ph:2},{t:'saw',arm:1,x:1664,ax:-(ax||340)-124,y,r,T,sl:5.5,ph:2+T/2}];
const rain=(skin,T,xs)=>({t:'drop',ph:T-1.2,xs:xs||[470,630,800,970,1130],T,skin});
const floorSaw=(x,x0,x1,r,T,on,ph)=>({t:'saw',x,x0,x1,y:828,r,T,on,warn:1.4,ph});
const PLUS={stadium:side(520,62,15),sawmill:side(470,56,17,300),junk:side(500,58,14,330),ny_castle:side(560,58,13,320),ny_workshop:[floorSaw(800,800,800,56,11,3.4,.4),...side(660,50,17,280)],
 moon:[rain('moon',3.6,[430,600,1000,1170])],mesa:[rain('mesa',3.6,[440,560,1040,1160])],canyon:[rain('rock',3.6,[430,560,1040,1170])],valley:[rain('snow',3.6)],ny_village:[rain('ny',3.6,[430,520,1080,1170])],city:[rain('city',3.6,[420,680,920,1180])],circus:[rain('sweet',3.6,[430,500,1100,1170])]};
const DESC={stadium:'Песчаная чаша: пила выскакивает из пола, ещё две — с боков. Под конец они сходятся!',ice:'Ледяная полынья с плавучей льдиной. Долго не можете решить, кто сильнее, — придёт вода',ny_square:'Сцена под главной ёлкой. Затянете бой — площадь медленно уйдёт под воду',ny_workshop:'Ленты в цехе Деда Мороза меняют ход, между ними — пила. Не дай себя распилить',ny_castle:'Ворота замка падают с грохотом, а из стен выезжают пилы',lava:'Вулкан в центре бьёт столбом лавы. Медлить нельзя: лава поднимается',jungle:'Яма с кислотой и плавучее бревно. Кислота медленно прибывает',ny_village:'Ледяная мельница, а с неба валятся ёлочные шары и подарки — и остаются на дороге',city:'Неоновые лучи поднимают машины, сверху падают покрышки, бочки и кондиционеры',valley:'По долине катается снежный ком, а сверху сыплются ледяные глыбы',moon:'Слабая гравитация, спутник и метеориты: каждый упавший камень — новое препятствие',mesa:'Плато с люком над шипами. С неба летят камни и бетонные блоки',canyon:'Чугунный шар на цепи и камнепад: дорога быстро зарастает валунами',circus:'Большие качели, шар под куполом и цирковой реквизит, который падает прямо на арену',hill:'Волны, а с боков на рычагах выезжают две огромные пилы и потихоньку сходятся'};
for(const k in DESC)D[k].desc=DESC[k];
for(const k in PLUS)D[k].mech.push(...PLUS[k]);
/* с потолка опускаются пилы, из пола бьёт пар, кран с магнитом: просыпаются не сразу (at — секунда боя) */
const ds=(x,at,T,o)=>Object.assign({t:'dsaw',x,r:62,T,at,hold:1.3},o),st=(x,at,T)=>({t:'steam',x,w:96,len:470,T,on:1.7,warn:1,at}),mg=(x,at,T)=>({t:'magnet',x,R:640,T,on:2.4,warn:1,at});
const MORE={stadium:[ds(440,16,11),ds(1160,21.5,11)],ny_workshop:[ds(400,17,12),ds(1200,23,12)],ny_castle:[ds(390,15,11),ds(1210,20.5,11)],gym:[ds(800,18,9,{bot:790})],metro:[ds(330,18,12),ds(1270,24,12)],lab:[ds(470,22,13),ds(1130,28.5,13)],hill:[ds(800,17,10,{bot:800})],
 canyon:[st(420,9,8),st(1180,13,8)],valley:[st(430,10,8),st(1170,14,8)],ny_village:[st(380,10,9),st(1220,14.5,9)],mesa:[ds(330,17,11,{sw:90}),ds(1270,22.5,11,{sw:-90})],moon:[ds(330,18,12),ds(1270,24,12)],circus:[{t:'flame',x:470,y:GF,w:54,len:260,T:7,on:1.8,warn:.9,at:9},{t:'flame',x:1130,y:GF,w:54,len:260,T:7,on:1.8,warn:.9,at:12.5}],
 scrap:[mg(400,10,10),mg(1200,15,10)],junk:[mg(420,9,10),mg(1180,14,10)],jungle:[st(360,8,8),st(1240,12,8)],city:[mg(800,11,11)],lava:[{t:'flame',x:380,y:GF,w:54,len:300,T:7,on:1.8,warn:.9,at:8},{t:'flame',x:1220,y:GF,w:54,len:300,T:7,on:1.8,warn:.9,at:11.5}],ice:[st(330,9,8),st(1270,13,8)],ny_square:[st(400,9,8),st(1200,13,8)]};
for(const k in MORE)D[k].mech.push(...MORE[k]);
const NEWK=[];
/* за главным меню остаются прежние широкие виды (там едут две машины, боя нет) */
const MENU=(window.FH_NY?['ny_square','ny_workshop','ny_village','ny_castle']:['stadium','ramps','hill','mesa','city','valley']).filter(k=>ARENAS[k]).map(k=>{ARENAS['menu_'+k]=Object.assign({},ARENAS[k]);delete ARENAS['menu_'+k].__key;return 'menu_'+k;});
{let i=Math.floor(Math.random()*MENU.length);CAR_ARENA_DEMO=function(){return MENU[i++%MENU.length];};}
for(const k in D){const d=D[k],A=ARENAS[k]||(ARENAS[k]={});['plats','pads','balls','wind','lavaSD','ny','liquid','surf','stand','tint','beam'].forEach(q=>delete A[q]);
 Object.assign(A,{g:A.g||1500,deco:'img',w:1600,shape:'cap_'+k,cap:1,spawn:[360,1240],yT:Y0,yB:GF,sky:['#0a0818','#181230']},d,{key:k,bg:'../arena/'+(d.art||k),liq:{k:d.liq||'water',y:d.ly||908}});
 if(d.liq==='lava')A.liquid='lava';A.ground=COL[d.mat];A.ground2=COL[d.mat];A.top=RIM[d.mat][0];if(!A.snow)delete A.snow;BG_JPG.add(A.bg);[A.bg+'_sky',A.bg+'_top'].forEach(q=>{BGS[q]=null;BGF[q]=1;});
 if(!d.hid&&!ARENA_KEYS.includes(k))NEWK.push(k);}
ARENA_KEYS.splice(window.FH_NY?4:0,0,...NEWK);
{const F=Object.keys(N6);const r=ARENA_KEYS.filter(k=>!F.includes(k));ARENA_KEYS.length=0;ARENA_KEYS.push(...F,...r);} // свежие карты — первыми
Object.assign(CEIL_OF,{sawmill:'factory',circus:'stadium'});
const _pk=perkOf;perkOf=function(t){return PERK_OF[t]==='antigrav'&&typeof G!=='undefined'&&G&&G.A&&G.A.moon?'antigrav':_pk(t);};

/* ---------- время и состояние ---------- */
const hash=n=>{let t=Math.imul(n^0x9E37,0x6D2B79F5);t^=t>>>15;t=Math.imul(t,0x2C1B3C6D);t^=t>>>12;return (t>>>0)/4294967296;};
let curL=0,curA=null,MM=[],P=[],KI=[];
function setRect(k,x0,y0,x1,y1){const S=k.segs,f=(s,ax,ay,bx,by)=>{s.ax=ax;s.ay=ay;s.bx=bx;s.by=by;s.minx=ax<bx?ax:bx;s.maxx=ax>bx?ax:bx;s.miny=ay<by?ay:by;s.maxy=ay>by?ay:by;};f(S[0],x0,y0,x1,y0);f(S[1],x1,y0,x1,y1);f(S[2],x1,y1,x0,y1);f(S[3],x0,y1,x0,y0);}
/* Корона и Звездопад идут без остановки, поэтому пилы, огонь, топоры и молнии там выходят в 2,6 раза реже, а бьющие без перерыва качаются спокойнее */
const RARE={saw:1,dsaw:1,flame:1,laser:1,tesla:1,train:1,beam:1,steam:1,drop:1,fist:1,press:1,trap:1};
const calm=M=>RARE[M.t]&&M.T?Object.assign({},M,{T:M.T*2.6}):M;
function ensure(A){const L=G&&!G.demo&&(G.gm==='crown'||G.gm==='stars')?1:0;if(curA===A&&curL===L)return;curA=A;curL=L;MM=(A.mech||[]).map(M=>L?calm(M):M);P=MM.map(()=>({x:0,y:0,vx:0,vy:0,e:0,w:0,a:0,on:0}));KI=MM.map(M=>['belt','lift','trap','press','train'].includes(M.t)?{segs:rectSegs(0,0,10,10),vx:0,vy:0,hit:false,crush:M.t==='press',mech:1}:null);
 MM.forEach(M=>{if(M.t==='roll'&&!M.tab)M.tab=rollTab(A,M);if(M.t==='drop'&&!M.gy)M.gy=M.xs.map(x=>floorAt(A,x));if(M.t==='drop'&&!M.cy)M.cy=M.xs.map(x=>ceilAt(A,x));});}
const segC=A=>A.__sg||(A.__sg=segsOf(roundPoly(A.hole),false));
function floorAt(A,x){let b=0;for(const s of segC(A))if(s.ny<-0.3&&x>=s.minx&&x<=s.maxx){const y=s.ay+(s.by-s.ay)*(x-s.ax)/((s.bx-s.ax)||1);if(y>b)b=y;}return b;}
function ceilAt(A,x){let b=1e4;for(const s of segC(A))if(s.ny>0.3&&x>=s.minx&&x<=s.maxx){const y=s.ay+(s.by-s.ay)*(x-s.ax)/((s.bx-s.ax)||1);if(y<b)b=y;}return b;}
function rollTab(A,M){const T=[],S=segC(A);for(let i=0;i<=100;i++){const x=M.cx-M.A+M.A*2*i/100;let y=480;for(;y<900;y+=1.5){let hit=false;for(const s of S){if(x+M.r<s.minx||x-M.r>s.maxx||y+M.r<s.miny||y-M.r>s.maxy)continue;const q=closest(x,y,s);if((x-q[0])**2+(y-q[1])**2<M.r*M.r){hit=true;break;}}if(hit)break;}T.push(y);}return T;}
const _hi=hzInit;hzInit=function(){_hi();const A=G.A;if(!A.cap)return;G.hz.mt=0;G.hz.wp=Math.round(Math.random()*600);G.hz.wl=A.liq.y;{const S=(A.sds||[A.liq.k]).filter((k,i,a)=>a.length<2||k!==G.lastSd);G.hz.sd=G.lastSd=S[Math.floor(Math.random()*S.length)];G.hz.sT=(A.kind==='F'?22:17)+Math.floor(Math.random()*4);}G.hz.db=[];G.hz.m=(A.mech||[]).map(M=>M.t==='trap'?{o:0,a:0}:M.seesaw?{a:0,w:0}:M.t==='mines'?{c:M.xs.map(()=>0)}:M.t==='drop'?{k:-1}:0);hzBuild();};
const cyc=(M,t)=>{const u=t+(M.ph||0),k=Math.floor(u/M.T);return [u-k*M.T,k];};
/* где механизм в момент t (секунды боя): только формулы, без случайностей */
function place(i,t){const M=MM[i],p=P[i];p.vx=p.vy=0;p.e=1;p.on=0;p.w=0;
 switch(M.t){
 case 'saw':{let x=M.x,y=M.y;if(M.on){const [u,k]=cyc(M,t),off=M.T-M.on,x0=M.x0||M.x,x1=M.x1||M.x,A=k&1?x1:x0,B=k&1?x0:x1;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/0.3),sm((M.T-u)/0.4)):0;const q=sm((u-off-0.5)/(M.on-1.1));x=A+(B-A)*q;p.vx=q>0&&q<1?(B-A)/(M.on-1.1):0;y+=(1-p.e)*(M.r*2+16);}
   else if(M.sl){const [u]=cyc(M,t),v=u-(M.T-M.sl),q=v>0&&t-v>2?TAU*v/M.sl:0,b=away('saws');x+=M.ax*(0.5-0.5*Math.cos(q))*b;p.vx=M.ax*0.5*Math.sin(q)*TAU/M.sl*b;p.on=2;p.e=q>0?b*Math.min(1,Math.abs(x-M.x)/60):0;}
   else if(M.ax){const f=TAU/M.T,q=f*(t+M.ph),b=away('saws');x+=M.ax*(0.5-0.5*Math.cos(q))*b-(1-b)*Math.sign(M.ax)*M.r;p.vx=M.ax*0.5*Math.sin(q)*f*b;p.on=2;p.e=b;}else p.on=2;p.x=x;p.y=y;break;}
 /* пила на цепи: опускается с потолка до пола, пилит и уезжает обратно */
 case 'dsaw':{p.x=M.x;p.y=Y0-M.r-30;p.e=0;p.a=t*14;if(t<M.at)break;const [u,k]=cyc(M,t-M.at),b=away('ceil')*away('swall')*away('saws'),bot=(M.bot||GF)-M.r+14,H=bot-p.y;let q=0,v=0;
  if(u<.9)q=.13*sm(u/.5);else if(u<1.75){const z=(u-.9)/.85;q=.13+.87*z*z;v=H*1.74*z/.85;}else if(u<1.75+M.hold)q=1;else if(u<3.35+M.hold)q=1-sm((u-1.75-M.hold)/1.6);
  p.x=M.x+(M.sw||0)*sm((u-1.75)/M.hold)*(k&1?-1:1)*(q>.02?1:0);p.y+=H*q*b;p.vy=v*b;p.e=q*b;p.on=q>0?2:0;break;}
 case 'steam':case 'magnet':{p.x=M.x;p.e=0;if(t<M.at)break;const [u]=cyc(M,t-M.at+M.T-M.on-M.warn),off=M.T-M.on;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/.2),sm((M.T-u)/.3)):0;break;}
 case 'grind':p.x=M.x;p.y=M.y;p.on=2;p.a=t*M.dir*3.2;break;
 case 'axe':{const b=sm((t-M.at)/1.6)*away('ceil')*away('swall'),f=TAU/M.T,q=f*(t+(M.ph||0)),L=(M.L+90)*b-90,th=M.A*Math.sin(q)*b,om=M.A*f*Math.cos(q)*b;p.e=b;p.a=th;p.x=M.px+L*Math.sin(th);p.y=Y0+L*Math.cos(th);p.vx=L*Math.cos(th)*om;p.vy=-L*Math.sin(th)*om;p.on=b>.2?2:0;break;}
 case 'tesla':case 'flame':case 'laser':{if(t<M.at){p.x=M.x0||M.x;p.e=0;break;}const [u,k]=cyc(M,t-M.at+M.T-M.on-M.warn),off=M.T-M.on;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/.18),sm((M.T-u)/.25)):p.on===1?0:0;p.k=k;
  if(M.t==='laser'){const A=k&1?M.x1:M.x0,B=k&1?M.x0:M.x1,q=sm((u-off+.2)/(M.on-.2));p.x=A+(B-A)*q;p.yb=topAt(p.x);}else p.x=M.x;break;}
 case 'fist':{let q=0,v=0;if(t>M.at){const [u]=cyc(M,t-M.at);if(u<.45)q=-.08*Math.sin(u/.45*Math.PI);else if(u<.59){q=(u-.45)/.14;v=M.ext/.14;}else if(u<.95)q=1;else if(u<2){q=1-sm((u-.95)/1.05);}p.on=u>.4&&u<.95?2:0;}q*=away('swall');p.x=M.x+M.s*M.ext*q;p.y=M.y;p.vx=M.s*v;p.e=q;break;}
 case 'train':{p.y=M.y;p.e=0;p.x=-3000;if(t<M.at)break;const [u,k]=cyc(M,t-M.at+M.T-M.run-M.warn),off=M.T-M.run,d=k&1?-1:1;p.k=d;if(u>off){const w=1600+M.L+400,q=(u-off)/M.run;p.on=2;p.e=1;p.x=800+d*(q-.5)*w;p.vx=d*w/M.run;}else p.on=u>off-M.warn?1:0;break;}
 case 'belt':{const f=cl((t-0.2)/0.8,0,1);if(M.rev){const u=t/M.rev,k=Math.floor(u),r=(u-k)*M.rev,s=k&1?-1:1;p.on=r>M.rev-1.3?1:0;p.vx=M.v*s*f*cl((M.rev-r)/0.35,0,1)*cl(r/0.35+(k?0:1),0,1);}else p.vx=M.v*f;break;}
 case 'lift':{const f=TAU/M.T,q=f*t+(M.ph||0);p.x=M.x+(M.ax||0)*Math.sin(q);p.y=M.y+(M.ay||0)*Math.sin(q*1.7);p.vx=(M.ax||0)*f*Math.cos(q);p.vy=(M.ay||0)*f*1.7*Math.cos(q*1.7);if(M.skin==='ice'||M.skin==='log'){const o=G.hz.wl-M_L(G.A);if(o<0){p.y+=o;if(G.sdOn&&G.sdT>SDW&&G.hz.wl>G.A.yT+10)p.vy-=liqV(G.sdT-SDW);}}break;}
 case 'ball':{const f=TAU/M.T,q=f*t,b=away('ceil'),L=M.L*b,th=M.A*Math.sin(q),om=M.A*f*Math.cos(q);p.e=b;p.a=th;p.x=M.px+L*Math.sin(th);p.y=M.py+L*Math.cos(th)-(1-b)*M.r*2;p.vx=L*Math.cos(th)*om;p.vy=-L*Math.sin(th)*om;break;}
 case 'roll':{const f=TAU/M.T,q=f*t+M.ph;p.x=M.cx+M.A*Math.sin(q);p.vx=M.A*f*Math.cos(q);const u=cl((p.x-M.cx+M.A)/(2*M.A)*100,0,99.99),j=u|0;p.y=M.tab[j]+(M.tab[j+1]-M.tab[j])*(u-j);p.vy=(M.tab[j+1]-M.tab[j])/(M.A/50)*p.vx;p.a=(p.x-M.cx)/M.r;break;}
 case 'bar':if(!M.seesaw){p.a=M.om*t;p.w=M.om;}else{const s=G.hz.m[i];p.a=s.a/1000;p.w=s.w/100;}break;
 case 'beam':{const [u]=cyc(M,t),off=M.T-M.on;p.on=u>off?2:u>off-M.warn?1:0;p.e=p.on===2?Math.min(sm((u-off)/0.25),sm((M.T-u)/0.35)):0;break;}
 case 'press':{if(t<(M.at||0)){p.x=M.x;p.y=M.y0-(1-away('ceil'))*20;p.on=0;break;}const [u]=cyc(M,t),d=M.T-2.6;const H=M.y1-M.y0;p.on=u>d-M.warn&&u<d?1:u>=d?2:0;let y=M.y0,v=0;if(u>=d&&u<d+0.32){const q=(u-d)/0.32;y+=H*q*q;v=H*2*q/0.32;}else if(u>=d+0.32&&u<d+0.95)y=M.y1;else if(u>=d+0.95){const q=(u-d-0.95)/1.65;y=M.y1-H*q;v=-H/1.65;}else if(p.on===1)y+=Math.sin(Math.PI*(u-d+M.warn)/M.warn)*6;{const b=away('ceil');if(b<1){y=M.y0-20+(y-M.y0+20)*b;v*=b;p.on=0;}}p.x=M.x;p.y=y;p.vy=v;break;}
 case 'drop':{const [u,k]=cyc(M,t),n=M.xs.length,sd=Math.floor((G&&G.hz&&G.hz.wp||0)*10),j=Math.floor(hash(k*7+n+sd*31)*n)%n,W=1.3;p.k=k;p.n=k+sd;p.j=j;p.x=M.xs[j];const y0=M.cy[j]+14;p.a=0;if(t<1||k<0){p.on=0;break;}if(u<W){p.on=1;p.y=y0;p.a=Math.sin(u/W*TAU*2)*.1*sm(u/.3);p.e=sm(u/.4);}else p.on=0;break;}
 }return p;}
const M_L=A=>A.liq.y;
/* куда упрётся луч сверху: полка или пол */
let tA=null,tT=null;function topAt(x){if(tA!==curA){tA=curA;tT=[];const S=segC(curA),I=(curA.isl||[]).map(v=>[Math.min(...v.map(p=>p[0])),Math.max(...v.map(p=>p[0])),Math.min(...v.map(p=>p[1]))]);for(let i=0;i<=160;i++){const X=i*10;let y=floorAt(curA,X)||GF;for(const q of I)if(X>q[0]&&X<q[1])y=Math.min(y,q[2]);tT.push(y);}}return tT[cl(Math.round(x/10),0,160)];}
/* ---------- ВНЕЗАПНАЯ СМЕРТЬ: сирена → 2,6 с на подготовку → ловушка идёт, раунд всегда кончается ---------- */
const SDW=2.6,SAWR=215,SDEND={rain:55,saws:62,lwall:62,swall:62,ceil:50,L:85};
const SIDE={saws:1,lwall:1,swall:1};
const away=k=>G.sdOn&&G.hz.sd===k?1-sm(G.sdT/2):1; // то, что мешало бы ловушке, втягивается
const liqV=u=>6.5+Math.min(9,u*.16); // скорость подъёма жидкости
/* передний край левой пилы (правая — зеркально) и высота острия шипов: только от времени */
function sawX(sT){const u=sT-SDW,w=G&&G.A&&G.A.sx||X0;if(u<0)return w-60;const d=150+X0-w,T=d/62,a=sm(u/T)*d,v=Math.max(0,u-T);return Math.min(930,w-60+a+v*9+v*v*0.16);}
function ceilY(sT){const u=sT-SDW;if(u<0)return Y0-30+sm(sT/1.2)*14;const v=Math.max(0,u-1.2);return Math.min(758,Y0-16+sm(u/1.2)*52+v*8+v*v*0.2);}
const FH_SD=window.FH_SD={W:SDW,R:SAWR,sawX,ceilY,sawY:A=>A.sawY||572,side:k=>!!SIDE[k],on:()=>!!(G&&G.A&&G.A.cap&&G.sdOn),act:()=>G.sdT>SDW};
const snd=(k,a)=>{if(!G.pred&&SFX[k])SFX[k](a);};
const at=(M,t,dt,u0)=>{const [u]=cyc(M,t);return u>=u0&&u-dt<u0;}; // цикл механизма только что прошёл отметку u0
/* пила коснулась машины — разрубила: взрыв, раунд проигран. Шлем и щит не спасают */
function slice(car,x,y){if(car.dead||car.sf>0||G.state!=='play'||G.pred||G.demo||car.pending)return;if(window.FH_soft&&FH_soft(car,x,y))return;if(car.inv>0&&G.time<3)return;car.armor=0;car.inv=0;if(car.weapon==='shield')dropWeapon(car);car.dmg=Math.max(car.dmg||0,2.6);car.cut=1;car.mk=1;hit(car);
 for(const o of G.cars)if(o!==car&&!o.dead&&!o.pending)o.inv=Math.max(o.inv||0,.05);burst(x,y,30,'#ffe28a',760,5,.5);burst(x,y,14,'#ff8a2b',560,7,.6);G.shake=Math.max(G.shake,18);SFX.hit(1);snd('sawIn');}
function sdHit(car,q){if(car.dead)return;if(q&&G.sdT>14){car.armor=0;car.inv=0;if(car.weapon==='shield')dropWeapon(car);}car.mk=1;hit(car);}
function sdStep(dt){const A=G.A,h=G.hz,T0=G.sdT,k=h.sd;
 G.ceil=-9000;if(G.shake===2.5||G.shake===6)G.shake=T0<SDW?1.5:0.5;const L=G.parts[G.parts.length-1];if(L&&L.y<-5000)G.parts.pop();
 if(T0<SDW)return;const u=T0-SDW;if(u<dt*1.5&&!h.sa){h.sa=1;if(k!=='rain')snd(k==='water'?'water':k==='swall'?'press':SIDE[k]?'sawIn':k==='ceil'?'spike':'lava',1);G.shake=Math.max(G.shake,9);}
 if(k==='rain'){const n=Math.max(.45,1.6-u*.03);h.rn=(h.rn||0)+dt;if(h.rn>n&&window.FALLEN){h.rn-=n;h.rk=(h.rk||0)+1;const q=h.rk*31+(h.sT|0)*7,x=360+hash(q)*880,M=MM.find(m=>m.t==='drop');FALLEN.add(FALLEN.pick(M?M.skin:'junk',Math.floor(hash(q+3)*97)),x,ceilAt(A,x)+20,(hash(q+5)-.5)*260,60,0,(hash(q+9)-.5)*7);}}
 else if(!SIDE[k]&&k!=='ceil')h.wl=Math.max((A.yc||A.yT)+10,h.wl-liqV(u)*dt);
 if(T0>(SDEND[k]||SDEND.L)&&!G.pred)for(const c of G.cars)sdHit(c,1);} // страховка: дольше раунд не длится
/* гигантские пилы и потолок с шипами против машины */
function sdCollide(car){const A=G.A,k=G.hz.sd,sT=G.sdT;if(sT<SDW||(!SIDE[k]&&k!=='ceil'))return;const cs=Math.cos(car.a),sn=Math.sin(car.a);
 if(k==='lwall'||k==='swall'){const f=sawX(sT);for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(wx-c.r*.8<f||wx+c.r*.8>1600-f){const s=wx<800?1:-1;car.vx=Math.max(Math.abs(car.vx),260)*s;slice(car,s>0?f:1600-f,wy);break;}}}
 else if(k==='saws'){const f=sawX(sT),v=(sawX(sT+0.02)-f)/0.02,y=FH_SD.sawY(A);
  for(const s of [-1,1]){const x=s<0?f-SAWR:1600-f+SAWR;if(Math.abs(car.x-x)>SAWR+190)continue;
   for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,dx=wx-x,dy=wy-y,d2=dx*dx+dy*dy,rr=c.r+SAWR;if(d2>=rr*rr)continue;if(c.tmp)continue;const d=Math.sqrt(d2)||1e-3,nx=dx/d,ny=dy/d,px=x+nx*SAWR,py=y+ny*SAWR;
    slice(car,px,py);const cut=!(car.mcd>0);kick(car,wx,wy,c,nx,ny,rr-d,-s*v,0,0.3,cut?360:0);
    if(cut){car.vx+=ny*s*170;car.vy-=nx*s*170;ouch(car,0.26,px,py,'cut');car.sawCutT=G.time;if(!G.pred){burst(px,py,12,'#ffe28a',560,4,0.4);burst(px,py,5,'#ff8a2b',420,5,0.4);SFX.hit(0.8);}}}}
 }else{const y=ceilY(sT),v=(ceilY(sT+0.02)-y)/0.02;if(car.y-150>y)return;
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,pen=y-(wy-c.r);if(pen<=0)continue;
   if(!car.dead&&!c.tmp&&!(car.inv>0&&sT<14)){onSpikes(car);kick(car,wx,wy,c,0,1,Math.min(16,pen),0,v,0,60);break;}if(c.t==='head')sdHit(car,1);const cut=!(car.mcd>0);kick(car,wx,wy,c,0,1,Math.min(16,pen),0,v,0.1,cut?160:0);
   if(cut){ouch(car,0.16,wx,y,'cut');if(!G.pred){burst(wx,y,8,'#ffe28a',380,3,0.35);snd('spike',0.4);}}}}}
const _hb=hzBuild;hzBuild=function(){_hb();const A=G.A;if(!A.cap||!G.hz.m)return;ensure(A);const t=G.hz.mt||0;
 for(let i=0;i<MM.length;i++){const M=MM[i],p=place(i,t),K=KI[i];if(!K)continue;K.hit=false;K.vx=p.vx;K.vy=p.vy;
  if(M.t==='belt')setRect(K,M.x0,M.y-3,M.x1,M.air?M.y+26:M.y+14);
  else if(M.t==='train'){setRect(K,p.x-M.L/2+(p.k<0?250:10),p.y-M.h,p.x+M.L/2-(p.k<0?10:250),p.y-M.h+26);if(p.on===2){K.vx=p.vx*.22;K.vy=0;}} // крыша вагонов — твёрдая: можно запрыгнуть и ехать поверх
  else if(M.t==='lift')setRect(K,p.x-M.w/2,p.y,p.x+M.w/2,p.y+M.h);
  else if(M.t==='press')setRect(K,p.x-M.w/2,Math.min(M.y0-60,p.y-60),p.x+M.w/2,p.y);
  else if(M.t==='trap'){if(G.hz.m[i].o)continue;setRect(K,M.x0,M.y,M.x1,M.y+16);}
  G.kin.push(K);}};

/* ---------- шаг: люки, качели, жидкость, лучи ---------- */
const inPlay=()=>G.state==='play';
const KILL={saw:1,grind:1,dsaw:1,axe:1,fist:1,tesla:1,laser:1,flame:1,train:1,mines:1,spikes:1,ball:1,roll:1,drop:1,beam:1,steam:1,magnet:1};
/* опасность места для возрождения: 0 — сюда не достаёт ни один механизм */
function danger(x,y){let q=0;if(!G.A.cap||!G.hz||!G.hz.m)return 0;const R=(a,b,m)=>{if(x>a-m&&x<b+m)q+=1+Math.min(1,Math.min(x-a+m,b+m-x)/200);};
 for(const M of MM){const t=M.t,r=M.r||0;if(t==='saw'){if(M.arm)R(M.arm<0?-99:M.ax,M.arm<0?M.ax:1e4,r+90);else R(M.x0||M.x,M.x1||M.x,r+90);}else if(t==='dsaw')R(M.x-Math.abs(M.sw||0),M.x+Math.abs(M.sw||0),r+90);else if(t==='grind')R(M.x,M.x,r+90);
  else if(t==='trap')R(M.x0,M.x1,60);else if(t==='press'||t==='flame'||t==='beam'||t==='steam')R(M.x-(M.w||60)/2,M.x+(M.w||60)/2,80);else if(t==='roll')R(M.cx-M.A,M.cx+M.A,r);else if(t==='axe'||t==='ball'){const s=(M.L||0)*Math.sin(M.A||0);R(M.px-s,M.px+s,r+50);}
  else if(t==='bar')R(M.x-M.L,M.x+M.L,20);else if(t==='drop')(M.xs||[]).forEach(a=>R(a,a,60));else if(M.x0!=null&&KILL[t])R(M.x0,M.x1,70);else if(M.x!=null&&KILL[t]&&t!=='magnet')R(M.x,M.x,(M.w||80)/2+90);}
 return q;}
window.FH_danger=danger;
const _hs=hzStep;hzStep=function(dt){const A=G.A,h=G.hz;if(A.cap&&h.m){ensure(A);if(G.state!=='count')h.mt+=dt;const t=h.mt;
  if(inPlay()&&!G.sdOn&&!G.noSD&&G.time>(h.sT||27)&&!G.demo){G.sdOn=true;G.sdT=0;}
  if(G.sdOn&&inPlay())sdStep(dt);
  if(inPlay()&&window.FALLEN)for(let i=0;i<MM.length;i++){const M=MM[i];if(M.t!=='drop'||t<1.4||!at(M,t,dt,1.3)||(G.sdOn&&h.sd==='ceil'))continue;const p=place(i,t-dt),z=hash(p.k*13+5)-.5;FALLEN.add(FALLEN.pick(M.skin,p.n),p.x,M.cy[p.j]+24,z*(M.skin==='ice'?0:170),30,0,M.skin==='ice'?0:z*5);}
  if(inPlay()&&!G.pred&&!G.demo)for(const M of MM){ // звуки механизмов — в тот самый миг цикла
   if(M.t==='press'&&t>(M.at||0)&&at(M,t,dt,M.T-2.28)&&away('ceil')>0.9){snd('press');G.shake=Math.max(G.shake,5);}else if(M.t==='belt'&&M.rev&&Math.floor(t/M.rev)!==Math.floor((t-dt)/M.rev))snd('belt');
   else if(M.t==='beam'&&at(M,t,dt,M.T-M.on))snd('beam');else if(M.t==='dsaw'&&t>M.at&&at(M,t-M.at,dt,.9))snd('sawIn');else if((M.t==='steam'||M.t==='magnet')&&t>M.at&&at(M,t-M.at+M.T-M.on-M.warn,dt,M.T-M.on))snd('beam');else if((M.t==='tesla'||M.t==='laser')&&P[MM.indexOf(M)].on===2&&G.hz['z'+MM.indexOf(M)]!==P[MM.indexOf(M)].k){G.hz['z'+MM.indexOf(M)]=P[MM.indexOf(M)].k;snd('beam');}else if(M.t==='train'&&t>M.at){const u=(t-M.at+M.T-M.run-M.warn)%M.T,o=M.T-M.run-M.warn;if(u>=o&&u-dt<o){snd('belt');}if(u>=o+M.warn&&u-dt<o+M.warn){snd('press');}if(u>o)G.shake=Math.max(G.shake,u>o+M.warn?7:2);}else if(M.t==='trap'&&at(M,t,dt,M.T-M.on-M.warn))snd('creak');}
  if(G.loose&&A.liq.k!=='water')for(const o of G.loose)if(o.y>h.wl+8)o.life=Math.min(o.life,0.2); // обломки в лаве и кислоте сгорают
  for(let i=0;i<MM.length;i++){const M=MM[i],s=h.m[i];
   if(M.t==='trap'){const [u]=cyc(M,t),op=u>M.T-M.on&&t>(M.at||0);s.wr=!op&&t>(M.at||0)-1&&u>M.T-M.on-M.warn?1:0;if(op&&!s.o){s.o=1;if(!G.pred){SFX.clang();}}else if(!op&&s.o&&!carIn(M.x0,M.x1,M.y-4,M.bot)){s.o=0;if(!G.pred)SFX.wood();}s.a=cl(s.a+(s.o?5:-6)*dt,0,1);}
   else if(M.seesaw){let a=s.a/1000,w=s.w/100;w+=-a*5*dt;w*=1-0.9*dt;a+=w*dt;if(a>M.max){a=M.max;if(w>0)w*=-0.15;}if(a<-M.max){a=-M.max;if(w<0)w*=-0.15;}s.a=a*1000;s.w=cl(w,-5.5,5.5)*100;}
   else if(M.t==='mines')for(let j=0;j<s.c.length;j++)if(s.c[j]>0)s.c[j]-=dt;}
 }
 _hs(dt);if(A.cap&&h.m)for(const car of G.cars)carStep(car,dt);};
/* волна: несколько бегущих синусов. Лава тяжёлая и медленная. Одна и та же и для физики, и для картинки */
const wave=(x,t0)=>{const t=t0+(G&&G.hz&&G.hz.wp||0);return curA&&curA.liq.k==='lava'?Math.sin(x*0.0085+t*0.7)*6+Math.sin(x*0.021-t*1.05)*3:Math.sin(x*0.0061+t*0.95)*4.5+Math.sin(x*0.0137-t*1.75)*4.5+Math.sin(x*0.031+t*2.7)*2.2;}; // wp — случайный сдвиг раунда (от хозяина), чтобы волна не доставала всегда одну и ту же сторону
const slope=(x,t)=>(wave(x+30,t)-wave(x-30,t))/60;
window.FH_wave=wave;
/* лава и кислота: первые два касания жгут и подбрасывают, третье за раунд — взрыв. Считает только хозяин, в снимки не попадает */
const DIP=new WeakMap(),WDG=new WeakMap();
function carStep(car,dt){const h=G.hz,t=h.mt;car.wallT=0; // в капсуле едем по стене и потолку сами — без старого «броска» к центру
 if(car.mcd>0)car.mcd-=dt;const cs=Math.cos(car.a),sn=Math.sin(car.a);
 // прижим только на СТЕНЕ (без него колёсам не за что держаться). К потолку не липнем: заехал по дуге с разгона, прокатился чуть-чуть и падаешь — как в Drive Ahead
 if(!G.A.flat&&car.inp&&!car.dead&&car.grounded>0&&car.gny>-0.72&&car.gny<0.5){const sp=Math.hypot(car.vx,car.vy),F=cl((sp-230)/200,0,1)*(G.A.g||1500)*FEEL.g*.9*cl((.5-car.gny)/.35,0,1);if(F>0){const cx=cl(car.x,264,1336);let nx=cx-car.x,ny=car.y<Y0+260?Y0+260-car.y:0;const l=Math.hypot(nx,ny)||1;car.vx-=nx/l*F*dt;car.vy-=ny/l*F*dt;}}
 // жидкость
 let sub=0,tot=0,headIn=0;const wl=h.wl+wave(car.x,t),kind=G.A.liq.k;
 if(car.y+140>wl){for(const c of car.circles){if(c.tmp)continue;const wy=car.y+c.lx*sn+c.ly*cs,r2=c.r*c.r;tot+=r2;const s=cl((wy+c.r-wl)/(2*c.r),0,1);sub+=s*r2;if(c.t==='head'&&s>0.75)headIn=1;}sub/=tot||1;}
 // цирк: машина может заклиниться между краем качелей и стенкой ямы — через секунду её выталкивает наверх сквозь доску
 for(const M of MM)if(M.seesaw){const st=car.inp&&!car.dead&&car.y>GF-45&&Math.abs(car.x-M.x)<M.L+60&&Math.hypot(car.vx,car.vy)<90,w0=WDG.get(car)||0,q=st||w0<0?w0+dt:0;if(q>1){const na=normA(car.a);car.vy=-800;car.vx=Math.abs(car.x-M.x)>M.L-60?-Math.sign(car.x-M.x)*60:car.inp*120;car.w=-na*2.4;WDG.set(car,-.55);}else WDG.set(car,q);}
 if(sub>0){
  if(kind==='water'){const g=G.A.g*(G.gmul||1)*FEEL.g;if(!(car.wet>0)&&car.vy>220)snd('splash',cl(car.vy/900,0.25,1));
   // сначала машина плавает, как поплавок, потом набирает воды (flt 0→1 за ~9 с, тяжёлая быстрее), кренится мотором вниз и тонет. Нитро выталкивает и сушит
   const nit=car.nOn&&!car.dead;car.flt=cl((car.flt||0)+(nit?-0.5:sub>0.25?0.11*Math.sqrt(car.m||1):0)*dt,0,1);const fl=car.flt,sink=fl*fl*(3-2*fl);
   car.vy-=g*(2.2-(car.dead?0.9:1.32*sink))*sub*dt;car.vx*=1-1.5*sub*dt;car.vy*=1-(3.4+sink)*sub*dt;
   const tilt=slope(car.x,t)*1.6+(car.f||1)*0.5*sink+Math.sin(t*1.7+car.idx*2)*0.07,na=normA(car.a-tilt);car.w+=(cl(-na*3.4,-2.6,2.6)-car.w)*Math.min(1,5*sub*dt);car.tiA=0;car.airT=0;
   if(car.inp&&!car.dead){const tv=car.inp*(300-110*sink)*(car.spd||1);if((tv-car.vx)*car.inp>0)car.vx+=car.inp*Math.min(950*dt,Math.abs(tv-car.vx));}
   if(nit){car.vy-=g*0.75*Math.min(1,sub*1.6)*dt;if(car.vy<-560)car.vy=-560;}
   if(headIn&&!car.dead){car.drn=(car.drn||0)+dt;if(car.drn>(G.sdOn?.7:1.5))G.sdOn?sdHit(car,1):hit(car);}else car.drn=0;
  }else if(sub>0.03){const top=G.sdOn?-430:-900;if(!car.dead){burnCar(car,(kind==='lava'?0.9:0.55)*dt);if(car.vy>-150&&!(car.mcd>0)){car.vy=top;car.vx+=(800-car.x)*0.25;car.w*=0.4;car.mcd=0.25;if(!G.pred){SFX.sizzle();burst(car.x,wl,14,kind==='lava'?'#ff8a1a':'#a8f03a',380,6,0.6);{const n=(DIP.get(car)||0)+1;DIP.set(car,n);if(n>=3&&!(car.inv>0)&&G.state==='play'&&!car.pending&&G.gm!=='ball'){car.mk=1;car.pending=true;spikeBoom(car);}}if(G.sdOn)damage(car,kind==='lava'?0.3:0.22,car.x,wl,'dent');}}if(headIn)G.sdOn?sdHit(car,1):hit(car);}
   else{car.vx*=1-2*dt;car.vy*=1-4*dt;if(sub>0.7)car.vy+=(60-car.vy)*Math.min(1,4*dt);}}
 }else{car.drn=0;if(car.flt>0)car.flt=Math.max(0,car.flt-0.3*dt);}
 car.wet=sub;
 for(let i=0;i<MM.length;i++){const M=MM[i],p=P[i];
  if(M.t==='beam'&&p.e>0.2){const dx=car.x-M.x,hw=M.w/2+34;if(Math.abs(dx)<hw&&car.y<M.y+20){const lv=M.skin==='lava',tp=G.A.yT+150,k=cl((car.y-tp)/200,-0.3,1)*(Math.abs(dx)<M.w/2?1:0.7);const tv=-(lv?980:760)*k;if(car.vy>tv)car.vy+=(tv-car.vy)*Math.min(1,(lv?9:7)*dt);car.w*=1-2.5*dt;car.vx+=-dx*1.5*dt;
    if(lv&&!car.dead)burnCar(car,0.7*dt);}}
 }}

/* ---------- столкновения ---------- */
const FAKE={lx:0,ly:0,r:0,t:'body'};
function kick(car,wx,wy,c,nx,ny,pen,vx,vy,e,min){const px=wx-nx*c.r,py=wy-ny*c.r,rx=px-car.x,ry=py-car.y;const vn=(car.vx-car.w*ry-vx)*nx+(car.vy+car.w*rx-vy)*ny;
 const need=Math.max(vn<0?-(1+e)*vn:0,min-vn>0?min-vn:0);if(need>0){const rn=(rx*ny-ry*nx)*0.45,j=Math.min(1500,need)/(car.invM+car.invI*rn*rn);car.vx+=j*nx*car.invM;car.vy+=j*ny*car.invM;car.w+=car.invI*rn*j;}
 if(pen>0){car.x+=nx*pen*0.5;car.y+=ny*pen*0.5;}return vn;}
function ouch(car,am,px,py,kind){if(car.mcd>0)return false;car.mcd=0.15;if(!G.pred){damage(car,am,px,py,kind);G.shake=Math.max(G.shake,6);}return true;}
const _kc=kinCollide;kinCollide=function(car){const A=G.A;if(!A.cap||!G.hz.m){_kc(car);return;}ensure(A);if(G.sdOn&&G.state==='play')sdCollide(car);
 for(const K of KI)if(K)K.hit=false;const vx0=car.vx;_kc(car);
 for(const K of KI)if(K&&K.hit&&K.vx&&car.grounded>0){const a=(car.inp?420:1500)*DT;car.vx+=cl(K.vx-car.vx,-a,a);} // лента и платформа везут машину с собой
 for(let i=0;i<MM.length;i++){const M=MM[i],p=P[i];let R=0;if(car.sf>0&&KILL[M.t])continue; // только что возродился — пилы и ловушки проходят сквозь
  switch(M.t){
  case 'saw':if(p.e<0.05)continue;R=M.r;break;case 'ball':if(p.e<0.1)continue;case 'roll':R=M.r;break;case 'drop':if(p.on!==2||G.hz.m[i].k===p.k)continue;R=M.skin==='ice'?15:26;break;
  case 'bar':barHit(car,M,p,i);continue;case 'dsaw':if(p.e<.06)continue;R=M.r;break;case 'steam':case 'magnet':pullHit(car,M,p);continue;case 'grind':R=M.r;break;case 'axe':axeHit(car,M,p);continue;case 'fist':if(p.e<.03)continue;R=M.r;break;case 'tesla':case 'laser':case 'flame':case 'train':zapHit(car,M,p);continue;case 'mines':minesHit(car,M,G.hz.m[i]);continue;case 'spikes':spikesHit(car,M);continue;default:continue;}
  const ddx=car.x-p.x,ddy=car.y-p.y,far=R+170;if(ddx*ddx+ddy*ddy>far*far)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;let dx=wx-p.x,dy=wy-p.y;const d2=dx*dx+dy*dy,rr=c.r+R;if(d2>=rr*rr)continue;const d=Math.sqrt(d2)||1e-3,nx=dx/d,ny=dy/d,pen=rr-d,px=p.x+nx*R,py=p.y+ny*R;
   if(M.t==='fist'){const go=p.on===2;if(c.t==='head'&&go){car.mk=1;hit(car);}kick(car,wx,wy,c,nx,ny,pen,p.vx*.4,0,.2,0);if(go&&!(car.fsT>G.time)){car.fsT=G.time+.8;if(car.fsT>1e8)car.fsT=0;car.vx=M.s*1050;car.vy=Math.min(car.vy,-430);car.w+=M.s*2.2;if(!G.pred){damage(car,.22,px,py,'dent');burst(px,py,18,'#ffd23f',620,6,.45);G.rings.push({x:px,y:py,r:14,life:.35});G.shake=Math.max(G.shake,14);SFX.hit(1);SFX.boom();}}break;}
   else if(M.t==='saw'||M.t==='grind'||M.t==='dsaw'){if(c.tmp)continue;slice(car,px,py);
     const cut=!(car.mcd>0);kick(car,wx,wy,c,nx,ny,pen,p.vx,p.vy,0.3,cut?(M.safe?200:330):0);if(cut){const dr=M.dir||(p.vx<0?-1:1);car.vx+=-ny*dr*(M.safe?150:210);car.vy+=nx*dr*(M.safe?150:210);ouch(car,M.safe?0.03:0.1,px,py,'cut');car.sawCutT=G.time;if(!G.pred){burst(px,py,7,'#ffe28a',420,3,0.35);SFX.hit(0.5);}}}
   else if(M.t==='drop'){G.hz.m[i].k=p.k;if(c.t==='head'){car.mk=1;hit(car);}kick(car,wx,wy,c,nx,ny,0,0,p.vy,0.1,0);if(!G.pred){damage(car,0.14,px,py,'dent');SFX.hit(1);M.skin==='ice'?SFX.ice():SFX.glass();burst(p.x,p.y,16,M.skin==='ice'?'#dff4ff':'#ffd23f',360,6,0.5);G.shake=Math.max(G.shake,8);}break;}
   else{const sp=Math.hypot(p.vx,p.vy);if(c.t==='head'&&sp>60){car.mk=1;hit(car);}const vn=kick(car,wx,wy,c,nx,ny,pen,p.vx,p.vy,0.25,0);if(vn<-220&&ouch(car,Math.min(0.22,-vn/4500),px,py,'dent')&&!G.pred)SFX.hit(1);}
  }}};
/* гейзер подбрасывает к потолку, магнит притягивает и через пару секунд роняет */
function pullHit(car,M,p){if(p.on!==2||p.e<.2||car.sink)return;const g=(G.A.g||1500)*FEEL.g,dx=car.x-M.x;
 if(M.t==='steam'){if(Math.abs(dx)>M.w*.75||car.y<GF-M.len)return;const k=cl(1-(GF-car.y)/M.len,0,1);if(car.vy>-980)car.vy-=(g*1.1+3600*k)*p.e*DT;car.vx-=dx*1.2*DT;return;}
 const dy=car.y-(Y0+120),d=Math.hypot(dx,dy);if(Math.abs(dx)>230||d>M.R)return;const f=(g*1.25+900*(1-d/M.R))*p.e;if(car.vy>-620)car.vy-=f*DT;car.vx-=cl(dx*7,-900,900)*DT;if(dy<70){car.vy*=1-6*DT;car.vx*=1-3*DT;}}
/* топор режет всем лезвием: середина и два рога */
const AXP=[[0,4,34],[-52,-10,26],[52,-10,26],[-92,-44,16],[92,-44,16]];
function axeHit(car,M,p){if(p.e<.35||car.dead)return;const dx=car.x-p.x,dy=car.y-p.y;if(dx*dx+dy*dy>300*300)return;const ca=Math.cos(-p.a),sa=Math.sin(-p.a),cs=Math.cos(car.a),sn=Math.sin(car.a);
 for(const [bx,by,r] of AXP){const X=p.x+bx*ca-by*sa,Y=p.y+bx*sa+by*ca;for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,ex=wx-X,ey=wy-Y,q=c.r*.9+r;if(ex*ex+ey*ey>=q*q)continue;car.vx+=p.vx*.8;car.vy=Math.min(car.vy,-240);slice(car,X,Y);return;}}}
/* молния, лазер, огонь, поезд */
function zapHit(car,M,p){if(p.on!==2||(p.e<.4&&M.t!=='train'))return;const cs=Math.cos(car.a),sn=Math.sin(car.a);let x0,x1,y0,y1;
 if(M.t==='tesla'){x0=M.x0;x1=M.x1;y0=M.y-M.h-5;y1=M.y-M.h+5;}else if(M.t==='laser'){x0=p.x-6;x1=p.x+6;y0=Y0;y1=p.yb;}else if(M.t==='flame'){x0=M.x-M.w*.42;x1=M.x+M.w*.42;y0=M.y-M.len*p.e;y1=M.y+10;}else{x0=p.x-M.L/2;x1=p.x+M.L/2;y0=M.y-M.h+38;y1=M.y+20;}
 if(car.x<x0-150||car.x>x1+150||car.y<y0-150||car.y>y1+150)return;
 for(const c of car.circles){if(c.tmp)continue;const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,qx=cl(wx,x0,x1),qy=cl(wy,y0,y1),dx=wx-qx,dy=wy-qy,r=c.r*.85;if(dx*dx+dy*dy>=r*r)continue;
  if(M.t==='flame'){if(!car.dead){burnCar(car,1.15*DT);car.vy-=900*DT;if(!G.pred&&hash((G.time*60)|0)<.04)SFX.sizzle();}return;}
  if(M.t==='train'){const s=Math.sign(p.vx)||1;if(!car.dead){car.vx=s*1150;car.vy=-620;car.w+=s*5;if(!G.pred){SFX.boom();G.shake=Math.max(G.shake,22);}}else if(car.y>y0){car.vx=s*900;car.vy=Math.min(car.vy,-300);}slice(car,qx,qy);return;}
  if(!car.dead){car.vy=Math.min(car.vy,-260);if(!G.pred)burst(qx,qy,20,M.t==='tesla'?'#8fe6ff':'#ff5a5a',520,5,.5);}slice(car,qx,qy);return;}}
function barHit(car,M,p,i){if(M.seesaw&&(WDG.get(car)||0)<0)return; // её как раз выталкивает из ямы: доска не мешает
 const L=M.L,dx=car.x-M.x,dy=car.y-M.y,far=L+170;if(dx*dx+dy*dy>far*far)return;
 if(M.hub)for(const c of car.circles){const cs=Math.cos(car.a),sn=Math.sin(car.a),wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,ex=wx-M.x,ey=wy-M.y,d=Math.hypot(ex,ey);if(d>=c.r+M.hub||d<1e-3)continue;
  const nx=ex/d,ny=ey/d,bx=-p.w*ny*M.hub,by=p.w*nx*M.hub;car.vx-=bx;car.vy-=by;staticContact(car,c,wx,wy,nx,ny,Math.min(8,c.r+M.hub-d));car.vx+=bx;car.vy+=by;}
 const s=M.seesaw?G.hz.m[i]:null,arms=M.seesaw?1:M.n===2?1:M.n===4?2:M.n;
 for(let q=0;q<arms;q++){const a=p.a+q*Math.PI/arms,ca=Math.cos(a),sa=Math.sin(a),hh=M.h/2;
  for(const c of car.circles){const cs=Math.cos(car.a),sn=Math.sin(car.a),wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs,rx=wx-M.x,ry=wy-M.y,lx=rx*ca+ry*sa,ly=-rx*sa+ry*ca;
   if(lx<-L-c.r||lx>L+c.r||ly<-hh-c.r||ly>hh+c.r)continue;let nx,ny,pen;const qx=cl(lx,-L,L),qy=cl(ly,-hh,hh),ex=lx-qx,ey=ly-qy,d=Math.hypot(ex,ey);
   if(d>1e-3){if(d>=c.r)continue;nx=ex/d;ny=ey/d;pen=c.r-d;}else{const side=(-(car.x-M.x)*sa+(car.y-M.y)*ca)<0?-1:1;nx=0;ny=side;pen=c.r+hh-side*ly;}
   const Nx=nx*ca-ny*sa,Ny=nx*sa+ny*ca,cx=wx-Nx*c.r-M.x,cy=wy-Ny*c.r-M.y,om=s?s.w/100:p.w,bx=-om*cy,by=om*cx;
   car.vx-=bx;car.vy-=by;const v0x=car.vx,v0y=car.vy;staticContact(car,c,wx,wy,Nx,Ny,Math.min(8,pen));
   if(s){const jx=(car.vx-v0x)*car.m,jy=(car.vy-v0y)*car.m;s.w=cl(s.w-(cx*jy-cy*jx)/30000*(Math.abs(jy)>60?190:100),-550,550);}
   car.vx+=bx;car.vy+=by;}}}
function mineAt(M,j,t){return [M.xs[j]+Math.sin(t*0.6+j*2)*14,G.hz.wl+wave(M.xs[j],t)-4];}
function minesHit(car,M,s){if(car.y<G.hz.wl-190)return;const t=G.hz.mt;for(let j=0;j<s.c.length;j++){if(s.c[j]>0)continue;const [x,y]=mineAt(M,j,t);if(Math.abs(car.x-x)>150)continue;const cs=Math.cos(car.a),sn=Math.sin(car.a);
  for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(Math.hypot(wx-x,wy-y)<c.r+21){s.c[j]=M.T;const k=car.x<x?-1:1;car.vy=Math.min(car.vy,-760);car.vx+=(Math.abs(800-car.x)>300?Math.sign(800-car.x):k)*330;car.w+=k*1.2;if(c.t==='head'){car.mk=1;hit(car);}
    if(!G.pred){damage(car,0.4,x,y,'dent');burst(x,y,26,'#ff8a2b',520,9,0.7);burst(x,y,14,'#ffe28a',380,6,0.5);burst(x,y,16,'#bfeaff',420,6,0.8);G.rings.push({x,y,r:16,life:0.4});G.shake=Math.max(G.shake,14);SFX.boom();SFX.splash();}break;}}}}
function spikeBoom(car){const x=car.x,y=car.y;damage(car,.9,x,y+20,'dent');burnCar(car,1);burst(x,y,34,'#ff8a2b',620,11,.8);burst(x,y,22,'#ffe28a',480,7,.6);burst(x,y,14,'#4a4650',360,12,1);G.rings.push({x,y,r:20,life:.45});G.shake=Math.max(G.shake,20);SFX.boom();try{snd('spike',.6);}catch(e){}}
/* боковые шипы: первые 6 секунд рвут и отбрасывают (иначе раунд кончался бы, не начавшись), потом любое касание — взрыв */
/* напоролась на шипы: взрыв. Решает только хозяин */
function onSpikes(car){if(G.pred||car.sf>0||G.state!=='play'||car.dead||car.pending)return;car.mk=1;car.spk=1;car.pending=true;spikeBoom(car);}
function spikesHit(car,M){const v=M.d==='l'||M.d==='r',x0=v?(M.d==='r'?M.x:M.x-26):M.x,x1=v?x0+26:M.x+M.w,y0=v?M.y:M.d==='u'?M.y-28:M.y,y1=v?M.y+M.w:y0+28;if(car.x<x0-150||car.x>x1+150||car.y<y0-150||car.y>y1+150)return;const cs=Math.cos(car.a),sn=Math.sin(car.a),nx=M.d==='r'?1:M.d==='l'?-1:0,ny=M.d==='u'?-1:M.d==='d'?1:0;
 for(const c of car.circles){const wx=car.x+c.lx*cs-c.ly*sn,wy=car.y+c.lx*sn+c.ly*cs;if(wx+c.r<x0||wx-c.r>x1||wy+c.r<y0||wy-c.r>y1)continue;if(!car.dead&&!(car.inv>0)&&!(window.MODEhit&&G.gm==='ball')&&(ny||G.time>6)){/* шипы — всегда взрыв, без отскока: и в полу, и на стенах */onSpikes(car);if(ny){car.vx*=.3;car.vy=-60;}else{car.vx=nx*90;car.vy*=.5;}car.mcd=.15;return;}if(ny&&car.dead){kick(car,wx,wy,c,nx,ny,0,0,0,0,40);return;}if(c.t==='head'){car.mk=1;hit(car);}const u=!(car.mcd>0);kick(car,wx,wy,c,nx,ny,0,0,0,0.2,u?(ny?830:520):0);if(u){ouch(car,ny?0.12:0.35,wx-nx*c.r,wy-ny*c.r,'cut');if(!G.pred)SFX.hit(0.7);}break;}}

/* ---------- бот не лезет под механизм ---------- */
const _bt=botThink;botThink=function(me,foe){let d=_bt(me,foe);
 if(G.A.cap&&!me.dead){if(me.wet>0.25&&G.A.liq.k==='water')return Math.abs(foe.x-me.x)<40?0:Math.sign(foe.x-me.x); // в воде — плывём к сопернику
  if(G.sdOn&&SIDE[G.hz.sd]&&me.grounded>0){const e=sawX(G.sdT)+150+Math.abs(me.vx)*0.2;if(me.x<e&&d<0)return 1;if(me.x>1600-e&&d>0)return -1;}}
 if(!G.A.cap||!G.hz.m||me.grounded===0||!d)return d;ensure(G.A);const v=Math.abs(me.vx);
 for(let i=0;i<MM.length;i++){const M=MM[i],p=P[i];let x=null,r=0;if(M.t==='saw'&&!M.safe&&!M.arm&&p.on){x=p.x;r=M.r+110;}else if(M.t==='trap'&&(G.hz.m[i].o||G.hz.m[i].wr)){x=800;r=(M.x1-M.x0)/2+95;}else if(M.t==='press'&&p.on){x=M.x;r=M.w/2+100;}else if(M.t==='beam'&&M.skin==='lava'&&p.on){x=M.x;r=170;}else if(M.t==='ball'&&M.L>300&&Math.abs(p.a)<0.55){x=M.px;r=250;}else if(M.t==='drop'&&p.on===1){x=p.x;r=110;}else if(M.t==='tesla'&&p.on){x=(M.x0+M.x1)/2;r=(M.x1-M.x0)/2+90;}else if(M.t==='flame'&&p.on){x=M.x;r=120;}else if(M.t==='laser'&&p.on===2){x=p.x;r=130;}else if(M.t==='dsaw'&&p.e>0){x=p.x;r=130;}else if(M.t==='axe'&&p.e>.5&&Math.abs(p.a)<.4){x=M.px;r=170;}
  if(x===null)continue;const dx=x-me.x;if(Math.abs(dx)<r+v*0.25&&dx*d>0)return Math.abs(dx)<r*0.6?-d:v>150?-d:0;}
 return d;};
/* бонусы — только внутри капсулы */
const _sp=spawnPickup;spawnPickup=function(){const n=G.crates.length;_sp();if(G.gm==='ball'&&G.crates.length>n){const k=G.crates[n];k.y=Math.max(k.y,820-rnd(80,185));return;}/* прыжок маленький — бонусы висят пониже */if(!G.A.cap||G.crates.length===n)return;const k=G.crates[n];for(let q=0;q<12;q++){if(k.y>G.A.yT+60&&k.y<G.hz.wl-30&&!MM.some((M,i)=>(M.t==='bar'&&Math.hypot(k.x-M.x,k.y-M.y)<M.L+20)||(M.t==='press'&&Math.abs(k.x-M.x)<110)||(M.t==='grind'&&Math.abs(k.x-M.x)<130)||(M.t==='dsaw'&&Math.abs(k.x-M.x)<95)||(M.t==='flame'&&Math.abs(k.x-M.x)<60)))return;k.x=rnd(380,(G.A.w||1600)-380);k.y=floorAt(G.A,k.x)-(Math.random()<0.5?55:rnd(150,300));}};

/* ================= КАМЕРА: ближе к машинам, плавно идёт за ними ================= */
const _uc=updateCam;let kz=0,CV={x:0,y:0,z:0},mL=0,VX=0,VY=0,FN=0;
/* пружина без перелёта: скорость камеры меняется плавно — ни рывков, ни дрожи */
const glide=(k,to,T,dt)=>{const w=2/T,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=cam[k]-to,v=(CV[k]+w*d)*dt;CV[k]=(CV[k]-w*v)*e;cam[k]=to+(d+v)*e;};
updateCam=function(dt,snap){if(!G||!G.A||!G.A.cap||G.demo||!G.cars||G.cars.length<2){_uc(dt,snap);return;}
 const A=G.A,W2=cv.width/SC,H2=cv.height/SC,WW=A.w||1600,L=Math.min(W2/(A.wide||1710),H2/(A.yB-A.yT+185)),me=camMe(),bl=G.ball,vw=c=>bl&&c.out>0?{x:bl.x,y:Math.max(bl.y,A.yT+150),vx:0,vy:0,dead:true,out:1}:c/* подбит в футболе: сама машина спрятана высоко в небе — смотрим за мячом */,a=vw(G.cars[0]),b=vw(G.cars[1]),F=me===null?null:me?b:a,O=F?(me?a:b):null;
 const ko_=G.state==='ko'&&G.heads.length?1:0;kz+=(ko_-kz)*(snap?1:1-Math.exp(-4*dt));const H=ko_?G.heads[0]:null;
 let x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);if(bl){x0=Math.min(x0,bl.x);x1=Math.max(x1,bl.x);y0=Math.min(y0,Math.max(bl.y,A.yT));y1=Math.max(y1,bl.y);}
 // как в прежней версии: своя машина всегда крупно (видно 720–880 единиц в ширину), соперник далеко — на краю экрана стрелка
 const zF=Math.min(W2/(x1-x0+430),H2/(y1-y0+230)),far=(F?Math.max(L*1.06,W2/(bl?1580:1370)):L)*(F?1-.13*FN:1),near=Math.max(far,F?W2/(bl?1340:1170):L*1.5);let z=cl(zF,far,near);if(ko_)z=Math.max(z,far*1.06);
 const hw=W2/(2*z),hh=H2/(2*z),sv=snap?0:1-Math.exp(-12*dt);if(F){VX+=((F.dead?0:cl(F.vx,-1100,1100))-VX)*sv;VY+=((F.dead?0:cl(F.vy,-1100,1100))-VY)*sv;}else VX=VY=0;if(snap)VX=VY=0;let cx=(x0+x1)/2,cy=(y0+y1)/2-hh*.02;if(H){cx+=(H.x-cx)*.35;cy+=(H.y-cy)*.25;}
 if(F){if(FN>0&&G.hz.sd==='ceil')cy-=hh*.35*FN;const px=F.x+VX*.2,py=F.y+VY*.3;cx=cl(cx,px-hw*.6,px+hw*.6);cy=cl(cy,py-hh*.36,py+hh*.36);} // смотрим чуть вперёд по ходу — быстрая машина не вылетает из кадра
 // не показываем пустоту за скалой; пол держим выше кнопок
 const ex=A.wide?20:95,lim=(q,h,w)=>{const lx=(A.wide?0:X0)-ex+w,rx=(A.wide?WW:X1)+ex-w,ty=A.yT-70+h,by=A.yB+(A.wide?150:165)-h;q.x=lx>rx?WW/2:cl(q.x,lx,rx);q.y=ty>by?(ty+by)/2:cl(q.y,ty,by);},q={x:cx,y:cy};lim(q,hh,hw);cx=q.x;cy=q.y;
 if(snap){cam.x=cx;cam.y=cy;cam.z=z;CV.x=CV.y=CV.z=0;kz=0;FN=0;return;}dt=Math.min(dt,.05);if(dt<=0)return;
 {const on=G.sdOn&&G.state==='play'&&(SIDE[G.hz.sd]||G.hz.sd==='ceil')?1:0;FN+=(on-FN)*(1-Math.exp(-1.6*dt));} // пилы с боков или шипы сверху — отъезжаем чуть-чуть, чтобы видеть их заранее
 glide('z',z,z<cam.z?.6:1.1,dt);const h1=H2/(2*cam.z),w1=W2/(2*cam.z),ey=F?cl((Math.abs(F.y-cam.y)/h1-.45)/.4,0,1):0,ex1=F?cl((Math.abs(F.x-cam.x)/w1-.64)/.25,0,1):0;glide('x',cx,.42-.2*ex1,dt);glide('y',cy,.42-.24*ey,dt);
 if(F&&!(F.out||bl&&F.inv>.9)){const mx=w1*.86,my=h1*.76,nx=cl(cam.x,F.x-mx,F.x+mx),ny=cl(cam.y,F.y-my,F.y+my);if(nx!==cam.x){cam.x=nx;CV.x+=(F.vx-CV.x)*Math.min(1,dt*14);}if(ny!==cam.y){cam.y=ny;CV.y+=(F.vy-CV.y)*Math.min(1,dt*14);}}
 lim(cam,h1,w1);
 window.FH_camL=L;};
window.FH_camMax=()=>{const A=G&&G.A;if(!A||!A.cap)return 1.6;const W2=cv.width/SC,L=Math.min(W2/(A.wide||1710),cv.height/SC/(A.yB-A.yT+185));return camMe()===null?L*1.5:Math.max(L*1.12,W2/(A.wide?1340:1170));};

window.MECH={away,P:()=>P,M:()=>MM,D,ensure,place,wave,mineAt,RIM,COL,floorAt,hash,NEWK:Object.keys(N6),roundPoly};
})();
