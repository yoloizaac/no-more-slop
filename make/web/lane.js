siteKit.add({
  id:'lane',name:'Quay Baths',category:'Sport',type:'Gabarito Black and Geist Mono',fonts:['baths'],palette:['#eaf6f3','#062a4d','#ff4d30'],images:[],
  about:'Which lane is quiet at Quay Baths, when each kind of swim is on, and a counter for your lengths.',
  why:'Use the pool as its own timetable. Each lane shows who is in it at the time you choose.',
  method:'Look straight down and keep six lanes in the same order everywhere. Answer the first question in the headline, then let the clock change it. Turn the same lanes into a timetable by laying the hours along them.',
  keep:'dot-grids',
  tags:'fitness gym sport swimming pool class workout health club leisure timetable schedule training exercise membership blue aqua water active',
  views:[
    ['The pool now','Name the quietest lane in the headline. Change it when someone drags the time.'],
    ['Lane timetable','Lay the hours along the lanes. Pick a type of swim and fade the rest.'],
    ['Length counter','Give the hand a large target. Turn lengths into metres and name the next distance.']
  ],
  html:`
<header><button class="logo" data-go="0">Quay Baths</button><nav><button data-tab data-go="0">Now</button><button data-tab data-go="1">Timetable</button><button data-tab data-go="2">Count</button></nav></header>
<main>
<section data-view class="now">
 <div class="deck"><h1 id="quiet" aria-live="polite"></h1>
  <div class="clock"><p id="detail"></p><label for="hour"><output id="time"></output><input id="hour" type="range" min="360" max="1310" step="10" value="1100" aria-label="Time today"></label></div></div>
 <div class="pool" id="pool"></div>
</section>
<section data-view class="table" hidden>
 <div class="row space deck2"><h2>I want to swim</h2><div class="row kinds" id="kinds"></div></div>
 <div class="pool" id="grid"></div>
 <p id="when" aria-live="polite"></p>
</section>
<section data-view class="count" hidden>
 <div class="deck3"><p class="mono">25 metre pool</p><div id="number" aria-live="polite"></div><p id="far"></p>
 <div class="row acts"><button class="line" id="less">Take one off</button><button class="line" id="zero">Start again</button></div></div>
 <button class="pool tap" id="more"><span id="rope" aria-hidden="true"></span><b>+ 1 length</b></button>
</section>
</main>`,
  css:`
body{--water:#19bcd6;--deep:#0a8fb4;--tile:#cfe6e1;--net:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='520' height='520'%3E%3Cfilter id='a' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='turbulence' baseFrequency='.013 .021' numOctaves='2' seed='8' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -11 0 0 0 1.55'/%3E%3C/filter%3E%3Crect width='520' height='520' filter='url(%23a)' opacity='.62'/%3E%3C/svg%3E");background:linear-gradient(#cfe6e1 2px,#0000 2px) 0 0/62px 62px,linear-gradient(90deg,#cfe6e1 2px,#0000 2px) 0 0/62px 62px,var(--paper)}
header{height:clamp(62px,5.6vw,92px);padding:0 4vw}
.logo,h1,h2,#number,.lane strong,.tap b{font-family:Gabarito,Arial,sans-serif;font-weight:900;letter-spacing:-.035em;line-height:.9}
.logo{font-size:clamp(22px,2.1vw,36px);white-space:nowrap;min-height:44px}
nav button{font-weight:640}
.pool{position:relative;display:grid;background:var(--net) 0 0/520px,linear-gradient(#ffffff2e,#0000 26%),var(--water);border-top:min(1vw,14px) solid #fff;box-shadow:inset 0 16px 22px -8px #04587e85;overflow:hidden}
.now{display:grid;grid-template-rows:auto 1fr;min-height:calc(100svh - clamp(62px,5.6vw,92px))}
.deck{display:grid;grid-template-columns:auto minmax(280px,30vw);gap:4vw;justify-content:space-between;align-items:end;padding:min(.6vw,1svh) 4vw min(2.2vw,3.4svh)}
h1{font-size:min(10vw,17.8svh)}
#detail{font-size:clamp(16px,1.4vw,24px);font-weight:600;line-height:1.25;min-height:2.5em;text-wrap:balance}
.clock label{display:grid;grid-template-columns:auto 1fr;gap:1.2vw;align-items:center}
#time{font:640 clamp(27px,2.7vw,48px)/1 "Geist Mono";letter-spacing:-.075em;min-width:3.05em}
input[type=range]{appearance:none;width:100%;height:48px;margin:0;cursor:grab;background:repeating-linear-gradient(90deg,var(--accent) 0 13px,#fff 13px 26px) center/100% 12px no-repeat;border-radius:9px}
input[type=range]::-webkit-slider-thumb{appearance:none;width:36px;height:42px;border-radius:9px;background:var(--ink);border:4px solid #fff;box-shadow:0 3px 9px #062a4d66}
input[type=range]::-moz-range-thumb{width:28px;height:34px;border-radius:9px;background:var(--ink);border:4px solid #fff}
#pool{grid-template-rows:repeat(6,1fr);min-height:min(60vw,390px)}
.lane{position:relative;display:grid;grid-template-columns:min(8.6vw,13svh) min(20vw,280px) 1fr;align-items:center;padding-left:4vw;min-width:0}
.lane:before{content:"";position:absolute;left:0;right:0;top:50%;height:max(7px,.8vw);transform:translateY(-50%);background:#0a5f8a59}
.lane:not(:last-child):after,.hours .lane:not(:last-child):after{content:"";position:absolute;z-index:2;left:0;right:0;bottom:-6px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,var(--accent) 0 21px,#fff 21px 42px);box-shadow:0 4px 5px #04587e59}
.lane strong{font-size:min(5.6vw,8.8svh);line-height:1;position:relative}
.lane p{position:relative;font-size:clamp(16px,1.5vw,26px);font-weight:680;line-height:1.1}
.lane small{display:block;font-size:.74em;font-weight:560;margin-top:.16em}
.swim{position:relative;height:100%;min-width:0}
.swim svg{position:absolute;overflow:visible;width:min(9.6vw,15svh);left:var(--x);top:var(--y);transform:translateY(-50%)}
.lane.best{background:#ffffff59}.lane.best strong,.lane.best p{color:var(--ink)}
.lane.shut .swim:after{content:attr(data-say);position:absolute;left:0;top:50%;transform:translateY(-50%);background:var(--ink);color:#fff;font-weight:640;font-size:clamp(14px,1.1vw,19px);padding:.36em .9em;border-radius:30px}
.table{display:grid;grid-template-rows:auto 1fr auto;min-height:calc(100svh - clamp(62px,5.6vw,92px))}
.deck2{padding:min(.8vw,1.2svh) 4vw min(1.9vw,3svh);gap:20px}
h2{font-size:min(6.6vw,11.8svh)}
.kinds{gap:8px;flex-wrap:wrap}.kinds button,.line{border:2.5px solid var(--ink);border-radius:9px;background:var(--paper);padding:.55em 1em;font-weight:660;font-size:clamp(15px,1.25vw,22px);min-height:46px}
.kinds button:hover,.line:hover{background:#fff}.kinds [aria-pressed=true]{background:var(--ink);color:#fff}
#grid{grid-template-rows:auto repeat(6,1fr);min-height:min(56vw,360px)}
.hours{padding:0 4vw 0 calc(4vw + 3.4em)}
.scale{display:grid;grid-template-columns:repeat(8,1fr);font:600 clamp(12px,1vw,17px) "Geist Mono";padding-top:16px;padding-bottom:6px;letter-spacing:-.04em}
#grid .lane{display:block;padding:0 4vw 0 calc(4vw + 3.4em)}
#grid .lane strong{position:absolute;left:4vw;top:50%;transform:translateY(-50%);font-size:min(3.6vw,5.8svh)}
.track{position:relative;height:100%;isolation:isolate}
.track span{position:absolute;top:18%;bottom:18%;left:calc((var(--a) - 6)*6.25%);width:calc((var(--b) - var(--a))*6.25% - 5px);background:var(--c);color:var(--t,#062a4d);border-radius:6px;font-weight:680;font-size:clamp(12px,1.12vw,20px);display:flex;align-items:center;padding:0 .7em;overflow:hidden;white-space:nowrap;transition:background .2s;box-shadow:0 5px 8px #04587e47}
.track .off{background:#ffffff24;color:var(--ink);box-shadow:inset 0 0 0 2px #062a4d30}
.track:after{content:"";position:absolute;z-index:-1;top:0;bottom:0;width:4px;background:var(--ink);left:calc((var(--now) - 6)*6.25%)}
#when{padding:min(1.4vw,2.2svh) 4vw min(1.7vw,2.6svh);font-size:clamp(17px,1.7vw,29px);font-weight:640;line-height:1.25;letter-spacing:-.035em}
.count{display:grid;grid-template-columns:.86fr 1fr;min-height:calc(100svh - clamp(62px,5.6vw,92px))}
.deck3{padding:min(2vw,3svh) 3vw 3vw 4vw;align-self:center}
#number{font-size:min(23vw,44svh);line-height:.82;margin:.04em 0 .1em -.03em}
#far{font-size:clamp(20px,2.1vw,36px);font-weight:640;line-height:1.2;min-height:2.4em;max-width:17ch;letter-spacing:-.045em}
.acts{gap:10px;margin-top:min(2vw,3.2svh)}
.tap{border-top:0;border-left:min(1vw,14px) solid #fff;box-shadow:inset 16px 0 22px -8px #04587e85;width:100%;grid-template-rows:1fr auto;gap:min(2.4vw,4svh);padding:min(3vw,5svh);touch-action:manipulation}
.tap b{position:relative;font-size:min(6vw,11svh);line-height:1.2;background:var(--ink);color:#fff;border-radius:.24em;padding:.36em .7em .42em;transition:transform .1s}
.tap:hover b{background:#0a3d6d}.tap:active b{transform:scale(.96)}
#rope{display:grid;grid-template:repeat(8,1fr)/repeat(8,1fr);gap:min(.9vw,1.5svh) 5px;min-height:200px}
#rope i{border-radius:min(.8vw,11px);background:#ffffff52;transition:background .15s}
#rope i.on{background:var(--accent)}#rope i.mark{outline:3px solid var(--ink);outline-offset:3px}
@media(prefers-reduced-motion:no-preference){.pool{animation:drift 16s linear infinite}@keyframes drift{to{background-position:520px 260px,0 0,0 0}}.swim svg{animation:swim var(--s) linear infinite}@keyframes swim{0%{left:-14%}100%{left:104%}}.swim svg .arm{animation:arm .9s ease-in-out infinite alternate}@keyframes arm{to{transform:translateX(-13px)}}}
@media(max-width:820px) and (orientation:portrait){
 body{background-size:44px 44px,44px 44px,auto}header{height:60px;padding:0 5vw}nav{gap:15px}nav button{font-size:14px}
 .now,.table,.count{min-height:calc(100svh - 60px)}
 .deck{display:block;padding:min(8px,1svh) 5vw min(18px,2.2svh)}h1{font-size:min(20vw,11.8svh)}#detail{margin-top:12px;font-size:clamp(16px,4.3vw,26px)}
 .clock label{gap:14px;margin-top:2px}#time{font-size:clamp(28px,8vw,50px)}
 .lane{padding-left:5vw;grid-template-columns:min(12vw,8svh) min(33vw,220px) 1fr}.lane strong{font-size:min(10vw,6svh)}.lane p{font-size:clamp(15px,4.1vw,25px)}
 .swim svg{width:min(21vw,12svh)}.swim svg:nth-child(n+3){display:none}.lane:not(:last-child):after,.hours .lane:not(:last-child):after{height:10px;background:repeating-linear-gradient(90deg,var(--accent) 0 15px,#fff 15px 30px)}
 .deck2{display:block;padding:8px 5vw 14px}h2{font-size:min(12.6vw,7.8svh)}.kinds{gap:6px;margin-top:12px}.kinds button{padding:.45em .8em;font-size:15px}
 .hours,#grid .lane{padding-left:calc(5vw + 1.5em);padding-right:3vw}.scale{grid-template-columns:repeat(4,1fr);font-size:13px}.scale span:nth-child(even){display:none}#grid .lane strong{left:4vw;font-size:22px}
 .track span{font-size:12.5px;padding:0 .4em;letter-spacing:-.05em;width:calc((var(--b) - var(--a))*6.25% - 3px)}.track .short{font-size:0}
 #when{padding:12px 5vw 16px;font-size:clamp(16px,4.4vw,27px)}
 .count{grid-template-columns:1fr;grid-template-rows:auto 1fr}.deck3{padding:4px 5vw 16px}#number{font-size:min(44vw,25svh)}#far{font-size:clamp(19px,5.2vw,32px);min-height:2.4em;max-width:none}.acts{margin-top:8px}.line{font-size:15px}
 .tap{border-left:0;border-top:10px solid #fff;box-shadow:inset 0 16px 22px -8px #04587e85;min-height:260px}.tap b{font-size:min(10vw,6svh)}.tap{padding:22px 5vw 20px;gap:16px}#rope{gap:7px 5px}#rope i{border-radius:6px}
}
@media(max-width:374px){nav{gap:10px}nav button{font-size:13px}.logo{font-size:19px}.track span{font-size:11px;padding:0 .25em}}
@media(orientation:landscape) and (max-height:480px){#pool{min-height:290px}.lane small{display:none}#detail{font-size:14px}.kinds button,.line{padding:.35em .8em;min-height:38px;font-size:14px}#number{font-size:130px}#far{font-size:17px}}`,
  setup:({$,all})=>{
    const kinds={slow:['Slow','#fff3c4'],medium:['Medium','#ffd84a'],fast:['Fast','#ff9d5c'],family:['With kids','#ffc2dc'],lesson:['Lessons','#c9c2ff'],club:['Club','#062a4d']}
    const day=[
      [[6,9,'slow'],[9,12,'lesson'],[12,16,'slow'],[16,18,'lesson'],[18,22,'slow']],
      [[6,9,'medium'],[9,12,'lesson'],[12,16,'medium'],[16,18,'lesson'],[18,22,'medium']],
      [[6,15,'medium'],[15,18,'family'],[18,22,'medium']],
      [[6,9,'fast'],[9,12,'family'],[12,15,'fast'],[15,18,'family'],[18,20,'club'],[20,22,'fast']],
      [[6,9,'fast'],[9,12,'family'],[12,18,'fast'],[18,20,'club'],[20,22,'fast']],
      [[6,8,'club'],[8,18,'fast'],[18,20,'club'],[20,22,'slow']]
    ]
    const clock=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
    const block=(lane,m)=>day[lane].find(([a,b])=>m>=a*60&&m<b*60)
    // A fixed sample count. Early, lunch and evening swims are busier.
    const crowd=(lane,m)=>{const h=m/60,rush=Math.max(0,3-Math.abs(h-7.5))+Math.max(0,2.4-Math.abs(h-12.6))+Math.max(0,3.2-Math.abs(h-18.6));return Math.round(1+rush*(.7+(lane*7%5)*.18)+(Math.floor(m/20)*3+lane*5)%3*.7)}
    const caps=['#ff4d30','#fff','#ffd84a','#8b3fd1','#0a3d6d','#ff8fc0'],skins=['#e9b48c','#8a5636','#c98a5c','#f1c9a5','#5c3825']
    const swimmer=n=>'<path d="M-66 0C-46-13-26-11 0-8V8C-26 11-46 13-66 0Z" fill="#ffffff7a"/><path d="M-36-3C-28-8-10-10 4-9C12-7 12 7 4 9C-10 10-28 8-36 3Z" fill="'+skins[n%5]+'"/><path d="M-26-7C-18-9-12-9-8-9V9C-12 9-18 9-26 7Z" fill="'+caps[(n+2)%6]+'"/><g fill="none" stroke="'+skins[n%5]+'" stroke-width="7" stroke-linecap="round"><path class="arm" d="M4-8C12-20 28-22 40-15"/><path d="M2 8C-8 19-18 20-27 17"/></g><circle cx="17" r="10.5" fill="'+caps[n%6]+'"/><path d="M10-7C16-10 23-8 26-3" stroke="#fff" stroke-width="2.6" fill="none" opacity=".7"/>'
    for(let i=0;i<6;i++){
      const lane=document.createElement('div');lane.className='lane'
      lane.innerHTML='<strong>'+(i+1)+'</strong><p></p><div class="swim"></div>';$('#pool').append(lane)
    }
    function now(){
      const m=+$('#hour').value
      const state=day.map((_,i)=>({i,kind:block(i,m)[2],until:block(i,m)[1],n:crowd(i,m)}))
      const open=state.filter(s=>['slow','medium','fast'].includes(s.kind)),best=open.reduce((a,b)=>b.n<a.n?b:a)
      $('#time').textContent=clock(m);$('#hour').setAttribute('aria-valuetext',clock(m))
      $('#quiet').innerHTML='Lane '+(best.i+1)+'<br>is quiet.'
      $('#detail').textContent=(best.n===1?'One person is':best.n+' people are')+' swimming at a '+best.kind+' pace. It stays open until '+best.until+':00.'
      all('#pool .lane').forEach((el,i)=>{
        const s=state[i],shut=s.kind==='club'||s.kind==='lesson',box=el.querySelector('.swim')
        el.classList.toggle('best',i===best.i);el.classList.toggle('shut',shut)
        el.querySelector('p').innerHTML=kinds[s.kind][0]+'<small>'+(shut?'until '+s.until+':00':s.n===1?'1 person':s.n+' people')+'</small>'
        box.dataset.say=s.kind==='club'?'Club session':'Lesson in progress'
        const key=(shut?0:s.n)+s.kind
        if(box.dataset.key===key)return
        box.dataset.key=key
        box.innerHTML=shut?'':Array.from({length:Math.min(s.n,6)},(_,k)=>'<svg viewBox="-70 -26 114 52" aria-hidden="true" style="--x:'+(2+(k*31+i*17)%84)+'%;--y:'+(k%2?72:30)+'%;--s:'+({slow:21,medium:16,fast:11,family:24}[s.kind]+k%3)+'s;animation-delay:-'+((k*5.3+i*2.7)%16).toFixed(1)+'s">'+swimmer(i*3+k*2)+'</svg>').join('')
      })
      all('.track').forEach(t=>t.style.setProperty('--now',m/60))
    }
    $('#hour').oninput=now

    const scale=document.createElement('div');scale.className='scale hours'
    scale.innerHTML=[6,8,10,12,14,16,18,20].map(h=>'<span>'+String(h).padStart(2,'0')+':00</span>').join('');$('#grid').append(scale)
    day.forEach((blocks,i)=>{
      const lane=document.createElement('div');lane.className='lane'
      lane.innerHTML='<strong>'+(i+1)+'</strong><div class="track">'+blocks.map(([a,b,k])=>'<span class="'+(b-a<3?'short':'')+'" data-k="'+k+'" title="'+kinds[k][0]+', '+a+':00 to '+b+':00" style="--a:'+a+';--b:'+b+';--c:'+kinds[k][1]+(k==='club'?';--t:#fff':'')+'">'+(k==='family'?'Kids':kinds[k][0])+'</span>').join('')+'</div>'
      $('#grid').append(lane)
    })
    const join=list=>list.length<2?list.join(''):list.slice(0,-1).join(', ')+' and '+list.at(-1)
    function want(kind){
      all('#kinds button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===kind)))
      all('.track span').forEach(el=>el.classList.toggle('off',el.dataset.k!==kind))
      // Merge the hours from every lane so the sentence reads as opening times.
      const spans=day.flat().filter(b=>b[2]===kind).map(([a,b])=>[a,b]).sort((a,b)=>a[0]-b[0]),merged=[]
      for(const [a,b] of spans){const last=merged.at(-1);if(last&&a<=last[1])last[1]=Math.max(last[1],b);else merged.push([a,b])}
      const where=day.flatMap((b,i)=>b.some(x=>x[2]===kind)?[i+1]:[])
      $('#when').textContent=(where.length===1?'Lane ':'Lanes ')+join(where)+', '+join(merged.map(([a,b])=>a+':00 to '+b+':00'))+'.'
    }
    for(const [k,label] of [['slow','slowly'],['medium','steadily'],['fast','fast'],['family','with kids'],['lesson','in a lesson']]){
      const b=document.createElement('button');b.dataset.k=k;b.textContent=label;b.onclick=()=>want(k);$('#kinds').append(b)
    }

    const marks=[[20,'500 m'],[40,'a kilometre'],[64,'about a mile']]
    let n=14
    $('#rope').innerHTML=Array.from({length:64},(_,i)=>'<i class="'+(marks.some(([m])=>m===i+1)?'mark':'')+'"></i>').join('')
    function count(){
      const next=marks.find(([m])=>m>n)
      $('#number').textContent=n
      $('#far').textContent=(n*25).toLocaleString('en-US')+' metres. '+(next?(next[0]-n)+' more for '+next[1]+'.':'That is over a mile.')
      if(n===64)$('#far').textContent='1,600 metres. That is about a mile.'
      all('#rope i').forEach((el,i)=>el.classList.toggle('on',i<n))
      $('#less').disabled=!n
    }
    $('#more').onclick=()=>{n=Math.min(200,n+1);count()}
    $('#less').onclick=()=>{n--;count()}
    $('#zero').onclick=()=>{n=0;count()}
    now();want('slow');count()
  }
})
