;(() => {
  (window.MotionStudies ??= Object.create(null)).studio = function (ctx, word) {
    const PI = Math.PI, { sin, cos } = Math
    const ink = '#24241f', red = '#e8431b', cream = '#fff1cc', dark = '#171d1b'
    const smooth = (t, a, b) => {
      const x = Math.max(0, Math.min(1, (t - a) / (b - a)))
      return x * x * (3 - 2 * x)
    }
    let seed = 57
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    function texture(w, h, scale, paint) {
      const canvas = document.createElement('canvas')
      canvas.width = w * scale
      canvas.height = h * scale
      const g = canvas.getContext('2d')
      g.scale(scale, scale)
      paint(g)
      return canvas
    }
    function rect(g, x, y, w, h, color, r = 0) {
      g.fillStyle = color
      if (!r) return g.fillRect(x, y, w, h)
      g.beginPath()
      g.roundRect(x, y, w, h, r)
      g.fill()
    }
    function dot(g, x, y, r, color) {
      g.fillStyle = color
      g.beginPath()
      g.arc(x, y, r, 0, PI * 2)
      g.fill()
    }
    function path(g, pts, color, width = 1, fill) {
      g.beginPath()
      for (const [x, y] of pts) g.lineTo(x, y)
      if (fill) {
        g.fillStyle = fill
        g.closePath()
        g.fill()
      }
      if (width) {
        g.strokeStyle = color
        g.lineWidth = width
        g.stroke()
      }
    }
    function gradient(g, x, y, u, v, ...colors) {
      const gr = g.createLinearGradient(x, y, u, v)
      colors.forEach((color, i) => gr.addColorStop(i / (colors.length - 1), color))
      return gr
    }
    function glow(g, x, y, w, h, color) {
      g.save()
      g.translate(x, y)
      g.scale(w, h)
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1)
      gr.addColorStop(0, color)
      gr.addColorStop(1, 'rgba(69,33,10,0)')
      rect(g, -1, -1, 2, 2, gr)
      g.restore()
    }
    function label(g, text, x, y, size, color, weight = 500, family = 'Geist Mono', align = 'left') {
      g.fillStyle = color
      g.font = weight + ' ' + size + 'px "' + family + '"'
      g.textAlign = align
      g.fillText(text, x, y)
    }
    function fleck(g, w, h, n) {
      for (let i = 0; i < n; i++)
        rect(g, rand() * w, rand() * h, .9, .9, i % 2 ? '#fff7d42b' : '#20120124')
    }

    // The floor, walls and instrument faces share one centimetre grid.
    const paper = texture(1920, 1080, 1, g => {
      rect(g, 0, 0, 1920, 1080, gradient(g, 0, 0, 1500, 1350, '#faf8ee', '#f4f0e3', '#e7decb'))
      for (let x = 0; x < 1920; x += 32) rect(g, x, 0, 1, 1080, '#604a3010')
      for (let y = 0; y < 1080; y += 32) rect(g, 0, y, 1920, 1, '#604a3010')
      fleck(g, 1920, 1080, 88000)
    })
    const floor = texture(600, 420, 2, g => {
      rect(g, 0, 0, 600, 420, '#aa724a')
      for (let y = 0; y < 420; y += 15) {
        for (let x = -150 * rand(); x < 600; x += 155) {
          rect(g, x, y, 154.4, 14.4, ['#cb935d', '#dba369', '#e2b47d', '#dca970'][Math.floor(rand()*4)])
          for (let k = 0; k < 22; k++)
            rect(g, x + rand() * 80, y + rand() * 14, rand() * 74, .5, k % 2 ? '#6c311826' : '#fff2b435')
        }
      }
      path(g, [[-5,195],[245,0],[600,0],[600,65],[140,420],[0,420]], '', 0, '#63372433')
      for (let k = 0; k < 3; k++)
        path(g, [[600,90+k*87],[600,165+k*87],[272+k*111,420],[177+k*111,420]], '', 0, '#fff6b655')
      rect(g, 0, 0, 600, 70, gradient(g, 0, 0, 0, 70, '#3b1c0ad9', '#41170300'))
      rect(g, 0, 0, 80, 420, gradient(g, 0, 0, 80, 0, '#351804cc', '#41170300'))
      glow(g, 258, 199, 225, 217, '#44250fbc')
      // A flat woven rug with a stepped border and knotted ends.
      g.translate(126, 89)
      for (let i = 0; i < 292; i += 2) rect(g, i, -6, 1.3, 257 + rand()*3, '#e9cf9c')
      ;['#152827','#ce9b65','#214441','#d59456','#193736'].forEach((c,i) => {
        const d = [0,3,5,16,18][i]
        rect(g, d, d, 292-d*2, 246-d*2, c)
      })
      for (let i = 0; i < 246; i += 2) rect(g, 0, i, 292, .7, '#fff6ae26')
      for (let i = 11; i < 290; i += 10)
        for (const y of [10,236]) path(g, [[i-4,y],[i,y-4],[i+4,y],[i,y+4]], '', 0, '#f2c990')
      for (let i = 20; i < 230; i += 10)
        for (const x of [10,282]) path(g, [[x-4,i],[x,i-4],[x+4,i],[x,i+4]], '', 0, '#f2c990')
      for (let x = 45; x < 290; x += 50)
        for (let y = 43; y < 220; y += 40)
          path(g, [[x-20,y],[x,y-15],[x+20,y],[x,y+15],[x-20,y]], '#c1996245', 1)
      fleck(g, 292, 246, 7200)
    })
    const rear = texture(600, 240, 2, g => {
      rect(g, 0, 0, 600, 240, gradient(g, 0, 0, 0, 240, '#533425', '#211c19'))
      for (let i = 0; i < 600; i += 9) {
        rect(g, i, 0, 6, 240, gradient(g, i, 0, i+6, 0, '#f8cb80', '#ca8044', '#ab6232'))
        rect(g, i+5, 0, 2, 240, '#663418')
      }
      glow(g, 245, 48, 280, 230, '#ffd78b7a')
      rect(g, 0, 0, 65, 240, gradient(g, 0, 0, 65, 0, '#321703aa', '#30120000'))
      rect(g, 0, 199, 600, 41, gradient(g, 0,199,0,240,'#1a0c0000','#201003ba'))
      rect(g, 0, 229, 600, 11, '#362920')
      rect(g, 100, 32, 317, 138, '#371f17ac')
      // Reflections and the lit diffuser in the adjacent live room.
      rect(g, 110, 25, 291, 130, '#37241b')
      rect(g, 114, 29, 283, 122, gradient(g, 0,29,0,151,'#171e1c','#33504a','#1e2925'))
      rect(g, 122, 37, 267, 106, gradient(g, 0,37,0,143,'#0c201f','#344b40','#b46732'))
      for (let i = 0; i < 32; i++) {
        const h = 12 + rand() * 51
        rect(g, 202 + i * 5, 143-h, 3.5, h, '#251f19b0')
      }
      for (const x of [166,310]) {
        glow(g, x, 87, 43, 54, '#ffae4299')
        rect(g, x, 37, 1, 42, dark)
        path(g, [[x-10,84],[x-4,76],[x+4,76],[x+10,84]], '', 0, '#211916')
        rect(g, x-8, 84, 16, 2, cream)
      }
      for (const [x,w] of [[179,32],[216,8],[345,16]])
        path(g, [[x,37],[x+w,37],[x+w-49,143],[x-49,143]], '', 0, '#fff6d71c')
      rect(g, 247, 36, 5, 108, '#152420')
      rect(g, 122, 141, 267, 2, '#f7ba73')
      rect(g, 454, 0, 115, 229, gradient(g,480,0,560,230,'#f55d28','#c33216','#761d0d'))
      label(g, 'STUDIO', 466, 41, 15, cream, 650)
      g.letterSpacing = '-5px'
      label(g, '02', 462, 107, 80, cream, 680, 'Geist')
      fleck(g, 600, 240, 24000)
    })
    const side = texture(420, 240, 2, g => {
      rect(g, 0, 0, 420, 240, gradient(g, 0,0,420,180,'#627a6a','#20413b','#152c29'))
      for (let x = 22; x < 400; x += 98) {
        rect(g,x-9,31,87,139,'#13231fc2')
        rect(g,x-5,27,80,135,'#906135')
        rect(g,x,25,79,135,'#deb372')
        rect(g,x+2,27,75,131,gradient(g,x,25,x+60,158,'#456858','#112522'))
        for (let i = 0; i < 74; i += 4) rect(g,x+3+i,27,1.4,130,'#0a19194a')
      }
      rect(g,0,182,420,58,'#3c261b')
      for (let x = 0; x < 420; x += 8) rect(g,x,182,5,55,'#925031')
      glow(g,188,177,200,61,'#ffc572b0')
      rect(g,0,178,420,3,cream)
      path(g, [[0,0],[141,0],[0,158]], '', 0, '#ffde9940')
      fleck(g,420,240,16000)
    })
    const mixer = texture(222, 56, 3, g => {
      rect(g,0,0,222,56,gradient(g,0,0,0,56,'#303733','#56605a','#282e2b'))
      for (let i = 0; i < 24; i++) {
        const x = 5 + i * 7.3 + Math.floor(i/8)*3
        rect(g,x-3,2,6.5,52,'#f4eac926')
        for (let k = 0; k < 4; k++) {
          dot(g,x,5+k*5,2.2,'#101615')
          dot(g,x,4+k*5,1.45,[red,cream,'#82c2b8','#f5aa40'][k])
        }
        rect(g,x-1.9,24,3.8,3,i%4 ? '#e4c79f' : '#ff461e')
        rect(g,x-.7,30,1.4,21,dark)
        const y = 30 + rand()*16
        rect(g,x-2.2,y+1,4.4,5,dark)
        rect(g,x-2.2,y,4.4,4,cream)
      }
      for (const x of [195,211]) {
        rect(g,x-7,4,14,12,'#f9ba59')
        path(g,[[x,15],[x-3,7]],ink,1.3)
        for (let k = 0; k < 4; k++) dot(g,x,22+k*9,3.5,k===3 ? red : dark)
      }
    })
    const display = texture(106, 45, 3, g => {
      rect(g,0,0,106,45,'#101e1c')
      for (let i=0; i<12; i++) rect(g,i*9,0,.35,45,'#d4fbdf55')
      for (let i=0; i<4; i++) {
        const color = ['#fc8f51','#53c3ac','#edb03b','#9ebd93'][i]
        for (let j=0; j<98; j++) {
          const h = 1 + rand()*7*Math.abs(cos(j*.12+i))
          rect(g,4+j,7+i*10-h/2,.9,h,color)
        }
      }
    })
    const speaker = texture(38, 57, 4, g => {
      rect(g,0,0,38,57,'#151c1d')
      for (const [y,r] of [[14,9],[38,16]]) {
        dot(g,19,y,r,'#47504e')
        dot(g,19,y,r-1,'#070b0c')
        dot(g,19,y,r*.74,y===14 ? '#67706a' : gradient(g,10,29,26,47,'#a96317','#ffdb65'))
        dot(g,19,y,r*.41,'#181c19')
      }
      dot(g,33,5,1.3,'#ffe292')
    })
    const cane = texture(88, 55, 2, g => {
      rect(g,0,0,88,55,'#422e21')
      for (let x=0;x<88;x+=3) rect(g,x,0,1,55,'#cb9762')
      for (let y=0;y<55;y+=3) rect(g,0,y,88,1,'#f7c68280')
      rect(g,35,6,18,6,ink)
      rect(g,38,8,12,1,cream)
    })


    return function draw(t, view = 0) {
      const turn = smooth(t,.10,.83), reveal = smooth(t,.18,.41)
      const walls = smooth(t,.19,.68)
      const light = smooth(t,.59,.89)
      const az = .57*turn + .24*view*(.22+.78*turn) + .09*sin(PI*turn)
      const el = PI/2 - (1.01 + .035*view)*turn
      const ca = cos(az), sa = sin(az), se = sin(el), ce = cos(el)
      const scale = 1.64 - .12*turn - .18*sin(PI*turn) - .055*turn*Math.max(0,-view)
      const artworkOnly = ctx.canvas.dataset.artworkOnly === 'true'
      const cx = artworkOnly ? 960 : 1261, cy = 519 + 110*ce*scale*walls
      function project(x,y,z=0) {
        x -= 300
        y -= 210
        return [cx + scale*(ca*x-sa*y), cy + scale*(se*(sa*x+ca*y)-ce*z)]
      }
      function apply(a,b,c,w,h) {
        ctx.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(c[0]-a[0])/h,(c[1]-a[1])/h,...a)
      }
      function plane(a,b,c,w,h,paint) {
        if (!w || !h) return
        ctx.save()
        apply(a,b,c,w,h)
        paint()
        ctx.restore()
      }
      function fade(alpha, paint) {
        if (alpha <= 0) return
        ctx.save()
        ctx.globalAlpha *= alpha
        paint()
        ctx.restore()
      }
      function ground(paint) {
        plane(project(0,0),project(600,0),project(0,420),600,420,paint)
      }
      let point = project
      function local(x,y,angle,paint) {
        const c = cos(angle), s = sin(angle)
        point = (u,v,z) => project(x+u*c-v*s,y+u*s+v*c,z)
        paint()
        point = project
      }
      function line(points, color, width) {
        path(ctx,points.map(p => point(...p)),color,width*scale)
      }
      function box(x,y,z,w,d,h,top,front,edge) {
        const A = point(x,y,z+h), B = point(x+w,y,z+h)
        const C = point(x+w,y+d,z+h), D = point(x,y+d,z+h)
        // Each exposed edge has its own near face, including rotated furniture.
        const down = h > 0 ? point(x,y,z)[1] - A[1] : 0
        if (down > .02) {
          const side = (a,b,color) => path(ctx,[a,b,[b[0],b[1]+down],[a[0],a[1]+down]],color,.7,color)
          if (C[0] < B[0]) side(B,C,edge)
          else side(D,A,edge)
          if (D[0] < C[0]) side(C,D,front)
          else side(A,B,front)
        }
        path(ctx,[A,B,C,D],top,.7,top)
      }
      function panel(x,y,z,w,h,paint) {
        plane(point(x,y,z+h),point(x+w,y,z+h),point(x,y,z),w,h,paint)
      }
      function topPlane(x,y,z,w,h,paint) {
        plane(point(x,y,z),point(x+w,y,z),point(x,y+h,z),w,h,paint)
      }
      function shadow(x,y,w,d,opacity = .65) {
        glow(ctx,x,y,w,d,'rgba(28,13,4,'+opacity+')')
      }
      ctx.save()
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      ctx.drawImage(paper,0,0)
      fade(1 - reveal*.92, () => {
        ctx.beginPath()
        ctx.rect(662,0,1258,1080)
        ctx.clip()
        ground(() => {
          // The corridor and door swings continue beyond the crop.
          const rule = '#777369'
          function wall(x,y,w,h) {
            rect(ctx,x,y,w,h,rule)
            rect(ctx,x+1,y+1,w-2,h-2,'#ede8db')
            ctx.save()
            ctx.beginPath()
            ctx.rect(x,y,w,h)
            ctx.clip()
            for (let i = -h; i < w; i+=6)
              path(ctx,[[x+i,y+h],[x+i+h,y]],rule,.65)
            ctx.restore()
          }
          function door(x,y,dir,r = 88) {
            path(ctx,[[x,y],[x,y+dir*r]],rule,2)
            ctx.beginPath()
            ctx.arc(x,y,r,0,dir*PI/2,dir<0)
            ctx.lineWidth = .8
            ctx.strokeStyle = rule
            ctx.stroke()
          }
          wall(-62,-350,9,593)
          wall(-62,288,9,141)
          wall(-62,530,9,120)
          wall(-62,146,62,9)
          wall(-62,420,62,9)
          wall(600,-300,10,300)
          wall(610,115,72,10)
          wall(770,115,300,10)
          wall(742,115,10,305)
          wall(610,420,450,9)
          wall(262,-280,10,190)
          wall(262,-90,422,10)
          wall(-62,-90,236,10)
          door(174,-90,-1)
          door(-53,288,-1,45)
          door(682,125,1)
          wall(-12,-12,624,12)
          wall(-12,0,12,432)
          wall(600,0,12,432)
          wall(0,420,26,12)
          wall(114,420,486,12)
          rect(ctx,0,0,600,420,'#fff9e771')
          door(26,420,-1)
          for (const [x,y,w,h] of [[112,46,286,102],[13,158,78,205],[456,33,96,47],[214,203,63,60]]) {
            ctx.strokeStyle = '#726b5f'
            ctx.lineWidth = 1
            ctx.strokeRect(x,y,w,h)
            ctx.strokeRect(x+4,y+4,w-8,h-8)
          }
          ctx.strokeRect(141,84,226,53)
          for (let j=0;j<25;j++) rect(ctx,147+j*8.6,89,.7,42,'#999588')
          for (const x of [124,351]) ctx.strokeRect(x,51,34,26)
          for (const y of [175,258]) ctx.strokeRect(28,y,60,81)
          path(ctx,[[221,215],[221,248],[269,248],[269,215]],rule,2)
          for (let i=0;i<3;i++) {
            const a = 2*PI*i/3
            path(ctx,[[475,345],[475+35*sin(a),345+35*cos(a)]],rule,1.5)
          }
          dot(ctx,475,345,6,ink)
          label(ctx,'Studio 02',265,316,33,ink,680,'Geist','center')
          label(ctx,'Recording room',265,339,13,ink,500,'Geist Mono','center')
          ctx.setLineDash([13,5,2,5])
          path(ctx,[[-31,375],[650,375]],rule,.7)
          ctx.setLineDash([])
          for (const x of [-31,650]) {
            path(ctx,[[x,375],[x,351]],ink,1)
            path(ctx,[[x-5,357],[x+5,357],[x,350]],ink,1,ink)
            label(ctx,'A',x,343,13,ink,600,'Geist Mono','center')
          }
        })
      })
      const route = [[-695,479],[70,479],[70,377],[475,377],[475,345]]
      fade(1-reveal, () => ground(() => {
        ctx.setLineDash([.3,12])
        path(ctx,route,red,3.5)
        ctx.setLineDash([])
        const pos = 720 + 584*smooth(t,0,.25)
        let dist = pos
        for (let i=1; i<route.length; i++) {
          const [x,y] = route[i-1], [u,v] = route[i], len = Math.hypot(u-x,v-y)
          if (dist <= len) {
            const dx = x+(u-x)*dist/len, dy = y+(v-y)*dist/len
            dot(ctx,dx,dy,13,red)
            dot(ctx,dx,dy,12,'#fff8e8')
            dot(ctx,dx,dy,8,red)
            break
          }
          dist -= len
        }
      }))
      function dimension(a,b,offset,text) {
        const theta = Math.atan2(b[1]-a[1],b[0]-a[0])
        const len = Math.hypot(b[0]-a[0],b[1]-a[1])
        ctx.save()
        ctx.translate(...a)
        ctx.rotate(theta)
        for (const x of [0,len]) {
          path(ctx,[[x,9],[x,offset+10]],'#706551',1.1)
          path(ctx,[[x-5,offset+5],[x+5,offset-5]],ink,1.7)
        }
        path(ctx,[[0,offset],[len/2-39,offset]],'#706551')
        path(ctx,[[len/2+39,offset],[len,offset]],'#706551')
        label(ctx,text,len/2,offset+6,19,ink,500,'Geist Mono','center')
        ctx.restore()
      }
      const base = -20*walls
      fade(reveal, () => {
        ground(() => {
          shadow(241,287,458,360,.39)
          shadow(255,245,394,316,.52)
        })
        box(-12,-12,base,624,444,-base,'#ad7249','#bc885e','#82532f')
        box(-12,-12,base,624,444,4*walls,'#ac724b','#6c4730','#553722')
        ground(() => {
          ctx.drawImage(floor,0,0,600,420)
          shadow(224,101,204,105,.87)
          shadow(239,232,86,65,.87)
          shadow(52,254,86,177,.93)
          rect(ctx,6,151,84,212,'#3c180f7a',6)
          rect(ctx,108,47,278,94,'#27180952',5)
          rect(ctx,437,23,108,56,'#2718098c',6)
          for (const x of [121,375]) rect(ctx,x-9,48,26,93,'#23150878')
          path(ctx,[[475,345],[444,295],[497,292]],'#41241461',4)
          shadow(491,71,113,57,.9)
          glow(ctx,510,370,143,91,'#ffd99689')
          shadow(471,345,58,37,.68)
          shadow(405,130,53,56,.63)
          shadow(128,144,53,43,.85)
          shadow(240,246,60,38,.66)
          // The orange route curls around the stand, then runs up the boom.
          ctx.beginPath()
          ctx.moveTo(388,102)
          ctx.bezierCurveTo(464,110,405,234,440,296)
          ctx.bezierCurveTo(476,356,559,233,501,245)
          ctx.bezierCurveTo(441,257,523,336,545,281)
          ctx.bezierCurveTo(561,243,477,309,475,345)
          for (const [c,w] of [['#61280e',4.6],['#fc4d1c',3.1]]) {
            ctx.lineWidth = w
            ctx.strokeStyle = c
            ctx.stroke()
          }
        })
        const H = 240*walls
        if (H > .05) {
          box(-12,-12,0,624,12,H,'#ffe2ab','#ab6e3c','#845332')
          panel(0,0,0,600,H,() => ctx.drawImage(rear,0,0,600,H))
          box(-12,0,0,12,432,H,'#ffeac0','#c4864d','#2e4940')
          plane(project(0,420,H),project(0,0,H),project(0,420),420,H,() => ctx.drawImage(side,0,0,420,H))
          fade(light, () => {
            plane(project(0,420,H),project(0,0,H),project(0,420),420,H,() => {
              glow(ctx,182,H-62,235,39,'#ffb24560')
              rect(ctx,0,H-62,420,2.2,'#fff5c8')
            })
          })
          line([[0,0,H],[612,0,H]],cream,1.4)
          line([[0,0,H],[0,432,H]],cream,1.4)
          box(105,0,78*walls,301,10,7*walls,'#f6be79','#90512c','#583219')
          box(105,0,213*walls,301,10,5*walls,'#f6be79','#90512c','#583219')
          for (const x of [105,401])
            box(x,0,85*walls,5,10,128*walls,'#f6be79','#90512c','#583219')
          fade(light, () => panel(105,11,78*walls,301,141*walls,() => {
            glow(ctx,150,134,170,26,'#ffbc538f')
            rect(ctx,5,130,291,2,'#fff5ac')
          }))
        }
      })


      fade(smooth(t,.27,.46), () => {
        let z = smooth(t,.31,.61)
        const block = (x,y,b,w,d,h,...colors) => box(x,y,b*z,w,d,h*z,...colors)
        const rod = (pts,c,w) => line(pts.map(([x,y,h]) => [x,y,h*z]),c,w)
        const black = ['#454744','#1c211f','#0c1211']
        const walnut = ['#e4a962','#98532b','#66341b']
        const leather = ['#ff9148','#c44317','#9d3015']
        // Valve amp and a coiled instrument lead.
        block(456,33,0,96,47,6,...black)
        block(456,33,6,96,47,71,...black)
        panel(460,80,10*z,88,55*z,() => ctx.drawImage(cane,0,0,88,55*z))
        panel(460,80,66*z,88,8*z,() => {
          rect(ctx,0,0,88,8*z,'#bd8a46')
          for(let i=0; i<9;i++) dot(ctx,6+i*8,4*z,2*z,dark)
          dot(ctx,83,4*z,1.7*z,'#ff4516')
        })
        rod([[491,56,77],[493,56,83],[515,56,83],[517,56,77]],dark,4)
        // Console trestles, walnut cheek blocks and a recessed fader bank.
        z = smooth(t,.32,.66)
        for (const x of [121,375]) {
          block(x,57,0,17,84,6,...black)
          block(x,57,6,17,84,66,...walnut)
        }
        block(112,46,72,286,102,7,...walnut)
        block(112,143,77,286,5,3,'#f8c77a','#c77740','#8d4e26')
        block(119,49,79,272,31,11,...black)
        for (const x of [122,350]) {
          block(x,50,90,38,29,57,...black)
          panel(x,79,90*z,38,57*z,() => ctx.drawImage(speaker,0,0,38,57*z))
        }
        block(239,59,90,32,16,3,...black)
        block(251,63,93,8,5,15,...black)
        block(199,62,101,112,6,51,...black)
        panel(202,68,104*z,106,45*z,() => {
          ctx.drawImage(display,0,0,106,45*z)
          rect(ctx,6+94*smooth(t,.51,.91),1,1,43*z,cream)
        })
        block(141,84,79,228,56,7,...black)
        topPlane(144,84,86*z,222,56,() => ctx.drawImage(mixer,0,0,222,56))
        for (const x of [138,366]) block(x,83,79,5,58,9,...walnut)
        block(373,86,79,20,50,7,...black)
        topPlane(373,86,86*z,20,50,() => {
          dot(ctx,10,12,7,'#aaa89a')
          dot(ctx,10,10,6,'#e3dbbd')
          for (let i=0;i<5;i++) rect(ctx,4,24+i*4,12,2,i<2 ? red : cream)
        })

        // Low, deep two-seater with welted cushions along the return wall.
        z = smooth(t,.30,.59)
        for (const x of [20,76])
          for (const y of [166,346]) block(x,y,0,8,8,14,...black)
        block(11,158,14,81,205,18,...leather)
        block(10,158,31,20,205,42,...leather)
        for (const y of [172,261]) {
          block(27,y,31,65,87,14,...leather)
          block(26,y,44,13,87,27,...leather)
          rod([[39,y+2,70],[39,y+85,70]],'#ffa86b',1.2)
          rod([[92,y,43],[92,y+87,43]],'#ffb06d',1.1)
          topPlane(39,y,45*z,53,87,() => {
            rect(ctx,0,0,53,87,gradient(ctx,0,0,53,26,'#74291399','#ffb86b4d'))
            for (const v of [22,64]) dot(ctx,23,v,1.7,'#b85021')
          })
        }
        for (const y of [158,349]) block(11,y,28,81,14,28,...leather)
        local(49,210,-1.22,() => {
          const a = point(-22,-8,82*z), b = point(22,-8,82*z)
          const c = point(-22,7,45*z)
          path(ctx,[a,b,point(22,-17,78*z),point(-22,-17,78*z)],'#efd5a2',1,'#ffecc1')
          path(ctx,[a,point(-22,-17,78*z),point(-22,-7,46*z),c],'#bb733f',1,'#cf9152')
          plane(a,b,c,44,40*z,() => {
            ctx.scale(1,z)
            ctx.beginPath()
            ctx.moveTo(0,0)
            ctx.quadraticCurveTo(23,6,44,0)
            ctx.quadraticCurveTo(40,23,44,40)
            ctx.quadraticCurveTo(20,36,0,40)
            ctx.quadraticCurveTo(4,22,0,0)
            ctx.fillStyle = gradient(ctx,0,0,16,41,'#fff4cf','#f9cd80','#c68542')
            ctx.fill()
            ctx.clip()
            for (const y of [7,11,28,32]) {
              ctx.beginPath()
              ctx.moveTo(0,y)
              ctx.quadraticCurveTo(22,y-6,44,y)
              ctx.strokeStyle = '#a64020'
              ctx.lineWidth = 1.7
              ctx.stroke()
            }
          })
        })

        z = smooth(t,.38,.71)
        local(245,235,.28,() => {
          for (let i=0;i<5;i++) {
            const a = i*2*PI/5, x = 36*sin(a), y = 36*cos(a)
            rod([[0,0,14],[x,y,7]],'#262925',5)
            dot(ctx,...point(x,y,4*z),4.3*scale,dark)
          }
          rod([[0,0,12],[0,0,40]],'#93897b',8)
          block(-27,-26,38,54,53,9,...black)
          block(-27,-26,47,54,53,4,'#676255','#413e32','#282922')
          for (const x of [-29,29]) {
            rod([[x,8,40],[x,8,63],[x,-9,63]],ink,4)
            block(x-3,-17,62,6,36,4,...black)
          }
          rod([[0,19,38],[0,29,46],[0,31,83]],ink,8)
          block(-26,24,54,52,10,41,'#f4d9a3','#ad7641','#855225')
          panel(-26,34,54*z,52,41*z,() => {
            rect(ctx,0,0,52,41*z,gradient(ctx,0,0,52,0,'#b17031','#f8d494','#b98449'),5)
            for (let i=5;i<50;i+=3) rect(ctx,i,4*z,1,32*z,'#4b301a5e')
            rect(ctx,23,14*z,6,27*z,'#20211f')
            rect(ctx,20,14*z,12,4*z,'#191916')
          })
        })
        z = smooth(t,.41,.76)
        // Three-foot stand, shock mount, woven capsule and separate pop shield.
        local(475,345,0,() => {
          for (let i=0;i<3;i++) {
            const a = i*2*PI/3, x = 35*sin(a), y = 35*cos(a)
            rod([[0,0,16],[x,y,2]],dark,3.6)
            dot(ctx,...point(x,y,2*z),3.5*scale,dark)
          }
          rod([[0,0,6],[0,0,121]],dark,4.5)
          rod([[0,0,65],[0,0,123]],'#b8a689',2.6)
          rod([[0,0,57],[0,0,66]],dark,6)
          rod([[-29,-9,108],[61,20,150]],dark,4)
          rod([[-22,-7,111],[-31,-10,106]],ink,7)
          rod([[0,0,0],[-5,1,22],[2,-1,50],[-4,0,83],[-1,0,118],[26,10,125],[51,18,133]],red,2.4)
          rod([[61,20,142],[61,20,165]],'#302d28',14)
          rod([[61,20,149],[61,20,165]],'#f1c376',11)
          for (let h=152;h<168;h+=3) rod([[57,22,h],[66,22,h]],'#866039',1)
          rod([[48,20,149],[53,20,138],[70,20,138],[74,20,149]],ink,2)
          rod([[48,20,147],[74,20,147]],dark,3.2)
          rod([[40,15,140],[51,20,129],[87,24,134],[87,24,140]],dark,2.2)
          const shield = point(87,24,148*z)
          ctx.beginPath()
          ctx.ellipse(...shield,8*scale,13*scale*z,-.14,0,2*PI)
          ctx.fillStyle = '#242622cb'
          ctx.fill()
          ctx.lineWidth = 2.3*scale
          ctx.strokeStyle = '#131614'
          ctx.stroke()
        })
      })
      dimension(project(0,432,base),project(600,432,base),48,'6 000')
      dimension(project(612,420,base),project(612,0,base),48,'4 200')

      // The revision cloud and the route marker carry over from the plan.
      if (artworkOnly) { ctx.restore(); return }
      ctx.letterSpacing = '-8px'
      label(ctx,'Just',76,306,132,ink,675,'Geist')
      label(ctx,'one',384,306,136,ink,675,'Geist')
      label(ctx,'more',76,436,148,ink,675,'Geist')
      label(ctx,'room.',76,570,148,ink,675,'Geist')
      ctx.letterSpacing = '0px'
      ctx.strokeStyle = red
      ctx.lineWidth = 4.5
      ctx.beginPath()
      ctx.moveTo(382,215)
      ctx.bezierCurveTo(381,189,416,176,438,191)
      ctx.bezierCurveTo(459,169,488,177,501,190)
      ctx.bezierCurveTo(526,168,558,179,565,196)
      ctx.bezierCurveTo(602,181,626,208,621,227)
      ctx.bezierCurveTo(649,238,651,267,634,283)
      ctx.bezierCurveTo(647,315,618,336,593,326)
      ctx.bezierCurveTo(575,349,542,343,530,330)
      ctx.bezierCurveTo(511,352,480,348,465,333)
      ctx.bezierCurveTo(438,351,410,341,406,327)
      ctx.bezierCurveTo(373,342,350,311,361,290)
      ctx.bezierCurveTo(336,269,348,222,382,215)
      ctx.stroke()
      path(ctx,[[607,194],[631,152],[655,194],[607,194]],red,3)
      label(ctx,'1',631,188,23,red,600,'Geist Mono','center')
      fade(smooth(t,.21,.42), () => {
        path(ctx,[[87,734],[460,734]],ink,1.5)
        dot(ctx,99,785,12,red)
        label(ctx,'Studio 02',130,799,43,ink,650,'Geist')
        label(ctx,'Recording room',130,838,25,ink)
      })
      ctx.restore()
    }
  }
})()
