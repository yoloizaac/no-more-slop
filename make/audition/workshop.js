// The public URL describes a tool or a sample. A private brief is saved only
// inside a project the visitor explicitly creates.
const audition=(()=>{
  const {$,node,listen,route,copy,flash,bookmark}=desk
  const {ids,scenes,key,describe}=directions
  const root='https://yoloizaac.github.io/no-more-slop/make/'
  const tools=['styles','director','judge','dna','arena']
  const briefForm=$('brief-form')
  const sample2={name:'Relay',audience:'Weekend support teams',problem:'Every ticket needs a handoff',result:'Only seven need a second look',action:'Route the next ticket',unit:'tickets',before:42,after:7,colour:'#812a46',symbol:'tiles'}
  let data={...directions.sample},example=true,index=0,tool='styles',stamp=0,frame,exporting,scan
  let position=0,playing=false,masked=false
  const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
  const active=()=>$('audition').hidden===false
  const name=()=>data.name.replace(/[^\p{L}\p{N}-]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,30)||'Project'
  const hero=$('aud-canvas'),bar=$('aud-time')
  const heading=()=>describe(index,data)
  function save(blob,file){
    const a=node('a'),url=URL.createObjectURL(blob)
    a.href=url;a.download=file;a.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  function url(){
    const q=new URLSearchParams({for:'audition'})
    if(tool==='styles')q.set('style',ids[index])
    else q.set('tool',tool)
    return q
  }
  $('open-audition').href=guide.bundle?'#for=audition':'?for=audition'
  $('open-audition').onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
    e.preventDefault();desk.leaveGallery({for:'audition'})
  }
  listen('aud-share',()=>copy(root+'?'+url(),'Example link copied. Your own inputs stay private.'))
  function stop(){
    cancelAnimationFrame(frame);playing=false
  }
  function close(){
    stamp++;stop();exporting?.abort();scan?.abort()
  }
  async function open(params){
    const requested=params.get('tool')
    const target=tools.includes(requested)?requested:'styles'
    const id=ids.indexOf(params.get('style'))
    const token=++stamp
    await directions.fonts()
    if(token!==stamp)return
    if(id>=0)index=id
    if(encodeAvailable===null){
      encodeAvailable=await studioMP4.supported('wide').catch(()=>false)
      if(token!==stamp)return
    }
    activate(target,false)
  }
  let encodeAvailable=null
  function activate(next,write=true){
    close()
    tool=next
    const selected=$('aud-tools').querySelector('[data-tool="'+tool+'"]')
    document.title='Style Audition · '+(selected.getAttribute('aria-label')||selected.textContent)
    for(const b of $('aud-tools').children)b.setAttribute('aria-pressed',String(b.dataset.tool===tool))
    for(const id of tools)$('aud-'+id).hidden=id!==tool
    $('brief-name').closest('.brief-summary').hidden=tool==='director'
    $('brief-name').textContent=data.name
    $('brief-kind').textContent=example?'Illustrative brief':'Your brief'
    if(write)route(url(),true)
    if(tool==='styles')styles()
    if(tool==='director')director()
    if(tool==='judge')judge()
    if(tool==='dna')dna()
    if(tool==='arena')arena()
  }
  for(const b of $('aud-tools').children)b.onclick=()=>activate(b.dataset.tool)
  for(const b of document.querySelectorAll('#audition [data-switch]'))b.onclick=()=>activate(b.dataset.switch)
  function fill(values){
    for(const name of ['name','audience','problem','result','action','unit','before','after','symbol','colour']){
      briefForm.elements[name].value=values[name]??''
    }
  }
  let editing=null
  function editProject(values,n,apply){
    editing=apply
    fill(values)
    $('brief-submit').textContent='Update '+n+(n===1?' shot':' shots')
    $('brief-help').textContent='This updates the art on every shot with this brief. Your own titles, captions and narration stay in place.'
    $('aud-brief').showModal();$('aud-brief').scrollTop=0
  }
  const help=$('brief-help').textContent
  function editBrief(){
    editing=null
    $('brief-help').textContent=help
    $('brief-submit').textContent='Apply to all six'
    stop();fill(data)
    $('aud-brief').showModal();$('aud-brief').scrollTop=0
    if(tool==='styles')paint()
    if(tool==='director')updateFilm()
  }
  listen('brief-edit',editBrief)
  listen('edit-count',()=>{editBrief();briefForm.elements.before.focus()})
  listen('brief-restore',()=>fill(directions.sample))
  listen('brief-example',()=>fill(sample2))
  listen('brief-blank',()=>{fill({symbol:'tiles',colour:'#172fc6'});briefForm.elements.name.focus()})
  briefForm.onsubmit=e=>{
    e.preventDefault()
    const raw=Object.fromEntries(new FormData(briefForm))
    for(const n of ['name','problem','result','action','unit']){
      if(!raw[n].trim()){briefForm.elements[n].focus();return}
    }
    raw.before=Number(raw.before);raw.after=Number(raw.after)
    const same=b=>Object.keys(raw).every(k=>k==='colour'||k==='sample'||raw[k]===b[k])
    raw.sample=same(directions.sample)
    if(editing){
      $('aud-brief').close()
      editing(directions.normalize(raw));editing=null
      return
    }
    example=raw.sample||same(sample2)
    data=directions.normalize(raw)
    $('aud-brief').close()
    round=null;pitch=null;manual=false;sourceText='';$('judge-pitch').value=''
    activate(tool)
  }
  function styles(){
    $('style-picker').replaceChildren(...scenes.map((s,i)=>{
      const b=node('button'),pic=node('canvas')
      pic.width=384;pic.height=216;pic.setAttribute('aria-hidden','true')
      directions.draw(pic,i,directions.covers[i],data)
      b.append(pic,node('span','',describe(i,data).name))
      b.onclick=()=>{index=i;selectStyle();route(url(),true)}
      return b
    }))
    selectStyle()
  }
  function selectStyle(){
    stop()
    const s=heading()
    masked=false
    position=s.initial
    for(const [i,b] of [...$('style-picker').children].entries())b.setAttribute('aria-pressed',String(index===i))
    $('aud-title').textContent=s.title
    $('aud-kind').textContent=s.place
    $('aud-note').textContent=s.note
    $('aud-print').hidden=index!==5
    $('aud-data').hidden=index!==2
    $('aud-mask').setAttribute('aria-pressed','false');$('aud-mask').textContent='Show mask'
    $('aud-movie').hidden=!encodeAvailable
    $('aud-watch').hidden=!data.sample||!!guide.bundle&&!guide.bundle.motion
    $('aud-watch').href=guide.bundle?'audition/last-bowl.mp4':'audition/'
    $('aud-message').textContent=example?'Sample data. Use Change brief to bring your own story.':'Your edits stay here until you reload or save a project.'
    bookmark(key(index),false,$('aud-save'))
    paint()
  }
  function paint(){
    const s=heading()
    directions.draw(hero,index,position,data,masked)
    bar.value=Math.round(position*1000)
    const read=s.read(position)
    $('aud-status').textContent=read;bar.setAttribute('aria-valuetext',read)
    hero.setAttribute('aria-label',s.title+' · '+s.note+' '+read)
    $('aud-play').textContent=playing?'Pause':s.action[(index<4?position>=.5:position>=.999)?1:0]
  }
  function run(duration,to,repaint){
    if(playing){stop();repaint();return}
    if(!motionOK()){position=to;repaint();return}
    const start=performance.now(),from=position
    playing=true
    function tick(now){
      const part=Math.min(1,Math.max(0,(now-start)/duration))
      position=from+(to-from)*part
      if(part>=1)playing=false
      repaint()
      if(playing)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
  }
  listen('aud-play',()=>{
    if(!playing&&index>=4&&(position>=.999||position===heading().initial))position=0
    const target=index>=4||position<.5?1:0
    run(heading().duration*Math.abs(target-position),target,paint)
  })
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden||!active())return
    if(tool==='styles'){stop();paint()}
    if(tool==='director'&&film){stop();updateFilm()}
  })
  bar.oninput=()=>{stop();position=+bar.value/1000;paint()}
  let drag
  hero.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    hero.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,t:position}
  }
  hero.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return
    const dx=e.clientX-drag.x
    if(Math.abs(dx)<5&&!drag.moved)return
    drag.moved=true;stop()
    position=Math.max(0,Math.min(1,drag.t+dx/(hero.clientWidth*.72)));paint()
  }
  hero.onpointerup=e=>{
    if(drag&&e.pointerId===drag.id&&!drag.moved)$('aud-play').click()
    drag=null
  }
  hero.onlostpointercapture=()=>{drag=null}
  listen('aud-copy',()=>copy(directions.prompt(index,data),'Creative direction copied'))
  listen('aud-mask',()=>{
    masked=!masked
    $('aud-mask').setAttribute('aria-pressed',String(masked))
    $('aud-mask').textContent=masked?'Bright preview':'Show mask';paint()
  })
  listen('aud-pdf',async()=>{
    const button=$('aud-pdf')
    const filename=name()
    button.disabled=true;button.textContent='Preparing…'
    try{save(await movingPrint.pdf(data),filename+'-moving-poster.pdf')}
    catch{flash('This browser could not make the print kit. Try Chrome or Edge.')}
    finally{button.textContent='Print kit PDF ↓';button.disabled=false}
  })
  listen('aud-png',()=>{
    stop();paint()
    const canvas=node('canvas'),file=name()+'-'+ids[index]+'.png'
    canvas.width=2400;canvas.height=1350
    directions.draw(canvas,index,position,data,masked)
    canvas.toBlob(blob=>blob?save(blob,file):flash('Image export failed.'),'image/png')
  })
  function shot(i,pose){
    const s=describe(i,data)
    return {title:s.title,role:s.name,body:s.note,seconds:Math.max(3,Math.round(s.duration/1000)),
      layout:'poster',art:key(i),brief:{...data},cue:s.brief,pose}
  }
  const projectData=(beats,format='wide')=>({version:1,theme:'linen',format,name:data.name,beats})
  listen('aud-use',()=>project.start(projectData([{...shot(index,position),masked}]),true))
  function sequence(layout){
    const beats=scenes.map((_,i)=>({...shot(i,directions.covers[i]),layout}))
    project.start(projectData(beats),true)
  }
  listen('aud-all',()=>sequence('plate'))
  listen('aud-film',()=>sequence('poster'))
  async function exportMovie(b,button,paintMovie,duration,suffix){
    if(exporting){exporting.abort();return}
    const controller=exporting=new AbortController(),file=(b.name||name())+'-'+suffix+'.mp4'
    const label=button.textContent
    try{
      button.textContent='Cancel'
      const config=await studioMP4.supported(b.format)
      if(!config)throw Error()
      const blob=await studioMP4.encode(config,{duration},controller.signal,
        (n,total)=>{button.textContent='Cancel '+Math.round(n*100/total)+'%'},paintMovie)
      if(!controller.signal.aborted)save(blob,file)
    }catch{
      if(!controller.signal.aborted)flash('Use the project editor to try another video format.')
    }finally{button.textContent=label;exporting=null}
  }
  listen('aud-movie',()=>{
    stop();paint()
    const i=index,d={...data},stripes=masked
    exportMovie({format:'wide'},$('aud-movie'),(canvas,_,t)=>directions.draw(canvas,i,t,d,stripes),
      Math.max(3,Math.round(heading().duration/1000)),ids[i])
  })
  // Three anchors, in image coordinates, follow the same interface feature.
  let frames=[],film=null,uploadVersion=0
  const filmCanvas=$('director-canvas')
  function moviePlan(){
    const seconds=+$('director-length').value/3,cut=$('director-transition').value
    const beats=frames.map((f,i)=>({
      title:f.title,role:['Set up','Action','Result'][i],layout:'poster',art:'camera',photo:f.url,seconds,
      director:{x:f.x,y:f.y,cut},pose:.5,cue:'Keep the marked feature in view. '+$('director-transition').selectedOptions[0].textContent+' at the change of screen.'
    }))
    return {...projectData(beats,frames[0].portrait?'vertical':'wide'),name:frames[0].demo?'Pip Soda':'Screenshot film'}
  }
  function replan(){
    if(frames.length!==3)return
    stop();film=moviePlan()
    const vertical=film.format==='vertical'
    filmCanvas.width=vertical?720:1280
    filmCanvas.height=vertical?1280:720
    filmCanvas.classList.toggle('portrait',vertical)
    updateFilm()
  }
  function updateFilm(){
    if(!film)return
    const duration=stage.duration(film.beats),{index:i,t}=stage.at(film.beats,position*duration)
    stage.paint(filmCanvas,film.beats[i],t,film)
    $('director-time').value=Math.round(position*1000)
    $('director-status').textContent=stage.time(position*duration)+' / '+stage.time(duration)
    $('director-play').textContent=playing?'Pause':position===1?'Replay':'Play'
  }
  function renderFrames(){
    $('director-frames').replaceChildren(...frames.map((f,i)=>{
      const item=node('div'),b=node('button'),img=node('img'),mark=node('i'),name=node('input')
      img.alt='';img.src=f.url;img.draggable=false;b.append(img,mark)
      name.value=f.title;name.maxLength=72;name.setAttribute('aria-label','Name for screen '+(i+1))
      name.oninput=()=>{f.title=name.value;replan()}
      const setMarker=()=>{
        mark.style.left=f.x*100+'%';mark.style.top=f.y*100+'%'
        b.setAttribute('aria-label','Focus screen '+(i+1)+' at '+Math.round(f.x*100)+'%, '+Math.round(f.y*100)+'%')
      }
      function change(x,y){
        f.x=Math.max(0,Math.min(1,x));f.y=Math.max(0,Math.min(1,y));setMarker()
        position=(i+(i===2 ? .07 : .94))/3;replan()
      }
      setMarker()
      const place=e=>{
        const box=img.getBoundingClientRect()
        if(box.width&&box.height)change((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height)
      }
      b.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return
        b.setPointerCapture(e.pointerId);place(e)
      }
      b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId))place(e)}
      b.onclick=e=>{if(!e.detail)change(.5,.5)}
      b.onkeydown=e=>{
        const d={ArrowUp:[0,-.025],ArrowDown:[0,.025],ArrowLeft:[-.025,0],ArrowRight:[.025,0]}[e.key]
        if(d){e.preventDefault();change(f.x+d[0],f.y+d[1])}
      }
      item.append(b,name)
      return item
    }))
    replan()
  }
  async function loadScreens(files,stills=null){
    const id=++uploadVersion
    const info=$('director-info')
    if(files&&files.length!==3){info.textContent='Select exactly three images together.';return}
    stop();info.textContent='Reading three images…'
    try{
      const next=[]
      for(let i=0;i<3;i++){
        let url,portrait=false
        if(stills){
          const img=stills[i].image
          url=img.toDataURL('image/jpeg',.91);portrait=img.height>img.width
        }else if(files)({url,portrait}=await project.readImage(files[i]))
        else{
          const img=desk.thumb('web-pip-'+(i+1),'',false);await img.decode()
          const temp=node('canvas');temp.width=img.naturalWidth;temp.height=img.naturalHeight
          temp.getContext('2d').drawImage(img,0,0);url=temp.toDataURL('image/jpeg',.92)
        }
        if(id!==uploadVersion)return
        await stage.load(url)
        const demo=!files&&!stills
        const title=stills?'Frame at '+stills[i].time+' s':files?'Screen '+(i+1):['Choose a flavour','Build a pack','See inside'][i]
        next.push({url,portrait,title,demo,x:demo?[.698,.188,.27][i]:.5,y:demo?[.57,.533,.565][i]:.5})
      }
      if(id!==uploadVersion)return
      $('director-watch').hidden=!next[0].demo||!!guide.bundle&&!guide.bundle.motion
      frames=next
      info.textContent=stills?'Three frames from Design DNA in time order. The original video stays out of this project.':files?'The first picture sets the orientation. Only these three stills enter the project.':'Example from Pip Soda. Choose JPG, PNG or WebP images up to 32 MB each.'
      if(tool==='director'&&active()){position=0;renderFrames()}
      return true
    }catch{if(id===uploadVersion)info.textContent='Could not read all three images. Choose JPG, PNG or WebP files under 32 MB each.'}
  }
  function director(){
    position=0
    $('director-movie').hidden=!encodeAvailable
    if(!frames.length)loadScreens()
    else renderFrames()
  }
  listen('director-load',()=>$('director-files').click())
  $('director-files').onchange=e=>{const list=Array.from(e.target.files);e.target.value='';if(list.length)loadScreens(list)}
  listen('director-reset',()=>loadScreens())
  $('director-transition').onchange=$('director-length').onchange=()=>{position=0;replan()}
  $('director-time').oninput=e=>{stop();position=+e.target.value/1000;updateFilm()}
  listen('director-play',()=>{
    if(!film)return
    if(position>=1)position=0
    run((1-position)*stage.duration(film.beats)*1000,1,updateFilm)
  })
  listen('director-use',()=>{if(film)project.start(film,true)})
  listen('director-movie',()=>{
    if(!film)return
    stop();updateFilm()
    const plan=structuredClone(film),duration=stage.duration(plan.beats),r=stage.renderer()
    exportMovie(plan,$('director-movie'),(canvas,_,t,moving,frame)=>{
      const a=stage.at(plan.beats,frame/30)
      r.paint(canvas,plan.beats[a.index],a.t,plan)
    },duration,'launch')
  })

  // Keep all six roles separate. Overflow in a long opener must never replace
  // the evidence or the closing request. The original stays in the source box.
  const roles=['Hook','Problem','Product','Demo','Evidence','Ask']
  const timing={30:[3,5,4,8,6,4],60:[6,10,8,16,12,8],180:[30,30,30,30,30,30]}
  const words=s=>s.trim().split(/\s+/).filter(Boolean)
  const sentences=s=>s.split(/(?<=[.?!。！？])\s+/).map(p=>p.trim()).filter(Boolean)
  let duration=30,pitch=null,manual=false,sourceText=''
  function starter(){
    if(data.sample)return ['Is it still open?','The closest stall closes in two minutes. Walking takes four.',
      'Last Bowl checks the walk before you leave.',
      'Try Night Owl instead. At fourteen past midnight you have eighteen minutes and a six-minute walk.',
      'Of the 36 stalls in this example, only one is within reach.',
      'Find dinner before the shutters close.']
    return [data.audience||data.name,data.problem,data.name,data.result,data.before+' to '+data.after+' '+data.unit+'.',data.action]
  }
  function segment(raw){
    if(!raw.trim())return starter()
    const lines=raw.trim().split(/\n+/).map(s=>s.trim()).filter(Boolean)
    if(lines.length===6)return lines
    const parts=lines.flatMap(sentences)
    if(parts.length>=6){
      const inner=parts.slice(1,-1),n=inner.length
      const groups=Array.from({length:4},(_,i)=>inner.slice(Math.round(n*i/4),Math.round(n*(i+1)/4)).join(' '))
      return [parts[0],...groups,parts.at(-1)]
    }
    if(parts.length>1){
      const outline=['','','','','','']
      parts.forEach((s,i)=>{outline[Math.round(i*5/(parts.length-1))]=s})
      return outline
    }
    const tokens=words(raw)
    if(tokens.length<=9)return [raw.trim(),'','','','','']
    let at=0,elapsed=0
    return timing[duration].map(secs=>{
      elapsed+=secs
      const end=Math.round(tokens.length*elapsed/duration)
      const part=tokens.slice(at,end).join(' ')
      at=end;return part
    })
  }
  function trimLine(value,index){
    const budget=Math.floor(timing[duration][index]*2.3),tail=index===5
    const tokens=words(value)
    if(tokens.length<=budget&&value.length<=720)return value
    const parts=sentences(value)
    let result=''
    for(const item of tail?parts.reverse():parts){
      const next=tail?(item+' '+result).trim():(result+' '+item).trim()
      if(words(next).length>budget||next.length>720)break
      result=next
    }
    if(result)return result
    return tail?'…'+tokens.slice(-budget).join(' ').slice(-719):tokens.slice(0,budget).join(' ').slice(0,719)+'…'
  }
  function report(){
    const counts=pitch.map(s=>words(s).length)
    const amount=counts.reduce((a,b)=>a+b,0)
    const source=words(sourceText).length
    let over=0
    for(const [i,row] of [...$('judge-lines').children].entries()){
      const max=Math.floor(2.3*timing[duration][i])
      row.querySelector('small').textContent=counts[i]+' / '+max+' words'
      row.classList.toggle('over',counts[i]>max)
      if(counts[i]>max)over++
    }
    const empty=counts.filter(n=>n===0).length
    const changed=$('judge-pitch').value.trim()!==sourceText
    $('judge-info').textContent=amount+' words · '+duration+' seconds at up to 138 words per minute. '+
      (changed?'Choose Fit to time to apply the new text.':
        over?over+' sections run long. Edit or fit again.':
        !manual&&source>amount?(source-amount)+' source words left out. Review the cut.':'Within the word budget.')+
      (empty?' Empty sections need your own words.':'')
  }
  function judge(){
    pitch??=starter()
    for(const b of $('judge-length').children)b.setAttribute('aria-pressed',String(+b.dataset.length===duration))
    const strip=$('judge-track')
    strip.replaceChildren()
    let elapsed=0
    $('judge-lines').replaceChildren(...pitch.map((line,i)=>{
      const secs=timing[duration][i],label=node('label'),meta=node('span'),box=node('textarea')
      const cell=node('span','',secs+'s')
      cell.style.flexGrow=secs;cell.title=roles[i]+' · '+secs+' seconds';strip.append(cell)
      meta.append(node('strong','',roles[i]),node('span','',stage.time(elapsed)+' – '+stage.time(elapsed+secs)),node('small'))
      elapsed+=secs
      box.rows=2;box.maxLength=720;box.value=line;box.setAttribute('aria-label',roles[i]+' narration')
      box.oninput=()=>{pitch[i]=box.value;manual=true;report()}
      label.append(meta,box)
      return label
    }))
    report()
  }
  function fit(){
    const raw=$('judge-pitch').value.trim()
    if(raw!==sourceText)manual=false
    sourceText=raw
    pitch=(manual?pitch:segment(raw)).map(trimLine)
    judge()
  }
  $('judge-pitch').oninput=report
  for(const b of $('judge-length').children)b.onclick=()=>{
    duration=+b.dataset.length
    if(manual&&sourceText===$('judge-pitch').value.trim())judge()
    else fit()
  }
  listen('judge-trim',fit)
  listen('judge-reset',()=>{manual=false;sourceText='';$('judge-pitch').value='';pitch=starter();judge()})
  listen('judge-current',()=>{
    if(!project.draft)return flash('Create or open a project first.')
    manual=false
    $('judge-pitch').value=project.draft.beats.map(b=>b.voice.trim()||[b.title,b.body].join(' ').trim()).filter(Boolean).join('\n')
    fit()
  })
  function readyPitch(){
    if(sourceText!==$('judge-pitch').value.trim())fit()
    return pitch.some(s=>s.trim())||flash('Write at least one section first.')
  }
  listen('judge-copy',()=>{
    if(readyPitch())copy(pitch.map((v,i)=>roles[i]+' · '+timing[duration][i]+' s\n'+v).join('\n\n'),'Timed script copied')
  })
  function headline(s,max){
    if(s.length<=max)return s
    return s.slice(0,max-1).replace(/\s+\S*$/,'')+'…'
  }
  listen('judge-use',()=>{
    if(!readyPitch())return
    const order=[1,0,4,3,2,5]
    const beats=roles.map((role,i)=>{
      const line=pitch[i].trim(),id=order[i]
      const poses=data.sample?[.94,0,1,0,1,.25]:[.25,0,.55,1,1,.25]
      const art=sourceText?{layout:'type',art:'camera'}:{...shot(id,poses[i]),layout:'plate'}
      if(!sourceText&&i===1)art.range=[0,.34]
      if(!sourceText&&i===3)art.range=data.sample?[0,.03]:[.7,1]
      const first=sentences(line)[0]||role
      const title=headline(first,72)
      return {...art,role,title,body:headline(line.slice(first.length).trim(),150),voice:line,seconds:timing[duration][i]}
    })
    const plan=projectData(beats)
    if(sourceText)plan.name='Pitch · '+duration+' s'
    project.start(plan,true)
  })
  // Blind review uses a fresh, local elimination bracket with no persistent votes.
  let round=null
  function shuffle(a){
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[a[j],a[i]]=[a[i],a[j]]
    }
    return a
  }
  function arena(){
    const choices=$('arena-choices'),goal=$('arena-goal').value
    round??={queue:shuffle(ids.map((_,i)=>i)),history:[]}
    const done=round.queue.length===1
    const main=round.queue[0]
    $('arena-undo').disabled=!round.history.length
    $('arena-use').hidden=!done
    $('arena-question').textContent=done?'Your pick · '+describe(main,data).title:
      {clear:'Which tells the story faster?',recall:'Which would you remember tomorrow?',style:'Which looks more deliberate?'}[goal]
    $('arena-info').textContent=done?'Five decisions. This result is yours alone.':'Vote '+(round.history.length+1)+' of 5 · Pick one to advance. Styles are revealed at the end.'
    choices.classList.toggle('decided',done)
    choices.replaceChildren(...round.queue.slice(0,2).map((i,j)=>{
      const card=node(done?'div':'button'),pic=node('canvas')
      pic.width=1040;pic.height=585
      directions.draw(pic,i,directions.covers[i],data)
      card.append(pic)
      if(done){
        card.append(node('p','',describe(i,data).note))
      }else{
        card.append(node('span','','Pick '+(j?'B':'A')))
        card.onclick=()=>{
          round.history.push(round.queue.slice())
          round.queue.splice(0,2);round.queue.push(i)
          arena()
        }
      }
      return card
    }))
  }
  $('arena-goal').onchange=()=>{round=null;arena()}
  listen('arena-new',()=>{round=null;arena()})
  listen('arena-undo',()=>{if(round.history.length)round.queue=round.history.pop();arena()})
  listen('arena-use',()=>{index=round.queue[0];activate('styles')})

  let result=null,chosen=0
  const reportCanvas=$('dna-canvas')
  function setResult(report){
    result=report
    chosen=report.hex.length>1?1:0
    $('dna-report').replaceChildren(...report.stats.flatMap(([label,value])=>[node('dt','',label),node('dd','',value)]))
    $('dna-swatches').replaceChildren(...report.hex.map((hex,i)=>{
      const b=node('button','',hex.toUpperCase())
      b.style.background=hex;b.style.color=directions.tone(hex)
      b.setAttribute('aria-pressed',String(i===chosen))
      b.onclick=()=>{
        chosen=i
        for(const [j,p] of [...$('dna-swatches').children].entries())p.setAttribute('aria-pressed',String(i===j))
      }
      return b
    }))
  }
  const strip=$('dna-strip'),picks=$('dna-picks')
  function clearStrip(){
    strip.replaceChildren();strip.hidden=picks.hidden=true
    $('dna-pick').onclick=$('dna-direct').onclick=$('dna-unpick').onclick=null
  }
  function dna(){
    if(!result){
      clearStrip()
      reportCanvas.width=1280;reportCanvas.height=720
      directions.draw(reportCanvas,1,.78,directions.sample)
      setResult(designDNA.read(reportCanvas))
      $('dna-info').textContent='Sample frame from Last Bowl. Measurements stay on this device.'
    }
  }
  function showReference(img,canvas=reportCanvas){
    const w=img.videoWidth||img.naturalWidth||img.width,h=img.videoHeight||img.naturalHeight||img.height
    const k=Math.min(1,1280/w,1080/h)
    canvas.width=Math.max(1,Math.round(w*k));canvas.height=Math.max(1,Math.round(h*k))
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
  }
  function filmstrip(frames){
    const motion=designDNA.motion(frames.map(f=>f.report.luma))
    let current=5
    const selected=new Set()
    function update(){
      const picked=selected.has(current)
      $('dna-pick').disabled=selected.size===3&&!picked
      $('dna-pick').textContent=picked?'Unpick frame':'Pick frame'
      $('dna-unpick').hidden=!selected.size
      $('dna-direct').disabled=selected.size!==3
      $('dna-selection').textContent=selected.size+' of 3 for Director'+(selected.size?' · '+[...selected].sort((a,b)=>a-b).map(n=>frames[n].time+' s').join(', '):'')
      for(const [i,b] of [...strip.children].entries()){
        b.classList.toggle('picked',selected.has(i))
        b.setAttribute('aria-label','Frame '+(i+1)+' at '+frames[i].time+' seconds'+(selected.has(i)?', picked':''))
      }
    }
    $('dna-pick').onclick=()=>{
      if(!selected.delete(current))selected.add(current)
      update()
    }
    $('dna-unpick').onclick=()=>{selected.clear();update()}
    $('dna-direct').onclick=async()=>{
      if(selected.size!==3)return
      const shots=[...selected].sort((a,b)=>a-b).map(i=>frames[i])
      const tag=stamp
      $('dna-direct').disabled=true
      const success=await loadScreens(null,shots)
      if(tag!==stamp)return
      update()
      if(!success)return flash('Could not prepare the three frames. Try another selection.')
      activate('director')
      $('aud-tools').scrollIntoView({block:'start'})
      $('director-play').focus({preventScroll:true})
    }
    picks.hidden=false
    function choose(i){
      current=i;update()
      const {image,report,time}=frames[i]
      showReference(image)
      setResult({...report,stats:[...report.stats,['Motion',motion]]})
      for(const [n,b] of [...strip.children].entries())b.setAttribute('aria-pressed',String(i===n))
      $('dna-info').textContent='Frame '+(i+1)+' of 12 at '+time+' s. Choose another frame for its palette and layout. Motion uses all twelve samples.'
    }
    strip.replaceChildren(...frames.map(({image,time},i)=>{
      const b=node('button')
      image.setAttribute('aria-hidden','true')
      b.append(image,node('span','',time+'s'))
      b.onclick=()=>choose(i)
      return b
    }))
    strip.hidden=false;choose(5)
  }
  listen('dna-reset',()=>{scan?.abort();scan=null;$('dna-progress').hidden=true;result=null;dna()})
  listen('dna-load',()=>$('dna-file').click())
  $('dna-file').onchange=async e=>{
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    scan?.abort()
    const signal=(scan=new AbortController()).signal
    const meter=$('dna-progress'),info=$('dna-info')
    meter.hidden=false;meter.value=0;info.textContent='Reading locally…'
    try{
      if(file.type.startsWith('video/')||/\.(mov|m4v|webm|mp4)$/i.test(file.name)){
        await captureFrames.withVideo(file,meter,signal,async (video,seek)=>{
          const sequence=[]
          for(let n=0;n<12;n++){
            const point=video.duration*(n+.5)/12
            await seek(point)
            const image=node('canvas')
            showReference(video,image)
            sequence.push({image,time:point.toFixed(2),report:designDNA.read(image)})
            meter.value=(n+1)/12
          }
          if(!signal.aborted)filmstrip(sequence)
        })
      }else{
        const {url}=await project.readImage(file)
        const img=new Image();img.src=url;await img.decode()
        if(signal.aborted)return
        clearStrip();showReference(img);setResult(designDNA.read(img))
        info.textContent='Measured from your image. Choose a video to study movement.'
      }
    }catch{
      if(!signal.aborted)info.textContent='Could not read that file. Choose a JPG, PNG, WebP or a playable video.'
      else if(scan?.signal===signal)info.textContent='Reading stopped. Choose the file again to retry.'
    }finally{if(scan?.signal===signal)meter.hidden=true}
  }
  listen('dna-copy',()=>{
    const selected=strip.querySelector('[aria-pressed=true]')
    const notes=['Palette · '+result.hex.join(' '),...result.stats.map(p=>p.join(' · ')),'Pixel estimates only. Check type and motion against the source.']
    if(selected)notes.unshift(selected.getAttribute('aria-label'))
    copy(notes.join('\n'),'Reference notes copied')
  })
  listen('dna-apply',()=>{
    data={...data,colour:result.hex[chosen]};round=null;index=0
    activate('styles');flash('Accent applied to the receipt')
  })
  return {open,close,editProject}
})()
