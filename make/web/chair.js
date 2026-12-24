siteKit.add({
  id:'chair',name:'Common Lamp',category:'Careers',type:'Big Shoulders Stencil and Geist',palette:['#d6c8ff','#211040','#ff5a2c'],images:[],fonts:['display'],
  about:'Common Lamp makes lamps that can be repaired. Three jobs are open. See the pay, the hours and the week, then answer three questions.',
  why:'Show an open job as an empty chair in a real room. The filled chairs say who you would sit beside.',
  method:'Give every job one object and keep it through the listing, the week and the application. Describe the work in hours. Put the pay beside the title and ask only what you will read.',
  tags:'jobs careers hiring recruitment vacancy team company internship intern application form human resources lilac illustration',
  views:[
    ['The room','Draw the whole team in one row. Leave the open places empty and label only those.'],
    ['The week','Show forty hours as forty squares. Put pay, hours and place where people look first.'],
    ['Three questions','Ask for three short answers. Count words up to a limit and say when it is enough.']
  ],
  html:`
<header><button class="logo" data-go="0">Common Lamp</button><nav><button data-tab data-go="0">The room</button><button data-tab data-go="1">The week</button><button data-tab data-go="2">Apply</button></nav></header>
<main>
<section data-view class="room">
 <div class="top"><h1>Three empty chairs</h1><p>We make lamps that can be repaired. Pick a chair to see the job.</p></div>
 <div class="floor" id="floor"></div>
</section>
<section data-view class="week" hidden>
 <div class="pick" id="pick" role="group" aria-label="Jobs"></div>
 <div class="role"><h2 id="title"></h2><p id="line"></p><dl id="facts"></dl><button class="btn" data-go="2">Answer three questions</button></div>
 <div class="hours"><div id="squares" role="img"></div><ul id="key"></ul></div>
</section>
<section data-view class="apply" hidden>
 <div class="side"><h2>No CV.<br>Three answers.</h2><div id="seat" aria-hidden="true"></div></div>
 <form id="form"><div id="asks"></div><div class="row space end"><p id="state" aria-live="polite"></p><button class="btn">Send answers</button></div></form>
</section>
</main>`,
  css:`
body{--floor:#b9a5f5;--dark:#211040}
header{height:clamp(62px,5.8vw,94px);padding:0 4vw;position:relative;z-index:2}
.logo,h1,h2,.tag b{font-family:"BS Stencil";font-weight:850;text-transform:uppercase;letter-spacing:-.018em;line-height:.86}
.logo{font-size:clamp(23px,2.3vw,39px);white-space:nowrap;min-height:44px}
nav button{font-weight:620}
.btn{background:var(--dark);color:#fff;border-radius:7px;padding:.76em 1.3em;font-weight:640;font-size:clamp(16px,1.35vw,23px);min-height:48px}.btn:hover{background:#43237f}
.room{min-height:calc(100svh - clamp(62px,5.8vw,94px));display:grid;grid-template-rows:auto 1fr;background:linear-gradient(#0000 calc(100% - min(11.5vw,20svh)),var(--floor) 0)}
.top{padding:min(1vw,1.6svh) 4vw 0}
h1{font-size:min(12.35vw,25svh);white-space:nowrap}
.top p{font-size:clamp(17px,1.7vw,29px);line-height:1.3;font-weight:540;margin-top:min(1.2vw,2svh)}
.floor{display:grid;grid-template-columns:1.18fr .8fr 1fr 1.02fr 1.02fr;align-items:end;gap:1.6vw;padding:96px 4vw min(3.4vw,6svh)}
.spot{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:0}
.spot>svg{height:min(23.5vw,41svh);width:auto;max-width:100%;overflow:visible;transition:transform .25s}
.spot:after{content:"";position:absolute;z-index:-1;left:12%;right:12%;bottom:-.7vw;height:2vw;border-radius:50%;background:#6d4fc93d}

.tag{position:absolute;bottom:calc(min(23.5vw,41svh) + 12px);background:#fff;color:var(--dark);padding:.55em .8em .6em;border-radius:7px;text-align:left;font-size:clamp(14px,1.08vw,18px);line-height:1.25;font-weight:560;width:max-content;max-width:14.4em}
.tag:after{content:"";position:absolute;left:50%;top:100%;border:9px solid #0000;border-top-color:#fff;transform:translateX(-50%)}
.tag b{display:block;font-size:1.62em;line-height:.95;margin-bottom:.14em;letter-spacing:0}
button.spot:hover .tag{background:var(--accent);color:var(--dark)}button.spot:hover .tag:after{border-top-color:var(--accent)}
.name{position:absolute;bottom:calc(-1*min(2.6vw,4.7svh));font-weight:600;font-size:clamp(14px,1.08vw,18px);white-space:nowrap}
.week{display:grid;grid-template-columns:min(10vw,17svh) 1fr 1.02fr;gap:4vw;padding:min(1.6vw,2.6svh) 4vw 3vw;align-items:center;min-height:calc(100svh - clamp(62px,5.8vw,94px))}
.pick{display:grid;gap:12px}
.pick button{background:#ffffff57;border-radius:10px;padding:11px;display:grid;place-items:center;height:min(11.4vw,20svh)}
.pick svg{height:calc(min(11.4vw,20svh) - 24px);max-width:100%;overflow:visible}
.pick [aria-pressed=true]{background:#fff}.pick button:hover{background:#ffffffa8}
h2{font-size:min(7.3vw,13svh)}
#line{font-size:clamp(17px,1.5vw,26px);line-height:1.36;font-weight:520;margin:min(1.5vw,2.4svh) 0;max-width:30ch}
dl{margin:0 0 min(2.2vw,3.4svh)}dl div{display:flex;justify-content:space-between;gap:20px;border-top:2px solid #21104040;padding:.55em 0;font-size:clamp(16px,1.4vw,24px)}dt{font-weight:520}dd{font-weight:680;text-align:right}
#squares{display:grid;grid-template:auto repeat(var(--rows),1fr)/repeat(5,1fr);gap:min(.5vw,.9svh);height:min(35vw,59svh)}
#squares span{font-weight:640;font-size:clamp(14px,1.1vw,19px);padding-bottom:3px}
#squares i{border-radius:min(.6vw,8px);background:var(--c)}
#key{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:.3em 1.4vw;margin-top:min(1.5vw,2.4svh);font-size:clamp(15px,1.2vw,21px);font-weight:560}
#key li{display:flex;gap:.6em;align-items:center}#key li:before{content:"";width:1em;height:1em;flex:none;border-radius:4px;background:var(--c)}#key b{margin-left:auto;font-weight:680}
.apply{display:grid;grid-template-columns:.84fr 1.16fr;gap:5vw;padding:min(1.6vw,2.6svh) 4vw 3vw;align-items:start}
.side h2{font-size:min(7vw,12.4svh)}
#seat{margin-top:min(2vw,3.4svh)}#seat svg{height:min(24vw,43svh);max-width:100%;overflow:visible}
#asks label{display:block;border-top:2px solid #21104040;padding:min(1vw,1.7svh) 0 min(.9vw,1.5svh)}
#asks strong{display:flex;justify-content:space-between;gap:14px;align-items:baseline;font-size:clamp(18px,1.75vw,30px);font-weight:660;letter-spacing:-.045em;line-height:1.15}
#asks output{font:560 clamp(13px,.98vw,17px) "Geist Mono";white-space:nowrap}
textarea{display:block;width:100%;border:0;border-radius:8px;background:#fff;color:var(--dark);font:500 clamp(16px,1.2vw,21px)/1.4 Geist,Arial,sans-serif;letter-spacing:-.02em;padding:.7em .9em;margin-top:min(.8vw,1.3svh);height:min(6.7vw,11.6svh);min-height:62px;resize:vertical}
textarea:focus-visible{outline:4px solid var(--accent);outline-offset:0}
textarea.miss{box-shadow:inset 0 0 0 4px var(--accent)}
.end{gap:20px;margin-top:8px}#state{font-size:clamp(16px,1.3vw,22px);font-weight:600;line-height:1.3;max-width:32ch}
@media(prefers-reduced-motion:no-preference){.tail{transform-origin:150px 176px;animation:tail 3.4s ease-in-out infinite alternate}@keyframes tail{to{transform:rotate(7deg)}}}
@media(max-width:820px) and (orientation:portrait){
 header{height:60px;padding:0 5vw}nav{gap:14px}nav button{font-size:14px}
 .room{min-height:calc(100svh - 60px);background:linear-gradient(#0000 calc(100% - 13svh),var(--floor) 0)}
 .top{padding:min(8px,1svh) 5vw 0}.top h1{white-space:normal;font-size:min(23.6vw,13.4svh)}.top p{margin-top:14px;font-size:clamp(16px,4.3vw,26px)}
 .floor{grid-template-columns:1.12fr 1fr 1fr;grid-template-rows:auto auto;gap:min(12vw,6.8svh) 3vw;padding:min(24vw,12.5svh) 5vw 5.4svh;align-content:end}
 .spot>svg{height:min(38vw,19.6svh)}.tag{bottom:calc(min(38vw,19.6svh) + 9px);font-size:12.5px;padding:.5em .6em;max-width:28vw;width:28vw}.tag b{font-size:1.4em}.tag span{display:none}
 .spot:nth-child(1){order:4;grid-column:1}.spot:nth-child(4){order:5;grid-column:2/4}.spot:nth-child(2){order:1}.spot:nth-child(3){order:2}.spot:nth-child(5){order:3}
 .name{bottom:-24px;font-size:14px}
 .week{display:block;padding:6px 5vw 26px;min-height:0}.pick{grid-template-columns:repeat(3,1fr);gap:8px}.pick button{height:min(21vw,11.6svh);padding:8px}.pick svg{height:calc(min(21vw,11.6svh) - 16px)}
 h2{font-size:min(15vw,9.2svh);margin-top:min(18px,2.2svh)}#line{margin:8px 0 10px;font-size:clamp(16px,4.2vw,25px);max-width:none}dl{margin:0 0 12px}dl div{padding:.36em 0;font-size:16px}
 .hours{margin-top:20px}#squares{height:min(64vw,33svh);gap:4px}#key{gap:.2em 18px;font-size:14.5px;margin-top:10px}
 .apply{display:block;padding:4px 5vw 26px}.side{display:flex;justify-content:space-between;align-items:end;gap:10px;margin-bottom:14px}.side h2{font-size:min(13.4vw,8.2svh);margin-top:6px}#seat{margin:0}#seat svg{height:min(28vw,15svh);width:auto}
 #asks label{padding:11px 0 10px}textarea{height:min(22vw,11svh)}.end{display:block;margin-top:4px}#state{margin-bottom:10px;min-height:1.3em;max-width:none}
}
@media(max-width:374px){nav{gap:9px}nav button{font-size:13px}.logo{font-size:19px}}
@media(orientation:landscape) and (max-height:480px){.top p{font-size:14px}.tag span{display:none}.tag{font-size:11.5px}#line{font-size:14px;margin:6px 0}dl div{padding:.2em 0;font-size:14px}dl{margin-bottom:8px}.btn{padding:.4em 1em;min-height:40px;font-size:14px}#key{font-size:12.5px}}`,
  setup:({$,all,show})=>{
    // Five chairs on the same floor line. Each viewBox ends where the feet touch.
    const chairs={
      stool:[150,230,'<path d="M46 74L22 226M104 74L128 226M60 74L52 226M90 74L98 226" stroke="#211040" stroke-width="9" stroke-linecap="round"/><path d="M33 164H117" stroke="#211040" stroke-width="7"/><path d="M20 48H130C136 48 139 53 139 59S136 78 128 78H22C14 78 11 66 11 59S14 48 20 48Z" fill="#ff5a2c"/><path d="M20 48H130C136 48 139 53 139 59H11C11 53 14 48 20 48Z" fill="#ff8a62"/>'],
      slat:[170,280,'<path d="M34 12L28 276M136 12L142 276" stroke="#0f7a63" stroke-width="13" stroke-linecap="round"/><path d="M36 34H134M35 66H135M34 98H136" stroke="#17a183" stroke-width="17" stroke-linecap="round"/><path d="M20 152H150L162 176H8Z" fill="#17a183"/><path d="M8 176H162V190H8Z" fill="#0f7a63"/><path d="M17 190L11 276M153 190L159 276" stroke="#17a183" stroke-width="13" stroke-linecap="round"/>'],
      folding:[190,270,'<path d="M34 262L152 146M156 262L38 146" stroke="#8a5a2f" stroke-width="12" stroke-linecap="round"/><path d="M36 14V150M154 14V150" stroke="#a86f3b" stroke-width="12" stroke-linecap="round"/><path d="M24 262H76M114 262H166" stroke="#8a5a2f" stroke-width="12" stroke-linecap="round"/><path d="M26 98H70M120 98H164" stroke="#a86f3b" stroke-width="14" stroke-linecap="round"/><path d="M28 20H162V70C120 78 70 78 28 70Z" fill="#ffcb2e"/><path d="M30 140H160V152C120 166 70 166 30 152Z" fill="#f0b400"/>'],
      arm:[260,250,'<path d="M42 214V246M218 214V246" stroke="#211040" stroke-width="12" stroke-linecap="round"/><path d="M52 40C52 14 80 8 130 8S208 14 208 40V150H52Z" fill="#2f63e6"/><path d="M130 10V150" stroke="#1c46b4" stroke-width="4"/><path d="M50 142H210V188H50Z" fill="#5b87f5"/><path d="M10 110C10 90 28 84 42 84S66 94 66 110V222H22C14 222 10 218 10 210Z" fill="#2452cc"/><path d="M250 110C250 90 232 84 218 84S194 94 194 110V222H238C246 222 250 218 250 210Z" fill="#2452cc"/><path d="M60 184H200V222H60Z" fill="#1c46b4"/>'],
      swivel:[210,290,'<path d="M105 188V246" stroke="#211040" stroke-width="13"/><path d="M105 242L34 262M105 242L176 262M105 242V266" stroke="#211040" stroke-width="10" stroke-linecap="round"/><g fill="#211040"><circle cx="32" cy="275" r="11"/><circle cx="105" cy="277" r="11"/><circle cx="178" cy="275" r="11"/></g><path d="M48 24C48 10 58 6 105 6S162 10 162 24L156 118C155 126 150 130 142 130H68C60 130 55 126 54 118Z" fill="#e53f7d"/><path d="M96 128H114V170H96Z" fill="#211040"/><path d="M30 166C30 156 40 154 105 154S180 156 180 166V176C180 188 170 190 105 190S30 188 30 176Z" fill="#ff6a9f"/>']
    }
    // The people who already sit here leave a cat and a coat.
    const cat='<g><path class="tail" d="M176 172C214 168 214 130 190 128" fill="none" stroke="#211040" stroke-width="13" stroke-linecap="round"/><path d="M78 186C66 146 96 120 132 122C172 124 190 152 184 186Z" fill="#211040"/><circle cx="92" cy="150" r="28" fill="#211040"/><path d="M68 142L66 112L88 126ZM98 124L118 110L118 140Z" fill="#211040"/><path d="M78 152Q84 158 90 152M97 151Q103 157 109 151" stroke="#d6c8ff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M92 160L95 163L98 160Z" fill="#ff8a62"/></g>'
    const coat='<g><path d="M40 20C60 2 150 2 170 20L190 150C180 158 166 158 158 152L150 170H60L52 152C44 158 30 158 20 150Z" fill="#f4eee0"/><path d="M78 14L105 60L132 14M105 60V168" stroke="#c8bca3" stroke-width="5" fill="none"/><path d="M62 104H88M122 104H148" stroke="#c8bca3" stroke-width="5"/></g>'
    const draw=(key,extra='')=>{const [w,h,art]=chairs[key];return '<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+art+extra+'</svg>'}
    const jobs=[
      {chair:'stool',title:'Bench technician',short:'Bench technician',line:'You open returned lamps, find the fault and send them home working.',pay:'$3,900 a month',time:'40 hours',place:'In the workshop',near:'Miso the cat',rows:8,week:[['Repairs',24],['Testing',8],['Parts',5],['Team',3]]},
      {chair:'slat',title:'Evening support',short:'Evening support',line:'You talk people through a repair at the hour they get home.',pay:'$1,950 a month',time:'20 hours, 17:00 to 21:00',place:'From home',near:'Noor, by phone',rows:4,week:[['Calls',9],['Email',6],['Repair notes',4],['Team',1]]},
      {chair:'folding',title:'Production lead',short:'Production lead',line:'You decide what we build next month and make sure the parts arrive.',pay:'$5,200 a month',time:'40 hours',place:'Workshop, four days',near:'Noor',rows:8,week:[['Planning',14],['Suppliers',12],['Workshop',10],['Team',4]]}
    ]
    const colours=['#ff5a2c','#211040','#ffcb2e','#fff']
    let job=0
    const spot=(tag,html)=>{const el=document.createElement(tag);el.className='spot';el.innerHTML=html;$('#floor').append(el);return el}
    spot('div',draw('arm',cat)+'<span class="name">Miso, workshop cat</span>')
    ;[0,1].forEach(add);spot('div',draw('swivel',coat)+'<span class="name">Noor, founder</span>');add(2)
    function add(i){
      const el=spot('button',draw(jobs[i].chair)+'<div class="tag"><b>'+jobs[i].short+'</b><span>'+jobs[i].pay+'</span></div>')
      el.setAttribute('aria-label',jobs[i].title+', '+jobs[i].pay);el.onclick=()=>{choose(i);show(1)}
    }
    function choose(i){
      job=i;const j=jobs[i]
      all('#pick button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
      $('#title').textContent=j.title;$('#line').textContent=j.line
      $('#facts').innerHTML=[['Pay',j.pay],['Hours',j.time],['Place',j.place],['You sit beside',j.near]].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')
      const all40=j.week.flatMap(([,n],k)=>Array(n).fill(k)),box=$('#squares')
      box.style.setProperty('--rows',j.rows)
      box.setAttribute('aria-label','A week in hours. '+j.week.map(([a,n])=>a+' '+n).join(', '))
      box.innerHTML=['Mon','Tue','Wed','Thu','Fri'].map(d=>'<span>'+d+'</span>').join('')
      // Fill down each day, so a block of the same work stays together.
      all40.forEach((k,n)=>{const s=document.createElement('i');s.style.setProperty('--c',colours[k]);s.style.gridColumn=Math.floor(n/j.rows)+1;s.style.gridRow=n%j.rows+2;box.append(s)})
      $('#key').innerHTML=j.week.map(([a,n],k)=>'<li style="--c:'+colours[k]+'">'+a+'<b>'+n+' h</b></li>').join('')
      $('#seat').innerHTML=draw(j.chair)
    }
    jobs.forEach((j,i)=>{
      const b=document.createElement('button');b.innerHTML=draw(j.chair);b.setAttribute('aria-label',j.title);b.onclick=()=>choose(i);$('#pick').append(b)
    })
    const limit=60
    const asks=['What is the last thing you took apart?','What would you change about a lamp you own?','Which day could you visit us?']
    const words=s=>s.trim()?s.trim().split(/\s+/).length:0
    asks.forEach((text,i)=>{
      const label=document.createElement('label')
      label.innerHTML='<strong><span>'+text+'</span><output></output></strong><textarea rows="2" id="answer-'+i+'"></textarea>';label.htmlFor='answer-'+i
      const field=label.querySelector('textarea'),out=label.querySelector('output')
      if(!i)field.value='My kettle. The switch had a burnt contact, so I cleaned it and put it back together.'
      const tell=()=>{const n=words(field.value);out.textContent=n>limit?n-limit+' too many':n>=12?'That is enough':n+' of '+limit+' words';field.classList.remove('miss')}
      field.oninput=()=>{tell();$('#state').textContent='We read every answer.'};tell();$('#asks').append(label)
    })
    $('#state').textContent='We reply within ten working days.'
    $('#form').onsubmit=e=>{
      e.preventDefault()
      const fields=all('textarea'),empty=fields.findIndex(f=>!words(f.value)),long=fields.findIndex(f=>words(f.value)>limit),bad=empty>=0?empty:long
      if(bad>=0){
        fields[bad].classList.add('miss');fields[bad].focus()
        $('#state').textContent='Question '+(bad+1)+(empty>=0?' is still empty.':' is over '+limit+' words.')
      }else $('#state').textContent='Answers for '+jobs[job].title.toLowerCase()+' are ready. This is a sample form, so nothing was sent.'
    }
    choose(0)
  }
})
