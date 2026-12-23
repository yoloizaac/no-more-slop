// Waiting, and swapping one thing for another.
move({id:'skeleton',group:'wait',name:'Grey shapes to real content',use:'Load a card or a list.',see:'Both layers share one grid cell, so nothing jumps. The change is a blur, not a cut.',
html:`<article class="load"><div class="bones" aria-hidden="true"><i></i><i></i><i></i></div><div class="real"><svg viewBox="0 0 80 80" aria-hidden="true"><path fill="#ffd21f" d="M0 0h80v80H0z"/><circle cx="40" cy="46" r="22" fill="#ff5436"/><path d="M40 24q2-12 14-12-2 12-14 12Z" fill="#19b37d"/></svg><h4>Blood oranges</h4><p>Box of nine, picked Tuesday</p></div></article>`,
css:`.load{display:grid;width:264px;box-sizing:border-box;background:#fff;color:var(--ink);border-radius:18px;padding:18px}
.load>*{grid-area:1/1;transition:opacity .35s,filter .35s}
.bones,.real{display:grid;grid-template-columns:80px 1fr;column-gap:16px;font:500 15px/1.3 var(--font)}
.bones i:first-child,.real svg{grid-row:1/3;width:80px;height:80px;border-radius:12px}
.bones i{background:#dfe3e8;border-radius:6px;height:16px;align-self:end;animation:breathe 1.1s ease-in-out infinite alternate}
.bones i:last-child{align-self:start;margin-top:8px;width:70%}
.real h4{margin:0;font-size:18px;align-self:end}.real p{margin:4px 0 0}
.load:not(.ready) .real{opacity:0;filter:blur(8px)}.load.ready .bones{opacity:0;filter:blur(8px)}
@keyframes breathe{to{opacity:.45}}`,
js:`// Add the class when the data arrives.
setTimeout(()=>$('.load').classList.add('ready'),1500)`,play:({$})=>{$('.load').classList.remove('ready');setTimeout(()=>$('.load').classList.add('ready'),1500)}})

move({id:'sheen',group:'wait',name:'Light through words',use:'Show that something is being worked out.',see:'The words stay readable the whole time. Only a soft band of light crosses them.',
html:`<p class="sheen">Reading 14 pages</p>`,
css:`.sheen{margin:0;font:600 28px/1.2 var(--font);letter-spacing:-.04em;color:#fff;-webkit-mask:linear-gradient(100deg,#000a 40%,#000 50%,#000a 60%) 100% 0/260% 100%;mask:linear-gradient(100deg,#000a 40%,#000 50%,#000a 60%) 100% 0/260% 100%;animation:pass 1.8s linear infinite}
@keyframes pass{to{-webkit-mask-position:0 0;mask-position:0 0}}`,js:'',play:()=>{}})

move({id:'button-wait',group:'wait',name:'Button that does the waiting',use:'Submit a form or an upload.',see:'The button keeps its place and tells the whole story, so no second message is needed.',
html:`<button class="send"><span>Upload 3 photos</span><span class="over" aria-hidden="true">Upload 3 photos</span></button>`,
css:`.send{position:relative;overflow:hidden;width:234px;height:64px;padding:0;border:0;border-radius:16px;background:#fff;color:var(--ink);font:600 18px/64px var(--font);cursor:pointer}
.send span{display:block}
.send .over{position:absolute;inset:0;background:var(--ink);color:#fff;clip-path:inset(0 100% 0 0)}
.send:disabled{cursor:default}`,
js:`const button=$('.send'),bar=$('.over')
const say=words=>$$('span').forEach(s=>s.textContent=words)
button.onclick=async()=>{
  button.disabled=true
  let from=100
  for(const [words,to] of [['Photo 1 of 3',66],['Photo 2 of 3',33],['Photo 3 of 3',0]]){
    say(words)
    await bar.animate({clipPath:['inset(0 '+from+'% 0 0)','inset(0 '+to+'% 0 0)']},{duration:620,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished
    from=to
  }
  say('All three are up')
  button.animate({scale:[1,1.05,1]},{duration:260,easing:'ease-out'})
  button.disabled=false
}`,play:({$})=>{if(!$('.send').disabled)$('.send').click()}})

move({id:'typing',group:'wait',name:'Dots that turn into the reply',use:'Show a chat answer arriving.',see:'The bubble grows out of the dots. It is one bubble, not two.',
html:`<div class="chat"><p><span aria-live="polite"></span><i></i><i></i><i></i></p></div>`,
css:`.chat{width:250px;height:110px;display:flex;align-items:end}
.chat p{margin:0;background:#fff;color:var(--ink);border-radius:20px 20px 20px 5px;padding:14px 18px;font:500 17px/1.4 var(--font);min-height:52px;box-sizing:border-box}
.chat i{display:inline-block;width:8px;height:8px;margin:0 2px 1px;border-radius:50%;background:currentColor;animation:hop .9s ease-in-out infinite}
.chat i:nth-of-type(2){animation-delay:.12s}.chat i:nth-of-type(3){animation-delay:.24s}
.chat .says i{display:none}
@keyframes hop{0%,55%,100%{translate:0 0;opacity:.4}25%{translate:0 -6px;opacity:1}}`,
js:`const bubble=$('p'),out=$('span')
let timers=[]
root.reply=words=>{
  timers.forEach(clearTimeout)
  bubble.classList.remove('says');out.textContent=''
  timers=words.split(' ').map((w,n)=>setTimeout(()=>{bubble.classList.add('says');out.textContent+=(n?' ':'')+w},1300+n*70))
}
root.reply('Yes, the last ferry leaves at 9:40 from pier two.')`,play:({root})=>root.reply('Yes, the last ferry leaves at 9:40 from pier two.')})

move({id:'rubber',group:'wait',name:'Rubber band',use:'Pull to refresh, or reach the end of a list.',see:'The further you pull, the less it gives. Drag the list down to feel it.',
html:`<div class="pull"><b>Checking for new trains</b><ul><li>08:12 Harbour</li><li>08:19 Old Town</li><li>08:31 Airport</li><li>08:40 Harbour</li></ul></div>`,
css:`.pull{position:relative;width:236px;height:206px;overflow:hidden;border-radius:18px;background:var(--ink);color:#fff;font:550 16px/1 var(--font);touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}
.pull b{position:absolute;inset:21px 0 auto;text-align:center;font-weight:550}
.pull ul{position:relative;margin:0;padding:0;list-style:none;background:#fff;color:var(--ink);height:100%}
.pull li{padding:18px;border-bottom:1px solid #dfe3e8}`,
js:`const box=$('.pull'),list=$('ul')
let start=null,y=0
const give=d=>d<0?0:120*(1-1/(d*.55/120+1))
box.onpointerdown=e=>{start=e.clientY;y=0;box.setPointerCapture(e.pointerId)}
box.onpointermove=e=>{if(start!==null){y=give(e.clientY-start);list.style.translate='0 '+y+'px'}}
box.onpointerup=box.onpointercancel=()=>{
  if(start===null)return
  start=null;list.style.translate=''
  const from={translate:'0 '+y+'px'},rest={translate:'0 58px'}
  list.animate(y>50?[from,{...rest,offset:.15},{...rest,offset:.8},{translate:'0 0'}]:[from,{translate:'0 0'}],{duration:y>50?1500:300,easing:'cubic-bezier(.2,.9,.25,1)'})
}`,play:({$})=>$('ul').animate([{translate:'0 0'},{translate:'0 78px',offset:.25},{translate:'0 58px',offset:.35},{translate:'0 58px',offset:.8},{translate:'0 0'}],{duration:1900,easing:'cubic-bezier(.2,.9,.25,1)'})})

move({id:'digits',group:'swap',name:'Digits that roll',use:'Change a price, a score or a count.',see:'Only the digits that changed move, and the smallest one leads.',
html:`<div class="price"><output></output><div><button>Monthly</button><button>Yearly</button></div></div>`,
css:`.price{display:grid;gap:14px;justify-items:center;color:var(--ink)}
.price output{display:flex;font:700 78px/1 var(--font);letter-spacing:-.05em;font-variant-numeric:tabular-nums;overflow:hidden;padding:4px 8px}
.price span{display:inline-block}
.price div{display:flex;gap:8px}
.price button{font:600 16px/1 var(--font);min-height:46px;padding:0 18px;border:3px solid var(--ink);border-radius:99px;background:none;color:inherit;cursor:pointer}
.price button[aria-pressed=true]{background:var(--ink);color:#fff}`,
js:`let old=''
function set(text){
  const next=[...text]
  $('output').replaceChildren(...next.map((c,n)=>{
    const s=document.createElement('span');s.textContent=c
    if(old&&c!==old[n])s.animate([{translate:'0 80%',opacity:0,filter:'blur(4px)'},{translate:'0 0',opacity:1,filter:'blur(0)'}],{duration:380,delay:(next.length-n)*45,easing:'cubic-bezier(.2,1.2,.4,1)',fill:'backwards'})
    return s
  }))
  old=text
}
$$('button').forEach((b,n)=>b.onclick=()=>{
  $$('button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  set(n?'$126':'$148')
})
$$('button')[0].click()`,play:({$$})=>$$('button').find(b=>b.getAttribute('aria-pressed')!=='true').click()})

move({id:'words',group:'swap',name:'Words through a blur',use:'Change a status in place.',see:'The old words leave upward and the new ones follow, so the change has a direction.',
html:`<p class="state">Your order is <span aria-live="polite">packed</span></p>`,
css:`.state{margin:0;font:650 30px/1.3 var(--font);letter-spacing:-.045em;color:var(--ink);width:240px;cursor:pointer}
.state span{display:inline-block;background:var(--ink);color:#fff;padding:1px 13px 5px;border-radius:9px}`,
js:`const word=$('span'),steps=['packed','on the van','close by','at your door']
let n=0
root.next=async()=>{
  n=(n+1)%steps.length
  await word.animate([{},{translate:'0 -10px',filter:'blur(6px)',opacity:0}],{duration:160,easing:'ease-in'}).finished
  word.textContent=steps[n]
  word.animate([{translate:'0 10px',filter:'blur(6px)',opacity:0},{}],{duration:260,easing:'ease-out'})
}
$('.state').onclick=root.next`,play:({root})=>root.next()})

move({id:'morph',group:'swap',name:'Play into pause',use:'Swap two states of one button.',see:'It is one path with the same number of points, so the shape really bends.',
html:`<button class="pp" aria-label="Play"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M18 10 L33 19.5 L33 40.5 L18 50 Z M33 19.5 L49 30 L49 30 L33 40.5 Z"/></svg></button>`,
css:`.pp{width:116px;height:116px;border:0;border-radius:50%;background:var(--ink);cursor:pointer;display:grid;place-items:center;transition:scale .15s}
.pp:active{scale:.94}.pp svg{width:62px;fill:#fff}
.pp path{d:path("M18 10 L33 19.5 L33 40.5 L18 50 Z M33 19.5 L49 30 L49 30 L33 40.5 Z");transition:d .28s var(--out)}
.pp.on path{d:path("M14 11 L25 11 L25 49 L14 49 Z M35 11 L46 11 L46 49 L35 49 Z")}`,
js:`$('.pp').onclick=e=>{
  const on=e.currentTarget.classList.toggle('on')
  e.currentTarget.setAttribute('aria-label',on?'Pause':'Play')
}`,play:press('.pp')})

move({id:'turn',group:'swap',name:'Turn it over',use:'Show the back of something: a ticket, a card, an answer.',see:'It lifts towards you halfway round. A flat turn looks like a squeeze.',
html:`<button class="flip" aria-label="Turn the ticket over"><span class="front"><b>21</b>Row C, left side</span><span class="back">Doors 19:00<br>Bring this ticket.<br>No bottles inside.</span></button>`,
css:`.flip{border:0;background:none;padding:0;width:226px;height:144px;perspective:700px;position:relative;cursor:pointer;color:var(--ink);font:550 17px/1.45 var(--font);text-align:left}
.flip span{position:absolute;inset:0;border-radius:14px;background:#fff;padding:18px 20px;box-sizing:border-box;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .55s cubic-bezier(.4,.1,.2,1)}
.flip b{display:block;font-size:68px;line-height:1;letter-spacing:-.06em}
.flip .back{background:var(--ink);color:#fff;transform:rotateY(180deg)}
.flip.on .front{transform:rotateY(-180deg)}.flip.on .back{transform:none}`,
js:`const card=$('.flip')
card.onclick=()=>{
  card.classList.toggle('on')
  card.animate({scale:[1,1.14,1]},{duration:550,easing:'ease-in-out'})
}`,play:press('.flip')})

move({id:'grow',group:'swap',name:'Grow the same card',use:'Open a detail from a list.',see:'The picture you pressed becomes the big one. You never lose your place.',
html:`<div class="grow"><button aria-expanded="false"><svg viewBox="0 0 220 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#ff9fc6" d="M0 0h220v110H0z"/><path fill="#b5482a" d="M98 18h24l-4 14c18 8 24 22 22 36-2 16-12 26-30 26s-28-10-30-26c-2-14 4-28 22-36Z"/><path d="M83 58q27 10 54 0" fill="none" stroke="#fff" stroke-width="5"/></svg><span><b>Pottery, Tuesday</b><em>Six places left. Clay, glaze and one firing are included.</em></span></button></div>`,
css:`.grow{width:256px;height:236px;display:grid;align-items:center}
.grow button{display:grid;grid-template-columns:64px 1fr;gap:14px;align-items:center;width:100%;box-sizing:border-box;border:0;background:#fff;color:var(--ink);border-radius:18px;padding:12px;text-align:left;font:500 15px/1.35 var(--font);cursor:pointer;overflow:hidden}
.grow svg{width:100%;height:64px;border-radius:10px}
.grow b{display:block;font-size:18px;letter-spacing:-.02em}.grow em{display:none;font-style:normal;margin-top:4px}
.grow button[aria-expanded=true]{grid-template-columns:1fr}
.grow button[aria-expanded=true] svg{height:116px}.grow button[aria-expanded=true] em{display:block}`,
js:`const card=$('button'),art=$('svg')
card.onclick=()=>{
  const open=card.getAttribute('aria-expanded')!=='true',size=()=>[card,art].map(x=>x.getBoundingClientRect()),a=size()
  card.setAttribute('aria-expanded',open)
  // Measure before and after, then animate only the difference.
  const b=size(),time={duration:380,easing:'cubic-bezier(.2,1,.3,1)'},cut=Math.max(0,b[0].height-a[0].height)/2
  card.animate([{clipPath:'inset('+cut+'px 0 round 18px)'},{clipPath:'inset(0 0 round 18px)'}],time)
  art.animate([{transformOrigin:'0 0',transform:'translate('+(a[1].x-b[1].x)+'px,'+(a[1].y-b[1].y)+'px) scale('+a[1].width/b[1].width+','+a[1].height/b[1].height+')'},{transformOrigin:'0 0',transform:'none'}],time)
  $('span').animate([{opacity:0},{opacity:1}],{duration:260,delay:open?120:0,fill:'backwards'})
}`,play:press('button')})

move({id:'gooey',group:'swap',name:'Drop that splits',use:'Open two or three quick actions from one button.',see:'The drops stay joined for a moment before they let go.',
html:`<div class="goo"><svg width="0" height="0" aria-hidden="true"><filter id="goo"><feGaussianBlur stdDeviation="9"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10"/></filter></svg><div class="blobs" aria-hidden="true"><i></i><i></i><i></i></div><button aria-expanded="false" aria-label="Add">+</button><button>Photo</button><button>Note</button></div>`,
css:`.goo{position:relative;width:240px;height:200px}
.blobs{position:absolute;inset:0;filter:url(#goo)}
.goo i,.goo button{position:absolute;left:50%;bottom:14px;width:72px;height:72px;margin-left:-36px;border-radius:50%;transition:translate .6s var(--spring),opacity .2s}
.goo i{background:var(--ink)}
.goo button{border:0;padding:0;background:none;color:#fff;font:600 15px/1 var(--font);cursor:pointer;opacity:0;visibility:hidden}
.goo button[aria-expanded]{font:400 40px/1 var(--font);opacity:1;visibility:visible;z-index:1;transition:rotate .3s var(--out)}
.goo.on button{opacity:1;visibility:visible}.goo.on button[aria-expanded]{rotate:45deg}
.goo.on i:nth-child(2),.goo.on button:nth-of-type(2){translate:-66px -84px}
.goo.on i:nth-child(3),.goo.on button:nth-of-type(3){translate:66px -84px}`,
js:`$('[aria-expanded]').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('.goo').classList.toggle('on'))`,play:press('[aria-expanded]')})

move({id:'menu',group:'swap',name:'Menu from its button',use:'Open a short list of choices.',see:'It grows from the corner you pressed. The choices follow a beat later.',
html:`<div class="drop"><button aria-expanded="false">Newest first</button><ul><li><button>Newest first</button></li><li><button>Oldest first</button></li><li><button>Most read</button></li></ul></div>`,
css:`.drop{position:relative;width:210px;height:224px;font:600 17px/1 var(--font)}
.drop>button,.drop li button{font:inherit;min-height:50px;border:0;color:var(--ink);cursor:pointer;text-align:left}
.drop>button{background:#fff;border-radius:14px;padding:0 18px}
.drop ul{position:absolute;top:58px;left:0;width:100%;margin:0;padding:7px;box-sizing:border-box;list-style:none;background:#fff;border-radius:16px;transform-origin:16% 0;scale:.7;opacity:0;visibility:hidden;translate:0 -8px;transition:scale .16s ease-in,opacity .14s,translate .16s,visibility .16s}
.drop li{opacity:0;translate:0 -6px}
.drop li button{width:100%;background:none;border-radius:10px;padding:0 12px}.drop li button:hover,.drop li button:focus-visible{background:#e8ebef}
.drop.on ul{scale:1;opacity:1;visibility:visible;translate:0 0;transition:scale .26s cubic-bezier(.2,1.25,.4,1),opacity .12s,translate .26s}
.drop.on li{opacity:1;translate:0 0;transition:.22s ease-out}.drop.on li:nth-child(2){transition-delay:.035s}.drop.on li:nth-child(3){transition-delay:.07s}`,
js:`const drop=$('.drop'),open=$('.drop>button')
const set=on=>{drop.classList.toggle('on',on);open.setAttribute('aria-expanded',on)}
open.onclick=()=>set(!drop.classList.contains('on'))
drop.onkeydown=e=>{if(e.key==='Escape'){set(false);open.focus()}}
$$('li button').forEach(b=>b.onclick=()=>{open.textContent=b.textContent;set(false);open.focus({preventScroll:true})})`,play:press('.drop>button')})

move({id:'toast',group:'swap',name:'Messages that stack',use:'Report something that happened elsewhere.',see:'Older messages step back and shrink instead of filling the screen.',
html:`<div class="toasts"><button>Save changes</button><ol aria-live="polite"></ol></div>`,
css:`.toasts{width:256px;height:196px;position:relative;display:grid;justify-items:center;align-items:start}
.toasts button{font:600 17px/1 var(--font);padding:17px 22px;border:0;border-radius:14px;background:var(--ink);color:#fff;cursor:pointer}
.toasts ol{position:absolute;inset:auto 0 0;height:62px;margin:0;padding:0;list-style:none}
.toasts li{position:absolute;inset:0;display:grid;align-items:center;padding:0 20px;background:#fff;color:var(--ink);border:2px solid var(--ink);border-radius:14px;font:600 17px/1.2 var(--font);transition:translate .35s var(--out),scale .35s var(--out),opacity .35s}`,
js:`const says=['Menu saved','Prices updated','Photo replaced','Hours changed']
let n=0
$('button').onclick=()=>{
  const li=document.createElement('li')
  li.textContent=says[n++%says.length]
  $('ol').append(li)
  li.animate([{translate:'0 70px',opacity:0},{translate:'0 0',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.2,.4,1)'})
  $$('li').reverse().forEach((x,k)=>{
    x.style.translate='0 '+k*-13+'px';x.style.scale=1-k*.06
    if(k>2){x.style.opacity=0;setTimeout(()=>x.remove(),350)}
  })
}`,play:press('button')})

move({id:'dissolve',group:'swap',name:'Clear a field',use:'Empty a search box.',see:'Letters leave from the end, the way you would delete them.',
html:`<div class="clear"><input value="blue armchair" aria-label="Search"><p aria-hidden="true"></p><button aria-label="Clear">×</button></div>`,
css:`.clear{position:relative;width:256px;font:550 21px/1 var(--font)}
.clear input{width:100%;box-sizing:border-box;height:62px;padding:0 58px 0 20px;border:0;border-radius:16px;background:#fff;font:inherit;color:var(--ink)}
.clear p{position:absolute;left:20px;top:0;margin:0;line-height:62px;white-space:pre;pointer-events:none;color:var(--ink)}
.clear span{display:inline-block;white-space:pre}
.clear button{position:absolute;right:9px;top:9px;width:44px;height:44px;border:0;border-radius:11px;background:#e8ebef;font:400 28px/1 var(--font);color:var(--ink);cursor:pointer}`,
js:`const input=$('input'),ghost=$('p')
$('button').onclick=()=>{
  const letters=[...input.value]
  ghost.replaceChildren(...letters.map((c,n)=>{
    const s=document.createElement('span');s.textContent=c
    s.animate([{},{translate:'0 -14px',filter:'blur(7px)',opacity:0}],{duration:260,delay:(letters.length-n)*18,easing:'ease-out',fill:'both'})
    return s
  }))
  input.value=''
}`,play:({$})=>{$('input').value='blue armchair';$('button').click();setTimeout(()=>{$('input').value='blue armchair';$('p').replaceChildren()},1500)}})

move({id:'tabs',group:'swap',name:'Marker that follows',use:'Switch between a few views.',see:'The marker stretches towards the next tab before its back edge catches up.',
html:`<div class="tabs"><i></i><button aria-pressed="true">Day</button><button aria-pressed="false">Week</button><button aria-pressed="false">Season</button></div>`,
css:`.tabs{position:relative;display:flex;background:#fff;border-radius:16px;padding:6px;font:600 17px/1 var(--font)}
.tabs button{position:relative;border:0;background:none;color:var(--ink);font:inherit;min-height:48px;padding:0 18px;cursor:pointer;transition:color .2s}
.tabs [aria-pressed=true]{color:#fff}
.tabs i{position:absolute;top:6px;bottom:6px;left:6px;right:70%;background:var(--ink);border-radius:11px}`,
js:`const bar=$('i'),tabs=$$('button')
let was
function go(tab){
  tabs.forEach(t=>t.setAttribute('aria-pressed',t===tab))
  const l=tab.offsetLeft,r=bar.parentNode.offsetWidth-l-tab.offsetWidth,to={left:l+'px',right:r+'px'}
  Object.assign(bar.style,to)
  if(was){
    const half=l>was.l?{left:was.l*.7+l*.3+'px',right:r+'px'}:{left:l+'px',right:was.r*.7+r*.3+'px'}
    bar.animate([{left:was.l+'px',right:was.r+'px'},{...half,offset:.45},to],{duration:330,easing:'ease-out'})
  }
  was={l,r}
}
tabs.forEach(t=>t.onclick=()=>go(t))
document.fonts.ready.then(()=>go(tabs[0]))`,play:({$$})=>{const t=$$('button'),n=t.findIndex(x=>x.getAttribute('aria-pressed')==='true');t[(n+1)%3].click()}})
