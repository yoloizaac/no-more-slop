;(() => {
  const { rows, groups, dimensions, pitchFrames, pad, marks, score, grade, image } = collection
  const $ = selector => document.querySelector(selector)
  const $$ = selector => [...document.querySelectorAll(selector)]
  const init = new URLSearchParams(location.search)
  const home = ['All', 'New work', 'Saved', ...groups]
  const roof = window.slopRoof
  const kinds = roof?.kinds || {slides:'Slides'}
  const additions = motionProgram.filter(s => s.id > 66).map(s => ({
    id:'study-' + s.id, title:s.name, slide:s.id, cover:s.id, path:'pack-gallery',
    group:'New work', face:s.technique, headline:s.note, study:s
  }))
  const collectionRows = [...rows, ...additions]
  const picks = designSelection(collectionRows,init,row=>{
    if(group==='Saved'){
      const at = filtered.indexOf(row)
      render()
      const next=$$('#entries .save-design input')
      ;(next[Math.min(at,next.length-1)]||$('[data-group="Saved"]')).focus({preventScroll:true})
    } else picks.update(group)
  })
  if(picks.shared.size)home.splice(3,0,'Shared')
  const recent = motionProgram.map(s => collectionRows.find(r => r.path === 'pack-gallery' && r.slide === s.id))
  let group = home.includes(init.get('group')) ? init.get('group') : 'All'
  // Everything else in the library: websites, posters, app styles, animations, videos, backgrounds, design terms and AI signs.
  let others = [], waiting = !!roof, show = kinds[init.get('show')] ? init.get('show') : groups.includes(group) || group === 'New work' ? 'slides' : 'All'
  // A link from the header opens its list at the top of the page, without the story above it.
  let direct = init.has('show')
  let review = init.get('view') === 'review'
  let motion = init.get('view') === 'motion'
  let filtered = [], selected, picked = 8
  const embedded = document.documentElement.hasAttribute('data-portable')
  const icon = key => '<svg class="icon" aria-hidden="true"><use href="#' + key + '"/></svg>'
  const art = path => path.includes('?') ? path : path + '?v=4'
  const frame = $('#frame')
  const compare = $('#compare')
  const demo = $('#demo')
  const lab = $('#try')
  const search = $('#filter')
  const walk = $('#walk')
  search.value = init.get('q') || ''
  const workshop = motionWorkshop({initial:init.get('study'), art, player, changed:address})

  function player(row, slide = row.slide, word = '') {
    const params = new URLSearchParams()
    if (embedded) params.set('deck', row.path)
    if (word) params.set('word', word)
    return (embedded ? '' : row.path + '/index.html') + (params.size ? '?' + params : '') + '#' + slide
  }

  function address() {
    const url = new URL(location.href)
    const params = new URLSearchParams()
    if (review) params.set('view', 'review')
    if (motion) {
      params.set('view','motion')
      params.set('study',workshop.id)
    }
    if (group !== 'All') params.set('group', group)
    else if (show !== 'All') params.set('show', show)
    if (group === 'Shared') params.set('ids',[...picks.shared].join(','))
    if (search.value) params.set('q', search.value)
    if (walk.value !== '0') params.set('stop', walk.value)
    if (demo.open) params.set('demo','1')
    if (compare.open && selected) {
      params.set('compare', selected.id)
      if (frame.value !== String(selected.cover)) params.set('frame', frame.value)
    }
    url.search = params
    try { history.replaceState(null, '', url) } catch { /* File viewers can restrict history. */ }
    roof?.mark()
  }

  const lines = [
    ['1:14 am', 'Kai waits for his mum to get home.'],
    ['Floor 22', 'Kai can’t sleep.'], ['Downstairs', 'The lift stops at twelve.'],
    ['1:16 am', 'His phone lights up.'], ['Mum', '“Wait up for me?”'],
    ['Kai', '“I’m awake.”'], ['The small hours', 'Even the train goes quiet.'],
    ['Before dawn', 'The kettle clicks.'], ['In the kitchen', 'Two cups. One spoon.'],
    ['The landing', 'A key in the lock.'], ['Daybreak', '“How was your shift?”'],
    ['First light', 'The tea goes cold.'], ['6:45 am', 'They’re still talking.']
  ]
  function feature() {
    const n = walk.valueAsNumber
    const [moment, caption] = lines[n]
    const src = art('stills/sengkang/' + pad(n) + '.webp?v=2')
    $('#sky').src = src
    $('#sky').alt = 'Sengkang housing estate, ' + moment.toLowerCase()
    $('#moment').textContent = moment
    $('#stop').textContent = pad(n + 1) + ' / 13'
    $('#story-line').textContent = caption
    $('#story-play').href = player(rows.find(row => row.id === 'pan-hdb'), n)
    walk.setAttribute('aria-valuetext', moment + ', stop ' + (n + 1) + ' of 13')
    walk.style.setProperty('--played', n / 12 * 100 + '%')
  }
  walk.value = /^\d+$/.test(init.get('stop') || '') ? init.get('stop') : '0'
  walk.oninput = () => { feature(); address() }
  feature()

  function caption(row) {
    if (row.study) return row.study.technique + ' · ' + pad(row.slide)
    if (row.id === 'pack-gallery') return 'Gallery · 72 studies'
    if (row.group === 'Decks') return 'Deck · 9 slides'
    if (row.group === 'Panoramas') return 'Panorama · ' + row.count + ' stops'
    return row.group.slice(0, -1) + ' · ' + pad(row.slide)
  }

  function pair(row) {
    return '<span>' + grade(row.before) + ' <small>' + score(row.before) + '</small></span>' +
      icon('arrow') + '<strong>' + grade(row.after) + ' <small>' + score(row.after) + '</small></strong>'
  }
  const bar = (label, a, b) =>
    '<div class="mark"><span>' + label + '</span><i style="--was:' + a*20 + '%;--now:' + b*20 + '%"></i>' +
    '<small>' + a + '</small>' + icon('arrow') + '<b>' + b + '</b></div>'
  function overview() {
    const average = (key, i) => (rows.reduce((sum, row) => sum + marks(row[key])[i], 0) / rows.length).toFixed(1)
    $('#overview').innerHTML = dimensions.map((label,i) => bar(label, average('before', i), average('after', i))).join('')
  }
  overview()

  const single = {slides:'Slide', website:'Website', poster:'Poster', app:'App style', animation:'Animation', video:'Video', background:'Background', term:'Design term', sign:'AI sign'}
  let examples
  // Animations have no picture. The card runs the real one, from the same files as its own page.
  const near = new IntersectionObserver(list => {
    for (const {isIntersecting, target} of list) if (isIntersecting) { near.unobserve(target); (target.dataset.move ? play : explain)(target) }
  }, {rootMargin:'200px'})
  async function play(stage) {
    examples ??= Promise.all(['tap','change','headline','around','fields','point'].map(f => fetch('moves/' + f + '.js').then(r => r.text())))
      .then(files => new Function(files.join('\n') + '\nreturn moves')())
    const move = (await examples).find(m => m.id === stage.dataset.move)
    // Pointer moves fill their whole card. The others sit in the middle, a little smaller.
    const fill = move.group === 'point'
    if (fill) Object.assign(stage.style, {zoom:1, placeContent:'stretch'})
    const root = stage.attachShadow({mode:'open'}), one = s => root.querySelector(s), all = s => [...root.querySelectorAll(s)]
    root.innerHTML = '<style>:host{--ink:#14284f;--font:Geist,system-ui,sans-serif;--out:cubic-bezier(.2,.9,.25,1);--spring:cubic-bezier(.3,1.6,.5,1)}[hidden]{display:none!important}' + move.css + (fill ? '.scene{height:100%}' : '') + '</style>' + move.html
    new Function('root','$','$$',move.js)(root,one,all)
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const go = () => move.play?.({root, $:one, $$:all})
    new IntersectionObserver((list, watch) => { if (list[0].isIntersecting) { watch.disconnect(); setTimeout(go, 400) } }, {threshold:.8}).observe(stage)
    stage.closest('.entry').onpointerenter = go
  }
  // A design term shows its picture without the detail and then with it, and an AI sign shows the sign and then the fix. The scenes come from their own pages.
  const loaded = {}
  const load = src => loaded[src] ??= new Promise((done, fail) => document.head.append(Object.assign(document.createElement('script'), {src, onload:done, onerror:fail})))
  async function explain(stage) {
    const id = stage.dataset.term || stage.dataset.sign, sign = !!stage.dataset.sign
    await load('shared/scene.js')
    await load(sign ? 'signs/scenes.js' : 'terms/scenes.js')
    const set = sign ? mountSign(stage, id) : mountTerm(stage, id), time = sign ? signScenes[id].time ?? 2300 : termScenes[id].time + 500
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return set(true)
    let timer
    const go = () => { clearTimeout(timer); set(false); timer = setTimeout(() => set(true), time) }
    set(false)
    new IntersectionObserver((list, watch) => { if (list[0].isIntersecting) { watch.disconnect(); go() } }, {threshold:.8}).observe(stage)
    stage.closest('.entry').onpointerenter = go
  }
  function otherCard(row) {
    const el = document.createElement('article'), live = !row.image || ['term','sign'].includes(row.kind)
    el.className = 'entry kind-' + row.kind
    // The link lies over the example, not around it, because an example presses its own buttons.
    el.innerHTML = (!live ? '<a class="poster" tabindex="-1" aria-hidden="true"><img alt="" loading="lazy"></a>' :
      '<div class="poster"><div class="live" inert></div><a class="cover" tabindex="-1" aria-hidden="true"></a></div>') +
      '<div class="byline"><div><h3><a></a></h3><p></p></div></div>'
    for (const a of el.querySelectorAll('a')) a.href = row.url
    el.querySelector('h3 a').textContent = row.title
    el.querySelector('p').textContent = single[row.kind] + (['website','app'].includes(row.kind) && row.label !== 'Ready to edit' ? '' : ' · ' + row.label)
    if (!live) el.querySelector('img').src = row.image
    else {
      const stage = el.querySelector('.live')
      stage.dataset[row.kind === 'animation' ? 'move' : row.kind] = row.id
      if (row.colour) el.querySelector('.poster').style.background = row.colour
      near.observe(stage)
    }
    return el
  }

  function makeCard(row) {
    if (row.url) return otherCard(row)
    const el = document.createElement('article')
    el.className = 'entry'
    const href = player(row)
    const thumb = art(image(row))
    if (review) {
      el.innerHTML = '<button class="review-link" aria-label="Compare ' + row.title + '">' +
        '<img alt="" loading="lazy"><span class="review-name"><small>' + caption(row) + '</small>' +
        '<b>' + row.title + '</b></span><span class="review-finding">' + row.finding + '</span>' +
        '<span class="pair">' + pair(row) + '</span>' + icon('split') + '</button>'
    } else {
      el.innerHTML = '<a class="poster" href="' + href + '" aria-label="Play ' + row.title + '">' +
        '<img alt="" loading="lazy"><span class="play-mark">' + icon('play') + '</span></a>' +
        '<div class="byline"><div><h3><a href="' + href + '">' + row.title + '</a></h3>' +
        '<p>' + caption(row) + '</p></div><button class="compare-button" aria-label="Compare ' + row.title +
        '" title="Compare original and updated">' + icon('split') + 'Compare</button></div>'
    }
    el.querySelector('img').src = thumb
    const action = el.querySelector('button')
    if (row.study) {
      action.textContent = 'Try it ↗'
      action.setAttribute('aria-label', 'Try ' + row.title + ' in Motion lab')
      action.title = 'Motion lab'
      action.onclick = () => switchView('motion',row.slide)
    } else action.onclick = () => inspect(row)
    if (!review) picks.mount(el,row)
    return el
  }

  const chip = (parent, name, key, value, act) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset[key] = value
    button.textContent = name
    button.onclick = () => { act(); render(); address() }
    $(parent).append(button)
  }
  for (const [id, name] of [['All','All'], ...Object.entries(kinds)]) chip('#kinds', name, 'show', id, () => { show = id; group = 'All' })
  for (const name of home) {
    const own = name === 'Saved' || name === 'Shared'
    chip(own ? '#kinds' : '#categories', name === 'All' ? 'All slides' : name, 'group', name, () => { group = name; show = own ? 'All' : 'slides' })
  }
  const tools = {
    slides:['motion/studio/','Edit a moving slide'], website:['motion/site/','Edit a ready-made site'], poster:['make/?for=poster','Edit a poster'],
    app:['styles/','Compare all the app styles'], animation:['moves/','Copy the code for any of these'], video:['make/?for=video','Open the storyboards'],
    background:['backgrounds/','Try your own words and colour on all 22'], term:['terms/','See all 20 with the numbers and the code'],
    sign:['signs/','Check your own page for all 30']
  }
  // One of each kind in turn, so the full list never opens on a wall of the same thing.
  function everything() {
    const piles = Object.keys(kinds).map(k => [...others.filter(r => r.kind === k), ...(k === 'slides' ? collectionRows : [])])
    return Array.from({length:Math.max(...piles.map(p => p.length))}, (_, i) => piles.map(p => p[i]).filter(Boolean)).flat()
  }
  function render(study) {
    const q = search.value.trim().toLowerCase().split(/\s+/)
    const pool = group === 'New work' ? recent : group === 'Saved' ? picks.mine :
      group === 'Shared' ? picks.theirs : review ? rows :
      group !== 'All' ? collectionRows : show === 'All' ? everything() :
      show === 'slides' ? [...others.filter(r => r.kind === 'slides'), ...collectionRows] : others.filter(r => r.kind === show)
    filtered = pool.filter(row => {
      if (row.url) return q.every(w => row.words.includes(w))
      if (review && row.study) return false
      if (groups.includes(group) && group !== row.group) return false
      const current = recent.indexOf(row)
      const extra = current < 0 ? '' : motionProgram[current].technique + ' motion lab new work ' +
        ([4,57,61,68,69,72].includes(row.slide) ? '3d' : '')
      const words = [row.title, row.group, row.face, row.id, caption(row), row.path, 'slides animation', extra, row.headline || '', row.id === 'pan-hdb' ? 'one light on sengkang' : ''].join(' ').toLowerCase()
      return q.every(w => words.includes(w))
    })
    document.body.classList.toggle('review', review)
    $('#method').hidden = !review
    $('#brief-start').hidden = review || motion
    $('#tools-row [data-view=collection]').hidden = !review && !motion
    $('#tools-row').hidden = direct && !review && !motion
    $('.feature').hidden = $('#make-yours').hidden = review || motion || direct
    $('#catalogue').hidden = motion
    for (const button of $$('[data-view]')) {
      button.setAttribute('aria-pressed', button.dataset.view === (motion ? 'motion' : review ? 'review' : 'collection'))
    }
    if (motion) { workshop.open(study); return }
    if (!$('#workshop').hidden) workshop.close()
    picks.update(group)
    for (const button of $$('[data-group]')) {
      button.setAttribute('aria-pressed', group === button.dataset.group)
    }
    for (const button of $$('[data-show]')) {
      button.setAttribute('aria-pressed', show === button.dataset.show && !['Saved','Shared'].includes(group))
    }
    $('#kinds').hidden = review
    $('#categories').hidden = !review && show !== 'slides'
    const tool = tools[show]
    $('#kind-tool').hidden = review || !tool
    if (tool) { $('#kind-tool').href = tool[0]; $('#kind-tool').textContent = tool[1] + ' ↗' }
    $('#collection-title').firstChild.nodeValue = (review ? 'Scorecard' : ['Saved','Shared'].includes(group) ? group : kinds[show] || 'Everything') + ' '
    $('#total').textContent = filtered.length
    $('#results').textContent = filtered.length + (filtered.length === 1 ? ' design' : ' designs')
    $('#empty').hidden = !!filtered.length || waiting
    const noPicks=group==='Saved' && !picks.mine.length
    $('#empty h3').textContent=noPicks?'Nothing saved yet':'No matches'
    $('#empty p').textContent=noPicks?'Use the bookmark on a design to keep it here.':'Try another word.'
    $('#clear').textContent=noPicks?'Browse all designs':'Clear filters'
    const selection=$('.tools .copy-link')
    selection.disabled=group==='Saved' && !filtered.length
    selection.dataset.ids=group==='Saved'?filtered.map(row=>row.id).join(','):''
    const build=$('#build-from-saved')
    build.hidden=review||!filtered.length||!['Saved','Shared'].includes(group)
    if(!build.hidden)build.href=group==='Saved'&&filtered.length===picks.mine.length?'make/?tab=saved':
      'make/?'+new URLSearchParams({tab:'saved',ids:filtered.map(row=>row.id).join(',')})
    $('#shuffle').disabled = !filtered.length
    $('#blind-open').disabled = !filtered.length
    $('#entries').dataset.show = review || group !== 'All' ? '' : show
    $('#entries').replaceChildren(...filtered.map(makeCard))
  }
  function switchView(view, study) {
    if(location.hash==='#films')history.replaceState(null,'',location.pathname+location.search)
    review = view === 'review'
    motion = view === 'motion'
    render(study)
    address()
    window.scrollTo(0, 0)
  }
  for (const button of $$('[data-view]')) {
    button.onclick = () => switchView(button.dataset.view)
  }
  search.oninput = () => { render(); address() }
  // The header is already on this page, so its links only change the list.
  roof?.nav.addEventListener('click', e => {
    const link = e.target.closest('a')
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    show = link.dataset.kind
    group = 'All'
    search.value = ''
    direct = true
    switchView('collection')
  })
  roof?.load().then(list => {
    waiting = false
    others = (list || []).filter(row => !row.deck).map(row => ({...row, title:row.name}))
    if (!review && !motion) render()
  })
  $('#clear').onclick = () => { group = show = 'All'; search.value = ''; render(); address(); search.focus() }
  $('#shuffle').onclick = () => {
    if (!filtered.length) return
    const row = filtered[Math.floor(Math.random() * filtered.length)]
    if (row.url) location.href = row.url
    else if (row.study) switchView('motion',row.slide)
    else inspect(row)
  }

  function framesFor(row) {
    if (row.path === 'pack-gallery') return [[row.slide, row.title]]
    if (row.group === 'Panoramas') {
      return Array.from({ length: row.count }, (_, i) => [i, 'Stop ' + pad(i + 1) + ' of ' + row.count])
    }
    return pitchFrames.map((label, i) => [i < 9 ? String(i) : '8.' + (i - 8), label])
  }

  function showFrame() {
    const key = frame.value
    $('#old-frame').src = art(image(selected, true, key))
    $('#new-frame').src = art(image(selected, false, key))
    $('#open-design').href = player(selected, key)
    $('#frame-note').textContent = selected.group === 'Panoramas' ?
      'The original had one scenic frame. Change stops to follow the new route.' :
      'Drag the divider or choose a version. These are reduced-motion frames.'
    address()
  }

  function setAmount(value) {
    const range = $('#compare-range')
    range.value = value
    const n = range.valueAsNumber
    range.setAttribute('aria-valuetext', n + '% original, ' + (100 - n) + '% updated')
    $('.wipe').style.setProperty('--cut', n + '%')
    $('.seam').hidden = n === 0 || n === 100
    for (const option of $$('[data-amount]')) option.setAttribute('aria-pressed', Number(option.dataset.amount) === n)
  }

  function inspect(row, key) {
    selected = row
    const pairs = filtered.filter(item => item.before)
    const i = pairs.indexOf(row)
    $('#compare-group').textContent = caption(row)
    $('#compare-title').textContent = row.title
    $('.grade-line').innerHTML = '<div class="pair">' + pair(row) + '</div><span>out of 100</span>'
    $('#marks').innerHTML = dimensions.map((label,j) => bar(label, row.before[j], row.after[j])).join('')
    $('.face').textContent = row.face
    $('#finding').textContent = row.finding
    $('#change').textContent = row.change
    const choices = framesFor(row)
    frame.replaceChildren(...choices.map(([n,label]) => new Option(label, n)))
    if (choices.some(([n]) => String(n) === key)) frame.value = key
    frame.hidden = choices.length === 1
    $('#position').textContent = pad(i + 1) + ' / ' + pad(pairs.length)
    $('#previous').disabled = $('#next').disabled = pairs.length < 2
    setAmount(50)
    if (!compare.open) compare.showModal()
    compare.scrollTop = 0
    showFrame()
  }
  frame.onchange = showFrame
  $('#compare-range').oninput = event => setAmount(event.target.value)
  for (const option of $$('[data-amount]')) option.onclick = () => setAmount(option.dataset.amount)
  function step(delta) {
    const pairs = filtered.filter(row => row.before)
    const i = pairs.indexOf(selected)
    if (i >= 0) inspect(pairs[(i + delta + pairs.length) % pairs.length])
  }
  $('#previous').onclick = () => step(-1)
  $('#next').onclick = () => step(1)
  compare.onclose = address

  function choose(row) {
    picked = row.slide
    $('#chosen').textContent = pad(picked) + ' / ' + row.title
    for (const option of $$('#choices button')) option.setAttribute('aria-pressed', Number(option.value) === picked)
  }
  for (const row of rows.filter(row => row.group === 'Reveals')) {
    const option = document.createElement('button')
    option.type = 'button'
    option.value = row.slide
    option.innerHTML = '<img alt="">' + row.title
    option.querySelector('img').src = art(image(row))
    option.onclick = () => choose(row)
    $('#choices').append(option)
  }
  $('.type-open').onclick = () => {
    if (motion && workshop.id === 4) picked = 4
    choose(rows.find(row => row.slide === picked))
    lab.showModal()
    $('#choices [aria-pressed="true"]').scrollIntoView({ block: 'center' })
    $('#test-word').select()
  }
  $('#try-form').onsubmit = e => {
    e.preventDefault()
    const row = rows.find(row => row.slide === picked)
    const word = $('#test-word').value
    if (/^[A-Za-z0-9]{1,8}$/.test(word)) location.assign(player(row, picked, word))
  }
  for (const button of $$('[data-close]')) button.onclick = () => button.closest('dialog').close()
  // Compare stills without exposing editorial marks or storing a visitor's choices.
  const votes = new Map()
  const blind = $('#blind')
  let trial, originalSide
  const options = $$('#ballot button')
  const tie = $('#blind [data-vote="tie"]')
  const advance = $('#advance')
  const pending = () => filtered.filter(row => !votes.has(row.id))
  function tally() {
    const counts = { Original: 0, Updated: 0, Tie: 0 }
    for (const row of filtered) if (votes.has(row.id)) counts[votes.get(row.id)]++
    $('#tally').textContent = Object.entries(counts).map(([key, value]) => key + ' ' + value).join('  ·  ')
  }
  function drawPair() {
    const choices = pending()
    tally()
    if (!choices.length) {
      $('#round').textContent = filtered.length + ' comparisons complete'
      $('#blind-title').textContent = 'Your choices'
      $('#ballot').hidden = true
      $('#choice-result').textContent = 'Totals for the current filter'
      tie.hidden = true
      advance.hidden = false
      advance.textContent = 'Start over'
      trial = null
      return
    }
    trial = choices[Math.floor(Math.random() * choices.length)]
    originalSide = Math.random() < .5 ? 0 : 1
    const matchScene = ['pan-school', 'pan-street'].includes(trial.id) ? 1 : trial.cover
    $('#round').textContent = 'Pair ' + (filtered.length - choices.length + 1) + ' of ' + filtered.length
    $('#blind-title').textContent = 'Which frame works better?'
    $('#ballot').hidden = false
    $('#choice-result').textContent = ''
    for (const [side, option] of options.entries()) {
      option.disabled = false
      option.classList.remove('picked')
      option.querySelector('img').src = art(image(trial, side === originalSide, matchScene))
      option.querySelector('span').textContent = side === 0 ? 'A' : 'B'
    }
    advance.hidden = true
    tie.hidden = false
    blind.scrollTop = 0
  }
  $('#blind-open').onclick = () => {
    drawPair()
    blind.showModal()
  }
  for (const button of [...options, tie]) {
    button.onclick = () => {
      if (!trial || votes.has(trial.id)) return
      const vote = button === tie ? 'Tie' : Number(button.dataset.vote) === originalSide ? 'Original' : 'Updated'
      votes.set(trial.id, vote)
      for (const [i, option] of options.entries()) {
        option.disabled = true
        option.classList.toggle('picked', option === button)
        option.querySelector('span').textContent = i === originalSide ? 'Original' : 'Updated'
      }
      $('#choice-result').textContent = trial.title + ' · ' + vote
      tie.hidden = true
      advance.hidden = false
      advance.textContent = pending().length ? 'Next pair →' : 'See results'
      tally()
      advance.focus({ preventScroll: true })
    }
  }
  advance.onclick = () => {
    if (!trial) for (const row of filtered) votes.delete(row.id)
    drawPair()
    if (trial) options[0].focus({ preventScroll: true })
  }
  for (const dialog of $$('dialog')) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
    })
  }
  document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.target.matches('input,select,textarea')) return
    if (compare.open && ['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault()
      step(e.key === 'ArrowLeft' ? -1 : 1)
    } else if (!motion && !document.querySelector('dialog[open]') && e.key === '/') {
      e.preventDefault()
      search.focus()
    }
  })

  // Set a source only when the demo is opened. A blocked autoplay attempt
  // needs a new gesture, while a missing file or decoder needs a new source.
  const video = $('#film')
  const playButton = $('#start-film')
  const retry = $('#retry-film')
  const notice = $('#film-notice')
  const watch = $('#watch-demo')
  const compact = matchMedia('(max-width: 650px)').matches || navigator.connection?.saveData
  const formats = [(compact ? 'demo-mobile.mp4' : watch.href) + '?v=4', 'demo.webm?v=4']
  // Some in-app browsers report no codecs. Let the decoder try both files.
  if (!video.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"') &&
      video.canPlayType('video/webm; codecs="vp9, opus"')) formats.reverse()
  let source = 0, attempt = 0
  function loadFilm(play) {
    notice.textContent = ''
    retry.hidden = true
    if (!formats[source]) {
      playButton.hidden = true
      notice.textContent = 'Video unavailable. Try the MP4.'
      retry.hidden = false
      return
    }
    video.src = formats[source]
    playButton.hidden = play
    if (play) playFilm()
  }
  async function playFilm() {
    const id = ++attempt
    playButton.hidden = true
    try {
      await video.play()
    } catch (error) {
      if (id !== attempt || !demo.open || error.name === 'AbortError') return
      // Media failures are handled by the error event below.
      if (!video.error) playButton.hidden = false
    }
  }
  video.addEventListener('error', () => {
    if (!demo.open || !video.error) return
    ++attempt
    ++source
    loadFilm(true)
  })
  video.addEventListener('play', () => { playButton.hidden = true })
  function openFilm(play) {
    source = 0
    demo.showModal()
    address()
    loadFilm(play)
  }
  if (typeof demo.showModal === 'function') {
    watch.setAttribute('aria-haspopup', 'dialog')
    watch.setAttribute('aria-controls', 'demo')
    watch.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      openFilm(true)
    }
  }
  playButton.onclick = playFilm
  retry.onclick = () => { source = 0; loadFilm(true) }
  demo.addEventListener('close', () => {
    if (demo.open) return
    ++attempt
    video.pause()
    video.removeAttribute('src')
    video.load()
    address()
  })

  render()
  const selectedFromUrl = !motion && filtered.find(row => !row.study && row.id === init.get('compare'))
  if (init.get('demo') === '1' && typeof demo.showModal === 'function') openFilm(false)
  else if (selectedFromUrl) inspect(selectedFromUrl, init.get('frame'))
})()

;(() => {
  const manual = document.getElementById('link-dialog')
  const input = manual.querySelector('input')
  for (const button of document.querySelectorAll('.copy-link')) {
    const icon = button.querySelector('svg')
    const label = button.querySelector('span')
    const original = icon.innerHTML
    const name = button.getAttribute('aria-label')
    let timer
    button.addEventListener('click', async () => {
      const url = new URL(location.href)
      if(button.dataset.ids){
        url.search='';url.hash=''
        url.searchParams.set('group','Shared')
        url.searchParams.set('ids',button.dataset.ids)
      }
      const link = url.href
      try {
        await navigator.clipboard.writeText(link)
        clearTimeout(timer)
        button.classList.add('copied')
        button.setAttribute('aria-label', 'Link copied')
        icon.innerHTML = '<path d="m4 12 5 5L20 6"/>'
        if (label) label.textContent = 'Copied'
        timer = setTimeout(() => {
          button.classList.remove('copied')
          button.setAttribute('aria-label', name)
          icon.innerHTML = original
          if (label) label.textContent = 'Copy link'
        }, 1800)
      } catch {
        input.value = link
        manual.showModal()
        input.select()
      }
    })
  }
})()
