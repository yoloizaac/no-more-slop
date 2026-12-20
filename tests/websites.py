"""Test the website gallery and its real HTML downloads without a server.

--build regenerates the ZIP. --capture also refreshes the published WebP files.
Use --sheets DIR to retain the 12 full-size PNG references from the browser.
"""
import argparse
from base64 import b64decode
from html import escape
from pathlib import Path
from struct import unpack
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED

from playwright.sync_api import sync_playwright
from make import ROOT, HOST, local_page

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
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')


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
    else:
        raise AssertionError('Missing interaction check for ' + key)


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
        page.set_default_timeout(7000)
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


def check_pack(browser, target, files, build):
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
    assert page.locator('article').count() == 12
    assert page.locator('a').count() == 84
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
    assert page.locator('.site-card').count() == 12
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
    assert page.locator('.phone-cover').count() == 36
    page.locator('.card a[href*="ref=pip"][href*="screen=2"]').click()
    page.wait_for_selector('#web-download[href]')
    page.locator('#web-custom summary').click()
    page.locator('#web-brief').fill('A music rehearsal calendar')
    page.keyboard.press('ArrowLeft')
    page.locator('#web-adapt').click()
    assert 'rehearsal calendar' in page.evaluate('window.clip')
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
        add_site(browser, site, file, files, args.capture)
        with page.expect_download() as png:
            page.locator('#web-sheet').click()
        sheet = sheets / png.value.suggested_filename
        png.value.save_as(sheet)
        assert unpack('>II', sheet.read_bytes()[16:24]) == (1960, 2500)
        print(site['name'], 'desktop, phone, controls and sheet passed', flush=True)
    assert not errors, errors
    page.context.close()
    check_pack(browser, target, files, args.build or args.capture)
    print('Verified 12 standalone sites and 72 snapshots in', PACK.name, flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--build', action='store_true')
    parser.add_argument('--capture', action='store_true')
    parser.add_argument('--sheets', type=Path)
    args = parser.parse_args()
    with TemporaryDirectory() as td, sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio', '--disable-gpu']) as browser:
            run(browser, Path(td), args)
