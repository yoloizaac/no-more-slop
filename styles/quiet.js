style({
  id:'minimalism',name:'Minimalism',fits:['check','read'],
  when:'People open it for one answer and leave.',
  rules:['One shape carries the main fact. The circle fills up with the chance of rain.','Everything else is two lines of text at one size.','The empty space is planned, so the answer always sits in the same place.'],
  ruin:'Hiding things people need. If they have to hunt for it, it is not simple.',
  look:['#ffffff','#111111','#6b6b6b'],type:'Geist, one size, two greys',
  css:`.s{background:#fff;color:#111;font-size:27px;line-height:1.2;letter-spacing:-.045em;padding:64px 34px}
p+p{color:#6b6b6b}
.track{position:absolute;left:0;right:0;bottom:70px;height:330px}
.track svg{position:absolute;inset:0;overflow:visible}
.track:has(:focus-visible) .ring{stroke-width:5}
.track b{position:absolute;font-weight:500;font-size:17px;letter-spacing:-.02em;width:80px;margin-left:-40px;text-align:center}`,
  html:`<p data-t="say"></p><p data-t="why"></p>
<div class="track"><svg viewBox="0 0 390 330"><path d="M58 238Q195 -78 332 238" fill="none" stroke="#111" stroke-opacity=".2"/><g class="dot"><circle r="33" fill="#fff"/><clipPath id="lvl"><rect class="level" x="-33" y="-33" width="66" height="66"/></clipPath><circle r="33" fill="#111" clip-path="url(#lvl)"/><circle class="ring" r="33" fill="none" stroke="#111" stroke-width="2"/></g></svg><b data-t="time"></b>${slider}</div>`,
  draw(q,s){
    const t=s.p,x=58*(1-t)**2+390*t*(1-t)+332*t*t,y=238*(1-t)**2-156*t*(1-t)+238*t*t
    q('.dot').setAttribute('transform',`translate(${x} ${y})`)
    q('.level').setAttribute('y',33-66*s.chance/100)
    q('b').style.cssText=`left:${x}px;top:${y+46}px`
  }
})
style({
  id:'monochrome',name:'Monochrome',fits:['check','read'],
  when:'One brand colour has to do all the work.',
  rules:['One hue from almost black to almost white. Light means dry and dark means wet.','Size and position mark what is selected, since no second colour can.','Text swaps between the darkest and lightest shade, so it always reads.'],
  ruin:'A row of middle shades that nobody can tell apart.',
  look:['#04261a','#0d6b47','#3fb883','#c9f5df'],type:'Geist, heavy against regular',
  css:`.s{display:flex;background:#04261a}
.s button{flex:1 1 0;min-width:0;position:relative;text-align:left;transition:flex-grow .45s cubic-bezier(.3,.9,.3,1);overflow:hidden}
.s button:focus-visible{outline:3px solid;outline-offset:-6px}
.s [aria-pressed=true]{flex-grow:8.6}
.n{position:absolute;left:0;width:100%;text-align:center;bottom:26px;font-weight:650;font-size:16px}
.more{position:absolute;inset:0 auto 0 0;width:210px;padding:30px 20px;opacity:0;transition:opacity .15s}
[aria-pressed=true] .more{opacity:1;transition-delay:.18s}[aria-pressed=true] .n{opacity:0}
.more>*{display:block}.more b{font-size:112px;line-height:.9;letter-spacing:-.085em;font-weight:750;margin:6px 0 0 -7px}.more em{font-style:normal;font-size:35px;line-height:1.02;letter-spacing:-.055em;font-weight:700;position:absolute;left:20px;bottom:124px;width:170px}
.more i{font-style:normal;position:absolute;left:20px;width:165px;bottom:62px;line-height:1.22;text-wrap:balance}
.more i+i{bottom:26px;font-weight:650}`,
  html:day.map(d=>{const s=at(d.hour),c=['#063624','#0a5236','#17845a','#c9f5df','#a5ecc9','#6fd6a6','#1a8a5f','#0c5a3c','#07402b'][d.hour-14];return `<button data-h="${d.hour}" aria-label="${s.time}, ${s.deg}, ${s.say}" style="background:${c};color:${[17,18,19].includes(d.hour)?'#04261a':'#e6fff2'}"><span class="n">${d.hour-12}</span><span class="more"><span>Old Harbour</span><b>${s.deg}</b><em>${s.say}</em><i>${s.why}</i><i>${s.time}</i></span></button>`}).join('')
})
style({
  id:'editorial',name:'Editorial',fits:['read'],
  when:'The words are the product: news, magazines, essays, recipes.',
  rules:['The headline is a full sentence and says what happened.','Thin lines, columns and white space do the sorting. There are no cards.','One picture, cropped with intent and captioned.'],
  ruin:'Serif type on an ordinary dashboard. It needs somebody to write real sentences.',
  look:['#ffffff','#101010','#c8102e','#27476b'],type:'Bodoni Moda 850, Alegreya Sans 500',
  css:`.s{background:#fff;color:#101010;font:500 18.5px/1.25 "Alegreya Sans",sans-serif;letter-spacing:0;padding:24px 22px}
.top{display:flex;justify-content:space-between;font-weight:700;font-size:17px;padding-bottom:6px}
.name,h2,.cols:first-letter{font-family:"Bodoni Moda",Didot,serif}
.name{font-weight:850;font-size:42px;line-height:1;letter-spacing:-.04em;text-align:center;border-top:1px solid;border-bottom:4px double;padding:9px 0 12px;white-space:nowrap}
h2{font-weight:850;font-size:47px;line-height:.97;letter-spacing:-.035em;margin:20px 0 16px;height:137px;display:flex;align-items:flex-end}
figure{margin:0 -22px}.pic{height:206px;background:url(../make/web/images/wave.jpg) 18% 32%/520px;filter:grayscale(calc(var(--wet)*.7)) brightness(calc(1 - var(--dark)*.28))}
figcaption{font-size:15.5px;padding:5px 22px 0;color:#4a4a4a}
.cols{columns:2;column-gap:18px;column-rule:1px solid #bbb;margin-top:14px;height:204px;overflow:hidden;line-height:1.2;hyphens:auto}
.cols:first-letter{font-weight:850;font-size:59px;float:left;line-height:.78;padding:5px 6px 0 0;color:#c8102e}
nav{position:absolute;left:12px;right:12px;bottom:16px;display:flex;border-top:1px solid;padding-top:2px}
nav button{flex:1;height:46px;font-weight:700;font-size:20px}nav [aria-pressed=true]{font-weight:900;color:#c8102e;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:7px}
nav button:focus-visible{outline:2px solid;outline-offset:-3px}`,
  html:`<div class="top"><span>Late edition</span><span data-t="time"></span><span><span data-t="temp"></span> degrees</span></div><div class="name">Harbour Evening</div><h2><span></span></h2><figure><div class="pic" role="img" aria-label="Woodblock print of a tall wave"></div><figcaption>Hokusai, The Great Wave, about 1831</figcaption></figure><p class="cols" lang="en">The rain that came in before lunch moves off to the east at about four. The wind drops with it. By five the harbour wall is dry enough to sit on, and high water arrives at seven, twenty minutes before the sun goes down. Bring a coat if you plan to stay late.</p><nav aria-label="Time of day">${day.map(d=>`<button data-h="${d.hour}" aria-label="${d.hour-12} pm">${d.hour-12}</button>`).join('')}</nav>`,
  draw(q,s){q('h2 span').textContent=['Rain holds the harbour until four','One more hour of rain, then light','The last shower crosses the bay','Leave the umbrella, the sky is clear','Sun on the water until 7:20','The sun sets on a dry town','A still night, and no rain in it','Clear skies over a quiet harbour','A shower may come after ten'][s.hour-14]}
})
style({
  id:'big-type',name:'Big type',fits:['check','play'],
  when:'There is one message and it has to land from across the room.',
  rules:['The words fill the screen edge to edge. Nothing competes with them.','Colour changes with the answer, so you know before you read.','Small facts share one line at the bottom, in the same face.'],
  ruin:'Long sentences. Past three or four words, big type turns into a wall.',
  look:['#1f43ff','#ff6a2b','#ffd60a','#14131f'],type:'Archivo Extra Condensed 900, stretched to fit',
  css:`.s{background:var(--bg);color:var(--ink);font-family:"Archivo Extra Condensed",Impact,sans-serif;font-weight:900;text-transform:uppercase;transition:background .3s,color .3s;letter-spacing:-.02em}
.row{position:absolute;left:14px;width:362px;transform-origin:0 0}
.row span{display:block;transform-origin:0 0;font-size:100px;line-height:100px;white-space:nowrap;width:max-content}
.facts{position:absolute;left:14px;right:14px;bottom:18px;display:flex;justify-content:space-between;font-size:52px;line-height:1;letter-spacing:-.01em}
.s:has(:focus-visible){box-shadow:inset 0 0 0 6px var(--ink)}`,
  html:`<div class="row"><span></span></div><div class="row"><span></span></div><div class="row"><span></span></div><div class="facts"><span data-t="time"></span><span data-t="deg"></span><span data-t="pct"></span></div>${slider}`,
  draw(q,s){
    const words=s.need==='Yes'?['Take','the','brolly']:s.need==='Maybe'?['Keep','it','close']:['Leave','it','home']
    const box=q('.s');box.style.setProperty('--bg',s.need==='Yes'?'#1f43ff':s.need==='Maybe'?'#ff6a2b':s.dark>.5?'#14131f':'#ffd60a');box.style.setProperty('--ink',s.need==='Yes'?'#fff':s.dark>.5?'#ffd60a':'#14131f')
    const lean=.5+.5*Math.sin(s.h*1.9),parts=[1.25-.5*lean,.45+.5*lean,1.05],sum=parts[0]+parts[1]+parts[2]
    let y=16
    q.all('.row').forEach((r,n)=>{
      const t=r.firstElementChild,tall=parts[n]/sum*738
      if(t.textContent!==words[n]){t.textContent=words[n];t.wide=0}
      const wide=t.wide||t.offsetWidth;if(document.fonts.check('900 100px "Archivo Extra Condensed"'))t.wide=wide
      r.style.top=y+'px';t.style.transform=`scale(${362/wide},${tall/77}) translateY(-11.5px)`;y+=tall+10
    })
  }
})
style({
  id:'warm-neutral',name:'Warm neutral',fits:['read','check'],
  when:'Homes, food, craft, rest. The app should lower the pulse.',
  rules:['Sand, oat and clay with a dark brown for text, never pure black.','One strong clay colour, used only for what matters now.','Uneven shapes, as if cut from paper by hand.'],
  ruin:'Beige by default. It says calm, so it is wrong for urgent or technical work.',
  look:['#e9dfd1','#f7f1e7','#9c4325','#35261b'],type:'Alegreya Sans, 800 and 500',
  css:`.s{background:#e9dfd1;color:#35261b;font:500 19px/1.25 "Alegreya Sans",sans-serif;letter-spacing:0;padding:34px 26px}
.top{display:flex;justify-content:space-between;font-weight:700}
h2{font-weight:800;font-size:50px;line-height:.94;letter-spacing:-.03em;margin-top:286px;white-space:nowrap}
.why{margin-top:10px;font-size:20px}
.sky{position:absolute;left:0;top:58px;width:390px;height:280px}
ul{list-style:none;background:#f7f1e7;border-radius:30px 24px 34px 26px;padding:8px 20px;margin-top:20px}
li{display:flex;align-items:center;gap:14px;min-height:62px}li+li{border-top:1px solid #35261b22}
li svg{width:28px;height:28px;flex:none;fill:none;stroke:#35261b;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
li b{font-weight:800;flex:1}li span{color:#6b5443;font-size:17.5px}
li.on b{color:#9c4325}li.on svg{stroke:#9c4325}
nav{position:absolute;left:18px;right:18px;bottom:26px;display:flex;gap:3px;align-items:center;height:56px}
nav button{flex:1;height:46px;border-radius:52% 48% 46% 54%/48% 55% 45% 52%;background:#d8c8b3;font-weight:800;transition:.3s}
nav button:nth-child(even){border-radius:46% 54% 55% 45%/55% 46% 54% 45%}
nav [aria-pressed=true]{background:#9c4325;color:#fff;flex-grow:1.55;height:54px}
nav button:focus-visible{outline:3px solid #35261b;outline-offset:2px}`,
  html:`<div class="top"><span>Old Harbour</span><span data-t="deg"></span></div>
<svg class="sky" viewBox="0 -80 390 280" aria-hidden="true"><path class="orb" d="M0-52C32-53 54-31 53 1 52 33 30 54-1 53-33 52-54 30-53-1-52-32-31-51 0-52Z"/><g class="paper"><path d="M0 0c10-30 45-38 66-18 14-28 60-28 74 2 26-8 50 8 50 30 0 20-18 30-40 30H18C-14 44-22 14 0 0Z" fill="#c9b79f"/><path d="M34 26c8-20 34-26 50-10 12-18 42-16 52 6 18-4 34 8 34 22 0 12-12 20-28 20H48C20 64 18 36 34 26Z" fill="#dccdb8"/></g><path d="M0 168c60-22 128-20 196-6s132 12 194-8v46H0Z" fill="#cdb99d"/><path d="M0 184c80-14 150-4 220 2s120 2 170-8v22H0Z" fill="#e9dfd1"/></svg>
<h2 data-t="say"></h2><p class="why" data-t="why"></p>
<ul><li data-k="coat"><svg viewBox="0 0 28 28"><path d="M10 4 4 8l-1 9h4v7h14v-7h4l-1-9-6-4-4 4ZM14 8v16"/></svg><b>Coat</b><span></span></li><li data-k="shoes"><svg viewBox="0 0 28 28"><path d="M9 3v13c-1 3-1 5-1 8h17c0-5-4-6-8-7V3ZM8 20h16"/></svg><b>Boots</b><span></span></li><li data-k="glass"><svg viewBox="0 0 28 28"><circle cx="8" cy="15" r="5"/><circle cx="20" cy="15" r="5"/><path d="M13 14h2M3 14l3-7M25 14l-3-7"/></svg><b>Sunglasses</b><span></span></li></ul>
<nav aria-label="Time of day">${day.map(d=>`<button data-h="${d.hour}" aria-label="${d.hour-12} pm">${d.hour-12}</button>`).join('')}</nav>`,
  draw(q,s){
    q('.orb').setAttribute('transform',`translate(${60+s.p*270} ${150-Math.sin(clamp((s.h-13)/7.2)*Math.PI)*142-s.dark*110}) rotate(${s.h*20})`)
    q('.orb').setAttribute('fill',mix('#e0a03c','#c0532b',s.gold,'#fffaf0',s.dark))
    q('.paper').setAttribute('transform',`translate(${30+s.p*330} 20) scale(1.25)`)
    const say={coat:[s.feels<16||s.h>=19.5,s.feels<16?'Feels like '+s.feels+'°':'Mild enough without'],shoes:[s.hour<17,s.hour<16?'Puddles everywhere':s.hour<17?'Still wet underfoot':'Dry by now'],glass:[s.hour>15&&s.hour<20&&s.uv>1,s.uv>1&&s.hour<20?'Low sun on the water':'No need']}
    q.all('li').forEach(l=>{const [on,t]=say[l.dataset.k];l.className=on?'on':'';l.lastElementChild.textContent=t})
  }
})
