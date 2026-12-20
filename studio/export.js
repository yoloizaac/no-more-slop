// Export from an independent full-size surface. No editor chrome or audio
// is captured. Nothing leaves the device unless the user shares it.
;(() => {
  const $ = id => document.getElementById(id)
  const dialog=$('delivery'), status=$('export-status'), download=$('download')
  const codecs=['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8']
  const mime=window.MediaRecorder && HTMLCanvasElement.prototype.captureStream &&
    codecs.find(type=>MediaRecorder.isTypeSupported(type))
  let url, job, config
  const motionSize = () => frames[studio.state.format].map(n=>Math.round(n/3)*2)
  const filename = () => {
    const text=studio.state.layout==='art'?studio.state.art:studio.state.title
    const stub=text.replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'').slice(0,60)
    return (stub||'Studio')+'-'+studio.state.format
  }
  function clear(){
    if(url)URL.revokeObjectURL(url)
    url=null
    download.removeAttribute('href')
    download.hidden=true
    status.textContent=''
  }
  function saveFile(blob,suffix){
    if(!blob?.size)throw Error('The browser returned an empty file.')
    url=URL.createObjectURL(blob)
    download.href=url
    download.download=filename()+'.'+suffix
    download.hidden=false
    download.click()
    status.textContent='Ready · '+download.download
  }
  function progress(value){
    $('options').hidden=$('close').hidden=value
    $('recording').hidden=!value
    studio.lock(value)
  }
  function cancel(){
    if(!job)return
    job.cancelled=true
    job.stop()
  }
  function record(){
    $('working').textContent='Recording in real time. Keep this tab open.'
    const canvas=document.createElement('canvas')
    const [w,h]=motionSize()
    canvas.width=w;canvas.height=h
    const render=makePainter()
    const state={...studio.state}
    const chunks=[]
    let stream,recorder,raf=0,timer=0
    const active={
      cancelled:false,
      stop(){
        cancelAnimationFrame(raf)
        clearTimeout(timer)
        if(recorder && recorder.state!=='inactive')recorder.stop()
        else finish()
      }
    }
    job=active
    function finish(){
      if(job!==active)return
      job=null
      clearTimeout(timer);cancelAnimationFrame(raf)
      stream?.getTracks().forEach(track=>track.stop())
      progress(false)
      if(active.cancelled){status.textContent='Recording cancelled.';return}
      if(active.error || !chunks.length){status.textContent='The browser could not record this clip. You can still save the frame.';return}
      try{
        const type=chunks[0].type || recorder.mimeType || mime
        saveFile(new Blob(chunks,{type}),type.includes('mp4')?'mp4':'webm')
      }catch{status.textContent='The video could not be saved. Try a shorter duration.'}
    }
    clear()
    progress(true)
    $('meter').value=0
    try{
      render(canvas,state,0)
      stream=canvas.captureStream(30)
      recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000})
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
      recorder.onstop=finish
      recorder.onerror=()=>{active.error=true;active.stop()}
      const length=state.duration*1000
      let first=0
      function draw(now){
        if(job!==active || active.cancelled)return
        if(!first)first=now
        const t=Math.min(1,(now-first)/length)
        try{render(canvas,state,t)}catch{active.error=true;active.stop();return}
        $('meter').value=t
        if(t<1)raf=requestAnimationFrame(draw)
        else timer=setTimeout(()=>active.stop(),60)
      }
      recorder.start()
      raf=requestAnimationFrame(draw)
    }catch{active.error=true;active.stop()}
  }
  function videoOption(){
    $('clip').disabled=!config && !mime
    const format=config?'MP4 · 30 fps':mime?.includes('mp4')?'MP4 · real time':'WebM · real time'
    const size=config?frames[studio.state.format]:motionSize()
    $('clip').querySelector('small').textContent=config||mime ?
      format+' · '+size.join(' × ')+' · '+studio.state.duration+' s · silent' :
      'Video export is unavailable in this browser.'
  }
  async function renderMovie(){
    if(!config){record();return}
    const controller=new AbortController()
    const active={stop:()=>controller.abort()}
    job=active
    clear()
    progress(true)
    $('meter').value=0
    try{
      const file=await studioMP4.encode(config,{...studio.state},controller.signal,(done,total)=>{
        $('working').textContent='Rendering frame '+done+' of '+total
        $('meter').value=done/total
      })
      if(!active.cancelled)saveFile(file,'mp4')
    }catch{
      if(!active.cancelled){
        config=null
        videoOption()
        status.textContent=mime?'Frame export failed. Choose Save motion again to record in real time.':
          'This browser could not encode the video. You can still save a frame.'
      }
    }finally{
      if(active.cancelled)status.textContent='Video export cancelled.'
      job=null
      progress(false)
    }
  }
  $('export').onclick=async()=>{
    await studio.ready
    studio.stop()
    clear()
    const format=studio.state.format
    $('png').querySelector('small').textContent='PNG · '+frames[format].join(' × ')
    config=await studioMP4.supported(format)
    if(!dialog.open && format===studio.state.format){
      videoOption()
      dialog.showModal()
    }
  }
  $('close').onclick=()=>dialog.close()
  dialog.oncancel=e=>{if(job){e.preventDefault();cancel()}}
  $('cancel').onclick=cancel
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()})
  $('png').onclick=async()=>{
    clear()
    const canvas=document.createElement('canvas')
    const [w,h]=frames[studio.state.format]
    canvas.width=w;canvas.height=h
    $('png').disabled=true
    try{
      studio.paint(canvas,studio.state,studio.time)
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
      saveFile(blob,'png')
    }catch{status.textContent='Unable to export this frame. Please try again.'}
    finally{$('png').disabled=false}
  }
  $('clip').onclick=renderMovie
  $('tokens').onclick=async()=>{
    const s=studio.state,[weight,font,tracking]=faces[s.font]
    const tokens=['--paper: '+s.paper,'--ink: '+s.ink,'--accent: '+s.accent,
      '--display-font: '+font,'--display-weight: '+weight.split(' ').pop(),
      '--display-style: '+(weight.includes('italic')?'italic':'normal'),'--tracking: '+tracking+'em']
    dialog.close()
    await studio.copy(':root {\n  '+tokens.join(';\n  ')+';\n}')
  }
})()
