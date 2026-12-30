from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(8000)
    pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text))
    ev=pg.evaluate;W=pg.wait_for_timeout
    def shot(n):pg.screenshot(path=n+'.png')
    def act(a,v=None):ev("([a,v])=>{const b=[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v);if(!b)throw Error('no '+a+' '+v);b.click()}",[a,v]);W(40)
    def dev(a,v=None):ev("document.querySelector('#dev').click()");act(a,v)
    pg.goto('http://localhost:8124/test.html')
    # a save from the last version: curses picked up front, two wins, mid-lock-in on night 9
    ev("""()=>{localStorage.setItem('pubslot0',JSON.stringify({meta:{brass:50,best:900,wins:2,top:1,stat:{night:7},seen:1,known:['lucky'],owned:['anchor'],pub:'anchor',curses:['rowdy']},run:null}))}""");pg.reload();W(400)
    print('old save',ev('JSON.stringify(T.meta)'));shot('h1');act('setup');shot('h2');act('new');act('pint');act('open')
    ev("document.querySelector('#help').click()");act('quit');act('slots');act('dev');act('d_hide');act('home');act('resume')
    for a in range(1,6):
        for n in range(1,8):
            if a>1 and n<7 and n!=1: 
                dev('d_win')
            elif n==1 and a in(2,4):
                shot(f'p{a}');act2=ev("T.S.hour");dev('d_auto');ev("document.querySelector('#bell').click()");pg.wait_for_function('T.phase!="bell"',timeout=30000);dev('d_win')
            else:dev('d_win')
            g=0
            while ev('T.phase')=='draft' and g<8:
                k=ev("[...document.querySelectorAll('#sheet [data-a]')].map(x=>x.dataset.a)[0]")
                if k=='ante' and a in(1,2):shot(f'q{a}')
                act(k);g+=1
            if ev('T.phase')=='eve':
                if n==7 and a in(1,3):shot(f'r{a}')
                act('open')
        print('ante',a,'->',ev('[T.S.night,T.ante(T.S),T.leg(T.S),T.target(T.S),T.S.curses.join(),T.meta.wins,T.meta.ante,T.meta.brass].join(" ")'))
        if a==2:pg.reload();W(400);shot('h3');act('resume');print('resumed',ev('T.S.night'),ev('T.S.curses'))
    ev("()=>{const S=T.S;S.pints=['stout','lager'];S.used=[]}");dev('back') if 0 else None
    ev("document.querySelector('#help').click()");act('back');pg.locator('[data-pint]').first.tap();pg.locator('[data-pint]').first.tap();pg.locator('[data-pint]').nth(1).tap();print('dry:',pg.inner_text('#info'))
    dev('d_lose');shot('s1');act('home');print('wins',ev('T.meta.wins'));shot('h4')
    b.close()
