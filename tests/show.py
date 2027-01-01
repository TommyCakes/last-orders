# the relic throws, the last bell and closing time, as pictures and timings
from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in((390,760),(360,640)):
        pg=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True).new_page();pg.on('pageerror',lambda e:print('ERR',e));W=pg.wait_for_timeout;ev=pg.evaluate
        act=lambda a,v=None:ev("([a,v])=>[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v).click()",[a,v])
        dev=lambda a,v=None:(ev("document.querySelector('#dev').click()"),act(a,v))
        pg.goto('http://localhost:8124/test.html');W(500);act('slots');act('dev');act('d_hide');act('d_night','1');act('d_night','1');act('d_go','arms');W(300);pg.screenshot(path=f'v{w}_open.png');W(1400)
        ev("()=>{T.S.relics="+("['mug','moon','jar','lute','bell','candle','bone','glove']" if w==390 else "['mug']")+";T.S.deck=['bard','wolf','ghost','skel','dwarf','local'];}")
        for hr in range(5):
            dev('d_auto');ev("T.tweak.odds=0")
            last=hr==4
            if last:
                ev("T.S.tab="+("T.target(T.S)-60" if w==390 else "0"));pg.set_viewport_size({'width':w,'height':h+1});W(200)
            t=time.time();ev("document.querySelector('#bell').click()")
            if last:
                pg.wait_for_function("document.querySelector('#app').matches('.shut')||document.querySelector('#due').className=='lost'",timeout=60000,polling=30)
                print('  money done',round(time.time()-t,1))
                for k in range(26):
                    if ev('T.phase')!='bell':break
                    pg.screenshot(path=f'v{w}_{hr}_{k:02d}.png');W(60)
            pg.wait_for_function('T.phase!="bell"',timeout=60000);print(w,'hour',hr,round(time.time()-t,1),'s',ev('T.phase'));W(1600 if not last else 300)
        pg.screenshot(path=f'v{w}_after.png')
        print('left over:',ev("[document.querySelector('#app').className,document.querySelectorAll('.throw,.candle').length]"))
        g=0
        while ev('T.phase')=='draft' and g<8:act(ev("[...document.querySelectorAll('#sheet [data-a]')].map(x=>x.dataset.a)[0]"));g+=1
        if ev('T.phase')=='eve':
            W(120);pg.screenshot(path=f'v{w}_s0.png');W(220);pg.screenshot(path=f'v{w}_s1.png');W(1300);pg.screenshot(path=f'v{w}_s2.png');act('open');W(1500);print('class',ev("document.querySelector('#app').className"),'due shown',ev("getComputedStyle(document.querySelector('#due')).display"))
    b.close()
