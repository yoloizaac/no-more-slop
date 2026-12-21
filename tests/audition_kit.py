"""Rebuild the Style Audition examples from the browser editor with python tests/audition_kit.py.

Uses the Chrome/Playwright setup from tests/make.py. Set --output to stage
a review copy. No external services or source uploads are involved.
"""
import argparse
import base64
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED

from playwright.sync_api import sync_playwright
from audition import ROOT, LAB, local_page, save

SITE = ROOT / 'make/audition'
FONTS = ROOT / 'shared/fonts'


def make_assets(browser, output):
    def open_tool(tool):
        page, errors = local_page(browser, 1440)
        page.goto(LAB + '&tool=' + tool)
        page.wait_for_selector('#aud-tools [aria-pressed=true]')
        return page, errors

    def export(button, stem, options):
        page.locator('#' + button).click()
        page.wait_for_selector('#timeline button')
        page.locator('#export').click()
        page.wait_for_selector('#files[open]')
        for option, ext in options.items():
            path = save(page, '#' + option, output / (stem + '.' + ext))
            print(path.name, path.stat().st_size, 'bytes', flush=True)
        assert not errors, errors
        page.context.close()

    page, errors = open_tool('styles')
    ideas = []
    for i, name in enumerate(page.evaluate('directions.ids')):
        page.locator('#style-picker button').nth(i).click()
        page.locator('#aud-time').evaluate("""(slider,i)=>{
          slider.value=directions.covers[i]*1000
          slider.dispatchEvent(new Event('input'))
        }""", i)
        page.locator('#aud-copy').click()
        title = page.locator('#aud-title').text_content()
        ideas.append(f'{i+1:02}   {title}\n' + page.evaluate('window.clip'))
        save(page, '#aud-png', output / f'{i+1:02}-{name}.png')
        image = page.evaluate("""i=>{
          const c=document.createElement('canvas')
          c.width=960;c.height=540
          directions.draw(c,i,directions.covers[i])
          return c.toDataURL('image/webp',.92).split(',')[1]
        }""", i)
        (output / (name + '.webp')).write_bytes(base64.b64decode(image))
    (output/'Directing notes.txt').write_text('\n\n\n'.join(ideas)+'\n', encoding='utf8')
    save(page, '#aud-pdf', output / 'last-bowl.pdf')
    export('aud-all', 'last-bowl', dict(save='json', pptx='pptx', plan='html'))

    page, errors = open_tool('judge')
    export('judge-use', 'pitch', dict(save='json', pptx='pptx', script='srt'))
    page, errors = open_tool('styles')
    page.locator('#brief-edit').click()
    page.locator('#brief-example').click()
    page.locator('#brief-submit').click()
    export('aud-all', 'relay', dict(save='json', pptx='pptx'))
    page, errors = open_tool('director')
    page.wait_for_selector('#director-frames button')
    save(page, '#director-movie', output / 'pip.mp4', timeout=240000)
    export('director-use', 'pip', dict(save='json'))
    page, errors = open_tool('styles')
    export('aud-film', 'full-frame', dict(save='json', video='mp4'))
    (output/'full-frame.mp4').rename(output/'last-bowl.mp4')


def package(output):
    # Start here works straight from an extracted ZIP. Public scene links
    # still point to the corresponding view on the website.
    html = (SITE/'index.html').read_text(encoding='utf8')
    html = html.replace('../../shared/type.css', 'shared/type.css').replace('../../favicon.svg', 'favicon.svg')
    html = html.replace('href="last-bowl.zip" download id="kit">Full kit',
                        'href="pitch.pptx" download id="kit">30-second pitch')
    html = html.replace('</section>', '''</section>
 <section>
  <div><h2>Try the other examples.</h2>
   <p>Open any project JSON in the editor. Relay uses a help desk brief. The Pip film follows an orange across three screenshots. The pitch includes timed captions for rehearsal.</p>
  </div>
  <div class="links">
   <a href="relay.pptx" download>Relay slides</a><a href="relay.json" download>Relay JSON</a>
   <a href="pip.mp4" download>Pip film</a><a href="pip.json" download>Pip JSON</a>
   <a href="pitch.srt" download>Captions</a><a href="pitch.json" download>Pitch JSON</a>
   <a href="Directing%20notes.txt" download>Six prompts</a><a href="full-frame.json" download>Film JSON</a>
  </div>
 </section>''')
    frames = sorted(output.glob('??-*.png'))
    assert len(frames) == 6
    for frame in frames:
        html = html.replace(frame.stem[3:] + '.webp', 'Frames/' + frame.name)
    with ZipFile(output/'last-bowl.zip', 'w', compression=ZIP_DEFLATED) as kit:
        kit.writestr('Start here.html', html.encode('utf8'))
        for f in frames:
            kit.write(f, 'Frames/'+f.name)
        for ext in ('html', 'json', 'mp4', 'pdf', 'pptx'):
            f = output / ('last-bowl.'+ext)
            kit.write(f, f.name, ZIP_STORED if ext == 'mp4' else ZIP_DEFLATED)
        for name in ('pitch.pptx', 'pitch.json', 'pitch.srt', 'pip.mp4', 'pip.json', 'relay.pptx',
                     'relay.json', 'full-frame.json', 'Directing notes.txt'):
            kit.write(output / name, name, ZIP_STORED if name == 'pip.mp4' else ZIP_DEFLATED)
        for f in (ROOT/'favicon.svg', FONTS.parent/'type.css', FONTS/'OFL.txt',
                  FONTS/'geist-var.woff2', FONTS/'geist-mono-var.woff2'):
            kit.write(f, f.relative_to(ROOT).as_posix())
    with ZipFile(output/'last-bowl.zip') as kit:
        assert kit.testzip() is None


def build(dest):
    with TemporaryDirectory() as td, sync_playwright() as pw:
        tmp = Path(td)
        with pw.chromium.launch(channel='chrome', headless=True, args=['--mute-audio', '--disable-gpu']) as browser:
            make_assets(browser, tmp)
        package(tmp)
        dest.mkdir(exist_ok=True, parents=True)
        for f in [*tmp.glob('*.webp'), *tmp.glob('last-bowl.*'), tmp/'pip.mp4']:
            shutil.copyfile(f, dest/f.name)
        print('Verified and copied sample files to', dest, flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=SITE)
    build(parser.parse_args().output)
