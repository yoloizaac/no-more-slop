// Typing, and switches.
move({id:'code',group:'form',name:'Code that sends itself',use:'Sign in with six digits from a message.',see:'It is one real field drawn as six tiles, so paste and phone autofill work. Try 246 810.',
html:`<div class="code"><label for="code">Code from your message</label><div><input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6"><p aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></p><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="m5 12.5 4.6 4.6L19 7.6"/></svg></div><b role="status">Sent to the phone ending 41</b></div>`,
css:`.code{display:grid;gap:10px;font:600 16px/1.3 var(--font);color:var(--ink)}
.code>div{position:relative;width:282px;height:58px}
.code input{position:absolute;inset:0;width:100%;opacity:0;font-size:16px;cursor:text}
.code p{margin:0;height:100%;display:grid;grid-template-columns:repeat(3,1fr) 12px repeat(3,1fr);gap:5px;pointer-events:none}
.code i{display:grid;place-items:center;border-radius:12px;background:#fff;font:650 27px/1 var(--font);box-shadow:inset 0 0 0 0 var(--ink);transition:box-shadow .15s,opacity .25s,scale .25s}
.code i:nth-child(4){grid-column:5}
.code .here{box-shadow:inset 0 0 0 3px var(--ink)}
.code svg{position:absolute;left:112px;top:0;width:58px;height:58px;border-radius:50%;background:var(--ink);fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;scale:0;transition:scale .5s var(--spring)}
.code path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .3s .15s}
.code.ok i{opacity:0;scale:.7}.code.ok svg{scale:1}.code.ok path{stroke-dashoffset:0}
.code b{font-weight:500}`,
js:`const box=$('.code'),input=$('input'),tiles=$$('i'),say=$('b')
const draw=()=>{const v=input.value;tiles.forEach((t,n)=>{t.textContent=v[n]||'';t.classList.toggle('here',input.matches(':focus')&&n===Math.min(v.length,5))})}
input.onfocus=input.onblur=draw
input.oninput=()=>{
  input.value=input.value.replace(/\\D/g,'').slice(0,6)
  box.classList.remove('ok');draw()
  if(input.value.length<6){say.textContent='Sent to the phone ending 41';return}
  // Send it here. No button is needed.
  if(input.value==='246810'){box.classList.add('ok');say.textContent='You are in'}
  else{say.textContent='Not that one. The newest message has it.';$('p').animate({translate:[0,-9,7,-4,2,0].map(x=>x+'px')},{duration:380})}
}`,play:({$})=>{const i=$('input');[...'246810'].forEach((c,n)=>setTimeout(()=>{i.value='246810'.slice(0,n+1);i.oninput()},n*150));setTimeout(()=>{i.value='';i.oninput()},3200)}})

move({id:'rules',group:'form',name:'Rules that tick off',use:'Choose a new password.',see:'Rules are shown before the first letter, and each one answers by itself.',
html:`<div class="rules"><label for="new">New password</label><input id="new" autocomplete="new-password" spellcheck="false"><ul><li>12 letters or more</li><li>Not your email address</li><li>Not one of the 100 most used</li></ul></div>`,
css:`.rules{width:260px;display:grid;gap:8px;font:600 16px/1.3 var(--font);color:var(--ink)}
.rules input{height:56px;box-sizing:border-box;border:0;border-radius:14px;background:#fff;color:inherit;padding:0 16px;font:600 19px/1 var(--font);min-width:0}
.rules ul{margin:2px 0 0;padding:0;list-style:none;display:grid;gap:5px;font-weight:550}
.rules li{display:flex;gap:9px;align-items:center}
.rules li:before{content:"";width:9px;height:9px;margin:0 5px;border-radius:9px;background:currentColor;transition:.25s var(--out)}
.rules .yes:before{width:7px;height:14px;margin:-4px 6px 0;border-radius:0;background:none;border:solid;border-width:0 3.5px 3.5px 0;rotate:45deg}`,
js:`const input=$('input'),items=$$('li')
input.oninput=()=>{
  const v=input.value
  const pass=[v.length>=12,v&&!/@|mo.hart/i.test(v),v.length>3&&!/^(password|qwerty|letmein|123456)/i.test(v)]
  items.forEach((li,n)=>li.classList.toggle('yes',!!pass[n]))
}`,play:({$})=>{const w='password? no, tangerine kite',i=$('input');[...w].forEach((c,n)=>setTimeout(()=>{i.value=n<8?w.slice(0,n+1):w.slice(8,n+1);i.oninput()},n*85))}})

move({id:'peek',group:'form',name:'Last letter shows briefly',use:'Type a password on a phone.',see:'Only the newest letter is readable, for under a second. Typos show without showing the password.',
html:`<div class="peek"><label for="peek">Password</label><div><input id="peek" type="password" autocomplete="current-password"><p aria-hidden="true"></p></div></div>`,
css:`.peek{display:grid;gap:8px;width:250px;font:600 16px/1.3 var(--font);color:var(--ink)}
.peek div{position:relative}
.peek input{width:100%;box-sizing:border-box;height:60px;border:0;border-radius:14px;background:#fff;color:#0000;caret-color:var(--ink);padding:0 18px;font:600 20px/1 "Geist Mono",monospace;letter-spacing:.2em}
.peek p{position:absolute;left:18px;top:0;margin:0;line-height:60px;font:600 20px/60px "Geist Mono",monospace;letter-spacing:.2em;pointer-events:none;white-space:pre}`,
js:`const input=$('input'),out=$('p')
let old=0,timer
input.oninput=()=>{
  const v=input.value,hide=()=>out.textContent='•'.repeat(v.length)
  clearTimeout(timer)
  if(v.length>old){out.textContent='•'.repeat(v.length-1)+v.at(-1);timer=setTimeout(hide,800)}else hide()
  old=v.length
}`,play:({$})=>{const i=$('input');i.value='';i.oninput();[...'kite2026'].forEach((c,n)=>setTimeout(()=>{i.value+=c;i.oninput()},n*260+200))}})

move({id:'likely',group:'form',name:'Keys that grow where you aim',use:'A number pad or a big set of small targets.',see:'The keys look the same, but the next likely one catches near misses. Turn on the outline to see it.',
html:`<div class="keys"><output>1</output><div></div><label><input type="checkbox" checked>Show the real targets</label></div>`,
css:`.keys{width:232px;display:grid;gap:8px;font:600 16px/1.2 var(--font);color:var(--ink)}
.keys output{font-size:30px;letter-spacing:-.03em;font-variant-numeric:tabular-nums;height:34px}
.keys div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.keys button{position:relative;height:42px;border:0;border-radius:11px;background:#fff;color:inherit;font:650 20px/1 var(--font);cursor:pointer}
.keys button:active{background:var(--ink);color:#fff}
.keys button:after{content:"";position:absolute;inset:-4px;border-radius:14px;transition:inset .25s var(--out)}
.keys .next{z-index:1}.keys .next:after{inset:-14px}
.keys .see button:after{border:2px dashed #14284f55}.keys .see .next:after{border:3px solid var(--ink)}
.keys label{display:flex;gap:9px;align-items:center;min-height:32px;font-weight:550}.keys input{width:20px;height:20px;accent-color:var(--ink)}`,
js:`// Most amounts here are 120, 150 or 180, so those keys get the extra room.
const follow={1:'258',12:'0',15:'0',18:'0'},pad=$('.keys>div'),out=$('output')
'123456789'.split('').concat('0').forEach(k=>{
  const b=document.createElement('button');b.textContent=k
  if(k==='0')b.style.gridColumn='2'
  b.onclick=()=>{out.textContent=out.textContent.length>3?k:out.textContent+k;aim()}
  pad.append(b)
})
const aim=()=>$$('button').forEach(b=>b.classList.toggle('next',(follow[out.textContent]||'').includes(b.textContent)))
$('input').onchange=e=>pad.classList.toggle('see',e.target.checked)
pad.classList.add('see');aim()`,play:({$,$$})=>{$('output').textContent='';[...'150'].forEach((k,n)=>setTimeout(()=>$$('button').find(b=>b.textContent===k).click(),n*500));setTimeout(()=>{$('output').textContent='';$$('button')[0].click()},2600)}})

// Every switch is a real button with role="switch". The scene is one drawing with two states.
const sw=`.sw{position:relative;display:block;width:208px;height:104px;padding:0;border:7px solid #fff;border-radius:99px;overflow:hidden;cursor:pointer;background:none;-webkit-tap-highlight-color:#0000}
.sw svg{position:absolute;inset:0;width:100%;height:100%}
.sw:focus-visible{outline:4px solid #ffd21f;outline-offset:4px}
`
const flick="const s=$('.sw')\ns.onclick=()=>s.setAttribute('aria-checked',s.getAttribute('aria-checked')!=='true')"
const world=(id,name,use,see,label,art,css)=>move({id,group:'switch',name,use,see,html:`<button class="sw" role="switch" aria-checked="false" aria-label="${label}"><svg viewBox="0 0 194 90" aria-hidden="true">${art}</svg></button>`,css:sw+css,js:flick,play:press('.sw')})

world('street','Street at night','Dark mode.','The windows come on one house at a time, after the sky has changed.','Night mode',
`<rect class="sky" width="194" height="90"/><g class="stars" fill="#fff"><circle cx="30" cy="20" r="1.6"/><circle cx="58" cy="34" r="1.2"/><circle cx="82" cy="16" r="1.5"/><circle cx="108" cy="30" r="1.2"/></g><circle class="sun" cx="42" cy="34" r="17"/><circle class="bite" cx="42" cy="34" r="17"/><g class="far"><path d="M0 90V62h22v-9l12-9 12 9v14h22V54h24v36z"/><path d="M92 90V50l17-13 17 13v12h20V46h26v14h22v30z"/></g><g class="win"><path d="M27 58h7v9h-7z"/><path d="M52 72h7v8h-7z"/><path d="M76 62h7v9h-7z"/><path d="M104 56h8v10h-8z"/><path d="M130 70h7v8h-7z"/><path d="M154 54h8v10h-8z"/></g>`,
`.sky{fill:#7cc6ff;transition:fill .4s}.far{fill:#1f5fae;transition:fill .4s}.stars{opacity:0;transition:opacity .4s .2s}
.sun{fill:#ffd21f;transition:.55s cubic-bezier(.4,.1,.2,1)}.bite{fill:#7cc6ff;transform:translate(46px,-40px);transition:.55s cubic-bezier(.4,.1,.2,1)}
.win path{fill:#0b2a55;transition:fill .15s}
[aria-checked=true] .sky{fill:#101a4a}[aria-checked=true] .far{fill:#060b26}[aria-checked=true] .stars{opacity:1}
[aria-checked=true] .sun{fill:#fff6d8;transform:translateX(106px)}[aria-checked=true] .bite{fill:#101a4a;transform:translate(97px,-7px)}
[aria-checked=true] .win path{fill:#ffc93c}[aria-checked=true] .win path:nth-child(4){transition-delay:.35s}[aria-checked=true] .win path:nth-child(2){transition-delay:.5s}[aria-checked=true] .win path:nth-child(6){transition-delay:.6s}[aria-checked=true] .win path:nth-child(1){transition-delay:.75s}[aria-checked=true] .win path:nth-child(3){transition-delay:.95s}[aria-checked=true] .win path:nth-child(5){transition-delay:1.2s}`)

world('fish','Fish that changes bowls','Move something from one place to another.','The fish turns to face the way it is going, and the water rocks when it lands.','Move to the other bowl',
`<path fill="#ffe3b8" d="M0 0h194v90H0z"/><g class="bowl"><path fill="#fff" d="M12 34h62q8 52-31 52T12 34"/><path class="water one" fill="#48b8ff" d="M12 46q15-6 31 0t32 0q-2 38-32 38T12 46"/></g><g class="bowl"><path fill="#fff" d="M120 34h62q8 52-31 52t-31-52"/><path class="water two" fill="#48b8ff" d="M120 46q15-6 31 0t32 0q-2 38-32 38t-31-38"/></g><g class="fish"><g class="face"><path fill="#ff5436" d="M-15 0q12-13 25 0-13 13-25 0"/><path fill="#ff5436" d="m-13 0-10-8v16z"/><circle cx="4" cy="-2" r="1.8" fill="#14284f"/></g></g>`,
`.fish{offset-path:path("M43 64 C58 -26 136 -26 151 64");offset-rotate:auto;offset-distance:0%;transition:offset-distance .7s cubic-bezier(.45,.05,.55,.95)}
.face{transform:rotate(68deg);transition:transform .25s}
[aria-checked=true] .fish{offset-distance:100%}
[aria-checked=true] .face{transform:rotate(-68deg)}
.sw:not([aria-checked=true]) .face{transform:rotate(68deg) scaleX(1)}
.water{transform-box:fill-box;transform-origin:50% 0}
[aria-checked=true] .two{animation:slosh .7s .6s ease-out}[aria-checked=false] .one{animation:slosh .7s .6s ease-out}
@keyframes slosh{20%{transform:translateY(4px) rotate(6deg)}50%{transform:rotate(-4deg)}75%{transform:rotate(2deg)}}`)

world('match','Match and flame','Turn on heating or a power feature.','The spark comes while the match is still moving. The flame needs a moment more.','Light it',
`<path class="room" d="M0 0h194v90H0z"/><path fill="#5b2c1a" d="M22 66h150v12H22z"/><path class="glow" d="M154 38m-44 0a44 44 0 1 0 88 0 44 44 0 1 0-88 0"/><g class="stick"><path d="m-14 78 34-42" stroke="#f1cf9a" stroke-width="7" stroke-linecap="round"/><g class="flame"><path fill="#ff8a1f" d="M22 40C6 34 12 18 24 2c2 10 14 16 12 28-1 7-7 11-14 10Z"/><path fill="#ffe45c" d="M23 38c-8-3-5-12 1-20 2 6 7 9 6 14-1 4-4 6-7 6Z"/></g><circle cx="21" cy="35" r="6.5" fill="#c8361c"/></g><g class="spark" stroke="#ffe45c" stroke-width="3" stroke-linecap="round"><path d="m96 58-10-12M104 56l2-15M112 58l12-9"/></g>`,
`.room{fill:#2d4a73;transition:fill .5s}.glow{fill:#ff8a1f;opacity:0;transition:opacity .4s}
.stick{transform:translate(28px,8px);transition:transform .45s cubic-bezier(.5,0,.3,1)}
.flame{transform:scale(0);transform-origin:22px 36px;transition:transform .15s}
.spark{opacity:0}
[aria-checked=true] .room{fill:#5a1a12}[aria-checked=true] .glow{opacity:.45;transition-delay:.4s}
[aria-checked=true] .stick{transform:translate(132px,2px)}
[aria-checked=true] .flame{transform:none;transition:transform .5s .35s cubic-bezier(.2,1.6,.4,1)}
[aria-checked=true] .spark{animation:spark .3s .18s}
@keyframes spark{0%,100%{opacity:0}40%{opacity:1}}`)

world('umbrella','Umbrella in the rain','Pause messages or turn on Do Not Disturb.','The rain stops at the edge of the umbrella, not when the switch is pressed.','Keep me dry',
`<path class="air" d="M0 0h194v90H0z"/><g class="rain" stroke="#dcefff" stroke-width="3" stroke-linecap="round">${Array.from({length:17},(_,n)=>`<path d="M${8+n*11.5} ${n%3*-34}v14m0 26v14m0 26v14m0 26v14"/>`).join('')}</g><g class="brolly"><path class="dry" d="M-46 44h92v60h-92z"/><path d="M0 12v56q0 9 9 9t9-8" fill="none" stroke="#14284f" stroke-width="5" stroke-linecap="round"/><g class="top"><path fill="#ff5436" d="M-48 46C-44-4 44-4 48 46q-12-9-24 0-12-9-24 0-12-9-24 0-12-9-24 0Z"/><path fill="#d93a1f" d="M-24 46C-22 16-8 8 0 8c8 0 22 8 24 38q-12-9-24 0-12-9-24 0Z"/></g></g>`,
`.air,.dry{fill:#4b6b96;transition:fill .5s}.rain path{animation:fall .5s linear infinite}.rain path:nth-child(2n){animation-delay:-.22s}
@keyframes fall{to{transform:translateY(40px)}}
.brolly{transform:translateX(44px);transition:transform .5s var(--out)}
.dry{opacity:0}.top{transform:scaleX(.16) translateY(8px);transition:transform .2s}
[aria-checked=true] .brolly{transform:translateX(134px)}
[aria-checked=true] .top{transform:none;transition:transform .6s .3s var(--spring)}
[aria-checked=true] .dry{opacity:1;transition:opacity .1s .45s}[aria-checked=true] .air,[aria-checked=true] .dry{fill:#3f86c9}`)

world('train','Train to the next stop','Start or stop a journey or a sync.','The signal changes first. Then the train eases out, and slows before the platform.','Leave the station',
`<path fill="#bfe8d3" d="M0 0h194v90H0z"/><path fill="#19b37d" d="M0 52q48-30 96-6t98-10v54H0z"/><path fill="#14284f" d="M0 74h194v5H0z"/><path stroke="#14284f" stroke-width="4" stroke-dasharray="4 9" d="M0 82h194"/><g><path stroke="#14284f" stroke-width="4" d="M97 74V30"/><rect x="88" y="10" width="18" height="30" rx="9" fill="#14284f"/><circle class="stop" cx="97" cy="19" r="5"/><circle class="go" cx="97" cy="31" r="5"/></g><g class="train"><path fill="#ffd21f" d="M4 40q0-8 8-8h52c12 0 20 14 22 34H4z"/><path fill="#14284f" d="M12 40h13v12H12zm18 0h13v12H30zm18 0h12q7 3 10 12H48z"/><path fill="#ff5436" d="M4 57h81l1 9H4z"/><circle cx="20" cy="69" r="6" fill="#14284f"/><circle cx="66" cy="69" r="6" fill="#14284f"/></g>`,
`.train{transform:translateX(4px);transition:transform 1.1s .18s cubic-bezier(.6,0,.2,1)}
.stop{fill:#ff5436}.go{fill:#31476f}.stop,.go{transition:fill .1s}
[aria-checked=true] .train{transform:translateX(102px)}[aria-checked=true] .stop{fill:#31476f}[aria-checked=true] .go{fill:#4dffa6}`)

world('egg','Egg that hatches','Publish a draft.','The egg rolls, stops, waits a beat and only then cracks. The wait is the joke.','Hatch it',
`<path fill="#ff9fc6" d="M0 0h194v90H0z"/><path fill="#d94f86" d="M0 74h194v16H0z"/><g class="move"><g class="chick"><circle cy="54" r="19" fill="#ffd21f"/><circle cx="-6" cy="49" r="2.6" fill="#14284f"/><circle cx="8" cy="49" r="2.6" fill="#14284f"/><path fill="#ff7a1f" d="m-3 54 8 0-4 7z"/><path d="M0 35q-3-8-8-7m8 7q2-9 8-8" fill="none" stroke="#ffd21f" stroke-width="3" stroke-linecap="round"/></g><g class="roll"><path class="low" fill="#fff" d="m-24 50 8-6 8 6 8-6 8 6 8-6 8 6c0 17-10 26-24 26S-24 67-24 50Z"/><path class="lid" fill="#fff" d="m-24 51 8-6 8 6 8-6 8 6 8-6 8 6C24 28 11 12 0 12S-24 28-24 51Z"/></g></g>`,
`.move{transform:translateX(38px);transition:transform .6s cubic-bezier(.4,0,.2,1)}
.roll{transform-origin:0 46px;transition:rotate .6s cubic-bezier(.4,0,.2,1)}
.chick{transform:translateY(8px) scale(.6);transform-origin:0 70px;opacity:0;transition:.12s}
.lid{transform-origin:22px 48px;transition:transform .2s}
[aria-checked=true] .move{transform:translateX(152px)}[aria-checked=true] .roll{rotate:360deg}
[aria-checked=true] .chick{opacity:1;transform:none;transition:transform .6s 1.05s var(--spring),opacity .01s .95s}
[aria-checked=true] .lid{transform:translate(20px,8px) rotate(78deg);transition:transform .45s 1s cubic-bezier(.2,1.4,.4,1)}`)

world('cat','Cat on a cushion','Wake a device or set yourself as away.','One eye opens before the other. The tail starts last.','Wake up',
`<path class="mat" d="M0 0h194v90H0z"/><path fill="#0b6b49" d="M10 66q87-18 174 0v12q-87 18-174 0z"/><g class="cat"><path class="tail" d="M-22 62q-34 6-30-16" fill="none" stroke="#14284f" stroke-width="9" stroke-linecap="round"/><ellipse cy="62" rx="32" ry="16" fill="#14284f"/><g class="head"><path fill="#14284f" d="M-22 30-20 8-7 18H7L20 8l2 22c2 16-10 24-22 24s-24-8-22-24Z"/><g class="eyes" fill="#c9f03c"><ellipse cx="-9" cy="32" rx="5" ry="6"/><ellipse cx="9" cy="32" rx="5" ry="6"/></g><g class="lids" fill="none" stroke="#c9f03c" stroke-width="2.5" stroke-linecap="round"><path d="M-14 32q5 4 10 0"/><path d="M4 32q5 4 10 0"/></g><path fill="#ff9fc6" d="m-3 40 6 0-3 4z"/></g></g>`,
`.mat{fill:#8d6bff;transition:fill .4s}.cat{transform:translateX(56px);transition:transform .5s var(--out)}
.head{transform:translate(8px,12px) rotate(12deg);transition:transform .4s var(--spring)}
.eyes ellipse{transform:scaleY(0);transform-box:fill-box;transform-origin:center;transition:transform .15s}.lids path{transition:opacity .1s}
[aria-checked=true] .mat{fill:#ffb52e}[aria-checked=true] .cat{transform:translateX(136px)}
[aria-checked=true] .head{transform:none;transition-delay:.25s}
[aria-checked=true] .eyes :first-child{transform:none;transition-delay:.4s}[aria-checked=true] .eyes :last-child{transform:none;transition-delay:.75s}
[aria-checked=true] .lids path{opacity:0;transition-delay:.4s}[aria-checked=true] .lids path+path{transition-delay:.75s}
.tail{transform-origin:-22px 62px}[aria-checked=true] .tail{animation:wag 1.1s 1s ease-in-out infinite alternate}
@keyframes wag{to{transform:rotate(24deg)}}`)

world('zip','Zip that opens','Show the details of a price or a plan.','The two sides part behind the slider, never ahead of it.','Show what is inside',
`<path fill="#ff5436" d="M0 0h194v90H0z"/><g fill="#ffd21f"><circle cx="34" cy="45" r="7"/><circle cx="60" cy="45" r="7"/><circle cx="86" cy="45" r="7"/><circle cx="112" cy="45" r="7"/></g><path class="up" d="M-160 0H194V45H30Q-40 45-160-60Z"/><path class="down" d="M-160 90H194V45H30Q-40 45-160 150Z"/><path class="teeth" d="M30 45h170"/><g class="pull"><path fill="#c9ced6" d="M-12 32h24l5 13-5 13h-24l-5-13z"/><rect x="10" y="39" width="32" height="12" rx="6" fill="#eef1f5"/><circle cx="34" cy="45" r="2.5" fill="#14284f"/></g>`,
`.up,.down{fill:#2f57ff;transition:transform .7s cubic-bezier(.5,0,.2,1)}.teeth{stroke:#eef1f5;stroke-width:9;stroke-dasharray:4 4;transition:transform .7s cubic-bezier(.5,0,.2,1)}
.pull{transform:translateX(26px);transition:transform .7s cubic-bezier(.5,0,.2,1)}
[aria-checked=true] :is(.up,.down,.teeth){transform:translateX(114px)}[aria-checked=true] .pull{transform:translateX(140px)}`)
