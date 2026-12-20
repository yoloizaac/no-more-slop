const studio = (() => {
  const $=id=>document.getElementById(id)
  const picture=$('picture'), seek=$('time'), play=$('play')
  const defaults = {format:'wide', layout:'cover', title:'', caption:'', view:0, word:'Lumen', duration:6, font:'grotesk'}
  const params = new URLSearchParams(location.search)
  // Custom text stays out of the request sent to the static host.
  const custom = new URLSearchParams(location.hash.slice(1))
  const keys = ['art','font','title','caption','word','format','layout','duration','view','paper','ink','accent']
  const get = k => custom.get(k) ?? params.get(k)
  const named = key => artById.get(key) || sources[0]
  const palette = i => ({paper:palettes[i][1],ink:palettes[i][2],accent:palettes[i][3]})
  const base = source=>({...defaults, art:source.key,layout:source.layout||'cover',...palette(source.theme), title:source.title, caption:source.caption, font:source.font})
  const state=base(named(get('art')))
  const paint = makePainter()
  let time = get('time')!==null ? clamp(Number(get('time'))||0,0,1000)/1000 : .67
  let playing=false, locked=false, frameId=0, clock=0, last=0, poseTimer, toastTimer
  const poses = [0,.25,.5,.75,1].map((t,i)=>{
    const b=document.createElement('button'), image=document.createElement('canvas'), span=document.createElement('span')
    image.setAttribute('aria-hidden','true')
    b.append(image,span)
    b.onclick=()=>{if(!locked){stop();time=t;draw()}}
    $('poses').append(b)
    return {t,b,image,span}
  })
  function toast(text){
    clearTimeout(toastTimer)
    $('toast').textContent=text
    toastTimer=setTimeout(()=>$('toast').textContent='',2200)
  }
  async function copy(value){
    try {await navigator.clipboard.writeText(value); toast('Copied')}
    catch {
      const modal=$('fallback'),input=modal.querySelector('textarea')
      input.value=value;modal.showModal();input.select()
    }
  }
  $('fallback').querySelector('button').onclick=()=>$('fallback').close()
  function writeLink(){
    if (locked) return
    stop()
    const u=new URL('https://yoloizaac.github.io/no-more-slop/studio/')
    const fields=new URLSearchParams()
    for (const k of keys) fields.set(k,state[k])
    fields.set('time',Math.round(time*1000))
    u.hash=fields.toString()
    copy(u.href)
  }
  $('share').onclick=writeLink
  function size(canvas,max,format=state.format){
    const [w,h]=frames[format],factor=Math.min(1,max/Math.max(w,h))
    const width=Math.round(w*factor),height=Math.round(h*factor)
    if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height}
  }
  function draw(){
    const t=clamp(time,0,1)
    size(picture, playing ? 896 : 1600)
    paint(picture,state,t,playing)
    seek.value=Math.round(t*1000)
    $('elapsed').textContent=(t*state.duration).toFixed(2)
    seek.setAttribute('aria-valuetext', (t*state.duration).toFixed(2)+' of '+state.duration+' seconds')
    for(const item of poses) item.b.setAttribute('aria-pressed',String(Math.abs(t-item.t)<.001))
    const label=playing?'Pause animation':t>=1?'Replay animation':'Play animation'
    if(play.getAttribute('aria-label')!==label){
      play.title=label+' (Space)';play.setAttribute('aria-label',label)
      play.querySelector('path').setAttribute('d',playing?'M4 2h4v16H4zm8 0h4v16h-4z':'M5 2L18 10 5 18Z')
    }
  }
  function drawPoses(){
    clearTimeout(poseTimer)
    if(playing || locked)return
    // Draw each pose using the current artwork cache, including the same map and camera.
    for (const p of poses){
      size(p.image,256)
      paint(p.image,state,p.t,false)
      p.span.textContent=(p.t*state.duration).toFixed(2)+'s'
      p.b.setAttribute('aria-label','Go to '+p.span.textContent)
    }
  }
  function redraw(){
    draw()
    clearTimeout(poseTimer)
    poseTimer=setTimeout(drawPoses,180)
  }
  function stop(){
    cancelAnimationFrame(frameId)
    if(playing){playing=false;redraw()}
  }
  function tick(now){
    if(!playing)return
    if(!clock)clock=now
    time=Math.min(1,last+(now-clock)/(1000*state.duration))
    if(time>=1){stop();return}
    draw()
    frameId=requestAnimationFrame(tick)
  }
  function toggle(){
    if(locked)return
    if(playing){stop();return}
    if(time>=1)time=0
    playing=true;last=time;clock=0
    frameId=requestAnimationFrame(tick)
  }
  play.onclick=toggle
  seek.oninput=()=>{stop();time=seek.valueAsNumber/1000;draw()}
  function stylePanel(){
    const s=named(state.art),isArt=state.layout==='art'
    $('lettering').hidden=isArt
    const native=isArt && s.id && state.format==='wide'
    for(const id of ['colour-head','palettes','inks'])$(id).hidden=!!native
    $('fold-wrap').hidden=s.key!=='fold'
    $('view-name').textContent=s.control
    $('amount').textContent=state.view
    picture.classList.toggle('tall',state.format==='vertical')
    picture.setAttribute('aria-label',s.name+(isArt?'':' · '+state.title))
    const ratio=contrast(state.ink,state.paper)
    $('ratio').textContent=native?'Select a layout to add type and colour.':isArt?'Artwork without added type':('Text on paper · '+ratio.toFixed(2)+':1')
    $('fix').hidden=isArt || ratio>=4.5
    $('proof-note').classList.toggle('warning',!isArt && ratio<4.5)
    $('ink').parentElement.hidden=isArt && !!s.id
    $('accent').parentElement.hidden=isArt && !!s.id
    for(const [i,b] of [...$('palettes').children].entries()){
      const active=Object.entries(palette(i)).every(([k,v])=>v===state[k])
      b.setAttribute('aria-pressed',String(active))
    }
    const selected=$('palettes').querySelector('[aria-pressed=true]')
    $('palette-name').textContent=selected?selected.title:'Custom'
    for(const el of $('starters').children)el.setAttribute('aria-pressed',String(el.value===s.key))
  }
  function sync(){
    for(const key of keys)$(key).value=state[key]
    stylePanel();redraw()
  }
  function loadSource(id,starter=false){
    if(locked)return
    stop()
    const next=named(id),old=named(state.art)
    const fresh=base(next)
    if(starter)Object.assign(state,fresh,{format:state.format})
    else{
      if(state.title===old.title)state.title=next.title
      if(state.caption===old.caption)state.caption=next.caption
      state.art=id;state.view=0
    }
    time=next.id?1:.67
    sync()
  }
  for(const [name,rows] of [['Change',sources.filter(s=>!s.id)],['Motion lab',sources.filter(s=>s.id)]]){
    const group=document.createElement('optgroup');group.label=name
    for(const s of rows){
      group.append(new Option(s.name,s.key))
      const card=document.createElement('button')
      const image=new Image()
      image.src='previews/'+s.key+'.webp';image.alt='';image.loading='lazy'
      card.value=s.key;card.append(image,s.name)
      card.onclick=()=>{
        if(locked)return
        const changed=state.title!==named(state.art).title || state.caption!==named(state.art).caption
        loadSource(s.key,!changed)
        $('workspace').scrollIntoView({block:'start'})
      }
      $('starters').append(card)
    }
    $('art').append(group)
  }
  $('art').onchange=e=>loadSource(e.target.value)
  palettes.forEach(([name,...colors],i)=>{
    const b=document.createElement('button')
    b.title=name;b.setAttribute('aria-label',name)
    for(const c of colors){const mark=document.createElement('i');mark.style.background=c;b.append(mark)}
    b.onclick=()=>{Object.assign(state,palette(i));sync()}
    $('palettes').append(b)
  })
  for(const key of keys.slice(1)){
    const input=$(key)
    input.oninput=()=>{
      if(locked)return
      stop()
      if(key==='word')input.value=input.value.replace(/[^a-z0-9]/ig,'').slice(0,8)
      state[key]=key==='view'||key==='duration'?Number(input.value):input.value
      stylePanel();redraw()
    }
  }
  $('fix').onclick=()=>{
    state.ink=contrast('#ffffff',state.paper)>contrast('#000000',state.paper)?'#ffffff':'#000000'
    sync()
  }
  $('reset').onclick=()=>{
    if(locked)return
    stop();Object.assign(state,base(named(state.art)))
    time=named(state.art).id?1:.67;sync()
  }
  // Use horizontal travel to change the subject. Leave vertical movement to page scrolling.
  let drag=null
  picture.onpointerdown=e=>{
    if(locked || !e.isPrimary || e.button!==0)return
    drag={x:e.clientX,y:e.clientY,view:state.view,id:e.pointerId,moved:false}
    picture.setPointerCapture(e.pointerId)
  }
  picture.onpointermove=e=>{
    if(!drag || drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x
    if(!drag.moved && Math.abs(dx)<7)return
    drag.moved=true;stop()
    state.view=Math.round(clamp(drag.view+dx/picture.clientWidth*220,-100,100))
    $('view').value=state.view;$('amount').textContent=state.view
    redraw()
  }
  picture.onpointerup=e=>{if(drag?.id===e.pointerId && !drag.moved)toggle();drag=null}
  picture.onpointercancel=picture.onlostpointercapture=()=>{drag=null}
  $('expand').hidden=!document.fullscreenEnabled
  $('expand').onclick=async()=>{try{await $('surface').requestFullscreen()}catch{toast('Full screen unavailable')}}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  document.addEventListener('keydown',e=>{
    if(locked || document.querySelector('dialog[open]') || e.target.closest('input,select,textarea,button,a') || e.ctrlKey || e.altKey || e.metaKey)return
    if(e.key===' '){e.preventDefault();toggle()}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();stop()
      time=clamp(time+(e.key==='ArrowRight'?1:-1)/(state.duration*30),0,1);draw()
    }
  })
  for(const k of keys.slice(1)){
    const val=get(k),input=$(k)
    if(val===null)continue
    if(k==='view')state.view=clamp(Math.round(Number(val)||0),-100,100)
    else if(input.options){
      if([...input.options].some(o=>o.value===val))state[k]=k==='duration'?Number(val):val
    }else if(input.type==='color'){
      if(/^#[0-9a-f]{6}$/i.test(val))state[k]=val.toLowerCase()
    }else if(k==='word')state.word=val.replace(/[^a-z0-9]/ig,'').slice(0,8)
    else state[k]=val.replace(/[\r\n]/g,' ').slice(0,input.maxLength)
  }
  const ready=Promise.allSettled([...document.fonts].filter(f=>!f.family.includes('Chakra')&&!f.family.includes('Courier')).map(f=>f.load())).then(()=>{sync();drawPoses()})
  return {state,ready,paint,stop,copy,toast,get time(){return time},lock(value){locked=value; if(!value)redraw()}}
})()
