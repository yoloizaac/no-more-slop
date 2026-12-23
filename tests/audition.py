"""Exercise the six art directions and their handoff to the existing editor.

Run with python tests/audition.py. This uses the same serverless Chrome fixture
as tests/make.py and sends no user input or file to the network.
"""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

HOME = HOST + 'make/'
LAB = HOME + '?for=audition'
SCREENS = ROOT / 'make/web/screens'


def save(page, control, path, timeout=60000):
    with page.expect_download(timeout=timeout) as download:
        page.locator(control).click()
    download.value.save_as(path)
    assert path.stat().st_size > 100
    return path


def change_tool(page, kind):
    page.locator('#aud-tools [data-tool=' + kind + ']').click()
    page.locator('#aud-' + kind).wait_for()
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width')


def start(page, path):
    page.goto(path)
    page.wait_for_selector('#aud-tools [aria-pressed=true]')


def check_styles(page, out, mobile):
    page.goto(HOME)
    page.locator('#open-audition').click()
    buttons = page.locator('#style-picker button')
    buttons.first.wait_for()
    assert buttons.count() == 6
    ids = ['receipt', 'shutters', 'count', 'map', 'cut', 'scan']
    # No automatic motion under the reduced-motion preference.
    for i, key in enumerate(ids):
        buttons.nth(i).click()
        assert 'style=' + key in page.url
        assert buttons.nth(i).get_attribute('aria-pressed') == 'true'
        initial = page.locator('#aud-time').input_value()
        page.locator('#aud-play').click()
        assert page.locator('#aud-time').input_value() != initial
        page.locator('#aud-copy').click()
        assert 'Last Bowl' in page.evaluate('window.clip')
    page.locator('#aud-save').click()
    page.locator('#audition .back').click()
    page.locator('#saved').click()
    page.locator('#gallery a[href*="style=scan"]').click()
    page.locator('#aud-mask').click()
    assert page.locator('#aud-mask').get_attribute('aria-pressed') == 'true'
    if not mobile:
        pdf = save(page, '#aud-pdf', out / 'motion.pdf').read_bytes()
        assert pdf.startswith(b'%PDF') and b'/Count 2' in pdf and b'/DeviceGray' in pdf
        frame = save(page, '#aud-png', out / 'frame.png').read_bytes()
        assert [int.from_bytes(frame[n:n+4], 'big') for n in (16, 20)] == [2400, 1350]
    page.locator('#brief-edit').click()
    page.locator('#brief-example').click()
    page.locator('[name=name]').fill('My private brief')
    page.locator('[name=before]').fill('0')
    page.locator('[name=after]').fill('100')
    page.locator('[name=symbol]').select_option('people')
    page.locator('#brief-submit').click()
    buttons.nth(2).click()
    page.locator('#aud-play').click()
    assert page.locator('#aud-status').inner_text() == '100 / 100'
    page.locator('#aud-share').click()
    assert page.evaluate('window.clip').endswith('/make/?for=audition&style=count')
    page.locator('#aud-copy').click()
    assert 'My private brief' in page.evaluate('window.clip')
    assert 'private' not in page.url
    change_tool(page, 'arena')
    page.locator('#arena-choices button').last.click()
    page.locator('#arena-undo').click()
    assert '1 of 5' in page.locator('#arena-info').inner_text()
    for _ in range(5):
        page.locator('#arena-choices button').first.click()
    winner = page.locator('#arena-question').inner_text().split(' · ')[-1]
    page.locator('#arena-use').click()
    assert page.locator('#aud-title').inner_text() == winner
    page.locator('#aud-all').click()
    page.wait_for_selector('#timeline button')
    assert page.locator('#timeline button').count() == 6
    page.locator('#title').fill('Preserve this edit')
    page.locator('#edit-brief').click()
    page.locator('[name=after]').fill('7')
    page.locator('#brief-submit').click()
    page.wait_for_function('project.draft.beats.every(b=>b.brief.after===7)')
    assert page.locator('#title').input_value() == 'Preserve this edit'
    page.locator('#undo').click()
    page.wait_for_function('project.draft.beats.every(b=>b.brief.after===100)')
    page.locator('#export').click()
    draft = save(page, '#save', out / 'draft.json')
    beats = json.loads(draft.read_bytes())['beats']
    assert [b['art'] for b in beats] == ['aud-' + x for x in ids]
    assert all(b['brief']['name'] == 'My private brief' for b in beats)
    assert all(b['cue'] != b['body'] for b in beats)
    prompt = page.evaluate('files.prompt(project.draft)')
    assert 'My private brief' in prompt and 'Last Bowl' not in prompt
    assert 'Moon → mark → pin' in prompt and '0 to 100 tickets' in prompt
    if not mobile:
        with ZipFile(save(page, '#pptx', out / 'audition.pptx')) as deck:
            assert deck.testzip() is None
            assert b'Preserve this edit' in deck.read('ppt/slides/slide1.xml')
            assert len([x for x in deck.namelist() if x.startswith('ppt/media/')]) == 6
    page.locator('#files [data-dismiss]').click()
    page.locator('#open-file').set_input_files(draft)
    page.locator('#new').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats') == beats


def check_pitch(page):
    start(page, LAB + '&tool=judge')
    ask = 'Visit our booth today.'
    lines = ['What if we could?' + ' More words for the introduction.' * 40, 'We wait for hours.',
             'Meet Relay.', 'Open, scan, send.', 'Four tests passed.', 'Our team is here. ' * 16 + ask]
    page.locator('#judge-pitch').fill('\n'.join(lines))
    for seconds in (180, 60, 30):
        page.locator('[data-length="' + str(seconds) + '"]').click()
        page.locator('#judge-trim').click()
        assert page.locator('#judge-lines .over').count() == 0
        assert page.locator('#judge-lines textarea').last.input_value().endswith(ask)
        assert page.locator('#judge-pitch').input_value() == '\n'.join(lines)
        page.locator('#judge-copy').click()
        assert page.evaluate('window.clip').endswith(ask)
        page.locator('#judge-use').click()
        if seconds != 180:
            page.locator('#new').click()
        page.wait_for_selector('#timeline button')
        assert page.evaluate('stage.duration(project.draft.beats)') == seconds
        assert page.evaluate('project.draft.beats.every(b=>b.layout==="type" && !b.brief)')
        assert page.evaluate('project.draft.beats.at(-1).voice').endswith(ask)
        if seconds != 30:
            page.go_back()
            page.wait_for_selector('#judge-trim')
            assert page.locator('#judge-pitch').input_value() == '\n'.join(lines)


def check_director(page):
    start(page, LAB + '&tool=director')
    markers = page.locator('#director-frames button')
    markers.first.wait_for()
    shots = [SCREENS / f'web-pip-{n}-phone.webp' for n in (1, 2, 3)]
    page.locator('#director-files').set_input_files(shots[:2])
    assert 'exactly three' in page.locator('#director-info').inner_text()
    page.locator('#director-files').set_input_files(shots)
    page.wait_for_selector('#director-canvas.portrait')
    assert markers.count() == 3
    markers.first.press('ArrowRight')
    assert '53%' in markers.first.get_attribute('aria-label')
    for transition in ('iris', 'match', 'wipe'):
        page.locator('#director-transition').select_option(transition)
        page.locator('#director-length').select_option('6')
        page.locator('#director-time').evaluate(
            "s=>{s.value=365;s.dispatchEvent(new Event('input'))}")
        assert '00:06' in page.locator('#director-status').inner_text()
    page.locator('#aud-share').click()
    assert page.evaluate('window.clip').endswith('?for=audition&tool=director')
    page.locator('#director-use').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.format') == 'vertical'
    assert page.evaluate('stage.duration(project.draft.beats)') == 6
    assert page.evaluate('project.draft.beats[0].director') == {'x': .525, 'y': .5, 'cut': 'wipe'}
    assert page.evaluate('project.draft.beats.every(b=>b.photo.startsWith("data:image/jpeg;"))')


def check_dna(page):
    start(page, LAB + '&tool=dna')
    page.locator('#dna-file').set_input_files(SCREENS / 'web-pip-1.webp')
    page.wait_for_function("document.querySelector('#dna-info').textContent.startsWith('Measured')")
    colours = page.locator('#dna-swatches button')
    assert 2 <= colours.count() <= 6
    colours.last.click()
    colour = colours.last.inner_text().lower()
    page.locator('#dna-copy').click()
    assert colour in page.evaluate('window.clip').lower()
    page.locator('#dna-apply').click()
    page.locator('#brief-edit').click()
    assert page.locator('[name=colour]').input_value() == colour
    page.locator('#brief-form [data-dismiss]').first.click()
    change_tool(page, 'dna')
    page.locator('#dna-reset').click()
    assert 'Sample frame' in page.locator('#dna-info').inner_text()
    page.locator('#dna-file').set_input_files(ROOT / 'make/audition/last-bowl.mp4')
    page.wait_for_selector('#dna-strip button', timeout=60000)
    cards = page.locator('#dna-strip button')
    assert cards.count() == 12
    for i in (9, 2, 5):
        cards.nth(i).click()
        page.locator('#dna-pick').click()
    assert page.locator('#dna-strip .picked').count() == 3
    page.locator('#dna-direct').click()
    page.wait_for_selector('#director-frames input')
    assert page.locator('#director-frames input').evaluate_all('els=>els.map(e=>e.value)') == [
        'Frame at 5.00 s', 'Frame at 11.00 s', 'Frame at 19.00 s']
    page.locator('#director-use').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats.every(b=>b.photo.startsWith("data:image/jpeg;"))')
    assert page.evaluate('!JSON.stringify(project.draft).includes("video/mp4")')



def check_screening(page):
    # Chrome seeks through this MP4 by byte range. Serve the same partial
    # response as the static host, including when the first URL has a hash.
    path = ROOT / 'make/audition/last-bowl.mp4'
    size = path.stat().st_size

    def stream(route):
        start, _, end = route.request.headers.get('range', 'bytes=0-')[6:].partition('-')
        first = int(start or 0)
        last = min(size - 1, int(end or size - 1), first + 1024 * 1024 - 1)
        with path.open('rb') as video:
            video.seek(first)
            part = video.read(last - first + 1)
        route.fulfill(status=206, body=part, content_type='video/mp4', headers={
            'Content-Range': f'bytes {first}-{last}/{size}', 'Accept-Ranges': 'bytes',
            'Content-Length': str(len(part))})

    page.route(HOME + 'audition/last-bowl.mp4', stream)
    page.goto(HOME + 'audition/#map')
    page.wait_for_function("!film.seeking && film.readyState>=2 && Math.abs(film.currentTime-11)<.06")
    assert page.locator('[data-shot=map]').get_attribute('aria-pressed') == 'true'
    for key, second in [('receipt', 0), ('shutters', 3), ('count', 8), ('map', 11), ('cut', 15), ('scan', 21)]:
        page.locator('[data-shot=' + key + ']').click()
        page.wait_for_function("t=>!film.paused && !film.seeking && film.currentTime>=t && film.currentTime<t+2",
                               arg=second)
        page.locator('#toggle').click()
        page.locator('#share').click()
        assert page.evaluate('window.clip') == 'https://yoloizaac.github.io/no-more-slop/make/audition/#' + key
        assert page.locator('#remix').get_attribute('href').endswith('?for=audition&style=' + key)
    page.locator('#repeat').check()
    page.evaluate("()=>{film.currentTime=23.6;return film.play()}")
    page.wait_for_function('film.currentTime>=21 && film.currentTime<21.55')
    page.locator('#toggle').click()
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width')
    assert not page.locator('#fallback').is_visible()


if __name__ == '__main__':
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio', '--disable-gpu']) as browser:
            for width in (1440, 390):
                for check in (check_styles, check_pitch, check_director, check_dna, check_screening):
                    page, errors = local_page(browser, width)
                    if check == check_styles:
                        check(page, Path(td), width < 500)
                    else:
                        check(page)
                    assert not errors, errors
                    page.context.close()
                    print(width, check.__name__, 'passed', flush=True)
