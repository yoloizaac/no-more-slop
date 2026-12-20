// A local video is only a sampling source. No object URL or audio is written into a project.
const captureFrames=(()=>{
  const $=id=>document.getElementById(id)
  const dialog=$('capture-dialog'),file=$('capture-file'),layout=$('capture-mode'),run=$('capture-start')
  const meter=$('capture-meter'),status=$('capture-message')
  let template,controller
  function wait(video,event,signal){
    return new Promise((resolve,reject)=>{
      function end(error){
        clearTimeout(timer)
        signal.removeEventListener('abort',cancel)
        video.removeEventListener('error',fail)
        video.removeEventListener(event,ready)
        if(error)reject(error);else resolve()
      }
      const ready=()=>end(),cancel=()=>end(signal.reason)
      const fail=()=>end(Error('This video could not be read. Try an MP4 that plays in your browser.'))
      const timer=setTimeout(fail,25000)
      video.addEventListener('error',fail)
      video.addEventListener(event,ready)
      signal.addEventListener('abort',cancel,{once:true})
      if(signal.aborted)cancel()
    })
  }
  function outline(frame){
    const c=document.createElement('canvas')
    const scale=Math.min(1,960/Math.max(frame.width,frame.height))
    const w=c.width=Math.round(frame.width*scale),h=c.height=Math.round(frame.height*scale)
    const ctx=c.getContext('2d',{willReadFrequently:true})
    ctx.filter='blur(1.35px)'
    ctx.drawImage(frame,0,0,w,h)
    const data=ctx.getImageData(0,0,w,h),pixels=data.data
    const grey=new Float32Array(w*h)
    for(let i=0;i<grey.length;i++){
      const j=4*i
      grey[i]=.22*pixels[j]+.71*pixels[j+1]+.07*pixels[j+2]
    }
    // Suppress texture before tracing horizontal and vertical edge strength.
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x,j=i*4
      let ink=0
      if(x>2&&y>2&&x<w-3&&y<h-3){
        const a=i-w,b=i+w
        const gx=grey[a+1]+2*grey[i+1]+grey[b+1]-grey[a-1]-2*grey[i-1]-grey[b-1]
        const gy=grey[b-1]+2*grey[b]+grey[b+1]-grey[a-1]-2*grey[a]-grey[a+1]
        const gradient=Math.sqrt(gx*gx+gy*gy)
        ink=Math.max(0,Math.min(1,(gradient-11)/72))
      }
      pixels[j]=250-216*ink;pixels[j+1]=249-216*ink;pixels[j+2]=245-207*ink;pixels[j+3]=255
    }
    ctx.putImageData(data,0,0)
    return c.toDataURL('image/jpeg',.86)
  }
  async function withVideo(source,anchor,signal,read){
    const url=URL.createObjectURL(source),v=document.createElement('video')
    v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='metadata'
    v.setAttribute('aria-label','Preview of the local recording')
    anchor.before(v)
    try{
      // Start from the button gesture. Mobile browsers can omit loadeddata
      // when saving bandwidth, even when the file can be decoded and sought.
      const ready=wait(v,'loadedmetadata',signal)
      v.src=url
      v.play().catch(()=>{})
      await ready
      v.pause()
      if(!Number.isFinite(v.duration)||v.duration<=0||!v.videoWidth)throw Error('Choose a video with a known duration.')
      async function seek(point){
        if(signal.aborted)throw signal.reason
        const pending=wait(v,'seeked',signal)
        v.currentTime=point
        await pending
        if(v.readyState<2)await wait(v,'canplay',signal)
        if(signal.aborted)throw signal.reason
      }
      return await read(v,seek)
    }finally{v.pause();v.removeAttribute('src');v.load();v.remove();URL.revokeObjectURL(url)}
  }
  function take(source,ref,mode,signal){
    return withVideo(source,meter,signal,async(v,seek)=>{
      const portrait=v.videoHeight>v.videoWidth,compare=mode==='compare'
      const c=document.createElement('canvas')
      const ratio=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight))
      c.width=Math.max(1,Math.round(v.videoWidth*ratio));c.height=Math.max(1,Math.round(v.videoHeight*ratio))
      const ctx=c.getContext('2d',{alpha:false})
      const title=source.name.replace(/\.[^.]+$/,'').slice(0,56)
      const draft={...ref,name:title,format:compare?(portrait?'wide':'vertical'):(portrait?'vertical':'wide'),beats:[]}
      const total=stage.duration(ref.beats)
      let cursor=0
      for(const [i,b] of ref.beats.entries()){
        if(signal.aborted)throw signal.reason
        const point=(cursor+.5*b.seconds)/total*v.duration
        await seek(point)
        ctx.drawImage(v,0,0,c.width,c.height)
        const photo=c.toDataURL('image/jpeg',.88)
        const sketch=compare?outline(c):''
        const note='Frame at '+point.toFixed(2)+' seconds in the recording.'
        draft.beats.push({...b,title:b.role||'Shot '+(i+1),body:'',voice:'',layout:mode,photo,sketch,
          cue:note,pose:.5})
        meter.value=(i+1)/ref.beats.length
        status.textContent='Reading frame '+(i+1)+' of '+ref.beats.length
        cursor+=b.seconds
      }
      await stage.prepare(draft.beats)
      return draft
    })
  }
  function open(data){
    template=data
    const n=template.beats.length
    $('capture-info').textContent='Sample '+n+(n===1?' still':' stills')+' across your recording, using the cut times from this reference.'
    status.textContent='';file.value='';run.disabled=true;meter.hidden=true
    file.disabled=layout.disabled=false
    layout.value=data.beats[0].layout==='compare'?'compare':'frame'
    dialog.showModal()
  }
  file.onchange=()=>{run.disabled=!file.files.length;status.textContent=''}
  dialog.onclose=()=>controller?.abort()
  run.onclick=async()=>{
    if(!file.files[0])return
    const task=new AbortController()
    controller=task
    run.disabled=file.disabled=layout.disabled=true
    meter.hidden=false;meter.value=0;status.textContent='Opening the recording…'
    try{
      const draft=await take(file.files[0],template,layout.value,task.signal)
      if(!task.signal.aborted&&dialog.open){
        dialog.close()
        project.start(draft,true)
      }
    }catch(e){
      if(!task.signal.aborted)status.textContent=e.message
    }finally{
      if(controller===task){
        controller=null
        run.disabled=file.disabled=layout.disabled=false
        meter.hidden=true
      }
    }
  }
  return {open,withVideo}
})()
