// A local PresentationML package. Images, text runs and presenter notes are separate.
const deckFile=(()=>{
  const utf8=new TextEncoder()
  const crcTable=Uint32Array.from({length:256},(_,x)=>{
    for(let i=0;i<8;i++)x=(x>>>1)^((x&1)?0xedb88320:0)
    return x
  })
  function crc32(bytes){
    let n=0xffffffff
    for(const b of bytes)n=(n>>>8)^crcTable[(n^b)&255]
    return ~n>>>0
  }
  // Store, without recompressing the JPEG artwork.
  function archive(parts){
    const shorts=(...ns)=>Uint8Array.from(ns.flatMap(n=>[n,n>>>8]))
    const longs=(...ns)=>Uint8Array.from(ns.flatMap(n=>[n,n>>>8,n>>>16,n>>>24]))
    const local=[],directory=[]
    let offset=0,centralSize=0
    for(const [path,value] of parts){
      const name=utf8.encode(path),data=typeof value==='string'?utf8.encode(value):value
      const info=[...shorts(20,0x800,0,0,0x21),...longs(crc32(data),data.length,data.length),...shorts(name.length,0)]
      const header=Uint8Array.from([...longs(0x04034b50),...info,...name])
      local.push(header,data)
      const entry=Uint8Array.from([...longs(0x02014b50),...shorts(20),...info,...shorts(0,0,0),...longs(0,offset),...name])
      directory.push(entry);centralSize+=entry.length
      offset+=header.length+data.length
    }
    const end=Uint8Array.from([...longs(0x06054b50),...shorts(0,0,parts.size,parts.size),...longs(centralSize,offset),0,0])
    return new Blob([...local,...directory,end],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'})
  }
  const NS='http://schemas.openxmlformats.org/'
  const office=NS+'officeDocument/2006/relationships'
  const head='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  const ns='xmlns:a="'+NS+'drawingml/2006/main" xmlns:r="'+office+'" xmlns:p="'+NS+'presentationml/2006/main"'
  const esc=t=>String(t??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const xml=(tag,body,attrs='')=>head+'<p:'+tag+' '+ns+' '+attrs+'>'+body+'</p:'+tag+'>'
  const unit=n=>Math.round(n*9525)
  const colour=c=>'<a:solidFill><a:srgbClr val="'+c.replace('#','')+'"/></a:solidFill>'
  const bg=c=>'<p:bg><p:bgPr>'+colour(c)+'<a:effectLst/></p:bgPr></p:bg>'
  const geom=(x,y,w,h)=>'<a:xfrm><a:off x="'+unit(x)+'" y="'+unit(y)+'"/><a:ext cx="'+unit(w)+'" cy="'+unit(h)+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
  const ids=(name,id)=>'<p:cNvPr id="'+id+'" name="'+esc(name)+'"/>'
  const tree=body=>'<p:spTree><p:nvGrpSpPr>'+ids('',1)+'<p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'+body+'</p:spTree>'
  const map='<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>'
  const inherited='<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>'
  const rels=items=>head+'<Relationships xmlns="'+NS+'package/2006/relationships">'+items.map(([type,path],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+office+'/'+type+'" Target="'+path+'"/>').join('')+'</Relationships>'
  const rid=n=>'r:id="rId'+n+'"'
  const face=(name)=>'<a:latin typeface="'+esc(name)+'"/><a:ea typeface=""/><a:cs typeface=""/>'
  function theme(sheet){
    const colours={dk1:sheet.ink,lt1:sheet.paper,dk2:'#202224',lt2:'#f4f1e9',accent1:sheet.accent,accent2:'#37475f',accent3:'#336959',accent4:'#7d475d',accent5:'#6099ad',accent6:'#f4af49',hlink:'#2366b5',folHlink:'#77488c'}
    const palette=Object.entries(colours).map(([key,c])=>'<a:'+key+'><a:srgbClr val="'+c.slice(1)+'"/></a:'+key+'>').join('')
    const ink='<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'
    const lines=[6350,12700,19050].map(w=>'<a:ln w="'+w+'">'+ink+'<a:prstDash val="solid"/></a:ln>').join('')
    const effects='<a:effectStyle><a:effectLst/></a:effectStyle>'.repeat(3)
    return head+'<a:theme xmlns:a="'+NS+'drawingml/2006/main" name="No More Slop"><a:themeElements>'+
      '<a:clrScheme name="Project">'+palette+'</a:clrScheme><a:fontScheme name="Project"><a:majorFont>'+face(sheet.font)+'</a:majorFont><a:minorFont>'+face(sheet.font)+'</a:minorFont></a:fontScheme>'+
      '<a:fmtScheme name="Project"><a:fillStyleLst>'+ink.repeat(3)+'</a:fillStyleLst><a:lnStyleLst>'+lines+'</a:lnStyleLst><a:effectStyleLst>'+effects+'</a:effectStyleLst><a:bgFillStyleLst>'+ink.repeat(3)+'</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>'
  }
  function picture(box,id,rel){
    const label=guide.visual(box.id)?.name||'Project image'
    return '<p:pic><p:nvPicPr>'+ids(label,id)+'<p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr>'+
      '<p:blipFill><a:blip r:embed="rId'+rel+'"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>'+
      '<p:spPr>'+geom(box.x,box.y,box.w,box.h)+'</p:spPr></p:pic>'
  }
  function label(box,id){
    const {role,x,y,w,h,lines,family,colour:ink,size,bold}=box
    const pt=Math.max(100,Math.round(size*1.5)*50)
    const props='<a:rPr lang="en-US" sz="'+pt+'" b="'+(bold?1:0)+'">'+colour(ink)+'<a:latin typeface="'+esc(family)+'"/></a:rPr>'
    const spacing='<a:lnSpc><a:spcPts val="'+Math.round(pt*1.12)+'"/></a:lnSpc>'
    const paras=lines.map(line=>'<a:p><a:pPr algn="l">'+spacing+'<a:spcBef><a:spcPts val="0"/></a:spcBef><a:spcAft><a:spcPts val="0"/></a:spcAft><a:buNone/></a:pPr><a:r>'+props+'<a:t>'+esc(line)+'</a:t></a:r></a:p>').join('')
    return '<p:sp><p:nvSpPr>'+ids(role,id)+'<p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>'+geom(x,y,w,h+3)+'<a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>'+
      '<p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/>'+paras+'</p:txBody></p:sp>'
  }

  function noteShape(kind,id,body='',master=false){
    const pos=kind==='body'?[48,474,622,452]:[48,44,622,352]
    return '<p:sp><p:nvSpPr>'+ids(kind==='body'?'Notes':'Slide image',id)+'<p:cNvSpPr/><p:nvPr><p:ph type="'+kind+'" idx="'+(id-2)+'"/></p:nvPr></p:nvSpPr>'+
      '<p:spPr>'+(master?geom(...pos):'')+'</p:spPr>'+(kind==='body'?'<p:txBody><a:bodyPr/><a:lstStyle/>'+(body||'<a:p/>')+'</p:txBody>':'')+'</p:sp>'
  }
  function notes(beat){
    const p=(s,bold=false)=>'<a:p><a:pPr'+(bold?'':' marL="285750" indent="-190500"')+'>'+(bold?'<a:buNone/>':'<a:buChar char="•"/>')+'</a:pPr><a:r><a:rPr lang="en-US" sz="1400" b="'+(bold?1:0)+'"/><a:t>'+esc(s)+'</a:t></a:r></a:p>'
    const entries=[beat.voice,beat.cue,beat.seconds+' seconds'].filter(Boolean)
    let body=p('Notes',true)+entries.map(s=>p(s)).join('')
    const link=guide.visual(beat.art)?.href
    if(link&&!beat.photo){
      const url=new URL(link,'https://yoloizaac.github.io/no-more-slop/make/').href
      body+='<a:p/><a:p/>'+p('Sources',true)+p(guide.visual(beat.art).name+' — '+url)
    }
    return xml('notes','<p:cSld>'+tree(noteShape('sldImg',2)+noteShape('body',3,body))+'</p:cSld>'+inherited)
  }
  function asJPEG(canvas){
    return new Promise((resolve,reject)=>canvas.toBlob(async blob=>{
      if(!blob)reject(Error('Image export failed'))
      else resolve(new Uint8Array(await blob.arrayBuffer()))
    },'image/jpeg',.95))
  }
  async function build(draft,signal,progress){
    const parts=new Map()
    const types=[]
    function add(path,part,data){
      parts.set('ppt/'+path+'.xml',data)
      const mime=part==='theme'?'application/vnd.openxmlformats-officedocument.theme+xml':
        'application/vnd.openxmlformats-officedocument.presentationml.'+part+'+xml'
      types.push('<Override PartName="/ppt/'+path+'.xml" ContentType="'+mime+'"/>')
    }
    function link(path,items){
      const at=path.lastIndexOf('/')+1
      parts.set('ppt/'+path.slice(0,at)+'_rels/'+path.slice(at)+'.xml.rels',rels(items))
    }
    parts.set('_rels/.rels',rels([['officeDocument','ppt/presentation.xml']]))
    const painter=stage.renderer(),first=stage.slide(draft.beats[0],draft)
    add('theme/theme1','theme',theme(first))
    // PowerPoint needs a separate theme part for the notes master.
    add('theme/theme2','theme',theme({...first,paper:'#ffffff',ink:'#161719',font:'Arial'}))
    add('slideMasters/slideMaster1','slideMaster',xml('sldMaster','<p:cSld>'+bg(first.paper)+tree('')+'</p:cSld>'+map+
      '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles>'))
    link('slideMasters/slideMaster1',[['slideLayout','../slideLayouts/slideLayout1.xml'],['theme','../theme/theme1.xml']])
    add('slideLayouts/slideLayout1','slideLayout',xml('sldLayout','<p:cSld name="Story frame">'+tree('')+'</p:cSld>'+inherited,'type="blank" preserve="1"'))
    link('slideLayouts/slideLayout1',[['slideMaster','../slideMasters/slideMaster1.xml']])
    add('notesMasters/notesMaster1','notesMaster',xml('notesMaster','<p:cSld>'+tree(noteShape('sldImg',2,'',true)+noteShape('body',3,'',true))+'</p:cSld>'+map+'<p:notesStyle/>'))
    link('notesMasters/notesMaster1',[['theme','../theme/theme2.xml']])
    const main=[['slideMaster','slideMasters/slideMaster1.xml'],['notesMaster','notesMasters/notesMaster1.xml']]
    let listing=''
    for(const [i,b] of draft.beats.entries()){
      if(signal.aborted)throw signal.reason
      const n=i+1,sheet=stage.slide(b,draft)
      const links=[['slideLayout','../slideLayouts/slideLayout1.xml'],['notesSlide','../notesSlides/notesSlide'+n+'.xml']]
      let content='',id=2
      for(const box of sheet.pictures){
        const filename='shot-'+n+'-'+id+'.jpg'
        const plate=painter.still(box,sheet,b,draft)
        parts.set('ppt/media/'+filename,await asJPEG(plate))
        links.push(['image','../media/'+filename])
        content+=picture(box,id++,links.length)
      }
      for(const box of sheet.text)content+=label(box,id++)
      add('slides/slide'+n,'slide',xml('sld','<p:cSld name="'+esc(b.title||b.role)+'">'+bg(sheet.paper)+tree(content)+'</p:cSld>'+inherited))
      link('slides/slide'+n,links)
      add('notesSlides/notesSlide'+n,'notesSlide',notes(b))
      link('notesSlides/notesSlide'+n,[['notesMaster','../notesMasters/notesMaster1.xml'],['slide','../slides/slide'+n+'.xml']])
      main.push(['slide','slides/slide'+n+'.xml'])
      listing+='<p:sldId id="'+(256+i)+'" '+rid(main.length)+'/>'
      progress(n,draft.beats.length)
      await new Promise(resolve=>setTimeout(resolve,0))
    }
    add('presentation','presentation.main',xml('presentation','<p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>'+
      '<p:notesMasterIdLst><p:notesMasterId r:id="rId2"/></p:notesMasterIdLst><p:sldIdLst>'+listing+'</p:sldIdLst>'+
      '<p:sldSz cx="'+unit(first.w)+'" cy="'+unit(first.h)+'"/><p:notesSz cx="6858000" cy="9144000"/>'))
    link('presentation',main)
    parts.set('[Content_Types].xml',head+'<Types xmlns="'+NS+'package/2006/content-types">'+
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
      '<Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/>'+types.join('')+'</Types>')
    return archive(parts)
  }
  return {build}
})()
