"""Open the downloadable file offline and exercise the recording-to-board workflow."""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from json import loads
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def verify(browser, target):
    with ZipFile(ROOT / 'make/offline.zip') as bundle:
        assert bundle.testzip() is None
        html = target / 'Reference library.html'
        html.write_bytes(bundle.read(html.name))
    page = browser.new_page(offline=True, accept_downloads=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda request: errors.append(request.url[:120])
            if request.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>window.clip=v}})")
    page.goto(html.as_uri())
    assert page.locator('.card').count() == 50
    # The offline search reads a whole brief, as the website does.
    for brief, ref in (('restaurant website','seat'), ('pitch deck for investors','pitch'), ('budgeting app','stub')):
        page.locator('#search').fill(brief)
        assert f'ref={ref}' in page.locator('#gallery .card a').first.get_attribute('href'), brief
    page.locator('#search').fill('')
    assert page.locator('#glass-link a').get_attribute('href') == 'https://yoloizaac.github.io/no-more-slop/make/glass/'
    page.locator('#open-audition').click()
    page.wait_for_selector('#style-picker button')
    assert page.locator('#style-picker button').count() == 6
    assert not page.locator('#aud-sample').count()
    assert not page.locator('#aud-watch').is_visible()
    page.locator('#aud-tools [data-tool=director]').click()
    page.wait_for_selector('#director-frames input')
    assert page.locator('#director-frames input').count() == 3
    page.locator('#audition .back').click()
    page.wait_for_selector('#gallery .card')
    page.locator('#visuals').click()
    assert page.evaluate("""async()=>{
        const imgs = Array.from(document.querySelectorAll('.card img'))
        for(const img of imgs)img.loading='eager'
        await Promise.all(imgs.map(img=>img.decode()))
        return imgs.length
    }""") == 347
    page.locator('#sequences').click()
    page.locator('[data-mode=website]').click()
    assert page.locator('.site-card').count() == 27
    # Every website can be downloaded without a connection, so its fonts and pictures have to be in the file.
    assert page.evaluate('Promise.all(siteKit.sites.map(s=>siteKit.build(s).then(h=>h.includes("@font-face"))))') == [True] * 27
    assert not page.locator('#web-pack').count()
    page.locator('.site-card a[href*="ref=forma"]').click()
    page.locator('#web-next').click()
    page.locator('#interact').click()
    frame = page.frame_locator('#fit iframe')
    frame.locator('body[data-screen="1"]').wait_for()
    assert frame.locator('#works img').first.evaluate('async i=>{await i.decode();return i.naturalWidth>500}')
    with page.expect_download() as starter:
        page.locator('#web-download').click()
    starter.value.save_as(target / 'example.html')
    assert 'data:image/webp;base64,' in (target / 'example.html').read_text('utf8')
    page.locator('#compare-site').click()
    page.locator('#pair-options [data-site=pip]').click()
    page.wait_for_selector('#comparison')
    assert '#for=website&compare=forma%2Cpip&screen=2' in page.url
    assert page.locator('#pair-panels img').evaluate_all("""async imgs=>{
        await Promise.all(imgs.map(img=>img.decode()))
        return imgs.length===2 && imgs.every(img=>img.src.startsWith('data:image/'))
    }""")
    page.locator('#copy-pair').click()
    assert page.evaluate('window.clip').startswith('https://yoloizaac.github.io/no-more-slop/make/?for=website&compare=forma%2Cpip')
    page.locator('#comparison .back').click()
    page.wait_for_selector('#website')
    page.locator('#website .back').click()
    page.locator('[data-mode=all]').click()
    page.locator('a[href*="ref=aphelion"]').click()
    page.locator('#compare-frame').click()
    page.locator('#beats button').nth(8).click()
    page.locator('#division').fill('62')
    page.locator('#deep-link').click()
    assert page.evaluate('window.clip').endswith('?ref=aphelion&shot=9')
    page.locator('#return-film').click()
    page.locator('#brief-box summary').click()
    page.locator('#brief').fill('Make a workshop demo for a local team.')
    page.locator('#runtime').select_option('45')
    page.locator('#copy-brief').click()
    assert 'workshop demo' in page.evaluate('window.clip') and ' to 45 s' in page.evaluate('window.clip')
    page.locator('#deep-link').click()
    assert 'workshop demo' not in page.evaluate('window.clip')
    with page.expect_download() as sheet:
        page.locator('#sheet').click()
    sheet.value.save_as(target / 'sheet.png')
    assert (target / 'sheet.png').read_bytes().startswith(b'\x89PNG')
    # Some mobile playback policies provide metadata without the loadeddata event.
    page.evaluate("""()=>{
        const add = HTMLMediaElement.prototype.addEventListener
        HTMLMediaElement.prototype.addEventListener = function(type,...args){
            if(type!=='loadeddata')return add.call(this,type,...args)
        }
    }""")
    page.locator('#capture').click()
    page.locator('#capture-file').set_input_files(ROOT/'films/soundings/clean.mp4')
    page.locator('#capture-start').click()
    page.wait_for_selector('#timeline button', timeout=60000)
    assert page.locator('#timeline button').count() == 11
    page.locator('#export').click()
    with page.expect_download() as project:
        page.locator('#save').click()
    project.value.save_as(target / 'demo.json')
    data = loads((target / 'demo.json').read_bytes())
    assert len({b['photo'] for b in data['beats']}) == 11
    for shot in data['beats']:
        assert shot['sketch'].startswith('data:image/jpeg;base64,')
        assert shot['photo'] != shot['sketch'] and shot['cue'].startswith('Frame at ')
    with page.expect_download() as deck:
        page.locator('#pptx').click()
    deck.value.save_as(target / 'recording.pptx')
    with ZipFile(target / 'recording.pptx') as package:
        assert package.testzip() is None
        assert len([name for name in package.namelist() if name.startswith('ppt/media/')]) == 22
    assert not errors, errors
    print('Portable gallery, 347 images, live website, HTML, brief, PNG, 11 local frames, outlines, JSON and PPTX passed.')
    page.close()


if __name__ == '__main__':
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio','--disable-gpu']) as browser:
            verify(browser, Path(td))
