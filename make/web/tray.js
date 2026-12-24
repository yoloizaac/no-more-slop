siteKit.add({
  id:'tray',name:'Juno Abara',category:'Portfolio',type:'Bodoni Moda and Courier Prime',palette:['#0a0c12','#eef1f6','#ffb03a'],
  images:['tray-base','tray-bounce','tray-mask','cards','music','cove','bird','studio','eyes','folded','crane'],fonts:['grocer','slip','typed'],
  about:'Slides from the work of Juno Abara, art director. Hold them up to the light, then write to Juno.',
  why:'Let people turn through your work with an object they already know. A full tray shows how much there is before anyone opens a project.',
  method:'Put one real object in the room and make it the menu. Let the work light the room, so every project changes the colour of everything around it. Keep the words short and leave them outside the picture.',
  tags:'portfolio designer art director illustrator photographer studio freelance creative work projects case study personal website slides projector carousel tray dark room cinematic 3d light table loupe contact form resume',
  views:[
    ['The tray','Turn the tray to change the picture. The whole room takes on the colours of the work.'],
    ['The light table','Lay everything out at once. Give people a loupe for the details and one button to go back to the big picture.'],
    ['The blank slide','Make the contact form part of the show. The words appear on the wall while someone types them.']
  ],
  html:`
<header><button class="logo" data-go="0">Juno Abara</button><nav><button data-tab data-go="0">Slides</button><button data-tab data-go="1">Light table</button><button data-tab data-go="2">Write</button></nav></header>
<main>
<section data-view class="dark" id="first">
 <h1 class="unseen" data-crop>Juno Abara, art director</h1>
 <div class="room" id="room">
  <div class="wall"><canvas id="halo" width="62" height="46"></canvas><div class="shot" id="shot"><div id="film"></div></div><i id="paint"></i><canvas id="ray"></canvas></div>
  <canvas id="dust"></canvas><canvas id="machine"></canvas>
  <div id="mounts" role="group" aria-label="Slides in the tray"></div><span id="tag" aria-hidden="true" hidden></span>
 </div>
 <div class="note" id="note"><p id="about" aria-live="polite"></p><div class="keys" role="group" aria-label="Remote control"><button id="back">Back</button><span id="count"></span><button id="next">Next</button></div></div>
</section>
<section data-view class="bench" hidden>
 <div class="glass" id="glass"><div class="spread" id="spread" role="group" aria-label="Slides on the light table"></div>
  <button class="loupe" id="loupe" aria-label="Loupe. Drag it, or move it with the arrow keys."><span class="lens" aria-hidden="true" data-art data-crop><span id="inside"></span></span></button></div>
 <div class="slip" aria-live="polite"><h2 id="what"></h2><p id="who"></p><p id="did"></p><button class="lamp" id="project">Project this slide</button></div>
</section>
<section data-view class="dark write" id="last" hidden>
 <form id="form" novalidate>
  <h2>Put something in the tray.</h2>
  <label>What are you making?<textarea id="idea" rows="3" maxlength="180" aria-describedby="idea-note"></textarea></label><p class="wrong" id="idea-note"></p>
  <label>Your name<input id="name" autocomplete="name" maxlength="40" aria-describedby="name-note"></label><p class="wrong" id="name-note"></p>
  <label>Your email<input id="email" type="email" autocomplete="email" maxlength="80" aria-describedby="email-note"></label><p class="wrong" id="email-note"></p>
  <button class="lamp">Drop it in the tray</button>
  <div class="fine"><details><summary>Privacy</summary><p>Your name and email go to Juno and to nobody else. If nothing comes of it, Juno deletes them after a year.</p></details></div>
 </form>
 <div class="sent" id="sent" tabindex="-1" hidden><h2>It is in the tray.</h2><p>Juno looks through new slides every morning and answers within two days.</p><button class="lamp" id="see">Show it in the tray</button><button class="plain" id="again">Write another one</button></div>
</section>
</main>
<div id="pictures" hidden><img id="p-base" src="@tray-base" alt=""><img id="p-bounce" src="@tray-bounce" alt=""><img id="p-mask" src="@tray-mask" alt=""><img id="p-cards" src="@cards" alt=""><img id="p-music" src="@music" alt=""><img id="p-cove" src="@cove" alt=""><img id="p-bird" src="@bird" alt=""><img id="p-studio" src="@studio" alt=""><img id="p-eyes" src="@eyes" alt=""><img id="p-folded" src="@folded" alt=""><img id="p-crane" src="@crane" alt=""></div>`,
  css:`
body{--bar:clamp(56px,4.6vw,78px)}
header{position:absolute;z-index:5;inset:0 0 auto;height:var(--bar);padding:0 4vw}
.logo{font:850 clamp(21px,1.75vw,32px)/1 "Bodoni Fat";letter-spacing:-.02em;min-height:44px;white-space:nowrap}
.logo,h2,.pane b{-webkit-text-stroke:.014em currentColor}
nav button{font:700 clamp(14px,1.08vw,18px)/1 "Courier Prime";letter-spacing:-.02em;white-space:nowrap}
nav button[aria-current=page]{color:var(--accent)}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
h2{font:850 clamp(32px,3.1vw,56px)/.95 "Bodoni Fat";letter-spacing:-.025em;text-wrap:balance}
.dark{position:relative;min-height:max(100svh,430px);overflow:hidden}
.room{position:absolute;inset:0;overflow:hidden;user-select:none;-webkit-user-select:none}
.wall{position:absolute;inset:0;isolation:isolate;background:linear-gradient(#0d1018,#080a0f)}
.wall>*{position:absolute}
#halo{opacity:0}
#film{position:absolute;inset:0;border-radius:.9%;overflow:hidden}
#film:after{content:"";position:absolute;inset:0;background:linear-gradient(var(--lift),var(--lift)),radial-gradient(ellipse at 50% 46%,#0000 30%,#0000001f 62%,#0006 104%)}
#paint{inset:0;mix-blend-mode:overlay;opacity:.5}
#ray,#dust{position:absolute;left:0;top:0;pointer-events:none}#ray{width:100%;height:100%;mix-blend-mode:screen}
#machine{position:absolute;touch-action:pan-y;cursor:grab;opacity:0;transition:opacity .5s}#machine.in{opacity:1}
#machine.over{cursor:pointer}#machine.held{cursor:grabbing}
#mounts button{position:absolute;left:0;top:0;pointer-events:none;outline:0!important}#mounts button[aria-current]:focus-visible{outline:3px solid #ffb03a!important;border-radius:4px}
#tag{position:absolute;left:0;top:0;z-index:2;pointer-events:none;background:var(--accent);color:#1a1206;font:700 15px/1 "Courier Prime";padding:.42em .6em .34em;white-space:nowrap}
.pane{position:relative;display:block;aspect-ratio:3/2;overflow:hidden;container-type:inline-size;background:var(--c)}
.pane img{position:absolute;inset:0;width:100%;height:100%;object-position:var(--at,50%) 50%}
.pane.whole img{height:84.5%;top:7.75%;mask-image:linear-gradient(#0000,#000 9%,#000 91%,#0000)}
.pane b{text-shadow:0 0 .07em #ffdca859;position:absolute;left:5cqw;bottom:4.2cqw;font:850 12.4cqw/.84 "Bodoni Fat";letter-spacing:-.035em;color:#ffe9c4;white-space:pre-line}
.pane.first b{left:5.4cqw;top:3.4cqw;bottom:auto;font-size:28cqw;line-height:.86;letter-spacing:-.045em;color:#fff3dc}
.pane.first b+b{left:auto;right:5cqw;top:auto;bottom:5cqw}
.pane.typed{color:#10131a;text-align:left}
.pane.typed .words{font:700 var(--type,6.2cqw)/1.22 "Courier Prime";letter-spacing:-.03em;position:absolute;inset:6cqw 7cqw 12cqw;white-space:pre-wrap;overflow-wrap:anywhere;overflow:hidden}
.pane.typed time{position:absolute;right:7cqw;bottom:4.4cqw;font:400 max(3cqw,11px)/1 "Courier Prime";letter-spacing:-.03em}
.card .pane time{font-size:3cqw}
.note{position:absolute;z-index:2;left:var(--nx);top:var(--ny);width:var(--nw);display:flex;gap:16px 4vw;align-items:end;justify-content:space-between}
.note p,.slip p,.sent p{font:400 clamp(15px,1.16vw,20px)/1.42 "Courier Prime";letter-spacing:-.02em}
.note p{max-width:36ch}.note strong{display:block;font-weight:700}
.keys{display:flex;align-items:center;gap:14px;flex:none;font:700 clamp(14px,1.05vw,18px)/1 "Courier Prime";letter-spacing:-.02em}
.keys button,.plain{min-width:78px;min-height:50px;padding:.3em 1em 0;border-radius:5px;background:#1d212b;box-shadow:inset 0 1px #ffffff3d,inset 0 -4px #0007,0 0 0 1px #000}
@media(hover:hover){.keys button:hover,.plain:hover{color:var(--accent);background:#252a36}.lamp:hover{background:#ffc569}}
.keys button:active{transform:translateY(2px);box-shadow:inset 0 1px #ffffff3d,inset 0 -2px #0007,0 0 0 1px #000}
.keys span{min-width:6ch;text-align:center;padding-top:.3em}
.lamp{background:var(--accent);color:#1a1206;font:700 clamp(16px,1.2vw,20px)/1 "Courier Prime";letter-spacing:-.02em;min-height:52px;padding:.25em 1.2em 0}
:is(.keys button,.plain,.lamp,nav button,.logo):focus-visible{outline-color:var(--accent)}
.bench{display:grid;grid-template-columns:1fr clamp(270px,25vw,440px);min-height:max(100svh,520px);background:#0b0d12;padding-top:var(--bar)}
.glass{position:relative;overflow:hidden;margin:0 0 min(3vw,4svh) 4vw;background:radial-gradient(ellipse at 48% 46%,#fff 0,#f4f9ff 46%,#d3e0ee 82%,#aebfd2 100%);touch-action:pan-y;box-shadow:0 0 0 10px #171a21,0 0 90px #cfe2ff2e}
.spread{position:absolute;inset:0;display:grid;grid-template-columns:repeat(var(--cols),var(--m));gap:var(--gy) var(--gx);place-content:center}
.card{position:relative;display:block;width:var(--m);aspect-ratio:1;border-radius:4%;background:linear-gradient(160deg,#dfe3e7,#c5cbd2);transform:translate(var(--dx),var(--dy)) rotate(var(--r));box-shadow:0 0 0 1px #0000001f,0 .012em .05em #2b3a4c59,0 .06em .22em #2b3a4c47;font-size:var(--m)}
.card .pane{position:absolute;left:15%;top:27%;width:70%;box-shadow:0 0 0 .006em #0007}
.card span.name{position:absolute;inset:0 4% auto;height:27%;display:grid;place-content:center;padding-top:.02em;font:700 max(.084em,11px)/1 "Courier Prime";letter-spacing:-.03em;color:#15181f;text-align:center;text-wrap:balance}
.card span.no{position:absolute;left:0;right:0;bottom:8%;font:400 max(.066em,11px)/1 "Courier Prime";letter-spacing:0;color:#3a4350;text-align:center}
button.card:focus-visible{outline:4px solid #10131a;outline-offset:3px}
.card[aria-pressed=true]{background:linear-gradient(160deg,#fff,#e9edf1)}
.loupe{position:absolute;left:0;top:0;width:var(--d);height:var(--d);border-radius:50%;cursor:grab;touch-action:none;background:#0b0d12;box-shadow:0 .5vw 1.6vw #1b2a3d8c,0 .2vw .4vw #0009;padding:0}
.loupe:active{cursor:grabbing}.loupe:focus-visible{outline:4px solid var(--accent);outline-offset:3px}
.loupe:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 210deg,#3a404b,#14171d 12%,#5d6673 22%,#1a1d24 34%,#0c0e12 58%,#4b535f 72%,#15181e 86%,#3a404b)}
.lens{position:absolute;inset:6.5%;border-radius:50%;overflow:hidden;background:#eef5fc;box-shadow:0 0 0 2px #05070a}
.lens:after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 50%,#0000 56%,#0a14223d 78%,#060a12b8 100%),linear-gradient(145deg,#ffffff5e 4%,#fff0 27%,#fff0 78%,#ffffff2b 96%)}
#inside{position:absolute;left:0;top:0;transform-origin:0 0}
.slip{padding:0 4vw min(3vw,4svh) 3vw;align-self:end}
.slip p{margin-top:.8em}.slip .lamp{margin-top:1.5em;width:100%;padding-inline:.4em;white-space:nowrap}
.write form,.sent{position:relative;z-index:2;width:clamp(276px,26vw,440px);margin-left:auto;margin-right:4vw;padding:calc(var(--bar) + 4.5svh) 0 26px}
.write label{display:block;margin-top:clamp(10px,1.15vw,18px);font:700 clamp(15px,1.1vw,19px)/1.3 "Courier Prime";letter-spacing:-.02em}
.write h2+label{margin-top:clamp(16px,1.7vw,30px)}
.write :is(input,textarea){display:block;width:100%;margin-top:4px;min-height:48px;padding:.62em .7em .46em;border:2px solid #eef1f673;border-radius:0;background:#0a0c12cc;font:400 clamp(16px,1.16vw,20px)/1.35 "Courier Prime";color:var(--ink);resize:none}
.write :is(input,textarea):focus{outline:3px solid var(--accent);outline-offset:0;border-color:var(--accent)}
.write [aria-invalid=true]{border-color:#ff8f7d}
.wrong{font:700 15px/1.3 "Courier Prime";letter-spacing:-.02em;color:#ffa596}.wrong:not(:empty){margin-top:6px}
.write form .lamp{margin-top:clamp(14px,1.4vw,24px)}
.sent{padding-top:26svh}.sent p{margin:1em 0 1.6em}.sent:focus{outline:0}.plain{font:700 16px/1 "Courier Prime";letter-spacing:-.02em;margin-top:12px;display:block}
@media(orientation:portrait) and (max-width:1000px){
 body{--bar:56px}nav{gap:clamp(12px,4vw,30px)}header{padding:0 5vw}
 .dark{min-height:max(100svh,calc(56px + 60vw + 380px))}
 .note{flex-wrap:wrap;align-items:start;gap:10px 24px}.note p{min-height:5.68em}
 .bench{display:block;padding-top:var(--bar);padding-bottom:28px}.glass{margin:4px 0 0;height:clamp(330px,calc(100svh - 392px),124vw);box-shadow:0 0 0 8px #171a21}
 .slip{padding:26px 5vw 0}.slip .lamp{width:100%}
 .write form,.sent{width:auto;margin:0 5vw;padding-top:var(--under);padding-bottom:calc(var(--mh) + 8px)}
 .write form .lamp,.sent .lamp{width:100%}
}
@media(max-width:374px){header{padding:0 4vw}nav{gap:10px}nav button{font-size:12.5px}.logo{font-size:17px}.note p{font-size:14px}}
@media(orientation:landscape) and (max-height:480px){.dark,.bench{min-height:max(100svh,350px)}.note p{font-size:14px;line-height:1.3}.note{align-items:center;gap:20px}.keys{gap:8px}.keys button{min-width:58px;min-height:46px;padding-inline:.6em}.write h2{display:none}.sent{padding-top:72px}}`,
  setup:({$,all,show})=>{
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches
    const slides=[
      {name:'Juno Abara',first:true,c:'#f2411c',who:'Art director.',did:'Posters, maps, labels and one shop window. Turn the tray to see them.'},
      {key:'cards',name:'Island Mail',c:'#c3c8b9',who:'Postcards for a ferry line, 2026.',did:'Juno drew one card for every stop.',more:'The ferry company asked for a map. Juno drew the view from each pier and put the timetable on the back.'},
      {key:'music',name:'After Beat',c:'#3a2fe0',at:'40%',who:'Poster for a record night, 2026.',did:'Juno cut the letters out with a knife.',more:'Juno cut the letters out of card, so they keep their rough edges. The needle line runs on to the next poster on the wall.'},
      {key:'cove',name:'Find the Cove',c:'#1b5f6c',at:'0%',who:'Map for a swimming club, 2025.',did:'Juno built the coast from painted card.',more:'The coast is layers of painted card, lit from one side. The club moves the pin when it finds a better place to swim.'},
      {key:'bird',name:'Kingfisher',c:'#ffc927',at:'100%',who:'Label for a ginger beer, 2025.',did:'Juno drew one dive in five inks.',more:'The bird goes round the whole bottle. The fish is on the front, so you see it first and turn the bottle to find out why.'},
      {key:'studio',name:'Studio 02',c:'#f1ece0',whole:true,who:'Plan of a recording room, 2024.',did:'Juno drew the room before anyone built it.',more:'The studio needed bookings before the walls were up. Juno drew the finished room, down to the lead on the microphone.'},
      {key:'eyes',name:'Argus',c:'#2a1409',at:'100%',title:'Argus',side:true,who:'Window for an optician, 2024.',did:'Juno hung brass eyelashes and lit them from behind.',more:'The brass pieces mean nothing until the lamp comes on. Then their shadow is an eye that looks down the street.'},
      {key:'folded',name:'Lumen',c:'#2145c8',whole:true,who:'Fold-out poster, 2023.',did:'Juno folded the name so it stands up by itself.',more:'Folded flat, it fits in a coat pocket. Opened, the poster stands on a table without a frame.'},
      {key:'crane',name:'The Long Way Home',c:'#8f2f33',title:'The long\nway home',who:'Title card for a short film, 2023.',did:'Juno painted the crane for the first and last shot.',more:'The same picture opens and closes the film. By the end you know where the bird is going.'}
    ]
    const image=k=>$('#p-'+k)
    const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
    const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v))

    // One slide as real type and pictures. The wall and the light table both use this.
    function pane(i){
      const d=slides[i],p=make('span','pane'+(d.first?' first':d.whole?' whole':d.text!=null?' typed':''))
      p.style.setProperty('--c',d.c)
      if(d.at)p.style.setProperty('--at',d.at)
      if(d.first)p.append(make('b','','Juno'),make('b','','Abara'))
      else if(d.key){
        const im=new Image;im.alt='';im.src=image(d.key).src;p.append(im)
        if(d.title){const b=make('b','',d.title);if(d.side)b.style.cssText='left:auto;right:7cqw;bottom:3cqw;font-size:15cqw;color:#ffd993';p.append(b)}
      }else typed(p,d)
      return p
    }
    const today=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric'}).format(new Date)
    function typed(p,d){
      const text='Dear Juno,\n'+(d.text||'')+(d.from?'\n'+d.from:'')
      p.style.setProperty('--type',(text.length<60?6.4:text.length<130?5:4)+'cqw');p.replaceChildren(make('span','words',text),make('time','',today))
    }

    // A small copy of each slide for the tray, and the colour it gives the room.
    const TW=240,TH=160
    function shrink(d){
      const t=d.small||(d.small=document.createElement('canvas')),c=t.getContext('2d');t.width=TW;t.height=TH
      c.fillStyle=d.c;c.fillRect(0,0,TW,TH)
      if(d.first){c.fillStyle=c.strokeStyle='#fff3dc';c.lineWidth=1.4;c.font='850 66px "Bodoni Fat"';for(const [w,x,y,a] of [['Juno',12,56,'left'],['Abara',TW-12,TH-16,'right']]){c.textAlign=a;c.fillText(w,x,y);c.strokeText(w,x,y)}}
      else if(d.key){
        const im=image(d.key),w=im.naturalWidth,h=im.naturalHeight
        if(d.whole)c.drawImage(im,0,TH*.078,TW,TW*h/w)
        else{const cw=h*1.5;c.drawImage(im,(w-cw)*parseFloat(d.at||'50')/100,0,cw,h,0,0,TW,TH)}
        if(d.title){c.fillStyle=c.strokeStyle='#ffe2b0';c.lineWidth=.7;c.textAlign=d.side?'right':'left';c.font='850 '+(d.side?36:30)+'px "Bodoni Fat"';d.title.split('\n').forEach((l,n,a)=>{const x=d.side?TW-17:12,y=TH-12-(a.length-1-n)*25;c.fillText(l,x,y);c.strokeText(l,x,y)})}
      }else{c.fillStyle='#10131a';c.font='700 15px "Courier Prime"';('Dear Juno,\n'+(d.text||'')).match(/.{1,22}(\s|$)|.{1,22}/g)?.slice(0,7).forEach((l,n)=>c.fillText(l.trim(),16,28+n*18))}
      const tiny=document.createElement('canvas'),e=tiny.getContext('2d',{willReadFrequently:true});tiny.width=12;tiny.height=8;e.drawImage(t,0,0,12,8)
      d.dots=e.getImageData(0,0,12,8).data
      let r=0,g=0,b=0;for(let n=0;n<384;n+=4){r+=d.dots[n]**2;g+=d.dots[n+1]**2;b+=d.dots[n+2]**2}
      const v=[r,g,b].map(x=>Math.sqrt(x/96)/255),m=(v[0]+v[1]+v[2])/3
      d.tint=v.map(x=>clamp(m+(x-m)*1.45,.02,1)*1.12)
    }

    // The projector is a picture made with one fixed camera. at() puts a point of the real object on that picture.
    const N=32,step=Math.PI*2/N,IN=.72,OUT=1.22,FLOOR=1.14,TOP=1.64,view=[.455,-.89]
    let ring=false,W=0,H=0,s=100,vx=0,vy=0,shot={x:0,y:0,w:0,h:0},turn=0,now=0,want=0,busy=false,glow=0,tint=[0,0,0],over=-1,held=null,dirty=true,lastTint=''
    const at=(x,y,z)=>{const q=9*s/(y+9);return [vx+q*(x-4.6),vy+q*(5.5-z)]}
    const seed=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)}
    const old=['#6b4a2c','#2f5166','#6a4351','#41613f','#7a6838','#364066']
    const slots=Array.from({length:N},(_,j)=>j<slides.length?{i:j}:j===slides.length||j===slides.length+1||j===N-1||seed(j)>.9?null:{old:old[Math.floor(seed(j+9)*6)],tone:.62+seed(j+3)*.3,tip:(seed(j+5)-.5)*.03})
    const base=$('#p-base'),bounce=$('#p-bounce')
    const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
    let coloured=null,lit=null,part=null,masks=null,lastLight=''
    function cutouts(){
      const w=base.naturalWidth,h=base.naturalHeight,read=sheet(w,h),r=read.getContext('2d',{willReadFrequently:true});r.drawImage($('#p-mask'),0,0,w,h)
      const px=r.getImageData(0,0,w,h)
      masks=[0,1].map(ch=>{const c=sheet(w,h),x=c.getContext('2d'),d=x.createImageData(w,h);for(let i=0;i<px.data.length;i+=4)d.data[i+3]=px.data[i+ch];x.putImageData(d,0,0);return c})
      coloured=sheet(w,h);lit=sheet(w,h);part=[sheet(w,h),sheet(w,h)]
    }
    // Ambient light plus the light that comes back from the wall, in the colour of the slide.
    function relight(){
      const w=base.naturalWidth,h=base.naturalHeight,key=tint.join(),light=key+' '+glow.toFixed(3);if(light===lastLight)return
      lastLight=light
      if(key!==lastTint){
        lastTint=key;const c=coloured.getContext('2d');c.globalCompositeOperation='source-over';c.fillStyle='rgb('+tint.map(v=>Math.round(Math.min(1,v)*255))+')';c.fillRect(0,0,w,h);c.globalCompositeOperation='multiply';c.drawImage(bounce,0,0,w,h)
      }
      const c=lit.getContext('2d');c.globalCompositeOperation='copy';c.drawImage(base,0,0,w,h)
      if(glow>.004){c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,glow);c.drawImage(coloured,0,0);c.globalAlpha=1;c.globalCompositeOperation='destination-in';c.drawImage(base,0,0,w,h)}
      part.forEach((p,i)=>{const x=p.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(lit,0,0);x.globalCompositeOperation='destination-in';x.drawImage(masks[i],0,0)})
    }
    const poly=(c,pts,fill)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill()}}
    const shade=(tone,room,wall)=>'rgb('+[226,230,236].map((v,i)=>Math.min(255,Math.round(v*tone*([.3,.35,.46][i]*room+glow*tint[i]*wall))))+')'
    function geometry(j){
      const m=slots[j],a=(j-turn)*step,cs=Math.cos(a),sn=Math.sin(a),side=-sn*view[0]+cs*view[1]>0?.017:-.017,up=m.lift||0
      const P=(r,z,d=side)=>at(r*cs-d*sn,r*sn+d*cs,z+up)
      const flip=P(IN,TOP)[0]>P(OUT,TOP)[0],l=flip?OUT:IN,r=flip?IN:OUT
      return {m,a,cs,sn,side,P,l,r,deep:.97*(-cs*view[0]-sn*view[1]),face:[P(l,TOP),P(r,TOP),P(r,FLOOR),P(l,FLOOR)]}
    }
    function mount(c,j){
      const g=geometry(j),{m,P,cs,sn,side,l,r}=g,d=m.old?null:slides[m.i],tone=m.old?m.tone:1,open=Math.abs(-sn*view[0]+cs*view[1])
      if(m.sunk>.99)return
      c.save()
      if(m.sunk){const [p,q]=[at(l*cs,l*sn,FLOOR),at(r*cs,r*sn,FLOOR)];poly(c,[[p[0]-9,p[1]],[q[0]+9,q[1]],[q[0]+9,-2e3],[p[0]-9,-2e3]]);c.clip();c.translate(0,at(cs*.97,sn*.97,TOP-m.sunk*.54)[1]-at(cs*.97,sn*.97,TOP)[1])}
      const end=cs*view[0]+sn*view[1]>0?OUT:IN,facing=(end===OUT?1:-1)*sn
      poly(c,[P(end,TOP),P(end,TOP,-side),P(end,FLOOR,-side),P(end,FLOOR)],shade(tone,.5,Math.max(0,facing)*.8))
      poly(c,[P(l,TOP),P(r,TOP),P(r,TOP,-side),P(l,TOP,-side)],shade(tone,.95,.95))
      const [A,B,C,D]=g.face,fall=c.createLinearGradient(0,A[1],0,D[1]);fall.addColorStop(0,shade(tone,m.old?.62:1.05,.1));fall.addColorStop(1,shade(tone,m.old?.2:.4,.02))
      c.save();c.beginPath();c.transform(B[0]-A[0],B[1]-A[1],D[0]-A[0],D[1]-A[1],A[0],A[1]);c.roundRect(0,0,1,1.02,.035);c.restore();c.fillStyle=fall;c.fill()
      if(j===over&&ring){c.strokeStyle='#ffb03a';c.lineWidth=3;c.stroke()}
      const wl=mix(l,r,.15),wr=mix(l,r,.85),o=P(wl,FLOOR+.365),e=P(wr,FLOOR+.365),f=P(wl,FLOOR+.135)
      c.save();c.transform(e[0]-o[0],e[1]-o[1],f[0]-o[0],f[1]-o[1],o[0],o[1])
      c.fillStyle='#030406';c.fillRect(-.02,-.03,1.04,1.06);c.globalAlpha=m.old?.2+glow*.34:.66+glow*.34
      if(d)c.drawImage(d.small,0,0,1,1);else{c.fillStyle=m.old;c.fillRect(0,0,1,1)}
      c.restore()
      if(d&&open>.3){
        const u=(e[0]-o[0])/35,v=(e[1]-o[1])/35,y=(f[0]-o[0])/23,z=(f[1]-o[1])/23
        c.save();c.transform(u,v,y,z,A[0],A[1]);c.fillStyle='#07090d';c.font='700 7.6px "Courier Prime"';c.textAlign='center';c.fillText(d.name,25,9.2,46);c.restore()
      }
      c.restore()
    }
    function machine(){
      const k=9*s/1485,left=Math.floor(vx-1200*k)-4,top=Math.floor(vy+585*k-s*.95),right=Math.ceil(vx-425*k)+4,w=right-left,h=Math.max(40,H-top),dpr=Math.min(2,(devicePixelRatio||1)*1.5),el=$('#machine')
      if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)}
      el.style.cssText='left:'+left+'px;top:'+top+'px;width:'+w+'px;height:'+h+'px'
      const c=el.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);c.translate(-left,-top)
      const put=im=>c.drawImage(im,vx-1200*k,vy+585*k,775*k,455*k)
      relight();put(lit)
      const list=[];for(let j=0;j<N;j++)if(slots[j])list.push([geometry(j).deep,j])
      list.sort((a,b)=>b[0]-a[0]);let hub=false
      for(const [deep,j] of list){
        if(!hub&&deep<0){hub=true;put(part[1])}
        if(j===now&&slots[j].sunk>.4){const [x,y]=at(.97,0,FLOOR+.02),q=c.createRadialGradient(x,y,0,x,y,s*.42);q.addColorStop(0,'rgba(255,176,70,'+(.75*glow+.12)+')');q.addColorStop(.3,'rgba(255,120,20,'+.3*glow+')');q.addColorStop(1,'rgba(255,110,10,0)');c.save();c.globalCompositeOperation='lighter';c.translate(0,y);c.scale(1,.6);c.translate(0,-y);c.fillStyle=q;c.fillRect(x-s,y-s,s*2,s*2);c.restore()}
        mount(c,j)
      }
      put(part[0])
      c.textAlign='center'
      for(let j=0;j<N;j++){
        const a=(j-turn)*step,cs=Math.cos(a),sn=Math.sin(a),f=cs*view[0]+sn*view[1];if(f<.2)continue
        const o=at(1.326*cs,1.326*sn,1.16),e=at(1.326*(cs-sn*.01),1.326*(sn+cs*.01),1.16),d=at(1.326*cs,1.326*sn,1.15)
        c.save();c.transform((e[0]-o[0])/1.326,(e[1]-o[1])/1.326,d[0]-o[0],d[1]-o[1],o[0],o[1]);c.fillStyle='rgba(222,230,244,'+(.62*f).toFixed(2)+')';c.font='700 7.4px "Courier Prime"';c.fillText(String(j+1),0,3);c.restore()
      }
      const n0=at(.34,-1.46,.78),n1=at(.44,-1.46,.78),n2=at(.34,-1.46,.68);c.save();c.transform((n1[0]-n0[0])/10,(n1[1]-n0[1])/10,(n2[0]-n0[0])/10,(n2[1]-n0[1])/10,n0[0],n0[1]);c.fillStyle='rgba(222,230,244,.6)';c.font='700 9.5px "Courier Prime"';c.fillText('J. ABARA',0,3.2);c.restore()
      const mark=at(.6*Math.cos(-turn*step),.6*Math.sin(-turn*step),1.45);c.fillStyle='rgba(238,241,246,.85)';c.beginPath();c.ellipse(...mark,s*.026,s*.013,0,0,7);c.fill()
      names()
    }
    // Real buttons sit on the mounts for the keyboard and for screen readers.
    function names(){
      all('#mounts button').forEach(b=>{
        const f=geometry(+b.dataset.slot).face,x=f.map(p=>p[0]),y=f.map(p=>p[1]),l=Math.min(...x),t=Math.min(...y),w=Math.max(44,Math.max(...x)-l),h=Math.max(44,Math.max(...y)-t)
        b.style.cssText='width:'+w.toFixed(0)+'px;height:'+h.toFixed(0)+'px;transform:translate('+l.toFixed(1)+'px,'+t.toFixed(1)+'px)'
      })
      const tag=$('#tag'),show=over>=0&&!held&&(over!==now||ring);tag.hidden=!show
      if(show){const f=geometry(over).face;tag.textContent=(slots[over].i+1)+'. '+slides[slots[over].i].name;tag.style.transform='translate('+clamp((f[0][0]+f[1][0])/2-tag.offsetWidth/2,8,W-tag.offsetWidth-8).toFixed(1)+'px,'+(Math.min(f[0][1],f[1][1])-tag.offsetHeight-8).toFixed(1)+'px)'}
    }
    function buttons(){
      $('#mounts').replaceChildren(...slides.map((d,i)=>{
        const b=make('button');b.dataset.slot=i;b.setAttribute('aria-label',d.name+', slide '+(i+1)+' of '+slides.length);if(i===want)b.setAttribute('aria-current','true')
        b.onclick=()=>go(i);b.onfocus=()=>{ring=b.matches(':focus-visible');if(ring)hover(i)};b.onblur=()=>{ring=false;hover(-1)};return b
      }))
    }

    // Everything that moves goes through one clock.
    const tweens=new Set();let running=false,last=0,air=0,seen=performance.now()
    const easeOut=x=>1-(1-x)**3,easeBoth=x=>x<.5?2*x*x:1-(2-2*x)**2/2
    const tween=(ms,to,ease=x=>x)=>still?(to(1),dirty=true,wake(),Promise.resolve()):new Promise(done=>{tweens.add({ms,to,ease,done,t:0});wake()})
    const awake=()=>!document.hidden&&!$('#room').closest('[hidden]')
    function wake(){if(!running&&awake()){running=true;last=performance.now();requestAnimationFrame(tick)}}
    function tick(time){
      const dt=Math.min(200,time-last);last=time
      if(!awake()){running=false;return}
      for(const t of [...tweens]){t.t+=dt;const x=Math.min(1,t.t/t.ms);t.to(t.ease(x));dirty=true;if(x===1){tweens.delete(t);t.done()}}
      if(dirty&&masks){dirty=false;machine()}
      if(!still&&(air+=dt)>40){motes(air);air=0}
      if(!tweens.size&&!dirty&&(still||time-seen>3e4)){running=false;return}
      requestAnimationFrame(tick)
    }
    for(const n of ['pointermove','pointerdown','keydown','wheel'])addEventListener(n,()=>{seen=performance.now();wake()},{passive:true})
    function hover(j){
      if(j===over)return
      const back=slots[over],up=slots[j];over=j
      if(back){const a=back.lift||0;tween(160,x=>back.lift=a*(1-x),easeOut)}
      if(up){const a=up.lift||0;tween(190,x=>up.lift=mix(a,.3,x),easeOut)}
      $('#machine').classList.toggle('over',j>=0);dirty=true;wake()
    }

    // Light in the air: the picture itself, drawn again and again on its way back to the lens.
    let motesList=[],screenful=slides[0]
    function rays(d=screenful){
      screenful=d;const el=$('#ray'),q=4,w=Math.ceil(W/q),h=Math.ceil(H/q),c=el.getContext('2d'),[lx,ly]=at(.97,2.15,.7);el.width=w;el.height=h
      c.globalCompositeOperation='lighter'
      for(let i=1;i<44;i++){const t=(i/44)**.8;c.globalAlpha=.007+.045*t*t;c.drawImage(d.small,mix(shot.x,lx,t)/q,mix(shot.y,ly,t)/q,shot.w*(1-t)/q,shot.h*(1-t)/q)}
      c.globalAlpha=1;const g=c.createRadialGradient(lx/q,ly/q,0,lx/q,ly/q,s*.5/q);g.addColorStop(0,'rgba(255,240,214,.95)');g.addColorStop(.16,'rgba(255,206,140,.42)');g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.fillRect(0,0,w,h)
      halo(d)
    }
    const bell=Array.from({length:15},(_,i)=>Math.exp(-((i-7)**2)/13)/6.39)
    function halo(d){
      const el=$('#halo'),w=62,h=46,c=el.getContext('2d',{willReadFrequently:true}),u=shot.w*1.18/48,v=shot.h*1.24/32;c.clearRect(0,0,w,h);c.drawImage(d.small,7,7,48,32)
      const p=c.getImageData(0,0,w,h);let a=Float32Array.from(p.data)
      for(const q of [4,w*4]){const b=new Float32Array(a.length);for(let i=0;i<a.length;i++)for(let k=-7;k<8;k++)b[i]+=(a[i+k*q]||0)*bell[k+7];a=b}
      for(let i=0;i<a.length;i+=4){const m=a[i+3]/255||1;p.data.set([a[i]/m,a[i+1]/m,a[i+2]/m,a[i+3]],i)}
      c.putImageData(p,0,0);for(const [k,n] of [['left',shot.x-shot.w*.09-7*u],['top',shot.y-shot.h*.12-7*v],['width',w*u],['height',h*v]])el.style[k]=n+'px'
    }
    function motes(dt){
      const el=$('#dust'),c=el.getContext('2d'),[lx,ly]=at(.97,2.15,.7),xs=[mix(shot.x,lx,.34),mix(shot.x+shot.w,lx,.34),lx],ys=[mix(shot.y,ly,.34),mix(shot.y+shot.h,ly,.34),ly],l=Math.floor(Math.min(...xs))-4,t=Math.floor(Math.min(...ys))-4,w=Math.ceil(Math.max(...xs))+4-l,h=Math.ceil(Math.max(...ys))+4-t
      if(el.width!==w||el.height!==h){el.width=w;el.height=h}
      el.style.transform='translate('+l+'px,'+t+'px)';c.setTransform(1,0,0,1,-l,-t);c.clearRect(l,t,w,h);if(glow<.05)return
      if(!motesList.length)motesList=Array.from({length:70},(_,i)=>({u:seed(i),v:seed(i+70),t:.36+seed(i+140)*.58,a:seed(i+210)*7,z:.5+seed(i+280)*1.1}))
      const dots=screenful.dots;c.globalCompositeOperation='lighter'
      for(const m of motesList){
        if(W<700&&m.z>1)continue
        m.a+=dt*.0006;m.u+=Math.sin(m.a*1.7)*dt*.000012;m.v+=(Math.cos(m.a)*.00001-.000006)*dt;if(m.v<0)m.v=1;m.u=(m.u+1)%1
        const x=mix(shot.x+shot.w*m.u,lx,m.t),y=mix(shot.y+shot.h*m.v,ly,m.t),n=(Math.min(7,Math.floor(m.v*8))*12+Math.min(11,Math.floor(m.u*12)))*4
        c.fillStyle='rgba('+[0,1,2].map(i=>Math.round(120+dots[n+i]*.53))+','+(glow*(.16+.5*m.t)*(.6+.4*Math.sin(m.a*5))).toFixed(3)+')';c.beginPath();c.arc(x,y,m.z*(.6+m.t*.7),0,7);c.fill()
      }
    }
    let turnOn=0
    function lamp(v){glow=v;$('#ray').style.opacity=(v*(.95-.62*(tint[0]+tint[1]+tint[2])/3)).toFixed(3);$('#halo').style.opacity=(v*.4).toFixed(3);dirty=true}

    function light(d){tint=d.tint;const el=$('#shot');el.style.opacity=1;const c=[13,16,23].map((v,i)=>Math.round(v+tint[i]*24));el.style.background='rgb('+c+')';el.style.setProperty('--lift','rgba(255,255,255,'+((c[0]+c[1]+c[2])/765).toFixed(3)+')');rays(d)}
    function dim(){turnOn++;const film=$('#film');film.getAnimations().forEach(a=>a.cancel());$('#shot').style.opacity=0;lamp(0)}
    function project(i,quick){
      now=i;if($('#room').parentElement.id==='last')return
      const film=$('#film');film.replaceChildren(pane(i));light(slides[i])
      const blur=shot.w*.016;film.getAnimations().forEach(a=>a.cancel())
      if(quick||still){lamp(1);return}
      film.animate([{filter:'blur('+blur+'px)',transform:'translateY(1.2%) scale(1.006)'},{filter:'blur(0px)',transform:'none',offset:.46},{filter:'blur('+blur*.26+'px)',transform:'none',offset:.66},{filter:'blur(0px)',transform:'none'}],{duration:620,easing:'ease-out'})
      const mine=++turnOn;tween(110,x=>{if(mine===turnOn)lamp(.2+.8*x)},easeOut)
    }
    function caption(){
      const d=slides[want],p=$('#about');p.replaceChildren(make('strong','',d.first?'Art director':d.name),document.createTextNode((d.first?'':d.who+' ')+d.did))
      $('#count').textContent=(want+1)+' of '+slides.length
      all('#mounts button').forEach((b,i)=>{if(i===want)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
    }
    async function go(i){
      want=(i+slides.length)%slides.length;caption()
      if(busy)return
      busy=true;hover(-1);await loaded
      while(want!==now||slots[now].sunk!==1){
        const out=slots[now];dim()
        if(out.sunk)await tween(60,x=>out.sunk=1-x,easeOut)
        const to=want,a=turn,b=to+N*Math.round((turn-to)/N),far=Math.abs(b-a)
        if(far)await tween(70+Math.min(9,far)*46,x=>turn=a+(b-a)*x,easeBoth)
        turn=b;const drop=slots[to];await tween(56,x=>drop.sunk=x,x=>x*x)
        drop.sunk=1;project(to)
      }
      busy=false;dirty=true;wake()
    }
    const move=n=>go(want+n)

    function place(){
      const room=$('#room'),blank=room.parentElement.id==='last';if(room.closest('[hidden]'))return
      W=room.clientWidth;H=room.clientHeight;const bar=$('header').offsetHeight,tall=W<H*.95&&W<=1000,box=room.parentElement
      if(tall){
        const full=innerHeight,w=Math.min(W*.9,(full*(blank?.3:.42))*1.5);shot={x:(W-w)/2,y:bar+4,w,h:w/1.5}
        box.style.setProperty('--nx',(W*.05)+'px');box.style.setProperty('--ny',(shot.y+shot.h+16)+'px');box.style.setProperty('--nw',W*.9+'px');s=blank?Math.min(W*.36,full*.13):clamp((H-shot.y-shot.h-28-$('#note').offsetHeight)/2.95,W*.2,W*.36);vx=W*(W>600?.36:.4)+4.6*s
        box.style.setProperty('--under',(shot.y+shot.h+18)+'px');box.style.setProperty('--mh',(2.95*s)+'px')
      }else{
        const form=clamp(W*.26,276,440),low=H<480,w=Math.min(W*(blank?.45:.54),H*(blank?.58:.65)*1.5)*(low?.86:1)
        s=Math.min(W*(blank?.088:.115),H*(blank?.17:.205));const x=blank?W-form-W*.07-w:W*.96-w;shot={x,y:bar+(low?0:H*(blank?.045:.02)),w,h:w/1.5};vx=W*(blank?.175:.223)+4.6*s
        const lens=vx-425*9*s/1485+20,nx=low?lens:Math.max(shot.x+shot.w*.14,lens);box.style.setProperty('--nx',nx+'px');box.style.setProperty('--ny',(shot.y+shot.h+Math.max(12,H*.035))+'px');box.style.setProperty('--nw',(W*.96-nx)+'px')
      }
      vy=H-6.2*s
      const el=$('#shot');for(const [k,v] of [['left',shot.x],['top',shot.y],['width',shot.w],['height',shot.h]])el.style[k]=v+'px'
      rays();dirty=true;wake()
    }

    // Moving the tray by hand. The pointer is put back on the flat top of the tray to find its angle.
    const el=$('#machine'),local=e=>{const r=$('#room').getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
    const angle=([x,y])=>{const q=9*s*4.2/Math.max(1,y-vy);return Math.atan2(q-9,4.6+(x-vx)*q/(9*s))}
    const inside=(p,f)=>{let hit=false;for(let i=0,j=3;i<4;j=i++)if(f[i][1]>p[1]!==f[j][1]>p[1]&&p[0]<(f[j][0]-f[i][0])*(p[1]-f[i][1])/(f[j][1]-f[i][1])+f[i][0])hit=!hit;return hit}
    function pick(p){
      const list=[];for(let j=0;j<N;j++)if(slots[j]&&!(slots[j].sunk>.5))list.push(geometry(j))
      list.sort((a,b)=>a.deep-b.deep)
      for(const g of list)if(inside(p,g.face))return g.m.old?-1:g.m.i
      return -1
    }
    el.addEventListener('pointerdown',e=>{const p=local(e);held={p,a:angle(p),turn,moved:false,hit:pick(p)};el.setPointerCapture(e.pointerId)})
    el.addEventListener('pointermove',e=>{
      const p=local(e);if(!held){if(e.pointerType==='mouse')hover(pick(p));return}
      if(!held.moved){if(Math.hypot(p[0]-held.p[0],p[1]-held.p[1])<7||busy)return;held.moved=true;hover(-1);el.classList.add('held');dim();slots[now].sunk=0}
      let d=angle(p)-held.a;d-=Math.PI*2*Math.round(d/Math.PI/2);turn=held.turn-d/step;dirty=true;wake()
    })
    const drop=()=>{
      if(!held)return
      const h=held;held=null;el.classList.remove('held')
      if(h.moved){const t=((Math.round(turn)%N)+N)%N,i=t<slides.length?t:t-slides.length<N-t?slides.length-1:0;go(i)}else if(h.hit>=0)go(h.hit)
    }
    el.addEventListener('pointerup',drop);el.addEventListener('pointercancel',drop);el.addEventListener('pointerleave',()=>{if(!held)hover(-1)})
    let rolled=0,rest=0
    $('#first').addEventListener('wheel',e=>{const t=performance.now();if(t-rest<170)return;rolled+=e.deltaY||e.deltaX;if(Math.abs(rolled)>50){move(Math.sign(rolled));rolled=0;rest=t}},{passive:true})
    document.addEventListener('keydown',e=>{
      if(document.body.dataset.screen!=='0'||e.ctrlKey||e.metaKey||e.altKey)return
      const n={ArrowRight:want+1,ArrowDown:want+1,ArrowLeft:want-1,ArrowUp:want-1,Home:0,End:slides.length-1}[e.key];if(n==null)return
      e.preventDefault();go(n)
    })
    $('#next').onclick=()=>move(1);$('#back').onclick=()=>move(-1)

    // Light table.
    let under=-1,lx=0,ly=0
    const glass=$('#glass'),spread=$('#spread'),loupe=$('#loupe'),ZOOM=3
    function card(i,real){
      const d=slides[i],c=make(real?'button':'span','card');c.style.cssText='--r:'+((seed(i+31)-.5)*7).toFixed(2)+'deg;--dx:'+((seed(i+12)-.5)*16).toFixed(1)+'%;--dy:'+((seed(i+47)-.5)*13).toFixed(1)+'%'
      const p=pane(i);p.dataset.crop='';c.append(p,make('span','name',d.name),make('span','no','J. Abara '+(i+1)))
      if(real){c.setAttribute('aria-label',d.name);c.onclick=()=>look(i)}
      return c
    }
    function lay(){
      if(glass.closest('[hidden]'))return
      const w=glass.clientWidth,h=glass.clientHeight,n=slides.length,cols=w>h&&n>9?4:3,rows=Math.ceil(n/cols),m=Math.min(w/(cols*(w<h?1.167:1.35)),h/(rows*1.233));for(const [k,v] of [['--cols',cols],['--m',m+'px'],['--gx',Math.min(m*.56,(w-m*cols)/(cols+1.4))+'px'],['--gy',Math.min(m*.2,(h-m*rows)/(rows+1.2))+'px']])glass.style.setProperty(k,v)
      loupe.style.setProperty('--d',Math.round(m*1.34)+'px')
      spread.replaceChildren(...slides.map((_,i)=>card(i,true)))
      const copy=make('span','spread');copy.style.cssText='width:'+w+'px;height:'+h+'px;inset:auto';copy.append(...slides.map((_,i)=>card(i,false)));$('#inside').replaceChildren(copy)
      look(under<0?6:under)
    }
    function look(i){const b=spread.children[i],g=glass.getBoundingClientRect(),r=b.querySelector('.pane').getBoundingClientRect();slide(r.left-g.left+r.width*.62,r.top-g.top+r.height*.5)}
    function slide(x,y){
      lx=clamp(x,0,glass.clientWidth);ly=clamp(y,0,glass.clientHeight);const d=loupe.offsetWidth,R=d*.435
      loupe.style.transform='translate('+(lx-d/2).toFixed(1)+'px,'+(ly-d/2).toFixed(1)+'px)';$('#inside').style.transform='translate('+(R-lx*ZOOM).toFixed(1)+'px,'+(R-ly*ZOOM).toFixed(1)+'px) scale('+ZOOM+')'
      let best=0,far=1e9;const g=glass.getBoundingClientRect();[...spread.children].forEach((b,i)=>{const r=b.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-g.left-lx,r.top+r.height/2-g.top-ly);if(q<far){far=q;best=i}})
      if(best!==under||!$('#what').textContent)tell(best)
    }
    function tell(i){
      under=i;const d=slides[i];$('#what').textContent=d.name;$('#who').textContent=d.first?'Art director. This one goes in first.':d.who;$('#did').textContent=d.more||d.did
      ;[...spread.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
    }
    let grip=null
    loupe.addEventListener('pointerdown',e=>{grip=[e.clientX-lx,e.clientY-ly];loupe.setPointerCapture(e.pointerId)})
    loupe.addEventListener('pointermove',e=>{if(grip)slide(e.clientX-grip[0],e.clientY-grip[1])})
    for(const t of ['pointerup','pointercancel'])loupe.addEventListener(t,()=>grip=null)
    loupe.addEventListener('keydown',e=>{const v={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!v)return;e.preventDefault();const n=e.shiftKey?60:18;slide(lx+v[0]*n,ly+v[1]*n)})
    $('#project').onclick=()=>{const i=under;show(0);go(i)}

    // The form writes on a white slide.
    const draft={name:'Your slide',c:'#eceff4',text:'',from:''},field=k=>$('#'+k)
    function write(){
      draft.text=field('idea').value.trim();draft.from=field('name').value.trim()
      const p=$('#film .pane');if($('#room').parentElement.id==='last'&&p?.classList.contains('typed')){typed(p,draft);shrink(draft)}
    }
    const rules={idea:v=>v.length>9?'':'Write one sentence about it.',name:v=>v?'':'Juno needs a name to answer to.',email:v=>!v?'Juno needs an email address to answer.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'This address is not complete.'}
    function check(k){const wrong=rules[k](field(k).value.trim());field(k).setAttribute('aria-invalid',String(!!wrong));$('#'+k+'-note').textContent=wrong;return !wrong}
    for(const k in rules){field(k).addEventListener('input',()=>{write();if(field(k).getAttribute('aria-invalid')==='true')check(k)});field(k).addEventListener('blur',()=>{if(field(k).value)check(k)})}
    $('#form').onsubmit=e=>{
      e.preventDefault();const bad=Object.keys(rules).filter(k=>!check(k));if(bad.length){field(bad[0]).focus();return}
      const mine={...draft,small:null,who:'From '+draft.from+', '+today+'.',did:'Juno answers within two days.',more:draft.text},i=9
      slides[i]=mine;shrink(mine);slots[i]={i,lift:1.9};buttons();$('#form').hidden=true;$('#sent').hidden=false;$('#sent').focus({preventScroll:true})
      place();const slot=slots[i];tween(520,x=>slot.lift=1.9*(1-x),x=>x*x).then(()=>tween(170,x=>slot.lift=Math.sin(x*Math.PI)*.09))
    }
    $('#see').onclick=()=>{show(0);go(9)}
    $('#again').onclick=()=>{$('#sent').hidden=true;$('#form').hidden=false;field('idea').value='';write();field('idea').focus()}

    // The same room is used on two screens.
    function enter(){
      const screen=document.body.dataset.screen,room=$('#room'),home=screen==='2'?$('#last'):$('#first')
      if(screen==='1'){lay();return}
      const was=room.parentElement;if(was!==home)home.prepend(room)
      place()
      if(home.id==='last'){slots[now].sunk=1;const film=$('#film'),p=make('span','pane typed');p.style.setProperty('--c',draft.c);typed(p,draft);film.replaceChildren(p);shrink(draft);light(draft);lamp(1)}
      else if(!busy)project(now,true)
      dirty=true;wake()
    }
    function texture(){
      const n=256,t=sheet(n,n),c=t.getContext('2d'),d=c.createImageData(n,n),h=new Float32Array(n*n)
      for(const [cell,amp] of [[64,.5],[12.8,.42],[6.4,.8],[4,.62]]){const g=n/cell|0,v=Array.from({length:g*g},(_,i)=>seed(i*1.37+cell));for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=x/n*g,b=y/n*g,i=a|0,j=b|0,f=(1-Math.cos((a-i)*Math.PI))/2,e=(1-Math.cos((b-j)*Math.PI))/2,V=(p,q)=>v[(q%g)*g+p%g];h[y*n+x]+=amp*mix(mix(V(i,j),V(i+1,j),f),mix(V(i,j+1),V(i+1,j+1),f),e)}}
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,g=(h[i]-h[((y+1)%n)*n+(x+1)%n])*74;d.data.set([128+g,128+g,128+g,255],i*4)}
      c.putImageData(d,0,0);$('#paint').style.background='url('+t.toDataURL()+') 0 0/256px'
    }
    new MutationObserver(enter).observe(document.body,{attributes:true,attributeFilter:['data-screen']})
    new ResizeObserver(()=>place()).observe($('#room'));addEventListener('resize',lay);document.addEventListener('visibilitychange',wake)
    // The title is only type, so it is on the wall at once. The projector follows when its pictures are in.
    slots[0].sunk=1;shrink(slides[0]);texture();caption();enter()
    const loaded=Promise.all([document.fonts.ready,document.fonts.load('850 40px "Bodoni Fat"'),document.fonts.load('700 12px "Courier Prime"'),...all('#pictures img').map(i=>i.decode().catch(()=>{}))]).then(()=>{
      cutouts();slides.forEach(shrink);buttons();$('#machine').classList.add('in');enter()
    })
  }
})
