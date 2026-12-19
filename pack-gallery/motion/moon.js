// A travelling camera moves between cut paper planes. A crane's primaries
// flex behind the wrist, so the wing tip lags each change of direction.
;(() => {
  const tau=Math.PI*2, dark='#191625', bone='#fff2cd'
  const limit=n=>Math.min(1,Math.max(0,n))
  function crane(c,x,y,size,beat,turn,bank) {
    c.save()
    c.translate(x,y);c.scale(size,size);c.rotate(bank)
    function ink(d,col) {c.fillStyle=col;c.fill(new Path2D(d))}
    function wing(side) {
      const far=side<0
      // Section positions run along the arm. Past the wrist, the leading
      // edge bends back and the flight feathers overlap into a single fan.
      function point(span,chord) {
        const bend=Math.sin(Math.PI*span)
        const phase=beat-.56*span-.12*chord
        const a=span*(far?.94:1)
        const flap=Math.cos(phase)
        const x=61+56*bend-side*turn*a*147-28*span*span
        const y=-13-272*a*flap-54*bend+side*34*a
        const width=164+74*bend-37*a
        return [x-width*chord,y+(10+48*span*flap)*chord]
      }
      function skin(from,to,front,back,color) {
        c.beginPath()
        for(let i=0;i<=12;i++) c.lineTo(...point(from+(to-from)*i/12,front))
        for(let i=12;i>=0;i--) c.lineTo(...point(from+(to-from)*i/12,back))
        c.closePath();c.fillStyle=color;c.fill()
      }
      skin(.02,.85,0,1,dark)
      for(let j=8;j>=0;j--) {
        const f=j/8
        const tip=point(1.09-.23*f-.08*f*f,f*1.45)
        const a=point(.72,.91*f-.04), b=point(.69,.91*f+.18)
        const sign=Math.sign(tip[1]-a[1])
        c.beginPath();c.moveTo(...a)
        c.quadraticCurveTo(tip[0]+20,tip[1]-sign*37,...tip)
        c.quadraticCurveTo(tip[0]-16,tip[1]-sign*33,...b)
        c.closePath();c.fillStyle=j%3===0?'#292033':dark;c.fill()
      }
      skin(0,.78,0,.75,far?'#e3be9c':'#fff6df')
      for(let j=0;j<10;j++) {
        const s=j*.07
        const p=point(s,.28), q=point(s+.054,.92), b=point(s+.105,.41)
        c.beginPath();c.moveTo(...p);c.quadraticCurveTo(q[0]-25,q[1]+12,...q)
        c.quadraticCurveTo(q[0]-9,q[1]-18,...b);c.closePath()
        c.fillStyle=far?(j%2?'#d8b390':'#e5c2a0'):(j%2?'#f0dabe':'#fff1d5');c.fill()
      }
    }
    wing(-1)
    // Legs trail behind a straight neck, with toes extending from the ankle.
    ink('M-92 11L-260 34L-331 40L-345 34L-331 44L-351 50L-324 48L-254 42L-77 24Z',dark)
    ink('M-94 20L-242 53L-318 61L-337 58L-320 67L-341 74L-312 68L-239 60L-80 33Z',dark)
    ink('M-35 -33L-191 -9L-239 16L-182 11L-220 32L-110 31L-44 18Z',dark)
    ink('M-184 12Q-90 -30 -45 -30Q59 -45 131 -16Q242 1 324 -25L344 -14Q246 13 143 18Q97 27 70 38Q-9 71 -184 12Z',bone)
    ink('M37 27Q117 -17 211 -9Q263 -6 318 -30L346 -7Q202 19 106 21Q77 22 37 27Z',dark)
    ink('M240 -6Q279 -14 313 -30Q330 -46 354 -27L376 -18L344 -15Q330 -3 310 -9Z',bone)
    ink('M310 -28Q328 -45 351 -30L346 -24L320 -23Z','#d6261b')
    ink('M332 -19L361 -22L452 -14L361 -11Z',dark)
    c.beginPath();c.fillStyle=dark;c.arc(341,-21,4,0,tau);c.fill()
    wing(1)
    c.restore()
  }
  ;(window.MotionStudies ??= Object.create(null)).moon=function(g) {
    let seed=6405
    const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    const sky=g.createLinearGradient(0,0,0,1060)
    sky.addColorStop(0,'#8f253a');sky.addColorStop(.49,'#df5743')
    sky.addColorStop(1,'#ffad57')
    const dust=document.createElement('canvas')
    dust.width=600;dust.height=600
    const d=dust.getContext('2d')
    const pixels=d.createImageData(600,600)
    for(let i=0;i<pixels.data.length;i+=4) {
      const n=rand()
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=n<.54?12:253
      pixels.data[i+3]=Math.abs(.5-n)*50
    }
    d.putImageData(pixels,0,0)
    for(let k=0;k<1800;k++) {
      const x=600*rand(), y=600*rand()
      d.fillStyle=k%3?'#fff0cd16':'#29103020';d.fillRect(x,y,rand()*11,1)
    }
    const fibre=g.createPattern(dust,'repeat')
    const ridges=['#c04644','#9b3341','#68253b','#3d1e32','#201826'].map((color,i)=>{
      const path=new Path2D()
      path.moveTo(-2100,2200)
      let run=0
      for(let x=-2100;x<=4200;x+=7) {
        const a=x/335+i*1.5
        run=run*.87+(rand()-.5)*14
        const y=688+i*74-Math.sin(a)*83+Math.sin(2.6*a+1)*61+Math.sin(a*6)*17+run
        const h=rand()**3*(6+i*7)
        path.lineTo(x,y);path.lineTo(x+3,y-h);path.lineTo(x+5,y-h*.14)
      }
      path.lineTo(4200,2200);path.closePath()
      return {color,path}
    })
    function bamboo() {
      const path=new Path2D()
      for(let i=0;i<7;i++) {
        const x=i*67-135
        const offset=rand()*348-87
        const X=y=>x+offset*(1-y/1130)+Math.sin(i+2*y/1800)*80
        const w=16+rand()*24
        for(let y=-600;y<1730;y+=216) {
          const a=X(y),b=X(y+213)
          path.moveTo(a-w,y+4);path.lineTo(a+w,y+4);path.lineTo(b+w*.94,y+214);path.lineTo(b-w*.94,y+214);path.closePath()
          path.rect(a-w-4,y-3,w*2+8,6)
          if(rand()>.64) continue
          const dir=i%2?-1:1
          const end=a+(130+rand()*203)*dir, ey=y-rand()*234
          path.moveTo(a,y+5);path.quadraticCurveTo(a+dir*85,y-88,end,ey)
          path.quadraticCurveTo(a+dir*91,y-80,a,y+12);path.closePath()
          for(let j=0;j<13;j++) {
            const k=(j+2)/15
            const xx=(1-k)**2*a+2*k*(1-k)*(a+dir*85)+k*k*end
            const yy=(1-k)**2*y+2*k*(1-k)*(y-88)+k*k*ey
            const dx=dir*(40+rand()*129),dy=(j%3===1?-1:1)*(36+rand()*90)
            path.moveTo(xx,yy)
            path.quadraticCurveTo(xx+dx*.31,yy+dy*.4-42,xx+dx,yy+dy)
            path.quadraticCurveTo(xx+dx*.18,yy+dy*.43-2,xx,yy)
            path.closePath()
          }
        }
      }
      return path
    }
    const bambooL=bamboo(), bambooR=bamboo()
    const flecks=Array.from({length:91},()=>[rand()*2340,rand()*1250,rand()*2.5,rand()*tau])
    return function draw(t,view=0) {
      const u=limit(t/.97), travel=u*u*(3-2*u)
      const slide=237*view+108*Math.sin(tau*travel*.89)
      g.fillStyle=sky;g.fillRect(0,0,1920,1080)
      g.save()
      const moonX=1295-travel*85-slide*.09
      g.fillStyle='#ffdf9f'
      g.beginPath();g.arc(moonX,409,277+71*travel,0,tau);g.fill()
      for(const [i,ridge] of ridges.entries()) {
        const z=1/(1-travel*(i+1)*.052)
        g.save();g.translate(960-slide*(i+1)*.105,540)
        g.scale(z,z);g.translate(-960-(i+1)*travel*43,-540)
        g.fillStyle=ridge.color;g.fill(ridge.path)
        g.restore()
      }
      // A few distant birds give the approaching crane a scale reference.
      for(let k=0;k<4;k++) {
        const x=54+travel*356+k*110-slide*.22
        crane(g,x,175+Math.cos(k)*58-travel*44,.095+.041*(k%2),tau*2.4*travel+k*.6,.55,.014)
      }
      for(const [x,y,r,a] of flecks) {
        g.fillStyle='#ffe4a36e';g.beginPath()
        g.ellipse((x+2360-travel*364+Math.cos(a+travel*6)*67)%2340,y-travel*170,4*r,r,a+t*4,0,tau);g.fill()
      }
      const flap=3*tau*(.68*u+.32*travel)+.53
      const size=.52+.62*travel
      crane(g,531+travel*452-slide*.68,563+Math.sin(flap-.68)*24-36*travel,
        size,flap,.91+.16*Math.sin(tau*u),-.094+.044*Math.sin(tau*u))
      for(const [i,shape] of [bambooL,bambooR].entries()) {
        const side=i?-1:1
        const z=1/(1-.41*travel)
        const x=(i?1920:0)+side*(7-Math.sqrt(travel)*835)-slide*.73
        g.save();g.translate(x,540);g.scale(side*z,z);g.translate(0,-540)
        g.fillStyle=dark;g.fill(shape);g.restore()
      }
      g.fillStyle=fibre;g.fillRect(0,0,1920,1080)
      g.restore()
    }
  }
})()
