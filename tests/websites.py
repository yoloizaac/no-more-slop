"""Test the website gallery and its real HTML downloads without a server.

--build regenerates the ZIP. --capture also refreshes the published WebP files.
Name the sites to refresh with --capture seat,larch or leave the names out for all.
Use --sheets DIR to retain the full-size PNG references from the browser.
"""
import argparse
from base64 import b64decode
from html import escape
from pathlib import Path
from runpy import run_path
from struct import unpack
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED

from playwright.sync_api import sync_playwright
from make import ROOT, HOST, checks, local_page

WEB = ROOT / 'make/web'
PACK = WEB / 'starters.zip'
GALLERY = HOST + 'make/?for=website'
SIZES = [('Desktop', 1440, 810, 1), ('Phone', 390, 844, 2)]


def show(page, index):
    page.evaluate("i=>window.postMessage({kind:'website-choose',index:i},'*')", index)
    page.wait_for_function('i=>document.body.dataset.screen===String(i)', arg=index)
    page.evaluate("""async()=>{
        await document.fonts.ready
        await Promise.all([...document.images].map(img=>img.decode()))
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
    }""")
    assert page.locator('[data-view]:visible').count() == 1
    # Taking a picture makes the browser forget screen.width, so ask the test for the size.
    width, size = page.evaluate('document.documentElement.scrollWidth'), page.viewport_size['width']
    assert width <= size + 1, (page.url, index + 1, width, size)


def interact(page, key):
    """Exercise a distinctive control in each self-contained example."""
    el = page.locator
    if key == 'forma':
        show(page, 0)
        el('#next').click()
        assert el('#projectName').inner_text() == 'Narrow Light'
    elif key == 'pip':
        show(page, 0)
        original = page.viewport_size
        for size in (original, {'width': 844, 'height': 390}, {'width': 820, 'height': 420},
                     {'width': 740, 'height': 750}, {'width': 600, 'height': 800},
                     {'width': 430, 'height': 720}):
            page.set_viewport_size(size)
            assert page.evaluate("""()=>{
                const box = sel=>document.querySelector(sel).getBoundingClientRect()
                const can = box('.tilt'), word = box('.hero h1')
                return box('.seal').top >= box('nav').bottom+24 &&
                    can.bottom <= box(innerWidth<=740 ? '.flavours' : '#swatches').top &&
                    can.top >= box('.hero').top &&
                    (can.top >= word.bottom || can.left >= word.right)
            }"""), size
        page.set_viewport_size(original)
        el('#swatches button').nth(1).click()
        assert el('#choice').text_content() == 'Yuzu lime'
        show(page, 1)
        for _ in range(6):
            el('#packs button').nth(1).click()
        assert el('#tally').inner_text() == '6 / 6'
        assert el('#packs button').nth(3).is_disabled()
        el('#reset').click()
        assert el('#tally').inner_text() == '0 / 6'
    elif key == 'tide':
        el('#annotate').click()
        assert el('#annotate').get_attribute('aria-pressed') == 'false'
        el('#next').click()
        assert el('body').get_attribute('data-screen') == '0'
    elif key == 'trace':
        show(page, 1)
        el('#bad').click()
        failed = el('#requests button:visible')
        assert failed.count() == 2
        failed.last.click()
        assert el('#total').text_content() == '219 ms'
        el('#breakdown button').nth(1).click()
        assert 'Inventory' in el('#note').text_content()
    elif key == 'north':
        show(page, 1)
        el('#projects button').nth(1).click()
        assert el('#title').text_content() == 'Paper Moon'
    elif key == 'ridge':
        el('#reset').click()
        el('input').first.check()
        assert el('#count').text_content() == '1 of 5 items packed'
    elif key == 'glyph':
        el('#alphabet button').first.click()
        assert el('#code').text_content() == 'U+0041'
        show(page, 1)
        el('#word').fill('Letters')
        assert el('[data-word]:visible').first.text_content() == 'Letters'
    elif key == 'silt':
        show(page, 1)
        el('article .toggle').first.click()
        el('#list').click()
        assert el('article:visible').count() == 1
        el('article:visible h3 button').click()
        el('#keep').click()
        assert el('#list span').text_content() == '0'
    elif key == 'offset':
        show(page, 1)
        el('#schedule button').first.click()
        assert el('#mine button').count() == 3
        show(page, 2)
        el('#mine button').first.click()
        assert el('#total').text_content() == '2'
    elif key == 'hour':
        el('#minute').fill('215')
        assert el('#clock').text_content() == '3:35'
        el('#reset').click()
        assert el('#minute').input_value() == '610'
    elif key == 'wave':
        show(page, 1)
        el('#reveal input').fill('26')
        assert el('#reveal').evaluate("e=>e.style.getPropertyValue('--cut')") == '26%'
        first = el('#other').text_content()
        el('#other').click()
        assert el('#other').text_content() != first
    elif key == 'groove':
        show(page, 0)
        el('.next').first.click()
        assert el('.name').first.text_content() == 'Last ferry'
        el('.toggle').first.click()
        page.wait_for_selector('body.playing')
        el('.toggle').first.click()
        assert not el('body.playing').count()
    elif key == 'seat':
        show(page, 1)
        el('#diet button').first.click()
        assert el('#dishes .off').count() == 2
        assert 'Miso broth' in el('#inside').inner_text()
        show(page, 2)
        el('#party button').nth(3).click()
        assert el('#said').inner_text() == 'No four seats together at 19:30. Try 21:00.'
        assert el('#hold').is_disabled()
        el('#times button').nth(2).click()
        assert el('#map [aria-pressed=true]').count() == 4
        el('#map button').nth(8).click()
        assert el('#said').inner_text() == 'Seats 6, 7, 8 and 9 at 21:00.'
        el('#hold').click()
        assert 'held for 21:00' in el('#said').inner_text()
        show(page, 0)
        el('#bar .free').click()
        assert el('body').get_attribute('data-screen') == '2'
    elif key == 'larch':
        show(page, 0)
        before = el('#count').inner_text()
        el('#when').select_option('today')
        assert int(el('#count').inner_text()) < int(before)
        el('#need').select_option('a vaccine')
        el('#who').select_option('me')
        el('#when').select_option('next week')
        show(page, 1)
        assert el('#again').inner_text() == 'A vaccine for me, next week'
        assert el('#week .plaster').count() == int(el('#count').text_content())
        slot = el('#week .plaster').nth(2)
        name = slot.text_content()
        slot.click()
        assert el('body').get_attribute('data-screen') == '2'
        assert el('#slot').inner_text().endswith(name)
        el('#bring input').first.check()
        el('#cancel').click()
        assert el('#slot').inner_text() == 'No visit'
        assert not el('.bring').is_visible()
    elif key == 'stub':
        show(page, 0)
        el('.march .chips button').nth(3).click()
        assert el('#share').inner_text() == 'Fun took $138.00. That is 12% of the month.'
        assert el('#receipt .on').count() == 4
        show(page, 1)
        assert el('#range').inner_text() == 'Fun was highest in December at $323 and lowest in January at $34.'
        heights = page.evaluate("[...document.querySelectorAll('#line .slip')].map(e=>e.getBoundingClientRect().height)")
        assert max(heights) == heights[2] and min(heights) == heights[3]
        show(page, 2)
        assert el('#plan strong').inner_text() == '12'
        el('#goals button').nth(2).click()
        assert el('#plan strong').inner_text() == '19'
        for i in range(3): el('#cuts input').nth(i).fill('0')
        assert 'Move a slider' in el('#plan').inner_text()
    elif key == 'crease':
        show(page, 0)
        assert el('#told').inner_text() == 'Three folds make 8 equal parts.'
        for _ in range(3): el('#fold').click()
        assert el('#told').inner_text() == 'Six folds make 64 equal parts.'
        assert el('#fold').is_disabled()
        for _ in range(6): el('#undo').click()
        assert 'One whole' in el('#told').inner_text()
        show(page, 1)
        el('#check').click()
        assert el('#hint').inner_text() == 'You shaded 2 of 8. Shade one more.'
        el('#cells button').nth(6).click()
        el('#check').click()
        assert el('#hint').inner_text().startswith('Yes.')
        el('#check').click()
        assert el('#step').text_content() == 'Task 2 of 5'
        for i in (0, 3, 5, 6): el('#cells button').nth(i).click()
        el('#check').click()
        assert 'same as 1 over 2' in el('#hint').inner_text()
        show(page, 2)
        assert el('#sum').inner_text() == 'Three lessons, 50 of 60 minutes. Bring 6 sheets for each person.'
        el('#time button').first.click()
        assert el('#lessons .out').count() == 3
    elif key == 'gap':
        show(page, 0)
        assert el('#shelves button').count() == 4
        el('#shelves button').nth(0).click()
        el('#shelves button').nth(1).click()
        assert el('#list').inner_text() == 'You will bring milk and eggs.'
        show(page, 1)
        el('#rows .btn').first.click()
        assert el('#tally').inner_text() == 'You have 1 shift and milk and eggs to bring.'
        el('#rows .btn').first.click()
        assert el('#rows .you').count() == 0
        show(page, 2)
        assert el('#answer').inner_text().startswith('No.')
        el('#things button').first.click()
        assert el('#answer').inner_text().startswith('Yes.')
        show(page, 0)
        el('#shelves button').nth(0).click()
        assert el('#list').inner_text() == 'You will bring eggs.'
    elif key == 'flat':
        show(page, 0)
        el('#hour').fill('480')
        assert el('#where').inner_text() == 'Sun in the living room, small bedroom and main bedroom.'
        el('#hour').fill('960')
        assert el('#time').inner_text() == '16:00'
        assert el('#where').inner_text() == 'Sun in the living room, kitchen and main bedroom.'
        show(page, 1)
        assert 'fits in the living room' in el('#gap').inner_text()
        el('#pieces button').nth(1).click()
        assert 'main bedroom' in el('#gap').inner_text()
        el('#piece').focus()
        for _ in range(20): page.keyboard.press('ArrowUp')
        assert 'crosses a wall' in el('#gap').inner_text()
        el('#pieces button').first.click()
        box = el('#piece rect.body').bounding_box()
        page.mouse.move(box['x']+box['width']/2, box['y']+box['height']/2)
        page.mouse.down()
        page.mouse.move(box['x']+box['width']/2+30, box['y']+box['height']/2, steps=4)
        page.mouse.up()
        assert page.evaluate("+document.querySelector('#piece').getAttribute('transform').match(/[\\d.]+/)[0]") > 235
        show(page, 2)
        assert el('#bill .sum dd').inner_text() == '$1,665'
        el('#share button').nth(1).click()
        assert el('#bill .sum').inner_text().split() == ['Each', 'of', '2', '$833']
        el('#visits button').nth(2).click()
        assert '16:30' in el('#booked').inner_text()
    elif key == 'lane':
        show(page, 0)
        first = el('#quiet').inner_text()
        assert el('#pool .best').count() == 1
        el('#hour').fill('990')
        assert el('#time').inner_text() == '16:30'
        assert el('#pool .shut').count() == 2
        el('#hour').fill('1110')
        assert el('#pool .shut').count() == 3
        show(page, 1)
        assert el('#when').inner_text() == 'Lanes 1 and 6, 6:00 to 9:00, 12:00 to 16:00 and 18:00 to 22:00.'
        el('#kinds button').nth(3).click()
        assert el('#when').inner_text() == 'Lanes 3, 4 and 5, 9:00 to 12:00 and 15:00 to 18:00.'
        show(page, 2)
        for _ in range(6): el('#more').click()
        assert el('#number').inner_text() == '20'
        assert el('#far').inner_text() == '500 metres. 20 more for a kilometre.'
        el('#less').click()
        assert el('#far').inner_text() == '475 metres. 1 more for 500 m.'
        el('#zero').click()
        assert el('#less').is_disabled()
    elif key == 'chair':
        show(page, 0)
        el('#floor button').nth(1).click()
        assert el('body').get_attribute('data-screen') == '1'
        assert el('#title').inner_text().lower() == 'evening support'
        assert el('#squares i').count() == 20
        el('#pick button').nth(2).click()
        assert el('#squares i').count() == 40
        show(page, 2)
        el('#form .btn').click()
        assert el('#state').inner_text() == 'Question 2 is still empty.'
        el('textarea').nth(1).fill('word ' * 61)
        el('textarea').nth(2).fill('Tuesday')
        assert el('#asks output').nth(1).inner_text() == '1 too many'
        el('#form .btn').click()
        assert el('#state').inner_text() == 'Question 2 is over 60 words.'
        el('textarea').nth(1).fill('A longer cable')
        el('#form .btn').click()
        assert 'production lead are ready' in el('#state').inner_text()
    else:
        # Newer sites keep their checks next to each other in tests/sites.
        run_path(str(Path(__file__).parent / 'sites' / (key + '.py')))['check'](page, lambda i: show(page, i))


def add_site(browser, site, file, files, capture):
    key, name = site['id'], site['name']
    files[name + '/' + name + '.html'] = file.read_bytes()
    for label, width, height, scale in SIZES:
        phone = scale > 1
        page = browser.new_page(offline=True, viewport={'width': width, 'height': height},
                                device_scale_factor=scale, has_touch=phone, is_mobile=phone,
                                reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda err: errors.append(str(err)))
        page.on('request', lambda r: errors.append(r.url[:100]) if r.url.startswith('http') else None)
        page.set_default_timeout(30000)
        page.goto(file.as_uri())
        cdp = page.context.new_cdp_session(page)
        for i in range(3):
            show(page, i)
            suffix = '-phone' if phone else ''
            path = WEB / 'screens' / f'web-{key}-{i+1}{suffix}.webp'
            if capture:
                # The raw protocol can return CSS pixels even at double device density.
                clip = {'x': 0, 'y': 0, 'width': width, 'height': height, 'scale': scale}
                shot = cdp.send('Page.captureScreenshot', {'format':'webp', 'quality':89, 'clip':clip})
                path.write_bytes(b64decode(shot['data']))
            data = path.read_bytes()
            assert data[8:12] == b'WEBP'
            files[f'{name}/{label} 0{i+1}.webp'] = data
        interact(page, key)
        page.close()
        assert not errors, (key, label, errors)


def contents(sites):
    cards = []
    for site in sites:
        name = escape(site['name'])
        links = []
        for label, *_ in SIZES:
            links.append(label + ' ' + ' '.join(
                f'<a href="{name}/{label} 0{n}.webp" aria-label="{name} {label} {n}">0{n}</a>'
                for n in (1, 2, 3)))
        cards.append(f'<article><a href="{name}/{name}.html"><img alt="" src="{name}/Desktop 01.webp">'
                     f'<h2>{name} ↗</h2></a><p>{escape(site["why"])}</p><nav>{" &nbsp; ".join(links)}</nav></article>')
    return ("""<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Website design · No More Slop</title>
<style>
body{max-width:1450px;margin:4vw auto;padding:0 4vw;background:#f8f7f2;color:#191b17;font:16px/1.45 Arial,sans-serif}
h1{font-size:clamp(42px,6vw,84px);letter-spacing:-.06em;margin:0}em{font-family:Georgia,serif;font-weight:400}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:42px 2vw;margin-top:30px}
article{display:flex;flex-direction:column}h2{margin:10px 0 0;letter-spacing:-.05em}
p{margin:5px 0 15px;max-width:62ch}img{display:block;width:100%;aspect-ratio:16/9;border-radius:6px}
a{color:inherit;text-decoration:none}a:hover,a:focus-visible{color:#ae3512;text-decoration:underline}
nav{margin-top:auto;border-top:1px solid #c4c2ba;padding-top:12px;font:14px/2 monospace}
nav a{padding:6px 3px;color:#9e3010;text-decoration:underline}
</style><h1>Website <em>design</em></h1>
<p>Open a cover to try the working page. The numbered links open each snapshot. You can edit each HTML file on its own.</p>
<main>""" + '\n'.join(cards) + '</main></html>\n').encode('utf8')


def check_pack(browser, target, files, build, count):
    if build:
        with ZipFile(PACK, 'w') as package:
            for path, data in files.items():
                item = ZipInfo(path, (2026, 1, 1, 0, 0, 0))
                item.external_attr = 0o100644 << 16
                method = ZIP_DEFLATED if path.endswith('.html') else ZIP_STORED
                package.writestr(item, data, compress_type=method)
    with ZipFile(PACK) as package:
        assert set(package.namelist()) == set(files)
        for path, data in files.items():
            assert data == package.read(path), path
        package.extractall(target)
    page = browser.new_page(offline=True)
    page.goto((target / 'Start here.html').as_uri())
    assert page.locator('article').count() == count
    assert page.locator('a').count() == count * 7
    assert page.evaluate("""async()=>{
        const shots = [...document.querySelectorAll('nav a')]
        return (await Promise.all(shots.map(async link=>{
            const img = new Image()
            img.src = link.href
            await img.decode()
            const [w,h] = link.href.includes('Phone') ? [780,1688] : [1440,810]
            return img.naturalWidth===w && img.naturalHeight===h
        }))).every(Boolean)
    }""")
    page.locator('article a').first.click()
    page.wait_for_selector('body[data-screen="0"]')
    page.close()


def check_gallery(page):
    page.goto(GALLERY)
    page.wait_for_selector('.site-card')
    assert page.locator('.site-card').count() == 27
    page.locator('#web-style').select_option('Shop')
    assert page.locator('.site-card').count() == 3
    page.locator('#cover-size [data-size=phone]').click()
    page.locator('#visuals').click()
    assert page.locator('.phone-cover').count() == 9
    page.locator('.card a[href*="ref=pip"][href*="screen=3"]').click()
    page.locator('#web-next').click()
    assert 'ref=silt' in page.url and 'screen=1' in page.url
    assert page.locator('#web-tip').inner_text().startswith('Snapshot 4 of 9.')
    page.keyboard.press('ArrowLeft')
    assert 'ref=pip' in page.url and 'screen=3' in page.url
    page.locator('#website .back').click()
    page.locator('#search').fill('ceramics')
    assert page.locator('.phone-cover').count() == 3
    page.locator('.phone-cover a').first.click()
    page.keyboard.press('ArrowLeft')
    assert 'ref=silt' in page.url and 'screen=3' in page.url
    page.locator('#website .back').click()
    page.locator('#search').fill('')
    page.locator('#web-style').select_option('')
    assert page.locator('.phone-cover').count() == 81
    page.locator('.card a[href*="ref=pip"][href*="screen=2"]').click()
    page.wait_for_selector('#web-download[href]')
    page.locator('#web-custom summary').click()
    page.locator('#web-brief').fill('A music rehearsal calendar')
    page.keyboard.press('ArrowLeft')
    page.locator('#web-adapt').click()
    brief = page.evaluate('window.clip')
    assert 'rehearsal calendar' in brief
    # A website gets all 20 design terms and all 30 signs to check. Slides, posters and films get the ones that suit them.
    assert checks(brief) == [20, 30]
    assert 'Geist' not in brief or 'Geist is only what this library is set in' in brief
    page.locator('#web-copy').click()
    assert page.evaluate('window.clip').endswith('?for=website&ref=pip&screen=2&device=phone&tab=visuals')
    page.keyboard.press('ArrowRight')
    assert 'screen=3' in page.url
    page.locator('#pin-screen').click()
    page.locator('#pin-site').click()
    page.locator('#website .back').click()
    page.locator('#saved').click()
    assert page.locator('.site-card').count() == 2
    page.locator('#share-saved').click()
    assert 'web-pip-3-phone' in page.evaluate('window.clip')
    page.locator('#use-saved').click()
    page.wait_for_selector('#timeline button')
    assert page.locator('#format').input_value() == 'vertical'
    assert page.evaluate('project.draft.beats[0].art') == 'web-pip-3-phone'
    assert page.evaluate("""()=>{
        const draft=project.draft, shot=draft.beats[0]
        const background=(b,d=draft)=>stage.slide(b,d).paper
        return background(shot)==='#ffbfd1' &&
            background({...shot,art:'web-offset-3-phone'})==='#11110d' &&
            background({...shot,photo:'custom'})===guide.themes.linen[1] &&
            background(shot,{...draft,theme:'night'})===guide.themes.night[1]
    }""")
    page.goto(GALLERY)
    return page.evaluate('siteKit.sites.map(({id,name,why})=>({id,name,why}))')


def run(browser, target, args):
    page, errors = local_page(browser, 1440)
    sites = check_gallery(page)
    files = {'Start here.html': contents(sites)}
    sheets = args.sheets or target
    sheets.mkdir(parents=True, exist_ok=True)
    for site in sites:
        key = site['id']
        page.goto(GALLERY + '&ref=' + key)
        page.wait_for_selector('#web-download[href]')
        with page.expect_download() as starter:
            page.locator('#web-download').click()
        file = target / (key + '.html')
        starter.value.save_as(file)
        add_site(browser, site, file, files, args.capture and (args.capture == 'all' or key in args.capture.split(',')))
        with page.expect_download() as png:
            page.locator('#web-sheet').click()
        sheet = sheets / png.value.suggested_filename
        png.value.save_as(sheet)
        assert unpack('>II', sheet.read_bytes()[16:24]) == (1960, 2500)
        print(site['name'], 'desktop, phone, controls and sheet passed', flush=True)
    assert not errors, errors
    page.context.close()
    check_pack(browser, target, files, args.build or bool(args.capture), len(sites))
    print(f'Verified {len(sites)} standalone sites and {len(sites) * 6} snapshots in', PACK.name, flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--build', action='store_true')
    parser.add_argument('--capture', nargs='?', const='all', default='')
    parser.add_argument('--sheets', type=Path)
    args = parser.parse_args()
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio', '--disable-gpu']) as browser:
            run(browser, Path(td), args)
