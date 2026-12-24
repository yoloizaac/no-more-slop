siteKit.add({
  id:'flat',name:'Flat Twelve',category:'Property',type:'Dosis Light and Geist Mono',fonts:['drafted'],palette:['#c9d3df','#17202d','#ffb21c'],images:[],
  about:'Flat Twelve has two bedrooms and 76 m². See where the sun lands, whether your furniture fits and what it costs each month.',
  why:'Answer the question a photo cannot. Move the clock and watch the sun cross each room.',
  method:'Use one accurate floor plan for the whole visit. Work out the light from the window sizes and the hour. Then test furniture on the same plan, and offer viewing times when each room is at its brightest.',
  tags:'property real estate home house apartment flat rent letting buy sale agent architecture floor plan room interior moving light calculator tool',
  views:[
    ['The light','Let the time of day be the only control. Name the rooms with sun so the drawing has a written answer.'],
    ['Will it fit?','Draw furniture at the scale of the plan. Give the gap to the nearest wall in centimetres.'],
    ['Cost and viewing','Add up the whole month. Show each viewing time as a small plan with its own light.']
  ],
  html:`
<header><button class="logo" data-go="0">Flat Twelve</button><nav><button data-tab data-go="0">Light</button><button data-tab data-go="1">Furniture</button><button data-tab data-go="2">Cost</button></nav></header>
<main>
<section data-view class="light">
 <div class="say"><h1>Where the <br>sun lands</h1>
  <div class="clock"><output id="time"></output><p id="where" aria-live="polite"></p></div>
  <label class="day"><span class="mono">6:30</span><input id="hour" type="range" min="390" max="1050" step="10" value="560" aria-label="Time of day"><span class="mono">17:30</span></label>
  <div class="row jump" id="jump"></div>
  <p class="small">Two bedrooms, 76 m². Light worked out for 20 March at 51° north.</p></div>
 <div class="plan" id="sunny"></div>
</section>
<section data-view class="fit" hidden>
 <div class="say"><h2>Will it fit?</h2><div id="pieces"></div>
  <p id="gap" aria-live="polite"></p>
  <button class="btn" id="turn">Turn it round ↻</button></div>
 <div class="plan" id="floor"></div>
</section>
<section data-view class="cost" hidden>
 <div class="say"><h2>Each month</h2><dl id="bill"></dl><div class="row share" id="share"></div></div>
 <div class="view"><h3>See it when the light is right</h3><div id="visits"></div><p id="booked" aria-live="polite"></p></div>
</section>
</main>`,
  css:`
body{--sky:#c9d3df;--wall:#17202d;--floor:#e8edf3;--sun:#ffc23d;background:var(--sky);transition:background .25s}
header{height:clamp(64px,6vw,98px);padding:0 4vw}
.logo{font-weight:600;font-size:clamp(21px,1.9vw,33px);white-space:nowrap;min-height:44px}
.logo,h1,h2,h3{font-family:Dosis,Arial,sans-serif;letter-spacing:-.02em}h1,h2{font-weight:300;line-height:.95}
h1{font-size:min(8.5vw,15.4svh)}h2{font-size:min(7.2vw,13svh)}
.light,.fit{display:grid;grid-template-columns:1fr min(55vw,94svh);gap:4vw;padding:0 4vw 2vw;align-items:center;min-height:calc(100svh - clamp(64px,6vw,98px))}
.plan svg{width:100%;overflow:visible}
.clock{margin:min(3vw,4.6svh) 0 min(1.4vw,2.2svh)}
#time{font:560 min(5.4vw,9.8svh)/1 "Geist Mono";letter-spacing:-.075em}
#where{font-size:clamp(17px,1.6vw,28px);font-weight:540;line-height:1.28;min-height:2.56em;max-width:21ch;margin-top:.5em}
.day{display:flex;align-items:center;gap:14px;max-width:560px}
.day .mono{letter-spacing:-.02em}
input[type=range]{appearance:none;flex:1;min-width:0;height:54px;margin:0;cursor:grab;background:linear-gradient(var(--ink) 0 0) center/100% 2px no-repeat}
input[type=range]::-webkit-slider-thumb{appearance:none;width:44px;height:44px;border-radius:50%;background:var(--sun);border:2px solid var(--ink);box-shadow:0 0 0 9px #ffc23d59}
input[type=range]::-moz-range-thumb{width:40px;height:40px;border-radius:50%;background:var(--sun);border:2px solid var(--ink)}
.jump{gap:8px;margin-top:min(1.1vw,1.8svh)}.jump button{border:1.5px solid var(--ink);border-radius:40px;padding:.5em 1.05em;font-weight:600;font-size:clamp(15px,1.15vw,20px);min-height:44px}.jump button:hover{background:#ffffff80}
.small{font-size:clamp(14px,1.02vw,18px);margin-top:min(1.8vw,2.8svh);max-width:34ch}
svg text{font:560 23px Geist,Arial,sans-serif;fill:var(--ink);letter-spacing:-.03em}svg .dim{font:500 18px "Geist Mono";letter-spacing:-.04em}
#pieces{display:grid;grid-template-columns:1fr 1fr;gap:0 2vw;margin:min(2.4vw,3.8svh) 0 min(1.6vw,2.6svh);border-bottom:1px solid #17202d73}
#pieces button{display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-top:1px solid #17202d73;padding:min(.92vw,1.6svh) 0;text-align:left;font-size:clamp(17px,1.5vw,26px);font-weight:560;min-height:46px}
#pieces small{font:500 clamp(12px,.92vw,16px) "Geist Mono";letter-spacing:-.04em;white-space:nowrap}
#pieces [aria-pressed=true]{box-shadow:inset 0 -5px var(--accent)}#pieces button:hover{box-shadow:inset 0 -5px #fff}
#gap{font-size:clamp(18px,1.75vw,31px);font-weight:540;line-height:1.24;min-height:2.48em;max-width:22ch}
.btn,.share button{border:1.5px solid var(--ink);border-radius:40px;padding:.62em 1.25em;font-weight:600;font-size:clamp(15px,1.2vw,21px);min-height:46px}
.btn{margin-top:min(1.3vw,2.2svh)}.btn:hover,.share button:hover{background:#ffffff80}
#piece{cursor:grab;touch-action:none;outline-offset:6px}#piece rect.body{fill:var(--accent);stroke:var(--ink);stroke-width:4}
#piece.bad rect.body{fill:#ff6e4f}#piece text{pointer-events:none;text-anchor:middle;dominant-baseline:central}
.cost{display:grid;grid-template-columns:1fr 1.32fr;gap:6vw;padding:min(2vw,3svh) 4vw 3vw;align-items:start}
dl{margin-top:min(2.2vw,3.4svh);font-size:clamp(17px,1.55vw,27px)}
dl div{display:flex;justify-content:space-between;border-top:1px solid #17202d73;padding:min(.86vw,1.5svh) 0}
dd,dt{font-weight:520}dd{font-family:"Geist Mono";letter-spacing:-.06em}
dl .sum{border-top:3px solid;font-size:1.5em;padding-top:.45em}.sum dt{font-size:.67em;align-self:center;font-weight:600}
.share{gap:8px;margin-top:min(1.4vw,2.2svh);flex-wrap:wrap}.share [aria-pressed=true]{background:var(--ink);color:#fff}
h3{font-weight:500;font-size:clamp(22px,2.1vw,36px);line-height:1.1;margin-top:min(1.2vw,2svh)}
#visits{display:grid;align-items:start;grid-template-columns:repeat(3,1fr);gap:1.5vw;margin-top:min(3vw,4.6svh)}
#visits button{text-align:left;display:block}
#visits svg{background:var(--mood);padding:9% 8%;outline:0 solid var(--ink);transition:outline-width .15s}
#visits button:hover svg{outline-width:2px}#visits [aria-pressed=true] svg{outline-width:5px}
#visits strong{display:block;font:560 clamp(25px,2.7vw,47px)/1 "Geist Mono";letter-spacing:-.075em;margin:.5em 0 .24em}
#visits span{font-size:clamp(14px,1.12vw,19px);line-height:1.3;font-weight:520;display:block}
#booked{margin-top:min(2vw,3.2svh);font-size:clamp(17px,1.5vw,26px);font-weight:540;border-top:1px solid #17202d73;padding-top:.8em}
@media(max-width:820px) and (orientation:portrait){
 header{height:60px;padding:0 5vw}nav{gap:15px}nav button{font-size:14px}
 .light,.fit{display:flex;flex-direction:column;align-items:stretch;gap:18px;padding:min(8px,1svh) 5vw 26px;min-height:0}
 h1{font-size:min(16vw,9.4svh)}h2{font-size:min(15.6vw,9.4svh)}
 .light .plan{order:-1}.light{gap:14px}.light h1{font-size:min(18vw,10.2svh)}.jump button{flex:1}
 .plan{width:min(100%,58svh);margin:auto}svg text{font-size:31px}svg .dim{font-size:25px}
 .clock{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;margin:min(14px,1.8svh) 0 4px}#time{font-size:min(15.6vw,8.6svh)}#where{margin:0;font-size:clamp(15px,4.1vw,24px)}
 .day{max-width:none;gap:10px}.small{margin-top:6px;font-size:14px;max-width:none}
 #pieces{margin:12px 0;gap:0 18px}#pieces button{font-size:16px;padding:8px 0;min-height:44px}#gap{font-size:clamp(17px,4.7vw,28px);max-width:none;min-height:2.48em}.btn{margin-top:4px}
 .cost{display:block;padding:6px 5vw 28px}dl{margin-top:12px;font-size:17px}dl div{padding:7px 0}.share{gap:6px;margin-top:8px}.share button{padding:.55em 1em}
 .view{margin-top:26px}#visits{gap:8px;margin-top:14px}#visits svg{padding:7% 6%}#visits strong{font-size:clamp(20px,6vw,38px)}#visits span{font-size:13.5px}#booked{margin-top:14px;font-size:16px}
}
@media(max-width:374px){nav{gap:10px}nav button{font-size:13px}#pieces small{display:none}}
@media(orientation:landscape) and (max-height:480px){.clock{margin:8px 0 2px}#where{font-size:14px}.small,.jump{display:none}input[type=range]{height:46px}#pieces{margin:8px 0}#pieces button{font-size:14px;min-height:34px;padding:3px 0}#gap{font-size:15px}.btn{padding:.35em 1em;min-height:38px;font-size:14px}}`,
  setup:({$,all})=>{
    // Everything is measured in centimetres. North is up.
    const rooms=[
      {name:'Kitchen',x:0,y:0,w:360,h:250,open:true},{name:'Bath',x:360,y:0,w:180,h:250},{name:'Living room',x:0,y:250,w:540,h:450,open:true},
      {name:'Hall',x:540,y:0,w:140,h:700},{name:'Small bedroom',x:680,y:0,w:400,h:320},{name:'Main bedroom',x:680,y:320,w:400,h:380}
    ]
    const windows=[
      {room:2,side:'w',a:350,b:590},{room:0,side:'w',a:70,b:180},{room:2,side:'s',a:130,b:410},
      {room:4,side:'e',a:80,b:240},{room:5,side:'e',a:430,b:610},{room:5,side:'s',a:770,b:990}
    ]
    const lat=51*Math.PI/180,sill=35,head=225
    const clock=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0')
    // At the March equinox the sun follows the sky's equator, so height and
    // direction depend only on the hour and the latitude.
    function sun(minutes){
      const h=(minutes/60-12)*15*Math.PI/180
      const height=Math.asin(Math.cos(lat)*Math.cos(h)),turn=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(lat))
      return {height,reach:1/Math.tan(height),dx:Math.sin(turn),dy:-Math.cos(turn)}
    }
    const enters=(win,s)=>win.side==='w'?s.dx>.06:win.side==='e'?s.dx<-.06:s.dy<-.06
    function patch(win,s){
      const at=win.side==='w'?0:win.side==='e'?1080:700
      const ends=[win.a,win.b].map(v=>win.side==='s'?[v,at]:[at,v])
      const push=([x,y],z)=>(x+s.dx*s.reach*z).toFixed(1)+','+(y+s.dy*s.reach*z).toFixed(1)
      return push(ends[0],sill)+' '+push(ends[1],sill)+' '+push(ends[1],head)+' '+push(ends[0],head)
    }
    const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
    const low=s=>1-Math.min(1,s.height/.5)
    const sunColour=s=>mix('#ffe066','#ff9d33',low(s))
    const mood=(s,m)=>m<720?mix('#cbdcec','#c6c4de',low(s)):mix('#cbdcec','#efc0a2',low(s))
    let serial=0
    function plan(minutes,labels=true,extra=''){
      const id='p'+serial++,s=sun(minutes)
      const clip=(i,shape)=>'<clipPath id="'+id+i+'">'+shape+'</clipPath>'
      const rect=r=>'<rect x="'+r.x+'" y="'+r.y+'" width="'+r.w+'" height="'+r.h+'"/>'
      const open=rooms.filter(r=>r.open).map(rect).join('')
      const light=minutes?windows.filter(w=>enters(w,s)).map(w=>'<polygon points="'+patch(w,s)+'" clip-path="url(#'+id+w.room+')"/>').join(''):''
      const glass=windows.map(w=>w.side==='s'?'<path d="M'+w.a+' 712H'+w.b+'"/>':'<path d="M'+(w.side==='w'?-12:1092)+' '+w.a+'V'+w.b+'"/>').join('')
      return '<svg viewBox="-28 -28 1136 756" '+(labels?'role="img" aria-label="Floor plan"':'aria-hidden="true"')+'><defs>'+rooms.map((r,i)=>clip(i,r.open?open:rect(r))).join('')+'</defs>'+
        '<rect width="1080" height="700" fill="var(--floor)"/><path d="M0 0H360V250H0Z" fill="#d5dde6"/><path d="M360 0H540V250H360Z" fill="#cfd8e2"/>'+
        '<g fill="'+sunColour(s)+'">'+light+'</g>'+
        '<path d="M0 62H298M62 0V190" stroke="#17202d55" stroke-width="3" fill="none"/>'+
        '<g fill="none" stroke="#17202d" stroke-width="2.4" opacity=".55"><path d="M540 560A82 82 0 0 0 458 642V560M680 230A80 80 0 0 1 760 150V230M680 420A80 80 0 0 0 760 500V420M540 200A74 74 0 0 0 466 126V200M650 0A84 84 0 0 1 566 84V0"/></g>'+
        '<g fill="none" stroke="#17202d" stroke-linecap="square"><path stroke-width="12" d="M360 0V250H540M540 0V120M540 206V556M540 648V700M680 0V146M680 236V416M680 506V700M680 320H1080"/><path stroke-width="24" d="M560 -12H-12V712H1092V-12H656"/></g>'+
        '<g stroke="#fff" stroke-width="13" fill="none">'+glass+'</g>'+
        (labels?rooms.map(r=>r.name==='Bath'||r.name==='Hall'?'':'<text x="'+(r.x+(r.x?26:24))+'" y="'+(r.y+r.h-(r.name==='Kitchen'?18:26))+'">'+r.name+'</text>').join(''):'')+extra+'</svg>'
    }
    // Thin furniture gives the light something to fall across.
    const life='<g fill="none" stroke="#17202d" stroke-width="2.6" opacity=".5"><rect x="318" y="266" width="208" height="88" rx="16"/><path d="M334 354V292H510V354M422 292V354"/><circle cx="420" cy="436" r="44"/><rect x="78" y="300" width="150" height="86" rx="5"/><path d="M96 290H134M172 290H210M96 396H134M172 396H210" stroke-width="9"/><rect x="796" y="332" width="160" height="200" rx="9"/><path d="M796 396H956M812 346H868V382H812ZM884 346H940V382H884Z"/><rect x="744" y="14" width="200" height="92" rx="9"/><path d="M804 14V106M756 32H790V88H756Z"/><rect x="374" y="14" width="74" height="168" rx="24"/><circle cx="411" cy="42" r="5"/><ellipse cx="500" cy="44" rx="20" ry="26"/><path d="M476 12H524"/><circle cx="128" cy="20" r="10"/><circle cx="164" cy="20" r="10"/><circle cx="128" cy="46" r="10"/><circle cx="164" cy="46" r="10"/><rect x="222" y="12" width="56" height="40" rx="7"/></g>'
    const join=list=>list.length<2?list.join(''):list.slice(0,-1).join(', ')+' and '+list.at(-1)
    const lit=m=>[...new Set(windows.filter(w=>enters(w,sun(m))).map(w=>rooms[w.room].name.toLowerCase()))]
    function light(){
      const m=+$('#hour').value,s=sun(m),names=lit(m)
      $('#time').textContent=clock(m)
      $('#hour').setAttribute('aria-valuetext',clock(m))
      $('#where').textContent='Sun in the '+join(names)+'.'
      $('#sunny').innerHTML=plan(m,true,life)
      document.body.style.setProperty('--sky',mood(s,m));document.body.style.setProperty('--sun',sunColour(s))
    }
    $('#hour').oninput=light
    for(const [name,m] of [['Morning',480],['Noon',720],['Evening',990]]){
      const b=document.createElement('button');b.textContent=name;b.onclick=()=>{$('#hour').value=m;light()};$('#jump').append(b)
    }

    const pieces=[['Sofa',210,90,220,540],['Bed',160,200,900,520],['Desk',140,70,880,120],['Table',160,90,170,340],['Wardrobe',120,60,1000,360],['Piano',150,65,420,300]]
    let chosen=0,item
    const inside=(x,y)=>rooms.find(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)
    function measure(){
      const l=item.x-item.w/2,r=item.x+item.w/2,t=item.y-item.h/2,b=item.y+item.h/2
      const corners=[[l,t],[r,t],[l,b],[r,b]].map(([x,y])=>inside(x,y))
      const same=corners.every(c=>c&&(c===corners[0]||c.open&&corners[0].open))
      if(!same)return null
      const room=inside(item.x,item.y)
      if(!room.open)return {room,gap:Math.min(l-room.x,room.x+room.w-r,t-room.y,room.y+room.h-b)}
      return {room,gap:Math.min(l,700-b,(t<250?360:540)-r,r>360?t-250:t)}
    }
    function place(focus){
      const [name]=pieces[chosen],{x,y,w,h}=item
      $('#floor').innerHTML=plan(0,true,'<g id="piece" tabindex="0" role="application" aria-label="'+name+'. Drag it or use the arrow keys." transform="translate('+x+' '+y+')"><rect class="body" x="'+-w/2+'" y="'+-h/2+'" width="'+w+'" height="'+h+'" rx="9"/><text>'+name+'</text></g>')
      const el=$('#piece');report()
      if(focus)el.focus({preventScroll:true})
      const move=(nx,ny)=>{
        item.x=Math.round(Math.max(item.w/2,Math.min(1080-item.w/2,nx)));item.y=Math.round(Math.max(item.h/2,Math.min(700-item.h/2,ny)))
        el.setAttribute('transform','translate('+item.x+' '+item.y+')');report()
      }
      el.onkeydown=e=>{
        const step={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key]
        if(step){e.preventDefault();e.stopPropagation();move(item.x+step[0],item.y+step[1])}
      }
      el.onpointerdown=e=>{
        el.setPointerCapture(e.pointerId)
        const svg=el.ownerSVGElement,to=ev=>new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse()),from=to(e),x=item.x,y=item.y
        el.onpointermove=ev=>{const p=to(ev);move(x+p.x-from.x,y+p.y-from.y)}
        el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null}
      }
    }
    function report(){
      const fit=measure(),name=pieces[chosen][0].toLowerCase()
      $('#piece').classList.toggle('bad',!fit)
      $('#gap').textContent=fit?'The '+name+' fits in the '+fit.room.name.toLowerCase()+' with '+Math.max(0,Math.round(fit.gap))+' cm to the nearest wall.':'The '+name+' crosses a wall. Move it or turn it round.'
    }
    function pick(i){
      chosen=i;const [,w,h,x,y]=pieces[i];item={w,h,x,y}
      all('#pieces button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));place()
    }
    pieces.forEach(([name,w,h],i)=>{
      const b=document.createElement('button');b.innerHTML=name+'<small>'+w+' × '+h+'</small>';b.onclick=()=>pick(i);$('#pieces').append(b)
    })
    $('#turn').onclick=()=>{[item.w,item.h]=[item.h,item.w];place()}

    const bill=[['Rent',1480],['Building charge',60],['Power and water, estimate',95],['Internet',30]]
    const money=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:0})
    function cost(people){
      const total=bill.reduce((a,b)=>a+b[1],0)
      $('#bill').innerHTML=bill.map(([what,n])=>'<div><dt>'+what+'</dt><dd>'+money(n)+'</dd></div>').join('')+'<div class="sum"><dt>'+(people>1?'Each of '+people:'Total')+'</dt><dd>'+money(Math.ceil(total/people))+'</dd></div>'
      all('#share button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===people)))
    }
    for(let n=1;n<4;n++){
      const b=document.createElement('button');b.textContent=n===1?'Just me':n+' people';b.onclick=()=>cost(n);$('#share').append(b)
    }
    const visits=[[510,'Bedrooms at their brightest'],[720,'Sun from the south'],[990,'Evening light in the living room']]
    visits.forEach(([m,note],i)=>{
      const b=document.createElement('button')
      b.style.setProperty('--mood',mood(sun(m),m))
      b.innerHTML=plan(m,false,life)+'<strong>'+clock(m)+'</strong><span>'+note+'</span>'
      b.onclick=()=>{
        all('#visits button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
        $('#booked').textContent='Viewing on Saturday at '+clock(m)+'. This is a sample listing.'
      }
      b.setAttribute('aria-pressed','false');$('#visits').append(b)
    })
    $('#booked').textContent='Choose a time for Saturday. This is a sample listing.'
    light();pick(0);cost(1)
  }
})
