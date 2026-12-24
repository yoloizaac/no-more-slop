siteKit.add({
 id:'groove',name:'Side Room Radio',category:'Events',type:'Gelasio and Geist Mono',palette:['#f7905b','#291913','#411dd1'],images:[],fonts:['book','slant'],
 about:'Three records from Side Room FM. Play each one and read the notes from its sleeve.',
 why:'Use a record sleeve as a listening interface with three short original loops.',
 method:'Carry the current selection across the sleeve, tracklist and notes. Treat the play button as a consent step. Keep the record still until playback starts and honour reduced-motion settings.',
 tags:'audio radio music vinyl album design record event sound playlist listen original looping animation interactive',
 views:[
  ['Listening room','Build the turntable from concentric grooves with a contrasting centre label. Start audio only when requested.'],
  ['Tracklist','Present the releases as an ordered list. Select a record to change the active cover and its sound.'],
  ['Liner notes','Pair the selected sleeve with a short production note and an explicit play control.']
 ],
 html:`
<header><button class="logo" data-go="0"><i>◉</i> Side Room <b>FM</b></button><nav><button data-tab data-go="0">Listen</button><button data-tab data-go="1">Records</button><button data-tab data-go="2">Notes</button></nav></header>
<main>
<section data-view class="room">
 <div class="deck"><div class="lp"><div class="label"><b>sr.</b><small class="serial">SR 01</small></div></div><div class="sleeve"><span>sr.</span><i></i><small class="serial">SR 01</small></div></div>
 <div class="info">
  <div class="row space mono"><span>Now selected</span><span class="serial"></span></div>
  <h1 class="name">Orange hour</h1>
  <span class="mono" id="bpm"></span>
  <div class="player row"><button class="prev" aria-label="Previous record">←</button><button class="toggle">Play loop</button><button class="next" aria-label="Next record">→</button></div>
 </div>
</section>
<section data-view hidden class="releases">
 <div class="row space"><h2>Records</h2><span class="mono">01 to 03</span></div>
 <div id="releases"></div>
</section>
<section data-view hidden class="notes">
 <div class="sleeve"><span>sr.</span><i></i><small class="serial">SR 01</small></div>
 <div><span class="mono">Liner notes / <span class="serial"></span></span><h2 class="name"></h2><p id="story"></p>
 <button class="toggle">Play loop</button> <button class="next">Next record →</button></div>
</section>
</main><div id="message" role="status"></div>`,
 css:`
body{background:var(--sleeve,#f7905b);transition:background .24s;color:var(--ink)}
header{width:91%;margin:auto;padding:1.8vw 0;border-bottom:1px solid}
.logo{font-weight:690;font-size:clamp(21px,2.44vw,38px);letter-spacing:-.07em}
.logo i{font-style:normal}
.logo b{font:660 .51em "Geist Mono";vertical-align:top;margin-left:3px}
.room,.notes{display:grid;grid-template-columns:1.36fr 1fr;gap:5vw;padding:5vw 5.2vw;min-height:calc(100svh - 7vw);align-items:center}
.deck{width:100%;aspect-ratio:1.4;position:relative;filter:drop-shadow(2vw 2.2vw 1.76vw #21173039)}
.lp{position:absolute;top:3%;right:0;height:94%;aspect-ratio:1;background:repeating-radial-gradient(closest-side,#141216 0 .56%,#434043 .8%,#18161a .89%);border-radius:50%;display:grid;place-items:center;border:3px solid #121012;isolation:isolate}
.lp:before{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(transparent 0deg 22deg,#f7ebdc31 37deg,transparent 63deg 180deg);z-index:-1}
.lp .label{height:39%;aspect-ratio:1;border-radius:50%;background:var(--tone,#e84b1f);color:var(--sleeve);display:flex;align-items:center;justify-content:space-evenly;flex-direction:column;line-height:1.1}
.lp .label b{font-size:3.5vw;letter-spacing:-.11em}.lp .label:after{content:"";position:absolute;left:49%;top:49%;width:2%;aspect-ratio:1;border-radius:100%;background:var(--ink)}
.lp .serial{font:550 1vw "Geist Mono"}
.sleeve{position:relative;aspect-ratio:1;isolation:isolate;background:#fcf5db;color:var(--tone);overflow:hidden;border:1px solid #22111826;container-type:inline-size;box-shadow:6px 6px 16px #240c0d47}
.deck>.sleeve{position:absolute;width:71%;transform:rotate(-5deg)}
.sleeve:before{content:"";position:absolute;inset:26% -2% -2%;z-index:-1;background:repeating-radial-gradient(ellipse at 11% 117%,var(--tone) 0 5%,transparent 5.4% 10%);transform:rotate(-17deg) scale(1.25)}
.sleeve span{font:italic 900 50cqw/.56 Gelasio,Georgia,serif;letter-spacing:-.13em;margin-left:3%;color:#211a12}
.sleeve .serial{position:absolute;right:5%;top:4%;font:600 4.4cqw "Geist Mono";color:var(--ink)}
.sleeve i{width:29%;aspect-ratio:1;position:absolute;bottom:16%;right:11%;border-radius:50%;background:var(--sleeve);border:2px solid var(--tone)}
.info{padding-top:20px;border-top:1px solid}
h1,h2{font:400 8.9vw/.91 Gelasio,Georgia,serif;letter-spacing:-.085em}
h1{margin:2.3vw 0;max-width:7ch}
.player{gap:9px;margin-top:3.6vw}
.player button,.notes button{font-size:clamp(16px,1.55vw,29px);letter-spacing:-.04em;padding:13px 21px;border-radius:70px;font-weight:560}
.player .prev,.player .next{border:1px solid;line-height:1;width:2.8em;aspect-ratio:1;padding:0}
.toggle{background:var(--ink);color:var(--sleeve)}
.player button:hover,.notes button:hover{box-shadow:0 0 0 2px var(--ink);outline-offset:2px}
.releases{width:91%;margin:4vw auto}
.releases>.row{align-items:end;margin-bottom:3vw}
#releases button{width:100%;display:grid;grid-template-columns:10% 1fr 18% 6%;gap:1.5vw;align-items:center;padding:1.24vw 0;text-align:left;border-top:1px solid}
#releases button:hover{background:#ffffff1f}
#releases strong{font:400 4.4vw/1.1 Gelasio,Georgia,serif;letter-spacing:-.075em}
#releases em{font-size:3.6vw;text-align:right}
#releases .sleeve{width:93%;box-shadow:none}
.notes{grid-template-columns:.8fr 1fr;gap:8vw}.notes .sleeve{transform:rotate(6deg);width:90%;margin:auto}
.notes h2{font-size:6.2vw;margin-top:2vw}
.notes p{max-width:35ch;font-size:clamp(17px,1.65vw,27px);margin:3vw 0}
#message{position:fixed;bottom:16px;left:5%;font-weight:540}
@media(prefers-reduced-motion:no-preference){
 .playing .lp{animation:spin 6s linear infinite}
 @keyframes spin{to{transform:rotate(360deg)}}
}
@media(max-width:730px){
 header{height:71px}nav{gap:10px}nav button{font-size:12px}
 .room,.notes{display:flex;flex-direction:column;align-items:stretch;justify-content:center;padding:9vw 7%;gap:11vw;min-height:calc(100svh - 71px)}
 .lp .label b{font-size:6vw}.lp .serial{font-size:2vw}
 h1{font-size:17vw;margin:26px 0 18px;max-width:100%}.player{margin-top:35px}
 .releases{margin:9vw auto}.releases h2{font-size:17vw}
 #releases{margin-top:42px}#releases button{grid-template-columns:25% 1fr 10%;gap:5px 17px;padding:21px 0}
 #releases .sleeve{grid-row:span 2}#releases strong{font-size:7vw}#releases .mono{grid-column:2}
 #releases em{grid-column:3;grid-row:1/3;font-size:6.5vw}
 .notes .sleeve{width:min(63vw,35svh)}.notes h2{font-size:12vw}.notes p{margin:22px 0}
}
@media(max-width:365px){.logo b{display:none}nav button{font-size:11px}.player button,.notes button{font-size:14px;padding:12px 18px}}`,
 setup:({$,all,show})=>{
  const records=[
    ['Orange hour','#f7905b','#df3615',84,[48,60,67,64,55,67,64,62],'A soft pulse under a climbing phrase. Listen for the low note returning just before the loop starts again.'],
    ['Last ferry','#a3cfea','#233979',70,[50,57,62,69,64,62,57,55],'The long notes overlap like waves behind a boat. The last note hangs over the first beat of the next bar.'],
    ['Night shift','#cfaef4','#7129ac',110,[43,55,62,65,60,55,58,62],'A short bass note cuts across a quicker pattern. Play it twice and follow the third beat.']
  ]
  let active=0,ctx=null,loop,phase=0,at=0
  function schedule(){
    if(!ctx)return
    const [,,,tempo,notes]=records[active]
    while(at<ctx.currentTime+.14){
      const node=ctx.createOscillator(),amp=ctx.createGain()
      node.type=phase%4===0?'sine':'triangle'
      node.frequency.value=440*Math.pow(2,(notes[phase%notes.length]-69)/12)
      amp.gain.setValueAtTime(.0001,at);amp.gain.exponentialRampToValueAtTime(.09,at+.032)
      amp.gain.exponentialRampToValueAtTime(.0001,at+.82)
      node.connect(amp);amp.connect(ctx.destination);node.start(at);node.stop(at+.85)
      phase++;at+=30/tempo
    }
  }
  function update(){
    document.body.classList.toggle('playing',!!ctx)
    all('.toggle').forEach(b=>b.textContent=ctx?'Stop loop':'Play loop')
  }
  function stop(){clearInterval(loop);if(ctx)ctx.close();ctx=null;update()}
  async function play(){
    try{
      const audio=new AudioContext();ctx=audio
      await audio.resume();if(ctx!==audio)return
      phase=0;at=audio.currentTime+.04;schedule();loop=setInterval(schedule,60);update()
    }catch{stop();$('#message').textContent='Audio is unavailable in this browser.'}
  }
  function pick(n){
    stop()
    active=(n+3)%3
    const [name,paper,ink,tempo,,notes]=records[active]
    document.body.style.setProperty('--sleeve',paper)
    document.body.style.setProperty('--tone',ink)
    all('.name').forEach(el=>el.textContent=name)
    all('section:not(.releases) .serial').forEach(el=>el.textContent='SR 0'+(active+1))
    $('#story').textContent=notes;$('#bpm').textContent=tempo+' BPM / Eight notes'
  }
  records.forEach(([name,paper,tone,tempo],i)=>{
    const b=document.createElement('button'),s=$('.sleeve').cloneNode(true)
    s.style.setProperty('--tone',tone);s.style.setProperty('--sleeve',paper)
    s.querySelector('small').textContent='SR 0'+(i+1)
    b.innerHTML='<strong>'+name+'</strong><span class="mono">'+tempo+' BPM</span><em>↗</em>'
    b.prepend(s);b.onclick=()=>{pick(i);show(0)}
    $('#releases').append(b)
  })
  all('.toggle').forEach(b=>b.onclick=()=>ctx?stop():play())
  all('.next').forEach(b=>b.onclick=()=>pick(active+1))
  $('.prev').onclick=()=>pick(active-1)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  window.addEventListener('pagehide',stop)
  document.querySelector('[data-go="1"]').addEventListener('click',stop)
  pick(0)
 }
})
