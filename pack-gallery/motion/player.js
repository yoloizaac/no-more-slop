// One active canvas per page. A still or a print needs no animation loop.
function paintStudy(canvas, study, word) {
  const context = canvas.getContext('2d', { alpha: false })
  const draw = window.MotionStudies[study.key](context, word)
  return (time, view) => {
    context.save()
    try {
      context.scale(canvas.width / 1920, canvas.height / 1080)
      context.beginPath()
      draw(time, view)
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
  const paint = paintStudy(canvas, study, word)
  root.querySelector('.motion-view span').textContent = study.control
  let running = false, token = 0, previous = 0
  const sound = window.MotionStudies[study.key].sound?.(play, () => {
    if (!running) setPlaying(true)
  })
  let t = initial ? initial.time / 1000 : autoplay ? 0 : 1
  if (initial) view.value = initial.angle
  function refresh() {
    paint(t, view.valueAsNumber / 100)
    seek.value = Math.round(t * 1000)
    const seconds = (study.duration * t).toFixed(1)
    label.textContent = seconds + 's'
    seek.setAttribute('aria-valuetext', seconds + ' of ' + study.duration + ' seconds')
    reset.disabled = view.valueAsNumber === 0
  }
  function tick(now) {
    if (previous) t = Math.min(1, t + Math.max(0, now - previous) / (study.duration * 1000))
    previous = now
    sound?.beat(t,view.valueAsNumber / 100)
    refresh()
    if (t >= 1) setPlaying(false)
    else token = requestAnimationFrame(tick)
  }
  function setPlaying(active) {
    cancelAnimationFrame(token)
    running = active
    if (active) {
      if (t >= 1) t = 0
      previous = 0
      token = requestAnimationFrame(tick)
    } else sound?.stop()
    const name = active ? 'Pause' : t >= 1 ? 'Replay' : 'Play'
    play.setAttribute('aria-label', name + ' animation')
    play.title = name
    play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (active ? 'M7 5h3v14H7zm7 0h3v14h-3z' : 'M7 4l13 8L7 20z') + '"/></svg>'
  }
  const visibility = () => { previous = 0 }
  document.addEventListener('visibilitychange', visibility)
  play.onclick = () => setPlaying(!running)
  seek.oninput = () => { t = seek.valueAsNumber / 1000; setPlaying(false); refresh() }
  view.oninput = refresh
  reset.onclick = () => { view.value = 0; refresh() }
  refresh()
  setPlaying(autoplay && !initial)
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
