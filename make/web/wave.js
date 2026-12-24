siteKit.add({
 id:'wave',name:'Three Impressions',category:'Editorial',type:'Gelasio and Geist Mono',palette:['#f5f1e6','#14263c','#ad2d15'],images:['wave','wave-2','wave-3'],fonts:['book','slant'],
 about:'Compare three prints of Hokusai’s wave. Look closely at the foam, the sky and the boats.',
 why:'Study three impressions of one print with a movable comparison divider.',
 method:'Scale the complete work to the available space. Use a single spot colour for navigation and point out the difference that matters. Include a keyboard alternative to dragging.',
 tags:'museum Japanese woodblock Hokusai art culture Great Wave prints gallery image before after slider comparison archive',
 views:[
  ['Exhibition','Set the artwork against a warm paper background. Give a simple name to the comparison.'],
  ['Print comparison','Put the same part of the two prints under a draggable split. Use the short labels above it to identify each side.'],
  ['Collection','Lay out all three impressions with their catalogue numbers and a link back to the comparison.']
 ],
 html:`
<header><button class="stamp row" data-go="0"><span aria-hidden="true">三</span>Print Room</button>
<nav><button data-tab data-go="0">Exhibition</button><button data-tab data-go="1">Compare</button><button data-tab data-go="2">Index</button></nav></header>
<main>
<section data-view class="exhibit">
 <div class="label"><div class="mono">Katsushika Hokusai</div><h1>One wave.<br><i>Three <br>impressions.</i></h1><p>Look closely at the foam, the sky and the boats in three prints of the same wave.</p>
 <button class="cta" data-go="1">Compare prints &nbsp; →</button></div>
 <figure><img src="@wave" alt="Hokusai’s Great Wave curling above three boats"><figcaption>Under the Wave off Kanagawa &nbsp; / &nbsp; The Metropolitan Museum of Art</figcaption></figure>
</section>
<section data-view class="reader" hidden>
  <div class="row space captions mono"><span>JP1847</span><button id="other" title="Switch the right impression">JP2972 &nbsp; ⇄</button></div>
  <figure id="reveal">
   <img id="first" alt="First impression">
   <img id="second" alt="Second impression">
   <span id="grip" aria-hidden="true">↔</span>
   <input type="range" aria-label="Show more of the left print" min="0" max="100" value="49">
  </figure>
  <p>Drag to compare the sky. Select the right catalogue number to change prints.</p>
</section>
<section data-view class="catalog" hidden>
 <div class="row space"><h2>Impressions</h2><span class="mono">01 to 03</span></div>
 <div id="prints">
   <button><span>01 &nbsp; JP1847</span></button>
   <button><span>02 &nbsp; JP2972</span><img src="@wave-2" alt="The Great Wave in muted green and sand"></button>
   <button><span>03 &nbsp; JP10</span><img src="@wave-3" alt="The Great Wave with a deep blue sea"></button>
 </div>
 <p>Choose a print to open the comparison. Images courtesy of The Metropolitan Museum of Art, Open Access.</p>
</section></main>`,
 css:`
body{padding:0 4.6vw}
header{height:clamp(77px,7.2vw,113px);border-bottom:1px solid}
.stamp{gap:11px;font:500 clamp(22px,2.2vw,41px) Gelasio,Georgia,serif;letter-spacing:-.045em}
.stamp span{color:var(--paper);border-radius:50%;background:var(--accent);width:1.56em;aspect-ratio:1;display:grid;place-items:center;font-size:.85em}
.exhibit{display:grid;grid-template-columns:.87fr 1.25fr;gap:4.1vw;align-items:center;min-height:calc(100svh - clamp(77px,7.2vw,113px));padding:3.5vw 0}
h1,h2{font:400 7.4vw/.94 Gelasio,Georgia,serif;letter-spacing:-.076em}
h1{margin:3vw 0 2vw}
i{color:var(--accent)}
p{font-size:clamp(16px,1.48vw,24px);letter-spacing:-.026em;max-width:34ch}
.cta{margin-top:2.1vw;border-bottom:1px solid;padding:10px 0;font-weight:580;font-size:clamp(17px,1.29vw,23px)}
.cta:hover{color:var(--accent)}
.exhibit img{width:100%}
figcaption{margin-top:13px;font:italic clamp(13px,1.05vw,18px)/1.38 Gelasio,Georgia,serif}
.reader{width:min(90%,102svh);margin:auto}
.captions{padding:1.6vw 0;font-size:16px}
#reveal{position:relative;aspect-ratio:600/403;--cut:49%;background:#edd8b2}
#reveal img,#reveal input{position:absolute;inset:0;width:100%;height:100%;margin:0}
#reveal #second{clip-path:inset(0 0 0 var(--cut))}
#reveal input{opacity:0;cursor:ew-resize;touch-action:pan-y}
#reveal:focus-within{outline:2px solid var(--accent);outline-offset:4px}
#grip{position:absolute;left:var(--cut);top:0;bottom:0;display:grid;place-items:center;font-size:23px;color:white;width:2px;background:var(--accent);text-indent:-.52em}
#grip:before{content:"";position:absolute;width:42px;height:42px;border-radius:50%;background:var(--accent);left:-20px;top:calc(50% - 21px);z-index:-1}
#grip{isolation:isolate}
.reader p,.catalog p{max-width:62ch;margin:18px auto;text-align:center;font-size:clamp(15px,1.18vw,20px)}
.catalog{padding:4vw 0}.catalog .row{align-items:end}
#prints{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:3.2vw 0 4vw}
#prints button{display:flex;flex-direction:column;gap:14px;padding-top:12px;border-top:1px solid;font:500 14px "Geist Mono"}
#prints button:hover{color:var(--accent)}
#prints img{width:100%;height:auto}
@media(max-width:790px){
 body{padding:0 5vw}header{height:76px}.stamp{font-size:20px;gap:7px}.stamp span{font-size:14px}
 nav{gap:11px}nav button{font-size:12px}
 .exhibit{display:flex;flex-direction:column-reverse;align-items:stretch;justify-content:start;gap:36px;padding:30px 0}
 h1{font-size:13.5vw;margin:17px 0 19px}h1 i br{display:none}h1 i br:after{content:" "}
 .label p{font-size:17px}.cta{margin-top:16px}
 .reader{width:100%;padding:13svh 0}.captions{padding:12px 0}.captions button{min-height:44px}.reader p{margin-top:30px}
 .catalog{padding:35px 0}.catalog h2{font-size:12vw}
 #prints{grid-template-columns:1fr;margin:27px 0}
 #prints button{display:grid;grid-template-columns:36% 1fr;align-items:center;text-align:left}
}
@media(max-width:375px){.stamp{font-size:17px}.stamp span{display:none}nav button{font-size:11px}}
`,
 setup:({$,all,show})=>{
   const rows=all('#prints button')
   rows[0].append($('.exhibit img').cloneNode())
   const originals=all('#prints img')
   let right=1
   function compare(n){
     right=n===0?1:n
     $('#first').src=originals[0].src;$('#second').src=originals[right].src
     $('#other').textContent=rows[right].querySelector('span').textContent.trim().split(/\s+/).pop()+' ⇄'
   }
   $('#reveal input').oninput=e=>$('#reveal').style.setProperty('--cut',e.target.value+'%')
   $('#other').onclick=()=>compare(right===1?2:1)
   rows.forEach((b,i)=>b.onclick=()=>{compare(i);show(1)})
   compare(1)
 }
})
