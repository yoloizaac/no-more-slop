siteKit.add({
  id:'gap',name:'Elm Row Fridge',category:'Community',type:'Bodoni Moda Black and Geist',palette:['#0b6844','#f4fbe4','#ffd94d'],images:[],fonts:['grocer'],
  about:'The fridge on Elm Row is open all night. See what has run out, choose a shift and check what you can leave.',
  why:'Show the need as an empty space on a shelf. People give by filling the shape that is missing.',
  method:'Draw the real place and leave the missing things as dashed outlines. Let one tap turn an outline into a promise. Carry the promise into the shift list, then answer the rules one item at a time.',
  tags:'community charity volunteer nonprofit donation donate giving foodbank mutual aid neighbourhood local group church club green illustration shift signup',
  views:[
    ['The open fridge','Put the request inside the picture. A dashed shape says what is needed before the text does.'],
    ['Shifts','Set the times large and name who has each one. Let someone take a free shift from the same row.'],
    ['House rules','Answer one item at a time with yes or no, then give the reason in a sentence.']
  ],
  html:`
<header><button class="logo" data-go="0">Elm Row Fridge</button><nav><button data-tab data-go="0">Fridge</button><button data-tab data-go="1">Shifts</button><button data-tab data-go="2">Rules</button></nav></header>
<main>
<section data-view class="open">
 <div class="say"><h1>Fill a gap.</h1><p>The fridge on Elm Row is open all night. Take what you need. A dashed shape is something that has run out.</p>
 <div class="mine"><p id="list" aria-live="polite"></p><button class="btn" data-go="1">Choose a time</button></div></div>
 <div class="fridge"><div class="box" id="shelves"></div><div class="door" id="door" aria-hidden="true"></div></div>
</section>
<section data-view class="shifts" hidden>
 <div class="row space"><h2>Thursday</h2><p id="tally" aria-live="polite"></p></div>
 <div id="rows"></div>
</section>
<section data-view class="rules" hidden>
 <div class="ask"><h2>Can I leave</h2><div id="things"></div></div>
 <div class="reply"><div id="thing" aria-hidden="true"></div><div class="glass"></div><p id="answer" aria-live="polite"></p></div>
</section>
</main>`,
  css:`
body{--dark:#063c28;--ice:#e3f4f0;min-height:100svh}
body:not([data-screen="1"]){background:radial-gradient(circle at 72% 46%,#2c9468,#0b6844 46%) var(--paper) no-repeat}
header{height:clamp(64px,6vw,98px);padding:0 4vw;position:relative;z-index:4}
.logo,h1,h2,#rows strong,#answer b{font-family:"Bodoni Fat";font-weight:850;letter-spacing:-.045em;-webkit-text-stroke:.011em currentColor}
.logo{font-size:clamp(20px,2vw,34px);letter-spacing:-.03em;white-space:nowrap;min-height:44px}
nav button{font-weight:600}
.btn{background:var(--accent);color:var(--dark);border-radius:50px;padding:.7em 1.35em;font-weight:660;font-size:clamp(16px,1.35vw,23px)}
.btn:hover{background:#ffe88e}
.open{--u:min(.0775vw,.1385svh);display:grid;grid-template-columns:1fr auto;gap:4vw;padding:0 0 0 4vw;height:calc(100svh - clamp(64px,6vw,98px));min-height:440px;overflow:hidden}
.say{align-self:center;padding-bottom:3svh;position:relative;z-index:2}
h1{font-size:min(12.3vw,25svh);line-height:.8}
.say>p{font-size:clamp(17px,1.55vw,27px);line-height:1.38;max-width:29ch;margin:min(5.6vw,9svh) 0 min(2.2vw,3.4svh)}
.mine{border-top:2px solid #f4fbe455;padding-top:min(1.6vw,2.4svh);display:flex;gap:22px;align-items:center;justify-content:space-between;max-width:560px}
#list{font-size:clamp(16px,1.4vw,24px);font-weight:620;line-height:1.25}
.mine .btn{white-space:nowrap}
.fridge{position:relative;width:calc(446*var(--u));margin-right:calc(292*var(--u));align-self:start;height:max-content;margin-top:calc(25*var(--u))}
.fridge:after{content:"";position:absolute;top:100%;left:0;right:0;height:calc(260*var(--u));margin-top:calc(5*var(--u));background:linear-gradient(90deg,#dfe9e0,#fdfaf0 12%);border-radius:calc(9*var(--u)) calc(9*var(--u)) 0 0}
.fridge:before{content:"";position:absolute;z-index:1;top:calc(100% + 27*var(--u));left:30%;width:40%;height:calc(11*var(--u));background:#b9ccc1;border-radius:20px}
.box{background:linear-gradient(#fff,#e9f8f4 9%,var(--ice) 60%,#c4e2da);border:calc(15*var(--u)) solid #fdfaf0;border-radius:calc(28*var(--u)) 0 0 0;padding:calc(20*var(--u)) calc(10*var(--u)) 0;box-shadow:inset 0 0 calc(40*var(--u)) #8fc7b8;position:relative}
.box:before{content:"";position:absolute;left:28%;right:28%;top:calc(6*var(--u));height:calc(9*var(--u));border-radius:20px;background:#fff;box-shadow:0 0 calc(34*var(--u)) calc(9*var(--u)) #fffef0}
.shelf{display:flex;align-items:flex-end;justify-content:space-evenly;height:calc(143*var(--u));border-bottom:calc(8*var(--u)) solid #9cc9bf;box-shadow:0 calc(5*var(--u)) calc(9*var(--u)) #4e8f7e3d}
.shelf:last-child{border-bottom:0;height:calc(152*var(--u));position:relative;padding-bottom:calc(14*var(--u))}
.shelf:last-child:after{content:"";position:absolute;inset:56% calc(-2*var(--u)) 0;background:#ffffff4d;border:calc(3*var(--u)) solid #fff;border-bottom:0;border-radius:calc(9*var(--u)) calc(9*var(--u)) 0 0;pointer-events:none}
.item{flex:none;width:calc(var(--w)*var(--u));position:relative}
.item svg,#thing svg,#things svg{width:100%;overflow:visible}
button.item{transition:transform .2s}
.hole path,.hole ellipse{fill:#ffffff80;stroke:#0b6844;stroke-width:3.4;stroke-dasharray:8 6}
.item em{position:absolute;z-index:2;left:50%;top:54%;transform:translate(-50%,-50%);background:var(--dark);color:#fff;border-radius:40px;font:660 clamp(12px,calc(14*var(--u)),19px)/1 Geist;padding:.5em .72em;white-space:nowrap}
button.item:hover em{background:var(--accent);color:var(--dark)}
button.item[aria-pressed=true] em{background:var(--accent);color:var(--dark);top:0}
.item[aria-pressed=true] .hole,.item[aria-pressed=false] .full{display:none}
.door{position:absolute;left:100%;top:0;bottom:0;width:calc(400*var(--u));transform-origin:left;transform:perspective(calc(4400*var(--u))) rotateY(-44deg);background:linear-gradient(90deg,#c9e4dc,#f0faf6 30%,#fff);border:calc(15*var(--u)) solid #fdfaf0;border-left-width:calc(9*var(--u));border-radius:0 calc(28*var(--u)) calc(12*var(--u)) 0;padding-top:calc(24*var(--u));box-shadow:inset 0 0 calc(30*var(--u)) #a5cfc3}
.door .shelf{border-bottom-color:#b8d9d0;padding-bottom:0}.door .shelf:last-child{border-bottom:calc(8*var(--u)) solid #b8d9d0;padding:0}.door .shelf:last-child:after{display:none}
.door .shelf:after{content:"";position:absolute;left:0;right:0;height:calc(38*var(--u));background:#ffffff85;border-top:calc(4*var(--u)) solid #fff}
.shifts,.rules{padding:min(1.4vw,2svh) 4vw 3vw}
h2{font-size:min(8.6vw,15.6svh);line-height:.95}
#tally{font-size:clamp(17px,1.6vw,28px);font-weight:600;text-align:right;line-height:1.25;max-width:22ch}
#rows{margin-top:min(1.8vw,3svh)}
#rows article{display:grid;grid-template-columns:23% 1fr auto;gap:2vw;align-items:center;border-top:2px solid #f4fbe45c;padding:min(1.05vw,1.75svh) 0;min-height:min(8.6vw,14.4svh)}
#rows strong{font-size:min(6vw,10.6svh);line-height:.95;letter-spacing:-.05em}
#rows p{font-size:clamp(18px,1.85vw,32px);line-height:1.2;font-weight:560}
#rows small{display:block;font-size:.72em;font-weight:500;margin-top:.4em}
#rows span{font-weight:620;font-size:clamp(16px,1.35vw,23px);padding-right:1.35em}
#rows .you{color:var(--accent)}#rows .you button{background:var(--dark);color:var(--accent)}
.rules{display:grid;grid-template-columns:1fr 1.02fr;gap:5vw;align-items:center;min-height:calc(100svh - clamp(64px,6vw,98px))}
#things{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:min(2.2vw,3.4svh)}
#things button{background:#ffffff1f;border-radius:3px;padding:12px 8px 10px;display:grid;justify-items:center;align-content:end;gap:9px;font-weight:600;font-size:clamp(14px,1.1vw,19px);line-height:1.1;height:min(11.6vw,20.4svh)}
#things svg{width:auto;height:min(6vw,10.6svh);max-width:92%}
#things button:hover{background:#ffffff38}
#things [aria-pressed=true]{background:var(--ice);color:var(--dark)}
.reply{text-align:center}
#thing{height:min(20vw,35svh);display:flex;align-items:flex-end;justify-content:center}
#thing svg{height:100%;width:auto;max-width:100%}
.glass{height:min(1vw,14px);background:#a9d6cb;border-radius:3px;box-shadow:0 1.1vw 0 #084b32}
#answer{margin-top:min(3.4vw,5svh);font-size:clamp(18px,1.85vw,32px);line-height:1.25;font-weight:560;text-wrap:balance}
#answer b{display:block;font-size:min(8.6vw,15.4svh);line-height:.9;margin-bottom:.12em;color:var(--accent)}#answer.no b{color:#ffb39b}
@media(prefers-reduced-motion:no-preference){.item[aria-pressed=true] .full{animation:drop .4s cubic-bezier(.3,1.5,.5,1)}@keyframes drop{from{transform:translateY(-22%);opacity:0}}.door{animation:swing .9s cubic-bezier(.2,.8,.2,1)}@keyframes swing{from{transform:perspective(calc(4400*var(--u))) rotateY(-100deg)}}}
@media(max-width:760px) and (orientation:portrait){
 header{height:60px;padding:0 5vw}nav{gap:15px}nav button{font-size:14px}
 .open{--u:min(.2vw,.107svh);display:flex;flex-direction:column;gap:14px;height:auto;min-height:0;padding:0 0 0;overflow:hidden;align-items:center}
 .say{padding:min(12px,1.4svh) 5vw 0;align-self:stretch}h1{font-size:min(18.4vw,12svh);line-height:.9}.say>p{margin:min(6vw,3.4svh) 0 11px;font-size:clamp(15px,4.05vw,24px);max-width:none}
 .mine{padding-top:9px;gap:12px;max-width:none}#list{font-size:clamp(15px,4.1vw,24px)}.mine .btn{padding:.62em 1.1em;font-size:15px}
 .fridge{margin:calc(8*var(--u)) 0 0;align-self:center}.box{border-radius:calc(28*var(--u)) calc(28*var(--u)) 0 0}.door{display:none}.open{padding-bottom:calc(150*var(--u))}
 .shifts,.rules{padding:8px 5vw 26px}h2{font-size:min(16.4vw,10svh)}.shifts .row{display:block}#tally{text-align:left;max-width:none;margin-top:8px}
 #rows article{grid-template-columns:1fr auto;gap:3px 12px;padding:min(15px,1.8svh) 0;min-height:0}#rows strong{font-size:min(14vw,8.4svh)}#rows p{grid-column:1/-1;grid-row:2;font-size:clamp(17px,4.7vw,28px)}#rows span{padding:0}#rows .btn{font-size:15px}
 .rules{display:flex;flex-direction:column;align-items:stretch;gap:20px;min-height:0}#things{gap:6px;margin-top:12px}#things button{height:auto;padding:9px 3px 8px;font-size:13px;gap:7px}#things svg{height:min(12vw,6.4svh)}
 .reply{padding-top:4px}#thing{height:min(34vw,17svh)}.glass{height:8px}#answer{margin-top:18px;font-size:clamp(17px,4.7vw,28px);min-height:6.4em}#answer b{font-size:min(19vw,11svh)}
}
@media(max-width:374px){nav{gap:10px}nav button{font-size:13px}.logo{font-size:17px}}
@media(orientation:landscape) and (max-height:480px){.open{min-height:330px}.open h1{font-size:min(11vw,21svh)}.say>p{font-size:14px;margin:26px 0 8px}#list{font-size:14px}.mine .btn{font-size:14px;padding:.5em 1em}#things button{height:86px;font-size:12px;padding:6px 4px;gap:4px}#things svg{height:40px}#rows strong{font-size:44px}#rows article{min-height:70px}}`,
  setup:({$,all})=>{
    // Width, height, outline and drawing. The outline is also the dashed shape.
    const goods={
      milk:[64,118,'M6 118V40L17 16V4H47V16L58 40V118Z','<path d="M6 118V40L17 16V4H47V16L58 40V118Z" fill="#fff"/><path d="M17 16H47L58 40H6Z" fill="#d6e4f4"/><path d="M17 4H47V16H17Z" fill="#b8cde8"/><path d="M6 60H58V96H6Z" fill="#2c66d8"/><circle cx="32" cy="78" r="11" fill="#fff"/><path d="M47 40H58V118H47Z" fill="#0b2a5a1f"/>'],
      eggs:[122,56,'M4 56L10 28C14 3 32 3 36 27C40 3 58 3 61 27C64 3 82 3 86 27C90 3 108 3 112 28L118 56Z','<g fill="#eebd8d"><ellipse cx="23" cy="25" rx="12.5" ry="19"/><ellipse cx="48.5" cy="25" rx="12.5" ry="19" fill="#f7d9b6"/><ellipse cx="74" cy="25" rx="12.5" ry="19"/><ellipse cx="99" cy="25" rx="12.5" ry="19" fill="#f7d9b6"/></g><path d="M4 56L9 25C16 37 30 37 36 26C42 37 55 37 61 26C67 37 80 37 86 26C92 37 106 37 113 25L118 56Z" fill="#7d8f95"/><path d="M6 46H116L118 56H4Z" fill="#65777d"/>'],
      bread:[126,72,'M8 72V36C-6 12 24 1 40 4H90C114 1 134 14 118 36V72Z','<path d="M30 72V4H90C114 1 134 14 118 36V72Z" fill="#b96a2b"/><path d="M66 6C76 14 78 24 74 34M88 6C98 14 100 24 96 34" stroke="#8c4a18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 72V36C-6 12 22 3 35 3S76 12 62 36V72Z" fill="#a85b20"/><path d="M14 67V34C3 15 24 9 35 9S67 15 56 34V67Z" fill="#f6dba9"/>'],
      apples:[122,68,'','<g><path d="M28 24C16 14 2 24 4 42C6 58 18 70 28 65C38 70 50 58 52 42C54 24 40 14 28 24Z" fill="#d42f2b"/><path d="M94 24C82 14 68 24 70 42C72 58 84 70 94 65C104 70 116 58 118 42C120 24 106 14 94 24Z" fill="#e2572f"/><path d="M61 22C49 12 35 22 37 42C39 58 51 70 61 65C71 70 83 58 85 42C87 22 73 12 61 22Z" fill="#8fbf3a"/><path d="M61 22C60 14 63 7 68 3M28 24C27 17 30 11 34 8M94 24C93 17 96 11 100 8" stroke="#4b2a12" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M46 34C44 40 44 46 46 50M13 36C11 42 11 46 13 50M79 36C77 42 77 46 79 50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/></g>'],
      cheese:[94,60,'','<path d="M2 60V36L70 5C85 9 92 21 92 36V60Z" fill="#f2ab1f"/><path d="M2 36L70 5C85 9 92 21 92 36Z" fill="#ffd45c"/><ellipse cx="26" cy="49" rx="8" ry="6" fill="#c9820c"/><ellipse cx="58" cy="46" rx="6" ry="5" fill="#c9820c"/><ellipse cx="78" cy="53" rx="5" ry="4" fill="#c9820c"/>'],
      jar:[58,80,'','<path d="M7 26C3 30 3 34 3 38V72C3 78 6 80 12 80H46C52 80 55 78 55 72V38C55 34 55 30 51 26Z" fill="#a9122c"/><path d="M7 26C3 30 3 34 3 38V46H55V38C55 34 55 30 51 26Z" fill="#d9e9e4" opacity=".7"/><path d="M6 7H52V24H6Z" fill="#f4f0e2"/><path d="M6 7H52V24H6Z" fill="none" stroke="#c9382e" stroke-width="4" stroke-dasharray="6 6"/><path d="M10 48H48V69H10Z" fill="#fff6df"/><path d="M17 58H41" stroke="#a9122c" stroke-width="4"/>'],
      yog:[100,54,'','<g id="y"><path d="M4 10H46L41 54H9Z" fill="#fff"/><path d="M5 22H45L42 42H8Z" fill="#c564c8"/><path d="M1 6H49V12H1Z" fill="#a9b7bd"/></g><path d="M54 10H96L91 54H59Z" fill="#fff"/><path d="M55 22H95L92 42H58Z" fill="#f08a2c"/><path d="M51 6H99V12H51Z" fill="#a9b7bd"/>'],
      greens:[104,84,'','<g fill="#3f9a3c"><circle cx="24" cy="54" r="22"/><circle cx="80" cy="54" r="22"/><circle cx="52" cy="30" r="27"/></g><g fill="#6fbf4a"><circle cx="36" cy="58" r="22"/><circle cx="68" cy="58" r="22"/><circle cx="52" cy="42" r="21"/></g><path d="M52 82C50 62 51 48 52 30M52 66C42 60 34 54 28 44M52 66C62 60 70 54 76 44" stroke="#e4f6c4" stroke-width="4.4" fill="none" stroke-linecap="round"/>'],
      carrots:[132,72,'','<g fill="#ee7424"><path d="M38 60C36 50 46 47 54 48L126 64L54 72C44 72 40 68 38 60Z"/><path d="M34 40C33 29 44 27 52 29L118 48L50 53C41 53 35 49 34 40Z" fill="#fb8d36"/><path d="M42 21C42 11 52 9 60 12L112 34L57 35C48 34 42 30 42 21Z"/></g><path d="M66 50L64 56M84 54L82 60M62 32L60 40M80 38L78 45M70 16L68 23" stroke="#b9500f" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="#3c8f3a" stroke-width="5.4" stroke-linecap="round"><path d="M38 60C26 62 16 66 6 64M38 59C26 56 18 52 8 52M34 40C24 42 14 42 4 38M34 38C26 34 18 30 8 28M42 20C32 20 24 18 14 12M43 18C36 12 32 8 28 3"/></g>'],
      juice:[48,122,'','<path d="M14 30C14 40 3 42 3 56V114C3 120 6 122 12 122H36C42 122 45 120 45 114V56C45 42 34 40 34 30V16H14Z" fill="#ff9d2e"/><path d="M14 30C14 40 3 42 3 56V62H45V56C45 42 34 40 34 30V16H14Z" fill="#ffd9a1"/><path d="M11 3H37V17H11Z" fill="#2f7d46"/><circle cx="24" cy="88" r="15" fill="#fff3d6"/><circle cx="24" cy="88" r="9" fill="#ff7a1a"/>'],
      tin:[64,78,'','<path d="M3 11V69C3 75 16 78 32 78S61 75 61 69V11Z" fill="#c8d2d4"/><path d="M3 20V60C14 67 50 67 61 60V20C50 27 14 27 3 20Z" fill="#d5352b"/><ellipse cx="32" cy="11" rx="29" ry="8.5" fill="#eef3f3"/><ellipse cx="32" cy="11" rx="22" ry="5.4" fill="none" stroke="#a7b4b7" stroke-width="2"/><circle cx="32" cy="45" r="13" fill="#fff3d6"/><circle cx="32" cy="46" r="8.4" fill="#d5352b"/>'],
      tub:[98,60,'','<path d="M7 18H91L85 56C84 59 82 60 79 60H19C16 60 14 59 13 56Z" fill="#cfe6f5"/><path d="M10 32H88L85 56C84 59 82 60 79 60H19C16 60 14 59 13 56Z" fill="#c9702a"/><path d="M2 6H96V19H2Z" fill="#4e79c9"/><path d="M30 34H68V50H30Z" fill="#fff"/><path d="M36 42H62" stroke="#c9702a" stroke-width="3.6"/>'],
      meat:[118,46,'','<path d="M2 22H116L108 42C107 45 105 46 102 46H16C13 46 11 45 10 42Z" fill="#23282b"/><path d="M12 24C10 8 32 2 50 8C70 0 104 4 106 24Z" fill="#d9484b"/><path d="M24 18C36 10 44 20 56 14C68 8 78 20 94 14" stroke="#ffc9c2" stroke-width="5" fill="none" stroke-linecap="round"/>']
    }
    const draw=(name,gap)=>{
      const [w,h,outline,art]=goods[name]
      const hole=outline?'<path d="'+outline+'"/>':'<path d="M28 24C16 14 2 24 4 42C6 58 18 70 28 65C38 70 50 58 52 42C54 24 40 14 28 24Z"/><path d="M94 24C82 14 68 24 70 42C72 58 84 70 94 65C104 70 116 58 118 42C120 24 106 14 94 24Z"/><path d="M61 22C49 12 35 22 37 42C39 58 51 70 61 65C71 70 83 58 85 42C87 22 73 12 61 22Z"/>'
      return '<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+(gap?'<g class="hole">'+hole+'</g>':'')+'<g class="full">'+art+'</g></svg>'
    }
    const words={milk:'milk',eggs:'eggs',bread:'bread',apples:'apples'}
    const join=list=>list.length<2?list.join(''):list.slice(0,-1).join(', ')+' and '+list.at(-1)
    const bring=new Set(),mine=new Set()
    function sync(){
      const names=[...bring].map(k=>words[k])
      $('#list').textContent=names.length?'You will bring '+join(names)+'.':'Four things are missing. Tap one you can bring.'
      const jobs=mine.size?mine.size+(mine.size===1?' shift':' shifts'):''
      $('#tally').textContent=jobs||names.length?'You have '+join([jobs,names.length?join(names)+' to bring':''].filter(Boolean))+'.':'Two shifts are free. Each one takes 20 minutes.'
    }
    const shelf=(items,door)=>{
      const row=document.createElement('div');row.className='shelf'
      for(const entry of items){
        const gap=entry[0]==='+',name=gap?entry.slice(1):entry
        const el=document.createElement(gap?'button':'div')
        el.className='item';el.style.setProperty('--w',goods[name][0]);el.innerHTML=draw(name,gap)
        if(gap){
          const tag=document.createElement('em');tag.textContent=words[name];el.append(tag)
          el.setAttribute('aria-pressed','false');el.setAttribute('aria-label','Bring '+words[name])
          el.onclick=()=>{
            if(bring.has(name))bring.delete(name);else bring.add(name)
            el.setAttribute('aria-pressed',String(bring.has(name)))
            tag.textContent=bring.has(name)?'You':words[name];sync()
          }
        }
        row.append(el)
      }
      $(door?'#door':'#shelves').append(row)
    }
    shelf(['yog','+milk','juice','jar','milk']);shelf(['+eggs','cheese','tub']);shelf(['bread','tin','tin','+bread']);shelf(['greens','carrots','+apples'])
    shelf(['juice','milk','jar'],true);shelf(['jar','tin','jar'],true);shelf(['milk','juice','juice'],true);shelf(['tin','jar'],true)

    const shifts=[['07:30','Check the dates','Wipe the shelves and clear anything past its date.','Ana'],['12:15','Collect the bread','The baker on the corner puts a crate aside.',''],['18:00','Sort the veg box','Split it into bags that one person can carry.','Joel'],['21:30','Last look','Refill the bags and note what has run out.','']]
    shifts.forEach(([time,job,note,who],i)=>{
      const row=document.createElement('article')
      row.innerHTML='<strong>'+time+'</strong><p>'+job+'<small>'+note+'</small></p>'
      if(who){const name=document.createElement('span');name.textContent=who;row.append(name)}
      else{
        const b=document.createElement('button');b.className='btn';b.textContent='I can do it';b.setAttribute('aria-pressed','false')
        b.onclick=()=>{
          if(mine.has(i))mine.delete(i);else mine.add(i)
          const on=mine.has(i);row.classList.toggle('you',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'You have it':'I can do it';sync()
        }
        row.append(b)
      }
      $('#rows').append(row)
    })

    const rules=[['apples','Fruit',1,'Whole fruit and veg can go straight in the drawer.'],['milk','Sealed milk',1,'It needs to be unopened and inside its date.'],['tub','Leftovers',0,'We cannot tell how home cooking was cooled or stored.'],['eggs','Eggs',1,'Keep them in the box so people can read the date.'],['meat','Raw meat',0,'It can drip onto food that nobody will cook.'],['bread','Bread',1,'Bag it and write the day on the bag.'],['jar','An open jar',0,'Sealed jars are welcome. Open ones have to go home.'],['juice','Juice',1,'Any size is fine while the cap is sealed.']]
    function rule(i){
      const [key,name,yes,why]=rules[i]
      all('#things button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
      $('#thing').innerHTML=draw(key)
      const answer=$('#answer'),big=document.createElement('b')
      big.textContent=yes?'Yes.':'No.';answer.className=yes?'':'no'
      answer.replaceChildren(big,why)
    }
    rules.forEach(([key,name],i)=>{
      const b=document.createElement('button');b.innerHTML=draw(key)
      b.append(name);b.onclick=()=>rule(i);$('#things').append(b)
    })
    sync();rule(2)
  }
})
