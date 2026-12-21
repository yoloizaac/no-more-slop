// Text and images edited here stay in this tab. A shared link identifies only
// the original layout. PNGs and projects include the user's local changes.
const printStudio=(()=>{
  const {$,node,listen,copy,bookmark,route,query}=desk
  const {designs,key,defaults}=posterKit
  const grid=$('print-grid'),canvas=$('print-canvas'),status=$('print-status')
  const values=new Map(),photos=new Map()
  let active=null,source=null,ticket=0,timer=0,phase=2,painting=0,encoding
  const link=()=>active?'https://yoloizaac.github.io/no-more-slop/make/?for=poster&poster='+active.id:''
  const num=i=>String(i+1).padStart(2,'0')
  const get=d=>{
    if(!values.has(d.id))values.set(d.id,defaults(d))
    return values.get(d.id)
  }
  function close(){
    cancelAnimationFrame(timer);cancelAnimationFrame(painting);ticket++
    if(encoding)encoding.abort()
    encoding=null;$('print-clip').textContent='Save MP4 ↓'
    $('print-jump').hidden=true
    active=source=null
  }
  function credit(d){
    return 'Reel reference by @composedbyyou · '+d.at+' s'+(d.by?' · Photo by '+d.by:'')
  }
  function gallery(){
    document.title='Poster studies · @composedbyyou · No More Slop'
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
      meta.append(node('span','eyebrow',num(i)+' / '+d.at+' s'),node('span','','↗'))
      const s=get(d)
      if(s.edited){
        const small=node('canvas')
        small.width=500;small.height=750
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
    $('print-jump').firstChild.getContext('2d').drawImage(canvas,0,0,144,216)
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
  for(const [n,b] of [...$('print-steps').children].entries())b.onclick=()=>select(n)
  listen('print-replay',()=>{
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
  function controls(d,s){
    const fields=$('print-fields')
    fields.replaceChildren(...d.fields.map(([name,initial],i)=>{
      const label=node('label','',name)
      const multi=initial.includes('\n')||initial.length>32
      const input=node(multi?'textarea':'input')
      if(multi){
        input.rows=Math.max(2,initial.split('\n').length)
        if(initial.includes('\n'))label.title='One line per row'
      }
      input.value=s.text[i];input.maxLength=multi?150:88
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
      for(const [i,el] of [...document.querySelectorAll('.print-crop input')].entries()){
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
    document.title=d.name+' · Poster study · @composedbyyou'
    $('print-position').textContent=num(designs.indexOf(d))+' / 05  ·  '+d.at+' s  ·  '+d.technique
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
      await document.fonts.ready
      if(token!==ticket)return
      source=s.custom||photos.get(d.id)
      select(2);busy(false);canvas.style.visibility=''
      status.textContent='PNG · 1600 × 2400. Reference links leave out your edits.'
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
      controls(d,state);busy(false);canvas.style.visibility='';update()
    }catch{if(token===ticket)status.textContent='Choose a readable JPG, PNG or WebP under 32 MB.'}
  }
  listen('print-reset',()=>{
    values.delete(active.id);open(query())
  })
  listen('print-prompt',()=>{
    const d=active,s=get(d)
    copy(['Create a vertical 2:3 poster for the supplied subject.',d.prompt,
      'Paper, ink and accent colours: '+s.colours.join(', ')+'.',
      ...d.fields.map(([name],i)=>name+' — '+s.text[i]),
      'Keep the text editable. Include an unclipped 1600 × 2400 PNG.',
      'Reference by @composedbyyou at '+d.at+' seconds. '+link()].join('\n'),'Poster prompt copied')
  })
  function output(){
    select(2)
    const el=node('canvas')
    el.width=1600;el.height=2400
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
      plate.width=1200;plate.height=1800
      posterArt.draw(plate,d,s,s.custom||photos.get(d.id))
      beat.photo=plate.toDataURL('image/jpeg',.91)
    }
    return beat
  }
  listen('print-use',()=>{
    const d=active,beat={...shot(d),layout:'poster'}
    project.start({version:1,name:d.name,format:'vertical',theme:'linen',beats:[beat]},!!beat.photo)
  })
  listen('print-deck',()=>project.start({version:1,name:'Poster studies',format:'wide',theme:'linen',beats:designs.map(shot)}))
  return {open,close,link}
})()
