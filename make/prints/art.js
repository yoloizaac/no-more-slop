// The first set is drawn in a 1000 × 1500 space at any output size. Later sets bring their own painter.
const posterArt=(()=>{
  let texture
  function paperGrain(){
    if(texture)return texture
    texture=document.createElement('canvas')
    texture.width=texture.height=480
    const g=texture.getContext('2d'),pixels=g.createImageData(480,480)
    let seed=716
    for(let i=0;i<pixels.data.length;i+=4){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed>>>24
      pixels.data[i+3]=255
    }
    g.putImageData(pixels,0,0)
    return texture
  }
  function draw(canvas,design,state,image,phase=design.steps.length-1){
    const c=canvas.getContext('2d',{alpha:false}),[paper,ink,accent]=state.colours,t=state.text
    c.save()
    if(design.set){
      ;({swiss:swissArt,pairs:pairArt,nights:nightArt})[design.set].draw(c,design,state,image,phase,paperGrain)
      c.restore()
      return
    }
    if(design.poem){
      poemArt.draw(c,design,state,image,phase,paperGrain)
      c.restore()
      return
    }
    c.scale(canvas.width/1000,canvas.height/1500)
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
    function circle(x,y,r,col,width=0){
      c.beginPath();c.arc(x,y,r,0,2*Math.PI)
      if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}
      else{c.fillStyle=col;c.fill()}
    }
    function box(x,y,w,h,col,width=1){
      c.lineWidth=width;c.strokeStyle=col;c.strokeRect(x,y,w,h)
    }
    function clipped(x,y,w,h,fn){
      c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()
    }
    // Size a line by its actual dark area. A short word stays readable instead of
    // expanding a single letter across the sheet. Long words fit the same measure.
    function word(str,x,y,w,h,col,weight=650,track=-6,italic=false,align='left',stretch=1.25){
      str=String(str).trim()
      if(!str)return
      c.save()
      c.fillStyle=col;c.textBaseline='alphabetic';c.textAlign='left'
      c.font=weight+' 100px Geist, Arial, sans-serif'
      c.letterSpacing=track+'px'
      const mt=c.measureText(str),rise=mt.actualBoundingBoxAscent,fall=mt.actualBoundingBoxDescent
      const skew=italic ? .205:0
      const height=Math.max(1,rise+fall)
      const width=Math.max(1,mt.actualBoundingBoxLeft+mt.actualBoundingBoxRight+skew*height)
      const sy=h/height,sx=Math.min(w/width,sy*stretch)
      const offset=(w-sx*width)*(align==='right'?1:align==='center' ? .5:0)
      c.translate(x+offset,y+rise*sy)
      c.transform(sx,0,-skew*sx,sy,0,0)
      c.fillText(str,mt.actualBoundingBoxLeft+skew*fall,0)
      c.restore()
    }
    function stack(str,x,y,w,h,col,size=18,weight=600,align='left',italic=false,track=-5){
      const lines=str.split('\n').filter(Boolean)
      const step=Math.min(size,h/Math.max(1,lines.length))
      lines.forEach((s,i)=>word(s,x,y+i*step,w,step*.83,col,weight,track,italic,align,1.05))
    }
    function rule(x,y,x2,y2,col,width=1){
      c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=width;c.stroke()
    }
    function crop(x,y,w,h){
      const [focusX,focusY,zoom]=state.crop
      const s=Math.max(w/image.naturalWidth,h/image.naturalHeight)*zoom/100
      const dw=image.naturalWidth*s,dh=image.naturalHeight*s
      const dx=x+Math.min(0,Math.max(w-dw,w/2-dw*focusX/100))
      const dy=y+Math.min(0,Math.max(h-dh,h/2-dh*focusY/100))
      clipped(x,y,w,h,()=>c.drawImage(image,dx,dy,dw,dh))
    }
    function grade(x,y,w,h,col,alpha,mode){
      c.save();c.globalCompositeOperation=mode;c.globalAlpha=alpha
      rect(x,y,w,h,col);c.restore()
    }
    function afterlight(){
      crop(0,750,1000,750)
      grade(0,750,1000,750,paper,.56,'screen')
      grade(0,750,1000,750,'#693571',.4,'color')
      const wash=c.createLinearGradient(40,1470,900,780)
      wash.addColorStop(0,'#591b38cf');wash.addColorStop(.44,'#5a112414');wash.addColorStop(1,'#fff1d985')
      rect(0,750,1000,750,wash)
      box(28,28,944,1444,ink,1.4)
      circle(500,750,472,ink,1.3)
      if(phase===1)return
      word(t[0],317,400,366,17,ink,610,-4,false,'center')
      word(t[1],300,422,400,36,ink,850,-8,true,'center')
      stack(t[0]+'\n\nISSUE 01 / 2026\nLAST LIGHT\n05:42 EAST',64,646,305,99,ink,21,580)
      word(t[2].toUpperCase(),250,770,500,19,paper,680,-4,true,'center')
      stack(t[3].toUpperCase(),555,1316,382,84,ink,23,650,'right')
      circle(901,768,7,paper);circle(932,768,7,accent)
      word('01',60,1414,62,19,ink,600,0)
    }
    function night(){
      const x=92,y=54,s=162
      const rows=['11100','01111','11100','11111','00111']
      c.save();c.beginPath()
      rows.forEach((row,j)=>[...row].forEach((cell,i)=>{
        if(cell==='1')c.rect(x+i*s,y+j*s,s-2.5,s-2.5)
      }))
      c.clip();crop(x,y,5*s,5*s)
      grade(x,y,810,810,'#302757',.32,'color')
      grade(x,y,810,810,'#080322',.27,'multiply')
      c.restore()
      if(phase===1)return
      // Start the low word beyond the trim on purpose.
      word(t[4].toUpperCase(),-343,1040,1720,601,accent,800,-7,false,'center',1.6)
      word(t[0].toUpperCase(),609,94,295,81,ink,740,-9)
      word(t[1].toUpperCase(),602,417,301,92,ink,740,-8)
      word(t[2].toUpperCase(),93,734,316,106,ink,750,-8)
      const lines=t[3].split('\n').slice(0,3)
      lines.forEach((line,i)=>word(line.toUpperCase(),268,941+i*61,638,57,ink,695,-7,false,'right',1.03))
      stack('NOT DONE YET',92,36,260,18,ink,18)
      stack('STATUS / IN MOTION',92,686,248,18,ink,16)
      stack('DO IT AGAIN',652,872,253,19,ink,17,610,'right')
      stack('(STILL ACTIVE)\nKEEP MOVING',657,1140,248,45,ink,18,650,'right')
      word('PUSH FORWARD',26,1464,270,15,ink,600,-3)
    }
    function ordinary(){
      crop(0,713,1000,787)
      grade(0,713,1000,787,'#ffbb74',.13,'soft-light')
      // Trace the default café table independently of its background. For a
      // replacement, sample the user's crop so the print always follows it.
      const grid=document.createElement('canvas')
      grid.width=129;grid.height=99
      const g=grid.getContext('2d')
      if(!state.custom){
        g.scale(129/252,99/194);g.translate(-506,-344)
        g.clip(new Path2D('M512 425L552 425L558 405L566 386L567 374Q571 348 593 354Q608 354 608 371L606 383L603 391L622 413L644 414L662 407L677 391L685 390Q674 358 696 357Q712 354 708 382L703 393L712 410L703 438L693 465L657 480L657 531L602 531L600 484L563 468L568 532L554 532L553 443L545 443L545 532L539 532L539 442L515 441Z M673 461L680 462L676 530L669 530Z M685 450L736 450L736 457L716 457L716 531L709 531L709 457L685 457Z'))
        g.drawImage(image,0,0,900,600)
      }else{
        g.drawImage(canvas,0,canvas.height*713/1500,canvas.width,canvas.height*787/1500,0,0,129,99)
      }
      const data=g.getImageData(0,0,129,99).data
      const pitch=state.custom?4.55:5.25
      const dx=(1000-128*pitch)/2,dy=state.custom?192:175
      c.save();c.beginPath();c.rect(0,0,1000,713);c.clip()
      c.beginPath()
      for(let j=0;j<99;j++)for(let i=0;i<129;i++){
        const k=(j*129+i)*4
        const value=(data[k]*.24+data[k+1]*.62+data[k+2]*.14)/255
        if(data[k+3]<100||value>.88)continue
        const radius=pitch*(state.custom ? .48*Math.max(0,1-value/.81):.11+.365*(1-value))
        if(radius<.12)continue
        const x=dx+(i+j%2*.5)*pitch,y=dy+j*pitch
        c.moveTo(x+radius,y);c.arc(x,y,radius,0,2*Math.PI)
      }
      c.fillStyle=ink;c.fill();c.restore()
      if(phase===1)return
      const words=t[0].trim().split(/\s+/).filter(Boolean)
      const offsets=[0,43,-44,42,0,-64,0,43,76,12]
      const sizes=words.map(s=>Math.max(2.8,s.length*.68))
      const sum=sizes.reduce((a,b)=>a+b,0)
      let cursor=58
      words.forEach((s,i)=>{
        const w=884*sizes[i]/sum
        for(const y of [83,1066]){
          c.save()
          if(y>700){c.shadowColor=accent;c.shadowBlur=5;c.shadowOffsetY=1}
          word(s,cursor,y+offsets[i%10],w*.95,23,ink,540,-4,true,'center',.96)
          c.restore()
        }
        cursor+=w
      })
      word(t[1],-7,677,229,61,ink,560,-8)
      clipped(0,713,400,42,()=>word(t[1],-7,677,229,61,paper,560,-8))
      word(t[2],507,675,451,16,ink,570,-2,false,'right')
      stack('DAILY RECORDS\nA TABLE FOR TWO\n12:30 PM',34,588,230,59,ink,16)
      stack('FIELD NOTES\nEDITION / 03',671,1405,287,60,ink,20,650,'right')
    }
    function culture(){
      if(phase>0){
        rect(0,620,1000,404,ink)
        rect(228,1025,546,266,accent)
        rect(775,1025,225,266,ink)
        rect(0,1292,228,208,ink)
        rect(12,486,124,122,accent)
        clipped(12,361,124,122,()=>{
          for(let i=-140;i<250;i+=8){
            c.beginPath();c.moveTo(0,360+i)
            c.bezierCurveTo(73,361+i,98,459+i,199,442+i)
            c.strokeStyle=ink;c.lineWidth=2;c.stroke()
          }
        })
      }else rect(0,620,1000,404,ink)
      word(t[0].toUpperCase(),153,340,830,269,ink,840,-6,false,'right')
      word(t[1].toUpperCase(),13,654,970,341,paper,840,-5)
      if(phase!==2)return
      stack(t[2],12,33,240,139,ink,43,750,'right',false,-7)
      stack('01 / 02 / 03 / 04\nFORM\nTYPE\nGRID\nSPACE',360,55,228,147,accent,27,650,'right')
      rule(604,19,604,241,ink,2)
      ;[ink,'#323030',accent,ink].forEach((col,i)=>circle(641+i*42,175,14,col))
      stack(t[4],784,53,198,168,ink,37,650,'right',false,-7)
      stack(t[3],239,1063,520,110,paper,55,730,'left',false,-7)
      rule(229,1178,773,1178,paper,1)
      stack('CREATE DAILY\nBUILD TASTE\nTRUST YOUR EYE',240,1193,393,87,paper,24,680)
      circle(740,1262,30,ink)
      stack(t[2],771,1086,219,155,paper,43,760,'right',false,-8)
      stack('MICRO DETAILS\nMATTER',15,1384,192,59,paper,27,510,'left',true)
      stack('GOOD\nDESIGN\nREFLECTS\nCULTURE',780,1380,195,103,accent,20,570,'right',false,8)
      function oval(x,y,col){
        c.beginPath();c.ellipse(x,y,185,65,.44,0,Math.PI*2)
        c.strokeStyle=col;c.lineWidth=1.8;c.stroke()
      }
      oval(61,80,ink);oval(931,1197,paper)
    }
    function space(){
      const lines=t[0].split('\n').slice(0,6)
      const columns=[[446,61,528,172],[551,274,432,167],[429,488,544,172],[556,745,407,166],[613,962,355,169],[307,1173,572,250]]
      if(phase>0){
        const blob=c.createRadialGradient(391,821,0,391,821,272)
        blob.addColorStop(0,ink);blob.addColorStop(.34,ink+'f9')
        blob.addColorStop(.52,ink+'e0');blob.addColorStop(.74,ink+'6f');blob.addColorStop(1,ink+'00')
        rect(90,490,650,660,blob)
      }
      lines.forEach((line,i)=>{
        const [x,y,w,h]=columns[i]
        const col=phase>0&&(i===2||i===3)?accent:ink
        const italic=[1,2,4,5].includes(i),tr=i===2?-13:-6
        const fill=colour=>word(line,x,y,w,h,colour,440,tr,italic,'right',1.38)
        fill(col)
        if(phase>0&&i===2)clipped(0,y+115,590,h,()=>fill(ink))
        if(phase>0&&i===3)clipped(0,y,653,h,()=>fill(ink))
      })
      if(phase!==2)return
      circle(450,396,166,ink,1.15);circle(908,492,274,ink,1.6);circle(841,1366,214,ink,1.35)
      lines.forEach((s,i)=>word(s,31,693+i*44,154,33,i===2||i===3?accent:ink,480,i===2?-11:-6,[1,2,4,5].includes(i),'right'))
      stack(t[1],38,150,183,80,ink,16,690,'right')
      stack(t[2],43,1166,277,73,ink,17,660,'right',true)
      stack('STUDIES IN SPACE\nTYPE SERIES 05',770,1433,196,58,ink,15,680,'right')
      word('2026',389,447,130,12,ink,670,0,true,'right')
      word('05',909,79,70,12,ink,640,0,false,'right')
    }
    rect(0,0,1000,1500,paper)
    if(!phase&&image)crop(0,0,1000,1500)
    else{
      const paint={'afterlight':afterlight,'night-run':night,'ordinary-days':ordinary,'design-culture':culture,'make-space':space}
      paint[design.id]()
      if(state.grain&&phase===2){
        c.globalAlpha=state.grain*.002
        c.globalCompositeOperation='soft-light'
        c.scale(.66,.66)
        c.fillStyle=c.createPattern(paperGrain(),'repeat')
        c.fillRect(0,0,1520,2280)
      }
    }
    c.restore()
  }
  return {draw}
})()
