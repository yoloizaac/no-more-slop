def check(page, show):
    from pathlib import Path; from urllib.parse import urlparse, unquote
    page.set_default_timeout(45000)
    text = lambda s: ' '.join(page.locator(s).inner_text().split())
    value = lambda s: round(float(page.locator(s).input_value()))
    on = lambda s: page.locator(s + '[aria-pressed=true]').inner_text().strip()
    live = lambda: page.locator('main').evaluate("m=>m.classList.contains('live')")
    # One frame takes seconds on a computer without a graphics card, so wait until the picture is drawn.
    drawn = lambda: page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))")
    def look(x0, y0, x1, y1):
        # How bright a part of the picture is, and how much bluer than red.
        drawn()
        return page.evaluate("""([a,b,c,d])=>{const g=document.querySelector('#glow'),W=g.width,H=g.height,p=g.getContext('2d').getImageData(W*a|0,H*b|0,Math.max(1,W*(c-a)|0),Math.max(1,H*(d-b)|0)).data;let r=0,s=0;for(let i=0;i<p.length;i+=4){r+=p[i]+p[i+1]+p[i+2];s+=p[i+2]-p[i]}return [r/p.length*4/3,s/p.length*4]}""", [x0, y0, x1, y1])
    size = page.viewport_size; phone = size['width'] < 800; x, y = size['width'] / 2, size['height'] * .4
    wall = (.05, .12, .95, .38)

    # The light: slider, keys, drag and the three sides.
    show(0)
    assert live(), 'no WebGL picture'
    assert value('#angle') == 26 and on('#sides button') == 'Rear'
    first = look(*wall)[0]; assert first > 25, first
    page.locator('#angle').fill('98'); dark = look(*wall)[0]; assert dark < first * .6, (first, dark)
    page.locator('#angle').fill('26'); page.locator('#stage').focus()
    page.keyboard.press('ArrowDown'); assert value('#angle') == 31, value('#angle')
    page.keyboard.press('ArrowUp'); page.keyboard.press('ArrowUp'); assert value('#angle') == 21, value('#angle')
    before = look(0, .3, 1, .8); page.keyboard.press('ArrowRight'); page.keyboard.press('ArrowRight'); assert look(0, .3, 1, .8) != before
    if phone:
        # A real finger: the page must not scroll or cancel the drag.
        finger = page.context.new_cdp_session(page); touch = lambda kind, *at: finger.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': at[0], 'y': at[1]}] if at else []})
        touch('touchStart', x, y)
        for i in range(1, 6): touch('touchMove', x, y + i * 10)
        touch('touchEnd')
    else: page.mouse.move(x, y); page.mouse.down(); page.mouse.move(x, y + 50, steps=5); page.mouse.up()
    drawn(); assert 30 <= value('#angle') <= 35, value('#angle')
    for name in ('Side', 'Front', 'Rear'):
        before = look(0, .3, 1, .8); page.locator('#sides button', has_text=name).click()
        assert on('#sides button') == name and look(0, .3, 1, .8) != before, name

    # Lose the graphics card and get it back. The still picture fills the gap.
    page.evaluate("()=>{window.card=document.querySelector('#shot').getContext('webgl2').getExtension('WEBGL_lose_context');card.loseContext()}")
    page.wait_for_function("()=>!document.querySelector('main').classList.contains('live')"); assert page.locator('#stage .still').is_visible()
    page.evaluate('()=>card.restoreContext()'); page.wait_for_function("()=>document.querySelector('main').classList.contains('live')")
    assert page.locator('#stage .still').is_hidden() and look(*wall)[0] > 25

    # Paint: name, price and month change together, and so does the wall.
    page.locator('#stage [data-go="1"]').click(); assert page.evaluate('document.body.dataset.screen') == '1'
    assert on('#chips button') == 'Jay' and look(.1, .4, .9, .75)[1] > 0, 'the first car on this screen is blue'
    for name, cost, ready in (('Rook', '$62,400', 'March'), ('Raven', '$64,200', 'June'), ('Magpie', '$63,600', 'April'), ('Chough', '$63,300', 'May'), ('Jay', '$63,600', 'April')):
        before = look(*wall); page.locator('#chips button', has_text=name).click()
        got = (text('#paintName').lower(), text('#cost'), text('#ready')); assert got == (name.lower(), cost, 'Ready in ' + ready), got
        assert look(*wall) != before, name

    # The road: button, lamps, keys, drag, wheel, slider and the booking.
    page.locator('#booth [data-go="2"]').click(); assert text('#fact') == 'Range. 540 km on one charge.', text('#fact')
    page.locator('#next').click(); assert text('#fact') == 'Charging. 10 to 80 percent in 18 minutes.', text('#fact')
    low = look(0, 0, 1, .7)[0]; page.locator('#beams button').nth(1).click(); assert on('#beams button') == 'High beam' and look(0, 0, 1, .7)[0] > low
    at = value('#road'); page.locator('#drive').focus(); page.keyboard.press('ArrowUp'); drawn(); assert value('#road') > at
    page.keyboard.press('ArrowDown'); page.keyboard.press('ArrowDown'); drawn(); assert value('#road') < at
    at = value('#road'); page.mouse.move(x, y + 60); page.mouse.down(); page.mouse.move(x, y - 60, steps=5); page.mouse.up(); drawn(); assert value('#road') > at
    if not phone: at = value('#road'); page.mouse.wheel(0, 200); drawn(); assert value('#road') > at
    page.locator('#road').fill('356'); drawn(); assert text('#fact') == 'Your turn. Book a drive at night.' and text('#next') == 'Drive again', text('#fact')
    page.locator('#open').click(); assert page.evaluate('document.activeElement.id') == 'place'
    page.locator('#place').select_option('Bremen, pier 3'); page.locator('#hour').select_option('Saturday 21:30'); page.locator('#confirm').click()
    assert text('#booked') == 'Booked for Saturday 21:30. Bremen, pier 3. Bring your licence.', text('#booked')
    page.locator('#shut').click(); assert page.locator('#book').is_hidden() and page.evaluate('document.activeElement.id') == 'open'
    page.keyboard.press('Enter'); page.keyboard.press('Escape'); assert page.locator('#book').is_hidden() and page.evaluate('document.activeElement.id') == 'open'

    # The library shows every site in a frame that may only run scripts. The booking has to work there too.
    home = page.context.browser.new_page(); home.set_default_timeout(45000); home.set_content('<iframe sandbox="allow-scripts" style="width:98vw;height:95vh;border:0"></iframe>')
    home.locator('iframe').evaluate('(f,h)=>{f.srcdoc=h}', Path(unquote(urlparse(page.url).path)).read_text(encoding='utf8')); site = home.frame_locator('iframe')
    site.locator('main.live').wait_for(); site.locator('nav [data-go="2"]').click(); site.locator('#open').click(); site.locator('#confirm').click()
    said = site.locator('#booked').inner_text(); assert said.startswith('Booked for Thursday 20:30. Turin'), said; home.close()
