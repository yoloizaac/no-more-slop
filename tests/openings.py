"""Check that every opening moves, rests when asked, fits the screen, answers to a hand and works from its copied code, without a server."""
import sys

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

LIVE = 'https://yoloizaac.github.io/no-more-slop/'
GO = '([id,p])=>{const r=document.getElementById(id).getBoundingClientRect();scrollTo(0,scrollY+r.top+p*(r.height-innerHeight))}'
# What a visitor could see change: the place and look of every part, the words and the drawn pictures.
DRAWN = '''i=>{const act=document.querySelector('.open-'+i);return [...act.querySelectorAll('.stage *')].map(e=>{const s=getComputedStyle(e);
  return s.transform+s.top+s.visibility+s.opacity+s.clipPath+(e.firstChild?.data??'')+(e.tagName==='CANVAS'?e.toDataURL('image/jpeg',.2):'')}).join()}'''
# Words that stick out of the window, apart from the ones nobody is meant to read.
CUT = '''i=>{const out=[],walk=document.createTreeWalker(document.querySelector('.open-'+i+' .stage'),4);
  while(walk.nextNode()){const n=walk.currentNode,p=n.parentElement;if(!n.data.trim()||p.closest('.read,[aria-hidden]')||getComputedStyle(p).visibility==='hidden')continue;
    const r=document.createRange();r.selectNodeContents(n);for(const b of r.getClientRects())if(b.left<-1||b.right>innerWidth+1)out.push(n.data.trim().slice(0,30)+' '+Math.round(b.left)+' '+Math.round(b.right))}
  return out}'''


def check(browser, width, camera):
    page, errors = local_page(browser, width)
    drawn = lambda i: page.evaluate(DRAWN, i)
    page.goto(HOST + 'openings/')
    page.wait_for_timeout(600)
    ids = page.evaluate('scenes.map(m=>m.id)')
    long = page.evaluate('scenes.filter(m=>m.screens).map(m=>m.id)')
    short = page.evaluate('scenes.filter(m=>m.begin).map(m=>m.id)')
    for i in ids:
        page.evaluate(GO, [i, 0])
        page.wait_for_timeout(250)
        still = drawn(i)
        page.wait_for_timeout(500)
        assert drawn(i) == still, (i, 'moved although it should rest')
        assert not page.evaluate(CUT, i), (width, i, page.evaluate(CUT, i))
        assert i not in long or page.locator('#' + i).evaluate('e=>e.offsetHeight===innerHeight'), (i, 'takes one screen when a device asks for less motion')
    assert page.evaluate('document.getAnimations().length') == 0
    assert page.evaluate('document.documentElement.scrollWidth') <= width, (width, 'runs off to the side')
    for i, link in page.evaluate('scenes.map(m=>[m.id,m.from[1]])'):
        assert page.locator(f'#{i}-note a[href="{link}"]').count() == 1, (i, 'has no link to the site the idea came from')

    page.emulate_media(reduced_motion='no-preference')
    page.reload()
    page.wait_for_timeout(600)
    assert page.evaluate('document.documentElement.scrollWidth') <= width, (width, 'runs off to the side')
    for i in ids:
        seen = []
        for p in (0, .3, .6, 1):
            page.evaluate(GO, [i, p])
            page.wait_for_timeout(700 if i in long else 160 if i in short else 450)
            assert i not in long or abs(page.locator(f'#{i} .stage').bounding_box()['y']) < 2, (i, p, 'stays in place')
            seen.append(drawn(i))
        assert len(set(seen)) >= 3, (i, 'does not move')
    page.evaluate('scrollTo(0,0)')
    page.wait_for_timeout(500)
    for i in page.evaluate('scenes.filter(m=>m.loop).map(m=>m.id)'):
        before = drawn(i)
        page.wait_for_timeout(150)
        assert drawn(i) == before, (i, 'moves while nobody can see it')

    def to(i):
        page.evaluate(GO, [i, 0])
        page.wait_for_timeout(400)

    # The ring round the hand grows until the night fills the window.
    to('liquid')
    page.locator('#liquid button').click()
    page.wait_for_timeout(3500)
    assert page.locator('#liquid button').inner_text() == 'Show the day'
    assert page.evaluate('[[5,5],[innerWidth-5,5],[5,innerHeight-5],[innerWidth/2,innerHeight/2]].every(p=>document.elementFromPoint(...p).closest(".night"))')

    to('toast')
    page.wait_for_function('document.querySelector("#toast .read").textContent==="Fresh work"')
    page.wait_for_timeout(3000)
    page.locator('#toast button').click()
    page.wait_for_function('document.querySelector("#toast .show").textContent.trim()==="Still warm"')

    to('fight')
    page.wait_for_timeout(1800)
    assert page.locator('#fight .poster').evaluate('e=>getComputedStyle(e).transform') == 'none', 'the poster has not landed'
    assert page.locator('#fight a').get_attribute('href').startswith('mailto:')

    to('fluff')
    page.wait_for_function('[...document.querySelectorAll("#fluff s i")].every(e=>e.style.visibility==="hidden")')
    page.locator('#fluff button').click()
    page.wait_for_function('[...document.querySelectorAll("#fluff s i")].every(e=>e.style.visibility==="visible")')

    to('strips')
    if camera:
        # Two quick presses ask once, and the camera goes off when people scroll on or open another tab.
        page.evaluate('''()=>{const media=navigator.mediaDevices,ask=media.getUserMedia.bind(media);window.cameras=[];media.getUserMedia=async o=>{const s=await ask(o);cameras.push(...s.getTracks());return s};
          window.off=()=>cameras.length&&cameras.every(c=>c.readyState==='ended')&&document.querySelector('#strips button').textContent==='Use my camera'&&document.querySelector('#strips p').textContent.startsWith('Albrecht Dürer')}''')
        on = lambda: page.wait_for_function('document.querySelector("#strips button").textContent==="Stop the camera"')
        page.evaluate('()=>{const b=document.querySelector("#strips button");b.click();b.click()}')
        on()
        assert 'You, right now' in page.locator('#strips').inner_text() and page.evaluate('cameras.length') == 1
        page.evaluate(GO, ['pots', 0])
        page.wait_for_function('off()')
        page.evaluate(GO, ['strips', 0])
        page.evaluate('()=>{document.querySelector("#strips button").click();document.querySelector("#pots").scrollIntoView()}')
        page.wait_for_function('cameras.length===2&&off()')
        to('strips')
        page.locator('#strips button').click()
        on()
        page.evaluate('()=>{Object.defineProperty(document,"hidden",{value:true,configurable:true});document.dispatchEvent(new Event("visibilitychange"));delete document.hidden}')
        page.wait_for_function('cameras.length===3&&off()')

    to('arcade')
    page.locator('#arcade button').first.focus()
    page.keyboard.press('ArrowRight')
    page.keyboard.press('ArrowDown')
    page.keyboard.press('Enter')
    assert page.evaluate('document.activeElement.textContent') == 'Scores'
    page.wait_for_function('document.querySelector("#arcade .show").textContent==="High score: her mum"')
    assert page.locator('#arcade .read').text_content() == 'High score: her mum'

    to('table')
    place = 'document.querySelector("#table .low img").getBoundingClientRect().x'
    middle = page.viewport_size['width'] / 2
    page.mouse.move(middle, 400)
    page.mouse.down()
    before = page.evaluate(place)
    page.mouse.move(middle + 60, 400, steps=4)
    page.wait_for_timeout(300)
    assert abs(page.evaluate(place) - before - 60) < 12, 'the table does not follow the hand'
    page.mouse.up()
    page.locator('#table .stage').focus()
    page.keyboard.press('ArrowRight')
    page.wait_for_timeout(200)

    # Every frame starts as a rectangle and ends as the outline of its pot.
    page.evaluate(GO, ['pots', 0])
    page.wait_for_timeout(200)
    clip = 'n=>getComputedStyle(document.querySelectorAll("#pots img")[n]).clipPath'
    assert page.evaluate(clip, 4) == 'none'
    for n in range(5):
        page.locator('#pots img').nth(n).evaluate('e=>e.scrollIntoView({block:"start"})')
        page.wait_for_timeout(200)
        x, y = page.evaluate('n=>document.querySelectorAll("#pots img")[n].dataset.shape', n), page.evaluate(clip, n)
        assert y.startswith('polygon('), (x, 'keeps its rectangle')

    if width == 1440:
        # A tall window, such as a tablet or a screen on its side.
        page.set_viewport_size({'width': 1080, 'height': 1920})
        page.wait_for_timeout(300)
        small = page.evaluate('[...document.querySelectorAll(".stage p,.stage span,.stage button,.stage figcaption")].filter(e=>e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<14).map(e=>e.textContent)')
        assert not small, ('words too small on a tall window', small)
        page.set_viewport_size({'width': 1440, 'height': 900})
    page.locator('#jump a', has_text='Press start').click()
    page.wait_for_timeout(500)
    assert abs(page.locator('#arcade').bounding_box()['y']) < 2
    page.locator('#serious-note button', has_text='Copy code').click()
    assert page.evaluate('clip').startswith('<!-- In an empty file') and '\n<section class="open-serious">' in page.evaluate('clip')
    page.locator('#serious-note button', has_text='Copy prompt').click()
    assert page.evaluate('clip').startswith('Build the opening of my website')

    # The copied code runs on a page that has nothing else. It takes its pictures from the live site, so this folder stands in for it.
    pasted = ['']

    def live(route):
        path = ROOT / route.request.url[len(LIVE):].split('?')[0]
        if path.name == 'pasted.html':
            return route.fulfill(content_type='text/html', body=pasted[0])
        assert path.is_file(), path
        route.fulfill(path=path)

    codes = page.evaluate('scenes.map(m=>[m.id,openKit.code(m)])')
    page.route(LIVE + '**', live)
    for i, code in codes:
        assert '{{' not in code and '"../' not in code and code.isascii(), i
        # Many sites shrink every picture to its box, and people write their own words.
        code = code.replace('about the work.', 'about cakes.')
        pasted[0] = '<!doctype html><style>img{max-width:100%;height:auto}</style><body style="margin:0"><div style="height:500px"></div>' + code + '<div style="height:500px"></div>'
        page.goto(LIVE + 'pasted.html')
        assert page.evaluate('[...document.images].every(i=>getComputedStyle(i).maxWidth==="none")'), i
        page.wait_for_timeout(400)
        seen = {drawn(i)}
        for y in (500, 500 + 860 * 1.2, 500 + 860 * 2.2):
            page.evaluate('y=>scrollTo(0,Math.min(y,document.documentElement.scrollHeight-innerHeight-500))', y)
            page.wait_for_timeout(900)
            seen.add(drawn(i))
        assert len(seen) >= 2, (i, 'copied code does not move')
    assert not errors, errors
    page.context.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        for name in sys.argv[1:] or ['chrome']:
            if name == 'chrome':
                browser = p.chromium.launch(channel='chrome', args=['--mute-audio', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
            else:
                browser = getattr(p, name).launch()
            if name == 'firefox':
                # Firefox has no phone mode, so it gets a narrow window instead.
                make = browser.new_context
                browser.new_context = lambda is_mobile=False, **kw: make(**kw)
            for width in (1440, 900, 390, 320):
                check(browser, width, name == 'chrome')
                print('all openings move, rest, answer and copy at', width, 'in', name)
            browser.close()
