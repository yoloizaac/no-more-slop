def check(page, show):
    text = lambda s: page.locator(s).text_content().strip()
    still = lambda s: page.evaluate("s=>new Promise(r=>{const c=document.querySelector(s);let a='',n=0;const t=()=>{const b=c.toDataURL('image/jpeg',.4);n=b===a?n+1:0;a=b;n>3?r(b):setTimeout(t,60)};t()})", s)
    def at(p):
        page.evaluate("p=>{const m=document.querySelector('#inside');scrollTo(0,p*(m.offsetHeight-innerHeight))}", p); page.wait_for_timeout(150); return still('#lens')
    # the lens comes apart, stops at each piece and goes back together
    show(0); whole = at(0); assert page.locator('#open').is_visible() and page.locator('#notes .on').count() == 0
    apart = at(.19); assert apart != whole and not page.locator('#open').is_visible()
    names = ['Front glass', 'Second glass', 'Third glass', 'Nine blades', 'Fourth glass', 'Fifth glass', 'Last glass']; seen = set()
    for n, name in enumerate(names):
        seen.add(at(.225 + .51 * n / 6 + (.002 if n < 6 else -.002))); assert page.locator('#notes .on b').all_text_contents() == [name], (name, page.locator('#notes .on b').all_text_contents())
    assert len(seen) == 7, 'some pieces look the same'
    at(.88); assert page.locator('#beam.on').count() == 1 and page.locator('#notes .on').count() == 0
    assert at(1) == whole, 'the lens does not go back together'
    # the ring: slider, buttons and keys all move the same blades
    show(1); wide, eye = still('#street'), still('#eye'); assert text('#stop') == 'f/1.2' and '1/2000' in text('#means')
    page.locator('#marks button', has_text='16').click(); page.wait_for_function("document.querySelector('#stop').textContent==='f/16'")
    assert still('#street') != wide and still('#eye') != eye and '1/11' in text('#means') and page.locator('#marks [aria-pressed=true]').text_content() == '16'
    page.locator('#ring').press('ArrowLeft'); page.wait_for_function("document.querySelector('#stop').textContent==='f/11'")
    page.locator('#ring').evaluate("e=>{e.value=0;e.dispatchEvent(new Event('input',{bubbles:true}))}"); assert text('#stop') == 'f/1.2' and still('#street') == wide
    # the order: one mount, one extra, one total
    show(2); page.locator('#mounts button').nth(2).click(); assert text('#works').startswith('Fits Z') and page.locator('#mounts [aria-pressed=true]').text_content() == 'Z'
    page.locator('#hood').check(); assert text('#total') == '$950'
    page.locator('.go').click(); assert text('#done') == 'One Fifty for Z cameras is held for you until Friday.'
    page.locator('#hood').uncheck(); assert text('#total') == '$890' and text('#done') == ''
