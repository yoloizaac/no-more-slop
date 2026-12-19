// Painted on twos. The same beat moves the record, pressure marks and dry brush.
;(() => {
  const tau = Math.PI*2
  const pink='#ff3463', blue='#3931dc', lime='#dfed3e', ice='#fffae3', black='#131118'
  const clamp = k => Math.max(0,Math.min(1,k))
  const ease = n => {n=clamp(n);return n*n*(3-2*n)}
  const letters = {
    A:[[[2,236],[53,0],[94,0],[134,234]],[[23,132],[112,127]]],
    F:[[[12,238],[8,4],[125,-1]],[[12,107],[95,104]]],
    T:[[[0,0],[132,-2]],[[69,5],[60,234]]],
    E:[[[117,0],[6,6],[8,234],[135,231]],[[8,115],[99,110]]],
    R:[[[8,239],[10,2],[76,-2],[114,16],[119,71],[83,100],[24,105]],[[65,111],[137,232]]],
    B:[[[7,238],[9,2],[76,0],[110,16],[111,69],[82,105],[16,109]],[[62,107],[109,120],[128,158],[117,204],[91,231],[5,237]]]
  }
  function paintLines(line) {
    let seed=173
    const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    const result=[]
    for(const [i,ch] of Array.from(line).entries()) {
      const glyph=[]
      for(const points of letters[ch]) {
        const path=new Path2D()
        // Taper each individual bristle at the end of a stroke.
        for(let b=0;b<26;b++) {
          let theta=rand()*tau, r=22*Math.sqrt(rand())
          const ox=204*i+Math.cos(theta)*r, oy=Math.sin(theta)*r
          for(const [j,[x,y]] of points.entries()) {
            const end=j===points.length-1 || !j
            const dx=ox+x+rand()*3, dy=oy+y+rand()*(end?15:4)
            if(!j)path.moveTo(dx,dy)
            else path.lineTo(dx,dy)
          }
        }
        glyph.push(path)
      }
      result.push(glyph)
    }
    return result
  }
  ;(window.MotionStudies ??= Object.create(null)).afterbeat=function(g) {
    const words=['AFTER','BEAT'].map(paintLines)
    const record=document.createElement('canvas')
    record.width=record.height=1152
    const r=record.getContext('2d')
    const circle=(c,x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill()}
    const line=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
    const fill=(d,col)=>{g.fillStyle=col;g.fill(new Path2D(d))}
    r.translate(576,576)
    circle(r,0,0,572,black)
    for(let i=0;i<115;i++) {
      const radius=188+i*3.23
      r.beginPath();r.arc(0,0,radius,0,tau)
      r.strokeStyle=i%24===5?'#635766':'#312934'
      r.lineWidth=i%24===5?3:1;r.stroke()
    }
    for(let k=0;k<40;k++) {
      const a=k*2.317
      r.beginPath();r.arc(0,0,225+(k*67)%314,a,a+.08+Math.abs(Math.cos(a*.2))*.45)
      r.strokeStyle=k%5?'#655971':'#beb09c';r.lineWidth=k%7===2?3:1.5;r.stroke()
    }
    circle(r,0,0,182,pink)
    r.fillStyle=black;r.fill(new Path2D('M-161 -76L-30 -54L-152 -102L-115 -137L-14 -73L-69 -168L-12 -180L4 -92L49 -174L94 -155L22 -49L135 -115L160 -72L46 -23L177 -26L175 16L39 10L161 77L126 120L5 41L90 154L52 169L-16 52L-8 178L-56 169L-45 43L-124 122L-153 89L-72 30L-177 45L-175 -12L-73 -6Z'))
    circle(r,0,0,47,ice);circle(r,0,0,16,black)
    let seed=33
    const rand=()=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296}
    const dust=document.createElement('canvas')
    dust.width=800;dust.height=560
    const d=dust.getContext('2d')
    for(let i=0;i<18000;i++){
      d.fillStyle=rand()>.5?'#fffbda45':'#15112048'
      d.fillRect(rand()*800,rand()*560,rand()*2+.25,rand()*.9+.4)
    }
    const fibre=g.createPattern(dust,'repeat')
    const marks=Array.from({length:57},(_,j)=>[rand()*tau,410+rand()*172,rand()*142,1+rand()*16,[pink,ice,blue,lime][j%4]])
    return (time,view=0)=>{
      const t=Math.round(time*72)/72, beat=t*12
      const phase=beat%1, hit=Math.pow(1-phase,3)*(1-ease((t-.85)/.14))
      const swell=ease(t/.32)
      const gap=11+(1+view)*14
      g.fillStyle=blue;g.fillRect(0,0,1920,1080)
      g.save()
      g.translate(965+395*swell,537+Math.sin(t*12)*20)
      const size=1.45-.505*swell+.03*hit
      g.scale(size,size)
      g.save()
      g.rotate(beat*.465)
      g.drawImage(record,-576,-576)
      g.restore()
      g.lineCap='round'
      for(const [a,z,l,w,col] of marks) {
        const angle=a+.14*Math.sin(beat*.8+a*8)
        const start=z+hit*48*Math.cos(a*10)
        const end=start+(26+l)*(.7+.25*view+.72*hit)
        g.strokeStyle=col;g.lineWidth=w
        g.beginPath();g.moveTo(Math.cos(angle)*start,Math.sin(angle)*start)
        g.lineTo(Math.cos(angle+.016)*end,Math.sin(angle+.016)*end);g.stroke()
      }
      g.restore()
      g.save()
      g.translate(1822,138)
      g.rotate(-.98+.91*ease((t-.045)/.22)+.028*Math.sin(beat*1.8))
      line(g,'M0 0V374Q2 429 -40 482L-136 596',black,56)
      line(g,'M0 0V374Q2 429 -40 482L-136 596',ice,31)
      circle(g,0,0,83,black);circle(g,0,0,53,ice);circle(g,0,0,15,black)
      fill('M-57 523L-174 697L-255 645L-137 472Z',black)
      fill('M-75 529L-180 672L-232 637L-128 495Z',lime)
      line(g,'M-136 547L-110 565M-152 572L-127 590',black,8)
      g.restore()
      g.save()
      g.translate(219,274);g.rotate(-.119)
      g.transform(1,0,-.168,1,0,0)
      g.lineJoin='round';g.lineCap='square'
      for(let copy=3;copy>=0;copy--){
        const colour=[ice,black,pink,lime][copy]
        g.save()
        g.translate(copy*gap*.73,copy*gap)
        for(let row=0;row<2;row++){
          g.save()
          g.translate(row ? 75 : 0,row*333)
          g.scale(row ? 1.17 : .93,1.11)
          for(const [j,paths] of words[row].entries()){
            const p=clamp((t-.084-.026*j-.195*row-(.012+.005*view)*copy)/.185)
            if(p===0) continue
            const rise=1-(1-p)**3
            g.save()
            g.translate(204*j+65,(1-rise)*520+hit*Math.sin(j+row*2)*20+114)
            g.rotate((1-rise)*(j%2?.51:-.69)+.028*Math.sin(beat*1.03+j))
            g.scale(rise,Math.max(.01,rise+.19*Math.sin(p*Math.PI*2)))
            g.translate(-204*j-65,-114)
            g.strokeStyle=colour;g.lineWidth=11
            for(const path of paths)g.stroke(path)
            g.restore()
          }
          g.restore()
        }
        g.restore()
      }
      g.restore()
      // Needle trace, drawn in one continuous gesture across the record.
      const end=ease((t-.57)/.24)
      if(end>0) {
        for(let k=2;k>=0;k--) {
          g.beginPath()
          for(let j=0;j<=240*end;j++){
            const f=j/240, amp=Math.sin(Math.PI*f)*(.65+.35*Math.cos(tau*(2*f-t)))
            const y=771+Math.sin(f*tau*5+beat*.62)*amp*(146+hit*111)+(1-f)*210+k*gap
            g.lineTo(813+810*f,y)
          }
          g.strokeStyle=[ice,pink,lime][k];g.lineWidth=10+k*2;g.stroke()
        }
      }
      g.fillStyle=fibre;g.fillRect(0,0,1920,1080)
    }
  }

  // Opt in separately for each visit. The renderer and the instrument use
  // the same 12 hits and the same delay between the four impressions.
  window.MotionStudies.afterbeat.sound = (play, start) => {
    if (!window.AudioContext) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'beat-audio'
    play.after(button)
    let context, bus, last = -1, enabled = false
    const label = () => {
      button.setAttribute('aria-pressed',String(enabled))
      button.title = enabled ? 'Mute Afterbeat' : 'Play with sound'
      button.setAttribute('aria-label',button.title)
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/>' +
        '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="' +
        (enabled ? 'M15 8q4 4 0 8M18 5q7 7 0 14' : 'M16 9l6 6m-6 0 6-6') + '"/></svg>'
    }
    function stop() {
      if (bus) { bus.disconnect(); bus = null }
      last = -1
    }
    label()
    button.onclick = async () => {
      enabled = !enabled
      label()
      if (!enabled) { stop(); return }
      try {
        context ??= new AudioContext()
        await context.resume()
        if (enabled && button.isConnected) start()
      } catch {
        enabled = false
        label()
        button.title = 'Sound unavailable'
        button.disabled = true
      }
    }
    return {
      beat(t,view) {
        const n = Math.floor(Math.round(t*72)/6)
        if (!enabled || context?.state !== 'running' || n===last || n>=12) return
        last = n
        if (!bus) {
          bus = context.createGain()
          bus.connect(context.destination)
        }
        const now = context.currentTime
        const base = [146.83,220,293.66,369.99,246.94,329.63][n%6]
        for (let i=0;i<4;i++) {
          const at = now+i*(.012+.005*view)*6
          const voice = context.createOscillator()
          const amp = context.createGain()
          voice.type = i ? 'sine' : 'triangle'
          voice.frequency.value = base*(i ? 2 : 1)
          amp.gain.setValueAtTime(0,at)
          amp.gain.linearRampToValueAtTime(.125*.56**i,at+.004)
          amp.gain.exponentialRampToValueAtTime(.0001,at+.16)
          voice.connect(amp).connect(bus)
          voice.start(at);voice.stop(at+.18)
        }
      },
      stop,
      destroy() {
        enabled = false
        stop()
        if (context && context.state!=='closed') context.close()
      }
    }
  }
})()
