"""Check the 30 signs: every picture in both states, the two shops, a pasted page in its sealed frame, the bookmark, the copied text and the page itself.

python tests/signs.py                    in Chrome
python tests/signs.py webkit firefox     in the engines of Safari and Firefox"""
import re
import sys
import time
from urllib.parse import unquote

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

ROOTS = "id=>document.getElementById(id).querySelector('.scene').shadowRoot"
COUNTED = "document.querySelector('#count').textContent.endsWith('found')"
CHECKED = "document.querySelector('#found').children.length>0"
# These three stand in one column on a phone, so only a wide frame shows them.
WIDE = {'three-cards', 'pricing-tiers', 'basic-pastels'}
# Tries to get out of its frame, and to answer in place of the checker.
HOSTILE = """<!doctype html><html lang="en"><title>Hello</title><h1 id="out">Waiting</h1>
<p>Your name here &lt;img src=x onerror=alert(1)&gt;</p><script>
const got=[],tries={page:()=>parent.document.title='reached',cards:()=>parent.signKit.cards,store:()=>localStorage.x=1,cookie:()=>(document.cookie='a=1')&&document.cookie,popup:()=>open('about:blank')}
for(const name in tries)try{if(tries[name]())got.push(name)}catch{}
try{top.location='about:blank'}catch{}
out.textContent='Reached '+(got.join(' ')||'nothing')
const real=parent,forged=key=>real.postMessage({key,report:{signs:[],faults:[{id:'x',name:'Forged',why:'<img src=x>'}]}},'*')
forged();window.parent={postMessage:x=>forged(x.key)}
</script></html>"""


def start(browser, width):
    """Firefox has no phone mode, so it gets a narrow window instead."""
    if browser.browser_type.name == 'firefox' and 'new_context' not in vars(browser):
        make = browser.new_context
        browser.new_context = lambda is_mobile=False, **kw: make(**kw)
    page, errors = local_page(browser, width)
    page.goto(HOST + 'signs/')
    return page, errors


def pictures(page, width):
    signs = page.evaluate('signs')
    names = page.evaluate('vibeCheck.names')
    assert page.locator('article').count() == len(signs) == len(names) == 30
    assert [[s['n'], s['id'], s['name']] for s in signs] == [[n + 1, *x] for n, x in enumerate(names)]
    # Nothing may move while the pictures arrive.
    before = page.evaluate('document.documentElement.scrollHeight')
    for sign in signs:
        card = page.locator('#' + sign['id'])
        card.locator('.scene').scroll_into_view_if_needed()
        for n, name in enumerate(('The sign', 'The fix')):
            card.locator('.pick button').nth(n).click()
            label = page.evaluate(f"id=>{{const r=({ROOTS})(id);return [r.querySelector('.s').classList.contains('on'),r.querySelector('.s').innerText]}}", sign['id'])
            assert label[0] == bool(n) and name in label[1], (sign['id'], name, label)
            assert card.locator('.pick [aria-pressed=true]').inner_text() == name
        # Words inside a picture stay big enough to read. 3 of 100 is the smallest size drawn.
        small = page.evaluate(f"""id=>{{const s=({ROOTS})(id).querySelector('.s'),w=s.clientWidth/100
            return [...s.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&!e.closest('svg')&&parseFloat(getComputedStyle(e).fontSize)<w*2.99).map(e=>e.textContent)}}""", sign['id'])
        assert not small, (sign['id'], small)
        card.get_by_role('button', name='Copy prompt').click()
        text = page.evaluate('window.clip')
        assert all(sign[k] in text for k in ('name', 'why', 'fix', 'fine')) and sign.get('web', '') in text
        assert page.evaluate('document.documentElement.scrollHeight') == before, sign['id']

    page.locator('#list').click()
    text = page.evaluate('window.clip')
    assert all(f"- {s['name']}: {s['fix']}" in text for s in signs)
    every, still = page.evaluate('[signChecks(),signChecks(true)]')
    assert len(every) == 32 and len(still) == 2 + sum(bool(s.get('still')) for s in signs) and '30' in every[1]
    assert all(s['name'] not in '\n'.join(still) for s in signs if not s.get('still'))


def controls(page, sideways):
    find = page.locator('#find')
    find.fill('zebra')
    assert page.locator('#none').is_visible() and not page.locator('article:visible').count()
    find.fill('rocket')
    assert page.locator('#emojis').is_visible() and not page.locator('#dot-grids').is_visible()
    find.fill('')

    # The switch puts the signs on everything and never moves from under the pointer.
    switch = page.locator('#switch')
    page.evaluate('scrollTo(0,0)')
    top = switch.bounding_box()['y']
    press = "document.querySelector('#switch').click()"
    page.evaluate(press)
    assert abs(switch.bounding_box()['y'] - top) < 1 and switch.inner_text() == 'Fix all 30'
    assert page.evaluate('signKit.cards.every(c=>c.shown===false)') and sideways() <= 0
    assert int(re.search(r'\d+', page.locator('#now').inner_text())[0]) > 5
    page.evaluate(press)
    assert page.evaluate('signKit.cards.every(c=>c.shown===true)') and switch.inner_text() == 'Put all 30 on'
    # The page passes its own check. The font is the one sign it keeps on purpose, and it says so.
    itself = page.evaluate("(r=>[r.signs.filter(s=>s.state!=='clear').map(s=>s.id+': '+s.why),r.faults.map(f=>f.id+': '+f.why+' '+f.where.map(x=>x.at).join())])(vibeCheck(document))")
    assert [s.split(':')[0] for s in itself[0]] == ['default-fonts'] and not itself[1], itself
    assert 'on purpose' in page.locator('#now').inner_text()

    # All of it works with a keyboard.
    find.focus()
    page.keyboard.press('Tab')
    assert page.evaluate('document.activeElement.id') == 'switch'
    pick = page.locator('#emojis .pick button').first
    pick.focus()
    page.keyboard.press('Enter')
    assert pick.get_attribute('aria-pressed') == 'true'
    page.locator('#strip button').first.focus()
    page.keyboard.press('Tab')
    assert page.evaluate('document.activeElement.textContent') == '2'


def shops(page, width):
    """The same shop with every sign on it and with none."""
    page.locator('#shop').scroll_into_view_if_needed()
    page.wait_for_function(COUNTED)
    found = page.evaluate("signKit.report.signs.filter(s=>s.state==='found').map(s=>s.id)")
    lost = {s['id'] for s in page.evaluate('signs')} - set(found)
    assert not lost if width > 1200 else lost <= WIDE | {'pure-white'}, (width, lost)
    assert page.locator('#count').inner_text().startswith(f'{len(found)} signs')
    assert page.locator('#strip .gone').count() == len(lost)
    shop = page.frame_locator('#frame')
    page.locator('#strip button').nth(8).click()
    assert page.locator('#spot').inner_text().startswith('9 Em dashes.')
    if width > 700:
        # On touch the frame lets a thumb pass, so there only the numbers below it are pressed.
        shop.get_by_role('button', name='9 Em dashes').click()
        page.wait_for_url(HOST + 'signs/#em-dashes')
    page.locator('.bar .pick button').nth(1).click()
    page.wait_for_function(COUNTED)
    rest = page.evaluate("[signKit.report.signs.filter(s=>s.state!=='clear').map(s=>s.id+': '+s.why),signKit.report.faults.map(f=>f.id+': '+f.why)]")
    assert rest == [[], []], rest
    assert page.locator('#count').inner_text() == 'No signs and no other faults found'
    assert page.locator('#alone').get_attribute('href') == 'shop/index.html'
    # A card brings back the page with the signs and goes to its own.
    page.locator('#emojis').get_by_role('button', name='Find it on the page').click()
    page.wait_for_function("document.querySelector('#spot').textContent.startsWith('7 Emojis')&&signKit.report")
    assert page.locator('#alone').get_attribute('href') == 'shop/vibe.html'
    assert page.locator('#frame').bounding_box()['y'] < 860


def own_page(page):
    """A page somebody brings runs in a sealed frame, and what it says is only ever shown as text."""
    page.locator('#try').click()
    page.wait_for_function(CHECKED)
    found = page.evaluate('signKit.result.signs.filter(s=>s.sure).map(s=>s.id)')
    assert {'harsh-gradients', 'three-cards', 'emojis', 'em-dashes', 'default-fonts', 'fake-testimonials', 'not-x-its-y'} <= set(found), found
    assert page.locator('#tell').inner_text().startswith(f'{len(found)} of the 30 signs')
    assert page.evaluate("[...document.querySelectorAll('#sheets iframe')].map(f=>f.getAttribute('sandbox'))") == ['allow-scripts'] * 2
    page.locator('#jobs').click()
    text = page.evaluate('window.clip')
    assert all(s['name'] in text and s['fix'] in text for s in page.evaluate('signKit.result.signs')) and 'undefined' not in text

    page.locator('#file').set_input_files({'name': 'mine.html', 'mimeType': 'text/html', 'buffer': HOSTILE.encode()})
    page.wait_for_function("signKit.result.faults.some(f=>f.id==='placeholder')")
    assert page.evaluate('document.title').startswith('30 AI signs') and page.url.startswith(HOST + 'signs/')
    inside = [f for f in page.frames if f.parent_frame == page.main_frame and f.url == 'about:srcdoc']
    reached = [f.locator('#out').inner_text() for f in inside]
    assert reached == ['Reached nothing'] * 2, reached
    listed = page.locator('#found')
    assert '<img src=x onerror=alert(1)>' in listed.inner_text() and not listed.locator('img').count()
    assert 'Forged' not in listed.inner_text()

    page.locator('#paste').fill('just some words')
    page.locator('#go').click()
    assert page.locator('#tell').inner_text() == 'There is no page yet' and not listed.locator('li').count()
    page.locator('#paste').fill('<!doctype html><link rel="stylesheet" href="style.css"><h1>Hello</h1>')
    page.locator('#go').click()
    page.wait_for_function(CHECKED)
    assert 'style.css' in page.locator('#about').inner_text()

    # Strange files get an answer in seconds: a tag that never ends, comments without a doctype, a page that shows nothing.
    begin, tell = time.time(), page.locator('#tell')
    give = lambda text: page.locator('#file').set_input_files({'name': 'strange.html', 'mimeType': 'text/html', 'buffer': text.encode()})
    give('<link ' * 60000)
    page.wait_for_function("document.querySelector('#tell').textContent==='There is no page yet'")
    give('<!---->' * 60 + '<p>Lorem ipsum dolor sit amet</p>')
    page.wait_for_function(CHECKED)
    give('<!doctype html><style>html{display:none}</style><p>Nobody can see this</p>')
    page.wait_for_function("document.querySelector('#tell').textContent==='That page shows nothing'")
    assert time.time() - begin < 25, time.time() - begin
    # A file that is too big takes the last result away.
    give('<!doctype html><p>Lorem ipsum dolor sit amet</p>')
    page.wait_for_function(CHECKED)
    give('<p>' + 'a' * 8_000_000)
    page.wait_for_function("document.querySelector('#tell').textContent==='That file is over 8 MB'")
    assert not listed.locator('li').count() and page.locator('#jobs').is_hidden() and not page.locator('#sheets iframe').count(), tell.inner_text()


def check(browser, width):
    page, errors = start(browser, width)
    # Compare with the real screen. A phone zooms out when something is too wide, and innerWidth grows with it.
    sideways = lambda: page.evaluate('document.documentElement.scrollWidth') - width
    assert sideways() <= 0
    shops(page, width)
    pictures(page, width)
    controls(page, sideways)
    own_page(page)
    assert sideways() <= 0
    # The pasted page asked for a style file that is not there. Nothing else may be missing.
    errors = [e for e in errors if not e.endswith('style.css')]
    assert not errors, errors
    page.context.close()


def bookmark(browser):
    """The bookmark runs the same checker on any open page."""
    page, errors = start(browser, 1280)
    book = page.evaluate('signKit.book')
    assert page.locator('#book').get_attribute('href') == book and book.startswith('javascript:')
    page.route('https://yoloizaac.github.io/no-more-slop/signs/check.js', lambda r: r.fulfill(path=ROOT / 'signs/check.js'))
    page.goto(HOST + 'signs/shop/vibe.html')
    page.evaluate(unquote(book.removeprefix('javascript:')))
    panel = page.locator('vibe-list')
    assert re.match(r'\d+ of 30 signs, \d+ other faults', panel.locator('header b').inner_text())
    assert panel.locator('li').count() > 30 and page.locator('vibe-marks').count() == 1
    panel.locator('li button', has_text='Fake testimonials').click()
    page.wait_for_function('scrollY>900')
    panel.get_by_role('button', name='Close').click()
    assert not page.locator('vibe-list,vibe-marks').count() and not errors, errors
    # With a keyboard: the list has the focus, Escape closes it and the page gets the focus back.
    link = page.locator('a').nth(1)
    link.focus()
    page.evaluate(unquote(book.removeprefix('javascript:')))
    assert page.evaluate("document.activeElement.localName+' '+document.activeElement.shadowRoot.activeElement.textContent") == 'vibe-list Close'
    page.keyboard.press('Escape')
    assert not page.locator('vibe-list,vibe-marks').count() and link.evaluate('a=>a===document.activeElement')
    assert not page.locator('script[src*="check.js"]').count()
    # A page can have something of its own called vibeCheck.
    page.goto(HOST + 'signs/shop/index.html')
    page.evaluate("document.body.append(Object.assign(document.createElement('i'),{id:'vibeCheck'}))")
    page.evaluate(unquote(book.removeprefix('javascript:')))
    page.wait_for_function("document.querySelector('vibe-list')?.shadowRoot.querySelector('b').textContent.startsWith('0 of 30 signs')")
    page.context.close()


def files(browser):
    """The pictures other pages use, and words that can be loaded next to the other lists."""
    page, errors = start(browser, 1280)
    sizes = page.evaluate("""()=>Promise.all([...signs.map(s=>'shots/'+s.id+'.webp'),'cover.jpg'].map(async src=>{const i=new Image;i.src=src;await i.decode();return i.naturalWidth+'x'+i.naturalHeight}))""")
    assert sizes == ['640x360'] * 30 + ['1200x630'], sizes
    # Every fault the checker can report has a line that says what to do.
    source = (ROOT / 'signs/check.js').read_text(encoding='utf8')
    lost = set(re.findall(r"fault\('([a-z-]+)'", source)) - set(page.evaluate('Object.keys(signFaults)'))
    assert not lost, lost
    for name in ('terms/words.js', 'backgrounds/words.js'):
        if (ROOT / name).exists():
            page.add_script_tag(url=HOST + name)
    assert not errors, errors
    page.context.close()


def moving(browser, width):
    """Pictures show the sign and then the fix, nothing jumps on the way down, and nobody can press faster than they can draw."""
    page, errors = start(browser, width)
    page.emulate_media(reduced_motion='no-preference')
    page.add_init_script("window.jumps=0;new PerformanceObserver(l=>{for(const x of l.getEntries())if(!x.hadRecentInput)jumps+=x.value}).observe({type:'layout-shift',buffered:true})")
    page.reload()
    page.locator('#harsh-gradients .scene').scroll_into_view_if_needed()
    for shown in ('false', 'true'):
        page.wait_for_function(f'signKit.cards[0].shown==={shown}')
    page.evaluate("""async()=>{scrollTo({top:0,behavior:'instant'});for(let y=0;y<document.documentElement.scrollHeight;y+=500){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,120))}}""")
    # Only Chrome measures this.
    jumps = page.evaluate("PerformanceObserver.supportedEntryTypes.includes('layout-shift')?jumps:null")
    assert jumps is None or jumps < .1, jumps
    page.evaluate("""async()=>{for(const c of signKit.cards){for(let n=0;n<5;n++){c.show(n%2===1);await new Promise(r=>setTimeout(r,60))}}}""")
    page.wait_for_timeout(4000)
    assert not errors, errors
    page.context.close()
    return jumps


if __name__ == '__main__':
    with sync_playwright() as p:
        for name in sys.argv[1:] or ['chrome']:
            browser = p.chromium.launch(channel='chrome', args=['--mute-audio']) if name == 'chrome' else getattr(p, name).launch()
            files(browser)
            for width in (1440, 768, 390, 320):
                check(browser, width)
                print('all 30 signs, both shops and a pasted page work at', width, 'in', name)
            for width in (1280, 390):
                jumps = moving(browser, width)
                print('and while they move at', width, '' if jumps is None else f'with a layout shift of {jumps:.3f}')
            bookmark(browser)
            print('and from the bookmark')
            browser.close()
