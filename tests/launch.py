"""Check the launch list: ticks are kept, choices change the list, the train leaves, and the copied text matches, without a server."""
from playwright.sync_api import sync_playwright

from make import HOST, local_page

SHOWN = '[...document.querySelectorAll("#all li")].filter(e=>e.offsetHeight).length'

def check(browser, width):
    page, errors = local_page(browser, width)
    page.goto(HOST + 'launch/')
    page.wait_for_timeout(500)
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width'), width
    short = page.evaluate('launch.filter(c=>!c.needs.length).length')
    assert page.evaluate(SHOWN) == short
    assert not page.locator('#group-ai').is_visible()
    for name in page.evaluate('launchNeeds.map(n=>n[1])'):
        page.get_by_role('button', name=name).click()
    total = page.evaluate('launch.length')
    assert page.evaluate(SHOWN) == total == page.evaluate('new Set(launch.map(c=>c.id)).size')
    text = page.evaluate('launchText(launchNeeds.map(n=>n[0]))')
    assert text.count('- [ ] ') == text.count('Proof: ') == total
    page.locator('#tick-secrets').check()
    page.locator('label[for=tick-rotate]').click()
    assert page.locator('#count').inner_text() == f'2 of {total} done'
    page.reload()
    page.wait_for_timeout(500)
    assert page.locator('#count').inner_text() == f'2 of {total} done', 'ticks were lost'
    page.locator('#copy').click()
    page.wait_for_timeout(200)
    assert page.locator('#said').inner_text() == 'List copied'
    for box in page.locator('#all input').all():
        box.check()
    assert page.locator('.train.away').count() == 1
    page.evaluate('localStorage.clear()')
    page.goto(HOST + 'launch/#injection')
    page.reload()
    page.wait_for_timeout(500)
    assert page.locator('#injection').is_visible(), 'a link to one check has to show it'
    assert not errors, errors
    page.context.close()

if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--mute-audio'])
        for width in (1440, 390, 320):
            check(browser, width)
            print('launch list works at', width)
        browser.close()
