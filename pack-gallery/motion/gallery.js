// The deck owns movement between slides. Only the active study owns a canvas.
;(() => {
  const strip = document.createElement('div')
  strip.id = 'motion-strip'
  strip.hidden = true
  strip.innerHTML = '<div class="motion-transport"></div>' +
    '<button type="button" class="edition-toggle">Earlier version</button>'
  const transport = strip.firstElementChild
  const toggle = strip.lastElementChild
  if (!Deck.PRINT) document.body.append(strip)
  let active, previous
  function changeEdition(slide, study, earlier) {
    slide.classList.toggle('motion-revised', !earlier)
    const note = slide.querySelector('.notes')
    if (study.id < 67) {
      if (!note.dataset.earlier) note.dataset.earlier = note.textContent
      note.textContent = earlier ? note.dataset.earlier : study.note
    }
  }
  for (const study of motionProgram) {
    const slide = document.getElementById('s' + study.id)
    function mount(autoplay, printing) {
      const canvas = document.createElement('canvas')
      const word = study.key === 'fold' ? slide.getAttribute('aria-label') : 'Lumen'
      const small = innerWidth < 800
      const w = printing ? 1440 : small ? 960 : study.key === 'print' ? 1280 : 1920
      canvas.width = w; canvas.height = w * 9 / 16
      canvas.className = 'motion-screen'
      canvas.setAttribute('aria-hidden', 'true')
      slide.append(canvas)
      if (printing) {
        paintStudy(canvas, study, word)(1, 0)
        return
      }
      const show = () => {
        if (canvas.isConnected && slide.classList.contains('active')) {
          active = playStudy(transport, canvas, study, {word,autoplay})
        }
      }
      if (document.fonts.status === 'loaded') show()
      else document.fonts.ready.then(show)
    }
    Deck.on(slide.id, {
      enter(el, arrival) {
        const earlier = previous === el
        changeEdition(el, study, earlier)
        strip.hidden = false
        document.body.classList.add('study-active')
        toggle.hidden = study.id >= 67
        toggle.textContent = earlier ? 'Back to 3D' : 'Earlier version'
        toggle.setAttribute('aria-pressed', String(earlier))
        toggle.onclick = () => {
          previous = earlier ? null : el
          Deck.replay()
          toggle.focus({preventScroll:true})
        }
        transport.hidden = earlier
        if (!earlier) mount(arrival.play, false)
      },
      leave(el) {
        active?.destroy()
        active = undefined
        el.querySelector('.motion-screen')?.remove()
        strip.hidden = true
        document.body.classList.remove('study-active')
      },
      final(el) {
        changeEdition(el, study, false)
        mount(false, true)
      }
    })
  }
  Deck.onChange(slide => { if (slide !== previous) previous = null })
  const pause = () => active?.pause()
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
  document.addEventListener('keydown', event => {
    if (!active || event.key.toLowerCase() !== 'p' || event.ctrlKey || event.altKey || event.metaKey ||
      event.target.closest('input,select,textarea') || document.querySelector('dialog[open]')) return
    event.preventDefault()
    transport.querySelector('.motion-play').click()
  })
})()
