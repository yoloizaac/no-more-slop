"""Exercise Studio exports in local Chrome, then check the downloaded media."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import subprocess
import tempfile

URL = (Path(__file__).resolve().parents[1] / 'studio/index.html').as_uri()


def verify_movie(path, resolution, seconds, exact):
    probe = subprocess.check_output(['ffprobe', '-v', 'error', '-count_frames', '-show_streams',
                                     '-of', 'json', str(path)])
    video, = json.loads(probe)['streams']
    assert (video['width'], video['height']) == resolution, video
    if exact:
        assert video['codec_name'] == 'h264' and video['r_frame_rate'] == '30/1'
        assert int(video['nb_read_frames']) == seconds * 30 and float(video['duration']) == seconds
        raw = path.read_bytes()
        assert raw.index(b'moov') < raw.index(b'mdat')
    else:
        assert int(video['nb_read_frames']) > 1
    subprocess.run(['ffmpeg', '-v', 'error', '-xerror', '-i', str(path), '-fps_mode', 'passthrough',
                    '-enc_time_base', 'demux', '-f', 'null', '-'], check=True)
    print(path.name, resolution, video['nb_read_frames'], 'frames decoded', flush=True)


def check(browser, exact=True):
    page = browser.new_page(offline=True, viewport={'width':1280, 'height':900}, accept_downloads=True)
    if not exact:
        page.add_init_script("Object.defineProperty(window,'VideoEncoder',{value:undefined})")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>window.clip=v}})")
    page.goto(URL)
    page.evaluate('studio.ready')
    page.set_default_timeout(30000)
    page.locator('#art').select_option('cube')
    page.locator('#format').select_option('vertical')
    page.locator('#time').fill('375')
    page.locator('#view').fill('71')
    page.locator('#title').fill('Two turns')
    page.locator('#share').click()
    link = page.evaluate('window.clip')
    assert '#art=cube' in link and 'view=71' in link and 'time=375' in link
    page.goto(URL + '#' + link.split('#', 1)[1])
    page.reload()
    page.evaluate('studio.ready')
    assert page.evaluate("studio.state.title==='Two turns' && studio.time===.375 && studio.state.format==='vertical'")
    page.locator('#ink').evaluate("e=>{e.value=studio.state.paper;e.dispatchEvent(new Event('input'))}")
    page.locator('#fix').click()
    assert page.evaluate('contrast(studio.state.ink,studio.state.paper)>=4.5')
    page.locator('#export').click()
    page.locator('#clip').click()
    page.locator('#cancel').click()
    page.wait_for_function("document.querySelector('#export-status').textContent.includes('cancelled')")
    assert not page.locator('#download').is_visible()
    page.locator('#close').click()
    jobs = [('cube','vertical', (1080,1920), 6), ('fold','square', (1080,1080), 3),
            ('book','classic', (1440,1080), 10), ('relief','wide', (1920,1080), 3)]
    if not exact:
        jobs = [('camera','wide', (1280,720), 3)]
    with tempfile.TemporaryDirectory() as output:
        for key, shape, resolution, seconds in jobs:
            page.locator('#art').select_option(key)
            page.locator('#format').select_option(shape)
            page.locator('#duration').select_option(str(seconds))
            page.locator('#export').click()
            assert ('30 fps' in page.locator('#clip').text_content()) == exact
            with page.expect_download(timeout=180000) as dl:
                page.locator('#clip').click()
            target = Path(output) / dl.value.suggested_filename
            dl.value.save_as(target)
            verify_movie(target, resolution, seconds, exact)
            page.locator('#close').click()
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        with pw.chromium.launch(channel='chrome', headless=True, args=['--disable-gpu','--mute-audio']) as browser:
            check(browser)
            check(browser, exact=False)
