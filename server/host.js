/* бой на сервере: оба игрока присылают нажатия, сервер считает физику и рассылает одно и то же состояние обоим */
NET.on=true;NET.role='host';NET.mode='rtc';window.rlOn=()=>true;let seq=0;NET.srvIn=[null,null];
const nm=(s,d)=>String(s||d).slice(0,24).toUpperCase();
return {ARENAS,CARS,ARENA_KEYS,GK:Object.keys(GADGETS),get G(){return G;},
 start(o){const P=o.p||[];if(o.sv){SAVE.turPos=o.sv.turPos||{};if(o.sv.turLvl)SAVE.turLvl=o.sv.turLvl;}
  NET.m=o.m;NET.snapN=0;NET.rin=null;NET.sfx=[];IQS.forEach(q=>{q.q=[];q.base=q.dl=null;q.rin=null;});NET.srvIn=[null,null];paused=false;
  SEL.gm=o.gm||'classic';SEL.arena=ARENAS[o.ar]||o.ar==='random'?o.ar:'stadium';SEL.cars=[0,1].map(i=>P[i]&&CARS[P[i].type]?P[i].type:CAR_ORDER[0]);
  window.netPre=g=>{g.net={role:'host',srv:1};g.tut=false;g.names=[nm(P[0]&&P[0].name,'ИГРОК'),nm(P[1]&&P[1].name,'ДРУГ')];if(g.names[0]===g.names[1])g.names=g.names.map((n,i)=>n+' '+(i+1));[0,1].forEach(i=>{if(P[i]&&P[i].lo){g.loadout[i]=JSON.parse(JSON.stringify(P[i].lo));g.loadout[i].mt=FHW.unpack(P[i].mt);}});};
  startGame('pvp');if(o.sc){G.score=o.sc.slice(0,2).map(Number);if(o.mt>0)G.mtime=o.mt;}
  return {arena:Object.keys(ARENAS).find(k=>ARENAS[k]===G.A),names:G.names};},
 input(i,m){inPush(m,i);},
 tick(dt){for(let i=0;i<2;i++)NET.srvIn[i]=netRin(i);if(G.state!=='end')update(dt);G.parts.length=Math.min(G.parts.length,60);},
 snap(sim,z){NET.snapN++;const g=JSON.stringify(G,snapRep),x=JSON.stringify(NET.sfx.slice(-24)),n=performance.now();NET.sfx=[];
  return '{"t":"s","m":'+NET.m+',"T":'+Math.round(n)+',"c":['+IQS.map(q=>q.dl===null?'null':Math.round(n-q.dl)).join(',')+'],"q":'+(++seq)+',"sim":'+Math.round(sim*1000)+',"z":'+z+',"x":'+x+',"g":'+g+'}';}};
