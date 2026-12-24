const files=(()=>{
  const $=id=>document.getElementById(id)
  const label=d=>(d.name||'My project').replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').trim().slice(0,60)||'My project'
  const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const fraction=n=>Number(n.toFixed(1))
  // Geist belongs to this library and is one of the 30 signs, so a prompt never hands it on as the choice.
  const ownFont=type=>/\b(geist|inter|space grotesk)\b/i.test(type)?'. Geist is only what this library is set in, so pick a headline font that suits my subject':''
  function adapt(d,ref,brief,seconds){
    const duration=stage.duration(d.beats),target=seconds||duration
    const [,paper,ink,accent,font]=guide.themes[d.theme]
    const slides=ref.format==='slides'
    const link='https://yoloizaac.github.io/no-more-slop/make/?'+
      (guide.refs.has(ref.id)?'ref=':'visual=')+encodeURIComponent(ref.id)
    const lines=[
      'Develop a '+(slides?'PowerPoint presentation':(guide.formats[ref.format]?.toLowerCase()||'visual sequence'))+
        ' for this brief. Allow '+fraction(target)+' seconds for '+d.beats.length+(slides?' slides.':' shots.'),
      '',brief,'','Reference: '+ref.name,link,
      'Borrow the composition, pacing and transition logic. Keep the subject, examples and factual claims specific to the brief. Mark missing evidence for capture.',
      ref.method,
      'Starting palette: paper '+paper+', type '+ink+', accent '+accent+'. Start with '+font+'.',
      slides?'For each slide give the editable headline, the main exhibit and a short speaking cue.':
        'For each shot give the framing, subject action, transition, on-screen words, proposed voiceover and sound cue.',
      'Stay within the time windows below. Interpret each direction as a reference technique and substitute the corresponding object or action from the brief.',
      ''
    ]
    let cursor=0
    d.beats.forEach((b,i)=>{
      const a=fraction(cursor/duration*target)
      cursor+=b.seconds
      const next=fraction(cursor/duration*target)
      lines.push((i+1)+'. '+a+' to '+next+' s, '+b.role+', '+guide.kinds[b.layout].toLowerCase()+'. '+b.cue)
    })
    if(ref.format==='hackathon')lines.push('Keep a real input and its visible result in the demo. Flag simulated data, dependencies and any fallback recording.')
    if(ref.film)lines.push('Show the same instant in the storyboard and finished shot. Deliver a portrait comparison and a clean widescreen version.')
    return [...lines,...termChecks(true),...signChecks(true)].join('\n')
  }
  function prompt(d,ref=guide.refs.get(d.ref)){
    const [,paper,ink,accent,font]=guide.themes[d.theme]
    const site=siteKit.sites.find(s=>d.theme==='web-'+s.id)
    const length=stage.duration(d.beats)
    const isDeck=ref?.format==='slides'||d.beats.every(b=>b.layout==='plate')
    const type=isDeck?'PowerPoint presentation':ref?.site?'website walkthrough':(guide.formats[ref?.format]?.toLowerCase()||'sequence')
    const lines=[
      'Create a '+(d.format==='vertical'?'9:16':'16:9')+' '+type+' for “'+(d.name||'my project')+'”.',
      ref?.why||'Use the following shot plan.',
      ref?.method||'Keep each frame legible at the intended viewing size.',
      site?'Use '+site.type+' with '+site.palette.join(', ')+'. Preserve the supplied screenshots.':
        'Use '+font+' for type. Use '+paper+' for the background, '+ink+' for type and '+accent+' as the accent.',
      'Keep the sequence to '+d.beats.length+(isDeck?' slides.':' shots in '+fraction(length)+' seconds.'),
      isDeck?'Keep headings and notes editable. Use the spoken lines as presenter notes.':
        'Use the quoted words as voiceover. Keep the production directions off screen.',
      'Replace the example with the supplied project facts. If proof or a screenshot is missing, mark it for capture. Do not invent results.'
    ]
    if(ref?.id&&guide.refs.has(ref.id))lines.push('Visual reference at https://yoloizaac.github.io/no-more-slop/make/?ref='+ref.id)
    let cursor=0
    d.beats.forEach((b,i)=>{
      lines.push('',(i+1)+'. '+b.role+' ('+fraction(cursor)+' to '+fraction(cursor+b.seconds)+' s)')
      const source=guide.visual(b.art)
      const study=source?.audition!=null&&b.brief?directions.describe(source.audition,b.brief):null
      const art=b.photo?'supplied image':study?.title||source?.name||'project visual'
      if(study&&!b.photo){
        const data=b.brief
        lines.push(data.name+' · '+(data.sample?'Illustrative brief. ':'')+data.problem+' '+data.result,
          'Use '+data.colour+' as an accent. Close on “'+data.action+'”.')
      }
      if(b.director)lines.push('Frame the selected point at '+Math.round(100*b.director.x)+'% from the left and '+Math.round(100*b.director.y)+'% from the top.')
      if(b.layout==='compare')lines.push('Pair '+art+' with '+(b.sketch?'the supplied sketch':guide.visual(b.second)?.name||'a matching storyboard')+'. Match framing and motion.')
      else if(b.layout!=='type')lines.push('Visual direction: '+art+'. '+guide.kinds[b.layout]+'.')
      if(stage.isSitePair(b)){
        lines.push('Label the two examples “'+b.title+'” and “'+b.body+'”. Keep both screenshots intact.')
      }else if(!['compare','poster'].includes(b.layout)){
        if(b.title)lines.push('Headline: “'+b.title+'”')
        if(b.body)lines.push('Supporting line: “'+b.body+'”')
      }
      if(b.cue)lines.push(b.cue)
      if(b.voice)lines.push((isDeck?'Presenter':'Voiceover')+': “'+b.voice+'”')
      cursor+=b.seconds
    })
    return [...lines,...termChecks(true),...signChecks(true)].join('\n')
  }
  // A finished message for any AI assistant. It carries the direction even if the links cannot be opened.
  function shortlist(brief,refs){
    const many=refs.length>1
    const lines=['My brief','“'+brief+'”','',
      (many?'These '+refs.length+' references from the No More Slop library fit it, closest first. ':'This reference from the No More Slop library fits it. ')+
        'Open the '+(many?'links':'link')+' if you can. The notes below are enough if you cannot.']
    refs.forEach((d,i)=>{
      const [,paper,ink,accent,font]=guide.themes[d.theme]||guide.themes.linen
      lines.push('',(many?(i+1)+'. ':'')+d.name+' ('+guide.formats[d.format]+')',
        'https://yoloizaac.github.io/no-more-slop/make/?ref='+encodeURIComponent(d.id),
        'Idea: '+d.why,'Method: '+d.method,
        'Colours: background '+paper+', text '+ink+', accent '+accent,'Type: '+(d.site?.type||font)+ownFont(d.site?.type||font))
      if(d.site){
        lines.push('Screens')
        d.site.views.forEach(([title,cue],n)=>lines.push('  '+(n+1)+'. '+title+'. '+cue))
      }else{
        lines.push((d.format==='slides'?'Slides, ':'Shots, ')+fraction(stage.duration(d.beats))+' seconds in total')
        d.beats.forEach((b,n)=>lines.push('  '+(n+1)+'. '+fraction(b.seconds)+' s, '+b.role+', '+guide.kinds[b.layout].toLowerCase()+'. '+b.cue))
      }
    })
    lines.push('','What to do',
      many?'Pick the one direction that suits the brief best and say why in one sentence. Do not blend them.':'Use this as the design direction and say in one sentence how it suits the brief.',
      'Adapt its layout, pacing, type and motion to my subject. The colours are a starting point, so change them if my brand needs it.',
      'Use my own content. If a fact, figure or picture is missing, ask me for it. Do not invent one.',
      'Do not copy the sample names, headlines or numbers from the '+(many?'references.':'reference.'),
      'Give each screen one clear focal point, keep the text easy to read and check it at phone and desktop sizes before you finish.')
    const still=refs.every(d=>!d.site)
    return [...lines,...termChecks(still),...signChecks(still)].join('\n')
  }
  function subtitles(d){
    const stamp=t=>{
      const n=Math.round(t*1000),pad=k=>String(k).padStart(2,'0')
      return pad(Math.floor(n/3600000))+':'+pad(Math.floor(n/60000)%60)+':'+pad(Math.floor(n/1000)%60)+','+String(n%1000).padStart(3,'0')
    }
    let out=[],index=0,start=0
    for(const b of d.beats){
      if(b.voice.trim()){
        const words=b.voice.trim().split(/\s+/),lines=['']
        for(const word of words){
          const s=(lines.at(-1)+' '+word).trim()
          if(s.length>42&&lines.at(-1))lines.push(word)
          else lines[lines.length-1]=s
        }
        const parts=Math.ceil(lines.length/2)
        for(let j=0;j<parts;j++){
          const clip=lines.slice(j*2,j*2+2).join('\n')
          out.push(++index+'\n'+stamp(start+b.seconds*j/parts)+' --> '+stamp(start+b.seconds*(j+1)/parts)+'\n'+clip)
        }
      }
      start+=b.seconds
    }
    return new Blob([out.join('\n\n')+'\n'],{type:'application/x-subrip;charset=utf-8'})
  }
  async function storyboard(d,signal,progress){
    const renderer=stage.renderer()
    const c=document.createElement('canvas')
    c.width=d.format==='vertical'?540:960;c.height=d.format==='vertical'?960:540
    const pages=[]
    let time=0
    for(const [i,b] of d.beats.entries()){
      if(signal.aborted)throw signal.reason
      renderer.paint(c,b,b.pose??.82,d)
      pages.push('<article><img alt="Shot '+(i+1)+'" src="'+c.toDataURL('image/jpeg',.88)+'"><div><small>'+
        String(i+1).padStart(2,'0')+' / '+fraction(time)+'–'+fraction(time+b.seconds)+' s</small><h2>'+esc(b.title||b.role)+'</h2>'+
        (b.body?'<p>'+esc(b.body)+'</p>':'')+(b.voice?'<blockquote>“'+esc(b.voice)+'”</blockquote>':'')+
        (b.cue?'<p class="note">'+esc(b.cue)+'</p>':'')+'</div></article>')
      time+=b.seconds
      progress(i+1,d.beats.length)
      await new Promise(r=>setTimeout(r,0))
    }
    const title=esc(d.name||'Storyboard')
    const css='*{box-sizing:border-box}html{font:17px/1.5 Arial,sans-serif;background:#f8f7f2;color:#1c2019}body{max-width:1120px;width:91%;margin:5vw auto}h1,h2,p{margin:0}h1{font:italic clamp(46px,7vw,100px)/1 Georgia;letter-spacing:-.06em}h2{font-size:32px;line-height:1.1;letter-spacing:-.04em}header{margin:22px 0 36px}article{display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:4vw;border-top:1px solid #aaa;padding:32px 0;break-inside:avoid}img{width:100%;max-height:480px;object-fit:contain;display:block}small{font:14px monospace;color:#aa361b;display:block;margin-bottom:18px}blockquote{font:italic 23px/1.3 Georgia;margin:20px 0}p{margin-top:16px}.note{color:#52554d}div{overflow-wrap:anywhere}@media(max-width:680px){article{display:block}img{margin-bottom:22px}}@media print{body{margin:auto}h1{font-size:42px}h2{font-size:21px}p,blockquote{font-size:14px}img{max-height:265px}article{padding:15px 0}}'
    return new Blob(['<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+css+'</style></head><body><header><h1>'+title+'</h1><p>'+pages.length+' shots · '+fraction(time)+' seconds</p></header>'+pages.join('')+'</body></html>'],{type:'text/html;charset=utf-8'})
  }
  const projectFile=d=>new Blob([JSON.stringify(d,null,2)],{type:'application/json'})
  function backup(d){
    const a=document.createElement('a')
    const href=URL.createObjectURL(projectFile(d))
    a.href=href;a.download=label(d)+'.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(href),60000)
  }
  let active,url,config,draft,shot
  const mime=window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream&&
    ['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8'].find(m=>MediaRecorder.isTypeSupported(m))
  function liveRecord(d,signal,progress){
    const painter=stage.renderer(),canvas=document.createElement('canvas')
    const portrait=d.format==='vertical'
    canvas.width=portrait?720:1280;canvas.height=portrait?1280:720
    const duration=stage.duration(d.beats)
    return new Promise((resolve,reject)=>{
      let stream,recorder,frame,first
      const chunks=[]
      const end=()=>{
        cancelAnimationFrame(frame)
        if(recorder?.state==='recording')recorder.stop()
        stream?.getTracks().forEach(t=>t.stop())
      }
      const fail=e=>{end();reject(e)}
      const tick=now=>{
        if(signal.aborted){fail(signal.reason);return}
        try{
          first??=now
          const time=Math.min(duration,(now-first)/1000)
          const {index,t}=stage.at(d.beats,time)
          painter.paint(canvas,d.beats[index],t,d)
          progress(Math.round(time*30),Math.round(duration*30))
          if(time<duration)frame=requestAnimationFrame(tick)
          else setTimeout(end,60)
        }catch(e){fail(e)}
      }
      try{
        painter.paint(canvas,d.beats[0],0,d)
        stream=canvas.captureStream(30)
        recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000})
        recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
        recorder.onerror=()=>fail(Error('Recording failed. Try a shorter sequence.'))
        recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType||mime}))
        signal.addEventListener('abort',()=>fail(signal.reason),{once:true})
        recorder.start();frame=requestAnimationFrame(tick)
      }catch(e){fail(e)}
    })
  }

  function clear(){
    $('result').textContent=''
    if(url)URL.revokeObjectURL(url)
    url=null
    $('download').hidden=true
    $('download').removeAttribute('href')
  }
  function save(blob,ext){
    if(!blob?.size)throw Error('The export is empty. Please try again.')
    url=URL.createObjectURL(blob)
    $('download').href=url;$('download').download=label(draft)+'.'+ext
    $('download').hidden=false;$('download').click()
    $('result').textContent='Ready · '+$('download').download
  }
  function videoHint(){
    $('video').disabled=!config&&!mime
    const ratio=draft.format==='vertical'?'9:16 portrait':'16:9 landscape'
    const n=draft.beats.length
    $('pptx').querySelector('span').textContent=ratio+' · '+n+(n===1?' slide':' slides')+' with speaker notes'
    $('png').querySelector('span').textContent=ratio+' · PNG · '+frames[draft.format].join(' × ')
    $('video-spec').textContent=config?ratio+' · MP4 · 1080p · 30 fps · silent':mime?
      ratio+' · '+(mime.includes('mp4')?'MP4':'WebM')+' · real time · silent':'Unavailable in this browser'
  }
  function progress(n,total){
    $('meter').value=n/total
    $('result').textContent='Rendering '+n+' of '+total+'. Keep this tab open.'
  }
  async function exportFile(type){
    if(active)return
    clear()
    active=new AbortController()
    const {signal}=active
    $('progress').hidden=false;$('downloads').hidden=true;$('meter').value=0
    try{
      if(type==='save')return save(projectFile(draft),'json')
      if(type==='script')return save(subtitles(draft),'srt')
      await stage.prepare(draft.beats)
      if(signal.aborted)throw signal.reason
      if(type==='png'){
        const canvas=document.createElement('canvas')
        const [w,h]=frames[draft.format]
        canvas.width=w;canvas.height=h
        const b=draft.beats[shot]
        stage.renderer().paint(canvas,b,b.pose??.82,draft)
        const blob=await new Promise(resolve=>canvas.toBlob(resolve))
        if(signal.aborted)throw signal.reason
        save(blob,'png')
      }else if(type==='pptx'||type==='plan'){
        const file=await (type==='pptx'?deckFile.build:storyboard)(draft,signal,progress)
        if(signal.aborted)throw signal.reason
        save(file,type==='pptx'?'pptx':'html')
      }else if(type==='video'){
        const painter=stage.renderer(),duration=stage.duration(draft.beats)
        let file
        if(config){
          file=await studioMP4.encode(config,{duration},signal,progress,(c,_,u,moving,f)=>{
            const {index,t}=stage.at(draft.beats,f/30)
            painter.paint(c,draft.beats[index],t,draft)
          })
        }else file=await liveRecord(draft,signal,progress)
        if(signal.aborted)throw signal.reason
        save(file,file.type.includes('mp4')?'mp4':'webm')
      }
    }catch(err){
      if(signal.aborted)$('result').textContent='Export cancelled.'
      else if(type==='video'&&config&&mime){
        config=null;videoHint()
        $('result').textContent='The encoder could not finish. Choose Video again to record in real time.'
      }else $('result').textContent='Could not export. '+err.message
    }finally{
      active=null;$('progress').hidden=true;$('downloads').hidden=false
    }
  }
  async function open(d,index=0){
    draft=d;shot=index;clear()
    config=await studioMP4.supported(draft.format)
    videoHint()
    $('script').disabled=!d.beats.some(b=>b.voice.trim())
    $('script').querySelector('span').textContent=$('script').disabled?'Add a voiceover line in the editor first.':'Timed SRT file from your voiceover'
    $('files').showModal()
  }
  for(const id of ['video','pptx','png','plan','save','script'])$(id).onclick=()=>exportFile(id)
  $('outline').onclick=()=>{$('files').close();desk.copy(prompt(draft),'Production prompt copied')}
  $('cancel').onclick=()=>active?.abort()
  $('files').onclose=()=>active?.abort()
  $('files').oncancel=e=>{if(active){e.preventDefault();active.abort()}}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.abort()})
  return {open,prompt,adapt,shortlist,backup,ownFont}
})()
