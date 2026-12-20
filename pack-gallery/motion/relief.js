;(() => {
  const { sin, cos, sqrt, max, min, floor, PI } = Math
  const mix = (a, b, t) => a + (b - a) * t
  const ease = (a, b, t) => {
    const f = max(0, min(1, (t - a) / (b - a)))
    return f * f * (3 - 2 * f)
  }
  function color(a, b, t) {
    return 'rgb(' + a.map((v, i) => Math.round(mix(v, b[i], t))).join(',') + ')'
  }

  // The origin is the pin, in the water between two south-facing spurs.
  function survey(random) {
    const values = Float32Array.from({ length: 65536 }, () => random() * 2 - 1)
    function noise(x, y) {
      const i = floor(x), j = floor(y)
      const u = ease(0, 1, x - i), v = ease(0, 1, y - j)
      const a = (j & 255) << 8, b = ((j + 1) & 255) << 8
      const l = i & 255, r = (i + 1) & 255
      return mix(mix(values[a + l], values[a + r], u), mix(values[b + l], values[b + r], u), v)
    }
    const oval = (x, y, w, h, slope = 0) =>
      min(w, h) * (1 - sqrt((x / w) ** 2 + ((y - x * slope) / h) ** 2))

    const width = 661, height = 541
    const field = new Float32Array(width * height)
    for (let j = 0; j < height; j++) {
      for (let i = 0; i < width; i++) {
        const x = 4 * i - 1640, y = 4 * j - 1540
        const a = x + 54 * noise(x / 128, y / 161) + 15 * noise(x / 43, y / 39)
        const b = y + 65 * noise(y / 167, x / 218) + 12 * noise(y / 40, x / 36)
        const rocks = 8 * noise(x / 17, y / 19) + 4 * noise(y / 8, x / 9)
        const mainland = max(
          oval(a + 360, b + 545, 858, 487, .27),
          oval(a + 655, b + 846, 366, 365, -.35),
          oval(a - 233, b + 596, 387, 249, -.53),
          oval(a + 997, b + 353, 266, 124, -.44),
          oval(a + 166, b + 119, 152, 238, .4),
          oval(a - 157, b + 109, 119, 280, -.12)
        )
        const inlet = max(oval(a + 4, b + 8, 111, 117, -.22), oval(a, b - 121, 75, 159))
        const coast = max(min(mainland, -inlet),
          oval(a + 110, b - 151, 26, 24), oval(a + 73, b - 179, 11, 8),
          oval(a - 247, b - 218, 59, 26, -.47), oval(a - 168, b - 260, 17, 12),
          oval(a + 728, b - 31, 115, 74, .29), oval(a - 629, b + 326, 85, 59, -.8)
        ) + rocks
        // Break the ridgeline with saddles, then cut down to the intertidal shelf.
        if (coast <= 0) {
          field[j * width + i] = coast
          continue
        }
        const ridge = 98 + 56 * noise(a / 207, b / 159) + 23 * noise(a / 70, b / 105)
          - 38 * Math.abs(noise(a / 69, b / 92)) + rocks * .65
        field[j * width + i] = min(coast * 1.28, ridge + min(42, coast * .18)) *
          (.8 + .2 * ease(0, 65, coast))
      }
    }

    // Keep more vertices near the pin, where the camera comes closest.
    function simplify(points, lo, hi, result) {
      const [x, y] = points[lo], [u, v] = points[hi]
      const dx = u - x, dy = v - y
      const length = dx * dx + dy * dy || 1
      let split = -1, error = 1
      for (let j = lo + 1; j < hi; j++) {
        const a = points[j][0] - x, b = points[j][1] - y
        const f = max(0, min(1, (a * dx + b * dy) / length))
        const tol = 1.06 + 2.6 * ease(265000, 1160000, (a + x) ** 2 + (b + y) ** 2)
        const e = ((a - f * dx) ** 2 + (b - f * dy) ** 2) / (tol * tol)
        if (e > error) {
          error = e
          split = j
        }
      }
      if (split < 0) result.push(points[lo])
      else {
        simplify(points, lo, split, result)
        simplify(points, split, hi, result)
      }
    }

    // Follow directed cell crossings. Opposite winding in holes keeps the
    // cap fills and the outward-facing normals consistent.
    function contour(level) {
      const edges = new Map()
      for (let k = 0; k < field.length - width; k++) {
        const a = field[k] > level, b = field[k + 1] > level
        const c = field[k + width + 1] > level, d = field[k + width] > level
        if ((a === b && b === c && c === d) || k % width === width - 1) continue
        const ids = [k * 2, k * 2 + 3, (k + width) * 2, k * 2 + 1]
        const inside = [a, b, c, d]
        for (let n = 0; n < 4; n++) {
          if (!inside[n] || inside[(n + 1) % 4]) continue
          let prev = (n + 3) % 4
          while (inside[prev]) prev = (prev + 3) % 4
          edges.set(ids[n], ids[prev])
        }
      }
      const path = new Path2D(), rings = []
      for (const first of edges.keys()) {
        let id = first
        const samples = []
        do {
          const k = id >> 1, down = id & 1
          const f = (level - field[k]) / (field[k + (down ? width : 1)] - field[k])
          const x = 4 * (k % width + (down ? 0 : f)) - 1640
          const y = 4 * (floor(k / width) + (down ? f : 0)) - 1540
          samples.push([x, y])
          const next = edges.get(id)
          edges.delete(id)
          id = next
        } while (id !== first && id !== undefined)
        if (samples.length < 7) continue
        const ring = []
        samples.push(samples[0])
        simplify(samples, 0, samples.length - 1, ring)
        if (ring.length < 3) continue
        // Soften the small stair steps left by the sampling grid.
        const smooth = ring.map(([x, y], i) => {
          const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length]
          return [x * .74 + .13 * (a[0] + b[0]), y * .74 + .13 * (a[1] + b[1])]
        })
        path.moveTo(...smooth[0])
        let prev = smooth[smooth.length - 1]
        for (const p of smooth) {
          const dx = p[0] - prev[0], dy = p[1] - prev[1]
          const len = Math.hypot(dx, dy) || 1
          const nx = dy / len, ny = -dx / len
          p.push(nx, ny, floor(1.2 + 7.7 * max(0, -.92 * nx + .39 * ny)))
          path.lineTo(p[0], p[1])
          prev = p
        }
        path.closePath()
        rings.push(smooth)
      }
      return { path, rings }
    }
    const sea = [-175, -120, -84, -58, -40, -26, -17, -10, -5].map(z => contour(z).path)
    const land = Array.from({ length: 22 }, (_, i) => contour(i * 8))
    return { sea, land }
  }

  // The coastline is immutable. Preserve the seed reached after the survey
  // so the texture and water do not change on the next visit.
  let chartData
  ;(window.MotionStudies ??= Object.create(null)).relief = function (ctx, word) {
    let seed = 61
    const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296)
    chartData ??= { ...survey(random), seed }
    const { sea, land } = chartData
    seed = chartData.seed
    const paper = document.createElement('canvas')
    paper.width = paper.height = 384
    const texture = paper.getContext('2d')
    const grain = texture.createImageData(384, 384)
    for (let i = 0; i < grain.data.length; i += 4) {
      const v = random()
      grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = v < .5 ? 0 : 255
      grain.data[i + 3] = Math.abs(v - .5) * 35
    }
    texture.putImageData(grain, 0, 0)
    const tooth = ctx.createPattern(paper, 'repeat')
    const grid = new Path2D()
    for (let i = -3200; i <= 3200; i += 320) {
      grid.moveTo(i, -3200)
      grid.lineTo(i, 3200)
      grid.moveTo(-3200, i)
      grid.lineTo(3200, i)
    }
    const ripples = new Path2D()
    for (let i = 0; i < 3200; i++) {
      const x = (random() - .5) * 1700, y = random() * 830 - 245
      const w = 2 + random() ** 3 * 18
      ripples.moveTo(x, y)
      ripples.quadraticCurveTo(x + .5 * w, y - .9, x + w, y)
    }

    function fill(path, ink) {
      ctx.fillStyle = ink
      ctx.fill(path)
    }
    function stroke(path, ink, weight) {
      ctx.lineWidth = weight
      ctx.strokeStyle = ink
      ctx.stroke(path)
    }
    function disc(x, y, r, ink) {
      ctx.fillStyle = ink
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 2 * PI)
      ctx.fill()
    }
    function compass() {
      const ink = '#20455a'
      for (let j = 0; j < 3; j++) {
        ctx.beginPath()
        ctx.arc(0, 0, [58, 78, 86][j], 0, PI * 2)
        ctx.strokeStyle = ink
        ctx.lineWidth = j === 1 ? 2 : 1
        ctx.stroke()
      }
      for (let i = 0; i < 72; i++) {
        ctx.fillStyle = ink
        ctx.fillRect(-.8, -86, 1.6, i % 3 ? 4 : 9)
        ctx.rotate(PI / 36)
      }
      for (let i = 0; i < 8; i++) {
        const r = i % 2 ? 58 : 108
        ctx.beginPath()
        ctx.moveTo(0, -r)
        ctx.lineTo(13, -13)
        ctx.lineTo(0, 0)
        ctx.lineTo(-13, -13)
        ctx.closePath()
        ctx.fillStyle = '#f5eed9'
        ctx.fill()
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, -r)
        ctx.lineTo(13, -13)
        ctx.lineTo(0, 0)
        ctx.fillStyle = i === 0 ? '#cc3922' : ink
        ctx.fill()
        ctx.rotate(PI / 4)
      }
      disc(0, 0, 9, ink)
      disc(0, 0, 5, '#f5eed9')
      ctx.font = '26px Georgia'
      ctx.textAlign = 'center'
      ctx.fillStyle = ink
      ctx.fillText('N', 0, -121)
    }

    function water(lift, scale) {
      const ocean = ctx.createLinearGradient(-80, -330, 50, 360)
      ocean.addColorStop(0, color([242, 237, 216], [23, 111, 126], lift))
      ocean.addColorStop(1, color([228, 226, 201], [3, 41, 61], lift))
      ctx.fillStyle = ocean
      ctx.fillRect(-4200, -3200, 8400, 6400)
      stroke(grid, 'rgba(24,72,86,' + (.22 - lift * .13) + ')', 1.25 / scale)
      sea.forEach((path, i) => {
        const u = i / (sea.length - 1)
        fill(path, color([211 - 109 * u, 222 - 54 * u, 205 - 40 * u],
          [9 + 97 * u ** 2, 77 + 135 * u, 95 + 98 * u], lift))
        stroke(path, i > 5 ? '#f8f6d7aa' : '#295c6955', (i > 5 ? 1.7 : 1) / scale)
      })
      if (lift > .1) stroke(ripples, 'rgba(223,254,239,' + ease(.1, 1, lift) * .32 + ')', .48)
    }

    // Each horizontal slice occludes every lower one in this orthographic
    // projection. Its vertical faces span one step along the projected up axis.
    function terrain(lift, scale, yaw, pitch) {
      const s = sin(yaw), c = cos(yaw)
      const dz = 8 * lift * sin(pitch) / cos(pitch)
      const dx = s * dz, dy = c * dz
      const halfW = 1320 / scale
      const halfH = 840 / (scale * cos(pitch))
      const pixels = dz * cos(pitch) * scale * ctx.canvas.width / 1920
      const facets = ease(1, 2, pixels)
      const walls = Array.from({ length: 9 }, (_, j) =>
        color([35 - 21 * facets, 61 - 18 * facets, 58 - 10 * facets], [217, 173, 110], j * facets / 8))
      // Union the projections before filling so overlap never darkens the sea twice.
      if (lift > .05) {
        const shadow = new Path2D()
        for (let i = 0; i < 7; i++) {
          const length = 10.5 * (i + 1) * lift
          shadow.addPath(land[i].path, new DOMMatrix().translate(length, -.42 * length))
          // Narrow stacks need the side of each sheet as well as its cap.
          for (const ring of land[i].rings) {
            if (ring.length > 40) continue
            let p = ring[ring.length - 1]
            for (const q of ring) {
              if (q[2] > .42 * q[3]) {
                const x = p[0] + length, y = p[1] - .42 * length
                const u = q[0] + length, v = q[1] - .42 * length
                shadow.moveTo(x, y)
                shadow.lineTo(u, v)
                shadow.lineTo(u - 10.5 * lift, v + 4.41 * lift)
                shadow.lineTo(x - 10.5 * lift, y + 4.41 * lift)
                shadow.closePath()
              }
              p = q
            }
          }
        }
        fill(shadow, 'rgba(0,31,43,' + .51 * ease(.05, 1, lift) + ')')
      }

      for (const [i, layer] of land.entries()) {
        const { rings, path } = layer
        if (!rings.length) continue
        const h = i / land.length
        const edge = i === 0 || i % 4 === 0
        if (pixels > 1) {
          ctx.save()
          ctx.translate(dz * .85 + dx * .18, -dy * .36)
          fill(path, 'rgba(12,36,37,' + .49 * facets + ')')
          ctx.restore()
        }
        if (pixels > .28) fill(path, '#233d3a')
        ctx.translate(-dx, -dy)
        if (facets) {
          const faces = walls.map(() => new Path2D())
          for (const ring of rings) {
            let p = ring[ring.length - 1]
            for (const q of ring) {
              const [x, y, nx, ny, shade] = q
              if (s * nx + c * ny > 0 && Math.abs(c * x - s * y) < halfW &&
                  Math.abs(s * x + c * y - i * dz) < halfH) {
                const face = faces[shade]
                face.moveTo(p[0], p[1])
                face.lineTo(x, y)
                face.lineTo(x + dx, y + dy)
                face.lineTo(p[0] + dx, p[1] + dy)
                face.closePath()
              }
              p = q
            }
          }
          faces.forEach((face, j) => fill(face, walls[j]))
        }
        const base = i === 0 ? [249, 222, 159] : i === 1 ? [225, 201, 143] :
          [93 + 175 * h, 137 + 101 * h, 109 + 76 * h]
        fill(path, color([249 - 75 * h, 235 - 63 * h, 185 - 74 * h], base, lift))
        stroke(path, color(edge ? [60, 82, 68] : [145, 132, 86], [255, 235, 172], lift),
          mix(edge ? 1.65 : .85, 1.35, lift) / scale)
      }
    }

    function marker(lift, zoom, pitch, yaw, t) {
      const r = 13 + zoom * 9
      const rise = 150 * lift * sin(pitch)
      ctx.save()
      ctx.scale(1, cos(pitch))
      for (let i = 0; i < 2; i++) {
        ctx.strokeStyle = i ? '#fff5d9' : '#da321a'
        ctx.lineWidth = i ? 2.6 : 3.4
        ctx.beginPath()
        ctx.arc(0, 0, r * (i ? 2 : 2.35) + (1 - lift) * 5 * sin(4 * PI * t), 0, 2 * PI)
        ctx.stroke()
      }
      if (rise) {
        const sx = rise * 1.18 * cos(yaw - .4), sy = rise * 1.18 * sin(yaw - .4)
        ctx.strokeStyle = '#062c3b77'
        ctx.lineWidth = 5
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(sx, sy)
        ctx.stroke()
        disc(sx, sy, r, '#062c3b66')
      }
      disc(0, 0, r * .48, '#fffce5')
      ctx.restore()
      if (rise) {
        ctx.fillStyle = '#333b39'
        ctx.fillRect(-3, -rise, 7, rise)
        ctx.fillStyle = '#fff1cf'
        ctx.fillRect(-2, -rise, 3, rise)
      }
      const head = ctx.createRadialGradient(-.4 * r, -rise - .48 * r, 0, 0, -rise, 1.04 * r)
      head.addColorStop(0, '#ffdd9b')
      head.addColorStop(.27, '#ff5630')
      head.addColorStop(.68, '#e12812')
      head.addColorStop(1, '#811609')
      disc(0, -rise, r, head)
    }

    return function draw(t, view = 0) {
      t = min(.95, t)
      const zoom = ease(.055, .94, t)
      const lift = ease(.205, .79, t)
      const chart = 1 - ease(.1, .36, t)
      const scale = .57 * 5.65 ** zoom
      const yaw = .18 - .29 * zoom + .22 * sin(zoom * PI) + view * mix(.09, .42, zoom)
      const pitch = 1.04 * ease(.16, .91, t)
      const x = mix(1420, 1110, ease(.04, .78, t))
      const y = mix(866, 625, ease(.03, .6, t)) - 158 * ease(.51, .93, t)
      ctx.save()
      ctx.lineJoin = 'round'
      ctx.translate(x, y)
      ctx.save()
      ctx.scale(scale, scale * cos(pitch))
      ctx.rotate(yaw)
      water(lift, scale)
      ctx.save()
      terrain(lift, scale, yaw, pitch)
      ctx.restore()
      if (chart) {
        ctx.globalAlpha = chart
        ctx.fillStyle = '#193d47'
        ctx.textAlign = 'center'
        ctx.font = 'italic 44px Georgia'
        ctx.fillText('Gull Rocks', -748, 226)
        ctx.translate(-400, -588)
        ctx.rotate(.13)
        ctx.font = 'bold 50px Georgia'
        ctx.letterSpacing = '13px'
        ctx.lineWidth = 7
        ctx.strokeStyle = '#ede2b3c2'
        ctx.strokeText('BRIAR ISLAND', 0, 0)
        ctx.fillText('BRIAR ISLAND', 0, 0)
      }
      ctx.restore()
      marker(lift, zoom, pitch, yaw, t)
      ctx.restore()

      const shade = ctx.createRadialGradient(1110, 424, 290, 1080, 419, 1280)
      shade.addColorStop(0, '#0a243200')
      shade.addColorStop(1, 'rgba(4,23,36,' + lift * .69 + ')')
      ctx.fillStyle = shade
      ctx.fillRect(0, 0, 1920, 1080)
      if (lift) {
        const sun = ctx.createLinearGradient(660, 0, 540, 580)
        sun.addColorStop(0, 'rgba(255,231,186,' + .25 * lift + ')')
        sun.addColorStop(1, '#ffe7ba00')
        ctx.fillStyle = sun
        ctx.fillRect(0, 0, 1920, 1080)
      }
      if (chart) {
        ctx.save()
        ctx.globalAlpha = chart
        ctx.translate(251, 809)
        ctx.rotate(yaw)
        compass()
        ctx.restore()
      }
      ctx.save()
      ctx.fillStyle = lift < .5 ? '#103949' : '#fff4d9'
      ctx.textAlign = 'left'
      const end = ease(.71, .9, t)
      ctx.globalAlpha = ctx.canvas.dataset.artworkOnly === 'true' ? 0 : max(1 - ease(.18, .39, t), end)
      ctx.translate(101, end ? 982 : 211)
      ctx.letterSpacing = end ? '-4px' : '-6px'
      ctx.font = end ? '97px Georgia' : '132px Georgia'
      ctx.fillText('Find the', 0, 0)
      const start = end ? ctx.measureText('Find the').width + 25 : 0
      ctx.font = end ? 'italic 114px Georgia' : 'italic 204px Georgia'
      ctx.fillText('cove.', start, end ? 0 : 164)
      ctx.restore()
      ctx.fillStyle = tooth
      ctx.fillRect(0, 0, 1920, 1080)
    }
  }
})()
