"""Regression checks for web references, project handoff and shareable pairs."""
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from make import HOST, ROOT, local_page

HOME = HOST + 'make/?for=website'


def download(page, path, count):
    page.locator('#export').click()
    with page.expect_download() as deck:
        page.locator('#pptx').click()
    deck.value.save_as(path)
    page.locator('#files [data-dismiss]').click()
    with ZipFile(path) as z:
        assert z.testzip() is None
        assert len([s for s in z.namelist() if s.startswith('ppt/media/')]) == count
        return ' '.join(ElementTree.fromstring(z.read('ppt/notesSlides/notesSlide1.xml')).itertext())


def check_import(page, folder):
    el = page.locator
    page.goto(HOME + '&ref=pip&device=phone')
    el('#map-site').click()
    assert el('#shot-template').input_value() == 'pip'
    paths = [ROOT / f'make/web/screens/web-{name}-1-phone.webp' for name in ['forma','tide','wave','silt']]
    el('#shots-input').set_input_files(paths)
    page.wait_for_selector('#use-shots:enabled')
    assert el('#shot-map input').count() == 4
    assert el('#shot-map input').first.input_value() == 'Flavour selector'
    el('#chosen-shots button').nth(1).click()
    swapped = el('#shot-map .map-row').nth(1).locator('img').last.get_attribute('src')
    el('#shot-map [data-move="1"]').first.click()
    el('#shot-map input').first.fill('Pick your colour')
    el('#use-shots').click()
    page.wait_for_selector('#timeline button')
    draft = page.evaluate('project.draft')
    assert draft['ref'] == 'pip' and draft['format'] == 'vertical'
    assert draft['theme'] == 'web-pip' and el('#theme').input_value() == 'web-pip'
    assert el('#theme optgroup option').count() == 20
    assert draft['beats'][0]['photo'] == swapped
    assert page.evaluate("stage.slide(project.draft.beats[0], project.draft).paper") == '#ffbfd1'
    assert page.evaluate("files.prompt(project.draft).includes('#ffbfd1')")
    el('#theme').select_option('night')
    assert page.evaluate("stage.slide(project.draft.beats[0], project.draft).paper") == '#0e1524'
    el('#theme').select_option('web-pip')
    assert [s['title'] for s in draft['beats']] == ['Pick your colour', 'Mix a pack', 'Ingredients']
    assert all(s['cue'] and s['photo'].startswith('data:image/jpeg') for s in draft['beats'])
    assert 'oversized word' in download(page, folder/'mapped.pptx', 3)
    page.reload()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats[0].photo') == draft['beats'][0]['photo']
    page.goto(HOME + '&ref=forma')
    el('#map-site').click()
    el('#draft-pictures').click()
    page.wait_for_selector('#use-shots:enabled')
    assert el('#shot-map input').first.input_value() == 'Selected work'
    el('#use-shots').click()
    el('#replace-dialog [data-dismiss]').click()
    assert page.evaluate('project.draft.ref') == 'pip'
    el('#web-project').click()
    el('#restyle').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats[0].title') == 'Pick your colour'
    assert page.evaluate('project.draft.beats[0].photo') == draft['beats'][0]['photo']
    assert el('#theme').input_value() == 'web-forma'


def check_saved(page):
    el = page.locator
    page.goto(HOST+'make/?for=slides')
    el('.card .bookmark').first.click()
    el('[data-mode=website]').click()
    for key in ('pip','groove'):
        el(f'.site-card a[href*="ref={key}"]').click()
        el('#pin-site').click()
        el('#website .back').click()
        page.wait_for_selector('.site-card')
    el('#saved').click()
    assert 'for=website' in page.url and el('.card').count() == 2
    el('#share-saved').click()
    url = page.evaluate('window.clip')
    assert 'for=website' in url and 'plans=pip%2Cgroove' in url
    el('#all-saved').click()
    assert el('.card').count() == 3
    page.goto(HOST+'make/?'+url.split('?')[1])
    assert el('.site-card').count() == 2
    el('#pick-saved').click()
    assert el('#saved-options input').count() == 6
    el('#saved-options input').nth(2).uncheck()
    el('#add-saved').click()
    page.wait_for_selector('#timeline button')
    assert len(page.evaluate('project.draft.beats')) == 5
    el('#edit .back').click()
    el('#compare-saved').click()
    page.wait_for_selector('#comparison')
    assert 'compare=pip%2Cgroove' in page.url


def check_pair(page, folder, mobile):
    el = page.locator
    page.goto(HOME+'&ref=pip&screen=2&device=phone')
    el('#compare-site').click()
    el('#pair-options [data-site=groove]').click()
    page.wait_for_selector('#comparison')
    assert el('#pair-step [aria-pressed=true]').inner_text() == '02'
    assert el('#pair-panels figure:visible').count() == (1 if mobile else 2)
    if mobile:
        # A horizontal swipe changes the site, preserving the matched screen.
        image = el('#pair-panels figure:visible img')
        image.scroll_into_view_if_needed()
        box = image.bounding_box()
        x, y = box['x']+box['width']/2, box['y']+box['height']/2
        page.mouse.move(x+60, y)
        page.mouse.down()
        page.mouse.move(x-60, y, steps=5)
        page.mouse.up()
        page.wait_for_function("location.search.includes('side=b')")
    el('#copy-pair').click()
    url = page.evaluate('window.clip')
    assert 'compare=pip%2Cgroove' in url and 'device=phone' in url and 'screen=2' in url
    page.goto(HOST+'make/?'+url.split('?')[1])
    assert el('#pair-panels img').last.get_attribute('src').endswith('web-groove-2-phone.webp')
    if mobile:
        assert el('#pair-panels figure').last.is_visible()
    el('#pair-project').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats.map(b=>[b.layout,b.art,b.second])') == [
        ['compare','web-pip-2-phone','web-groove-2-phone']]
    notes = download(page, folder/'pair.pptx', 2)
    assert 'Pip Soda' in notes and 'Side Room Radio' in notes
    for fmt in ('vertical', 'wide'):
        el('#format').select_option(fmt)
        labels = page.evaluate("stage.slide(project.draft.beats[0],project.draft).text.map(t=>t.text)")
        assert labels[:2] == ['Pip Soda', 'Side Room Radio']
        assert 'Mix a pack' in labels[2] and 'Tracklist' in labels[3]
    page.goto(HOME+'&compare=forma,offset')
    el('#pair-all').click()
    el('#new').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats.length') == 3
    assert page.evaluate("project.draft.beats.every(b=>b.layout==='compare'&&b.second)")
    page.goto(HOME+'&compare=pip,invalid')
    page.wait_for_selector('#gallery .card')
    assert el('#comparison').is_hidden()


if __name__ == '__main__':
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio','--disable-gpu']) as browser:
            for width in [390, 1440]:
                for check in (check_import, check_saved, check_pair):
                    page, errors = local_page(browser, width)
                    if check == check_saved:
                        check(page)
                    elif check == check_pair:
                        check(page, Path(td), width == 390)
                    else:
                        check(page, Path(td))
                    assert not errors, errors
                    print(width, check.__name__, 'passed', flush=True)
                    page.context.close()
