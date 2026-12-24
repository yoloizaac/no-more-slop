"""Check the wall on the front page with a mouse, a finger and a keyboard, without a server."""
from playwright.sync_api import sync_playwright

from make import HOST, local_page

OPEN = 'document.querySelectorAll(".blade.open").length===1&&document.querySelector(".blade.open")'


def check(browser, width):
    page, errors = local_page(browser, width)
    name = lambda: page.evaluate(OPEN + '.querySelector("b,h2").textContent')
    # A bar leans, so its middle near the top lies further right than its middle.
    centre = lambda n: page.evaluate('''n=>{const e=document.querySelectorAll('.blade')[n],r=e.getBoundingClientRect(),lean=r.width-e.offsetWidth;
      return [r.left+r.width/2+lean*.3,r.top+r.height*.2]}''', n)
    page.goto(HOST)
    page.wait_for_timeout(500)
    assert not page.locator('#tour').is_visible(), 'nothing moves by itself when a device asks for less motion'
    page.emulate_media(reduced_motion='no-preference')
    page.reload()
    page.wait_for_timeout(1500)
    assert name() == 'One light on'
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width'), width
    title = page.locator('#start-title')
    assert title.evaluate('e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().right<=screen.width}'), width

    # The wall moves on by itself until someone takes over or stops it.
    if width > 560:
        page.locator('.feature').scroll_into_view_if_needed()
        page.wait_for_function(OPEN + '.id!=="train"', timeout=8000)
        page.locator('#tour').click()
        assert page.locator('#tour').inner_text() == 'Play'
        page.mouse.move(*centre(1))
        page.wait_for_timeout(900)
        assert name() == 'Cherry'
        page.mouse.move(*centre(3))
        page.wait_for_timeout(900)
        assert name() == 'One light on'
        box = page.locator('#train').bounding_box()
        page.wait_for_timeout(800)
        page.mouse.move(box['x'] + box['width'] * .75, box['y'] + 40)
        page.mouse.move(box['x'] + box['width'] * .78, box['y'] + 44)
        assert int(page.locator('#walk').input_value()) > 6
    if width < 500:
        # The first tap opens a bar and the second follows it.
        page.locator('.feature').evaluate('e=>e.scrollIntoView({block:"center"})')
        page.touchscreen.tap(*centre(1))
        page.wait_for_timeout(900)
        assert name() == 'Cherry' and page.url == HOST
        page.touchscreen.tap(*centre(1))
        page.wait_for_url(HOST + 'make/?for=poster&poster=cherry')
        page.goto(HOST)
        page.wait_for_timeout(1200)
    page.locator('#walk').focus()
    page.keyboard.press('Home')
    assert page.locator('#moment').inner_text() == '1:14 am'

    # The keyboard opens the bar it reaches.
    page.locator('.blade').nth(2).focus()
    page.keyboard.press('Shift+Tab')
    page.wait_for_timeout(100)
    assert name() == 'Cherry'

    # Typing changes the wall, clearing brings it back.
    page.fill('#brief-q', 'wedding')
    page.wait_for_function(OPEN + '.querySelector("b").textContent==="Ines and Obi"')
    assert page.locator('#found').inner_text() == '1 close match'
    assert page.locator('.blade').count() == (6 if width <= 560 else 8)
    assert page.locator('.blade.open').get_attribute('href').endswith('ref=card')
    page.fill('#brief-q', 'zzzzqq')
    page.wait_for_function('document.querySelector("#found").textContent==="No close match yet"')
    page.fill('#brief-q', '')
    page.wait_for_function(OPEN + '.id==="train"')
    page.locator('#brief-try button', has_text='restaurant').click()
    page.wait_for_function(OPEN + '.querySelector("b").textContent==="Nine Seats"')
    page.keyboard.press('Tab')
    page.locator('#brief-q').press('Enter')
    page.wait_for_url(HOST + 'make/?q=restaurant')
    assert not errors, errors
    page.context.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--mute-audio'])
        for width in (1440, 900, 390, 320):
            check(browser, width)
            print('the wall, the tour and the live search work at', width)
        browser.close()
