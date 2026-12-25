"""Check that every scroll effect moves with the page, rests when asked, and works from its copied code, without a server."""
from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

LIVE = 'https://yoloizaac.github.io/no-more-slop/'

GO = '([id,p])=>{const r=document.getElementById(id).getBoundingClientRect();scrollTo(0,scrollY+r.top+p*(r.height-innerHeight))}'
DRAWN = '[...document.querySelectorAll("%s .stage *")].map(e=>(e.getAttribute("style")||"")+(e.getAttribute("transform")||"")).join()+document.querySelector("%s .stage").style.cssText+document.querySelector("%s .stage").textContent'


def check(browser, width):
    page, errors = local_page(browser, width)
    page.goto(HOST + 'scroll/')
    page.wait_for_timeout(600)
    ids = page.evaluate('scrolls.map(m=>m.id)')
    still = {i: page.evaluate(DRAWN.replace('%s', '.scroll-' + i)) for i in ids}
    page.evaluate('scrollTo(0,3000)')
    page.wait_for_timeout(400)
    for i in ids:
        assert page.locator('#' + i).evaluate('e=>e.offsetHeight===innerHeight'), (i, 'takes one screen when a device asks for less motion')
        assert page.evaluate(DRAWN.replace('%s', '.scroll-' + i)) == still[i], (i, 'moved although it should rest')

    page.emulate_media(reduced_motion='no-preference')
    page.reload()
    page.wait_for_timeout(600)
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width'), width
    for i in ids:
        seen = []
        for p in (0, .3, .6, 1):
            page.evaluate(GO, [i, p])
            page.wait_for_timeout(700)
            assert abs(page.locator(f'#{i} .stage').bounding_box()['y']) < 2, (i, p, 'stays in place')
            seen.append(page.evaluate(DRAWN.replace('%s', '.scroll-' + i)))
        assert len(set(seen)) >= 3, (i, 'does not move')
    page.evaluate(GO, ['lift', 1])
    page.wait_for_timeout(700)
    assert page.locator('#lift b').first.inner_text() == '1'
    page.locator('#jump a', has_text='Drop them on a pile').click()
    page.wait_for_timeout(500)
    assert abs(page.locator('#pile').bounding_box()['y']) < 2

    # The copied code runs on a page that has nothing else.
    codes = page.evaluate('scrolls.map(m=>[m.id,scrollKit.code(m)])')
    for i, code in codes:
        assert '{{' not in code and '../' not in code, i
        page.set_content('<!doctype html><body style="margin:0"><div style="height:500px"></div>' + code + '<div style="height:500px"></div>')
        page.evaluate('scrollTo(0,0)')
        page.wait_for_timeout(500)
        before = page.evaluate(DRAWN.replace('%s', '.scroll-' + i))
        page.evaluate('scrollTo(0,500+innerHeight*1.4)')
        page.wait_for_timeout(700)
        assert page.evaluate(DRAWN.replace('%s', '.scroll-' + i)) != before, (i, 'copied code does not move')
    # Copied code takes its pictures from the live site, which is out of reach here, so look for the same file in this folder.
    for url in errors:
        assert url.startswith(LIVE) and (ROOT / url[len(LIVE):].split('?')[0]).is_file(), url
    page.context.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--mute-audio'])
        for width in (1440, 390):
            check(browser, width)
            print('all scroll effects move, rest and copy at', width)
        browser.close()
