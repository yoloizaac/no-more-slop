// Screen-space anchors keep a chosen feature registered at the exact cut.
// The shot stores no duplicated image data, only its own focal point and cut type.
const filmCuts=(()=>{
  const bounded=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):.5
  const smooth=n=>(n=bounded(n),n*n*(3-2*n))
  function validate(p){
    return {x:bounded(p.x),y:bounded(p.y),cut:['iris','match','wipe'].includes(p.cut)?p.cut:'match'}
  }
  function paint(canvas,b,t,draft,imageOf){
    const ctx=canvas.getContext('2d',{alpha:false}),w=canvas.width,h=canvas.height
    const at=draft.beats.indexOf(b),prev=at>0?draft.beats[at-1]:null,next=draft.beats[at+1]
    const cut=b.director.cut
    // Each pair has a shared landing point. Zoom only as far as needed to
    // register the two marks without revealing an image edge on a normal cut.
    function pair(a,b){
      const A=a.director,B=b.director
      const spread=Math.max(Math.abs(A.x-B.x),Math.abs(A.y-B.y))
      const zoom=Math.min(2.6,Math.max(1.67,1.015/Math.max(.01,1-spread)))
      function axis(p,q){
        const lo=Math.max(p,q)*zoom+1-zoom,hi=Math.min(p,q)*zoom
        return hi<lo ? .5 : Math.min(hi,Math.max(lo,.5))
      }
      return {zoom,x:axis(A.x,B.x),y:axis(A.y,B.y)}
    }
    function shot(beat,focus,peer=null){
      const img=imageOf(beat.photo),anchor=beat.director
      if(!img)return
      const aim=peer?pair(beat,peer):{zoom:1,x:.5,y:.5}
      const base=Math.min(w/img.naturalWidth,h/img.naturalHeight)
      const endW=img.naturalWidth*base*aim.zoom,endH=img.naturalHeight*base*aim.zoom
      const iw=img.naturalWidth*base*(1-focus)+endW*focus
      const ih=img.naturalHeight*base*(1-focus)+endH*focus
      const x=(w-img.naturalWidth*base)/2*(1-focus)+focus*(w*aim.x-endW*anchor.x)
      const y=(h-img.naturalHeight*base)/2*(1-focus)+focus*(h*aim.y-endH*anchor.y)
      ctx.fillStyle='#111315';ctx.fillRect(0,0,w,h)
      // Fill any mismatched margins with a darker view of the same shot.
      if(x>.5||y>.5||x+iw<w-.5||y+ih<h-.5){
        ctx.globalAlpha=.21;ctx.filter='blur('+Math.max(3,w*.018)+'px)'
        const k=Math.max(w/iw,h/ih)*1.16
        ctx.drawImage(img,(w-iw*k)/2,(h-ih*k)/2,iw*k,ih*k)
        ctx.filter='none';ctx.globalAlpha=1
      }
      ctx.drawImage(img,x,y,iw,ih)
    }
    const incoming=prev?.director&&prev.photo&&prev.layout==='poster'
    const outgoing=next?.director?.cut==='match'&&next.photo&&next.layout==='poster'
    ctx.save()
    if(incoming&&cut!=='match'&&t<.27){
      const a=smooth(t/.27)
      shot(prev,0)
      ctx.beginPath()
      if(cut==='iris'){
        const img=imageOf(b.photo),k=Math.min(w/img.naturalWidth,h/img.naturalHeight)
        const x=w/2+(b.director.x-.5)*img.naturalWidth*k
        const y=h/2+(b.director.y-.5)*img.naturalHeight*k
        ctx.arc(x,y,a*Math.hypot(Math.max(x,w-x),Math.max(y,h-y)),0,Math.PI*2)
      }else{
        const x=a*(w+h*.36)
        ctx.moveTo(0,0);ctx.lineTo(x,0);ctx.lineTo(x-h*.36,h);ctx.lineTo(-h,h);ctx.lineTo(-h,0)
      }
      ctx.clip()
    }
    const into=incoming&&cut==='match'?1-smooth(t/.30):0
    const out=outgoing?smooth((t-.7)/.3):0
    shot(b,Math.max(into,out),into?prev:out?next:null)
    ctx.restore()
  }
  return {paint,validate}
})()
