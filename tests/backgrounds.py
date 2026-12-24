"""Check the 22 backgrounds: every drawing, the tools, contrast in six colours, full screen, saving, your own photo, the copied pages and less motion.

With --write it only saves each copied page in backgrounds/code/, for programs that cannot press a button."""
import base64
import os
import re
import sys

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

SITE = 'https://yoloizaac.github.io/no-more-slop/'
COLOURS = ('#4a7bd0', '#c2455a', '#f6d04d', '#20242c', '#f4f1ea')
WORDS = 'Doors open at seven'
CARD = 'backgroundPage.cards.find(c=>c.id===i)'
CODE = ROOT / 'backgrounds/code'

# What a card shows: how many colours it has when it is 48 by 27 dots, a fingerprint, its words and how readable they are.
# margin is what the page measured, seen is a second measurement made here. 1 is just enough: 3 to 1 for large words and 4.5 to 1 for small ones.
LOOK = """i=>{
  const c=%s,m=c.mount,sheet=(w,h)=>{const s=document.createElement('canvas');s.width=w;s.height=h;return s.getContext('2d',{willReadFrequently:true})},g=sheet(48,27)
  for(const v of c.querySelectorAll('.scene img,.scene canvas'))g.drawImage(v,0,0,48,27)
  const d=g.getImageData(0,0,48,27).data,all=new Set;for(let n=0;n<d.length;n+=4)all.add(d[n]<<16|d[n+1]<<8|d[n+2])
  const r=m.result,out={flat:!!m.flat,colours:all.size,print:d.reduce((a,v)=>(a*31+v)|0,7)};if(!r)return out
  const need=n=>r.blocks[n].kind==='head'?3:4.5;out.margin=Math.min(...r.picks.map((p,n)=>p.low/need(n)));out.words=r.blocks[0].lines.map(l=>l.text).join(' ');out.small=r.blocks.slice(1).flatMap(b=>b.lines.map(l=>l.text)).join(' ');out.shade=r.much;out.seen=99
  if(r.much)return out
  // The second measurement: in every patch of 8 by 8 dots, compare a word with the picture right beside it.
  const [low,top]=c.querySelectorAll('.scene canvas'),w=low.width,h=low.height,read=v=>{const s=sheet(w,h);s.drawImage(v,0,0);return s.getImageData(0,0,w,h).data},under=read(low),over=read(top),f=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},light=(r,g,b)=>.2126*f(r)+.7152*f(g)+.0722*f(b)
  r.blocks.forEach((b,n)=>{const y=light(...[1,3,5].map(k=>parseInt(r.picks[n].ink.slice(k,k+2),16)))
    for(const {box:[x0,y0,x1,y1]} of b.lines)for(let y8=Math.max(0,y0|0);y8<Math.min(h-8,y1);y8+=8)for(let x8=Math.max(0,x0|0);x8<Math.min(w-8,x1);x8+=8){
      let word=0,count=0,sum=[0,0,0];for(let j=y8;j<y8+8;j++)for(let i=x8;i<x8+8;i++){const o=(j*w+i)*4;if(over[o+3]>200)word++;else if(over[o+3]<9){count++;for(let k=0;k<3;k++)sum[k]+=under[o+k]}}
      if(word<4||count<8)continue;const z=light(...sum.map(v=>v/count));out.seen=Math.min(out.seen,(Math.max(y,z)+.05)/(Math.min(y,z)+.05)/need(n))}})
  return out
}""" % CARD


def start(browser, width):
    """Firefox has no phone mode, so it gets a narrow window instead."""
    if browser.browser_type.name == 'firefox' and 'new_context' not in vars(browser):
        make = browser.new_context
        browser.new_context = lambda is_mobile=False, **kw: make(**kw)
    page, errors = local_page(browser, width)
    page.set_default_timeout(60000)
    page.goto(HOST + 'backgrounds/')
    return page, errors


def draw(page, name):
    """Scroll to a card, wait until it is drawn and look at it. Firefox can jump back to the field that was just filled, so it scrolls until the card is there."""
    page.evaluate("i=>document.getElementById(i).scrollIntoView({block:'center',behavior:'instant'})", name)
    page.wait_for_function(f"""i=>{{const c={CARD},m=c.mount,r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)c.scrollIntoView({{block:'center',behavior:'instant'}})
        return m.count&&!m.dirty&&!m.typed}}""", arg=name)
    return page.evaluate(LOOK, name)


weakest = []


def readable(look, *where):
    if not look['flat']:
        weakest.append((round(look['margin'], 2), *where))
    assert look['flat'] or look['margin'] >= 1 and look['seen'] >= .95, (where, look['margin'], look['seen'])


def picture(page, data, kind='jpeg'):
    """The size of a picture and how many colours are in it. One flat colour gives 1."""
    return page.evaluate("""async src=>{const i=new Image;i.src=src;await i.decode();let s=i,c,g
        // Halving it again and again mixes neighbours in every browser. One big step only picks a few dots in WebKit.
        for(let w=1024;w>=64;w/=2){c=document.createElement('canvas');c.width=w;c.height=w*9/16;g=c.getContext('2d');g.drawImage(s,0,0,c.width,c.height);s=c}
        const d=g.getImageData(0,0,64,36).data,all=new Set;for(let n=0;n<d.length;n+=4)all.add(d[n]<<16|d[n+1]<<8|d[n+2]);return [i.naturalWidth,i.naturalHeight,all.size]}""",
                         f'data:image/{kind};base64,' + base64.b64encode(data).decode())


def tools(page, names, width):
    """Headline, colour, hidden words and search change every card, and the words stay readable."""
    first = {}
    for name in names:
        first[name] = look = draw(page, name)
        # A card in its own colours can be read as it is. A shade here means that this browser measures it wrong.
        assert look['colours'] > 40 and not look.get('shade'), (name, look)
        readable(look, name, 'own colours')
        # The page scrolls down through all cards here, so this also finds one that is too wide.
        assert page.evaluate('document.documentElement.scrollWidth') <= width, name
    flat = {n for n in names if first[n]['flat']}

    page.locator('#say').fill(WORDS)
    for name in set(names) - flat:
        look = draw(page, name)
        assert look['words'].lower() == WORDS.lower() and look['print'] != first[name]['print'], (name, look['words'])
        readable(look, name, WORDS)
    page.locator('#say').fill('')

    pictures = {n: {first[n]['print']} for n in names}
    for colour in COLOURS:
        page.locator('#dye').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}", colour)
        for name in set(names) - flat:
            look = draw(page, name)
            readable(look, name, colour)
            assert look['colours'] > 30, (name, colour, look['colours'])
            pictures[name].add(look['print'])
    assert all(len(pictures[n]) == 1 + len(COLOURS) for n in set(names) - flat), {n: len(p) for n, p in pictures.items()}
    page.locator('#undye').click()
    assert page.locator('#undye').is_hidden()

    page.locator('#hush').click()
    assert page.locator('#hush').inner_text() == 'Show words'
    for name in ([n for n in names if n not in flat])[:3]:
        assert 'words' not in draw(page, name)
    page.locator('#hush').click()
    back = draw(page, names[0])
    assert back['print'] == first[names[0]]['print']

    page.locator('#find').fill('zebra')
    assert page.locator('#none').is_visible() and not page.locator('article:visible').count()
    page.locator('#find').fill('surfing')
    assert page.locator('article:visible').evaluate_all('l=>l.map(a=>a.id)') == ['water']
    for word in ('museum', 'photo', 'sign 23', ''):
        page.locator('#find').fill(word)
        full_rows(page)
        # The list on the left shows the same groups as the page.
        assert page.evaluate("(s=>s('#side>a:not([hidden])').map(a=>a.hash.slice(1)).join()===s('.group:not([hidden])').map(g=>g.id).join())(q=>[...document.querySelectorAll(q)])"), word
    assert page.locator('article:visible').count() == 22
    return flat


def full_rows(page):
    """No card stands alone beside an empty space."""
    alone = page.evaluate("""()=>innerWidth<901?[]:[...document.querySelectorAll('.grid')].flatMap(g=>{const all=[...g.querySelectorAll('article:not([hidden])')],row=a=>Math.round(a.getBoundingClientRect().top)
        return all.filter(a=>!a.classList.contains('wide')&&all.filter(b=>row(b)===row(a)).length!==2).map(a=>a.id)})""")
    assert not alone, alone


def photo(page, names):
    """A picture from your device goes into the cards that can hold one, stays on the device and comes out again."""
    own = page.evaluate('backgroundPage.cards.filter(c=>c.own&&!c.mount.flat).map(c=>c.id)')
    before = {n: draw(page, n)['print'] for n in own}
    page.locator('#file').set_input_files(ROOT / 'terms/cover.jpg')
    page.wait_for_selector('#note:not([hidden])')
    assert page.locator('#note').inner_text().startswith(f'Your photo is in {len(own)} of the 22.')
    for name in own:
        look = draw(page, name)
        assert look['print'] != before[name] and look['colours'] > 30, name
        readable(look, name, 'own photo')
        # Nobody is named as the maker of your picture.
        assert not page.locator(f'#{name} .from:visible').count() and not re.search(r'\d{4}|Egypt', look['small']), (name, look['small'])
    page.locator('#note button').click()
    assert page.locator('article:visible').count() == len(own)
    full_rows(page)
    page.locator('#photo').click()
    assert page.locator('article:visible').count() == 22 and page.locator('#note').is_hidden()
    assert draw(page, own[-1])['print'] == before[own[-1]]
    # A drawing without a size still has one here, and of two photos picked quickly the last one stays.
    page.locator('#file').set_input_files({'name': 'plain.svg', 'mimeType': 'image/svg+xml', 'buffer': b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 5"><rect width="8" height="5" fill="#0a7"/></svg>'})
    page.wait_for_function('backgroundPage.state.photo?.width>99&&backgroundPage.state.photo.height>99')
    page.locator('#photo').click()
    page.evaluate("""async()=>{
        const input=document.querySelector('#file'),big=await (await fetch('../terms/cover.jpg')).blob()
        const small=await new Promise(r=>Object.assign(document.createElement('canvas'),{width:40,height:30}).toBlob(r))
        for(const [blob,name] of [[big,'a.jpg'],[small,'b.png']]){const box=new DataTransfer;box.items.add(new File([blob],name,{type:blob.type}));input.files=box.files;input.dispatchEvent(new Event('change'))}
    }""")
    page.wait_for_timeout(1500)
    assert page.evaluate('[backgroundPage.state.photo.width,backgroundPage.state.photo.height]') == [40, 30]
    page.locator('#photo').click()
    page.locator('#file').set_input_files({'name': 'notes.txt', 'mimeType': 'text/plain', 'buffer': b'not a picture'})
    page.wait_for_selector('#note:not([hidden])')
    assert 'cannot open' in page.locator('#note').inner_text()


def screen(page, names):
    """Full screen works with a keyboard only and gives the place back."""
    draw(page, names[0])
    page.locator(f'#{names[0]} .fill').focus()
    page.keyboard.press('Enter')
    title = page.locator('#full b')
    page.wait_for_selector('#full[open] #stage > div')
    said, places = [], set()
    for key in ('', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowLeft', 'ArrowLeft'):
        if key:
            page.keyboard.press(key)
        page.wait_for_function("document.querySelector('#stage [data-drawn], #stage img')||document.querySelector('#stage > div').dataset.drawn")
        said.append(title.inner_text())
        # The arrow keys go on working from every button.
        if page.locator('#full .save').is_visible():
            page.locator('#full .save').focus()
        places.add(page.locator('#full .next').bounding_box()['x'])
    # The buttons stay under your finger, whatever the name is, and nothing sticks out of the strip.
    assert len(places) == 1 and page.evaluate("(s=>s.scrollWidth<=s.clientWidth)(document.querySelector('.strip'))"), places
    list_ = page.evaluate('backgrounds.map(b=>b.name)')
    assert said == [list_[n] for n in (0, 1, 2, 1, 0, -1)], said
    assert page.evaluate("(b=>b.width>=innerWidth-1&&b.height>=innerHeight-1)(document.querySelector('#stage').getBoundingClientRect())")
    page.keyboard.press('Escape')
    page.wait_for_selector('#full:not([open])', state='attached')
    page.wait_for_function("i=>document.activeElement.closest('article')?.id===i&&document.activeElement.matches('.fill')", arg=names[-1])


def save(page, name):
    """A saved picture has the size it promises."""
    draw(page, name)
    for button, size in (('Save wide', [1920, 1080]), ('Save tall', [1080, 1920])):
        with page.expect_download() as download:
            page.locator('#' + name).get_by_role('button', name=button).click()
        assert download.value.suggested_filename == f'{name}-{size[0]}x{size[1]}.jpg'
        with open(download.value.path(), 'rb') as file:
            *got, colours = picture(page, file.read())
        assert got == size and colours > 40, (name, got, colours)


def copies(page, names):
    """The copied pages and prompts, taken from the buttons."""
    codes = {}
    for name in names:
        draw(page, name)
        card = page.locator('#' + name)
        card.get_by_role('button', name='Copy prompt').click()
        text = page.evaluate('window.clip')
        assert card.locator('h3').inner_text() in text and HOST not in text and 'undefined' not in text, name
        card.get_by_role('button', name='Copy code').click()
        codes[name] = page.evaluate('window.clip')
        assert codes[name].startswith('<!doctype html>') and 'undefined' not in codes[name].split('<script>')[0], name
        assert f"<title>{card.locator('h3').inner_text()}</title>" in codes[name], name
    return codes


def write(browser):
    page, errors = start(browser, 1440)
    CODE.mkdir(exist_ok=True)
    for name, code in copies(page, page.evaluate('backgrounds.map(b=>b.id)')).items():
        (CODE / f'{name}.html').write_text(code, encoding='utf8', newline='\n')
    assert not errors, errors
    page.context.close()


def finished(codes):
    """The saved pages say the same as the buttons."""
    saved = {f.stem: f.read_text(encoding='utf8') for f in CODE.glob('*.html')}
    old = sorted(n for n in saved.keys() | codes.keys() if saved.get(n) != codes.get(n))
    assert not old, (old, 'save them again with --write')


def alone(browser, codes, width, height):
    """Every copied page draws its picture in an empty page. It may ask this library for one photo and one typeface, nothing else."""
    for name, code in codes.items():
        context = browser.new_context(viewport={'width': width, 'height': height}, reduced_motion='reduce')
        page, bad = context.new_page(), []
        page.on('pageerror', lambda e: bad.append(str(e)))

        def route(request):
            url = request.request.url
            if url == 'https://alone.invalid/':
                return request.fulfill(body=code, content_type='text/html')
            if url.startswith(SITE) and (ROOT / url[len(SITE):]).is_file():
                return request.fulfill(path=ROOT / url[len(SITE):], headers={'Access-Control-Allow-Origin': '*'})
            if not url.endswith('favicon.ico'):
                bad.append(url[:150])
            request.abort()

        page.route('**/*', route)
        page.goto('https://alone.invalid/')
        page.evaluate('document.fonts.ready')
        gl = page.evaluate("!!document.createElement('canvas').getContext('webgl')")
        colours = 0
        for _ in range(40):
            page.wait_for_timeout(150)
            colours = picture(page, page.screenshot(), 'png')[2]
            if colours > 60 or not gl and 'webgl' in code and colours > 1:
                break
        assert colours > (60 if gl or 'webgl' not in code else 1), (name, colours)
        # The headline stays inside the screen.
        box = page.locator('h1').bounding_box()
        assert box['x'] >= 0 and box['x'] + box['width'] <= width and box['y'] >= 0 and box['y'] + box['height'] <= height, (name, box)
        assert page.evaluate("(h=>h.scrollWidth<=h.clientWidth+1)(document.querySelector('h1'))"), name
        assert not bad, (name, bad)
        context.close()


def check(browser, width):
    page, errors = start(browser, width)
    names = page.evaluate('backgrounds.map(b=>b.id)')
    assert page.locator('article').count() == len(set(names)) == 22
    assert set(names) == set(page.evaluate('Object.keys(backgroundScenes)'))
    flat = tools(page, names, width)
    # Nothing in the words that a person would not type, and no mark that gives a machine away.
    text = page.locator('main').inner_text() + page.locator('footer').inner_text()
    assert not re.search('[\u2013\u2014;]', text), re.findall('.{20}[\u2013\u2014;].{20}', text)
    photo(page, names)
    screen(page, names)
    drawn = [n for n in ('halftone', 'felt') if n not in flat]
    for name in drawn:
        save(page, name)
    codes = copies(page, names)
    assert not errors, errors
    page.context.close()
    return codes, flat


def fits(browser, width):
    """Nothing is wider than the screen."""
    page, errors = start(browser, width)
    for name in page.evaluate('backgrounds.map(b=>b.id)'):
        draw(page, name)
        assert page.evaluate('document.documentElement.scrollWidth') <= width, (width, name)
    assert not errors, errors
    page.context.close()


def moving(browser):
    """Water moves while you look at it, stops when it leaves the screen and holds still for people who ask for that."""
    page, errors = start(browser, 1280)
    if page.evaluate("backgroundPage.cards.find(c=>c.id==='water').mount.flat"):
        return page.context.close()
    time = lambda i='water': page.evaluate(f'i=>{CARD}.mount.time', i)
    draw(page, 'water')
    was = time()
    page.wait_for_timeout(700)
    assert time() == was, 'it moves although less motion was asked for'
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_function(f"([i,t])=>{CARD}.mount.time>t", arg=['water', was])
    draw(page, 'painting')
    page.wait_for_timeout(300)
    was = time()
    page.wait_for_timeout(700)
    assert time() == was, 'it moves while nobody can see it'
    assert not errors, errors
    page.context.close()


def without(browser):
    """No graphics chip: the finished pictures take over and nothing breaks."""
    page, errors = start(browser, 1280)
    page.add_init_script("HTMLCanvasElement.prototype.getContext=(old=>function(kind,...more){return /webgl/.test(kind)?null:old.call(this,kind,...more)})(HTMLCanvasElement.prototype.getContext)")
    page.reload()
    looks = [draw(page, n) for n in page.evaluate('backgrounds.map(b=>b.id)')]
    assert sum(l['flat'] for l in looks) == page.evaluate('Object.values(backgroundScenes).filter(s=>s.glsl).length') > 5
    assert all(l['colours'] > 40 for l in looks)
    assert page.locator('#water').get_by_role('button', name='Save wide').is_hidden()
    assert not errors, errors
    page.context.close()


def files(browser):
    """The pictures that other pages use."""
    page, errors = start(browser, 1280)
    sizes = page.evaluate("""()=>Promise.all([...backgrounds.map(b=>'shots/'+b.id+'.webp'),'cover.jpg'].map(async src=>{const i=new Image;i.src=src;await i.decode();return i.naturalWidth+'x'+i.naturalHeight}))""")
    assert sizes == ['640x360'] * 22 + ['1200x630'], sizes
    listed = (ROOT / 'backgrounds/pictures/SOURCES.md').read_text(encoding='utf8')
    assert all(f'`{f.name}`' in listed for f in (ROOT / 'backgrounds/pictures').glob('*.webp'))
    total = sum(f.stat().st_size for f in (ROOT / 'backgrounds').rglob('*') if f.is_file())
    assert total < 4e6, total
    assert not errors, errors
    page.context.close()
    return total


if __name__ == '__main__':
    with sync_playwright() as p:
        for name in [a for a in sys.argv[1:] if a != '--write'] or ['chrome']:
            if name == 'chrome':
                path = os.getenv('CHROMIUM_PATH')
                browser = p.chromium.launch(**({'executable_path': path} if path else {'channel': 'chrome'}), args=['--mute-audio', '--enable-unsafe-swiftshader'] + ['--no-sandbox'] * bool(path))
            else:
                browser = getattr(p, name).launch()
            if '--write' in sys.argv:
                write(browser)
                print('saved', len(list(CODE.glob('*.html'))), 'pages in backgrounds/code/')
                break
            print('pictures, sources and a folder of', round(files(browser) / 1e6, 2), 'MB', flush=True)
            for width in (1440, 390):
                codes, flat = check(browser, width)
                print('all 22 backgrounds work at', width, 'in', name + (f', {len(flat)} of them as finished pictures' if flat else ''), flush=True)
                print('weakest words, where 1 is just enough:', *sorted(weakest)[:3], flush=True)
                weakest.clear()
                if name == 'chrome' and width == 1440:
                    finished(codes)
                    print('the saved pages match the buttons', flush=True)
                # A copied page has to work in any shape: a laptop, a low banner, a phone and a squarish window.
                for shape in ((960, 540), (1200, 400)) if width > 500 else ((390, 844), (800, 640)):
                    alone(browser, codes, *shape)
                    print('and every copied page draws on its own at', *shape, flush=True)
            for width in (768, 320):
                fits(browser, width)
                print('nothing is too wide at', width, flush=True)
            moving(browser)
            without(browser)
            print('they stop off screen and for less motion, and show finished pictures without a graphics chip', flush=True)
            browser.close()
