// Six purpose-drawn linocuts. Each print turns about its own vertical axis.
;(() => {
  const W = 648, H = 842, ink = '#10262a', paper = '#fff5d8'
  const titles = ['Sundial', 'Reed bank', 'East Cape', 'Blue hour', 'Salt wind', 'Heatwave']
  const palette = [
    ['#ffb23e','#e74827','#0c615c','#053338'],
    ['#a9c7aa','#f96235','#137670','#172d44'],
    ['#ff693a','#ffda73','#08737d','#103335'],
    ['#2f459a','#c4dddb','#162262','#091641'],
    ['#f5b7ae','#fff1c2','#255bc0','#142d66'],
    ['#ffd997','#ec5233','#ab2726','#391a32']
  ]
  const smooth = n => { n = Math.max(0, Math.min(1, n)); return n*n*(3-2*n) }

  function print(i) {
    const card = document.createElement('canvas')
    card.width = W; card.height = H
    const g = card.getContext('2d')
    const [sky,sun,blue,night] = palette[i]
    const rect = (x,y,w,h,c) => { g.fillStyle=c; g.fillRect(x,y,w,h) }
    const path = (d,c) => { g.fillStyle=c; g.fill(new Path2D(d)) }
    function disk(x,y,r,c) {
      g.fillStyle = c; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill()
    }
    let seed=3712+i
    function rand() { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 }
    rect(0,0,W,H,paper)
    g.save()
    g.beginPath(); g.rect(22,22,W-44,668); g.clip()
    rect(0,0,W,704,sky)
    const px = [215,428,445,304,212,409][i], py = [240,256,263,218,318,307][i]
    disk(px,py,i===3 ? 124 : 160,sun)
    if (i===3) {
      disk(px-52,py-32,121,sky)
      for(let j=0;j<62;j++) disk(rand()*W,rand()*330,rand()*2+.4,paper)
    }
    for (let n=0;n<4;n++) {
      const y=392+n*28
      g.beginPath();g.moveTo(-5,570)
      for(let x=0;x<700;x+=6) {
        const h=25+19*Math.sin(x*.012+n+i)+14*Math.sin(x*.024+n*3)+8*Math.sin(x*.052+i*2)
        g.lineTo(x,y-h*(i===4 ? .5 : 1.25)-rand()*4)
      }
      g.lineTo(700,570);g.closePath();g.fillStyle=n%2 ? night : blue;g.globalAlpha=.38+n*.15;g.fill()
    }
    g.globalAlpha=1
    rect(0,471,W,240,blue);rect(0,471,W,3,paper)
    for(let n=0;n<295;n++) {
      const x=rand()*W,y=480+rand()*225
      const lit=Math.abs(x-px)<rand()*(48+(y-480)*.42)
      g.globalAlpha=lit?.92:.28
      rect(x,y,5+rand()*43,1+rand()*4,lit ? sun : n%3 ? paper : night)
    }
    g.globalAlpha=1
    function bird(x,y,k) {
      g.save();g.translate(x,y);g.scale(k,k)
      path('M-45 -12 Q-15 -19 0 1 Q8 -13 42 -19 Q11 -6 0 13 Q-16 -6 -45 -12Z',i===3 ? paper : night)
      g.restore()
    }
    if(i===0 || i===4) {
      // A lateen sail and its broken reflection.
      g.save(); g.translate(i===0?323:426,533); g.scale(i===0?1.18:.92,i===0?1.18:.92)
      path('M-153 0 Q-70 12 148 -8 L108 17 L-131 24Z',night)
      rect(-8,-298,6,317,night)
      path('M-17 -291 Q-111 -166 -166 -18 Q-103 -8 -17 -16Z',paper)
      path('M8 -238 Q75 -84 140 -22 L6 -17Z',i===0 ? '#d8371f' : paper)
      path('M-5 -300 L57 -280 L-5 -271Z','#f04725')
      for(let k=0;k<9;k++)rect(-114+rand()*71,29+k*8,42+rand()*109,4,night)
      g.restore()
      if(i===4) {
        path('M0 0H370Q191 55 75 320L0 585Z',night)
        path('M0 541Q117 561 304 695H0Z',night)
      }
    } else if (i===2) {
      path('M-10 461 L38 398 L156 393 L245 369 L351 415 L393 491 L497 520 L510 565 L339 551 L184 611 L0 604Z',night)
      path('M0 445L118 416L184 423L277 403L342 438L103 475L0 532Z',blue)
      path('M170 399L196 171L242 171L269 399Z',paper)
      path('M221 386L227 171L242 171L269 399Z','#ecab68')
      path('M189 239L249 239L255 288L182 288ZM177 340L261 340L266 370L173 370Z','#e43824')
      rect(181,165,79,16,night);rect(193,121,54,44,night);rect(205,128,28,32,sun)
      path('M178 120L220 92L262 120Z',night);rect(218,72,4,42,night)
      rect(203,367,20,32,night);rect(211,210,10,21,night);rect(211,306,10,21,night)
      path('M65 413V366L114 340L165 366V405Z',paper)
      path('M53 365L112 329L171 365Z','#df4221');rect(93,384,18,26,night)
    } else if(i===3) {
      for(let j=0;j<18;j++) {
        const x=j*36, y=300+rand()*119
        rect(x,y,39,167,night)
        for(let v=0;v<8;v++)for(let h=0;h<3;h++)if(rand()>.56)rect(x+4+h*11,y+8+v*20,6,9,'#ffbe59')
      }
      g.strokeStyle=paper;g.lineWidth=5
      g.stroke(new Path2D('M-5 304 Q190 568 364 280 Q493 477 690 401'))
      for(let k=1;k<17;k++) {
        const s=k/17, a=1-s
        const lh=304*a*a+1136*s*a+280*s*s, rh=280*a*a+954*s*a+401*s*s
        rect(-5*a*a+380*s*a+364*s*s,lh,2,448-lh,paper)
        rect(364*a*a+986*s*a+690*s*s,rh,2,448-rh,paper)
      }
      rect(349,253,22,329,night);rect(0,448,646,18,night)
      for(let x=0;x<648;x+=36)rect(x,448,7,5,sun)
    } else if(i===5) {
      path('M0 451L115 182L193 261L233 251L361 454Z',night)
      path('M182 475L370 125L471 296L550 290L685 470Z',blue)
      path('M370 125L444 355L389 303L275 440Z',night)
      path('M115 182L131 217L117 202L98 226Z M370 125L406 184L363 173L327 204Z',paper)
    }
    for(let k=0;k<4;k++)bird((i===2?378:73)+k*48,142+Math.sin(k)*29+i*4,.36+rand()*.43)
    // Cut black silhouettes, with individual stems above the foreground rock.
    path('M-10 617Q103 636 151 667L318 675Q471 602 666 568V716H-10Z',night)
    for(let j=0;j<46;j++) {
      const x=rand()>.5?rand()*155:535+rand()*120
      const top=656-(i===1?388:83)*rand()-(x>532?47:0)
      const u=(x<314?1:-1)*(rand()*63+6)
      path('M'+x+' 700 Q'+x+' '+top+' '+(x+u)+' '+top+' Q'+(x+3)+' '+(top+55)+' '+(x+7)+' 700Z',night)
    }
    g.restore()
    g.fillStyle=ink; g.font='italic 86px Georgia';g.letterSpacing='-4px'
    g.fillText(titles[i],28,790,446)
    g.letterSpacing='1px';g.font='600 17px "Geist Mono", monospace'
    g.fillText('ISLAND MAIL',501,737)
    rect(503,750,118,2,ink)
    g.fillText('0'+(i+1)+' / 06',509,785)
    // Tiny pinholes and fibre stay registered to each sheet when it turns.
    const pixels=g.getImageData(0,0,W,H)
    for(let j=0;j<pixels.data.length;j+=4) {
      const v=(rand()-.5)*24+(rand()>.996?32:0)
      for(let c=0;c<3;c++)pixels.data[j+c]+=v
    }
    g.putImageData(pixels,0,0)
    return card
  }

  let cards
  ;(window.MotionStudies ??= Object.create(null)).postcards = function (ctx) {
    cards ??= titles.map((_,i)=>print(i))
    const bg=ctx.createLinearGradient(0,0,1720,1080)
    bg.addColorStop(0,'#ddd6c5');bg.addColorStop(1,'#a6af9b')
    const index=[0,-.04,.035,-.022,.02,-.055]
    function feather(shade) {
      for (const [position,alpha] of [[0,.31],[.26,.19],[.5,.08],[.74,.018],[1,0]])
        shade.addColorStop(position,'rgba(33,24,9,'+alpha+')')
      return shade
    }
    const edge=feather(ctx.createLinearGradient(0,0,0,-55))
    const corner=feather(ctx.createRadialGradient(0,0,0,0,0,55))
    function shadeEdges(pts) {
      // A soft strip along each projected edge and a matching arc at the
      // corner. Nothing behind the opaque centre needs a blur.
      ctx.beginPath()
      for(const [x,y] of pts)ctx.lineTo(x+10,y+21)
      ctx.closePath();ctx.fillStyle='rgba(33,24,9,.31)';ctx.fill()
      for (let i=0;i<4;i++) {
        const [x,y]=pts[i], [u,v]=pts[(i+1)%4], [a,b]=pts[(i+3)%4]
        const angle=Math.atan2(v-y,u-x)
        const previous=Math.atan2(y-b,x-a)
        ctx.save();ctx.translate(x+10,y+21)
        ctx.beginPath();ctx.moveTo(0,0)
        ctx.arc(0,0,55,previous-Math.PI/2,angle-Math.PI/2)
        ctx.fillStyle=corner;ctx.fill()
        ctx.rotate(angle)
        ctx.fillStyle=edge;ctx.fillRect(0,-55,Math.hypot(u-x,v-y),55)
        ctx.restore()
      }
    }
    function sheet(img,x,y,depth,yaw,tilt,size,playing) {
      const f=1660, c=Math.cos(yaw), s=Math.sin(yaw)
      function project(u) {
        const d=(u-.5)*W*size
        const ratio=f/(f+depth-d*s)
        return [d*c*ratio, H*.5*size*ratio]
      }
      const [l,a]=project(0),[r,b]=project(1)
      if (playing && (x+r+120<0 || x+l-120>1920)) return
      ctx.save();ctx.translate(x,y);ctx.rotate(tilt)
      if (playing) shadeEdges([[l,-a],[r,-b],[r,b],[l,a]])
      const outline = new Path2D()
      outline.moveTo(l,-a);outline.lineTo(r,-b);outline.lineTo(r,b);outline.lineTo(l,a);outline.closePath()
      if (!playing) {
        ctx.shadowColor='rgba(33,24,9,.38)';ctx.shadowOffsetY=20;ctx.shadowOffsetX=7;ctx.shadowBlur=30
      }
      ctx.fillStyle=playing?paper:'#7d6e4e';ctx.fill(outline)
      ctx.shadowColor='transparent';ctx.lineWidth=5;ctx.strokeStyle='#e1cc9d';ctx.stroke(outline)
      if(!playing)ctx.clip(outline)
      const N=Math.max(1,Math.ceil(Math.abs(s)*(playing?32:100)))
      for(let j=0;j<N;j++) {
        const [sx,h]=project(j/N), [ex,v]=project((j+1)/N)
        const height=(h+v)/2
        const inset=playing && N>1 ? 10 : 0
        const edgeHeight=height*(1-inset*2/H)
        ctx.drawImage(img,W*j/N,inset,W/N+.5,H-inset*2,sx,-edgeHeight,ex-sx+.9,2*edgeHeight)
      }
      if(playing && N>1) {
        for(const dir of [-1,1]) {
          const rim=dir*(1-43/H)
          ctx.beginPath();ctx.moveTo(l,dir*a);ctx.lineTo(r,dir*b)
          ctx.lineTo(r,rim*b);ctx.lineTo(l,rim*a);ctx.closePath()
          ctx.fillStyle=paper;ctx.fill()
        }
      }
      if(Math.abs(yaw)>.01) {
        const light=ctx.createLinearGradient(l,0,r,0)
        light.addColorStop(0,'rgba(13,30,32,'+(Math.abs(s)*.38)+')')
        light.addColorStop(1,'rgba(255,245,229,'+(Math.abs(s)*.17)+')')
        ctx.fillStyle=light
        if (playing) ctx.fill(outline)
        else ctx.fillRect(l,-Math.max(a,b),r-l,Math.max(a,b)*2)
      }
      ctx.restore()
    }
    return function draw(t,view=0,playing=false) {
      ctx.fillStyle=bg;ctx.fillRect(0,0,1920,1080)
      const pull=smooth(t/.32), spread=smooth((t-.26)/.34), settle=smooth((t-.62)/.32)
      const focus=2-1.48*Math.sin(Math.PI*smooth((t-.3)/.54))+(view<0?2:3)*view
      const size=2.31-1.53*pull+.19*settle
      const planes=cards.map((img,i)=>{
        const d=i-focus, dist=Math.abs(d)
        const angle=Math.tanh(d*1.5)
        const x=960+(1-spread)*d*19+spread*(angle*326+d*279)
        const y=536+252*(1-pull)+(1-spread)*dist*11+spread*dist*15
        return {img,x,y,depth:dist*(9+spread*218),yaw:-angle*spread*.69,
          tilt:(1-spread)*(d*.086-.135)+index[i]*spread-.035*angle*spread,size}
      })
      for(const p of planes.sort((a,b)=>b.depth-a.depth))sheet(p.img,p.x,p.y,p.depth,p.yaw,p.tilt,p.size,playing)
    }
  }
})()
