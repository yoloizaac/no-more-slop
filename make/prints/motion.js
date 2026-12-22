// A silent portrait build. Prepare the printing passes once per design, then
// reveal them in registration. Export and live playback share this painter.
const printMotion=(()=>{
  const seconds=3
  function passes(d,state,image){
    return d.steps.map((_,phase)=>{
      const plate=document.createElement('canvas')
      plate.width=1080;plate.height=posterKit.height(d,1080)
      posterArt.draw(plate,d,state,image,phase)
      return plate
    })
  }
  const ease=t=>1-(1-Math.max(0,Math.min(1,t)))**3
  function paint(c,plates,id,t){
    const w=c.canvas.width,h=c.canvas.height
    if(plates.length>3){
      // A longer build lands its last layer before two seconds, where Find stills looks.
      const beat=1.7/(plates.length-1),n=Math.max(0,Math.min(plates.length-1,Math.floor((t-.12)/beat)+1))
      c.save()
      c.drawImage(plates[Math.max(0,n-1)],0,0,w,h)
      c.globalAlpha=n?ease((t-.12-(n-1)*beat)/Math.min(.15,beat*.8)):1
      c.drawImage(plates[n],0,0,w,h)
      c.restore()
      return
    }
    c.save();c.scale(w/1000,h/1500)
    function reveal(index,clip){
      c.save()
      c.beginPath();clip();c.clip()
      c.drawImage(plates[index],0,0,1000,1500)
      c.restore()
    }
    if(t>=1.44)c.drawImage(plates[2],0,0,1000,1500)
    else{
      c.drawImage(plates[0],0,0,1000,1500)
      const a=ease((t-.26)/.58),b=ease((t-.84)/.6)
      if(plates[0].height===1440){
        reveal(1,()=>c.rect(0,0,1000,1500*a))
      }else if(id==='night-run'){
        reveal(1,()=>{
          for(let j=0;j<8;j++)for(let i=0;i<5;i++){
            const size=ease((a-(i+j)*.048)*2.1)
            c.rect(i*200,j*188,201,189*size)
          }
        })
      }else if(id==='make-space'){
        reveal(1,()=>c.arc(391,821,1120*a,0,Math.PI*2))
      }else if(id==='design-culture'){
        reveal(1,()=>{
          c.rect(0,0,a*1000,622);c.rect(1000-a*1000,620,a*1000,405)
          c.rect(0,1024,a*1000,476)
        })
      }else{
        reveal(1,()=>c.rect(0,0,1000,a*1500))
      }
      if(plates[0].height===1440){
        reveal(2,()=>c.rect(0,0,1000*b,1500))
      }else if(id==='afterlight'){
        reveal(2,()=>c.arc(500,750,950*b,0,Math.PI*2))
      }else if(id==='ordinary-days'){
        reveal(2,()=>c.rect(0,0,b*1000,1500))
      }else{
        reveal(2,()=>{
          for(let i=0;i<6;i++)c.rect(i%2?1000-b*1000:0,i*250,1000*b,251)
        })
      }
    }
    c.restore()
  }
  async function movie(items,signal,progress){
    const config=await studioMP4.supported('vertical')
    if(!config)throw Error('Video export needs an H.264 browser encoder. Try Chrome or Edge.')
    const surface=document.createElement('canvas')
    surface.width=1080;surface.height=1620
    const g=surface.getContext('2d',{alpha:false})
    let last=-1,plates
    const duration=items.length*seconds
    return studioMP4.encode(config,{duration},signal,progress,(canvas,_,u,moving,frame)=>{
      const i=Math.floor(frame/(30*seconds)),t=(frame%(30*seconds))/30
      const {d,state,img}=items[i]
      // The pixel room fills the screen, and its ceiling fan makes each change.
      if(d.set==='nights'){nightArt.film(canvas.getContext('2d',{alpha:false}),items,i,t);return}
      if(last!==i){
        plates=passes(d,state,img);last=i
        surface.height=plates[0].height
      }
      paint(g,plates,d.id,t)
      const c=canvas.getContext('2d',{alpha:false})
      c.fillStyle='#faf8f6';c.fillRect(0,0,1080,1920)
      const w=895+40*ease(t/1.1),h=w*surface.height/surface.width,x=(1080-w)/2,y=(1920-h)/2
      c.save()
      c.shadowColor='#241c1a55';c.shadowOffsetY=16;c.shadowBlur=41
      c.fillStyle='#ffffff';c.fillRect(x,y,w,h)
      c.restore()
      c.drawImage(surface,x,y,w,h)
    })
  }
  return {seconds,passes,paint,movie}
})()
