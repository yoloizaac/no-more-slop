siteKit.add({
  id:'trace',name:'Tracekit',category:'Software',type:'B612 and Geist Mono',fonts:['cockpit'],palette:['#101517','#f1f4ee','#ff8d73'],images:[],
  about:'Tracekit shows where a slow request spent its time. Follow one failed checkout through every service behind it.',
  why:'Show one failed checkout on the homepage and let a visitor trace it to the slow step.',
  method:'Make the same request recognisable in the introduction, request table and detail screen. Give a colour to the problem and to nothing else, so the eye goes straight to it. Write the error code out as well, because some people cannot tell the colour apart.',
  tags:'developer software b2b saas product website hackathon debugging dashboard dark technical monitor performance',
  views:[
    ['Product page','Put the problem beside a real, labelled example of the product output.'],
    ['Request list','Filter the sample log to show failed requests only. Keep the request name visible at phone width.'],
    ['Timing detail','Start every bar on a shared scale. Select a step to explain where the time went.']
  ],
  html:`
<header><button data-go="0" class="brand row"><svg width="31" height="30" viewBox="0 0 31 30" aria-hidden="true"><path d="M1 24V11h7v13zM12 18V1h7v17zM23 29V7h7v22z" fill="currentColor"/></svg>tracekit</button>
<nav><button data-tab data-go="0">Product</button><button data-tab data-go="1">Requests</button><button data-tab data-go="2">Trace</button></nav></header>
<main>
<section data-view class="hero">
 <div class="story">
  <span class="mono stamp">Request inspector / Demo</span>
  <h1>Why did<br>checkout <br><i>stall?</i></h1>
  <p>Follow one request through the services behind the checkout button.</p>
  <button class="cta" data-go="2">Inspect the trace &nbsp; ↗</button>
 </div>
 <div class="display">
   <div class="top row space mono"><span>POST &nbsp; /checkout</span><span class="alert">504 Timeout</span></div>
   <div class="readout">1,840<small> ms</small></div>
   <div id="plot" aria-hidden="true"></div>
   <div class="scale mono row space"><span>0 ms</span><span>920 ms</span><span>1,840 ms</span></div>
   <div class="row list space"><span>Inventory lookup</span><strong>1,580 ms</strong></div>
   <div class="row space last"><span>Sample request &nbsp; #218</span><button data-go="1">All requests →</button></div>
 </div>
</section>
<section data-view class="log" hidden><p class="mono stamp">Development / Sample data</p>
 <div class="row space choose"><h2>Requests</h2><button id="bad" aria-pressed="false">Errors only</button></div>
 <div class="table"><div class="line head mono"><span>ID</span><span>Request</span><span>Status</span><span>Duration</span><span></span></div><div id="requests"></div></div>
 <p class="hint">Select a request to see the timing breakdown.</p>
</section>
<section data-view class="log" hidden>
 <div class="row space"><button data-go="1" class="mono stamp">← Requests</button><span class="mono" id="rid"></span></div>
 <h2 id="route"></h2>
 <div class="row space status"><strong id="status"></strong><span id="total"></span></div>
 <div id="breakdown"></div>
 <p id="note" aria-live="polite"></p>
</section></main>`,
  css:`
body{--line:#354044;--muted:#abb6b3;--bar:#7d8c89;background:var(--paper);line-height:1.35}
header{height:clamp(76px,6.6vw,109px);border-bottom:1px solid var(--line);padding:0 5.5vw}
.brand{font-family:B612,Arial,sans-serif;font-weight:700;font-size:clamp(19px,1.9vw,33px);letter-spacing:-.03em;gap:9px}
.brand svg{width:1em}
nav{color:var(--muted)}
nav [aria-current=page]{color:var(--ink)}
.hero{min-height:calc(100svh - clamp(76px,6.6vw,109px));padding:4.3vw 5.5vw;display:grid;grid-template-columns:1fr 1.12fr;gap:5.7vw;align-items:center}
.stamp{color:var(--muted)}
h1,h2,.readout{font-family:B612,Arial,sans-serif;font-weight:700;letter-spacing:-.045em;line-height:1.02}
h1{font-size:clamp(68px,7vw,124px);margin:2vw 0}
i{font-style:normal;color:var(--accent)}
.story p{max-width:33ch;color:#c1c9c8;font-size:clamp(17px,1.44vw,24px)}
.cta{background:var(--ink);color:#141914;padding:15px 22px;font-size:clamp(15px,1.25vw,22px);border-radius:4px;margin-top:2.4vw;font-weight:640}
.cta:hover{background:#fff}
.display{min-width:0;border-left:1px solid var(--line);padding-left:4vw}
.top{padding:0 0 16px;border-bottom:1px solid var(--line)}
.alert{color:var(--accent)}
.readout{font-size:clamp(54px,5.6vw,90px);margin:14px 0}
.readout small{font:500 .34em "Geist Mono";letter-spacing:-.04em;color:var(--muted)}
#plot{display:flex;align-items:end;gap:3px;height:15.2vw;background-image:linear-gradient(to bottom,#ffffff13 1px,transparent 1px),linear-gradient(to right,#ffffff13 1px,transparent 1px);background-size:100% 25%,10% 100%;border-bottom:1px solid #899d92}
#plot span{flex:1;background:var(--bar);transform-origin:bottom}
@media(prefers-reduced-motion:no-preference){#plot span{animation:grow .66s ease both}@keyframes grow{from{transform:scaleY(.04)}}}
.scale{margin:9px 0 32px;color:var(--muted);font-size:11px}
.list{padding:15px 0;border-block:1px solid var(--line)}
.list strong{color:var(--accent);font-weight:540}
.last{font-size:14px;color:var(--muted);padding-top:18px}.last button{color:var(--ink);min-height:44px;margin-block:-11px}
.log{margin:auto;max-width:1360px;padding:3.25vw 6vw}
h2{font-size:clamp(40px,4.8vw,98px);margin:2vw 0 3vw}
#bad{border:1px solid var(--line);border-radius:4px;padding:11px 16px}
#bad[aria-pressed=true]{color:var(--paper);background:var(--accent)}
.line{display:grid;grid-template-columns:10% 42% 24% 18% 6%;width:100%;align-items:center;text-align:left;min-height:clamp(60px,6vw,105px);border-bottom:1px solid var(--line);font:500 clamp(14px,1.3vw,21px) "Geist Mono";letter-spacing:-.032em}
.line:not(.head){min-height:clamp(61px,5.15vw,98px)}
.line span:last-child{text-align:right}.line span:first-child,.hint{color:var(--muted)}
.line:hover:not(.head),#breakdown button:hover,#breakdown button[aria-pressed=true]{background:#ffffff09}
.line.head,.hint{font-family:Geist;font-size:14px}.line.head{color:var(--muted);min-height:38px}.hint{margin-top:24px}
.status{margin-bottom:30px;font:500 22px "Geist Mono"}
#breakdown button{display:grid;grid-template-columns:23% 59% 18%;width:100%;align-items:center;text-align:left;padding:21px 1%;border-top:1px solid var(--line);font-size:clamp(16px,1.31vw,23px)}
#breakdown mark{height:21px;display:block;background:var(--bar);min-width:3px}#breakdown .slow{background:var(--accent)}
#breakdown button span:last-child{text-align:right;font-family:"Geist Mono";font-size:.89em}
#note{font-size:clamp(18px,1.7vw,25px);border-top:1px solid var(--line);padding:24px 0}
@media(max-width:780px){
 header{padding:0 5%;height:70px}.brand{font-size:20px;gap:5px}nav{gap:11px}nav button{font-size:12px}
 .hero{grid-template-columns:1fr;gap:42px;padding:38px 6%}
 h1{font-size:clamp(50px,13.6vw,76px);margin:20px 0}h1 br:last-of-type{display:none}
 .story p{font-size:16px}.cta{margin-top:22px}
 .display{border-left:0;padding:0}.readout{font-size:53px;margin:8px 0}#plot{height:127px;gap:2px}.scale{margin-bottom:18px}
 .log{padding:44px 5%}.log button.mono{min-height:44px;margin-block:-11px}.choose{margin:15px 0 30px}#bad{font-size:13px;padding:10px}.line{grid-template-columns:12% 43% 15% 24% 6%;font-size:clamp(11px,3.23vw,15px);min-height:74px}.line.head{font-size:12px}
 .line span:nth-child(4){text-align:right}.status{font-size:16px}#route{font-size:clamp(32px,8.6vw,55px);margin:44px 0}#breakdown button{grid-template-columns:1fr 1fr;gap:9px}#breakdown .bar{grid-column:1/-1;grid-row:2}#breakdown mark{height:14px}
}`,
  setup:({$,all,show})=>{
    const values=[
      [218,'POST /checkout',504,[62,1580,172,26]],
      [217,'GET /basket',200,[43,86,11,14]],
      [216,'POST /payment',409,[56,23,119,21]],
      [215,'GET /items',200,[21,51,25,6]],
      [214,'GET /basket',200,[34,87,22,7]]
    ]
    for(let i=0;i<66;i++){
      const b=document.createElement('span')
      b.style.height=(7+16*Math.abs(Math.sin(i*.37))+65*Math.exp(-Math.pow((i-43)/8,2))*(.7+.3*Math.cos(i*2.1))+10*Math.abs(Math.cos(i*7.9)))+'%'
      b.style.animationDelay=i*4+'ms'
      if(i>60)b.style.background='var(--accent)'
      $('#plot').append(b)
    }
    let failed=false
    function reveal([id,name,status,durations]){
      const sum=durations.reduce((a,b)=>a+b)
      $('#rid').textContent='Sample / #'+id;$('#route').textContent=name
      $('#status').textContent={504:'504 Timeout',409:'409 Conflict',200:'200 OK'}[status]
      $('#status').className=status>300?'alert':''
      $('#total').textContent=sum+' ms'
      $('#breakdown').replaceChildren()
      let before=0
      durations.forEach((ms,i)=>{
        const btn=document.createElement('button')
        const label=['Gateway','Inventory','Handler','Response'][i]
        btn.innerHTML='<span>'+label+'</span><span class="bar"><mark></mark></span><span>'+ms+' ms</span>'
        const bar=btn.querySelector('mark');bar.style.width=ms*100/sum+'%';bar.style.marginLeft=before*100/sum+'%'
        before+=ms
        btn.onclick=()=>{
          all('#breakdown button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)))
          $('#note').textContent=label+' took '+Math.round(ms*100/sum)+'% of this request. '+['The gateway checked the session.','The service looked up available stock.','The application processed the request.','The server sent the result.'][i]
        }
        $('#breakdown').append(btn)
        if(ms===Math.max(...durations)){if(status>300)bar.className='slow';btn.click()}
      })
    }
    values.forEach(v=>{
      const b=document.createElement('button')
      b.className='line'
      b.innerHTML='<span>'+v[0]+'</span><span>'+v[1]+'</span><span class="'+(v[2]>300?'alert':'')+'">'+v[2]+'</span><span>'+v[3].reduce((a,b)=>a+b)+' ms</span><span>↗</span>'
      b.onclick=()=>{reveal(v);show(2)}
      $('#requests').append(b)
    })
    $('#bad').onclick=()=>{
      failed=!failed;$('#bad').setAttribute('aria-pressed',String(failed))
      all('#requests button').forEach((b,i)=>b.hidden=failed&&values[i][2]===200)
    }
    $('.cta').addEventListener('click',()=>reveal(values[0]))
    reveal(values[0])
  }
})
