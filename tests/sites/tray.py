def check(page, show):
    text = lambda s: page.locator(s).inner_text().strip()
    now = lambda: page.locator('#mounts [aria-current]').get_attribute('aria-label')
    drawn = lambda: (page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))'), page.locator('#machine').evaluate('c=>c.toDataURL().length'))[1]
    show(0)
    page.wait_for_function("document.querySelectorAll('#mounts button').length===9")
    assert text('#count') == '1 of 9' and now().startswith('Juno Abara'), text('#count')
    page.locator('#next').click(); assert 'Island Mail' in text('#about') and text('#count') == '2 of 9'
    page.locator('#back').click(); page.locator('#back').click(); assert text('#count') == '9 of 9' and 'The Long Way Home' in text('#about')
    assert page.locator('#film .pane b').inner_text().startswith('The long')
    room = drawn()
    page.locator('body').press('Home'); assert text('#count') == '1 of 9'
    assert drawn() != room, 'the room did not change with the slide'
    page.keyboard.press('ArrowRight'); page.keyboard.press('ArrowRight'); assert 'After Beat' in text('#about')
    page.locator('#mounts button').nth(4).focus(); page.keyboard.press('Enter'); assert 'Kingfisher' in text('#about') and now().startswith('Kingfisher')
    # a click on a mount in the picture itself, then a turn by hand
    spot = page.evaluate("()=>{const b=document.querySelectorAll('#mounts button')[3].getBoundingClientRect(),m=document.querySelector('#machine').getBoundingClientRect();return [b.left+b.width*.5,b.top+Math.min(10,b.height*.2)]}")
    page.mouse.click(*spot); assert text('#count') != '5 of 9', 'click on a mount did nothing'
    before = text('#count'); m = page.locator('#machine').bounding_box(); vw = page.viewport_size['width']
    x = min(vw-60, m['x']+m['width']*.42); y = min(page.viewport_size['height']-30, m['y']+m['height']*.62)
    page.mouse.move(x, y); page.mouse.down(); page.mouse.move(x-60, y, steps=4); page.mouse.move(x-130, y, steps=4); page.mouse.up()
    assert text('#count') != before, 'dragging the tray did nothing'
    show(1)
    page.locator('#spread .card').nth(2).click(); assert text('#what') == 'After Beat', text('#what')
    first = page.locator('#loupe').bounding_box()
    page.locator('#loupe').focus(); [page.keyboard.press('ArrowRight') for _ in range(3)]
    assert page.locator('#loupe').bounding_box()['x'] > first['x']
    b = page.locator('#loupe').bounding_box(); g = page.locator('#spread .card').nth(4).bounding_box()
    page.mouse.move(b['x']+b['width']/2, b['y']+b['height']/2); page.mouse.down(); page.mouse.move(g['x']+g['width']/2, g['y']+g['height']/2, steps=5); page.mouse.up()
    assert text('#what') == 'Kingfisher', text('#what')
    page.locator('#project').click(); assert page.evaluate('document.body.dataset.screen') == '0' and 'Kingfisher' in text('#about')
    show(2)
    page.locator('#form button').click(); assert text('#name-note') and text('#email-note') and text('#idea-note')
    assert page.evaluate('document.activeElement.id') == 'idea', 'the first wrong field did not get the focus'
    page.locator('#name').fill('Ona Vale'); page.locator('#email').fill('ona@vale'); page.locator('#idea').fill('A sign for a bakery that opens at four in the morning.')
    page.locator('#form button').click(); assert text('#email-note') == 'This address is not complete.'
    assert 'bakery' in text('#film') and 'Ona Vale' in text('#film')
    page.locator('#email').fill('ona@valebakery.example'); page.locator('#form button').click()
    assert page.locator('#sent').is_visible() and page.locator('#mounts button').count() == 10
    page.locator('#see').click(); assert text('#count') == '10 of 10' and 'bakery' in text('#film')
    show(1)
    assert page.evaluate("()=>{const g=document.querySelector('#glass').getBoundingClientRect(),c=[...document.querySelectorAll('#spread .card')].map(e=>e.getBoundingClientRect());return c.length===10&&c.every(r=>r.left>=g.left-1&&r.top>=g.top-1&&r.right<=g.right+1&&r.bottom<=g.bottom+1)}"), 'a tenth slide does not fit on the light table'
    page.locator('#spread .card').nth(9).click(); assert text('#what') == 'Your slide'
