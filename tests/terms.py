"""Check the 20 design terms: every picture in both states, the controls inside them, the switch, the copied text and the front page."""
import json

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

ROOTS = "id=>document.getElementById(id).querySelector('.scene').shadowRoot"


def check(browser, width):
    page, errors = local_page(browser, width)
    page.goto(HOST + 'terms/')
    cards = page.locator('article')
    catalog = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))['terms']
    assert cards.count() == len(catalog) == 20
    # Nothing may move while the pictures arrive.
    before = page.evaluate('document.documentElement.scrollHeight')
    for term in catalog:
        card = page.locator('#' + term['id'])
        card.scroll_into_view_if_needed()
        state = lambda: page.evaluate(f"id=>({ROOTS})(id).querySelector('.s').classList.contains('on')", term['id'])
        for n, name in enumerate(('Without', 'With')):
            card.locator('.pick button').nth(n).click()
            assert state() == bool(n), (term['id'], name)
            assert card.locator('.pick [aria-pressed=true]').inner_text() == name
            # A marker drawn over a control must let the press through.
            covered = page.evaluate(f"""id=>{{const r=({ROOTS})(id);return [...r.querySelectorAll('button,input')].filter(e=>{{const b=e.getBoundingClientRect(),h=r.elementFromPoint(b.x+b.width/2,b.y+b.height/2)
                return b.width&&!e.closest('[inert]')&&e.checkVisibility({{opacityProperty:true,visibilityProperty:true}})&&!e.contains(h)&&!h?.contains(e)}}).map(e=>e.className+e.textContent)}}""", term['id'])
            assert not covered, (term['id'], name, covered)
        # Words inside a picture stay big enough to read. 3 of 100 is the smallest size drawn.
        small = page.evaluate(f"""id=>{{const s=({ROOTS})(id).querySelector('.s'),w=s.clientWidth/100
            return [...s.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&!e.closest('svg')&&parseFloat(getComputedStyle(e).fontSize)<w*2.99).map(e=>e.textContent)}}""", term['id'])
        assert not small, (term['id'], small)
        card.get_by_role('button', name='Copy code').click()
        assert page.evaluate('window.clip') == term['code'] + '\n'
        card.get_by_role('button', name='Copy prompt').click()
        assert term['check'] in page.evaluate('window.clip')
        assert page.evaluate('document.documentElement.scrollHeight') == before, term['id']
    # Compare with the real screen. A phone zooms out when something is too wide, and innerWidth grows with it.
    sideways = lambda: page.evaluate('document.documentElement.scrollWidth') - width
    assert sideways() <= 0

    page.locator('.tools #list').click()
    text = page.evaluate('window.clip')
    assert all('- ' + t['name'] + ': ' + t['check'] in text for t in catalog)

    # The pictures that can be used work with a keyboard.
    port = page.locator('#port')
    port.fill('is')
    names = page.locator('#combobox [role=option]').all_text_contents()
    assert names == ['Raven Isle', 'Summer Isle'], names
    port.press('ArrowDown')
    assert page.locator('#combobox [aria-selected=true]').inner_text() == 'Summer Isle'
    port.press('Enter')
    assert port.input_value() == 'Summer Isle'
    port.press('Escape')
    assert port.input_value() == '' and page.locator('#combobox [role=option]').count() == 38
    light = page.locator('#affordance input')
    light.focus()
    was = int(light.input_value())
    light.press('ArrowLeft')
    assert int(light.input_value()) == was - 1
    more = page.locator('#progressive-disclosure .add')
    more.click()
    assert more.get_attribute('aria-expanded') == 'true'
    page.locator('#optimistic-update .like').click()
    assert page.locator('#optimistic-update .like').get_attribute('aria-pressed') == 'true'
    page.locator('#origin-aware-animation .bar button').click()
    assert page.locator('#origin-aware-animation .bar button').get_attribute('aria-expanded') == 'false'
    page.locator('#shared-element-transition .back').click()
    page.locator('#shared-element-transition [data-n=skarra]').click()
    assert page.locator('#shared-element-transition .trip h4').inner_text() == 'Skarra'

    page.locator('#find').fill('zebra')
    assert page.locator('#none').is_visible() and not page.locator('article:visible').count()
    page.locator('#find').fill('jump')
    assert page.locator('#layout-shift').is_visible() and not page.locator('#kerning').is_visible()
    page.locator('#find').fill('')

    # The switch takes the details off everything and never moves from under the pointer.
    switch = page.locator('#switch')
    switch.scroll_into_view_if_needed()
    top = switch.bounding_box()['y']
    # Pressed from the page, because the test tool scrolls before it presses.
    press = "document.querySelector('#switch').click()"
    page.evaluate(press)
    assert abs(switch.bounding_box()['y'] - top) < 1
    assert page.evaluate("termKit.cards.every(c=>c.shown===false)") and sideways() <= 0
    page.evaluate(press)
    assert page.evaluate("termKit.cards.every(c=>c.shown===true)") and switch.inner_text() == 'Take all 20 away'

    page.goto(HOST + '?show=term')
    page.wait_for_function("document.querySelector('#total').textContent=='20'")
    page.wait_for_function("document.querySelector('.kind-term .live').shadowRoot?.querySelector('.on')")
    page.locator('.entry h3 a', has_text='Kerning').click()
    page.wait_for_url(HOST + 'terms/#kerning')
    assert not errors, errors
    page.context.close()


def moving(browser):
    """Nothing breaks while the pictures move, even when somebody presses faster than they do."""
    page, errors = local_page(browser, 1280)
    page.emulate_media(reduced_motion='no-preference')
    page.goto(HOST + 'terms/')
    page.evaluate("""async()=>{for(const c of termKit.cards){for(let n=0;n<5;n++){c.show(n%2===1);await new Promise(r=>setTimeout(r,60))}}}""")
    page.wait_for_timeout(4500)
    assert not errors, errors
    page.context.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--mute-audio'])
        for width in (1280, 390):
            check(browser, width)
            print('all 20 design terms work at', width)
        moving(browser)
        print('and while they move')
        browser.close()
