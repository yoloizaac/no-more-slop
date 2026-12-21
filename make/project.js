// Only the draft and bookmark IDs persist locally. Share links never include the draft.
const project=(()=>{
  const {$,listen,flash,node,thumb,stop,openEditor}=desk
  const history=[]
  const saved=desk.saved
  const text=(x,max)=>String(x??'').replace(/[\u0000-\u0008\u000B-\u001F]/g,' ').slice(0,max)
  const first=(map,id,fallback)=>Object.hasOwn(map,id)?id:fallback
  const bounded=(n,low,high,fallback)=>Number.isFinite(n)?clamp(n,low,high):fallback
  const select=(options,element)=>{
    for(const [key,label] of Object.entries(options))element.add(new Option(label,key))
  }
  select(guide.kinds,$('layout'))
  const websiteThemes=node('optgroup')
  websiteThemes.label='Website palettes'
  for(const [key,[label]] of Object.entries(guide.themes)){
    const group=key.startsWith('web-')?websiteThemes:$('theme')
    group.append(new Option(label,key))
  }
  $('theme').append(websiteThemes)
  function picture(data){
    if(!data)return ''
    if(typeof data!=='string'||data.length>4200000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data))throw Error('Unsupported picture')
    return data
  }
  function validate(input){
    if(!input||input.version!==1||!Array.isArray(input.beats)||!input.beats.length||input.beats.length>150)throw Error('Unknown project')
    const draft={version:1,name:text(input.name,56),theme:first(guide.themes,input.theme,'linen'),
      format:input.format==='vertical'?'vertical':'wide',ref:guide.refs.has(input.ref)?input.ref:null}
    draft.beats=input.beats.map(b=>{
      if(!guide.visual(b.art))throw Error('Unknown visual')
      const out={
        role:text(b.role,48),title:text(b.title,72),body:text(b.body,150),cue:text(b.cue,380),voice:text(b.voice,720),
        seconds:Math.round(bounded(b.seconds,1,30,5)*10)/10,art:b.art,layout:first(guide.kinds,b.layout,'feature'),
        second:guide.visual(b.second)?b.second:'',photo:picture(b.photo),sketch:picture(b.sketch),
        view:bounded(b.view,-100,100,0),angle:bounded(b.angle,-100,100,0),pose:bounded(b.pose,0,1,.82)
      }
      if(Array.isArray(b.range)&&b.range.length===2)out.range=b.range.map(n=>bounded(n,0,1,.5))
      if(guide.visual(b.art).audition!=null){
        if(b.brief)out.brief=directions.normalize(b.brief)
        if(b.art==='aud-scan'&&b.masked===true)out.masked=true
      }
      const field=guide.visual(b.art).field
      if(field!=null&&!b.photo)out.study=fieldGuide.options(field,b.study)
      if(b.director&&b.photo)out.director=filmCuts.validate(b.director)
      return out
    })
    return draft
  }
  let draft=null,index=0,revision=0,lastField=null,slot='art',saveTimer=null,saveVersion=0
  async function open(){
    let failed=false
    try{
      const input=await draftStore.load()
      if(input)draft=validate(input)
    }catch{failed=true}
    await desk.show()
    if(failed)flash('The saved project could not be read. You can open a project file.')
  }
  const current=()=>draft.beats[index]
  const startTime=()=>stage.duration(draft.beats.slice(0,index))
  function guard(event){
    event.preventDefault()
    event.returnValue=true
  }
  function pending(){
    clearTimeout(saveTimer)
    saveVersion++
    $('storage').textContent='Saving…'
    window.addEventListener('beforeunload',guard)
  }
  async function persist(){
    pending()
    saveTimer=null
    const version=saveVersion
    const result=await draftStore.save(draft)
    if(version!==saveVersion||result==='stale')return
    const ok=result==='saved',other=result==='conflict'
    $('storage').textContent=ok?'Saved on this device':'Changes only in this tab'
    $('recovery').hidden=ok
    if(ok){
      window.removeEventListener('beforeunload',guard)
      return
    }
    $('save-notice').textContent=other?
      'Another tab saved a different draft. Save this version as a file before reloading.':
      'This browser couldn’t save your draft. Download a copy before leaving.'
    $('retry-save').hidden=other
  }
  listen('retry-save',persist)
  listen('save-copy',()=>{
    files.backup(draft)
    window.removeEventListener('beforeunload',guard)
    $('save-notice').textContent='Download requested. Keep the JSON file to reopen this version.'
  })
  function remember(input){
    if(input&&lastField===input)return
    lastField=input||null
    if(draft)history.push({draft:structuredClone(draft),index})
    if(history.length>16)history.shift()
    $('undo').disabled=!history.length
  }
  function apply(next,at=0){
    if(next.beats.length>150){flash('This project holds up to 150 shots. Save it and start a new one.');return}
    remember();draft=next;index=at
    persist()
    openEditor()
  }
  function start(template,imported=false){
    const next=validate(template)
    if(!draft)return apply(next)
    const modal=$('replace-dialog')
    const oneVisual=!imported&&!next.ref&&next.beats.length===1&&!next.beats[0].second
    $('match').textContent='Your draft “'+(draft.name||'Untitled')+'” has '+draft.beats.length+(draft.beats.length===1?' shot.':' shots.')
    $('restyle').hidden=imported
    $('restyle').querySelector('strong').textContent=oneVisual?'Use on shot '+(index+1):'Keep my words and visuals'
    $('restyle').querySelector('span').textContent=oneVisual?
      'Replace only the selected picture. Keep the text and timing.':
      'Apply the new colours, canvas and compatible layouts to this draft.'
    $('append').querySelector('span').textContent=next.beats.length===1?
      'Add one shot at the end of the sequence.':'Put these shots at the end of the sequence.'
    $('restyle').onclick=()=>{
      const updated=structuredClone(draft)
      if(oneVisual){
        const incoming=next.beats[0],target=updated.beats[index]
        replaceVisual(target,'art',incoming.art)
        if(incoming.study){target.study=incoming.study;target.pose=incoming.pose}
      }else{
        updated.theme=next.theme;updated.ref=next.ref
        updated.format=next.format
        updated.beats.forEach((b,i)=>{
          const layout=next.beats[i%next.beats.length].layout
          // Don't hide the user's copy or remove one side of an existing pair.
          if(b.layout==='compare'||b.layout==='type')return
          if(layout==='compare'&&!b.second&&!b.sketch)return
          if(layout==='type'||(['poster','compare'].includes(layout)&&b.layout!=='poster'))return
          b.layout=layout
        })
      }
      modal.close();apply(updated,index)
    }
    $('append').onclick=()=>{
      modal.close()
      apply({...draft,beats:[...draft.beats,...next.beats]},draft.beats.length)
    }
    $('new').onclick=()=>{modal.close();apply(next)}
    modal.showModal()
  }
  function fromSaved(ids){
    if(ids.length>150){flash('Choose up to 150 visuals for one project.');return}
    const beats=ids.map(id=>{
      const v=guide.visual(id)
      if(v.field!=null)return fieldGuide.shot(v.field)
      return {seconds:5,title:v.name,art:id,layout:'poster',cue:v.tip||'Hold this frame and introduce the next shot.'}
    })
    const firstVisual=guide.visual(ids[0])
    const format=firstVisual?.phone||firstVisual?.poster?'vertical':'wide'
    start({name:'Saved visuals',theme:'linen',format,version:1,beats})
  }
  function marker(updatePlayer=true){
    const b=current()
    $('timeline').dataset.format=draft.format
    if(updatePlayer)desk.setPlayer(draft,true,startTime()+(b.pose??.82)*(b.seconds-1/30))
    $('shot-id').textContent='Shot '+(index+1)+' of '+draft.beats.length+' / '+stage.time(stage.duration(draft.beats))
    $('remove').disabled=draft.beats.length===1
    $('left').disabled=!index;$('right').disabled=index===draft.beats.length-1
    $('cue').textContent=b.cue
    const silentText=['compare','poster'].includes(b.layout)&&!stage.isSitePair(b)
    $('sub-field').hidden=silentText;$('offstage').hidden=!silentText
    $('main-pic').hidden=b.layout==='type'
    $('second-pic').hidden=b.layout!=='compare'
    $('visual-title').textContent=b.photo?'Your image':guide.visual(b.art).name
    $('edit-brief').hidden=!!b.photo||b.layout==='type'||guide.visual(b.art)?.audition==null
    $('board-title').textContent=b.sketch?'Your sketch':guide.visual(b.second)?.name||'Add the second image'
    $('field-edit').hidden=!!b.photo||b.layout==='type'||guide.visual(b.art)?.field==null
    $('pose-field').hidden=!!b.photo||b.layout==='type'||!(guide.visual(b.art)?.motion||guide.visual(b.art)?.custom||guide.visual(b.art)?.audition!=null||guide.visual(b.art)?.field!=null)
    const count=b.voice.trim()?b.voice.trim().split(/\s+/).length:0
    const speaking=Math.ceil(count/2.3)
    $('pace').textContent=count?'About '+speaking+' seconds at 138 words per minute'+(speaking>b.seconds?' · Longer than this shot':''):'Add narration here for speaker notes and subtitles.'
    $('pace').classList.toggle('tight',speaking>b.seconds)
  }
  const fields={title:'title','body-copy':'body',voice:'voice',seconds:'seconds',direction:'cue',pose:'pose',layout:'layout'}
  function sync(updatePlayer=true){
    const b=current()
    for(const [id,key] of Object.entries(fields))$(id).value=key==='pose'?Math.round(b.pose*100):b[key]
    $('project').value=draft.name;$('format').value=draft.format;$('theme').value=draft.theme
    $('undo').disabled=!history.length
    marker(updatePlayer)
  }
  function drawThumb(i){
    const b=draft.beats[i],button=$('timeline').children[i]
    if(!button)return
    const canvas=button.firstChild
    const portrait=draft.format==='vertical'
    const width=portrait?171:304,height=portrait?304:171
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
    stage.paint(canvas,b,b.pose,draft)
    button.querySelector('small').textContent=String(i+1).padStart(2,'0')+' / '+b.seconds+' s'
    button.querySelector('span').textContent=b.title||b.role||'Shot '+(i+1)
    button.setAttribute('aria-pressed',String(index===i))
  }
  function moveTo(i,bring=false){
    lastField=null;index=i
    for(const [pos,b] of [...$('timeline').children].entries())b.setAttribute('aria-pressed',String(pos===i))
    sync()
    const btn=$('timeline').children[i]
    if(btn)$('timeline').scrollLeft=btn.offsetLeft-$('timeline').firstChild.offsetLeft-10
    if(bring&&innerWidth<830)$('edit-holder').scrollIntoView({block:'start'})
  }
  async function render(){
    stop()
    const token=++revision
    await stage.prepare(draft.beats)
    if(token!==revision||$('edit').hidden)return
    $('timeline').replaceChildren()
    for(const [i,b] of draft.beats.entries()){
      const btn=node('button'),thumb=node('canvas')
      btn.append(thumb,node('small'),node('span'));btn.onclick=()=>moveTo(i,true)
      $('timeline').append(btn);drawThumb(i)
    }
    moveTo(index)
  }
  for(const id of [...Object.keys(fields),'theme','format','project']){
    const field=$(id)
    field.oninput=()=>{
      if(id==='seconds'&&(!field.value||+field.value<1))return
      remember(field)
      if(id==='project')draft.name=field.value
      else if(['format','theme'].includes(id))draft[id]=field.value
      else{
        const value=id==='pose'?+field.value/100:id==='seconds'?Math.round(clamp(+field.value,1,30)*10)/10:field.value
        current()[fields[id]]=value
      }
      marker()
      if(['theme','project','format'].includes(id))draft.beats.forEach((b,i)=>drawThumb(i))
      else drawThumb(index)
      pending()
      saveTimer=setTimeout(persist,260)
    }
    field.onblur=()=>{lastField=null;if(id==='seconds')field.value=current().seconds}
  }
  listen('undo',async()=>{
    if(!history.length)return
    const old=history.pop()
    draft=old.draft;index=old.index;lastField=null
    persist();await render()
  })
  function change(fn){
    remember();fn();persist()
    render().catch(e=>flash(e.message))
  }
  // A phone keyboard can shrink the visible window without changing the layout viewport.
  const mobile=matchMedia('(max-width:830px)')
  function revealField(){
    const field=document.activeElement
    if(!mobile.matches||!field?.closest('#edit .workbench')||!field.matches('input:not([type=range]),textarea'))return
    const viewport=window.visualViewport
    const height=viewport?.height||innerHeight
    const top=viewport?.offsetTop||0
    const preview=$('edit-holder')
    preview.style.setProperty('--keyboard-space',Math.round(height*.30)+'px')
    const box=field.getBoundingClientRect()
    const first=top+preview.offsetHeight+23
    const last=top+height-20-$('recovery').offsetHeight
    if(box.top<first||box.bottom>last){
      const y=first+Math.max(0,(last-first-box.height)/2)
      window.scrollBy(0,box.top-y)
    }
  }
  $('edit').addEventListener('focusin',()=>requestAnimationFrame(revealField))
  $('edit').addEventListener('focusout',()=>$('edit-holder').style.removeProperty('--keyboard-space'))
  window.visualViewport?.addEventListener('resize',revealField)
  for(const [key,step] of [['left',-1],['right',1]])listen(key,()=>change(()=>{
    const i=index+step
    draft.beats.splice(i,0,...draft.beats.splice(index,1));index=i
  }))
  listen('remove',()=>change(()=>{
    draft.beats.splice(index,1);index=Math.min(index,draft.beats.length-1)
  }))
  listen('add',()=>{
    if(draft.beats.length>=150){flash('Start a new project to add more shots.');return}
    change(()=>draft.beats.splice(++index,0,{role:'New shot',title:'',body:'',cue:'',voice:'',art:'camera',second:'',seconds:5,layout:'feature',pose:.82}))
  })

  listen('edit-brief',()=>{
    const brief=current().brief||directions.sample
    const same=draft.beats.filter(b=>!b.photo&&guide.visual(b.art)?.audition!=null&&
      JSON.stringify(b.brief||directions.sample)===JSON.stringify(brief))
    audition.editProject(brief,same.length,next=>change(()=>{
      if(draft.name===brief.name)draft.name=next.name
      for(const beat of same){
        const i=guide.visual(beat.art).audition
        const previous=directions.describe(i,brief),s=directions.describe(i,next)
        if(beat.title===previous.title)beat.title=s.title
        if(beat.body===previous.note)beat.body=s.note
        if(beat.role===previous.name)beat.role=s.name
        if(beat.cue===previous.brief||beat.cue===previous.note)beat.cue=s.brief
        beat.brief={...next}
      }
    }))
  })
  listen('field-edit',()=>{
    const target=current()
    fieldStudio.edit(target,(study,position)=>{
      if(current()!==target)return
      change(()=>{
        const tempoChanged=target.study?.bpm!==study.bpm
        target.study=study
        if(!target.range)target.pose=position
        if(tempoChanged&&target.art===fieldGuide.key(3))target.seconds=fieldGuide.duration(3,study)
      })
    })
  })
  function replaceVisual(beat,field,id){
    beat[field]=id
    beat[field==='art'?'photo':'sketch']=''
    if(field==='art'){
      delete beat.director;delete beat.brief;delete beat.masked
      delete beat.range;delete beat.study
      const i=guide.visual(id)?.field
      if(i!=null){beat.study=fieldGuide.options(i);beat.pose=fieldGuide.items[i].time}
      beat.angle=beat.view=0
      if(beat.layout==='type')beat.layout='feature'
    }
  }
  function picker(){
    const query=$('asset-search').value.toLowerCase().trim()
    const group=$('asset-group').value
    $('picker').replaceChildren()
    for(const [id,art] of guide.art){
      if(group==='Saved'?!saved.has(id):group!=='All'&&group!==art.group)continue
      if(!(art.name+' '+art.group+' '+(art.tip||'')+' '+(art.tags||'')).toLowerCase().includes(query))continue
      const b=node('button')
      b.append(thumb(id),document.createTextNode(art.name))
      b.onclick=async()=>{
        try{await stage.load(id)}catch(e){flash(e.message);return}
        $('choose-dialog').close()
        change(()=>replaceVisual(current(),slot,id))
      }
      $('picker').append(b)
    }
    if(!$('picker').childElementCount)$('picker').append(node('p','','No matching visuals.'))
  }
  const groups=new Set(['All','Saved',...Array.from(guide.art.values(),a=>a.group)])
  select(Object.fromEntries([...groups].map(g=>[g,g])),$('asset-group'))
  $('asset-search').oninput=$('asset-group').onchange=picker
  for(const [key,suffix] of [['art',''],['second','-board']]){
    listen('choose'+suffix,()=>{
      stop();slot=key
      $('asset-search').value='';$('asset-group').value='All'
      picker();$('choose-dialog').showModal()
    })
    listen('upload'+suffix,()=>{
      stop();slot=key
      $('photo-file').click()
    })
  }
  async function readImage(file){
    if(file.size>32*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Unsupported image')
    const bitmap=await createImageBitmap(file)
    try{
      const c=node('canvas'),ratio=Math.min(1,1600/Math.max(bitmap.width,bitmap.height))
      c.width=Math.max(1,Math.round(bitmap.width*ratio));c.height=Math.max(1,Math.round(bitmap.height*ratio))
      const ctx=c.getContext('2d')
      ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(bitmap,0,0,c.width,c.height)
      return {url:picture(c.toDataURL('image/jpeg',.82)),portrait:c.height>c.width}
    }finally{bitmap.close()}
  }
  $('photo-file').onchange=async e=>{
    const file=e.target.files[0],target=current(),field=slot==='art'?'photo':'sketch'
    if(!file)return
    e.target.value=''
    try{
      const {url}=await readImage(file)
      await stage.load(url)
      if(target===current())change(()=>{
        target[field]=url
        if(field==='photo'){delete target.director;delete target.brief;delete target.masked;delete target.study;delete target.range}
      })
    }catch{flash('Choose a JPG, PNG or WebP under 32 MB.')}
  }
  listen('open-project',()=>$('open-file').click())
  $('open-file').onchange=async e=>{
    const file=e.target.files[0]
    if(!file)return
    e.target.value=''
    try{
      if(file.size>128*1024*1024)throw Error()
      const next=validate(JSON.parse(await file.text()))
      await stage.prepare(next.beats)
      start(next,true)
    }catch{flash('Choose a valid project JSON exported by this library.')}
  }
  const flush=()=>{if(draft&&saveTimer!==null)persist()}
  window.addEventListener('pagehide',flush)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
  function selectPlaying(i){
    if(index===i||!draft?.beats[i])return
    index=i;lastField=null
    for(const [pos,b] of [...$('timeline').children].entries())b.setAttribute('aria-pressed',String(pos===i))
    sync(false)
  }
  listen('export',()=>{stop();files.open(draft,index)})
  return {get draft(){return draft},open,start,fromSaved,render,selectPlaying,readImage}
})()
project.open()
