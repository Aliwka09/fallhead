/* Собирает server/game.js: та же самая физика игры (index.html + assets/js), но без экрана и звука — для сервера.
   Запуск: node server/build.js — делается автоматически при каждой выкладке. Править game.js руками нельзя. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const SKIP=new Set(['direct','box','quests','menu2','uiscale','perf','sfx','relay','devkey','dev','stats','menubg','ui3','ui4','garage2','garage3','account','qr','web','predict','safe','stars','ko','fx3','liquid','arenaview','srv','shots','fit','fit2','wpnplace','arms','diag','duel','duelui','arsenalui']);
const html=fs.readFileSync(R+'/index.html','utf8');
const main=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>/HEAD CRASH/.test(s));
const files=[...html.matchAll(/<script src="assets\/js\/([a-z0-9]+)\.js/g)].map(m=>m[1]).filter(f=>!SKIP.has(f));
let src=main.replace(/\nrefreshMain\(\);\s*\nstartMatch\(true\);[\s\S]*$/,'\n');
for(const f of files)src+='\n;/* ==== '+f+' ==== */\n'+fs.readFileSync(R+'/assets/js/'+f+'.js','utf8');
const top=new Set([...src.matchAll(/^(?:async )?function (\w+)/gm)].map(m=>m[1]));for(const m of src.matchAll(/^(?:const|let|var) (.*)$/gm))for(const q of m[1].matchAll(/(?:^|[,;] ?|const |let )(\w+)\s*(?==|,|;|$)/g))top.add(q[1]);
const set=new Set([...src.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=(?!=)/g)].map(m=>m[1]));
['rlOn'].forEach(n=>set.add(n));const add=[...set].filter(n=>!top.has(n));
src=src.replace(/window\.([A-Za-z_$][\w$]*)/g,(a,n)=>set.has(n)?n:a).replace(/\b(const|let|var) (\w+)=\2=/g,'$1 $2=').replace(/(^|[;,{} \n])([A-Za-z_$][\w$]*)=\2(?=[;,\n])/g,'$1void 0');
const own=fs.readFileSync(__dirname+'/host.js','utf8').replace(/window\.([A-Za-z_$][\w$]*)/g,(a,n)=>set.has(n)?n:a);
fs.writeFileSync(__dirname+'/game.js','/* СОБРАНО АВТОМАТИЧЕСКИ: node server/build.js */\n'+fs.readFileSync(__dirname+'/stub.js','utf8')+'\nexport function makeGame(ENV){\n const {window,document,navigator,location,localStorage,sessionStorage,performance,Image,Audio,setTimeout,setInterval,clearTimeout,clearInterval,requestAnimationFrame,cancelAnimationFrame,addEventListener,removeEventListener,HTMLCanvasElement,HTMLImageElement,alert,innerWidth,innerHeight,devicePixelRatio,getComputedStyle,matchMedia,screen,visualViewport,history}=ENV;\n var '+add.join(',')+';\n'+src+'\n'+own+'\n}\n');
if(/^<<<<<<<|^>>>>>>>/m.test(src))throw new Error('в коде остались метки слияния');
console.log('server/game.js',Math.round(fs.statSync(__dirname+'/game.js').size/1024)+' КБ, файлы: '+files.join(' '));
