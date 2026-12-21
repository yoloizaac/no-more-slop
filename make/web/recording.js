// Keep the same size limit and timestamp for manual picks and detected holds.
function videoStill(v,time,canvas=document.createElement('canvas')){
  const scale=Math.min(1,1600/Math.max(v.videoWidth,v.videoHeight))
  canvas.width=Math.max(1,Math.round(v.videoWidth*scale))
  canvas.height=Math.max(1,Math.round(v.videoHeight*scale))
  const ctx=canvas.getContext('2d',{alpha:false})
  ctx.drawImage(v,0,0,canvas.width,canvas.height)
  // Some browsers seek successfully in an unsupported HEVC clip, but the
  // decoded surface is entirely black. Flag it without rejecting a dark scene.
  const sample=document.createElement('canvas')
  sample.width=sample.height=16
  const test=sample.getContext('2d')
  test.drawImage(canvas,0,0,16,16)
  const blank=test.getImageData(0,0,16,16).data.every((v,i)=>i%4===3||v<3)
  return {time,blank,url:canvas.toDataURL('image/jpeg',.86),portrait:canvas.height>canvas.width,
    cue:'Frame at '+time.toFixed(2)+' seconds.'}
}

// Find holds in a swipe-through recording, then decode only the chosen frames at full size.
async function readCarousel(source,progress,signal,onFrame){
  function different(a,b){
    let changed=0,energy=0
    for(let k=0;k<a.length;k+=4){
      const distance=Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]))
      if(distance>30)changed++
      energy+=Math.min(distance,85)
    }
    return changed*4/a.length>.046||energy*4/a.length>6.5
  }
  await captureFrames.withVideo(source,progress,signal,async(v,seek)=>{
    const sample=document.createElement('canvas')
    sample.width=48;sample.height=64
    const probe=sample.getContext('2d',{willReadFrequently:true})
    const count=Math.min(480,Math.max(3,Math.ceil(v.duration*4)))
    const step=v.duration/count
    const stops=[]
    let hold
    function finish(end){
      if(!hold||end-hold.start<2)return
      const time=(hold.start+end)*step/2
      if(!stops.length||different(stops.at(-1).data,hold.data))stops.push({time,data:hold.data})
    }
    for(let i=0;i<count;i++){
      await seek((i+.5)*step)
      // Ignore the thin status bars at the edges when comparing frames.
      probe.drawImage(v,0,.06*v.videoHeight,v.videoWidth,v.videoHeight*.88,0,0,48,64)
      const data=probe.getImageData(0,0,48,64).data
      if(!hold||different(data,hold.data)){finish(i);hold={start:i,data}}
      progress.value=.72*(i+1)/count
    }
    finish(count)
    if(!stops.length)throw Error('No still screens found. Pause a little longer on each page or choose screenshots.')
    if(stops.length>150)throw Error('More than 150 screens found. Use a shorter recording.')
    const picture=document.createElement('canvas')
    for(const [i,{time}] of stops.entries()){
      await seek(time)
      onFrame({name:'Screen '+(i+1),...videoStill(v,time,picture)})
      progress.value=.72+.28*(i+1)/stops.length
    }
  })
}
