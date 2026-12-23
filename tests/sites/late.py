def check(page, show):
    text = lambda s: page.locator(s).text_content().strip()
    picture = lambda s: page.evaluate("s=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(document.querySelector(s).toDataURL('image/jpeg',.4)))))", s)
    def at(p, hour):
        page.evaluate("p=>{const m=document.querySelector('#life');scrollTo(0,p*(m.offsetHeight-innerHeight))}", p)
        page.wait_for_function("h=>Math.abs(+document.querySelector('#count').textContent-h)<=1", arg=hour); page.wait_for_timeout(700)
    # the candle: day, then lit, then shorter, then only the glass
    show(0); page.wait_for_timeout(300); day = picture('#jar'); assert page.locator('#ask').is_visible() and page.locator('#says .on').count() == 0
    assert 'night' not in page.locator('body').get_attribute('class') if page.locator('body').get_attribute('class') else True
    for p, hour, name in ((.3, 8, 'Fig first'), (.5, 21, 'Then smoke'), (.7, 33, 'Then wet stone'), (.985, 48, 'One glass left')):
        at(p, hour); assert page.locator('#says .on b').all_text_contents() == [name], (p, page.locator('#says .on b').all_text_contents())
        assert 'night' in page.locator('body').get_attribute('class') and picture('#jar') != day
    at(0, 0); page.wait_for_timeout(900); assert page.locator('#ask').is_visible() and picture('#jar') == day, 'the day does not come back'
    # evenings: the answer is a date
    show(1); assert text('#answer') == '16 evenings. Light it on 26 December and it goes out on 17 February.', text('#answer')
    page.locator('#nights button', has_text='7').click(); page.locator('#hours button', has_text='4').click()
    assert text('#answer') == 'Twelve evenings. Light it on 26 December and it goes out on 6 January.', text('#answer')
    page.locator('#hours button', has_text='1').click(); assert text('#answer').startswith('48 evenings.')
    assert page.locator('#nights [aria-pressed=true]').count() == 1 and page.locator('#hours [aria-pressed=true]').text_content() == '1'
    # the order: the refill sits next to the candle, the price follows
    show(2); one = picture('#still'); page.locator('#kinds input').nth(1).check(); assert text('#sum') == '$72' and picture('#still') != one
    page.locator('#kinds input').nth(2).check(); assert text('#sum') == '$26'
    page.locator('#kinds input').nth(0).check(); page.locator('#note').fill('Stay up'); page.locator('#form .buy').click()
    assert text('#done').startswith('Packed tomorrow, with a card that says') and 'Stay up' in text('#done')
