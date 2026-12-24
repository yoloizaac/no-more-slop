siteKit.add({
  id:'late',name:'Late',category:'Product',type:'Grenze Gotisch and Geist',palette:['#ff8fb0','#3a0514','#ffe9c9'],images:['late-day','late-lid','late-burn'],fonts:['gothic'],
  about:'Late is a candle in red glass that lasts 48 hours. It smells of fig, smoke and wet stone. $46, or $26 for a refill.',
  why:'Tie the scroll to the one thing the product really does. This candle burns down as you read, so its 48 hours feel like something.',
  method:'Render the product at a few steps of its real life and blend between them as people scroll. Let its light change the whole page, from flat pink day to deep red night. Put the one number that matters next to it.',
  tags:'product launch candle fragrance perfume scent beauty home gift shop store packaging glass jar 3d scroll burn light night cosy premium buy label',
  views:[
    ['Burn','Scroll through the life of the product. Change the light of the page with it and say what happens at each hour.'],
    ['Evenings','Turn a dull number into a date. Ask how often, then answer when it will run out.'],
    ['Order','Offer the refill beside the first purchase and say plainly what it saves.']
  ],
  html:`
<header><button class="logo" data-go="0">Late</button><nav><button data-tab data-go="0">Burn</button><button data-tab data-go="1">Evenings</button><button data-tab data-go="2">Order</button></nav></header>
<div hidden><img id="day" src="@late-day" alt=""><img id="lid" src="@late-lid" alt=""><img id="burn" src="@late-burn" alt=""></div>
<main>
<section data-view class="life" id="life">
 <div class="hold" id="hold">
  <h1 class="unseen">Late, a candle that lasts 48 hours</h1>
  <div class="words" id="words" data-art data-crop aria-hidden="true"><b>Late</b><b>Later</b><b>Latest</b><b>Gone</b></div>
  <canvas id="jar" data-crop role="img" aria-label="A candle in red glass that burns down as you scroll"></canvas>
  <div class="ask" id="ask"><p>Fig, smoke and wet stone, in red glass. Scroll to light it.</p><div><b>$46</b><button class="buy" data-go="2">Buy the candle</button></div></div>
  <div class="hour" id="hour" aria-hidden="true"><b id="count">0</b><span>hours in</span></div>
  <ol id="says">
   <li><b>Fig first</b><p>Give it three hours the first time, until the wax is liquid to the edge.</p></li>
   <li><b>Then smoke</b><p>By the tenth hour the room smells of a fire someone else made.</p></li>
   <li><b>Then wet stone</b><p>Halfway. The glass glows lower now, and the shadows get longer.</p></li>
   <li><b>One glass left</b><p>Wash it in hot water. It holds a short drink, and we send refills.</p></li>
  </ol>
 </div>
</section>
<section data-view class="plan">
 <div class="when"><h2>How many evenings?</h2>
  <div class="ask2"><span id="q1">Nights each week</span><div role="group" aria-labelledby="q1" id="nights"></div></div>
  <div class="ask2"><span id="q2">Hours each night</span><div role="group" aria-labelledby="q2" id="hours"></div></div>
  <p class="answer" id="answer" role="status"></p>
 </div>
 <ol class="calendar" id="calendar" aria-hidden="true"></ol>
</section>
<section data-view class="order">
 <canvas id="still" data-crop data-art role="img" aria-label="The candle"></canvas>
 <form id="form"><h2>Take one home.</h2>
  <fieldset id="kinds"><legend class="unseen">What would you like?</legend>
   <label><input type="radio" name="k" value="46" checked><span><b>One candle</b>Red glass, brass lid, 48 hours</span><strong>$46</strong></label>
   <label><input type="radio" name="k" value="72"><span><b>Candle and one refill</b>96 hours, $20 less than two candles</span><strong>$72</strong></label>
   <label><input type="radio" name="k" value="26"><span><b>Refill only</b>For a glass you already have</span><strong>$26</strong></label>
  </fieldset>
  <label class="note" for="note">A line for the gift card</label><input id="note" maxlength="48" placeholder="Stay up" autocomplete="off">
  <button class="buy">Buy for <span id="sum">$46</span></button><p id="done" role="status"></p><div class="fine"><details><summary>Terms</summary><p>Send back an unlit candle within 30 days for your money. If the glass arrives broken, send a photo and we send another.</p></details><details><summary>Privacy</summary><p>We keep your address until the parcel arrives, and the order itself for as long as the tax office asks. Nobody else gets either.</p></details></div>
 </form>
</section>
</main>`,
  css:`
body{overflow-x:hidden}
header{position:fixed;z-index:9;inset:0 0 auto;padding:12px clamp(18px,3vw,46px);transition:color .3s}
.logo,main h2,.words b,.hour b,#says b,.answer{font-family:"Grenze Gotisch",serif;font-weight:800;letter-spacing:-.02em}
.logo{font-size:38px;line-height:1;min-height:44px}
nav button{font-weight:600;font-size:17px}
body.night header{color:var(--accent)}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.life{height:720vh}
.hold{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden;background:var(--paper)}
#jar{position:absolute;inset:0;width:100%;height:100%}
.words b{position:absolute;inset:0;display:grid;place-items:center;font-size:min(47vw,92vh);line-height:.7;white-space:nowrap;padding-bottom:4vh;opacity:0}
.words b:nth-child(2){font-size:min(40vw,88vh)}.words b:nth-child(3){font-size:min(33vw,84vh)}
.ask{position:absolute;inset:auto clamp(18px,3vw,46px) clamp(18px,3.4vh,36px);display:flex;justify-content:space-between;align-items:end;gap:20px}
.ask p{font-size:clamp(18px,1.55vw,23px);font-weight:560;line-height:1.24;max-width:20ch}
.ask div{display:flex;align-items:center;gap:18px}.ask div b{font-size:28px;letter-spacing:-.05em}
.buy{background:var(--ink);color:#fff;border-radius:99px;min-height:56px;padding:0 26px;font-weight:650;font-size:18px}.buy:hover{background:#7a1230}
.hour{position:absolute;right:clamp(18px,3vw,46px);bottom:clamp(20px,4vh,44px);color:var(--accent);text-align:right;opacity:0}
.hour b{display:block;font-size:clamp(88px,13vw,210px);line-height:.68;font-variant-numeric:tabular-nums}.hour span{display:block;font-size:19px;font-weight:560;margin-top:22px}
#says{list-style:none;margin:0;padding:0;color:var(--accent)}
#says li{position:absolute;left:clamp(18px,3vw,46px);bottom:clamp(20px,4vh,44px);opacity:0;visibility:hidden;translate:0 14px;transition:.3s ease-out}
#says .on{opacity:1;visibility:visible;translate:0 0}
#says b{display:block;font-size:clamp(46px,5.6vw,92px);line-height:.88;margin-bottom:12px}
#says p{font-size:clamp(17px,1.5vw,22px);line-height:1.3;max-width:25ch}
.plan{min-height:100vh;min-height:100dvh;display:grid;grid-template-columns:1fr 1.05fr;gap:40px clamp(30px,6vw,110px);align-items:center;padding:88px clamp(18px,3vw,46px) 34px;background:var(--ink);color:var(--accent)}
body[data-screen="1"] header{color:var(--accent)}body[data-screen="1"]{background:var(--ink)}
.plan h2,form h2{font-size:clamp(58px,7.2vw,118px);line-height:.78;margin-bottom:34px;text-wrap:balance}
.ask2{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid #ffe9c955;padding:9px 0;font-size:18px;font-weight:560}
.ask2 div{display:flex;gap:4px}.ask2 button{width:50px;height:50px;border-radius:50%;font-weight:650;font-size:19px}.ask2 button:hover{background:#ffffff22}.ask2 [aria-pressed=true]{background:var(--paper)!important;color:var(--ink)}
.answer{font-size:clamp(34px,3.5vw,58px);line-height:.98;margin-top:28px;max-width:15em;color:var(--paper);min-height:2.95em;letter-spacing:-.005em}
.calendar{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--c),1fr);gap:clamp(6px,1vw,16px)}
.calendar li{aspect-ratio:.72;position:relative;display:grid;align-items:end}
.calendar i{display:block;border-radius:3px 3px 5px 5px;background:var(--accent);height:var(--h);transition:height .5s cubic-bezier(.2,.9,.25,1);position:relative}
.calendar i:before{content:"";position:absolute;left:50%;top:-17%;translate:-50% -100%;width:34%;aspect-ratio:.52;border-radius:50% 50% 46% 46%/70% 70% 34% 34%;background:#ff7a2f;top:0}
.calendar [hidden]{display:none}
.order{min-height:100vh;min-height:100dvh;display:grid;grid-template-columns:1fr 1.1fr;align-items:center;overflow:hidden}
#still{width:100%;height:100vh;height:100dvh}
form{padding:84px clamp(20px,5vw,84px) 28px 0;max-width:640px}
fieldset{border:0;margin:0 0 20px;padding:0}
fieldset label{display:flex;align-items:center;gap:16px;min-height:76px;border-top:2px solid var(--ink);padding:8px 0;font-size:17px;line-height:1.3;cursor:pointer}
fieldset label:last-child{border-bottom:2px solid var(--ink)}
fieldset input{width:26px;height:26px;margin:0;accent-color:var(--ink);flex:none}fieldset b{display:block;font-size:21px;letter-spacing:-.04em}fieldset strong{margin-left:auto;font-size:21px}
.note{display:block;font-weight:600;margin-bottom:7px}
#note{width:100%;height:58px;border:0;border-radius:14px;background:#fff;padding:0 18px;font:800 27px/1 "Grenze Gotisch",serif;margin-bottom:14px}#note::placeholder{color:#8b5566;opacity:1}
form .buy{width:100%;min-height:62px;font-size:20px}#done{min-height:1.5em;margin-top:10px;font-weight:600}
@media(max-width:760px){
 .words b{align-items:start;padding-top:13vh;font-size:54vw}.words b:nth-child(2){font-size:43vw}.words b:nth-child(3){font-size:35vw}.words b:nth-child(4){font-size:44vw}
 .ask{display:grid;gap:12px}.ask div{justify-content:space-between}
 .hour{bottom:22px}.hour b{font-size:76px}.hour span{margin-top:14px;font-size:17px}#says b{font-size:42px}#says p{max-width:21ch;min-height:3.9em}
 .plan{grid-template-columns:minmax(0,1fr);align-content:start;gap:22px;padding-top:80px}.plan h2{font-size:62px;margin-bottom:16px}.ask2{display:block;padding:7px 0}.ask2 div{justify-content:space-between;margin:2px -6px 0}.ask2 button{width:46px;height:46px}.answer{font-size:33px;margin-top:12px}
 .calendar{grid-template-columns:repeat(var(--m),1fr)}
 .order{grid-template-columns:1fr;align-content:start}#still{height:34vh;margin-top:54px}form{padding:0 18px 24px;max-width:none}form h2{font-size:56px;margin-bottom:14px}
}
@media(max-width:360px){.ask2 button{width:41px;height:41px}.plan h2{font-size:54px}.answer{font-size:29px}#says b{font-size:36px}.hour b{font-size:64px}}
@media(min-width:761px) and (max-height:660px){.plan{padding-top:70px;padding-bottom:16px}.plan h2,form h2{font-size:58px;margin-bottom:14px}.answer{font-size:32px;margin-top:12px}.calendar{max-width:52vh;justify-self:center;width:100%}form{padding-top:60px}fieldset label{min-height:62px}fieldset{margin-bottom:10px}form .buy{min-height:54px}}`,
  setup:({$,all})=>{
    const plan=/*plan*/{"day":[0,0,736,967,-368.0,-883.82,736,967],"lid":[0,0,748,285,-374.0,-980.82,748,285],"top":-686.6,"low":-171.65,"foot":3.433,"burn":[[0,0],[442,0],[884,0],[1326,0],[1768,0],[2210,0],[2652,0],[0,610],[442,610],[884,610],[1326,610],[1768,610],[2210,610],[2652,610],[0,1220],[442,1220],[884,1220],[1326,1220],[1768,1220],[2210,1220],[2652,1220],[0,1830],[442,1830],[884,1830]],"empty":[1326,1830],"cell":[440,608],"scale":1.667,"box":[0,0,0,0,-366.667,-931.817,733.333,1013.333]}/*end*/
    const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),part=(p,a,b)=>ease(clamp((p-a)/(b-a)))
    const day=$('#day'),lid=$('#lid'),burn=$('#burn')
    function size(c){
      const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight
      if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
      const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';return [x,w,h]
    }
    // Every picture came from one camera, so all of them share the same floor point.
    function put(x,im,b,cx,floor,k){x.drawImage(im,b[0],b[1],b[2],b[3],cx+b[4]*k,floor+b[5]*k,b[6]*k,b[7]*k)}
    // Blend two neighbouring frames without letting the background show through.
    const mixer=document.createElement('canvas'),m=mixer.getContext('2d')
    function flame(x,at,cx,floor,k,alpha,gone=0){
      const n=Math.min(plan.burn.length-1,Math.floor(at)),t=at-n,[,,,,ox,oy,w,h]=plan.box,q=plan.scale
      if(mixer.width!==plan.cell[0]){mixer.width=plan.cell[0];mixer.height=plan.cell[1]}
      m.globalCompositeOperation='source-over';m.clearRect(0,0,mixer.width,mixer.height)
      m.globalAlpha=1-t;m.drawImage(burn,...plan.burn[n],...plan.cell,0,0,...plan.cell)
      if(t&&plan.burn[n+1]){m.globalCompositeOperation='lighter';m.globalAlpha=t;m.drawImage(burn,...plan.burn[n+1],...plan.cell,0,0,...plan.cell)}
      if(gone&&plan.empty){m.globalAlpha=1;m.globalCompositeOperation='destination-in';m.fillStyle='rgba(0,0,0,'+(1-gone)+')';m.fillRect(0,0,mixer.width,mixer.height);m.globalCompositeOperation='lighter';m.globalAlpha=gone;m.drawImage(burn,...plan.empty,...plan.cell,0,0,...plan.cell)}
      m.globalAlpha=1;x.globalAlpha=alpha;x.drawImage(mixer,cx+ox*k,floor+oy*k,w*k,h*k);x.globalAlpha=1
    }
    const wax=at=>plan.top+(plan.low-plan.top)*at/(plan.burn.length-1)
    const paper=[255,143,176],dark=[34,3,13]

    const life=$('#life'),words=all('#words b'),says=all('#says li')
    let goal=0,now=0,busy=false,beat=0,last=0
    function scene(p){
      const [x,w,h]=size($('#jar'));if(!w||!plan.day)return
      const tall=w<h*.8,low=tall&&h<640,k=(tall?Math.min(h*(low?.46:.5),w*1.02):h*.7)/plan.day[7],cx=w*.5,floor=tall?h*(low?.71:.76):h*.9
      const off=part(p,.02,.1),lit=part(p,.09,.17),age=clamp((p-.17)/(.93-.17)),at=age*(plan.burn.length-1),out=part(p,.955,.985),glow=lit*(1-out)
      const back=paper.map((v,n)=>Math.round(mix(v,dark[n],lit)));$('#hold').style.background='rgb('+back+')'
      document.body.classList.toggle('night',lit>.5)
      const flick=reduce?1:1+Math.sin(beat*.013)*.018+Math.sin(beat*.031)*.014,fy=floor+wax(at)*k-k*110
      if(glow>.01){
        const r=(tall?w*.95:h*1.02)*flick,g=x.createRadialGradient(cx,fy,0,cx,fy,r)
        g.addColorStop(0,'rgba(255,96,44,'+.62*glow+')');g.addColorStop(.34,'rgba(214,38,40,'+.36*glow+')');g.addColorStop(1,'rgba(120,8,28,0)');x.fillStyle=g;x.fillRect(0,0,w,h)
      }
      // A soft pool under the glass, dark by day and red by night.
      x.save();x.translate(cx,floor+plan.foot*k);x.scale(1,.16);const s=plan.day[6]*k*.72,g=x.createRadialGradient(0,0,s*.3,0,0,s);g.addColorStop(0,lit>.5?'rgba(255,70,30,'+.5*glow+')':'rgba(120,12,40,.55)');g.addColorStop(1,'rgba(120,10,30,0)');x.fillStyle=g;x.fillRect(-s,-s,s*2,s*2);x.restore()
      if(lit<1)put(x,day,plan.day,cx,floor,k)
      if(lit>0){x.save();if(!reduce&&glow)x.filter='brightness('+flick.toFixed(3)+')';flame(x,at,cx,floor,k,lit,out);x.restore()}
      if(off<1){x.save();x.translate(cx,floor-off*h*.95);x.rotate(off*.32);put(x,lid,plan.lid,0,0,k);x.restore()}
      // Four words, one for each part of the night.
      const turn=[1-part(p,.27,.33),part(p,.29,.35)*(1-part(p,.53,.59)),part(p,.55,.61)*(1-part(p,.86,.92)),part(p,.88,.94)]
      const tone=lit>.5?'#7d0f22':'#c01b45'
      words.forEach((b,n)=>{b.style.opacity=turn[n];b.style.color=tone})
      const edge=1-part(p,.015,.06);$('#ask').style.opacity=edge;$('#ask').style.visibility=edge<.05?'hidden':'visible'
      $('#hour').style.opacity=part(p,.16,.2);$('#count').textContent=Math.round(age*48)
      const say=p<.2?-1:p<.38?0:p<.6?1:p<.86?2:p<.9?-1:3;says.forEach((l,n)=>l.classList.toggle('on',n===say))
    }
    function step(t=0){
      const pace=1-Math.pow(.87,Math.min(12,Math.max(.5,(t-last)/16.7)));last=beat=t;const s=document.body.dataset.screen
      if(s!=='0'||document.hidden){busy=false;return}
      now=reduce||Math.abs(goal-now)<.0003?goal:now+(goal-now)*pace
      scene(now)
      // While the flame is lit it keeps moving a little.
      if(now!==goal||(!reduce&&now>.1&&now<.985))requestAnimationFrame(step);else busy=false
    }
    const wake=()=>{if(!busy){busy=true;last=performance.now();requestAnimationFrame(step)}}
    const read=()=>{if(document.body.dataset.screen==='0'){goal=clamp(scrollY/(life.offsetHeight-innerHeight));wake()}}
    addEventListener('scroll',read,{passive:true});document.addEventListener('visibilitychange',read)

    // Evenings
    let nights=2,hours=3
    $('#calendar').append(...Array.from({length:48},()=>{const li=document.createElement('li');li.append(document.createElement('i'));return li}))
    const row=(id,list,set)=>$(id).append(...list.map(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{set(n);count()};return b}))
    row('#nights',[1,2,3,4,5,6,7],n=>nights=n);row('#hours',[1,2,3,4,5],n=>hours=n)
    const small=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve']
    function count(){
      all('#nights button').forEach(b=>b.setAttribute('aria-pressed',+b.textContent===nights));all('#hours button').forEach(b=>b.setAttribute('aria-pressed',+b.textContent===hours))
      const evenings=Math.ceil(48/hours),days=Math.floor((evenings-1)/nights)*7+Math.round(((evenings-1)%nights)*7/nights),end=new Date(2026,11,26+days)
      $('#answer').textContent=(evenings<13?small[evenings][0].toUpperCase()+small[evenings].slice(1):evenings)+' evenings. Light it on 26 December and it goes out on '+end.toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'.'
      // One small candle for each evening, each a little shorter than the last.
      const cal=$('#calendar');cal.style.setProperty('--c',{10:5,12:4,16:6,24:6}[evenings]||8);cal.style.setProperty('--m',{10:5,12:6,16:8,24:8}[evenings]||12)
      all('#calendar li').forEach((li,n)=>{li.hidden=n>=evenings;li.firstChild.style.setProperty('--h',mix(74,6,Math.min(1,n/(evenings-1)))+'%')})
    }
    count()

    // Order
    function still(){
      const [x,w,h]=size($('#still'));if(!w||!plan.day)return
      const two=$('input[name=k]:checked').value==='72',only=$('input[name=k]:checked').value==='26',k=Math.min(h*.66/plan.day[7],w*(two?.56:.72)/plan.day[6]),floor=h*.86
      const one=(cx,s,cap)=>{x.save();x.translate(cx,floor);x.scale(1,.16);const r=plan.day[6]*k*s*.72,g=x.createRadialGradient(0,0,r*.3,0,0,r);g.addColorStop(0,'rgba(120,12,40,.5)');g.addColorStop(1,'rgba(120,10,30,0)');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore();put(x,day,plan.day,cx,floor,k*s);if(cap)put(x,lid,plan.lid,cx,floor,k*s)}
      if(two)one(w*.72,.78,false);one(two?w*.4:w*.52,1,!only)
    }
    $('#kinds').onchange=()=>{$('#sum').textContent='$'+$('input[name=k]:checked').value;$('#done').textContent='';still()}
    $('#form').onsubmit=e=>{e.preventDefault();const n=$('#note').value.trim();$('#done').textContent='Packed tomorrow'+(n?', with a card that says “'+n+'”.':'.');$('#done').scrollIntoView({block:'nearest'})}

    function paint(){const s=document.body.dataset.screen;if(s==='0')scene(now);else{document.body.classList.remove('night');if(s==='2')still()}}
    new MutationObserver(()=>{goal=now=0;paint();read()}).observe(document.body,{attributes:true,attributeFilter:['data-screen']})
    addEventListener('resize',paint)
    Promise.all([day,lid,burn].map(i=>i.decode?.().catch(()=>{}))).then(paint);document.fonts?.ready.then(paint)
  }
})
