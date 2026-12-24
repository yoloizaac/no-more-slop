siteKit.add({
  id:'offset',name:'Offset Festival',category:'Events',type:'Dela Gothic One and Geist Mono',fonts:['festival'],
  palette:['#e3ff45','#11110d','#3736ff'],images:[],inverse:[2],
  about:'Offset is a weekend of sound and code in Singapore on 7 and 8 September. See the lineup and keep your own list of sets.',
  why:'Turn a festival poster into a timetable that visitors can mark up.',
  method:'Use the headline and one custom mark to carry the identity. Keep the schedule on a strict grid, align start times and let visitors mark a set without leaving the lineup.',
  tags:'festival poster brutalist kinetic type rave schedule music conference event acid bright graphic',
  views:[
    ['Poster','Let a coil of ink occupy the space under the name. Keep dates and location in a separate band.'],
    ['Lineup','Offer a single filter for each day with time, artist and room on the same row.'],
    ['My sets','Build a personal running order. Let a visitor remove any set or return to the full bill.']
  ],
  html:`
<header><button class="logo" data-go="0">✳ &nbsp;OFF/SET</button>
<nav><button data-tab data-go="0">Poster</button><button data-tab data-go="1">Lineup</button><button data-tab data-go="2">My sets (<span id="total">2</span>)</button></nav></header>
<main>
<section class="poster" data-view>
 <h1>Off<span>/</span>set</h1>
 <div id="edition" class="mono">07 + 08 <br>September</div>
 <svg class="coil" viewBox="-420 -280 840 560" aria-label="A twisted loop drawn in concentric bands"></svg>
 <div class="foot"><p>A weekend of<br>sound and code</p><button class="enter" data-go="1">Lineup ↗</button><p>South Yard<br>Singapore</p></div>
</section>
<section data-view class="bill" hidden>
 <div class="row space"><h2>Lineup</h2><div class="row switch"><button aria-pressed="true">07 Sep</button><button aria-pressed="false">08 Sep</button></div></div>
 <div id="schedule"></div>
</section>
<section data-view class="bill saved" hidden>
 <h2>My sets<span>.</span></h2><div id="mine"></div>
 <p class="mono" id="note"></p>
 <button data-go="1" class="enter">Edit lineup ↗</button>
</section></main>`,
  css:`
body{font-weight:570}
header{padding:0 3.6vw;height:clamp(73px,6vw,102px);border-bottom:2px solid}
.logo{font-family:"Dela Gothic One",Arial,sans-serif;font-weight:400;font-size:clamp(18px,1.8vw,31px);letter-spacing:-.02em}
nav button{font-weight:640}
.poster{min-height:calc(100svh - clamp(73px,6vw,102px));position:relative;overflow:hidden;isolation:isolate}
h1,h2,.entry b,.foot p{font-family:"Dela Gothic One",Arial,sans-serif;font-weight:400}h1,h2{letter-spacing:-.045em;line-height:.9}
h1{font-size:21vw;margin:1.6vw 0 0 2.8vw;letter-spacing:-.06em}
h1 span{color:var(--accent);display:inline-block;transform:scale(.7,1.05);margin:0 -.037em}
#edition{font-size:1.59vw;letter-spacing:-.06em;line-height:1.05;text-align:right;position:absolute;top:3.5vw;right:3.6vw}
.coil{position:absolute;z-index:-1;width:62%;height:69%;top:31%;left:21%;transform:rotate(-9deg)}
.foot{display:flex;align-items:end;justify-content:space-between;position:absolute;bottom:6%;left:3.6vw;right:3.6vw}
.foot p{font-size:clamp(18px,2vw,40px);letter-spacing:-.03em;line-height:1.15}
.foot p:last-child{text-align:right}
.enter{padding:.74em 1.56em;border-radius:100px;background:var(--accent);color:white;font-weight:600;font-size:clamp(17px,1.75vw,29px);border:2px solid var(--paper)}
.enter:hover{background:var(--ink)}
.bill{padding:3vw 4vw 2vw}
h2{font-size:8.4vw;margin-bottom:3vw}
.switch{gap:4px;border:2px solid;padding:3px}
.switch button{min-height:46px;padding:9px 22px;font-size:clamp(16px,1.5vw,25px)}
.switch [aria-pressed=true]{background:var(--ink);color:var(--paper)}
.entry{width:100%;display:grid;grid-template-columns:20% 50% 23% 7%;padding:1vw 0;border-top:2px solid;text-align:left;align-items:center}
.entry:hover{color:var(--accent)}
.entry b{font-size:clamp(26px,2.7vw,58px);letter-spacing:-.03em}
.entry small{font-family:"Geist Mono";font-size:clamp(15px,1.3vw,26px)}
.entry i{border-radius:50%;border:1.5px solid;text-align:center;font:400 clamp(21px,2vw,36px)/1 Geist;width:1.96em;height:1.96em;display:grid;place-items:center;justify-self:end}
.entry[aria-pressed=true] i{background:var(--accent);color:white;border-color:var(--accent)}
body[data-screen="2"]{color:var(--paper);background:var(--ink)}
.saved h2 span{color:white}
.saved .entry:hover{color:white}
.saved .enter{margin-top:44px;background:var(--paper);color:var(--ink)}
#note{margin:21px 0;color:#ccc}
@media(max-width:690px){
 header{padding:0 4%}.logo{font-size:16px}nav{gap:12px}nav button{font-size:12px}
 .poster{min-height:max(600px,calc(100svh - 73px))}
 h1{font-size:28.4vw;margin:13svh 0 0 3.7vw}
 #edition{left:6%;right:auto;top:5%;font-size:20px;text-align:left}#edition br{display:none}
 .coil{width:114%;left:-7%;top:31%;height:45%}
 .foot{bottom:6%;flex-wrap:wrap;gap:36px 0;left:5%;right:5%}
 .foot p{font-size:4.6vw}.foot button{order:3;width:100%;font-size:21px}
 .bill{padding:8vw 5% 4vw}.bill>.row{display:block}
 h2{font-size:17.4vw;margin-bottom:31px}
 .switch{display:inline-flex;margin-bottom:30px}
 .entry{grid-template-columns:1fr 1fr auto;gap:5px 12px;padding:17px 0}
 .entry small{font-size:13px}.entry small:nth-of-type(2){text-align:right}
 .entry b{grid-column:1/3;grid-row:2;font-size:26px}.entry i{grid-column:3;grid-row:1/3}
}
@media(max-width:360px){.logo{font-size:14px}nav{gap:9px}nav button{font-size:11px}}
`,
  setup:({$,all})=>{
    for(let i=0;i<86;i++){
      const a=i/85*Math.PI*2,ell=document.createElementNS('http://www.w3.org/2000/svg','ellipse')
      const x=Math.cos(a)*243,y=Math.sin(2*a)*84
      for(const [k,v] of Object.entries({cx:x,cy:y,rx:77+48*(.5+.5*Math.cos(a)),ry:158,transform:'rotate('+(55*Math.sin(2*a+1))+' '+x+' '+y+')',fill:'none',stroke:'#13150c','stroke-width':4}))ell.setAttribute(k,v)
      $('.coil').append(ell)
    }
    const sets=[
      ['18:00','Open Circuit','South Hall'],['19:30','DJ Palm','Courtyard'],['21:00','Line Noise','South Hall'],['22:30','Room Tone','Courtyard'],['23:30','Low Current','South Hall'],
      ['16:30','Mira Low','South Hall'],['18:00','Sun Array','Courtyard'],['19:00','Ocean Pulse','South Hall'],['20:30','West Port','Courtyard'],['22:30','Fold Unit','South Hall']
    ]
    let day=0
    const picked=new Set([1,7])
    function row(i,personal){
      const [time,artist,room]=sets[i],on=picked.has(i)
      const b=document.createElement('button');b.className='entry'
      b.innerHTML='<small>'+(personal?(i<5?'07':'08')+' SEP / ':'')+time+'</small><b>'+artist+'</b><small>'+room+'</small><i>'+(personal?'−':on?'✓':'+')+'</i>'
      b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Remove ':'Add ')+artist+' at '+time)
      b.onclick=()=>{
        const focused=document.activeElement===b,box=b.parentElement,index=Array.from(box.children).indexOf(b)
        if(on)picked.delete(i);else picked.add(i)
        refresh()
        if(focused)(box.children[index]||box.lastElementChild||$('.saved .enter')).focus({preventScroll:true})
      }
      return b
    }
    function refresh(){
      $('#schedule').replaceChildren(...sets.slice(day*5,day*5+5).map((s,i)=>row(day*5+i,false)))
      $('#mine').replaceChildren(...[...picked].sort((a,b)=>a-b).map(i=>row(i,true)))
      $('#total').textContent=picked.size
      $('#note').textContent=picked.size?'Your running order for this visit.':'Choose a set from the lineup to add it here.'
      all('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',String(day===i)))
    }
    all('.switch button').forEach((b,i)=>b.onclick=()=>{day=i;refresh()})
    refresh()
  }
})
