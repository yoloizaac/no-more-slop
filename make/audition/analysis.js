// Measurements are local, deterministic estimates. Keep pixels and filenames out
// of the report. Colour bins are weighted by area and nearby swatches merged.
const designDNA=(()=>{
  function analyse(canvas){
    const c=canvas.getContext('2d',{willReadFrequently:true}),w=canvas.width,h=canvas.height
    const rgba=c.getImageData(0,0,w,h).data
    const luma=new Uint8Array(w*h),colours=new Map(),edges=new Float32Array(h)
    let light=0,sumX=0,sumY=0,total=0,empty=0
    for(let i=0;i<luma.length;i++){
      const [r,g,b]=[rgba[i*4],rgba[i*4+1],rgba[i*4+2]]
      const key=(r>>5)*64+(g>>5)*8+(b>>5)
      if(!colours.has(key))colours.set(key,[0,0,0,0])
      const v=colours.get(key)
      v[0]+=r;v[1]+=g;v[2]+=b;v[3]++
      luma[i]=.213*r+.715*g+.072*b
      light+=luma[i]
    }
    const ranked=[...colours.values()].sort((a,b)=>b[3]-a[3])
    const palette=[]
    for(const bin of ranked){
      const rgb=bin.slice(0,3).map(v=>Math.round(v/bin[3]))
      if(palette.some(p=>Math.hypot(...p.map((v,k)=>v-rgb[k]))<54))continue
      palette.push(rgb)
      if(palette.length===5)break
    }
    const hex=palette.map(rgb=>'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join(''))
    for(let y=1;y<h;y++){
      for(let x=1;x<w;x++){
        const i=y*w+x
        const edge=Math.abs(luma[i]-luma[i-1])+Math.abs(luma[i]-luma[i-w])
        if(edge<22)empty++
        else{
          sumX+=x*edge;sumY+=y*edge;total+=edge
          if(Math.abs(luma[i]-luma[i-1])>32)edges[y]++
        }
      }
    }
    const runs=[]
    let run=0
    for(const n of edges){
      if(n>Math.max(4,w*.044))run++
      else{if(run>=2&&run<h*.26)runs.push(run);run=0}
    }
    runs.sort((a,b)=>a-b)
    const ratio=runs.length>=3?runs.at(-1)/runs[Math.floor((runs.length-1)/2)]:null
    const axis=(p,options)=>options[p<.4?0:p>.6?2:1]
    const x=axis(sumX/(total*w),['left','centre','right'])
    const y=axis(sumY/(total*h),['upper','middle','lower'])
    const focus=total?(y+' '+x):'No strong edges'
    const quiet=Math.round(100*empty/((w-1)*(h-1)))
    const brightness=light/(w*h)
    const stats=[
      ['Composition',focus+' · centre of visible edges'],
      ['Space',quiet+'% low-detail pixels'],
      ['Tone',(brightness<93?'Dark':brightness>168?'Light':'Mid-tone')+' · '+hex.length+' main colour'+(hex.length===1?'':'s')],
      ['Type scale',ratio?'Largest text-like band is '+ratio.toFixed(1)+'× the median.':'Too few distinct text-like rows to estimate scale.']
    ]
    return {hex,stats,luma}
  }
  function read(image){
    const sample=document.createElement('canvas')
    const w=image.videoWidth||image.naturalWidth||image.width,h=image.videoHeight||image.naturalHeight||image.height
    const k=270/Math.max(w,h)
    sample.width=Math.max(16,Math.round(w*k));sample.height=Math.max(16,Math.round(h*k))
    sample.getContext('2d').drawImage(image,0,0,sample.width,sample.height)
    return analyse(sample)
  }
  function motion(frames){
    const scores=[]
    for(let n=1;n<frames.length;n++){
      let sum=0
      const before=frames[n-1],after=frames[n]
      for(let i=0;i<before.length;i++)sum+=Math.abs(before[i]-after[i])
      scores.push(sum/(before.length*255))
    }
    const avg=scores.reduce((s,n)=>s+n,0)/scores.length
    return (avg<.025?'Mostly still':avg<.12?'Measured movement':'Large changes')+' · '+scores.filter(n=>n>.19).length+' large jumps across '+frames.length+' samples.'
  }
  return {read,motion}
})()
