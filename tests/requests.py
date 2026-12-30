from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,has_touch=True,is_mobile=True);pg=c.new_page();pg.on('pageerror',lambda e:print('ERR',e));ev=pg.evaluate
    pg.goto('http://localhost:8124/test.html');pg.wait_for_timeout(600)
    act=lambda a,v=None:ev("([a,v])=>[...document.querySelectorAll('[data-a='+a+']')].find(x=>v==null||x.dataset.v===v).click()",[a,v])
    act('slots');act('dev');act('d_go','arms');pg.wait_for_timeout(200)
    ev("()=>{const S=T.S;S.q=[T.mk('ghost'),T.mk('local'),T.mk('dwarf')];S.q[0].wish={c:['fire'],prize:'relic',p:0};S.asks=[]}")
    st=lambda l:print(l,ev("()=>{const S=T.S,g=[...S.q,...S.at].find(q=>q&&q.wish),n=document.querySelector(`[data-p='${g.id}'] .ask`),a=n.parentElement.querySelector('.spr');return [n.textContent,getComputedStyle(n).animationName,a.className,getComputedStyle(a).animationName,'green seats '+document.querySelectorAll('.good').length].join(' / ')}"))
    fire=ev("T.S.room.seats.findIndex(s=>s.sp==='fire')");oth=ev("T.S.room.seats.findIndex(s=>!s.sp)")
    pg.set_viewport_size({'width':390,'height':781});pg.wait_for_timeout(300);pg.tap('#q .pun:nth-child(1)');st('waiting')
    ev("i=>T.place(T.S.q[0].id,i)",oth);st('wrong seat');ev("i=>T.place(T.S.at.find(q=>q&&q.wish).id,i)",fire);st('right seat')
    pg.tap('#q .pun:nth-child(2)');st('picked another');ev("i=>T.place(T.S.at.find(q=>q&&q.wish).id,i)",oth);st('moved off');b.close()
