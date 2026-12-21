// Text and images edited here stay in this tab. A shared link identifies only
// the original layout. PNGs and projects include the user's local changes.
const printStudio=(()=>{
  const {$,node,listen,copy,bookmark,route,query}=desk
  const {key,defaults}=posterKit
  let series=posterKit.series[0],designs=series.items
  const galleryParams=()=>series.id==='poems'?{for:'poster',series:'poems'}:{for:'poster'}
  const library='https://yoloizaac.github.io/no-more-slop/make/?'
  const grid=$('print-grid'),canvas=$('print-canvas'),status=$('print-status')
  const values=new Map(),photos=new Map()
  let active=null,source=null,ticket=0,timer=0,phase=2,painting=0,encoding
  const link=()=>active?library+'for=poster&poster='+active.id:
    series.id==='poems'?library+new URLSearchParams(galleryParams()):''
  const num=i=>String(i+1).padStart(2,'0')
  const get=d=>{
    if(!values.has(d.id))values.set(d.id,defaults(d))
    return values.get(d.id)
  }
  function close(){
    tool('view')
    cancelAnimationFrame(timer);cancelAnimationFrame(painting);ticket++
    if(encoding)encoding.abort()
    encoding=null;$('print-clip').textContent='Save MP4 ↓'
    $('print-jump').hidden=true
    active=source=null
  }
  function credit(d){
    return 'Reel reference by '+series.author+' · '+d.at+' s'+(d.by?' · Photo by '+d.by:'')
  }
  function arrange(params){
    series=posterKit.collection(params);designs=series.items
    const poem=series.id==='poems'
    $('reel-study').classList.toggle('poem-mode',poem)
    const [title,subtitle]=series.name.split(' ')
    $('print-heading').replaceChildren(title+' ',node('em','',subtitle))
    $('print-issue').textContent='Design references / 01–'+num(designs.length-1)
    $('reel-source').href='https://www.instagram.com/reel/'+series.reel+'/'
    $('reel-source').textContent='Original reel by '+series.author+' ↗'
    $('print-about').textContent=poem?'Seven photographs, seven short poems.':'Five editable interpretations with new photography.'
    for(const [i,b] of [...$('print-series').children].entries()){
      const dest=i?{for:'poster',series:'poems'}:{for:'poster'}
      b.href=(guide.bundle?'#':'?')+new URLSearchParams(dest)
      if(posterKit.series[i]===series)b.setAttribute('aria-current','page')
      else b.removeAttribute('aria-current')
      b.onclick=e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
        e.preventDefault()
        if(posterKit.series[i]!==series){route(dest,true);desk.show()}
      }
    }
    $('print-play').querySelector('span').textContent='Watch all · '+designs.length*printMotion.seconds+'s'
    $('print-deck').textContent=poem?'Make a seven-slide deck':'Make a five-slide deck'
    if($('print-pack'))$('print-pack').href=series.base+'.zip'
  }
  function gallery(){
    document.title=series.name+' · '+series.author+' · No More Slop'
    grid.replaceChildren()
    designs.forEach((d,i)=>{
      const a=node('a','print-tile'),meta=node('div','print-bar')
      const params=new URLSearchParams({for:'poster',poster:d.id})
      a.href=(guide.bundle?'#':'?')+params
      a.onclick=e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
        e.preventDefault()
        route(params,false,{fromPrints:true})
      }
      const img=desk.thumb(key(d),'',false)
      meta.append(node('span','eyebrow',num(i)+' / '+(d.poem?'Poem':d.at+' s')),node('span','','↗'))
      const s=get(d)
      if(s.edited){
        const small=node('canvas')
        small.width=500;small.height=d.poem?667:750
        posterArt.draw(small,d,s,s.custom||photos.get(d.id))
        img.src=small.toDataURL('image/jpeg',.93)
      }
      a.append(img,meta,node('h2','',d.name),node('p','',d.technique+(s.edited?' · Edited':'')))
      grid.append(a)
    })
  }
  function paint(n=2){
    if(!active||active.photo&&!source)return
    phase=n
    posterArt.draw(canvas,active,get(active),source,phase)
    const mini=$('print-jump').firstChild
    mini.height=active.poem?192:216
    mini.getContext('2d').drawImage(canvas,0,0,mini.width,mini.height)
    canvas.setAttribute('aria-label',active.name+' · '+active.steps[phase])
    for(const [j,b] of [...$('print-steps').children].entries())b.setAttribute('aria-pressed',String(phase===j))
    $('print-instruction').textContent=active.steps[phase]
  }
  function select(n){
    cancelAnimationFrame(timer);cancelAnimationFrame(painting)
    $('print-replay').textContent='Replay build'
    paint(n)
  }
  function update(){
    cancelAnimationFrame(timer);cancelAnimationFrame(painting)
    get(active).edited=true
    painting=requestAnimationFrame(()=>select(2))
    status.textContent='Edits stay in this tab. Save a PNG or add the result to a project to keep it.'
  }
  function next(delta){
    const i=(designs.indexOf(active)+delta+designs.length)%designs.length
    const params=query()
    params.set('poster',designs[i].id)
    route(params,true)
    open(params)
  }
  listen('print-prev',()=>next(-1))
  listen('print-next',()=>next(1))
  for(const [n,b] of [...$('print-steps').children].entries())b.onclick=()=>{tool('view');select(n)}
  listen('print-replay',()=>{
    tool('view')
    if($('print-replay').textContent==='Stop'){select(2);return}
    select(0)
    $('print-replay').textContent='Stop'
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
    const plates=reduce?null:printMotion.passes(active,get(active),source)
    const start=performance.now()
    function step(now){
      const t=Math.max(0,(now-start)/1500)
      if(t>=1.5){select(2);return}
      if(t>=.55&&phase===0)paint(1)
      if(t>=1.12&&phase===1)paint(2)
      if(plates)printMotion.paint(canvas.getContext('2d'),plates,active.id,t)
      timer=requestAnimationFrame(step)
    }
    timer=requestAnimationFrame(step)
  })
  new IntersectionObserver(([entry])=>{
    $('print-jump').hidden=!active||entry.isIntersecting||entry.boundingClientRect.top>=0
  }).observe($('print-mat'))
  listen('print-jump',()=>$('print-stage').scrollIntoView({block:'start'}))
  document.addEventListener('keydown',e=>{
    if(!active||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||
      e.target.closest('textarea,input,select,dialog,[contenteditable]'))return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();next(e.key==='ArrowLeft'?-1:1)}
  })
  let brush='view',stroke=null,pointer=null
  function tool(mode){
    brush=mode;stroke=pointer=null
    canvas.classList.toggle('painting',mode!=='view')
    for(const b of document.querySelectorAll('#poem-brush [data-tool]'))b.setAttribute('aria-pressed',String(mode===b.dataset.tool))
    $('brush-width').parentElement.hidden=mode==='view'
    if(mode!=='view'){
      select(2)
      const box=canvas.getBoundingClientRect()
      if(box.top<0||box.bottom>innerHeight)canvas.scrollIntoView({block:'center'})
    }
  }
  for(const button of document.querySelectorAll('#poem-brush [data-tool]')){
    button.onclick=()=>tool(button.dataset.tool)
  }
  function trace(e){
    const r=canvas.getBoundingClientRect(),s=get(active),f=poemArt.place(active,s,source)
    const x=((e.clientX-r.left)/r.width*1000-f.x)/f.k
    const y=((e.clientY-r.top)/r.height*4000/3-f.y)/f.k
    stroke.points.push(x,y)
    update()
  }
  canvas.onpointerdown=e=>{
    if(!active?.poem||brush==='view'||!source||!e.isPrimary||e.button!==0)return
    const s=get(active)
    if(!s.depth){s.depth=true;$('poem-depth').checked=true}
    canvas.setPointerCapture(e.pointerId);pointer=e.pointerId
    stroke={width:+$('brush-width').value/poemArt.place(active,s,source).k,erase:brush==='erase',points:[]}
    s.strokes.push(stroke)
    $('stroke-undo').disabled=false
    trace(e)
  }
  canvas.onpointermove=e=>{if(stroke&&e.pointerId===pointer)trace(e)}
  canvas.onlostpointercapture=()=>{stroke=pointer=null}
  listen('stroke-undo',()=>{
    const s=get(active)
    s.strokes.pop()
    $('stroke-undo').disabled=!s.strokes.length;update()
  })
  function controls(d,s){
    $('poem-settings').hidden=!d.poem
    $('poem-brush').hidden=!d.poem||d.id==='close'&&!s.custom
    if(d.poem){
      $('stroke-undo').disabled=!s.strokes.length
      for(const key of ['level','fade','dots','warmth','inset','depth']){
        const el=$('poem-'+key),toggle=el.type==='checkbox'
        if(toggle)el.checked=s[key];else el.value=s[key]
        el.oninput=()=>{s[key]=toggle?el.checked:+el.value;update()}
      }
    }
    const fields=$('print-fields')
    fields.replaceChildren(...d.fields.map(([name,initial],i)=>{
      const label=node('label','',name)
      const multi=initial.includes('\n')||initial.length>32
      const input=node(multi?'textarea':'input')
      if(multi){
        input.rows=Math.max(2,initial.split('\n').length)
        if(initial.includes('\n'))label.title='One line per row'
      }
      input.value=s.text[i];input.maxLength=d.poem?(multi?110:24):(multi?150:88)
      input.oninput=()=>{
        if(multi&&initial.includes('\n')){
          const lines=input.value.split('\n')
          if(lines.length>input.rows)input.value=lines.slice(0,input.rows).join('\n')
        }
        s.text[i]=initial.includes('\n')?input.value:input.value.replace(/\n/g,' ');update()
      }
      label.append(input)
      return label
    }))
    for(const [i,el] of [...document.querySelectorAll('.print-inks input[type=color]')].entries()){
      el.value=s.colours[i];el.oninput=()=>{s.colours[i]=el.value;update()}
    }
    $('print-grain').value=s.grain
    $('print-grain').oninput=e=>{s.grain=+e.target.value;update()}
    $('print-image').hidden=!d.photo
    if(d.photo){
      for(const [i,el] of [...$('print-image').querySelectorAll('.print-crop input')].entries()){
        el.value=s.crop[i];el.oninput=()=>{s.crop[i]=+el.value;update()}
      }
      const credit=$('print-credit')
      credit.href=d.url;credit.hidden=!!s.custom
      credit.textContent='Photo by '+d.by+' ↗'
    }
  }
  function busy(on){
    for(const id of ['print-use','print-png','print-replay'])$(id).disabled=on
    for(const el of $('print-steps').children)el.disabled=on
  }
  async function open(params){
    close()
    arrange(params)
    const d=designs.find(x=>x.id===params.get('poster'))
    $('print-editor').hidden=!d
    $('print-collection').hidden=$('reel-tools').hidden=!!d
    $('reel-study').classList.toggle('editing-print',!!d)
    $('reel-study').querySelector('.back').textContent=d&&!history.state?.gallerySteps?'← All posters':'← References'
    if(!d){gallery();return}
    active=d
    const s=get(d),token=ticket
    $('print-clip').hidden=true
    studioMP4.supported('vertical').then(config=>{
      if(token===ticket)$('print-clip').hidden=!config
    })
    canvas.width=d.poem?1080:1000
    canvas.height=d.poem?1440:1500
    document.title=d.name+' · '+series.name+' · '+series.author
    $('print-position').textContent=num(designs.indexOf(d))+' / '+num(designs.length-1)+'  ·  '+d.at+' s  ·  '+d.technique
    $('print-name').textContent=d.name
    $('print-why').textContent=d.why
    $('print-steps').firstElementChild.textContent=d.photo?'Photo':'Type'
    bookmark(key(d),false,$('print-save'))
    controls(d,s)
    busy(true);canvas.style.visibility='hidden'
    status.textContent='Loading the design…'
    try{
      if(d.photo&&!photos.has(d.id)){
        const img=new Image()
        img.src=guide.asset(posterKit.photo(d))
        await img.decode()
        if(!photos.has(d.id))photos.set(d.id,img)
      }
      await document.fonts.load('700 100px Geist')
      if(d.poem)await document.fonts.load('700 20px "Courier Prime"')
      await document.fonts.ready
      if(token!==ticket)return
      source=s.custom||photos.get(d.id)
      select(2);busy(false);canvas.style.visibility=''
      status.textContent='PNG · '+(d.poem?'1800':'1600')+' × 2400. Reference links leave out your edits.'
    }catch{
      if(token===ticket)status.textContent='The design could not load. Reopen the poster or try a local photo.'
    }
  }
  listen('print-upload',()=>$('print-file').click())
  $('print-file').onchange=async e=>{
    const file=e.target.files[0],token=++ticket,d=active
    if(!file||!d)return
    e.target.value=''
    try{
      const {url}=await project.readImage(file)
      const photo=new Image();photo.src=url;await photo.decode()
      if(token!==ticket)return
      const state=get(d)
      state.custom=source=photo;state.crop=[50,50,100]
      if(d.poem){state.strokes=[];tool('view')}
      controls(d,state);busy(false);canvas.style.visibility='';update()
    }catch{if(token===ticket)status.textContent='Choose a readable JPG, PNG or WebP under 32 MB.'}
  }
  listen('print-reset',()=>{
    values.delete(active.id);open(query())
  })
  listen('print-prompt',()=>{
    const d=active,s=get(d)
    copy(['Create a vertical '+(d.poem?'3:4':'2:3')+' poster for the supplied subject.',d.prompt,
      'Paper, ink and accent colours: '+s.colours.join(', ')+'.',
      ...d.fields.map(([name],i)=>name+' — '+s.text[i]),
      'Keep the text editable. Include an unclipped '+(d.poem?'1800':'1600')+' × 2400 PNG.',
      'Reference by '+series.author+' at '+d.at+' seconds. '+link()].join('\n'),'Poster prompt copied')
  })
  function output(){
    select(2)
    const el=node('canvas')
    el.width=active.poem?1800:1600;el.height=2400
    posterArt.draw(el,active,get(active),source)
    return el
  }
  function download(blob,name){
    const a=node('a'),url=URL.createObjectURL(blob)
    a.href=url;a.download=name;a.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  listen('print-png',async()=>{
    const id=active.id
    const blob=await new Promise(resolve=>output().toBlob(resolve,'image/png'))
    if(!blob){status.textContent='The browser could not create a PNG.';return}
    download(blob,id+'.png')
  })
  listen('print-clip',async()=>{
    if(encoding){encoding.abort();return}
    const controller=encoding=new AbortController(),d=active
    const button=$('print-clip')
    button.textContent='Cancel video'
    try{
      const result=await printMotion.movie([{d,state:get(d),img:source}],controller.signal,(n,total)=>{
        status.textContent='Making video · '+Math.round(n*100/total)+'%'
      })
      if(controller.signal.aborted)return
      download(result,d.id+'.mp4')
      status.textContent='Saved a silent 3-second build at 1080 × 1920.'
    }catch{
      if(encoding===controller)status.textContent=controller.signal.aborted?'Video cancelled.':'Video unavailable. Try saving a PNG instead.'
    }finally{
      if(encoding===controller){encoding=null;button.textContent='Save MP4 ↓'}
    }
  })
  function shot(d){
    const s=get(d)
    const beat={role:d.technique,title:d.name,body:d.why,art:key(d),layout:'feature',seconds:5,
      cue:d.steps.join(' ')+'\n'+credit(s.custom?{...d,by:null}:d)}
    if(s.edited){
      const plate=node('canvas')
      plate.width=1200;plate.height=d.poem?1600:1800
      posterArt.draw(plate,d,s,s.custom||photos.get(d.id))
      beat.photo=plate.toDataURL('image/jpeg',.91)
    }
    return beat
  }
  listen('print-use',()=>{
    const d=active,beat={...shot(d),layout:'poster'}
    project.start({version:1,name:d.name,format:'vertical',theme:'linen',beats:[beat]},!!beat.photo)
  })
  listen('print-deck',()=>project.start({version:1,name:series.name,format:'wide',theme:'linen',beats:designs.map(shot)}))
  return {open,close,link,galleryParams,get current(){return series}}
})()
