"""Check the shared header, the full list on the front page, the search and old links without a server."""
import json

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

PAGES = {'': None, 'make/': None, 'make/?for=website': 'website', 'make/glass/': 'poster', 'styles/': 'app',
         'moves/': 'animation', 'scroll/': 'animation', 'openings/': 'website', 'launch/': 'website', 'signs/video/': 'sign', 'motion/': None, 'motion/studio/': 'slides', 'motion/site/': 'website',
         'terms/': 'term', 'signs/': 'sign', 'backgrounds/': 'background', 'studio/': 'slides', 'references/': None, 'change/': 'video', 'change/ii/': 'video', 'last-light/': 'video'}
KINDS = ('slides', 'website', 'poster', 'app', 'animation', 'video', 'background', 'term', 'sign')
FOCUS = 'document.activeElement.shadowRoot?.activeElement?.tagName'


def check(browser, width):
    page, errors = local_page(browser, width)
    header = page.locator('no-more-slop')
    total = lambda: int(page.locator('#total').inner_text())
    for path, kind in PAGES.items():
        page.goto(HOST + path)
        assert header.locator('nav a').count() == len(KINDS), path
        now = header.locator('nav [aria-current]')
        assert (now.get_attribute('data-kind') if now.count() else None) == kind, path
        assert not kind or now.evaluate('a=>a.getBoundingClientRect().right<=innerWidth'), (width, path)
        assert page.evaluate('document.documentElement.scrollWidth<=screen.width'), (width, path)

    # The front page lists every item in the catalog, plus the six newest studies.
    catalog = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))
    everything = sum(len(rows) for name, rows in catalog.items() if isinstance(rows, list) and name != 'launch') + 6
    page.goto(HOST)
    page.wait_for_function('n=>document.querySelector("#total").textContent==n', arg=str(everything))
    assert page.locator('.entry').count() == everything
    assert page.locator('.feature').is_visible()
    counts = []
    for kind in KINDS:
        header.locator(f'nav [data-kind={kind}]').click()
        assert page.url == HOST + '?show=' + kind
        assert header.locator('nav [aria-current]').get_attribute('data-kind') == kind
        assert not page.locator('.feature').is_visible()
        counts.append(total())
        assert page.evaluate('document.documentElement.scrollWidth<=screen.width'), (width, kind)
    assert sum(counts) == everything, counts
    page.locator('#kinds button', has_text='Posters').click()
    page.locator('#filter').fill('cherry')
    assert total() == 1
    page.locator('.entry h3 a').click()
    page.wait_for_url(HOST + 'make/?for=poster&poster=cherry')

    # An example presses its own buttons. That must never follow the link on its card.
    page.goto(HOST + '?show=animation')
    page.wait_for_function('document.querySelector(".live")?.shadowRoot?.querySelector("button")')
    page.evaluate('document.querySelector(".live").shadowRoot.querySelector("button").click()')
    page.wait_for_timeout(300)
    assert page.url == HOST + '?show=animation'

    # Older links keep their view.
    page.goto(HOST + '?group=Scenes')
    assert page.locator('[data-group=Scenes]').get_attribute('aria-pressed') == 'true' and total() == 27
    page.goto(HOST + '?view=review')
    assert page.locator('#review-title').is_visible() and total() == 75
    page.goto(HOST + '?view=motion')
    page.locator('#tools-row [data-view=collection]').click()
    assert page.locator('.feature').is_visible()

    header.locator('.find').click()
    assert page.evaluate(FOCUS) == 'INPUT'
    for words, link in (('bento', 'styles/#bento'), ('hold to', 'moves/#hold'), ('cherry', 'poster=cherry'),
                        ('swarm', 'v5-swarm/'), ('corvid', 'ref=corvid'), ('record', 'motion/record/'), ('line height', 'terms/#leading'),
                        ('purple', 'signs/#purple-and-black'), ('grass', 'backgrounds/#grass'), ('duck', 'openings/#serious'), ('vacuum', 'openings/#fluff')):
        page.keyboard.press('Control+A')
        page.keyboard.type(words)
        header.locator(f'.list a[href*="{link}"]').first.wait_for()
    page.keyboard.press('ArrowDown')
    assert page.evaluate(FOCUS) == 'A'
    page.keyboard.press('Escape')
    assert not header.locator('dialog').is_visible()

    page.goto(HOST + 'moves/')
    page.keyboard.press('Control+k')
    page.keyboard.type('masonry')
    header.locator('.list a[href$="#masonry"]').wait_for()
    page.keyboard.press('Enter')
    page.wait_for_url(HOST + 'styles/#masonry')
    assert not errors, errors
    page.context.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--mute-audio'])
        for width in (1280, 390):
            check(browser, width)
            print('shared header, full list, search and old links work at', width)
        browser.close()
