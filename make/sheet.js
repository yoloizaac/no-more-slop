// A portable visual brief for a collaborator, or an image to accompany the text prompt.
async function referenceSheet(ref,draft){
  const stills=!!ref.stills,portrait=stills&&draft.format==='vertical'
  if(stills)await document.fonts.ready
  else await stage.prepare(draft.beats)
  const count=draft.beats.length,paired=!!ref.film
  const cols=stills?Math.min(count,Math.max(portrait?3:2,Math.ceil(Math.sqrt(count*(portrait?1.4:.8))))):count===1?1:count>6?3:2
  const w=1920,margin=76,gap=32,top=271
  const tile=(w-margin*2-gap*(cols-1))/cols
  const height=portrait?Math.min(1750,Math.round(tile*16/9)):Math.round(tile*9/16)
  const pictureH=paired?2*height+5:height
  const stride=pictureH+(stills?123:paired?139:159)
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=top+Math.ceil(count/cols)*stride+28
  const c=canvas.getContext('2d')
  const ink='#1b1c19',rust='#ac361b',grey='#565950'
  const text=(words,x,y,font,fill=ink,max=w-margin*2)=>{
    c.fillStyle=fill;c.font=font;c.fillText(words,x,y,max)
  }
  const line=(words,x,y,font,limit,step)=>{
    c.font=font
    const rows=['']
    for(const word of words.split(/\s+/)){
      const s=(rows.at(-1)+' '+word).trim()
      if(c.measureText(s).width>limit&&rows.at(-1))rows.push(word)
      else rows[rows.length-1]=s
    }
    for(const [i,row] of rows.entries())text(row,x,y+i*step,font,grey,limit)
  }
  c.fillStyle='#f8f7f2';c.fillRect(0,0,w,canvas.height)
  text(stills?'DESIGN REFERENCES':paired?'FILM AND STORYBOARD':(guide.formats[ref.format]||'Visual reference').toUpperCase(),margin,76,'550 25px "Geist Mono"',rust)
  const seconds=+stage.duration(draft.beats).toFixed(1)
  const number=stills?count+(count===1?' frame':' frames'):count+(count===1?' shot':' shots')+'    /    '+seconds+' s'
  c.textAlign='right';text(number,w-margin,76,'500 25px "Geist Mono"',grey)
  c.textAlign='left';c.letterSpacing='-4px'
  text(paired?ref.project:ref.name,margin,181,'650 98px Geist')
  c.letterSpacing='0px'
  c.fillStyle='#a8a8a1';c.fillRect(margin,222,w-margin*2,2)
  const picture=document.createElement('canvas')
  picture.width=1280;picture.height=720
  const painter=stage.renderer()
  let current=0
  for(const [i,beat] of draft.beats.entries()){
    const x=margin+i%cols*(tile+gap),y=top+Math.floor(i/cols)*stride
    if(stills){
      // Decode one source at a time and keep its full aspect ratio.
      const img=new Image()
      img.src=beat.photo
      await img.decode()
      const scale=Math.min(tile/img.naturalWidth,height/img.naturalHeight)
      const iw=img.naturalWidth*scale,ih=img.naturalHeight*scale
      c.fillStyle='#eaeae3';c.fillRect(x,y,tile,height)
      c.drawImage(img,x+(tile-iw)/2,y+(height-ih)/2,iw,ih)
      text(beat.title,x,y+height+41,'620 30px Geist',ink,tile)
      text(beat.stamp||String(i+1).padStart(2,'0'),x,y+height+78,'520 22px "Geist Mono"',rust,tile)
      continue
    }
    if(paired){
      c.drawImage(stage.imageOf(beat.art),x,y,tile,height)
      c.drawImage(stage.imageOf(beat.second),x,y+height+5,tile,height)
    }else{
      painter.paint(picture,beat,beat.pose??.82,draft)
      c.drawImage(picture,x,y,tile,height)
    }
    const base=y+pictureH
    text(String(i+1).padStart(2,'0')+'   '+(paired?beat.title:beat.role),x,base+42,'620 32px Geist',ink,tile-124)
    c.textAlign='right'
    text((Math.round(10*current)/10)+' s',x+tile,base+41,'500 23px "Geist Mono"',rust,122)
    c.textAlign='left'
    line(beat.cue,x,base+80,paired?'440 24px Geist':'440 25px Geist',tile-3,29)
    current+=beat.seconds
  }
  const file=await new Promise(resolve=>canvas.toBlob(resolve))
  if(!file?.size)throw Error('Empty sheet')
  const url=URL.createObjectURL(file),anchor=document.createElement('a')
  anchor.href=url;anchor.download=(paired?ref.project:ref.name).replace(/[\\/:*?"<>|]/g,' ')+' - reference.png'
  anchor.click()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
}
