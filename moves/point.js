// Moves that follow a pointer. Each one says what a finger does, because a finger cannot hover.
groups.push(['point','Pointer','#8fd3ff','A mouse can hover and a finger cannot. Each card says what happens on a touch screen, or that the move is for desktop only.'])
const scene=`.scene{position:relative;display:block;box-sizing:border-box;width:100%;height:292px;overflow:hidden;font:600 17px/1.25 var(--font);letter-spacing:-.02em;color:var(--ink);touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.scene:focus-visible{outline:3px solid;outline-offset:-6px}
`
const where=`const box=$('.scene')
const at=e=>{const b=box.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
`
const calm=`const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
`
// Play has no hand, so this walks a pretend mouse along a path. It stops as soon as a real pointer arrives.
const trail=(el,points,{ms=2400,press=false}={})=>{
  el.endTrail?.()
  let frame,start,wait,held=false
  const fire=(type,[px,py])=>{
    const b=el.getBoundingClientRect(),x=b.left+b.width*px,y=b.top+b.height*py
    const hit=type==='pointerleave'?el:[...el.querySelectorAll('button')].find(n=>{const r=n.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom})||el
    hit.dispatchEvent(new PointerEvent(type,{bubbles:type!=='pointerleave',clientX:x,clientY:y,pointerType:'mouse',isPrimary:true,button:type==='pointermove'?-1:0,buttons:held?1:0}))
  }
  const real=e=>{if(e.isTrusted)el.endTrail()}
  el.endTrail=()=>{
    cancelAnimationFrame(frame);clearTimeout(wait)
    el.removeEventListener('pointermove',real,true);el.removeEventListener('pointerdown',real,true)
    if(held){held=false;fire('pointercancel',points.at(-1))}
    delete el.setPointerCapture;delete el.endTrail
  }
  el.addEventListener('pointermove',real,true);el.addEventListener('pointerdown',real,true)
  el.setPointerCapture=()=>{} // a pretend pointer cannot be captured
  fire('pointermove',points[0])
  if(press){held=true;fire('pointerdown',points[0])}
  const step=now=>{
    start??=now
    const t=Math.min(1,(now-start)/ms)*(points.length-1),n=Math.min(points.length-2,Math.floor(t)),k=t-n,s=k*k*(3-2*k)
    const p=points[n].map((v,i)=>v+(points[n+1][i]-v)*s)
    fire('pointermove',p)
    if(t<points.length-1){frame=requestAnimationFrame(step);return}
    wait=setTimeout(()=>{if(held){held=false;fire('pointerup',p)}wait=setTimeout(()=>{fire('pointerleave',p);el.endTrail?.()},500)},250)
  }
  frame=requestAnimationFrame(step)
}
const walk=(points,how)=>({$})=>trail($('.scene'),points,how)

move({id:'magnifier',group:'point',name:'Magnifier',use:'Read the small print on a map, a plan or a product photo.',see:'The lens draws the map again at a larger size, so the letters stay sharp.',touch:'Drag the lens. It sits above the finger, so the hand never covers what you are reading.',
html:`<div class="scene park"><svg class="map" viewBox="0 0 360 292" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of a park with a boathouse, a bandstand, a rose bed, a tea hut and toilets"><path fill="#bfe3a8" d="M0 0h360v292H0z"/><path fill="#8fcb78" d="M0 0h118q14 54-34 82T0 104zM258 292q-8-62 40-84t62-8v92z"/><path fill="#6cc0ee" d="M142 74c42-30 118-22 132 16s-26 66-70 62-104-48-62-78"/><path fill="#bfe3a8" d="M204 98q16-10 28 0t-6 18-22-18"/><g fill="none" stroke="#fff6d8" stroke-width="9" stroke-linecap="round"><path d="M-8 196q92-52 168-14t208 4"/><path d="M112-8q-4 92 14 176t-20 132"/><path d="M296-8q-14 120-28 192"/></g><g fill="#ff5436"><path d="M150 58h30v15h-30zM52 214h24v16H52z"/><circle cx="222" cy="222" r="13"/></g><g fill="#d94f86"><circle cx="62" cy="138" r="7"/><circle cx="75" cy="145" r="7"/><circle cx="62" cy="152" r="7"/></g><path fill="#14284f" d="M299 124h18v14h-18z"/><g fill="#3e8f4a"><circle cx="26" cy="32" r="13"/><circle cx="54" cy="24" r="10"/><circle cx="82" cy="46" r="12"/><circle cx="318" cy="244" r="14"/><circle cx="290" cy="262" r="10"/><circle cx="174" cy="258" r="9"/><circle cx="334" cy="44" r="11"/></g><g fill="#14284f" font-size="5.6" font-weight="650" text-anchor="middle"><text x="165" y="82">Boathouse</text><text x="165" y="88">Boats until 5 pm</text><text x="64" y="238">Tea hut</text><text x="64" y="244">Closed on Mondays</text><text x="222" y="243">Bandstand</text><text x="222" y="249">Brass band, Sunday at 3</text><text x="67" y="167">Rose bed</text><text x="308" y="146">Toilets</text><text x="308" y="152">Step-free</text><text x="218" y="107">Duck island</text><text x="218" y="137">Water is 2 m deep</text></g></svg><button class="lens" aria-label="Magnifier. Move it with the arrow keys."></button></div>`,
css:scene+`.map{position:absolute;inset:0;width:100%;height:100%;font-family:var(--font);letter-spacing:0}
.lens{position:absolute;left:0;top:0;width:132px;height:132px;margin:-66px;padding:0;border:0;border-radius:50%;overflow:hidden;background:#bfe3a8;touch-action:none}
.lens:after{content:"";position:absolute;inset:0;border:5px solid var(--ink);border-radius:50%}
.lens .map{inset:auto;left:0;top:0;transform-origin:0 0}
@media(hover:hover){.park,.lens{cursor:none}}`,
js:where+`const lens=$('.lens'),copy=$('.map').cloneNode(true),zoom=2.7
let x,y
copy.setAttribute('aria-hidden','true');lens.append(copy)
const place=(nx,ny)=>{
  const w=box.clientWidth,h=box.clientHeight
  x=Math.max(0,Math.min(w,nx));y=Math.max(0,Math.min(h,ny))
  lens.style.translate=x+'px '+y+'px'
  copy.style.width=w+'px';copy.style.height=h+'px'
  copy.style.transform='translate('+(66-x*zoom)+'px,'+(66-y*zoom)+'px) scale('+zoom+')'
}
// A finger holds the lens from below. A mouse sits in the middle of it.
box.onpointerdown=box.onpointermove=e=>{const [px,py]=at(e);place(px,py-(e.pointerType==='touch'?62:0))}
lens.onkeydown=e=>{
  const go={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key]
  if(go){e.preventDefault();place(x+go[0],y+go[1])}
}
place(box.clientWidth*.62,box.clientHeight*.83)`,play:walk([[.62,.83],[.46,.28],[.18,.81],[.62,.83]],{ms:3600})})

const eyes=(x,y,gap=13,r=4.6)=>`<g fill="#fff3b0"><circle cx="${x-gap/2}" cy="${y}" r="${r}"/><circle cx="${x+gap/2}" cy="${y}" r="${r}"/></g><g fill="#0b1430"><circle cx="${x-gap/2}" cy="${y}" r="${r*.45}"/><circle cx="${x+gap/2}" cy="${y}" r="${r*.45}"/></g>`
move({id:'spotlight',group:'point',name:'Spotlight',use:'Let people look around a picture and find things.',see:'The eyes stay visible in the dark. They give people a reason to move the light.',touch:'Tap to move the light, or drag it sideways. It stays where you leave it.',
html:`<div class="scene night"><svg viewBox="0 0 360 292" preserveAspectRatio="xMidYMid slice" role="img" aria-label="An owl, a fox and a hedgehog in a garden at night"><path fill="#4f7fb8" d="M0 0h360v292H0z"/><path fill="#2f7d4f" d="M0 208q90-26 180-8t180-6v98H0z"/><path fill="#6b4028" d="M282 0h30l6 214h-42zM206 92q50-14 84-2v10q-44-8-84 0z"/><path fill="#3e9a5c" d="M210 0h150v44q-26 22-50 4-30 22-52-2-32 12-48-46"/><g><path fill="#a9683c" d="M222 60q-3-18 4-24 8 8 18 8t18-8q7 6 4 24 6 38-22 38t-22-38"/><path fill="#e7c08d" d="M232 70q12-10 24 0 2 24-12 24t-12-24"/><path fill="#ff8a1f" d="m240 62 8 0-4 8z"/></g><g><path fill="#ff7a2f" d="M62 226q-34 10-38-18 24 2 40-6 6-18 26-18l-6-22 20 12 20-12-2 26q12 18-4 34l4 26H72z"/><path fill="#fff" d="M91 204q13 6 26 0-2 12-13 16-11-4-13-16M24 208q10 2 18 0 4 12 8 17-22 5-26-17"/><circle cx="104" cy="217" r="3.4" fill="#14284f"/></g><g><path fill="#5b4436" d="m176 262-8-6 9-2-5-9 10 2-1-10 9 5 3-10 7 8 7-8 3 10 9-5-1 10 10-2-3 10z"/><path fill="#e7c08d" d="M208 262q2-18 18-14 8 4 14 12l-4 4h-28z"/><circle cx="240" cy="260" r="3" fill="#14284f"/></g><g fill="#ffd21f"><circle cx="30" cy="266" r="6"/><circle cx="318" cy="254" r="6"/><circle cx="146" cy="232" r="5"/></g></svg><div class="dark"></div><svg viewBox="0 0 360 292" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${eyes(244,55,17)}${eyes(104,196,15,4)}${eyes(225,253,9,3)}</svg></div>`,
css:scene+`.night svg,.dark{position:absolute;inset:0;width:100%;height:100%}
.dark{--x:30%;--y:66%;background:#0b1430;-webkit-mask:radial-gradient(circle at var(--x) var(--y),#0000 62px,#000 86px);mask:radial-gradient(circle at var(--x) var(--y),#0000 62px,#000 86px)}`,
js:where+`box.onpointerdown=box.onpointermove=e=>{
  const [x,y]=at(e)
  $('.dark').style.setProperty('--x',x+'px')
  $('.dark').style.setProperty('--y',y+'px')
}`,play:walk([[.3,.66],[.62,.88],[.68,.24],[.3,.66]],{ms:3800})})

move({id:'invert',group:'point',name:'Invert circle',use:'Give one headline or link a strong hover.',see:'The circle is small over empty space and opens over the words, so it also says what can be pressed.',touch:'Tap the words and the circle opens under the finger. It stays there after you let go.',
html:`<div class="scene late"><p><span>Open</span><br><span>late</span></p><i></i></div>`,
css:scene+`.late{display:grid;place-items:center;background:#ffd21f;isolation:isolate}
.late p{margin:0;font-size:104px;line-height:.84;font-weight:800;letter-spacing:-.075em;text-align:center;padding-bottom:.08em}
.late i{position:absolute;left:0;top:0;width:150px;height:150px;margin:-75px;border-radius:50%;background:#fff;mix-blend-mode:difference;pointer-events:none;scale:.14;transition:scale .35s var(--out)}
.late i.big{scale:1}
@media(hover:hover){.late{cursor:none}}`,
js:where+`const circle=$('i'),words=$$('span')
const go=(x,y)=>{
  circle.style.translate=x+'px '+y+'px'
  const b=box.getBoundingClientRect()
  // Ask each word, so the circle opens on the letters and not on the whole paragraph.
  circle.classList.toggle('big',words.some(w=>{const r=w.getBoundingClientRect();return x>r.left-b.left&&x<r.right-b.left&&y>r.top-b.top&&y<r.bottom-b.top}))
}
box.onpointerdown=box.onpointermove=e=>go(...at(e))
go(box.clientWidth*.62,box.clientHeight*.62)`,play:walk([[.08,.2],[.4,.36],[.62,.62],[.93,.85],[.62,.62]],{ms:3400})})

move({id:'crosshair',group:'point',name:'Crosshair',use:'Read exact values from a chart.',see:'The lines jump from hour to hour, and the reading stays in one place so it is easy to follow.',touch:'Drag sideways anywhere on the chart. The reading is at the top, clear of the finger.',
html:`<div class="scene tide" role="slider" tabindex="0" aria-label="Hour of the day" aria-valuemin="0" aria-valuemax="24"><p><b></b><span></span></p><div><svg viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true"><path class="sea"/></svg><i class="v"></i><i class="h"></i><i class="dot"></i></div><small aria-hidden="true"><span>Midnight</span><span>Noon</span><span>Midnight</span></small></div>`,
css:scene+`.tide{display:grid;grid-template-rows:auto 1fr auto;gap:12px;padding:20px 22px 16px;background:#fff;cursor:crosshair}
.tide p{margin:0;display:flex;align-items:baseline;justify-content:space-between;font-variant-numeric:tabular-nums}
.tide b{font-size:40px;line-height:1;letter-spacing:-.05em;font-weight:750}
.tide div{position:relative;border-bottom:2px solid var(--ink)}
.tide svg{position:absolute;inset:0;width:100%;height:100%}.sea{fill:#8fd3ff}
.tide i{position:absolute;background:var(--ink)}
.v{top:0;bottom:0;width:2px;margin-left:-1px}.h{left:0;right:0;height:2px;margin-top:-1px;opacity:.35}
.dot{width:16px;height:16px;margin:-8px;border-radius:50%;box-shadow:0 0 0 3px #fff}
.tide small{display:flex;justify-content:space-between;font-size:16px;font-weight:500}`,
js:where+`// Sample tide: one height in metres for each hour. Put your own numbers here.
const tide=Array.from({length:25},(_,h)=>1.7+1.2*Math.cos((h-4)/12.4*2*Math.PI))
const top=h=>100-tide[h]/3.2*100,chart=$('.tide div')
let hour
$('.sea').setAttribute('d','M0 100'+tide.map((_,h)=>'L'+h*10+' '+top(h)).join('')+'V100Z')
const show=h=>{
  hour=Math.max(0,Math.min(24,h))
  const time=String(hour%24).padStart(2,'0')+':00',high=tide[hour].toFixed(1)+' m'
  $('.v').style.left=$('.dot').style.left=hour/24*100+'%'
  $('.h').style.top=$('.dot').style.top=top(hour)+'%'
  $('b').textContent=high;$('p span').textContent='Tide at '+time
  box.setAttribute('aria-valuenow',hour);box.setAttribute('aria-valuetext',time+', '+high)
}
box.onpointerdown=box.onpointermove=e=>{const b=chart.getBoundingClientRect();show(Math.round((e.clientX-b.left)/b.width*24))}
box.onkeydown=e=>{
  const to={ArrowLeft:hour-1,ArrowDown:hour-1,ArrowRight:hour+1,ArrowUp:hour+1,Home:0,End:24}[e.key]
  if(to!==undefined){e.preventDefault();show(to)}
}
show(16)`,play:walk([[.1,.6],[.9,.5],[.65,.5]],{ms:3000})})

move({id:'magnetic',group:'point',name:'Magnetic',use:'Draw the eye to the one main button on a page.',see:'Only the drawing moves. The area you can press stays put, so the button never runs from a click.',touch:'Desktop only. A finger gets a normal button.',
html:`<div class="scene field"><button><span><b>Book a table</b></span></button></div>`,
css:scene+`.field{display:grid;place-items:center}
.field button{border:0;padding:0;background:none;font:650 21px/1 var(--font);letter-spacing:-.03em;color:#fff;cursor:pointer;border-radius:99px}
.field span{display:block;padding:27px 38px;border-radius:99px;background:var(--ink)}
.field b{display:block;min-width:124px;font-weight:650}
.field span,.field b{transition:translate .7s var(--spring)}
.near span,.near b{transition:translate .12s ease-out}
.field button:active span{background:#2f57ff}`,
js:where+calm+`const button=$('button'),say=$('b')
let timer
const pull=(x,y)=>{
  $('span').style.translate=x*.32+'px '+y*.32+'px'
  say.style.translate=x*.14+'px '+y*.14+'px'
}
const rest=()=>{box.classList.remove('near');pull(0,0)}
box.onpointermove=e=>{
  if(calm||e.pointerType==='touch')return
  const b=button.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2
  if(Math.abs(x)>b.width/2+50||Math.abs(y)>b.height/2+50)return rest()
  box.classList.add('near');pull(x,y)
}
box.onpointerleave=rest
button.onclick=()=>{say.textContent='Booked';clearTimeout(timer);timer=setTimeout(()=>say.textContent='Book a table',1600)}`,play:walk([[.05,.1],[.36,.4],[.66,.62],[.74,.42],[.98,.05]],{ms:2800})})

move({id:'snap',group:'point',name:'Snap to button',use:'Make a small toolbar easier to aim at.',see:'The pointer turns into the shape of the button. When the mouse leaves, it goes back to the tool in use.',touch:'Tap a tool and the shape slides over to it. The keyboard does the same.',
html:`<div class="scene tools"><i></i><div role="group" aria-label="Photo tools"><button aria-pressed="true">Crop</button><button aria-pressed="false">Straighten</button><button aria-pressed="false">Black and white</button><button aria-pressed="false">Light</button></div></div>`,
css:scene+`.tools{display:grid;place-items:center;background:var(--ink)}
.tools div{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:18px 12px;max-width:270px}
.tools button{height:52px;padding:0 19px;border:0;background:none;font:650 19px/1 var(--font);letter-spacing:-.03em;color:#fff;cursor:pointer;transition:color .15s;outline-color:#fff!important}
.tools .on{color:var(--ink)}
.tools i{position:absolute;left:0;top:0;width:20px;height:20px;border-radius:26px;background:#ffd21f;transform:translate(-50%,-50%);transition:translate .28s var(--out),width .28s var(--out),height .28s var(--out)}
.tools i.free{transition:width .2s var(--out),height .2s var(--out)}
@media(hover:hover){.tools,.tools button{cursor:none}}`,
js:where+`const shape=$('i'),tools=$$('button')
const wear=button=>{
  const a=box.getBoundingClientRect(),b=button.getBoundingClientRect()
  shape.classList.remove('free')
  shape.style.translate=b.left-a.left+b.width/2+'px '+(b.top-a.top+b.height/2)+'px'
  shape.style.width=b.width+'px';shape.style.height=b.height+'px'
  tools.forEach(t=>t.classList.toggle('on',t===button))
}
const home=()=>wear(tools.find(t=>t.getAttribute('aria-pressed')==='true'))
box.onpointermove=e=>{
  if(e.pointerType==='touch')return
  const button=e.target.closest('button')
  if(button)return wear(button)
  const [x,y]=at(e)
  tools.forEach(t=>t.classList.remove('on'))
  shape.classList.add('free')
  shape.style.translate=x+'px '+y+'px';shape.style.width=shape.style.height='20px'
}
box.onpointerleave=home
tools.forEach(t=>{
  t.onfocus=()=>{if(t.matches(':focus-visible'))wear(t)}
  t.onblur=home
  t.onclick=()=>{tools.forEach(o=>o.setAttribute('aria-pressed',o===t));wear(t)}
})
new ResizeObserver(home).observe(box);document.fonts?.ready.then(home)`,play:walk([[.06,.12],[.28,.26],[.5,.5],[.5,.5],[.93,.9]],{ms:3800})})

move({id:'label',group:'point',name:'View label',use:'Say what a click will do on a picture.',see:'The word names the action, so a film says Play and an open picture says Close.',touch:'There is no pointer to follow, so the label sits in the corner of every picture.',
html:`<div class="scene wall"><button class="card" data-say="View" aria-label="View the lemons"><svg viewBox="0 0 150 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#2f57ff" d="M0 0h150v230H0z"/><path fill="#fff" d="M0 158h150v72H0z"/><path fill="#dfe7ff" d="M0 158h150v8H0z"/><path fill="#19b37d" d="M84 62q22-26 44-10-14 24-44 10"/><path fill="#ffd21f" d="M44 92q14-32 44-24 34 8 30 42l8 14-16 2q-24 24-50 8-24-18-16-42"/><path fill="#ffe97a" d="M58 96q10-18 28-16-18 6-28 16"/><circle cx="52" cy="160" r="26" fill="#ffd21f"/><circle cx="52" cy="160" r="20" fill="#fff6c9"/><path stroke="#ffd21f" stroke-width="3" d="M52 140v40M35 150l34 20M69 150l-34 20"/></svg></button><button class="card" data-say="Play" aria-label="Play the film about the lighthouse"><svg viewBox="0 0 150 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#ff5436" d="M0 0h150v230H0z"/><path fill="#ffd21f" d="M78 74 0 34v64z"/><circle cx="118" cy="52" r="15" fill="#ffe3dd"/><path fill="#fff" d="M66 88h24l8 92H58z"/><path fill="#14284f" d="M65 100h26l2 20H63zM61 144h34l2 20H59zM64 66h28v22H64zM60 88h36v5H60zM78 52l16 14H62z"/><path fill="#ffd21f" d="M72 72h12v12H72z"/><path fill="#14284f" d="M0 186q40-16 76-10t74 14v40H0z"/></svg></button><b aria-hidden="true"></b></div>`,
css:scene+`.wall{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:22px}
.card{position:relative;padding:0;border:0;overflow:hidden;background:none;cursor:pointer;min-width:0;min-height:0}
.card svg{position:absolute;inset:0;width:100%;height:100%}
.card.open{position:absolute;inset:0;z-index:1}
.card:after{content:attr(data-say);position:absolute;right:10px;bottom:10px;padding:10px 15px;border-radius:99px;background:var(--ink);color:#fff;font:650 16px/1 var(--font);opacity:0}
.touch .card:after,.card:focus-visible:after{opacity:1}
.wall b{position:absolute;left:0;top:0;z-index:2;pointer-events:none}
.wall b:after{content:attr(data-say);position:absolute;translate:-50% -50%;padding:17px 22px;border-radius:99px;background:var(--ink);color:#fff;font:650 18px/1 var(--font);scale:.3;opacity:0;transition:scale .3s var(--out),opacity .15s}
.wall .in:after{scale:1;opacity:1}
@media(hover:hover){.wall:not(.touch) .card{cursor:none}}
@media(hover:none){.card:after{opacity:1}.wall b{display:none}}`,
js:where+calm+`const tag=$('b')
const read=card=>{
  tag.classList.toggle('in',!!card)
  if(card)tag.dataset.say=card.dataset.say
}
box.onpointermove=box.onpointerdown=e=>{
  const touch=e.pointerType==='touch',[x,y]=at(e)
  box.classList.toggle('touch',touch)
  tag.style.translate=x+'px '+y+'px'
  read(!touch&&e.target.closest('.card'))
}
box.onpointerleave=()=>read()
$$('.card').forEach(card=>{
  const say=card.dataset.say,name=card.getAttribute('aria-label')
  card.onclick=()=>{
    const open=card.classList.toggle('open')
    card.dataset.say=open?'Close':say
    card.setAttribute('aria-label',open?name.replace(say,'Close'):name)
    if(tag.classList.contains('in'))read(card)
    if(!calm)card.animate([{opacity:.5,scale:.95},{opacity:1,scale:1}],{duration:220,easing:'ease-out'})
  }
})`,play:walk([[.02,.1],[.3,.42],[.36,.6],[.7,.5],[.74,.36]],{ms:3000})})

move({id:'holdfill',group:'point',name:'Hold to fill',use:'Turn a full-screen picture or story without showing a button.',see:'The ring fills around the pointer and the new scene opens from that same spot.',touch:'Press and hold anywhere. The ring is wider than a fingertip, so you can see it fill.',
html:`<button class="scene sky" aria-pressed="false"><span class="face"><b>Good night</b>Hold for morning</span><span class="face day" aria-hidden="true"><b>Good morning</b>Hold for night</span><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52" pathLength="100"/></svg></button>`,
css:scene+`.sky{padding:0;border:0;background:var(--ink);cursor:pointer;text-align:center}
.face{position:absolute;inset:0;display:grid;place-content:center;gap:10px;background:var(--ink);color:#fff}
.face b{font-size:42px;line-height:1;letter-spacing:-.06em;font-weight:750}
.day{background:#ffd21f;color:var(--ink);clip-path:circle(0 at var(--x,50%) var(--y,50%));transition:clip-path .6s cubic-bezier(.5,0,.2,1)}
[aria-pressed=true] .day{clip-path:circle(150% at var(--x,50%) var(--y,50%))}
.sky svg{position:absolute;left:0;top:0;width:120px;height:120px;margin:-60px;rotate:-90deg;pointer-events:none;opacity:0;scale:.7;transition:opacity .2s,scale .25s var(--out)}
.sky.down svg{opacity:1;scale:1}
.sky circle{fill:none;stroke:#8fd3ff;stroke-width:12;opacity:.35}
.sky circle+circle{stroke:#ff5436;opacity:1;stroke-dasharray:100;stroke-dashoffset:100}`,
js:where+`const ring=$('circle+circle'),svg=$('svg')
let fill
const down=(x,y)=>{
  svg.style.translate=x+'px '+y+'px'
  box.classList.add('down')
  fill?.cancel()
  fill=ring.animate({strokeDashoffset:[100,0]},{duration:800,fill:'forwards'})
  fill.onfinish=()=>{
    const on=box.getAttribute('aria-pressed')!=='true'
    box.style.setProperty('--x',x+'px');box.style.setProperty('--y',y+'px')
    box.setAttribute('aria-pressed',on)
    $$('.face').forEach((f,n)=>f.setAttribute('aria-hidden',on!==!!n))
    box.classList.remove('down')
  }
}
const up=()=>{
  if(!box.classList.contains('down'))return
  const left=getComputedStyle(ring).strokeDashoffset
  box.classList.remove('down');fill.cancel()
  fill=ring.animate({strokeDashoffset:[left,100]},{duration:200})
}
box.onpointerdown=e=>{if(!e.button)down(...at(e))}
box.onpointerup=box.onpointerleave=box.onpointercancel=box.onblur=up
box.oncontextmenu=e=>e.preventDefault()
box.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)down(box.clientWidth/2,box.clientHeight/2)}}
box.onkeyup=up`,play:walk([[.3,.74],[.3,.74]],{ms:1000,press:true})})

move({id:'marquee',group:'point',name:'Drag select',use:'Choose several days, photos or files at once.',see:'Days light up while the box grows, and touching a corner is enough. Nobody has to wrap a day completely.',touch:'Tap days one by one, or start sideways to draw the box. An upward swipe still scrolls the page.',
html:`<div class="scene dates"><p role="status">No days chosen</p><div role="group" aria-label="Days in March">${Array.from({length:20},(_,n)=>`<button aria-pressed="false" aria-label="${n+1} March">${n+1}</button>`).join('')}</div><i hidden></i></div>`,
css:scene+`.dates{display:grid;align-content:center;justify-content:center;gap:10px;cursor:crosshair}
.dates p{margin:0;font-size:20px}
.dates div{display:grid;grid-template-columns:repeat(5,48px);gap:5px}
.dates button{height:46px;padding:0;border:0;border-radius:8px;background:#fff;color:inherit;font:650 18px/1 var(--font);font-variant-numeric:tabular-nums;cursor:inherit;transition:background .1s}
.dates [aria-pressed=true]{background:var(--ink);color:#fff}
.dates i{position:absolute;left:0;top:0;border:2px solid #ff5436;background:#ff543633;pointer-events:none}
.dates [hidden]{display:none}`,
js:where+`const area=$('i'),days=$$('button')
let from,moved
const pick=(day,on)=>day.setAttribute('aria-pressed',on)
const count=()=>{
  const n=days.filter(d=>d.getAttribute('aria-pressed')==='true').length
  $('p').textContent=n?n+(n===1?' day chosen':' days chosen'):'No days chosen'
}
box.onpointerdown=e=>{moved=false;from=e.button?null:[e.clientX,e.clientY]}
box.onpointermove=e=>{
  if(!from||!e.buttons)return
  const l=Math.min(from[0],e.clientX),r=Math.max(from[0],e.clientX),t=Math.min(from[1],e.clientY),b=Math.max(from[1],e.clientY)
  // A few pixels of wobble is still a click.
  if(!moved&&Math.hypot(r-l,b-t)<6)return
  if(!moved){moved=true;area.hidden=false;box.setPointerCapture(e.pointerId)}
  const s=box.getBoundingClientRect()
  Object.assign(area.style,{translate:l-s.left+'px '+(t-s.top)+'px',width:r-l+'px',height:b-t+'px'})
  days.forEach(d=>{const q=d.getBoundingClientRect();pick(d,q.left<r&&q.right>l&&q.top<b&&q.bottom>t)})
  count()
}
box.onpointerup=box.onpointercancel=()=>{from=null;area.hidden=true}
box.onclick=e=>{
  const day=e.target.closest('button')
  // The click that ends a drag is not a choice. A key press has no detail and always counts.
  if(!day||moved&&e.detail)return
  pick(day,day.getAttribute('aria-pressed')!=='true');count()
}`,play:walk([[.2,.34],[.62,.72],[.76,.72]],{ms:1900,press:true})})

move({id:'band',group:'point',name:'Rubber band',use:'Pull down to check for something new.',see:'Each extra pull gives a little less, so the hand feels the end before it gets there.',touch:'Works the same. Pull the ball with a finger.',
html:`<div class="scene string"><p role="status">Pull for new messages</p><svg aria-hidden="true"><g transform="translate(0 112)"><path/></g></svg><u></u><u></u><button aria-label="Check for new messages"></button></div>`,
css:scene+`.string p{position:absolute;left:0;right:0;top:34px;margin:0;text-align:center;font-size:21px;letter-spacing:-.03em}
.string svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.string path{fill:none;stroke:var(--ink);stroke-width:7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.string u{position:absolute;top:112px;left:14%;width:20px;height:20px;margin:-10px;border-radius:50%;background:var(--ink)}
.string u+u{left:86%}
.string button{position:absolute;left:50%;top:112px;width:58px;height:58px;margin:-29px;padding:0;border:0;border-radius:50%;background:#fff;cursor:grab;touch-action:none;transition:background .15s}
.string button:active{cursor:grabbing}
.string .ready{background:#ff5436}`,
js:where+calm+`const ball=$('button'),line=$('path'),say=$('p')
let start=null,y=0,swing=[]
const draw=to=>{
  const w=box.clientWidth
  y=to
  line.setAttribute('d','M'+w*.14+' 0L'+w/2+' '+y+'L'+w*.86+' 0')
  ball.style.translate='0 '+y+'px'
  ball.classList.toggle('ready',y>60)
}
const stop=()=>{swing.forEach(a=>a.cancel());swing=[]}
const release=()=>{
  if(start===null)return
  start=null
  const from=y
  say.textContent=from>60?'Checked just now':'Pull for new messages'
  ball.classList.remove('ready')
  if(calm||!from)return draw(0)
  // The band and the ball share one swing, so they never come apart.
  const beats=[1,-.55,.32,-.18,.08,0],ease='cubic-bezier(.35,0,.4,1)'
  swing=[
    line.animate(beats.map(k=>({transform:'scaleY('+(k||.001)+')',easing:ease})),760),
    ball.animate(beats.map(k=>({translate:'0 '+from*k+'px',easing:ease})),760)
  ]
  swing[0].onfinish=()=>{swing=[];draw(0)}
}
ball.onpointerdown=e=>{if(e.button)return;stop();draw(0);start=e.clientY;box.setPointerCapture(e.pointerId)}
box.onpointermove=e=>{
  if(start===null)return
  const pull=Math.max(0,e.clientY-start)
  draw(150*pull/(pull+150))
  say.textContent=y>60?'Let go to check':'Keep pulling'
}
box.onpointerup=box.onpointercancel=release
ball.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();stop();draw(75);start=0;release()}}
new ResizeObserver(()=>{if(start===null&&!swing.length)draw(0)}).observe(box)`,play:walk([[.5,.4],[.5,.98]],{ms:1100,press:true})})

move({id:'compass',group:'point',name:'Compass field',use:'Fill an empty page, such as a missing page, and still show the way out.',see:'The needles follow you, then swing back to the button. Each one takes the short way round.',touch:'Touch the field and the needles turn to your finger. Let go and they point home again.',
html:`<div class="scene lost"><div aria-hidden="true">${'<i></i>'.repeat(48)}</div><button>Take me home</button></div>`,
css:scene+`.lost{display:grid;place-items:center}
.lost div{position:absolute;inset:8px;display:grid;grid-template-columns:repeat(8,1fr);place-items:center}
.lost i{width:9px;height:36px;background:linear-gradient(#ff5436 50%,#fff 50%);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transition:rotate .45s var(--out)}
.lost button{position:relative;height:56px;padding:0 22px;border:0;border-radius:99px;background:var(--ink);color:#fff;font:650 18px/1 var(--font);letter-spacing:-.03em;cursor:pointer}`,
js:where+calm+`const home=$('button'),needles=$$('i').map(el=>({el,turn:0}))
const point=(x,y)=>needles.forEach(n=>{
  const want=Math.atan2(y-n.y,x-n.x)*180/Math.PI+90
  n.turn+=((want-n.turn)%360+540)%360-180
  n.el.style.rotate=n.turn+'deg'
})
const rest=()=>point(box.clientWidth/2,box.clientHeight/2)
const measure=()=>{
  const w=box.clientWidth/2,h=box.clientHeight/2
  needles.forEach(n=>{
    n.x=n.el.offsetLeft+n.el.offsetWidth/2+8;n.y=n.el.offsetTop+n.el.offsetHeight/2+8
    // Needles under the button would only peek out, so leave them out.
    n.el.style.visibility=Math.abs(n.x-w)<home.offsetWidth/2+14&&Math.abs(n.y-h)<home.offsetHeight/2+14?'hidden':''
  })
  rest()
}
box.onpointerdown=box.onpointermove=e=>{if(!calm)point(...at(e))}
box.onpointerleave=box.onpointercancel=rest
// Put your own link here. In this example the needles spin once.
home.onclick=()=>{if(!calm)needles.forEach(n=>{n.turn+=360;n.el.style.rotate=n.turn+'deg'})}
new ResizeObserver(measure).observe(box)`,play:walk([[.05,.1],[.9,.12],[.92,.9],[.1,.9]],{ms:3200})})

const dotWord=['01110 01110 01110 10001','10001 10001 10001 11001','10000 10001 10001 10101','01110 10001 10001 10011','00001 10001 10001 10001','10001 10001 10001 10001','01110 01110 01110 10001']
  .flatMap((row,y)=>[...row].map((c,x)=>c==='1'?`<i style="left:${x*12}px;top:${y*12}px"></i>`:'')).join('')
move({id:'repel',group:'point',name:'Repel dots',use:'Give a waiting page or a short word something to play with.',see:'Dots jump away fast and come back slowly. The word is always readable again when you stop.',touch:'Press or drag sideways and the dots make room for your finger. They return when you lift it.',
html:`<div class="scene soon"><div role="img" aria-label="Soon">${dotWord}</div></div>`,
css:scene+`.soon{display:grid;place-items:center;background:#ff5436}
.soon div{position:relative;width:274px;height:82px}
.soon i{position:absolute;width:10px;height:10px;border-radius:50%;background:#fff;transition:translate .8s var(--spring)}
.soon .away{transition:translate .14s ease-out}`,
js:where+calm+`const word=$('.scene div'),dots=$$('i').map(el=>({el,x:el.offsetLeft+5,y:el.offsetTop+5})),reach=72
const back=()=>dots.forEach(d=>{d.el.className='';d.el.style.translate=''})
box.onpointerdown=box.onpointermove=e=>{
  if(calm)return
  const b=word.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top
  dots.forEach(d=>{
    // Always measure from where the dot belongs, not from where it was pushed.
    const dx=d.x-x,dy=d.y-y,far=Math.hypot(dx,dy)||1,push=Math.max(0,reach-far)
    d.el.className=push?'away':''
    d.el.style.translate=push?dx/far*push+'px '+dy/far*push+'px':''
  })
}
box.onpointerleave=box.onpointercancel=back`,play:walk([[-.1,.3],[.3,.5],[.7,.46],[1.1,.7]],{ms:2600})})
