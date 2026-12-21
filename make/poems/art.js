// Registration paths are in source-photo coordinates at a width of 1000.
// They scale with a crop, so a petal, a scarf or a wisp of hair can hide type.
const poemArt=(()=>{
  const W=1000,H=4000/3
  const contours={
    gather:'M180 550 L265 485 L285 411 L269 409 L271 385 Q257 363 284 337 L222 329 L221 320 L276 325 L298 313 Q264 315 241 291 L263 302 L304 303 L241 273 L260 271 L258 258 L281 269 L292 261 L338 276 L335 227 L362 266 L377 267 L365 237 L371 216 L352 214 L361 197 Q358 187 380 163 Q327 153 410 133 L429 133 Q406 104 382 113 Q385 89 422 92 L444 94 L420 82 L453 75 L425 47 Q463 44 487 110 L500 98 Q514 41 534 23 Q550 53 544 90 Q580 71 583 46 L589 81 Q657 51 661 139 L676 107 L680 127 L684 165 L743 146 L703 173 L762 167 L752 181 Q791 176 783 199 L752 209 L797 214 Q799 232 767 235 Q806 261 775 262 L783 278 Q775 281 767 274 Q781 310 750 309 L737 317 Q842 388 868 463 Q880 510 710 505 L671 830 L362 929 L265 700 Z',
    muse:'M132 1025 L262 819 L289 712 Q166 533 238 313 Q277 134 417 67 Q517 19 647 89 Q726 132 750 305 L770 460 Q774 555 695 686 L802 829 L805 1120 Z',
    graze:'M272 551 L304 399 Q247 248 351 244 Q395 242 420 270 L451 261 L477 241 L490 252 L538 232 L518 254 L561 279 Q610 308 671 385 L689 385 L681 400 L719 447 L699 460 L670 450 L657 540 L588 620 L342 630 Z',
    dawn:'M373 318 L342 289 L286 235 L278 209 L264 178 Q266 172 323 208 L309 108 Q313 87 347 95 L367 80 L407 74 L426 91 Q463 72 484 108 L492 102 L539 94 Q572 88 582 136 Q621 155 616 201 L607 230 L574 244 L532 282 L590 270 L591 338 L561 370 L533 343 L453 355 Z',
    spring:'M210 890 Q200 644 265 453 Q405 215 532 281 Q596 202 728 299 Q844 406 874 596 L952 761 L884 886 L617 1013 L385 981 Z',
    open:'M214 436 L224 359 Q276 332 295 308 Q345 289 375 246 L406 234 L445 229 L451 254 L473 262 L523 236 L536 229 L591 231 L620 223 L599 199 L573 185 L612 160 L622 137 L605 119 Q621 98 666 86 L683 60 L708 70 L741 38 L780 31 L799 10 L826 31 L868 14 L892 65 L919 74 L915 101 L953 145 L924 172 L944 191 L916 218 L867 210 L865 249 L807 227 L758 282 L759 348 L742 442 L686 499 L591 509 L487 512 L418 467 L337 479 Z'
  }
  // The bird paths share a local coordinate system 2,000 units wide.
  const outlines=[
    'M40 238 L122 157 L119 142 Q214 85 412 183 Q371 130 372 71 L357 76 L381 51 L363 40 Q385 34 412 43 Q487 39 482 87 Q522 135 604 244 L601 254 Q487 139 440 142 L426 133 C445 168 499 244 479 272 Q274 307 99 270Z',
    'M1076 210 C1056 177 1043 133 1038 99 L1030 104 L1034 82 L1028 87 L1048 48 L1038 43 L1068 42 L1057 34 Q1123 32 1132 47 Q1156 52 1155 78 Q1260 181 1323 290 L1320 298 Q1215 218 1101 156 C1124 205 1183 298 1164 338 L1114 335Z',
    'M1282 341 L1378 219 C1354 203 1441 185 1466 187 Q1621 189 1651 243 L1713 268 Q1653 179 1683 121 Q1758 90 1771 145 Q1775 169 1800 192 Q1930 314 1953 363 L1949 372 Q1831 295 1734 220 C1758 261 1804 292 1796 366 Q1498 394 1282 341Z'
  ].map(path=>new Path2D(path))
  const bodyPath=new Path2D('M706 214 Q754 158 810 146 L800 122 L849 131 L845 115 Q969 138 1082 220 Q1123 247 1146 272 Q1175 313 1164 351 Q1013 386 761 344Z')
  const layer=(w,h)=>{
    const a=document.createElement('canvas')
    a.width=w;a.height=h
    return a.getContext('2d')
  }
  function place(d,s,img){
    const [cx,cy,z]=s.crop
    const ratio=img.naturalHeight/img.naturalWidth
    const [focus,top,scale,rise]=s.custom?[500,0,Math.max(1,940/(ratio*1000)),406]:d.frame
    const k=scale*z/100
    const x=Math.min(0,Math.max(W-W*k,500-focus*k+(50-cx)*12*k))
    const y=Math.max(H-W*k*ratio,Math.min(512,rise-top*k+(50-cy)*11*k))
    return {x,y,k,ratio}
  }
  function photo(c,img,frame){
    const {x,y,k,ratio}=frame
    c.drawImage(img,x,y,W*k,W*k*ratio)
  }
  // Make a sea from the water in the top of the source and recompose its
  // three separate birds. Only the cut-outs are mirrored or repositioned.
  function water(c,img){
    const sw=img.naturalWidth,sh=img.naturalHeight
    c.save()
    c.filter='contrast(185%) brightness(68%)'
    for(let i=0;i<8;i++){
      c.save()
      c.translate(0,H-168*i);c.scale(1,i%2?1:-1)
      c.drawImage(img,0,.274*sh,sw,.124*sh,0,i%2?-169:0,W,169)
      c.restore()
    }
    c.restore()
    c.save()
    c.globalCompositeOperation='color'
    c.fillStyle='#008572';c.fillRect(0,0,W,H)
    c.restore()
    const wash=c.createLinearGradient(0,490,0,H)
    wash.addColorStop(0,'#00897b44');wash.addColorStop(1,'#00443970')
    c.fillStyle=wash;c.fillRect(0,0,W,H)
  }
  function flock(c,img,s){
    const [cx,cy,zoom]=s.crop
    const feather=(i,x,y,sx,sy,angle,shade,body=false)=>{
      const anchor=[[454,77],[1118,72],[1744,150]][i]
      c.save()
      c.translate(x,y);c.rotate(angle);c.scale(sx,sy)
      c.translate(-anchor[0],-anchor[1])
      c.clip(body?bodyPath:outlines[i])
      if(i===1&&!body){
        // A short feathered join keeps the turned neck continuous with the torso.
        const neck=layer(640,720)
        neck.scale(2,2);neck.translate(-1010,0)
        neck.drawImage(img,-69.48,-620.34,2111.66,1585.11)
        const fade=neck.createLinearGradient(0,242,0,326)
        fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000')
        neck.globalCompositeOperation='destination-out'
        neck.fillStyle=fade;neck.fillRect(1010,0,171,360)
        c.drawImage(neck.canvas,1010,0,320,360)
      }else c.drawImage(img,-69.48,-620.34,2111.66,1585.11)
      c.fillStyle=shade;c.fillRect(0,0,2000,400)
      c.restore()
    }
    c.save()
    c.translate(500+(50-cx)*6,885+(50-cy)*7)
    c.scale(zoom/100,zoom/100);c.translate(-500,-885)
    // The central body has a level waterline even though its head tilts inwards.
    feather(1,751,674,1.55,1.5,0,'#e6a45321',true)
    feather(1,543,504,1.58,1.91,.55,'#e6a45315')
    feather(2,804,590,-1.47,2.43,-.008,'#efbc5f26')
    feather(0,166,641,2.30,2.78,-.035,'#f4ab4121')
    c.restore()
  }
  function ripples(c,front,s){
    const dy=c.canvas.height/H
    c.save()
    const line=885+(50-s.crop[1])*7+260*s.crop[2]/100
    for(let y=0;y<280;y+=2){
      const x=14*Math.sin(y*.27)+6*Math.sin(y*1.45)+9*Math.cos(y*.6)
      c.globalAlpha=.49*(1-y/280)
      c.drawImage(front,0,(line-y*.86)*dy,front.width,2.2*dy,x,line+y,1000,2.1)
    }
    c.restore()
  }
  function headline(c,s){
    const str=s.text[0].trim().toUpperCase()
    if(!str)return
    c.save()
    c.font='bold 240px Georgia, "Times New Roman", serif'
    c.letterSpacing='-15px'
    c.fillStyle=s.colours[1]
    const m=c.measureText(str)
    const width=Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight)
    const h=Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)
    const size=Math.min(276/h,3),x=Math.min(953/width,2.6)
    c.translate((1000-width*x)/2,s.level*H/100+m.actualBoundingBoxAscent*size)
    c.scale(x,size);c.fillText(str,m.actualBoundingBoxLeft,0)
    c.restore()
  }
  function caption(c,img,s){
    c.save()
    c.font='700 20px "Courier Prime",monospace'
    c.fillStyle=s.colours[1]
    ;[s.text[1],s.text[2]].forEach((verse,i)=>{
      verse.split('\n').slice(0,3).forEach((line,j)=>c.fillText(line,i?458:43,(i?172:103)+j*23,355))
    })
    if(s.inset){
      const scale=Math.min(154/img.naturalWidth,198/img.naturalHeight)
      const width=img.naturalWidth*scale,h=img.naturalHeight*scale,x=975-width
      c.drawImage(img,x,25,width,h)
      c.font='700 15px "Geist Mono",monospace'
      c.fillStyle=s.colours[2];c.fillText(s.text[3].toUpperCase(),x,25+h+25,width)
    }
    c.restore()
  }
  function screen(c,s){
    const centre=s.fade*H/100,span=244
    const y0=centre-span/2,y1=centre+span/2,step=s.dots
    const tint=c.createLinearGradient(0,y0,0,y1)
    tint.addColorStop(0,'#0000');tint.addColorStop(.6,'#0001');tint.addColorStop(1,'#000')
    c.fillStyle=tint;c.fillRect(0,y0,W,H-y0)
    c.fillStyle='#000'
    c.beginPath()
    for(let y=y0,j=0;y<=y1;y+=step*.85,j++){
      const r=step*.7*Math.pow((y-y0)/span,.85)
      for(let x=j%2?step/2:0;x<=W+step;x+=step){
        c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)
      }
    }
    c.fill()
  }
  function draw(c,d,s,img,phase,grain){
    const size=c.canvas.width,height=c.canvas.height
    const frame=place(d,s,img)
    const pelicans=d.id==='close'&&!s.custom
    const base=layer(size,height),fore=layer(size,height),mask=layer(size,height)
    for(const g of [c,base,fore,mask])g.setTransform(size/W,0,0,height/H,0,0)
    c.fillStyle=s.colours[0];c.fillRect(0,0,W,H)
    if(!phase){
      const k=Math.min(1000/img.naturalWidth,H/img.naturalHeight)
      c.drawImage(img,(W-img.naturalWidth*k)/2,(H-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k)
      return
    }
    if(pelicans)water(base,img)
    else photo(base,img,frame)
    screen(mask,s)
    base.globalCompositeOperation='destination-in'
    base.drawImage(mask.canvas,0,0,W,H)
    c.drawImage(base.canvas,0,0,W,H)
    if(phase===2&&s.depth)headline(c,s)
    if(pelicans)flock(fore,img,s)
    else if(!s.custom){
      fore.save();fore.translate(frame.x,frame.y);fore.scale(frame.k,frame.k)
      fore.clip(new Path2D(contours[d.id]));fore.drawImage(img,0,0,1000,frame.ratio*1000)
      fore.restore()
    }
    for(const stroke of s.strokes){
      fore.save()
      fore.translate(frame.x,frame.y);fore.scale(frame.k,frame.k)
      fore.lineWidth=stroke.width;fore.lineCap='round';fore.lineJoin='round'
      fore.globalCompositeOperation=stroke.erase?'destination-out':'source-over'
      fore.strokeStyle=fore.fillStyle='#000'
      const pts=stroke.points
      fore.beginPath();fore.moveTo(pts[0],pts[1])
      for(let i=2;i<pts.length;i+=2)fore.lineTo(pts[i],pts[i+1])
      if(pts.length===2)fore.lineTo(pts[0]+.1,pts[1])
      fore.stroke();fore.restore()
    }
    if(!pelicans){
      fore.globalCompositeOperation='source-in'
      const original=mask
      original.clearRect(0,0,W,H);photo(original,img,frame)
      fore.drawImage(original.canvas,0,0,W,H)
    }
    if(s.warmth){
      fore.save()
      fore.globalCompositeOperation='source-atop'
      fore.globalAlpha=s.warmth*.003
      const sun=fore.createLinearGradient(0,450,860,1210)
      sun.addColorStop(0,'#fff6c8');sun.addColorStop(.55,'#ffb840');sun.addColorStop(1,'#e39d46')
      fore.fillStyle=sun;fore.fillRect(0,0,W,H);fore.restore()
    }
    if(pelicans)ripples(c,fore.canvas,s)
    c.drawImage(fore.canvas,0,0,W,H)
    if(phase===2){
      if(!s.depth)headline(c,s)
      caption(c,img,s)
      if(s.grain){
        c.save();c.scale(.72,.72)
        c.globalCompositeOperation='soft-light'
        c.globalAlpha=s.grain*.0036
        c.fillStyle=c.createPattern(grain(),'repeat')
        c.fillRect(0,0,W/.72,H/.72)
        c.restore()
      }
    }
  }
  return {draw,place}
})()
