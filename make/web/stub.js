siteKit.add({
  id:'stub',name:'Stub',category:'Finance',type:'Archivo Extra Condensed and Courier Prime',palette:['#2238d6','#ffffff','#ffe14a'],images:[],fonts:['tall','slip'],
  about:'Stub prints your spending as a receipt. See where March went and how long it takes to save for the next thing.',
  why:'Print a month of spending as a receipt. A longer month needs a longer piece of paper.',
  method:'Let one familiar object carry the numbers. Use a highlighter to mark a category on the receipt, then hang six receipts side by side so their length becomes the chart. Work out every total from the printed lines.',
  tags:'finance money budget bank banking fintech payment spending saving invest accounting personal app product chart data receipt blue bold calculator',
  views:[
    ['The receipt','Let a visitor highlight a category on a real list before you explain the product.'],
    ['Six months','Hang the receipts from one line. Set each length by the amount spent, so the longest month stands out.'],
    ['Save up','Change three habits and print the result. Show the number of months instead of a percentage.']
  ],
  html:`
<header><button class="logo" data-go="0">STUB</button><nav><button data-tab data-go="0">March</button><button data-tab data-go="1">Six months</button><button data-tab data-go="2">Save up</button></nav></header>
<main>
<section data-view class="march">
 <div class="lead"><h1>Where did<br>March go?</h1><div class="chips" data-chips></div><p id="share" aria-live="polite"></p></div>
 <div class="paper"><div class="slip" id="receipt"></div></div>
</section>
<section data-view class="months" hidden>
 <div class="lead"><h2>December<br>ran long.</h2><div class="chips" data-chips></div><p id="range" aria-live="polite"></p></div>
 <div id="line"></div>
</section>
<section data-view class="save" hidden>
 <div class="lead"><h2>Save for</h2><div class="chips" id="goals"></div><div id="cuts"></div></div>
 <div class="paper"><div class="slip" id="plan" aria-live="polite"></div></div>
</section>
</main>`,
  css:`
body{--slip:#fdfdf7;--print:#1d212c;overflow-x:hidden}
header{justify-content:flex-start;gap:4.4vw;height:clamp(64px,6vw,98px);padding:0 4vw;position:relative;z-index:2}
.logo,h1,h2{font-family:"Archivo Tall";font-weight:900;text-transform:uppercase;line-height:.84;letter-spacing:-.012em}
.logo{font-size:clamp(34px,3.2vw,54px);background:var(--accent);color:var(--print);padding:.1em .22em .06em;min-height:44px}
nav button{font-weight:600}
section{padding:0 4vw}
.march,.save{display:grid;grid-template-columns:1fr minmax(270px,31vw);gap:5vw;min-height:calc(100svh - clamp(64px,6vw,98px));align-items:start}
.lead{padding-top:min(5vw,8.4svh)}
h1{font-size:min(12.1vw,27.5svh);white-space:nowrap}
h2{font-size:min(9.6vw,17.6svh)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:min(3vw,4.8svh) 0 min(1.7vw,2.6svh)}
.chips button{border:2px solid #fff;padding:9px 19px 8px;font-weight:640;font-size:clamp(16px,1.35vw,24px);min-height:44px}
.chips button:hover{background:#ffffff29}
.chips [aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--print)}
#share,#range{font-size:clamp(20px,2vw,36px);line-height:1.22;text-wrap:balance;font-weight:540;max-width:24ch;min-height:2.5em}
.paper{filter:drop-shadow(0 1.1vw 0 #101f93);position:relative;z-index:3;margin-top:calc(clamp(64px,6vw,98px)*-1)}
.slip{background:var(--slip);color:var(--print);font:700 clamp(15px,min(1.24vw,2.15svh),23px)/1.62 "Courier Prime","Courier New",monospace;letter-spacing:-.02em;padding:min(2.4vw,3.4svh) 1.7vw 3.6vw;--tooth:15px;mask:linear-gradient(#000 0 0) top/100% calc(100% - var(--tooth)) no-repeat,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/calc(var(--tooth)*2) var(--tooth) repeat-x}
.slip :is(h2,h3){font:900 2.5em/.9 "Archivo Tall";text-transform:uppercase;letter-spacing:0}
.slip .row{justify-content:space-between;gap:10px}
.slip hr{border:0;border-top:2px dashed #1d212c;margin:.55em 0}
.item{display:grid;grid-template-columns:2.2em 1fr auto;position:relative;isolation:isolate;padding:0 .3em;margin:0 -.3em}
.item:before{content:"";position:absolute;z-index:-1;inset:.1em 0 .16em;background:var(--accent);transform:skewX(-9deg) scaleX(0);transform-origin:left;transition:transform .32s cubic-bezier(.3,.8,.4,1);transition-delay:calc(var(--n)*22ms)}
.item.on:before{transform:skewX(-9deg)}
.total{font-size:1.32em;line-height:1.5}
.bars{height:2.5em;margin-top:.6em;background:repeating-linear-gradient(90deg,#1d212c 0 3px,#0000 3px 5px,#1d212c 5px 6px,#0000 6px 10px,#1d212c 10px 14px,#0000 14px 17px,#1d212c 17px 18px,#0000 18px 21px)}
.months{display:grid;grid-template-columns:30vw 1fr;gap:4vw;align-items:start}.months h2{font-size:min(7.8vw,17.6svh)}
#line{display:grid;grid-template-columns:repeat(6,1fr);gap:1.15vw;align-items:start;border-top:7px solid #101f93}
#line .paper{margin:0;z-index:0;filter:drop-shadow(0 .6vw 0 #101f93)}
#line .slip{padding:0 0 calc(var(--tooth) + 3px);--tooth:9px;font-size:clamp(12px,min(1.2vw,2.1svh),22px);line-height:1.1}
#line .slip div{height:calc(var(--v)*var(--unit));padding:.36em .5em;border-bottom:2px dashed #1d212c66;transition:background .25s;display:flex;justify-content:space-between;overflow:hidden}
#line .slip .on{background:var(--accent)}#line .slip .thin span{display:none}
#line .slip p{padding:.62em .5em .3em;font-weight:700}
#line .slip strong{display:block;font:900 2.05em/.9 "Archivo Tall";letter-spacing:0}
#line{--unit:min(.0265vw,.0455svh)}
.save h2+.chips{margin:min(1.7vw,2.6svh) 0 min(3vw,4.4svh)}
#cuts label{display:grid;grid-template-columns:1fr auto;gap:2px 20px;font-size:clamp(18px,1.6vw,28px);font-weight:600;margin-bottom:min(1.9vw,2.8svh);max-width:760px}
#cuts output{font-family:"Courier Prime";font-weight:700;letter-spacing:-.03em}
#cuts input{grid-column:1/-1;appearance:none;width:100%;height:44px;margin:0;background:linear-gradient(#0000 38%,#101f93 38% 62%,#0000 62%);cursor:grab;--p:50%}
#cuts input::-webkit-slider-runnable-track{height:30px;background:linear-gradient(90deg,var(--accent) var(--p),#0000 var(--p));transform:skewX(-9deg)}
#cuts input::-webkit-slider-thumb{appearance:none;width:15px;height:44px;margin-top:-7px;background:#fff;border:0}
#cuts input::-moz-range-progress{height:26px;background:var(--accent)}#cuts input::-moz-range-thumb{width:15px;height:42px;border:0;border-radius:0;background:#fff}
#plan{padding-top:min(3vw,4.4svh)}
#plan strong{display:block;font:900 min(15vw,27svh)/.8 "Archivo Tall";letter-spacing:-.02em;margin:.09em 0 .03em}
#plan .holes{display:flex;flex-wrap:wrap;gap:6px;margin:.9em 0 .4em}
#plan .holes i{width:1.45em;height:1.45em;border:2.5px solid #1d212c;border-radius:50%}
#plan .holes i:first-child{background:#1d212c}
@media(prefers-reduced-motion:no-preference){.march .paper,#line .paper{animation:print .7s cubic-bezier(.2,.8,.3,1) both;animation-delay:calc(var(--n,0)*60ms)}@keyframes print{from{transform:translateY(-105%)}}#line{overflow:clip;overflow-clip-margin:20px}}
@media(max-width:900px) and (orientation:portrait){
 header{height:62px;justify-content:space-between;padding:0 5vw}nav{gap:15px}nav button{font-size:14px}
 section{padding:0 5vw}.march,.save,.months{display:block;min-height:0}.lead{padding-top:min(18px,2.4svh)}
 h1{font-size:min(20.6vw,14.6svh)}h2,.months h2{font-size:min(22vw,13svh)}#goals{gap:4px}#goals button{padding:8px 8px 7px;font-size:14px}
 .chips{gap:6px;margin:14px 0 12px}.chips button{padding:8px 13px 7px;font-size:15px}
 #share,#range{font-size:clamp(18px,4.9vw,30px);max-width:none;min-height:2.44em}
 .paper{margin:16px 2vw 34px;filter:drop-shadow(0 8px 0 #101f93)}.slip{font-size:clamp(14px,3.95vw,22px);line-height:1.56;padding:18px 18px 34px}
 #line{gap:1.5vw;margin-top:10px;--unit:min(.071vw,.0325svh);padding-bottom:26px}
 #line .slip{font-size:clamp(11px,3.05vw,19px)}#line .slip div{padding:.34em .32em;display:block}#line .slip p{padding:.5em .32em .2em}#line .slip div span:first-child{display:none}#line .slip strong{font-size:1.72em}
 #cuts label{margin-bottom:9px;font-size:17px}.save h2+.chips{margin:10px 0 16px}
 #plan{padding-top:16px}#plan strong{font-size:min(36vw,17svh)}#plan .holes{margin:.5em 0 .2em}
}
@media(max-width:359px){nav{gap:11px}nav button{font-size:13px}.logo{font-size:29px}}
@media(orientation:landscape) and (max-height:480px){.lead{padding-top:16px}.chips{margin:12px 0 10px}.chips button{padding:5px 13px;font-size:15px;min-height:38px}#share,#range{font-size:16px}.months{grid-template-columns:32vw 1fr}#cuts label{margin-bottom:0;font-size:15px}}`,
  setup:({$,all})=>{
    const names=['Home','Food','Travel','Fun']
    const lines=[[2,'Rent share',0,640],[3,'Grocer',1,48.2],[5,'Metro pass',2,72],[6,'Noodle bar',1,18.5],[8,'Phone',0,22],[9,'Cinema',3,15],[12,'Grocer',1,53.75],[14,'Taxi',2,24.3],[15,'Climbing',3,35],[18,'Power, water',0,61.4],[20,'Grocer',1,41.1],[21,'Concert',3,58],[24,'Train home',2,36],[27,'Grocer',1,39.95],[29,'Birthday gift',3,30]]
    const cash=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
    const sum=list=>list.reduce((a,b)=>a+b,0)
    const total=sum(lines.map(l=>l[3]))
    const spent=names.map((_,c)=>sum(lines.filter(l=>l[2]===c).map(l=>l[3])))
    const months=[['Oct',[720,214,96,58]],['Nov',[724,226,88,104]],['Dec',[731,316,240,323]],['Jan',[742,174,70,34]],['Feb',[748,239,101,148]],['Mar',spent]]
    const long={Oct:'October',Nov:'November',Dec:'December',Jan:'January',Feb:'February',Mar:'March'}
    const box=(tag,cls,html='')=>{const el=document.createElement(tag);el.className=cls;el.innerHTML=html;return el}

    const slip=$('#receipt')
    slip.append(box('div','row','<h2>March</h2><span>'+lines.length+' payments</span>'),box('hr',''))
    lines.forEach(([day,what,c,amount],i)=>{
      const row=box('div','item','<span>'+String(day).padStart(2,'0')+'</span><span>'+what+'</span><span>'+cash(amount)+'</span>')
      row.dataset.c=c;row.style.setProperty('--n',i);slip.append(row)
    })
    slip.append(box('hr',''),box('div','row total','<span>TOTAL</span><span>'+cash(total)+'</span>'),box('div','bars'))
    slip.lastChild.setAttribute('aria-hidden','true')

    months.forEach(([name,parts],m)=>{
      const paper=box('div','paper'),sheet=box('div','slip')
      paper.style.setProperty('--n',m)
      parts.forEach((v,c)=>{
        const part=box('div','','<span>'+names[c]+'</span><span>'+Math.round(v)+'</span>')
        part.dataset.c=c;part.style.setProperty('--v',v);sheet.append(part)
        if(v<85)part.classList.add('thin')
      })
      sheet.append(box('p','',name+'<strong>'+Math.round(sum(parts)).toLocaleString('en-US')+'</strong>'))
      paper.append(sheet);$('#line').append(paper)
    })
    function mark(c){
      all('[data-c]').forEach(el=>el.classList.toggle('on',+el.dataset.c===c))
      all('[data-chips]').forEach(set=>[...set.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===c))))
      $('#share').textContent=names[c]+' took $'+cash(spent[c])+'. That is '+Math.round(spent[c]/total*100)+'% of the month.'
      const ranked=[...months].sort((a,b)=>b[1][c]-a[1][c]),top=ranked[0],low=ranked.at(-1)
      $('#range').textContent=names[c]+' was highest in '+long[top[0]]+' at $'+Math.round(top[1][c])+' and lowest in '+long[low[0]]+' at $'+Math.round(low[1][c])+'.'
    }
    for(const set of all('[data-chips]'))names.forEach((name,c)=>{
      const b=box('button','',name);b.onclick=()=>mark(c);set.append(b)
    })
    mark(1)

    const goals=[['Bike',900],['Laptop',1100],['Trip',1400]],cuts=[['Eating out',30,80],['Taxis',20,60],['Concerts',25,60]]
    let goal=0
    function plan(){
      const [name,price]=goals[goal],values=all('#cuts input').map(el=>+el.value),each=sum(values)
      all('#goals button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===goal)))
      all('#cuts label').forEach((el,i)=>{
        el.querySelector('output').textContent='$'+values[i]+' less'
        el.querySelector('input').style.setProperty('--p',values[i]/cuts[i][2]*100+'%')
      })
      const wait=each?Math.ceil(price/each):0
      $('#plan').innerHTML='<h3>'+name+'</h3><hr>'+cuts.map(([what],i)=>'<div class="row"><span>'+what+'</span><span>'+cash(values[i])+'</span></div>').join('')+
        '<hr><div class="row"><span>Each month</span><span>'+cash(each)+'</span></div><div class="row"><span>Price</span><span>'+cash(price)+'</span></div><hr>'+
        '<strong>'+(wait||'?')+'</strong><span>'+(wait===1?'month to go':wait?'months to go':'Move a slider to begin')+'</span>'+
        '<div class="holes" aria-hidden="true">'+'<i></i>'.repeat(Math.min(wait,24))+'</div>'
    }
    goals.forEach(([name,price],i)=>{
      const b=box('button','','a '+name.toLowerCase()+', $'+price.toLocaleString('en-US'));b.onclick=()=>{goal=i;plan()};$('#goals').append(b)
    })
    cuts.forEach(([name,start,max],i)=>{
      const label=box('label','','<span>'+name+'</span><output></output>'),input=document.createElement('input')
      Object.assign(input,{type:'range',min:0,max,step:5,value:start,id:'cut-'+i});input.oninput=plan;label.htmlFor=input.id
      label.append(input);$('#cuts').append(label)
    })
    plan()
  }
})
