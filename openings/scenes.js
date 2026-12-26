// Ten first screens. Nine of the people do not exist and Dürer never had a website. page.js runs exactly the text below.
// A scene with screens runs on the scroll position: paint(p) draws it from 0 to 1. The others move by themselves (draw) or start when they come into view (begin).
const scenes=[
{id:'serious',name:'The serious case',words:'briefcase suitcase rubber duck toy children books illustrator',screens:4.4,rest:1,shot:.9,colour:'#0f5b3e',
fonts:[['Bodoni Moda','shared/fonts/bodoni-moda-850.woff2',850]],
from:['Danilo De Marco','https://www.danilodemarco.com/'],
use:'Make one joke with one object. The word says one thing and the picture says the other.',
see:'One duck lands on the dot of the i. Another runs along the second line and stays there as the full stop.',
html:`<div class="stage">
  <div class="case" role="img" aria-label="A black briefcase that opens and is full of rubber ducks"></div>
  <div class="ducks" aria-hidden="true"></div>
  <p class="say"><span>Serious</span> <span>about the work.</span></p>
  <div class="ducks" aria-hidden="true"></div>
  <p class="who">Nora Quill draws books for children</p>
</div>`,
css:`.stage{background:#0f5b3e;color:#fff3dc;text-align:center}
.case,.ducks{position:absolute;inset:0;pointer-events:none}
.case img,.ducks img{position:absolute;left:0;top:0;visibility:hidden;will-change:transform}
.say{position:absolute;inset:6vh 0 auto;margin:0;font:850 min(25vw,42vh)/.86 "Bodoni Moda",serif;letter-spacing:-.03em}
.say span{display:block;white-space:nowrap}
.say span+span{font-size:.46em;line-height:1.02;letter-spacing:-.025em}
.who{position:absolute;inset:auto 20px 3.4vh;bottom:calc(100lvh - 100svh + 3.4vh);margin:0;font:850 clamp(19px,1.8vw,27px)/1.2 "Bodoni Moda",serif}
@media(max-width:700px){.say{top:11vh}}
@media(prefers-reduced-motion:reduce){.who{inset:auto 0 0;padding:.7em 20px;background:#0f5b3e}}`,
js:`const [first,second]=$$('.say span'),[far,near]=$$('.ducks'),who=$('.who')
const picture=(box,name)=>{const i=new Image();i.alt='';i.src='{{site}}openings/art/'+name+'.webp';box.append(i);return i}
const lid=Array.from({length:14},(_,n)=>picture($('.case'),'case'+String(n).padStart(2,'0')))
// Every duck: where it ends (hundredths of the screen), its size, its lean, which picture, when it jumps, and 1 when it passes in front of the words.
const flock=[[3,14,.13,-24,4,.3,0],[33,6,.08,16,1,.4,0],[80,61,.12,-14,2,.36,0],[4,50,.12,22,3,.5,0],[66,7,.09,-12,0,.46,0],[23,66,.1,-24,4,.56,0],
[7,85,.38,-10,0,.33,1],[93,87,.36,12,1,.42,1],[97,11,.2,20,3,.38,1],[28,95,.17,-18,2,.52,1],[72,97,.2,9,5,.58,1]]
  .map(([x,y,size,lean,kind,start,front])=>({x,y,size,lean,start,img:picture(front?near:far,'duck'+kind)}))
const dot=picture(near,'duck2'),stop=picture(near,'duck3')
const part=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),soft=t=>t*t*(3-2*t)
const put=(img,x,y,size,turn,seen=true)=>{img.style.width=size+'px';img.style.transform='translate('+(x-size/2)+'px,'+(y-size/2)+'px) rotate('+turn+'deg)';img.style.visibility=seen?'visible':'hidden'}
// The place of one letter on the stage.
const letter=(line,n)=>{const r=document.createRange(),s=stage.getBoundingClientRect();r.setStart(line.firstChild,n);r.setEnd(line.firstChild,n+1);const b=r.getBoundingClientRect();return[b.left-s.left+b.width/2,b.top-s.top,parseFloat(getComputedStyle(line).fontSize)]}
const paint=p=>{
  const w=stage.clientWidth,h=stage.clientHeight,unit=Math.sqrt(w*h),open=soft(part(p,.05,.42)),size=Math.min(h*1.06,w*1.42)*(1-.08*open)
  const foot=h*(.9+.13*open),top=foot-size*.79,shown=Math.round(open*13),heap=[w/2,top+size*.52]
  lid.forEach((img,n)=>put(img,w/2,top+size/2,size,0,n===shown))
  who.style.opacity=calm?1:1-part(p,.06,.16)
  const flight=(t,x,y,arc)=>{const e=1-(1-t)**2;return[heap[0]+(x-heap[0])*e,heap[1]+(y-heap[1])*e-Math.sin(Math.PI*t)*h*arc,.2+.8*e,1-e]}
  for(const d of flock){
    const t=part(p,d.start,d.start+.32),[x,y,k,left]=flight(t,d.x*w/100,d.y*h/100,.3)
    put(d.img,x,y+(1-p)*d.size*h*.5*t,unit*d.size*k,d.lean+left*(d.x<50?-420:420),t>0)
  }
  // the dot of the first i
  const [ix,iy,big]=letter(first,Math.max(0,first.textContent.search(/[ij]/))),a=part(p,.4,.66),[dx,dy,dk,dl]=flight(a,ix+big*.018,iy+big*.397,.42)
  put(dot,dx,dy,big*.38*dk,dl*-540,a>0)
  // the full stop runs along the second line and uncovers it
  const [sx,sy,small]=letter(second,second.textContent.length-1),begin=letter(second,0)[0]-small*.3,j=part(p,.36,.52),r=soft(part(p,.52,.8)),ground=sy+small*.87
  const [fx,fy,fk,fl]=flight(j,begin,ground,.3),run=begin+(sx-begin)*r,moving=r<1
  put(stop,j<1?fx:run,j<1?fy:ground-moving*Math.abs(Math.sin(r*Math.PI*7))*small*.24,small*.5*fk,j<1?fl*360:moving*Math.sin(r*Math.PI*14)*9,j>0)
  second.style.clipPath='inset(-20% '+(w-run)+'px -20% 0)'
}`},
{id:'liquid',name:'Two jobs, one window',words:'train night city split window blob',loop:true,shot:3.2,colour:'#31174f',
fonts:[['Overpass','shared/fonts/overpass-var.woff2','100 900']],
from:['Maksym Bleibtgleich','https://bleibtgleich.dev/'],
use:'Show the two sides of one person, or a before and an after.',
see:'The rings round the window hold the hours in between, so day turns into night at the edge. The train never moves.',
html:`<div class="stage">
  <div class="pane"><img src="{{site}}stills/sengkang/12.webp?v=2" alt="A train above a housing estate as the sun comes up"><p>By day, <span>I do taxes.</span></p></div>
  <div class="pane" aria-hidden="true"><img src="{{site}}stills/sengkang/10.webp?v=2" alt=""></div>
  <div class="pane" aria-hidden="true"><img src="{{site}}stills/sengkang/08.webp?v=2" alt=""></div>
  <div class="pane night"><img src="{{site}}stills/sengkang/00.webp?v=2" alt="The same train in the middle of the night"><p>By night, <span>I draw trains.</span></p></div>
  <button type="button">Show the night</button>
</div>`,
css:`.stage{background:#f2a09a;touch-action:pan-y pinch-zoom}
.pane{position:absolute;inset:0;overflow:hidden}
.pane+.pane{clip-path:path("M0 0")}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:65% 60%}
p{position:absolute;left:clamp(16px,4.2vw,76px);top:clamp(22px,6vh,64px);margin:0;font:900 min(13.6vw,23vh)/.92 Overpass,sans-serif;letter-spacing:-.05em;color:#31174f}
p span{display:block}
.night p{color:#ffe08a}
button{position:absolute;right:clamp(16px,4.2vw,76px);bottom:clamp(18px,4vh,40px);min-height:50px;padding:3px 24px 0;border:0;border-radius:100px;background:#fff6df;color:#1c1233;font:800 18px/1 Overpass,sans-serif;letter-spacing:-.02em;cursor:pointer}
button:hover{background:#ffe08a}
button:focus-visible{outline:3px solid #fff6df;outline-offset:4px}
@media(max-width:700px){p{max-width:4.3em;font-size:min(21vw,15vh)}}`,
js:`const panes=$$('.pane').slice(1),levels=[.4,.64,1],button=$('button')
let w=0,h=0,cell=1,cols=0,rows=0,field,drops=[],hand=null,wide=0,night=false
const size=()=>{
  w=stage.clientWidth;h=stage.clientHeight;cell=Math.max(11,Math.hypot(w,h)/90);cols=Math.ceil(w/cell)+3;rows=Math.ceil(h/cell)+3;field=new Float32Array(cols*rows)
  drops=Array.from({length:9},(_,n)=>({x:w*.6,y:h*.45,r:(1-n/11)*Math.sqrt(w*h)*.115}))
}
// Which sides of a square the edge crosses, for every way its four corners can be in or out. Sides: 0 top, 1 right, 2 bottom, 3 left.
const crossings=['','30','01','31','12','3012','02','32','23','20','0123','21','13','10','03']
// Walks round the places where the field is above a level, and gives them back as one smooth path.
const outline=level=>{
  const next=new Map(),place=new Map(),x=k=>(k%cols-1)*cell,y=k=>((k/cols|0)-1)*cell
  for(let a=0;a<cols*(rows-1);a++){
    if(a%cols===cols-1)continue
    const b=a+1,d=a+cols,c=d+1,kind=(field[a]>level)+(field[b]>level)*2+(field[c]>level)*4+(field[d]>level)*8
    if(!kind||kind===15)continue
    const sides=[[a,b,a*2],[b,c,b*2+1],[d,c,d*2],[a,d,a*2+1]],turns=crossings[kind]
    for(let i=0;i<turns.length;i+=2){
      const [m,n,key]=sides[turns[i]],t=(level-field[m])/(field[n]-field[m])
      next.set(key,sides[turns[i+1]][2]);place.set(key,[x(m)+(x(n)-x(m))*t,y(m)+(y(n)-y(m))*t])
    }
  }
  let path=''
  const half=(p,q)=>((p[0]+q[0])/2).toFixed(1)+' '+((p[1]+q[1])/2).toFixed(1)
  while(next.size){
    const loop=[];let key=next.keys().next().value
    while(next.has(key)){loop.push(place.get(key));const to=next.get(key);next.delete(key);key=to}
    path+='M'+half(loop[loop.length-1],loop[0])+loop.map((p,i)=>'Q'+p[0].toFixed(1)+' '+p[1].toFixed(1)+' '+half(p,loop[(i+1)%loop.length])).join('')+'Z'
  }
  return path||'M0 0'
}
const draw=(dt,t)=>{
  const alone=!hand||t-hand.t>2.5,goal=calm?w>h?{x:w*.86,y:h*.8}:{x:w*.6,y:h*.68}:alone?{x:w*(.5+.36*Math.sin(t*.5)),y:h*(.4+.28*Math.sin(t*.83+1))}:hand
  wide+=(night-wide)*(1-Math.exp(-dt*2.4))
  drops.forEach((d,n)=>{
    // the last four wander round the others, so the edge never stands still
    const to=n?drops[n>4?0:n-1]:goal,k=1-Math.exp(-dt*(n>4?3:n?12:alone?2:9)),far=n>4&&!calm?Math.sqrt(w*h)*(.17+.06*Math.sin(t*.7+n)):0,a=t*(.5+n*.07)*(n%2?1:-1)+n*1.7
    d.x+=(to.x+Math.cos(a)*far-d.x)*k;d.y+=(to.y+Math.sin(a)*far-d.y)*k
  })
  const sizes=drops.map((d,n)=>(d.r*(1+wide*13+.1*Math.sin(t*1.9+n*2)))**2)
  for(let row=1;row<rows-1;row++)for(let col=1;col<cols-1;col++){
    let sum=0;const x=(col-1)*cell,y=(row-1)*cell
    for(let n=0;n<drops.length;n++)sum+=sizes[n]/((x-drops[n].x)**2+(y-drops[n].y)**2+1)
    field[row*cols+col]=sum
  }
  panes.forEach((pane,n)=>pane.style.clipPath='path("'+outline(levels[n])+'")')
}
const point=e=>{const b=stage.getBoundingClientRect();hand={x:e.clientX-b.left,y:e.clientY-b.top,t:performance.now()/1000}}
stage.addEventListener('pointermove',point);stage.addEventListener('pointerdown',point)
button.onclick=()=>{night=!night;button.textContent=night?'Show the day':'Show the night';if(calm)draw(9,0)}`},
{id:'toast',name:'Hot off the toaster',words:'toaster bread kitchen headline writer',begin:true,shot:2.9,colour:'#0f5049',
fonts:[['Caprasimo','backgrounds/fonts/caprasimo-400.woff2',400]],
from:['Thibaut Crépelle','https://www.thibaut.cool/'],
use:'Open with a line that changes: new work, an offer, a mood.',
see:'The letters come out orange and cool down on the wall. The lever is a real button, and it makes the next line.',
html:`<div class="stage">
  <div class="kitchen"><img src="{{site}}openings/art/toaster-cold.webp" alt="A pink toaster in a green kitchen"><img class="hot" src="{{site}}openings/art/toaster-hot.webp" alt=""></div>
  <p class="line"><span class="read" aria-live="polite">Fresh work</span><span class="show" aria-hidden="true"></span></p>
  <div class="kitchen front" aria-hidden="true"><img src="{{site}}openings/art/toaster-cold.webp" alt=""><img class="hot" src="{{site}}openings/art/toaster-hot.webp" alt=""></div>
  <div class="kitchen"><b>Ruby Marsh</b><button type="button" aria-label="Toast another line"><img src="{{site}}openings/art/lever.webp" alt=""></button></div>
  <p class="hint">Ruby Marsh writes headlines. Press the lever for another one.</p>
</div>`,
css:`.stage{background:#0b3a35;color:#ffe3b0}
.kitchen{position:absolute;left:50%;bottom:min(0px,63vh - 38.64vw);width:max(100vw,min(87vh,174vw));aspect-ratio:2000/2300;transform:translateX(-50%);pointer-events:none}
.kitchen>img{position:absolute;inset:0;width:100%;height:100%}
.hot{opacity:0;transition:opacity 1.8s}
.on .hot{opacity:1;transition-duration:.6s}
.front{clip-path:polygon(24% 66.4%,76% 66.4%,76% 100%,24% 100%)}
.line{position:absolute;inset:5vh 0 auto;margin:0;padding:0 3vw;text-align:center;font:400 min(15.4vw,29vh)/.92 Caprasimo,serif;letter-spacing:-.035em;white-space:nowrap}
.show{display:block}
.show span{display:inline-block;white-space:nowrap}
.show i{display:inline-block;font-style:normal;color:#ffe3b0;transform-origin:50% 82%;text-shadow:0 .012em 0 #e6a95c,0 .024em 0 #d8934a,0 .036em 0 #b96f2f,0 .05em 0 #8d4d1c,0 .09em .06em #04201d99}
.read{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
b{position:absolute;left:28.4%;top:81%;font:400 clamp(20px,2.7vw,48px)/1 Caprasimo,serif;letter-spacing:-.02em;color:#fff8f2;text-shadow:0 1px 0 #a13d57,0 2px 3px #7a203a}
button{position:absolute;left:77%;top:71.6%;width:max(5%,48px);padding:14px 0;border:0;background:none;transform:translate(-50%,-50%);transition:top .5s cubic-bezier(.3,1.7,.5,1);cursor:pointer;pointer-events:auto;touch-action:manipulation}
button img{display:block;width:100%}
.down button{top:81.5%;transition:top .2s ease-in}
button:focus-visible{outline:3px solid #ffe3b0;outline-offset:2px;border-radius:12px}
.hint{position:absolute;left:clamp(16px,3.4vw,60px);bottom:clamp(16px,3vh,32px);margin:0;max-width:min(17em,20.8vw - 12px);font:400 clamp(17px,1.5vw,23px)/1.18 Caprasimo,serif}
.crumb{position:absolute;left:0;top:0;border-radius:40%;background:#c98743}
@media(max-width:700px){.kitchen{transform:translateX(-54.5%)}.kitchen:first-child{-webkit-mask:linear-gradient(#0000,#000 16%);mask:linear-gradient(#0000,#000 16%)}.line{top:7vh;font-size:min(27vw,17vh);line-height:.86}.show span{display:block}b{font-size:21px}}
@media(max-width:700px),(max-aspect-ratio:1/1){.hint{right:16px;max-width:none;text-align:center}}`,
js:`const lines=['Fresh work','Still warm','Well done','Butter me up'],read=$('.read'),show=$('.show'),front=$('.front'),lever=$('button')
const slot=.664 // how far down the picture the slot is
let turn=0,busy=false
const wait=ms=>new Promise(done=>setTimeout(done,ms))
const write=text=>{
  read.textContent=text;show.style.fontSize=innerWidth>700?Math.min(1,10.4/text.length)+'em':''
  show.replaceChildren(...text.split(' ').flatMap(word=>{const w=document.createElement('span');w.append(...[...word].map(c=>Object.assign(document.createElement('i'),{textContent:c})));return[w,' ']}))
  return $$('.show i')
}
// One letter on its way out of the slot, or back into it.
const fly=(letter,n,count,out)=>{
  const a=letter.getBoundingClientRect(),k=front.getBoundingClientRect(),spin=(n%2?1:-1)*(30+n*37%50),lift=a.height*(.34+n*29%20/60)
  const x=k.left+k.width*(.36+.28*(n+.5)/count)-a.left-a.width/2,y=k.top+k.height*slot+a.height*.24-a.top-a.height/2
  const steps=Array.from({length:37},(_,i)=>{
    const t=i/36*(out?1.24:1),up=Math.min(1,t/.6),fall=Math.min(1,Math.max(0,(t-.6)/.4)),land=Math.max(0,t-1)/.24,squash=Math.sin(Math.PI*land)*(1-land)*.5
    if(!out)return{transform:'translate('+x*t+'px,'+(y*t*t-Math.sin(Math.PI*Math.min(1,t*1.6))*a.height*.12)+'px) rotate('+-spin*t+'deg) scale('+(1-.66*t)+')'}
    return{transform:'translate('+x*(1-Math.min(1,t))**1.2+'px,'+(t<.6?y-(y+lift)*(1-(1-up)**2):-lift*(1-fall*fall))+'px) rotate('+spin*(1-Math.min(1,t))+'deg) scale('+(.34+.66*Math.min(1,t/.7))*(1+squash*.4)+','+(.34+.66*Math.min(1,t/.7))*(1-squash)+')'}
  })
  if(out)letter.animate([{color:'#ff6d1f'},{color:'#ff9a3d',offset:.35},{color:'#ffe3b0'}],{duration:3200,delay:n*45,fill:'backwards'})
  return letter.animate(steps,{duration:out?980:360,delay:n*(out?45:24),fill:'both'}).finished
}
const crumbs=()=>{
  const k=front.getBoundingClientRect(),s=stage.getBoundingClientRect()
  for(let n=0;n<22;n++){
    const c=Object.assign(document.createElement('i'),{className:'crumb'}),size=3+n*7%6,x=k.left-s.left+k.width*(.36+.28*(n*37%22)/22),y=k.top-s.top+k.height*slot,side=(n*53%22/11-1)*k.width*.16,high=k.width*(.09+n*31%22/22*.13)
    c.style.width=c.style.height=size+'px';stage.append(c)
    c.animate(Array.from({length:21},(_,i)=>{const t=i/20;return{transform:'translate('+(x+side*t)+'px,'+(y-high*4*t*(1-t)+k.width*.2*t*t)+'px) rotate('+t*600+'deg)',opacity:t<.8?1:5-5*t}}),{duration:900+n*23,fill:'both'}).finished.then(()=>c.remove())
  }
}
const begin=async()=>{
  if(busy)return
  busy=true
  const old=$$('.show i')
  if(calm){write(lines[turn++%lines.length]);busy=false;return}
  stage.classList.add('down')
  await Promise.all(old.map((l,n)=>fly(l,n,old.length,false)))
  const letters=write(lines[turn++%lines.length])
  for(const l of letters)l.style.opacity=0
  stage.classList.add('on');await wait(1050);stage.classList.remove('down')
  for(const l of letters)l.style.opacity=1
  crumbs();await Promise.all(letters.map((l,n)=>fly(l,n,letters.length,true)))
  stage.classList.remove('on');busy=false
}
lever.onclick=begin
if(calm)begin()`},
{id:'fight',name:'The fight poster',words:'boxing match pencil paper illustrator',begin:true,flow:true,shot:1.9,colour:'#d42a1e',
fonts:[['Archivo Extra Condensed','shared/fonts/archivo-extra-condensed-900.woff2',900],['Archivo Condensed','shared/fonts/archivo-condensed-850.woff2',850]],
from:['Niccolò Miranda','https://www.niccolomiranda.com/'],
use:'Turn a portfolio into a printed thing that flies in and lands on the table.',
see:'Once it has landed, the poster is the page: you can select the text and follow the link. Point at a fighter, or tap it, to see a punch.',
html:`<div class="stage"><div class="poster">
  <div class="top"><span>Tonight</span><span>Ada Okafor, illustrator</span><span>12 rounds, no rubber</span></div>
  <div class="ring">
    <img class="boxer" src="{{site}}openings/art/pencil.webp" alt="A pencil with boxing gloves"><img class="boxer" src="{{site}}openings/art/page.webp" alt="A blank sheet of paper with boxing gloves">
    <p class="name">The Pencil</p><p class="versus">v.</p><p class="name">Blank Page</p>
  </div>
  <div class="card">
    <p>Also on the card</p>
    <ul>
      <li><b>Oyster menu v. small print</b> <span>Won on points</span></li>
      <li><b>Picture book v. one bored child</b> <span>Won in round 3</span></li>
      <li><b>Bank logo v. the committee</b> <span>Draw, after 41 rounds</span></li>
      <li><b>Stamp v. the smallest brush</b> <span>Won by a hair</span></li>
    </ul>
    <p>Next fight: yours. <a href="mailto:ada@example.com">ada@example.com</a></p>
  </div>
</div></div>`,
css:`.stage{background:#14213d}
.poster{position:relative;background:#f7c62f;color:#14213d;transform-origin:50% 50vh;font:850 clamp(19px,1.9vw,30px)/1.1 "Archivo Condensed",sans-serif;text-transform:uppercase}
.poster p{margin:0}
.top{position:absolute;z-index:3;inset:clamp(14px,2.6vh,28px) clamp(16px,2.6vw,48px) auto;display:flex;justify-content:space-between;gap:16px}
.top span:last-child{color:#fff4d6}
.ring{position:relative;height:100vh;height:100svh;min-height:360px;overflow:hidden}
.ring::before{content:"";position:absolute;inset:0;background:#d42a1e;clip-path:polygon(59% 0,100% 0,100% 100%,45.6% 100%)}
.boxer{position:absolute;right:47%;bottom:calc(min(8.2vw,22vh) + 4vh);height:min(100% - min(8.2vw,22vh) - 4vh - 48px,44vw);width:auto;transform-origin:40% 100%}
.boxer+.boxer{right:auto;left:47%;transform-origin:60% 100%}
.name{position:absolute;z-index:2;left:clamp(14px,2.4vw,44px);bottom:clamp(8px,2vh,24px);font:900 min(10.3vw,27vh)/.78 "Archivo Extra Condensed",sans-serif;letter-spacing:-.02em;white-space:nowrap}
.versus+.name{left:auto;right:clamp(14px,2.4vw,44px);text-align:right;color:#fff4d6}
.versus{position:absolute;z-index:3;left:49%;top:69%;display:grid;place-items:center;width:min(18vw,27vh);aspect-ratio:1;transform:translate(-50%,-50%) rotate(-10deg);background:#fff4d6;color:#d42a1e;font:900 min(12.6vw,19vh)/1 "Archivo Extra Condensed",sans-serif;clip-path:polygon(50% 0,59% 17%,75% 7%,76% 25%,95% 24%,84% 40%,100% 50%,84% 60%,95% 76%,76% 75%,75% 93%,59% 83%,50% 100%,41% 83%,25% 93%,24% 75%,5% 76%,16% 60%,0 50%,16% 40%,5% 24%,24% 25%,25% 7%,41% 17%)}
.card{padding:clamp(44px,7vw,110px) clamp(16px,2.6vw,48px);background:#14213d;color:#fff4d6}
ul{margin:20px 0 clamp(36px,5vw,76px);padding:0;list-style:none;border-top:4px solid #f7c62f}
li{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 30px;padding:clamp(12px,1.5vw,22px) 0;border-bottom:4px solid #f7c62f}
li b{font:900 clamp(38px,6.2vw,112px)/.86 "Archivo Extra Condensed",sans-serif;letter-spacing:-.01em}
li span{color:#f7c62f}
a{color:#f7c62f;text-decoration-thickness:3px;text-underline-offset:5px;text-transform:none}
@media(max-aspect-ratio:1/1){.top span:not(:nth-child(2)){display:none}.ring::before{clip-path:polygon(0 55%,100% 45%,100% 100%,0 100%)}
.name{bottom:auto;top:clamp(46px,7.4vh,76px);font-size:min(21.4vw,13vh)}.versus+.name{top:auto;bottom:clamp(8px,2vh,24px)}
.boxer{right:auto;left:-1vw;bottom:auto;top:calc(clamp(46px,7.4vh,76px) + min(17.4vw,10.6vh) + 1vh);height:min(33%,70vw)}.boxer+.boxer{left:auto;right:-1vw;top:auto;bottom:calc(min(17.4vw,10.6vh) + 3.4vh)}
.versus{left:80%;top:46%;width:min(30vw,17vh);font-size:min(21vw,12vh)}}`,
js:`const poster=$('.poster'),boxers=$$('.boxer')
if(!calm)poster.style.visibility='hidden'
const begin=()=>{
  if(calm)return
  poster.style.visibility=''
  // It comes from far away, turns two and a half times and hits the table.
  poster.animate([{transform:'rotate(-900deg) scale(.012)'},{transform:'none'}],{duration:1300,easing:'cubic-bezier(.33,.1,.25,1)'}).finished
    .then(()=>stage.animate([0,-9,7,-4,2,0].map(y=>({transform:'translateY('+y+'px)'})),{duration:260}))
}
// Both keep moving on their feet while people can see them, and punch when you point at them.
const feet=[]
boxers.forEach((boxer,n)=>{
  const side=n?-1:1
  if(!calm)feet.push(boxer.animate([{transform:'none'},{transform:'translateY(-2.2%) rotate('+side*1.6+'deg)'}],{duration:430+n*70,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}))
  boxer.addEventListener('pointerenter',()=>calm||boxer.animate([{translate:'0'},{translate:side*-3+'% 0',offset:.25},{translate:side*17+'% -2%',offset:.5},{translate:'0'}],{duration:420,easing:'ease-out'}))
})
new IntersectionObserver(v=>feet.forEach(f=>v.at(-1).isIntersecting?f.play():f.pause())).observe(stage)`},
{id:'fluff',name:'No fluff',words:'vacuum cleaner hoover words developer',loop:true,again:true,shot:1.45,colour:'#8fcfe4',
fonts:[['Jost','shared/fonts/jost-var.woff2','100 900'],['Bagel Fat One','shared/fonts/bagel-fat-one-400.woff2',400]],
from:['Martin at Ollivere','https://ollivere.webflow.io/'],
use:'Say what you do in four words, and throw out the others while people watch.',
see:'Every swallowed letter goes down the hose as a lump. Press the machine and it gives the words back.',
html:`<div class="stage">
  <img class="back" src="{{site}}openings/art/mouth-back.webp" alt="">
  <p>I make <s>really</s><br>good <s>and nice</s><br>websites.</p>
  <button type="button" aria-label="Give the words back, or eat them again"><img src="{{site}}openings/art/vacuum.webp" alt="A red vacuum cleaner"></button>
  <canvas aria-hidden="true"></canvas>
  <img class="front" src="{{site}}openings/art/mouth-front.webp" alt="">
  <span class="who">Theo Lind<br>web developer</span>
</div>`,
css:`.stage{background:#bfe3f0;color:#0d2440}
.stage>*{position:absolute}
p{left:clamp(16px,4vw,72px);top:clamp(20px,6vh,64px);margin:0;font:800 min(13.4vw,22.5vh)/.96 Jost,sans-serif;letter-spacing:-.055em;white-space:nowrap}
s{display:inline-block;margin-left:.04em;text-decoration:none;font-family:"Bagel Fat One",sans-serif;font-weight:400;letter-spacing:-.02em;color:#fff;text-shadow:0 0 .05em #fff,.03em .03em .07em #fff,-.03em -.02em .07em #fff,0 .05em .09em #6fb3cc}
s i{display:inline-block;font-style:normal;white-space:pre;will-change:transform}
canvas{inset:0;width:100%;height:100%;pointer-events:none}
.back,.front{left:0;top:0;width:32vw;pointer-events:none;will-change:transform}
button{right:-1vw;bottom:-1.5vh;width:min(40vw,62vh);padding:0;border:0;background:none;cursor:pointer;transform-origin:50% 92%}
button img{display:block;width:100%;aspect-ratio:6/5}
button:focus-visible{outline:4px solid #0d2440;outline-offset:-8px;border-radius:40px}
.who{left:clamp(16px,4.3vw,78px);bottom:clamp(18px,4vh,40px);font:700 clamp(18px,1.7vw,26px)/1.15 Jost,sans-serif;letter-spacing:-.02em}
@media(max-width:700px){p{top:8vh;font-size:min(17.2vw,13vh)}s{font-size:.78em}button{right:-9vw;width:88vw}}`,
js:`const line=$('p'),back=$('.back'),front=$('.front'),machine=$('button'),canvas=$('canvas'),pen=canvas.getContext('2d'),ring=new Image()
ring.src='{{site}}openings/art/ring.webp'
const words=$$('s').map(word=>{word.setAttribute('aria-hidden','true');const letters=[...word.textContent].map(c=>Object.assign(document.createElement('i'),{textContent:c}));word.replaceChildren(...letters);return letters})
// One clock runs the whole thing, so the machine can also run backwards.
const smooth=t=>t*t*(3-2*t),between=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)))
let clock=0,goal=99,shown=-1,end=0,letters=[],stops=[],w=0,h=0,em=100,wide=300,port={},body=1
const size=()=>{
  for(const l of words.flat())l.style.transform=''
  const s=stage.getBoundingClientRect(),dense=Math.min(2,devicePixelRatio||1)
  w=stage.clientWidth;h=stage.clientHeight;em=parseFloat(getComputedStyle(line).fontSize);wide=em*2.15;body=machine.offsetWidth
  canvas.width=w*dense;canvas.height=h*dense;pen.setTransform(dense,0,0,dense,0,0);front.style.width=back.style.width=wide+'px'
  port={x:machine.offsetLeft+body*.177,y:machine.offsetTop+machine.offsetHeight*.498}
  // where the mouth is, and when
  const rest=w>h?{x:Math.max(w*.16,port.x-em*2.6),y:h-wide*.3}:{x:w*.2,y:machine.offsetTop-em*.9};let t=.5
  stops=[{t:0,...rest},{t,...rest}];letters=[]
  for(const word of words){
    const boxes=word.map(l=>{const b=l.getBoundingClientRect();return{l,x:b.left-s.left+b.width/2,y:b.top-s.top+b.height/2,half:b.width/2}}).reverse(),y=boxes[0].y
    t+=.62;stops.push({t,x:boxes[0].x+boxes[0].half+em*.42,y})
    boxes.forEach((b,n)=>letters.push({...b,t:t+.06+n*.13}))
    t+=boxes.length*.13;stops.push({t,x:boxes[boxes.length-1].x+em*.12,y})
  }
  t+=.75;stops.push({t,...rest});end=t+.9;goal=goal>0?end:0;shown=-1
  if(calm)clock=goal
}
const mouth=c=>{const n=stops.findIndex(s=>s.t>=c);if(n<1)return stops[n?stops.length-1:0];const a=stops[n-1],b=stops[n],u=smooth(between(c,a.t,b.t));return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u-Math.sin(Math.PI*u)*Math.abs(b.y-a.y)*.12}}
const draw=(dt,t)=>{
  clock+=Math.min(dt,Math.max(-dt*2.4,goal-clock))
  if(clock===shown)return
  shown=clock
  const m=mouth(clock),busy=clock>.3&&clock<end-.7?1:0,shake=busy*Math.sin(t*90)*em*.006
  for(const part of [back,front])part.style.transform='translate('+(m.x-wide*.247)+'px,'+(m.y-wide*.37+shake)+'px)'
  for(const l of letters){
    const u=between(clock,l.t,l.t+.24),e=u*u,to=mouth(l.t+.24),near=busy*Math.max(0,1-Math.abs(l.x+l.half-m.x)/em/1.4)*(Math.abs(l.y-m.y)<em*.4)
    l.l.style.transform='translate('+((to.x+em*.5-l.x)*e+near*Math.sin(t*70+l.x)*em*.012)+'px,'+(to.y-l.y)*e+'px) scale('+(1-.75*e)*(1+Math.sin(Math.PI*u)*.5)+','+(1-.8*e)+')';l.l.style.visibility=u<1?'visible':'hidden'
  }
  // The hose is one ring, drawn over and over along a curve. It swings wider when it has to come back from the right, and a lump makes the rings bigger.
  const from={x:m.x+wide*.545,y:m.y-wide*.044+shake},far=Math.hypot(port.x-from.x,port.y-from.y),pull=far*.5+em*.5*between(far/em,1.2,3.2),right=Math.min(1,Math.max(0,(from.x-port.x)/pull+.5)),lumps=letters.map(l=>(clock-l.t-.2)/.85).filter(s=>s>0&&s<1.05)
  const c1={x:from.x+pull*(1.05+.55*right),y:from.y},c2={x:port.x-pull,y:port.y-pull*(.1+.75*right)},at=u=>{const v=1-u;return[v*v*v*from.x+3*v*v*u*c1.x+3*v*u*u*c2.x+u*u*u*port.x,v*v*v*from.y+3*v*v*u*c1.y+3*v*u*u*c2.y+u*u*u*port.y]}
  pen.clearRect(0,0,w,h)
  if(ring.naturalWidth)for(let u=0,step=0;u<1&&step<400;step++){
    const [x,y]=at(u),[nx,ny]=at(u+.004),long=Math.hypot(nx-x,ny-y)/.004,thick=(wide*.227+(body*.2-wide*.227)*u)/.83*(1+.42*lumps.reduce((s,l)=>s+Math.exp(-(((u-l)/.045)**2)),0))
    pen.save();pen.translate(x,y);pen.rotate(Math.atan2(ny-y,nx-x));pen.drawImage(ring,-thick/3,-thick/2,thick/1.5,thick);pen.restore()
    u+=wide*.05/Math.max(long,1)
  }
  const gulp=letters.reduce((s,l)=>s+Math.exp(-(((clock-l.t-1.1)/.07)**2)),0)
  machine.style.transform='translateY('+shake*.6+'px) scale('+(1+gulp*.035)+','+(1+gulp*.055)+')'
}
machine.onclick=()=>{goal=goal>0?0:end;if(calm){clock=goal;draw(0,0)}}
ring.onload=()=>{shown=-1;if(calm)draw(0,0)}
root.replay=()=>{clock=0;goal=end}`},
{id:'wash',name:'Through the washing machine',words:'laundry sock sea island',screens:4.4,rest:0,shot:.42,colour:'#ff7a1a',
fonts:[['Shrikhand','shared/fonts/shrikhand-400.woff2',400]],
from:['Danilo De Marco','https://www.danilodemarco.com/'],
use:'Lead from your first line into another world, with one long push.',
see:'The door is a real hole, so the sea is there from the start. The words sit on the wall and fly past you with it.',
html:`<div class="stage">
  <img class="sea" src="{{site}}openings/art/sea.webp" alt="A striped sock on a pole, blowing in the wind on a tiny island">
  <div class="machine"><img src="{{site}}openings/art/washer.webp" width="1275" height="1700" alt="A washing machine with one sock on top"><p>Every machine</p><p>eats one sock.</p></div>
  <div class="wall"></div>
  <p class="end">So this is where they go.</p>
</div>`,
css:`.stage{background:#ff7a1a}
.sea{position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover;object-position:58% 40%}
.wall{position:absolute;z-index:1;inset:0;background:#ff7a1a;-webkit-mask:radial-gradient(circle at var(--x) var(--y),#0000 var(--r),#000 calc(var(--r) + 1px));mask:radial-gradient(circle at var(--x) var(--y),#0000 var(--r),#000 calc(var(--r) + 1px))}
.machine{position:absolute;z-index:2;left:0;top:0;transform-origin:50% 61.09%;will-change:transform}
.machine img{display:block;width:100%;height:auto}
.machine p{position:absolute;top:38%;right:91%;margin:0;width:4.4em;text-align:right;font:400 min(16vh,11.2vw - 6.3vh - 4px)/.92 Shrikhand,serif;letter-spacing:-.02em;color:#10204a}
.machine p+p{right:auto;left:91%;width:3.2em;text-align:left}
.end{position:absolute;inset:7vh 0 auto;margin:0;padding:0 5vw;text-align:center;font:400 min(7.3vw,18vh)/.94 Shrikhand,serif;letter-spacing:-.02em;color:#10204a;text-wrap:balance}
@media(max-width:900px),(max-aspect-ratio:1/1){.machine p,.machine p+p{top:auto;left:50%;right:auto;bottom:calc(98% + .86em);width:auto;transform:translateX(-50%);white-space:nowrap;text-align:center;font-size:min(12.7vw,9.4vh)}.machine p+p{bottom:98%}.end{top:5vh;font-size:min(15.4vw,8.4vh)}}`,
js:`const machine=$('.machine'),wall=$('.wall'),sea=$('.sea'),end=$('.end'),tall=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)')
const paint=p=>{
  const w=stage.clientWidth,h=stage.clientHeight,small=tall.matches,wide=Math.min(h*(small?.6:.9)*.75,w*.86),t=Math.min(1,p/.72)
  // The door grows by the same share at every step, until it is wider than the screen.
  const last=Math.hypot(w,h)*.54/(wide*.25),scale=last**(t**1.25),slide=Math.min(1,t*1.5),soft=slide*slide*(3-2*slide)
  const x=w/2,y=h*(small?.62:.565)*(1-soft)+h*.5*soft
  machine.style.width=wide+'px'
  machine.style.transform='translate('+(x-wide/2)+'px,'+(y-wide*4/3*.6109)+'px) scale('+scale+')'
  machine.style.visibility=wall.style.visibility=t<1?'visible':'hidden'
  wall.style.setProperty('--x',x+'px');wall.style.setProperty('--y',y+'px');wall.style.setProperty('--r',wide*.27*scale+'px')
  sea.style.transform='rotate('+Math.sin(p*9)*2.6*(1-p)+'deg) scale('+(1.16-.14*p)+')'
  const up=Math.min(1,Math.max(0,(p-.66)/.2));end.style.transform='translateY('+(1-up)**3*-60+'vh)'
}`},
{id:'strips',name:'Cut up a face',words:'portrait glitch painting Dürer camera',loop:true,shot:2.1,colour:'#1a0f0a',
fonts:[['Grenze Gotisch','shared/fonts/grenze-gotisch-800.woff2',800]],
from:['Unknown Reality Studio','https://unknownrealityarchive.com/?content=FregmentedFace'],
use:'Put your own face first without the stiff portrait.',
see:'The face is whole for a moment between two cuts, so people know who it is. The picture from the camera stays in the browser.',
html:`<div class="stage">
  <img src="{{site}}openings/art/durer.webp" alt="The portrait Albrecht D&uuml;rer painted of himself">
  <canvas aria-hidden="true"></canvas>
  <p>Albrecht D&uuml;rer <span>Never saw a rhino. Drew one anyway.</span></p>
  <button type="button">Use my camera</button>
</div>`,
css:`.stage{background:#120b08;color:#ffe9cf;touch-action:pan-y pinch-zoom}
canvas,img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}
p{position:absolute;left:clamp(16px,3.6vw,64px);bottom:clamp(20px,4vh,44px);margin:0;font:800 min(16vw,29vh)/.78 "Grenze Gotisch",serif;letter-spacing:-.02em;pointer-events:none;text-shadow:0 0 .3em #120b08}
p span{display:block;margin-top:.34em;font-size:.31em;line-height:1;letter-spacing:0}
button{position:absolute;right:clamp(16px,3.6vw,64px);top:clamp(18px,4vh,40px);min-height:48px;padding:0 20px 3px;border:0;background:#ff4d2e;color:#120b08;font:800 23px/1 "Grenze Gotisch",serif;cursor:pointer}
button:hover{background:#ffe9cf}
button:focus-visible{outline:3px solid #ffe9cf;outline-offset:4px}
@media(max-width:700px){p{font-size:min(25vw,18vh)}p span{font-size:.33em}}`,
js:`const canvas=$('canvas'),pen=canvas.getContext('2d'),middle=document.createElement('canvas'),knife=middle.getContext('2d'),face=$('img'),film=document.createElement('video'),button=$('button'),[name,note]=[$('p').firstChild,$('p span')]
film.muted=film.playsInline=true
let source=face,w=0,h=0,hand=null,stream=null
// Strips of uneven width, as a start and a size between 0 and 1.
const strips=(count,seed)=>{const parts=Array.from({length:count},(_,n)=>1.15+Math.sin(n*seed+1)),sum=parts.reduce((a,b)=>a+b);let at=0;return parts.map(p=>{const s={at,size:p/sum,now:0};at+=p/sum;return s})}
const upright=strips(17,2.4),flat=strips(10,4.4),chance=n=>(Math.sin(n*127.1)*43758.5453%1+1)%1*2-1
const size=()=>{const dense=Math.min(2,devicePixelRatio||1);w=canvas.width=middle.width=stage.clientWidth*dense;h=canvas.height=middle.height=stage.clientHeight*dense}
const draw=(dt,t)=>{
  const sw=source.videoWidth||source.naturalWidth,sh=source.videoHeight||source.naturalHeight,k=Math.max(w/sw,h/sh)
  if(!sw)return
  // Four beats: whole, cut upright, cut both ways, cut flat.
  const beat=calm?0:Math.floor(t/1.25),kind=beat%4,used=hand&&t-hand.t<1.6,ease=1-Math.exp(-dt*(used?14:10))
  upright.forEach((s,n)=>{const goal=calm?0:used?Math.exp(-(((s.at+s.size/2-hand.x)/.17)**2))*(hand.y-.5)*1.3:kind===1||kind===2?chance(n+beat*31)*(n%3?.2:.62):0;s.now+=(goal-s.now)*ease})
  flat.forEach((s,n)=>{const goal=calm?0:used?Math.exp(-(((s.at+s.size/2-hand.y)/.14)**2))*(hand.x-.5)*.9:kind===3||kind===2?chance(n*7+beat*17)*(n%2?.1:.34):0;s.now+=(goal-s.now)*ease})
  knife.setTransform(source===film?-1:1,0,0,1,source===film?w:0,0)
  for(const s of upright){
    const x=s.at*w,wide=Math.min(s.size*w+1,w-x),down=((s.now*h)%h+h)%h
    for(const y of [down,down-h])if(y<h&&y>-h)knife.drawImage(source,(x-(w-sw*k)/2)/k,(sh*k-h)*.4/k,wide/k,h/k,x,y,wide,h)
  }
  pen.fillStyle='#ff4d2e';pen.fillRect(0,0,w,h)
  for(const s of flat){const y=s.at*h,high=Math.min(s.size*h+1,h-y);pen.drawImage(middle,0,y,w,high,s.now*w,y,w,high)}
}
const point=e=>{const b=stage.getBoundingClientRect();hand={x:(e.clientX-b.left)/b.width,y:(e.clientY-b.top)/b.height,t:performance.now()/1000}}
stage.addEventListener('pointermove',point);stage.addEventListener('pointerdown',point)
face.onload=()=>{if(calm)draw(9,0)}
// The camera only runs while people look at this. It stops when they scroll on or open another tab.
const words=[name.data,note.textContent];let asking=false,seen=true
const back=()=>{stream?.getTracks().forEach(track=>track.stop());stream=null;source=face;[name.data,note.textContent]=words;button.textContent='Use my camera';if(calm)draw(9,0)}
const leave=()=>{if(stream&&!asking&&(!seen||document.hidden))back()}
const mirror=()=>{if(stream){draw(9,0);requestAnimationFrame(mirror)}}
button.onclick=async()=>{
  if(asking)return
  if(stream)return back()
  asking=true
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}});film.srcObject=stream;await film.play();source=film
    name.data='You, right now ';note.textContent='Never drew a rhino. There is still time.';button.textContent='Stop the camera'
    if(calm)mirror()
  }catch{back();button.textContent='No camera here'}
  asking=false;leave()
}
new IntersectionObserver(v=>{seen=v.at(-1).isIntersecting;leave()}).observe(stage)
document.addEventListener('visibilitychange',leave)`},
{id:'arcade',name:'Press start',words:'game joystick buttons display',begin:true,shot:1.6,colour:'#ff8fb1',
fonts:[['Doto','backgrounds/fonts/doto-900.woff2',900],['Rowdies','shared/fonts/rowdies-700.woff2',700]],
from:['Thibaut Crépelle','https://www.thibaut.cool/'],
use:'Turn a menu into something people want to press.',
see:'The stick leans to your pointer. The arrow keys move between the buttons, and the last one you pressed stays lit.',
html:`<div class="stage">
  <p class="display"><span class="read" role="status">Player 1: Mira Lobo</span><span class="show" aria-hidden="true">Player 1: Mira Lobo</span></p>
  <div class="stick" aria-hidden="true"></div>
  <div class="keys">
    <button type="button" data-colour="red" data-say="9 games. 2 good ones.">Games</button>
    <button type="button" data-colour="yellow" data-say="Left-handed. Likes rain.">About</button>
    <button type="button" data-colour="blue" data-say="mira@ example.com">Mail</button>
    <button type="button" data-colour="green" data-say="All sold. More in May.">Shop</button>
    <button type="button" data-colour="black" data-say="High score: her mum">Scores</button>
    <button type="button" data-colour="white" data-say="Player 1: Mira Lobo">Start</button>
  </div>
</div>`,
css:`.stage{display:grid;grid-template:minmax(0,.74fr) minmax(0,1fr)/minmax(0,.76fr) minmax(0,1fr);gap:0 2vw;padding:clamp(16px,2.6vw,44px);background:#ff8fb1;color:#2a0714;user-select:none;-webkit-user-select:none}
.display{grid-column:1/-1;display:grid;align-content:center;margin:0;padding:0 .3em;border-radius:clamp(16px,2vw,34px);background:radial-gradient(circle,#33210d 34%,#0000 38%) 0 0/9px 9px #150c05;box-shadow:inset 0 0 0 clamp(5px,.6vw,10px) #2a0714,inset 0 10px 40px #000,0 3px 0 #ffc3d6;text-align:center;text-wrap:balance;font:900 min(11.6vw,18vh)/.92 Doto,monospace;letter-spacing:-.04em;text-transform:uppercase;color:#ffb21c;text-shadow:0 0 .18em #ff7a00aa}
.show span{color:#0000;text-shadow:none}
.read{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.stick{position:relative;justify-self:center;align-self:center;width:min(74vh,46vw);aspect-ratio:1;margin:-14vh -4vw -16vh;pointer-events:none}
.stick img,button img{position:absolute;inset:0;width:100%;height:100%;visibility:hidden}
.keys{display:grid;grid-template-columns:repeat(3,1fr);gap:0 1vw;align-content:center;justify-items:center}
.keys button:nth-child(3n+2){margin-top:-3vh;margin-bottom:3vh}
button{position:relative;width:min(16vw,22.4vh);aspect-ratio:1/1.12;padding:0;border:0;background:none;color:inherit;font:700 clamp(17px,1.7vw,27px)/1 Rowdies,sans-serif;display:grid;align-items:end;justify-items:center;cursor:pointer;touch-action:manipulation}
button img{inset:-14% -14% auto;width:128%;height:auto}
button:focus-visible{outline:4px solid #2a0714;outline-offset:2px;border-radius:24px}
@media(max-width:800px){.stage{grid-template:minmax(0,.62fr) auto minmax(0,.8fr)/minmax(0,1fr);padding:14px}.display{font-size:min(15.4vw,9vh)}.keys{gap:10px 4px;padding-top:26px}button{width:min(28vw,14vh);font-size:18px}.stick{grid-row:3;width:min(76vw,46vh);margin:-4vh 0 -10vh}}`,
js:`const read=$('.read'),show=$('.show'),stick=$('.stick'),keys=$$('button'),add=(box,name)=>{const i=new Image();i.alt='';i.loading='lazy';i.src='{{site}}openings/art/'+name+'.webp';box.append(i);return i}
// 0 stands up, 1 to 8 lean half way and 9 to 16 all the way, round from the right.
const poses=Array.from({length:17},(_,n)=>add(stick,'stick'+String(n).padStart(2,'0')))
let pose=-1,typing=0
const lean=(x,y)=>{
  const far=Math.hypot(x,y),n=far<.2?0:(Math.round(Math.atan2(-y,x)/Math.PI*4)+8)%8+(far<.55?1:9)
  if(n!==pose)poses.forEach((img,i)=>img.style.visibility=i===n?'visible':'hidden')
  pose=n
}
const caps=keys.map(key=>['up','lit','down'].map(state=>add(key,key.dataset.colour+'-'+state)))
let lit=5,held=-1,over=-1
const light=()=>caps.forEach((set,n)=>set.forEach((img,i)=>img.style.visibility=i===(held===n?2:n===lit||n===over?1:0)?'visible':'hidden'))
const say=text=>{
  clearInterval(typing);read.textContent=text
  if(calm){show.textContent=text;return}
  // What is still to come is there already, but clear, so no word jumps to the next row.
  let n=0;const rest=document.createElement('span')
  typing=setInterval(()=>{rest.textContent=text.slice(++n);show.replaceChildren(text.slice(0,n),rest);if(n>=text.length)clearInterval(typing)},34)
}
const toKey=n=>{const a=stick.getBoundingClientRect(),b=keys[n].getBoundingClientRect(),x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2,far=Math.hypot(x,y);lean(x/far,y/far)}
keys.forEach((key,n)=>{
  key.onpointerenter=()=>{over=n;light()};key.onpointerleave=()=>{over=held=-1;light()}
  key.onpointerdown=()=>{held=n;light();toKey(n)};key.onpointerup=()=>{held=-1;light()}
  key.onclick=()=>{lit=n;light();toKey(n);say(key.dataset.say)}
  key.onkeydown=e=>{
    const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:3,ArrowUp:-3}[e.key]
    if(step&&keys[n+step]){e.preventDefault();keys[n+step].focus();lean(step%3,step%3?0:Math.sign(step))}
    if(e.key==='Enter'||e.key===' '){held=n;light();setTimeout(()=>{held=-1;light()},140)}
  }
})
stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=stick.getBoundingClientRect();lean((e.clientX-b.left-b.width/2)/b.width/1.1,(e.clientY-b.top-b.height*.55)/b.height/1.1)})
stage.addEventListener('pointerleave',()=>lean(0,0))
lean(0,0);light()
const begin=()=>{lit=5;light();say(keys[5].dataset.say)}`},
{id:'table',name:'Everything on the table',words:'posters drag endless canvas designer',loop:true,shot:1,colour:'#f2e205',
fonts:[['Dela Gothic One','shared/fonts/dela-gothic-one-400.woff2',400]],
from:['2xA','https://2xa.studio/'],
use:'Show a lot of work at once and let people dig through it.',
see:'Some of the work lies under the words and some on top, and the top layer moves faster. The table has no edge in any direction.',
html:`<div class="stage" tabindex="0" role="group" aria-label="A table full of work. Drag it, or use the arrow keys.">
  <div class="low">
    <img data-x="4" data-y="6" data-wide="21" src="{{site}}openings/art/work-cherry.webp" alt="Poster with a cherry">
    <img data-x="52" data-y="2" data-wide="33" src="{{site}}openings/art/work-corvid.webp" alt="Car website">
    <img data-x="104" data-y="18" data-wide="22" src="{{site}}openings/art/work-maansteen.webp" alt="Poster with a stone">
    <img data-x="28" data-y="44" data-wide="33" src="{{site}}openings/art/work-seat.webp" alt="Noodle bar website">
    <img data-x="76" data-y="58" data-wide="21" src="{{site}}openings/art/work-yudachi.webp" alt="Poster with rain">
    <img data-x="118" data-y="72" data-wide="33" src="{{site}}openings/art/work-late.webp" alt="Candle website">
    <img data-x="6" data-y="82" data-wide="30" src="{{site}}openings/art/work-stub.webp" alt="Receipt website">
    <img data-x="43" data-y="90" data-wide="30" src="{{site}}openings/art/work-crease.webp" alt="Paper folding website">
    <img data-x="118" data-y="99" data-wide="30" src="{{site}}openings/art/work-tray.webp" alt="Slide projector website">
    <img data-x="81" data-y="96" data-wide="27" src="{{site}}openings/art/work-pip.webp" alt="Orange drink website">
    <img data-x="128" data-y="20" data-wide="24" src="{{site}}openings/art/work-lane.webp" alt="Swimming pool website">
  </div>
  <p>Everything<br>I made<br>this year</p>
  <div class="high">
    <img data-x="82" data-y="8" data-wide="27" src="{{site}}openings/art/work-clack.webp" alt="Keyboard website">
    <img data-x="10" data-y="50" data-wide="17" src="{{site}}openings/art/work-thousandth.webp" alt="Poster with a drop of milk">
    <img data-x="66" data-y="40" data-wide="24" src="{{site}}openings/art/work-offset.webp" alt="Festival website">
    <img data-x="122" data-y="46" data-wide="27" src="{{site}}openings/art/work-nobody.webp" alt="Coat website">
    <img data-x="44" data-y="78" data-wide="25" src="{{site}}openings/art/work-card.webp" alt="Wedding website">
    <img data-x="98" data-y="80" data-wide="25" src="{{site}}openings/art/work-larch.webp" alt="Children's clinic website">
    <img data-x="27" data-y="14" data-wide="25" src="{{site}}openings/art/work-north.webp" alt="Illustration studio website">
  </div>
</div>`,
css:`.stage{background:#f2e205;color:#17150c;cursor:grab;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}
.stage:active{cursor:grabbing}
.stage:focus-visible{outline:5px solid #17150c;outline-offset:-5px}
.low,.high{position:absolute;inset:0;pointer-events:none}
img{position:absolute;left:0;top:0;height:auto;will-change:transform;box-shadow:0 2px 5px #17150c40}
.high img{box-shadow:0 1.6vw 3.4vw #17150c59}
p{position:absolute;inset:0;display:grid;place-content:center;margin:0;text-align:center;pointer-events:none;font:400 min(14.4vw,27vh)/.94 "Dela Gothic One",sans-serif;letter-spacing:-.05em}
@media(max-width:700px){p{font-size:14.8vw}}
@media(prefers-reduced-motion:reduce){p{z-index:1}}`,
js:`const cards=$$('img').map(img=>({img,x:+img.dataset.x,y:+img.dataset.y,wide:+img.dataset.wide,speed:img.parentNode.className==='high'?1.45:1}))
// The table is 150 by 116 units and repeats. A unit is a hundredth of the screen, or more when the screen is tall.
let w=0,h=0,unit=1,x=0,y=0,vx=-34,vy=-15,held=null,idle=0
const size=()=>{w=stage.clientWidth;h=stage.clientHeight;unit=Math.max(w/100,h/72);for(const c of cards)c.img.style.width=c.wide*unit+'px'}
const around=(n,size)=>(n%size+size)%size
const draw=dt=>{
  if(!held){
    idle+=dt;const drift=calm?0:Math.min(1,idle/2),slow=Math.exp(-dt*2.2)
    vx=vx*slow+(1-slow)*-34*drift;vy=vy*slow+(1-slow)*-15*drift;x+=vx*dt;y+=vy*dt
  }
  for(const c of cards)c.img.style.transform='translate('+(around(c.x*unit+x*c.speed,150*unit)-36*unit)+'px,'+(around(c.y*unit+y*c.speed,116*unit)-36*unit)+'px)'
}
stage.addEventListener('pointerdown',e=>{held={x:e.clientX,y:e.clientY,t:e.timeStamp};vx=vy=0;stage.setPointerCapture(e.pointerId)})
stage.addEventListener('pointermove',e=>{
  if(!e.buttons)held=null
  if(!held)return
  const dx=e.clientX-held.x,dy=e.clientY-held.y,dt=Math.max(.008,(e.timeStamp-held.t)/1000);x+=dx;y+=dy;vx+=(dx/dt-vx)*.4;vy+=(dy/dt-vy)*.4;held={x:e.clientX,y:e.clientY,t:e.timeStamp};if(calm)draw(0)
})
for(const type of ['pointerup','pointercancel'])stage.addEventListener(type,()=>{held=null;idle=0;if(calm)vx=vy=0})
stage.addEventListener('keydown',e=>{const to={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!to)return;e.preventDefault();idle=0;if(calm){x+=to[0]*w*.2;y+=to[1]*h*.2;draw(0)}else{vx=to[0]*w*.9;vy=to[1]*h*.9}})`},
{id:'pots',name:'Frames that fit',words:'pottery ceramics vase mug bowl shop products',flow:true,pass:true,shot:.21,colour:'#f1e6d2',
fonts:[['Gloock','backgrounds/fonts/gloock-400.woff2',400]],
from:['Simon Dupety and Joffrey Spitzer','https://bulbs.simondupety.com/'],
use:'Show a few products one after the other, each with its own character.',
see:'Every frame starts as a plain rectangle and takes the outline of what is in it as you scroll.',
html:`<div class="stage">
  <p class="head">Pots with opinions</p>
  <figure><img data-shape="tulip" src="{{site}}openings/art/pot-tulip.webp" width="960" height="1200" alt="A red vase with one orange tulip"><figcaption>Stands up straight. Judges the flowers.</figcaption></figure>
  <figure><img data-shape="monday" src="{{site}}openings/art/pot-monday.webp" width="960" height="1200" alt="A very large pink mug, dark at the bottom"><figcaption>The Monday mug. Holds until eleven.</figcaption></figure>
  <figure><img data-shape="keys" src="{{site}}openings/art/pot-keys.webp" width="960" height="1200" alt="A yellow bowl with one old key in it"><figcaption>Keeps your keys. Hides one a month.</figcaption></figure>
  <figure><img data-shape="twins" src="{{site}}openings/art/pot-twins.webp" width="960" height="1200" alt="A green pot grown together with a pink one"><figcaption>Were two pots. Got on too well.</figcaption></figure>
  <figure><img data-shape="orange" src="{{site}}openings/art/pot-orange.webp" width="960" height="1200" alt="A dark dish on a red foot, with one orange on it"><figcaption>Fits one orange. That was the plan.</figcaption></figure>
  <p class="foot">Pilar Ossa makes five pots a week and talks to all of them.</p>
</div>`,
css:`.stage{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 1.5vw;padding:clamp(30px,6vh,70px) clamp(16px,3.6vw,64px) clamp(60px,9vw,150px);background:#f1e6d2;color:#2b1810;font:400 clamp(22px,2.5vw,42px)/1.08 Gloock,serif;letter-spacing:-.025em}
.head{grid-column:1/-1;margin:0 0 clamp(30px,6vh,80px);font-size:min(16.6vw,46vh);line-height:.86;letter-spacing:-.055em;text-wrap:balance}
figure{grid-column:1/span 5;margin:0}
figure:nth-of-type(2){grid-column:7/span 6;margin-top:22vh}
figure:nth-of-type(3){grid-column:1/span 6;margin-top:-6vh}
figure:nth-of-type(4){grid-column:9/span 4;margin-top:12vh}
figure:nth-of-type(5){grid-column:3/span 5;margin-top:9vh}
img{display:block;width:100%;height:auto}
figcaption{max-width:12em;margin-top:.5em;text-wrap:balance}
.foot{grid-column:9/-1;align-self:end;margin:12vh 0 0}
@media(max-width:700px){.head{font-size:24vw}figure:nth-of-type(n){grid-column:1/span 10;margin-top:9vh}figure:nth-of-type(even){grid-column:3/-1}figure:first-of-type{margin-top:0}.foot{grid-column:1/-1}}`,
js:`// The outline of every pot, as points in hundredths of the picture.
const shapes={
  tulip:'59.8,3.9 65.2,4.1 69.5,6.4 70.4,10.6 69.1,14.8 66.5,18.6 62.9,21.8 61,25.8 59.8,30.1 58.8,34.3 59,38.5 61.8,42.2 61.2,46.4 60.8,50.7 61.2,55 62.5,59.2 65.7,62.7 69.7,65.6 73.2,68.9 76.2,72.5 78.3,76.4 79.2,80.7 78.7,85 76.9,89.1 74.3,92.9 70.9,96.2 66.6,98.8 61.5,99.8 56,99.8 50.6,99.8 45.2,99.8 39.9,99.6 35.2,97.4 31.4,94.3 28.5,90.7 26.3,86.7 25.3,82.5 25.6,78.2 27.1,74.1 29.9,70.3 33.2,66.9 37,63.9 40.8,60.8 42.8,56.8 43.5,52.5 43.5,48.2 42.5,43.9 41.1,39.8 38.4,36 35.8,32.2 33.8,28.2 35.1,24.4 39.6,26.1 42.3,29.8 45,33.6 47.8,37.3 51.3,35.6 52.1,31.3 53.2,27.1 54.6,22.9 55.1,18.7 53.7,14.5 53.6,10.2 55.3,6.1',
  monday:'13.8,25.9 18,25.8 22.2,25.8 26.4,25.8 30.6,25.8 34.8,25.8 39,25.8 43.2,25.8 47.4,25.8 51.7,25.8 55.9,25.8 60.1,25.8 64.3,25.9 68.2,27 70.3,29.8 73.3,31.9 77.4,32.5 81.3,33.7 84.8,35.6 87.5,38.2 89.6,41.1 90.9,44.3 91.4,47.7 91.3,51 90.5,54.3 89.1,57.5 87.2,60.5 84.9,63.3 82,65.8 78.6,67.8 74.9,69.3 70.9,70.4 68.9,73.3 67.9,76.5 65.6,79.3 62.1,81.1 58,82 53.8,82.5 49.7,82.8 45.5,83 41.3,83.2 37,83.2 32.8,83 28.6,82.9 24.4,82.6 20.3,82.1 16.2,81.2 12.6,79.5 10.3,76.7 9.2,73.5 8.6,70.1 8.2,66.8 7.9,63.4 7.5,60.1 7.5,56.7 7.3,53.4 7.3,50 7.3,46.6 7.3,43.2 7.3,39.9 7.5,36.5 7.7,33.2 7.7,29.8 9.8,27',
  keys:'39.8,32.9 43.5,33.2 46.8,34.4 50.4,35 54,34.3 57.7,33.6 61.3,32.9 65,33.1 67.5,35.1 69.3,37.6 73,38 76.7,38.2 80.4,38.2 84.1,38.3 87.8,38.4 91.5,38.7 94.9,39.9 96.7,42.4 96.6,45.4 95.5,48.2 93.9,50.9 92,53.5 89.8,55.9 87.4,58.1 84.6,60.1 81.6,61.9 78.4,63.4 75.1,64.9 71.9,66.3 68.6,67.7 65.8,69.7 63.8,72.2 60.7,73.7 57.1,74.3 53.3,74.5 49.6,74.5 45.9,74.5 42.2,74.3 38.6,73.6 35.6,71.8 33.6,69.3 30.7,67.5 27.5,66.1 24.2,64.6 20.9,63.2 17.8,61.6 14.8,59.9 12.1,57.8 9.7,55.5 7.5,53.1 5.6,50.5 4.1,47.8 3.1,44.9 3.2,42 5.3,39.6 8.8,38.6 12.5,38.3 16.2,38.3 19.9,38.2 23.7,38.2 27.4,38 31.1,37.9 34.1,36.4 36.4,34.1',
  twins:'43.8,6.7 48.8,6.7 53.8,6.7 58.8,7.1 62.5,9.5 64.1,13.3 68,15.8 71.8,18.4 74.6,21.7 76.6,25.4 77.7,29.3 77.6,33.3 76.5,37.3 74.6,41 71.8,44.3 68.4,47.3 70.3,50.4 74.7,52.4 78.8,54.6 82.3,57.5 84.7,61 86.3,64.9 87.1,68.8 86.9,72.8 85.9,76.8 84.1,80.5 81.7,84.1 78.7,87.2 74.8,89.8 70.6,92 66,93.6 61,94.2 56,94.5 51,94.7 46,94.7 41,94.4 36,94 31.2,92.8 26.9,90.8 22.8,88.5 19.3,85.6 16.7,82.1 14.7,78.5 13.2,74.6 12.7,70.6 13.1,66.6 14.3,62.7 16.3,59 19.3,55.8 23.2,53.3 27.5,51.3 31.6,48.9 29.5,45.6 26.4,42.5 24.1,38.9 22.6,35.1 22.1,31.1 22.6,27.1 24.2,23.3 26.6,19.8 30,16.8 34.1,14.5 36.7,11.3 39,7.8',
  orange:'48.3,16.6 53.5,16.9 58.5,18.1 63,20.3 66.7,23.3 69.3,27 70.8,31 70.9,35.2 72.4,38.7 77.6,38.8 82.9,38.8 88.1,38.9 93.3,39.6 96.2,42.8 94.9,46.8 91.3,49.9 87,52.2 82.4,54.3 77.7,56.1 72.8,57.6 67.8,59 62.9,60.5 59.8,63.7 59.4,67.9 60.4,71.9 64.8,74.1 69.6,75.8 72.8,79 71.5,82.9 67.1,85 61.9,85.8 56.7,86.1 51.5,86.2 46.2,86.2 41,86 35.7,85.6 30.7,84.4 27.2,81.4 27.9,77.4 32.1,75.1 37,73.4 40.3,70.4 40.4,66.2 39.2,62.1 34.9,59.9 29.9,58.5 25,57.1 20.2,55.4 15.5,53.5 11,51.3 6.8,48.8 4,45.3 4.2,41.2 8.6,39.1 13.8,38.8 19,38.8 24.3,38.8 29,37.6 28.8,33.5 29.5,29.3 31.4,25.4 34.5,22 38.5,19.4 43.2,17.5'}
// Every point starts on the edge of the frame, straight out from the middle.
const frames=$$('img').map(img=>({img,points:shapes[img.dataset.shape].split(' ').map(pair=>{const [x,y]=pair.split(',').map(Number),far=50/Math.max(Math.abs(x-50),Math.abs(y-50),.01);return[x,y,50+(x-50)*far,50+(y-50)*far]})}))
const paint=()=>{
  for(const {img,points} of frames){
    const box=img.parentNode.getBoundingClientRect(),t=calm?1:Math.min(1,Math.max(0,(innerHeight*1.04-box.top-img.offsetHeight*.5)/(innerHeight*.5))),k=t*t*(3-2*t)
    img.style.clipPath=k?'polygon('+points.map(([x,y,fx,fy])=>(fx+(x-fx)*k).toFixed(2)+'% '+(fy+(y-fy)*k).toFixed(2)+'%').join(',')+')':'none'
  }
}`}
]
