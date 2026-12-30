from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(8000)
    pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text));ev=pg.evaluate
    def act(a,v=None):ev("([a,v])=>[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v).click()",[a,v]);pg.wait_for_timeout(40)
    pg.goto('http://localhost:8124/test.html');ev("()=>localStorage.setItem('pubslot0',JSON.stringify({meta:{brass:50,wins:1,stat:{night:7},seen:1,owned:['anchor']},run:null}))");pg.reload();pg.wait_for_timeout(400)
    act('slots');act('dev');act('d_go','arms');act2="document.querySelector('#dev').click()"
    for _ in range(2):pass
    ev("()=>{const S=T.S;S.q=['bard','wolf','local'].map(x=>T.mk(x));document.querySelector('#help').click();document.querySelector('[data-a=back]').click()}");
    pg.evaluate(act2) if False else None
    pg.locator('.pun').first.tap() if pg.locator('.pun').count() else None
    ev("window.dispatchEvent(new Event('resize'))");pg.set_viewport_size({'width':390,'height':741});pg.wait_for_timeout(150);pg.locator('.pun').first.tap()
    sp=lambda k:ev(f"T.S.room.seats.findIndex(q=>q.sp==='{k}')")
    B=lambda:ev("document.querySelector('.bubble')?.innerText")
    pg.screenshot(path='z1.png')
    pg.tap(f'[data-seat="{sp("fire")}"]');print(1,B(),'| seated:',ev('T.S.at.filter(Boolean).length'));pg.wait_for_timeout(250);pg.screenshot(path='z2.png')
    pg.tap(f'[data-seat="{sp("juke")}"]');print(2,B(),'| seated:',ev('T.S.at.filter(Boolean).length'));pg.wait_for_timeout(250);pg.screenshot(path='z3.png')
    pg.tap(f'[data-seat="{sp("juke")}"]');print(3,'bubble gone:',B() is None,'| seated:',ev('T.S.at.filter(Boolean).map(q=>q.k)'))
    pg.tap(f'[data-seat="{sp("juke")}"]');print(4,pg.inner_text('#info'))
    # plain stool still seats in one tap; tables; night 3 pillar, dark corner
    pg.locator('.pun').first.tap();pl=ev("T.S.room.seats.findIndex((q,i)=>!q.sp&&!q.wet&&!T.S.at[i])");pg.tap(f'[data-seat="{pl}"]');print(5,'one tap plain:',ev('T.S.at.filter(Boolean).length'))
    r=pg.locator('#room').bounding_box();k=r['width']/7
    def cellTap(x,y):pg.touchscreen.tap(r['x']+(x+.5)*k,r['y']+(y+.5)*k)
    w=ev('T.S.room.wood[0]');cellTap(w['x'],w['y']);print(6,B());cellTap(3,3);print(7,'floor clears',B())
    ev("document.querySelector('#help').click()");act('quit');act('slots');act('dev');act('d_night','1');act('d_night','1');act('d_go','anchor');pg.wait_for_timeout(1700)
    ev("()=>{const S=T.S;S.q=['bard','wolf','local'].map(x=>T.mk(x))}");pg.set_viewport_size({'width':390,'height':742});pg.wait_for_timeout(150);r=pg.locator('#room').bounding_box();k=r['width']/7
    pg.locator('.pun').first.tap();pg.screenshot(path='z4.png');o=ev("T.S.room.obs.find(o=>o.k==='pillar')");cellTap(o['x'],o['y']);print(8,B());pg.wait_for_timeout(250);pg.screenshot(path='z5.png')
    wet=ev("T.S.room.seats.findIndex(q=>q.wet)");pg.tap(f'[data-seat="{wet}"]');print(9,B());pg.wait_for_timeout(250);pg.screenshot(path='z6.png')
    act2=ev("document.querySelector('#help').click()");act('quit');act('slots');act('dev');act('d_go','arms');pg.wait_for_timeout(1700);ev("()=>{const S=T.S;S.q=['wolf','bard','local'].map(x=>T.mk(x))}");pg.set_viewport_size({'width':390,'height':743});pg.wait_for_timeout(150);pg.locator('.pun').nth(1).tap();pg.screenshot(path='z7.png')
    pg.tap(f'[data-seat="{sp("dark")}"]');print(10,B());pg.locator('.pun').first.tap();pg.tap(f'[data-seat="{sp("dark")}"]');print(11,B());pg.wait_for_timeout(250);pg.screenshot(path='z8.png');b.close()
