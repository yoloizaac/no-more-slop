// The source is a fixed editorial link. Instagram never receives files or loads
// in the background. Only chosen local frames are passed to the project editor.
const reelStudy=(()=>{
  const {$,node,listen,copy}=desk
  const id=new URL($('reel-source').href).pathname.split('/')[2]
  const film=$('reel-film'),photo=$('reel-photo'),picker=$('reel-file')
  const note=$('reel-note'),meter=$('reel-progress'),list=$('reel-frames')
  const blankHint='The captured picture looks black. Try another moment, an H.264 MP4 or screenshots.'
  let frames=[],source=null,preview='',scan,version=0,printing=false,demo=false
  const time=t=>{
    const n=Math.round(t*100),two=x=>String(x).padStart(2,'0')
    return two(Math.floor(n/6000))+':'+two(Math.floor(n/100)%60)+'.'+two(n%100)
  }
  function open(){
    pause()
    printStudio.open(desk.query())
    const set=printStudio.current,count=set.items.length
    const sample=$('reel-sample')
    sample.querySelector('.eyebrow').textContent=set.name+' / Motion'
    sample.querySelector('.mono').textContent='00:'+count*printMotion.seconds
    sample.querySelector('h3').textContent=count+' posters in '+count*printMotion.seconds+' seconds'
    sample.querySelector('.help').textContent='A silent film made with these layouts. Choose Find stills to collect the final frames.'
    $('reel-demo').setAttribute('aria-label','Watch '+set.name)
    if(!$('reel-tools').hidden){
      $('sample-covers').replaceChildren()
      const covers=set.id==='poems'?['close','dawn']:['night-run','make-space']
      for(const name of covers)$('sample-covers').append(desk.thumb('print-'+name,'',false))
    }
  }
  function pause(){
    film.pause()
    scan?.abort()
  }
  function clear(){
    version++;pause();scan=null;source=null;frames=[];demo=false
    film.removeAttribute('src');film.load()
    if(preview)URL.revokeObjectURL(preview)
    preview='';picker.value='';photo.removeAttribute('src');list.replaceChildren()
    note.textContent=''
    $('reel-intro').hidden=$('reel-sample').hidden=false
    $('reel-player').hidden=$('frame-board').hidden=meter.hidden=true
    $('reel-demo').disabled=$('reel-choose').disabled=false
  }
  listen('reel-reset',()=>{
    if(!frames.length||confirm('Clear the selected frames? Your saved project will stay unchanged.'))clear()
  })
  listen('reel-share',()=>copy(printStudio.link()||'https://yoloizaac.github.io/no-more-slop/make/?for=website&reel='+id,'Reference link copied. Edits and files stay private.'))
  function status(){
    const n=frames.length,ready=film.readyState>=2&&!film.seeking&&Number.isFinite(film.duration)
    $('reel-clock').textContent=time(film.currentTime||0)
    $('pin-frame').disabled=$('reel-earlier').disabled=$('reel-later').disabled=!ready||!!scan
    $('reel-find').disabled=!ready&&!scan
    $('reel-find').textContent=scan?'Cancel search':'Find stills'
    $('reel-project').disabled=$('reel-map').disabled=!n||!!scan
    $('reel-sheet').disabled=!n||!!scan||printing
    for(const button of list.querySelectorAll('[data-remove]'))button.disabled=!!scan
    $('frame-count').textContent=n+(n===1?' frame':' frames')
    $('no-frames').hidden=!!n
  }
  function showBoard(title){
    $('reel-title').textContent=title
    $('reel-intro').hidden=$('reel-sample').hidden=true
    $('reel-player').hidden=$('frame-board').hidden=false
    film.hidden=$('reel-scrub').hidden=$('reel-auto').hidden=!source
    photo.hidden=!!source
    status()
  }
  function inspect(f){
    if(source){film.pause();film.currentTime=f.time}
    else{photo.src=f.url;photo.alt=f.name}
  }
  function draw(){
    list.replaceChildren(...frames.map((f,i)=>{
      const row=node('li'),seek=node('button','frame-seek'),img=node('img')
      img.src=f.url;img.alt=''
      seek.append(img,node('time','',source?time(f.time):String(i+1).padStart(2,'0')))
      seek.setAttribute('aria-label',source?'Seek to '+time(f.time):'View picture '+(i+1))
      seek.onclick=()=>inspect(f)
      const name=node('input')
      name.maxLength=72;name.value=f.name??('Design '+(i+1));name.placeholder='Name this design'
      name.setAttribute('aria-label','Name for frame '+(i+1))
      name.oninput=()=>{f.name=name.value}
      const remove=node('button','','×')
      remove.setAttribute('aria-label','Remove frame '+(i+1));remove.dataset.remove=''
      remove.onclick=()=>{
        if(!source&&frames.length===1){clear();return}
        frames.splice(i,1)
        if(!source&&photo.src===f.url)inspect(frames[Math.min(i,frames.length-1)])
        draw();note.textContent=''
        ;(list.children[Math.min(i,frames.length-1)]?.lastChild||$('pin-frame')).focus()
      }
      row.append(seek,name,remove)
      return row
    }))
    status()
  }
  function add(target,f){
    if(target.some(pic=>Math.abs(pic.time-f.time)<.01))return false
    if(target.length>=150||f.url.length>4200000||target.reduce((n,pic)=>n+pic.url.length,f.url.length)>120*1024*1024)
      throw Error('The selection is too large. Keep fewer frames or use a shorter recording.')
    target.push(f)
    return true
  }
  for(const event of ['loadeddata','canplay','seeking','seeked','timeupdate'])film.addEventListener(event,status)
  film.addEventListener('error',()=>{
    if(!source||!film.hasAttribute('src'))return
    clear();note.textContent='This recording could not be opened. Try a playable MP4 or choose screenshots.'
  })
  function playFile(file,label){
    source=file;preview=URL.createObjectURL(file)
    film.src=preview
    showBoard(label)
    film.play().then(()=>{if(!demo&&source===file)film.pause()}).catch(()=>{})
  }
  listen('reel-choose',()=>picker.click())
  picker.onchange=async()=>{
    const files=Array.from(picker.files)
    if(!files.length)return
    clear()
    const ticket=version
    const movies=files.filter(f=>f.type.startsWith('video/')||/\.(mp4|m4v|mov|webm)$/i.test(f.name))
    if(movies.length){
      if(files.length!==1){note.textContent='Choose a single video or a group of images.';return}
      playFile(files[0],'Your recording')
      return
    }
    if(files.length>150){note.textContent='Choose up to 150 images.';return}
    const batch=[]
    $('reel-demo').disabled=$('reel-choose').disabled=true
    try{
      for(const [i,file] of files.entries()){
        note.textContent='Reading image '+(i+1)+' of '+files.length
        const pic=await project.readImage(file)
        if(ticket!==version)return
        add(batch,{...pic,time:i,name:'Design '+(i+1),cue:''})
      }
      frames=batch
      note.textContent='Select a thumbnail to inspect it. Edit each name before making a project.'
      showBoard('Your screenshots')
      inspect(frames[0]);draw()
    }catch{
      if(ticket!==version)return
      clear();note.textContent='Try a smaller selection of JPG, PNG or WebP files under 32 MB each.'
    }
  }
  listen('print-play',()=>{
    if(demo===printStudio.current){
      film.currentTime=0
      film.play().catch(()=>{})
      film.scrollIntoView({block:'center'})
    }else if(!$('reel-player').hidden&&(!demo||frames.length)){
      const view=$('print-film-dialog'),player=$('print-film')
      player.src=guide.asset(printStudio.current.base+'.mp4')
      view.onclose=()=>{player.pause();player.removeAttribute('src');player.load()}
      view.showModal();player.play().catch(()=>{})
    }else if(demo){
      clear();$('reel-demo').click()
    }else $('reel-demo').click()
  })
  listen('reel-demo',async()=>{
    const ticket=++version,set=printStudio.current
    $('reel-demo').disabled=true;note.textContent='Opening the library demo…'
    try{
      const response=await fetch(guide.asset(set.base+'.mp4'))
      if(!response.ok)throw Error()
      const blob=await response.blob()
      if(version!==ticket)return
      if(set!==printStudio.current||$('reel-tools').hidden||$('reel-study').hidden){clear();return}
      demo=set
      note.textContent='Choose Find stills to collect the '+set.items.length+' finished posters.'
      playFile(blob,set.name+' / '+set.items.length+' builds')
      film.scrollIntoView({block:'center'})
    }catch{
      if(version===ticket){clear();note.textContent='The demo could not load. You can still use your own file.'}
    }
  })
  for(const [button,delta] of [['reel-earlier',-.1],['reel-later',.1]]){
    listen(button,()=>{film.pause();film.currentTime=Math.max(0,Math.min(film.duration,film.currentTime+delta))})
  }
  listen('pin-frame',()=>{
    film.pause()
    try{
      const pick=videoStill(film,film.currentTime)
      if(!add(frames,pick)){
        note.textContent='This frame is already in your selection.';return
      }
      frames.sort((a,b)=>a.time-b.time)
      draw();note.textContent=pick.blank?blankHint:'Kept '+time(pick.time)+'. Tap its thumbnail to return to it.'
    }catch(e){note.textContent=e.message}
  })
  listen('reel-find',async()=>{
    if(scan){scan.abort();return}
    film.pause()
    const controller=scan=new AbortController(),batch=frames.slice()
    meter.value=0;meter.hidden=false;status()
    note.textContent='Looking for pauses…'
    try{
      if(demo){
        await captureFrames.withVideo(source,meter,controller.signal,async(v,seek)=>{
          for(const [i,d] of demo.items.entries()){
            const at=(i+2/3)*printMotion.seconds
            await seek(at)
            add(batch,{...videoStill(v,at),name:d.name})
            meter.value=(i+1)/demo.items.length
          }
        })
      }else await readCarousel(source,meter,controller.signal,f=>add(batch,{...f,name:undefined}))
      if(scan!==controller||controller.signal.aborted)return
      const count=batch.length-frames.length
      frames=batch.sort((a,b)=>a.time-b.time)
      draw()
      note.textContent=frames.some(f=>f.blank)?blankHint:
        count?'Added '+count+(count===1?' still.':' stills.'):'All detected stills are already selected.'
    }catch(e){
      if(scan===controller)note.textContent=controller.signal.aborted?'Search cancelled.':e.message+' You can keep frames manually.'
    }finally{
      if(scan===controller){scan=null;meter.hidden=true;status()}
    }
  })
  function selected(){
    return frames.map((f,i)=>({...f,name:f.name?.trim()||'Design '+(i+1)}))
  }
  function draft(){
    return {version:1,name:'Reel study',theme:'linen',format:frames[0].portrait?'vertical':'wide',
      beats:selected().map((f,i)=>({title:f.name,role:'Design '+(i+1),art:'camera',
        photo:f.url,layout:'poster',seconds:4,cue:f.cue,stamp:source?time(f.time):''}))}
  }
  listen('reel-map',()=>{film.pause();webView.mapFrames(selected())})
  listen('reel-sheet',async()=>{
    film.pause()
    if(!frames.length||printing)return
    printing=true;status()
    try{await referenceSheet({name:'Reel study',stills:true},draft())}
    catch{note.textContent='Could not make the sheet. Try a smaller selection.'}
    finally{printing=false;status()}
  })
  listen('reel-project',()=>{
    film.pause()
    if(!frames.length)return
    project.start(draft(),true)
  })
  window.addEventListener('pagehide',pause)
  return {id,open,pause}
})()
