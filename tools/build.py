# Builds the whole game into docs/index.html, which GitHub Pages serves. The audio lives beside it.
#   python3 tools/build.py
# dist/test.html is the same page with a hook (window.T) that the tests use.
import base64,json,os,re,shutil,glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));os.makedirs('dist',exist_ok=True)
# the loose sprites are not in git, because their licence only allows them inside the game. A fresh clone takes them back out of the last build
if not os.path.exists('art/atlas.json'):
    os.makedirs('art',exist_ok=True);old=open('docs/index.html').read();A=json.loads(re.search(r'const SRC=(\{.*?\});\n',old)[1]);put=lambda f,d:open('art/'+f,'wb').write(base64.b64decode(d.split(',')[1]))
    for k,f in dict(g='a',i='i',h='h',m='m_',f='f',t='t_').items():put(f+'.png',A['png'][k])
    for k in('dark','parch','wood','gold'):put('w_%s.png'%k,re.search(r'--f-%s:url\((data:[^)]+)\)'%k,old)[1])
    del A['png'];json.dump(A,open('art/atlas.json','w'))
b=lambda f:base64.b64encode(open('src/fonts/'+f,'rb').read()).decode()
J="@font-face{font-family:'Pirata One';src:url(data:font/woff2;base64,%s)}\n"%b('pirata-one-latin-400-normal.woff2')
F=J+"@font-face{font-family:'Jersey 15';src:url(data:font/woff2;base64,%s)}"%b('jersey-15-latin-400-normal.woff2')
u=lambda f:'data:image/png;base64,'+base64.b64encode(open('art/'+f,'rb').read()).decode()
A=json.load(open('art/atlas.json'));A['png']={'g':u('a.png'),'i':u('i.png'),'h':u('h.png'),'m':u('m_.png'),'f':u('f.png'),'t':u('t_.png')}
h=open('src/page.html').read().replace('/*FONTS*/',F+'\n:root{'+';'.join('--f-%s:url(%s)'%(k,u('w_%s.png'%k)) for k in('dark','parch','wood','gold'))+'}')
for k,f in(('ENGINE','engine.js'),('ART','art.js'),('UI','ui.js')):h=h.replace('/*%s*/'%k,open('src/'+f).read())
h=h.replace('/*ATLAS*/',json.dumps(A))
open('docs/index.html','w').write(h);open('dist/test.html','w').write(h.replace('}</script></body>','self.T={target,ante,leg,mk,tweak,score,pairs,isOpen,place,get slot(){return slot},get offer(){return offer},get S(){return S},get phase(){return phase},get meta(){return meta}}}</script></body>'))

for f in glob.glob('docs/*.mp3'):shutil.copy(f,'dist')
print('Built docs/index.html',os.path.getsize('docs/index.html')//1024,'KB')
