// Entrances for words and pictures.
move({id:'lines',group:'headline',name:'Lines from behind an edge',use:'Open a page with a headline.',see:'The second line starts before the first one stops, so it reads as one breath.',
html:`<h3 class="rise"><span><b>Bread at six,</b></span><span><b>gone by nine.</b></span></h3>`,
css:`.rise{margin:0;font:750 42px/1.02 var(--font);letter-spacing:-.06em;color:var(--ink)}
.rise span{display:block;overflow:hidden;padding:0 6px 8px 0;margin-bottom:-8px}
.rise b{display:block;font-weight:inherit;animation:rise .8s cubic-bezier(.2,.9,.2,1) both}
.rise span+span b{animation-delay:.11s}
@keyframes rise{from{transform:translateY(112%) rotate(5deg);transform-origin:0 100%}}`,js:'',
play:({$$})=>$$('b').forEach(b=>b.getAnimations().forEach(a=>{a.currentTime=0;a.play()}))})

move({id:'weight',group:'headline',name:'Weight that follows the pointer',use:'Let a big word react without moving the layout.',see:'Each letter keeps its own width, so the word never pushes its neighbours. Move across it.',
html:`<p class="heavy" aria-label="Loud"></p>`,
css:`.heavy{margin:0;font:100 104px/1 var(--font);letter-spacing:-.02em;color:var(--ink);display:flex;padding:20px 0;touch-action:pan-y}
.heavy span{display:block;text-align:center}`,
js:`const word=$('.heavy')
const letters=[...'Loud'].map(c=>{
  const s=document.createElement('span');s.textContent=c;s.ariaHidden=true;s.style.fontWeight=900
  word.append(s);return s
})
document.fonts.ready.then(()=>{letters.forEach(s=>s.style.width=s.offsetWidth+'px');root.weigh(-1)})
let now=letters.map(()=>200),goal=now,busy=false
root.weigh=x=>{
  goal=letters.map(s=>{const b=s.getBoundingClientRect();return x<0?200:900-Math.min(1,Math.abs(x-b.x-b.width/2)/130)*750})
  if(!busy){busy=true;requestAnimationFrame(step)}
}
function step(){
  now=now.map((w,n)=>w+(goal[n]-w)*.16)
  letters.forEach((s,n)=>s.style.fontWeight=Math.round(now[n]))
  busy=now.some((w,n)=>Math.abs(w-goal[n])>2)
  if(busy)requestAnimationFrame(step)
}
word.onpointermove=e=>root.weigh(e.clientX)
word.onpointerleave=()=>root.weigh(-1)`,
play:({root,$})=>{const b=$('.heavy').getBoundingClientRect();let n=0;const t=setInterval(()=>{n++;root.weigh(n>40?-1:b.x+b.width*n/40);if(n>40)clearInterval(t)},30)}})

move({id:'through',group:'headline',name:'Zoom through a letter',use:'Go from a title into the first scene.',see:'The zoom is centred on the hole in the letter, not on the word.',
html:`<div class="thru"><div class="scene"><svg viewBox="0 0 280 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#ffb4a0" d="M0 0h280v200H0z"/><circle cx="150" cy="96" r="36" fill="#fff3d6"/><path fill="#c8442c" d="M0 128 52 84l44 34 40-26 62 44 34-24 48 30v58H0z"/><path fill="#3a1020" d="M0 164q70-26 140-4t140-6v46H0z"/></svg></div><svg class="mask" viewBox="0 0 280 200" aria-label="Go"><path fill="var(--ink)" fill-rule="evenodd" d="M-2-2h284v204H-2ZM190 48a52 52 0 1 0 0 104 52 52 0 0 0 0-104Zm-104 0c-31 0-52 22-52 52s21 52 52 52c29 0 47-18 47-46v-9h-49v19h24c-2 9-9 15-21 15-17 0-26-12-26-31s9-31 26-31c10 0 17 5 20 13h26c-4-21-22-34-47-34Z"/></svg></div>`,
css:`.thru{position:relative;width:280px;height:200px;border-radius:18px;overflow:hidden}
.thru svg{position:absolute;inset:0;width:100%;height:100%}
.mask{transform-origin:67.8% 50%}`,
js:`root.go=()=>{
  $('.mask').animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.04)',opacity:1,offset:.2,easing:'cubic-bezier(.7,0,.6,1)'},{transform:'scale(9)',opacity:1,offset:.97},{transform:'scale(9)',opacity:0}],{duration:1500,fill:'forwards'})
  $('.scene').animate([{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:1500,easing:'cubic-bezier(.3,0,.2,1)'})
}
$('.thru').onclick=root.go`,play:({root,$})=>{root.go();setTimeout(()=>$('.mask').getAnimations().forEach(a=>a.cancel()),2900)}})

move({id:'wipe',group:'headline',name:'Colour that opens from the button',use:'Switch between products or themes.',see:'The circle starts where the finger was, so the change belongs to the tap.',
html:`<div class="wipe"><div class="now"></div><nav><button style="--c:#19b37d" aria-label="Green pear"></button><button style="--c:#ffd21f" aria-label="Yellow lemon"></button><button style="--c:#ff5436" aria-label="Red apple"></button></nav></div>`,
css:`.wipe{position:relative;width:260px;height:220px;border-radius:20px;overflow:hidden;background:#19b37d;color:var(--ink)}
.now,.wipe .next{position:absolute;inset:0;display:grid;place-items:center;padding-bottom:62px;font:750 56px/1 var(--font);letter-spacing:-.06em}
.wipe nav{position:absolute;inset:auto 0 12px;display:flex;justify-content:center;gap:10px}
.wipe button{width:44px;height:44px;border-radius:50%;border:4px solid #fff;background:var(--c);padding:0;cursor:pointer}`,
js:`const box=$('.wipe'),names=['Pear','Lemon','Apple']
$('.now').textContent=names[0]
$$('button').forEach((b,n)=>b.onclick=()=>{
  const next=document.createElement('div'),x=b.offsetLeft+22,y=b.parentNode.offsetTop+22
  next.className='next';next.textContent=names[n];next.style.background=b.style.getPropertyValue('--c')
  $('nav').before(next)
  next.animate({clipPath:['circle(0 at '+x+'px '+y+'px)','circle(310px at '+x+'px '+y+'px)']},{duration:620,easing:'cubic-bezier(.4,0,.2,1)'}).onfinish=()=>{
    $('.now').textContent=names[n];box.style.background=next.style.background;next.remove()
  }
})`,play:({$,$$})=>{const n=['Pear','Lemon','Apple'].indexOf($('.now').textContent);$$('button')[(n+1)%3].click()}})

move({id:'depth',group:'headline',name:'Layers that slide',use:'Give one flat picture some depth.',see:'Near things move most and the sky barely moves. Move the pointer across it.',
html:`<div class="deep"><svg viewBox="0 0 300 200" aria-hidden="true"><path fill="#ffe0b8" d="M0 0h300v200H0z"/><g data-by="4"><circle cx="205" cy="70" r="30" fill="#ff5436"/></g><g data-by="10"><path fill="#f59a7f" d="M-40 140 30 78l50 40 60-58 70 62 52-34 80 60v80H-40z"/></g><g data-by="20"><path fill="#a83a4a" d="M-40 160q60-46 120-20t110-10 150 14v60H-40z"/></g><g data-by="36"><path fill="#33122e" d="M-40 186q100-24 190-8t190-8v40H-40z"/><path fill="#33122e" d="M52 190V112l-20 34h10l-18 30h28zM52 112l20 34H62l18 30H52zM238 190v-56l-15 26h8l-13 22h20zM238 134l15 26h-8l13 22h-20z"/></g></svg></div>`,
css:`.deep{width:290px;height:200px;border-radius:18px;overflow:hidden;touch-action:pan-y}
.deep svg{width:100%;height:100%;display:block}
.deep g{transition:transform .35s ease-out}`,
js:`const box=$('.deep'),set=x=>$$('g').forEach(g=>g.style.transform='translateX('+(-x*g.dataset.by)+'px)')
box.onpointermove=e=>{const b=box.getBoundingClientRect();set((e.clientX-b.x)/b.width*2-1)}
box.onpointerleave=()=>set(0)
root.look=set`,play:({root})=>{root.look(-1);setTimeout(()=>root.look(1),500);setTimeout(()=>root.look(0),1100)}})

move({id:'gleam',group:'headline',name:'Light across metal',use:'Point at one important thing, once.',see:'The band is narrow, tilted and gone in under a second. It never loops.',
html:`<div class="medal"><b>1st</b><span>Row 2000 m</span></div>`,
css:`.medal{position:relative;overflow:hidden;width:176px;height:176px;border-radius:50%;background:#e0a526;box-shadow:inset 0 0 0 9px #f5cb5c,inset 0 0 0 12px #a87008;color:#3d2500;display:grid;align-content:center;justify-items:center;gap:4px;font:600 16px/1 var(--font)}
.medal b{font-size:64px;letter-spacing:-.07em;font-weight:800}
.medal:after{content:"";position:absolute;inset:-20% -60%;background:linear-gradient(105deg,#fff0 44%,#fffb 49%,#fffb 51%,#fff0 56%);transform:translateX(-60%)}`,
js:`root.shine=()=>$('.medal').animate({transform:['translateX(-60%)','translateX(60%)']},{duration:900,easing:'cubic-bezier(.4,0,.3,1)',pseudoElement:'::after'})
root.shine()`,play:({root})=>root.shine()})

move({id:'line',group:'headline',name:'Line that draws the answer',use:'Bring in a chart.',see:'The number appears only when the line reaches it. The path length is set to 1, so no measuring is needed.',
html:`<figure class="chart"><svg viewBox="0 0 270 150" role="img" aria-label="Visits rise from 410 in March to 1,260 in August"><path class="base" d="M0 138h270"/><path class="run" pathLength="1" d="M8 118 58 108 108 112 158 76 208 60 250 22"/><circle cx="250" cy="22" r="8"/></svg><figcaption><b>1,260</b> visits in August</figcaption></figure>`,
css:`.chart{margin:0;width:270px;color:var(--ink);font:550 17px/1.2 var(--font)}
.chart svg{width:100%;overflow:visible;fill:none;stroke:currentColor}
.chart .base{stroke-width:2;opacity:.35}
.chart .run{stroke-width:6;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;animation:draw 1.1s cubic-bezier(.5,0,.2,1) both}
.chart circle{fill:#fff;stroke-width:6;transform-box:fill-box;transform-origin:center;animation:dot .4s 1s cubic-bezier(.2,1.6,.4,1) both}
.chart figcaption{animation:up .35s 1.05s ease-out both}.chart b{font-size:34px;letter-spacing:-.05em}
@keyframes draw{from{stroke-dashoffset:1}}@keyframes dot{from{scale:0}}@keyframes up{from{opacity:0;translate:0 8px}}`,js:'',
play:({root})=>root.getAnimations().forEach(a=>{a.currentTime=0;a.play()})})

move({id:'fan',group:'headline',name:'Stack that fans out',use:'Hint that there is more behind one picture.',see:'All cards turn round the same point below them, like cards in a hand.',
html:`<button class="fan" aria-label="See four prints"><i style="background:#14284f"></i><i style="background:#ffd21f"></i><i style="background:#19b37d"></i><i style="background:#ff5436"></i></button>`,
css:`.fan{position:relative;width:250px;height:210px;border:0;background:none;cursor:pointer}
.fan i{position:absolute;left:75px;top:34px;width:100px;height:140px;border-radius:10px;border:6px solid #fff;box-sizing:border-box;transform-origin:50% 190%;transition:rotate .6s var(--spring)}
.fan i:nth-child(1){rotate:-4deg}.fan i:nth-child(2){rotate:-2deg}.fan i:nth-child(3){rotate:1deg}
.fan:hover i:nth-child(1),.fan.on i:nth-child(1){rotate:-27deg}.fan:hover i:nth-child(2),.fan.on i:nth-child(2){rotate:-9deg}.fan:hover i:nth-child(3),.fan.on i:nth-child(3){rotate:9deg}.fan:hover i:nth-child(4),.fan.on i:nth-child(4){rotate:27deg}`,
js:`$('.fan').onclick=()=>$('.fan').classList.toggle('on')`,play:press('.fan')})

move({id:'tilt',group:'headline',name:'Card that tilts',use:'Show off one object: a card, a cover, a pass.',see:'The glare slides the other way to the tilt. That sells the angle more than the angle does.',
html:`<div class="tilt"><div><b>Night swim</b><span>Members, all lanes</span><em>0417</em></div></div>`,
css:`.tilt{perspective:700px;padding:14px;touch-action:pan-y}
.tilt div{--x:0;--y:0;position:relative;overflow:hidden;width:250px;height:158px;box-sizing:border-box;padding:20px;border-radius:18px;background:#1b3bd6;color:#fff;display:grid;grid-template-rows:auto 1fr auto;font:550 15px/1.3 var(--font);transform:rotateY(calc(var(--x)*18deg)) rotateX(calc(var(--y)*-14deg));transition:transform .15s ease-out}
.tilt:not(.live) div{transition-duration:.6s}
.tilt b{font-size:27px;letter-spacing:-.045em}.tilt em{font-style:normal;font-variant-numeric:tabular-nums}
.tilt div:after{content:"";position:absolute;inset:-60%;background:radial-gradient(closest-side,#ffffff70,#fff0);translate:calc(var(--x)*-34%) calc(var(--y)*-34% - 26%);transition:inherit;transition-property:translate}`,
js:`const box=$('.tilt'),card=$('.tilt div')
root.lean=(x,y)=>{card.style.setProperty('--x',x);card.style.setProperty('--y',y)}
box.onpointermove=e=>{const b=box.getBoundingClientRect();box.classList.add('live');root.lean((e.clientX-b.x)/b.width*2-1,(e.clientY-b.y)/b.height*2-1)}
box.onpointerleave=()=>{box.classList.remove('live');root.lean(0,0)}`,play:({root})=>{root.lean(-1,-.6);setTimeout(()=>root.lean(1,.7),550);setTimeout(()=>root.lean(0,0),1150)}})

move({id:'crowd',group:'headline',name:'Neighbours that lift too',use:'Show who is in a room or a file.',see:'The people either side rise a little. A lone jump looks like a mistake.',
html:`<div class="crowd"><button style="--c:#1b3bd6">Mo</button><button style="--c:#c8361c">Ada</button><button style="--c:#0b6b49">Li</button><button style="--c:#6a3bd0">Tom</button><button style="--c:#14284f">Bea</button></div>`,
css:`.crowd{display:flex;padding:20px 12px}
.crowd button{width:66px;height:66px;margin-left:-13px;border-radius:50%;border:4px solid #fff;padding:0;background:var(--c);color:#fff;font:650 17px/1 var(--font);cursor:pointer;transition:translate .5s var(--spring)}
.crowd button:hover,.crowd button:focus-visible,.crowd .up{translate:0 -18px}
.crowd button:hover+button,.crowd button:has(+button:hover),.crowd .up+button,.crowd button:has(+.up){translate:0 -8px}`,js:'',
play:({$$})=>$$('button').forEach((b,n)=>setTimeout(()=>{b.classList.add('up');setTimeout(()=>b.classList.remove('up'),260)},n*170))})

move({id:'slices',group:'headline',name:'Signal that breaks',use:'Tell people a page or a connection is lost.',see:'Thin slices jump sideways for half a second, then it holds still so it can be read.',
html:`<p class="lost"><b>No signal</b><b aria-hidden="true">No signal</b><b aria-hidden="true">No signal</b></p>`,
css:`.lost{display:grid;margin:0;font:800 54px/1.1 var(--font);letter-spacing:-.065em;color:var(--ink);cursor:pointer}
.lost b{grid-area:1/1;font-weight:inherit}
.lost b+b{color:#fff;opacity:0}.lost b+b+b{color:#c8102e}`,
js:`root.cut=()=>$$('b+b').forEach((b,n)=>{
  const frames=Array.from({length:9},(_,k)=>{const y=Math.random()*80;return {opacity:1,clipPath:'inset('+y+'% -20px '+(100-y-8-Math.random()*16)+'% -20px)',translate:(Math.random()*36-18)*(n?-1:1)+'px 0'}})
  b.animate(frames,{duration:520,easing:'steps(9,end)'})
})
$('.lost').onclick=root.cut
root.cut()`,play:({root})=>root.cut()})
