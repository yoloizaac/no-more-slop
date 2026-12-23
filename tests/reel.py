"""Check the Instagram reference, exact local frames and private handoff."""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
from make import ROOT, HOST, local_page

URL = 'make/?for=website&reel=DfGIrRLS1vb'


def check(browser, width, target):
    page, errors = local_page(browser, width)
    el = page.locator
    page.goto(HOST + 'make/?for=website')
    el('#open-reel').click()
    assert page.url == HOST + URL
    assert el('#reel-source').get_attribute('href') == 'https://www.instagram.com/reel/DfGIrRLS1vb/'
    assert el('#reel-source').get_attribute('rel') == 'noopener noreferrer'
    assert not el('#reel-film').get_attribute('src')
    page.goto(HOST + URL + '&q=private&extra=example')
    el('#reel-file').set_input_files([ROOT/'make/examples/pip-and-side-room.mp4',
                                     ROOT/'make/web/screens/web-pip-1.webp'])
    assert 'single video' in el('#reel-note').inner_text()
    el('#reel-file').set_input_files({'name':'bad.mp4','mimeType':'video/mp4','buffer':b'bad'})
    page.wait_for_function("document.querySelector('#reel-note').textContent.includes('could not')")
    el('#reel-file').set_input_files(ROOT/'make/examples/pip-and-side-room.mp4')
    page.wait_for_selector('#pin-frame:enabled')
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width')
    for time in [14, 2, 8, 8]:
        el('#reel-film').evaluate("""(v,time)=>new Promise(done=>{
            v.addEventListener('seeked',done,{once:true})
            v.currentTime=time
        })""", time)
        el('#pin-frame').click()
    assert el('#reel-frames li').count() == 3
    assert el('#reel-frames time').all_text_contents()==['00:02.00','00:08.00','00:14.00']
    el('#reel-frames input').first.fill('Private design notes')
    page.evaluate("""()=>{
        const find=document.getElementById('reel-find')
        find.click()
        find.click()
    }""")
    page.wait_for_function("document.getElementById('reel-progress').hidden")
    assert el('#reel-frames li').count()==3
    assert el('#reel-frames input').first.input_value()=='Private design notes'
    el('#reel-share').click()
    assert page.evaluate('window.clip') == 'https://yoloizaac.github.io/no-more-slop/' + URL
    el('#reel-frames [data-remove]').nth(1).click()
    with page.expect_download() as sheet:
        el('#reel-sheet').click()
    sheet.value.save_as(target/'reel.png')
    assert (target/'reel.png').read_bytes().startswith(b'\x89PNG')
    el('#reel-project').click()
    page.wait_for_selector('#timeline button')
    draft = page.evaluate('project.draft')
    assert len(draft['beats']) == 2 and draft['format'] == 'wide'
    assert not any('blob:' in str(b) or 'video/mp4' in str(b) for b in draft['beats'])
    assert draft['beats'][0]['title']=='Private design notes'
    assert '2.00' in draft['beats'][0]['cue'] and '14.00' in draft['beats'][1]['cue']
    assert len({b['photo'] for b in draft['beats']}) == 2
    page.reload()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats[0].photo') == draft['beats'][0]['photo']
    el('#export').click()
    with page.expect_download(timeout=45000) as d:
        el('#pptx').click()
    d.value.save_as(target/'test.pptx')
    with ZipFile(target/'test.pptx') as z:
        assert not z.testzip()
        assert len([s for s in z.namelist() if s.startswith('ppt/media/')])==2
        assert b'14.00' in z.read('ppt/notesSlides/notesSlide2.xml')
    page.goto(HOST + URL)
    el('#reel-file').set_input_files([ROOT/f'make/web/screens/web-pip-{n}-phone.webp' for n in [1,2,3]])
    page.wait_for_selector('#reel-project:enabled')
    assert el('#reel-frames li').count()==3
    el('#reel-project').click()
    el('#replace-dialog [data-dismiss]').click()
    assert page.evaluate('project.draft.beats[0].title') == 'Private design notes'
    el('#reel-project').click()
    el('#new').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.format')=='vertical'
    page.goto(HOST+'make/?for=video')
    el('#open-reel').click()
    el('#reel-study .back').click()
    page.wait_for_selector('#gallery .card')
    assert 'for=video' in page.url
    page.goto(HOST+'make/?for=website&reel=https%3A%2F%2Fexample.invalid')
    page.wait_for_selector('#gallery .card')
    assert el('#reel-study').is_hidden()
    assert not errors, errors
    page.context.close()
    print(width,'link, privacy, time ordering, project, PowerPoint, image import and Back passed',flush=True)


def check_offline(browser, target):
    with ZipFile(ROOT/'make/offline.zip') as archive:
        file = target/'Reference library.html'
        file.write_bytes(archive.read(file.name))
    p = browser.new_page(offline=True)
    errors = []
    p.on('request',lambda r: errors.append(r.url[:100]) if r.url.startswith('http') else None)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(file.as_uri()+'#'+URL.split('?')[1])
    p.locator('#reel-demo').click()
    p.locator('#reel-find:enabled').wait_for()
    p.locator('#reel-find').click()
    p.wait_for_function("document.getElementById('reel-progress').hidden",timeout=45000)
    assert p.locator('#reel-frames li').count()==5
    assert p.locator('#reel-frames input').first.input_value()=='Afterlight'
    p.locator('#reel-map').click()
    p.locator('#shot-template').select_option('pip')
    p.locator('#use-shots:enabled').click()
    p.wait_for_selector('#timeline button')
    assert p.evaluate('project.draft.ref')=='pip'
    assert all('Frame at' in cue for cue in p.evaluate('project.draft.beats.map(b=>b.cue)'))
    assert not errors, errors
    p.close()
    print('Offline sample, five finished posters and mapped timestamps passed')


if __name__=='__main__':
    with TemporaryDirectory() as tmp, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome',headless=True,args=['--mute-audio','--disable-gpu']) as browser:
            for width in [390,1440]:
                check(browser,width,Path(tmp))
            check_offline(browser,Path(tmp))
