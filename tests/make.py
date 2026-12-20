"""Exercise the reference picker, bookmarks and local downloads without a server."""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree
from zipfile import ZipFile

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HOST = 'https://library.invalid/'


def check(browser, width, output):
    errors = []
    mobile = width < 500
    context = browser.new_context(viewport={'width':width, 'height':860}, has_touch=mobile,
                                  is_mobile=mobile, reduced_motion='reduce')
    page = context.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))

    def route(request):
        url = request.request.url
        path = (ROOT / unquote(urlsplit(url).path).lstrip('/')).resolve()
        if path.is_dir():
            path = path / 'index.html'
        if not url.startswith(HOST) or not path.is_relative_to(ROOT) or not path.is_file():
            errors.append(url[:150])
            return request.abort()
        request.fulfill(path=path)

    context.route('**/*', route)
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.clip=s}})")
    page.set_default_timeout(15000)
    page.goto(HOST)
    for i in (1, 5, 78):
        page.locator('.save-design input').nth(i).check()
    page.locator('[data-group=Saved]').click()
    page.locator('#build-from-saved').click()
    page.wait_for_selector('#gallery .card')
    assert page.locator('#gallery .card').count() == 3
    page.locator('#use-saved').click()
    page.wait_for_selector('#timeline button')
    assert page.locator('#timeline button').count() == 3
    page.goto(HOST+'make/')
    assert page.locator('.card').count() >= 14
    for category in ('slides','launch','hackathon','explainer','video'):
        page.locator(f'[data-mode={category}]').click()
        assert page.locator('.card').count() >= 2, category
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.locator('[data-mode=hackathon]').click()
    page.locator('#search').fill('booking')
    assert page.locator('.card').count() == 1
    page.locator('.card a').click()
    page.locator('#prompt').click()
    assert '25 seconds' in page.evaluate('window.clip')
    page.locator('#start').click()
    page.locator('#new').click()
    page.wait_for_function("project.draft.ref==='fix'")
    page.locator('#title').fill('A Friday rehearsal')
    page.locator('#voice').fill('Does Room 02 have a booking?')
    page.locator('#seconds').fill('4.5')
    page.locator('#timeline button').nth(1).click()
    page.locator('#right').click()
    page.wait_for_function("project.draft.beats[2].role==='Reproduce'")
    page.locator('#undo').click()
    page.wait_for_function("project.draft.beats[1].role==='Reproduce'")
    page.locator('#export').click()
    for button,ext in [('pptx','pptx'),('script','srt'),('save','json'),('plan','html')]:
        with page.expect_download() as download:
            page.locator('#'+button).click()
        download.value.save_as(output / ('project.'+ext))
    assert 'Does Room 02' in (output / 'project.srt').read_text('utf8')
    assert 'Does Room 02' in (output / 'project.html').read_text('utf8')
    data = json.loads((output / 'project.json').read_bytes())
    assert data['beats'][0]['seconds'] == 4.5
    with ZipFile(output / 'project.pptx') as deck:
        assert deck.testzip() is None
        for path in deck.namelist():
            if path.endswith(('.xml','.rels')):
                ElementTree.fromstring(deck.read(path))
        assert b'A Friday rehearsal' in deck.read('ppt/slides/slide1.xml')
        assert b'Does Room 02' in deck.read('ppt/notesSlides/notesSlide1.xml')
    page.locator('#files [data-dismiss]').click()
    page.goto(HOST+'make/?ref=field')
    page.locator('#start').click()
    page.locator('#restyle').click()
    page.wait_for_function("project.draft.ref==='field'")
    page.reload()
    page.wait_for_selector('#timeline button')
    assert page.locator('#title').input_value() == 'A Friday rehearsal'
    page.locator('#open-file').set_input_files(output / 'project.json')
    page.locator('#new').click()
    page.wait_for_function("project.draft.ref==='fix'")
    assert not errors, errors
    print(width, 'filters, shortlist, order, reuse, downloads and import passed', flush=True)
    context.close()


if __name__ == '__main__':
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio','--disable-gpu']) as browser:
            for w in (1440, 390):
                check(browser, w, Path(td))
