siteKit.add({
  id:'seat',name:'Nine Seats',category:'Restaurant',type:'Shrikhand and Geist',palette:['#c5301a','#fff1d4','#ffc83a'],images:[],fonts:['fat'],
  about:'Nine Seats serves noodles from five o’clock until the broth runs out. Look through six bowls and hold your stools.',
  why:'Turn the counter into the booking form. People choose where they will sit before they type anything.',
  method:'Draw the room from above and keep that view on every screen. Let the bowls on the counter open the menu. Show taken places in the same drawing as the free ones, so a booking starts with a seat instead of a calendar.',
  keep:'hover-animations',
  tags:'restaurant cafe food menu noodle ramen bar bakery kitchen dining booking table reservation illustration red hospitality local business',
  views:[
    ['The counter','Wrap the counter around the title. Leave one place empty so a visitor can see where they fit.'],
    ['Menu','Pair six short dish names with one large bowl. Let a diet filter cross out what does not suit.'],
    ['Pick a seat','Choose a time and a party size, then a stool. Keep the group together and say so when it cannot be done.']
  ],
  html:`
<header><button class="logo" data-go="0">Nine Seats</button><nav><button data-tab data-go="0">Counter</button><button data-tab data-go="1">Menu</button><button data-tab data-go="2" class="pill">Pick a seat</button></nav></header>
<main>
<section data-view class="hero">
 <div class="words"><h1>Nine seats.<br>One pot.</h1><p>Noodles from five o'clock until the broth runs out.</p><button class="pill" data-go="2">Pick a seat</button></div>
 <div class="counter" id="bar"><div class="pot" aria-hidden="true"></div></div>
</section>
<section data-view class="menu" hidden>
 <div class="row space top"><h2>Six bowls</h2><div class="row diet" id="diet"><button>No meat</button><button>No egg</button><button>No dairy</button><button>No seafood</button></div></div>
 <div class="cards"><div id="dishes"></div><div class="plate"><div id="big" aria-hidden="true"></div><p id="inside" aria-live="polite"></p></div></div>
</section>
<section data-view class="book" hidden>
 <div class="ask"><h2>Which stool?</h2>
  <p class="mono">Friday, sample evening</p>
  <div class="row pick" id="times"></div>
  <div class="row pick" id="party"></div>
  <p id="said" aria-live="polite"></p>
  <button class="pill" id="hold">Hold these seats</button>
 </div>
 <div class="counter" id="map"><div class="pot" aria-hidden="true"></div></div>
</section>
</main>`,
  css:`
body{--wood:#f2cd92;--line:#d9a862;--dark:#39110a;--floor:#a52311}
header{height:clamp(66px,6vw,98px);padding:0 4vw;position:relative;z-index:3}
.logo,h1,h2,#dishes strong{font:400 1em/1 Shrikhand;letter-spacing:-.015em}
.logo{font-size:clamp(24px,2.3vw,38px);min-height:44px}.logo,.pill{white-space:nowrap}
nav button{font-weight:600}
.pill{background:var(--accent);color:var(--dark);border-radius:50px;padding:.72em 1.35em;font-weight:660}
nav .pill{padding:9px 20px}nav .pill[aria-current=page],nav .pill:hover,.pill:hover{text-decoration:none;background:#ffdc7d}
.hero{display:grid;--gap:3.1vw;--band:min(13.4vw,25svh);--bowl:min(11.3vw,21svh);overflow:hidden}
.words,.hero .counter{grid-area:1/1}
.words{z-index:1;align-self:start;justify-self:start;margin:clamp(14px,3.4svh,54px) 0 0 calc(var(--gap) + var(--band) + 3.6vw)}
h1{font-size:min(8.5vw,16.4svh);line-height:.98}
.words p{text-wrap:balance;font-size:clamp(17px,1.6vw,28px);line-height:1.35;max-width:21ch;margin:min(2.2vw,2.8svh) 0 min(1.8vw,2.4svh)}
.words .pill{font-size:clamp(16px,1.35vw,23px)}
.counter{position:relative;display:grid;grid-template:1fr 1fr var(--band)/var(--band) 1fr 1fr 1fr var(--band);margin:0 var(--gap) var(--gap);isolation:isolate}
.hero .counter{height:calc(100svh - clamp(66px,6vw,98px) - var(--gap));min-height:430px}
.counter:before,.counter:after{content:"";position:absolute;z-index:-1}
.counter:before{inset:0;border-radius:0 0 5.4vw 5.4vw;background:repeating-linear-gradient(91deg,#0000 0 13px,#c88f4526 14px 15px,#0000 16px 31px,#fff3 32px 33px),var(--wood);box-shadow:inset 0 -5px 0 var(--line),0 1.1vw 0 #8d1c0d}
.counter:after{inset:0 var(--band) var(--band);background:var(--paper);border-radius:0 0 2.3vw 2.3vw;box-shadow:inset 0 -7px 0 #8d1c0d}
.counter button{place-self:center;width:var(--bowl);aspect-ratio:1;position:relative;border-radius:50%;--off:calc(var(--band)/2 + var(--gap)*.8);--x:0px;--y:0px}
.counter button:before{content:"";position:absolute;z-index:-2;width:78%;aspect-ratio:1;border-radius:50%;background:var(--floor);border:.42vw solid #8d1c0d;left:calc(50% + var(--x));top:calc(50% + var(--y));transform:translate(-50%,-50%)}
.counter button:nth-of-type(1){grid-area:1/1}.counter button:nth-of-type(2){grid-area:2/1}.counter button:nth-of-type(3){grid-area:3/1}
.counter button:nth-of-type(4){grid-area:3/2}.counter button:nth-of-type(5){grid-area:3/3}.counter button:nth-of-type(6){grid-area:3/4}
.counter button:nth-of-type(7){grid-area:3/5}.counter button:nth-of-type(8){grid-area:2/5}.counter button:nth-of-type(9){grid-area:1/5}
.counter button:nth-of-type(-n+3){--x:calc(var(--off)*-1)}.counter button:nth-of-type(n+7){--x:var(--off)}
.counter button:nth-of-type(n+4):nth-of-type(-n+6){--y:var(--off)}
.counter svg,#big svg{width:100%;overflow:visible}
.counter button>svg{transition:transform .3s}
#bar button:hover>svg{transform:rotate(14deg) scale(1.05)}
.free{display:grid;place-items:center;color:var(--dark)}
.free b{font:400 calc(var(--bowl)*.205)/1 Shrikhand;transform:rotate(-8deg)}
.free:after{content:"";position:absolute;inset:5%;border:3px dashed var(--dark);border-radius:50%}
.free:hover:after{background:var(--accent);z-index:-1}
.pot{position:absolute;width:min(20vw,35svh);right:calc(var(--band) + 2.6vw);bottom:calc(var(--band) + 1.5vw)}
.menu,.book{padding:min(1.6vw,2.4svh) 4vw 4vw}
h2{font-size:clamp(44px,6.1vw,112px)}
.diet,.pick{gap:8px;flex-wrap:wrap}
.diet button,.pick button{border:2px solid;border-radius:50px;padding:9px 17px;font-weight:600;min-height:44px}
.diet [aria-pressed=true],.pick [aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.cards{display:grid;grid-template-columns:1.12fr 1fr;gap:4vw;align-items:center;margin-top:min(1.8vw,2.6svh)}
#dishes button{display:grid;grid-template-columns:1fr auto;width:100%;align-items:baseline;text-align:left;border-top:2px solid #ffffff52;padding:min(.95vw,1.55svh) 0 min(.8vw,1.3svh);transition:padding .2s}
#dishes button:last-child{border-bottom:2px solid #ffffff52}
#dishes strong{font-size:clamp(27px,3.35vw,62px)}
#dishes span{font:600 clamp(17px,1.5vw,27px) "Geist Mono"}
#dishes button:hover,#dishes [aria-current=true]{padding-left:1vw;color:var(--accent)}
#dishes [aria-current=true] span,#dishes button:hover span{color:var(--ink)}
#dishes .off{opacity:.55}#dishes .off strong{text-decoration:line-through 4px}
.plate{text-align:center}
#big{width:min(33vw,56svh);margin:auto;filter:drop-shadow(0 1.3vw 0 #8d1c0d)}
#inside{margin-top:min(2.6vw,4svh);text-wrap:balance;font-size:clamp(16px,1.3vw,22px);line-height:1.4;font-weight:540}
.book{display:grid;grid-template-columns:.78fr 1.22fr;gap:4.4vw;align-items:center}
.ask .mono{margin:1.5vw 0 .8vw}.pick{margin-bottom:12px}
#said{font-size:clamp(20px,1.95vw,33px);line-height:1.2;font-weight:600;margin:min(2vw,2.6svh) 0;min-height:2.4em;max-width:19ch}
.ask>.pill{font-size:clamp(16px,1.35vw,23px)}
.book .counter{--gap:3vw;--band:min(10vw,17.5svh);--bowl:min(8vw,14svh);height:min(48vw,74svh);min-height:320px}
.book .pot{width:min(16vw,29svh);left:50%;right:auto;top:calc((100% - var(--band))/2);bottom:auto;transform:translate(-50%,-50%)}
#map button{display:grid;place-items:center;color:var(--dark);font:400 clamp(20px,2.4vw,42px)/1 Shrikhand}
#map button:not(:disabled):after{content:"";position:absolute;inset:4%;border:3px dashed var(--dark);border-radius:50%;z-index:-1}
#map button:hover:not(:disabled):after{background:#ffe3a0}
#map button[aria-pressed=true]:after{background:var(--accent);border-style:solid}
#map button[aria-pressed=true]:before{background:var(--accent)}
#map button:disabled{opacity:1}
@media(prefers-reduced-motion:no-preference){#bar button>svg{animation:serve .55s cubic-bezier(.2,.9,.3,1.1) both;animation-delay:calc(var(--n)*45ms)}@keyframes serve{from{transform:scale(.6) rotate(-50deg);opacity:0}}}
@media(max-width:820px) and (orientation:portrait){
 header{height:66px}nav{gap:16px}nav button{font-size:14px}nav .pill{padding:7px 14px}
 .hero{display:block;--gap:7vw;--band:min(26vw,15.5svh);--bowl:min(22.5vw,13.4svh)}
 .words{margin:min(16px,2svh) 6vw 0;position:relative}
 h1{font-size:min(15.6vw,9.4svh)}.words p{margin:12px 0 0;max-width:none;font-size:clamp(16px,4.2vw,24px)}.words .pill{display:none}
 .hero .counter{margin-top:min(22px,2.6svh);height:auto;aspect-ratio:auto;grid-template:repeat(3,1fr) var(--band)/var(--band) 1fr var(--band);height:calc(100svh - 66px - min(31.2vw,18.8svh) - 90px - 7vw);min-height:390px}
 .counter:before{border-radius:0 0 12vw 12vw}.counter:after{border-radius:0 0 5vw 5vw}
 .hero .pot,.book .pot{width:min(31vw,24svh);left:50%;right:auto;top:calc((100% - var(--band))/2);bottom:auto;transform:translate(-50%,-50%)}
 .counter button:nth-of-type(n){--x:0px;--y:0px}
 .counter button:nth-of-type(1){grid-area:1/1}.counter button:nth-of-type(2){grid-area:2/1}.counter button:nth-of-type(3){grid-area:3/1}
 .counter button:nth-of-type(4){grid-area:4/1}.counter button:nth-of-type(5){grid-area:4/2}.counter button:nth-of-type(6){grid-area:4/3}
 .counter button:nth-of-type(7){grid-area:3/3}.counter button:nth-of-type(8){grid-area:2/3}.counter button:nth-of-type(9){grid-area:1/3}
 .counter button:nth-of-type(-n+4){--x:calc(var(--off)*-1)}.counter button:nth-of-type(n+6){--x:var(--off)}.counter button:nth-of-type(5){--y:var(--off)}
 .menu,.book{padding:14px 6vw 34px}.top{display:block}h2{font-size:clamp(40px,12vw,84px)}
 .diet{margin-top:14px;gap:6px}.diet button{padding:7px 13px;font-size:14px}
 .cards{display:flex;flex-direction:column-reverse;gap:16px;align-items:stretch;margin-top:18px}
 #big{width:min(54vw,28svh)}#inside{margin-top:22px;min-height:2.8em}
 #dishes button{padding:8px 0 6px;min-height:46px}#dishes strong{font-size:clamp(23px,6.5vw,44px)}
 .book{display:block}.ask .mono{margin:8px 0 10px}.pick{gap:6px;margin-bottom:8px}.pick button{padding:7px 14px;font-size:15px}
 #said{margin:13px 0 12px;max-width:none;font-size:clamp(18px,4.9vw,30px)}
 .book .counter{--gap:7vw;--band:min(21vw,12.6svh);--bowl:min(16.5vw,10svh);margin-top:20px;height:min(88vw,46svh);min-height:300px;grid-template:repeat(3,1fr) var(--band)/var(--band) 1fr var(--band)}
 .book .pot{width:min(29vw,20svh)}#map button{font-size:clamp(20px,6vw,40px)}
}
@media(max-width:374px){nav{gap:9px}nav button{font-size:13px}.logo{font-size:18px}nav .pill{padding:6px 10px}}
@media(orientation:landscape) and (max-height:480px){.words p{margin:6px 0 0;font-size:15px}.words .pill{display:none}.hero .counter{min-height:300px}h1{font-size:min(8vw,17svh)}.book .counter{min-height:280px}}`,
  setup:({$,all,show})=>{
    const dishes=[
      {name:'Soy and egg',price:14,has:['meat','egg'],inside:'Soy broth, thin noodles, pork shoulder, soft egg, nori and spring onion.',rim:'#221512',broth:'#a5561c',light:'#ffdf98',dark:'#b87327',on:['nori 58 -44 24','nori 40 -56 8','pork -34 -18 0','pork -14 -44 40','egg 30 20 -24','egg 2 46 38','onion 11']},
      {name:'Red sesame',price:15,has:['meat'],inside:'Sesame and chilli broth, minced pork, pak choi and toasted seeds.',rim:'#fff4df',broth:'#e2632a',light:'#ffe2a8',dark:'#c04e1c',on:['oil 9','mince 0 6 0','choi -40 -18 -58','choi -26 -40 -30','choi 44 -26 48','seed 22']},
      {name:'Corn and butter',price:13,has:['dairy'],inside:'Miso broth, sweetcorn, butter, bean sprouts and spring onion.',rim:'#213f76',broth:'#d99c43',light:'#fff0b8',dark:'#c4852a',on:['corn -26 -14 0','corn -6 -34 0','butter 28 14 18','onion 12','seed 8']},
      {name:'Forest broth',price:13,has:[],inside:'Clear mushroom broth, shiitake, oyster mushroom and winter greens.',rim:'#fff4df',broth:'#80501f',light:'#f6d99b',dark:'#6b3f16',on:['choi 38 -34 38','choi 50 -12 66','cap -34 -26 -20','cap 2 -46 10','cap -44 12 -64','cap 18 22 24','cap -10 38 160','onion 6']},
      {name:'Cold lemon',price:12,has:[],inside:'Chilled noodles, lemon, cucumber, sesame and a sour dressing.',rim:'#213f76',broth:'#f2dc8a',light:'#fff8dc',dark:'#dcbf62',on:['lemon -30 -28 10','lemon 6 -44 40','lemon 38 -20 0','cuke -44 10 0','cuke -30 34 0','cuke -4 46 0','seed 18']},
      {name:'Prawn and lime',price:17,has:['seafood'],inside:'Prawn broth, three prawns, lime, chilli and coriander.',rim:'#221512',broth:'#ee8446',light:'#ffe9bd',dark:'#cf6429',on:['lime 42 -36 20','oil 5','prawn -30 -24 0','prawn 14 -30 70','prawn -6 26 190','leaf 13','chilli 6']}
    ]
    // One drawing routine for every bowl: rim, broth, combed noodles, then the toppings.
    const random=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
    const art={
      egg:'<ellipse rx="19" ry="24" fill="#fffaf0" stroke="#e8c793" stroke-width="2"/><ellipse cy="2" rx="11.5" ry="12.5" fill="#ff9f1c"/><ellipse cx="-4" cy="-3" rx="4" ry="3" fill="#ffd97a"/>',
      nori:'<rect x="-17" y="-27" width="34" height="54" rx="2" fill="#17291f"/><path d="M-11-22V22M-3-24V24M6-22V22" stroke="#355643" stroke-width="1.6"/>',
      pork:'<circle r="25" fill="#cf7f59" stroke="#7d3d20" stroke-width="3.5"/><path d="M15-6A16 16 0 1 0 8 14A9 9 0 1 0-3-7" fill="none" stroke="#f8d9c2" stroke-width="5.5" stroke-linecap="round"/>',
      mince:Array.from({length:34},(_,i)=>{const a=i*2.4,r=Math.sqrt(i)*5.1;return '<circle cx="'+(Math.cos(a)*r).toFixed(1)+'" cy="'+(Math.sin(a)*r*.86).toFixed(1)+'" r="'+(4.4+i%3)+'" fill="'+['#7a3a1c','#94502a','#5f2a14'][i%3]+'"/>'}).join(''),
      choi:'<path d="M0 26C-7 10-8 2-4-6L4-6C8 2 7 10 0 26Z" fill="#eef6cf"/><path d="M0-2C-20-8-20-34 0-46C20-34 20-8 0-2Z" fill="#2f8a43"/><path d="M0-4V-40M0-16L-9-25M0-16L9-25M0-27L-6-34M0-27L6-34" stroke="#a5d98d" stroke-width="2" fill="none"/>',
      corn:Array.from({length:19},(_,i)=>{const a=i*2.4,r=Math.sqrt(i)*7;return '<rect x="'+(Math.cos(a)*r-4).toFixed(1)+'" y="'+(Math.sin(a)*r-4).toFixed(1)+'" width="8.6" height="9.4" rx="3" fill="#ffcf2e" stroke="#e29a0c" stroke-width="1.2" transform="rotate('+i*37%90+' '+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)+')"/>'}).join(''),
      butter:'<rect x="-15" y="-13" width="30" height="27" rx="4" fill="#ffe27a"/><rect x="-15" y="-13" width="30" height="9" rx="4" fill="#fff6cb"/>',
      cap:'<path d="M-21 0C-21-19 21-19 21 0C21 6 8 5 6.5 4L5.5 17C4 22-4 22-5.5 17L-6.5 4C-8 5-21 6-21 0Z" fill="#f3e3c3" stroke="#6d4322" stroke-width="3"/><path d="M-15-3C-9-11 9-11 15-3" fill="none" stroke="#b98a5a" stroke-width="2.6"/>',
      lemon:'<circle r="19" fill="#ffd91f"/><circle r="16" fill="#fffbe0"/>'+Array.from({length:8},(_,i)=>'<path d="M0-1.8L-4.7-13A14 14 0 0 1 4.7-13Z" fill="#ffe64f" transform="rotate('+i*45+')"/>').join(''),
      cuke:'<circle r="15" fill="#dff2b1" stroke="#39803a" stroke-width="3.4"/>'+Array.from({length:6},(_,i)=>'<ellipse cy="-7" rx="1.5" ry="2.8" fill="#8fbd62" transform="rotate('+i*60+')"/>').join(''),
      prawn:'<path d="M-15 11A18 18 0 1 1 12 14" fill="none" stroke="#e4552b" stroke-width="16" stroke-linecap="round"/><path d="M-15 11A18 18 0 1 1 12 14" fill="none" stroke="#ff9b72" stroke-width="12" stroke-linecap="round"/><path d="M-15 11A18 18 0 1 1 12 14" fill="none" stroke="#ffe0cf" stroke-width="12" stroke-dasharray="2.6 8"/><path d="M12 14L27 13L20 20L25 29Z" fill="#d7401b"/>'
    }
    art.lime=art.lemon.replace('#ffd91f','#56a02c').replace(/#ffe64f/g,'#a9da58').replace('#fffbe0','#f3fbdc')
    const bits={
      onion:(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4.3" fill="none" stroke="#6cb33d" stroke-width="3"/>',
      seed:(x,y,a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="3" ry="1.7" fill="#fff6d8" stroke="#c9974e" stroke-width=".7" transform="rotate('+a+' '+x+' '+y+')"/>',
      oil:(x,y,a)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(3+a%5)+'" fill="#c81f0b" opacity=".62"/>',
      chilli:(x,y,a)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="none" stroke="#c81f0b" stroke-width="2.8"/>',
      leaf:(x,y,a)=>'<path d="M0 0C-6-3-6-9 0-12C6-9 6-3 0 0Z" fill="#3f9b3a" transform="translate('+x+' '+y+') rotate('+a+')"/>'
    }
    let serial=0
    function bowl(i,sticks){
      const d=dishes[i],rnd=random(41+i*17),id='b'+serial++
      const comb=(turn,y,n,bend)=>{
        let s=''
        for(let k=0;k<n;k++){
          const p='<path d="M-92 '+(y+k*5.2)+'Q'+(bend/3)+' '+(y+k*5.2+bend)+' 92 '+(y+k*5.2)+'"'
          s+=p+' stroke="'+d.dark+'" stroke-width="6.4"/>'+p+' stroke="'+d.light+'" stroke-width="3.7"/>'
        }
        return '<g fill="none" transform="rotate('+turn+')">'+s+'</g>'
      }
      const scatter=(name,n)=>Array.from({length:n},()=>{
        const a=rnd()*6.28,r=18+rnd()*48
        return bits[name](Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r),Math.round(rnd()*360))
      }).join('')
      const top=d.on.map(t=>{
        const [name,x,y,a]=t.split(' ')
        return bits[name]?scatter(name,+x):'<g transform="translate('+x+' '+y+') rotate('+a+')">'+art[name]+'</g>'
      }).join('')
      const pale=d.rim[1]==='f'
      return '<svg viewBox="-100 -100 200 200" aria-hidden="true"><defs><clipPath id="'+id+'"><circle r="78"/></clipPath></defs>'+
        '<circle r="99" fill="'+d.rim+'"/><circle r="92" fill="none" stroke="'+(pale?'#c5301a':'#ffdca0')+'" stroke-width="3.4" stroke-dasharray="12 7" opacity=".9"/><circle r="84" fill="'+(pale?'#e7cfa6':'#0000004d')+'"/>'+
        '<g clip-path="url(#'+id+')"><circle r="78" fill="'+d.broth+'"/>'+comb(24+i*31,-6,11,-38)+comb(112+i*23,4,9,34)+comb(-30+i*17,14,8,26)+
        '<path d="M-68-30A74 74 0 0 1-22-71" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/></g>'+top+
        (sticks?'<g transform="rotate(38)"><path d="M-112 54L92 60M-112 65L92 68" stroke="#6b2413" stroke-width="5.6" stroke-linecap="round"/></g>':'')+'</svg>'
    }
    const pot='<svg viewBox="-110 -110 220 220"><circle r="104" cy="5" fill="#8d1c0d"/><circle r="103" fill="#d5dadb"/><circle r="94" fill="#8f999d"/><circle r="89" fill="#a5561c"/>'+
      Array.from({length:26},(_,i)=>{const a=i*2.4,r=Math.sqrt(i)*16.5;return '<circle cx="'+(Math.cos(a)*r).toFixed(0)+'" cy="'+(Math.sin(a)*r).toFixed(0)+'" r="'+(4+i*5%9)+'" fill="none" stroke="#e7a55e" stroke-width="2.6" opacity=".75"/>'}).join('')+
      '<g transform="rotate(-37)"><circle cx="-14" r="27" fill="#eef1f1"/><circle cx="-14" r="21" fill="#c47330"/><rect x="11" y="-5.5" width="96" height="11" rx="5" fill="#eef1f1"/><rect x="66" y="-7.5" width="52" height="15" rx="7" fill="#39110a"/></g></svg>'
    for(const el of all('.pot'))el.innerHTML=pot

    let chosen=0
    const diet=new Set()
    function menu(){
      all('#dishes button').forEach((b,i)=>{
        b.setAttribute('aria-current',String(i===chosen))
        const no=dishes[i].has.filter(x=>diet.has(x))
        b.classList.toggle('off',no.length>0)
        b.setAttribute('aria-label',dishes[i].name+', '+dishes[i].price+' dollars'+(no.length?'. Contains '+no.join(' and '):''))
      })
      $('#big').innerHTML=bowl(chosen,true)
      const no=dishes[chosen].has.filter(x=>diet.has(x))
      $('#inside').textContent=no.length?'Contains '+no.join(' and ')+'. Choose another bowl.':dishes[chosen].inside
    }
    dishes.forEach((d,i)=>{
      const b=document.createElement('button')
      b.innerHTML='<strong>'+d.name+'</strong><span>$'+d.price+'</span>'
      b.onclick=()=>{chosen=i;menu()}
      $('#dishes').append(b)
    })
    all('#diet button').forEach(b=>{
      const what=b.textContent.slice(3)
      b.setAttribute('aria-pressed','false')
      b.onclick=()=>{
        if(diet.has(what))diet.delete(what);else diet.add(what)
        b.setAttribute('aria-pressed',String(diet.has(what)))
        if(dishes[chosen].has.some(x=>diet.has(x)))chosen=dishes.findIndex(d=>!d.has.some(x=>diet.has(x)))
        menu()
      }
    })
    ;[0,3,5,1,4,-1,2,0,1].forEach((dish,n)=>{
      const b=document.createElement('button')
      b.style.setProperty('--n',n)
      if(dish<0){
        b.className='free';b.innerHTML='<b>Yours?</b>'
        b.setAttribute('aria-label','Seat '+(n+1)+' is free. Pick a seat')
        b.onclick=()=>show(2)
      }else{
        b.innerHTML=bowl(dish,n%3===1)
        b.setAttribute('aria-label',dishes[dish].name+'. See the menu')
        b.onclick=()=>{chosen=dish;menu();show(1)}
      }
      $('#bar').append(b)
    })

    const taken={'18:00':[1,2,6],'19:30':[2,3,4,8,9],'21:00':[5]}
    const order=[0,3,1,5,4,2,1,0,3]
    let time='19:30',size=2,seats=[]
    // Every run of free stools that is long enough for the party.
    function runs(t,n){
      const list=[]
      for(let s=1;s+n<=10;s++){
        const run=Array.from({length:n},(_,i)=>s+i)
        if(run.every(x=>!taken[t].includes(x)))list.push(run)
      }
      return list
    }
    const label=()=>seats.length===1?'Seat '+seats[0]:'Seats '+seats.slice(0,-1).join(', ')+' and '+seats.at(-1)
    function map(){
      all('#times button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===time)))
      all('#party button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===size)))
      all('#map button').forEach((b,i)=>{
        const busy=taken[time].includes(i+1)
        b.disabled=busy
        b.setAttribute('aria-pressed',String(seats.includes(i+1)))
        b.setAttribute('aria-label','Seat '+(i+1)+(busy?', taken':''))
        b.innerHTML=busy?bowl(order[i]):i+1
      })
      const others=Object.keys(taken).filter(t=>t!==time&&runs(t,size).length)
      $('#hold').disabled=!seats.length
      $('#hold').textContent='Hold these seats'
      $('#said').textContent=seats.length?label()+' at '+time+'.':'No '+['','','two','three','four'][size]+' seats together at '+time+'. Try '+others.join(' or ')+'.'
    }
    function reset(){seats=runs(time,size)[0]||[];map()}
    for(const t of Object.keys(taken)){
      const b=document.createElement('button');b.textContent=t
      b.onclick=()=>{time=t;reset()}
      $('#times').append(b)
    }
    for(let n=1;n<5;n++){
      const b=document.createElement('button');b.textContent=n===1?'Just me':n
      if(n>1)b.setAttribute('aria-label',n+' people')
      b.onclick=()=>{size=n;reset()}
      $('#party').append(b)
    }
    for(let n=1;n<10;n++){
      const b=document.createElement('button')
      b.onclick=()=>{
        const fit=runs(time,size).filter(run=>run.includes(n))
        if(fit.length){seats=fit.find(run=>run[0]===n)||fit.at(-1);map()}
        else $('#said').textContent='Seat '+n+' has no room for '+size+' together. Pick another stool.'
      }
      $('#map').append(b)
    }
    $('#hold').onclick=()=>{
      $('#said').textContent=label()+' held for '+time+'. This is a sample booking.'
      $('#hold').textContent='Held';$('#hold').disabled=true
    }
    menu();reset()
  }
})
