const desk=(()=>{
  const $=id=>document.getElementById(id)
  const node=(tag,cls,text)=>{
    const el=document.createElement(tag)
    if(cls)el.className=cls
    if(text)el.textContent=text
    return el
  }
  const svg=id=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg','svg')
    const use=document.createElementNS(el.namespaceURI,'use')
    use.setAttribute('href','#'+id+'-icon')
    el.setAttribute('aria-hidden','true');el.append(use)
    return el
  }
  const listen=(id,fn)=>$(id).addEventListener('click',fn)
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
  const write=(key,object)=>{try{localStorage.setItem(key,JSON.stringify(object));return true}catch{return false}}
  const savedKey='no-more-slop.saved.v1', plansKey='no-more-slop.sequences.v1'
  const readSet=(key,check)=>{
    const list=read(key,[])
    return new Set(Array.isArray(list)?list.filter(check):[])
  }
  const saved=readSet(savedKey,id=>guide.art.has(id))
  const plans=readSet(plansKey,id=>guide.refs.has(id))
  const modes={all:'All',...guide.formats}
  const video=$('watch'),canvas=$('preview')
  const query=()=>new URLSearchParams(guide.bundle?location.hash.slice(1):location.search)
  const base='https://yoloizaac.github.io/no-more-slop/make/'
  // Search by exact words or by a whole brief, with the closest references first.
  const visualDocs=[...guide.art.keys()].map(id=>{
    const v=guide.visual(id)
    return {key:id,strong:[v.name,v.group,v.tags,v.site?.category,v.site?.tags].join(' '),text:[v.tip,id].join(' ')}
  })
  const visualMatches=value=>value.trim()?matcher.rank(value,visualDocs).map(r=>r.key):[...guide.art.keys()]
  function visualFilter(value){
    const found=new Set(visualMatches(value))
    return id=>found.has(id)
  }
  const refDocs=new Map(guide.library.map(d=>[d,{key:d,
    strong:[d.name,d.project,d.format,guide.formats[d.format],d.tags].join(' '),
    text:[d.why,d.theme,d.method,...d.beats.flatMap(b=>[b.title,b.body,b.role])].join(' ')}]))
  let toastTimer, active, current, tab, mode, refs, cursor,playing=false,first,run,stamp=0,hover=0
  function flash(s){
    $('toast').textContent=s
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3500)
  }
  async function copy(text,message='Copied'){
    try{await navigator.clipboard.writeText(text);flash(message)}catch{
      $('manual').value=text;$('copy-dialog').showModal();$('manual').select()
    }
  }
  history.scrollRestoration='manual'
  function route(params,replace=false,state=replace?history.state:null){
    const suffix=new URLSearchParams(params).toString()
    const url=guide.bundle?'#'+suffix:location.pathname+(suffix?'?'+suffix:'')
    try{history[replace?'replaceState':'pushState'](state,'',url)}catch{location.search=suffix;return}
    if(!replace)show()
  }
  function leaveGallery(params,focus=null){
    history.replaceState({y:scrollY,focus},'',location.href)
    route(params,false,{gallerySteps:1})
  }
  function openEditor(){
    if(!$('browse').hidden)return leaveGallery({edit:1})
    if(!$('edit').hidden)return show()
    const steps=history.state?.gallerySteps
    route({edit:1},false,steps?{gallerySteps:steps+1}:null)
  }
  function goHome(){
    if((!$('audition').hidden||!$('studies').hidden)&&!history.state?.gallerySteps){route({},true,null);show();return}
    if(!$('reel-study').hidden){
      if(history.state?.fromPrints){history.back();return}
      const params=query()
      if(params.has('poster')&&!history.state?.gallerySteps){
        route(printStudio.galleryParams(),true,null);show();return
      }
      if(params.get('for')==='poster'&&!history.state?.gallerySteps){route({},true,null);show();return}
    }
    if(!$('website').hidden&&history.state?.fromPair){history.back();return}
    if(!$('comparison').hidden&&history.state?.fromSite){history.back();return}
    const steps=history.state?.gallerySteps
    if(steps){history.go(-steps);return}
    // A shared link has no previous library entry. Replace it in place.
    const params=query()
    if((!$('website').hidden||!$('comparison').hidden)&&!params.has('tab'))params.set('for','website')
    for(const k of ['edit','ref','visual','shot','from','screen','compare','side','reel'])params.delete(k)
    route(params,true,null)
    show()
  }
  function thumb(id,alt='',lazy=true){
    const info=guide.visual(id)
    const img=node('img')
    img.alt=alt
    if(lazy)img.loading='lazy'
    img.src=info.custom?guide.asset('posters/'+info.custom+'.webp'):info.image
    return img
  }
  function activeIDs(){
    const params=query()
    const select=(key,check)=>[...new Set((params.get(key)||'').split(',').filter(check))]
    const images=select('ids',id=>guide.art.has(id))
    const recipes=select('plans',id=>guide.refs.has(id))
    const shared=images.length+recipes.length>0
    const art=shared?images:[...saved],refs=shared?recipes:[...plans]
    if(mode!=='website')return {shared,images:art,recipes:refs}
    return {shared,images:art.filter(id=>guide.visual(id)?.site),recipes:refs.filter(id=>guide.refs.get(id)?.site)}
  }
  function bookmark(id,ref,button){
    const picks=ref?plans:saved
    const update=()=>{
      const on=picks.has(id)
      button.setAttribute('aria-pressed',String(on))
      const name=ref?guide.refs.get(id).name:guide.visual(id).name
      button.setAttribute('aria-label',(on?'Remove from Saved, ':'Save ')+name)
      button.title=on?'Remove from Saved':'Save for later'
      if(button.id==='save-ref')button.replaceChildren(svg('save'),on?'Saved':'Save reference')
      if(button.id==='pin-site')button.replaceChildren(svg('save'),on?'Site saved':'Save site')
      if(button.id==='pin-screen')button.replaceChildren(svg('save'),on?'Screen saved':'Save screen')
      if(button.id==='print-save')button.replaceChildren(svg('save'),on?'Reference saved':'Save reference')
      if(button.id==='field-bookmark')button.replaceChildren(svg('save'),on?'Saved':ref?'Save sequence':'Save visual')
      if(button.id==='aud-save')button.replaceChildren(svg('save'),on?'Saved':'Save reference')
      if(button.closest('.phone-cover')){
        button.replaceChildren(node('span','save-label',on?'Saved':'Save'),svg('save'))
      }
    }
    button.onclick=()=>{
      const keep=!picks.has(id)
      if(keep)picks.add(id);else picks.delete(id)
      const local=write(ref?plansKey:savedKey,[...picks])
      flash(local?(keep?'Saved in this browser':'Removed from Saved'):'Available during this visit')
      update()
      if(!$('browse').hidden){
        if(tab==='saved'&&!activeIDs().shared){
          const at=[...$('gallery').querySelectorAll('.bookmark')].indexOf(button)
          gallery()
          const buttons=$('gallery').querySelectorAll('.bookmark')
          ;(buttons[Math.min(at,buttons.length-1)]||$('saved')).focus({preventScroll:true})
        }else updateCounts()
      }
    }
    update()
  }
  function item(id){
    const asset=guide.visual(id)
    if(asset.field!=null)return {id,name:asset.name,hero:id,why:asset.tip,format:'',project:asset.name,
      method:fieldGuide.items[asset.field].input,theme:fieldGuide.items[asset.field].theme,field:asset.field,
      beats:[fieldGuide.shot(asset.field)]}
    return {id,name:asset.name,hero:id,why:asset.group+' · '+(asset.motion?'Animated artwork':'Visual reference'),format:'',project:asset.name,
      method:asset.tip||'Keep the focal point clear. Use the image in a slide or pair it with a storyboard.',
      theme:asset.film?'cinema':'linen',source:asset.href,
      beats:[{title:asset.name,role:'Visual',art:id,body:'',layout:'poster',seconds:5,voice:'',cue:asset.tip||'Use the full frame.'}]}
  }
  const motionQuery=matchMedia('(prefers-reduced-motion: reduce)')
  function animate(a,art,ref){
    const draft=ref?stage.copy(ref):{name:'Lumen',theme:artById.get(guide.visual(art).motion)?.theme===1?'night':'linen',format:'wide'}
    const frame=ref?draft.beats[['ink','moon'].includes(ref.id)?1:0]:{art,layout:'poster',seconds:4,body:'',title:''}
    const chosen=guide.visual(frame.art)
    if(!chosen?.motion&&!chosen?.custom&&chosen?.field==null)return
    let running=false
    const c=node('canvas');c.width=512;c.height=288
    function start(){
      if(running||motionQuery.matches||document.hidden)return
      running=true;const start=performance.now()
      const token=++hover
      const draw=now=>{
        if(token!==hover||!a.isConnected||$('browse').hidden||!running||now-start>4600){running=false;c.remove();return}
        stage.paint(c,frame,(now-start)/4600,draft)
        requestAnimationFrame(draw)
      }
      a.firstChild.append(c)
      requestAnimationFrame(draw)
    }
    const stop=()=>{running=false;c.remove()}
    a.onpointerenter=e=>{if(e.pointerType==='mouse')start()}
    a.onpointerleave=stop;a.onfocus=start;a.onblur=stop
  }
  function swatches(site){
    const box=node('span','swatches')
    box.setAttribute('role','img')
    box.setAttribute('aria-label','Palette '+site.palette.join(', '))
    for(const colour of site.palette){
      const chip=node('i')
      chip.title=colour;chip.style.backgroundColor=colour
      box.append(chip)
    }
    return box
  }
  function card(d,ref){
    const article=node('article','card'),a=node('a'),fig=node('div','poster')
    const params=query();params.set(ref?'ref':'visual',d.id)
    const imageRef=!ref&&guide.visual(d.id)
    if(d.field!=null){
      params.delete('ref');params.delete('visual')
      params.set('for','studies');params.set('study',fieldGuide.items[d.field].id)
      params.set('tab',ref?'sequences':'visuals')
    }
    if(imageRef?.audition!=null){
      params.delete('visual');params.set('for','audition');params.set('style',directions.ids[imageRef.audition])
    }
    if(imageRef?.poster){
      article.classList.add('print-card')
      params.delete('visual');params.set('poster',imageRef.poster.id)
    }
    const site=d.site||imageRef?.site
    const phone=ref?mode==='website'&&webView.phone:imageRef?.phone
    if(site){
      article.classList.add('site-card')
      if(phone)article.classList.add('phone-cover')
      params.delete('visual');params.set('ref',site.id)
      if(!ref)params.set('screen',imageRef.index+1)
      if(mode==='website'||!ref)params.set('device',phone?'phone':'desktop')
      else params.delete('device')
    }
    a.href=(guide.bundle?'#':'?')+params
    const image=site?thumb(ref?siteKit.key(site,0,phone):d.id):ref&&!d.film&&d.field==null?node('img'):thumb(d.hero)
    if(ref&&!d.film&&!site&&d.field==null){image.alt='';image.loading='lazy';image.src=guide.asset('posters/'+d.id+'.webp')}
    fig.append(image)
    if(d.film)fig.append(thumb(d.film+'-board-'+(d.film==='aphelion'?9:7)))
    if(ref&&!site){
      const badge=node('div','duration')
      badge.append(svg('play'),d.format==='slides'?d.beats.length+' slides':stage.time(stage.duration(d.beats)))
      fig.append(badge)
    }
    const title=node('h3','',site&&!ref?site.views[imageRef.index][0]:d.name)
    if(d.credit){
      const text=node('span','',d.name)
      text.append(node('span','source',d.credit))
      title.replaceChildren(text)
    }
    title.append(svg('out'))
    a.append(fig)
    if(site){
      const category=mode==='website'?site.category:'Website design'
      const caption=ref?category:site.name+' / '+(phone?'Phone':'Desktop')
      const meta=node('span','eyebrow purpose',caption)
      if(ref)meta.append(swatches(site))
      a.append(meta)
    }else if(ref&&mode==='all')a.append(node('span','eyebrow purpose',guide.formats[d.format]))
    a.append(title)
    if(site&&ref)a.append(node('span','site-type',site.type))
    a.append(node('p','',site&&!ref?imageRef.tip:ref&&d.film?d.project+' · '+d.why:d.why))
    a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
      e.preventDefault()
      leaveGallery(params,e.detail===0?a.href:null)
    }
    if(!site)animate(a,d.hero,ref?d:null)
    const mark=node('button','bookmark')
    mark.append(svg('save'))
    article.append(a,mark)
    bookmark(d.id,ref,mark)
    return article
  }
  function updateCounts(){
    const s=activeIDs()
    $('saved').querySelector('sup').textContent=s.images.length+s.recipes.length
    $('sequences').querySelector('sup').textContent=refs.length
    $('visuals').querySelector('sup').textContent=mode==='website'?webView.screens.length:guide.art.size
  }
  let selection
  function gallery(){
    hover++
    const pick=activeIDs()
    const web=mode==='website'
    $('open-reel').hidden=!web&&mode!=='video'
    webView.filter(web)
    if(!web)$('search').placeholder='Try “landing page for a cafe”'
    const words=$('search').value.trim()
    const visuals=tab==='sequences'?[]:visualMatches(words),found=new Set(visuals)
    const matchedVisual=id=>found.has(id)
    refs=guide.library.filter(d=>(mode==='all'||d.format===mode)&&(!web||webView.includes(d.site)))
    if(words)refs=matcher.rank(words,refs.map(d=>refDocs.get(d))).map(r=>r.key)
    const matches=[]
    const showPlan=d=>matches.push(card(d,true))
    const showArt=id=>matches.push(card(item(id),false))
    if(tab==='sequences')refs.forEach(showPlan)
    if(tab==='visuals'){
      const images=web?webView.screens:visuals
      images.forEach(showArt)
    }
    if(tab==='saved'){
      const recipes=pick.recipes.filter(id=>refs.includes(guide.refs.get(id)))
      const images=pick.images.filter(id=>matchedVisual(id)&&(!web||webView.includes(guide.visual(id).site)))
      selection=web?{recipes,images}:pick
      for(const id of recipes)showPlan(guide.refs.get(id))
      images.forEach(showArt)
    }
    updateCounts()
    $('formats').hidden=tab!=='sequences'&&!web
    for(const b of $('formats').children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
    for(const t of ['sequences','visuals','saved'])$(t).setAttribute('aria-pressed',String(tab===t))
    $('gallery').replaceChildren(...matches)
    const top=tab==='sequences'&&words?refs.slice(0,3):[]
    // Posters and single pictures live under Visuals, so point there from a sequence search.
    const related=tab==='sequences'&&!web&&words?visualMatches(words).length:0
    $('match-bar').hidden=!top.length
    $('match-pictures').hidden=!related
    $('match-pictures').textContent='See '+related+(related===1?' picture':' pictures')
    if(top.length){
      $('match-title').textContent='Best matches for “'+words+'”'
      $('copy-matches').replaceChildren(svg('copy'),top.length>1?'Copy top '+top.length+' for your AI':'Copy top match for your AI')
      $('copy-matches').onclick=()=>copy(files.shortlist(words,top),'Brief and references copied. Paste them into your AI')
    }
    $('shortlist').hidden=tab!=='saved'||(!web&&!pick.images.length&&!pick.recipes.length)
    if(tab==='saved'){
      const {images,recipes}=selection
      $('use-saved').hidden=!images.length
      $('use-saved').textContent=web?'Use '+images.length+' saved screen'+(images.length===1?'':'s'):'Start with saved visuals'
      $('share-saved').hidden=pick.shared||!(images.length+recipes.length)
      $('pick-saved').hidden=!web||!recipes.length
      $('compare-saved').hidden=!web||recipes.length<2
      $('all-saved').hidden=!web
      $('all-saved').textContent=pick.shared?'My saved items':'Show all saved'
      $('selection-count').textContent=web?(pick.shared?'Shared · ':'')+recipes.length+' site'+(recipes.length===1?'':'s')+' · '+images.length+' screen'+(images.length===1?'':'s'):
        pick.shared?'Shared selection. Save a reference to keep it in this browser.':'Your bookmarks from the collection and this library.'
    }
    $('compare-start').hidden=web&&tab==='saved'&&selection.recipes.length>=2
    $('empty').hidden=matches.length>0
    const none=tab==='saved'&&!pick.images.length&&!pick.recipes.length
    const pictures=matches.length?0:related
    $('empty-heading').textContent=none?'Nothing saved yet':pictures?pictures+(pictures===1?' picture matches':' pictures match'):'No matches'
    $('empty-copy').textContent=none?'Use the bookmark on a reference to keep it here.':pictures?'No full sequence uses that idea yet, so look under Visuals.':'Try a different technique or a shorter search.'
    $('clear').dataset.pictures=pictures||''
    if(web)$('clear').textContent='Clear website filters'
    else $('clear').textContent=pictures?'Show the pictures':'Show all references'
  }
  for(const [id,name] of Object.entries(modes)){
    const b=node('button','',name)
    b.dataset.mode=id
    b.onclick=()=>{
      const params=query()
      if(id==='all')params.delete('for');else params.set('for',id)
      if(id!=='website'){
        for(const key of ['device','kind','tab'])params.delete(key)
        params.delete('ids');params.delete('plans')
        tab='sequences'
      }
      mode=id;route(params,true);gallery()
    }
    $('formats').append(b)
  }
  const prints=node('button','','Posters')
  prints.dataset.mode='poster'
  prints.onclick=()=>leaveGallery({for:'poster'})
  $('formats').append(prints)
  for(const t of ['sequences','visuals','saved'])listen(t,()=>{
    const params=query();params.set('tab',t)
    if(t!=='sequences'&&mode!=='website'){
      for(const key of ['for','kind','device'])params.delete(key)
    }
    if(t!=='saved'){params.delete('ids');params.delete('plans')}
    if(mode!=='website'||t==='saved'){params.delete('q');$('search').value=''}
    route(params,true)
    tab=t;mode=params.get('for')||'all';gallery()
  })
  $('search').oninput=()=>{
    const params=query()
    if($('search').value)params.set('q',$('search').value);else params.delete('q')
    route(params,true);gallery()
  }
  const showPictures=()=>route({tab:'visuals',q:$('search').value.trim()})
  listen('match-pictures',showPictures)
  listen('clear',()=>{
    if($('clear').dataset.pictures)return showPictures()
    if(mode!=='website')return route({})
    const params=query()
    params.delete('q');params.delete('kind')
    if(tab==='saved'&&!activeIDs().shared&&!activeIDs().recipes.length&&!activeIDs().images.length)params.delete('tab')
    route(params)
  })
  listen('open-reel',()=>leaveGallery({for:mode,reel:reelStudy.id}))
  listen('all-saved',()=>route({tab:'saved'}))
  listen('compare-start',()=>webCompare.pick(null,0,webView.phone))
  listen('compare-saved',()=>webCompare.saved(selection.recipes,webView.phone))
  listen('pick-saved',()=>webView.pickSaved(selection.images,selection.recipes))
  listen('share-saved',()=>{
    const s=selection,params=new URLSearchParams({tab:'saved'})
    if(mode==='website'){
      params.set('for','website')
      params.set('device',webView.phone?'phone':'desktop')
    }
    if(s.images.length)params.set('ids',s.images.join(','))
    if(s.recipes.length)params.set('plans',s.recipes.join(','))
    copy(base+'?'+params,'Selection link copied')
  })
  listen('use-saved',()=>project.fromSaved(selection.images))

  function stop(){
    playing=false;cancelAnimationFrame(run);video.pause()
    $('play').replaceChildren(svg('play'));$('play').setAttribute('aria-label','Play sequence')
  }
  function frame(seconds,moving=false){
    if(!current)return
    const len=stage.duration(current.beats)
    cursor=clamp(seconds,0,len)
    const {index,t}=stage.at(current.beats,cursor)
    canvas.setAttribute('aria-label',current.beats[index].title||'Shot '+(index+1))
    stage.paint(canvas,current.beats[index],t,current)
    $('elapsed').value=stage.time(cursor);$('scrub').value=Math.round(cursor*30)
    const list=$('inspect').hidden?$('timeline'):$('beats')
    if(!$('edit').hidden&&moving)project.selectPlaying(index)
    if(list.children[index]?.getAttribute('aria-current')!=='true'){
      for(const [n,child] of [...list.children].entries())child.setAttribute('aria-current',String(n===index))
      // Advance the strip without moving the page away from the active field.
      if(moving&&list===$('timeline')&&list.children[index]){
        const item=list.children[index].getBoundingClientRect(),bounds=list.getBoundingClientRect()
        if(item.right>bounds.right||item.left<bounds.left)list.scrollLeft+=item.left-bounds.left-5
      }
    }
  }
  function toggle(){
    if(playing){stop();return}
    if(!current)return
    if(cursor>=stage.duration(current.beats)-.04)cursor=0
    playing=true
    first=performance.now()-cursor*1000
    $('play').replaceChildren(svg('pause'));$('play').setAttribute('aria-label','Pause sequence')
    const step=now=>{
      if(!playing)return
      frame((now-first)/1000,true)
      if(cursor>=stage.duration(current.beats)){stop();return}
      run=requestAnimationFrame(step)
    }
    run=requestAnimationFrame(step)
  }
  listen('play',toggle)
  canvas.onclick=toggle
  $('scrub').oninput=()=>{stop();frame(+$('scrub').value/30,true)}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  function switchFilm(which,at=0){
    const paired=which==='pair',d=active
    if(!d?.film)return
    const play=!video.paused
    video.pause()
    const path=(guide.bundle?'films/':'../films/')+d.film+'/'+which+'.mp4'
    video.poster=guide.asset('../films/'+d.film+'/'+which+'.jpg')
    video.setAttribute('aria-label',d.project+(paired?', with storyboard':', finished film'))
    video.src=path
    $('get-film').href=path;$('get-film').download=d.project+' - '+which+'.mp4'
    $('pair-film').setAttribute('aria-pressed',String(paired))
    $('clean-film').setAttribute('aria-pressed',String(!paired))
    video.onloadedmetadata=()=>{
      if(at>0)video.currentTime=Math.min(at,video.duration-.05)
      if(play)video.play().catch(()=>{})
    }
    video.ontimeupdate=()=>{
      const {index}=stage.at(d.beats,video.currentTime)
      for(const [i,b] of [...$('beats').children].entries())b.setAttribute('aria-current',String(i===index))
    }
  }
  listen('pair-film',()=>switchFilm('pair',video.currentTime))
  listen('clean-film',()=>switchFilm('clean',video.currentTime))
  let comparison=-1
  function compareShot(index,writeAddress=true){
    if(!active?.film||!current)return
    stop()
    const {beats}=current
    comparison=index<0?-1:clamp(index,0,beats.length-1)
    const viewing=comparison>=0
    $('player').hidden=viewing
    $('wipe').hidden=!viewing
    $('compare-frame').setAttribute('aria-pressed',String(viewing))
    $('link-text').textContent=viewing?'Copy shot link':'Copy reference link'
    if(viewing){
      const b=beats[comparison]
      $('compared').textContent=String(comparison+1).padStart(2,'0')+' / '+b.title
      $('final-picture').src=guide.visual(b.art).image
      $('pencil-picture').src=guide.visual(b.second).image
      $('previous').disabled=!comparison
      $('next').disabled=comparison===beats.length-1
      const at=stage.duration(beats.slice(0,comparison+1))-b.seconds/2
      if(video.hidden)frame(at)
      else video.currentTime=at
      for(const [i,btn] of [...$('beats').children].entries())btn.setAttribute('aria-current',String(i===comparison))
    }
    if(writeAddress){
      const params=query()
      if(viewing)params.set('shot',comparison+1)
      else params.delete('shot')
      route(params,true)
    }
  }
  $('division').oninput=()=>$('wipe-stage').style.setProperty('--divide',$('division').value+'%')
  listen('previous',()=>compareShot(comparison-1))
  listen('next',()=>compareShot(comparison+1))
  listen('return-film',()=>{compareShot(-1);$('compare-frame').focus({preventScroll:true})})
  listen('compare-frame',()=>{
    if(comparison>=0){compareShot(-1);return}
    compareShot(stage.at(current.beats,video.hidden?cursor:video.currentTime).index)
    $('division').focus({preventScroll:true})
  })
  function setPlayer(data,editing=false,seconds=0){
    stop()
    current=data
    const isFilm=!editing&&!!active?.film&&(!guide.bundle||guide.bundle.motion)
    $(editing?'edit-holder':'view-holder').append($('player'))
    $('player').hidden=false
    video.hidden=$('film-controls').hidden=!isFilm
    $('transport').hidden=canvas.hidden=isFilm
    if(isFilm){switchFilm('pair',seconds);return}
    const vertical=data.format==='vertical',w=vertical?720:1280,h=vertical?1280:720
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    const length=stage.duration(data.beats)
    $('scrub').max=Math.round(length*30)
    $('end').value=stage.time(length)
    frame(seconds)
  }
  function inspect(ref){
    active=ref
    const data=stage.copy(ref)
    const original=guide.refs.has(ref.id)
    document.title=ref.name+' · No More Slop'
    $('ref-name').textContent=ref.name
    if(ref.credit)$('ref-name').append(node('small','',ref.credit))
    $('ref-format').textContent=ref.film?ref.project+' / Film study':original?guide.formats[ref.format]:'Single visual'
    $('ref-why').textContent=ref.why
    $('ref-method').textContent=ref.method
    $('ref-count').textContent=data.beats.length+(data.beats.length===1?' shot':' shots')+' · '+stage.time(stage.duration(data.beats))
    const onlineFilm=ref.film&&guide.bundle&&!guide.bundle.motion
    $('original').hidden=!ref.source&&!onlineFilm
    if(ref.source)$('original').href=guide.link(ref.source)
    if(onlineFilm)$('original').href=base+'?ref='+ref.id
    $('original').textContent=onlineFilm?'Watch full film online ↗':ref.credit?'Watch the film ↗':guide.visual(ref.hero)?.maker?'Make it with my photo ↗':guide.visual(ref.hero)?.motion?'Open drawing ↗':'See original ↗'
    bookmark(ref.id,original,$('save-ref'))
    $('compare-frame').hidden=!ref.film
    $('compare-frame').setAttribute('aria-pressed','false')
    $('link-text').textContent='Copy reference link'
    $('return-film').textContent=onlineFilm?'Back to sequence':'Back to film'
    $('division').value=60;$('division').oninput()
    $('deep-link').onclick=()=>copy(base+'?'+(original?'ref=':'visual=')+encodeURIComponent(ref.id)+
      (comparison>=0?'&shot='+(comparison+1):''),comparison>=0?'Shot link copied':'Reference link copied')
    $('film-note').hidden=!ref.film
    $('film-note').textContent=onlineFilm?'This offline edition includes the paired stills and timing. Open the online film for animation and sound.':
      'The editor starts with paired stills and shot timings. Save the MP4 for the full animation and score.'
    $('source-project').hidden=!ref.film||!!guide.bundle
    $('start').onclick=()=>project.start(data)
    $('capture').onclick=()=>{stop();captureFrames.open(data)}
    $('prompt').onclick=()=>copy(files.prompt(data,ref),'Reference prompt copied')
    $('sheet').onclick=async()=>{
      stop()
      $('sheet').disabled=true
      try{await referenceSheet(ref,data);flash('Reference sheet saved')}
      catch{flash('Could not save the sheet. Wait for the pictures and try again.')}
      finally{$('sheet').disabled=false}
    }
    $('brief-box').open=false
    $('runtime').value='0'
    $('copy-brief').onclick=()=>{
      if(!$('brief').value.trim()){$('brief').focus();return}
      copy(files.adapt(data,ref,$('brief').value.trim(),+$('runtime').value),'Tailored prompt copied')
    }
    $('beats').replaceChildren()
    let offset=0
    for(const [i,b] of data.beats.entries()){
      const btn=node('button'),at=offset
      const tc=stage.time(Math.round(at*10)/10)+'.'+(Math.round(at*10)%10)
      const box=ref.film?thumb(b.art):node('canvas')
      if(!ref.film){
        box.width=448;box.height=252
        stage.paint(box,b,b.pose??.82,data)
      }
      btn.append(box,node('small','',tc+' / '+b.seconds+' s'),node('strong','',b.role+' · '+b.title),node('p','',b.cue))
      btn.onclick=()=>{
        stop()
        if(comparison>=0)compareShot(i)
        else if(ref.film&&!video.hidden)video.currentTime=at
        else frame(at)
        $(comparison>=0?'wipe':'player').scrollIntoView({block:'nearest'})
      }
      $('beats').append(btn)
      offset+=b.seconds
    }
    setPlayer(data)
    const shot=Number(query().get('shot'))
    if(ref.film&&Number.isInteger(shot)&&shot>=1&&shot<=data.beats.length)compareShot(shot-1,false)
  }
  async function show(){
    for(const id of ['shots-dialog','pair-dialog','saved-dialog','aud-brief'])if($(id).open)$(id).close()
    audition.close();fieldStudio.close()
    stop();hover++
    webView.close()
    printStudio.close()
    comparison=-1;$('wipe').hidden=true
    clearTimeout(toastTimer);$('toast').textContent=''
    const token=++stamp
    video.onloadedmetadata=video.ontimeupdate=null
    if(video.hasAttribute('src')){video.removeAttribute('src');video.load()}
    const params=query()
    active=null;current=null
    const r=guide.refs.get(params.get('ref')),id=params.get('visual')
    const ref=r||(guide.art.has(id)?item(id):null)
    const editing=params.has('edit')&&project.draft
    const pair=!editing&&!ref&&webCompare.parse(params)
    const field=!editing&&!pair&&(ref?.field!=null||(!ref&&params.get('for')==='studies'))
    $('studies').hidden=!field
    const lab=!editing&&!ref&&!pair&&params.get('for')==='audition'
    $('audition').hidden=!lab
    const reel=!field&&!lab&&!editing&&!ref&&!pair&&(posterKit.series.some(s=>s.reel===params.get('reel'))||
      params.get('for')==='poster'||posterKit.all.some(d=>d.id===params.get('poster')))
    $('reel-study').hidden=!reel
    if(!reel)reelStudy.pause()
    $('resume').hidden=!project.draft||!!editing
    $('browse').hidden=!!(ref||editing||pair||reel||lab||field)
    $('comparison').hidden=!pair
    $('website').hidden=!!editing||!ref?.site
    $('inspect').hidden=!!editing||!!field||!ref||!!ref.site
    $('edit').hidden=!editing
    $('open-project').title='Open an editable project file'
    document.title='Reference library · No More Slop'
    try{
      if(editing){
        document.title='My project · No More Slop'
        await project.render()
      }else if(field){
        await fieldStudio.open(params,ref?.field)
      }else if(lab){
        await audition.open(params)
      }else if(reel){
        reelStudy.open()
      }else if(pair){
        webCompare.open(pair,params)
      }else if(ref?.site){
        webView.open(ref,params)
      }else if(ref){
        await stage.prepare(ref.beats)
        if(stamp!==token)return
        inspect(ref)
      }else{
        mode=Object.hasOwn(modes,params.get('for'))?params.get('for'):'all'
        tab=['saved','visuals'].includes(params.get('tab'))?params.get('tab'):'sequences'
        if(tab!=='sequences'&&mode!=='website')mode='all'
        $('search').value=params.get('q')||''
        gallery()
      }
      if(stamp!==token)return
      const back=!ref&&!editing&&!pair&&!reel&&!lab&&!field?history.state:null
      if(back?.focus)[...$('gallery').querySelectorAll('a')].find(a=>a.href===back.focus)?.focus({preventScroll:true})
      window.scrollTo(0,back?.y||0)
    }catch(e){
      console.error(e)
      if(stamp!==token)return
      if(ref||editing)route({})
      flash('Could not open this reference. Check the media and try again.')
    }
  }
  document.querySelectorAll('.back').forEach(el=>el.onclick=goHome)
  document.querySelectorAll('[data-dismiss]').forEach(el=>el.onclick=()=>el.closest('dialog').close())
  listen('resume',openEditor)
  window.addEventListener('popstate',show)
  return {show,flash,copy,stop,setPlayer,frame,openEditor,thumb,node,svg,listen,$,saved,query,route,gallery,bookmark,visualFilter,swatches,leaveGallery}
})()
