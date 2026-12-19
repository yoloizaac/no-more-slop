// One active canvas per page. A still or a print needs no animation loop.
function paintStudy(canvas, study, word) {
  const context = canvas.getContext('2d', { alpha: false })
  const draw = window.MotionStudies[study.key](context, word)
  return (time, view, playing = false) => {
    context.save()
    try {
      context.scale(canvas.width / 1920, canvas.height / 1080)
      context.beginPath()
      draw(time, view, playing)
    } finally {
      context.restore()
    }
  }
}

function playStudy(root, canvas, study, { word = 'Lumen', autoplay = false, initial } = {}) {
  root.innerHTML = '<button type="button" class="motion-play"></button>' +
    '<label class="motion-time"><input type="range" min="0" max="1000" step="1" aria-label="Animation time"><output></output></label>' +
    '<label class="motion-view"><span></span><input type="range" min="-100" max="100" value="0" step="1"></label>' +
    '<button type="button" class="motion-reset" aria-label="Reset view" title="Reset view"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/></svg></button>'
  const play = root.querySelector('.motion-play')
  const seek = root.querySelector('.motion-time input')
  const view = root.querySelector('.motion-view input')
  const reset = root.querySelector('.motion-reset')
  const label = root.querySelector('output')
  // An 880px preview should not redraw a 1920px sheet on every tick.
  // Repaint at the original resolution on pause, seek and the final frame.
  const fullWidth = canvas.width
  const resolution = () => {
    const screen = canvas.getBoundingClientRect().width * Math.min(devicePixelRatio,1.5)
    return Math.min(fullWidth, Math.max(640,16*Math.ceil(screen/16)))
  }
  const layers = study.key === 'print' || study.key === 'orrery'
  const minWidth = study.key === 'crossing' ? 960 : 640
  let liveWidth = Math.min(resolution(), layers ? 800 : 1152)
  let paint, preview, slow = 0
  root.querySelector('.motion-view span').textContent = study.control
  let running = false, token = 0, previous = 0
  const sound = window.MotionStudies[study.key].sound?.(play, () => {
    if (!running) setPlaying(true)
  })
  let t = initial ? initial.time / 1000 : autoplay ? 0 : 1
  if (initial) view.value = initial.angle
  function refresh() {
    const width = running ? liveWidth : fullWidth
    if (canvas.width !== width) {
      canvas.width = width
      canvas.height = width * 9 / 16
    }
    // Ink and shadow masks are created at the target resolution. The
    // other studies share one set of geometry between playback and stills.
    const draw = running && layers ? (preview ??= paintStudy(canvas, study, word)) :
      (paint ??= paintStudy(canvas, study, word))
    draw(t, view.valueAsNumber / 100, running)
    seek.value = Math.round(t * 1000)
    const seconds = (study.duration * t).toFixed(1)
    label.textContent = seconds + 's'
    seek.setAttribute('aria-valuetext', seconds + ' of ' + study.duration + ' seconds')
    reset.disabled = view.valueAsNumber === 0
  }
  function tick(now) {
    if (previous) {
      const elapsed = Math.max(0, now-previous)
      t = Math.min(1, t + elapsed / (study.duration * 1000))
      if (liveWidth>minWidth && elapsed>38 && ++slow>=3) {
        liveWidth = Math.max(minWidth, Math.floor(liveWidth * .8 / 16)*16)
        preview = null
        slow = 0
      }
    }
    previous = now
    sound?.beat(t,view.valueAsNumber / 100)
    if (t >= 1) setPlaying(false)
    else { refresh(); token = requestAnimationFrame(tick) }
  }
  function setPlaying(active) {
    cancelAnimationFrame(token)
    running = active
    if (active) {
      if (t >= 1) t = 0
      previous = 0
      token = requestAnimationFrame(tick)
    } else {
      sound?.stop()
      refresh()
    }
    const name = active ? 'Pause' : t >= 1 ? 'Replay' : 'Play'
    play.setAttribute('aria-label', name + ' animation')
    play.title = name
    play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (active ? 'M7 5h3v14H7zm7 0h3v14h-3z' : 'M7 4l13 8L7 20z') + '"/></svg>'
  }
  const visibility = () => { previous = 0 }
  document.addEventListener('visibilitychange', visibility)
  play.onclick = () => setPlaying(!running)
  seek.oninput = () => { t = seek.valueAsNumber / 1000; setPlaying(false) }
  view.oninput = refresh
  reset.onclick = () => { view.value = 0; refresh() }
  setPlaying(autoplay && !initial)
  if (running) refresh()
  return {
    frame() { return {time:seek.valueAsNumber, angle:view.valueAsNumber} },
    pause() { setPlaying(false) },
    destroy() {
      cancelAnimationFrame(token)
      sound?.destroy()
      document.removeEventListener('visibilitychange', visibility)
      root.replaceChildren()
    }
  }
}
