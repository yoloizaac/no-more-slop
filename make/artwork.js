// The browser preview, the video renderer and the PowerPoint writer use the same boxes.
const stage=(()=>{
  const cache=new Map(), type=document.createElement('canvas').getContext('2d')
  const imageURL=id=>id?.startsWith('data:image/jpeg;base64,')?id:guide.visual(id)?.image
  const load=id=>{
    const src=imageURL(id)
    if(!src || cache.has(src))return cache.get(src)?.ready
    const image=new Image()
    image.src=src
    const ready=image.decode().catch(()=>{cache.delete(src);throw Error('The image could not load. Try again or choose another visual.')})
    cache.set(src,{image,ready})
    return ready
  }
  const prepare=async beats=>{
    const list=new Set(beats.flatMap(b=>[b.art,b.second,b.photo,b.sketch]).filter(Boolean))
    if([...list].some(id=>guide.visual(id)?.audition!=null||guide.visual(id)?.field!=null))await directions.fonts()
    await Promise.all([document.fonts.ready,...Array.from(list,load)])
  }
  const imageOf=id=>cache.get(imageURL(id))?.image
  const pad=n=>String(n).padStart(2,'0')
  const time=n=>pad(Math.floor(n/60))+':'+pad(Math.floor(n%60))
  const duration=beats=>beats.reduce((acc,b)=>acc+Math.round(b.seconds*30),0)/30
  function at(beats,seconds){
    let frame=Math.round(seconds*30)
    for(const [index,b] of beats.entries()){
      const count=Math.round(b.seconds*30)
      if(frame<count||index===beats.length-1)return {index,t:clamp(frame/(count-1),0,1)}
      frame-=count
    }
  }
  function textBox(text,role,x,y,w,h,family,colour,limit,maxLines,bold=false){
    const words=text.trim().split(/\s+/)
    if(!text.trim())return null
    let size=limit,lines
    do{
      type.font=(bold?'bold ':'')+size+'px "'+family+'"'
      lines=['']
      for(const word of words){
        const line=(lines.at(-1)+' '+word).trim()
        if(type.measureText(line).width>w*.955 && lines.at(-1))lines.push(word)
        else lines[lines.length-1]=line
      }
      if(lines.length<=maxLines && lines.length*size*1.12<=h &&
        lines.every(s=>type.measureText(s).width<=w*.966))break
      size-=2/3
    }while(size>5)
    const height=1.12*size*lines.length
    return {role,text,lines,x,y:y+(h-height)*.5,w,h:height,size,family,colour,bold}
  }
  const isSitePair=b=>b.layout==='compare'&&!b.photo&&!b.sketch&&!!guide.visual(b.art)?.site&&!!guide.visual(b.second)?.site
  function slide(b,project){
    const tall=project.format==='vertical', w=tall?720:1280,h=tall?1280:720
    const [,base,ink,accent,font]=guide.themes[project.theme]
    // A phone screen is narrower than a portrait slide. Keep the entire screen
    // and extend its own background unless the author chose another theme.
    const visual=guide.visual(b.art)
    const match=b.layout==='poster'&&visual?.site&&(
      project.theme==='web-'+visual.site.id||project.theme==='linen'&&!b.photo&&!project.ref
    )
    const paper=match?visual?.backdrop||base:base
    const pictures=[],text=[]
    function pic(id,x,y,w,h,fit='contain',shade=0){
      pictures.push({id,x,y,w,h,fit,shade})
    }
    const title=(x,y,w,h,max,n=3,colour=ink)=>text.push(textBox(b.title,'Title',x,y,w,h,font,colour,max,n,font!=='Georgia'))
    const body=(x,y,w,h,max=34,colour=ink)=>text.push(textBox(b.body,'Subtitle',x,y,w,h,font,colour,max,4))
    const shape=b.layout
    const id=b.photo||b.art
    const m=tall?48:64
    if(shape==='plate'){
      // Keep the whole exhibit visible. The folio, title and caption remain
      // real PowerPoint text, even when the illustration contains its own type.
      const order=project.beats.indexOf(b),folio=pad(Math.max(1,order+1))+'   /   '+(project.name||'Study')
      const placard=(x,y,width)=>text.push(textBox(folio,'Folio',x,y,width,38,'Arial',accent,18,1,true))
      if(tall){
        placard(48,50,625)
        title(48,113,624,318,88,4)
        pic(id,0,461,720,405)
        body(48,900,624,319,36)
      }else{
        const left=order%2===1,x=left?907:48
        placard(x,103,328)
        title(x,159,328,211,61,4)
        text.push(textBox(b.body,'Subtitle',x,391,329,224,'Arial',ink,24,8))
        pic(id,left?0:422,119,858,482)
      }
    }else if(shape==='compare'){
      const other=b.sketch||b.second||id
      const img=imageOf(id)
      if(isSitePair(b)){
        const portrait=visual.phone&&guide.visual(other).phone
        const label=(role,value,x,y,width,size)=>text.push(textBox(value,role,x,y,width,54,font,ink,size,2,font!=='Georgia'))
        function caption(art,x,y,width){
          const {site,index}=guide.visual(art)
          const name=pad(index+1)+'   /   '+site.views[index][0]
          text.push(textBox(name,'Screen',x,y,width,36,'Arial',ink,portrait?17:21,1,true))
          if(width>400)text.push(textBox(site.type,'Typeface',x,y+35,width,28,'Arial',ink,18,1))
        }
        if(tall&&!portrait){
          pic(id,22,166,676,380)
          pic(other,22,750,676,380)
          label('Title',b.title,22,104,676,32)
          label('Subtitle',b.body,22,688,676,32)
          caption(id,22,561,676)
          caption(other,22,1145,676)
        }else{
          const width=portrait?(tall?320:266):602
          const height=portrait?Math.round(width*844/390):339
          const top=tall?316:portrait?68:172,gap=tall?24:portrait?68:24
          const left=(w-gap)/2-width,right=(w+gap)/2
          pic(id,left,top,width,height)
          pic(other,right,top,width,height)
          label('Title',b.title,left,top-62,width,portrait?23:31)
          label('Subtitle',b.body,right,top-62,width,portrait?23:31)
          caption(id,left,top+height+13,width)
          caption(other,right,top+height+13,width)
        }
      }else if(!tall&&img&&img.naturalHeight>img.naturalWidth){
        pic(id,0,0,632,h)
        pic(other,648,0,632,h)
      }else if(tall){
        pic(id,0,218,w,405)
        pic(other,0,657,w,405)
      }else{
        pic(id,0,180,632,356)
        pic(other,648,180,632,356)
      }
    }else if(shape==='poster')pic(id,0,0,w,h)
    else if(shape==='film'){
      pic(id,0,0,w,h,'cover',.53)
      title(m,h*.44,w-2*m,h*.31,tall?74:92,3,'#ffffff')
      body(m,h*.76,w-2*m,h*.17,34,'#ffffff')
    }else if(shape==='type'){
      title(m,h*.19,w-2*m,h*.47,tall?104:128)
      body(m,h*.73,w-2*m,h*.16,tall?34:38)
    }else if(shape==='spread'){
      if(tall){
        title(m,38,w-2*m,283,106,2)
        pic(id,0,315,w,720)
        body(m,1050,w-2*m,168,38)
      }else{
        title(m,20,w-2*m,199,152,1)
        pic(id,536,220,675,486)
        body(m,435,470,204,52)
      }
    }else if(shape==='frame'){
      if(tall){
        title(m,74,w-2*m,297,74)
        pic(id,0,428,w,405)
        body(m,875,w-2*m,223,37)
      }else{
        pic(id,0,0,w,490)
        title(m,500,w-2*m,102,64,1)
        body(m,596,w-2*m,93,32)
      }
    }else if(tall){
      title(m,60,w-2*m,300,82)
      pic(id,0,370,w,600)
      body(m,997,w-2*m,180,37)
    }else{
      title(m,108,502,302,78,4)
      body(m,389,495,180,32)
      pic(id,600,0,680,h)
    }
    return {w,h,paper,ink,accent,font,shape,pictures,text:text.filter(Boolean)}
  }
  function drawDemo(c,key,t){
    const light=key==='label',fg=light?'#211d19':'#faf6ef'
    c.fillStyle=light?'#ffdb83':'#0e1524';c.fillRect(0,0,1280,720)
    const label=(str,x,y,s,col=fg,font='Geist',weight=540)=>{
      c.fillStyle=col;c.font=weight+' '+s+'px "'+font+'"';c.fillText(str,x,y)
    }
    const bar=(x,y,w,h,clr)=>{c.fillStyle=clr;c.fillRect(x,y,w,h)}
    if(light){
      c.translate(641,360);c.rotate(-.074+.08*t)
      bar(-442,-246,900,515,'#292321');bar(-453,-258,900,515,'#fffdf3')
      label('PARCEL   037',-395,-143,49,fg,'Geist Mono')
      bar(-395,-98,780,3,fg)
      label('Studio 02',-395,-25,42)
      label('14 Harbour Road',-395,35,42)
      for(let i=0;i<155;i++)if(i%3===0||Math.sin(i*73)>.73)bar(i*4.85-395,101,3+(i%3),82,fg)
      c.beginPath()
      for(let i=0;i<=18;i++)c.lineTo(196+Math.cos(i*61)*21-i*5,-258+28.65*i)
      c.lineTo(16,258);c.lineTo(101,-258);c.fillStyle='#ffdb83';c.fill()
      c.strokeStyle='#c3351d';c.lineWidth=10
      c.beginPath();c.ellipse(101,143,108,71,-.17,-1.7,-1.7+Math.min(1,t*1.85)*6.52);c.stroke()
    }else if(key==='departures'){
      label('Harbour interchange',72,121,69,fg,'Geist',630)
      const stops=[['76','North Street','23:01'],['04','Harbour','23:12'],['12','Hill Road','23:37']]
      stops.forEach(([num,name,time],i)=>{
        const y=261+i*148
        bar(76,y-85,1128,2,'#596379')
        const col=i===1?'#bce970':i===0?'#9598a2':fg
        label(num,78,y,49,col,'Geist Mono');label(name,309,y,56,col);label(time,1010,y,55,col,'Geist Mono')
      })
      bar(78,613,1128*Math.min(1,t*1.4),6,'#bce970')
    }else{
      const ok=key==='resolved'
      label('Room 02',68,121,78,fg,'Geist',655);label('FRIDAY',996,118,45,fg,'Geist Mono')
      for(let i=0;i<6;i++){
        const x=74+i*216
        label((i+13)+':00',x-6,229,30,'#b7c5de','Geist Mono')
        bar(x,254,2,330,'#424b5e')
      }
      const start=506+(ok?216*(1-Math.pow(1-Math.min(1,t*2),4)):0)
      bar(74,288,648,94,'#8bcced');label('Tides',96,349,41,'#14263a')
      bar(start,414,432,94,ok?'#b2de87':'#ff7855');label('Harbour',start+22,477,41,'#141c31')
      if(!ok){
        c.save();c.beginPath();c.rect(506,254,216,326);c.clip()
        for(let i=0;i<26;i++){c.beginPath();c.moveTo(198+i*23,580);c.lineTo(402+i*23,254);c.strokeStyle='#ffe0cf65';c.lineWidth=4;c.stroke()}
        c.restore()
      }
      label(ok?'Available from 16:00':'Overlap  15:00 – 16:00',74,659,42,ok?'#b2de87':'#ff977c')
    }
  }

  function renderer(){
    const scratch=document.createElement('canvas')
    scratch.dataset.artworkOnly='true'
    let paintKey,paintMotion
    function picture(ctx,box,sheet,b,t,project){
      const info=box.id?.startsWith('data:image/')?{}:guide.visual(box.id)
      if(!info)return
      const {x,y,w,h}=box
      ctx.save()
      ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip()
      let img=imageOf(box.id)
      if(info.motion||info.custom||info.audition!=null||info.field!=null){
        const native=info.motion&&!artById.get(info.motion).id||info.deck
        const ratio=native?w/h:16/9
        const width=Math.min(1920,Math.max(512,Math.ceil(w*ctx.getTransform().a/16)*16))
        const height=Math.round(width/ratio)
        if(scratch.width!==width||scratch.height!==height){scratch.width=width;scratch.height=height}
        if(info.field!=null){
          const own=box.id===b.art
          const phase=own&&b.range?b.range[0]+(b.range[1]-b.range[0])*t:t
          fieldArt.pose(scratch,info.field,phase,own?b.study:{})
        }else if(info.audition!=null){
          const phase=b.range?b.range[0]+(b.range[1]-b.range[0])*t:t
          directions.draw(scratch,info.audition,phase,b.brief,b.masked)
        }else if(info.deck){
          const {paper,ink,accent}=sheet
          deckArt.draw(scratch.getContext('2d'),info.custom,{t,seconds:b.seconds,width,height,paper,ink,accent})
        }else if(info.custom){
          const g=scratch.getContext('2d');g.save()
          g.scale(width/1280,height/720);drawDemo(g,info.custom,t);g.restore()
        }else{
          const {paper,ink,accent}=sheet
          let phase=t, view=b.view||0
          const key=info.motion
          if(['studio','crossing','orrery','relief'].includes(key)&&b.range){
            phase=b.range[0]+(b.range[1]-b.range[0])*t
            view+=b.angle?b.angle*t:0
          }
          const word=project.name.replace(/[^a-zA-Z0-9]/g,'').slice(0,8)||'Lumen'
          if(native) {
            const g2=scratch.getContext('2d',{alpha:false})
            g=g2;g.save()
            try{
              g.fillStyle=paper;g.fillRect(0,0,width,height)
              g.translate(width/2,height/2)
              const f=Math.min(width,height)/1000
              g.scale(f,f);changeDrawing(key,phase,view/100,{paper,ink,accent})
            }finally{g.restore()}
          }else{
            const stamp=[key,width,height,word].join('/')
            if(paintKey!==stamp){
              paintMotion=paintStudy(scratch,artById.get(key),word)
              paintKey=stamp
            }
            paintMotion(phase,view/100)
          }
        }
        img=scratch
      }
      if(img?.width){
        const scale=(box.fit==='cover'?Math.max:Math.min)(w/img.width,h/img.height)
        const iw=img.width*scale,ih=img.height*scale
        ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih)
      }
      if(box.shade){
        const shade=ctx.createLinearGradient(0,y,0,y+h)
        shade.addColorStop(0,'#080b120d')
        shade.addColorStop(.6,'rgba(5,8,14,'+box.shade+')')
        shade.addColorStop(1,'#07090fef')
        ctx.fillStyle=shade;ctx.fillRect(x,y,w,h)
      }
      ctx.restore()
    }
    function paint(canvas,b,t,project,withText=true){
      if(b.director&&b.photo&&b.layout==='poster'&&imageOf(b.photo)){
        filmCuts.paint(canvas,b,t,project,imageOf)
        return
      }
      const ctx=canvas.getContext('2d',{alpha:false}),sheet=slide(b,project)
      const {w,h,paper,pictures,text}=sheet
      ctx.save()
      try{
        ctx.scale(canvas.width/w,canvas.height/h)
        ctx.fillStyle=paper;ctx.fillRect(0,0,w,h)
        for(const pic of pictures)picture(ctx,pic,sheet,b,t,project)
        if(!withText)return
        const progress=1-Math.pow(1-clamp(t*b.seconds/.33,0,1),3)
        for(const label of text){
          const {x,y,size,lines,family,bold,colour}=label
          ctx.fillStyle=colour;ctx.font=(bold?'bold ':'')+size+'px "'+family+'"'
          ctx.textBaseline='middle'
          for(const [i,line] of lines.entries())ctx.fillText(line,x,y+size*1.12*(i+.5)+(1-progress)*size*.22)
        }
      }finally{ctx.restore()}
    }
    function still(box,sheet,b,project){
      const plate=document.createElement('canvas')
      plate.width=Math.round(box.w*1.5);plate.height=Math.round(box.h*1.5)
      const ctx=plate.getContext('2d',{alpha:false})
      ctx.scale(1.5,1.5);ctx.fillStyle=sheet.paper;ctx.fillRect(0,0,box.w,box.h)
      picture(ctx,{...box,x:0,y:0},sheet,b,b.pose??.82,project)
      return plate
    }
    return {paint,still}
  }
  const copy=ref=>{
    const beats=structuredClone(ref.beats)
    const steps={
      crossing:[[.03,.22],[.05,.43],[.43,.58],[.58,1]],
      studio:[[.78,1],[0,.12],[.12,.88],[.88,1]],
      relief:[[.47,.83],[.06,.30],[.30,.93]],
      orrery:[[.82,1],[.04,.18],[.18,.87],[.87,1]]
    }
    for(const [i,b] of beats.entries()){
      if(steps[b.art])b.range=steps[b.art][i]||[0,1]
      if(b.art==='crossing'&&i===3)b.angle=64
      if(b.art==='studio'&&i===3)b.angle=57
      if(b.art==='cube')b.view=[-40,12,43,-36][i]||0
    }
    return {version:1,ref:ref.id,name:ref.project,format:ref.film?'vertical':'wide',theme:ref.theme,beats}
  }
  return {prepare,load,imageOf,paint:renderer().paint,renderer,slide,copy,at,time,duration,isSitePair}
})()
