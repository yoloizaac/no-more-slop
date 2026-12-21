"""Poster studio checks and reproducible exports. Run with --build before make/portable.py."""
import argparse
import base64
from html import escape
import json
from pathlib import Path
from struct import unpack
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED
from playwright.sync_api import sync_playwright
from make import ROOT, HOST, local_page

HERE = ROOT / 'make/prints'
HOME = HOST + 'make/?for=poster'
KEYS = ['afterlight', 'night-run', 'ordinary-days', 'design-culture', 'make-space']


def download(page, button, dest):
    with page.expect_download(timeout=90000) as output:
        page.locator('#'+button).click()
    output.value.save_as(dest)
    return dest.read_bytes()


def build_art(page):
    page.goto(HOME)
    page.evaluate("document.fonts.load('700 100px Geist')")
    page.evaluate("document.fonts.ready")
    for key in KEYS:
        pixels = page.evaluate("""async id=>{
            const d=posterKit.designs.find(d=>d.id===id)
            let image=null
            if(d.photo){
                image=new Image()
                image.src=posterKit.photo(d)
                await image.decode()
            }
            const c=document.createElement('canvas')
            c.width=1200;c.height=1800
            posterArt.draw(c,d,posterKit.defaults(d),image)
            return c.toDataURL('image/webp',.94).split(',')[1]
        }""",key)
        (HERE / (key+'.webp')).write_bytes(base64.b64decode(pixels))
    with page.expect_download(timeout=180000) as output:
        page.evaluate("""async()=>{
            const items=await Promise.all(posterKit.designs.map(async d=>{
                let img=null
                if(d.photo){img=new Image();img.src=posterKit.photo(d);await img.decode()}
                return {d,state:posterKit.defaults(d),img}
            }))
            const file=await printMotion.movie(items,new AbortController().signal,()=>{})
            const a=document.createElement('a')
            a.href=URL.createObjectURL(file);a.download='poster-studies.mp4';a.click()
        }""")
    output.value.save_as(HERE/'poster-studies.mp4')
    print('Built the gallery and silent film.',flush=True)


def package(page, folder, build):
    el = page.locator
    page.goto(HOME)
    assert el('#print-grid a').count()==len(KEYS)
    assert page.evaluate("""async()=>{
        const images=Array.from(document.querySelectorAll('#print-grid img'))
        await Promise.all(images.map(i=>i.decode()))
        return images.every(i=>i.naturalWidth===1200 && i.naturalHeight===1800)
    }""")
    details=page.evaluate('posterKit.designs.map(({id,name,url,by})=>({id,name,url,by}))')
    items={}
    links=[]
    for n,design in enumerate(details):
        key=design['id']
        assert key==KEYS[n]
        el('#print-grid a').nth(n).click()
        page.wait_for_selector('#print-png:enabled')
        assert page.url.endswith('poster='+key)
        png=download(page,'print-png',folder/(key+'.png'))
        assert unpack('>II',png[16:24])==(1600,2400)
        items[f'{n+1:02d} - {key}.png']=png
        src='https://yoloizaac.github.io/no-more-slop/make/?for=poster&poster='+key
        links.append(f'<p><a href="{escape(src)}">Edit {escape(design["name"])}</a></p>')
        if design['url']:
            links.append(f'<p>Photograph by <a href="{escape(design["url"])}">{escape(design["by"])}</a> on Unsplash.</p>')
        el('#reel-study .back').click()
        el('#print-grid').wait_for()
    el('#print-deck').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats.map(b=>b.art)')==['print-'+key for key in KEYS]
    el('#export').click()
    deck=download(page,'pptx',folder/'poster-studies.pptx')
    with ZipFile(folder/'poster-studies.pptx') as z:
        assert z.testzip() is None
        for i in range(1,6):
            assert b'@composedbyyou' in z.read(f'ppt/notesSlides/notesSlide{i}.xml')
    items['Poster studies.pptx']=deck
    items['Poster studies.json']=download(page,'save',folder/'poster-studies.json')
    items['Poster studies.html']=download(page,'plan',folder/'poster-studies.html')
    items['Poster studies.mp4']=(HERE/'poster-studies.mp4').read_bytes()
    items['Start here.html']=("""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Poster studies</title>
<style>body{font:17px/1.5 Arial,sans-serif;max-width:650px;margin:6% auto;padding:0 20px;background:#f8f7f2;color:#161815}a{color:#9e3223}h1{letter-spacing:-.06em;font-size:48px}p{margin:.65em 0}</style>
<h1>Poster studies</h1>
<p>Five adaptations of the <a href="https://www.instagram.com/reel/DfGIrRLS1vb/">reel by @composedbyyou</a>. The photographs and motion in this set differ from the original.</p>
<p>Open <a href="Poster studies.html">the illustrated guide</a>, <a href="Poster studies.pptx">the slides</a> or <a href="Poster studies.mp4">the silent film</a>. The five PNGs are ready for use. Your slide headings and notes stay editable.</p>
<p>To change a poster, use its online editor below. To change the slide sequence, open Poster studies.json using Open project in the <a href="https://yoloizaac.github.io/no-more-slop/make/">reference library</a>.</p>
<h2>Layouts and sources</h2>""" + ''.join(links) + '</html>').encode('utf8')
    archive=HERE/'poster-studies.zip'
    if build:
        for suffix in ['pptx','json','html']:
            name='poster-studies.'+suffix
            (HERE/name).write_bytes((folder/name).read_bytes())
        with ZipFile(archive,'w') as pack:
            for path,data in items.items():
                item=ZipInfo(path,(2026,1,1,0,0,0))
                item.external_attr=0o100644<<16
                method=ZIP_DEFLATED if path.endswith(('.html','.json')) else ZIP_STORED
                pack.writestr(item,data,compress_type=method)
    with ZipFile(archive) as pack:
        assert pack.testzip() is None and set(items)==set(pack.namelist())
        assert pack.read('Poster studies.mp4')==items['Poster studies.mp4']
        assert pack.read('Poster studies.pptx')==(HERE/'poster-studies.pptx').read_bytes()
        assert json.loads(pack.read('Poster studies.json'))==json.loads(items['Poster studies.json'])
        for path in items:
            if path.endswith('.png'):
                assert unpack('>II',pack.read(path)[16:24])==(1600,2400)
    print('5 full-size PNGs, HTML, notes, deck, JSON, MP4 and ZIP passed.',flush=True)


def interact(page,folder,offline=False):
    el=page.locator
    if not offline:
        page.goto(HOST+'make/')
        el('[data-mode=poster]').click()
    el('#print-grid a').first.click()
    page.wait_for_selector('#print-png:enabled')
    def image():
        return page.evaluate("""()=>document.getElementById('print-canvas').toDataURL('image/jpeg',.5)""")
    for i,key in enumerate(KEYS):
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert 'poster='+key in page.url
        page.wait_for_selector('#print-png:enabled')
        stages=[]
        for button in el('#print-steps button').all():
            button.click()
            stages.append(image())
        assert len(set(stages))==3, key
        el('#print-replay').click()
        page.wait_for_function("document.getElementById('print-replay').textContent==='Replay build'")
        assert image()==stages[-1]
        field=el('#print-fields :is(input,textarea)').first
        field.fill('Custom test')
        page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
        assert image()!=stages[-1]
        el('#print-prompt').click()
        assert 'Custom test' in page.evaluate('window.clip')
        el('#reel-share').click()
        assert page.evaluate('window.clip')=='https://yoloizaac.github.io/no-more-slop/make/?for=poster&poster='+key
        if i<3:
            el('#print-file').set_input_files(ROOT/'make/web/images/lake.webp')
            page.wait_for_selector('#print-credit',state='hidden')
            assert image()!=stages[-1]
            assert el('#print-image').is_visible()
        else:
            assert el('#print-image').is_hidden()
        if i==2 and not offline and page.viewport_size['width']>900:
            page.wait_for_selector('#print-clip:visible')
            video=download(page,'print-clip',folder/'custom.mp4')
            assert video[4:8]==b'ftyp' and len(video)>10000
        if i<4:
            el('#print-reset').click()
            page.wait_for_selector('#print-png:enabled')
            assert image()==stages[-1],key
            el('#print-next').click()
    el('#print-save').click()
    el('#reel-study .back').click()
    el('#print-grid').wait_for()
    assert 'Edited' in el('#print-grid a').last.inner_text()
    el('#print-deck').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate("project.draft.beats[4].photo.startsWith('data:image/jpeg') && !project.draft.beats[0].photo")
    if not offline:
        page.goto(HOST+'make/?tab=saved')
        el('.print-card a').first.click()
        page.wait_for_selector('#print-png:enabled')
        assert 'poster=make-space' in page.url
        el('#print-use').click()
        el('#new').click()
        page.wait_for_function("project.draft.beats.length===1 && project.draft.format==='vertical'")
    print(page.viewport_size['width'],'offline' if offline else 'online','stages, editing, privacy and project passed',flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--build',action='store_true')
    parser.add_argument('--output',type=Path)
    args=parser.parse_args()
    with TemporaryDirectory() as temp,sync_playwright() as pw:
        folder=args.output or Path(temp)
        folder.mkdir(exist_ok=True,parents=True)
        with pw.chromium.launch(channel='chrome',headless=True,args=['--mute-audio','--disable-gpu']) as browser:
            page,errors=local_page(browser,1440)
            page.set_default_timeout(30000)
            if args.build:
                build_art(page)
            package(page,folder,args.build)
            assert not errors,errors
            page.context.close()
            for width in [390,1440]:
                page,errors=local_page(browser,width)
                page.set_default_timeout(30000)
                interact(page,folder)
                assert not errors,errors
                page.context.close()
            if not args.build:
                with ZipFile(ROOT/'make/offline.zip') as archive:
                    html=Path(archive.extract('Reference library.html',temp))
                page=browser.new_page(offline=True)
                errors=[]
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') else None)
                page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.clip=s}})")
                page.goto(html.as_uri()+'#for=poster')
                interact(page,folder,True)
                assert not errors,errors
