// Pixel nights. The room is 360 pixels wide and is only ever enlarged by whole steps.
// Type goes on top at full size, along the bed. The fan passes over both, and whoever
// is asleep on its far side belongs to the poster before this one.
const nightArt=(()=>{
  const {W,H,TOP,at,bayer,pack,turn,ID,inks}=nightRoom
  const SHEET=480,HUB=-5
  const faces={stencil:{font:'stencil',cap:58},swash:{font:'swash',cap:46},gothic:{font:'gothic',cap:46},syrup:{font:'syrup',cap:46}}
  const clamp=(t,a=0,b=1)=>t<a?a:t>b?b:t,mix=(a,b,t)=>a+(b-a)*t
  const plates=new Map()
  function plate(who,s,stage){
    const [,night,window]=s.colours
    const id=[who,stage,night,window,s.grain,s.lamp,s.text[3]].join('|')
    if(plates.has(id))return plates.get(id)
    const px=nightRoom.paint(who,{night,window,dither:s.grain,angle:s.lamp,clock:s.text[3]},stage)
    const g=press.layer(W,H)
    g.putImageData(new ImageData(new Uint8ClampedArray(px.buffer),W,H),0,0)
    if(plates.size>9)plates.delete(plates.keys().next().value)
    plates.set(id,g.canvas)
    return g.canvas
  }

  // One blade and the hub it turns on, with the shadow it drops on the room.
  const half=s=>25+10*clamp((s-46)/64)
  function fan(rows,angle,night,far){
    const g=press.layer(W,rows),img=g.createImageData(W,rows),out=new Uint32Array(img.data.buffer),all=inks(night,'#ffffff')
    const a=angle*Math.PI/180,ax=Math.cos(a),ay=Math.sin(a)
    const tint=(name,t,x,y)=>all[(ID[name]*8+clamp(Math.floor(t+1-(.25+bayer[(y&3)*4+(x&3)]*.5)),0,7))*4]
    for(let y=0,i=0;y<rows;y++)for(let x=0;x<W;x++,i++){
      const px=x+.5-HUB,py=y+.5-HUB,s=px*ax+py*ay,q=py*ax-px*ay,r=Math.hypot(px,py)
      if(r<48){
        const spoke=((Math.atan2(py,px)-a)*20/Math.PI%1+1)%1
        out[i]=r>46.6?tint('trim',4.6,x,y):r>44?tint('gap',1,x,y):r>34?tint('frame',spoke<.42?.4:2.6-(r-34)*.08,x,y):
          r>32.6?tint('trim',4,x,y):r>14?tint('frame',3.3-(px+py)*.035,x,y):r>12.6?tint('gold',3.8,x,y):tint('brass',5-(px+py)*.2,x,y)
        continue
      }
      const w=half(s),e=Math.abs(q)
      if(s>0&&e<w){
        const plate=s<96?16-Math.max(0,s-66)*.27:0
        if(e<plate){
          const [cs,cq]=s>74?[86,0]:[60,q>0?9:-9],ds=s-cs,dq=q-cq
          out[i]=Math.hypot(ds,dq)<2.9?tint(Math.abs(ds+dq)<1?'black':'rivet',5,x,y):e>plate-1.2||s>94.6?tint('trim',5,x,y):tint('lead',3.6-q*.06,x,y)
          continue
        }
        const grain=Math.sin(q*1.9+Math.sin(s*.021)*4+Math.sin(s*.13+q*.3)*.6)
        out[i]=e>w-1.2?tint(q>0?'milk':'trim',q>0?4.6:5.2,x,y):e>w-2.8?tint('gap',.6,x,y):e>w-4?tint('milk',2.6,x,y):tint('plank',3+grain*.55-q*.022,x,y)
        continue
      }
      if(s<=0)continue
      const d=(e-w)/(q>0?far:far*.5),b=bayer[(y&3)*4+(x&3)]
      if(d<1&&(1-d)*.95>b)out[i]=(q>0?0xa0:0x80)<<24|0x14060e
    }
    g.putImageData(img,0,0)
    return g.canvas
  }

  // Everything below is drawn in room pixels. y0 is the first row on show.
  function type(c,d,s){
    const [title,line,,,number]=s.text,{font,cap}=faces[d.face],[x,y]=at(-114,338)
    const run=(ink,dx,dy)=>{
      c.save();c.translate(dx,dy)
      press.setFace(c,font,100,0)
      const m=c.measureText('H').actualBoundingBoxAscent/100,size=press.fit(c,title,font,cap/m,0,322)
      press.setFace(c,font,size,0)
      // A letter that hangs low would touch the line below it.
      const drop=clamp(c.measureText(title).actualBoundingBoxDescent-2.5,0,9)
      press.block(c,title,0,-size*m-drop,{font,size,fill:ink})
      press.block(c,line,1,5.5,{font:'bold',size:10,track:.05,fill:ink,max:300})
      c.restore()
    }
    c.save();c.translate(x,y);c.rotate(-Math.PI/2-turn)
    run('#12060fd9',-1.6,2.2);run(s.colours[0],0,0)
    c.restore()
    // A small plate on the end of the bed.
    const [nx,ny]=at(-94,401)
    c.save();c.translate(nx,ny);c.rotate(-turn)
    press.block(c,number,0,0,{font:'bold',size:8.4,track:.08,fill:s.colours[0],max:180});c.restore()
  }
  function compose(c,rows,d,s,before,angle,stage,far){
    const k=c.canvas.width/W,y0=rows===SHEET?TOP:0,whole=Number.isInteger(k)
    c.save();c.setTransform(k,0,0,k,0,0);c.imageSmoothingEnabled=!whole;c.imageSmoothingQuality='high'
    const show=(d,s)=>{
      c.save();c.imageSmoothingEnabled=!whole
      c.drawImage(plate(d&&stage?d.who:'',s,clamp(stage-1,0,3)),0,y0,W,rows,0,0,W,rows)
      if(d&&stage>4){c.translate(0,-y0);type(c,d,s)}
      c.restore()
    }
    show(d,s)
    if(stage<6){c.restore();return}
    const a=angle*Math.PI/180,ax=Math.cos(a),ay=Math.sin(a),far2=900
    // Above the blade it is still the poster before.
    if(angle>-6){
      c.save();c.beginPath();c.moveTo(HUB,HUB);c.lineTo(HUB+ax*far2,HUB+ay*far2)
      if(angle>45)c.lineTo(far2,far2)
      c.lineTo(far2,-far2);c.lineTo(-far2,-far2);c.closePath();c.clip()
      show(before?.d,before?.s||s)
      c.restore()
    }
    c.imageSmoothingEnabled=!whole
    c.drawImage(fan(rows,angle,s.colours[1],far),0,0,W,rows,0,0,W,rows)
    c.save();c.translate(HUB,HUB);c.rotate(a)
    press.block(c,s.text[2],112,19,{font:'bold',size:9.4,track:.1,fill:s.colours[0],max:230,alpha:.92})
    c.restore()
    c.restore()
  }
  const swing=v=>-9+v*1.03
  function last(d,s){
    const n=nightSeries.indexOf(d),b=nightSeries[(n+nightSeries.length-1)%nightSeries.length]
    return {d:b,s:{...s,text:b.fields.map(f=>f[1]),colours:[b.colours[0],...s.colours.slice(1)]}}
  }
  // Whole steps only. Another width is drawn at the next whole step and brought down.
  function draw(c,d,s,_,phase,tex,angle=swing(s.fan)){
    const w=c.canvas.width,k=Math.ceil(w/W)
    if(k*W===w){compose(c,SHEET,d,s,last(d,s),angle,phase,24);return}
    const g=press.layer(k*W,k*SHEET)
    compose(g,SHEET,d,s,last(d,s),angle,phase,24)
    c.save();c.imageSmoothingQuality='high';c.drawImage(g.canvas,0,0,w,c.canvas.height);c.restore()
  }
  // The fan comes round once and slows down where the sheet leaves it.
  function pass(c,d,s,t){draw(c,d,s,null,6,null,mix(104,swing(s.fan),1-(1-t)**2))}
  // Two blades, one turn every six seconds. Each pass takes the first two of three.
  function film(c,items,i,t){
    const {d,state}=items[i],b=items.length>1?items[(i+items.length-1)%items.length]:null
    compose(c,H,d,state,b&&{d:b.d,s:b.state},104-60*t,6,60)
  }
  return {draw,film,pass}
})()
