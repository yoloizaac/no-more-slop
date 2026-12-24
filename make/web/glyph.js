siteKit.add({
  id:'glyph',name:'Counter Type',category:'Tools',type:'Big Shoulders Stencil and Geist Mono',palette:['#cdd7fa','#171737','#e3492c'],images:[],fonts:['display','soft'],
  about:'Try your own word in three typefaces. Change the weight and the spacing, then look closely at every letter.',
  why:'Try a word in three typefaces and see how weight, width and spacing change the line.',
  method:'Use a single oversized specimen as the cover. Keep the word, face and settings when moving into the editor. Make the specimen fit the viewport as the visitor types.',
  tags:'typography design tool editor font foundry tester letter glyph stencil blue editorial',
  views:[
    ['Specimen','Set one word to fill a ruled field and keep controls away from the strokes.'],
    ['Type tester','Let the visitor change the sample, weight and tracking while the same word stays on screen.'],
    ['Character set','Pair a selectable alphabet with one oversized glyph and its character code.']
  ],
  html:`
<header><button data-go="0" class="brand">Counter<span>◉</span></button>
<nav><button data-tab data-go="0">Faces</button><button data-tab data-go="1">Try type</button><button data-tab data-go="2">Glyphs</button></nav></header>
<main>
 <h1 class="unseen" data-crop>Counter, three typefaces to try</h1>
 <section data-view class="cover">
  <div class="row space strip mono"><span id="face-name"></span><span>Specimen <b id="edition"></b> / 03</span></div>
  <div class="stage"><div data-word>Rhythm</div></div>
  <div class="row space choices"><div id="faces" class="row"><button>Stencil</button><button>Geist</button><button>Alegreya</button></div>
   <button data-go="1" class="continue">Try your word ↗</button></div>
 </section>
 <section data-view class="tester" hidden>
  <div class="row space strip"><label for="word">Type a word</label><button id="clear" class="mono">Reset ↺</button></div>
  <input id="word" maxlength="22" value="Rhythm" autocomplete="off" placeholder="A word">
  <div class="stage"><div data-word></div></div>
  <div class="dials">
    <label>Typeface<select id="family"><option>Big Shoulders Stencil</option><option>Geist</option><option>Alegreya Sans</option></select></label>
    <label for="weight">Weight <output id="kg"></output><input type="range" min="100" max="900" step="10" value="730" id="weight"></label>
    <label for="tracking">Letter spacing <output id="em"></output><input type="range" min="-5" max="14" value="-2" id="tracking"></label>
  </div>
 </section>
 <section data-view class="charset" hidden>
   <div class="character"><span id="big">R</span><small id="code" class="mono">U+0052</small></div>
   <div><h2>Character set</h2><div id="alphabet"></div></div>
 </section>
</main>`,
  css:`
body{padding:0 4.3vw}
header{height:clamp(79px,7vw,126px);border-bottom:2px solid var(--ink)}
.brand{font:800 clamp(28px,3vw,53px) "BS Stencil",Arial,sans-serif;letter-spacing:-.005em}
.brand span{vertical-align:super;font-size:.42em;margin-left:4px}
nav button{font-size:clamp(14px,1.41vw,22px);letter-spacing:-.038em}
.strip{padding:1.8vw 0 2.3vw}
.stage{height:min(36vw,56svh);grid-template-columns:minmax(0,1fr);border-block:1px solid #17173777;position:relative;display:grid;place-items:center;background:linear-gradient(transparent 49.85%,#17173737 49.85% 50.15%,transparent 50.15%),repeating-linear-gradient(90deg,#17173720 0 1px,transparent 1px 10%)}
.stage:after,.stage:before{content:"";width:11px;height:11px;border-radius:50%;background:var(--accent);position:absolute;left:-4px;top:-5px}
.stage:after{left:auto;top:auto;right:-4px;bottom:-5px}
[data-word]{line-height:1;white-space:pre;max-width:100%}
.choices{padding:2.25vw 0;gap:12px}
#faces{gap:8px}
#faces button,.continue{border:1px solid;padding:.61em 1.2em;border-radius:50px;font-size:clamp(15px,1.43vw,25px)}
#faces [aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.continue{background:var(--ink);color:white}
.tester .stage{height:43svh}
#word{border:none;background:none;border-bottom:1px solid var(--ink);font-size:clamp(24px,2.8vw,47px);width:100%;padding:0 0 7px;letter-spacing:-.046em;margin-bottom:2.5vw}
.dials{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5vw;padding-top:2.6vw}
label{font-size:clamp(16px,1.32vw,21px);font-weight:550}
input[type=range],select{display:block;width:100%;accent-color:var(--ink);margin-top:16px;min-height:42px}
select{border:1px solid var(--ink);background:var(--paper);font-size:16px;padding:6px 10px}
output{float:right;font:500 14px "Geist Mono"}
.charset{display:grid;grid-template-columns:1fr 1fr;gap:6vw;align-items:center;padding:3.5vw 0}
.character{position:relative;height:69svh;display:grid;place-items:center;background:var(--ink);color:var(--paper)}
.character small{position:absolute;bottom:6%;left:6%}
#big{line-height:1;font-size:min(31vw,52svh)}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
h2{font:750 clamp(36px,4.8vw,90px)/1.1 "BS Stencil",Arial,sans-serif;margin-bottom:2vw}
#alphabet{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:3px}
#alphabet button{min-width:0;line-height:1;aspect-ratio:1;font-size:2.7vw;border:1px solid #16173560}
#alphabet [aria-pressed=true],#alphabet button:hover{background:var(--ink);color:var(--paper)}
@media(max-width:730px){
 body{padding:0 5vw}nav button{font-size:13px}
 .strip{padding:34px 0;gap:24px}.strip button{min-height:44px;margin-block:-12px}.strip span:last-child{text-align:right}
 .stage{height:48svh}.tester .stage{height:29svh}
 .choices{flex-direction:column;gap:19px;align-items:stretch;padding:29px 0}#faces button{flex:1}.continue{padding-block:14px}
 #faces button{font-size:14px;padding:12px 6px}
 .dials{grid-template-columns:1fr;gap:17px;margin-top:26px}
 input[type=range],select{margin:3px 0 0}
 .charset{grid-template-columns:minmax(0,1fr);gap:19px;padding-top:24px}
 .character{height:37svh}#big{font-size:27svh}
 #alphabet button{font-size:clamp(20px,6.6vw,38px)}
 #word{margin-bottom:24px}
}
`,
  setup:({$,all})=>{
    const faces=['BS Stencil','Geist','Alegreya Sans']
    const probe=document.createElement('canvas').getContext('2d')
    function refresh(){
      const choice=$('#family').selectedIndex
      const weight=$('#weight'),locked=choice===2
      const n=locked?800:+weight.value
      weight.disabled=locked
      const spacing=+$('#tracking').value/100
      $('#kg').value=n;$('#em').value=spacing.toFixed(2)+' em'
      $('#face-name').textContent=$('#family').selectedOptions[0].textContent
      $('#edition').textContent='0'+(choice+1)
      all('#faces button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===choice)))
      const font=faces[choice],word=$('#word').value.trim()||'Aa'
      for(const block of all('[data-word],#big,#alphabet')){
        block.style.fontFamily='"'+font+'",sans-serif';block.style.fontWeight=n
      }
      probe.font=n+' 100px "'+font+'"'
      for(const el of all('[data-word]')){
        const frame=el.parentElement
        if(!frame.clientWidth)continue
        el.textContent=word
        el.style.letterSpacing=spacing+'em'
        const units=probe.measureText(word).width/100+spacing*word.length
        el.style.fontSize=Math.min(frame.clientWidth*.965/Math.max(.1,units),frame.clientHeight*.81)+'px'
      }
    }
    for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'){
      const b=document.createElement('button')
      b.textContent=letter
      b.onclick=()=>{
        $('#big').textContent=letter
        $('#code').textContent='U+'+letter.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0')
        all('#alphabet button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
      }
      $('#alphabet').append(b)
    }
    all('#alphabet button')[17].click()
    all('#faces button').forEach((b,i)=>b.onclick=()=>{$('#family').selectedIndex=i;refresh()})
    for(const input of all('.tester input,.tester select'))input.oninput=refresh
    $('#clear').onclick=()=>{$('#word').value='Rhythm';$('#tracking').value=-2;$('#weight').value=730;$('#family').selectedIndex=0;refresh()}
    new ResizeObserver(refresh).observe(document.body)
    all('.stage').forEach(el=>new ResizeObserver(refresh).observe(el))
    document.fonts.addEventListener('loadingdone',refresh)
    refresh()
  }
})
