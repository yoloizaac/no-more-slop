// One decoder for every cut. Switching carries the current moment over.
;(() => {
  const $ = s => document.querySelector(s)
  const video = $('video'), watch = $('#watch'), save = $('#save')
  const params = new URLSearchParams(location.search)
  const second = document.body.classList.contains('second')
  const cuts = [...document.querySelectorAll('[data-cut]')]
  const names = cuts.map(button=>button.dataset.cut)
  const info = second ? [
    'Rebuilt in the 4:3 proportions of the reference.',
    'A vertical layout with the eye, hands and words anchored for a phone.',
    'The film plays on a three-dimensional laptop at a desk after dark.',
    'A widescreen cut for inserting into a presentation.',
    'The source film without the black bars, including its original end card.'
  ] : [
    'Rebuilt type and objects in the original screen proportions.',
    'A tall composition with new line breaks and more room for the hand.',
    'The reconstruction tracked back onto the moving laptop screen.',
    'The recorded screen with the camera movement and perspective corrected.'
  ]
  const shots = second ? [
    [0,'Question','A mouth, a microphone and a notebook interrupt the question. An eye opens over the same sentence.'],
    [144,'Portrait','A thin line follows the glowing profile. The answer arrives on either side of the head.'],
    [215,'Puzzle','The 27 blocks start together. Each painted face turns with its block as the layers separate.'],
    [262,'Action','The wheels turn and the rider leans into the jump. The word holds its position.'],
    [306,'Intention','The open pages follow a blue line. Each leaf turns around the same spine.'],
    [345,'Curiosity','The bright label and moving grooves make the direction of rotation visible.'],
    [448,'Hands','Two hands reach from opposite corners. The sentence clears to leave room for a heart.'],
    [514,'Love','Each block turns to reveal a letter. The four parts scatter and meet one more time.']
  ] : [
    [1,'Question','The handwritten opening lasts a fraction of a second. The line shrinks to let the question finish.'],
    [139,'Portrait','The type stays still while an arc sweeps over a glowing profile. Keep your eye on the edge of the face.'],
    [219,'Orbit','The nearer objects grow larger. Watch the heart pass the record to see how the circle tilts.'],
    [259,'Action','The lens projects beyond the camera body. A red spark breaks the silhouette as the shutter turns.'],
    [305,'Intention','The book takes the camera’s place. The type lands in the same spot, so the eye can stay there.'],
    [343,'Curiosity','The red ribbon from the book returns as music notes. The label on the record moves with the beat.'],
    [445,'Gesture','The hand opens into the space between the words. The brighter fingertips separate from the dark field.'],
    [594,'Love','Four letters settle after the objects leave. Switch to Restoration to see how the original recording ended.']
  ]
  const endFrame = () => !second ? 611 : names[current]==='restored' ? 732 : 677
  const clamp = v => Math.max(0, Math.min(endFrame()/30, Number(v) || 0))
  const stamp = n => (n / 30).toFixed(1).padStart(4,'0')
  let current = Math.max(0,names.indexOf(params.get('cut')))
  let playing = false, walking = false, pending = null, ticket = 0, scheduled = 0, prior = -1
  let point = clamp(params.get('at'))
  const articles = []
  const buttons = shots.map(([frame,title,copy],index) => {
    const button = document.createElement('button')
    button.innerHTML = '<img loading="lazy" src="shot-'+index+'.webp" alt=""><span>'+stamp(frame)+' s</span>'+title
    button.onclick = () => {
      if (walking) exitWalk()
      pause()
      seek(frame/30)
      $('#screening').scrollIntoView({block:'start'})
      remember()
    }
    $('#frames').append(button)
    const a = document.createElement('article')
    a.innerHTML = '<span>'+stamp(frame)+' s</span><h2>'+title+'</h2><p>'+copy+'</p>'
    $('#sequence').append(a)
    articles.push(a)
    return button
  })
  const starts = second ? [0,115,193,250,299,331,415,478] : [0,116,192,251,298,333,415,478]
  function showShot(t) {
    const i = Math.max(0, starts.filter(n=>n<=t*30+.01).length-1)
    if (prior===i) return
    prior=i
    for (const list of [buttons,articles]) list.forEach((el,j)=>el.setAttribute('aria-current',String(j===i)))
  }
  function url() {
    const u = new URL(location.href)
    u.hash = ''
    u.search = new URLSearchParams({cut:names[current],at:clamp(point).toFixed(3)})
    return u.href
  }
  function remember() {
    if (location.protocol !== 'file:') history.replaceState(null,'',url())
  }
  function seek(t) {
    point = clamp(t)
    showShot(point)
    if (video.readyState === 0) {
      pending=point
      video.preload='auto'
      if (video.networkState===0) video.load()
    } else {
      pending=null
      if (Math.abs(video.currentTime-point)>.008) video.currentTime=point
    }
  }
  function pause() {
    playing=false
    ticket++
    video.pause()
  }
  async function start() {
    const request=++ticket
    playing=true
    video.controls=true
    watch.hidden=true
    try { await video.play() }
    catch {
      if (request!==ticket) return
      playing=false
      watch.hidden=!!video.error
    }
  }
  function loadCut(i,initial=false) {
    const resume=!initial && !video.paused && !video.ended
    if(!initial && video.readyState>=2 && !video.seeking)point=video.currentTime
    pause()
    current=i
    const key=names[i]
    const path=key+'.mp4'
    $('#error').hidden=true
    point=clamp(point)
    $('#error a').href=save.href=path
    save.download=(second?'Change II':'Change')+' - '+key+'.mp4'
    cuts.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))
    $('#description').textContent=info[i]
    $('.projection').classList.toggle('tall',i===1 || i===2)
    video.toggleAttribute('data-slide',key==='slide')
    $('#cuts small span').textContent=second?(key==='restored'?'00:24.4':'00:22.6'):'00:20.4'
    video.controls=false
    watch.hidden=false
    video.poster=key+'.jpg'
    pending = point>0 ? point : null
    video.preload = pending===null?'none':'auto'
    video.src = path
    if (resume) start()
    if (!initial) remember()
    showShot(point)
  }
  video.onloadedmetadata=()=>{ if (pending!==null) seek(pending) }
  video.ontimeupdate=()=>{
    if (pending!==null || walking || video.seeking || video.readyState<2) return
    point=video.currentTime
    showShot(point)
  }
  video.onplay=()=>{ playing=true;watch.hidden=true }
  video.onpause=()=>{ if (video.paused) playing=false }
  video.onended=()=>{ playing=false;watch.hidden=false;video.controls=false }
  video.onerror=()=>{ if (video.error) {playing=false;$('#error').hidden=false;watch.hidden=true;video.controls=true} }
  watch.onclick=start
  video.onclick=()=>{if(!walking && !video.controls)start()}
  cuts.forEach((el,i)=>el.onclick=()=>{if(i!==current)loadCut(i)})
  let timer
  $('#copy').onclick=async()=>{
    pause()
    if(video.readyState>=2 && !video.seeking) point=video.currentTime
    remember()
    const link = new URL(url())
    if(location.protocol==='file:')link.href='https://yoloizaac.github.io/no-more-slop/change/'+(second?'ii/':'')+link.search
    try {
      await navigator.clipboard.writeText(link.href)
      $('#copy').textContent='Link copied'
      clearTimeout(timer)
      timer=setTimeout(()=>$('#copy').textContent='Copy moment',1900)
    } catch {
      const input=$('#link')
      input.hidden=false;input.value=link.href;input.select()
    }
  }

  // Normal scrolling stays native. Only explicit scroll mode seeks the video.
  function follow() {
    scheduled=0
    if (!walking) return
    const box = $('#sequence').getBoundingClientRect()
    const mobile = matchMedia('(max-width:780px)').matches
    const top = mobile ? $('.stage').offsetHeight : 0
    const centre = top + (innerHeight - top) / 2
    // Equal reading space per thought, even for a cut lasting half a second.
    const row = box.height / shots.length
    const phase = Math.max(0, Math.min(shots.length - .001,(centre-box.top)/row))
    const i = Math.floor(phase), u = phase-i
    const [first,pose,last] = [starts[i],shots[i][0],starts[i+1] ?? endFrame()]
    const blend = x => x*x*(3-2*x)
    const frame = u<.5 ? first+(pose-first)*blend(u*2) : pose+(last-pose)*blend(2*u-1)
    seek(frame/30)
  }
  function schedule() { if (!scheduled) scheduled=requestAnimationFrame(follow) }
  function exitWalk() {
    walking=false
    window.removeEventListener('scroll',schedule)
    window.removeEventListener('resize',schedule)
    $('#screening').classList.remove('walk')
    $('#sequence').hidden=$('#walk-bar').hidden=true
    $('#cuts').hidden=$('#scroll').hidden=false
    video.controls=true
    $('#screening').scrollIntoView({block:'start'})
    remember()
    $('#scroll').focus({preventScroll:true})
  }
  $('#scroll').hidden=false
  $('#scroll').onclick=()=>{
    pause()
    walking=true
    video.controls=false
    watch.hidden=true
    $('#screening').classList.add('walk')
    $('#sequence').hidden=$('#walk-bar').hidden=false
    $('#cuts').hidden=$('#scroll').hidden=true
    $('#screening').scrollIntoView({block:'start'})
    $('#exit').focus({preventScroll:true})
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    schedule()
  }
  $('#exit').onclick=exitWalk
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && walking)exitWalk()})
  loadCut(current,true)
})()
