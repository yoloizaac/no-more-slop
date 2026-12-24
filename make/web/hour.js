siteKit.add({
 id:'hour',name:'Meridian 01',category:'Shop',type:'Gelasio and Geist Mono',palette:['#191712','#f2ebda','#d8b477'],images:['watch','dial'],fonts:['book','slant'],
 about:'Meridian 01 is a watch in steel and leather. Look closely at the dial and set the hands yourself.',
 why:'Introduce a watch at full scale, inspect the dial and try the movement.',
 method:'Stage the product first, then offer a closer view. Anchor the dial labels to one edge and let a visitor change the viewing scale. Use the final page to demonstrate what moves.',
 tags:'luxury product watch ecommerce cinematic photography detail clock instrument premium industrial',
 views:[
  ['Timepiece','Place a single model name below the case and keep the close-up control easy to find.'],
  ['Dial inspection','Give the magnified dial its own frame. Let the visitor adjust magnification without resizing the page.'],
  ['Movement study','Draw the hour marks at equal angles. Let a thumb or arrow key move the hands.']
 ],
 html:`
<header><button class="mark" data-go="0">MERIDIAN</button><nav><button data-tab data-go="0">01</button><button data-tab data-go="1">Dial</button><button data-tab data-go="2">Movement</button></nav></header>
<main>
 <section data-view class="product">
  <img src="@watch" alt="Steel watch on a wooden desk in the afternoon light">
  <div class="intro"><div class="mono">No. 01 &nbsp; / &nbsp; Steel and leather</div><h1>Meridian <i>01</i></h1></div>
  <button data-go="1" class="link">Inspect the dial <span>↗</span></button>
 </section>
 <section data-view class="detail" hidden>
  <figure><img src="@dial" alt="The hands and indices of the dark dial" id="dial"></figure>
  <div class="copy"><p class="mono">01 &nbsp; / &nbsp; Details</p><h2>The<br><i>seconds.</i></h2><p>A thin orange hand crosses the minute track. Look for the gap between the long marks and the numbers.</p>
   <label for="zoom" class="mono row space">Magnification <output id="factor">1.00×</output></label>
   <input id="zoom" type="range" min="100" max="230" value="100">
   <button data-go="2" class="link">Study the hands <span>↗</span></button>
  </div>
 </section>
 <section data-view class="movement" hidden>
  <div class="copy"><div class="mono">02 &nbsp; / &nbsp; Movement study</div><h2>Set the<br><i>hands.</i></h2>
   <p>Move the minute hand around the dial. Watch the hour hand follow.</p>
   <label class="mono row space" for="minute">Dial time <output id="clock"></output></label>
   <input type="range" id="minute" min="0" max="719" value="610">
   <button class="link" id="reset">Return to 10:10 <span>↺</span></button>
  </div>
  <div class="clockface" role="img" aria-label="Interactive analogue watch face">
   <div class="ticks"></div>
   <div class="axis"></div><div id="short" class="hand"></div><div class="hand" id="long"></div><div id="sec" class="hand"></div>
  </div>
 </section>
</main>`,
 css:`
body{--edge:5vw}
header{position:absolute;inset:0 0 auto;z-index:2;padding:2vw var(--edge)}
.mark{font:500 clamp(16px,1.53vw,29px) Gelasio,Georgia,serif;letter-spacing:.28em}
nav button{font-size:clamp(14px,1.26vw,20px);font-weight:450;min-width:28px}
.product{position:relative;min-height:100svh;isolation:isolate}
.product img,.product:after{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.product:after{content:"";background:linear-gradient(#0d0a077c,transparent 37% 56%,#0e0904b5 92%)}
.intro{position:absolute;left:var(--edge);bottom:7%}
h1,h2{font:400 8.9vw/.93 Gelasio,Georgia,serif;letter-spacing:-.068em;margin-top:1.5vw}
h1 i,h2 i,label output{color:var(--accent)}
.link{display:inline-flex;align-items:center;gap:22px;font-size:clamp(16px,1.37vw,24px);padding:8px 0;border-bottom:1px solid var(--accent)}
.link span{font-weight:300;font-size:1.45em}
.link:hover{color:var(--accent)}
.product .link{position:absolute;bottom:8%;right:var(--edge)}
.detail,.movement{display:grid;align-items:center;min-height:100svh;padding:8vw var(--edge) 4vw;gap:6vw;grid-template-columns:1.46fr 1fr}
.movement{grid-template-columns:1fr 1.45fr}
.detail figure{overflow:hidden;height:72svh;background:#1c1b18}
.detail img{width:100%;height:100%;object-position:46% 51%;transform-origin:54% 52%}
h2{font-size:6.3vw}
h2+p{font-size:clamp(17px,1.37vw,22px);line-height:1.57;color:#d1c9ba;max-width:34ch;margin:2vw 0 3vw}
input{width:100%;margin:8px 0 2vw;accent-color:var(--accent);min-height:40px;cursor:ew-resize}
.clockface{width:min(44vw,71svh);justify-self:center;aspect-ratio:1;position:relative;isolation:isolate;border-radius:50%;background:radial-gradient(circle at 32% 20%,#42423e,#131416 72%);box-shadow:inset 0 0 0 3px #a9966e,inset 0 0 26px 4px #070706,0 24px 60px #0006;outline:1px solid var(--accent);outline-offset:8px}
.ticks{position:absolute;inset:3%;background:repeating-conic-gradient(var(--accent) 0 .38deg,transparent .38deg 6deg);border-radius:50%;mask:radial-gradient(circle,transparent 66%,black 66.4%)}
.number{position:absolute;transform:translate(-50%,-50%);font:400 min(3.44vw,5.3svh) Gelasio,Georgia,serif}
.hand{position:absolute;left:50%;top:50%;transform-origin:50% 100%;width:2.15%;height:24%;background:linear-gradient(90deg,#dba764,#fff5d3);clip-path:polygon(0 19%,50% 0,100% 19%,73% 100%,27% 100%)}
#long{height:34%;width:1.6%}
#sec{transform:translate(-50%,-100%) rotate(193deg);height:43%;background:#e6772c;width:.64%;clip-path:none}
.axis{width:5%;aspect-ratio:1;background:#423729;border-radius:50%;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:3px solid var(--accent);z-index:1}
@media(max-width:760px){
 header{padding-block:19px}.mark{letter-spacing:.13em}nav button{font-size:13px}
 .intro{bottom:22%}.product .link{left:var(--edge);right:auto;bottom:7%}h1{font-size:14vw;margin-top:19px}
 .product img{object-position:49% 50%}
 .detail,.movement{display:flex;flex-direction:column;padding:93px var(--edge) 32px;align-items:stretch;justify-content:flex-start;gap:29px}
 .movement{flex-direction:column-reverse;justify-content:flex-end;gap:42px}
 .detail figure{height:34svh}.clockface{width:min(75vw,38svh);align-self:center}.number{font-size:min(6vw,3.1svh)}
 h2{font-size:13vw;margin-top:16px}h2 br{display:none}h2 i:before{content:" "}h2+p{margin:16px 0 22px}
}`,
 setup:({$})=>{
   $('#zoom').oninput=e=>{
     const factor=e.target.value/100
     $('#dial').style.transform='scale('+factor+')'
     $('#factor').value=factor.toFixed(2)+'×'
   }
   for(let i=1;i<=12;i++){
     const n=document.createElement('span'),a=Math.PI*i/6
     n.className='number';n.style.left=50+37*Math.sin(a)+'%';n.style.top=50-37*Math.cos(a)+'%';n.textContent=i
     $('.clockface').append(n)
   }
   function hands(){
     const m=+$('#minute').value
     $('#short').style.transform='translate(-50%,-100%) rotate('+m*.5+'deg)'
     $('#long').style.transform='translate(-50%,-100%) rotate('+m*6+'deg)'
     $('#clock').value=(Math.floor(m/60)||12)+':'+String(m%60).padStart(2,'0')
   }
   $('#minute').oninput=hands;$('#reset').onclick=()=>{$('#minute').value=610;hands()};hands()
 }
})
