siteKit.add({
  id:'pip',name:'Pip Soda',category:'Shop',type:'Bagel Fat One and Geist',fonts:['soda'],palette:['#ffbfd1','#381428','#eb391d'],images:[],
  about:'Pip is sparkling soda made with real fruit juice. Choose a flavour, see what is inside and mix your own box of six.',
  why:'Make a flavour change visible in the packaging, palette and ingredients.',
  method:'Build the page around a single object. A selection should update the can and its label together. Put the pack builder one step away and keep its count visible as the order changes.',
  tags:'drink packaging beverage soda colorful playful product brand commerce can pink interaction configurator fruit',
  views:[
    ['Flavour selector','Set an oversized word beside the can. Let the flavour buttons change both the product and the backdrop.'],
    ['Mix a pack','Give three flavours independent counters, a six-can limit and an immediate running total.'],
    ['Ingredients','Give the selected fruit a large illustration. Stack the ingredient list below it on phones.']
  ],
  html:`
<header><button class="logo" data-go="0">pip<span>.</span></button><nav><button data-go="0" data-tab>Flavours</button><button data-go="2" data-tab>Inside</button><button data-go="1" class="bubble">Mix a pack <span id="bag-count">0</span></button></nav></header>
<main>
<section data-view class="hero">
  <h1>pip<span>.</span></h1>
  <div class="tilt" aria-hidden="true">
    <div class="can">
      <div class="band"></div><b>pip.</b><div class="citrus"></div>
      <strong id="can-name">Blood orange</strong><small>SPARKLING SODA &nbsp; 330 ML</small>
    </div>
  </div>
  <div class="seal" aria-hidden="true">✳<br>Fruit<br><i>fizz!</i></div>
  <div class="flavours"><div><p class="mono">Pick your flavour</p><h2 id="choice" aria-live="polite">Blood orange</h2></div>
    <div class="row" id="swatches"><button>Orange</button><button>Yuzu</button><button>Berry</button></div>
  </div>
</section>
<section data-view class="mix" hidden>
 <div class="row space"><h2>Mix a <i>six.</i></h2><p id="tally" aria-live="polite">0 / 6</p></div>
 <div class="packs" id="packs"></div>
 <div class="row space end"><p id="help">Pick six cans for your box.</p><button id="reset">Start over ↺</button></div>
</section>
<section data-view class="inside" hidden>
  <div class="fruit"><div class="citrus"></div></div>
  <div><span class="mono">What's inside</span><h2 id="inside-name"></h2>
  <ul><li id="juice"></li><li>Carbonated water</li><li>Cane sugar</li><li>Sea salt</li></ul>
  <button data-go="0" class="bubble">Try another flavour ↗</button></div>
</section>
</main>`,
  css:`
:root{--juice:#fa4a1c;--char:#3a1116;--peel:#f9d82b;--pulp:#ffe9b2}
body{background:var(--soda,#ffbfd1);color:var(--char);transition:background .36s;--edge:4vw}
header{position:relative;z-index:2;padding:2vw var(--edge)}
.logo,.hero h1,.can :is(b,strong),.mix h2,#choice,.inside h2,.seal,.packs h3,#tally{font-family:"Bagel Fat One",Arial,sans-serif;font-weight:400;line-height:.8;letter-spacing:-.005em}
.logo{font-size:clamp(42px,5vw,80px);transform:rotate(-7deg)}
nav button{font-weight:650;font-size:clamp(14px,1.25vw,20px)}
.bubble{display:inline-flex;gap:10px;align-items:center;justify-content:center;font-weight:660;background:var(--char);color:var(--soda);border-radius:50px;padding:12px 22px}
#bag-count{border:1px solid;border-radius:50%;width:1.45em}
.hero{display:grid;place-items:center;position:relative;min-height:calc(100svh - max(8vw,80px));isolation:isolate;overflow:hidden}
.hero h1{position:absolute;top:33%;left:30%;transform:translate(-50%,-50%);font-size:min(32.5vw,60svh);line-height:.88;letter-spacing:-.03em}
.hero h1 span{color:var(--juice)}
.tilt{position:absolute;top:42%;left:70%;width:min(19vw,31svh);aspect-ratio:.47;transform:translate(-47%,-49%) rotate(13deg);filter:drop-shadow(2.8vw 2.4vw 1.5vw #41151a42)}
.can{height:100%;position:relative;container-type:inline-size;background:var(--juice);color:var(--char);border-radius:12% 12% 13% 13% / 9% 9% 8% 8%;display:flex;flex-direction:column;align-items:center;justify-content:center;isolation:isolate}
.can:before,.can:after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit}
.can:before{background:linear-gradient(90deg,#19090052,transparent 6%,#fff7 19%,#fff2 30%,transparent 54%,#2b060049 82%,#0005 95%,#ffa4 99%),linear-gradient(#0003,transparent 5%,#fff4 8%,transparent 10%,transparent 89%,#fff2 92%,#23090144 95%,transparent)}
.can:after{inset:0 5%;border-top:6px solid #cbc9c1;border-bottom:7px solid #62605b;box-shadow:0 -3px 0 #555,0 2px 0 #dedcd3;border-radius:11%/3%;z-index:1}
.can b{font-size:62cqw;margin:8cqw 0 13cqw;letter-spacing:-.03em}
.can strong{font-size:10.6cqw;letter-spacing:.005em;margin-top:6cqw}
.can small{font:520 4.8cqw "Geist Mono";margin-top:2cqw}
.citrus{position:relative;width:62%;aspect-ratio:1;border-radius:52% 48% 50% 49%;background:var(--peel);border:2px solid var(--char);transform:rotate(-21deg)}
.citrus:before{content:"";position:absolute;inset:6%;border-radius:50%;background:radial-gradient(circle,var(--pulp) 0 10%,transparent 11% 54%,var(--pulp) 55%),repeating-conic-gradient(var(--juice) 0deg 32deg,var(--pulp) 33deg 36deg);border:1px solid var(--char)}
.citrus:after{content:"";position:absolute;inset:17%;border-radius:50%;background:repeating-conic-gradient(#ffffff47 0deg 1deg,transparent 1deg 6deg);mask:radial-gradient(transparent 16%,black 22%)}
.can .citrus{transform:rotate(-23deg) scaleY(.89)}
.seal{position:absolute;left:76%;top:46%;background:var(--peel);color:var(--char);font-size:clamp(19px,2.4vw,40px);width:4.3em;aspect-ratio:1;text-align:center;line-height:.98;border:2px solid;border-radius:100%;padding-top:.58em;transform:rotate(12deg)}
i{font-style:normal}.mix i{color:color-mix(in srgb,var(--accent) 78%,var(--char))}
.flavours{position:absolute;left:var(--edge);right:var(--edge);bottom:6%;display:flex;align-items:flex-end;justify-content:space-between}
#choice{font-size:clamp(34px,4.7vw,70px);letter-spacing:.005em;margin:15px 0 6px}
#swatches{gap:6px}#swatches button{padding:13px 21px;border-radius:45px;border:1px solid;font-weight:630}
#swatches [aria-pressed=true]{background:var(--char);color:var(--soda);border-color:var(--char)}
.mix,.inside{padding:3vw var(--edge) 5vw}
.mix h2,.inside h2{font-size:clamp(62px,9vw,170px);line-height:.95;margin:0;letter-spacing:0}
#tally{font-size:clamp(26px,4vw,56px);line-height:1}
.packs{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4vw;margin:2vw 0}
.packs article{text-align:center;background:var(--juice);border-radius:2vw;padding:1.8vw 10px;color:var(--char)}
.packs h3{font-size:clamp(24px,2.5vw,43px);line-height:1.1;letter-spacing:.01em}
.packs .citrus{width:min(13vw,190px);margin:0 auto 1.5vw}
.packs .row{gap:18px;justify-content:center;margin-top:12px;font-size:23px;font-weight:700}
.packs button{width:45px;height:45px;border-radius:50%;border:1px solid}
.end{font-size:18px;font-weight:580}.end button{min-height:44px}
.inside{display:grid;grid-template-columns:1.15fr 1fr;gap:6vw;align-items:center}
.inside h2{margin-top:18px;font-size:7.8vw}
.fruit .citrus{width:87%;margin:auto;box-shadow:1.2vw 1.2vw 0 var(--char)}
#choice,.logo{letter-spacing:-.067em;word-spacing:.08em}
ul{padding:0;margin:3vw 0;list-style:none}li{border-top:1px solid;padding:9px 0;font-size:clamp(17px,1.7vw,25px);font-weight:590}
@media(min-width:741px) and (max-height:640px){
 .hero{--available:max(300px,calc(100svh - max(8vw,80px)));min-height:var(--available)}
 .tilt{width:min(19vw,calc(var(--available)*.34 - 18px));top:40%}
 .hero h1{font-size:min(31vw,calc(var(--available)*.61))}
 .seal{font-size:min(2.4vw,calc(var(--available)*.054));top:42%}
 #choice{font-size:min(4.5vw,calc(var(--available)*.11))}
 #swatches button{padding:10px 17px}
}
@media(max-width:740px){
 body{--edge:5vw}header{padding-block:18px}nav{gap:13px}.bubble{padding:7px 12px;font-size:13px;gap:5px;min-height:44px}nav button{font-size:13px}
 .hero{min-height:max(700px,calc(100svh - 80px))}.hero h1{top:10%;font-size:min(44vw,20svh);left:47%}
 .tilt{width:min(40vw,19svh);top:48%;left:57%}.seal{top:49%;left:14%;font-size:min(5.5vw,2.8svh);transform:rotate(-13deg)}
 .flavours{display:grid;justify-items:center;justify-content:center;text-align:center;gap:23px;bottom:5%}
 #choice{font-size:min(11vw,6.4svh)}#swatches button{padding:11px 18px}
 .packs{display:flex;flex-direction:column;gap:10px;margin:26px 0 17px}
 .packs article{display:grid;grid-template-columns:23% 1fr;place-items:center;padding:17px;border-radius:18px}
 .packs .citrus{grid-row:1/3;width:100%;margin:0}.packs .row{font-size:19px;margin-top:9px}
 .end{font-size:14px}.inside{grid-template-columns:1fr;gap:42px;padding-top:25px}
 .fruit .citrus{width:min(72vw,35svh)}.inside h2{font-size:13vw}ul{margin:25px 0}
}
@media(min-width:500px) and (max-width:740px){
 .seal{left:calc(57% - min(20vw,9.5svh) - 10svh)}
}
@media(max-width:360px){nav{gap:7px}nav button{font-size:12px}.bubble{font-size:12px}.logo{font-size:34px}}`,
  setup:({$,all})=>{
    const types=[
      ['Blood orange','#ffbfd1','#f84a20','#ffda2f','#40151b','Blood orange juice'],
      ['Yuzu lime','#e6fa85','#c5ef29','#fff2a8','#103e28','Yuzu and lime juice'],
      ['Wild berry','#b8afff','#fa73ce','#d7e4ff','#31195b','Raspberry and blackberry juice']
    ]
    function colours(el,data){
      ;['--soda','--juice','--peel','--char'].forEach((v,i)=>el.style.setProperty(v,data[i+1]))
    }
    function select(i){
      const data=types[i]
      colours(document.body,data)
      for(const s of ['#choice','#inside-name','#can-name'])$(s).textContent=data[0]
      $('#juice').textContent=data[5]
      all('#swatches button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.can').animate([{transform:'rotate(9deg) translateY(-4%)'},{transform:'none'}],{duration:360,easing:'ease-out'})
    }
    const counts=[0,0,0]
    function sync(){
      const sum=counts.reduce((a,b)=>a+b,0)
      $('#tally').textContent=sum+' / 6'
      $('#bag-count').textContent=sum
      $('#help').textContent=sum===6?'Your six-pack is ready.':(6-sum)+' more to fill the box.'
      all('.packs article').forEach((card,i)=>{
        card.querySelector('output').textContent=counts[i]
        card.querySelector('button').disabled=!counts[i]
        card.querySelector('button:last-child').disabled=sum===6
      })
    }
    all('#swatches button').forEach((b,i)=>{
      b.onclick=()=>select(i)
      const tile=document.createElement('article')
      colours(tile,types[i])
      tile.innerHTML='<div class="citrus"></div><h3>'+types[i][0]+'</h3><div class="row"><button>−</button><output>0</output><button>+</button></div>'
      tile.querySelectorAll('button').forEach((btn,j)=>{
        btn.setAttribute('aria-label',(j?'Add ':'Remove ')+types[i][0])
        btn.onclick=()=>{counts[i]+=j?1:-1;sync()}
      })
      $('#packs').append(tile)
    })
    $('#reset').onclick=()=>{counts.fill(0);sync()}
    select(0);sync()
  }
})
