# the mute and next tune buttons, on two sizes of phone
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in((390,760),(360,640)):
        pg=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True).new_page();pg.on('pageerror',lambda e:print('ERR',e));W=pg.wait_for_timeout
        pg.add_init_script("self.G=[];const o=AudioContext.prototype.createMediaElementSource;AudioContext.prototype.createMediaElementSource=function(a){G.push(a);return o.call(this,a)}")
        pg.goto('http://localhost:8124/test.html');W(700)
        act=lambda a,v=None:pg.evaluate("([a,v])=>[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v).click()",[a,v])
        st=lambda l:print(l.ljust(14),pg.evaluate("G.filter(a=>!a.src.startsWith('data')&&!a.paused).map(a=>a.src.split('/').pop()).join(' ')+' | '+document.querySelector('#info').innerText+' | '+document.querySelector('#mute').ariaLabel+' | skip off: '+document.querySelector('#skip').disabled"))
        pg.tap('#sheet h1');act('slots');act('dev');act('d_brass');act('d_go','anchor');W(3500);st('playing');pg.screenshot(path=f'sound{w}.png')
        pg.tap('#skip');W(2000);st('skipped');pg.tap('#skip');W(2000);st('skipped back')
        pg.tap('#mute');W(400);st('muted');pg.screenshot(path=f'mute{w}.png');pg.tap('#mute');W(800);st('unmuted')
        pg.tap('#mute');pg.reload();W(700);pg.tap('#sheet h1');W(500);act('resume');W(500);st('after reload')
    b.close()
