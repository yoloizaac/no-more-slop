"""Test the static release offline with Python Playwright and Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

ROOT = Path(__file__).resolve().parents[1]
SHOTS = os.getenv('RELEASE_SHOTS')


def screen(page, name, full=True):
    if SHOTS:
        page.screenshot(path=Path(SHOTS) / f"{name}-{page.viewport_size['width']}.jpg",
                        full_page=full, quality=88)


def ready(page, t):
    page.wait_for_function("""time => {
        const v = document.querySelector('video')
        return v.readyState >= 2 && !v.seeking && Math.abs(v.currentTime-time) < .055
    }""", arg=t)


def film(page, second):
    path = 'change/ii' if second else 'change'
    url = (ROOT / path / 'index.html').as_uri()
    page.goto(url)
    author = '@mind.of.vighnesh' if second else '@jordans.archivess'
    assert author in page.title() and page.locator('h1 b').inner_text() == author
    assert author not in page.locator('.credits').inner_text()
    page.wait_for_function("Array.from(document.querySelectorAll('#frames img')).every(e=>e.complete&&e.naturalWidth>0)")
    assert page.locator('#frames button').count() == 8
    screen(page, 'ii' if second else 'change')
    page.locator('#frames button').nth(3).click()
    t = (262 if second else 259) / 30
    ready(page, t)
    formats = ['portrait', 'laptop'] + (['slide'] if second else []) + ['restored', 'screen']
    for key in formats:
        page.locator(f'[data-cut={key}]').click()
        ready(page, t)
        assert page.locator('#save').get_attribute('href') == key + '.mp4'
        assert page.evaluate("document.documentElement.scrollWidth <= screen.width")
        assert not page.locator('#error').is_visible()
    page.locator('#copy').click()
    assert f'/{path}/?cut=screen&at={t:.3f}' in page.evaluate('window.clip')
    page.locator('#watch').click()
    page.wait_for_function("document.querySelector('video').currentTime>9")
    page.locator('[data-cut=laptop]').click()
    page.wait_for_function("""()=>{const v=document.querySelector('video')
        return v.currentTime>9 && !v.paused && v.readyState>=2}""")
    page.locator('#scroll').click()
    page.evaluate('window.scrollBy(0,innerHeight*2)')
    page.wait_for_function("document.querySelector('video').paused && !document.querySelector('video').seeking")
    screen(page, 'walk-ii' if second else 'walk', False)
    page.keyboard.press('Escape')
    assert page.locator('#cuts').is_visible()
    page.goto(url + '?cut=portrait&at=14.85')
    ready(page, 14.85)
    if second:
        page.goto(url + '?cut=restored&at=24.1')
        ready(page, 24.1)
        page.locator('[data-cut=slide]').click()
        ready(page, 677 / 30)


def library(page):
    page.goto((ROOT / 'index.html').as_uri())
    assert page.locator('.entry').count() == 81
    screen(page, 'lib', False)
    for i in (1, 6, 76):
        page.locator('.save-design input').nth(i).check()
    page.reload()
    page.locator('[data-group=Saved]').click()
    assert page.locator('.entry').count() == 3
    page.locator('.tools .copy-link').click()
    link = page.evaluate('window.clip')
    assert 'group=Shared' in link
    page.locator('.save-design input').first.click()
    page.goto(link)
    assert page.locator('.entry').count() == 3
    page.locator('[data-group=Saved]').click()
    assert page.locator('.entry').count() == 2
    page.locator('.films-link').click()
    page.wait_for_function("document.querySelector('#films')?.getBoundingClientRect().top < innerHeight")
    assert page.locator('#films .short-film').count() == 5
    assert page.locator('#films .paired').count() == 2
    page.locator('#lab-studies button').nth(3).click()
    page.locator('#lab-cues button').nth(1).click()
    assert page.locator('.motion-time input').input_value() == '500'
    page.locator('.motion-view input').fill('54')
    screen(page, 'lab')
    page.locator('#lab-create').click()
    page.wait_for_function("typeof studio!=='undefined' && document.querySelector('#art').value==='studio'")
    assert page.evaluate("studio.state.view===54 && studio.time===.5 && studio.state.layout==='art'")


def check(browser, w, h):
    context = browser.new_context(offline=True, reduced_motion='reduce', viewport={'width':w, 'height':h},
                                  has_touch=w<500, is_mobile=w<500)
    page = context.new_page()
    page.set_default_timeout(15000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.clip=t}})")
    library(page)
    print(w, 'shortlist, film links and Studio handoff passed', flush=True)
    for edition in (False, True):
        film(page, edition)
        print(w, 'Change II' if edition else 'Change', 'all cuts passed', flush=True)
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio','--disable-gpu']) as browser:
            for size in [(1440, 940), (390, 844)]:
                check(browser, *size)
