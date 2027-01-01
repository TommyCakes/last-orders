# the zip as itch serves it: another host, in a frame, once with storage blocked
from playwright.sync_api import sync_playwright
import zipfile
Z=zipfile.ZipFile('../dist/last-orders-itch.zip');MT={'html':'text/html','mp3':'audio/mpeg'}
def serve(r):
    u=r.request.url.split('?')[0]
    if 'page.test' in u:return r.fulfill(body=f'<body style="margin:0;background:#222"><iframe id="g" allow="autoplay; fullscreen" {BLOCK} src="https://html.itch.zone/html/1/index.html" style="width:420px;height:780px;border:0;display:block;margin:auto"></iframe>',content_type='text/html')
    n=u.split('/')[-1];missing=n not in Z.namelist()
    if missing:print('MISSING',u);return r.fulfill(status=404)
    r.fulfill(body=Z.read(n),content_type=MT[n.split('.')[-1]])
with sync_playwright() as p:
    b=p.chromium.launch()
    for BLOCK in('','sandbox="allow-scripts"'):
        c=b.new_context(viewport={'width':900,'height':800});pg=c.new_page();pg.on('pageerror',lambda e:print('ERR',e));c.route('**/*',serve);pg.goto('https://page.test/');pg.wait_for_timeout(700);f=pg.frames[1]
        print('storage blocked' if BLOCK else 'normal frame','| dev tools shown:',end=' ');f.click('[data-a=slots]');print(f.locator('[data-a=dev]').count(),end=' ');f.click('[data-a=home]')
        f.click('[data-a=new]');pg.wait_for_timeout(900)
        # drag with a mouse, as desktop players will
        for _ in range(3):
            q=f.locator('.pun').first.bounding_box();s=f.locator('[data-seat].free').first.bounding_box();pg.mouse.move(q['x']+20,q['y']+20);pg.mouse.down();pg.mouse.move(s['x']+20,s['y']+20,steps=6);pg.mouse.up();pg.wait_for_timeout(150)
        f.click('#bell');pg.wait_for_timeout(5500);print('| tab',f.inner_text('#tab'),'| hour',f.inner_text('#hours .on'));pg.screenshot(path='itch.png' if not BLOCK else 'itch2.png')
        pg.reload();pg.wait_for_timeout(600);print('  carries on after reload:',pg.frames[1].locator('[data-a=resume]').count())
    b.close()
