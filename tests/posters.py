"""Poster studio checks and reproducible exports. Run with --build before make/portable.py."""
import argparse
import base64
from functools import partial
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
POEMS = ['close', 'gather', 'muse', 'graze', 'dawn', 'spring', 'open']
SETS = {  # In the order of the links above the posters.
    'studies': (HERE, KEYS),
    'poems': (ROOT/'make/poems', POEMS),
    'swiss': (ROOT/'make/swiss', ['press-night', 'blue-hour', 'high-ground', 'wild-forms', 'signal', 'second-thoughts', 'look-twice']),
    'pairs': (ROOT/'make/pairs', ['maansteen', 'yudachi', 'cherry', 'two-thousandth']),
    'nights': (ROOT/'make/nights', ['low-tide', 'moth-season', 'knight-off', 'slow-honey']),
}
SOURCES = {  # Who made the reel, and the page its credit opens.
    'swiss': ('@charles.unemployed', 'charles.unemployed/'),
    'pairs': ('@charles.unemployed', 'charles.unemployed/'),
    'nights': ('@borish.dwg', 'reel/DhOmdjkxwBM/'),
}


def download(page, button, dest):
    with page.expect_download(timeout=90000) as output:
        page.locator('#'+button).click()
    output.value.save_as(dest)
    return dest.read_bytes()


def gallery(name):
    return HOME + ('' if name=='studies' else '&series='+name)


def still(page, key, width, kind, quality):
    data = page.evaluate("""async([id,width,kind,quality])=>{
        const d=posterKit.all.find(d=>d.id===id)
        let image=null
        if(d.photo){image=new Image();image.src=posterKit.photo(d);await image.decode()}
        const c=document.createElement('canvas')
        c.width=width;c.height=posterKit.height(d,width)
        posterArt.draw(c,d,posterKit.defaults(d),image)
        return c.toDataURL('image/'+kind,quality).split(',')[1]
    }""",[key,width,kind,quality])
    return base64.b64decode(data)


def jpeg_size(data):
    at=2
    while data[at+1] not in (0xC0,0xC2):
        at+=2+unpack('>H',data[at+2:at+4])[0]
    return unpack('>HH',data[at+5:at+9])[::-1]


def build_art(page, name):
    page.goto(HOME)  # The set's own gallery would look for covers that may not exist yet.
    dest,keys = SETS[name]
    page.evaluate("press.ready()")
    page.evaluate("document.fonts.load('700 100px Geist')")
    page.evaluate("document.fonts.load('700 20px \"Courier Prime\"')")
    page.evaluate("document.fonts.load('700 15px \"Geist Mono\"')")
    page.evaluate("document.fonts.ready")
    for key in keys:
        # The later sets carry printed grain, which costs far more to store than it shows.
        (dest / (key+'.webp')).write_bytes(still(page,key,1200,'webp',.94 if name in ('studies','poems') else .84))
    with page.expect_download(timeout=600000) as output:
        page.evaluate("""async name=>{
            const set=posterKit.series.find(s=>s.id===name)
            const items=await Promise.all(set.items.map(async d=>{
                let img=null
                if(d.photo){img=new Image();img.src=posterKit.photo(d);await img.decode()}
                return {d,state:posterKit.defaults(d),img}
            }))
            const file=await printMotion.movie(items,new AbortController().signal,()=>{})
            const a=document.createElement('a')
            a.href=URL.createObjectURL(file);a.download='film.mp4';a.click()
        }""",name)
    output.value.save_as(ROOT/'make'/(page.evaluate('name=>posterKit.series.find(s=>s.id===name).base',name)+'.mp4'))
    print('Built the gallery and silent film.',flush=True)


def package(page, folder, build, name):
    el = page.locator
    page.goto(gallery(name))
    dest,keys=SETS[name]
    later=name not in ('studies','poems')
    title=page.evaluate('printStudio.current.name')
    stem=title.lower().replace(' ','-')
    author=page.evaluate('printStudio.current.author')
    source=el('#reel-source').get_attribute('href')
    width=1600 if name=='studies' else 1800
    assert el('#print-grid a').count()==len(keys)
    assert page.evaluate("""async()=>{
        const images=Array.from(document.querySelectorAll('#print-grid img'))
        await Promise.all(images.map(i=>i.decode()))
        return images.every((im,i)=>im.naturalWidth===1200 && im.naturalHeight===posterKit.height(printStudio.current.items[i],1200))
    }""")
    details=page.evaluate('printStudio.current.items.map(d=>({id:d.id,name:d.name,url:d.url,by:d.by,sources:d.sources}))')
    items={}
    links=[]
    for n,design in enumerate(details):
        key=design['id']
        assert key==keys[n]
        el('#print-grid a').nth(n).click()
        page.wait_for_selector('#print-png:enabled')
        assert page.url.endswith('poster='+key)
        png=download(page,'print-png',folder/(key+'.png'))
        assert unpack('>II',png[16:24])==(width,2400)
        if later:
            items[f'{n+1:02d} - {key}.jpg']=still(page,key,width,'jpeg',.93)
        else:
            items[f'{n+1:02d} - {key}.png']=png
        src='https://yoloizaac.github.io/no-more-slop/make/?for=poster&poster='+key
        links.append(f'<p><a href="{escape(src)}">Edit {escape(design["name"])}</a></p>')
        if design['url']:
            links.append(f'<p>Photograph by <a href="{escape(design["url"])}">{escape(design["by"])}</a> on Unsplash.</p>')
        for text,url in design['sources'] or []:
            links.append(f'<p><a href="{escape(url)}">{escape(text)}</a></p>')
        el('#reel-study .back').click()
        el('#print-grid').wait_for()
    el('#print-deck').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate('project.draft.beats.map(b=>b.art)')==['print-'+key for key in keys]
    el('#export').click()
    deck=download(page,'pptx',folder/(stem+'.pptx'))
    with ZipFile(folder/(stem+'.pptx')) as z:
        assert z.testzip() is None
        for i in range(1,len(keys)+1):
            assert author.encode() in z.read(f'ppt/notesSlides/notesSlide{i}.xml')
    items[title+'.pptx']=deck
    items[title+'.json']=download(page,'save',folder/(stem+'.json'))
    items[title+'.html']=download(page,'plan',folder/(stem+'.html'))
    items[title+'.mp4']=(dest/(stem+'.mp4')).read_bytes()
    source_line='Adapted from a reel by <a href="{source}">{author}</a>. The pictures and motion in this set differ from the original.' if later else \
        'Adaptations of the <a href="{source}">reel by {author}</a>. The photographs and motion in this set differ from the original.'
    ready_line='The JPGs are ready to print or post. For a PNG, open a poster below and choose Save PNG.' if later else 'The PNGs are ready for use.'
    items['Start here.html']=("""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title>
<style>body{font:17px/1.5 Arial,sans-serif;max-width:650px;margin:6% auto;padding:0 20px;background:#f8f7f2;color:#161815}a{color:#9e3223}h1{letter-spacing:-.06em;font-size:48px}p{margin:.65em 0}</style>
<h1>{title}</h1>
<p>{line}</p>
<p>Open <a href="{title}.html">the illustrated guide</a>, <a href="{title}.pptx">the slides</a> or <a href="{title}.mp4">the silent film</a>. {ready} Your slide headings and notes stay editable.</p>
<p>To change a poster, use its online editor below. To change the slide sequence, open {title}.json using Open project in the <a href="https://yoloizaac.github.io/no-more-slop/make/">reference library</a>.</p>
<h2>Layouts and sources</h2>""".replace('{line}',source_line).replace('{ready}',ready_line).replace('{title}',escape(title)).replace('{author}',escape(author)).replace('{source}',escape(source)) + ''.join(links) + '</html>').encode('utf8')
    archive=dest/(stem+'.zip')
    if build:
        for suffix in ['pptx','json','html']:
            name=stem+'.'+suffix
            (dest/name).write_bytes((folder/name).read_bytes())
        with ZipFile(archive,'w') as pack:
            for path,data in items.items():
                item=ZipInfo(path,(2026,1,1,0,0,0))
                item.external_attr=0o100644<<16
                method=ZIP_DEFLATED if path.endswith(('.html','.json')) else ZIP_STORED
                pack.writestr(item,data,compress_type=method)
    with ZipFile(archive) as pack:
        assert pack.testzip() is None and set(items)==set(pack.namelist())
        assert pack.read(title+'.mp4')==items[title+'.mp4']
        assert pack.read(title+'.pptx')==(dest/(stem+'.pptx')).read_bytes()
        assert json.loads(pack.read(title+'.json'))==json.loads(items[title+'.json'])
        for path in items:
            if path.endswith('.png'):
                assert unpack('>II',pack.read(path)[16:24])==(width,2400)
            elif path.endswith('.jpg'):
                assert jpeg_size(pack.read(path))==(width,2400)
    print(len(keys),'full-size posters, HTML, notes, deck, JSON, MP4 and ZIP passed.',flush=True)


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
        assert page.evaluate("document.documentElement.scrollWidth<=screen.width")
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


def check_poems(page,folder,offline=False):
    el=page.locator
    if not offline:
        page.goto(HOME)
    assert el('#print-grid a').count()==5
    el('#print-series a').nth(1).click()
    assert el('#print-grid a').count()==7
    assert el('#reel-source').get_attribute('href')=='https://www.instagram.com/reel/DhLlZLVxGcj/'
    el('#reel-share').click()
    assert page.evaluate('window.clip').endswith('?for=poster&series=poems')
    el('#print-grid a').first.click()
    el('#print-png:enabled').wait_for()
    def image():
        return page.evaluate("""async()=>{
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
            return document.getElementById('print-canvas').toDataURL('image/jpeg',.5)
        }""")
    for key in POEMS:
        el('#print-png:enabled').wait_for()
        assert 'poster='+key in page.url
        assert page.evaluate('document.documentElement.scrollWidth<=screen.width')
        renders=[]
        for button in el('#print-steps button').all():
            button.click()
            renders.append(image())
        assert len(set(renders))==3,key
        el('#poem-depth').uncheck()
        assert image()!=renders[-1], key
        el('#poem-depth').check()
        assert image()==renders[-1]
        el('#print-next').click()
    el('#print-png:enabled').wait_for()
    assert 'poster=close' in page.url
    original=image()
    for selector,value in [('level','33'),('fade','54'),('dots','11'),('warmth','0')]:
        el('#poem-'+selector).fill(value)
        assert image()!=original
        el('#print-reset').click()
        el('#print-png:enabled').wait_for()
        assert image()==original
    el('#poem-inset').uncheck()
    assert image()!=original
    el('#print-fields input').first.fill('TIDE')
    el('#print-fields textarea').first.fill('Private words')
    el('#print-prompt').click()
    prompt=page.evaluate('window.clip')
    assert 'Private words' in prompt and '1800 × 2400' in prompt and '@charles.unemployed' in prompt
    assert prompt.split('Before you finish, check these details')[1].count('\n- ')==9 and 'Touch target' not in prompt
    el('#reel-share').click()
    assert page.evaluate('window.clip')=='https://yoloizaac.github.io/no-more-slop/make/?for=poster&poster=close'
    el('#print-file').set_input_files(ROOT/'make/web/images/lake.webp')
    el('#print-credit').wait_for(state='hidden')
    el('#poem-brush').wait_for()
    plain=image()
    if page.viewport_size['width']<600:
        el('#print-fields input').first.focus()
    el('[data-tool=paint]').click()
    canvas=el('#print-canvas')
    box=canvas.bounding_box()
    assert box['y']>=0 and box['y']+box['height']<=page.viewport_size['height']+1
    x,y=box['x']+.5*box['width'],box['y']+.4*box['height']
    page.mouse.move(x-55,y)
    page.mouse.down()
    page.mouse.move(x+55,y,steps=9)
    page.mouse.up()
    painted=image()
    assert painted!=plain
    el('[data-tool=erase]').click()
    page.mouse.click(x,y)
    assert image()!=painted
    el('#stroke-undo').click()
    assert image()==painted
    el('#stroke-undo').click()
    assert image()==plain
    el('#print-save').click()
    el('#reel-study .back').click()
    el('#print-grid a').nth(6).wait_for()
    assert el('#print-grid a').count()==7
    el('#print-deck').click()
    page.wait_for_selector('#timeline button')
    assert page.evaluate("project.draft.beats.length===7 && !!project.draft.beats[0].photo")
    assert page.evaluate("project.draft.beats.every(b=>b.cue.includes('@charles.unemployed'))")
    if not offline:
        page.goto(HOST+'make/?tab=saved')
        el('.print-card a').first.click()
        el('#print-png:enabled').wait_for()
        assert 'poster=close' in page.url
        assert el('#print-name').inner_text()=='Close'
        page.goto(HOST+'make/?for=website&reel=DhLlZLVxGcj')
        assert el('#print-grid a').count()==7
        el('#print-play').click()
        el('#reel-find:enabled').wait_for()
        el('#reel-find').click()
        page.wait_for_function("document.getElementById('reel-progress').hidden",timeout=60000)
        assert el('#reel-frames li').count()==7
    print(page.viewport_size['width'], 'offline' if offline else 'online', 'seven poems, layers, brush, undo and handoff passed',flush=True)


def check_sheets(page,folder,offline,name):
    el=page.locator
    keys=SETS[name][1]
    author,credit=SOURCES[name]
    if not offline:
        page.goto(HOME)
    el('#print-series a').nth(list(SETS).index(name)).click()
    assert el('#print-series [aria-current=page]').get_attribute('href').endswith('series='+name)
    assert el('#print-grid a').count()==len(keys)
    assert el('#reel-source').get_attribute('href')=='https://www.instagram.com/'+credit
    assert author in el('#reel-source').inner_text()
    el('#reel-share').click()
    assert page.evaluate('window.clip').endswith('?for=poster&series='+name)
    assert page.evaluate('document.documentElement.scrollWidth<=screen.width')
    def image():
        return page.evaluate("""async()=>{
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
            return document.getElementById('print-canvas').toDataURL('image/jpeg',.5)
        }""")
    def reset():
        el('#print-reset').click()
        el('#print-png:enabled').wait_for()
        return image()
    el('#print-grid a').first.click()
    for key in keys:
        el('#print-png:enabled').wait_for()
        assert 'poster='+key in page.url
        assert page.evaluate('document.documentElement.scrollWidth<=screen.width'),key
        design=page.evaluate('id=>{const {steps,photo,controls}=posterKit.all.find(d=>d.id===id);return {steps,photo,controls}}',key)
        steps=design['steps']
        long=len(steps)>3
        renders=[]
        for n,step in enumerate(steps):
            if long:
                el('#print-step').fill(str(n+1))
            else:
                el('#print-steps button').nth(n).click()
            renders.append(image())
            assert el('#print-instruction').inner_text()==step
        assert len(set(renders))==len(steps),key
        assert el('#print-scrub').is_visible()==long and el('#print-steps').is_visible()!=long
        assert long==(name!='pairs')
        fields=el('#print-fields :is(input,textarea)')
        for n in range(fields.count()):
            before=image()
            fields.nth(n).fill('1/60' if fields.nth(n).input_value()=='1/2000' else 'New '+str(n))
            assert image()!=before,(key,n)
        el('#print-prompt').click()
        prompt=page.evaluate('window.clip')
        assert 'New 1' in prompt and '1800 × 2400' in prompt and author in prompt and '3:4' in prompt
        labels=el('.print-inks label').evaluate_all('all=>all.map(l=>l.firstChild.textContent)')
        assert labels==(['Title','Night','Window','Dither'] if name=='nights' else ['Paper','Ink','Accent','Grain'])
        assert (', '.join([labels[0],' and '.join(labels[1:3]).lower()])+' colours: #') in prompt
        el('#reel-share').click()
        assert page.evaluate('window.clip')=='https://yoloizaac.github.io/no-more-slop/make/?for=poster&poster='+key
        assert reset()==renders[-1],key
        dials=el('#print-dials input')
        assert dials.count()==len(design['controls'])
        for n in range(dials.count()):
            for end in ('min','max'):
                before=image()
                dials.nth(n).fill(dials.nth(n).get_attribute(end))
                assert image()!=before,(key,n,end)
        assert reset()==renders[-1],key
        assert el('#print-image').is_visible()==bool(design['photo'])
        if name=='pairs':
            assert el('#print-credit a').count()>=1 and el('#print-upload').is_hidden() and el('.print-crop').first.is_hidden()
        elif design['photo']:
            assert el('#print-credit a').count()==1
            el('#print-file').set_input_files(ROOT/'make/web/images/lake.webp')
            el('#print-credit').wait_for(state='hidden')
            own=image()
            assert own!=renders[-1],key
            el('#print-image input[type=range]').nth(2).fill('240')
            assert image()!=own,key
            assert reset()==renders[-1],key
        el('#print-next').click()
    el('#print-png:enabled').wait_for()
    assert 'poster='+keys[0] in page.url
    final=image()
    el('#print-replay').click()
    page.wait_for_function("document.getElementById('print-replay').textContent==='Replay build'")
    assert image()==final
    if name=='swiss':
        # Start, one symbol a character, the check and the stop. Each is 11 modules, the stop is 13.
        assert page.evaluate("[...press.bars('NO MORE SLOP 05')].reduce((n,d)=>n+ +d,0)")==11*17+13
    el('#print-fields :is(input,textarea)').first.fill('Private words')
    el('#print-save').click()
    el('#reel-study .back').click()
    el('#print-grid a').nth(len(keys)-1).wait_for()
    assert 'Edited' in el('#print-grid a').first.inner_text()
    el('#print-deck').click()
    page.wait_for_selector('#timeline button')
    beats=page.evaluate('project.draft.beats')
    assert len(beats)==len(keys) and beats[0]['photo'] and not beats[1]['photo']
    # Project files cut long text. Nothing here may reach the limit.
    assert all(author in b['cue'] and b['body'].endswith('.') for b in beats)
    if not offline:
        page.goto(HOST+'make/?tab=saved')
        el('.print-card a').first.click()
        el('#print-png:enabled').wait_for()
        assert 'poster='+keys[0] in page.url
        page.goto(gallery(name))
        el('#print-play').click()
        el('#reel-find:enabled').wait_for()
        el('#reel-find').click()
        page.wait_for_function("document.getElementById('reel-progress').hidden",timeout=60000)
        assert el('#reel-frames li').count()==len(keys)
    print(page.viewport_size['width'],'offline' if offline else 'online',name,'steps, fields, dials, photos, privacy and handoff passed',flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--build',action='store_true')
    parser.add_argument('--series',choices=SETS,default='studies')
    parser.add_argument('--poems',action='store_const',const='poems',dest='series',help='Same as --series poems')
    parser.add_argument('--output',type=Path)
    args=parser.parse_args()
    check={'studies':interact,'poems':check_poems}.get(args.series,partial(check_sheets,name=args.series))
    with TemporaryDirectory() as temp,sync_playwright() as pw:
        folder=args.output or Path(temp)
        folder.mkdir(exist_ok=True,parents=True)
        with pw.chromium.launch(channel='chrome',headless=True,args=['--mute-audio','--disable-gpu']) as browser:
            page,errors=local_page(browser,1440)
            page.set_default_timeout(30000)
            if args.build:
                build_art(page,args.series)
            package(page,folder,args.build,args.series)
            assert not errors,errors
            page.context.close()
            for width in [390,1440]:
                page,errors=local_page(browser,width)
                page.set_default_timeout(30000)
                check(page,folder,False)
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
                check(page,folder,True)
                assert not errors,errors
