// Every move is one small, complete example. The page runs the same html, css and js that it copies.
// js runs once with root, $ and $$ in reach. play only drives the example on this page and is never copied.
const groups=[
  ['tap','Answer a tap','#ff5436','People press again when nothing happens. Answer in under a tenth of a second.'],
  ['wait','Show a wait','#2f57ff','Keep the shape of what is coming, so the page does not jump when it lands.'],
  ['swap','Change one thing for another','#ffd21f','Keep one part still. The eye follows whatever moves, so move only what changed.'],
  ['headline','Bring in words and pictures','#ff9fc6','Spend this once per screen. A second big entrance makes both feel small.'],
  ['app','Get around an app','#19b37d','The thumb is at the bottom. Put the way out within its reach.'],
  ['side','Get around from the side','#8d6bff','Choose a side menu by how often people need it, not by how it opens.'],
  ['form','Type something in','#ff8a1f','The best help arrives while people type, before they go wrong.'],
  ['switch','Switches with a life of their own','#14284f','Both ends should be readable without colour. Keep the switch quick and let the scene take longer.']
]
const moves=[]
const move=m=>moves.push(m)
const press=s=>({$})=>$(s).click()

move({id:'burst',group:'tap',name:'Burst that lands',use:'Mark something finished, once.',see:'The pieces fall back onto the button instead of off the screen.',
html:`<button class="done">Finish lesson</button>`,
css:`.done{position:relative;font:600 18px/1 var(--font);padding:18px 26px;border:0;border-radius:14px;background:var(--ink);color:#fff;cursor:pointer}
.done:active{scale:.96}
.done i{position:absolute;left:50%;top:50%;width:9px;height:9px;pointer-events:none}`,
js:`const button=$('.done'),colours=['#ffffff','#ffd21f','#19b37d','#ff9fc6']
button.onclick=()=>{
  const w=button.offsetWidth,h=button.offsetHeight
  for(let n=0;n<26;n++){
    const bit=document.createElement('i'),x=(Math.random()-.5)*w*.92,up=-60-Math.random()*70,turn=Math.random()*720-360
    bit.style.cssText='background:'+colours[n%4]+';border-radius:'+(n%3?1:9)+'px'
    button.append(bit)
    bit.animate([
      {transform:'translate(-50%,-50%) scale(.3)',easing:'cubic-bezier(.1,.8,.3,1)'},
      {transform:'translate('+x*.8+'px,'+up+'px) rotate('+turn+'deg)',offset:.4,easing:'cubic-bezier(.6,0,.9,.6)'},
      {transform:'translate('+x+'px,'+(-h/2-8)+'px) rotate('+turn*1.4+'deg)',opacity:1,offset:.8},
      {transform:'translate('+x+'px,'+(-h/2-8)+'px) rotate('+turn*1.4+'deg)',opacity:0}
    ],{duration:1300+Math.random()*300}).onfinish=()=>bit.remove()
  }
}`,play:press('.done')})

move({id:'tick',group:'tap',name:'Tick that draws itself',use:'Check off a task.',see:'The box fills, the tick is drawn, then the line crosses the words. Three small steps in order.',
html:`<label class="task"><input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 7.6"/></svg><span>Book the van</span></label>`,
css:`.task{display:flex;align-items:center;gap:14px;font:600 23px/1.2 var(--font);letter-spacing:-.03em;color:var(--ink);cursor:pointer;min-height:44px}
.task input{position:absolute;opacity:0}
.task svg{width:34px;border:3px solid var(--ink);border-radius:10px;transition:background .15s,scale .4s var(--spring)}
.task path{fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset .25s .08s ease-out}
.task span{background:linear-gradient(currentColor,currentColor) 0 58%/0 2px no-repeat;transition:background-size .3s .2s ease-out}
.task input:checked+svg{background:var(--ink);scale:1.1}
.task input:checked+svg path{stroke-dashoffset:0}
.task input:checked~span{background-size:100% 2px}
.task input:focus-visible+svg{outline:3px solid var(--ink);outline-offset:3px}`,play:press('input')})

move({id:'shake',group:'tap',name:'Shake that settles',use:'Say a password or code was wrong.',see:'Each swing is smaller than the one before. The message stays after the shake stops.',
html:`<form class="gate"><label for="gate">Door code</label><input id="gate" value="2580" inputmode="numeric" autocomplete="off"><p role="alert"></p><button>Open</button></form>`,
css:`.gate{display:grid;gap:8px;width:220px;font:600 16px/1.3 var(--font);color:var(--ink)}
.gate input{font:650 22px/1 var(--font);color:inherit;padding:13px 14px;border:3px solid var(--ink);border-radius:12px;background:#fff;min-width:0}
.gate p{margin:0;min-height:21px}
.gate button{font:600 17px/1 var(--font);padding:15px;border:0;border-radius:12px;background:var(--ink);color:#fff;cursor:pointer}
.gate.wrong input{background:#ffe3dd}`,
js:`const form=$('.gate')
form.onsubmit=e=>{
  e.preventDefault()
  form.classList.add('wrong')
  $('p').textContent='That code changed on Monday.'
  $('input').animate({translate:[0,-11,9,-6,4,-2,0].map(x=>x+'px')},{duration:420,easing:'ease-out'})
}
$('input').oninput=()=>{form.classList.remove('wrong');$('p').textContent=''}`,
play:({$})=>{$('input').oninput();$('.gate').requestSubmit()}})

move({id:'like',group:'tap',name:'Heart with a ring',use:'Save or like something.',see:'The heart shrinks before it grows. That dip is what makes it feel pressed.',
html:`<button class="like" aria-pressed="false" aria-label="Like"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.7 2.8 12 2.8 8.7 2.8 5.9 5 4 7.4 4 9.3 4 11 5 12 6.7 13 5 14.7 4 16.6 4 19 4 21.2 5.9 21.2 8.7c0 3.3-2.2 7-9.2 11.8Z"/></svg><b>128</b></button>`,
css:`.like{display:flex;align-items:center;gap:12px;border:0;background:#fff;border-radius:99px;padding:14px 24px 14px 18px;font:650 22px/1 var(--font);color:var(--ink);cursor:pointer;position:relative}
.like svg{width:34px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linejoin:round;overflow:visible}
.like[aria-pressed=true] svg{fill:#d90f2b;stroke:#d90f2b}
.like:after{content:"";position:absolute;left:35px;top:50%;width:52px;height:52px;margin:-26px;box-sizing:border-box;border-radius:50%;border:4px solid #d90f2b;opacity:0;pointer-events:none}
.like b{font-variant-numeric:tabular-nums}`,
js:`const like=$('.like')
like.onclick=()=>{
  const on=like.getAttribute('aria-pressed')!=='true'
  like.setAttribute('aria-pressed',on)
  $('b').textContent=on?129:128
  $('svg').animate({scale:on?[1,.72,1.22,.96,1]:[1,.86,1]},{duration:on?460:200,easing:'ease-out'})
  if(on)like.animate([{scale:.4,opacity:1},{scale:1.2,opacity:0}],{duration:460,easing:'ease-out',pseudoElement:'::after'})
}`,play:press('.like')})

move({id:'stamp',group:'tap',name:'Stamp with weight',use:'Confirm a payment or an approval.',see:'The paper jumps when the stamp lands, not after.',
html:`<div class="bill"><p>Studio hire, 3 hours</p><b>$48.00</b><button>Pay now</button><strong hidden>Paid</strong></div>`,
css:`.bill{position:relative;width:230px;box-sizing:border-box;background:#fff;color:var(--ink);padding:22px;border-radius:4px;font:500 16px/1.4 var(--font);display:grid;gap:4px}
.bill p{margin:0}.bill b{font-size:40px;line-height:1.1;letter-spacing:-.05em}
.bill button{font:600 16px/1 var(--font);margin-top:14px;padding:16px;border:0;border-radius:10px;background:var(--ink);color:#fff;cursor:pointer}
.bill strong{position:absolute;right:-14px;top:34px;font:800 40px/1 var(--font);letter-spacing:-.03em;color:#c8102e;border:5px solid;border-radius:8px;padding:5px 12px 8px;rotate:-13deg;background:#fffc}
.bill [hidden]{display:none}`,
js:`$('button').onclick=()=>{
  const stamp=$('strong')
  stamp.hidden=false
  stamp.animate([{scale:2.6,opacity:0},{scale:1,opacity:1}],{duration:170,easing:'cubic-bezier(.7,0,1,.6)'})
  $('.bill').animate({transform:['none','translateY(8px) rotate(1.4deg)','translateY(-3px) rotate(-.6deg)','none']},{duration:300,delay:160,easing:'ease-out'})
}`,play:({$})=>{$('strong').hidden=true;$('button').click()}})

move({id:'copied',group:'tap',name:'Icon swap',use:'Say a link was copied, without a message box.',see:'The old icon shrinks and blurs while the new one arrives. The button never changes width.',
html:`<button class="copy"><span class="icons" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 5.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 5.5 16"/></svg><svg viewBox="0 0 24 24"><path d="m5 12.5 4.6 4.6L19 7.6"/></svg></span><span class="say" aria-live="polite">Copy link</span></button>`,
css:`.copy{display:flex;gap:12px;align-items:center;font:600 18px/1 var(--font);padding:16px 22px;border:0;border-radius:14px;background:#fff;color:var(--ink);cursor:pointer;width:164px}
.copy:active{scale:.97}
.icons{display:grid;width:26px;flex:none}
.icons svg{grid-area:1/1;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transition:scale .25s var(--out),opacity .2s,filter .25s}
.icons svg+svg,.on .icons svg:first-child{scale:.4;opacity:0;filter:blur(5px)}
.on .icons svg+svg{scale:1;opacity:1;filter:none}`,
js:`const copy=$('.copy')
let back
copy.onclick=()=>{
  navigator.clipboard?.writeText(location.href).catch(()=>{})
  copy.classList.add('on');$('.say').textContent='Copied'
  clearTimeout(back)
  back=setTimeout(()=>{copy.classList.remove('on');$('.say').textContent='Copy link'},1600)
}`,play:({$})=>{$('.copy').classList.add('on');$('.say').textContent='Copied';setTimeout(()=>{$('.copy').classList.remove('on');$('.say').textContent='Copy link'},1600)}})

move({id:'hold',group:'tap',name:'Hold to delete',use:'Guard something that cannot be undone.',see:'Let go early and it drains twice as fast as it filled.',
html:`<button class="hold"><b>Hold to delete</b><b class="over" aria-hidden="true">Hold to delete</b></button>`,
css:`.hold{position:relative;overflow:hidden;font:600 19px/1 var(--font);padding:0;border:0;border-radius:14px;background:#fff;color:var(--ink);cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}
.hold b{display:block;font-weight:600;padding:21px 30px}
.hold .over{position:absolute;inset:0;background:var(--ink);color:#fff;clip-path:inset(0 100% 0 0);transition:clip-path .45s ease-out}
.hold.down .over{clip-path:inset(0);transition:clip-path .9s linear}
.hold.gone .over{clip-path:inset(0);transition:none}`,
js:`const hold=$('.hold')
let timer
const say=words=>$$('b').forEach(b=>b.textContent=words)
const down=()=>{
  if(hold.classList.contains('gone'))return
  hold.classList.add('down')
  clearTimeout(timer)
  timer=setTimeout(()=>{hold.classList.add('gone');say('Deleted')},900)
}
const up=()=>{clearTimeout(timer);hold.classList.remove('down')}
hold.onpointerdown=down
hold.onpointerup=hold.onpointerleave=hold.onpointercancel=hold.onblur=up
hold.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)down()}
hold.onkeyup=up`,play:({$,$$})=>{const h=$('.hold');h.classList.remove('gone');$$('b').forEach(b=>b.textContent='Hold to delete');h.onpointerdown();setTimeout(()=>h.onpointerup(),1000)}})

move({id:'undo',group:'tap',name:'Undo while it lasts',use:'Let people take back a message they just sent.',see:'The ring shows the time left, so nobody has to guess.',
html:`<div class="sent"><p>See you at eight. Bring the ladder.</p><button><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg><span>Send</span></button></div>`,
css:`.sent{display:grid;gap:12px;justify-items:end;font:500 17px/1.35 var(--font);width:230px}
.sent p{margin:0;background:var(--ink);color:#fff;padding:13px 17px;border-radius:20px 20px 5px 20px;transform-origin:100% 100%}
.sent button{display:flex;gap:9px;align-items:center;min-height:46px;border:0;background:#fff;border-radius:99px;padding:0 18px 0 12px;font:600 16px/1 var(--font);color:var(--ink);cursor:pointer}
.sent svg{width:22px;rotate:-90deg;fill:none;stroke:currentColor;stroke-width:4;stroke-dasharray:57}`,
js:`const button=$('button'),ring=$('circle'),say=$('span')
let time
function send(){
  say.textContent='Undo'
  $('p').animate([{scale:.7,opacity:0,translate:'0 30px'},{scale:1,opacity:1,translate:0}],{duration:380,easing:'cubic-bezier(.2,1.3,.4,1)'})
  time=ring.animate({strokeDashoffset:[0,57]},{duration:4000,fill:'forwards'})
  time.onfinish=()=>say.textContent='Sent'
}
button.onclick=()=>{
  if(say.textContent!=='Undo'){time?.cancel();return send()}
  time.cancel();say.textContent='Send'
  $('p').animate([{},{opacity:.35,scale:.94},{}],{duration:320})
}`,play:({$})=>{if($('span').textContent!=='Undo')$('button').click()}})
