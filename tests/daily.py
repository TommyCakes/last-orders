from playwright.sync_api import sync_playwright
import json,datetime
DAY=datetime.datetime(2026,12,23,9,0)
with sync_playwright() as p:
    b=p.chromium.launch()
    def ctx(save,day=DAY):
        c=b.new_context(viewport={'width':390,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(20000)
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text));pg.clock.install(time=day)
        pg.goto('http://localhost:8124/test.html');pg.evaluate("s=>localStorage.setItem('pubslot0',JSON.stringify({meta:s,run:null}))",save);pg.reload();pg.clock.run_for(500);return pg
    A=lambda pg,a,v=None:(pg.evaluate("([a,v])=>{const b=[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v);if(!b)throw Error('no '+a);b.click()}",[a,v]),pg.clock.run_for(50))
    def play(pg,mode,log,stop=99,hook=None):
        while True:
            ph=pg.evaluate('T.phase')
            if ph=='seat':
                st=pg.evaluate("()=>{const S=T.S;return[S.night,S.hour,S.q.map(q=>q.k+(q.wish?':'+q.wish.c.join('+'):'')).join(),S.at.filter(Boolean).length]}");log.append(st)
                if hook:hook(pg,st)
                # 'last' fills stools from the end, 'first' from the start
                pg.evaluate("m=>{const S=T.S;for(let g=0;g<6&&S.q.length;g++){let b=null;S.at.forEach((q,i)=>{if(q||!T.isOpen(S,i))return;if(m==='last'){b={i};return}const k=S.q[0],at=[...S.at];at[i]=k;const v=T.score({...S,at},{roll:()=>5}).sum;if(!b||v>b.v)b={v,i}});if(!b)break;T.place(S.q[0].id,b.i)}}",mode)
                pg.evaluate("document.querySelector('#bell').click()")
                for _ in range(400):
                    pg.clock.run_for(200)
                    if pg.evaluate('T.phase')!='bell':break
            elif ph=='draft':log.append(['offer',pg.evaluate("[...document.querySelectorAll('#sheet .card')].map(x=>x.dataset.v).join()")]);A(pg,pg.evaluate("document.querySelector('#sheet [data-a]').dataset.a"))
            elif ph=='eve':
                if pg.evaluate('T.S.night')>stop:return
                A(pg,'open')
            else:return
    new={'brass':0,'seen':1,'stat':{}};vet={'brass':900,'seen':1,'wins':4,'stat':{'night':7,'bell':200,'first':3,'wish':5,'thrown':5,'feuds':9},'owned':['anchor','crypt','boot','jar','twin']}
    x=ctx(new);x.screenshot(path='y1.png');A(x,'daily');x.screenshot(path='y2.png');la=[];A(x,'daystart');play(x,'best',la);x.screenshot(path='y3.png');sa=x.evaluate('T.S.total')
    y=ctx(vet);A(y,'daily');A(y,'daystart');lb=[];play(y,'best',lb);print('new and veteran save, same choices: identical?',la==lb,sa,y.evaluate('T.S.total'),len(la),'steps, out on night',y.evaluate('T.S.night'))
    z=ctx(vet);A(z,'daily');A(z,'daystart');lc=[];play(z,'last',lc)
    n1=lambda l:[s[:3] for s in l if s[0]==1];print('different seating, same night 1 guests?',n1(la)==n1(lc),'| totals',sa,z.evaluate('T.S.total'))
    w=ctx(vet,DAY+datetime.timedelta(days=1));A(w,'daily');A(w,'daystart');ld=[];play(w,'last',ld,1);print('next day differs?',n1(ld)!=n1(lc),w.evaluate('T.S.pub'),z.evaluate('T.S.pub'))
    # practice doesn't overwrite; streak; share; slot run untouched
    print('log',x.evaluate("localStorage.getItem('pubdaily')"),'run cleared',x.evaluate("localStorage.getItem('pubdailyrun')"))
    A(x,'daily');x.screenshot(path='y4.png');A(x,'daystart');play(x,'last',[]);print('practice',x.evaluate('T.S.practice'),x.evaluate("localStorage.getItem('pubdaily')"));x.screenshot(path='y5.png')
    x.evaluate("localStorage.setItem('pubdaily',JSON.stringify({...JSON.parse(localStorage.getItem('pubdaily')),'2026-12-22':{tips:812,night:3,done:1},'2026-12-21':{tips:2204,night:6,done:1}}))")
    A(x,'home');A(x,'scores');A(x,'board','daily');x.screenshot(path='y6.png');A(x,'home');A(x,'daily');x.screenshot(path='y7.png');A(x,'dayshare');x.wait_for_timeout(200);x.clock.run_for(100);print(x.evaluate("document.querySelector('.copyme')?.innerText||'copied'"))
    # normal run and daily side by side, with a reload in the middle of each
    A(x,'home');A(x,'setup');A(x,'new');A(x,'pint');A(x,'open');x.reload();x.clock.run_for(500);A(x,'daily');A(x,'daystart');A(x,'pint');A(x,'open');q=x.evaluate('T.S.q.map(q=>q.k).join()');x.reload();x.clock.run_for(500);x.screenshot(path='y8.png')
    A(x,'resume');print('slot run daily?',x.evaluate('T.S.daily'));x.evaluate("document.querySelector('#help').click()");A(x,'quit');A(x,'daily');A(x,'dayresume');print('daily resumed',x.evaluate('T.S.daily'),q==x.evaluate('T.S.q.map(q=>q.k).join()'))
    b.close()
