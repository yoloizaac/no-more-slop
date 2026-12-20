// Constant-rate, silent AVC. One track, one contiguous media chunk, no
// reordered pictures. The sample table goes first so a reader can seek.
const studioMP4 = (() => {
  const fps=30
  const bytes=(...parts)=>{
    const out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0))
    let at=0
    for(const part of parts){out.set(part,at);at+=part.length}
    return out
  }
  const zero=n=>new Uint8Array(n)
  const ascii=s=>new TextEncoder().encode(s)
  const short=(...ns)=>Uint8Array.from(ns.flatMap(n=>[n>>>8,n]))
  const ints=(...ns)=>Uint8Array.from(ns.flatMap(n=>[n>>>24,n>>>16,n>>>8,n]))
  const box=(type,...parts)=>bytes(ints(8+parts.reduce((n,p)=>n+p.length,0)),ascii(type),...parts)
  const full=(type,flags,...parts)=>box(type,ints(flags),...parts)
  const identity=ints(65536,0,0,0,65536,0,0,0,1<<30)
  function movie(w,h,samples,keys,config){
    const count=samples.length, sizes=samples.map(s=>s.length)
    const ftyp=box('ftyp',ascii('isom'),ints(512),ascii('isomiso2avc1mp41'))
    const mvhd=full('mvhd',0,ints(0,0,fps,count,65536),short(256),zero(10),identity,zero(24),ints(2))
    const tkhd=full('tkhd',7,ints(0,0,1,0,count),zero(16),identity,ints(w<<16,h<<16))
    const mdhd=full('mdhd',0,ints(0,0,fps,count),short(0x55c4,0))
    const hdlr=full('hdlr',0,ints(0),ascii('vide'),zero(12),ascii('Studio\0'))
    const vmhd=full('vmhd',1,zero(8))
    const dinf=box('dinf',full('dref',0,ints(1),full('url ',1)))
    const avc1=box('avc1',zero(6),short(1),zero(16),short(w,h),ints(72<<16,72<<16,0),
      short(1),zero(32),short(24,65535),box('avcC',config))
    function header(offset){
      const table=box('stbl',
        full('stsd',0,ints(1),avc1),
        full('stts',0,ints(1,count,1)),
        full('stss',0,ints(keys.length,...keys)),
        full('stsc',0,ints(1,1,count,1)),
        full('stsz',0,ints(0,count,...sizes)),
        full('stco',0,ints(1,offset)))
      const mdia=box('mdia',mdhd,hdlr,box('minf',vmhd,dinf,table))
      return box('moov',mvhd,box('trak',tkhd,mdia))
    }
    const moov=header(ftyp.length+header(0).length+8)
    const mdat=bytes(ints(8+sizes.reduce((a,b)=>a+b,0)),ascii('mdat'))
    return new Blob([ftyp,moov,mdat,...samples],{type:'video/mp4'})
  }
  async function supported(format){
    if(!window.VideoEncoder || !window.VideoFrame)return null
    const [width,height]=frames[format]
    // Baseline excludes B-frames, which would need a composition offset table.
    const config={codec:'avc1.420028',width,height,framerate:fps,bitrate:10000000,
      avc:{format:'avc'},latencyMode:'quality'}
    try{return (await VideoEncoder.isConfigSupported(config)).supported?config:null}
    catch{return null}
  }
  async function encode(config,state,signal,progress,paint=makePainter()){
    const {width,height}=config, count=Math.round(state.duration*fps)
    const canvas=document.createElement('canvas')
    canvas.width=width;canvas.height=height
    const samples=[],keys=[]
    let description, failure
    const stamp=n=>Math.round(n*1e6/fps)
    const encoder=new VideoEncoder({
      output(chunk,metadata){
        if(failure)return
        if(chunk.timestamp!==stamp(samples.length)){
          failure=Error('Unexpected frame order')
          return
        }
        const record=metadata.decoderConfig?.description
        if(record){
          const next=new Uint8Array(record)
          if(description && (description.length!==next.length || next.some((x,i)=>x!==description[i]))){
            failure=Error('AVC configuration changed')
            return
          }
          description=next
        }
        const sample=zero(chunk.byteLength)
        chunk.copyTo(sample)
        samples.push(sample)
        if(chunk.type==='key')keys.push(samples.length)
      },
      error(e){failure=e}
    })
    const close=()=>{if(encoder.state!=='closed')encoder.close()}
    signal.addEventListener('abort',close,{once:true})
    try{
      encoder.configure(config)
      for(let i=0;i<count;i++){
        if(signal.aborted || failure)throw failure||signal.reason
        paint(canvas,state,i/(count-1),false,i)
        const frame=new VideoFrame(canvas,{timestamp:stamp(i),duration:stamp(i+1)-stamp(i)})
        try{encoder.encode(frame,{keyFrame:i%fps===0})}finally{frame.close()}
        progress(i+1,count)
        // Yield to the cancel button and keep the encoder queue bounded.
        do{await new Promise(resolve=>setTimeout(resolve,0))}
        while(!failure && !signal.aborted && encoder.encodeQueueSize>4)
      }
      await encoder.flush()
      if(failure)throw failure
      if(samples.length!==count || !description?.length || keys[0]!==1)throw Error('Incomplete AVC clip')
      return movie(width,height,samples,keys,description)
    }finally{
      signal.removeEventListener('abort',close)
      close()
    }
  }
  return {supported,encode}
})()
