def check(page, show):
    text = lambda s: page.locator(s).inner_text().strip()
    show(0)
    first = text('#lookName'); assert first == 'The long check coat', first
    page.locator('#pace button:visible').first.click()
    assert text('#lookName') == 'The green suit' and text('#lookPrice') == '$845 for five pieces', text('#lookPrice')
    page.locator('#stage').focus()
    for _ in range(14): page.keyboard.press('ArrowLeft')
    assert text('#lookName') != 'The green suit'
    page.locator('#pace button:visible').first.click()
    page.locator('#open').click()
    assert page.evaluate('document.body.dataset.screen') == '1'
    page.locator('#looks button').nth(1).click()
    assert text('#title').lower() == 'the green suit'
    page.locator('#list .name').nth(1).click()
    assert text('#sum').endswith('$535.'), text('#sum')
    before = page.locator('#doll').evaluate('c=>c.toDataURL().length')
    page.locator('#list .dots').nth(3).locator('button').nth(1).click()
    assert page.locator('#list .dots').nth(3).locator('button').nth(1).get_attribute('aria-pressed') == 'true'
    assert page.locator('#doll').evaluate('c=>c.toDataURL().length') != before
    for i in (0, 2, 3, 4): page.locator('#list .name').nth(i).click()
    assert text('#sum') == 'Nothing left. That is Nobody.', text('#sum')
    show(2)
    assert text('#ends') == 'The hem ends 14 cm below your knee.', text('#ends')
    page.locator('#cuts button').nth(0).click()
    assert text('#ends') == 'The hem ends 4 cm above your knee.', text('#ends')
    page.locator('#height').fill('200'); assert text('#cm') == '200 cm'
    page.locator('#height').fill('145'); page.locator('#cuts button').nth(2).click()
    assert 'floor' in text('#ends'), text('#ends')
