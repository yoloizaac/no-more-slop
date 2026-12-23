def check(page, show):
    text = lambda s: page.locator(s).text_content().strip()
    fold = lambda: float(page.locator('#fold').input_value())
    hour = lambda: float(page.locator('#hour').input_value())
    slide = lambda s, v: page.locator(s).evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}", v)
    drawn = lambda: page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    def picture(area):
        drawn(); box = page.locator(area).bounding_box()
        return page.screenshot(clip={'x': box['x'], 'y': box['y'], 'width': box['width'], 'height': min(box['height'], 420)}, timeout=60000)
    def drag(area, dx, dy):
        box = page.locator(area).bounding_box(); x = box['x'] + box['width'] / 2; y = box['y'] + min(box['height'], 420) / 2
        page.mouse.move(x, y); page.mouse.down(); page.mouse.move(x + dx / 2, y + dy / 2); page.mouse.move(x + dx, y + dy); page.mouse.up(); drawn()
    # the day: buttons, sliders, keys and drags all move the same sun and the same lid
    show(0); assert text('#clock') == '8.05 pm' and fold() == 100 and text('#line').startswith('The sun goes down'), text('#clock')
    dusk = picture('#stage')
    for name, clock, line in [('Boats', '2.25 pm', 'The boats come in.'), ('Vows', '3.55 pm', 'Vows under the arch.'), ('Cake', '5.10 pm', 'Cake.'), ('Dinner', '6.55 pm', 'Dinner at one long table.'), ('Dancing', '9.55 pm', 'Dancing on the grass.'), ('Last boat', '11.45 pm', 'The last boat leaves at midnight.')]:
        page.locator('#ticks button', has_text=name).click()
        assert text('#clock') == clock and text('#line').startswith(line) and text('#ticks [aria-pressed=true]') == name, (name, text('#clock'), text('#line'))
    night = picture('#stage'); assert night != dusk, 'night looks like dusk'
    slide('#hour', 24); assert text('#clock') == 'Midnight'
    slide('#hour', 16); assert text('#clock') == '4.00 pm' and 'Vows' in text('#line')
    slide('#fold', 40); assert picture('#stage') != night and text('#lid') == 'Close the card'
    page.locator('#lid').click(); assert fold() == 5 and text('#clock') == '12 June' and text('#lid') == 'Open the card'
    assert text('#line') == 'You are invited. Lift the cover and look inside.'
    stage = page.locator('#stage'); stage.press('Enter'); assert fold() == 100 and text('#clock') == '4.00 pm'
    page.locator('#lid').click(); assert fold() == 5; slide('#hour', 16); assert fold() == 100 and text('#clock') == '4.00 pm', 'moving the sun does not open the card'
    stage.press('ArrowRight'); assert hour() == 16.25; stage.press('ArrowLeft'); stage.press('ArrowLeft'); assert hour() == 15.75
    stage.press('ArrowDown'); assert fold() == 92; stage.press('ArrowUp'); assert fold() == 100
    drag('#stage', 90, 0); assert hour() > 16, hour()
    drag('#stage', 0, 200); assert fold() == 5, fold()
    drag('#stage', 0, -160); assert fold() == 100, fold()
    # the map: three ways, and a sheet that folds
    show(1); assert text('#ways [aria-pressed=true]') == 'Train' and page.locator('#legs li').count() == 4
    train = picture('#chart')
    page.locator('#ways button').nth(1).click(); assert page.locator('#legs li').count() == 3 and 'The slow boat' in text('#legs')
    assert picture('#chart') != train, 'the route did not change'
    page.locator('#ways button').nth(2).click(); assert 'fish market' in text('#legs')
    page.locator('#unfold').click(); assert text('#unfold') == 'Unfold the map'
    page.locator('#chart').press('ArrowRight'); assert text('#unfold') == 'Fold the map'
    drag('#chart', -150, 0) if page.viewport_size['width'] < 800 else drag('#chart', -420, 0); assert text('#unfold') == 'Unfold the map'
    page.locator('#ways button').nth(0).click(); assert text('#unfold') == 'Fold the map'
    # the reply: messages under the fields, then a card on the table
    show(2); page.locator('.send').click()
    assert text('#who-help') == 'Write your name so we can seat you.' and text('#plate-help') == 'Pick a plate.' and text('#other-help') == ''
    assert page.evaluate("document.activeElement.id") == 'who'
    blank = picture('.reply .window'); page.locator('#who').fill('Ona'); assert text('#who-help') == '' and picture('.reply .window') != blank, 'the name is not on the card'
    page.locator('#plates button').nth(1).click(); assert text('#plate-help') == ''
    page.locator('#party button').nth(1).click(); page.locator('.send').click(); assert text('#other-help') == 'Tell us who is coming with you.'
    page.locator('#other').fill('Theo'); page.locator('#song').fill('September'); page.locator('.send').click()
    assert text('#thanks') == 'Thank you, Ona and Theo. Fig and aubergine tart for two, and we will play September.', text('#thanks')
    assert text('#ask') == 'Your card is on the table.' and page.locator('#fields').is_hidden()
    page.locator('#seat').click(); page.wait_for_function("document.body.dataset.screen==='0'"); assert text('#clock') == '7.25 pm' and 'long table' in text('#line')
    near = picture('#stage'); slide('#fold', 100); assert picture('#stage') != near, 'the view did not go back to the whole card'
    show(2); page.locator('#change').click(); assert page.locator('#who').input_value() == 'Ona' and page.locator('.send').is_visible()
