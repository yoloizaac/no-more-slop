"""Exercise the reference picker, bookmarks and local downloads without a server."""
import json
import mimetypes
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree
from zipfile import ZipFile

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HOST = 'https://library.invalid/'
# A downloaded page keeps the type of each file inside it. Windows does not know these two.
mimetypes.add_type('image/webp', '.webp')
mimetypes.add_type('font/woff2', '.woff2')

def checks(prompt):
    """How many design terms and how many signs of AI-made work a prompt asks to check at its end."""
    terms, signs = prompt.split('Before you finish, check these details')[1].split('Before you finish, take out')
    return [part.count('\n- ') for part in (terms, signs)]


def check_gallery(page):
    cards = page.locator('#gallery .card')
    assert cards.count() == 50
    labels = cards.locator('.purpose').all_text_contents()
    assert len(labels) == 50
    assert set(labels) == {'PowerPoint', 'Hackathon demo', 'Explainer', 'Product launch', 'Short video', 'Website design'}
    link = page.locator('.card a[href*="ref=night"]').first
    link.scroll_into_view_if_needed()
    y = page.evaluate('scrollY')
    link.click()
    page.wait_for_selector('#beats button')
    length = page.evaluate('history.length')
    page.locator('#inspect .back').click()
    page.wait_for_selector('#gallery .card')
    page.wait_for_function('y=>Math.abs(scrollY-y)<50', arg=y)
    assert page.evaluate('history.length') == length
    page.evaluate('window.scrollTo(0,0)')


def check_decks(page):
    """A paused slide shows its finished picture, so no chart waits for Play."""
    unfinished = page.evaluate("""()=>Object.keys(deckArt.names).filter(id=>{
        const {seconds} = guide.library.flatMap(d=>d.beats).find(b=>b.art===id)
        const c = Object.assign(document.createElement('canvas'),{width:640,height:360})
        const g = c.getContext('2d',{willReadFrequently:true})
        const paint = t=>{
            deckArt.draw(g,id,{t,seconds,width:640,height:360,paper:'#ffffff',ink:'#000000',accent:'#cc0000'})
            return g.getImageData(0,0,640,360).data
        }
        const rest = paint(0), done = paint(.82)
        // The pendulums keep moving. Everything else has to match its last picture.
        const marks = d=>d.reduce((n,v,i)=>n+(i%4===1&&v<250),0)
        if(id.startsWith('swing-'))return marks(rest) < marks(done)*.6
        return rest.reduce((n,v,i)=>n+(Math.abs(v-done[i])>40),0) > rest.length*.01
    })""")
    assert not unfinished, unfinished

def check_format(page):
    for value, ratio in [('vertical','9:16'), ('wide','16:9')]:
        page.locator('#format').select_option(value)
        assert page.locator('#timeline canvas').evaluate_all(
            '(items,vertical)=>items.length>0 && items.every(c=>(c.width<c.height)===vertical)', value=='vertical')
        assert page.evaluate('document.documentElement.scrollWidth<=screen.width')
        page.locator('#export').click()
        page.wait_for_selector('#files[open]')
        for option in ('pptx','png','video'):
            assert ratio in page.locator('#'+option).inner_text()
        page.locator('#files [data-dismiss]').click()


def check_reuse(page, output):
    # Replacing a single image must not restyle the rest of the presentation.
    page.locator('#timeline button').first.click()
    original = page.evaluate('project.draft.beats')
    page.locator('#edit .back').click()
    page.locator('#visuals').click()
    page.locator('a[href*="visual=camera"]').first.click()
    page.locator('#start').click()
    page.locator('#restyle').click()
    page.wait_for_selector('#timeline button')
    updated = page.evaluate('project.draft.beats')
    assert updated[0]['art'] == 'camera'
    assert updated[1:] == original[1:]
    assert updated[0]['title'] == original[0]['title']
    page.locator('#export').click()
    with page.expect_download() as download:
        page.locator('#pptx').click()
    download.value.save_as(output / 'reused.pptx')
    with ZipFile(output / 'reused.pptx') as deck:
        words = ElementTree.fromstring(deck.read('ppt/slides/slide1.xml')).itertext()
        assert 'A Friday rehearsal' in ' '.join(words)
    page.locator('#files [data-dismiss]').click()
    page.goto(HOST+'make/?ref=field')
    page.locator('#start').click()
    page.locator('#restyle').click()
    page.wait_for_function("project.draft.ref==='field'")
    assert page.evaluate("project.draft.beats[0].art==='camera'")
    assert page.evaluate("project.draft.beats[0].voice") == original[0]['voice']


def check_storage(page, output):
    page.add_init_script("""{
        const set = Storage.prototype.setItem
        Storage.prototype.setItem = function(key,value) {
            if(key === 'no-more-slop.draft.v1' && value.length > 50000)
                throw new DOMException('Test storage limit','QuotaExceededError')
            return set.call(this,key,value)
        }
    }""")
    page.goto(HOST+'make/?edit=1')
    page.wait_for_selector('#timeline button')
    page.locator('#photo-file').set_input_files(ROOT/'change/ii/portrait.jpg')
    page.wait_for_function("""()=>{
        const saved = JSON.parse(localStorage.getItem('no-more-slop.draft.v1'))
        return saved.record && project.draft.beats[0].photo && document.querySelector('#storage').textContent.includes('Saved')
    }""")
    photo = page.evaluate('project.draft.beats[0].photo')
    page.reload()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats[0].photo') == photo
    page.locator('#title').fill('First tab')
    page.wait_for_function("document.querySelector('#storage').textContent.includes('Saved')")
    other = page.context.new_page()
    other.goto(HOST+'make/?edit=1')
    other.wait_for_selector('#timeline button')
    other.locator('#title').fill('Latest version')
    other.wait_for_function("document.querySelector('#storage').textContent.includes('Saved')")
    page.goto(HOST)
    other.reload()
    other.wait_for_selector('#timeline button')
    assert other.locator('#title').input_value() == 'Latest version'
    other.close()
    page.goto(HOST+'make/?edit=1')
    page.wait_for_selector('#timeline button')
    page.evaluate("Object.defineProperty(window,'indexedDB',{value:null})")
    page.locator('#title').fill('Only in this tab')
    page.wait_for_selector('#recovery')
    closing = "dispatchEvent(new Event('beforeunload',{cancelable:true}))"
    assert not page.evaluate(closing)
    with page.expect_download() as dl:
        page.locator('#save-copy').click()
    dl.value.save_as(output / 'backup.json')
    backup = json.loads((output/'backup.json').read_bytes())
    assert backup['beats'][0]['title'] == 'Only in this tab'
    assert backup['beats'][0]['photo'] == photo
    assert page.evaluate(closing)
    print('Quota fallback, stale tab and emergency download passed', flush=True)


def local_page(browser, width):
    errors = []
    mobile = width < 500
    context = browser.new_context(viewport={'width':width, 'height':860}, has_touch=mobile,
                                  is_mobile=mobile, reduced_motion='reduce')
    page = context.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))

    def route(request):
        url = request.request.url
        # Safari also asks for pictures the page made itself.
        if url.startswith('blob:'):
            return request.continue_()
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
    return page, errors


def check(browser, width, output):
    page, errors = local_page(browser, width)
    context, mobile = page.context, width < 500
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
    check_gallery(page)
    check_decks(page)
    for category in ('slides','launch','hackathon','explainer','video','website'):
        page.locator(f'[data-mode={category}]').click()
        assert page.locator('.card').count() >= 2, category
        assert page.evaluate('document.documentElement.scrollWidth<=screen.width')
    if mobile:
        page.locator('#more-formats').click()
    page.locator('[data-mode=hackathon]').click()
    page.locator('#search').fill('booking')
    assert page.locator('.card').count() == 1
    page.locator('.card a').click()
    page.locator('#prompt').click()
    prompt = page.evaluate('window.clip')
    assert '25 seconds' in prompt and checks(prompt) == [9, 25]
    page.locator('#start').click()
    page.locator('#new').click()
    page.wait_for_function("project.draft.ref==='fix'")
    page.wait_for_selector('#timeline button')
    check_format(page)
    page.locator('#title').fill('A Friday rehearsal')
    if mobile:
        page.locator('#title').focus()
        page.wait_for_function("""()=>{
            const preview=document.querySelector('#preview').getBoundingClientRect()
            const input=document.querySelector('#title').getBoundingClientRect()
            return preview.top>=0 && preview.bottom<=input.top && input.bottom<=innerHeight
        }""")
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
    check_reuse(page,output)
    page.reload()
    page.wait_for_selector('#timeline button')
    assert page.locator('#title').input_value() == 'A Friday rehearsal'
    page.locator('#open-file').set_input_files(output / 'project.json')
    page.locator('#new').click()
    page.wait_for_function("project.draft.ref==='fix'")
    if not mobile:
        check_storage(page, output)
    assert not errors, errors
    print(width, 'filters, shortlist, order, reuse, downloads and import passed', flush=True)
    context.close()


if __name__ == '__main__':
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio','--disable-gpu']) as browser:
            for w in (1440, 390):
                check(browser, w, Path(td))
