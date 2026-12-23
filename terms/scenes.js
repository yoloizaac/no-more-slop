// One picture for each design term, all from the same night ferry, the Avocet.
// Every picture is drawn on a sheet 100 wide and 56.25 high, measured in cqw, so it fits any card.
// play() runs each time a picture changes between Without and With. time says how long Without needs before With may start.
const termScenes=(()=>{
const svg=(inside,more='')=>`<svg class="art" viewBox="0 0 100 56.25" aria-hidden="true"${more}>${inside}</svg>`
const hand='<svg class="hand" viewBox="0 0 30 36" aria-hidden="true"><path d="M7.6 3.4a2.7 2.7 0 0 1 5.4 0v11.1a2.45 2.45 0 0 1 4.7-.5 2.45 2.45 0 0 1 4.6.8 2.4 2.4 0 0 1 4.2 1.6v7.4c0 6-3.7 10.2-9.6 10.2h-2.1c-3.6 0-6-1.5-7.8-4.2L2.5 22.4c-1.8-2.8 1.2-5.4 3.7-3.3l1.4 1.2z"/><path d="M13 14.5v5M17.7 14.5v5M22.3 15.6v4.2" fill="none"/></svg>'
// Puts the fingertip at x, y.
const tip=(x,y)=>({translate:`${x-5.2}cqw ${y-.5}cqw`})
const heart='<path d="M12 20.6S3.2 15.4 3.2 9.2A4.7 4.7 0 0 1 12 6.9a4.7 4.7 0 0 1 8.8 2.3c0 6.2-8.8 11.4-8.8 11.4z"/>'
const isle={
  merrow:'<rect width="60" height="60" fill="#ff9468"/><rect y="24" width="60" height="16" fill="#ffb37a"/><circle cx="36" cy="28" r="10" fill="#fff0b8"/><path d="M0 40 9 31l8 5 7-9 11 13z" fill="#5b2f63"/><path d="m24 40 12-7 9 3 15-8v12z" fill="#43235a"/><path d="M47 34h3l.8-9h-4.6z" fill="#fff4dc"/><path d="M46 25h5l-1-3h-3z" fill="#e5452c"/><rect y="40" width="60" height="20" fill="#d9523f"/><path d="M27 43h18M30 47h12M33 51h7" stroke="#ffe29a" stroke-width="1.6" stroke-linecap="round"/>',
  skarra:'<rect width="60" height="60" fill="#152c58"/><circle cx="17" cy="16" r="6.5" fill="#ffeeb5"/><circle cx="20" cy="14.5" r="6" fill="#152c58"/><path d="M40 22 60 12v20z" fill="#ffd95e" opacity=".5"/><path d="M38 38h5l1-17h-7z" fill="#f8f3e6"/><path d="M36.5 21h8l-1.4-4.5h-5.2z" fill="#ff5a3c"/><path d="M22 42c4-6 11-8 19-7s13 3 19 7z" fill="#0a1732"/><rect y="42" width="60" height="18" fill="#23539b"/><path d="M4 47h9M20 50h12M42 46h10M8 54h14M36 55h15" stroke="#6ea6e8" stroke-width="1.3" stroke-linecap="round"/><g fill="#fff"><circle cx="31" cy="9" r=".8"/><circle cx="52" cy="7" r=".8"/><circle cx="8" cy="29" r=".8"/><circle cx="29" cy="24" r=".6"/></g>',
  lowick:'<rect width="60" height="60" fill="#bfe6f3"/><circle cx="12" cy="13" r="5" fill="#fff"/><path d="M60 14 42 17l-6 9-9 3-5 13h38z" fill="#1f8a66"/><path d="M60 24 48 26l-8 8-6 8h26z" fill="#146b50"/><path d="m36 26-9 3-5 13h9z" fill="#f8f3e6"/><rect y="42" width="60" height="18" fill="#2b66b1"/><path d="M3 47h12M22 51h10M40 47h13M10 55h10M38 55h14" stroke="#9cc8f4" stroke-width="1.3" stroke-linecap="round"/><path d="m9 27 3 2 3-2M18 21l3 2 3-2" fill="none" stroke="#12264c" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>'
}
const postcard=(id,cls='')=>`<svg class="card ${cls}" viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${isle[id]}</svg>`
const wave=(y,fill,drop=0)=>`<path fill="${fill}" d="M-10 ${y}${Array.from({length:12},()=>'q5 -2.4 10 0').join('')}V${60+drop}H-10z"/>`

return {
kerning:{time:1700,html:svg(`
<rect width="100" height="56.25" fill="#0f2044"/><circle cx="83" cy="5.4" r="3" fill="#ffe9b0"/>
<path d="M0 14.5C30 16 70 14.6 100 10V56.25H0z" fill="#ff5a3c"/><path d="M0 14.5C30 16 70 14.6 100 10v2.2C70 16.8 30 18.2 0 16.7z" fill="#fff4e0"/>
<path d="M0 10.4C30 12 70 10.6 100 6M4 10.6v4M16 11v4.2M28 11.3v4M40 11.3v4M52 11v4M64 10.3v4.2M76 9.2v4.4M88 7.7v4.5" fill="none" stroke="#fff4e0" stroke-width=".55"/>
<path d="M0 47.4h100V56H0z" fill="#8f2413"/>${wave(51.6,'#2b66b1')}
<g transform="translate(7.2 40.6) scale(.02)"><g class="all">
<g><polygon class="gap" points="455,-710 808,-710 1065,0 727,0"/><text>A</text></g>
<g class="v"><polygon class="gap" points="1478,-710 1836,-710 1716,-665 1601,-540 1567,-354 1601,-168 1716,-44 1836,0 1220,0"/><text x="750">V</text></g>
<g class="o"><text x="1501">O</text><text x="2289">C</text><text x="3034">E</text><text x="3662">T</text></g></g></g>
<g class="n no"><text x="19.6" y="24.2">0</text><text x="38.6" y="24.2">0</text></g><g class="n yes"><text x="19.6" y="24.2">-106</text><text x="38.4" y="24.2">-30</text></g>`),
css:`.art>g>g text{font:800 1000px Geist,sans-serif;fill:#fff4e0;font-kerning:none;letter-spacing:0}
.gap{fill:#ffca3a}.all,.v,.o{transition:transform .8s var(--spring)}
.on .all{transform:translateX(67px)}.on .v{transform:translateX(-106px)}.on .o{transform:translateX(-136px)}
.n text{font:600 3.7px "Geist Mono",monospace;fill:#fff4e0;text-anchor:middle;letter-spacing:-.04em}`},

tracking:{time:1700,html:`<p class="small"><span>Switch off your engine</span><i><b class="no">0</b><b class="yes">+10%</b></i></p>
<p class="big"><span>Car deck</span><i><b class="no">0</b><b class="yes">-5%</b></i></p><div class="tape"></div>`,
css:`.s{background:#ffca3a}.tape{position:absolute;inset:auto 0 0;height:4.6cqw;background:repeating-linear-gradient(-55deg,#12264c 0 3.6cqw,#ffca3a 3.6cqw 7.2cqw)}
p{position:absolute;left:5cqw;white-space:nowrap;display:flex;align-items:flex-end}
p span{position:relative;padding-bottom:2.3cqw;transition:letter-spacing .9s var(--out)}
p span:after{content:"";position:absolute;left:0;right:0;bottom:0;height:1.3cqw;border:.36cqw solid;border-top:0}
p i{display:grid;font:600 3.7cqw/1 "Geist Mono",monospace;letter-spacing:-.04em;margin:0 0 -.7cqw 1.8cqw}p i b{grid-area:1/1;font-weight:600}
.small{top:14.2cqw;font-size:3.7cqw;font-weight:720;text-transform:uppercase;letter-spacing:0}.on .small span{letter-spacing:.1em}
.big{top:23.6cqw;font-size:18.4cqw;font-weight:800;line-height:1.02;letter-spacing:0}.big span{margin-left:-.05em}.on .big span{letter-spacing:-.05em}`},

leading:{time:1700,html:`<div class="text"><h4>Seven short blasts, one long</h4><p>That is the alarm. Put on warm clothes and a lifejacket, leave your bags and walk to station C. The crew will count you there.</p></div>
<div class="horn">${'<i></i>'.repeat(8)}</div>`,
css:`.s{background:#f8f3e6}.text{position:absolute;left:5cqw;top:12.6cqw;width:57cqw}
h4,.text p{background:linear-gradient(#ff5a3c4d max(0px,1lh - 1em),transparent 0) 0 calc(.5lh + .5em)/100% 1lh repeat-y;transition:line-height .8s var(--out)}
h4{font-size:7cqw;font-weight:790;letter-spacing:-.05em;line-height:1.5;text-wrap:balance}.text p{margin-top:1.8cqw;font-size:3.35cqw;font-weight:520;letter-spacing:-.015em;line-height:1}
.on h4{line-height:1.05}.on .text p{line-height:1.55}
.horn{position:absolute;inset:0 0 0 auto;width:32cqw;background:#ff5a3c;display:grid;align-content:center;gap:1.9cqw;padding-left:4.5cqw}.horn i{height:3.5cqw;width:5.6cqw;background:#fff4e0;border-radius:.6cqw}.horn i:last-child{width:23cqw}`},

'x-height':{time:1700,html:svg(`<rect width="100" height="56.25" fill="#2b66b1"/>
<g fill="#ffffff24"><rect y="16" width="100" height="9"/><rect y="40.6" width="100" height="9"/></g>
<g stroke="#ffca3a" stroke-width=".45"><path d="M0 15.75h100M0 40.35h100"/></g><g stroke="#fff4e0" stroke-width=".3" opacity=".7"><path d="M0 25.2h100M0 49.8h100"/></g>
<g class="w"><text x="5" y="25" style="font-family:Geist;font-weight:780;letter-spacing:-.03em">one</text><text class="m" x="95" y="25" style="font-family:'Grenze Gotisch';font-weight:800;--k:1.183;transform-origin:95px 25px" text-anchor="end">more</text>
<text class="m" x="5" y="49.6" style="font-family:'Courier Prime';font-weight:700;--k:1.175;transform-origin:5px 49.6px;letter-spacing:-.04em">wave</text><text class="m" x="95" y="49.6" style="font-family:'Bodoni Moda';font-weight:850;--k:1.152;transform-origin:95px 49.6px" text-anchor="end">soon</text></g>
<g class="k"><text x="5" y="30">.53</text><text x="95" y="30" text-anchor="end"><tspan class="no">.45</tspan><tspan class="yes" x="95">.53</tspan></text><text x="5" y="54.4"><tspan class="no">.45</tspan><tspan class="yes" x="5">.53</tspan></text><text x="95" y="54.4" text-anchor="end"><tspan class="no">.46</tspan><tspan class="yes" x="95">.53</tspan></text></g>`),
css:`.w text{font-size:17px;fill:#fff4e0}.m{transition:transform .8s var(--spring)}.on .m{transform:scale(var(--k))}
.k text{font:600 3.3px "Geist Mono",monospace;fill:#ffdf8a;letter-spacing:-.02em}`},

'line-length':{time:3900,html:`<div class="page">${'<i></i>'.repeat(9)}<p>Good evening from the bridge. We sail at twenty to ten with a light wind from the west and a calm sea all the way to Merrow. Breakfast starts at six, and the lights in the lounge stay low until then. If you brought a car, please go down to it only when you hear the call. The shop closes at eleven. There is a deck at the back where you can watch the harbour lights get small, and a quiet room on deck six for anyone who needs to sleep. We will wake you half an hour before we land.</p></div>
<p class="count"><b class="no">121</b><b class="yes">62</b><span>letters a line</span></p><p class="lost">You just skipped a line</p>`,
css:`.s{background:#fff}.page{position:absolute;left:5cqw;top:14cqw;width:174cqw}.on .page{width:89.5cqw}
.page p{position:relative;font-size:3.1cqw;line-height:5cqw;font-weight:500;letter-spacing:0}
.page i{position:absolute;left:-1cqw;right:-1cqw;height:4.5cqw;background:#ffe08a;border-radius:.8cqw;transform:scaleX(0);transform-origin:0 0}
.page .miss{background:none;outline:.4cqw dashed #e5452c;outline-offset:-.2cqw;transform:none}
.count{position:absolute;right:0;top:0;height:11.4cqw;padding:0 5cqw;background:#fff;display:flex;align-items:center;gap:1.6cqw;font-size:3.7cqw}.count b{font-size:7cqw;font-weight:790;letter-spacing:-.05em}.count .no{display:none}.s:not(.on) .count .no{display:block}.s:not(.on) .count .yes{display:none}
.lost{position:absolute;left:5cqw;bottom:4.4cqw;color:#c8321a;font-size:5.6cqw;font-weight:780;letter-spacing:-.045em;opacity:0}`,
play({on,$,$$,go,later}){
  const page=$('.page'),marks=$$('.page i'),read=(n,to,ms,delay)=>go(marks[n],{transform:['scaleX(0)',`scaleX(${to})`]},ms,{delay,easing:'linear'})
  marks.forEach((m,n)=>{m.style.top=n*5+.2+'cqw';m.className=''})
  go(page,{opacity:[0,1]},260)
  if(on){for(let n=0;n<6;n++)read(n,1,380,350+n*430);return}
  read(0,1,1700,350)
  go(page,[{translate:'0 0'},{translate:'0 0',offset:.16},{translate:'-84cqw 0',offset:.78},{translate:'-84cqw 0',offset:.84},{translate:'0 0'}],2350,{delay:100,easing:'linear'})
  read(2,.42,620,2500)
  later(3000,()=>{marks[1].className='miss';go($('.lost'),{opacity:[0,1]},250)})
}},

widow:{time:1700,html:svg('<rect width="100" height="56.25" fill="#ffb9c6"/><circle cx="91" cy="-1" r="13" fill="#ff5a3c"/>')+
`<h4>${'Fall asleep at sea and wake up in Merrow'.split(' ').map(w=>`<span>${w}</span>`).join(' ')}</h4><i class="gap"></i>`,
css:`h4{position:absolute;left:5cqw;top:14.4cqw;width:89cqw;font-size:11.7cqw;font-weight:800;line-height:1.02;letter-spacing:-.062em}h4 span{display:inline-block}.on h4{text-wrap:balance}
.gap{position:absolute;left:46cqw;top:39.6cqw;width:48cqw;height:10cqw;border:.45cqw dashed #12264c;border-radius:1cqw;transition:opacity .2s}.on .gap{opacity:0}`,
js(k){k.words=k.$$('h4 span')},
play({on,s,words,go}){
  // The class has already changed, so read the new places, step back to read the old ones, and slide between them.
  const at=()=>words.map(w=>[w.offsetLeft,w.offsetTop]),now=at()
  s.classList.toggle('on',!on);const old=at();s.classList.toggle('on',on)
  words.forEach((w,n)=>{const [x,y]=[old[n][0]-now[n][0],old[n][1]-now[n][1]];if(x||y)go(w,{translate:[x+'px '+y+'px','0 0']},650,{delay:n*25,easing:'cubic-bezier(.3,.9,.2,1)'})})
}},

'tabular-numbers':{time:2700,html:`<div class="lines">${[94,83.2,72.4,61.6,57.6,46.8].map(x=>`<i style="left:${x}cqw"></i>`).join('')}</div>
<p style="top:13cqw"><span>On board</span><b class="a"></b></p><p style="top:33.4cqw"><span>In the queue</span><b class="b"></b></p>`,
css:`.s{background:#131a26;color:#fff4e0}p{position:absolute;left:5cqw;right:6cqw;display:flex;justify-content:space-between;align-items:center;font-size:4.6cqw}
p b{font-size:17cqw;line-height:1.12;font-weight:700;letter-spacing:0;font-variant-numeric:proportional-nums}.on p b{font-variant-numeric:tabular-nums}.a{color:#ffca3a}
.lines i{position:absolute;top:12.6cqw;bottom:3cqw;width:.3cqw;background:#ffffff30}`,
play({$,later}){for(let n=0;n<=24;n++)later(n*170,()=>{$('.a').textContent=(1107+n).toLocaleString('en');$('.b').textContent=293-n})}},

'optical-centre':{time:1700,html:svg(`<rect width="100" height="56.25" fill="#ffa94d"/><g transform="translate(1.6 1.4)"><circle cx="34" cy="30" r="22" fill="#12264c"/>
<path d="M34 8v44M12 30h44" stroke="#ffffff38" stroke-width=".35"/><circle class="yes" cx="34" cy="30" r="10.97" fill="none" stroke="#ffca3a" stroke-width=".45" stroke-dasharray="1.2 1"/>
<path class="t" d="M25.77 20.5v19L42.23 30z" fill="#fff4e0"/>
<g class="no g"><path d="M25.77 20.5 19.6 13.4M25.77 39.5 19.6 46.6M42.23 30H56"/><text x="25.5" y="16.6">21</text><text x="25.5" y="46">21</text><text x="49" y="28.4">30</text></g>
<g class="yes g"><path d="M28.5 20.5 23 11M28.5 39.5 23 49M44.97 30H56"/><text x="29.3" y="16.6">24</text><text x="29.3" y="46">24</text><text x="50.6" y="28.4">24</text></g></g>
<rect x="63.4" y="19" width="46" height="22" rx="4" fill="#fff4e0"/><circle cx="73" cy="30" r="6.4" fill="#ff5a3c"/><path class="t u" d="M70.7 27.35v5.3l4.6-2.65z" fill="#fff"/><path d="M83 27v6M86 23.5v13M89 26v8M92 28.5v3M95 25v10M98 27.5v5" stroke="#12264c" stroke-width="1.3" stroke-linecap="round"/>`),
css:`.t{transition:transform .7s var(--spring)}.on .t{transform:translateX(2.74px)}.on .u{transform:translateX(.77px)}
.g path{stroke:#ffca3a;stroke-width:.55;fill:none}.g text{font:650 3.7px "Geist Mono",monospace;fill:#ffca3a;text-anchor:middle;letter-spacing:-.04em}`},

'safe-area':{time:1700,html:svg(`<defs><pattern id="h" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width=".5" height="1.5" fill="#fff"/></pattern><clipPath id="c"><rect x="8.2" y="8.8" width="103.6" height="46.6" rx="6.2"/></clipPath></defs>
<rect width="100" height="56.25" fill="#8edcc3"/><rect x="7" y="7.6" width="106" height="49" rx="7.4" fill="#0a0f1c"/>
<g clip-path="url(#c)"><rect x="8" y="8" width="104" height="48" fill="#ff8a5c"/><circle cx="80" cy="27" r="10" fill="#ffe7a3"/><path d="M52 34l12-8 10 6 9-7 20 9v4H52z" fill="#5b2f63"/><rect x="8" y="34" width="104" height="24" fill="#d9523f"/>
<path d="M70 38h20M74 41.5h12" stroke="#ffe29a" stroke-width="1.2" stroke-linecap="round"/>
<g class="zone"><rect x="8" y="8" width="7.6" height="48" fill="url(#h)" opacity=".5"/><rect x="8" y="51.6" width="104" height="4.4" fill="url(#h)" opacity=".5"/></g>
<g class="title"><text x="9.8" y="31.6" class="big">Avocet</text><text x="10.4" y="37.6" class="sub">Boards at 21:10, gate 4</text></g>
<g class="btn"><rect x="10.4" y="46.2" width="88" height="8.8" rx="2.4" fill="#fff4e0"/><text x="54.4" y="52.6" class="lab">Show ticket</text></g></g>
<rect x="9.7" y="19.6" width="5" height="17" rx="2.5" fill="#000"/><rect x="40" y="53.2" width="29" height=".9" rx=".45" fill="#0a0f1c"/>
<g class="yes px"><text x="17" y="14.6">59 px</text></g>`),
css:`.art text{letter-spacing:-.045em}.big{font:800 15px Geist;fill:#fff}.sub{font:620 4px Geist;fill:#fff;letter-spacing:-.02em!important}.lab{font:700 4.2px Geist;text-anchor:middle;fill:#12264c}
.title,.btn,.zone{transition:transform .7s var(--out),opacity .4s}.zone{opacity:0}.on .zone{opacity:1}.on .title{transform:translateX(6.6px)}.on .btn{transform:translate(5.6px,-4.8px)}
.btn{transform-origin:0 0}.px text{font:600 3.4px "Geist Mono",monospace;fill:#fff}`},

'layout-shift':{time:3100,html:`<div class="sheet"><h4>Where will you sleep?</h4><div class="slot">${postcard('merrow')}</div><ul><li>Balcony suite<b>$410</b></li><li>Reclining seat<b>$18</b></li><li>Lounge floor<b>Free</b></li></ul></div>
<div class="ticket"><small>You booked</small><b class="no">the suite</b><b class="yes">a seat</b><i><u class="no">$410</u><u class="yes">$18</u></i></div>${hand}`,
css:`.s{background:#b9ddfb}.sheet{position:absolute;left:5cqw;top:12.4cqw;width:57cqw;height:50cqw;background:#fff;border-radius:2.4cqw 2.4cqw 0 0;padding:2.4cqw 0;overflow:hidden}
h4{font-size:4.6cqw;letter-spacing:-.045em;font-weight:760;padding:0 3cqw 1.4cqw}.slot{height:0;margin:0 3cqw;border-radius:1.2cqw;background:#dfe7f0;overflow:hidden}.on .slot{height:11cqw}.slot svg{width:100%;height:100%;display:block;opacity:0}.slot.in{height:11cqw}.slot.in svg{opacity:1;transition:opacity .35s}
ul{list-style:none;margin-top:.6cqw}li{display:flex;justify-content:space-between;align-items:center;height:8.9cqw;padding:0 3cqw;font-size:4cqw;border-bottom:.25cqw solid #e2e4ea;transition:background .15s}li b{font-weight:760}
li.hit{background:#ffca3a}
.ticket{position:absolute;left:66cqw;top:16cqw;width:30cqw;height:28cqw;padding:3.2cqw 3.4cqw;background:#c8321a;color:#fff;border-radius:2cqw;display:grid;grid-template-rows:auto auto 1fr;font-size:4cqw;opacity:0;rotate:3deg;-webkit-mask:radial-gradient(circle 1.7cqw at 0 68%,#0000 98%,#000) 0/51% 100% no-repeat,radial-gradient(circle 1.7cqw at 100% 68%,#0000 98%,#000) 100%/51% 100% no-repeat;mask:radial-gradient(circle 1.7cqw at 0 68%,#0000 98%,#000) 0/51% 100% no-repeat,radial-gradient(circle 1.7cqw at 100% 68%,#0000 98%,#000) 100%/51% 100% no-repeat}.on .ticket{background:#0d7a52}
.ticket small{font-size:3.6cqw;font-weight:560}.ticket b{grid-area:2/1;font-size:5.9cqw;letter-spacing:-.055em;font-weight:790;white-space:nowrap}.ticket i{display:grid;align-self:end;font:790 7.4cqw/1 Geist;letter-spacing:-.05em}.ticket u{grid-area:1/1;text-decoration:none}`,
play({on,$,$$,go,later}){
  const slot=$('.slot'),y=on?42.8:31
  slot.className='slot';$$('li').forEach(l=>l.className='')
  go($('.hand'),[{...tip(74,64),offset:0},{...tip(42,y+2.4),offset:.5},{...tip(42,y+2.4),offset:.82},{...tip(42,y),offset:.9},{...tip(42,y+2.4),offset:1}],1900,{easing:'ease-out'})
  later(1250,()=>slot.className='slot in')
  later(1710,()=>$$('li')[on?1:0].className='hit')
  go($('.ticket'),{opacity:[0,1],translate:['6cqw 5cqw','0 0']},450,{delay:2000})
}},

oklch:{time:1900,html:[['Merrow','21:40',0,.619,28],['Kelda','21:55',60,.935,110],['Lowick','22:10',120,.84,143],['Skarra','22:20',200,.715,237],['Saltby','22:45',240,.465,268],['Orrin Bay','23:05',320,.652,347]].map(([n,t,h,l,k])=>
  `<div class="r" style="--a:hsl(${h} 90% 55%);--b:oklch(.76 .12 ${k});--g:oklch(${l} 0 0);--t:${l<.6?'#fff':'#12264c'}"><p>${n}<b>${t}</b></p><i><b class="no">${Math.round(l*100)}</b><b class="yes">76</b></i></div>`).join(''),
css:`.r{display:grid;grid-template-columns:76cqw 24cqw;height:9.375cqw;font-size:4.9cqw}.r p{display:flex;justify-content:space-between;align-items:center;padding:0 4cqw 0 29cqw;background:var(--a);transition:background .7s;font-weight:700}.r p b{font-weight:620;font-variant-numeric:tabular-nums}.r i{display:grid;place-items:center;background:var(--g);color:var(--t);transition:background .7s,color .4s;font:620 4.2cqw/1 "Geist Mono",monospace;letter-spacing:-.04em}.r i b{grid-area:1/1;font-weight:620}
.on .r p{background:var(--b)}.on .r i{background:oklch(.76 0 0);color:#12264c}`},

'touch-target':{time:2700,html:`<ul>${['Ines Duarte','Tomas Reyes','Priya Nair','Noor Haddad','Elias Berg','Mei Tan'].map(n=>`<li><span>${n}</span><i><svg viewBox="0 0 10 10"><path d="m1.6 1.6 6.8 6.8M8.4 1.6 1.6 8.4"/></svg></i></li>`).join('')}</ul>
<p class="px"><span class="no"><b>16</b> px</span><span class="yes"><b>44</b> px</span></p><p class="say"></p><div class="finger"></div>`,
css:`.s{background:#c9c2ff}ul{list-style:none;position:absolute;left:5cqw;top:12.4cqw;width:62cqw;height:50cqw;background:#fff;border-radius:2.4cqw 2.4cqw 0 0;overflow:hidden;font-size:4.3cqw}
li{display:flex;justify-content:space-between;align-items:center;height:7.3cqw;padding:0 7cqw 0 3.4cqw;border-bottom:.25cqw solid #e4e2f2;transition:height .6s var(--out),background .15s}.on li{height:12.4cqw}
li i{position:relative;display:grid;place-items:center;width:4.2cqw;height:4.2cqw}li i:after{content:"";position:absolute;inset:0;border:.36cqw dashed #6a57d6;border-radius:.8cqw;transition:inset .6s var(--out)}.on li i:after{inset:-3.6cqw}
li svg{width:2.9cqw;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}
li.hit{background:#ffd3cb;color:#a5260f}li.hit span{text-decoration:line-through;text-decoration-thickness:.45cqw}.on li.hit{background:#d5f2e4;color:#0a5c3e}
.px{position:absolute;left:72cqw;top:13cqw;display:grid;font-size:5cqw;white-space:nowrap}.px span{grid-area:1/1}.px b{font-size:15cqw;line-height:1;font-weight:800;letter-spacing:-.06em}
.say{position:absolute;left:72cqw;top:31cqw;width:25cqw;font-size:4.6cqw;line-height:1.12;letter-spacing:-.04em;opacity:0}
.finger{position:absolute;left:0;top:0;width:12.4cqw;height:60cqw;border-radius:6.2cqw 6.2cqw 0 0;background:#ffffffc4;border:.6cqw solid #12264c;transform-origin:50% 0;rotate:-14deg;opacity:0}.finger:before{content:"";position:absolute;left:2.2cqw;right:2.2cqw;top:2cqw;height:7cqw;border:.4cqw solid #12264c66;border-radius:3.4cqw 3.4cqw 1.6cqw 1.6cqw}`,
play({on,$,$$,go,later}){
  const rows=$$('li'),say=$('.say');rows.forEach(r=>r.className='')
  const p=(x,y)=>`${x-6.2}cqw ${y-6.2}cqw`
  go($('.finger'),[{translate:p(88,74),opacity:1},{translate:p(58.3,34),opacity:1,offset:.5},{translate:p(58.3,34),opacity:1,offset:.68},{translate:p(58.3,30.9),opacity:1,offset:.8},{translate:p(62,40),opacity:1}],2000,{delay:250,easing:'ease-out'})
  later(1880,()=>{rows[on?1:2].className='hit';say.textContent=on?'Tomas is off the list':'Meant Tomas. Hit Priya.'})
  go(say,{opacity:[0,1]},250,{delay:1900})
}},

affordance:{time:1900,live:true,html:svg(`<rect width="100" height="56.25" fill="#2a1733"/><rect class="warm" width="100" height="56.25" fill="#e2603f"/>
<circle cx="22" cy="29" r="15.4" fill="#e9b872"/><circle cx="22" cy="29" r="12.6" fill="#16305f"/><clipPath id="p"><circle cx="22" cy="29" r="12.6"/></clipPath><g clip-path="url(#p)"><circle cx="25" cy="24" r="3.4" fill="#ffeeb5"/><path d="M5 33h34v12H5z" fill="#2b66b1"/><path d="M12 36h7M22 38.5h8M15 40.5h5" stroke="#7fb2ee" stroke-width=".8" stroke-linecap="round"/></g>
<g fill="#b98443"><circle cx="22" cy="15" r=".8"/><circle cx="22" cy="43" r=".8"/><circle cx="8" cy="29" r=".8"/><circle cx="36" cy="29" r=".8"/><circle cx="12.1" cy="19.1" r=".8"/><circle cx="31.9" cy="19.1" r=".8"/><circle cx="12.1" cy="38.9" r=".8"/><circle cx="31.9" cy="38.9" r=".8"/></g>
<path class="cone" d="M61 13h16l22 44H39z" fill="#ffd977"/><path d="M69 0v6" stroke="#fff4e0" stroke-width=".7"/><path d="M63.5 6h11l3.5 8H60z" fill="#ff5a3c"/><path class="bulb" d="M65 14a4 3.4 0 0 0 8 0z" fill="#fff0b8"/>`)+
`<div class="ctl"><p>Cabin light</p><div class="track"><b></b><span class="yes"><i></i><i></i><i></i></span></div><input type="range" min="0" max="100" value="35" aria-label="Cabin light"></div>${hand}`,
css:`.s{--v:.35}.warm{opacity:calc(var(--v)*.75)}.cone{opacity:calc(var(--v)*.62)}.bulb{opacity:calc(.35 + var(--v)*.65)}
.ctl{position:absolute;left:47cqw;top:29cqw;width:44cqw}.ctl:before{content:"";position:absolute;inset:-3.4cqw -5cqw -6cqw;background:#fff4e0;border-radius:2.6cqw}.ctl p{position:relative}.ctl p{font-size:5cqw;font-weight:720;letter-spacing:-.04em}
.track{position:relative;height:2.6cqw;margin-top:5.6cqw;border-radius:2cqw;background:#d9d3c6}.track b{position:absolute;inset:0 auto 0 0;width:calc(var(--v)*100%);border-radius:2cqw;background:#e5452c}
.track span{position:absolute;left:calc(var(--v)*100%);top:50%;width:9cqw;height:9cqw;margin:-4.5cqw;border-radius:50%;background:#12264c;box-shadow:0 .7cqw 1.4cqw #0006;display:flex;justify-content:center;align-items:center;gap:.8cqw;scale:.5;transition:scale .5s var(--spring),opacity .2s}.on .track span{scale:1}.track i{width:.5cqw;height:3.4cqw;border-radius:1cqw;background:#fff4e0}
input{position:absolute;left:-4.5cqw;width:calc(100% + 9cqw);bottom:-3.2cqw;height:9cqw;opacity:0;margin:0;cursor:auto}.on input{cursor:grab}.on input:active{cursor:grabbing}.ctl:has(:focus-visible) .track{outline:.6cqw solid #12264c;outline-offset:1cqw}
.hand{opacity:0}`,
js(k){k.set=v=>{k.s.style.setProperty('--v',v);k.$('input').value=v*100};k.$('input').oninput=e=>{k.halt();k.set(e.target.value/100)}},
play({on,$,go,set,frames}){
  set(.35);if(!on)return
  // The hand finds the handle, then drags it.
  const x=v=>47+v*44,y=43
  go($('.hand'),[{...tip(88,64),opacity:0},{...tip(x(.35),y),opacity:1,offset:.38},{...tip(x(.35),y),opacity:1,offset:.46},{...tip(x(.9),y),opacity:1,offset:.86},{...tip(x(.9)+3,y+5),opacity:0}],2300,{easing:'linear'})
  frames(1058,920,t=>set(.35+.55*t))
}},

combobox:{time:2700,live:true,html:`<label for="port">Where to?</label><div class="field"><input id="port" role="combobox" aria-expanded="true" aria-controls="list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Choose a port"></div><ul id="list" role="listbox" aria-label="Ports" tabindex="-1"></ul><p class="sum"><b></b><span></span></p>`,
css:`.s{background:#ff9fb2}label{position:absolute;left:6cqw;top:12.4cqw;font-size:4.6cqw;font-weight:720;letter-spacing:-.04em}
.field{position:absolute;left:5cqw;top:18.6cqw;width:62cqw;height:10.4cqw;background:#fff;border-radius:2cqw;box-shadow:0 0 0 .5cqw #12264c}.field input{width:100%;height:100%;padding:0 3.4cqw;font-size:5.4cqw;font-weight:650;outline:0;caret-color:#e5452c}.field input::placeholder{color:#5c6786;opacity:1}
.field:after{content:"";position:absolute;right:4cqw;top:3.7cqw;width:2.2cqw;height:2.2cqw;border:.55cqw solid;border-width:0 .55cqw .55cqw 0;rotate:45deg;pointer-events:none}
ul{list-style:none;position:absolute;left:5cqw;top:30.4cqw;width:62cqw;bottom:0;background:#fff;border-radius:2cqw 2cqw 0 0;overflow:auto;scrollbar-width:thin;scrollbar-color:#9aa3bb #fff;padding:.6cqw 0}.on ul{overflow:hidden}
li{height:8.2cqw;padding:0 3.4cqw;font-size:4.7cqw;line-height:8.2cqw;cursor:pointer;white-space:nowrap}li[aria-selected=true]{background:#ffca3a}mark{background:none;color:inherit;box-shadow:inset 0 -.55cqw #e5452c}
.sum{position:absolute;left:72cqw;top:18cqw;width:25cqw;font-size:4.4cqw;line-height:1.15;letter-spacing:-.04em}.sum b{display:block;font-size:15cqw;line-height:.95;font-weight:800;letter-spacing:-.045em;font-variant-numeric:tabular-nums}`,
js(k){
  const all='Anner,Ardle,Beacon Point,Brackwater,Cold Harbour,Corrie,Dunmere,Eastness,Ellery,Farrow,Fell Sound,Gannet Rock,Garrow,Hallin,Harrow Bay,Inverlee,Kelda,Kittle,Lannock,Lowick,Maddern,Merrow,Moor End,Nessa,North Quay,Orrin Bay,Penhale,Quill Head,Raven Isle,Rossa,Saltby,Sandhaven,Skarra,Summer Isle,Thorne,Ullin,Varrick,Wester Ness'.split(',')
  const {$,s}=k,input=$('input'),list=$('ul');let now=0,hits=all,done=false
  k.draw=()=>{
    const on=s.classList.contains('on'),q=on&&!done?input.value.trim().toLowerCase():''
    hits=all.filter(n=>n.toLowerCase().includes(q)).sort((a,b)=>q?b.toLowerCase().startsWith(q)-a.toLowerCase().startsWith(q):0)
    now=Math.max(0,Math.min(now,hits.length-1))
    list.innerHTML=hits.map((n,i)=>{const a=n.toLowerCase().indexOf(q),t=q?n.slice(0,a)+'<mark>'+n.slice(a,a+q.length)+'</mark>'+n.slice(a+q.length):n;return `<li role="option" id="o${i}" aria-selected="${on&&i===now}">${t}</li>`}).join('')
    if(on&&hits.length)input.setAttribute('aria-activedescendant','o'+now);else input.removeAttribute('aria-activedescendant')
    const li=on&&list.children[now];if(li)list.scrollTop=li.offsetTop-li.offsetHeight
    $('.sum b').textContent=hits.length;$('.sum span').textContent=on&&q?'left to pick from':'ports to scroll through'
  }
  k.type=t=>{done=false;now=0;input.value=t;k.draw()}
  k.pick=i=>{input.value=hits[i]??input.value;done=true;now=all.indexOf(input.value);k.draw()}
  input.oninput=()=>{k.halt();done=false;now=0;k.draw()}
  input.onkeydown=e=>{
    if(!s.classList.contains('on'))return
    const step={ArrowDown:1,ArrowUp:-1}[e.key]
    if(step){e.preventDefault();now=(now+step+hits.length)%hits.length;k.draw()}
    if(e.key==='Enter'){e.preventDefault();k.pick(now)}
    if(e.key==='Escape')k.type('')
  }
  list.onmousedown=e=>{const li=e.target.closest('li');if(li){e.preventDefault();k.halt();k.pick([...list.children].indexOf(li))}}
},
play({on,$,type,later,frames}){
  const input=$('input'),list=$('ul');input.readOnly=!on;list.scrollTop=0;type('')
  if(on)[...'mer'].forEach((_,n)=>later(700+n*330,()=>type('mer'.slice(0,n+1))))
  else frames(500,1900,t=>list.scrollTop=(list.scrollHeight-list.clientHeight)*t*.62)
}},

'progressive-disclosure':{time:1900,live:true,html:[['From','Sandhaven'],['To','Merrow'],['When','Tonight, 21:40'],['Adults','2'],['Children','0'],['Car length','4.2 m'],['Number plate','K4 NDL'],['Pet','None'],['Cabin','None'],['Meal','None'],['Wheelchair','No'],['Voucher','None']].map(([a,b],n)=>`<p class="${n<3?'main':'more'}" style="--c:${n%3};--r:${Math.floor(n/3)};--n:${n}"><span>${a}</span><b>${b}</b></p>`).join('')+
`<button class="add" aria-expanded="false">Add a car, pet or meal<i></i></button><b class="find">Find a boat</b>`,
css:`.s{background:#8edcc3}p,.add,.find{position:absolute;display:flex;border-radius:1.6cqw;transition:left .6s var(--out),top .6s var(--out),width .6s var(--out),height .6s var(--out),opacity .35s,scale .6s var(--out)}
p{background:#fff;left:calc(5cqw + var(--c)*30.4cqw);top:calc(12.4cqw + var(--r)*10.2cqw);width:29.2cqw;height:9cqw;padding:0 2.2cqw;flex-direction:column;justify-content:center;font-size:3.7cqw;line-height:1.08;letter-spacing:-.035em}p span{font-size:3cqw;font-weight:520;color:#4a5876;letter-spacing:-.01em}p b{font-weight:700;white-space:nowrap}
.add{left:5cqw;top:44cqw;width:54cqw;height:9cqw;align-items:center;justify-content:space-between;padding:0 3cqw;font-size:4.1cqw;font-weight:700;background:#12264c1c;opacity:0;visibility:hidden}.add i{position:relative;width:3.6cqw;height:3.6cqw}.add i:before,.add i:after{content:"";position:absolute;inset:1.5cqw 0;background:currentColor;border-radius:1cqw;transition:rotate .3s}.add i:after{rotate:90deg}
.find{left:5cqw;top:53.4cqw;width:90cqw;height:9cqw;background:#c8321a;color:#fff;align-items:center;justify-content:center;font-size:4.4cqw}
.on:not(.open) p{font-size:5.2cqw}.on:not(.open) .main{left:5cqw;width:90cqw;top:calc(12.4cqw + var(--n)*10.4cqw);height:9.2cqw;flex-direction:row;align-items:center;justify-content:space-between;padding:0 3cqw}.on:not(.open) .main span{font-size:4.1cqw}
.on:not(.open) .more{left:30cqw;top:44cqw;opacity:0;scale:.6;transition-delay:calc((var(--n) - 3)*18ms)}
.on .add{opacity:1;visibility:visible}.on .find{left:61cqw;width:34cqw;top:44cqw}
.on.open p{top:calc(10.6cqw + var(--r)*8.3cqw);height:7.5cqw;font-size:3.4cqw}.open .add i:after{rotate:0deg}`,
js({$,s,halt}){$('.add').onclick=()=>{halt();$('.add').setAttribute('aria-expanded',s.classList.toggle('open'))}},
play({s,$}){s.classList.remove('open');$('.add').setAttribute('aria-expanded','false')}},

'optimistic-update':{time:3300,live:true,html:svg(`<rect width="100" height="56.25" fill="#16305f"/><g fill="#fff"><circle cx="58" cy="6" r=".5"/><circle cx="70" cy="11" r=".4"/><circle cx="93" cy="7" r=".5"/><circle cx="81" cy="4.5" r=".4"/></g>
<path class="beam" d="M89.5 24 58 15v17z" fill="#ffd95e"/><path d="M87.6 41h5l-1-17h-3z" fill="#fff4e0"/><path d="M87.2 24h5.8l-1.2-3.6h-3.4z" fill="#ff5a3c"/><path d="M76 43c5-4 14-4 24-1v6H74z" fill="#0a1732"/>${wave(43,'#23539b')}
<g class="boat"><path d="M-6 0h12l-2.6 3.6h-6.4z" fill="#fff4e0"/><path d="M-1.5-.6v-6.6l6 3.3z" fill="#ff5a3c"/><path d="M-1.6.2v-8" stroke="#fff4e0" stroke-width=".6"/></g>${wave(47.4,'#2b66b1')}`)+
`<div class="shot">${postcard('merrow')}<button class="like" aria-label="Like this photo" aria-pressed="false"><svg viewBox="0 0 24 24">${heart}</svg><i></i></button></div><p class="wait"><span>You waited</span><b>0.0 s</b></p>`,
css:`.s{color:#fff4e0}.shot{position:absolute;left:5cqw;top:12.4cqw;width:39cqw;height:39cqw;background:#fff4e0;border-radius:2.4cqw;padding:2cqw}.shot .card{width:100%;height:25.4cqw;border-radius:1.2cqw;display:block}
.like{position:absolute;left:50%;bottom:1.1cqw;width:10cqw;height:10cqw;margin-left:-5cqw;border-radius:50%;color:#12264c}.like svg{width:7.4cqw;height:7.4cqw;display:block;margin:auto;fill:none;stroke:currentColor;stroke-width:1.9;transition:scale .15s}.like[aria-pressed=true] svg{fill:#e5452c;stroke:#e5452c}
.like i{position:absolute;inset:0;border:.7cqw solid #12264c26;border-top-color:#12264c;border-radius:50%;opacity:0}.busy i{opacity:1;animation:spin .7s linear infinite}@keyframes spin{to{rotate:360deg}}.busy svg{scale:.62}
.wait{position:absolute;left:50cqw;top:13cqw;font-size:4.2cqw;line-height:1.1}.wait span{display:block;font-weight:560}.wait b{display:block;font-size:13cqw;line-height:1;font-weight:800;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.beam{opacity:0}.boat{transform:translate(52px,44.4px)}`,
js(k){
  const {$,s}=k,b=$('.like')
  k.press=()=>{
    k.halt()
    const on=s.classList.contains('on'),full=v=>{b.setAttribute('aria-pressed',v);if(v)k.go(b.firstChild,{scale:[.7,1.25,1]},420)}
    b.className='like';full(false);$('.wait b').textContent='0.0 s'
    if(on)full(true);else{b.className='like busy';k.frames(0,2200,t=>$('.wait b').textContent=(t*2.2).toFixed(1)+' s')}
    k.go($('.boat'),[{transform:'translate(52px,44.4px)'},{transform:'translate(77px,43.6px)',offset:.46},{transform:'translate(77px,43.6px) scaleX(-1)',offset:.54},{transform:'translate(52px,44.4px) scaleX(-1)'}],2200,{easing:'ease-in-out'})
    k.go($('.beam'),{opacity:[0,.75,0]},500,{delay:950})
    k.later(2200,()=>{if(!on){b.className='like';full(true)}})
  }
  b.onclick=k.press
},
play({$,later,press}){$('.like').className='like';$('.like').setAttribute('aria-pressed','false');$('.wait b').textContent='0.0 s';later(450,press)}},

'origin-aware-animation':{time:2100,live:true,html:`<p class="bar">Your trip<button aria-label="More" aria-expanded="false"><i></i><i></i><i></i></button></p>
<div class="ghosts">${'<i></i>'.repeat(3)}</div><div class="menu"><b>Change cabin</b><b>Add a car</b><b>Cancel trip</b></div><i class="dot"></i><p class="from"><span class="no">Grows from its own middle</span><span class="yes">Grows from the button</span></p>`,
css:`.s{background:#ffca3a;--o:50% 50%}.on{--o:88% -14%}
.bar{position:absolute;left:36cqw;right:5cqw;top:5cqw;height:12.4cqw;padding:0 1.6cqw 0 4cqw;border-radius:2.4cqw;background:#fff;display:flex;justify-content:space-between;align-items:center;font-size:5cqw;font-weight:740;letter-spacing:-.045em}
button{width:9.4cqw;height:9.4cqw;border-radius:50%;background:#12264c;display:flex;justify-content:center;align-items:center;gap:.9cqw}button i{width:1.35cqw;height:1.35cqw;border-radius:50%;background:#fff}
.menu,.ghosts,.dot{pointer-events:none}.menu,.ghosts{position:absolute;right:5cqw;top:20.4cqw;width:44cqw;height:32cqw}.menu{border-radius:2.4cqw;background:#12264c;color:#fff4e0;display:grid;padding:1.4cqw 0;transform-origin:var(--o);opacity:0;scale:.2}.menu b{display:flex;align-items:center;padding:0 3.6cqw;font-size:4.8cqw;font-weight:660}
.ghosts i{position:absolute;inset:0;border:.42cqw dashed #12264c;border-radius:2.4cqw;transform-origin:var(--o);opacity:0}.ghosts i:nth-child(1){scale:.25}.ghosts i:nth-child(2){scale:.5}.ghosts i:nth-child(3){scale:.75}
.dot{position:absolute;left:73cqw;top:36.4cqw;width:4.4cqw;height:4.4cqw;margin:-2.2cqw;border-radius:50%;background:#e5452c;box-shadow:0 0 0 .6cqw #fff;opacity:0}.on .dot{left:88.7cqw;top:11.2cqw}
.from{position:absolute;left:5cqw;bottom:4.4cqw;width:38cqw;font-size:6.6cqw;line-height:1.02;font-weight:790;letter-spacing:-.055em;display:grid;align-items:end}.from span{grid-area:1/1}`,
js(k){
  const {$,$$}=k,b=$('button')
  k.turn=open=>{
    b.setAttribute('aria-expanded',open)
    k.go(b,{scale:[1,.86,1]},260)
    if(open)k.go($('.dot'),[{opacity:0,scale:.6},{opacity:1,scale:1,offset:.12},{opacity:1,scale:1,offset:.7},{opacity:0,scale:1}],1300)
    const line={easing:'cubic-bezier(.25,.8,.3,1)'}
    k.go($('.menu'),{scale:open?['.12','1']:['1','.12'],opacity:open?[0,1,1]:[1,1,0]},open?900:500,line)
    $$('.ghosts i').forEach((g,n)=>k.go(g,{opacity:open?[0,.75]:[.75,0]},120,{delay:open?90+n*110:0}))
  }
  b.onclick=()=>{k.halt(true);k.turn(b.getAttribute('aria-expanded')!=='true')}
},
play({later,turn,$}){$('button').setAttribute('aria-expanded','false');later(450,()=>turn(true))}},

stagger:{time:2300,html:svg(`<rect width="100" height="56.25" fill="#8fcdf3"/><circle cx="90" cy="7" r="9" fill="#fff4e0"/><path d="M-2 13Q50 18 102 13" fill="none" stroke="#12264c" stroke-width=".5"/>
${[['A','<path d="M0 0h6.5v10H0z" fill="#fff"/><path d="M6.5 0H13L9.8 5l3.2 5H6.5z" fill="#1f56b0"/>'],['V','<path d="M0 0h13v10H0z" fill="#fff"/><path d="M0 0h2.2L6.5 3.4 10.8 0H13v1.7L8.7 5 13 8.3V10h-2.2L6.5 6.6 2.2 10H0V8.3L4.3 5 0 1.7z" fill="#e5452c"/>'],['O','<path d="M0 0v10h13z" fill="#ffca3a"/><path d="M0 0h13v10z" fill="#e5452c"/>'],['C','<path d="M0 0h13v10H0z" fill="#1f56b0"/><path d="M0 2h13v6H0z" fill="#fff"/><path d="M0 4h13v2H0z" fill="#e5452c"/>'],['E','<path d="M0 0h13v5H0z" fill="#1f56b0"/><path d="M0 5h13v5H0z" fill="#e5452c"/>'],['T','<path d="M0 0h4.33v10H0z" fill="#e5452c"/><path d="M4.33 0h4.34v10H4.33z" fill="#fff"/><path d="M8.67 0H13v10H8.67z" fill="#1f56b0"/>']]
.map(([l,f],n)=>`<g transform="translate(${5+n*15.4} ${[13.9,14.6,15,15,14.6,13.9][n]})"><g class="f"><g transform="scale(1)">${f}</g><text x="6.5" y="15.6">${l}</text></g></g>`).join('')}
<rect y="36" width="100" height="21" fill="#12264c"/><g class="bars">${Array.from({length:6},(_,n)=>`<rect style="--i:${n}" x="27" y="${39.2+n*2.5}" width="26" height="1.7" rx=".85"/>`).join('')}</g><path class="head" d="M27 37.4v17.4" stroke="#fff4e0" stroke-width=".5"/>
<g class="t no"><text x="5" y="46.6">All at</text><text x="5" y="51.4">once</text></g><g class="t yes"><text x="5" y="46.6">One by</text><text x="5" y="51.4">one</text></g>`),
css:`.f{opacity:0}.f text{font:760 4.4px Geist;text-anchor:middle;fill:#12264c}.bars rect{fill:#ffca3a;transition:transform .5s var(--out)}.on .bars rect{transform:translateX(calc(var(--i)*7px))}
.t text{font:760 4.8px Geist;fill:#fff4e0;letter-spacing:-.04em}.head{opacity:0}`,
play({on,$,$$,go}){
  const gap=on?200:0
  $$('.f').forEach((f,n)=>go(f,[{opacity:0,transform:'translateY(9px) rotate(-7deg)'},{opacity:1,offset:.4},{opacity:1,transform:'none'}],743,{delay:350+n*gap,easing:'cubic-bezier(.2,.9,.25,1.15)'}))
  go($('.head'),[{opacity:1,transform:'none'},{opacity:1,transform:'translateX(66px)'}],1886,{delay:350,easing:'linear'})
}},

'interruptible-animation':{time:3000,live:true,html:svg(`<rect width="100" height="56.25" fill="#ffc8a8"/><circle cx="35" cy="16" r="7" fill="#fff0c4"/>${wave(41,'#2b66b1')}
<path d="M0 36.4h20V57H0z" fill="#5b2f63"/><path d="M0 36.4h20v2H0z" fill="#fff4e0"/>
<path d="M50 7h52v36H56c-4 0-6-3-6-7z" fill="#12264c"/><path d="M50 12h52v2H50z" fill="#ff5a3c"/><path d="M50 18h17v18.4H50z" fill="#ffca3a"/><g><path d="M53.4 33.4c0-3 1-4.6 2.8-4.6h6c1.8 0 3 1.6 3 4.6v1.7H53.4z" fill="#ff5a3c"/><circle cx="56" cy="35" r="1.4" fill="#12264c"/><circle cx="62.6" cy="35" r="1.4" fill="#12264c"/></g>
<g class="ramp"><path d="M50 36.4H19.6v1.9H50z" fill="#ff5a3c"/><path d="M46 36.4v1.9M41 36.4v1.9M36 36.4v1.9M31 36.4v1.9M26 36.4v1.9" stroke="#fff4e0" stroke-width=".5"/></g><circle cx="50" cy="37.3" r="1.5" fill="#fff4e0"/>
<rect x="70" y="18" width="36" height="22" rx="2" fill="#fff4e0"/><text x="72.4" y="23.4" class="cap">How far down</text><path class="plot" fill="none" stroke="#c8321a" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"/><path class="jump" fill="none" stroke="#c8321a" stroke-width=".5" stroke-dasharray=".9 .9"/>`)+
`<button>Raise the ramp</button>`,
css:`.cap{font:620 3px Geist;letter-spacing:-.02em;fill:#12264c}.ramp{transform-origin:50px 37.3px}button{position:absolute;right:4cqw;bottom:3.4cqw;height:9cqw;padding:0 3.6cqw;border-radius:9cqw;background:#fff4e0;font-size:4.2cqw;font-weight:730;letter-spacing:-.035em}`,
js(k){
  // p is how far the ramp is down. The plot shows it over time.
  const {$,s}=k,ease=t=>t<.5?2*t*t:1-2*(1-t)**2;let p,v,to,run,x,d,jump
  const draw=()=>{$('.ramp').style.transform=`rotate(${(1-p)*84}deg)`;$('button').textContent=to?'Raise the ramp':'Lower the ramp'}
  const plot=()=>{d+=(d?'L':'M')+(72+x).toFixed(2)+' '+(37.8-p*12.4).toFixed(2);$('.plot').setAttribute('d',d);$('.jump').setAttribute('d',jump)}
  k.clear=()=>{p=0;v=0;to=0;run=null;x=0;d='';jump='';draw();plot()}
  k.turn=()=>{
    to=to?0:1
    if(!s.classList.contains('on')){
      const start=to?0:1,y=q=>(37.8-q*12.4).toFixed(2)
      if(Math.abs(p-start)>.02){jump+=`M${(72+x).toFixed(2)} ${y(p)}V${y(start)}`;d+=`M${(72+x).toFixed(2)} ${y(start)}`}
      p=start;run={t:0,start}
    }
    k.loop(ms=>{
      if(x>26){d='';jump='';x=0}
      if(s.classList.contains('on')){const a=(to-p)*26-v*9.2;v+=a*ms/1000;p+=v*ms/1000}
      else{run.t+=ms/1100;p=run.start+(to-run.start)*ease(Math.min(1,run.t))}
      x+=ms*.0088;draw();plot()
      return Math.abs(p-to)>.002||Math.abs(v)>.01
    })
  }
  $('button').onclick=()=>{k.halt(true);k.turn()}
},
play({clear,turn,later}){clear();later(400,turn);later(890,turn)}},

'shared-element-transition':{time:2500,live:true,html:`<div class="list"><h4>Tonight’s islands</h4>${['skarra','merrow','lowick'].map((n,i)=>`<button data-n="${n}" style="--i:${i}">${postcard(n)}<b>${n[0].toUpperCase()+n.slice(1)}</b></button>`).join('')}</div>
<div class="trip"><h4></h4><p></p><b class="go">Book a seat</b></div><div class="path">${'<i></i>'.repeat(3)}</div><div class="pic"></div><button class="back" hidden>Back</button>`,
css:`.s{background:#f8f3e6}.trip,.pic,.path{pointer-events:none}.list h4{position:absolute;left:31cqw;top:3.4cqw;font-size:5.2cqw;font-weight:770;letter-spacing:-.045em}
.list button{position:absolute;left:calc(5cqw + var(--i)*30.6cqw);top:13cqw;width:28.8cqw;text-align:left;font-size:4.6cqw;font-weight:710}.list svg{display:block;width:28.8cqw;height:31cqw;border-radius:1.8cqw;margin-bottom:1.4cqw}
.trip{position:absolute;left:58cqw;top:14cqw;width:38cqw;opacity:0}.trip h4{font-size:9.6cqw;line-height:1;font-weight:800;letter-spacing:-.06em}.trip p{margin:1.8cqw 0 3.6cqw;font-size:4.2cqw;font-weight:540;line-height:1.25}.go{display:inline-block;padding:2.4cqw 3.6cqw;border-radius:9cqw;background:#c8321a;color:#fff;font-size:4.2cqw}
.pic{position:absolute;left:0;top:0;width:52cqw;height:56.25cqw;opacity:0;overflow:hidden}.pic svg{width:100%;height:100%;display:block}
.path i{position:absolute;border:.42cqw dashed #12264c;border-radius:1.8cqw;opacity:0;z-index:2}
.back{position:absolute;right:4cqw;top:3cqw;height:7cqw;padding:0 2.8cqw;border-radius:7cqw;background:#12264c1c;font-size:3.7cqw}.tag{z-index:10}`,
js(k){
  const {$,$$,s}=k,trips={skarra:'Leaves at 22:20 and lands at sunrise',merrow:'Leaves at 21:40 and lands for breakfast',lowick:'Leaves at 22:10 and lands on the beach'}
  const card=i=>({left:5+i*30.6,top:13,width:28.8,height:31}),page={left:0,top:0,width:52,height:56.25}
  const box=(a,r)=>({left:a.left+'cqw',top:a.top+'cqw',width:a.width+'cqw',height:a.height+'cqw',borderRadius:r+'cqw'})
  const mix=(a,b,t)=>Object.fromEntries(Object.keys(a).map(q=>[q,a[q]+(b[q]-a[q])*t]))
  let here
  k.home=()=>{here=null;k.halt();$('.back').hidden=true;$('.list').inert=false}
  k.open=n=>{
    here=n;const i=+s.querySelector(`[data-n=${n}]`).style.getPropertyValue('--i'),on=s.classList.contains('on')
    $('.pic').innerHTML=postcard(n);$('.trip h4').textContent=n[0].toUpperCase()+n.slice(1);$('.trip p').textContent=trips[n]
    $('.back').hidden=false;$('.list').inert=true
    k.go($('.list'),{opacity:[1,0]},on?260:200)
    if(on){
      k.go($('.pic'),[{...box(card(i),1.8),opacity:1},{...box(page,0),opacity:1}],900,{easing:'cubic-bezier(.35,.1,.15,1)'})
      $$('.path i').forEach((g,n)=>{Object.assign(g.style,box(mix(card(i),page,[0,.35,.7][n]),1.8));k.go(g,[{opacity:0},{opacity:.8,offset:.25},{opacity:.8,offset:.8},{opacity:0}],1700,{delay:60+n*90})})
      k.go($('.trip'),{opacity:[0,1],translate:['0 2.4cqw','0 0']},450,{delay:620})
    }else{k.go($('.pic'),{opacity:[0,1]},260,{delay:420,easing:'linear'});k.go($('.trip'),{opacity:[0,1]},260,{delay:420,easing:'linear'})}
  }
  $$('.list button').forEach(b=>b.onclick=()=>{k.halt();k.open(b.dataset.n)})
  $('.back').onclick=()=>{const n=here;k.home();$(`[data-n=${n}]`).focus({preventScroll:true})}
},
play({home,open,later,$,go}){home();later(700,()=>go($('[data-n=merrow]'),{scale:[1,.95,1]},260));later(850,()=>open('merrow'))}}
}
})()

// Draws one picture into host and returns a function that switches it: set(false) is Without, set(true) is With.
function mountTerm(host,id){
  const scene=termScenes[id],root=host.attachShadow({mode:'open'}),still=matchMedia('(prefers-reduced-motion:reduce)').matches
  const mark=d=>`<svg viewBox="0 0 10 10" aria-hidden="true"><path d="${d}"/></svg>`
  root.innerHTML=`<style>
:host{display:block;position:relative;aspect-ratio:16/9;container-type:inline-size;overflow:hidden}
*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
button,input{font:inherit;color:inherit;letter-spacing:inherit;border:0;background:none;border-radius:0}button{cursor:pointer}
:focus-visible{outline:.7cqw solid #e5452c;outline-offset:.6cqw}
.s{--out:cubic-bezier(.2,.8,.2,1);--spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1);
position:absolute;inset:0;overflow:hidden;color:#12264c;font:650 4cqw/1.15 Geist,system-ui,sans-serif;letter-spacing:-.03em;-webkit-user-select:none;user-select:none}
.art{position:absolute;inset:0;width:100%;height:100%}
.no,.yes{transition:opacity .25s}.yes,.on .no{opacity:0}.on .yes{opacity:1}
.hand{position:absolute;left:0;top:0;width:15cqw;z-index:8;pointer-events:none}.hand path{fill:#fff;stroke:#12264c;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
.tag{position:absolute;left:3cqw;top:3cqw;z-index:9;display:grid;pointer-events:none}.tag b{grid-area:1/1;justify-self:start;display:flex;align-items:center;gap:1.1cqw;height:6.4cqw;padding:0 2.5cqw 0 2cqw;border-radius:9cqw;background:#c8321a;color:#fff;box-shadow:0 0 0 .4cqw #fff;font:680 3.5cqw/1 Geist,system-ui,sans-serif;letter-spacing:-.03em}.tag .yes{background:#0d7a52}.tag svg{width:2.7cqw;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:1ms!important;transition-delay:0s!important;animation-duration:1ms!important}}
${scene.css}</style><div class="s">${scene.html}<span class="tag"><b class="no">${mark('m2 2 6 6M8 2 2 8')}Without</b><b class="yes">${mark('M1.4 5.6 4 8.2l4.8-6.4')}With</b></span></div>`
  const s=root.querySelector('.s');let timers=[],runs=[],ticket=0
  const kit={s,still,$:q=>s.querySelector(q),$$:q=>[...s.querySelectorAll(q)],
    later:(ms,f)=>timers.push(setTimeout(f,still?0:ms)),
    go(el,frames,ms,more){const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both',...more});runs.push(a);if(still)a.finish();return a},
    // Calls f with the time since the last frame until it says it is done.
    loop(f){const mine=++ticket;let last;const step=now=>{if(mine!==ticket||!host.isConnected)return;const ms=last===undefined?16:Math.min(40,now-last);last=now;if(f(ms))requestAnimationFrame(step)};if(still){for(let n=0;n<400&&f(16);n++);}else requestAnimationFrame(step)},
    // Calls f with 0 to 1 over ms.
    frames(delay,ms,f){if(still)return f(1);kit.later(delay,()=>{let t=0;kit.loop(d=>{t+=d;f(Math.min(1,t/ms));return t<ms})})},
    // Stops the show so a person can take over. Movement already on its way may finish.
    halt(soft){timers.forEach(clearTimeout);timers=[];if(soft)return;ticket++;runs.forEach(a=>a.cancel());runs=[]}
  }
  scene.js?.(kit)
  return on=>{kit.halt();s.classList.toggle('on',on);scene.play?.({...kit,on})}
}
