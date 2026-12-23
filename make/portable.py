"""Build an offline copy from the same HTML and JS as the public reference picker.

Run with Python 3.11+. The optional --complete path includes the original MP4s.
"""
import argparse
import base64
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import urljoin
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED

HERE = Path(__file__).resolve().parent
WEB = HERE.parent
BASE = 'https://yoloizaac.github.io/no-more-slop/make/'
FONTS = WEB/'shared/fonts'
NAME = 'Reference library.html'


def read(path):
    return path.read_text(encoding='utf8')


def uri(path, mime):
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def images():
    files = [*HERE.glob('posters/*.webp'), *HERE.glob('prints/*.webp'), *WEB.glob('studio/previews/*.webp'),
             *HERE.glob('poems/*.webp'), *HERE.glob('swiss/*.webp'), *HERE.glob('pairs/*.webp'), *HERE.glob('nights/*.webp'), *HERE.glob('glass/*.webp'), *HERE.glob('audition/*.webp'), *HERE.glob('studies/*.webp'), *HERE.glob('web/images/*'), *HERE.glob('web/screens/*.webp'),
             *WEB.glob('stills/current/*/00.webp'), *WEB.glob('stills/current/pack-gallery/*.webp'),
             *WEB.glob('films/*/*.webp'), *WEB.glob('films/*/*.jpg')]
    for path in sorted(set(files)):
        relative = path.relative_to(HERE).as_posix() if path.is_relative_to(HERE) else '../'+path.relative_to(WEB).as_posix()
        yield relative, uri(path, 'image/jpeg' if path.suffix == '.jpg' else 'image/webp')
    for film in ['prints/poster-studies','poems/halftone-poems','swiss/neo-swiss-posters','pairs/style-pairs','nights/pixel-nights']:
        yield film+'.mp4', uri(HERE/(film+'.mp4'), 'video/mp4')
    # Website downloads embed their own fonts and licence so they work on their own.
    yield '../shared/fonts/OFL.txt', read(FONTS/'OFL.txt')
    for name in ['geist-var','geist-mono-var','bs-stencil-var','alegreya-sans-800','shrikhand-400','archivo-extra-condensed-900','courier-prime-700','bodoni-moda-850','bodoni-moda-400','alegreya-sans-500','archivo-condensed-850','courier-prime-400','chakra-petch-700','grenze-gotisch-800']:
        yield '../shared/fonts/'+name+'.woff2', uri(FONTS/(name+'.woff2'), 'font/woff2')


def pack(full=False):
    html = read(HERE/'index.html')
    assets = dict(images())
    data = json.dumps({'motion':full, 'assets':assets}, separators=(',',':'))
    fonts = re.sub(r'url\("fonts/([^"]+)"\)', lambda m: 'url("'+uri(FONTS/m[1],'font/woff2')+'")',read(WEB/'shared/type.css'))
    style = '<style>'+fonts+'\n'+read(HERE/'make.css')+'\n'+read(HERE/'prints/studio.css')+'\n'+read(HERE/'audition/style.css')+'\n'+read(HERE/'studies/style.css')+'</style>'
    html = re.sub(r'<link rel="stylesheet" href="[^"]+">', '', html)
    html = html.replace('</head>',style+'\n<script>window.referenceBundle='+data+'</script></head>')
    html = html.replace('href="../favicon.svg"','href="'+uri(WEB/'favicon.svg','image/svg+xml')+'"')
    html = html.replace('href="./" id="home"','href="#" id="home"')
    html = re.sub(r'<a id="portable"[^>]*>[^<]+</a>', '<a href="'+BASE+'">Online library ↗</a>',html)
    # All individual website files already work offline. Avoid a second copy of the ZIP.
    html = re.sub(r'<a [^>]*id="web-pack"[^>]*>[^<]+</a>', '', html)
    html = re.sub(r'<a id="print-pack"[^>]*>[^<]+</a>', '', html)
    html = re.sub(r'<a class="text-link" id="aud-sample"[^>]*>[^<]+</a>', '', html)
    html = html.replace('href="glass/"','href="'+BASE+'glass/"')
    html = re.sub(r'href="(\.\./[^"]*)"',lambda m:'href="'+urljoin(BASE,m[1])+'"',html)
    html = html.replace('</body>', '<!--\n'+escape(read(FONTS/'OFL.txt')).replace('--','- -')+'\n--></body>')

    def inline(match):
        path = (HERE/match[1].split('?')[0]).resolve()
        assert path.is_relative_to(WEB) and path.suffix == '.js'
        source = read(path)
        assert '</script' not in source.lower()
        return '<script>\n'+source+'\n</script>'

    html = re.sub(r'<script src="([^"]+)"></script>',inline,html)
    assert '<script src=' not in html and 'rel="stylesheet"' not in html
    assert 'file:///' not in html.lower() and 'C:\\Users\\' not in html
    return html.encode('utf8')


def output(path, full=False):
    html = pack(full)
    if path.suffix.lower()=='.html':
        if full:
            raise ValueError('A full edition needs a ZIP so the player can find the MP4s.')
        path.write_bytes(html)
    else:
        with ZipFile(path,'w') as bundle:
            def entry(name,data,method=ZIP_DEFLATED):
                item = ZipInfo(name, (2026,1,1,0,0,0))
                item.external_attr = 0o100644 << 16
                bundle.writestr(item, data, compress_type=method)
            entry(NAME, html)
            entry('Font licences.txt', (FONTS/'OFL.txt').read_bytes())
            if full:
                for film in ['aphelion','soundings']:
                    for cut in ['pair','clean']:
                        file = WEB/'films'/film/(cut+'.mp4')
                        entry(file.relative_to(WEB).as_posix(),file.read_bytes(),ZIP_STORED)
                for clip in ['last-bowl.mp4', 'pip.mp4']:
                    entry('audition/'+clip, (HERE/'audition'/clip).read_bytes(), ZIP_STORED)
                for name in ['four-studies.mp4', 'four-studies.pptx']:
                    entry('studies/'+name, (HERE/'studies'/name).read_bytes(), ZIP_STORED)
                entry('Film source.zip',(WEB/'films/source.zip').read_bytes(),ZIP_STORED)
                entry('Read me.txt',b'Extract the whole folder first, then open Reference library.html in Chrome or Edge. Keep the films, audition and studies folders beside the HTML file. The reference editor, shot plans, slides, original films and drawings work offline. Links to the main collection and the online editor open the website. Save your draft as a project file to move it to another browser.\n')
        with ZipFile(path) as z:
            assert z.testzip() is None and z.read(NAME)==html
    print(path.name, path.stat().st_size, 'bytes')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--complete',type=Path,help='Path for the full offline ZIP with MP4s')
    parser.add_argument('--html',type=Path,help='Optional stand-alone page without the MP4s')
    args=parser.parse_args()
    output(HERE/'offline.zip')
    if args.html:
        output(args.html)
    if args.complete:
        output(args.complete,True)
