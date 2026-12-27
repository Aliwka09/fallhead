#!/usr/bin/env python3
"""Перед выкладкой: у каждого файла кода — номер по содержимому (телефон качает заново только изменённое), и список картинок с отпечатками для экрана загрузки."""
import hashlib,json,os,re,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
h=lambda p:hashlib.md5(open(R+p,'rb').read()).hexdigest()[:8]
SKIP=('assets/js/','assets/music/','assets/weapons/');OLD=('arena','canyon','city','factory','harbor','iceworld','jungle','koth','mesa','moon','valley','volcano','waves','neon','desert','crystal','stadium')
used=set(json.load(open(R+'server/used.json')));L={}
for d,_,fs in os.walk(R+'assets'):
    for f in sorted(fs):
        p=os.path.relpath(d+'/'+f,R)
        if p.startswith(SKIP) or not p.endswith(('.png','.jpg','.woff','.woff2')):continue
        if p in used or p not in json.load(open(R+'server/known.json')):L[p]=[os.path.getsize(R+p),h(p)]
json.dump(L,open(R+'assets/files.json','w'),separators=(',',':'),sort_keys=True)
s=open(R+'index.html').read()
s=re.sub(r'(assets/js/([a-z0-9]+)\.js)(\?v=\w+)?"',lambda m:m.group(1)+'?v='+h(m.group(1))+'"',s)
s=re.sub(r"FH_FILES='\w*'","FH_FILES='"+h('assets/files.json')+"'",s)
js=list(dict.fromkeys(re.findall(r'<script (?:async )?src="(assets/js/[^"]+)"',s)));s=re.sub(r'<!--JSPRE-->.*?<!--/JSPRE-->','<!--JSPRE-->'+''.join(f'<link rel="preload" as="script" href="{j}">' for j in js if '/sfx.' not in j)+'<!--/JSPRE-->',s,flags=re.S)
open(R+'index.html','w').write(s);print('файлов',len(L),'КБ',sum(v[0] for v in L.values())//1024,'скриптов',len(js))
