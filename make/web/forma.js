siteKit.add({
  id:'forma',name:'Forma Office',category:'Portfolio',type:'Jost with Gelasio',fonts:['modern','book','slant'],palette:['#eae8e0','#1e221e','#da4b20'],
  images:['court','wall','hall','light'],inverse:[0],
  about:'Førma is an architecture office that plans rooms around daylight. See three of its projects.',
  why:'Give each building a full screen, then let visitors scan the work by project.',
  method:'Set the project title on the quiet edge of the photograph. Keep the project index a click away. On phones, give the subject a taller crop and keep the controls clear of the caption.',
  tags:'architecture architect interior minimal photography curtain full bleed agency practice',
  views:[
    ['Selected work','Fill the viewport with one building. Put its name and a two-way gallery control on the lower edge.'],
    ['Project index','Give each project its own crop. Selecting one opens the same image in the large viewer.'],
    ['Practice','Shift to a quiet two-column essay and a vertical detail photograph.']
  ],
  html:`
<header><button data-go="0" class="logo">Førma<span>°</span></button>
  <nav><button data-tab data-go="0">Work</button><button data-tab data-go="1">Index</button><button data-tab data-go="2">Practice</button></nav>
</header>
<main>
  <section data-view class="cover">
    <div class="covers">
      <img src="@court" alt="An enclosed courtyard seen from above">
      <img src="@wall" alt="A shaft of light across a concrete corridor" hidden>
      <img src="@hall" alt="A timber passage framing a garden" hidden>
    </div>
    <div class="caption"><p class="mono" id="label">Residence &nbsp; / &nbsp; 01</p><h1 class="tight" id="projectName">Court House</h1></div>
    <div class="controls row"><span id="count" class="mono" aria-live="polite"></span><button id="prev" aria-label="Previous project">←</button><button id="next" aria-label="Next project">→</button></div>
  </section>
  <section data-view class="index" hidden>
    <div class="row space"><h2 class="serif">Project index</h2><span class="mono">01 to 03</span></div>
    <div id="works"></div>
  </section>
  <section data-view class="practice" hidden>
    <div><span class="mono">Førma / Architecture</span><h2 class="serif">Rooms for<br><i>changing light.</i></h2>
    <p>We plan each room by following a patch of sun. In the morning, where does it fall? By evening, which corner still holds the heat?</p>
    <button data-go="1">Explore the work &nbsp; ↗</button></div>
    <img src="@light" alt="Late light falling across a wall">
  </section>
</main>`,
  css:`
body{--edge:4.1vw}
header{position:absolute;inset:0 0 auto;padding:2.3vw var(--edge);z-index:2}
.logo{font:500 clamp(28px,3vw,52px)/1 Jost,Arial,sans-serif;letter-spacing:-.035em}
.logo span{font-size:.33em;vertical-align:top;letter-spacing:0}
body[data-screen="0"] header{color:white}
nav button{font-weight:520}
.cover,.covers{min-height:100svh}
.cover{position:relative;background:#202626;color:white}
.covers img,.covers:after{position:absolute;inset:0;width:100%;height:100%}
.covers img{object-position:50% 49%}
.covers:after{content:"";background:linear-gradient(to bottom,#09090891,transparent 29%),linear-gradient(to top,#090a09a6,transparent 57%)}
.caption,.controls{position:absolute;bottom:7%;z-index:1}
.caption{left:var(--edge)}
.caption p{margin-bottom:1.5vw}
h1{font-family:Jost,Arial,sans-serif;font-weight:300;font-size:clamp(60px,9.5vw,165px)}
.controls{right:var(--edge);gap:9px}
.controls span{margin-right:20px}
.controls button{font-size:28px;border:1px solid #ffffff90;border-radius:100%;width:clamp(48px,4.2vw,78px);aspect-ratio:1}
.controls button:hover{color:#20211d;background:white}
.index,.practice{padding:10vw var(--edge) 5vw}
.index h2,.practice h2{font-size:clamp(56px,6.9vw,108px);letter-spacing:-.066em;line-height:1.04}
.index>div:first-child{align-items:end;padding-bottom:2.8vw;border-bottom:1px solid #232520}
#works{display:grid;grid-template-columns:1fr 1fr 1fr;gap:1.5vw;margin-top:2vw}
#works button{text-align:left;font:400 clamp(19px,1.8vw,33px)/1.45 Jost,Arial,sans-serif;letter-spacing:-.01em}
#works img{width:100%;height:44svh;margin-bottom:14px;transition:filter .3s}
#works button:hover img{filter:brightness(.8)}
#works span{float:right}
.practice{display:grid;grid-template-columns:1.25fr 1fr;gap:6vw}
.practice h2{margin:2.6vw 0 3vw}
.practice p{max-width:32ch;font-size:clamp(18px,1.7vw,30px)}
.practice button{margin-top:2.4vw;border-bottom:1px solid;padding:6px 0;font-size:18px}
.practice img{width:100%;height:73svh}
@media(max-width:720px){
 body{--edge:5.5vw}header{padding-block:19px}
 .caption{bottom:21%;right:4vw}.caption p{margin-bottom:16px}
 h1{font-size:16.4vw;max-width:8ch}.controls{bottom:6%}
 .index,.practice{padding-top:110px}
 .index h2,.practice h2{font-size:12vw}
 #works{grid-template-columns:1fr;gap:17px;margin-top:17px}#works img{height:18svh;margin-bottom:8px}
 .practice{display:flex;flex-direction:column-reverse;gap:30px}.practice img{height:39svh}
 .practice h2{margin-block:18px}.practice button{margin-top:15px}
}`,
  setup:({$,all,show})=>{
    const projects=[['Court House','Residence'],['Narrow Light','Gallery'],['Garden Room','Interior']]
    let current=0
    function select(i){
      current=(i+3)%3
      all('.covers img').forEach((el,j)=>el.hidden=j!==current)
      $('#projectName').textContent=projects[current][0]
      $('#label').textContent=projects[current][1]+' / 0'+(current+1)
      $('#count').textContent='0'+(current+1)+' / 03'
    }
    all('.covers img').forEach((img,i)=>{
      const b=document.createElement('button'),n=document.createElement('span'),pic=img.cloneNode()
      pic.hidden=false;pic.alt='';n.textContent='0'+(i+1)
      b.append(pic,n,document.createTextNode(projects[i][0]))
      b.onclick=()=>{select(i);show(0)}
      $('#works').append(b)
    })
    $('#prev').onclick=()=>select(current-1)
    $('#next').onclick=()=>select(current+1)
    select(0)
  }
})
