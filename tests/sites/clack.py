def check(page, show):
    text = lambda s: page.locator(s).text_content().strip()
    still = lambda s: page.evaluate("s=>new Promise(r=>{const c=document.querySelector(s);let a='',n=0;const t=()=>{const b=c.toDataURL('image/jpeg',.4);n=b===a?n+1:0;a=b;n>3?r(b):setTimeout(t,60)};t()})", s)
    def at(p):
        page.evaluate("p=>{const m=document.querySelector('#type');scrollTo(0,p*(m.offsetHeight-innerHeight))}", p); page.wait_for_timeout(150); still('#board')
    # typing: the keys on the desk write the headline
    show(0); assert text('#word') == 'Clack'; rest = still('#board')
    page.keyboard.down('KeyH'); page.wait_for_timeout(250); assert still('#board') != rest and text('#word') == 'H'; page.keyboard.up('KeyH')
    for k in 'ello': page.keyboard.press('Key' + k.upper())
    assert text('#word') == 'HELLO', text('#word')
    page.keyboard.press('Backspace'); assert text('#word') == 'HELL'
    page.keyboard.press('Escape'); assert text('#word') == 'Clack'
    assert still('#board') == rest, 'the keys did not come back up'
    # pressing the picture works too, near the middle there is always a letter
    box = page.locator('#board').bounding_box(); page.mouse.click(box['x'] + box['width'] * .5, box['y'] + box['height'] * .47); page.wait_for_timeout(200)
    assert len(text('#word')) == 1, text('#word')
    page.keyboard.press('Escape')
    wide = page.evaluate("()=>{const r=document.createRange();r.selectNodeContents(document.querySelector('#word'));return r.getBoundingClientRect().width/innerWidth}"); assert .5 < wide <= 1.02, wide
    page.locator('#quiet').click(); assert text('#quiet') == 'Sound on'; page.locator('#quiet').click()
    # scrolling: one layer at a time, one name at a time
    for p, name in ((.1, 'Caps'), (.24, 'Switches'), (.37, 'Plate'), (.5, 'Foam'), (.63, 'Board'), (.76, 'Case')):
        at(p); assert page.locator('#layers .on b').all_text_contents() == [name], (p, page.locator('#layers .on b').all_text_contents())
    assert page.locator('#foot').evaluate('e=>getComputedStyle(e).visibility') == 'hidden'
    at(1); assert page.locator('#layers .on').count() == 0 and page.locator('#foot').evaluate('e=>getComputedStyle(e).visibility') == 'visible'
    # painting: sets, single keys and the colour count
    show(1); grape = still('#easel'); page.locator('#sets button', has_text='Mint').click(); mint = still('#easel'); assert mint != grape and text('#hint').startswith('Mint.')
    page.locator('#pots button').nth(5).click(); assert page.locator('#pots [aria-pressed=true]').get_attribute('aria-label') == 'Blue'
    page.keyboard.press('KeyW'); assert still('#easel') != mint and text('#hint').startswith('Your set has 4 colours'), text('#hint')
    page.locator('#sets button', has_text='Mint').click(); assert still('#easel') == mint, 'the set does not start fresh'
    # sound: three switches, a curve each, and an order
    show(2); page.wait_for_timeout(200); curve = page.locator('#force').get_attribute('d'); assert text('#price') == '$189' and '55 grams' in text('#feel')
    page.locator('#kinds button', has_text='Click').click(); assert text('#price') == '$199' and page.locator('#force').get_attribute('d') != curve and page.locator('#kinds [aria-pressed=true] b').text_content() == 'Click'
    page.locator('#order').click(); assert text('#done') == 'One Clack with Click switches. It leaves on Monday.'
