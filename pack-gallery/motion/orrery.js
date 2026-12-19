;(() => {
  const { sin, cos, tan, PI, abs } = Math
  const turn = 2 * PI
  const smooth = x => (x = Math.min(1, Math.max(0, x)), x * x * (3 - 2 * x))
  const stops = (g, colors) => {
    for (const [at, color] of colors) g.addColorStop(at, color)
    return g
  }
  const circle = (x, y, r, n = 24) => Array.from({ length: n }, (_, i) =>
    [x + r * cos(turn * i / n), y + r * sin(turn * i / n)])

  // Patterns on the receiving wall. Each contour is cut from one sheet.
  function lid(sign) {
    const arc = u => 225 * (1 - u * u)
    const outer = [], inner = [], holes = []
    const point = (u, h) => [449 * u, sign * (arc(u) + h)]
    for (let i = -8; i <= 8; i++) {
      const u = i / 9
      const long = i % 2 === 0
      const h = (long ? 189 : 109) * (1 - .48 * u * u) * (sign < 0 ? 1 : .79)
      const tip = [u * (449 + h * .87), sign * (arc(u) + h)]
      outer.push(point(u - .055, 0), point(u - .034, 0), tip,
        point(u + .034, 0), point(u + .055, 0))
      if (long) {
        const [x, y] = point(u, 7)
        holes.push([[x - 5, y], [x + (tip[0] - x) * .58, y + sign * h * .58],
          [x + 5, y], [x, y - sign * 7]])
      }
      holes.push(circle(u * 421, sign * (199 - 193 * u * u), 9 - 5 * u * u, 14))
    }
    for (let i = 40; i >= -40; i--) {
      const u = i / 40
      inner.push([399 * u, sign * 174 * (1 - u * u)])
    }
    return [[[-449, 0], ...outer, [449, 0], ...inner], ...holes]
  }

  function iris() {
    const cuts = [circle(0, 0, 181, 128), circle(0, 0, 106, 96)]
    for (let i = 0; i < 48; i++) {
      const a = turn * i / 48
      const polar = (r, offset) => [r * cos(a + offset), r * sin(a + offset)]
      const r = i % 2 ? 145 : 162
      cuts.push([polar(114, -.026), polar(r - 5, -.041), polar(r, 0),
        polar(r - 5, .041), polar(114, .026)])
    }
    return cuts
  }

  function surface(w, h, cpu = true) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    return c.getContext('2d', { willReadFrequently: cpu })
  }

  (window.MotionStudies ??= Object.create(null)).orrery = function (ctx, word) {
    const scale = Math.min(1, ctx.canvas.width / 1920)
    // The penumbra hides the sampling grid. Cap the cost of rasterising the cutouts.
    const maskScale = Math.min(.5, scale)
    const readback = !!ctx.getContextAttributes?.().willReadFrequently
    const mask = surface(Math.round(1920 * maskScale), Math.round(1080 * maskScale), readback)
    const tile = surface(384, 384)
    let seed = 68
    const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
    const grain = tile.createImageData(384, 384)
    for (let i = 0; i < grain.data.length; i += 4) {
      grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = rand() < .5 ? 255 : 0
      grain.data[i + 3] = rand() ** 3 * 20
    }
    tile.putImageData(grain, 0, 0)
    const texture = surface(Math.round(1920 * scale), Math.round(1080 * scale))
    texture.fillStyle = texture.createPattern(tile.canvas, 'repeat')
    texture.fillRect(0, 0, texture.canvas.width, texture.canvas.height)
    const dust = Array.from({ length: 135 }, () => [rand() * 1920, rand() * 1130, rand()])
    const X = 1320, Y = 575, lampZ = 3200, lampX = -1400
    const eyeZ = 5800

    // Back-project the silhouette onto a tilted blank once, then move it rigidly.
    function blank(cuts, z, yaw, pivot, thickness, hook) {
      const k = 1 - z / lampZ
      const x = X + (lampX - X) * (1 - k)
      function local([u, v]) {
        const dx = k * u / (1 + tan(yaw) * (X - lampX + u) / lampZ)
        const depth = z + dx * tan(yaw)
        return [dx / cos(yaw), (1 - depth / lampZ) * v - k * pivot]
      }
      const outline = cuts.map(poly => poly.map(local))
      return (delta, swing, roll = 0, tilt = 0) => {
        const a = yaw + delta
        const cx = x + swing, cy = Y + pivot * k - swing * swing / 1800
        const ca = cos(a), sa = sin(a), cb = cos(roll), sb = sin(roll)
        const ct = cos(tilt), st = sin(tilt)
        function place([u, v]) {
          const l = u * cb - v * sb, m = u * sb + v * cb
          return [cx + ca * l - sa * st * m, cy + ct * m, z + sa * l + ca * st * m]
        }
        // The wheel turns inside its bearing, so its hanger follows tilt only.
        const h = k * (hook - pivot)
        const mount = [cx - sa * st * h, cy + ct * h, z + ca * st * h]
        return { a, swing, mount, thickness, points: outline.map(poly => poly.map(place)),
          at: p => place(local(p)), normal: [-sa * ct, -st, ca * ct] }
      }
    }

    const upper = blank(lid(-1), 1205, -.08, -207, 8, -405)
    const lower = blank(lid(1), 916, .34, 203, 9, 184)
    const wheel = blank(iris(), 1020, 0, 0, 8, -173)
    const coin = blank([circle(0, 0, 91, 96), circle(-32, -33, 15)], 750, 0, 0, 13, -88)

    function path(polys, project) {
      const p = new Path2D()
      for (const poly of polys) {
        for (let i = 0; i < poly.length; i++) {
          const [x, y] = project(poly[i])
          if (i) p.lineTo(x, y)
          else p.moveTo(x, y)
        }
        p.closePath()
      }
      return p
    }

    function wall(lx, ly) {
      const x = 1300 - (lx - lampX) * .32, y = 540 - (ly - Y) * .35
      ctx.fillStyle = stops(ctx.createRadialGradient(x, y, 30, x, y, 1130), [
        [0, '#fff5b5'], [.3, '#ffda83'], [.47, '#ed9850'], [.54, '#c25b2e'],
        [.56, '#8a3721'], [.62, '#4c201d'], [.82, '#1e151a'], [1, '#091014']
      ])
      ctx.fillRect(0, 0, 1920, 1080)
      ctx.fillStyle = stops(ctx.createLinearGradient(0, 0, 240, 1080), [
        [0, '#160e18a8'], [.48, '#371c1000'], [.79, '#2708100c'], [1, '#180b12aa']
      ])
      ctx.fillRect(0, 0, 1920, 1080)
    }

    const collars = [[.27, -77, 9], [.44, -67, 4], [.36, -62, 19], [.65, -43, 4],
      [.86, -38, 3], [.8, -34, 6], [1, -27, 4], [.8, -22, 12], [.68, -9, 11]]
    function hanger(x, y, top, r) {
      ctx.beginPath()
      ctx.moveTo(top, -25)
      ctx.lineTo(x, y)
      ctx.strokeStyle = '#140e0c'
      ctx.lineWidth = 2.8
      ctx.stroke()
      ctx.strokeStyle = '#ffdc8a'
      ctx.lineWidth = .65
      ctx.stroke()
      const metal = stops(ctx.createLinearGradient(x - r, 0, x + r, 0), [
        [0, '#2b150d'], [.12, '#a5632c'], [.29, '#ffeaae'], [.45, '#a15a1a'],
        [.63, '#37190a'], [.82, '#5d341d'], [.95, '#efa74d'], [1, '#251009']
      ])
      for (const [w, d, h] of collars) {
        ctx.fillStyle = metal
        ctx.fillRect(x - w * r, y + d, 2 * w * r, h)
        ctx.fillStyle = '#fff5ba9c'
        ctx.fillRect(x - w * r, y + d, 2 * w * r, .9)
      }
    }

    function metal(part, camera, isCoin, lx, front) {
      const { a, mount, swing, normal, thickness, face, at } = part
      const [cx, cy, z] = at([0, 0])
      const [x, y] = camera([cx, cy, z])
      const [nx, ny, nz] = normal
      const shift = nz > 0 ? -thickness : thickness
      const dx = shift * (nx + (cx - 960) / (eyeZ - z) * nz)
      const dy = shift * (ny + (cy - Y) / (eyeZ - z) * nz)
      const top = camera([mount[0] - swing, -20, mount[2]])[0]
      hanger(...camera(mount), top, isCoin ? 19 : 12)
      const width = 326
      const flash = 221 * sin(a * 2 + .9 + (lx - lampX) * .001)
      const sheen = (offset = 0) => ctx.createLinearGradient(x - width + flash + offset,
        y - 98, x + width + flash + offset, y + 98)
      const edge = stops(sheen(76), [[0, '#110d0b'], [.23, '#995927'], [.39, '#301307'],
        [.62, '#150c09'], [.78, '#e29d4d'], [.85, '#61320d'], [1, '#170d09']])
      ctx.fillStyle = edge
      ctx.save()
      const slices = Math.max(1, Math.ceil(Math.hypot(dx, dy) * scale / 3))
      for (let i = 0; i < slices; i++) {
        ctx.translate(dx / slices, dy / slices)
        ctx.fill(face, 'evenodd')
      }
      ctx.restore()
      ctx.fillStyle = stops(sheen(), [[0, '#3d1e0e'], [.13, '#8f5229'], [.24, '#f7bb60'],
        [.265, '#fff6bf'], [.30, '#ca873d'], [.43, '#77431d'], [.47, '#351709'],
        [.51, '#48230e'], [.55, '#a56327'], [.695, '#ffda82'], [.71, '#fff8c9'],
        [.73, '#f2b25d'], [.79, '#a8642a'], [.95, '#48230e'], [1, '#a46736']])
      ctx.fill(face, 'evenodd')
      ctx.save()
      ctx.clip(face, 'evenodd')
      if (isCoin) {
        const enamel = path([circle(0, 0, 82, 96).map(at)], camera)
        ctx.fillStyle = stops(ctx.createRadialGradient(x - 22, y - 46, 1, x - 10, y - 14, 99),
          [[0, '#ffac72'], [.09, '#ec5933'], [.4, '#a6170e'], [.75, '#38070a'], [.94, '#870f07'], [1, '#ec4d20']])
        ctx.fill(enamel)
        ctx.strokeStyle = '#401700'
        ctx.lineWidth = 3
        ctx.stroke(enamel)
        const glint = new Path2D()
        for (let i = 0; i <= 24; i++) {
          const angle = 4.49 + i * .036
          const pt = camera(at([75 * cos(angle), 75 * sin(angle)]))
          if (i) glint.lineTo(...pt)
          else glint.moveTo(...pt)
        }
        ctx.lineWidth = 2.6
        ctx.strokeStyle = '#ffda91be'
        ctx.stroke(glint)
      }
      ctx.fillStyle = 'rgba(21,6,4,' + (.58 * (1 - abs(.8 * nz - .6 * nx))) + ')'
      ctx.fillRect(x - 650, y - 560, 1300, 1120)
      ctx.save()
      ctx.translate(13, 11)
      ctx.fillStyle = '#1208018c'
      for (const other of front) ctx.fill(other.face, 'evenodd')
      ctx.restore()
      ctx.lineWidth = 6
      ctx.strokeStyle = '#441d0ba8'
      ctx.stroke(face)
      ctx.translate(1.4, 1.8)
      ctx.strokeStyle = '#fff0a6cf'
      ctx.lineWidth = 2.6
      ctx.stroke(face)
      ctx.restore()
      ctx.strokeStyle = '#140d09'
      ctx.lineWidth = .85
      ctx.stroke(face)
    }

    return function draw(t, view = 0) {
      const phase = (start, end) => smooth((t - start) / (end - start))
      const p = phase(.01, .93)
      const lx = lampX + view * 270 + 103 * (1 - p), ly = Y - view * 395 + 42 * (1 - p)
      const camX = 960 + 400 * (1 - p)
      const camera = ([x, y, z]) => {
        const k = z / (eyeZ - z)
        return [x + (x - camX) * k, y + (y - Y) * k]
      }
      const shadow = ([x, y, z]) => {
        const k = z / (lampZ - z)
        return [x + (x - lx) * k, y + (y - ly) * k]
      }
      const a = 1 - phase(.05, .9), b = 1 - phase(0, .81)
      const c = 1 - phase(.12, .94), d = 1 - phase(.18, .92)
      const parts = [
        coin(-3.08 * d, -162 * d * cos(8 * d), 2.4 * d),
        lower(3.62 * b, 156 * b * sin(6 * b + 1)),
        wheel(4.41 * c, -86 * c, -4.1 * c, .88 * sin(c * 4)),
        upper(-4.23 * a, 124 * a * cos(6 * a))
      ]
      wall(lx, ly)
      mask.save()
      mask.scale(maskScale, maskScale)
      mask.clearRect(0, 0, 1920, 1080)
      mask.fillStyle = mask.strokeStyle = '#150e15'
      for (const part of parts) {
        part.face = path(part.points, camera)
        mask.fill(path(part.points, shadow), 'evenodd')
        const [x, y] = shadow(part.mount)
        const [top] = shadow([part.mount[0] - part.swing, -20, part.mount[2]])
        mask.beginPath()
        mask.moveTo(top, -20)
        mask.lineTo(x, y)
        mask.lineWidth = 2.5
        mask.stroke()
        const s = lampZ / (lampZ - part.mount[2])
        const r = (part === parts[0] ? 19 : 12) * s
        for (const [w, d, h] of collars) mask.fillRect(x - w * r, y + d * s, 2 * w * r, h * s)
      }
      mask.restore()
      ctx.save()
      ctx.filter = 'blur(' + scale * 3.2 + 'px)'
      ctx.globalAlpha = .96
      ctx.drawImage(mask.canvas, 0, 0, 1920, 1080)
      ctx.restore()
      for (const [i, part] of parts.entries()) metal(part, camera, i === 0, lx, parts.slice(i + 1))
      ctx.drawImage(texture.canvas, 0, 0, 1920, 1080)
      ctx.fillStyle = '#ffdd93'
      for (const [x, y, r] of dust) {
        ctx.globalAlpha = .45 * r
        ctx.beginPath()
        ctx.arc(x + 23 * sin(p * 4 + y), y - 49 * p, r * 2.1, 0, turn)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }
  }
})()
