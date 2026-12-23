style({
  id:'neubrutalism',name:'Neubrutalism',fits:['play','check'],
  when:'You want to be loud, cheap and cheerful, and get noticed in a boring field.',
  rules:['Black outline on everything, always the same width.','Shadows are hard and flat, and all fall the same way. Pressing closes the gap.','Flat bright colours with black text, so contrast is never a problem.'],
  ruin:'Using it for bad news. Nobody wants a bank error in hot pink.',
  look:['#b9f53b','#7cc7ff','#ff7ac6','#ff8a1f'],type:'Archivo Condensed 850, Geist 700',
  css:`.s{background:var(--bg);color:#000;padding:20px;font-weight:650}
.b{border:4px solid #000;background:#fff;box-shadow:7px 7px 0 #000;position:relative}
.top{display:flex;justify-content:space-between;align-items:center;height:54px;padding:0 14px;font-weight:750;font-size:19px}
.main{margin-top:20px;height:438px;background:#fff;overflow:hidden}
h2{font:850 71px/.88 "Archivo Condensed",Impact,sans-serif;text-transform:uppercase;letter-spacing:-.045em;padding:16px 14px;position:relative}
.main svg{position:absolute;right:6px;bottom:18px;width:248px;transition:rotate .35s cubic-bezier(.3,1.7,.5,1);rotate:var(--r)}
.main p{position:absolute;z-index:1;left:14px;bottom:14px;background:#000;color:#fff;padding:5px 10px;font-weight:700}
.three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:15px;margin-top:21px}.three .b{height:108px;padding:10px 11px}.three strong{display:block;font:850 48px/1 "Archivo Condensed",Impact,sans-serif;letter-spacing:-.03em;margin-top:6px}
nav{display:grid;grid-template-columns:repeat(5,1fr);gap:11px 12px;margin-top:23px}
nav button{height:54px;border:4px solid #000;background:#fff;font-weight:800;font-size:19px;box-shadow:5px 5px 0 #000;transition:translate .08s,box-shadow .08s}
nav button:active,nav [aria-pressed=true]{translate:5px 5px;box-shadow:0 0 0 #000;background:#ff7ac6}
nav button:focus-visible{outline:4px solid #000;outline-offset:3px}`,
  html:`<div class="b top"><span>Old Harbour</span><span data-t="time"></span></div>
<div class="b main"><h2 data-t="say"></h2><svg viewBox="0 0 220 220" aria-hidden="true"><g stroke="#000" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M110 26v136q0 30 24 30t24-26" fill="none" stroke-width="18"/><path d="M110 60v102q0 30 24 30t24-26" fill="none" stroke="#ff8a1f" stroke-width="7"/><path d="M14 118C18 58 60 26 110 26s92 32 96 92q-16-16-32 0-16-16-32 0-16-16-32 0-16-16-32 0-16-16-32 0-16-16-32 0Z" fill="#ff7ac6"/><path d="M110 26C88 48 78 80 78 118q16-16 32 0 16-16 32 0c0-38-10-70-32-92Z" fill="#ffe23b"/></g></svg><p data-t="why"></p></div>
<div class="three"><div class="b" style="background:#ff8a1f">Now<strong data-t="deg"></strong></div><div class="b" style="background:#ffe23b">Rain<strong data-t="pct"></strong></div><div class="b">Wind<strong data-t="wind"></strong></div></div>
<nav aria-label="Time of day">${day.map(d=>`<button data-h="${d.hour}" aria-label="${d.hour-12} pm">${d.hour-12}</button>`).join('')}</nav>`,
  draw(q,s){const b=q('.s');b.style.setProperty('--bg',s.need==='Yes'?'#7cc7ff':s.need==='Maybe'?'#c9a8ff':'#b9f53b');b.style.setProperty('--r',s.need==='Yes'?'-8deg':s.need==='Maybe'?'38deg':'128deg')}
})
style({
  id:'illustrated',name:'Illustrated',fits:['read','play'],
  when:'The subject is hard to photograph, or the app needs a friendly face.',
  rules:['Every shape comes from one hand: flat colour, no outlines, the same few curves.','The drawing tells the news. The walker opens or shuts the umbrella.','A small set of colours, and all of them shift together with the light.'],
  ruin:'Generic people with tiny heads from a stock pack.',
  look:['#7fc6cf','#f0b13a','#d9472b','#173a47'],type:'Alegreya Sans 900 and 700',
  css:`.s{font:700 20px/1.2 "Alegreya Sans",sans-serif;letter-spacing:0;color:var(--ink)}
svg{position:absolute;inset:0}.words{position:absolute;left:28px;right:28px;top:34px}h2{font-weight:900;font-size:54px;line-height:.88;letter-spacing:-.03em;margin:10px 0 10px;max-width:6em}
.open,.shut{transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .2s}
.wet .shut{opacity:0}.open{transform:scale(.1,.6);opacity:0}.wet .open{transform:none;opacity:1}
.words p:first-child{display:flex;justify-content:space-between}
.path{position:absolute;left:0;right:0;bottom:0;height:270px}.ring{opacity:0}.s:has(:focus-visible) .ring{opacity:1}`,
  html:()=>{
    const win=(x,y,n)=>`<rect class="win" x="${x}" y="${y}" width="9" height="13" data-n="${n}"/>`
    const house=(x,w,h,c,k)=>`<g><path d="M${x} ${528-h}l${w/2} -${w*.42} ${w/2} ${w*.42}V530H${x}Z" fill="${c}"/>${[0,1].map(r=>[0,1].map(m=>win(x+w*.2+m*w*.38,540-h+r*26,k*4+r*2+m)).join('')).join('')}</g>`
    const boat=(c,sail)=>`<path d="M-30 0h60l-11 15h-38Z" fill="${c}"/><path d="M-2 -4V-54L-27 -4ZM3 -4V-46L23 -4Z" fill="${sail}"/>`
    return `<svg viewBox="0 0 390 844" aria-hidden="true"><rect class="sky" width="390" height="844"/><g class="stars">${[[40,300],[92,262],[150,318],[214,270],[262,330],[330,250],[356,312],[300,288],[70,352]].map(([x,y],n)=>`<circle cx="${x}" cy="${y}" r="${n%3?1.8:2.8}" fill="#fff4d0"/>`).join('')}</g><circle class="sun" r="37"/><g class="moon"><circle r="25" fill="#fff4d0"/><circle class="bite" cx="11" cy="-7" r="21"/></g>
<g class="cloud"><path d="M0 40c-3-24 26-31 38-20 6-28 52-29 59 0 20-8 40 2 38 20Z"/></g><g class="cloud"><path d="M0 34c0-18 20-24 32-14 8-26 48-24 54 2 16-4 28 2 27 12Z"/></g>
<path class="hill" d="M0 500c50-34 110-26 150-4 50-34 120-46 240-14v60H0Z"/>${house(20,46,42,'var(--h1)',0)}${house(64,38,58,'var(--h2)',1)}${house(100,50,36,'var(--h3)',2)}${house(148,38,52,'var(--h1)',3)}${house(184,44,34,'var(--h2)',4)}
<g transform="translate(322 528)"><path class="beam" d="M0-104L-420-176V-56Z"/><path d="M-13 2l5-98h16l5 98Z" fill="var(--h4)"/><path d="M-11.500-30l1.300-24h20.400l1.300 24ZM-8.900-78l.8-15h16.200l.8 15Z" fill="var(--h2)"/><path d="M-10-96h20v-15h-20Z" class="lamp"/><path d="M-13-111L0-126 13-111Z" fill="var(--h2)"/><path d="M-60 22c10-26 36-24 56-20s40-4 74 14v14H-60Z" fill="var(--rock)"/></g>
<rect class="sea" y="528" width="390" height="316"/><g class="waves" fill="none" stroke-width="3" stroke-linecap="round">${[[30,556],[120,574],[230,560],[300,590],[64,604],[196,612],[340,622]].map(([x,y])=>`<path d="M${x} ${y}q9-7 18 0t18 0"/>`).join('')}</g><g class="b1">${boat('var(--h2)','var(--h4)')}</g><g class="b2">${boat('var(--h3)','var(--h1)')}</g>
<g class="rain" stroke="#eaf4f5" stroke-width="2.500" stroke-linecap="round">${Array.from({length:46},(_,n)=>`<path d="M${(n*83)%410} ${210+(n*137)%560}l-6 20"/>`).join('')}</g>
<path d="M0 748h390v96H0Z" fill="var(--pier)"/><path d="M0 748h390v11H0Z" fill="var(--edge)"/>${[34,104,174,244,314,384].map(x=>`<path d="M${x-9} 748v-26q9-8 18 0v26Z" fill="var(--pier)"/>`).join('')}
<g class="man"><g class="back"><path d="M-6-62L-7-4h13l4-58Z" fill="var(--leg)"/><path d="M-8-6h22q1 7-1 8h-21Z" fill="var(--h2)"/></g><g class="front"><path d="M-7-62L-6-4H7l3-58Z" fill="var(--leg)"/><path d="M-7-6h22q1 7-1 8h-21Z" fill="var(--h2)"/></g>
<path d="M-17-54c-3-34 0-62 17-64 18 2 22 30 23 64q-20 8-40 0Z" fill="var(--coat)"/><circle cx="4" cy="-128" r="14" fill="var(--skin)"/><circle cx="12" cy="-127" r="1.900" fill="#173a47"/><path d="M-12-126c-4-20 28-26 31-6l5 3q-22 1-24-3-2 9-9 14Z" fill="var(--h2)"/>
<g class="shut"><path d="M8-104q14 8 20 28" stroke="var(--coat)" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M29-74V-4M29-74q0-9 8-9t8 8" stroke="var(--leg)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M29-10l-6-50h12Z" fill="var(--h2)"/></g>
<g class="open" style="transform-origin:22px -120px"><path d="M4-102q12 8 18-12" stroke="var(--coat)" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M22-108V-196" stroke="var(--leg)" stroke-width="4"/><path d="M-50-162C-46-212 90-212 94-162q-12-10-24 0-12-10-24 0-12-10-24 0-12-10-24 0-12-10-24 0-12-10-24 0Z" fill="var(--h2)"/><path d="M22-200c-16 10-24 22-24 38q12-10 24 0 12-10 24 0c0-16-8-28-24-38Z" fill="var(--h4)"/></g></g>
<path class="ring" d="M20 806h350" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg><div class="words"><p><span>Old Harbour, <span data-t="time"></span></span><span data-t="deg"></span></p><h2 data-t="say"></h2><p data-t="why"></p></div><div class="path">${slider}</div>`
  },
  draw(q,s,ms=0){
    const box=q('.s'),set=(c,k,v)=>q(c).setAttribute(k,v),shade=(c,w=1)=>mix(c,'#8fa3a8',s.wet*.35*w,'#f08a4b',s.gold*.24*w,'#122a4d',s.dark*.72*w)
    box.classList.toggle('wet',s.need!=='No')
    box.style.setProperty('--ink',s.dark>.5?'#fff4d0':'#173a47')
    for(const [k,c] of Object.entries({h1:'#f0b13a',h2:'#d9472b',h3:'#e98f77',h4:'#fff4e0',rock:'#456571',pier:'#2c5260',edge:'#456f7c',coat:'#f0b13a',leg:'#173a47',skin:'#b9744c'}))box.style.setProperty('--'+k,shade(c,k==='coat'||k==='skin'?.55:1))
    const sky=mix('#8fd0d6','#a9bcc0',s.wet,'#f6dcc4',s.gold*1.5,'#f79f62',s.gold*.8,'#1c3463',s.dark)
    set('.sky','fill',sky);set('.bite','fill',sky)
    set('.sea','fill',mix('#3f9aa8','#6c8d97',s.wet,'#9b86a6',s.gold,'#152a52',s.dark))
    set('.waves','stroke',mix('#a7dbe0','#b9cbd0',s.wet,'#ffd9a0',s.gold,'#4d6ca6',s.dark))
    set('.hill','fill',mix('#69aa8a','#83a09b',s.wet,'#b98a86',s.gold*.8,'#1b3559',s.dark))
    const fall=clamp((s.h-14)/5.4)
    set('.sun','transform',`translate(${84+s.p*250} ${292+fall**2.6*250})`);set('.sun','fill',mix('#ffe08a','#e3e6dc',s.wet,'#e2482d',s.gold))
    set('.moon','transform',`translate(300 ${520-s.dark*(110+s.p*70)})`);q('.moon').style.opacity=q('.stars').style.opacity=s.dark
    q.all('.cloud').forEach((c,n)=>{c.setAttribute('transform',`translate(${[20,210][n]+s.p*[560,330][n]+Math.sin(ms/2600+n)*5} ${[262,322][n]}) scale(${[1.35,1.1][n]})`);c.setAttribute('fill',mix('#ffffff','#7f959b',s.wet,'#ffd9b0',s.gold,'#3a5484',s.dark))})
    q.all('.win').forEach(w=>w.setAttribute('fill',s.dark*20>+w.dataset.n+1?'#ffd873':shade('#2c5260')))
    set('.beam','fill',`rgba(255,236,170,${s.dark*.32})`);set('.beam','transform',`rotate(${Math.sin(ms/2400)*7} 0 -104)`);set('.lamp','fill',mix('#fff4e0','#ffd873',s.dark))
    set('.b1','transform',`translate(${250-s.p*150} ${578+Math.sin(ms/700)*2}) rotate(${Math.sin(ms/900)*(1+s.blow/7)}) scale(1.1)`)
    set('.b2','transform',`translate(${60+s.p*170} ${636+Math.sin(ms/800+2)*2}) rotate(${Math.sin(ms/1000+1)*(1+s.blow/7)}) scale(1.45)`)
    q('.rain').style.opacity=clamp(s.wet*2);set('.rain','transform',`translate(${-(ms/9%60)*.3} ${ms/9%60})`)
    const step=Math.sin(s.p*52)*17
    set('.man','transform',`translate(${58+s.p*250} ${748-Math.abs(Math.sin(s.p*52))*3}) scale(1.12)`);set('.back','transform',`rotate(${step} 0 -62)`);set('.front','transform',`rotate(${-step} 0 -62)`)
  },
  tick:1
})
style({
  id:'gradient',name:'Gradient',fits:['look','play'],
  when:'The app is about mood, time, sound or light, and has little to show.',
  rules:['Colours come from something real. Here they are the sky at that hour.','Soft light moves slowly, and a little grain stops it looking like plastic.','One block of text, in the calmest part of the picture.'],
  ruin:'Purple to blue behind everything because the page looked empty.',
  look:['#ff7a3c','#f7c873','#5a7fb5','#101a3c'],type:'Geist 500, large and quiet',
  css:`.s{background:var(--a);color:var(--ink)}
.l{position:absolute;border-radius:50%;}
.grain{position:absolute;inset:0;opacity:.7;mix-blend-mode:soft-light;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 1.4 0 0 0 -.1'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E")}
.words{position:absolute;left:30px;right:30px;top:54px}h2{font-weight:550;font-size:55px;line-height:.98;letter-spacing:-.065em;margin:10px 0 14px}.words p{font-size:20px}
.end{position:absolute;left:30px;right:30px;bottom:34px;display:flex;justify-content:space-between;font-size:20px;color:var(--low)}
.s:has(:focus-visible){box-shadow:inset 0 0 0 4px var(--ink)}`,
  html:`<div class="l"></div><div class="l"></div><div class="l"></div><div class="l"></div><div class="grain"></div><div class="words"><p data-t="time"></p><h2 data-t="say"></h2><p data-t="why"></p></div><div class="end"><span>Old Harbour</span><span data-t="deg"></span></div>${slider}`,
  draw(q,s,ms=0){
    const c=(day,wet,gold,dark)=>mix(day,wet,s.wet,gold,s.gold,dark,s.dark),box=q('.s'),w=(n,r)=>Math.sin(ms/5200+n)*r
    box.style.setProperty('--a',c('#4f9be8','#6f8093','#5b6fb0','#0d1535'))
    box.style.setProperty('--ink',s.dark>.35?'#ffffff':'#0b1a33');box.style.setProperty('--low',s.dark>.42?'#ffffff':'#0b1a33')
    const down=clamp((s.h-14)/5.6),set=[
      [c('#bfe2ff','#aab6c2','#f0b7a4','#1b2a63'),-170,-260,760,640],
      [c('#ffe9a8','#c3ccd3','#ffd27a','#33337a'),-90+w(1,26),70+down*150,600,520],
      [c('#fff3c4','#d5dade','#ff6a35','#a8436a'),-10+w(2,30),170+down*270,440,420],
      [c('#8cc7f5','#8fa0b0','#ff9a5a','#3b2f7c'),-170+w(3,20),500,760,620]
    ]
    q.all('.l').forEach((e,n)=>{const [k,x,y,a,b]=set[n];e.style.cssText=`background:radial-gradient(closest-side,${k},${k}00);transform:translate(${x}px,${y}px);width:${a}px;height:${b}px`})
  },
  tick:1
})
// The Japanese words for rain, cloud, night and clear sky, as outlines of Noto Sans JP.
const signs={"rain": "M42.5 18.2H56.8V96.1H42.5ZM20.9 52.6 29.2 44.6Q31.5 46 34.4 47.8Q37.2 49.7 39.9 51.5Q42.6 53.3 44.4 54.7L35.7 63.6Q34.1 62.1 31.5 60.2Q28.9 58.3 26.1 56.2Q23.3 54.2 20.9 52.6ZM20.4 71.3 28.9 63.4Q31.2 65.1 34.1 67.2Q37 69.3 39.7 71.3Q42.4 73.4 44.1 75L35.2 84Q33.6 82.3 31 80Q28.4 77.8 25.6 75.5Q22.8 73.2 20.4 71.3ZM55.9 52.6 64 44.4Q66.4 45.8 69.4 47.6Q72.4 49.5 75.2 51.2Q78.1 53 79.9 54.4L71.4 63.6Q69.8 62.1 67.1 60.2Q64.4 58.3 61.4 56.2Q58.4 54.2 55.9 52.6ZM54.8 70.9 63.1 62.8Q65.5 64.4 68.6 66.5Q71.6 68.6 74.5 70.6Q77.3 72.6 79.2 74.2L70.5 83.4Q68.8 81.7 66 79.6Q63.3 77.4 60.3 75.1Q57.3 72.8 54.8 70.9ZM8.4 29.5H83.7V43H22.3V97.4H8.4ZM78.1 29.5H92.4V83Q92.4 87.8 91.2 90.5Q89.9 93.3 86.7 94.9Q83.6 96.4 79.2 96.8Q74.9 97.1 69.3 97.1Q68.8 94.4 67.4 90.8Q66 87.1 64.6 84.6Q66.7 84.7 69 84.8Q71.3 84.8 73.2 84.8Q75.2 84.8 75.9 84.8Q77.1 84.7 77.6 84.3Q78.1 83.9 78.1 82.8ZM4.4 8H95.8V22.3H4.4Z", "cloud": "M29.1 18.5V20.5H69.7V18.5ZM29.1 10.9V12.9H69.7V10.9ZM15.7 5H83.8V26.4H15.7ZM31.2 75.9 47.4 78.2Q44.6 82.2 41.6 85.8Q38.6 89.4 36.3 91.9L24.2 89.2Q25.6 87.2 26.9 84.9Q28.2 82.6 29.4 80.2Q30.5 77.9 31.2 75.9ZM12.9 86.2Q21.1 86.2 31.8 86.2Q42.5 86.1 54.5 86Q66.4 85.9 78.2 85.8L77.8 94.7Q66.2 95 54.6 95.3Q42.9 95.6 32.3 95.8Q21.7 96 13.4 96.1ZM57.7 84 68.2 77.8Q72 79.5 76.1 81.8Q80.2 84 84 86.3Q87.7 88.6 90.3 90.6L79.5 97.7Q77 95.6 73.3 93.1Q69.6 90.6 65.6 88.2Q61.5 85.8 57.7 84ZM12 28.4H88.6V36.8H12ZM42.6 33.2H56V62H42.6ZM5.8 39H94.5V54.9H81.6V47.1H18V54.9H5.8ZM21.2 49.1H39.7V54.4H21.2ZM59 49.1H78.4V54.4H59ZM59 56.4H80.7V61.7H59ZM19.4 56.4H39.7V61.7H19.4ZM16.1 63.8H85V71.7H16.1ZM5.7 73.8H94.4V82.6H5.7Z", "night": "M56.4 32.6H83.5V44.2H50.6ZM53.1 49.4Q57.1 57.7 63.5 64.7Q70 71.7 78.8 76.8Q87.7 81.8 98.7 84.6Q97.1 86.1 95.2 88.4Q93.4 90.7 91.8 93.2Q90.1 95.6 89 97.6Q77.5 93.8 68.5 87.5Q59.6 81.2 52.9 72.5Q46.2 63.8 41.4 53ZM55.8 51.8 64.3 45Q66.6 46.7 69.2 49Q71.7 51.3 73 53.2L64 60.7Q62.9 58.8 60.5 56.2Q58.1 53.7 55.8 51.8ZM5.1 11.7H95.2V25.4H5.1ZM41.8 2.5H57.2V18.7H41.8ZM25.2 23.8 39.4 28.1Q36.1 35.7 31.6 43.1Q27.1 50.5 21.9 57Q16.7 63.4 11.4 68.1Q10.3 66.6 8.4 64.4Q6.5 62.3 4.5 60.1Q2.4 58 0.8 56.7Q5.8 52.9 10.4 47.6Q15 42.4 18.8 36.3Q22.6 30.2 25.2 23.8ZM53.5 23.6 68 27.5Q65 34.6 60.8 41.7Q56.6 48.8 51.5 55.1Q46.5 61.4 40.7 66Q39.5 64.5 37.8 62.6Q36 60.7 34.1 58.9Q32.2 57.1 30.7 55.9Q35.9 52.1 40.4 46.6Q44.8 41.2 48.2 35.1Q51.6 29.1 53.5 23.6ZM79.2 32.6H81.9L84.3 32.1L93.6 36.3Q90.6 48.5 85.6 58.3Q80.6 68.1 73.9 75.7Q67.1 83.3 58.9 88.8Q50.7 94.2 41.4 97.6Q40.6 95.8 39 93.4Q37.4 91.1 35.6 88.9Q33.8 86.7 32.3 85.5Q44.2 81.7 53.7 75.1Q63.2 68.4 69.8 58.5Q76.3 48.6 79.2 35.3ZM16.9 47.1 30.7 33.3 31.5 33.6V97.5H16.9Z", "sun": "M15.7 9.7H35.9V79.4H15.7V66.8H23.9V22.3H15.7ZM14.2 38.4H28.2V50.8H14.2ZM6.1 9.7H17.8V87.6H6.1ZM41.9 9.4H94.6V19.5H41.9ZM44.4 22.2H92.6V31.7H44.4ZM39.5 34.6H97.2V44.8H39.5ZM60.9 2.5H75V40.3H60.9ZM44.4 47.9H83.8V58H57.7V97.7H44.4ZM79.6 47.9H93.1V85Q93.1 89.3 92.1 91.8Q91 94.2 88.1 95.6Q85.3 96.9 81.5 97.2Q77.7 97.6 72.8 97.5Q72.4 94.9 71.3 91.7Q70.3 88.5 69.2 86.1Q71.6 86.2 74.3 86.2Q77 86.3 77.9 86.3Q78.9 86.3 79.2 85.9Q79.6 85.6 79.6 84.8ZM52.2 61.3H86V70.5H52.2ZM52.2 73.8H86V83H52.2Z"}
style({
  id:'maximalism',name:'Maximalism',fits:['play'],
  when:'Music, parties, fashion, food stalls. The crowd wants more.',
  rules:['Lots of pattern, held together by five colours that keep coming back.','Every corner is busy, but there is still one biggest thing.','The answer sits on solid colour, so it stays readable in the noise.'],
  ruin:'Random clutter. More only works when somebody has arranged it.',
  look:['#ff2f7d','#ffd400','#1536d1','#00a878','#ff5a1f'],type:'Shrikhand, Grenze Gotisch, Alegreya Sans, Noto Sans JP',
  css:`.s{background:#ff2f7d;color:#1a0b2e}
.p{position:absolute}
.check{inset:0;background:conic-gradient(#ffd400 25%,#ff2f7d 0 50%,#ffd400 0 75%,#ff2f7d 0) 0 0/39px 39px}
.in{inset:19px;background:#1536d1;overflow:hidden;border-radius:4px}
.rays{left:-150px;top:-190px;width:660px;height:660px;border-radius:50%;background:repeating-conic-gradient(#ff5a1f 0 10deg,#ffd400 10deg 20deg)}
.wave{left:0;right:0;top:264px;height:220px;background:url(../make/web/images/wave.jpg) 30% 30%/560px}
.scale{left:0;right:0;bottom:0;height:264px;background:radial-gradient(circle at 50% 100%,#00a878 0 9px,#fff7e0 9.5px 14px,#ff2f7d 14.5px 20px,#1a0b2e 20.5px 23px,#0000 23.5px) 0 0/46px 23px,radial-gradient(circle at 50% 100%,#ffd400 0 9px,#1536d1 9.5px 14px,#fff7e0 14.5px 20px,#1a0b2e 20.5px 23px,#0000 23.5px) 23px 11.5px/46px 23px,#1536d1}
.seal{width:138px;height:138px;border-radius:50%;background:#e01030;color:#fff;display:grid;place-items:center;border:6px solid #fff7e0;outline:6px solid #1a0b2e;right:28px;top:34px}
.deg{left:36px;top:34px;font:800 158px/.9 "Grenze Gotisch",serif;letter-spacing:-.04em;color:#1a0b2e;text-shadow:5px 5px 0 #fff7e0}
.say{left:2px;right:2px;top:414px;background:#ffd400;border:6px solid #1a0b2e;font:400 57px/.93 Shrikhand,serif;letter-spacing:-.02em;color:#c4001f;padding:14px 18px 18px;transform:rotate(-4deg);min-height:138px}
.why{right:30px;top:592px;background:#1a0b2e;color:#fff7e0;font:800 22px/1.1 "Alegreya Sans",sans-serif;letter-spacing:0;padding:9px 14px 10px;transform:rotate(2deg)}
nav{position:absolute;left:30px;right:30px;bottom:34px;display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
nav button{height:64px;font:400 27px/1 Shrikhand,serif;letter-spacing:0;border:4px solid #1a0b2e;transition:scale .2s cubic-bezier(.3,1.8,.5,1),rotate .2s}
nav button:nth-child(4n+1){background:#ffd400}nav button:nth-child(4n+2){background:#ff7ab0}nav button:nth-child(4n+3){background:#fff7e0}nav button:nth-child(4n){background:#2fd6a3}
nav [aria-pressed=true]{background:#e01030!important;color:#fff;scale:1.2;rotate:-7deg;border-radius:50%;z-index:1;position:relative}
nav button:focus-visible{outline:4px solid #fff;outline-offset:1px}`,
  html:`<div class="p check"></div><div class="p in"><div class="p rays"></div><div class="p wave"></div><div class="p scale"></div></div><div class="p deg" data-t="deg"></div><div class="p seal" aria-hidden="true"><svg viewBox="0 0 100 100" width="86"><path fill="#fff"/></svg></div><div class="p say" data-t="say"></div><div class="p why" data-t="why"></div><nav aria-label="Time of day">${day.map(d=>`<button data-h="${d.hour}" aria-label="${d.hour-12} pm">${d.hour-12}</button>`).join('')}</nav>`,
  draw(q,s,ms=0){
    q('.seal path').setAttribute('d',signs[s.need==='Yes'?'rain':s.need==='Maybe'?'cloud':s.dark>.5?'night':'sun'])
    q('.seal').style.transform=`rotate(${Math.sin(ms/900)*7}deg)`
    q('.rays').style.transform=`rotate(${s.h*25+ms/160}deg)`
    q('.wave').style.backgroundPositionX=20+s.p*60+'%'
  },
  tick:1
})
