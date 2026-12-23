style({
  id:'liquid-glass',name:'Liquid glass',fits:['look','play'],
  when:'Something beautiful sits behind the controls, like a photo, a map or a video.',
  rules:['Glass is for controls only. The facts sit on the picture itself.','It bends and magnifies what is behind it, so it feels like a real lens.','Each pane has a tint and a bright edge, so words stay readable on any photo.'],
  ruin:'Glass on top of glass, or glass on a plain background with nothing to bend.',
  look:['#6fa9d6','#ffffff','#17314a','#e8a26a'],type:'Geist, 600 and 300',
  css:`.s{color:#fff;background:#17314a}
.pic{position:absolute;inset:-10px;background-size:cover;background-position:50%;transition:none}
.shade{position:absolute;inset:0;background:linear-gradient(#0b1c2db8,#0b1c2d5c 34%,#0b1c2d00 52%,#0b1c2d80)}
.head{position:absolute;left:28px;right:28px;top:44px;text-align:center}
.head b{display:block;font-weight:300;font-size:124px;line-height:1;letter-spacing:-.075em;margin:2px 0 4px;padding-left:.12em}.head strong{display:block;font-weight:650;font-size:28px;letter-spacing:-.04em;line-height:1.1}
.g{position:absolute;border-radius:40px;background:#1d3a5752;backdrop-filter:blur(9px) saturate(1.5);-webkit-backdrop-filter:blur(9px) saturate(1.5);box-shadow:inset 0 0 0 1px #ffffff38,inset 1.5px 1.5px 1px #ffffffb0,inset -1.5px -1.5px 1px #ffffff70,inset 0 0 22px #ffffff2e,0 14px 34px #00142a47}
.bend .g{backdrop-filter:url(#lens) blur(1.5px) saturate(1.45)}
.pill{height:62px;width:160px;top:612px;display:flex;align-items:center;justify-content:center;gap:9px;font-weight:600;border-radius:31px}.pill svg{width:23px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.bar{left:18px;width:354px;top:694px;height:112px}
.hrs{position:absolute;left:14px;top:0;width:326px;height:112px;display:flex}
.hrs span{flex:1;text-align:center;padding-top:28px;font-weight:600;font-size:18px}.hrs small{display:block;font-size:14.5px;font-weight:550;margin-bottom:9px}
.bar>.hrs{-webkit-mask:linear-gradient(90deg,#000 calc(var(--x) - 35px),#0000 0 calc(var(--x) + 35px),#000 0);mask:linear-gradient(90deg,#000 calc(var(--x) - 35px),#0000 0 calc(var(--x) + 35px),#000 0)}
.puck{position:absolute;top:-10px;width:66px;height:132px;border-radius:33px;overflow:hidden;background:#ffffff2e;backdrop-filter:blur(3px) brightness(1.12);-webkit-backdrop-filter:blur(3px) brightness(1.12);box-shadow:inset 0 0 0 1px #ffffff80,inset 2px 3px 2px #fff,inset -2px -3px 2px #ffffff90,inset 0 0 18px #ffffff66,0 10px 24px #00142a66}
.puck .hrs{top:10px;transform-origin:0 56px}
.bar:has(:focus-visible) .puck{outline:3px solid #fff;outline-offset:3px}`,
  html:()=>{
    const row=day.map(d=>`<span><small>${d.hour-12}</small>${d.temp}°</span>`).join('')
    // The lens map: red pushes sideways, green pushes up and down, the grey middle leaves the picture alone.
    const map=(w,h)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="${w}" height="${h}" fill="#000"/><rect width="${w}" height="${h}" fill="url(#x)"/><rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="12" y="12" width="${w-24}" height="${h-24}" rx="24" fill="#808000" filter="url(#b)"/></svg>`)
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lens" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox"><feImage href="${map(354,112)}" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale=".28" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
<div class="pic" style="background-image:url(../make/web/images/climb.webp)"></div><div class="pic" style="background-image:url(../make/web/images/dawn.webp)"></div><div class="pic" style="background-image:url(../make/web/images/lake.webp);background-position:38% 50%"></div><div class="shade"></div>
<div class="head"><span>Old Harbour, <span data-t="time"></span></span><b data-t="deg"></b><strong data-t="say"></strong><span data-t="why"></span></div>
<div class="g pill" style="left:28px"><svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z"/></svg><span data-t="pct"></span></div><div class="g pill" style="right:28px"><svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/></svg><span data-t="kmh"></span></div>
<div class="g bar"><div class="hrs" aria-hidden="true">${row}</div><div class="puck" aria-hidden="true"><div class="hrs">${row}</div></div>${slider}</div>`
  },
  draw(q,s){
    if(!q('.s').tried){q('.s').tried=1;if(navigator.userAgentData?.brands.some(b=>b.brand==='Chromium'))q('.s').classList.add('bend')}
    // The lens rests on whole hours and slips quickly between them.
    const step=Math.min(7,Math.floor(s.h-14)),part=clamp((s.h-14-step-.35)/.3),[a,b,c]=q.all('.pic'),x=32.1+(step+part*part*(3-2*part))*36.22
    a.style.filter=`saturate(${1-s.wet*.75}) brightness(${1-s.wet*.28})`
    b.style.opacity=clamp((s.h-17.6)/1);c.style.opacity=clamp((s.h-19.3)/.9)
    const puck=q('.puck');puck.style.left=x-33+'px';q('.bar').style.setProperty('--x',x-14+'px')
    puck.firstElementChild.style.transform=`translateX(${33-(x-14)*1.42-14}px) scale(1.42)`
  }
})
style({
  id:'skeuomorphism',name:'Skeuomorphism',fits:['play','check'],
  when:'People already know the real object, such as a dial, a mixer or a notebook.',
  rules:['Light comes from one side only, on every part.','The controls work like the real thing. Turn the knob and the needle swings.','Lettering is printed or cut into the material, with ink that fits it.'],
  ruin:'Leather and screws around controls that behave like ordinary buttons.',
  look:['#3a1d10','#c9a25c','#efe5cf','#7a1f12'],type:'Bodoni Moda 850, Alegreya Sans 800',
  css:`.s{background:#2a140b url(art/barometer.webp) 0 0/390px 844px}
svg{position:absolute;inset:0}
text{text-anchor:middle;font-family:"Bodoni Moda",serif;font-weight:850;fill:#2b1a10}
.needle{filter:drop-shadow(5px 8px 3px #3a20108a);transform-origin:195px 251px}
.cut text,.deg{font-family:"Alegreya Sans",sans-serif;font-weight:800}
.cut text,.cut{fill:#2f1a06;filter:drop-shadow(0 1px 0 #ffe9b8aa)}
.sheen{position:absolute;left:61px;top:117px;width:268px;height:268px;border-radius:50%;background:linear-gradient(128deg,#ffffff70 4%,#ffffff14 33%,#fff0 34%,#fff0 80%,#ffffff26);pointer-events:none}
.plate{position:absolute;left:58px;right:58px;top:464px;height:88px;display:grid;align-content:center;text-align:center;color:#2b1704;font:850 27px/1.05 "Bodoni Moda",serif;letter-spacing:-.01em;text-shadow:0 1px 0 #ffe9b8b0}.plate small{font:800 17px/1.2 "Alegreya Sans",sans-serif;margin-top:5px;letter-spacing:0}
.turn{position:absolute;left:75px;top:595px;width:240px;height:240px;border-radius:50%}.turn:has(:focus-visible){outline:4px solid #ffe2a0}`,
  html:()=>{
    const spot=(cx,cy,r,a)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)].map(n=>n.toFixed(1))
    let t=''
    for(let n=0;n<=50;n++){const a=-125+n*5,big=n%5===0,[x,y]=spot(195,251,130,a),[u,v]=spot(195,251,big?115:122,a);t+=`<path d="M${x} ${y}L${u} ${v}" stroke="#2b1a10" stroke-width="${big?2.2:1}"/>`}
    const word=(w,a,size=19)=>{const [x,y]=spot(195,251,92,a);return `<text x="${x}" y="${y}" font-size="${size}" transform="rotate(${a} ${x} ${y})">${w}</text>`}
    const hours=day.map((d,n)=>{const [x,y]=spot(195,714.6,86,-120+n*30);return `<text x="${x}" y="${+y+7}" font-size="22">${d.hour-12}</text>`}).join('')
    return `<svg viewBox="0 0 390 844" aria-hidden="true">${t}${word('Stormy',-104)}${word('Rain',-60,24)}${word('Change',0,22)}${word('Fair',60,24)}${word('Very dry',106)}<text x="195" y="322" font-size="16">Old Harbour</text><text x="195" y="346" class="deg" font-size="22" data-t="deg"></text><g class="cut">${hours}</g><g class="needle"><path d="M195 131l4.5 88-1.5 52 7 22a10 10 0 1 1-20 0l7-22-1.5-52Z" fill="#7a1f12"/><circle cx="195" cy="251" r="9" fill="#c99f55" stroke="#6d4a16"/><circle cx="192.500" cy="248" r="3" fill="#fff1cc"/></g><g class="mark"><path d="M195 669v26" stroke="#2a1605" stroke-width="7" stroke-linecap="round"/><path d="M196.500 670v26" stroke="#ffeec2" stroke-width="1.500" stroke-linecap="round"/></g></svg><div class="sheen"></div><div class="plate"><span data-t="say"></span><small data-t="why"></small></div><div class="turn">${slider}</div>`
  },
  draw(q,s){
    q('.needle').style.transform=`rotate(${68-s.wet*142+s.p*18}deg)`
    q('.mark').setAttribute('transform',`rotate(${-120+s.p*240} 195 714.6)`)
  }
})
style({
  id:'tactile',name:'Tactile',fits:['play','work'],
  when:'People press the same few controls again and again.',
  rules:['Depth means one thing: this part can be pressed.','A pressed key stays down, loses its shadow and lights up.','Parts are big, and there are few of them. Labels are printed on the part they name.'],
  ruin:'Soft grey bumps with no edges. If you cannot see the button, it has failed.',
  look:['#ffbf1f','#23231f','#f4f1e6','#ff4a1c'],type:'Chakra Petch 700, Geist 650',
  css:`.s{background:#ffbf1f;padding:22px;color:#23231f}
.lcd{height:248px;border-radius:26px;background:#a9b795;box-shadow:0 0 0 9px #23231f,0 3px 0 10px #ffffff8c,inset 0 9px 16px #2c351f99,inset 0 -2px 3px #ffffff80;margin:9px;padding:20px 22px;font:600 19px/1.15 "Chakra Petch",monospace;color:#1a2113;position:relative;letter-spacing:-.01em}
.lcd b{display:block;font-weight:700;font-size:106px;line-height:.98;letter-spacing:-.07em;margin:2px 0 2px -5px;text-shadow:4px 5px 0 #1a211321}.lcd strong{font-weight:700;font-size:25px;display:block;letter-spacing:-.03em}.lcd>span:first-child{display:flex;justify-content:space-between}
.bars{position:absolute;right:22px;top:58px;display:grid;gap:5px;width:60px}.bars i{height:10px;background:#1a2113;opacity:.12}.bars .on{opacity:1}
.keys{display:grid;grid-template-columns:repeat(3,1fr);gap:20px 14px;margin-top:38px}
.keys button{height:94px;border-radius:19px;background:#f4f1e6;font:700 27px/1 "Chakra Petch",monospace;position:relative;box-shadow:inset 0 3px 1px #fff,inset 0 -4px 5px #b8b09a80,0 9px 0 #b9b19b,0 10px 0 1px #7b5800,0 17px 14px #7b58008c;transition:transform .09s,box-shadow .09s,background .15s;text-align:left;padding:0 16px}
.keys button:after{content:"";position:absolute;right:15px;top:50%;width:11px;height:11px;margin-top:-5px;border-radius:9px;background:#cfc8b2;box-shadow:inset 0 2px 3px #0005}
.keys [aria-pressed=true]{transform:translateY(8px);background:#23231f;color:#fff;box-shadow:inset 0 4px 7px #000,0 1px 0 #b9b19b,0 2px 0 1px #7b5800,0 3px 3px #7b580080}
.keys [aria-pressed=true]:after{background:#ff4a1c;box-shadow:0 0 14px 3px #ff4a1cb0,inset 0 1px 1px #ffd2c2}
.keys button:active{transform:translateY(9px)}
.keys button:focus-visible{outline:4px solid #23231f;outline-offset:5px}
.slot{position:relative;margin:40px 9px 0;height:104px}
.slot:before{content:"";position:absolute;left:0;right:0;top:43px;height:18px;border-radius:9px;background:#23231f;box-shadow:inset 0 5px 6px #000,0 2px 0 #ffffff8c}
.grip{position:absolute;top:3px;width:74px;height:94px;border-radius:17px;background:repeating-linear-gradient(90deg,#0000 0 6px,#0005 6px 9px,#fff5 9px 10px) 50% 50%/40px 56px no-repeat,#ff4a1c;box-shadow:inset 0 4px 2px #ffb39d,inset 0 -5px 5px #a72600a0,0 8px 0 #b22a02,0 20px 16px #7b5800a8}
.slot:has(:focus-visible) .grip{outline:4px solid #23231f;outline-offset:3px}
.slot:active .grip{translate:0 4px;box-shadow:inset 0 4px 2px #ffb39d,inset 0 -5px 5px #a72600a0,0 4px 0 #b22a02,0 10px 9px #7b5800a8}`,
  html:`<div class="lcd"><span><span>Old Harbour</span><span data-t="time"></span></span><b data-t="deg"></b><strong data-t="say"></strong><span data-t="why"></span><div class="bars" aria-hidden="true">${'<i></i>'.repeat(6)}</div></div>
<div class="keys">${day.map(d=>`<button data-h="${d.hour}" aria-label="${d.hour-12} pm">${d.hour-12}</button>`).join('')}</div><div class="slot"><div class="grip"></div>${slider}</div>`,
  draw(q,s){
    q.all('.bars i').forEach((b,n)=>b.className=s.chance>=(5-n)*17+3?'on':'')
    q('.grip').style.left=s.p*254+'px'
  }
})
style({
  id:'three-d',name:'3D',fits:['play','look'],
  when:'The app should feel like a toy, or a product needs to be seen from all sides.',
  rules:['Every object shares one clay, one light and one softness.','The objects carry the news. The sun walks out from behind the cloud as it clears.','The background stays flat, so the shapes do the work.'],
  ruin:'Stock clay hands and floating coins that say nothing about the product.',
  look:['#8fcaff','#ffb800','#ff3d3d','#23306f'],type:'Geist 800, tight',
  css:`.s{background:var(--bg);color:var(--ink)}
.s img{position:absolute;left:0;top:0;will-change:transform}
.drops img{width:52px}
.words{position:absolute;left:28px;right:28px;bottom:112px}
h2{font-weight:800;font-size:52px;line-height:.93;letter-spacing:-.07em}.words p{font-size:20px;font-weight:600;margin-top:12px}
.big{position:absolute;left:24px;top:30px;font-weight:800;font-size:92px;line-height:1;letter-spacing:-.085em}
.at{position:absolute;right:28px;top:44px;font-weight:700;font-size:20px}
.rail{position:absolute;left:28px;right:28px;bottom:30px;height:56px}.rail:before{content:"";position:absolute;inset:19px 0;border-radius:20px;background:var(--rail);box-shadow:inset 0 4px 6px #0003}
.knob{position:absolute;width:66px;top:-7px;filter:drop-shadow(0 7px 7px #0003)}
.rail:has(:focus-visible):before{outline:3px solid var(--ink);outline-offset:4px}`,
  html:`<span class="big" data-t="deg"></span><span class="at" data-t="time"></span>
<img class="star" src="art/star.webp" alt="" style="width:64px"><img class="star" src="art/star.webp" alt="" style="width:40px"><img class="star" src="art/star.webp" alt="" style="width:50px">
<img class="moon" src="art/moon.webp" alt="" style="width:200px"><img class="sun" src="art/sun.webp" alt="" style="width:250px"><img class="grey" src="art/grey.webp" alt="" style="width:250px"><div class="drops">${'<img src="art/drop.webp" alt="">'.repeat(7)}</div><img class="cloud" src="art/cloud.webp" alt="" style="width:290px"><img class="brolly" src="art/umbrella.webp" alt="" style="width:250px">
<div class="words"><h2 data-t="say"></h2><p data-t="why"></p></div><div class="rail"><img class="knob" src="art/sun.webp" alt="">${slider}</div>`,
  draw(q,s,ms=0){
    const put=(e,x,y,r=0,z=1,o=1)=>{e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${z.toFixed(3)})`;e.style.opacity=o}
    const bob=Math.sin(ms/1100)*5,box=q('.s'),down=clamp((s.h-18.3)/1.5)
    box.style.setProperty('--bg',mix('#8fcaff','#a9b9d6',s.wet,'#ffd9c2',s.gold*1.5,'#ffa27c',s.gold*.7,'#23306f',s.dark));box.style.setProperty('--ink',mix('#12205c','#ffffff',s.dark>.45?1:0));box.style.setProperty('--rail',mix('#5fa6e6','#7f93b8',s.wet,'#ea9a7c',s.gold*1.5,'#141d4b',s.dark))
    const dry=1-s.wet
    put(q('.sun'),98+dry*20,250-dry*90+down*210-bob*.5,s.h*24,.72+dry*.36,clamp(1.6-down*1.6))
    put(q('.moon'),112,430-s.dark*280+bob,-14+s.dark*8,1.05,s.dark)
    q.all('.star').forEach((e,n)=>put(e,[40,290,300][n],[330,150,390][n]+bob*(n-1),n*20+ms/90,s.dark,s.dark))
    put(q('.grey'),160+dry*300,130-bob,4,1,1-s.dark)
    put(q('.cloud'),34-dry*dry*205-s.dark*200,178+bob-dry*35,-2,1)
    q.all('.drops img').forEach((e,n)=>{const t=(ms/1300+n*.37)%1;put(e,[66,118,176,232,280,148,214][n]-dry*90,318+t*170,0,[.8,1,.7,.95,.75,.6,.85][n]*clamp(s.wet*3),Math.min(1,s.wet*3)*Math.min(1,t*6,(1-t)*5))})
    const up=clamp((17-s.h)/.6);put(q('.brolly'),84+(1-up)*330,322-(1-up)*40+bob,(1-up)*70,.94,up?1:0)
    q('.knob').style.left=s.p*268+'px'
  },
  tick:1
})
