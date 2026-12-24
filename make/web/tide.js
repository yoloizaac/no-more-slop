siteKit.add({
  id:'tide',name:'Pelagic Index',category:'Editorial',type:'Gelasio and Geist Mono',palette:['#061d23','#e2f6ed','#91ecdd'],images:['jelly','shoal','shafts'],fonts:['book','slant'],
  about:'The Pelagic Index looks closely at jellyfish: the bell, the bloom and first light.',
  why:'Let a visitor move through an illustrated dive by following a single light.',
  method:'Pin the name of the current scene to the left edge. Leave enough open water around the subject for annotation. Use an explicit control for camera changes so people can read at their own pace.',
  tags:'ocean science storytelling conservation underwater immersive cinematic dark jellyfish nature marine',
  views:[
    ['The bell','Balance a large italic heading with a single illuminated subject. Let readers turn the annotations on and off.'],
    ['The bloom','Pull back to the group and tie the new view to the previous subject with a small editorial note.'],
    ['Light above','Move the title nearer the waterline. Keep the strongest part of the beam free of text.']
  ],
  html:`
<header><button class="brand" data-go="0"><svg width="42" height="40" viewBox="0 0 42 40" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width="1.5"><ellipse cx="21" cy="20" rx="19" ry="18"/><ellipse cx="21" cy="20" rx="12" ry="18"/><ellipse cx="21" cy="20" rx="5" ry="18"/><path d="M2 20H40M5 10Q21 15 37 10M5 30Q21 25 37 30"/></g></svg>Pelagic Index</button>
  <button id="annotate" aria-pressed="true" class="mono">Hide notes −</button></header>
<main>
<section data-view>
 <img src="@jelly" alt="A luminous illustrated jellyfish drifting across deep water">
 <div class="copy"><span class="mono">01 &nbsp; / &nbsp; A closer look</span><h1>The<br><i>bell.</i></h1></div>
 <div class="note"><strong class="mono">The rim</strong><p>Trace the line where the bright edge folds back on itself.</p></div>
</section>
<section data-view hidden>
 <img src="@shoal" alt="A group of drifting translucent jellyfish in the water">
 <div class="copy"><span class="mono">02 &nbsp; / &nbsp; A wider view</span><h1>The<br><i>bloom.</i></h1></div>
 <div class="note"><strong class="mono">At a distance</strong><p>Watch the small silhouettes drift through the gap between the two nearest bells.</p></div>
</section>
<section data-view hidden>
 <img src="@shafts" alt="Fish passing under the sunlit surface of the water">
 <div class="copy"><span class="mono">03 &nbsp; / &nbsp; Looking up</span><h1>First<br><i>light.</i></h1></div>
 <div class="note"><strong class="mono">Silhouettes</strong><p>A small school of fish marks the edge of the light. Look just below the surface.</p></div>
</section>
</main>
<footer class="row space"><span class="mono">Field studies &nbsp; / &nbsp; 01 to 03</span>
<nav><button data-tab data-go="0">Bell</button><button data-tab data-go="1">Bloom</button><button data-tab data-go="2">Light</button></nav>
<button id="next" aria-label="Next scene">→</button></footer>`,
  css:`
body{--gutter:5vw;background:#04141e}
header,footer{position:absolute;inset:0 var(--gutter) auto;z-index:2;padding:2.7vw 0}
.brand{font:italic 400 clamp(23px,2.2vw,41px)/1 Gelasio,Georgia,serif;display:flex;align-items:center;gap:.47em;letter-spacing:-.046em}
.brand svg{width:1.32em}
#annotate{border:1px solid #d5fffa66;padding:12px 18px;border-radius:24px}
section{min-height:max(600px,100svh);isolation:isolate;position:relative;overflow:hidden}
section img,section:after{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
section img{object-position:50% 42%}
section:after{content:"";background:linear-gradient(90deg,#01141fc2,transparent 38%,transparent 60%,#010f17a6),linear-gradient(to top,#00131db0,transparent 22%,transparent 76%,#00151b87)}
.copy{position:absolute;top:28%;left:var(--gutter)}
h1{font:400 clamp(86px,11.6vw,247px)/.81 Gelasio,Georgia,serif;letter-spacing:-.083em;margin:2.2vw 0 0}
h1 i{color:var(--accent)}
.note{position:absolute;right:var(--gutter);top:46%;max-width:16vw;font-size:clamp(15px,1.24vw,22px);line-height:1.38;text-shadow:0 1px 9px #04141e}
.note p{margin-top:9px;max-width:22ch}
.note:before{content:"";position:absolute;right:106%;top:.71em;height:1px;width:9vw;background:#bff8ea98}
.note:after{content:"";position:absolute;right:calc(106% + 9vw);top:calc(.71em - 4px);width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 5px #bff8ea39}
body[data-screen="1"] .note{top:26%}body[data-screen="2"] .note{top:52%}
body.quiet .note{display:none}
footer{inset:auto var(--gutter) 0;border-top:1px solid #cae8e64a;padding:1.65vw 0 2.2vw}
nav{position:absolute;left:50%;transform:translateX(-50%);gap:3.5vw}
nav button{font-size:clamp(16px,1.6vw,26px);opacity:.65}
nav button[aria-current=page]{opacity:1;color:var(--accent)}
#next{font-size:28px;border:1px solid #d2edee8c;width:54px;border-radius:50%;aspect-ratio:1}
#next:hover,#annotate:hover{background:var(--accent);color:#08242a}
@media(max-width:740px){
 body{--gutter:6.1vw}header{padding-top:17px}.brand{font-size:22px}#annotate{font-size:10px;padding:11px 12px}
 section{min-height:100svh}section img{height:86%;object-position:51% 40%}
 section:after{background:linear-gradient(to top,#04141e 14%,#04141e77 42%,transparent 75%,#04141eaa)}
 .copy{top:auto;bottom:29%}h1{font-size:clamp(52px,17.4vw,105px);margin-top:11px;letter-spacing:-.07em}h1 br{display:none}h1 i:before{content:" "}
 .note,body[data-screen="1"] .note,body[data-screen="2"] .note{top:auto;bottom:14%;left:var(--gutter);right:auto;max-width:85vw;line-height:1.3;font-size:14px}
 .note p{margin-top:4px;max-width:38ch}.note:before,.note:after{display:none}
 footer{padding:14px 0 19px}footer span{display:none}nav{position:static;transform:none;gap:26px}#next{width:46px}
}
@media(max-width:740px) and (max-height:700px){.copy{bottom:35%}.note,body[data-screen="1"] .note,body[data-screen="2"] .note{bottom:17%}}
`,
  setup:({$})=>{
    $('#annotate').onclick=()=>{
      const off=document.body.classList.toggle('quiet')
      $('#annotate').textContent=off?'Show notes +':'Hide notes −'
      $('#annotate').setAttribute('aria-pressed',String(!off))
    }
    $('#next').onclick=()=>document.querySelector('nav button[data-go="'+((+document.body.dataset.screen+1)%3)+'"]').click()
  }
})
