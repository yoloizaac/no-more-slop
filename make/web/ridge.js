siteKit.add({
 id:'ridge',name:'Berg Journal',category:'Editorial',type:'Gelasio with Geist Mono',palette:['#e7ebdf','#173429','#c74b24'],
 images:['ridge','climb','dawn','lake'],fonts:['book','slant'],
 about:'A day walk on the high route: the stops, the climb and what to pack if you bring a camera.',
 why:'Pair a photographic travel journal with a route profile and a packing list.',
 method:'Use the photographs to establish place. Once a reader enters the route, switch to a shared distance scale. Keep the selected stop visible in both the diagram and caption.',
 tags:'travel editorial outdoor alpine mountains hiking guide nature map field trip notebook photography cabin hotel',
 views:[
   ['Photo essay','Use a panorama as a masthead. Give each of the three small stops its own visual landmark.'],
   ['Route profile','Keep a single line between stops. Link the selected point, distance and photograph.'],
   ['Packing list','Set the list beside a full-height image. Update the pack count as a visitor checks each item.']
 ],
 html:`
<header><button class="brand row" data-go="0"><svg viewBox="0 0 44 29" width="47" aria-hidden="true"><path d="M2 27 16 3 30 27ZM13 27 27 3 41 27Z" fill="none" stroke="currentColor" stroke-width="3"/></svg>Berg</button>
<nav><button data-tab data-go="0">Journal</button><button data-tab data-go="1">Route</button><button data-tab data-go="2">Pack</button></nav></header>
<main>
<section data-view>
 <div class="mast">
  <img src="@lake" alt="Mountain summits reflected in a still lake">
  <div><p class="mono">A walking journal &nbsp; / &nbsp; Vol. 04</p><h1>The high <i>route</i></h1></div>
  <button class="round" data-go="1" aria-label="Explore the route">↗</button>
 </div>
 <div class="stops" id="stops">
  <button><img src="@dawn" alt="A lake in first light"><span><small>01 / 07:10</small>Still water</span></button>
  <button><img src="@ridge" alt="Green hills under a ridge"><span><small>02 / 10:40</small>Upper meadow</span></button>
  <button><img src="@climb" alt="An alpine pass"><span><small>03 / 14:00</small>On the pass</span></button>
 </div>
</section>
<section data-view hidden class="height">
 <div class="map"><span class="mono">Day walk / Illustrative route</span>
 <h2 id="stop" aria-live="polite"></h2><p id="desc"></p>
 <svg viewBox="0 0 590 240" role="img" aria-label="An illustrative elevation profile with three marked stops">
  <path d="M16 235V175L42 170 53 180 67 167 92 172 114 153 135 164 141 142 176 129 190 134 213 109 231 119 244 128 268 104 289 105 312 123 328 94 339 101 363 76 385 105 410 99 440 89 465 68 478 76 500 42 524 25 548 35 576 7V235Z" fill="#b9c9ad" stroke="#254232" stroke-width="2"/>
  <path d="M16 175 268 104 524 25" fill="none" stroke="var(--accent)" stroke-dasharray="5 5" stroke-width="2"/>
  <g fill="var(--paper)" stroke="var(--ink)" stroke-width="3"><circle cx="16" cy="175" r="8"/><circle cx="268" cy="104" r="8"/><circle cx="524" cy="25" r="8"/></g>
 </svg>
 <div id="distance" class="row space"><button>0 km</button><button>4.6 km</button><button>9 km</button></div>
 </div>
 <figure id="vista"></figure>
</section>
<section data-view class="pack" hidden>
 <figure id="mist"></figure>
 <div><span id="count" class="mono"></span><h2>Before you go</h2>
 <p>A photographer’s kit for a day on the trail.</p>
 <div class="checks">
  <label><input type="checkbox" checked> Camera body</label><label><input type="checkbox" checked> Wide-angle lens</label>
  <label><input type="checkbox"> Spare batteries</label><label><input type="checkbox"> Memory cards</label>
  <label><input type="checkbox"> Lens cloth</label>
 </div><button class="clear" id="reset">Clear checks ↺</button></div>
</section>
</main>`,
 css:`
header,main{width:91%;margin:auto}
header{height:clamp(76px,6.4vw,105px)}
.brand{font:550 clamp(34px,3.4vw,51px)/1 Gelasio,Georgia,serif;letter-spacing:-.08em;gap:10px}
.brand svg{width:1em}
nav button{font-weight:550}
.mast{position:relative;height:54svh;min-height:330px;background:#112d21;color:#faf5da;display:flex;align-items:flex-end;justify-content:space-between;padding:3.04vw;isolation:isolate;overflow:hidden}
.mast img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-position:50% 58%;mix-blend-mode:luminosity;opacity:.89}
.mast:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent,#14271922 37%,#11231ece);z-index:-1}
h1,h2{font:400 10.5vw/.91 Gelasio,Georgia,serif;letter-spacing:-.085em}
h1{margin-top:1.4vw}h2{font-size:6.22vw;margin:2.1vw 0 1.4vw}
.round{background:#efe4a2;color:var(--ink);width:6.1vw;aspect-ratio:1;font-size:3.06vw;line-height:1.1;border-radius:50%;flex:none}
.round:hover{background:#fff}
.stops{display:grid;grid-template-columns:repeat(3,1fr);margin-top:2.1vw}
.stops button{display:flex;align-items:center;gap:1.45vw;text-align:left;padding-left:2vw;border-left:1px solid #15382957}
.stops button:first-child{padding-left:0;border-left:0}
.stops img{height:17.2svh;max-height:12vw;aspect-ratio:.855}
.stops small{display:block;font:500 13px "Geist Mono";margin-bottom:1vw;color:#a83a17}
.stops span{font:400 clamp(20px,2.11vw,41px)/1 Gelasio,Georgia,serif;letter-spacing:-.049em}
.stops button:hover span{color:var(--accent)}
.height,.pack{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6vw;padding:2.4vw 0 3vw;border-top:1px solid var(--ink)}
figure img{width:100%;height:75svh}
section p:not(.mono){font-size:clamp(18px,1.46vw,25px);max-width:35ch}
.map svg{width:100%;margin-top:2.7vw}
circle.active{fill:var(--accent);stroke:var(--accent)}
#distance button{padding:12px 0;font:540 16px "Geist Mono"}
#distance [aria-pressed=true]{color:#a83a17;text-decoration:underline;text-underline-offset:5px}
.checks{margin:2.6vw 0 2vw}
label{border-top:1px solid #17342966;padding:12px 0;display:flex;align-items:center;gap:14px;cursor:pointer;font-size:clamp(16px,1.38vw,25px)}
input{accent-color:var(--ink);width:21px;height:21px}
label:has(:checked){text-decoration:line-through;color:#526453}
.clear{border-bottom:1px solid}
@media(max-width:780px){
 .mast{height:45svh;min-height:285px;padding:7vw 5vw}
 h1{font-size:16vw;max-width:7ch;line-height:.91;margin-top:3vw}h2{font-size:14vw;margin:20px 0}
 .round{width:52px;font-size:25px}.clear{padding:18px 0 4px;margin-top:-14px}
 .stops{grid-template-columns:1fr;margin:17px 0}
 .stops button,.stops button:first-child{padding:9px 0;gap:18px;border:none;border-bottom:1px solid #1734294d}
 .stops img{width:27%;height:9.5svh;max-height:25vw}.stops small{font-size:11px;margin-bottom:7px}.stops span{font-size:25px}
 .pack,.height{display:flex;flex-direction:column;align-items:stretch;margin:0 0 35px;padding-top:20px;gap:30px}
 .height{flex-direction:column-reverse}
 figure img{height:32svh}#mist img{height:24svh}.checks{margin:26px 0 17px}
}
`,
 setup:({$,all,show})=>{
    const stops=all('#stops button')
    const copy=['Mist still hangs between the trees. The reflection lasts only a few minutes.','From the meadow, the whole length of the ridge comes into view.','A narrow path crosses the old scree. The lake below looks almost black.']
    function select(i){
      $('#stop').textContent=stops[i].querySelector('span').lastChild.textContent
      $('#desc').textContent=copy[i]
      $('#vista').replaceChildren(stops[i].querySelector('img').cloneNode())
      all('circle').forEach((circle,n)=>circle.classList.toggle('active',i===n))
      all('#distance button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)))
    }
    $('#mist').append(stops[0].querySelector('img').cloneNode())
    stops.forEach((b,i)=>b.onclick=()=>{select(i);show(1)})
    all('#distance button').forEach((b,i)=>b.onclick=()=>select(i))
    select(1)
    const count=()=>$('#count').textContent=all('input:checked').length+' of 5 items packed'
    all('input').forEach(b=>b.onchange=count)
    $('#reset').onclick=()=>{all('input').forEach(b=>b.checked=false);count()}
    count()
 }
})
