from playwright.sync_api import sync_playwright
D='shots/'
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':760},device_scale_factor=2,has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(20000)
    pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text));ev=pg.evaluate;W=pg.wait_for_timeout
    def act(a,v=None):ev("([a,v])=>{const b=[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v);if(!b)throw Error('no '+a);b.click()}",[a,v]);W(120)
    has=lambda a:ev("a=>document.querySelector('#sheet').classList.contains('on')&&!!document.querySelector('[data-a='+a+']')",a)
    def chk(n):
        r=ev("""()=>{const o=[],W=innerWidth,root=document.querySelector('#sheet').classList.contains('on')?document.querySelector('#sheet'):document.querySelector('#app');
        if(root.scrollWidth>root.clientWidth+1)o.push('scrolls sideways '+root.scrollWidth);
        root.querySelectorAll('button,p,strong,h1,h2,small,.who,.how,span').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).position==='absolute'||e.closest('#kit,#room'))return;if(r.right>W+1||r.left<-1)o.push('off edge: '+e.textContent.trim().slice(0,30));if(e.children.length===0&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')o.push('clipped: '+e.textContent.trim().slice(0,30))});return [...new Set(o)].slice(0,6)}""")
        if r:print(n,r)
    def shot(n,full=False):
        W(250);chk(n)
        if full:
            h=ev("document.querySelector('#sheet').scrollHeight");pg.set_viewport_size({'width':390,'height':min(6000,max(760,h))});W(250);pg.screenshot(path=D+n+'.png');pg.set_viewport_size({'width':390,'height':760});W(100)
        else:pg.screenshot(path=D+n+'.png')
    pg.goto('http://localhost:8124/test.html');W(800);shot('01 First visit');act('new');shot('02 Coached night')
    ev("()=>{localStorage.setItem('pubslot0',JSON.stringify({meta:{brass:420,wins:2,best:5120,ante:2,stat:{night:7,wish:9,thrown:4,feuds:9,bell:200,first:3},seen:1,known:['guard','wild','night','duet','classic','inferno'],owned:['anchor','crypt','twin','boot']},run:null}));localStorage.setItem('pubscores',JSON.stringify([5120,3890,2210].map((t,i)=>({mode:'run',name:'TOM',tips:t,night:7-i,ante:2-(i>0),pub:['crypt','arms','anchor'][i],curses:1-(i>0),at:i+1}))))}")
    pg.reload();W(800);shot('03 Home',1)
    for a,n in(('setup','04 Where tonight'),('daily','05 Daily run'),('recipes','06 Recipe book'),('book','07 Guest book'),('shop','08 Cellar'),('scores','09 High scores'),('slots','10 Saves'),('how','11 How to play')):
        act(a);shot(n,1);act('back' if a in('recipes','book','how') else 'home')
    act('slots');act('dev');shot('12 Developer tools',1);act('d_hide');act('home')
    act('setup');act('pub','anchor');act('new');shot('13 Pick a pint');act('pint');shot('14 Before the doors');act('open')
    def dev(a,v=None):ev("document.querySelector('#dev').click()");act(a,v)
    def home():
        if ev('T.phase')=='seat' and not has('home'):ev("document.querySelector('#help').click()");W(60)
        if has('quit'):act('quit')
        elif has('home'):act('home')
        if not has('slots'):pg.reload();W(700)
    def goto(pub,n):
        home();act('slots');act('dev');cur=int(ev("[...document.querySelectorAll('#sheet button[disabled]')].map(b=>b.textContent.match(/ight (\\d+)$/)).find(Boolean)[1]"))
        for _ in range(abs(n-cur)):act('d_night','1' if n>cur else '-1')
        act('d_go',pub);W(1700)
    def night(pub,n,tag):
        goto(pub,n);log=[]
        for h in range(5):
            dev('d_auto');W(150)
            if h==3:shot(tag+' 11pm')
            ev("document.querySelector('#bell').click()")
            if h==4:pg.wait_for_function("document.querySelector('.sum.live')");W(500);pg.screenshot(path=D+tag+' paying.png')
            pg.wait_for_function('T.phase!="bell"',timeout=60000);W(200)
            if h==2 and pub=='anchor':pg.screenshot(path=D+tag+' high tide.png');W(1600)
            log.append(ev('[T.S.tab,T.S.at.filter(Boolean).length,T.S.at.filter(q=>q&&q.k==="ghost").length]'))
        print(tag,'target',ev('T.target(T.S)'),log,'->',ev('T.phase'))
    night('arms',3,'20 Cursed Arms');shot('21 After Arms');night('anchor',3,'22 Drowned Anchor');shot('23 After Anchor');night('crypt',3,'24 Crypt Cellar');shot('25 After Crypt')
    goto('crypt',7);dev('d_win');shot('27 Raise the ante',1)
    pg.reload();W(700)
    if ev('T.phase')=='draft':
        for k in range(7):
            if ev('T.phase')!='draft':break
            a=ev("document.querySelector('#sheet [data-a]').dataset.a");shot(f'28 Choice {k+1} {a}');act(a)
        shot('28 Choice 8 eve')
        act('open');W(200)
    goto('anchor',2);ev("T.S.won=1");dev('d_win')
    for k in range(7):
        if ev('T.phase')!='draft':break
        a=ev("document.querySelector('#sheet [data-a]').dataset.a");shot(f'29 Reward {k+1} {a}');act(a)
    act('open');W(200);dev('d_lose');shot('30 Lost a night',1)
    for pub in('arms','anchor','crypt'):
        for n in range(1,8):goto(pub,n);pg.locator('#hall').screenshot(path=D+f'room {pub} {n}.png')
    b.close()
