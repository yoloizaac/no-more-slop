// Tools for the 3:4 sheets: type set by its real metrics, a grained dissolve,
// register marks and a barcode that scans. Everything works in 1000 × 1333 units.
const press=(()=>{
  const W=1000,H=4000/3
  const faces={
    head:'850 {}px "Archivo Condensed","Arial Narrow",Arial,sans-serif',
    tight:'900 {}px "Archivo Extra Condensed","Arial Narrow",Arial,sans-serif',
    sans:'600 {}px Geist,Arial,sans-serif',
    mono:'480 {}px "Geist Mono",monospace',
    bold:'720 {}px "Geist Mono",monospace',
    kana:'900 {}px "Noto Sans JP","Yu Gothic","Hiragino Sans",sans-serif',
    didone:'850 {}px "Bodoni Moda",Didot,"Bodoni MT",Georgia,serif',
    stencil:'800 {}px "BS Stencil",Impact,sans-serif',
    swash:'900 {}px "Antenna Caps","Bodoni MT",Georgia,serif',
    gothic:'800 {}px "Grenze Gotisch","Old English Text MT",serif',
    syrup:'400 {}px Shrikhand,Georgia,serif'
  }
  // The titles of the pixel art set use faces that no other set needs.
  const night=['stencil','swash','gothic','syrup']
  const ready=set=>Promise.all(Object.entries(faces).filter(([k])=>!set||k==='bold'||night.includes(k)===(set==='nights'))
    .map(([,f])=>document.fonts.load(f.replace('{}',80),'Aアー')))
  const layer=(w,h)=>{
    const el=document.createElement('canvas')
    el.width=w;el.height=h
    return el.getContext('2d',{willReadFrequently:true})
  }
  function setFace(c,font,size,track){
    c.font=faces[font].replace('{}',size);c.letterSpacing=track*size+'px'
    c.textAlign='left';c.textBaseline='alphabetic'
  }
  const rows=text=>String(text).split('\n').map(s=>s.trimEnd())
  // Shrink the whole block when its longest row is wider than the measure.
  function fit(c,text,font,size,track,max){
    setFace(c,font,size,track)
    const wide=Math.max(...rows(text).map(s=>c.measureText(s).width-(s?track*size:0)))
    return max&&wide>max?size*max/wide:size
  }
  // x is the optical edge of the ink. y is the cap line of the first row.
  function block(c,text,x,y,{font='mono',size=30,lead=1.2,track=0,fill='#000',align='left',max=0,alpha=1}={}){
    const s=fit(c,text,font,size,track,max)
    setFace(c,font,s,track)
    const cap=font==='kana'?s*.86:c.measureText('H').actualBoundingBoxAscent
    c.save();c.fillStyle=fill;c.globalAlpha*=alpha
    rows(text).forEach((str,i)=>{
      const m=c.measureText(str),base=y+cap+i*lead*s
      const dx=align==='right'?-m.actualBoundingBoxRight:align==='center'?-(m.width-track*s)/2:m.actualBoundingBoxLeft
      c.fillText(str,x+dx,base)
    })
    c.restore()
    return {size:s,cap,bottom:y+cap+(rows(text).length-1)*lead*s}
  }
  // Japanese set downwards, one square per character.
  function column(c,text,x,y,{size=80,lead=1.06,fill='#000',font='kana'}={}){
    setFace(c,font,size,0)
    c.save();c.fillStyle=fill
    ;[...String(text)].forEach((ch,i)=>{
      const tall=ch==='ー'
      c.save();c.translate(x+size/2,y+size/2+i*lead*size)
      if(tall)c.rotate(Math.PI/2)
      c.fillText(ch,-c.measureText(ch).width/2,size*.37);c.restore()
    })
    c.restore()
  }
  const rule=(c,x,y,x2,y2,col,width=1.4)=>{
    c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=width;c.stroke()
  }
  function disc(c,x,y,r,{fill,stroke,width=2}){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2)
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  function register(c,x,y,arm,col){
    const r=arm*.19
    rule(c,x-arm,y,x+arm,y,col,2);rule(c,x,y-arm,x,y+arm,col,2)
    disc(c,x,y,r,{stroke:col})
    c.fillStyle=col
    for(const a of [0,Math.PI]){c.beginPath();c.moveTo(x,y);c.arc(x,y,r,a,a+Math.PI/2);c.fill()}
  }
  function rings(c,x,y,r,fill,ink){
    disc(c,x,y,r,{fill});disc(c,x+r*1.02,y,r,{stroke:ink,width:2.2})
  }
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
  function mix(a,b,t){
    const p=rgb(a),q=rgb(b)
    return '#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')
  }
  function ramp(stops){
    const out=new Uint32Array(1024)
    for(let i=0;i<1024;i++){
      const t=i/1023
      let k=1
      while(k<stops.length-1&&t>stops[k][0])k++
      const [t0,a]=stops[k-1],[t1,b]=stops[k]
      let u=Math.max(0,Math.min(1,(t-t0)/Math.max(1e-6,t1-t0)))
      u=u*u*(3-2*u)
      const p=rgb(a),q=rgb(b),v=p.map((n,j)=>Math.round(n+(q[j]-n)*u))
      out[i]=0xff000000|v[2]<<16|v[1]<<8|v[0]
    }
    return out
  }
  // One seeded tile of soft grain. The cell is measured in poster units, so a
  // phone preview and the full-size PNG carry the same pattern.
  let tile
  function grainTile(){
    if(tile)return tile
    const n=512,raw=new Float32Array(n*n)
    let seed=90210
    for(let i=0;i<raw.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      raw[i]=seed/4294967296-.5
    }
    const g=layer(n,n),px=g.createImageData(n,n)
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      let v=0
      for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)v+=raw[((y+j+n)%n)*n+(x+i+n)%n]*(i&&j?.35:i||j?.6:1)
      const k=(y*n+x)*4
      px.data[k]=px.data[k+1]=px.data[k+2]=Math.max(0,Math.min(255,128+v*150));px.data[k+3]=255
    }
    g.putImageData(px,0,0)
    return tile=g.canvas
  }
  const plates=new Map()
  function noise(w,h,cell=1.12){
    const id=[w,h,cell].join()
    if(plates.has(id))return plates.get(id)
    const g=layer(w,h),k=cell*w/W
    g.scale(k,k);g.fillStyle=g.createPattern(grainTile(),'repeat');g.fillRect(0,0,w/k,h/k)
    const px=g.getImageData(0,0,w,h).data,out=new Float32Array(w*h)
    for(let i=0;i<out.length;i++)out[i]=(px[i*4]-128)/96
    if(plates.size>2)plates.delete(plates.keys().next().value)
    plates.set(id,out)
    return out
  }
  // Colour every pixel from a height between 0 and 1, pushed about by the grain.
  function field(c,stops,at,amp,cell){
    const w=c.canvas.width,h=c.canvas.height,img=c.createImageData(w,h)
    const out=new Uint32Array(img.data.buffer),lut=ramp(stops),n=noise(w,h,cell)
    const kx=W/w,ky=H/h
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){
      const t=at(x*kx,y*ky)+n[i]*amp
      out[i]=lut[t<=0?0:t>=1?1023:t*1023|0]
    }
    c.putImageData(img,0,0)
  }
  // Reprint a picture between two colours. fn(tone,opacity,grain,x,y,out) sets out[0],
  // how light the pixel is, and out[1], how solid it is. Both run from 0 to 1.
  function tone(c,paint,low,high,fn){
    const w=c.canvas.width,h=c.canvas.height,g=layer(w,h),p=rgb(low),q=rgb(high),o=[0,0]
    g.setTransform(w/W,0,0,h/H,0,0);g.imageSmoothingQuality='high';paint(g)
    const img=g.getImageData(0,0,w,h),d=img.data,n=noise(w,h),kx=W/w,ky=H/h
    for(let y=0,i=0,k=0;y<h;y++)for(let x=0;x<w;x++,i++,k+=4){
      if(!d[k+3])continue
      o[1]=d[k+3]/255
      fn((d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255,o[1],n[i],x*kx,y*ky,o)
      d[k]=p[0]+(q[0]-p[0])*o[0];d[k+1]=p[1]+(q[1]-p[1])*o[0];d[k+2]=p[2]+(q[2]-p[2])*o[0]
      d[k+3]=o[1]*255
    }
    g.setTransform(1,0,0,1,0,0);g.putImageData(img,0,0)
    return g.canvas
  }
  const stamp=(c,el)=>{c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(el,0,0);c.restore()}
  function cover(img,s,x,y,w,h){
    const [cx,cy,zoom]=s.crop
    const k=Math.max(w/img.naturalWidth,h/img.naturalHeight)*zoom/100
    const dw=img.naturalWidth*k,dh=img.naturalHeight*k
    return [x+Math.min(0,Math.max(w-dw,w/2-dw*cx/100)),y+Math.min(0,Math.max(h-dh,h/2-dh*cy/100)),dw,dh]
  }
  function grain(c,amount,tex){
    if(!amount)return
    c.save()
    c.globalCompositeOperation='soft-light';c.globalAlpha=amount*.0042
    c.scale(.9,.9);c.fillStyle=c.createPattern(tex(),'repeat');c.fillRect(0,0,W/.9,H/.9)
    c.restore()
  }
  // Code 128, set B. Bar and gap widths for values 0 to 102, then start B and stop.
  const code='212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131'
  const plain=text=>[...text].filter(ch=>ch>=' '&&ch<='~').slice(0,24).join('')
  function bars(text){
    const values=[...plain(text)].map(ch=>ch.charCodeAt(0)-32)
    const check=values.reduce((sum,v,i)=>sum+v*(i+1),104)%103
    return '211214'+[...values,check].map(v=>code.slice(v*6,v*6+6)).join('')+'2331112'
  }
  // Dark bars on a pale label, with the ten clear modules each side that readers need.
  // It returns the words a reader will see, so the line below can match them.
  function barcode(c,text,x,y,w,h,col,label){
    const run=bars(text),total=[...run].reduce((a,b)=>a+ +b,20),u=w/total
    let at=x+10*u
    c.fillStyle=label;c.fillRect(x,y-10*u,w,h+20*u)
    c.fillStyle=col
    ;[...run].forEach((n,i)=>{if(i%2===0)c.fillRect(at,y,n*u,h);at+=n*u})
    return plain(text)
  }
  return {W,H,ready,layer,block,column,fit,rows,rule,disc,register,rings,mix,rgb,field,noise,tone,stamp,cover,grain,bars,barcode,setFace}
})()
