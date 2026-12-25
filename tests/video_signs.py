"""Check that every video sign differs from its fix, plays, pauses, rests when asked and copies as a list, without a server."""
from playwright.sync_api import sync_playwright

from make import HOST, local_page

PIXELS = 'id=>[...document.querySelectorAll("#"+id+" canvas")].map(c=>c.toDataURL())'

def check(browser, width):
    page, errors = local_page(browser, width)
    page.goto(HOST + 'signs/video/')
    page.wait_for_timeout(700)
    ids = page.evaluate('videoSigns.map(m=>m.id)')
    assert len(ids) == len(set(ids)) == 10
    assert page.locator('#play').inner_text() == 'Play', 'plays although the device asks for less motion'
    still = {i: page.evaluate(PIXELS, i) for i in ids}
    for i, (sign, fix) in still.items():
        assert sign != fix, (i, 'looks the same with and without the fix')
    page.wait_for_timeout(400)
    assert all(page.evaluate(PIXELS, i) == still[i] for i in ids), 'moved although it should rest'
    # Every scene moves in both versions, apart from the wall of text and the parts that stand still on purpose.
    for i in ids:
        seen = page.evaluate('''id=>[false,true].map(good=>{const c=document.createElement('canvas');c.width=400;c.height=225;const x=c.getContext('2d');x.scale(.5,.5)
          return new Set([.1,.45,.6,1.1,1.75,2.2,3,3.8].map(t=>{videoScenes.draw(id,x,t,good);return c.toDataURL()})).size})''', i)
        assert seen[1] > 1 and (seen[0] > 1 or i == 'face-text'), (i, seen)

    page.emulate_media(reduced_motion='no-preference')
    page.reload()
    page.wait_for_timeout(700)
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width'), width
    for i in ids:
        page.locator('#' + i).scroll_into_view_if_needed()
        frames = set()
        for _ in range(8):
            page.wait_for_timeout(420)
            frames.add(page.evaluate(PIXELS, i)[1])
        assert len(frames) > 1, (i, 'does not play')
    page.locator('#play').click()
    page.wait_for_timeout(100)
    paused = page.evaluate(PIXELS, 'frozen')
    page.wait_for_timeout(400)
    assert page.evaluate(PIXELS, 'frozen') == paused, 'Pause does not pause'
    page.locator('#sound').click()
    page.wait_for_timeout(200)
    assert page.locator('#sound').get_attribute('aria-pressed') == 'true' and page.locator('#play').inner_text() == 'Pause'
    page.locator('#sound').click()
    page.locator('#copy').click()
    page.wait_for_timeout(200)
    assert page.locator('#said').inner_text() == 'All ten signs copied'
    text = page.evaluate('videoKit.list')
    assert text.count('Fix: ') == text.count('Check: ') == 10
    assert not errors, errors
    page.context.close()

if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--mute-audio'])
        for width in (1440, 390, 320):
            check(browser, width)
            print('ten video signs play, pause, rest and copy at', width)
        browser.close()
