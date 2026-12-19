// Set the word before the original renderers measure their SVG, text or canvas.
;(() => {
  const url = new URL(location.href)
  const valid = /^[A-Za-z0-9]{1,8}$/
  const requested = url.searchParams.get('word')
  const word = valid.test(requested || '') ? requested : 'Lumen'
  for (let n = 1; n <= 21; n++) {
    const slide = document.getElementById('s' + n)
    slide.setAttribute('aria-label', word)
    for (const el of slide.querySelectorAll('[aria-label="Lumen"],[aria-label="Care Label"]')) el.setAttribute('aria-label', word)
    const nodes = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT)
    for (let text = nodes.nextNode(); text; text = nodes.nextNode()) {
      if (text.data === 'Lumen' && !text.parentElement.closest('aside')) text.data = word
    }
  }
  const editor = document.getElementById('type-editor')
  const input = editor.querySelector('input')
  input.value = word
  editor.querySelector('[data-close]').onclick = () => editor.close()
  editor.querySelector('[data-reset]').onclick = () => { input.value = 'Lumen'; input.select() }
  editor.querySelector('form').onsubmit = event => {
    event.preventDefault()
    if (!valid.test(input.value)) return
    if (input.value === 'Lumen') url.searchParams.delete('word')
    else url.searchParams.set('word', input.value)
    const current = Number(Deck.current().id.slice(1))
    url.hash = current > 0 && current <= 21 ? current : 1
    if (url.href === location.href) {
      editor.close()
      Deck.replay()
    } else location.assign(url)
  }
  document.querySelector('[data-try]').onclick = () => editor.showModal()
  document.querySelector('[data-browse]').onclick = () => Deck.index()
  document.querySelector('.rv-block-word-pill').onclick = () => Deck.replay()
  document.querySelector('.rv-block-word-art').removeAttribute('aria-hidden')
})()
