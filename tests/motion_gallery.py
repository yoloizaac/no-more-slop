"""Check public links, unbranded downloads and record audio without a server."""
import base64
import io
import math
import os
import wave

from playwright.sync_api import sync_playwright
from make import HOST, local_page

HOME = HOST + 'motion/'
PUBLIC = 'https://yoloizaac.github.io/no-more-slop/motion/'
CARDS = ['#still-points', '#fox-and-owl', '#ticket-office', '#selvedge', '#full-circle',
         'cloth/', 'plate/', 'poster/', 'record/', 'examples/quay-rooms.html',
         'examples/loom-house.html', 'all-five.mp4', '']


def download(page):
    with page.expect_download() as pending:
        page.locator('#save').click()
    return pending.value.path().read_bytes()


def check_gallery(browser, width):
    page, errors = local_page(browser, width)
    try:
        page.goto(HOME + '?utm_source=visitor#sites')
        page.wait_for_function("document.body.dataset.ready==='true'")
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        copies = page.locator('.copy-link')
        assert copies.count() == len(CARDS)
        for i, path in enumerate(CARDS):
            copies.nth(i).evaluate('button=>button.click()')
            assert page.evaluate('window.clip') == PUBLIC + path
        for slug in CARDS[:5]:
            page.goto(HOME + slug)
            page.wait_for_function(
                's=>Math.abs(document.querySelector(s).getBoundingClientRect().top)<50', arg=slug)
        assert not errors, errors
    finally:
        page.context.close()


def sample_audio():
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as audio:
        audio.setparams((1, 1, 8000, 0, 'NONE', 'NONE'))
        audio.writeframes(bytes(128 + round(55 * math.sin(i * .27)) for i in range(8000)))
    return buf.getvalue()


def check_site(browser, name):
    page, errors = local_page(browser, 390)
    try:
        page.goto(HOME + name + '/')
        assert page.locator('#example-links a').first.get_attribute('href') == '../'
        page.locator('#example-links a').last.click()
        page.wait_for_function("""key=>{
            const doc=document.querySelector('#frame')?.contentDocument
            return doc?.body?.dataset.ready==='true' && doc.documentElement.dataset.page===key
        }""", arg='print' if name == 'poster' else name)
        assert page.url == HOME + 'site/#' + name
        assert b'example-links' not in download(page)
        if name == 'record':
            page.locator('#song').evaluate("e=>e.closest('details').open=true")
            sound = page.locator('[data-key=sound]')
            assert sound.count() == 1
            track = sample_audio()
            page.locator('#song').set_input_files(
                {'name': 'local.wav', 'mimeType': 'audio/wav', 'buffer': track})
            page.locator('[data-clear=song]').wait_for()
            data = download(page)
            assert base64.b64encode(track) in data and b'local.wav' not in data
            sound.uncheck()
            assert base64.b64encode(track) not in download(page)
            page.locator('#reopen').set_input_files(
                {'name': 'record.html', 'mimeType': 'text/html', 'buffer': data})
            page.wait_for_function("document.querySelector('[data-key=sound]').checked")
            assert download(page) == data
        assert not errors, errors
    finally:
        page.context.close()


if __name__ == '__main__':
    options = {'channel': 'chrome'}
    if os.getenv('CHROMIUM_PATH'):
        options = {'executable_path': os.environ['CHROMIUM_PATH']}
    with sync_playwright() as pw:
        with pw.chromium.launch(**options, headless=True, args=['--mute-audio']) as browser:
            for size in (320, 390, 1440):
                check_gallery(browser, size)
            for site in ('cloth', 'plate', 'poster', 'record'):
                check_site(browser, site)
    print('Motion gallery, website editing and audio privacy passed')
