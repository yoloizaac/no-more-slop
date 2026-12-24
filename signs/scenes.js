// One picture for each sign, all from the same bicycle shop, Low Gear. The first side is what an AI tool tends to make, the second is a fix, and only that one thing changes.
// Sheets are 100 wide and 56.25 high, measured in cqw. shared/scene.js draws them. Load shared/type.css for the letters.
const signScenes=(()=>{
// The shop's bicycle in parts, the same drawing as shop/bike.svg. Lower case letters are lines and capitals are filled shapes: m metal, r rubber, o frame.
const part={
  rear:'<circle class=r stroke-width=32 cx=0 cy=0 r=324 /><circle class=m stroke-width=11 cx=0 cy=0 r=303 />@<circle class=M cx=0 cy=0 r=26 /><circle class=R cx=0 cy=0 r=9 /><path class=r stroke-width=8 d="M139 261.4L118.3 222.5"/>',
  front:'<circle class=r stroke-width=32 cx=1022 cy=0 r=324 /><circle class=m stroke-width=11 cx=1022 cy=0 r=303 />@<circle class=M cx=1022 cy=0 r=26 /><circle class=R cx=1022 cy=0 r=9 /><path class=r stroke-width=8 d="M1161 261.4L1140.3 222.5"/>',
  guards:'<path class=m stroke-width=15 d="M323.2 -171.8A366 366 0 0 0 -351.8 100.9"/><path class=m stroke-width=15 d="M1361.3 -137.1A366 366 0 0 0 698.8 -171.8"/><path class=m stroke-width=6 d="M0 0L-358 -76.1"/><path class=m stroke-width=6 d="M1022 0L1302.4 -235.3"/>',
  rack:'<path class=m stroke-width=13 d="M-232 -412L196 -412"/><path class=m stroke-width=9 d="M-150 -412L-14 -20"/><path class=m stroke-width=9 d="M30 -412L-6 -24"/><path class=m stroke-width=9 d="M196 -412L294.4 -392"/>',
  chain:'<circle class=r stroke-width=11 cx=0 cy=0 r=40 /><path class=r stroke-width=11 d="M1.3 -40L427 -26"/><path class=g stroke-width=3.4 stroke-linecap=butt stroke-dasharray="7 7" d="M1.3 -40L427 -26"/><path class=r stroke-width=11 d="M-10.9 38.5L398.9 154.5"/><path class=g stroke-width=3.4 stroke-linecap=butt stroke-dasharray="7 7" d="M-10.9 38.5L398.9 154.5"/>',
  frame:'<path class=o stroke-width=27 d="M0 0L424 66"/><path class=o stroke-width=21 d="M0 0L283.4 -394"/><path class=o stroke-width=36 d="M424 66L270.5 -436.1"/><path class=o stroke-width=40 d="M424 66L843.9 -430.5"/><path class=o stroke-width=34 d="M286.3 -384.4L811.7 -529.4"/><path class=o stroke-width=25 d="M859.3 -382.9L919.9 -196.5L1022 0"/><path class=o stroke-width=46 stroke-linecap=butt d="M850 -411.4L804.9 -550.3"/><path class=m stroke-width=54 stroke-linecap=butt d="M849.4 -413.3L852.2 -404.8"/><path class=m stroke-width=54 stroke-linecap=butt d="M805.5 -548.4L802.4 -557.9"/>',
  cables:'<path class=r stroke-width=7 d="M870.4 -601.4C956.4 -537.4 916.4 -417.4 880.1 -406.7"/>',
  seat:'<path class=m stroke-width=24 stroke-linecap=butt d="M276.4 -416.9L249.5 -504.9"/><path class=r stroke-width=46 stroke-linecap=butt d="M272.3 -430.3L268.8 -441.8"/><path class=L d="M121.5 -534.9c-8-26 14-42 44-38 44 6 78 14 120 14 34 0 74-6 98 2 18 6 12 24-6 26-60 8-108 6-150 24-30 13-60 18-84 8-12-5-18-18-22-36z"/><path class=m stroke-width=8 d="M165.5 -498.9L301.5 -516.9"/>',
  bars:'<path class=m stroke-width=24 stroke-linecap=butt d="M804.9 -550.3L785.8 -609.3"/><path class=m stroke-width=20 d="M786.4 -607.4L878.4 -619.4C914.4 -629.4 904.4 -673.4 860.4 -677.4C796.4 -681.4 746.4 -663.4 678.4 -655.4"/><path class=r stroke-width=30 d="M746.4 -664.4L648.4 -651.4"/><path class=m stroke-width=9 d="M810.4 -669.4C776.4 -637.4 726.4 -629.4 674.4 -615.4"/><path class=M d="M802.4 -685.4a26 26 0 0 1 52 -4z"/><circle class=M cx=828.4 cy=-715.4 r=5 />',
  lamp:'<path class=m stroke-width=12 d="M858.1 -386.7L910.1 -418.7"/><path class=R d="M890.1 -446.7h52l22-14v84l-22-14h-52a28 28 0 0 1 0-56z"/><path class=Y d="M964.1 -460.7q17 42 0 84z"/>',
  brakes:'<circle class=R cx=135.9 cy=-305.1 r=15 /><circle class=R cx=865.2 cy=-294.9 r=15 />',
  crank:'<circle class=m stroke-width=13 cx=424 cy=66 r=87 /><path class=m stroke-width=14 d="M424 66L502 40.7"/><path class=m stroke-width=14 d="M424 66L424 -16"/><path class=m stroke-width=14 d="M424 66L346 40.7"/><path class=m stroke-width=14 d="M424 66L375.8 132.3"/><path class=m stroke-width=14 d="M424 66L472.2 132.3"/><path class=m stroke-width=21 d="M424 66L559.5 171.9"/><path class=r stroke-width=26 d="M515.5 171.9L603.5 171.9"/><path class=m stroke-width=21 d="M424 66L288.5 -39.9"/><path class=r stroke-width=26 d="M244.5 -39.9L332.5 -39.9"/><circle class=M cx=424 cy=66 r=21 /><circle class=R cx=424 cy=66 r=8 />',
  tail:'<rect class=T x=-262 y=-438 width=34 height=52 rx=8 />'
}
const spokes=x=>`<path class=m stroke-width=2.6 opacity=.85 d="${Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,h=a+(i%2?1:-1)*1.29,p=(r,t)=>(x+r*Math.cos(t)).toFixed()+' '+(r*Math.sin(t)).toFixed();return 'M'+p(24,h)+'L'+p(298,a)}).join('')}" />`
part.rear=part.rear.replace('@',spokes(0));part.front=part.front.replace('@',spokes(1022))
const whole='rear front guards rack chain frame cables seat bars lamp brakes crank tail'
// Puts the bicycle's back axle at x, y. One unit is a millimetre, so k .04 makes the bicycle about 70 wide.
const ride=(x,y,k,only=whole,style='')=>`<g class="bk" style="${style}" transform="translate(${x} ${y}) scale(${k})">${only.split(' ').map(p=>part[p]).join('')}</g>`
const art=(inside,cls='')=>`<svg class="art ${cls}" viewBox="0 0 100 56.25" aria-hidden="true">${inside}</svg>`
const thin=d=>`<svg class="thin" viewBox="0 0 24 24"><path d="${d}"/></svg>`
const icon={
  spanner:'M14.5 6.2a4.6 4.6 0 0 1 5.9-2.4l-3 3 .7 2.1 2.1.7 3-3a4.6 4.6 0 0 1-6 5.9l-8.4 8.4a2.2 2.2 0 0 1-3.1-3.1l8.4-8.4a4.6 4.6 0 0 1 .4-3.2z',
  clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.4V12l3.2 2',
  shield:'M12 3l8 3v5.6c0 4.8-3.3 8-8 9.4-4.7-1.4-8-4.6-8-9.4V6zM8.8 12l2.2 2.2 4.4-4.4',
  bolt:'M13 2.8 4.6 13.2h6.6L10.4 21.2 19 10.8h-6.6z',
  gear:'M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zM12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1'
}
const star='<svg class="star" viewBox="0 0 24 24"><path d="M12 1.6c1.2 6.2 4.2 9.2 10.4 10.4-6.2 1.2-9.2 4.2-10.4 10.4C10.8 16.2 7.8 13.2 1.6 12 7.8 10.8 10.8 7.8 12 1.6z"/></svg>'
const tick='<svg class="tick" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11"/><path d="m7 12.6 3.4 3.4L17 8.8"/></svg>'
const pointer='<svg class="pointer" viewBox="0 0 24 30"><path d="M3 2v21l5.4-4.8 3.6 8.4 4-1.7-3.6-8.2H20z"/></svg>'
// A rubber patch from a repair kit marks a part of the bicycle.
const patch=(x,y,r=2.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff6a1f"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="#17181a"/>`

// Every picture starts from the shop's paper, ink and letters.
const base=`.s{background:#f6ecd6;color:#17181a;font:500 3.5cqw/1.34 Overpass,system-ui,sans-serif;letter-spacing:0}
.s>*{position:absolute}.fill{inset:0}
h4{font:400 9cqw/.95 "Kettle Lane",sans-serif;letter-spacing:0;white-space:nowrap}
.b{display:inline-flex;align-items:center;gap:1.3cqw;height:8.4cqw;padding:.3cqw 4.2cqw 0;border-radius:9cqw;background:#17181a;color:#f6ecd6;font-weight:750;font-size:3.7cqw;white-space:nowrap}
.bk{fill:none;stroke-linecap:round;stroke-linejoin:round}.bk .m{stroke:var(--m,#f6ecd6)}.bk .r{stroke:var(--r,#17181a)}.bk .o{stroke:var(--f,#ff6a1f)}.bk .g{stroke:#8d8676}
.bk .M{fill:var(--m,#f6ecd6)}.bk .R{fill:var(--r,#17181a)}.bk .L{fill:var(--l,#8a4420)}.bk .Y{fill:#ffd98a}.bk .T{fill:#e5342a}
.kl{font-family:"Kettle Lane"}.thin{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
`
const scenes={

// Colour and light
'harsh-gradients':{html:`<i class="fill no"></i>${art(ride(81,30,.083,'rear guards rack chain frame seat tail','--f:#0b5d45'))}<h4>Flat<br>tyre?</h4><p>$12 and 20 minutes</p><b class="b">Book it in</b>`,
css:`.s{background:#ff6a1f;color:#fff;transition:color .25s}.s.on{color:#17181a}.fill{background:linear-gradient(118deg,#6d28d9,#ec4899 48%,#fb923c)}
h4{left:5cqw;top:13cqw;font-size:12.2cqw}p{left:5.3cqw;top:37.4cqw;font-size:4.3cqw;font-weight:700}.b{left:5cqw;top:44.8cqw}`},

'pure-white':{html:`<h4>Prices</h4><div class="rows">${[['Flat tyre','$12'],['Brakes, one wheel','$18'],['Gears','$25'],['New chain','$30']].map(r=>`<p>${r[0]}<b>${r[1]}</b></p>`).join('')}</div>
<div class="chip"><i><svg class="yes" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.4c3 4.2 4.8 6.7 4.8 9.2a4.8 4.8 0 0 1-9.6 0c0-2.5 1.8-5 4.8-9.2z" fill="#ff6a1f"/></svg></i><b class="no">#ffffff</b><b class="yes">#f6ecd6</b><span class="no">nobody chose it</span><span class="yes">white with a drop of our orange</span></div>`,
css:`.s{background:#fff;color:#000;transition:background .4s,color .4s}.s.on{background:#f6ecd6;color:#17181a}
h4{left:5cqw;top:13cqw}.rows{left:5cqw;top:25.5cqw;width:52cqw}.rows p{display:flex;justify-content:space-between;align-items:center;height:6.9cqw;border-top:.3cqw solid;font-size:3.9cqw;padding-top:.5cqw}.rows b{font-weight:800}
.chip{right:6cqw;top:7cqw;width:27cqw;height:42cqw;border:.35cqw solid;display:grid;grid-template-rows:1fr auto auto;padding:0 1.8cqw 1.5cqw;row-gap:.3cqw;rotate:3deg}.chip i{margin:0 -1.8cqw;border-bottom:.35cqw solid;display:grid;place-items:center}.chip svg{width:13cqw}.chip b,.chip span{grid-column:1}.chip b{grid-row:2;font:400 4.6cqw/1.5 "Kettle Lane"}.chip span{grid-row:3;font-size:3.1cqw;line-height:1.2;min-height:7.5cqw}`},

'rainbow-colouring':{html:`<h4>Today</h4><div class="rows">${[['Blue tourer','Gear cable','Waiting','#3b82f6'],['Red racer','Both brakes','On the stand','#8b5cf6'],['Cargo bike','New chain','Needs a part','#eab308'],['Old roadster','Flat tyre','Ready','#22c55e'],['Folding bike','Full service','Collected','#ec4899']].map(r=>`<p><b>${r[0]}</b><span>${r[1]}</span><em${r[2]==='Ready'?' class="ready"':''} style="--h:${r[3]}">${r[2]}</em></p>`).join('')}</div>`,
css:`.s{background:#0b5d45;color:#f6ecd6}h4{left:5cqw;top:12.6cqw;font-size:8cqw}
.rows{left:5cqw;right:5cqw;top:22.5cqw}.rows p{display:grid;grid-template-columns:31cqw 31cqw 1fr;align-items:center;height:6.25cqw;border-top:.25cqw solid #f6ecd655;font-size:3.6cqw}.rows b{font-weight:800}
em{justify-self:end;font-style:normal;font-weight:700;font-size:3.2cqw;line-height:1;padding:1.05cqw 2.2cqw .75cqw;border-radius:9cqw;background:var(--h);color:#fff;transition:background .3s,color .3s,padding .3s}
.on em{background:#0000;color:#f6ecd6;padding-inline:0}.on .ready{background:#ff6a1f;color:#17181a;padding-inline:2.2cqw}`},

'purple-and-black':{html:`${art(`<g class="tin" transform="translate(71.5 24) rotate(-7)"><rect class="t2" x="-23.5" y="-14.5" width="47" height="33" rx="4.5"/><rect class="t1" x="-23.5" y="-17" width="47" height="33" rx="4.5"/><rect x="-21.3" y="-14.8" width="42.6" height="28.6" rx="2.8" fill="none" class="l" stroke-width=".5"/>
<text class="kl la" y="-4.6" font-size="6.5" text-anchor="middle">Low Gear</text><path class="ac" d="M-21.3-1.4h42.6v6h-42.6z"/><text class="in" y="2.9" font-size="3.7" text-anchor="middle">Puncture repairs</text><text class="la" y="10.2" font-size="3.1" text-anchor="middle">14 Kettle Lane</text></g>
<g class="ac"><circle cx="49.5" cy="47.3" r="3.9"/><circle cx="58.5" cy="50.8" r="2.7"/></g><g class="in"><circle cx="49.5" cy="47.3" r="2.4"/><circle cx="58.5" cy="50.8" r="1.6"/></g><g transform="translate(80.5 48.5) rotate(9)"><path class="ac" d="M-11-3.3 9-2.7v5.4L-11 3.3z"/><path class="la o2" d="M-13-3.5h2.4v7H-13z"/><path class="in" d="M9-1.7h4.5v3.4H9z"/><text class="in" y="1.2" x="-1" font-size="3.3" text-anchor="middle">Glue</text></g>`)}
<h4>Back<br>by six</h4><p>Leave it before ten and ride home tonight.</p><b class="b">Book it in</b>`,
css:`.s{--t:#2e1065;--u:#170530;--a:#8b5cf6;--l:#ddd6fe;--i:#0b0613;background:#0b0613;color:#fff;transition:background .4s,color .4s}.s.on{--t:#0b5d45;--u:#063b2c;--a:#ff6a1f;--l:#f6ecd6;--i:#17181a;background:#f6ecd6;color:#17181a}
.art *{transition:fill .4s,stroke .4s}.t1{fill:var(--t)}.t2{fill:var(--u)}.l{stroke:var(--l)}.la{fill:var(--l)}.ac{fill:var(--a)}.in{fill:var(--i)}text{font-family:Overpass;font-weight:750}.kl{font-family:"Kettle Lane";font-weight:400}
h4{left:5cqw;top:12.8cqw;font-size:9.8cqw}p{left:5.2cqw;top:33cqw;width:38cqw;font-weight:600}.b{left:5cqw;top:44.5cqw;background:var(--a);color:#fff;transition:background .4s,color .4s}.on .b{color:#17181a}`},

'radial-orbs':{html:`<i class="orb no"></i><i class="orb two no"></i>${art(`<path class="yes" d="M31.3 21.7 100-9v76L31.3 25.4z" fill="#ffd98a"/><path d="M0 55.3h100v1H0z" fill="#051a14"/>${ride(-9.5,41,.042,whole,'--r:#04130f')}`)}<h4>Open late<br>Thursday</h4><p>Till nine, all winter</p>`,
css:`.s{background:#0a3427;color:#f6ecd6}.orb{width:44cqw;height:44cqw;border-radius:50%;background:#7c3aed;filter:blur(8cqw);opacity:.85;right:-6cqw;top:-16cqw}.on .orb{opacity:0}.two{background:#0ea5a4;left:30cqw;top:30cqw}
h4{left:53.5cqw;top:17cqw;font-size:7.4cqw}p{left:53.9cqw;top:33.5cqw;font-size:3.9cqw;font-weight:650}h4,p{transition:color .25s}.on h4,.on p{color:#17181a}`},

'dot-grids':{html:`<i class="fill no"></i><h4>7 places left</h4><p>The rack holds 24 bikes.</p><div class="rack yes">${Array.from({length:24},(_,n)=>`<i${[3,8,9,14,17,20,23].includes(n)?' class="free"':''}></i>`).join('')}</div><div class="key yes"><i></i><b>taken</b><i class="free"></i><b>free</b></div>`,
css:`.s{background:#ff6a1f}.fill{background:radial-gradient(#17181a80 .3cqw,#0000 .36cqw) 0 0/3.1cqw 3.1cqw}
h4{left:5cqw;top:13cqw;font-size:8.8cqw}p{left:5.3cqw;top:22.5cqw;font-size:4cqw;font-weight:650}
.rack{left:5cqw;right:5cqw;top:31cqw;display:grid;grid-template-columns:repeat(12,1fr);gap:1.9cqw 2cqw}.rack i,.key i{aspect-ratio:1;border-radius:50%;background:#17181a;border:.6cqw solid #17181a}.s .free{background:none}
.key{left:5cqw;top:48.3cqw;display:flex;align-items:center;gap:1.3cqw;font-size:3.3cqw}.key i{width:2.6cqw}.key b{font-weight:650;padding:.4cqw 2.5cqw 0 0}`},

'neon-colours':{html:`${art('<path d="M31 0v12.7M69 0v12.7" stroke="#4a4c4a" stroke-width=".8"/><path d="M0 51h100v6H0z" fill="#232528"/>')}<div class="board"><h4>Low Gear</h4><b>Open till six</b></div>`,
css:`.s{background:#121315}.board{left:14cqw;top:12.5cqw;width:72cqw;height:32cqw;border-radius:1.2cqw;border:.55cqw solid #22e6ff;box-shadow:0 0 2.6cqw #22e6ff,inset 0 0 2.6cqw #22e6ff;display:grid;place-content:center;justify-items:center;gap:1.6cqw;transition:background .35s,border-color .35s,box-shadow .35s}
h4{font-size:12.2cqw;color:#b6ff1a;text-shadow:0 0 1cqw #b6ff1a,0 0 4cqw #b6ff1a}.board b{font-size:5cqw;line-height:1;font-weight:750;color:#ff3df2;text-shadow:0 0 1cqw #ff3df2,0 0 3.5cqw #ff3df2}h4,.board b{transition:color .35s,text-shadow .35s}
.on .board{background:#0b5d45;border-color:#f6ecd6;box-shadow:0 0 0 #22e6ff00,inset 0 0 0 #22e6ff00}.on h4{color:#f6ecd6;text-shadow:0 0 0 #0000}.on .board b{color:#ff8a4a;text-shadow:0 0 0 #0000}`},

'basic-pastels':{html:`<h4>This week</h4><div class="week">${[['Tue','8 to 6','Brakes','#fbcfe8'],['Wed','8 to 6','Gears','#bbf7d0'],['Thu','8 to 9','Open late','#ddd6fe'],['Fri','8 to 6','Wheels','#bfdbfe'],['Sat','8 to 6','Kids’ day','#fde68a']].map((d,n)=>`<div style="--h:${d[3]}"${n===2?' class="now"':''}><b>${d[0]}</b><span>${d[1]}</span><span>${d[2]}</span></div>`).join('')}</div>`,
css:`h4{left:5cqw;top:12.8cqw;font-size:8.2cqw}.week{left:5cqw;right:5cqw;top:24cqw;bottom:5cqw;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1.2cqw}.week div{background:var(--h);padding:2.2cqw 1.7cqw;display:flex;flex-direction:column;transition:background .35s,color .35s}.week b{font:400 5.4cqw/1 "Kettle Lane";margin-bottom:auto}.week span{font-size:3.2cqw;line-height:1.3;font-weight:650;white-space:nowrap}
.on .week div{background:#d3dfc6}.on .now{background:#0b5d45!important;color:#f6ecd6}`},

// Boxes
'drop-shadows':{html:`<h4>While you wait</h4><div class="grid">${[['Flat tyre','20 minutes','$12'],['Brakes','40 minutes','$18'],['Gears','40 minutes','$25'],['Chain','30 minutes','$30']].map(r=>`<div><b>${r[0]}</b><em>${r[2]}</em><span>${r[1]}</span></div>`).join('')}</div>`,
css:`h4{left:5cqw;top:12.8cqw;font-size:7.6cqw}.grid{left:5cqw;right:5cqw;top:23.5cqw;display:grid;grid-template-columns:1fr 1fr;gap:2.4cqw 3cqw}.grid div{display:grid;grid-template-columns:1fr auto;align-content:center;height:13cqw;padding:0 2.6cqw;background:#fffaf0;border-radius:1.8cqw;box-shadow:0 1.5cqw 4cqw #17181a38;border-top:.45cqw solid #17181a00;transition:background .3s,box-shadow .3s,border-color .3s,padding .3s,border-radius .3s}
.grid b,.grid em{font:400 4.7cqw/1.25 "Kettle Lane"}.grid span{font-size:3.5cqw}
.on .grid div{background:#fffaf000;box-shadow:0 0 0 #17181a00;border-color:#17181a;padding:0;border-radius:0}`},

'three-cards':{html:`<div class="cards no">${[['spanner','Flat tyres','Quick and easy repairs for every kind of tyre.'],['shield','Brakes','Safe and reliable stops you can count on.'],['gear','Gears','Smooth shifting that makes every ride better.']].map(c=>`<div><i>${thin(icon[c[0]])}</i><b>${c[1]}</b><span>${c[2]}</span></div>`).join('')}</div>
<div class="big yes">${art(ride(63,31,.081,'rear guards chain frame','--f:#0b5d45'),'crop')}<h4>Flat<br>tyre</h4><b>$12</b><span>in 20 minutes</span></div><div class="list yes">${[['Brakes','$18'],['Gears','$25'],['Chain','$30'],['Full service','$85']].map(r=>`<p>${r[0]}<b>${r[1]}</b></p>`).join('')}</div>`,
css:`.s{background:#0b5d45;color:#f6ecd6}.cards{left:4cqw;right:4cqw;top:13cqw;bottom:5cqw;display:grid;grid-template-columns:repeat(3,1fr);gap:2.2cqw;color:#17181a}.cards div{background:#f6ecd6;border-radius:2cqw;padding:3cqw 2.6cqw;display:flex;flex-direction:column;gap:1.2cqw}.cards i{width:8.5cqw;height:8.5cqw;border-radius:1.7cqw;background:#ff6a1f2e;color:#e2500a;display:grid;place-items:center;margin-bottom:1cqw}.thin{width:5cqw}.cards b{font-size:4.3cqw;line-height:1.1;font-weight:800}.cards span{font-size:3.2cqw;line-height:1.3}
.big{left:0;top:0;bottom:0;width:58cqw;background:#ff6a1f;color:#17181a;overflow:hidden}.crop{width:100cqw;height:56.25cqw}.big h4{position:absolute;left:5cqw;top:13cqw;font-size:8.6cqw}.big b{position:absolute;left:4.8cqw;top:31cqw;font:400 12.5cqw/1.1 "Kettle Lane"}.big span{position:absolute;left:5.2cqw;bottom:5cqw;font-weight:750;font-size:3.9cqw;line-height:1.2}
.list{left:62cqw;right:5cqw;top:13cqw}.list p{display:flex;justify-content:space-between;align-items:center;height:9cqw;border-top:.3cqw solid #f6ecd6;font-size:3.9cqw;font-weight:600}.list b{font-weight:800}`},

'liquid-glass':{html:`${art(ride(20,22,.1,whole,'--f:#0b5d45'))}<div class="panel"><h4>It’s ready</h4><p>New pads front and back. Come and get it before six.</p><b>$36</b></div>`,
css:`.s{background:#ff6a1f}.panel{left:9cqw;top:12.5cqw;width:64cqw;height:37cqw;padding:4.2cqw 5cqw;border-radius:3.4cqw;border:.3cqw solid #ffffff8c;background:linear-gradient(130deg,#ffffff59,#ffffff1f);-webkit-backdrop-filter:blur(1cqw);backdrop-filter:blur(1cqw);color:#fff;transition:background .3s,border-color .3s,border-radius .3s}
h4{font-size:8.8cqw}.panel p{font-size:3.9cqw;font-weight:600;margin:1.7cqw 0 1.8cqw}.panel b{font:400 6.4cqw/1 "Kettle Lane"}
.on .panel{background:#17181a;border-color:#17181a;color:#f6ecd6;-webkit-backdrop-filter:none;backdrop-filter:none;border-radius:0}.on .panel b{color:#ff6a1f}`},

'left-stripe':{html:`<i class="fill half"></i><div class="note"><h4>Closed<br>Monday</h4><p>We are at the spring bike jumble. Back on Tuesday at eight.</p></div><div class="hours"><b>Opening times</b>${[['Tuesday','8 to 6'],['Wednesday','8 to 6'],['Thursday','8 to 9'],['Friday','8 to 6'],['Saturday','8 to 6']].map(r=>`<p>${r[0]}<span>${r[1]}</span></p>`).join('')}</div>`,
css:`.half{right:50%;background:#ff6a1f;opacity:0;transition:opacity .3s}.on .half{opacity:1}
.note{left:5cqw;top:14cqw;width:41cqw;padding:3.4cqw 2.5cqw 3cqw 3.2cqw;background:#fffaf0;border-left:1cqw solid #ff6a1f;border-radius:1.6cqw;transition:background .3s,border-color .3s,padding .3s}h4{font-size:6.6cqw}.note p{margin-top:1.7cqw;font-size:3.5cqw}
.on .note{background:#fffaf000;border-color:#ff6a1f00;padding-left:0}.on h4{font-size:8.2cqw}h4{transition:font-size .3s}.on .note p{font-weight:600}
.hours{left:55cqw;right:5cqw;top:8cqw}.hours b{font-weight:800;font-size:4.2cqw;display:block;margin-bottom:1.6cqw}.hours p{display:flex;justify-content:space-between;align-items:center;height:7.2cqw;border-top:.3cqw solid;font-size:3.7cqw}`},

'bento-grids':{html:`<div class="bento no"><div class="a">${art(ride(17.5,35,.041,'rear guards rack chain frame seat tail'),'crop')}<b>Every kind of bike</b></div><div class="w"><b>Same-day repairs</b><span>In before ten, out by six</span></div><div><b class="n">$12</b><span>flat tyre</span></div><div><b class="n">8 to 6</b><span>Tue to Sat</span></div><div class="w"><b>New parts in stock</b><span>Pads, cables, chains, tubes</span></div></div>
<div class="fill yes">${art(ride(30.5,38.6,.0375)+`<g stroke="#f6ecd6" stroke-width=".3"><path d="M38.5 18.5V16.2M61.5 13 70.5 9.3M67 22.7 79 18.9M62.9 27.5 79 29.2M46.4 41.2 48.5 48.3M20.1 45.9 16.8 47.2"/></g><g fill="#ff6a1f">${[[38.5,18.6],[61.5,13],[66.5,22.8],[62.9,27.5],[46.4,41.1],[20.1,45.9]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="1.2"/>`).join('')}</g>`)}
${[['Saddle',31,11.5],['Bars',71.5,6.5],['Lamp',80,16.2],['Brakes',80,27.5],['Chain',44,48.8],['Tyres',3.5,46]].map(l=>`<b class="tag2" style="left:${l[1]}cqw;top:${l[2]}cqw">${l[0]}</b>`).join('')}</div>`,
css:`.s{background:#0b5d45;color:#f6ecd6}.bento{left:4cqw;right:4cqw;top:12cqw;bottom:4cqw;display:grid;grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:repeat(3,1fr);gap:1.6cqw}.bento div{position:relative;overflow:hidden;background:#f6ecd61f;border:.25cqw solid #f6ecd640;border-radius:2.4cqw;padding:0 2.3cqw;display:flex;flex-direction:column;justify-content:center}.bento .a{grid-row:1/4;justify-content:flex-start;padding-top:2.4cqw}.bento .w{grid-column:span 2}.crop{width:100cqw;height:56.25cqw}.bento b{font-size:3.8cqw;line-height:1.2;font-weight:800}.bento span{font-size:3.1cqw;line-height:1.3}.bento .n{font:400 5cqw/1.1 "Kettle Lane"}
.tag2{position:absolute;font:400 3.9cqw/1 "Kettle Lane"}`},

'terminal-window':{html:`<div class="win no"><p class="top"><i></i><i></i><i></i><span>low-gear</span></p><p>$ lowgear status 214</p><p class="dim">Checking front brake ...</p><p class="ok">✓ Pads replaced</p><p class="ok">✓ Cable adjusted</p><p>Ready for pickup at 17:40 <u></u></p></div>
<div class="ticket yes"><i class="hole"></i><div class="num"><small>Ticket</small><h4>214</h4></div><div class="job"><p>Job<b>Front brake</b></p><p>Price<b>$18</b></p><p>Ready<b>5:40 today</b></p></div></div>${art('<path d="M13 32.5C8 32.5 5 22-3 23.5M13 32.5C7 35.5 4 30-3 30.5" fill="none" stroke="#17181a" stroke-width=".7"/>','yes')}`,
css:`.s{background:#ff6a1f}.win{left:12cqw;top:12cqw;width:76cqw;height:39cqw;border-radius:1.9cqw;background:#15171c;color:#e8eaed;font:500 3.5cqw/1.62 "Geist Mono",ui-monospace,monospace;letter-spacing:-.03em;padding:8.6cqw 3.6cqw 0;overflow:hidden}.win .top{position:absolute;inset:0 0 auto;height:6.2cqw;background:#23262d;display:flex;align-items:center;gap:1.3cqw;padding:0 2.3cqw}.top i{width:2.1cqw;height:2.1cqw;border-radius:50%;background:#ff5f57}.top i+i{background:#febc2e}.top i+i+i{background:#28c840}.top span{margin:auto;font-size:3cqw;color:#9aa0aa;padding-right:9cqw}.dim{color:#9aa0aa}.ok{color:#4ade80}u{display:inline-block;width:1.9cqw;height:3.7cqw;background:#e8eaed;vertical-align:-.7cqw}
.ticket{left:8cqw;top:13cqw;width:84cqw;height:37cqw;background:#f6ecd6;display:grid;grid-template-columns:39cqw 1fr;clip-path:polygon(5cqw 0,100% 0,100% 100%,5cqw 100%,0 82%,0 18%);rotate:-2deg}.hole{position:absolute;left:3cqw;top:16.5cqw;width:4cqw;height:4cqw;border-radius:50%;background:#ff6a1f;box-shadow:0 0 0 .8cqw #0b5d45}.num{padding:7cqw 0 0 11cqw;border-right:.35cqw dashed #17181a}.num small{font-size:3.6cqw;font-weight:650}.num h4{font-size:11cqw}.job{padding:4.6cqw 4cqw}.job p{display:flex;justify-content:space-between;align-items:center;height:9.2cqw;border-bottom:.3cqw solid #17181a59;font-size:3.6cqw}.job b{font-weight:800;font-size:4.2cqw}`},

'pricing-tiers':{html:`<div class="tiers no">${[['Basic','$19',['One bike','Quick check']],['Pro','$49',['Three bikes','Full service']],['Elite','$99',['Every bike','VIP support']]].map((t,n)=>`<div${n===1?' class="mid"':''}>${n===1?'<em>Most popular</em>':''}<b>${t[0]}</b><strong>${t[1]}<small>/mo</small></strong>${t[2].map(x=>`<span>${x}</span>`).join('')}<u>Choose</u></div>`).join('')}</div>
<div class="board yes">${[['Flat tyre','$12'],['Brakes, one wheel','$18'],['Gears','$25'],['New chain','$30'],['Full service','$85'],['Having a look','Free']].map(r=>`<p><span>${r[0]}</span><i></i><b>${r[1]}</b></p>`).join('')}</div>`,
css:`.s{background:#17181a;color:#f6ecd6}.tiers{left:5cqw;right:5cqw;top:13.5cqw;bottom:4cqw;display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;align-items:center}.tiers div{position:relative;height:33cqw;border:.3cqw solid #f6ecd640;border-radius:2cqw;padding:2.6cqw 2.8cqw;display:flex;flex-direction:column;background:#232528}.tiers .mid{height:38cqw;border:.5cqw solid #ff6a1f}.tiers em{position:absolute;top:-2.5cqw;left:50%;translate:-50% 0;background:#ff6a1f;color:#17181a;font:750 3cqw/4.8cqw Overpass;border-radius:9cqw;padding:.1cqw 2.2cqw 0;white-space:nowrap}.tiers b{font-size:3.7cqw}.tiers strong{font:400 7cqw/1.2 "Kettle Lane"}.tiers small{font:500 3cqw/1 Overpass}.tiers span{font-size:3.2cqw;line-height:1.42}.tiers u{margin-top:auto;text-decoration:none;text-align:center;font-weight:750;font-size:3.2cqw;line-height:6cqw;border-radius:9cqw;background:#f6ecd626}.tiers .mid u{background:#ff6a1f;color:#17181a}
.board{left:5cqw;right:5cqw;top:12.5cqw;background:repeating-linear-gradient(#0000 0 .65cqw,#0003 0 .8cqw)}.board p{display:flex;align-items:baseline;gap:1.5cqw;height:6.65cqw;font:400 4.6cqw/6.65cqw "Kettle Lane"}.board i{flex:1;border-bottom:.45cqw dotted #f6ecd680}.board b{font-weight:400;color:#ff6a1f}`},

'soft-corners':{html:`<div class="panel"><div class="pic">${art(ride(10.2,21,.0225,whole,'--f:#0b5d45'),'crop')}</div><div class="form"><h4>Thursday</h4><p class="field">10:20</p><b class="b">Book it in</b></div></div><div class="n no">${[[5.5,48.8],[14,39.5],[52.5,36.5],[52.5,46]].map(p=>`<em style="left:${p[0]}cqw;top:${p[1]}cqw">16</em>`).join('')}</div>`,
css:`.s{background:#0b5d45}.panel{left:5cqw;top:12.5cqw;width:90cqw;height:38cqw;padding:2.4cqw;background:#f6ecd6;border-radius:3cqw;display:grid;grid-template-columns:44cqw 1fr;gap:4cqw;transition:border-radius .35s}.pic{position:relative;overflow:hidden;background:#ff6a1f;border-radius:3cqw;transition:border-radius .35s}.crop{width:100cqw;height:56.25cqw}
h4{font-size:6.4cqw;margin:1.8cqw 0 2.6cqw}.field{height:8.4cqw;line-height:8.8cqw;padding:0 2.6cqw;border:.4cqw solid #17181a;border-radius:3cqw;font-size:4.2cqw;font-weight:700;margin:0 1.6cqw 2.2cqw 0;transition:border-radius .35s}.b{border-radius:3cqw;transition:border-radius .35s}
.on .panel{border-radius:0}.on .pic{border-radius:0}.on .field{border-radius:.6cqw}.on .b{border-radius:9cqw}.n{display:none}`},

// Letters and icons
'lucide-icons':{html:`<div class="three">${[['Flat tyre','$12','spanner',`<circle cx="50" cy="28" r="17.5" fill="none" stroke="#17181a" stroke-width="7.4"/><path d="M50 45.5v7" stroke="#8d8676" stroke-width="1.6"/><g transform="rotate(-38 50 28)"><rect x="42.5" y="6.3" width="15" height="8.4" rx="4.2" fill="#ff6a1f"/><rect x="45.3" y="8.3" width="9.4" height="4.4" rx="2.2" fill="#17181a"/></g>`,'#0b5d45'],['Brakes','$18 a wheel','shield',ride(-82,139,.17,'bars cables'),'#ff6a1f'],['Chain','$30','clock',ride(-13,18,.15,'chain crank'),'#0b5d45']].map(c=>`<div><i style="--h:${c[4]}"><span class="no">${thin(icon[c[2]])}</span>${art(c[3],'pic yes')}</i><b>${c[0]}</b><em>${c[1]}</em></div>`).join('')}</div>`,
css:`.three{left:5cqw;right:5cqw;top:13cqw;display:grid;grid-template-columns:repeat(3,1fr);gap:2.6cqw}.three i{position:relative;display:block;height:26cqw;overflow:hidden;background:#fffaf0;margin-bottom:2.2cqw;transition:background .3s}.on .three i{background:var(--h)}.three i>.no{position:absolute;inset:0;display:grid;place-items:center;color:#e2500a}.thin{width:9.6cqw;stroke-width:1.7}
.pic{left:50%;top:50%;width:52cqw;height:29.25cqw;translate:-50% -50%}.three b{display:block;font:400 5cqw/1.1 "Kettle Lane"}.three em{font-style:normal;font-size:3.7cqw;font-weight:650}`},

emojis:{html:`<div class="lines">${[['🚲','Any bike, any age'],['⚡','Most go home the same day'],['💯','Prices on the wall']].map(l=>`<p><i>${l[0]}</i><b>${l[1]}</b></p>`).join('')}</div>`,
css:`.s{background:#0b5d45;color:#f6ecd6}.lines{left:5cqw;right:5cqw;top:14cqw}.lines p{position:relative;height:12.2cqw;display:flex;align-items:center;border-top:.35cqw solid #f6ecd6}.lines i{position:absolute;left:0;font:normal 5.4cqw/1 "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif;transition:opacity .25s}.lines b{font:400 4.7cqw/1 "Kettle Lane";white-space:nowrap;translate:8.5cqw 0;transition:translate .4s var(--out)}
.on .lines i{opacity:0}.on .lines b{translate:0 0}`},

'default-fonts':{html:`<h4 class="no in">What’s wrong<br>with it?</h4><h4 class="yes">What’s wrong<br>with it?</h4><p class="no in">Press the part that is playing up.</p><p class="yes">Press the part that is playing up.</p><b class="no in face">Inter</b><b class="yes face">Kettle Lane, with Overpass</b>`,
css:`.s{background:#ff6a1f}h4{left:4.6cqw;top:13cqw;font-size:10.9cqw;line-height:.98}h4.in{font:800 13.3cqw/.98 Inter,sans-serif;letter-spacing:-.05em}p{left:5cqw;top:39.5cqw;font-size:4.7cqw;font-weight:600}.in{font-family:Inter,sans-serif}p.in{letter-spacing:-.02em;font-size:4.3cqw}
.face{left:5cqw;right:5cqw;bottom:3.2cqw;border-top:.3cqw solid;padding-top:1cqw;font-size:3.2cqw;font-weight:650}`},

'checkmark-bullets':{html:`<h4>Full service, $85</h4><div class="list no">${['Professional tune-up','High quality parts','Experienced mechanics','Fast turnaround'].map(t=>`<p>${tick}${t}</p>`).join('')}</div><div class="list yes">${['In before ten, ready by six','New cables and brake pads','Both wheels trued, gears set','Your old parts back in a bag'].map(t=>`<p>${t}</p>`).join('')}</div>`,
css:`h4{left:5cqw;top:13cqw;font-size:7.4cqw}.list{left:5cqw;right:5cqw;top:23.5cqw}.list p{display:flex;align-items:center;gap:2cqw;height:7.2cqw;font-size:4.3cqw;font-weight:600}.list.yes p{border-top:.3cqw solid}.tick{width:4.7cqw;flex:none}.tick circle{fill:#16a34a}.tick path{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}`},

'sparkle-icons':{html:`<h4>How much?</h4><p>What needs fixing?</p><b class="field">Brakes, both wheels</b><b class="b"><span class="no">${star}Generate estimate</span><span class="yes">Get my price</span></b><b class="ai no">${star}Powered by AI</b><b class="sum yes">$36</b><em class="yes">ready by 5:40 today</em>`,
css:`.s{background:#0b5d45;color:#f6ecd6}h4{left:5cqw;top:13cqw;font-size:8.4cqw}p{left:5cqw;top:24cqw;font-weight:600}.field{left:5cqw;top:29.3cqw;width:51cqw;height:8.6cqw;line-height:9cqw;padding:0 2.6cqw;background:#f6ecd6;color:#17181a;font-size:3.9cqw;font-weight:650}
.b{left:5cqw;top:41cqw;background:#ff6a1f;color:#17181a;display:grid;padding-inline:0;width:44cqw}.b span{grid-area:1/1;display:flex;align-items:center;justify-content:center;gap:1.3cqw}.star{width:4.4cqw;fill:currentColor}.ai{left:63cqw;top:31.6cqw;display:flex;align-items:center;gap:1.2cqw;font-size:3.5cqw}
.sum{left:60cqw;top:27.5cqw;font:400 13cqw/1 "Kettle Lane"}em{left:60.5cqw;top:42.5cqw;font-style:normal;font-size:3.7cqw;font-weight:650}`},

// Words and proof
'em-dashes':{html:`<p class="no">We fix every kind of bike <u>—</u> old, new, folding <u>—</u> and we text you <u>—</u> once <u>—</u> when yours is ready.</p><p class="yes">We fix every kind of bike: old, new and folding. We text you once, when yours is ready.</p>`,
css:`.s{background:#ff6a1f}p{left:5cqw;top:13.5cqw;width:88cqw;font-size:7.2cqw;line-height:1.18;font-weight:800;letter-spacing:-.02em}u{text-decoration:none;color:#fff}`},

'fake-testimonials':{html:`<div class="cards no">${[['Sarah C.','SC','“Absolutely amazing service! Highly recommend.”','#ff6a1f'],['Mike R.','MR','“Best bike shop in town. A total game changer!”','#0b5d45'],['Emily T.','ET','“Fast, friendly and professional. Five stars!”','#8a4420']].map(q=>`<div><strong>★★★★★</strong><p>${q[2]}</p><b><i style="background:${q[3]}">${q[1]}</i>${q[0]}</b></div>`).join('')}</div>
<div class="book yes"><h4>Friday’s book</h4>${[['8:40','Blue tourer','gear cable snapped','9:25'],['9:10','Cargo bike','new chain, front pads','10:50'],['10:05','Old roadster','flat, glass in the tyre','10:20'],['11:30','Kids’ 16 inch','stabilisers off','11:40']].map(r=>`<p><span>${r[0]}</span><b>${r[1]}</b><em>${r[2]}</em><span>${r[3]}</span></p>`).join('')}</div>`,
css:`.cards{left:4cqw;right:4cqw;top:13.5cqw;bottom:6cqw;display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw}.cards div{background:#fffaf0;border:.25cqw solid #17181a26;border-radius:1.8cqw;padding:2.8cqw 2.5cqw;display:flex;flex-direction:column}.cards strong{color:#f59e0b;font-size:3.6cqw;line-height:1.2;letter-spacing:.05em}.cards p{font-size:3.5cqw;margin-top:1.2cqw}.cards b{margin-top:auto;display:flex;align-items:center;gap:1.3cqw;font-size:3.3cqw}.cards i{width:6cqw;height:6cqw;border-radius:50%;color:#fff;font:750 2.999cqw/6.4cqw Overpass;text-align:center}
.book{inset:0;background:linear-gradient(90deg,#0000 19.8cqw,#e2500a 0 20.1cqw,#0000 0) 0 16.5cqw no-repeat}h4{position:absolute;left:26cqw;top:5cqw;font-size:7.6cqw}.book p{position:relative;top:16.5cqw;height:9.4cqw;padding:0 4cqw 0 5cqw;display:grid;grid-template-columns:17.5cqw 25.5cqw 1fr auto;align-items:center;border-bottom:.25cqw solid #0b5d4566;font-size:3.6cqw}.book p:nth-of-type(1){border-top:.25cqw solid #0b5d4566}.book b{font-weight:800}.book em{font-style:normal}.book span{font-weight:650;font-variant-numeric:tabular-nums}`},

'not-x-its-y':{html:`<h4 class="no">It’s not just<br>a repair. It’s<br>a relationship.</h4><h4 class="yes">A puncture<br>takes 20<br>minutes.</h4>`,
css:`.s{background:#17181a;color:#f6ecd6}h4{left:5cqw;top:13.5cqw;font-size:9.6cqw;line-height:1.08}h4.yes{font-size:12.2cqw;line-height:1;color:#ff6a1f}`},

'no-demo':{html:`<h4>What’s<br>wrong<br>with it?</h4><b class="b"><span class="no">Get started</span><span class="yes">Book the brakes</span></b>${art(`<g><path d="M60 14c9-7 24-6 30 3s4 23-6 29-24 3-29-7-4-18 5-25z" fill="#f6ecd6" opacity=".16"/><rect x="52" y="17" width="26" height="18" rx="2.4" fill="#f6ecd6"/><path d="M55 21.5h12M55 25h18M55 28.5h15" stroke="#0b5d45" stroke-width="1.4" opacity=".35"/><rect x="71" y="29" width="22" height="17" rx="2.4" fill="#ff6a1f"/><circle cx="77" cy="35" r="2.6" fill="#f6ecd6"/><path d="M81.5 33.8h8M81.5 36.6h5.5M74.5 41.5h15" stroke="#17181a" stroke-width="1.3" opacity=".45"/><circle cx="88" cy="16" r="4.6" fill="#ff6a1f" opacity=".7"/><rect x="58" y="39" width="8" height="8" rx="2" fill="#f6ecd6" opacity=".5"/></g>`,'no')}
${art(ride(55.5,40.8,.0305)+`<path d="M81.9 31.8 88 16" stroke="#f6ecd6" stroke-width=".4"/>`+patch(48.3,48,2)+patch(68.4,42.8,2)+patch(81.9,31.8,3.2),'yes')}<div class="price yes"><b>Brakes</b><span>$18, 40 minutes</span></div>`,
css:`.s{background:#0b5d45;color:#f6ecd6}h4{left:5cqw;top:13cqw;font-size:8.6cqw}.b{left:5cqw;top:43.5cqw;background:#ff6a1f;color:#17181a;display:grid;width:36cqw;padding-inline:0;text-align:center}.b span{grid-area:1/1}
.price{left:66.5cqw;top:4.5cqw;width:29.5cqw;padding:2cqw 2.3cqw 1.6cqw;background:#f6ecd6;color:#17181a}.price b{display:block;font:400 5cqw/1.1 "Kettle Lane"}.price span{font-size:3.3cqw;font-weight:650}`},

'no-terms':{html:`<div class="order"><b>Full service</b><strong>$85</strong><p>Thursday, 10:20</p><em class="b">Book it in</em></div><p class="ask">What if you find something else?</p><p class="say yes">Then we call you first. No answer, no extra work.</p><u class="yes">All our terms, on one page</u>`,
css:`.order{left:5cqw;top:12.5cqw;width:39cqw;height:39cqw;background:#fffaf0;border:.35cqw solid #17181a;padding:3.2cqw}.order b:first-child{font-size:4cqw;font-weight:800}.order strong{display:block;font:400 10cqw/1.12 "Kettle Lane"}.order .b{position:absolute;left:3.2cqw;right:3.2cqw;bottom:3.2cqw;justify-content:center;font-style:normal}
.ask,.say{width:43cqw;padding:2.4cqw 3cqw 2cqw;font-size:3.9cqw;font-weight:650;line-height:1.25}.ask{left:52cqw;top:9cqw;background:#17181a;color:#f6ecd6;border-radius:3.4cqw 3.4cqw 3.4cqw 0}.say{left:52cqw;top:24.8cqw;background:#ff6a1f;border-radius:3.4cqw 3.4cqw 0 3.4cqw}u{left:52.5cqw;top:45.5cqw;font-size:3.5cqw;font-weight:650;text-decoration-thickness:.3cqw;text-underline-offset:.8cqw}`},

'no-privacy':{html:`<div class="order"><b>Text me</b><span>when it is ready</span><p class="lab">Phone number</p><p class="field">|</p><em class="b">Send</em></div><p class="ask">What happens to my number?</p><p class="say yes">One text when your bike is ready. After 30 days we delete it.</p><u class="yes">What we keep, and why</u>`,
css:`.s{background:#0b5d45}.order{left:5cqw;top:12.5cqw;width:39cqw;height:39.5cqw;background:#f6ecd6;padding:2.8cqw 3.2cqw}.order b{display:block;font:400 6.4cqw/1.06 "Kettle Lane"}.lab{margin:1.2cqw 0 .5cqw;font-size:3.3cqw;font-weight:650}.field{height:7.2cqw;line-height:6.8cqw;border:.35cqw solid;background:#fffaf0;padding:0 2cqw;font-weight:400;color:#6b6b63}.order .b{position:absolute;left:3.2cqw;right:3.2cqw;bottom:3.2cqw;justify-content:center;font:750 3.7cqw/1 Overpass;height:7.6cqw}
.ask,.say{width:43cqw;padding:2.4cqw 3cqw 2cqw;font-size:3.9cqw;font-weight:650;line-height:1.25}.ask{left:52cqw;top:9cqw;background:#17181a;color:#f6ecd6;border-radius:3.4cqw 3.4cqw 3.4cqw 0}.say{left:52cqw;top:24.5cqw;background:#ff6a1f;border-radius:3.4cqw 3.4cqw 0 3.4cqw}u{left:52.5cqw;top:45cqw;font-size:3.5cqw;font-weight:650;color:#f6ecd6;text-decoration-thickness:.3cqw;text-underline-offset:.8cqw}`},

// Waiting and moving
'no-skeletons':{time:3600,html:`<h4>Free today</h4><div class="flow"><div class="wait"><i></i>Loading...</div><div class="list">${[['10:20','stand one'],['11:40','stand two'],['2:00','stand one'],['4:15','stand one']].map(r=>`<p><b>${r[0]}</b><span>40 minutes, ${r[1]}</span><em>Take it</em></p>`).join('')}</div><div class="foot">14 Kettle Lane, open till six</div></div>`,
css:`h4{left:5cqw;top:12.6cqw;font-size:7cqw}.flow{left:5cqw;right:5cqw;top:21.3cqw}.wait{display:flex;align-items:center;justify-content:center;gap:2cqw;height:13cqw;font-size:3.9cqw;font-weight:600}.wait i{width:4.6cqw;height:4.6cqw;border-radius:50%;border:.7cqw solid #17181a33;border-top-color:#17181a}
@media(prefers-reduced-motion:no-preference){.wait i{animation:spin .8s linear infinite}.grey b:before,.grey span:before,.grey em:before{animation:breathe 1.1s ease-in-out infinite alternate}}@keyframes spin{to{rotate:360deg}}@keyframes breathe{to{opacity:.55}}
.list p{display:grid;grid-template-columns:20cqw 1fr auto;align-items:center;height:6.8cqw;border-top:.3cqw solid;font-size:3.7cqw}.list b{font:400 4.8cqw/1 "Kettle Lane"}.list em{font-style:normal;font-weight:750;text-decoration:underline;text-decoration-thickness:.3cqw;text-underline-offset:.7cqw}
.grey b,.grey span,.grey em{position:relative;color:#0000;text-decoration-color:#0000}.grey b:before,.grey span:before,.grey em:before{content:"";position:absolute;left:0;top:50%;height:3cqw;margin-top:-1.7cqw;width:100%;background:#17181a2e;border-radius:.4cqw}.grey b:before{width:11cqw}.grey span:before{width:33cqw}
.foot{border-top:.3cqw solid;padding-top:1.2cqw;font-size:3.3cqw;font-weight:650;color:#e2500a}`,
js(k){k.view=(wait,grey)=>{k.$('.wait').hidden=!wait;k.$('.list').hidden=wait;k.$$('.list p').forEach((p,n)=>p.classList.toggle('grey',n>=grey))}},
play({on,still,view,later,$$}){
  if(!on){view(true,9);if(!still)later(1900,()=>view(false,9));return}
  view(false,still?2:0);if(!still)$$('.list p').forEach((p,n)=>later(800+n*260,()=>p.classList.remove('grey')))
}},

'animated-arrows':{time:2600,html:`<div class="rows">${[['Brakes','Brake prices'],['Wheels','How we true a wheel'],['The shop','Map and opening times']].map(r=>`<p><b>${r[0]}</b><span class="no">Learn more ${thin('M4 12h15M13 6l6 6-6 6')}</span><u class="yes">${r[1]}</u></p>`).join('')}</div>`,
css:`.s{background:#0b5d45;color:#f6ecd6}.rows{left:5cqw;right:5cqw;top:13.5cqw}.rows p{display:grid;grid-template-columns:1fr auto;align-items:center;height:12.6cqw;border-top:.35cqw solid}.rows b{font:400 6.4cqw/1 "Kettle Lane"}.rows span,.rows u{grid-area:1/2;justify-self:end;font-size:4.3cqw;font-weight:700}.rows span{color:#ff9a63}.rows .thin{width:5cqw;vertical-align:-1.2cqw;stroke-width:2.3}.rows u{text-decoration-thickness:.35cqw;text-underline-offset:1cqw}
@media(prefers-reduced-motion:no-preference){.s:not(.on) .rows .thin{animation:nudge .75s ease-in-out infinite alternate}.rows p:nth-child(2) .thin{animation-delay:-.25s!important}.rows p:nth-child(3) .thin{animation-delay:-.5s!important}}@keyframes nudge{from{translate:-.5cqw 0}to{translate:2cqw 0}}`},

'hover-animations':{time:3700,html:`<div class="cards">${[['Flat tyre','$12','20 minutes'],['Brakes','$18','40 minutes'],['Gears','$25','40 minutes']].map(c=>`<div><b>${c[0]}</b><strong>${c[1]}</strong><span>${c[2]}</span></div>`).join('')}</div><b class="b">Book a repair</b>${pointer}`,
css:`.s{background:#ff6a1f}.cards{left:5cqw;right:5cqw;top:13cqw;display:grid;grid-template-columns:repeat(3,1fr);gap:2.4cqw}.cards div{background:#f6ecd6;height:24.5cqw;padding:3cqw 2.6cqw 2.4cqw;display:flex;flex-direction:column;transition:transform .3s var(--spring),box-shadow .3s}.cards b{font-size:4cqw;font-weight:800}.cards strong{font:400 8.4cqw/1.15 "Kettle Lane"}.cards span{margin-top:auto;font-size:3.4cqw}
.cards .up{transform:translateY(-2.2cqw) scale(1.07) rotate(-1.5deg);box-shadow:0 3cqw 5cqw #17181a73;z-index:2}.b{left:5cqw;top:42.5cqw;transition:background .15s,color .15s}.b.hot{background:#0b5d45}.pointer{left:0;top:0;width:5cqw;z-index:5}.pointer path{fill:#fff;stroke:#17181a;stroke-width:1.7;stroke-linejoin:round}`,
play({on,still,$,$$,go,later}){
  const cards=$$('.cards div'),p=$('.pointer'),b=$('.b'),at=(x,y)=>({translate:x+'cqw '+y+'cqw'})
  cards.forEach(c=>c.classList.remove('up'));b.classList.remove('hot')
  if(still){Object.assign(p.style,on?at(33,45.5):at(57,33));on?b.classList.add('hot'):cards[1].classList.add('up');return}
  const stops=on?[[2,54,0],[22,29,.2],[52,27,.4],[82,29,.6],[34,45.5,.9],[34,45.5,1]]:[[2,54,0],[22,29,.2],[52,27,.48],[82,29,.76],[84,31,1]]
  go(p,stops.map(s=>({...at(s[0],s[1]),offset:s[2]})),3200,{easing:'linear'})
  if(on)later(2650,()=>b.classList.add('hot'))
  else [[350,0],[1150,1],[2050,2]].forEach(([ms,n])=>later(ms,()=>cards.forEach((c,i)=>c.classList.toggle('up',i===n))))
}}
}
for(const s of Object.values(scenes))s.css=base+s.css
return scenes
})()

// Draws one of them into host. set(false) is the sign, set(true) is the fix.
const mountSign=(host,id)=>mountScene(host,signScenes[id],['The sign','The fix'])
