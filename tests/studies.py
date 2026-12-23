"""Exercise the approved studies with no web server, including project round trips."""
import json
from pathlib import Path
from struct import unpack
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from make import HOST, ROOT, local_page

HOME = HOST + 'make/'
PUBLIC = 'https://yoloizaac.github.io/no-more-slop/make/'


def set_value(page, id_, value):
    page.locator('#field-' + id_).evaluate(
        '(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"))}', str(value))


def verify_controls(page):
    el = page.locator
    el('#field-pick1').wait_for()
    assert el('#field-designs button').count() == 4
    assert el('#field-volume').is_visible()
    el('#field-volume').click()
    assert el('#field-scrub').input_value() == '1000'
    for quarter, name in enumerate(('January', 'January', 'April', 'July', 'October')):
        el('#field-quarter').select_option(str(quarter))
        assert name in el('#field-weather').text_content()
    assert '407.4 mm' in el('#field-weather').text_content()
    el('#field-pick0').click()
    el('#field-close').click()
    assert el('#field-scrub').input_value() == '0'
    el('#field-open').click()
    set_value(page, 'wind', 81)
    el('#field-pick2').click()
    el('#field-year').select_option('2022')
    set_value(page, 'value', 3610)
    el('#field-reveal').click()
    answer = el('#field-message').text_content()
    assert all(k in answer for k in ('2022', '2024', '28,000', '3.412'))
    el('#field-pick3').click()
    el('#field-word').fill('amPl!y')
    set_value(page, 'tempo', 160)
    assert el('#field-word').input_value() == 'AMPLY'
    assert '6.0s' in el('#field-time').text_content()
    el('#field-copy').click()
    assert page.evaluate('window.clip') == PUBLIC + '?for=studies&study=type'
    el('#field-prompt').click()
    assert 'AMPLY' in page.evaluate('window.clip')
    assert 'AMPLY' not in page.url
    assert page.evaluate('document.documentElement.scrollWidth <= screen.width')
    el('#field-about summary').click()
    assert el('#field-sources a').count() == 3


def check(browser, width, output):
    page, errors = local_page(browser, width)
    el = page.locator
    page.goto(HOST)
    el('a[href="make/?for=studies"]').click()
    verify_controls(page)
    with page.expect_download() as downloaded:
        el('#field-save').click()
    image = output / 'frame.png'
    downloaded.value.save_as(image)
    assert unpack('>II', image.read_bytes()[16:24]) == (2400, 1350)
    el('#field-reel').click()
    el('#timeline button').first.wait_for()
    assert el('#timeline button').count() == 4
    beats = page.evaluate('project.draft.beats')
    assert [b['seconds'] for b in beats] == [7, 8, 8, 6]
    assert beats[0]['study']['wind'] == .81
    assert beats[1]['study']['set'] == 4
    assert beats[2]['study']['points'][1] == 3610
    assert beats[3]['study'] == {'word': 'AMPLY', 'bpm': 160}
    el('#timeline button').last.click()
    el('#field-edit').click()
    el('#field-word').fill('AVOID')
    page.keyboard.press('Escape')
    el('#field-dialog').wait_for(state='hidden')
    assert page.evaluate('project.draft.beats[3].study.word') == 'AMPLY'
    el('#field-edit').click()
    assert el('#field-word').input_value() == 'AMPLY'
    el('#field-word').fill('ECHO')
    set_value(page, 'tempo', 120)
    el('#field-apply').click()
    page.wait_for_function("project.draft.beats[3].study.word==='ECHO'")
    assert page.evaluate('project.draft.beats[3].seconds') == 8
    el('#undo').click()
    page.wait_for_function("project.draft.beats[3].study.word==='AMPLY'")
    el('#export').click()
    with page.expect_download() as download:
        el('#save').click()
    data = output / 'motion.json'
    download.value.save_as(data)
    assert json.loads(data.read_bytes())['beats'] == beats
    if width > 800:
        with page.expect_download(timeout=45000) as download:
            el('#pptx').click()
        deck = output / 'motion.pptx'
        download.value.save_as(deck)
        with ZipFile(deck) as z:
            assert z.testzip() is None
            assert len([f for f in z.namelist() if f.startswith('ppt/media/')]) == 4
    el('#files [data-dismiss]').click()
    el('#open-file').set_input_files(data)
    el('#new').click()
    el('#timeline button').first.wait_for()
    assert page.evaluate('project.draft.beats') == beats
    page.goto(HOME + '?for=studies&study=rain')
    el('#field-pair').click()
    el('#append').click()
    page.wait_for_function('project.draft.beats.length===6')
    assert [b['range'] for b in page.evaluate('project.draft.beats.slice(-2)')] == [[0, .52], [.52, 1]]
    assert not errors, errors
    page.context.close()
    print(width, 'settings, eight data checks, sharing, editor, undo, project import and paired slides passed', flush=True)


def from_library(browser):
    page, errors = local_page(browser, 1440)
    el = page.locator
    page.goto(HOME)
    el('#search').fill('Changi')
    assert el('.card').count() == 1
    el('.card a').click()
    el('#field-bookmark').click()
    assert el('#field-bookmark').get_attribute('aria-pressed') == 'true'
    el('#studies .back').click()
    el('#visuals').click()
    el('#search').fill('cassette')
    el('a[href*="study=tape"]').first.click()
    el('#field-bookmark').click()
    el('#studies .back').click()
    el('#saved').click()
    el('#search').fill('')
    assert el('.card').count() == 2
    el('#use-saved').click()
    el('#timeline button').first.wait_for()
    assert page.evaluate('project.draft.beats[0].art') == 'field-tape'
    assert page.evaluate("fieldGuide.options(3,{word:'<svg>',bpm:900})") == {'word':'WAVE','bpm':160}
    assert page.evaluate("fieldGuide.options(2,{asDrawn:true,points:[1,2,NaN,4,5]})") == {}
    assert not errors, errors
    page.context.close()
    print('Filtering, both bookmark types and sanitized settings passed', flush=True)


if __name__ == '__main__':
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio', '--disable-gpu']) as browser:
            for width in (1440, 390):
                check(browser, width, Path(td))
            from_library(browser)
            with ZipFile(ROOT/'make/offline.zip') as z:
                html = Path(z.extract('Reference library.html', td))
            page = browser.new_page(offline=True, reduced_motion='reduce')
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('request', lambda r: errors.append(r.url) if r.url.startswith('http') else None)
            page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.clip=s}})")
            page.goto(html.as_uri())
            page.locator('#open-studies').click()
            verify_controls(page)
            assert not page.locator('#field-watch').is_visible()
            assert not errors, errors
            print('Portable study controls and privacy passed', flush=True)
