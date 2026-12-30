from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(15000)
    pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text))
    ev=pg.evaluate;W=pg.wait_for_timeout
    def shot(n):pg.screenshot(path=n+'.png')
    def act(a,v=None):ev("([a,v])=>{const b=[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v);if(!b)throw Error('no '+a+' '+v);b.click()}",[a,v]);W(30)
    def dev(a,v=None):ev("document.querySelector('#dev').click()");act(a,v)
    def bell():ev("document.querySelector('#bell').click()");pg.wait_for_function('T.phase!="bell"',timeout=40000)
    pg.goto('http://localhost:8124/test.html');ev("""()=>localStorage.setItem('pubslot0',JSON.stringify({meta:{brass:50,best:900,wins:1,stat:{night:7,bell:200,first:3,wish:5,thrown:5,feuds:9},seen:1,known:[],owned:['anchor'],pub:'arms',ante:1},run:null}))""");pg.reload();W(400)
    # honest endless run: play to a loss, table entry
    act('setup');act('mode','endless');shot('m1');act('new');act('pint');act('open')
    while ev('T.phase')=='seat':
        ev("()=>{T.tweak.speed=20;const S=T.S;for(let g=0;g<5&&S.q.length;g++){const i=S.at.findIndex((q,i)=>!q&&T.isOpen(S,i));if(i<0)break;T.place(S.q[0].id,i)}}");bell()
        while ev('T.phase')=='draft':act(ev("document.querySelector('#sheet [data-a]').dataset.a"))
        if ev('T.phase')=='eve':act('open')
    pg.fill('#ini','tom');shot('m2');act('scores');shot('m3');print('table',ev("localStorage.getItem('pubscores')"));act('home')
    # each curse for two nights, in every state
    act('slots');act('dev');act('d_hide');act('d_open');act('d_speed','10');act('home');ev("()=>{T.meta.mode='run'}")
    for k in ['thirst','rowdy','blind','tax','rickety','cats','bus','pack','lute','swap','barred','dry','fussy','hungry']:
        act('setup');act('new');act('pint');act('open');dev('d_curse',k);act('back');dev('d_go','anchor')
        if k in('pack','barred','swap'):dev('d_relic','moon');act('back')
        seen=set()
        for h in range(5):
            if ev('T.phase')!='seat':break
            if k=='pack':ev("()=>{const S=T.S;S.q=['wolf','vamp','dwarf'].map(x=>T.mk(x))}")
            dev('d_auto')
            if h==4 and k in('pack','barred','cats'):ev('T.tweak.speed=1');W(200);shot('k_'+k);ev('T.tweak.speed=10')
            bell();t=ev("[...document.querySelectorAll('.banner')].map(b=>b.textContent)")
            seen|=set(t)
        print(k,ev('T.S.tab'),ev("T.S.at.filter(q=>q&&q.fed).length"),[x for x in seen if any(w in x for w in('axman','chairs','bus','moon','tide'))])
        if ev('T.phase')=='seat':ev("document.querySelector('#help').click()");act('quit')
        else:act('home') if ev('T.phase')=='end' else pg.reload() and W(300)
    # endless curse lap
    ev("()=>{T.meta.mode='endless'}");act('setup');act('new');act('pint');act('open')
    for n in range(1,12):
        dev('d_win')
        while ev('T.phase')=='draft':
            k=ev("document.querySelector('#sheet [data-a]').dataset.a")
            if k=='ante' and n==5:shot('m4')
            act(k)
        act('open')
    print('endless',ev('[T.S.night,T.ante(T.S),T.target(T.S),T.S.curses.join()].join(" ")'));W(300);shot('m5');pg.reload();W(400);shot('m6');act('resume');print(ev('T.S.night'))
    dev('d_lose');print('dev save on table?',len(json.loads(ev("localStorage.getItem('pubscores')"))));b.close()
