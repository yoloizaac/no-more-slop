// Eight effects that run on the scroll position. paint(p) draws one of them at any point, from 0 at the start to 1 at the end.
const scrolls=[
{id:'through',name:'Through a letter',colour:'#f8f7f2',screens:3,rest:.12,shot:.5,
use:'Open a page. The headline is a door, and the first picture waits behind it.',
see:'The zoom grows by the same share at every step, so it feels like one even push. The hole stays in place while the word grows past you.',
html:`<div class="stage">
  <img src="{{site}}stills/sengkang/00.webp?v=2" alt="A lit window in a housing estate at night">
  <svg role="img" aria-label="Scroll"><g>
    <path class="cover" fill-rule="evenodd" d="M-3000-3000H3000V3000H-3000ZM-13.6 0a13.6 14.4 0 1 0 27.2 0a13.6 14.4 0 1 0-27.2 0Z"/>
    <path fill-rule="evenodd" d="M-31 0a31 28 0 1 0 62 0a31 28 0 1 0-62 0ZM-13.6 0a13.6 14.4 0 1 0 27.2 0a13.6 14.4 0 1 0-27.2 0Z"/>
    <text x="-30" y="26.5" text-anchor="end">Scr</text><text x="29" y="26.5">ll</text>
  </g></svg>
  <p>Keep going</p>
</div>`,
css:`.stage{background:#0a2233}
img,svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
svg{fill:#1d1e1b;font:800 100px var(--font);letter-spacing:-.06em}
.cover{fill:#f8f7f2}
p{position:absolute;left:0;right:0;bottom:clamp(30px,6vh,64px);margin:0;padding:0 20px;text-align:center;font:560 clamp(19px,1.7vw,27px)/1.25 var(--font);letter-spacing:-.035em;text-wrap:balance;color:#1d1e1b}`,
js:`const [before,after]=$$('text'),word=$('g')
const paint=p=>{
  const {clientWidth:w,clientHeight:h}=stage,left=before.getBBox().x,right=after.getBBox().x+after.getBBox().width
  const first=Math.min(w*.88/(right-left),h*.0088),last=Math.hypot(w,h)/2/13,t=Math.min(1,p/.86)
  const middle=(1-Math.min(1,t*1.6))**2
  word.setAttribute('transform','translate('+(w/2-(left+right)/2*first*middle)+' '+h/2+') scale('+first*(last/first)**(t**1.3)+')')
  $('svg').style.visibility=t<1?'visible':'hidden'
  $('p').style.opacity=1-t*7
  $('img').style.transform='scale('+(1.3-.3*p)+')'
}`},
{id:'time',name:'Play the hours',colour:'#123f5c',screens:4.5,rest:0,shot:.62,
use:'Show a change that takes hours: a night, a season, a building going up.',
see:'Thirteen still pictures melt into each other, so there is no video to load. It runs backwards just as well.',
html:`<div class="stage">
  <div class="hours" role="img" aria-label="The same estate from the middle of the night to the morning"></div>
  <p class="clock" aria-hidden="true">1:14 am</p>
</div>`,
css:`.stage{background:#092839}
.hours img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 50%}
.clock{position:absolute;left:clamp(16px,3.6vw,64px);bottom:clamp(28px,5vh,60px);margin:0;font:800 clamp(72px,17vw,330px)/.8 var(--font);letter-spacing:-.075em;font-variant-numeric:tabular-nums;color:#fff9eb;white-space:nowrap}`,
js:`const box=$('.hours'),count=13
for(let n=0;n<count;n++)box.append(Object.assign(new Image(),{loading:'lazy',alt:'',src:'{{site}}stills/sengkang/'+String(n).padStart(2,'0')+'.webp?v=2'}))
const pictures=[...box.children]
const paint=p=>{
  const t=Math.min(1,p/.94)*(count-1),minutes=Math.round(74+Math.min(1,p/.94)*331)
  pictures.forEach((picture,n)=>picture.style.opacity=n?Math.min(1,Math.max(0,t-n+1)):1)
  $('.clock').textContent=Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+' am'
}`},
{id:'words',name:'Words that land',colour:'#e24a28',screens:3.2,rest:1,shot:.62,
use:'Say one thing that matters, in one sentence.',
see:'Two words are there from the start, so nobody meets an empty screen. Each word sets off before the one in front has landed. The whole sentence stands still at the end, so people can read it.',
html:`<div class="stage"><p>Your hand sets the speed. Stop whenever you like.</p></div>`,
css:`.stage{display:grid;align-items:center;background:#e24a28}
p{margin:0;padding:0 clamp(16px,3.6vw,64px);font:800 clamp(56px,min(12.4vw,23vh),260px)/.88 var(--font);letter-spacing:-.075em;color:#1d1e1b}
p span{display:inline-block;overflow:clip;overflow-clip-margin:.02em;padding:.06em .09em .2em 0;margin:0 .1em -.2em 0;vertical-align:top}
p b{display:block;font-weight:inherit;transform-origin:0 100%}
@media(max-width:700px){p{font-size:17.5vw}}`,
js:`const line=$('p'),text=line.textContent
line.setAttribute('aria-label',text);line.setAttribute('role','text');line.replaceChildren(...text.split(' ').flatMap(word=>{
  const hole=document.createElement('span'),letters=document.createElement('b')
  hole.ariaHidden='true';letters.textContent=word;hole.append(letters);return [hole,' ']
}))
const words=[...line.querySelectorAll('b')]
const paint=p=>words.forEach((word,n)=>{
  const t=Math.min(1,Math.max(0,(2.6+p/.8*words.length-n)/3)),left=(1-t)**3
  word.style.transform='translateY('+left*125+'%) rotate('+left*14+'deg)'
})`},
{id:'depth',name:'A word between buildings',colour:'#ff9d6e',screens:3,rest:.8,shot:.72,
use:'Give a flat drawing some depth, with the headline as part of the scene.',
see:'What is close moves the most. The word sits between two layers, so the roofs cover its feet.',
html:`<div class="stage">
  <i class="sun"></i>
  <svg class="far" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>
  <p>Home</p>
  <svg class="mid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>
  <svg class="near" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>
</div>`,
css:`.stage{background:#ff9d6e}
.stage>*{position:absolute;margin:0;will-change:transform}
svg{left:0;bottom:-1px;width:100%;height:100%;overflow:visible}
.sun{width:min(34vw,46vh);aspect-ratio:1;left:58%;top:8%;border-radius:50%;background:#ffe9a8}
.far{fill:#dd6a68}.mid{fill:#7c3263}.near{fill:#22122f}
.far rect+rect{fill:#c85862}.mid .lit{fill:#ffb45e}.near .lit{fill:#ffd57a}.mid .dark{fill:#672653}.near .dark{fill:#33203f}
p{left:0;right:0;bottom:29%;text-align:center;font:800 clamp(120px,min(35vw,66vh),700px)/.8 var(--font);letter-spacing:-.085em;color:#fff6df}
@media(max-width:700px){p{bottom:37%}}`,
js:`// Blocks of flats: x, width, height. The same windows are lit every time.
const block=([x,w,h],size)=>{
  let out='<rect x="'+x+'" y="'+(900-h)+'" width="'+w+'" height="'+(h+700)+'"/>'
  if(size)for(let y=900-h+size,row=0;y<1100;y+=size*1.7,row++)for(let i=x+size*.8,n=0;i<x+w-size*1.2;i+=size*1.5,n++)
    out+='<rect class="'+((row*7+n*5+x)%11<3?'lit':'dark')+'" x="'+i+'" y="'+y+'" width="'+size*.8+'" height="'+size*.8+'"/>'
  return out
}
$('.far').innerHTML=[[60,150,330],[250,110,420],[420,210,300],[700,130,450],[880,170,350],[1120,120,470],[1290,220,320]].map(b=>block(b)).join('')
$('.mid').innerHTML=[[-40,250,260],[230,150,360],[520,270,250],[840,150,330],[1010,240,230],[1330,320,330]].map(b=>block(b,18)).join('')
$('.near').innerHTML=[[-60,330,150],[330,210,230],[640,380,110],[1080,220,210],[1360,320,140]].map(b=>block(b,26)).join('')
const paint=p=>{
  const h=stage.clientHeight/100,left=1-p
  $('.sun').style.transform='translateY('+(-10+left*34)*h+'px)'
  $('.far').style.transform='translateY('+left*14*h+'px)'
  $('p').style.transform='translateY('+left*44*h+'px)'
  $('.mid').style.transform='translateY('+left*30*h+'px)'
  $('.near').style.transform='translateY('+left*62*h+'px)'
}`},
{id:'rail',name:'Turn down into sideways',colour:'#2446d8',screens:5,rest:0,shot:.42,
use:'Walk past a row of work, dishes or products, one after the other.',
see:'The pieces hang at different heights and sizes, so it reads as a wall and not as a slider. The row is exactly as long as the pictures need.',
html:`<div class="stage"><div class="row">
  <img src="{{site}}make/pairs/cherry.webp" width="1200" height="1600" alt="Cherry poster">
  <img src="{{site}}make/web/screens/web-nobody-1.webp" width="1440" height="810" alt="Nobody, a coat website">
  <img src="{{site}}make/pairs/two-thousandth.webp" width="1200" height="1600" alt="1/2000 poster">
  <img src="{{site}}make/web/screens/web-clack-1.webp" width="1440" height="810" alt="Clack, a keyboard website">
  <img src="{{site}}make/pairs/yudachi.webp" width="1200" height="1600" alt="Yudachi poster">
  <img src="{{site}}make/web/screens/web-late-1.webp" width="1440" height="810" alt="Late, a candle website">
  <img src="{{site}}make/pairs/maansteen.webp" width="1200" height="1600" alt="Maansteen poster">
</div></div>`,
css:`.stage{background:#2446d8}
.row{display:flex;align-items:flex-start;gap:clamp(18px,3.4vw,64px);width:max-content;height:100%;padding:0 clamp(16px,7vw,130px)}
.row img{width:auto;height:76%;margin-top:12vh}
.row img:nth-child(even){height:48%;margin-top:40vh}.row img:nth-child(4n){margin-top:12vh}
@media(max-width:700px){.row img{height:58%;margin-top:14vh}.row img:nth-child(even){height:30%;margin-top:56vh}.row img:nth-child(4n){margin-top:14vh}}
@media(prefers-reduced-motion:reduce){.stage{overflow-x:auto}}`,
js:`const row=$('.row')
const paint=p=>{row.style.transform=calm?'none':'translateX('+-p*(row.offsetWidth-stage.clientWidth)+'px)'}`},
{id:'wipe',name:'Wipe to the better one',colour:'#1f7a4d',screens:3,rest:.5,shot:.5,
use:'Compare two versions of one thing: before and after, day and night, plan and house.',
see:'Both pictures stand still and only the edge moves, so the eye compares the same spot. It waits a little at both ends.',
html:`<div class="stage">
  <picture><source media="(max-width:700px)" srcset="{{site}}scroll/plain-phone.webp"><img src="{{site}}scroll/plain.webp" alt="A bicycle shop website full of the usual signs of AI design"></picture>
  <picture class="new"><source media="(max-width:700px)" srcset="{{site}}scroll/better-phone.webp"><img src="{{site}}scroll/better.webp" alt="The same shop, designed again"></picture>
  <i></i>
</div>`,
css:`.stage{background:#ecebe4}
picture,img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:0 0}
.new{clip-path:polygon(0 0,calc(var(--x) + 19vh) 0,calc(var(--x) - 19vh) 100%,0 100%)}
i{position:absolute;top:0;bottom:0;left:var(--x);width:clamp(10px,1.5vw,26px);transform:translateX(-50%) skewX(-20.8deg);background:#e24a28}`,
js:`const paint=p=>{
  const t=Math.min(1,Math.max(0,(p-.08)/.84)),w=stage.clientWidth,lean=stage.clientHeight*.22
  stage.style.setProperty('--x',-lean+t*(w+lean*2)+'px')
}`},
{id:'pile',name:'Drop them on a pile',colour:'#c7b4ff',screens:5,rest:1,shot:.66,
use:'Go through a few cases or projects, with each one big enough to look at.',
see:'Every card lands at its own angle and the ones below shrink a little, so you can see how many have passed.',
html:`<div class="stage">
  <img src="{{site}}make/web/screens/web-offset-1.webp" width="1440" height="810" alt="Offset Festival website">
  <img src="{{site}}make/web/screens/web-corvid-1.webp" width="1440" height="810" alt="Corvid car website">
  <img src="{{site}}make/web/screens/web-seat-1.webp" width="1440" height="810" alt="Nine Seats noodle bar website">
  <img src="{{site}}make/web/screens/web-stub-1.webp" width="1440" height="810" alt="Stub receipt website">
  <img src="{{site}}make/web/screens/web-card-1.webp" width="1440" height="810" alt="Ines and Obi wedding website">
</div>`,
css:`.stage{display:grid;place-items:center;background:#c7b4ff}
img{grid-area:1/1;width:min(80vw,128vh);height:auto;will-change:transform}
@media(max-width:700px){img{width:auto;height:62vh;max-width:86vw;object-fit:cover}}`,
js:`const cards=$$('img'),angle=[-5,4,-2.5,6,-1.5]
const paint=p=>{
  const at=p/.92*(cards.length-1)
  cards.forEach((card,n)=>{
    const t=n?Math.min(1,Math.max(0,at-n+1)):1,left=(1-t)**2,under=Math.max(0,Math.min(cards.length-1,at)-n)
    card.style.transform='translateY('+left*130+'vh) rotate('+(angle[n]+left*22)+'deg) scale('+(1-under*.035)+')'
  })
}`},
{id:'lift',name:'Take the lift down',colour:'#cfd6d1',screens:5,rest:.8,shot:.9,
use:'End a page. A number counts down to something people have been waiting for.',
see:'The floors pass faster in the middle, like a real lift. The doors open only when it has stopped.',
html:`<div class="stage">
  <img src="{{site}}stills/sengkang/12.webp?v=2" loading="lazy" alt="The estate in the morning">
  <div class="door"><i></i><b>22</b></div><div class="door"><i></i><b>22</b></div>
</div>`,
css:`.stage{background:#e24a28}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.door{position:absolute;top:0;bottom:0;left:0;width:50%;overflow:hidden;background:#cfd6d1;box-shadow:inset -2px 0 #1d1e1b}
.door+.door{left:50%;box-shadow:inset 2px 0 #1d1e1b}
b{position:absolute;top:0;left:0;width:200%;height:100%;display:grid;place-items:center;font:800 min(74vh,46vw)/1 var(--font);letter-spacing:-.085em;font-variant-numeric:tabular-nums;color:#1d1e1b}
.door+.door b{left:-100%}
i{position:absolute;top:16%;bottom:16%;left:clamp(16px,5vw,96px);width:clamp(34px,8vw,150px);background:linear-gradient(#1d1e1b 0 22%,#ffd57a 22% 86%,#e24a28 86%) 0 var(--y,0)/100% 60vh}
.door+.door i{left:auto;right:clamp(16px,5vw,96px)}
@media(max-width:700px){b{font-size:60vw}}`,
js:`const [left,right]=$$('.door'),top=22
const paint=p=>{
  const t=Math.min(1,p/.76),ride=t*t*(3-2*t),open=Math.max(0,(p-.8)/.18),o=Math.min(1,open)**2*(3-2*Math.min(1,open))
  for(const n of $$('b'))n.textContent=top-Math.round(ride*(top-1))
  for(const n of $$('i'))n.style.setProperty('--y',-ride*(top-1)*60+'vh')
  left.style.transform='translateX('+-o*100+'%)';right.style.transform='translateX('+o*100+'%)'
}`}
]
