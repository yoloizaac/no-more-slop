siteKit.add({
  id:'clack',name:'Clack',category:'Product',type:'Archivo Extra Condensed and Geist',palette:['#c9f03c','#221440','#ff4b1f'],images:['clack-parts'],fonts:['tall'],
  about:'Clack is an aluminium keyboard for $189. Type on it, colour every key and hear the switches before you order.',
  why:'Let the product answer the visitor. Here every key on the page is a key on the desk, and what you type becomes the headline.',
  method:'Draw one keycap for each size from a parallel camera, then place, tint and press them on the page. Scroll lifts the layers apart. The same pictures give you every colour, so nobody has to photograph fifty versions.',
  tags:'product launch keyboard gadget device hardware electronics tech desk setup exploded view parts 3d scroll colorful customise configurator shop buy gaming typing sound',
  views:[
    ['Type','Turn the headline into whatever people type. Then lift the layers apart as they scroll.'],
    ['Paint','Let people colour the real thing one key at a time, with a few good sets to start from.'],
    ['Sound','Compare choices by using them. Show the feel as a small curve next to the thing itself.']
  ],
  html:`
<header><button class="logo" data-go="0">Clack</button><nav><button data-tab data-go="0">Type</button><button data-tab data-go="1">Paint</button><button data-tab data-go="2">Sound</button></nav></header>
<img id="parts" src="@clack-parts" alt="" hidden>
<main>
<section data-view class="type" id="type">
 <div class="hold">
  <h1 class="unseen">Clack, a keyboard that says what you type</h1>
  <p id="word" data-art data-crop aria-live="polite">Clack</p>
  <canvas id="board" data-crop role="img" aria-label="A keyboard. Its keys move when you type, and its layers come apart as you scroll."></canvas>
  <div class="foot" id="foot"><p>Type something. Then scroll to see what is under the keys.</p><div><button id="quiet" aria-pressed="false">Mute</button><b>$189</b><button class="buy" data-go="2">Choose a sound</button></div></div>
  <ol id="layers">
   <li><b>Caps</b><p>The letter goes all the way through, so it cannot wear off.</p></li>
   <li><b>Switches</b><p>Pull one out and push another in. Nothing is soldered.</p></li>
   <li><b>Plate</b><p>One sheet of steel holds every switch in line.</p></li>
   <li><b>Foam</b><p>Takes away the ringing and leaves the knock.</p></li>
   <li><b>Board</b><p>Remembers your layout when you change computers.</p></li>
   <li><b>Case</b><p>Just under a kilo of aluminium. It stays where you put it.</p></li>
  </ol>
 </div>
</section>
<section data-view class="paint">
 <canvas id="easel" data-crop role="img" aria-label="The keyboard in your colours"></canvas>
 <div class="tray"><div><h2>Paint it.</h2><p id="hint">Pick a colour, then press any key on the picture or on your own keyboard.</p></div>
  <div class="pots" id="pots" role="group" aria-label="Colour"></div>
  <div class="sets" id="sets" role="group" aria-label="Ready sets"></div></div>
</section>
<section data-view class="sound">
 <canvas id="switch" data-crop data-art role="img" aria-label="One switch and its cap"></canvas>
 <div class="pick"><h2>Choose a sound.</h2>
  <div class="kinds" id="kinds" role="group" aria-label="Switch"></div>
  <figure><svg id="curve" viewBox="0 0 420 150" role="img"><path class="axis" d="M8 8v128h404"/><path id="force" class="force"/><circle id="dot" r="8"/></svg><figcaption id="feel"></figcaption></figure>
  <div class="last"><b id="price">$189</b><button class="buy" id="order">Order this one</button></div><p id="done" role="status"></p><div class="fine"><details><summary>Terms</summary><p>Try it for 30 days and send it back if you do not like it. The keyboard is guaranteed for three years, and so are its switches.</p></details><details><summary>Privacy</summary><p>We keep your address and your colours, so that a spare cap matches. Ask us and we delete both.</p></details></div></div>
</section>
</main>`,
  css:`
body{overflow-x:hidden}
header{position:fixed;z-index:9;inset:0 0 auto;padding:12px clamp(18px,3vw,46px)}
.logo,main h2,#word,#layers b{font-family:"Archivo Tall",sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.01em}
.logo{font-size:31px;line-height:1;min-height:44px}
nav button{font-weight:600;font-size:17px}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
canvas{touch-action:pan-y;display:block}
.type{height:560vh}
.hold{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden}
#board{position:absolute;inset:0;width:100%;height:100%}
#word{position:absolute;inset:0;display:grid;place-items:center;font-size:74vh;line-height:.74;white-space:nowrap;margin:0;padding-bottom:3vh}
.foot{position:absolute;inset:auto clamp(18px,3vw,46px) clamp(16px,3vh,34px);display:flex;justify-content:space-between;align-items:end;gap:20px}
.foot p{font-size:clamp(17px,1.5vw,22px);font-weight:560;line-height:1.24;max-width:24ch}
.foot div,.last{display:flex;align-items:center;gap:20px}.foot b,.last b{font-size:28px;font-weight:750;letter-spacing:-.05em}
#quiet{min-height:44px;font-weight:600;text-decoration:underline;text-underline-offset:5px}
.buy{background:var(--ink);color:#fff;border-radius:12px;min-height:56px;padding:0 24px;font-weight:650;font-size:18px}.buy:hover{background:#432a78}
#layers{list-style:none;margin:0;padding:0}
#layers li{position:absolute;left:clamp(18px,3vw,46px);bottom:clamp(20px,5vh,56px);opacity:0;visibility:hidden;translate:0 16px;transition:.25s ease-out}
#layers .on{opacity:1;visibility:visible;translate:0 0}
#layers b{display:block;font-size:clamp(66px,9vw,150px);line-height:.8;margin-bottom:12px}
#layers p{font-size:clamp(17px,1.5vw,22px);font-weight:560;line-height:1.28;max-width:29ch}
.paint{position:relative;height:100vh;height:100dvh;min-height:560px;overflow:hidden;background:#f4b8d6}
#easel{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair}
.tray{position:absolute;inset:auto clamp(18px,3vw,46px) clamp(18px,3.4vh,34px);display:flex;align-items:end;justify-content:space-between;gap:20px 34px;flex-wrap:wrap}
.tray h2,.pick h2{font-size:clamp(58px,6.6vw,108px);line-height:.82}
.tray p{font-weight:560;max-width:34ch;margin-top:12px;line-height:1.3;min-height:2.6em}
.pots{display:flex;gap:8px}.pots button{width:52px;height:52px;border-radius:14px;background:var(--c);border:3px solid var(--ink);transition:translate .2s}
.pots [aria-pressed=true]{translate:0 -12px;box-shadow:0 12px 0 -5px var(--ink)}
.sets{display:flex;gap:4px 20px}.sets button{min-height:44px;font-weight:650;font-size:17px;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px;text-decoration-color:#22144055}.sets button:hover{text-decoration-color:currentColor}
.sound{min-height:100vh;min-height:100dvh;display:grid;grid-template-columns:1fr 1.05fr;align-items:center;background:#ff7a3d}
#switch{width:100%;height:100vh;height:100dvh;cursor:pointer}
.pick{padding:78px clamp(20px,5vw,80px) 26px 0}
.kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:26px 0 20px}
.kinds button{text-align:left;padding:14px 16px;border-radius:14px;border:3px solid var(--ink);min-height:92px;line-height:1.25;font-weight:560}
.kinds b{display:block;font-size:23px;letter-spacing:-.04em}
.kinds [aria-pressed=true]{background:var(--ink);color:#fff}
figure svg{width:100%;overflow:visible;fill:none;stroke:currentColor}.axis{stroke-width:2;opacity:.6}.force{stroke-width:6;stroke-linejoin:round;stroke-linecap:round}#dot{fill:#fff;stroke-width:5}
figcaption{font-weight:560;margin:10px 0 20px;min-height:2.7em;line-height:1.32;max-width:44ch}
.last{justify-content:space-between}.last b{font-size:46px;line-height:1}#done{min-height:1.4em;font-weight:650;margin-top:10px}
@media(max-width:760px){
 #word{font-size:52vw;align-items:start;padding-top:18vh;line-height:.8}
 .foot{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.foot div{justify-content:space-between;gap:12px}.foot .buy{padding:0 18px}
 #layers b{font-size:84px}
 .tray{display:grid;grid-template-columns:minmax(0,1fr);gap:22px}.tray h2{font-size:64px}.tray p{margin-top:6px}.pots{display:grid;grid-template-columns:repeat(7,1fr);gap:7px}.pots button{width:auto}.sets{justify-content:space-between;gap:10px}
 .sound{grid-template-columns:1fr;align-content:start}#switch{height:35vh;margin-top:50px}.pick{padding:0 18px 22px}.pick h2{font-size:58px}.kinds{margin:14px 0}.kinds button{padding:10px;min-height:84px;font-size:14px}.kinds b{font-size:20px}figcaption{margin:6px 0 10px}
}
@media(max-width:360px){.pots{gap:4px}.pots button{height:46px;border-radius:12px}.kinds b{font-size:18px}}
@media(max-width:760px) and (max-height:700px){#switch{height:26vh}figure svg{height:92px}}
@media(min-width:761px) and (max-height:640px){.pick{padding-top:58px}.pick h2{font-size:56px}.kinds{margin:12px 0}.kinds button{min-height:70px;padding:8px 14px}figure svg{max-height:110px}figcaption{margin:6px 0 8px}.tray h2{font-size:52px}}`,
  setup:({$,all})=>{
    const plan=/*plan*/{"x":[0.9126,0.2983],"y":[0.4076,-0.6688],"z":[0.0,-0.6825],"parts":{"board":[0,2641,1666,816,-833.0,-405.0,100],"cap1.25":[262,3870,224,182,-112.0,-106.0,150],"cap1.5":[0,3870,258,193,-129.0,-112.0,150],"cap1.75":[1611,3461,293,204,-146.5,-117.5,150],"cap1":[490,3870,191,171,-95.5,-100.5,150],"cap2.25":[914,3461,362,227,-181.0,-129.0,150],"cap2":[1280,3461,327,216,-163.5,-123.5,150],"cap6.25":[0,3461,910,405,-455.0,-218.0,150],"case":[0,0,1780,975,-890.0,-466.0,100],"foam":[0,1816,1666,821,-833.0,-405.0,100],"knob":[851,3870,116,133,-58.0,-97.0,150],"plate":[0,979,1686,833,-843.0,-414.0,100],"switch":[685,3870,162,157,-81.0,-78.0,150]}}/*end*/
    const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,sheet=$('#parts')
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),part=(p,a,b)=>ease(clamp((p-a)/(b-a)))
    // Label, code and width for every key, one row at a time. One unit is one square key.
    const rows=[
      'Esc Escape,1 Digit1,2 Digit2,3 Digit3,4 Digit4,5 Digit5,6 Digit6,7 Digit7,8 Digit8,9 Digit9,0 Digit0,- Minus,= Equal,← Backspace 2,_ Knob',
      'Tab Tab 1.5,Q KeyQ,W KeyW,E KeyE,R KeyR,T KeyT,Y KeyY,U KeyU,I KeyI,O KeyO,P KeyP,[ BracketLeft,] BracketRight,\\\\ Backslash 1.5,Del Delete',
      'Caps CapsLock 1.75,A KeyA,S KeyS,D KeyD,F KeyF,G KeyG,H KeyH,J KeyJ,K KeyK,L KeyL,; Semicolon,\' Quote,Enter Enter 2.25,Pg↑ PageUp',
      'Shift ShiftLeft 2.25,Z KeyZ,X KeyX,C KeyC,V KeyV,B KeyB,N KeyN,M KeyM,_, Comma,. Period,/ Slash,Shift ShiftRight 1.75,↑ ArrowUp,Pg↓ PageDown',
      'Ctrl ControlLeft 1.25,Fn MetaLeft 1.25,Alt AltLeft 1.25,_ Space 6.25,Alt AltRight,Fn Fn,Ctrl ControlRight,← ArrowLeft,↓ ArrowDown,→ ArrowRight'
    ]
    const keys=[]
    rows.forEach((row,r)=>{
      let x=-8
      for(const one of row.replace('_, Comma','‚ Comma').split(',')){
        const [t,code,w]=one.split(' '),wide=+w||1
        keys.push({t:t==='_'?'':t==='‚'?',':t==='\\\\'?'\\':t,code,w:wide,x:x+wide/2,y:2-r,down:0,to:0})
        x+=wide
      }
    })
    const main=k=>/^(Key|Digit|Minus|Equal|Bracket|Backslash|Semicolon|Quote|Comma|Period|Slash|Space)/.test(k.code)
    const sets={Grape:['#f6f1e4','#4a2a8c','#ff4b1f','#ece9f4'],Mint:['#ffffff','#17a673','#ffd21f','#dff3ea'],Ink:['#2b2d3a','#14151d','#c9f03c','#33353f'],Sherbet:['#ffd9e6','#ff8fbb','#2f57ff','#fff1f6']}
    const colours=['#f6f1e4','#221440','#ff4b1f','#ffd21f','#17a673','#2f57ff','#ff8fbb']
    let shell='#ece9f4'
    function dress(name){
      const [a,b,c,d]=sets[name];shell=d
      for(const k of keys)k.c=k.code==='Escape'||k.code==='Enter'?c:main(k)?a:b
    }
    dress('Grape')

    // Tinted copies are made once and kept.
    const made=new Map()
    function tinted(name,colour){
      const id=name+colour
      if(made.has(id))return made.get(id)
      const [sx,sy,w,h]=plan.parts[name],c=document.createElement('canvas');c.width=w;c.height=h
      const x=c.getContext('2d'),put=()=>x.drawImage(sheet,sx,sy,w,h,0,0,w,h)
      put();x.globalCompositeOperation='multiply';x.fillStyle=colour;x.fillRect(0,0,w,h)
      x.globalCompositeOperation='screen';x.globalAlpha=.1;put();x.globalAlpha=1
      x.globalCompositeOperation='destination-in';put()
      made.set(id,c);return c
    }
    const bright=c=>{const n=parseInt(c.slice(1),16);return ((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)>140}
    function size(c){
      const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight
      if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
      const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';return [x,w,h,d]
    }
    const spot=(o,x,y,z)=>[o.cx+(x*plan.x[0]+y*plan.y[0]+z*plan.z[0])*o.u,o.cy+(x*plan.x[1]+y*plan.y[1]+z*plan.z[1])*o.u]
    function put(c,o,name,x,y,z,colour){
      const [sx,sy,w,h,ox,oy,unit]=plan.parts[name],k=o.u/unit,[a,b]=spot(o,x,y,z)
      if(colour)c.drawImage(tinted(name,colour),a+ox*k,b+oy*k,w*k,h*k)
      else c.drawImage(sheet,sx,sy,w,h,a+ox*k,b+oy*k,w*k,h*k)
    }
    function legend(c,o,d,k,z){
      if(!k.t)return
      const [a,b]=spot(o,k.x-k.w/2+.2,k.y+.12,z+.47),q=o.u/100
      c.save();c.setTransform(d*q*plan.x[0],d*q*plan.x[1],-d*q*plan.y[0],-d*q*plan.y[1],d*a,d*b)
      c.fillStyle=bright(k.c)?'#221440':'#fff';c.font=(k.t.length>1?'600 21px':'650 33px')+' Geist,Arial,sans-serif';c.textBaseline='middle';c.fillText(k.t,0,k.t.length>1?-6:0);c.restore()
    }
    // lift gives each layer its own height above the resting place.
    function draw(canvas,o,lift=[0,0,0,0,0,0]){
      const [c,,,d]=o.c,[caps,switches,plate,foam,board,box]=lift
      c.save();c.fillStyle='#22144030'
      const g=[[-8.6,-3.1],[8.6,-3.1],[8.6,3.1],[-8.6,3.1]].map(([x,y])=>spot(o,x,y,-1.1+Math.min(0,box)))
      c.shadowColor='#221440';c.shadowBlur=o.u*.9*d;c.shadowOffsetY=o.u*.35*d;c.globalAlpha=.55;c.beginPath();g.forEach(p=>c.lineTo(...p));c.closePath();c.fill();c.restore()
      put(c,o,'case',0,0,box,shell)
      put(c,o,'board',0,0,board-.4);put(c,o,'foam',0,0,foam-.2);put(c,o,'plate',0,0,plate)
      const list=[...keys].sort((a,b)=>b.y-a.y||a.x-b.x)
      for(const k of list)if(k.code!=='Knob')put(c,o,'switch',k.x,k.y,switches)
      for(const k of list){
        const z=caps+.4-k.down*.17
        if(k.code==='Knob'){put(c,o,'knob',k.x,k.y,switches+.1);continue}
        put(c,o,'cap'+k.w,k.x,k.y,z,k.c);legend(c,o,d,k,z)
      }
    }
    function hit(o,px,py){
      // Undo the camera at the height of the caps.
      const [a,b]=spot(o,0,0,.75),dx=(px-a)/o.u,dy=(py-b)/o.u,D=plan.x[0]*plan.y[1]-plan.y[0]*plan.x[1],x=(dx*plan.y[1]-dy*plan.y[0])/D,y=(dy*plan.x[0]-dx*plan.x[1])/D
      return keys.find(k=>Math.abs(x-k.x)<k.w/2&&Math.abs(y-k.y)<.5)
    }

    // Sound, made on the spot from a little noise and a low knock.
    let audio,mute=false,kind='Bump'
    const voices={Soft:[720,.055,120,.5],Bump:[1500,.04,170,.42],Click:[4200,.022,240,.3]}
    function knock(up,wide){
      if(mute)return
      try{
        audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume()
        const [tone,len,low,body]=voices[kind],t=audio.currentTime,out=audio.createGain();out.gain.value=up?.1:.26;out.connect(audio.destination)
        const n=audio.createBufferSource(),b=audio.createBuffer(1,audio.sampleRate*.12,audio.sampleRate),d=b.getChannelData(0)
        for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(audio.sampleRate*len*.35))
        const f=audio.createBiquadFilter();f.type=kind==='Click'?'highpass':'lowpass';f.frequency.value=tone*(.92+Math.random()*.16)*(wide?.7:1);n.buffer=b;n.connect(f);f.connect(out);n.start(t)
        if(!up){const o=audio.createOscillator(),g=audio.createGain();o.frequency.setValueAtTime(low*(wide?.7:1)*1.5,t);o.frequency.exponentialRampToValueAtTime(low*(wide?.7:1),t+.04);g.gain.setValueAtTime(body,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g);g.connect(out);o.start(t);o.stop(t+.1)}
      }catch{}
    }

    // Type
    const story=$('#type'),word=$('#word'),layers=all('#layers li')
    let goal=0,now=0,busy=false,last=0,view={},typed='',lastType=0,test=0,testTo=0
    const zero=()=>document.body.dataset.screen
    function fitWord(){
      // Fill the width whatever is typed.
      word.style.fontSize='';const w=innerWidth,h=innerHeight,base=100;word.style.fontSize=base+'px'
      const r=document.createRange();r.selectNodeContents(word);const wide=r.getBoundingClientRect().width||1
      word.style.fontSize=Math.min(base*w*.95/wide,h*(w<h?.42:.98))+'px'
    }
    function type(k){
      const before=typed
      if(k.code==='Backspace')typed=typed.slice(0,-1)
      else if(k.code==='Escape'||k.code==='Enter')typed=''
      else if(k.code==='Space')typed=typed?typed+' ':''
      else if(main(k))typed=(typed+k.t).slice(-9)
      if(typed!==before){word.textContent=typed||'Clack';fitWord()}
    }
    function scene(p){
      const canvas=$('#board'),c=size(canvas),[,w,h]=c;if(!w||!plan.x)return
      const tall=w<h*.8,open=n=>part(p,.05+n*.13,.15+n*.13)*(1-part(p,.9,.975))
      // The caps go first, then each layer under them.
      const s=[0,1,2,3,4].map(open),rise=[2.6,1.25,.75,.75,.9],lift=[0,0,0,0,0,0]
      let sum=0;for(let n=4;n>=0;n--){sum+=s[n]*rise[n];lift[n]=sum}
      const total=sum,all5=s.reduce((a,b)=>a+b)/5
      const u0=tall?w/14.2:Math.min(w/19.4,h/10.6),u1=tall?Math.min(w/17.2,h/17):Math.min(w/21,h/15.2),u=mix(u0,u1,all5)
      lift.forEach((v,n)=>lift[n]=v-total*.5)
      view={c,u,cx:w*(tall?.5:mix(.5,.56,all5)),cy:h*(tall?mix(.49,.42,all5):mix(.5,.47,all5))}
      draw(canvas,view,lift)
      word.style.opacity=1-part(p,.05,.13)+part(p,.93,.985)
      const edge=1-part(p,.015,.05)+part(p,.95,.99);$('#foot').style.opacity=edge;$('#foot').style.visibility=edge<.05?'hidden':'visible'
      const at=p<.07||p>.9?-1:Math.min(5,Math.floor((p-.05)/.13));layers.forEach((l,n)=>l.classList.toggle('on',n===at))
    }
    let brush='#ff4b1f'
    function easel(){
      const canvas=$('#easel'),c=size(canvas),[,w,h]=c;if(!w||!plan.x)return
      const top=58,room=$('.tray').offsetTop-top
      view={c,u:Math.min(w/17.6,room/9.2),cx:w*.5,cy:top+room*.49};draw(canvas,view)
    }
    function bench(){
      const canvas=$('#switch'),c=size(canvas),[x,w,h]=c;if(!w||!plan.x)return
      const o={c,u:Math.min(w/3.1,h/3.9),cx:w*.5,cy:h*.66},up=mix(1.25,.4,ease(clamp(test*1.6)))-clamp(test*1.6-.6)*.17,cap={code:'KeyK',t:kind[0],w:1,x:0,y:0,c:'#f6f1e4'}
      x.save();x.fillStyle='#22144026';x.beginPath();x.ellipse(o.cx,o.cy+o.u*.28,o.u*.86,o.u*.34,0,0,7);x.fill();x.restore()
      put(x,o,'switch',0,0,0);put(x,o,'cap1',0,0,up,cap.c);legend(x,o,c[3],cap,up)
      const P=$('#force'),L=P.getTotalLength?.()||0
      if(L){const q=P.getPointAtLength(L*clamp(test));$('#dot').setAttribute('cx',q.x);$('#dot').setAttribute('cy',q.y)}
    }
    function paint(){const s=zero();if(s==='0')scene(now);else if(s==='1')easel();else if(s==='2')bench()}
    function step(t){
      let more=false;const pace=1-Math.pow(.83,Math.min(12,Math.max(.5,(t-last)/16.7)));last=t
      if(Math.abs(goal-now)>.0004&&!reduce){now+=(goal-now)*pace;more=true}else now=goal
      for(const k of keys)if(Math.abs(k.to-k.down)>.02){k.down+=(k.to-k.down)*(k.to?.6:.32);more=true}else k.down=k.to
      if(Math.abs(testTo-test)>.004){test+=(testTo-test)*(reduce?1:.14);more=true}else test=testTo
      paint();if(more)requestAnimationFrame(step);else busy=false
    }
    const wake=()=>{if(!busy){busy=true;last=performance.now();requestAnimationFrame(step)}}
    function press(k){
      if(!k||k.code==='Knob')return
      if(zero()==='2'){testTo=1;knock();return wake()}
      k.to=1;knock(false,k.w>2);lastType=Date.now()
      if(zero()==='0')type(k);else{k.c=brush;count()}
      wake()
    }
    const lift=k=>{if(k&&k.to){k.to=0;knock(true);wake()}if(zero()==='2'&&testTo){testTo=0;knock(true);wake()}}
    addEventListener('keydown',e=>{
      if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
      const k=keys.find(k=>k.code===e.code),control=e.target.closest?.('button')
      if(!k||e.code==='Tab'||(control&&/Enter|Space/.test(e.code)))return
      // Space and the arrows still scroll unless someone is in the middle of a word.
      if(/Space|Arrow|Page/.test(e.code)&&Date.now()-lastType>2500)return
      if(/Space|Quote|Slash|Backspace/.test(e.code))e.preventDefault()
      press(k)
    })
    addEventListener('keyup',e=>lift(keys.find(k=>k.code===e.code)))
    addEventListener('blur',()=>{keys.forEach(k=>k.to=0);testTo=0;wake()})
    for(const id of ['#board','#easel']){
      const c=$(id);let held
      const find=e=>{const b=c.getBoundingClientRect();return hit(view,e.clientX-b.x,e.clientY-b.y)}
      c.onpointerdown=e=>{if(id==='#board'&&now>.04)return;held=find(e);press(held)}
      c.onpointermove=e=>{if(held&&id==='#easel'&&e.pointerType==='mouse'){const k=find(e);if(k&&k!==held){lift(held);held=k;press(k)}}}
      c.onpointerup=c.onpointerleave=c.onpointercancel=()=>{const k=held;held=null;setTimeout(()=>lift(k),60)}
    }
    $('#switch').onpointerdown=()=>{testTo=1;knock();wake()}
    $('#switch').onpointerup=$('#switch').onpointerleave=()=>lift()
    $('#quiet').onclick=()=>{mute=!mute;$('#quiet').setAttribute('aria-pressed',mute);$('#quiet').textContent=mute?'Sound on':'Mute'}
    const read=()=>{if(zero()!=='0')return;goal=clamp(scrollY/(story.offsetHeight-innerHeight));wake()}
    addEventListener('scroll',read,{passive:true})

    // Paint
    const names=['Cream','Grape','Orange','Yellow','Green','Blue','Pink']
    $('#pots').append(...colours.map((c,n)=>{const b=document.createElement('button');b.style.setProperty('--c',c);b.setAttribute('aria-label',names[n]);b.setAttribute('aria-pressed',c===brush);b.onclick=()=>{brush=c;all('#pots button').forEach(x=>x.setAttribute('aria-pressed',x===b))};return b}))
    $('#sets').append(...Object.keys(sets).map(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{dress(n);count(n);wake()};return b}))
    function count(name){
      const n=new Set(keys.filter(k=>k.code!=='Knob').map(k=>k.c)).size
      $('#hint').textContent=name?name+'. Now change any key you like.':'Your set has '+n+' colours. It costs the same as any other.'
    }

    // Sound
    const feels={
      Soft:['Straight down','A low thud. Safe in a shared room.','M8 128C120 118 300 74 392 50L412 14','Rises evenly to 45 grams, so nothing interrupts your finger.',189],
      Bump:['A small step','A dry knock, like a pen on wood.','M8 128C70 116 96 60 132 52C160 46 168 84 200 86C280 82 340 62 392 48L412 14','A step at 55 grams tells you the letter is in before you reach the bottom.',189],
      Click:['A sharp step','Loud and proud. Ask your desk mates.','M8 128C70 112 104 36 140 28C152 26 150 92 168 94C260 90 340 66 392 48L412 14','It snaps at 60 grams, and you hear the snap as well as feel it.',199]
    }
    $('#kinds').append(...Object.entries(feels).map(([n,f])=>{const b=document.createElement('button'),s=document.createElement('b');b.type='button';s.textContent=n;b.append(s,f[0]);b.onclick=()=>choose(n,true);return b}))
    function choose(n,play){
      kind=n;const f=feels[n]
      all('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.firstChild.textContent===n))
      $('#force').setAttribute('d',f[2]);$('#curve').setAttribute('aria-label','Force curve. '+f[3]);$('#feel').textContent=f[1]+' '+f[3];$('#price').textContent='$'+f[4];$('#done').textContent=''
      if(play){testTo=1;knock();setTimeout(()=>lift(),reduce?0:420)}
      wake()
    }
    $('#order').onclick=()=>{$('#done').textContent='One Clack with '+kind+' switches. It leaves on Monday.';$('#done').scrollIntoView({block:'nearest'})}
    choose('Bump')

    new MutationObserver(()=>{goal=now=0;testTo=test=0;keys.forEach(k=>k.to=k.down=0);if(zero()==='0')fitWord();paint()}).observe(document.body,{attributes:true,attributeFilter:['data-screen']})
    addEventListener('resize',()=>{if(zero()==='0')fitWord();paint()})
    Promise.all([sheet.decode?.().catch(()=>{}),document.fonts?.ready]).then(()=>{if(zero()==='0')fitWord();paint()})
  }
})
