siteKit.add({
  id:'fifty',name:'Fifty',category:'Product',type:'Chakra Petch and Geist',palette:['#0b0c0e','#f1efe8','#ff6a1f'],images:['fifty-parts','fifty-face','fifty-glow'],fonts:['tech'],
  about:'Fifty is a 50 mm lens for $890. Take it apart, turn the aperture ring and order it for your camera.',
  why:'Show what is inside. A product that comes apart as people scroll explains its price better than a list does.',
  method:'Draw every part once from the same parallel camera. Then moving a part on the page is exact, and one scroll can take the product apart, stop at each piece and put it back together. Keep the giant name behind it and the price in view.',
  tags:'product launch camera lens photography photographer gadget device hardware electronics tech exploded view teardown parts 3d scroll premium dark shop buy apple',
  views:[
    ['Inside','Scroll to take the product apart. Stop at each piece, say one thing about it, then put it back.'],
    ['Aperture','Let one control change the product and its result together, so the numbers mean something.'],
    ['Order','Ask only what changes the box. Show the answer on the product and keep one total.']
  ],
  html:`
<header><button class="logo" data-go="0">Fifty</button><nav><button data-tab data-go="0">Inside</button><button data-tab data-go="1">Aperture</button><button data-tab data-go="2">Order</button></nav></header>
<div hidden><img id="parts" src="@fifty-parts" alt=""><img id="faces" src="@fifty-face" alt=""><img id="glow" src="@fifty-glow" alt=""></div>
<main>
<section data-view class="inside" id="inside">
 <div class="hold">
  <h1 id="name" data-crop><span>F</span><span>i</span><span>f</span><span>t</span><span>y</span></h1>
  <canvas id="lens" data-crop role="img" aria-label="A 50 millimetre camera lens that comes apart as you scroll"></canvas>
  <div class="open" id="open"><p>Six pieces of glass and one dark evening. Scroll to take it apart.</p><div class="buy"><b>$890</b><button data-go="2">Order a Fifty</button></div></div>
  <ol id="notes">
   <li><b>Front glass</b><p>52 mm across. It catches the light and gives the lens its violet eye.</p></li>
   <li><b>Second glass</b><p>Bends the edges in, so street lamps stay round in the corners.</p></li>
   <li><b>Third glass</b><p>Made of a heavier mix. It pulls red and blue back onto the same spot.</p></li>
   <li><b>Nine blades</b><p>They close from a wide circle to a hole the size of a lentil.</p></li>
   <li><b>Fourth glass</b><p>The thin one, hollow on both sides. It keeps a flat wall flat.</p></li>
   <li><b>Fifth glass</b><p>Moves alone when you focus, so the lens never gets longer.</p></li>
   <li><b>Last glass</b><p>Lands the picture on a sensor 36 mm wide.</p></li>
  </ol>
  <p class="beam" id="beam">Everything in front of you, on 36 by 24 millimetres.</p>
 </div>
</section>
<section data-view class="stops">
 <canvas id="street" data-art role="img" aria-label="A candle on a table with street lights behind it"></canvas>
 <canvas id="eye" data-art aria-hidden="true"></canvas>
 <div class="set"><h2 id="stop">f/1.2</h2><p id="means"></p>
  <label for="ring">Turn the ring</label><input id="ring" type="range" min="0" max="7" step="0.02" value="0"><div class="marks" id="marks"></div></div>
</section>
<section data-view class="order">
 <canvas id="fit" data-crop data-art role="img" aria-label="The lens with its mount"></canvas>
 <form id="form"><h2>Which camera is it for?</h2>
  <div class="mounts" id="mounts" role="group" aria-label="Lens mount"></div>
  <p id="works"></p>
  <label class="hood"><input type="checkbox" id="hood"><span>Metal hood, screws on</span><b>$60</b></label>
  <div class="total"><b id="total">$890</b><span>Ships 14 January from Porto</span></div>
  <button class="go">Order a Fifty</button><p id="done" role="status"></p><div class="fine"><details><summary>Terms</summary><p>You pay when the lens ships. Send it back within 30 days and you get all of it back, postage too. We repair it free for five years.</p></details><details><summary>Privacy</summary><p>We use your address for the parcel and your email for the tracking number. We keep both for the five years of the guarantee, then delete them.</p></details></div>
 </form>
</section>
</main>`,
  css:`
body{overflow-x:hidden}
header{position:fixed;z-index:9;inset:0 0 auto;padding:12px clamp(18px,3vw,46px)}
.logo{font:700 26px/1 "Chakra Petch",sans-serif;min-height:44px;letter-spacing:-.04em}
nav button{font-size:16px;font-weight:550}
main :is(h2,.logo,h1){font-family:"Chakra Petch",sans-serif;font-weight:700}
.inside{height:820vh}
.hold{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden}
.hold canvas{position:absolute;inset:0;width:100%;height:100%}
#name{position:absolute;inset:0;display:flex;justify-content:center;align-items:center;font-size:min(39vw,86vh);line-height:.8;letter-spacing:-.075em;padding-bottom:3vh;user-select:none}
#name span{display:block}
.open{position:absolute;inset:auto clamp(18px,3vw,46px) clamp(18px,3vw,40px);display:flex;justify-content:space-between;align-items:end;gap:20px}
.open p{font-size:clamp(17px,1.5vw,23px);line-height:1.25;max-width:21ch}
.buy{display:flex;align-items:center;gap:18px}.buy b{font:700 30px/1 "Chakra Petch",sans-serif}
.buy button,.go{background:var(--accent);color:#190900;border-radius:10px;min-height:54px;padding:0 24px;font-weight:650;font-size:17px}
.buy button:hover,.go:hover{background:#ff8a4d}
#notes{list-style:none;margin:0;padding:0}
#notes li,.beam{position:absolute;left:clamp(18px,3vw,46px);bottom:clamp(24px,5vh,60px);opacity:0;visibility:hidden;transform:translateY(12px);transition:.25s ease-out}
#notes .on,.beam.on{opacity:1;visibility:visible;transform:none}
#notes b{display:block;font:700 clamp(34px,4.6vw,72px)/1 "Chakra Petch",sans-serif;letter-spacing:-.05em;margin-bottom:10px}
#notes p{font-size:clamp(17px,1.5vw,22px);line-height:1.3;max-width:30ch}
.beam{font:700 clamp(30px,4.2vw,66px)/1 "Chakra Petch",sans-serif;letter-spacing:-.05em;max-width:15ch}
.stops{position:relative;height:100vh;height:100dvh;min-height:560px;overflow:hidden}
#street{position:absolute;inset:0;width:100%;height:100%}
#eye{position:absolute;left:clamp(18px,4vw,62px);top:12vh;width:min(37vw,56vh);aspect-ratio:1}
.set{position:absolute;left:clamp(18px,4vw,62px);bottom:clamp(20px,4vh,40px);width:min(37vw,56vh)}
.set h2{font-size:clamp(48px,6vw,92px);line-height:.95;letter-spacing:-.05em}
.set p{font-size:19px;line-height:1.3;min-height:2.6em;margin:6px 0 10px;max-width:32ch}
.set label{font-weight:600}
input[type=range]{appearance:none;-webkit-appearance:none;display:block;width:100%;height:44px;margin:0;background:none;cursor:grab}
input[type=range]::-webkit-slider-runnable-track{height:2px;background:var(--ink)}
input[type=range]::-moz-range-track{height:2px;background:var(--ink)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:36px;margin-top:-17px;border-radius:5px;background:var(--accent)}
input[type=range]::-moz-range-thumb{width:18px;height:36px;border:0;border-radius:5px;background:var(--accent)}
.marks{display:flex;justify-content:space-between;margin:-4px 0 0}
.marks button{min-width:30px;min-height:44px;font:650 16px/1 "Chakra Petch",sans-serif}
.marks [aria-pressed=true]{color:var(--accent)}
.order{min-height:100vh;min-height:100dvh;display:grid;grid-template-columns:1.12fr 1fr;align-items:center;overflow:hidden}
#fit{width:100%;height:100vh;height:100dvh;display:block}
form{padding:84px clamp(22px,5vw,84px) 30px 0;max-width:560px}
form h2{font-size:clamp(38px,4.2vw,66px);line-height:.98;letter-spacing:-.055em;margin-bottom:24px;text-wrap:balance}
.mounts{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.mounts button{min-height:64px;border-radius:10px;background:#24262b;font:700 24px/1 "Chakra Petch",sans-serif}
.mounts button:hover{background:#363941}.mounts [aria-pressed=true]{background:var(--ink)!important;color:var(--paper)}
#works{min-height:3em;margin:14px 0 16px;font-size:18px;line-height:1.35;max-width:38ch}
.hood{display:flex;align-items:center;gap:14px;min-height:60px;border-block:1px solid #ffffff3d;font-size:18px;cursor:pointer}
.hood input{width:24px;height:24px;margin:0;accent-color:var(--accent)}.hood b{margin-left:auto}
.total{display:flex;align-items:end;justify-content:space-between;gap:14px;margin:20px 0 16px}.total b{font:700 54px/.9 "Chakra Petch",sans-serif;letter-spacing:-.05em}
.go{width:100%;min-height:60px;font-size:19px}#done{min-height:1.5em;margin-top:12px;font-weight:600}
@media(max-width:760px){
 #name{font-size:43vw;align-items:start;padding-top:13vh}
 .open{display:grid;gap:14px}.open p{max-width:24ch}.buy{justify-content:space-between}.buy button{flex:1;max-width:250px}
 #notes p{max-width:32ch}
 #eye{left:14px;top:70px;width:min(52vw,27vh)}
 .set{left:20px;right:20px;width:auto}
 .order{grid-template-columns:1fr;align-content:start}#fit{height:38vh}form{padding:0 20px 28px;max-width:none}
 form h2{font-size:38px;margin-bottom:16px}#works{margin:10px 0}.total{margin:14px 0}
}
@media(max-width:760px) and (max-height:700px){.mounts button{min-height:52px}#fit{height:30vh}}
@media(min-width:761px) and (max-height:620px){#eye{width:min(30vw,42vh);top:64px}.set{width:36vw}.set h2{font-size:44px}form{padding-top:64px}form h2{font-size:34px;margin-bottom:12px}#works{margin:8px 0;min-height:2.7em}}`,
  setup:({$,all})=>{
    const plan=/*plan*/{"unit":130.435,"axis":[-102.75,12.75],"face":640,"parts":{"focus-far":[0,0,578,1024,-516.0,-504.0],"focus-near":[582,0,577,1024,-230.0,-500.0],"front-far":[1163,0,497,972,-723.0,-447.0],"front-near":[1664,0,499,971,-436.0,-443.0],"g1":[1960,1028,474,718,-513.0,-325.0],"g2":[0,1981,455,655,-370.0,-310.0],"g3":[1218,1981,364,572,-257.0,-277.0],"g4":[1586,1981,443,534,-100.0,-282.0],"g5":[844,1981,370,573,27.0,-313.0],"g6":[459,1981,381,586,124.0,-332.0],"iris":[2438,1028,465,702,-218.0,-353.0],"mount-far":[1308,1028,339,848,107.0,-473.0],"mount-near":[1651,1028,305,848,364.0,-469.0],"rear-far":[435,1028,433,899,-63.0,-487.0],"rear-near":[872,1028,432,899,203.0,-483.0],"stops-far":[2167,0,433,949,-225.0,-493.0],"stops-near":[0,1028,431,949,58.0,-489.0]}}/*end*/
    const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),part=(p,a,b)=>ease(clamp((p-a)/(b-a)))
    const sheet=$('#parts'),faces=$('#faces')
    // From the front to the camera. Tubes come in two halves, so glass can sit between them.
    const items=[['front',2.24,4.2,1],['g1',3.3],['g2',2.05],['focus',-.56,2.2,1],['g3',.75],['iris',-.14],['stops',-1.98,-.6,1],['g4',-1.2],['g5',-2.15],['rear',-3.56,-2.02,1],['g6',-3.15],['mount',-4.3,-3.58,1]]
      .map(([n,a,b,tube],k)=>({n,a,b:b??a,tube,mid:b==null?a:(a+b)/2,k}))
    const GAP=4.3,home=k=>(5.5-k)*GAP
    const stop=['g1','g2','g3','iris','g4','g5','g6'].map(n=>home(items.findIndex(i=>i.n===n)))
    function size(c){
      const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight
      if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
      const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.imageSmoothingQuality='high'
      return [x,w,h]
    }
    // spread goes from 0 to 1, look is the point on the axis in the middle of the screen, zoom is pixels for one centimetre.
    function draw(x,{cx,cy,zoom,spread,look,turn=0,push={}}){
      const k=zoom/plan.unit,[ax,ay]=plan.axis,list=[]
      x.save();x.translate(cx,cy);x.rotate(turn);x.scale(k,k)
      for(const i of items){
        const off=mix(0,home(i.k)-i.mid,spread)+(push[i.n]||0)
        if(i.tube)list.push([off+i.a,i.n+'-far',off],[off+i.b,i.n+'-near',off])
        else list.push([off+i.a,i.n,off])
      }
      list.sort((p,q)=>p[0]-q[0])
      for(const [,n,off] of list){
        const [sx,sy,sw,sh,ox,oy]=plan.parts[n]
        x.globalAlpha=/^g[2-6]/.test(n)?mix(.55,1,spread):1
        // Halves are drawn twice, which closes the hairline where they meet.
        for(let n2=/-/.test(n)?2:1;n2--;)x.drawImage(sheet,sx,sy,sw,sh,ox+(off-look)*ax,oy+(off-look)*ay,sw,sh)
      }
      x.restore()
    }
    const point=(o,z,up)=>{ // where a point on the axis lands
      const k=o.zoom/plan.unit,x=(z-o.look)*plan.axis[0]*k,y=(z-o.look)*plan.axis[1]*k-up*o.zoom,c=Math.cos(o.turn),s=Math.sin(o.turn)
      return [o.cx+x*c-y*s,o.cy+x*s+y*c]
    }

    // Inside
    const story=$('#inside'),lens=$('#lens'),notes=all('#notes li'),letters=all('#name span')
    let goal=0,now=0,waiting=false,last=0
    function scene(p){
      const [x,w,h]=size(lens);if(!w||!plan.unit)return
      const tall=w<h*.8,out=part(p,.02,.17)*(1-part(p,.9,.985)),near=part(p,.165,.222)*(1-part(p,.72,.79))
      const walk=clamp((p-.225)/(.735-.225))*(stop.length-1),at=Math.min(stop.length-1,Math.floor(walk)),rest=ease(clamp((walk-at-.3)/.4))
      const focus=mix(stop[at],stop[Math.min(at+1,stop.length-1)],rest),reach=Math.hypot(...plan.axis)/plan.unit
      const whole=tall?Math.min(w/9.2,h/13):Math.min(h/11,w/14.6),all12=(tall?h*.63:w*.9)/(11.6*GAP*reach),close=tall?Math.min(w/8.2,h/12):Math.min(h/10.5,w/15)
      const front=Math.atan2(plan.axis[1],plan.axis[0]),upright=-Math.PI/2-front
      const o={zoom:mix(mix(whole,all12,out),close,near),spread:out,look:mix(0,focus,near),turn:tall?mix(0,((upright%(2*Math.PI))+3*Math.PI)%(2*Math.PI)-Math.PI,out):0}
      o.cx=mix(w*.5,tall?w*.5:w*.56,near);o.cy=tall?mix(h*.45,h*.4,near):mix(h*.49,h*.43,near)
      const beam=part(p,.79,.86)*(1-part(p,.9,.94))
      draw(x,o)
      // Darken the corner the words stand in, and the strip behind the menu.
      if(near){
        const shade=(a,b,c,d,list)=>{const g=x.createLinearGradient(a,b,c,d);for(const [t,v] of list)g.addColorStop(t,'rgba(11,12,14,'+v*near+')');x.fillStyle=g;x.fillRect(0,0,w,h)}
        if(tall)shade(0,h*.62,0,h,[[0,0],[.42,.88],[1,.97]]);else shade(0,h,w*.2,h*.38,[[0,.96],[.5,.8],[1,0]])
        shade(0,0,0,h*.13,[[0,.9],[1,0]])
      }
      if(beam){
        // Light narrows at every piece of glass until it reaches one point.
        const bends=[[home(-1.4),1],[stop[0],1],[stop[1],.84],[stop[2],.62],[stop[3],.46],[stop[4],.5],[stop[5],.56],[stop[6],.44],[home(12.4),0]]
        x.save();x.globalCompositeOperation='lighter';x.lineJoin='round'
        for(const y of [-1.9,-1.25,-.6,0,.6,1.25,1.9]){
          x.beginPath();const reachTo=beam*(bends.length-1)
          for(let n=0;n<=Math.ceil(reachTo);n++){
            const a=bends[Math.max(0,n-1)],b=bends[Math.min(n,bends.length-1)],t=n?Math.min(1,reachTo-n+1):0
            x.lineTo(...point(o,mix(a[0],b[0],t),mix(a[1],b[1],t)*y))
          }
          x.strokeStyle='#ff8a3d';x.lineWidth=1.6;x.stroke();x.globalAlpha=.16;x.lineWidth=9;x.stroke();x.globalAlpha=1
        }
        if(beam>.97){const [a,b]=point(o,home(12.4),0),g=x.createRadialGradient(a,b,0,a,b,46);g.addColorStop(0,'#fff');g.addColorStop(.12,'#ffb27a');g.addColorStop(1,'#ff6a1f00');x.fillStyle=g;x.fillRect(a-46,b-46,92,92)}
        x.restore()
      }
      letters.forEach((l,n)=>{l.style.transform='translateX('+(n-2)*(out*(tall?16:9)+(tall?0:clamp((93-183*Math.min(.39,.86*h/w))/4,0,12)))+'vw)'})
      $('#name').style.opacity=1-part(p,.1,.2)+part(p,.925,.98)
      const edge=1-part(p,.015,.06)+part(p,.95,.99)
      $('#open').style.opacity=edge;$('#open').style.visibility=edge<.05?'hidden':'visible'
      notes.forEach((l,n)=>l.classList.toggle('on',p>.215&&p<.745&&n===Math.round(walk)))
      $('#beam').classList.toggle('on',beam>.25)
    }
    function step(t){
      now=reduce||Math.abs(goal-now)<.0004?goal:now+(goal-now)*(1-Math.pow(.84,Math.min(12,Math.max(.5,(t-last)/16.7))));last=t
      scene(now)
      if(now!==goal)requestAnimationFrame(step);else waiting=false
    }
    const read=()=>{
      if(story.hidden)return
      const r=story.offsetHeight-innerHeight
      goal=clamp(scrollY/r)
      if(!waiting){waiting=true;last=performance.now();requestAnimationFrame(step)}
    }
    addEventListener('scroll',read,{passive:true})

    // Aperture
    const stops=[1.2,2,2.8,4,5.6,8,11,16],ring=$('#ring'),says=['The street becomes light.','A face parts from the wall behind it.','One plate on a crowded table.','Two people, both sharp.','Friends round a table, everyone clear.','The sharpest it gets, edge to edge.','The whole square, front to back.','Nine blades give every lamp eighteen points.'],times=['1/2000','1/750','1/350','1/180','1/90','1/45','1/25','1/11']
    let seed=7
    const chance=()=>(seed=(seed*16807)%2147483647)/2147483647
    const lamps=Array.from({length:120},(_,n)=>{
      const row=n<34,y=row?.47+chance()*.05:.12+chance()*.42
      return {x:chance()*1.1-.05,y,s:.55+chance()*.75,b:row?1:.25+chance()*.6,c:['255,176,92','255,214,150','255,240,220','255,92,70','120,190,255','90,230,190'][row?Math.floor(chance()*3):Math.floor(chance()*6)]}
    })
    function street(){
      const [x,w,h]=size($('#street'));if(!w)return
      const v=+ring.value,f=1.2*Math.pow(16/1.2,v/7),tall=w<h*.8,open=1.2/f
      const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#070b18');g.addColorStop(.5,'#141a30');g.addColorStop(.56,'#0c0e18');g.addColorStop(1,'#08080c')
      x.fillStyle=g;x.fillRect(0,0,w,h)
      // The hole is round when open and has nine sides when it closes.
      const disc=new Path2D(),flat=clamp((v-.4)/2.4)
      for(let n=0;n<=90;n++){const a=n/90*2*Math.PI,m=((a%(2*Math.PI/9))-Math.PI/9),r=mix(1,Math.cos(Math.PI/9)/Math.cos(m),flat);disc.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
      x.globalCompositeOperation='lighter'
      for(const l of tall?lamps.filter((l,n)=>n%5<2):lamps){
        const r=Math.max(1.7,h*(tall?.05:.062)*open*l.s),px=l.x*w,glow=clamp(.62*l.b*Math.pow(1-open*.55,1.5)+.12*l.b,0,1)
        for(const [py,q,flip] of [[l.y*h,1,1],[(1.1-l.y)*h+h*.02,.32,1.5]]){
          x.save();x.translate(px,py);x.scale(r,r*flip)
          x.fillStyle='rgba('+l.c+','+glow*q+')';x.fill(disc)
          x.strokeStyle='rgba('+l.c+','+glow*q*.7+')';x.lineWidth=.07;x.stroke(disc);x.restore()
          if(v>5.4&&l.b===1&&flip===1){
            const len=h*.05*l.s*(v-5.4)/1.6;x.lineWidth=1.1;x.strokeStyle='rgba('+l.c+',.6)';x.beginPath()
            for(let n=0;n<18;n++){const a=n*Math.PI/9,e=n%2?len:len*.72;x.moveTo(px,py);x.lineTo(px+Math.cos(a)*e,py+Math.sin(a)*e)}
            x.stroke()
          }
        }
      }
      x.globalCompositeOperation='source-over'
      // The candle stands in the sharp plane, so it never changes.
      const im=$('#glow'),ch=tall?h*.31:h*.68,cw=ch*im.naturalWidth/im.naturalHeight,cx=tall?w*.7:w*.72,base=tall?h*.65:h*.93
      const lit=x.createRadialGradient(cx,base-ch*.8,0,cx,base-ch*.8,ch*1.3);lit.addColorStop(0,'rgba(255,120,50,.34)');lit.addColorStop(1,'rgba(255,90,40,0)');x.fillStyle=lit;x.fillRect(0,0,w,h)
      const table=x.createLinearGradient(0,base-ch*.12,0,h);table.addColorStop(0,'rgba(20,9,8,0)');table.addColorStop(.12,'#1c0d0a');table.addColorStop(1,'#080506');x.fillStyle=table;x.fillRect(0,base-ch*.12,w,h)
      x.save();x.translate(cx,base*2);x.scale(1,-1);x.globalAlpha=.2;x.drawImage(im,-cw/2,base,cw,ch);x.restore()
      x.drawImage(im,cx-cw/2,base-ch,cw,ch)
      const shade=x.createLinearGradient(0,0,tall?0:w*.62,tall?h:0);if(!tall){shade.addColorStop(0,'rgba(8,9,14,.9)');shade.addColorStop(.6,'rgba(8,9,14,.62)');shade.addColorStop(1,'rgba(8,9,14,0)');x.fillStyle=shade;x.fillRect(0,0,w*.62,h)}
      else{const s=x.createLinearGradient(0,h*.5,0,h*.68);s.addColorStop(0,'rgba(8,8,12,0)');s.addColorStop(1,'#08080c');x.fillStyle=s;x.fillRect(0,h*.5,w,h*.5)}
      const [y,ew,eh]=size($('#eye')),n=Math.floor(v),t=v-n,F=plan.face
      if(!F)return
      const put=(k,a)=>{const [sx,sy]=[k%4*F,Math.floor(k/4)*F];y.globalAlpha=a;y.drawImage(faces,sx,sy,F,F,0,0,ew,eh)}
      put(n,1);if(t>0&&n<7)put(n+1,ease(t))
    }
    function choose(){
      const n=Math.round(+ring.value)
      $('#stop').textContent='f/'+stops[n];$('#means').textContent=says[n]+' '+times[n]+' of a second on this street.'
      ring.setAttribute('aria-valuetext','f/'+stops[n]+'. '+says[n])
      all('#marks button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n));street()
    }
    let glide
    function to(n){
      cancelAnimationFrame(glide)
      const from=+ring.value,start=performance.now(),run=t=>{const q=reduce?1:clamp((t-start)/420);ring.value=mix(from,n,ease(q));choose();if(q<1)glide=requestAnimationFrame(run)}
      glide=requestAnimationFrame(run)
    }
    $('#marks').append(...stops.map((s,n)=>{const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-label','f/'+s);b.onclick=()=>to(n);return b}))
    ring.oninput=()=>{cancelAnimationFrame(glide);choose()}
    ring.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();to(clamp(Math.round(+ring.value)+d,0,7))}}

    // Order
    const mounts={E:'Fits full-frame E cameras. Autofocus and the aperture ring both work.',RF:'Fits RF cameras. The control ring on your camera is left free.',Z:'Fits Z cameras. The mount is wider, so the last ring is flush with the body.',L:'Fits L cameras from three makers.',X:'Fits X cameras. The sensor is smaller, so it frames like a 75 mm lens.'}
    let mount='E',push=0,swing
    function fit(){
      const [x,w,h]=size($('#fit'));if(!w||!plan.unit)return
      const zoom=Math.min(w/13,h/10.5);draw(x,{cx:w*.47,cy:h*.53,zoom,spread:0,look:-.6,push:{mount:-push}})
      x.font='700 '+zoom*.8+'px "Chakra Petch"';x.textAlign='center';x.fillStyle='#ff6a1f';x.globalAlpha=clamp(push)
      const k=zoom/plan.unit;x.fillText(mount,w*.47+(-4-push+.6)*plan.axis[0]*k,h*.53+(-4-push+.6)*plan.axis[1]*k+zoom*4.2);x.globalAlpha=1
    }
    function swap(){
      cancelAnimationFrame(swing)
      const start=performance.now(),run=t=>{const q=reduce?1:clamp((t-start)/900);push=q<1?1.9*Math.sin(Math.PI*Math.pow(q,.8)):0;fit();if(q<1)swing=requestAnimationFrame(run)}
      swing=requestAnimationFrame(run)
    }
    $('#mounts').append(...Object.keys(mounts).map(m=>{const b=document.createElement('button');b.type='button';b.textContent=m;b.onclick=()=>{mount=m;sum();swap()};return b}))
    function sum(){
      all('#mounts button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===mount))
      $('#works').textContent=mounts[mount];$('#total').textContent='$'+($('#hood').checked?950:890);$('#done').textContent=''
    }
    $('#hood').onchange=sum
    $('#form').onsubmit=e=>{e.preventDefault();$('#done').textContent='One Fifty for '+mount+' cameras is held for you until Friday.'}
    sum()

    function paint(){
      const s=document.body.dataset.screen
      if(s==='0'){read();scene(now)}else if(s==='1')choose();else if(s==='2')fit()
    }
    new MutationObserver(()=>{if(document.body.dataset.screen==='0')now=goal=0;paint()}).observe(document.body,{attributes:true,attributeFilter:['data-screen']})
    addEventListener('resize',paint)
    Promise.all([sheet,faces,$('#glow')].map(i=>i.decode?.().catch(()=>{}))).then(paint)
    document.fonts?.ready.then(paint)
  }
})
