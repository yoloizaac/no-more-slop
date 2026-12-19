// The nine documents share one fixed-size stage. Hooks own the art and the player owns navigation.
;(() => {
  const params = new URLSearchParams(location.search)
  const PRINT = params.has('print') || params.has('capture')
  const REDUCE = params.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches
  const hooks = {}, stepOf = {}
  let slides = [], cur = -1, seqTimers = []
  const stopSeq = () => { seqTimers.forEach(clearTimeout); seqTimers = [] }
  document.documentElement.classList.toggle('still', REDUCE)
  if (PRINT) document.documentElement.classList.add('print')

  /* ---------- marker: a hand-drawn loop fitted to the phrase's ink ---------- */
  const NS = 'http://www.w3.org/2000/svg'
  const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const smooth = p => {
    const f = n => n.toFixed(1)
    let d = `M${f(p[0][0])} ${f(p[0][1])}`
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c
      d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`
    }
    return d
  }
  const GAP = 20
  const ctx2d = document.createElement('canvas').getContext('2d')
  function inkOf(m) {
    const cs = getComputedStyle(m), t = m.textContent
    ctx2d.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    ctx2d.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing
    const probe = document.createElement('i')
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
    m.appendChild(probe); const base = probe.offsetTop; probe.remove()
    const boxes = []
    for (let i = 0; i < t.length; i++) {
      if (/\s/.test(t[i])) continue
      const x0 = ctx2d.measureText(t.slice(0, i)).width, g = ctx2d.measureText(t[i])
      boxes.push([x0 - g.actualBoundingBoxLeft, base - g.actualBoundingBoxAscent, x0 + g.actualBoundingBoxRight, base + g.actualBoundingBoxDescent])
    }
    const desc = ctx2d.measureText('gjpqy').actualBoundingBoxDescent
    return { boxes, base, desc, fs: parseFloat(cs.fontSize), lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.1, ws: ctx2d.measureText(' ').width }
  }
  function drawMark(m, seed) {
    m.querySelector(':scope>svg')?.remove()
    m.style.margin = ''
    if (!m.offsetWidth) return
    const { boxes, base, desc, fs, lh, ws } = inkOf(m)
    if (!boxes.length) return
    const R = rng(seed * 97 + 5), sw = Math.max(5, Math.min(10, fs * .085)), pad = GAP + sw / 2 + 2
    const x0 = Math.min(...boxes.map(b => b[0])), y0 = Math.min(...boxes.map(b => b[1])), x1 = Math.max(...boxes.map(b => b[2])), y1 = Math.max(...boxes.map(b => b[3]))
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, e = .5, q = 2 / e
    const A0 = (x1 - x0) / 2 + pad, B0 = (y1 - y0) / 2 + pad, d = pad * .7071
    const tests = boxes.flatMap(b => [[b[0] - pad, b[1]], [b[0] - pad, b[3]], [b[2] + pad, b[1]], [b[2] + pad, b[3]], [b[0], b[1] - pad], [b[2], b[1] - pad], [b[0], b[3] + pad], [b[2], b[3] + pad],
      [b[0] - d, b[1] - d], [b[2] + d, b[1] - d], [b[0] - d, b[3] + d], [b[2] + d, b[3] + d]])
    const inside = (A, B, tilt) => tests.every(([x, y]) => {
      const dx = x - cx, dy = y - cy, u = dx * Math.cos(tilt) + dy * Math.sin(tilt), v = -dx * Math.sin(tilt) + dy * Math.cos(tilt)
      return Math.abs(u / A) ** q + Math.abs(v / B) ** q <= .95 ** q
    })
    let rx = A0 * 2, ry = B0 * 2, tilt = 0, best = Infinity
    for (let t = -.09; t <= .001; t += .015) for (let b = 1; b <= 2.2; b += .02) {
      let lo = 1, hi = 3
      if (!inside(A0 * hi, B0 * b, t)) continue
      for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; inside(A0 * mid, B0 * b, t) ? hi = mid : lo = mid }
      const cost = A0 * hi + 2 * B0 * b
      if (cost < best) { best = cost; rx = A0 * hi; ry = B0 * b; tilt = t }
    }
    const a0 = -2.5 + (R() - .5) * .4, N = 26, pts = []
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = a0 + t * Math.PI * 2 * 1.08, k = .97 + .06 * t + .02 * Math.sin(a * 2.3 + seed)
      const c = Math.cos(a), n = Math.sin(a), x = rx * k * Math.sign(c) * Math.abs(c) ** e, y = ry * k * Math.sign(n) * Math.abs(n) ** e
      pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt) + (R() - .5) * 2, cy + x * Math.sin(tilt) + y * Math.cos(tilt) + (R() - .5) * 2])
    }
    const L = Math.min(...pts.map(p => p[0])) - sw / 2, T = Math.min(...pts.map(p => p[1])) - sw / 2
    const Rt = Math.max(...pts.map(p => p[0])) + sw / 2, B = Math.max(...pts.map(p => p[1])) + sw / 2
    const w = m.offsetWidth
    const prev = m.previousSibling?.textContent ?? '', next = m.nextSibling?.textContent ?? ''
    if (/\S\s*$/.test(prev)) m.style.marginLeft = Math.max(0, -L + GAP - (/\s$/.test(prev) ? ws : 0)) + 'px'
    if (/^\s*\S/.test(next)) m.style.marginRight = Math.max(0, Rt - w + GAP - (/^\s/.test(next) ? ws : 0)) + 'px'
    // The marker is drawn in design pixels. Client rects include the viewport scale.
    const block = m.parentElement
    const scale = m.closest('.slide').getBoundingClientRect().width / 1920 || 1
    const top = (m.getBoundingClientRect().top - block.getBoundingClientRect().top) / scale
    if (top > lh * .5) { const dd = (base - lh + desc + GAP) - T; if (dd > 0) m.style.marginTop = dd + 'px' }
    const ox = -L, oy = -T, W = Rt - L, H = B - T
    const s = document.createElementNS(NS, 'svg')
    s.setAttribute('width', W.toFixed(1)); s.setAttribute('height', H.toFixed(1)); s.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`); s.setAttribute('aria-hidden', 'true')
    s.style.left = -ox + 'px'; s.style.top = -oy + 'px'
    const p = document.createElementNS(NS, 'path')
    p.setAttribute('d', smooth(pts.map(([x, y]) => [x + ox, y + oy]))); p.setAttribute('stroke-width', sw.toFixed(1)); s.appendChild(p)
    p.style.setProperty('--len', (p.getTotalLength() + 2).toFixed(0))
    m.appendChild(s)
  }
  const drawMarks = root => { const all = [...document.querySelectorAll('.mk')]; root.querySelectorAll('.mk').forEach(m => drawMark(m, all.indexOf(m) + 1)) }
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls) }
  const drawLens = root => root.querySelectorAll('path.draw,line.draw,polyline.draw,circle.draw').forEach(p => {
    try { p.style.setProperty('--len', (p.getTotalLength() + 2).toFixed(0)) } catch { /* not rendered */ }
  })

  /* ---------- count-up: <span class="count" data-to="43.4" data-dec="1">; starts at 70% (data-from) so the first frame reads ---------- */
  const fmt = (v, dec) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })
  const countRest = root => root.querySelectorAll('.count[data-to]').forEach(c => { c.textContent = fmt(+c.dataset.to, +(c.dataset.dec || 0)) + (c.dataset.suf || '') })
  const countPlay = root => root.querySelectorAll('.count[data-to]').forEach(c => {
    const to = +c.dataset.to, from = +(c.dataset.from ?? to * .7), dec = +(c.dataset.dec || 0), suf = c.dataset.suf || '', d = +(c.dataset.d || 900), delay = (+(c.style.getPropertyValue('--t') || 0)) * 1000, t0 = performance.now() + delay
    const tick = now => { if (root !== slides[cur]) return; const p = Math.min(1, Math.max(0, (now - t0) / d)), e = 1 - Math.pow(1 - p, 3); c.textContent = fmt(from + (to - from) * e, dec) + suf; if (p < 1) requestAnimationFrame(tick) }
    requestAnimationFrame(tick)
  })

  /* ---------- steps (intro only) ---------- */
  const ctx = () => ({ animate: !REDUCE && !PRINT, reduce: REDUCE, print: PRINT })
  function setStep(id, n) {
    const h = hooks[id]
    if (!h || !h.steps) return
    n = ((n % (h.steps + 1)) + h.steps + 1) % (h.steps + 1)
    stepOf[id] = n
    h.set?.(n, ctx())
  }
  const rest = id => {
    const h = hooks[id], el = document.getElementById(id)
    if (h?.steps) { stepOf[id] = 0; h.set?.(0, { ...ctx(), animate: false }) }
    if (el) { countRest(el); if (el.classList.contains('appendix')) closeCard(el, false) }
    h?.rest?.(el)
  }

  /* ---------- drift: one clock ---------- */
  const syncDrift = root => {
    if (REDUCE || PRINT || !root.getAnimations) return
    for (const a of root.getAnimations({ subtree: true })) if ((a.animationName === 'sky-drift' || a.animationName?.startsWith('amb-')) && a.startTime !== 0) a.startTime = 0
  }

  /* ---------- parallax: [data-depth] children of .parallax follow the pointer, subtly ---------- */
  const parallax = (x, y) => {
    if (REDUCE || PRINT) return
    slides[cur]?.querySelectorAll('.parallax>[data-depth]').forEach(l => { const k = +l.dataset.depth * 40; l.style.transform = `translate(${(-x * k).toFixed(1)}px,${(-y * k * .6).toFixed(1)}px)` })
  }

  /* ---------- auto ink: every slide gets --ink-auto (readable on its --field) and --on-brand (on its --brand) ----------
     Fields can be gradients: the ink is chosen against the average luminance of their colour stops, so keep --field to
     the colour behind the text and layer glows in `background`. Set --ink-auto in CSS to override. Items with their
     own backgrounds call Deck.inkOn(colour) directly. */
  const cx1 = document.createElement('canvas').getContext('2d')
  const rgbOf = s => { cx1.fillStyle = '#010203'; cx1.fillStyle = s.trim(); const v = cx1.fillStyle; if (v === '#010203') return null; if (v[0] === '#') return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)); const m = v.match(/[\d.]+/g); return m && m.length >= 3 ? m.slice(0, 3).map(Number) : null }
  const relLum = ([r, g, b]) => { const f = c => (c /= 255) <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); return .2126 * f(r) + .7152 * f(g) + .0722 * f(b) }
  const COLOR_RE = /#[0-9a-f]{3,8}\b|(?:rgb|hsl|oklch|oklab|lab|lch|color)a?\([^()]*\)/gi
  const INK_DARK = '#14161E', INK_LIGHT = '#FFFFFF'
  function inkOn(value) {
    if (!value) return null
    const cs = (String(value).match(COLOR_RE) || [String(value)]).map(rgbOf).filter(Boolean)
    if (!cs.length) return null
    const L = cs.reduce((a, c) => a + relLum(c), 0) / cs.length
    return (1.05 / (L + .05)) >= ((L + .05) / (relLum(rgbOf(INK_DARK)) + .05)) ? INK_LIGHT : INK_DARK
  }
  const autoInk = () => document.querySelectorAll('section.slide').forEach(el => {
    const cs = getComputedStyle(el), f = cs.getPropertyValue('--field').trim() || cs.getPropertyValue('--f0').trim(), b = cs.getPropertyValue('--brand').trim()
    // a slide (or pack) that sets --ink-auto / --on-brand itself in CSS keeps its own choice
    const mine = k => el.style.getPropertyValue(k) !== '' || cs.getPropertyValue(k).trim() === ''
    const i = inkOn(f), o = inkOn(b)
    if (i && mine('--ink-auto')) el.style.setProperty('--ink-auto', i)
    if (o && mine('--on-brand')) el.style.setProperty('--on-brand', o)
  })

  autoInk() // now, so slide scripts can read --ink-auto at init; again in start() after theme and lib styles settle

  /* ---------- one clock for ambient life ---------- */
  const tickers = [], changeFns = []
  let started = false
  function stillFrame(slide) {
    for (const k of tickers) {
      if (!slide || k.always || k.slide === slide) k.fn(k.printT, k.el, true)
    }
  }
  const runClock = now => {
    const t = now / 1000, s = slides[cur]
    if (!document.hidden) for (const k of tickers) if (k.always || k.slide === s) k.fn(t, k.el, false)
    requestAnimationFrame(runClock)
  }

  window.Deck = {
    PRINT, REDUCE,
    // several Deck.on calls for one slide compose: each hook runs; next() consumes if any returns true
    on(id, hook) {
      const h = hooks[id]
      if (!h) { hooks[id] = hook; return }
      const both = { ...h, ...hook }
      for (const k of ['enter', 'leave', 'rest', 'final', 'set']) if (h[k] && hook[k]) both[k] = (...a) => { h[k](...a); hook[k](...a) }
      if (h.next && hook.next) both.next = (...a) => h.next(...a) === true || hook.next(...a) === true
      hooks[id] = both
    },
    step(id, n) { setStep(id, n) },
    seq(id, list) {
      stopSeq()
      if (REDUCE || PRINT) return
      seqTimers = list.map(([ms, fn]) => setTimeout(() => { if (slides[cur]?.id === id) fn() }, ms))
    },
    stepOf: id => stepOf[id] || 0,
    clock(el, fn, o = {}) { const k = { el, fn, slide: el.closest('section.slide'), printT: o.printT ?? 12, always: !!o.always }; tickers.push(k); return () => { const i = tickers.indexOf(k); if (i >= 0) tickers.splice(i, 1) } },
    reink: autoInk,
    onChange(fn) { changeFns.push(fn) },
    current: () => slides[cur],
    inkOn,
    stepsOf: id => hooks[id]?.steps || 0,
    scene(selector, render) {
      for (const root of document.querySelectorAll(selector)) {
        const slide = root.closest('.slide')
        const template = root.cloneNode(true)
        const mount = () => {
          if (scenes.has(slide)) return
          const node = slide.querySelector(selector)
          render(node)
          scenes.set(slide, () => {
            // A landscape can own several full-resolution canvases and a clock.
            // Release both when it leaves the two-frame cache.
            for (let i = tickers.length - 1; i >= 0; i--) {
              if (tickers[i].el === node || node.contains(tickers[i].el)) tickers.splice(i, 1)
            }
            node.replaceWith(template.cloneNode(true))
          })
          if (!PRINT && scenes.size > 2) {
            const oldest = scenes.keys().next().value
            scenes.get(oldest)()
            scenes.delete(oldest)
          }
        }
        Deck.on(slide.id, { enter: mount, final: mount })
      }
    },
    go: number => route(String(number)),
    index: () => showIndex(),
    replay: () => go(cur, true),
    start
  }

  const scenes = new Map()
  const page = document.documentElement
  const kind = page.dataset.kind
  const title = document.body.dataset.title
  const stage = document.getElementById('stage')
  const numberOf = el => Number(el.id.slice(1))
  const pad = i => String(i).padStart(2, '0')
  const labelOf = el => el.dataset.title || el.getAttribute('aria-label') ||
    el.querySelector('h1,h2')?.innerText?.replace(/\s+/g, ' ').trim() || title
  const cardAt = el => el.querySelector('.acard.on')
  let nav, reader, dialog, index, position, preview, idle
  const icons = {
    library: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    prev: 'M20 12H4m7-7-7 7 7 7',
    next: 'M4 12h16m-7-7 7 7-7 7',
    replay: 'M4 10a8 8 0 1 1 1.7 7M4 4v6h6',
    notes: 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3',
    full: 'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
    menu: 'M4 6h16M4 12h16M4 18h16',
    close: 'M6 6l12 12M6 18 18 6',
    type: 'M4 8V5h16v3m-8-3v14m-4 0h8'
  }
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[key] + '"/></svg>'
  function control(key, label, shortcut = '') {
    const hint = shortcut ? label + ' (' + shortcut + ')' : label
    return '<button type="button" data-action="' + key + '" aria-label="' + label +
      '" title="' + hint + '">' + icon(key) + '</button>'
  }

  function remember(hash) {
    if (location.hash === '#' + hash) return
    try { history.replaceState(null, '', location.search + '#' + hash) }
    catch { location.hash = hash }
  }

  function openCard(el, n, focus = true) {
    if (!Number.isInteger(n) || n < 1) return
    const card = el.querySelector('.acard[data-card="' + n + '"]')
    if (!card) return
    const old = cardAt(el)
    old?.classList.remove('on', 'play')
    el.classList.add('open')
    el.querySelector('.tiles').inert = true
    card.classList.add('on')
    drawLens(card)
    if (!REDUCE) replay(card, 'play')
    remember(numberOf(el) + '.' + n)
    update()
    if (focus && !document.body.classList.contains('reading')) card.querySelector('.back-to-cards').focus({ preventScroll: true })
  }

  function closeCard(el, focus = true) {
    const card = cardAt(el)
    if (!card) return
    el.classList.remove('open')
    el.querySelector('.tiles').inert = false
    card.classList.remove('on', 'play')
    if (!el.classList.contains('active')) return
    remember(numberOf(el))
    update()
    if (kind === 'gallery') fit()
    if (focus) el.querySelector('.tile-q[data-card="' + card.dataset.card + '"]').focus({ preventScroll: true })
  }

  function route(hash) {
    const match = /^(\d+)(?:\.(\d+))?$/.exec(hash)
    const i = match ? slides.findIndex(s => numberOf(s) === Number(match[1])) : -1
    go(Math.max(0, i))
    const slide = slides[cur]
    const n = Number(match?.[2])
    if (slide.classList.contains('appendix') && n && n <= slide.querySelectorAll('.acard').length) {
      openCard(slide, n, false)
    } else {
      closeCard(slide, false)
      remember(numberOf(slide))
    }
  }

  function go(i, again = false) {
    if (i < 0 || i >= slides.length || (i === cur && !again)) return
    const prev = slides[cur], el = slides[i]
    const dir = i >= cur ? 1 : -1, jump = cur >= 0 && Math.abs(i - cur) !== 1
    const play = !REDUCE && dir > 0
    const from = again ? (kind === 'walk' && i > 0 ? i - 1 : null) : prev ? numberOf(prev) : null
    const arrival = { ...ctx(), dir, jump, from, play, replay: again }
    stopSeq()
    if (prev) {
      prev.classList.remove('active', 'enter', 'play')
      prev.inert = true
      hooks[prev.id]?.leave?.(prev)
      rest(prev.id)
    }
    cur = i
    el.inert = false
    el.classList.add('active')
    if (play) {
      replay(el, 'enter')
      replay(el, 'play')
      countPlay(el)
    } else countRest(el)
    const h = hooks[el.id]
    h?.enter?.(el, arrival)
    if (play) el.querySelectorAll('.mk').forEach(m => replay(m, 'draw'))
    syncDrift(el)
    for (const fn of changeFns) fn(el, arrival)
    if (h?.steps) {
      stepOf[el.id] = h.steps
      h.set?.(h.steps, { ...ctx(), animate: play })
    }
    if (REDUCE) stillFrame(el)
    remember(numberOf(el))
    update()
  }

  function move(delta) {
    const el = slides[cur]
    if (cardAt(el)) closeCard(el)
    else if (delta > 0 && hooks[el.id]?.next?.(ctx()) === true) return
    else go(cur + delta)
  }

  // A phone-sized drawing is useful for context. Keep the actual answers
  // and destinations available in device-sized type below it.
  const answers = [
    'The team compared the codes for all 744,732 cells. Every field matched for 17 supplied plots and 9,829 generated polygons.',
    'An independent validator found no differences in 216,360 more polygons. All 17 validator scripts exited successfully and the project reported 361 passing engine tests.',
    'Two codes cover missing data and water. Land has three possible states in 2020 and six possibilities for later loss. That gives 18 land codes, or 20 in total.',
    'The original layers took 623,237 bytes. A plain GeoTIFF of the codes took 8,532 bytes. The decision layer took 6,146 bytes. For a full 10° tile the comparison was 421.9 MB to 8.2 MB.',
    'With a warm cache, the reported speedup was 44× on registered plots and about 5.2× on new polygons. For batches of 500, throughput rose from about 9,300 to 146,000 polygons per second.',
    'Six strips out of 160 informed the estimate of about 7 CPU-minutes per tile. The projection for roughly 280 land tiles was 30 to 60 CPU-hours.',
    'Both methods count a cell if the polygon covers its centre. The histogram counts the selected cells in 20 bins.',
    'A cell with missing or invalid data stays unknown. A reported zero means the team could compute the count.',
    'The prototype still needs protected-area and legality layers, tests across regions and rechecks when a layer changes. A person must assess mapped loss.',
    'The project presentation needs an internet connection.'
  ]

  function fillReader(el, card) {
    reader.querySelector('.reader-kicker').textContent = title + '  /  ' + position.textContent
    reader.querySelector('h2').textContent = card?.querySelector('h3')?.innerText || labelOf(el)
    const content = reader.querySelector('.reader-copy')
    const links = reader.querySelector('.reader-actions')
    content.replaceChildren()
    links.replaceChildren()
    const action = (text, fn, suffix = '→') => {
      const button = document.createElement('button'), arrow = document.createElement('span')
      arrow.textContent = suffix
      arrow.setAttribute('aria-hidden', 'true')
      button.append(text, arrow)
      button.onclick = fn
      links.append(button)
    }
    if (card) {
      const k = Number(card.dataset.card)
      content.textContent = answers[k - 1]
      const link = card.querySelector('a')
      if (link) {
        const source = link.cloneNode(false)
        source.textContent = 'Open project presentation ↗'
        links.append(source)
      }
      action('Back to appendix', () => closeCard(el, false), '↑')
      action(k < 10 ? 'Next card' : 'First card', () => openCard(el, k % 10 + 1, false))
    } else if (el.classList.contains('appendix')) {
      content.textContent = 'Choose a question to open its answer.'
      for (const item of el.querySelectorAll('.acard')) {
        const n = Number(item.dataset.card)
        action(item.querySelector('h3').textContent, () => openCard(el, n, false), String(n % 10))
      }
    } else {
      const note = el.querySelector('aside.notes')
      if (note) content.append(...note.cloneNode(true).childNodes)
      const project = el.querySelector('a.open-project')
      if (project) {
        const link = project.cloneNode(false)
        link.removeAttribute('class')
        link.textContent = 'Open project presentation ↗'
        links.append(link)
      }
      if (kind === 'gallery' && cur <= 21) {
        action('Try your word', () => document.getElementById('type-editor').showModal(), 'Aa')
      }
      if (kind === 'gallery' && !cur) {
        for (const chapter of el.querySelectorAll('.chapters a')) {
          action(chapter.querySelector('strong').textContent, () => route(chapter.hash.slice(1)))
        }
      } else {
        action(cur + 1 < slides.length ? 'Next · ' + labelOf(slides[cur + 1]) : 'Back to the start',
          () => go((cur + 1) % slides.length))
      }
      action('Jump to a slide', showIndex, '☰')
    }
    reader.scrollTop = 0
  }

  function update() {
    const el = slides[cur], card = cardAt(el)
    const label = card?.querySelector('h3')?.innerText || labelOf(el)
    const count = kind === 'gallery' ? (cur ? pad(cur) + ' / ' + (slides.length - 1) : 'Index') :
      pad(cur + 1) + ' / ' + pad(slides.length)
    position.textContent = card ? 'Card ' + pad(card.dataset.card) : count
    preview.textContent = label
    nav.querySelector('[data-action="prev"]').disabled = !cur && !card
    nav.querySelector('[data-action="next"]').disabled = cur === slides.length - 1 && !card
    nav.querySelector('[data-action="replay"]').disabled = !!card
    nav.querySelector('[data-action="notes"]').setAttribute('aria-pressed', String(document.body.classList.contains('notes')))
    nav.style.setProperty('--progress', (cur + 1) / slides.length)
    document.title = label === title ? title + ' · No More Slop' : label + ' · ' + title
    fillReader(el, card)
    if (kind === 'gallery') nav.querySelector('[data-action="type"]').hidden = cur > 21
  }

  function fit() {
    if (PRINT) return
    const width = page.clientWidth
    const stripHeight = document.getElementById('motion-strip')?.offsetHeight || 0
    const height = page.clientHeight - (document.fullscreenElement ? 0 : nav.offsetHeight + stripHeight)
    const scale = Math.max(.01, Math.min(width / 1920, height / 1080))
    const reading = !document.fullscreenElement && height - scale * 1080 > 165 && width <= 960
    document.body.classList.toggle('reading', reading)
    stage.style.top = (reading ? scale * 540 : height / 2) + 'px'
    stage.style.transform = 'translate(-50%,-50%) scale(' + scale + ')'
    reader.style.setProperty('--top', (scale * 1080) + 'px')
  }

  function toggleNotes() {
    document.body.classList.toggle('notes')
    update()
    if (document.body.classList.contains('notes')) reader.focus({ preventScroll: true })
  }

  function showIndex() {
    const buttons = [...index.querySelectorAll('button')]
    const input = dialog.querySelector('input')
    input.value = ''
    input.oninput = () => {
      const q = input.value.trim().toLowerCase()
      let found = 0
      for (const b of buttons) {
        b.hidden = !b.textContent.toLowerCase().includes(q)
        if (!b.hidden) found++
      }
      dialog.querySelector('.no-slide').hidden = !!found
    }
    input.oninput()
    for (const [i, b] of buttons.entries()) b.setAttribute('aria-current', i === cur ? 'true' : 'false')
    dialog.showModal()
    buttons[cur].scrollIntoView({ block: 'nearest' })
    input.focus({ preventScroll: true })
  }

  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await page.requestFullscreen()
    } catch {
      nav.querySelector('[data-action="full"]').hidden = true
    }
  }

  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || document.querySelector('dialog[open]')) return
    const k = e.key, el = slides[cur]
    if (e.target.closest('input,textarea,select,[contenteditable]')) return
    if ([' ', 'Enter'].includes(k) && e.target.closest('a,button')) return
    if (el.classList.contains('appendix')) {
      const n = '1234567890-='.indexOf(k) + 1
      if (n) { e.preventDefault(); openCard(el, n); return }
      if (cardAt(el) && k === 'Escape') { e.preventDefault(); closeCard(el); return }
    }
    if (k === 'Escape' && document.body.classList.contains('notes')) toggleNotes()
    else if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) move(1)
    else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) move(-1)
    else if (k === 'Home') go(0, cur === 0)
    else if (k === 'End') go(slides.length - 1)
    else if (k.toLowerCase() === 'r' && !cardAt(el)) go(cur, true)
    else if (k.toLowerCase() === 'n') toggleNotes()
    else if (k.toLowerCase() === 'f' && document.fullscreenEnabled) fullscreen()
    else if (['g', '/', '?'].includes(k.toLowerCase())) showIndex()
    else if (k.toLowerCase() === 't' && kind === 'gallery' && cur <= 21) document.getElementById('type-editor').showModal()
    else if (/^\d$/.test(k)) go(+k, +k === cur)
    else return
    e.preventDefault()
  }

  function controls() {
    nav = document.createElement('nav')
    nav.className = 'player-bar'
    nav.setAttribute('aria-label', 'Slide controls')
    nav.innerHTML = '<div class="player-info">' +
      '<a class="library-link" title="Collection" aria-label="Collection">' + icon('library') + '</a>' +
      '<div class="player-title"><small></small><span aria-live="polite"></span></div></div>' +
      '<div class="player-steps">' + control('prev', 'Previous slide', '←') +
      '<button type="button" data-action="menu" aria-label="Jump to slide" title="Jump to slide (G)">' +
      '<span class="pos"></span>' + icon('menu') + '</button>' + control('next', 'Next slide', '→') + '</div>' +
      '<div class="player-tools">' + (kind === 'gallery' ? control('type', 'Try your word', 'T') : '') +
      control('replay', 'Replay', 'R') + control('notes', 'Notes', 'N') + control('full', 'Full screen', 'F') + '</div>'
    document.body.append(nav)
    const library = nav.querySelector('a')
    library.href = document.body.dataset.home
    if (page.hasAttribute('data-standalone')) library.hidden = true
    nav.querySelector('small').textContent = title
    nav.querySelector('[data-action="full"]').hidden = !document.fullscreenEnabled
    position = nav.querySelector('.pos')
    preview = nav.querySelector('.player-title span')
    nav.addEventListener('click', e => {
      const key = e.target.closest('button')?.dataset.action
      if (key === 'prev') move(-1)
      if (key === 'next') move(1)
      if (key === 'menu') showIndex()
      if (key === 'replay') go(cur, true)
      if (key === 'notes') toggleNotes()
      if (key === 'full') fullscreen()
      if (key === 'type') document.getElementById('type-editor').showModal()
    })
    nav.addEventListener('mousedown', e => e.preventDefault())
    reader = document.createElement('aside')
    reader.id = 'reader'
    reader.tabIndex = -1
    reader.setAttribute('aria-label', 'Slide notes')
    reader.innerHTML = control('close', 'Close notes') +
      '<div class="reader-kicker"></div><h2></h2><div class="reader-copy"></div><div class="reader-actions"></div>'
    reader.querySelector('button').onclick = toggleNotes
    document.body.append(reader)
    dialog = document.createElement('dialog')
    dialog.className = 'player-dialog'
    dialog.setAttribute('aria-label', 'Jump to slide')
    dialog.innerHTML = '<header><h2></h2>' + control('close', 'Close index') + '</header>' +
      '<input type="search" aria-label="Search slides" placeholder="Find a slide by name or number" autocomplete="off">' +
      '<div class="player-list"></div><p class="no-slide" hidden>No matching slides.</p>' +
      '<footer>← → Move   G Index   R Replay   N Notes   F Full screen</footer>'
    dialog.querySelector('h2').textContent = title
    index = dialog.querySelector('.player-list')
    for (const [i, el] of slides.entries()) {
      const button = document.createElement('button')
      const n = document.createElement('span')
      n.textContent = pad(numberOf(el))
      button.append(n, ' ' + labelOf(el))
      button.onclick = () => { dialog.close(); go(i, i === cur) }
      index.append(button)
    }
    dialog.querySelector('input').onkeydown = event => {
      if (event.key === 'Enter') index.querySelector('button:not([hidden])')?.click()
    }
    dialog.querySelector('header button').onclick = () => dialog.close()
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
    document.body.append(dialog)
    addEventListener('keydown', onKey)
    addEventListener('resize', fit)
    document.addEventListener('fullscreenchange', fit)
    let touch, swipedAt = -Infinity
    stage.addEventListener('touchstart', e => {
      touch = e.touches.length === 1 ? e.touches[0] : null
    }, { passive: true })
    const horizontal = (point, threshold) => {
      const dx = point.clientX - touch.clientX
      return Math.abs(dx) > threshold && Math.abs(dx) > 1.5 * Math.abs(point.clientY - touch.clientY)
    }
    stage.addEventListener('touchmove', e => {
      if (touch && horizontal(e.touches[0], 12) && e.cancelable) e.preventDefault()
    }, { passive: false })
    stage.addEventListener('touchcancel', () => { touch = null })
    stage.addEventListener('touchend', e => {
      if (!touch) return
      const end = e.changedTouches[0]
      if (horizontal(end, 42)) {
        if (e.cancelable) e.preventDefault()
        swipedAt = performance.now()
        move(end.clientX > touch.clientX ? -1 : 1)
      }
      touch = null
    }, { passive: false })
    stage.addEventListener('click', e => {
      if (e.button !== 0 || performance.now() - swipedAt < 350) return
      const el = slides[cur], tile = e.target.closest('.tile-q')
      if (tile) { openCard(el, Number(tile.dataset.card)); return }
      if (e.target.closest('.back-to-cards')) { closeCard(el); return }
      if (e.target.closest('[data-click],a,button,input,select,textarea,label') || getSelection()?.toString()) return
      move(1)
    })
    addEventListener('hashchange', () => route(location.hash.slice(1)))
    const wake = () => {
      document.body.classList.remove('idle')
      clearTimeout(idle)
      idle = setTimeout(() => document.body.classList.add('idle'), 2400)
    }
    addEventListener('pointermove', e => { wake(); parallax(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5) })
    addEventListener('pointerdown', wake)
    document.addEventListener('fullscreenchange', wake)
    fit()
  }

  function start() {
    if (started) return
    started = true
    slides = [...stage.querySelectorAll('section.slide')]
    autoInk()
    for (const el of slides) {
      el.setAttribute('aria-roledescription', 'slide')
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', labelOf(el))
      el.inert = !PRINT
      for (const card of el.querySelectorAll('.acard')) {
        const back = document.createElement('button')
        back.className = 'back-to-cards'
        back.textContent = '← Appendix'
        card.prepend(back)
      }
      countRest(el)
    }
    drawLens(stage)
    const ready = () => { page.dataset.ready = '1' }
    if (PRINT) {
      document.fonts.ready.then(async () => {
        drawMarks(stage)
        for (const el of slides) {
          const h = hooks[el.id]
          if (h?.steps) setStep(el.id, h.steps)
          h?.final?.(el)
        }
        stillFrame()
        await document.fonts.ready
        await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
        ready()
      })
      return
    }
    controls()
    drawMarks(stage)
    route(location.hash.slice(1))
    if (!REDUCE) requestAnimationFrame(runClock)
    document.fonts.ready.then(() => {
      drawMarks(stage)
      if (REDUCE) stillFrame(slides[cur])
      ready()
    })
  }
})()
