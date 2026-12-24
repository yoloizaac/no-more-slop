// Web references share the library's bookmarks, URL history and project editor.
// Only the authored examples run in the sandbox. User uploads stay images.
const webView=(()=>{
  const {$,node,listen,query,route,copy,flash,bookmark}=desk
  const {sites,key}=siteKit
  const publicURL='https://yoloizaac.github.io/no-more-slop/make/'
  const small=()=>matchMedia('(max-width:640px)').matches
  const sizeFor=params=>params.get('device')==='phone'||(!params.has('device')&&small())
  const style=$('web-style')
  for(const category of new Set(sites.map(s=>s.category)))style.add(new Option(category,category))
  let covers=false,active=null,index=0,phone=false,live=false,instance=null,href='',source='',serial=0
  function select(group,mobile){
    for(const btn of $(group).children)btn.setAttribute('aria-pressed',String((btn.dataset.size==='phone')===mobile))
  }
  function setFilter(name,value){
    const params=query()
    if(value)params.set(name,value);else params.delete(name)
    route(params,true);desk.gallery()
  }
  style.onchange=()=>setFilter('kind',style.value)
  listen('more-formats',()=>{
    const toggle=$('more-formats')
    toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'))
  })
  for(const b of $('cover-size').children)b.onclick=()=>setFilter('device',b.dataset.size)
  function filter(web){
    const params=query()
    covers=web&&sizeFor(params)
    style.value=web?params.get('kind')||'':''
    if(style.selectedIndex<0)style.selectedIndex=0
    $('website-tools').hidden=$('website-intro').hidden=!web
    $('general-intro').hidden=web
    $('sequences').querySelector('span').textContent=web?'Sites':'Sequences'
    $('visuals').querySelector('span').textContent=web?'Snapshots':'Visuals'
    $('search').placeholder=web?'Search typeface, site or style':'Search by name or technique'
    if(!web)$('more-formats').setAttribute('aria-expanded','false')
    $('gallery').classList.toggle('phone-gallery',covers)
    select('cover-size',covers)
    document.title=(web?'Website design':'Reference library')+' · No More Slop'
  }
  const includes=site=>!style.value||site.category===style.value
  function screens(params=query(),mobile=covers){
    const kind=params.get('kind'),valid=sites.some(s=>s.category===kind)
    return sites.filter(site=>!valid||site.category===kind)
      .flatMap(site=>site.views.map((_,i)=>key(site,i,mobile)))
      .filter(desk.visualFilter(params.get('q')||''))
  }
  const viewURL=(site,number,mobile)=>publicURL+'?'+new URLSearchParams({for:'website',ref:site.id,screen:number+1,device:mobile?'phone':'desktop'})
  function brief(site,words){
    const [background,ink,accent]=site.palette
    return [
      'Build a responsive, working website for '+(words? 'this brief.':'a '+site.category.toLowerCase()+' project in the style of '+site.name+'.'),
      words||site.why,
      '', 'Reference: '+site.name,viewURL(site,index,phone),
      'Use the visual hierarchy and interactions as a starting point. Write fresh copy for the subject and use approved images.',
      site.method,
      'Typography: '+site.type+files.ownFont(site.type)+'.',
      'Colour: '+background+' background, '+ink+' text and '+accent+' accent.',
      '', 'Views and behaviour',
      ...site.views.map(([title,cue],i)=>(i+1)+'. '+title+'. '+cue),
      '', 'Start with '+site.views[index][0].toLowerCase()+'. Show desktop and phone versions. Keep labels readable, preserve the main subject when cropping and avoid horizontal page scrolling.',
      'Connect every control to a working state. Include keyboard focus and reduced motion support. Mark sample content and leave out unsupported claims.',
      'Deliver the HTML, CSS and JavaScript in a single working file.',
      ...termChecks(),...signChecks()
    ].join('\n')
  }
  function resetFrame(){
    instance?.remove()
    instance=null
  }
  function close(){
    serial++;resetFrame()
    active=null;source='';live=false
    if(href)URL.revokeObjectURL(href)
    href=''
    for(const id of ['web-download','full-site'])$(id).removeAttribute('href')
  }
  function resize(){
    if(!active)return
    const viewport=$('viewport'),fit=$('fit')
    const width=phone?390:1440,height=phone?844:810
    const limit=phone?Math.min(690,innerHeight*(small() ? .55 : .74))/height:1.25
    const scale=Math.min(viewport.clientWidth/width,limit)
    if(scale<=0)return
    viewport.style.height=Math.round(height*scale)+'px'
    fit.style.width=width+'px';fit.style.height=height+'px'
    fit.style.transform='translate(-50%, -50%) scale('+scale+')'
  }
  new ResizeObserver(resize).observe($('viewport'))
  window.addEventListener('resize',resize)
  function prepareLinks(){
    if(href)URL.revokeObjectURL(href)
    href=URL.createObjectURL(new Blob([source],{type:'text/html;charset=utf-8'}))
    $('web-download').href=href
    $('full-site').href=href+'#'+(index+1)
    $('web-download').download=active.name+'.html'
    $('web-download').removeAttribute('aria-disabled')
    $('full-site').hidden=false
    $('interact').disabled=false
    $('web-status').textContent='One responsive file with all three views, artwork and styles.'
  }
  function setLive(enabled){
    live=!!enabled&&!!source
    $('still').hidden=live
    $('fit').hidden=!live
    $('interact').textContent=live?'View snapshot':'Try live site'
    $('interact').setAttribute('aria-pressed',String(live))
    updateTip()
    if(!live){resetFrame();return}
    if(!instance){
      instance=node('iframe')
      instance.setAttribute('sandbox','allow-scripts')
      instance.title=active.name+' website preview'
      instance.srcdoc=source.replace('data-start="0"','data-start="'+index+'"')
      instance.addEventListener('load',()=>syncFrame())
      $('fit').replaceChildren(instance)
    }
    resize()
  }
  function syncFrame(){
    instance?.contentWindow?.postMessage({kind:'website-choose',index},'*')
  }
  // Browsing snapshots respects the grid order, including searches and filters.
  // A site card or a direct link stays within that example.
  function carousel(){
    const params=query()
    if(live||params.get('tab')!=='visuals'||params.get('for')!=='website')return null
    const ids=screens(params,phone)
    const at=ids.indexOf(key(active,index,phone))
    return at<0?null:{ids,at}
  }
  function updateTip(){
    const list=carousel()
    $('web-tip').textContent=live?'Use the controls inside the example. Full size opens it in a new tab.':
      list?'Snapshot '+(list.at+1)+' of '+list.ids.length+'. Swipe or use the arrow keys to browse these results.':
      'Swipe or use the arrow keys to change screens. Choose Try live site to interact.'
  }
  function step(direction){
    const list=carousel()
    if(!list)return choose(index+direction)
    const {ids,at}=list
    const next=guide.visual(ids[(at+direction+ids.length)%ids.length])
    if(next.site===active)return choose(next.index)
    const params=query()
    params.set('ref',next.site.id);params.set('screen',next.index+1)
    params.set('device',phone?'phone':'desktop')
    route(params,true)
    close()
    open(guide.refs.get(next.site.id),params)
  }
  function paintScreens(){
    const list=$('web-screens')
    list.classList.toggle('phone-screens',phone)
    list.replaceChildren(...active.views.map(([name,note],i)=>{
      const b=node('button')
      const img=desk.thumb(key(active,i,phone),'',false)
      b.append(img,node('small','mono','0'+(i+1)+' / '+(phone?'Phone':'Desktop')),node('strong','',name),node('p','',note))
      b.onclick=()=>{
        setLive(false)
        choose(i)
        $('example').scrollIntoView({block:'nearest'})
      }
      return b
    }))
    $('web-count').textContent=active.views.length+' views · '+(phone?'Phone':'Desktop')
  }
  function choose(i,initial=false,fromDemo=false){
    index=(i+active.views.length)%active.views.length
    const id=key(active,index,phone),item=guide.visual(id)
    if(href)$('full-site').href=href+'#'+(index+1)
    $('still').src=item.image
    $('still').alt=item.name
    $('web-position').textContent=String(index+1).padStart(2,'0')+' / '+active.views[index][0]
    updateTip()
    bookmark(id,false,$('pin-screen'))
    for(const [n,b] of [...$('web-screens').children].entries())b.setAttribute('aria-current',String(n===index))
    select('web-size',phone)
    if(!fromDemo)syncFrame()
    if(!initial){
      const params=query()
      params.set('screen',index+1)
      params.set('device',phone?'phone':'desktop')
      route(params,true)
    }
    resize()
  }
  for(const b of $('web-size').children)b.onclick=()=>{
    phone=b.dataset.size==='phone';paintScreens();choose(index)
  }
  listen('web-prev',()=>step(-1))
  listen('web-next',()=>step(1))
  const still=$('still')
  let drag
  still.onpointerdown=e=>{
    drag=null
    if(!e.isPrimary||e.button!==0)return
    still.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  }
  still.onlostpointercapture=()=>{drag=null}
  still.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId||!active)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    drag=null
    if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.4))step(dx<0?1:-1)
  }
  document.addEventListener('keydown',e=>{
    if(!active||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||
      e.target.closest('textarea,input,select,dialog,[contenteditable]'))return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      step(e.key==='ArrowLeft'?-1:1)
    }
  })
  listen('interact',()=>setLive(!live))
  listen('web-copy',()=>{
    const link=new URL(viewURL(active,index,phone))
    const params=query()
    // Preserve the public snapshot filter, but never copy user text or private IDs.
    if(params.get('for')==='website'&&params.get('tab')==='visuals'){
      link.searchParams.set('tab','visuals')
      if(params.get('kind')===active.category)link.searchParams.set('kind',active.category)
    }
    copy(link.href,'Screen link copied')
  })
  listen('web-prompt',()=>copy(brief(active,''),'Website prompt copied'))
  listen('web-adapt',()=>{
    const words=$('web-brief').value.trim()
    if(!words)return $('web-brief').focus()
    copy(brief(active,words),'Website prompt copied')
  })
  window.addEventListener('message',e=>{
    if(!active||!instance||e.source!==instance.contentWindow||e.data?.kind!=='website-view')return
    const i=e.data.index
    if(Number.isInteger(i)&&active.views[i]&&i!==index)choose(i,false,true)
  })
  function open(ref,params){
    const site=active=ref.site,token=++serial
    $('website').querySelector('.back').textContent=history.state?.fromPair?'← Comparison':'← References'
    const n=Number(params.get('screen'))-1
    index=Number.isInteger(n)&&site.views[n]?n:0
    phone=sizeFor(params)
    document.title=site.name+' · Website design · No More Slop'
    $('web-kind').textContent='Website design / '+site.category
    $('web-name').textContent=site.name
    $('web-why').textContent=site.why
    $('web-method').textContent=site.method
    $('type-note').textContent=site.type
    $('web-custom').open=false;$('web-credits').open=false
    $('palette').replaceChildren(...site.palette.map((hex,i)=>{
      const b=node('button'),dot=node('i')
      dot.style.background=hex
      b.append(dot,document.createTextNode(hex))
      b.title='Copy '+['background','text','accent'][i]+' colour'
      b.onclick=()=>copy(hex,'Colour copied')
      return b
    }))
    const sources=siteKit.sources(site)
    $('web-credits').hidden=!sources.length
    $('web-credits').querySelector('div').replaceChildren(...sources.map(([,name,url])=>{
      const a=node('a','',name+(url.includes('metmuseum')?' · Met '+url.split('/').at(-1):' · Unsplash')+' ↗')
      a.href=url;a.target='_blank';a.rel='noopener';return a
    }))
    bookmark(ref.id,true,$('pin-site'))
    $('web-download').setAttribute('aria-disabled','true')
    $('full-site').hidden=true;$('interact').disabled=true
    $('web-status').textContent='Preparing the live site…'
    paintScreens()
    choose(index,true)
    setLive(false)
    siteKit.build(site,0).then(html=>{
      if(serial!==token)return
      source=html
      prepareLinks()
    }).catch(()=>{
      if(serial===token)$('web-status').textContent='The live example could not load. Reload to try again. The snapshots still work.'
    })
  }

  async function savePNG(canvas,name){
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
    if(!blob)throw Error('No image')
    const url=URL.createObjectURL(blob),link=node('a')
    link.href=url;link.download=name+'.png';link.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  async function snapshot(id){
    const image=desk.thumb(id,'',false)
    await image.decode()
    return image
  }
  listen('get-screen',async()=>{
    const site=active,n=index,mobile=phone
    try{
      const img=await snapshot(key(site,n,mobile))
      const c=node('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight
      c.getContext('2d').drawImage(img,0,0)
      await savePNG(c,site.name+' - '+site.views[n][0]+' - '+(mobile?'Phone':'Desktop'))
    }catch{flash('This snapshot could not be downloaded.')}
  })
  listen('web-sheet',async()=>{
    const site=active
    $('web-sheet').disabled=true
    try{
      const sheet=node('canvas'),c=sheet.getContext('2d')
      sheet.width=1960;sheet.height=2500
      c.fillStyle='#f8f7f2';c.fillRect(0,0,sheet.width,sheet.height)
      const text=(v,x,y,f,ink='#171914',max=1800)=>{
        c.font=f;c.fillStyle=ink;c.fillText(v,x,y,max)
      }
      text('WEBSITE DESIGN     /     '+site.category.toUpperCase(),72,82,'540 26px "Geist Mono"','#a22c12')
      text(site.name,69,192,'620 95px Geist')
      text('Desktop + phone',1556,82,'540 26px "Geist Mono"')
      site.palette.forEach((hex,i)=>{c.fillStyle=hex;c.fillRect(1510+i*126,136,119,58)})
      for(const [i,[name,note]] of site.views.entries()){
        const y=245+i*735
        const [wide,tall]=await Promise.all([snapshot(key(site,i)),snapshot(key(site,i,true))])
        c.fillStyle='#a9aaa1';c.fillRect(72,y,1816,2)
        c.drawImage(wide,504,y+46,1120,630);c.drawImage(tall,1642,y+46,282,610)
        text('0'+(i+1),72,y+80,'520 28px "Geist Mono"','#a22c12')
        text(name,72,y+163,'620 41px Geist','#1b1d1a',386)
        c.font='440 29px Geist'
        const lines=['']
        for(const word of note.split(/\s+/)){
          const phrase=(lines.at(-1)+' '+word).trim()
          if(c.measureText(phrase).width>372)lines.push(word)
          else lines[lines.length-1]=phrase
        }
        lines.forEach((s,j)=>text(s,72,y+229+j*40,'440 29px Geist','#4c5149',375))
      }
      text(site.type,72,2455,'500 25px Geist')
      text(publicURL+'?ref='+site.id,1014,2455,'500 25px "Geist Mono"')
      await savePNG(sheet,site.name+' - Website reference')
    }catch{flash('Could not make the sheet. Try again when the images are ready.')}
    finally{$('web-sheet').disabled=false}
  })
  function useScreens(single){
    const template=guide.refs.get(active.id)
    const beats=template.beats.flatMap((b,i)=>
      single&&index!==i?[]:[{...b,art:key(active,i,phone)}])
    project.start({version:1,format:phone?'vertical':'wide',theme:template.theme,
      ref:single?null:active.id,name:active.name,beats})
  }
  listen('web-project',()=>useScreens(false))
  listen('web-single',()=>useScreens(true))
  listen('compare-site',()=>webCompare.pick(active,index,phone))

  function pickSaved(images,plans){
    const choices=new Set(images)
    for(const id of plans){
      const site=guide.refs.get(id).site
      site.views.forEach((_,i)=>choices.add(key(site,i,covers)))
    }
    const list=$('saved-options'),button=$('add-saved'),toggle=$('toggle-saved')
    const selected=()=>Array.from(list.querySelectorAll('input:checked'),el=>el.value)
    function count(){
      const n=selected().length
      toggle.textContent=n?'Clear all':'Select all'
      button.disabled=n===0
      button.textContent='Use '+n+(n===1?' screen':' screens')
    }
    list.replaceChildren(...Array.from(choices,id=>{
      const choice=node('label'),box=node('input')
      box.type='checkbox';box.checked=true;box.value=id;box.onchange=count
      choice.append(box,desk.thumb(id),node('span','',guide.visual(id).name))
      return choice
    }))
    toggle.onclick=()=>{
      const all=!selected().length
      for(const box of list.querySelectorAll('input'))box.checked=all
      count()
    }
    button.onclick=()=>{
      const ids=selected()
      if(!ids.length)return
      $('saved-dialog').close()
      project.fromSaved(ids)
    }
    count()
    $('saved-dialog').showModal()
  }

  // Files selected in this dialog are never attached to a gallery card or URL.
  const upload=$('shots-input'),dialog=$('shots-dialog'),note=$('shots-note'),make=$('use-shots')
  const progress=$('scan-progress')
  const template=$('shot-template'),mapping=$('shot-map')
  for(const site of sites)template.add(new Option(site.name,site.id))
  let pictures=[],selection=0,scan,titles=[]
  function openImport(id){
    template.value=id;titles=[];mapping.replaceChildren()
    $('draft-pictures').hidden=!project.draft?.beats.some(b=>b.photo)
    upload.value='';pictures=[];make.disabled=true
    $('chosen-shots').replaceChildren()
    note.textContent='Files stay on this device. Choose JPG, PNG or WebP images up to 32 MB each, or a video your browser can play.'
    dialog.showModal()
    dialog.scrollTop=0
  }
  listen('import-shots',()=>openImport(''))
  listen('map-site',()=>openImport(active.id))
  dialog.onclose=()=>{
    selection++;scan?.abort();pictures=[];titles=[];upload.value='';progress.hidden=true
    $('chosen-shots').replaceChildren();mapping.replaceChildren()
  }
  template.onchange=()=>{
    titles=[]
    if(pictures.length&&!$('chosen-shots').firstChild.disabled)updateCount(true)
  }
  function mappedShots(){
    const ref=guide.refs.get(template.value)
    const chosen=pictures.filter(p=>p.keep)
    const portrait=!!chosen[0]?.portrait
    return chosen.map((pic,i)=>{
      const beat=ref?.beats[i]
      const fallback=ref?'Screen '+(i+1):pic.name
      return {
        ...beat,role:beat?.role||'Screen '+(i+1),title:titles[i]?.trim()||beat?.title||fallback,
        cue:[beat?.cue,pic.cue].filter(Boolean).join(' '),
        art:beat?key(ref.site,i,portrait):'camera',photo:pic.url,layout:'poster',seconds:beat?.seconds||4
      }
    })
  }
  function updateCount(reveal=false){
    const chosen=pictures.filter(p=>p.keep),n=chosen.length
    make.disabled=!n
    note.textContent=n+' of '+pictures.length+' selected. Tap a thumbnail to skip it. '+(n?(chosen[0].portrait?'Portrait':'Widescreen')+' project.':'')
    mapping.replaceChildren()
    if(!template.value||!n)return
    const head=node('div','map-head')
    const review=node('button','text-link','Review selection')
    review.onclick=()=>{dialog.scrollTop=0;upload.focus({preventScroll:true})}
    head.append(node('h3','','Match your screens'),review)
    mapping.append(head,node('p','help','Reference on the left, your image on the right. Move the images or edit the titles.'))
    mappedShots().forEach((beat,i)=>{
      const row=node('div','map-row'),img=node('img'),fields=node('div'),title=node('input')
      const frames=node('div','map-frames')
      img.src=beat.photo;img.alt=chosen[i].name
      const original=guide.visual(beat.art)
      if(original?.site)frames.append(desk.thumb(beat.art,original.name,false))
      frames.append(img)
      title.value=beat.title;title.maxLength=72
      title.setAttribute('aria-label','Title for screen '+(i+1))
      title.oninput=()=>{titles[i]=title.value}
      fields.append(node('small','',beat.role),title,node('p','help',beat.cue||'Extra screen'))
      const controls=node('div','move-shot')
      for(const step of [-1,1]){
        const b=node('button','',step<0?'↑':'↓')
        b.dataset.move=step
        b.setAttribute('aria-label','Move image '+(i+1)+(step<0?' up':' down'))
        b.disabled=!chosen[i+step]
        b.onclick=()=>{
          const a=pictures.indexOf(chosen[i]),z=pictures.indexOf(chosen[i+step])
          ;[pictures[a],pictures[z]]=[pictures[z],pictures[a]]
          for(const [j,pic] of pictures.entries()){
            pic.choice.lastChild.textContent=j+1
            $('chosen-shots').append(pic.choice)
          }
          updateCount()
          const target=mapping.querySelectorAll('.map-row')[i+step]
          target.querySelector('button:not(:disabled)')?.focus()
        }
        controls.append(b)
      }
      row.append(frames,fields,controls)
      mapping.append(row)
    })
    if(reveal){
      review.focus({preventScroll:true})
      dialog.scrollTop+=note.getBoundingClientRect().top-dialog.getBoundingClientRect().top-12
    }
  }
  listen('draft-pictures',()=>{
    upload.value=''
    readFiles(project.draft.beats.filter(b=>b.photo),true)
  })
  upload.onchange=()=>readFiles(Array.from(upload.files),false)
  async function readFiles(files,fromDraft){
    const ticket=++selection
    scan?.abort()
    dialog.scrollTop=0
    progress.hidden=true
    make.disabled=true;pictures=[];titles=[];mapping.replaceChildren();$('chosen-shots').replaceChildren()
    if(!files.length){note.textContent='Choose a screenshot to continue.';return}
    if(files.length>150){note.textContent='A project can hold up to 150 images. Choose a smaller group.';return}
    let bytes=0
    function append(pic){
      bytes+=pic.url.length
      if(bytes>120*1024*1024)throw Error('This batch is too large. Choose fewer images or a shorter recording.')
      pic.keep=true
      const choice=node('button'),preview=node('img')
      pic.choice=choice
      choice.disabled=true
      choice.setAttribute('aria-pressed','true')
      preview.src=pic.url;preview.alt=pic.name
      choice.append(preview,node('span','',String(pictures.length+1)))
      choice.onclick=()=>{pic.keep=!pic.keep;choice.setAttribute('aria-pressed',String(pic.keep));updateCount()}
      $('chosen-shots').append(choice)
      pictures.push(pic)
    }
    const isVideo=f=>f.type.startsWith('video/')||/\.(mp4|mov|webm|m4v)$/i.test(f.name)
    if(fromDraft){
      try{
        for(const b of files){
          await stage.load(b.photo)
          if(ticket!==selection)return
          const img=stage.imageOf(b.photo)
          append({url:b.photo,name:b.title||b.role,portrait:img.naturalHeight>img.naturalWidth,cue:b.frameTime})
        }
      }catch{
        if(ticket===selection)note.textContent='Could not read the draft images. Choose the original files instead.'
        return
      }
    }else if(files.some(isVideo)){
      if(files.length!==1){note.textContent='Choose one recording on its own, or select images together.';return}
      scan=new AbortController()
      progress.hidden=false;progress.value=0;note.textContent='Finding pauses in your recording…'
      try{
        await readCarousel(files[0],progress,scan.signal,append)
      }catch(e){
        if(ticket===selection)note.textContent=e.message
        return
      }finally{if(ticket===selection)progress.hidden=true}
    }else{
      for(const [i,file] of files.entries()){
        note.textContent='Reading '+(i+1)+' of '+files.length
        try{
          const {url,portrait}=await project.readImage(file)
          if(selection!==ticket)return
          append({name:file.name.replace(/\.[^.]+$/,'').slice(0,72),url,portrait})
        }catch{
          if(selection===ticket)note.textContent=bytes>120*1024*1024?'Choose a smaller batch of images.':'Could not read '+file.name+'. Choose JPG, PNG or WebP images under 32 MB.'
          return
        }
      }
    }
    if(ticket!==selection)return
    for(const choice of $('chosen-shots').children)choice.disabled=false
    updateCount(true)
  }
  make.onclick=()=>{
    const chosen=pictures.filter(pic=>pic.keep)
    if(!chosen.length)return
    const ref=guide.refs.get(template.value)
    const data={version:1,name:ref?.name||'Website references',ref:ref?.id,
      format:chosen[0].portrait?'vertical':'wide',theme:ref?.theme||'linen',beats:mappedShots()}
    dialog.close()
    project.start(data,true)
  }
  function mapFrames(frames){
    openImport('')
    readFiles(frames.map(f=>({photo:f.url,title:f.name,frameTime:f.cue})),true)
    template.focus()
  }
  return {filter,includes,open,close,pickSaved,mapFrames,get screens(){return screens()},get phone(){return covers}}
})()
