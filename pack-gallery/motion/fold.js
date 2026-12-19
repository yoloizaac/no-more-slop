;(() => {
  const { sin, cos, PI } = Math

  function surface(w, h) {
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    return canvas.getContext('2d')
  }

  function makeGrain() {
    // Keep the fibres fixed to the stock, even on a backwards scrub.
    let seed = 714
    const random = () => (seed = Math.imul(16807, seed) >>> 0) / 4294967296
    const width = 512, height = 512
    const g = surface(width, height)
    const pixels = g.createImageData(width, height)
    const data = pixels.data
    for (let j = 0; j < data.length; j += 4) {
      const d = random() + random() - 1
      data[j] = data[j + 1] = data[j + 2] = d > 0 ? 255 : 0
      data[j + 3] = Math.abs(d) * 28
    }
    g.putImageData(pixels, 0, 0)
    for (let i = 0; i < width * height / 105; i++) {
      const x = random() * width, y = random() * height
      const r = random() * 6, a = random() * PI
      g.strokeStyle = i % 2 ? '#491d1016' : '#fff9e82a'
      g.lineWidth = .35 + random()
      g.beginPath()
      g.moveTo(x, y)
      g.quadraticCurveTo(x + r * cos(a), y + r * sin(a), x + r * cos(a + .3) * 2, y + r * sin(a + .3) * 2)
      g.stroke()
    }
    return g.createPattern(g.canvas, 'repeat')
  }

  let mat, grain
  function cuttingMat() {
    const g = surface(1920, 1080)
    const light = g.createRadialGradient(540, 160, 20, 790, 320, 1390)
    light.addColorStop(0, '#3558eb')
    light.addColorStop(.6, '#193cbd')
    light.addColorStop(1, '#0f248a')
    g.fillStyle = light
    g.fillRect(0, 0, 1920, 1080)
    g.globalAlpha = .62
    g.fillStyle = grain
    g.fillRect(0, 0, 1920, 1080)
    return g.canvas
  }

  function print(g, word, w, h, n) {
    g.save()
    g.scale(g.canvas.width / w, g.canvas.height / h)
    g.fillStyle = '#fffbee'
    g.fillRect(0, 0, w, h)
    const ink = '#ff421d'
    g.save()
    g.font = '900 560px Geist, sans-serif'
    g.letterSpacing = /[MW]{2}/.test(word) ? '6px' : '-7px'
    const m = g.measureText(word)
    const tw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
    const th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
    const sx = Math.min((w - 124) / tw, 2.1)
    const sy = Math.min((h - 156) / th, sx * 2.7)
    g.translate((w - tw * sx) / 2, (h - th * sy) / 2)
    g.scale(sx, sy)
    g.fillStyle = '#d83213'
    g.fillText(word, m.actualBoundingBoxLeft + 1.4, m.actualBoundingBoxAscent + 1.6)
    g.fillStyle = ink
    g.fillText(word, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent)
    g.restore()

    // Print targets, tint wedges and score marks live on the same plate as the type.
    g.fillStyle = g.strokeStyle = ink
    g.lineWidth = 1.6
    for (const y of [36, h - 36]) {
      for (const x of [36, w - 36]) {
        g.beginPath()
        g.arc(x, y, 9, 0, 2 * PI)
        g.moveTo(x - 15, y)
        g.lineTo(x + 15, y)
        g.moveTo(x, y - 15)
        g.lineTo(x, y + 15)
        g.stroke()
      }
      for (let i = 1; i < n; i++) g.fillRect(w * i / n - 1, y < h / 2 ? 0 : h - 17, 2, 17)
      for (let i = 0; i < 8; i++) {
        g.globalAlpha = (i + 1) / 8
        g.fillRect(y < h / 2 ? 70 + i * 16 : w - 86 - i * 16, y - 7, 16, 14)
      }
      g.globalAlpha = 1
    }
    g.restore()
    g.fillStyle = grain
    g.fillRect(0, 0, g.canvas.width, g.canvas.height)
    return g.canvas
  }

  (window.MotionStudies ??= Object.create(null)).fold = function (ctx, word) {
    const n = word.length < 3 ? 4 : word.length === 3 ? 6 : 8
    const w = n === 4 ? 1140 : n === 6 ? 1524 : 1776
    const h = n === 4 ? 820 : 714
    const span = w / n
    grain ??= makeGrain()
    mat ??= cuttingMat()
    const paper = print(surface(w * 1.5, h * 1.5), word, w, h, n)
    const shade = surface(640, 360)

    return function draw(t, view = 0) {
      function ease(start, end) {
        const u = Math.max(0, Math.min(1, (t - start) / (end - start)))
        return u * u * (3 - 2 * u)
      }
      const pull = ease(.06, .72)
      const settle = ease(.53, .94)
      const zoom = 1 + 2.85 * (1 - pull) ** 2 - .1 * (pull - settle)
      const yaw = .18 - .38 * ease(0, .47) + .19 * ease(.47, .89) + view * .12
      const pitch = .88 - .45 * ease(.24, .88) + view * .14
      const roll = -.33 + .43 * ease(0, .55) - .16 * ease(.55, .94)
      const originX = 960 + (1 - pull) * (440 - 940 * ease(0, .39) + 500 * ease(.35, .56))
      const originY = 539 + (1 - pull) * (720 - 890 * ease(0, .44))
      const floorY = cos(pitch)
      const rise = sin(pitch)

      // Each tent has two rigid leaves. Its feet share the table plane.
      const joints = [{ x: 0, z: 0 }]
      let width = 0
      for (let i = 0; i < n / 2; i++) {
        const delay = i / (n / 2 - 1) * .19
        const open = ease(.15 + delay, .53 + delay)
        const rebound = ease(.51 + delay, .63 + delay) - ease(.63 + delay, .75 + delay)
        const rest = .37 + view * .25
        const a = 1.09 + .11 * ease(0, .14) - (1.2 - rest) * open
          - rest * .54 * (open - ease(.54 + delay, .73 + delay)) + .077 * rebound
        const run = span * cos(a)
        joints.push({ x: width + run, z: span * sin(a) })
        width += 2 * run
        joints.push({ x: width, z: 0 })
      }
      // Orthographic camera. Both endpoints of each hinge project to a
      // common vertical, so a single affine map per face is exact.
      function project(g) {
        g.translate(originX, originY)
        g.rotate(roll)
        g.scale(zoom, zoom)
      }
      for (const p of joints) {
        const x = p.x - width / 2
        p.u = x * cos(yaw) - p.z * sin(yaw)
        p.v = -(x * sin(yaw) + p.z * cos(yaw)) * rise
        p.s = (x + .55 * p.z) * cos(yaw)
        p.d = .74 * p.z * floorY - (x + .55 * p.z) * sin(yaw) * rise
      }
      const half = h * floorY / 2
      ctx.drawImage(mat, 0, 0)
      ctx.save()
      project(ctx)
      ctx.save()
      ctx.transform(cos(yaw), -sin(yaw) * rise, 0, floorY, 0, 0)
      ctx.fillStyle = '#e7faff15'
      for (let i = -28; i <= 28; i++) {
        const line = i % 5 ? 1 : 2.2
        ctx.fillRect(i * 64, -1900, line, 3800)
        ctx.fillRect(-1900, i * 64, 3800, line)
      }
      ctx.restore()
      ctx.restore()

      // Rasterise the union of all projected shadows at a third scale.
      shade.clearRect(0, 0, 640, 360)
      shade.save()
      shade.scale(1 / 3, 1 / 3)
      project(shade)
      shade.fillStyle = '#030831'
      shade.beginPath()
      for (let i = 0; i < n; i++) {
        let a = joints[i], b = joints[i + 1]
        if (a.s > b.s) [a, b] = [b, a]
        shade.moveTo(a.s, a.d - half)
        shade.lineTo(b.s, b.d - half)
        shade.lineTo(b.s, b.d + half)
        shade.lineTo(a.s, a.d + half)
        shade.closePath()
      }
      shade.filter = 'blur(' + 3.5 * zoom + 'px)'
      shade.fill()
      shade.restore()
      ctx.save()
      ctx.globalAlpha = .78
      ctx.drawImage(shade.canvas, 0, 0, 1920, 1080)
      ctx.globalAlpha = 1
      project(ctx)
      for (let i = 0; i < n; i++) {
        const a = joints[i], b = joints[i + 1]
        const dx = (b.u - a.u) / span, dy = (b.v - a.v) / span
        const slope = (b.z - a.z) / span
        const lift = Math.abs(slope)
        ctx.save()
        ctx.transform(dx, dy, 0, floorY, a.u, a.v - half)
        ctx.fillStyle = '#b39f90'
        ctx.fillRect(0, h - 1, span, 4)
        const bleed = i === n - 1 ? 0 : 1.6 / (zoom * dx)
        ctx.drawImage(paper, i * span * 1.5, 0, (span + bleed) * 1.5, paper.height, 0, 0, span + bleed, h)
        const shadow = ctx.createLinearGradient(slope > 0 ? 0 : span, 0, slope > 0 ? span : 0, 0)
        const ambient = slope > 0 ? .005 : .43 * lift
        shadow.addColorStop(0, 'rgba(50, 23, 18, ' + (ambient + lift * .47) + ')')
        shadow.addColorStop(.025, 'rgba(61, 34, 37, ' + (ambient + lift * .33) + ')')
        shadow.addColorStop(.18, 'rgba(42, 29, 51, ' + (ambient + lift * .22) + ')')
        shadow.addColorStop(.68, 'rgba(31, 36, 78, ' + (ambient + lift * .065) + ')')
        shadow.addColorStop(1, 'rgba(40, 42, 84, ' + ambient + ')')
        ctx.fillStyle = shadow
        ctx.fillRect(0, 0, span + bleed, h)
        if (i) {
          ctx.fillStyle = slope < 0 ? '#fff8e997' : '#221e3050'
          ctx.fillRect(0, 0, 1.8, h)
        }
        ctx.restore()
      }
      ctx.restore()
    }
  }
})()
