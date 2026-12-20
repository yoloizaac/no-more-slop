// Each study gets a short editorial judgement. Only three have a prior edition.
// Marks follow the design review rubric. For unlettered work, assess legibility
// of the subject in place of type. Do not assign a fictional starting grade.
const motionNotes = {
  fold: ['55545','55445','The ink belongs to the paper. Even a long name stays on the same panels as they open. In the first close-up you can only read fragments.'],
  studio: ['55455','45445','The chair and desk start as footprints on the plan. You can follow both as the walls rise. The smaller dimension labels need a larger screen.'],
  relief: ['45455','45445','The pin stays on the water as the contour lines become cliffs. The close-up makes the shelter of the bay clear, though the wider route leaves the frame.'],
  print: ['55445',null,'The yellow field keeps the bill and fish easy to find. Close up, the ink dots do most of the modelling. At thumbnail size they merge into solid colour.'],
  orrery: ['45454',null,'The eye appears on the wall before the brass parts make sense as a group. The darkest parts of the mechanism are hard to separate on a dim display.'],
  postcards: ['45454',null,'The lighthouse leads the move from one print to a whole set. Only the central title is meant to be read in full. Use the postcard control to bring another print forward.'],
  afterbeat: ['44554',null,'Each coloured impression has a matching sound. The same control sets their timing. A wide echo makes the gap between the lines of lettering harder to read.'],
  crossing: ['45544',null,'The crossing is a single point you can read against both axes. The small timetable labels are easiest to follow on a wide screen. Both trains take 36 minutes.'],
  moon: ['55454',null,'The closest bamboo crosses the frame first. The moon barely moves. Those different speeds give the flight depth even when the distant birds become hard to pick out.']
}

function motionWorkshop({initial, art, player, changed}) {
  const {pad, grade, score, dimensions} = collection
  const root = document.getElementById('workshop')
  const get = id => document.getElementById('lab-' + id)
  const canvas = root.querySelector('canvas')
  const transport = root.querySelector('.motion-transport')
  const old = document.getElementById('field-edition')
  const toggle = get('earlier')
  const stops = {
    fold:['First crease','Unfold','Rest'], studio:['Plan','Raise walls','Cutaway'],
    relief:['Map','Zoom','Cove'], print:['Dots','Colour','Print'],
    postcards:['Close-up','Spread','Rack'], afterbeat:['Needle','Lettering','Echo'],
    crossing:['The line','Crossing','Timetable'], orrery:['Parts','Turn','Eye'],
    moon:['Bamboo','Flight','Moon']
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let index = Math.max(0, motionProgram.findIndex(s => s.id === Number(initial)))
  let session, generation = 0
  const params = new URLSearchParams(location.search)
  const inRange = (key,min,max) => {
    const n = Number(params.get(key))
    return params.has(key) && Number.isInteger(n) && n>=min && n<=max
  }
  let saved = params.get('view') === 'motion' && motionProgram[index].id === Number(initial) &&
    inRange('time',0,1000) && inRange('angle',-100,100) ?
    {time:Number(params.get('time')),angle:Number(params.get('angle')),earlier:params.get('earlier')==='1'} : null
  let notice
  get('copy').onclick = async () => {
    if (!session) return
    session.pause()
    const frame = session.frame()
    const url = new URL('https://yoloizaac.github.io/no-more-slop/')
    url.search = new URLSearchParams({view:'motion',study:motionProgram[index].id,...frame})
    if (!old.hidden) url.searchParams.set('earlier','1')
    try {
      await navigator.clipboard.writeText(url.href)
      clearTimeout(notice)
      get('status').textContent = 'Frame link copied'
      notice = setTimeout(() => { get('status').textContent = '' },2000)
    } catch {
      const dialog = document.getElementById('frame-link')
      const input = dialog.querySelector('input')
      input.value = url.href
      dialog.showModal()
      input.select()
    }
  }
  const result = code => grade(code) + ' ' + score(code)
  function compare(earlier) {
    if (earlier) session?.pause()
    toggle.setAttribute('aria-pressed', String(earlier))
    toggle.textContent = earlier ? 'Back to 3D' : 'Earlier version'
    old.hidden = !earlier
    canvas.setAttribute('aria-hidden', String(earlier))
    transport.inert = earlier
    get('create').hidden = earlier
    get('cues').hidden = earlier
    transport.classList.toggle('muted',earlier)
  }
  toggle.onclick = () => compare(old.hidden)
  get('create').onclick=()=>{
    if(!session || !old.hidden) return
    session.pause()
    const {time,angle}=session.frame()
    const query=new URLSearchParams({art:motionProgram[index].key,layout:'art',time,view:angle})
    location.assign('studio/index.html?'+query)
  }
  let grip
  canvas.onpointerdown=e=>{
    if(!session || !e.isPrimary || e.button!==0 || !old.hidden)return
    grip={id:e.pointerId,x:e.clientX,start:session.frame().angle,active:false}
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove=e=>{
    if(!grip || e.pointerId!==grip.id)return
    const d=e.clientX-grip.x
    if(!grip.active && Math.abs(d)<7)return
    if(!grip.active)session.pause()
    grip.active=true
    const knob=transport.querySelector('.motion-view input')
    knob.value=Math.round(grip.start+d/canvas.clientWidth*220)
    knob.dispatchEvent(new Event('input'))
  }
  canvas.onpointerup=e=>{
    if(grip?.id===e.pointerId && !grip.active)transport.querySelector('.motion-play')?.click()
    grip=null
  }
  canvas.onpointercancel=canvas.onlostpointercapture=()=>{grip=null}
  const thumbs = motionProgram.map((s,i) => {
    const b = document.createElement('button')
    const img = new Image()
    img.src = art('stills/current/pack-gallery/' + pad(s.id) + '.webp')
    img.alt = ''
    const name = document.createElement('span')
    name.textContent = s.name
    b.append(img,name)
    get('studies').append(b)
    b.onclick = () => {
      select(i)
      if (root.getBoundingClientRect().top < -10) root.scrollIntoView({block:'start'})
    }
    return b
  })
  function drawStudy() {
    session?.destroy()
    session = null
    const request = ++generation
    const s = motionProgram[index]
    const [mark, before, critique] = motionNotes[s.key]
    get('position').textContent = pad(index+1) + ' / ' + pad(motionProgram.length)
    get('title').textContent = s.name
    grip=null
    get('create').disabled=true
    get('cues').replaceChildren(...stops[s.key].map((name,i)=>{
      const cue=document.createElement('button')
      const position=[0,s.key==='crossing'?510:500,1000][i]
      cue.textContent=name
      cue.title=(s.duration*position/1000).toFixed(2)+' seconds'
      cue.onclick=()=>{
        const clock=transport.querySelector('.motion-time input')
        if(!clock)return
        clock.value=position
        clock.dispatchEvent(new Event('input'))
      }
      return cue
    }))
    get('method').textContent = s.technique
    get('note').textContent = s.note
    get('open').href = player({path:'pack-gallery',slide:s.id})
    get('grade').textContent = (before ? result(before)+' → ' : '') + result(mark)
    get('critique').textContent = critique
    const names = before ? dimensions : ['Legibility', ...dimensions.slice(1)]
    get('breakdown').replaceChildren(...names.map((text,i) => {
      const row = document.createElement('div')
      const name = document.createElement('dt')
      const value = document.createElement('dd')
      name.textContent = text
      value.textContent = (before ? before[i]+' → ' : '') + mark[i] + '/5'
      row.append(name, value)
      return row
    }))
    get('review').open = false
    thumbs.forEach((item,i) => item.setAttribute('aria-pressed',String(i===index)))
    toggle.hidden = !before
    if (before) old.src = art('stills/field/pack-gallery/' + pad(s.id) + '.webp')
    const initialFrame = saved
    saved = null
    compare(!!(before && initialFrame?.earlier))
    get('copy').disabled = true
    get('status').textContent = ''
    canvas.setAttribute('aria-label',s.name)
    const small = innerWidth < 650
    canvas.width = small ? 800 : s.key==='print' ? 1152 : 1600
    canvas.height = canvas.width * 9 / 16
    document.fonts.ready.then(() => {
      if (request!==generation || root.hidden) return
      session = playStudy(transport,canvas,s,{initial:initialFrame,autoplay:old.hidden && !reduced.matches &&
        !new URLSearchParams(location.search).has('still') && !document.querySelector('dialog[open]')})
      get('copy').disabled = false
      get('create').disabled = false
    })
  }
  function select(i) {
    index = (i+motionProgram.length)%motionProgram.length
    drawStudy()
    changed()
  }
  get('prev').onclick = () => select(index-1)
  get('next').onclick = () => select(index+1)
  document.addEventListener('keydown', event => {
    if (root.hidden || document.querySelector('dialog[open]') || event.altKey || event.metaKey ||
      event.ctrlKey || event.target.closest('input,select,textarea,[contenteditable]')) return
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault()
      select(index+(event.key==='ArrowLeft'?-1:1))
    }
  })
  get('film').onclick = event => {
    session?.pause()
    const watch = document.getElementById('watch-demo')
    if (watch && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault()
      watch.click()
    }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) session?.pause() })
  reduced.addEventListener('change', () => { if (!root.hidden) drawStudy() })
  return {
    get id() { return motionProgram[index].id },
    open(id) {
      root.hidden = false
      if (id) index = Math.max(0,motionProgram.findIndex(s => s.id === id))
      drawStudy()
    },
    close() {
      grip=null
      root.hidden = true
      generation++
      session?.destroy()
      session = null
      canvas.width = canvas.height = 1
    }
  }
}
