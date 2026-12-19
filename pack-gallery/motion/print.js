;(() => {
  (window.MotionStudies ??= Object.create(null)).print = function (ctx, word) {
    const W = 1920, H = 1080, tau = 2 * Math.PI
    const scale = Math.min(1, Math.max(1 / 3, ctx.canvas.width / W))
    const stock = '#ffcf32', white = '#fff6d9', red = '#ff4825', blue = '#00c8ee', ink = '#0a223a'
    const clamp = x => Math.max(0, Math.min(1, x))
    function ease(x) {
      x = clamp(x)
      return x * x * (3 - 2 * x)
    }
    // Bleed leaves room to pull the screens apart at either end of the control.
    const bx = 84, by = 60, sw = W + bx * 2, sh = H + by * 2
    function surface() {
      const sheet = document.createElement('canvas')
      sheet.width = Math.round(sw * scale)
      sheet.height = Math.round(sh * scale)
      const g = sheet.getContext('2d')
      g.scale(sheet.width / sw, sheet.height / sh)
      g.translate(bx, by)
      return g
    }

    // A light ground under the three transparent inks keeps the blue luminous.
    const base = surface()
    const plates = [blue, red, ink].map(color => ({ color, g: surface() }))
    const layers = [base, ...plates.map(p => p.g)]
    function paint(color, shape, over = false) {
      const path = typeof shape === 'string' ? new Path2D(shape) : shape
      if (!over) {
        base.fillStyle = color === stock ? stock : white
        base.fill(path)
      }
      for (const p of plates) {
        if (over && p.color !== color) continue
        p.g.globalCompositeOperation = p.color === color ? 'source-over' : 'destination-out'
        p.g.fillStyle = color
        p.g.fill(path)
      }
      return path
    }
    function oval(color, x, y, rx, ry = rx, angle = 0) {
      const path = new Path2D()
      path.ellipse(x, y, rx, ry, angle, 0, tau)
      return paint(color, path)
    }
    // Each tint is a rotated dot grid cut to its own printing shape.
    function tint(path, color, x, y, w, h, pitch, angle, density, over = false) {
      const dots = new Path2D(), c = Math.cos(angle), s = Math.sin(angle)
      const n = Math.ceil(Math.hypot(w, h) / pitch / 2)
      for (let j = -n; j <= n; j++) {
        for (let i = -n; i <= n; i++) {
          const u = 0.5 + (i * c - j * s) * pitch / w
          const v = 0.5 + (i * s + j * c) * pitch / h
          if (u < 0 || u > 1 || v < 0 || v > 1) continue
          const r = pitch * clamp(density(u, v)) * .5
          if (r < .65) continue
          dots.moveTo(x + u * w + r, y + v * h)
          dots.arc(x + u * w, y + v * h, r, 0, tau)
        }
      }
      for (const g of layers) {
        g.save()
        g.clip(path)
      }
      paint(color, dots, over)
      for (const g of layers) g.restore()
    }

    base.fillStyle = stock
    base.fillRect(0, 0, W, H)
    const sun = new Path2D()
    sun.arc(1398, 305, 442, 0, tau)
    base.fillStyle = red
    base.fill(sun)
    base.save()
    base.clip(sun)
    base.fillStyle = stock
    const flecks = new Path2D()
    for (let j = 0; j < 37; j++) {
      for (let i = 0; i < 58; i++) {
        const x = 940 + (i + (j % 2) * .5) * 16
        const y = 255 + j * 14
        const r = 8 * Math.pow(j / 36, 1.6)
        flecks.moveTo(x + r, y)
        flecks.arc(x, y, r, 0, tau)
      }
    }
    base.fill(flecks)
    base.restore()

    // Wake, foam and the two curling sheets thrown up by the fish.
    const pool = paint(blue, 'M-90 832Q342 786 803 857L511 854Q668 894 1241 894L1447 927Q1724 829 2010 782V1150H-90Z')
    tint(pool, ink, -95, 787, 2110, 380, 19, .3, (u,v) => v * .94, true)
    paint(ink, 'M-90 939Q423 888 891 967Q352 929 145 988Q580 951 1267 1084H-10ZM2010 878Q1858 884 1687 973L2010 923Z')
    paint(white, 'M-90 878Q262 838 689 904Q266 866 -90 912ZM250 1017Q594 984 1065 1150H814Q477 1018 250 1017ZM711 926Q934 913 1168 965Z')
    paint(blue, 'M-90 1016Q286 944 682 1016Q246 975 -90 1074ZM438 1043L804 1150H674Z')
    paint(ink, 'M56 780Q289 752 590 800Q290 782 56 780ZM590 828L962 863Q805 828 590 828Z')
    paint(white, 'M807 877Q1163 928 1318 897Q1086 800 1033 760Q1248 826 1310 818C1253 724 1352 821 1430 881Q1486 915 1556 872C1640 831 1754 587 2010 534Q1842 609 1815 705Q1916 655 2010 673L2010 833Q1820 814 1628 945Q1442 1033 1202 986Q1303 982 1365 961Z')
    paint(blue, 'M1127 801Q1318 848 1428 927Q1307 883 1127 801ZM1601 888C1718 786 1721 702 1874 598Q1765 717 1766 784Q1820 715 2010 697Q1797 762 1767 841Q1873 767 2010 761L2010 811Q1818 797 1630 937Z')
    paint(ink, 'M1662 881Q1796 715 1829 702Q1748 802 1748 832Q1831 775 1884 767Q1810 811 1765 850ZM995 897Q1296 905 1443 969Q1273 931 995 897Z')
    paint(white, 'M1068 1016Q1415 1046 1736 990Q1575 1061 1068 1016ZM1650 1072Q1757 988 2010 970V992Z')
    // Rear wing, short tail, then the long sweep of the back and crown.
    paint(ink, 'M840 462C711 293 697 78 554 -70L724 -70Q808 32 859 173L792 -35Q918 83 937 210Q939 120 925 39Q1031 115 997 426Z')
    const farWing = paint(blue,'M846 431Q760 171 634 -28L686 -24Q823 173 852 299Q842 214 757 29Q862 169 887 295L871 196Q910 247 915 328L951 174Q995 249 964 409Z')
    tint(farWing, ink, 664, 0, 340, 445, 14, -.22, (u,v) => 1 - v, true)
    paint(ink, 'M580 395Q402 352 143 391Q182 446 386 458L174 454Q254 534 594 531Z')
    paint(blue, 'M167 394Q361 374 552 413Q365 432 167 394ZM217 470Q429 491 523 474Q392 527 217 470Z')
    paint(white,'M181 421L478 451Q272 448 181 421Z')
    const body = paint(ink, 'M393 456C534 375 638 312 789 354L919 355L829 307L964 323L928 288L1025 314L1007 285C1207 285 1280 397 1314 530L1548 840L1210 649Q1144 712 966 692C726 675 602 532 474 508L511 498Z')
    const belly = paint(red, 'M460 465Q631 413 860 493L1127 657C940 753 702 608 582 524L604 556L490 498L553 505Z')
    tint(belly,ink,450,408,680,310,17,.25,(u,v) => 1.3 - v * 1.2 - u * .65,true)
    paint(stock, 'M591 498Q780 544 878 657Q797 607 692 568L735 609Z')
    paint(white,'M858 540C975 537 1036 591 1082 595L1218 589L1210 646Q1131 702 979 684L1010 666L927 667L963 651L897 631L935 626Z')
    paint(blue,'M832 344Q1047 305 1150 378L1019 366L1062 391Q914 362 825 384Z')
    tint(body, blue, 987, 286, 345, 238, 17, -.43, (u,v) => .98 - 1.25 * v)
    paint(blue, 'M929 319Q1161 327 1264 469Q1133 348 929 319ZM947 372Q1102 375 1195 439Q1075 397 947 372ZM1158 321Q1268 367 1299 502Q1247 384 1158 321Z')
    // White neck flash, orange ear coverts and the dark line through the eye.
    paint(white, 'M835 390Q908 368 1059 417L998 428L1025 440L958 489Z')
    const cheek = paint(red,'M903 462Q991 459 1085 442L1054 463Q1100 446 1157 453Q1112 477 1127 522L1063 533L1084 548Q1015 544 903 462Z')
    tint(cheek,stock,908,443,249,110,12,.4,(u,v) => .9 - u)
    paint(blue,'M916 524Q1005 559 1127 549L1095 569L1186 545Q1174 584 1221 595Q1091 648 916 524Z')
    paint(white,'M1043 589Q1149 625 1219 580L1241 608Q1168 667 1043 589Z')
    paint(ink,'M1084 535Q1166 504 1252 523L1308 561L1270 609Q1193 579 1155 542Z')
    paint(stock, 'M1221 467Q1277 481 1295 527L1245 508Z')
    paint(white, 'M1124 459Q1180 391 1243 464Q1181 424 1124 459Z')
    oval(stock,1182,494,58)
    oval(ink,1183,494,51)
    oval(blue,1187,498,43)
    oval(ink,1192,494,40)
    oval(white,1203,477,13)
    oval(white,1176,506,5)
    paint(ink, 'M1210 649L1233 545L1314 530L1548 840Z')
    paint(blue, 'M1256 539L1303 543L1487 774Z')
    paint(red, 'M1223 611L1230 634L1523 820Z')
    paint(white,'M1235 582L1507 799L1241 598Z')
    // Near wing. Each primary has its own curved shaft and split vane.
    paint(ink, 'M922 522Q817 308 677 231Q551 166 322 119Q174 86 -98 -111L-98 35Q65 171 198 194L-12 159Q26 231 239 264L27 256Q34 319 298 327L143 343Q249 399 435 368L353 409Q472 421 583 401Q715 552 922 522Z')
    const vanes = [
      'M-47 -26Q124 126 544 202Q197 175 -7 12Z',
      'M-49 32Q148 179 542 230Q177 218 -6 65Z',
      'M15 183Q209 234 548 252Q212 281 15 183Z',
      'M65 273Q271 297 552 274Q293 350 65 273Z',
      'M190 350Q349 350 560 297Q372 390 190 350Z',
      'M399 399Q500 366 606 315Q532 397 399 399Z'
    ]
    for (const vane of vanes) paint(blue, vane)
    paint(white,'M63 85Q182 169 369 195Q185 182 63 85ZM98 224L352 259Q174 250 98 224ZM176 313L382 312Q266 328 176 313Z')
    const wing = paint(blue,'M315 116C522 127 794 189 914 513Q718 487 584 370L504 388L542 348L433 369L494 319L366 331L475 282L337 279L456 246L326 219L431 209L300 160L401 171Z')
    tint(wing,ink,307,121,621,397,16,.72,(u,v) => .88 - 1.2 * u + v * .41,true)
    paint(ink, 'M448 169Q637 185 772 356Q645 248 448 169ZM501 249Q632 246 770 389Q633 290 501 249ZM524 319Q646 304 809 455Q627 353 524 319ZM585 383Q698 390 813 480Q676 439 585 383Z')
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 6 - row; i++) {
        const x = 546 + 41 * i + row * 43
        const y = 200 + 60 * row + 12 * i + 3.1 * i * i + row * i * 3
        oval(row === 0 ? white : ink, x, y, 15 - i, 5, .36 + i * .12)
      }
    }
    paint(ink,'M672 466Q826 511 869 466L935 524Q841 584 672 466Z')
    paint(blue,'M718 490L908 508Q832 551 718 490Z')
    paint(white,'M771 512L878 515Q840 527 771 512Z')

    // The minnow arcs up across the point of the bill.
    paint(ink,'M1507 845Q1570 790 1664 835L1722 801L1713 850Q1746 872 1770 906Q1822 901 1871 852L1852 923L1906 956Q1831 968 1774 934L1705 931L1734 960L1651 932Q1555 930 1507 845Z')
    paint(red,'M1523 849Q1640 776 1770 918L1817 909L1855 878L1837 926L1882 950Q1823 949 1773 924Q1650 948 1523 849Z')
    const flank = paint(white,'M1523 849Q1636 835 1770 918Q1619 943 1523 849Z')
    tint(flank,blue,1523,843,257,90,11,-.56,(u,v) => .96 - .93 * v)
    paint(ink,'M1588 824Q1643 855 1598 902Q1622 862 1588 824ZM1639 877L1708 887L1650 898Z')
    oval(white,1562,852,19)
    oval(ink,1560,852,12)
    oval(white,1556,848,4)
    paint(ink,'M1519 851L1551 885L1520 870Z')
    paint(white,'M1422 904Q1403 834 1369 809Q1420 821 1462 883ZM1478 946Q1546 911 1603 945Q1529 949 1478 946Z')
    oval(white,1479,864,10,22,-.39)
    oval(white,1625,773,10,24,.35)
    oval(white,1690,624,7,12,.5)

    // Use the same seeded pulp and tiny ink skips on every impression.
    let seed = 67
    const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296)
    const grain = document.createElement('canvas')
    grain.width = grain.height = 384
    const paper = grain.getContext('2d')
    const image = paper.createImageData(384, 384)
    for (let i = 0; i < image.data.length; i += 4) {
      const shade = random() < .48 ? 0 : 255
      image.data[i] = image.data[i + 1] = image.data[i + 2] = shade
      image.data[i + 3] = 15 * random() ** 2
    }
    paper.putImageData(image, 0, 0)
    for (let i = 0; i < 860; i++) {
      paper.fillStyle = random() > .3 ? '#fff9d92e' : '#291e1e19'
      paper.fillRect(random() * 384, random() * 384, .5 + random() * 3, 1 + random())
    }
    const texture = ctx.createPattern(grain, 'repeat')

    // One repeating row per ink. Moving across the row grows the dots until
    // they touch, so even a large screen needs only a few hundred arcs.
    const mask = surface()
    const strip = document.createElement('canvas')
    strip.width = Math.ceil(2500 * scale)
    const row = strip.getContext('2d')
    function screen(plate, phase, pitch, angle, reverse = false) {
      if (phase >= 1) return plate.g.canvas
      const height = Math.round(pitch * scale)
      if (strip.height !== height) strip.height = height
      else row.clearRect(0, 0, strip.width, height)
      const key = plate.color === ink
      const count = strip.width / height
      row.beginPath()
      for (let i = 0; i < count; i++) {
        const d = reverse ? 1 - i / count : i / count
        const wave = ease((phase * 1.34 - d) / .34)
        const size = (key ? .394 : .32) + .1 * Math.sin(d * 22 - phase * 11)
        const radius = height * (size + (.77 - size) * wave)
        const x = (i + .5) * height
        for (let y = height * .5; y < 2 * height; y += height) {
          row.moveTo(x + radius, y)
          row.arc(x, y, radius, 0, tau)
        }
        if (radius > height * .5) {
          row.moveTo(x + radius, -height * .5)
          row.arc(x, -height * .5, radius, 0, tau)
        }
      }
      row.fill()
      mask.globalCompositeOperation = 'source-over'
      mask.clearRect(-bx, -by, sw, sh)
      mask.save()
      mask.translate(W / 2, H / 2)
      mask.rotate(angle)
      mask.scale(1 / scale, 1 / scale)
      mask.translate(-strip.width / 2, 0)
      mask.fillStyle = mask.createPattern(strip, 'repeat-y')
      mask.fillRect(0, -strip.width / 2, strip.width, strip.width)
      mask.restore()
      mask.globalCompositeOperation = 'source-in'
      mask.drawImage(plate.g.canvas, -bx, -by, sw, sh)
      return mask.canvas
    }

    // A second, smaller wave follows the bill. Keep its cyan centres on
    // the same registration as the water, even on the held impression.
    const spray = [[1744,563,16,.78],[1665,694,11,.46],[1885,455,22,.8],[1831,478,8,.91],
      [991,785,10,-1.16],[890,746,17,-1.22],[1143,757,11,-.94],[1267,796,6,-.72],[1894,634,11,.9]]
    function splash(t, dx, dy) {
      for (let i = 0; i < spray.length; i++) {
        const [x, y, r, angle] = spray[i]
        const u = clamp((t - .53 - (i % 4) * .024) / .32)
        if (!u) continue
        const travel = 1 - (1 - u) ** 2
        const px = 1534 + (x - 1534) * travel
        const py = 872 + (y - 872) * travel - 210 * u * (1 - u)
        const size = r * ease(u * 3)
        const tilt = angle * (.68 + .32 * u)
        ctx.globalCompositeOperation = 'source-over'
        ctx.fillStyle = white
        ctx.beginPath()
        ctx.ellipse(px, py, size, size * 2.5, tilt, 0, tau)
        ctx.fill()
        ctx.globalCompositeOperation = 'multiply'
        ctx.fillStyle = blue
        ctx.beginPath()
        ctx.ellipse(px + dx + 2, py + dy + 4, size * .69, size * 1.87, tilt, 0, tau)
        ctx.fill()
      }
    }

    return function draw(t, view = 0) {
      ctx.save()
      ctx.drawImage(base.canvas, -bx, -by, sw, sh)
      ctx.globalCompositeOperation = 'multiply'
      const c = 1 - ease(t / .63), r = 1 - ease((t - .15) / .58), k = 1 - ease((t - .34) / .57)
      const dx = -44 * c + 37 * view, dy = -36 * c - 17 * view
      ctx.drawImage(screen(plates[0], t / .57, 30, .24), -bx + dx, -by + dy, sw, sh)
      ctx.drawImage(screen(plates[1], (t - .12) / .55, 26, -.35, true), -bx + 50 * r - 31 * view, -by + 28 * r + 24 * view, sw, sh)
      ctx.drawImage(screen(plates[2], (t - .26) / .6, 21, .71), -bx - 16 * k, -by + 18 * k, sw, sh)
      splash(t, dx, dy)
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = texture
      ctx.fillRect(0, 0, W, H)
      ctx.restore()
    }
  }
})()
