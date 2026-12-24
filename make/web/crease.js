siteKit.add({
  id:'crease',name:'Crease Club',category:'Education',type:'Rowdies and Geist',fonts:['folded'],palette:['#ffcb2e','#1a1845','#2557ea'],images:[],
  about:'Crease Club teaches fractions with one sheet of paper. Fold it, shade it and check your answer.',
  why:'Put the lesson on the homepage. Folding one sheet of paper teaches fractions before anyone signs up.',
  method:'Choose an object a class already has. Let each press make one fold, then open the sheet to show the parts. Follow the demonstration with a task that can be answered wrong, and explain the mistake with a count.',
  tags:'education school teaching course lesson class student teacher learning maths math kids children family quiz playful yellow paper interactive tutorial',
  views:[
    ['The lesson','Start with something to do. Keep the sheet still while the fraction and the number of parts change.'],
    ['Practice','Ask for a fraction and let people shade it. Say how many parts are missing when the answer is wrong.'],
    ['Lesson plan','Let a teacher say how much time there is. Fill it with lessons in order and show the minutes used.']
  ],
  html:`
<header><button class="logo" data-go="0">Crease Club</button><nav><button data-tab data-go="0">Lesson</button><button data-tab data-go="1">Practice</button><button data-tab data-go="2">For teachers</button></nav></header>
<main>
<section data-view class="fold">
 <div class="talk"><h1>Fold it in half.<br>Do it again.</h1>
  <div class="now"><div class="frac" id="part"></div><p id="told" aria-live="polite"></p></div>
  <div class="row acts"><button class="solid" id="fold">Fold</button><button class="line" id="undo">Undo</button></div></div>
 <div class="desk"><div class="sheet" id="sheet"></div></div>
</section>
<section data-view class="shade" hidden>
 <div class="talk"><p class="mono" id="step"></p><h2>Shade <span class="frac" id="want"></span><br>of the sheet.</h2>
  <p id="hint" aria-live="polite"></p>
  <div class="row acts"><button class="solid" id="check">Check</button><button class="line" id="wipe">Clear</button></div></div>
 <div class="desk"><div id="cells"></div></div>
</section>
<section data-view class="plan" hidden>
 <div class="row space"><h2>We have</h2><div class="row acts" id="time"></div></div>
 <div id="lessons"></div>
 <p id="sum" aria-live="polite"></p>
</section>
</main>`,
  css:`
body{--blue:#2557ea;--deep:#1a41bd}
header{height:clamp(64px,6vw,98px);padding:0 4vw}
.logo{font-size:clamp(20px,1.9vw,32px);white-space:nowrap;min-height:44px}
nav button{font-weight:620}
.logo,h1,h2,h3,.frac{font-family:Rowdies,Arial,sans-serif;font-weight:700;letter-spacing:-.03em}h1,h2{line-height:.98}
.fold,.shade{display:grid;grid-template-columns:1fr min(43vw,76svh);gap:4vw;padding:0 6vw 0 4vw;align-items:center;min-height:calc(100svh - clamp(64px,6vw,98px) - 2vw)}
h1{font-size:min(7.2vw,13.2svh)}
.now{display:flex;align-items:center;gap:2vw;margin:min(3.2vw,5svh) 0 min(2.7vw,4.2svh)}
.frac{display:inline-grid;text-align:center;line-height:.88;font-size:min(6.7vw,12svh);min-width:1.35em;color:var(--blue)}
.frac b{font-weight:inherit;padding:0 .1em .06em}.frac b+b{border-top:.085em solid;padding-top:.1em}
#told,#hint{text-wrap:balance}
#told{font-size:clamp(18px,1.8vw,31px);line-height:1.25;font-weight:580;max-width:18ch}
.acts{gap:10px}
.solid,.line,#time button{border-radius:9px;font-weight:680;font-size:clamp(17px,1.5vw,26px);padding:.62em 1.5em;border:3px solid var(--ink);min-height:48px}
.solid{background:var(--ink);color:#fff}.solid:hover:not(:disabled){background:#38349a;border-color:#38349a}.line:hover:not(:disabled){background:#fff6d3}
.desk{perspective:1500px;padding:3% 0}
.sheet{position:relative;width:100%;aspect-ratio:1;transform:rotateX(9deg) rotateZ(-4deg);transform-style:preserve-3d;--lift:-34deg}
.half{position:absolute;transform-style:preserve-3d}
.face{position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;background:var(--blue)}
.face.back{background:#fff}
.sheet:before{content:"";position:absolute;inset:5% -5% -6% 4%;background:#8d64003d;filter:blur(16px);transform:translateZ(-1px)}
.wide .half{top:0;bottom:0;width:50%}.wide .b{left:50%;transform-origin:left;transform:rotateY(var(--lift))}
.tall .half{left:0;right:0;height:50%}.tall .b{top:50%;transform-origin:top;transform:rotateX(calc(var(--lift)*-1))}
.wide .back{transform:rotateY(180deg)}.tall .back{transform:rotateX(180deg)}
.grid{position:absolute;display:grid}
.wide .grid{width:200%;height:100%;top:0;left:0}.wide .b .grid{left:-100%}
.tall .grid{height:200%;width:100%;top:0;left:0}.tall .b .grid{top:-100%}
.grid i{background:linear-gradient(118deg,#ffffff2b,#0000 46%,#00125a30);box-shadow:inset 1px 1px 0 #ffffff70,inset -1px -1px 0 #0a237a66;display:grid;place-items:center}
.grid i.alt{background:linear-gradient(118deg,#00125a3b,#0000 58%,#ffffff26)}
.grid i.one{background:linear-gradient(118deg,#fff,#e4ebff);color:var(--ink)}
.wide .b .face:after,.tall .b .face:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#00125a5c,#0000 40%);pointer-events:none}.tall .b .face:after{background:linear-gradient(#00125a5c,#0000 40%)}
.one .frac{font-size:calc(var(--cell)*.33);color:var(--ink);min-width:0}
.sheet.fold-now .b{animation:shut .95s cubic-bezier(.5,0,.3,1)}
@keyframes shut{45%,58%{transform:var(--shut)}}
.wide{--shut:rotateY(-179deg)}.tall{--shut:rotateX(179deg)}
.shade h2{font-size:min(6.5vw,12svh);line-height:1.04;margin:1.6vw 0 0}
.shade h2 .frac{font-size:.68em;vertical-align:middle;margin:0 .04em}
#hint{font-size:clamp(18px,1.8vw,31px);line-height:1.25;font-weight:580;margin:min(2vw,3svh) 0 min(2.4vw,3.6svh);min-height:2.5em;max-width:23ch}
#cells{display:grid;aspect-ratio:1;transform:rotate(-2.5deg);box-shadow:0 18px 30px #8d640052;background:#fff}
#cells button{background:linear-gradient(118deg,#fff,#e9edf9);box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #aeb9da;transition:background-color .15s}
#cells button:nth-child(odd){background:linear-gradient(118deg,#e6ebf8,#fff)}
#cells button:hover{background:#cfdcff}
#cells button[aria-pressed=true]{background:linear-gradient(118deg,#4675ff,#1f4cd2);box-shadow:inset 1px 1px 0 #ffffff85,inset -1px -1px 0 #0a237a}
#cells button:focus-visible{outline:5px solid var(--ink);outline-offset:-8px}
.plan{padding:min(2vw,3svh) 4vw 3vw}
.plan h2{font-size:min(8vw,14.4svh)}
#time [aria-pressed=true]{background:var(--ink);color:#fff}
#lessons{display:grid;grid-template-columns:repeat(5,1fr);gap:1.4vw;margin:min(3vw,4.4svh) 0 min(2.2vw,3.4svh)}
#lessons article{transition:opacity .2s;display:flex;flex-direction:column}
#lessons .face2{aspect-ratio:1;display:grid;grid-template:repeat(var(--r),1fr)/repeat(var(--c),1fr);background:var(--p);transform:rotate(var(--a));box-shadow:0 10px 16px #8d640045;margin-bottom:1.5vw}
#lessons .face2 i{box-shadow:inset 1px 1px 0 #ffffff75,inset -1px -1px 0 #0000002b;background:linear-gradient(118deg,#ffffff30,#0000 50%,#00000017)}
#lessons .face2 i.on{background:#fff}
h3{font-size:clamp(18px,1.6vw,28px);line-height:1.1;letter-spacing:-.015em}
#lessons p{margin-top:7px;font-size:clamp(15px,1.1vw,19px);line-height:1.35}
#lessons .mono{margin-top:auto;padding-top:9px;text-transform:none;letter-spacing:0}
#lessons .out .face2{opacity:.24;box-shadow:none}#lessons .out h3{text-decoration:line-through 2px}#lessons .out>*{color:#4d4319}
#sum{font-size:clamp(20px,2.1vw,36px);font-weight:680;letter-spacing:-.045em;border-top:3px solid;padding-top:.6em}
@media(max-width:800px) and (orientation:portrait){
 header{height:62px;padding:0 5vw}nav{gap:14px}nav button{font-size:14px}
 .fold,.shade{display:flex;flex-direction:column;align-items:stretch;padding:min(14px,1.8svh) 5vw 24px;gap:0;min-height:0}
 h1{font-size:min(12.6vw,7.6svh)}.now{margin:min(16px,2svh) 0;gap:14px}.frac{font-size:min(15vw,8.6svh)}#told{font-size:clamp(16px,4.4vw,28px)}
 .desk{width:min(82vw,47svh);margin:min(22px,2.6svh) auto 0}
 .solid,.line,#time button{padding:.55em 1.3em}
 .shade h2{font-size:min(14vw,8.4svh);margin-top:6px}#hint{margin:10px 0 12px;font-size:clamp(16px,4.4vw,28px);max-width:none}
 .plan{padding:10px 5vw 26px}.plan .row.space{display:block}.plan h2{font-size:min(15vw,9svh);margin-bottom:10px}#time{gap:6px}#time button{padding:.5em .9em;font-size:17px}#time span{display:none}
 #lessons{grid-template-columns:1fr;gap:0;margin:16px 0 12px}
 #lessons article{display:grid;grid-template-columns:min(19vw,11.4svh) 1fr;gap:0 18px;padding:min(11px,1.35svh) 0;border-top:3px solid;align-content:center}
 #lessons .face2{grid-row:1/4;margin:3px}#lessons p{font-size:15px;margin-top:3px}#lessons .mono{padding-top:3px}h3{font-size:clamp(19px,5.2vw,32px);align-self:end}
 #sum{font-size:clamp(18px,5vw,32px)}
}
@media(max-width:374px){nav{gap:10px}nav button{font-size:13px}.logo{font-size:18px}}
@media(orientation:landscape) and (max-height:480px){.now{margin:10px 0}.solid,.line,#time button{padding:.35em 1.1em;min-height:40px;font-size:16px}#told,#hint{font-size:15px}#hint{margin:8px 0}#lessons p{display:none}}`,
  setup:({$,all})=>{
    const words=['one','two','three','four','five','six','seven','eight']
    const frac=(a,b)=>'<b>'+a+'</b><b>'+b+'</b>'
    const moving=!matchMedia('(prefers-reduced-motion:reduce)').matches
    let folds=3
    function sheet(animate){
      const n=2**folds,cols=2**Math.ceil(folds/2),rows=n/cols,wide=folds%2===0,el=$('#sheet')
      const grid=()=>'<div class="grid" style="grid-template:repeat('+rows+',1fr)/repeat('+cols+',1fr)">'+Array.from({length:n},(_,i)=>{
        const one=i===0,odd=(i%cols+Math.floor(i/cols))%2
        return '<i class="'+(one?'one':odd?'alt':'')+'">'+(one?'<span class="frac">'+frac(1,n)+'</span>':'')+'</i>'
      }).join('')+'</div>'
      el.className='sheet '+(wide?'wide':'tall')
      el.innerHTML='<div class="half a"><div class="face">'+grid()+'</div></div><div class="half b"><div class="face">'+grid()+'</div><div class="face back"></div></div>'
      el.setAttribute('role','img')
      el.setAttribute('aria-label','A square sheet creased into '+n+' equal '+(n===1?'part':'parts'))
      el.style.setProperty('--cell',el.offsetWidth/Math.max(cols,rows)+'px')
      if(animate&&moving)el.classList.add('fold-now')
      $('#part').innerHTML=n===1?'<b>1</b>':frac(1,n)
      $('#part').setAttribute('aria-label',n===1?'One whole':'One over '+n)
      $('#told').textContent=folds?words[folds-1][0].toUpperCase()+words[folds-1].slice(1)+(folds===1?' fold makes ':' folds make ')+n+' equal parts.':'One whole sheet. Fold it to begin.'
      $('#fold').disabled=folds===6;$('#undo').disabled=!folds
      $('#fold').textContent=folds===6?'Too thick to fold':'Fold'
    }
    // Play the next fold on the current sheet, then show the new creases.
    $('#fold').onclick=()=>{
      const el=$('#sheet')
      if(!moving||el.classList.contains('fold-now')){folds=Math.min(6,folds+1);sheet();return}
      el.classList.add('fold-now')
      setTimeout(()=>{folds=Math.min(6,folds+1);sheet()},520)
    }
    $('#undo').onclick=()=>{folds=Math.max(0,folds-1);sheet()}
    addEventListener('resize',()=>sheet());new ResizeObserver(()=>$('#sheet').offsetWidth&&$('#sheet').style.setProperty('--cell',$('#sheet').offsetWidth/2**Math.ceil(folds/2)+'px')).observe($('#sheet'))

    // Each task names a fraction and the sheet it should be shaded on.
    const tasks=[[3,8,4,2],[1,2,4,2],[3,4,4,2],[5,16,4,4],[1,4,4,4]]
    let task=0,solved=false
    function setTask(){
      const [a,b,c,r]=tasks[task]
      solved=false
      $('#step').textContent='Task '+(task+1)+' of '+tasks.length
      $('#want').innerHTML=frac(a,b);$('#want').setAttribute('aria-label',a+' over '+b)
      $('#hint').textContent='The creases make '+c*r+' equal parts. Tap the ones you want.'
      $('#check').textContent='Check'
      $('#cells').style.gridTemplate='repeat('+r+',1fr)/repeat('+c+',1fr)'
      $('#cells').replaceChildren(...Array.from({length:c*r},(_,i)=>{
        const cell=document.createElement('button')
        cell.setAttribute('aria-label','Part '+(i+1));cell.setAttribute('aria-pressed',String(task===0&&i<2))
        cell.onclick=()=>{
          if(solved)return
          cell.setAttribute('aria-pressed',String(cell.getAttribute('aria-pressed')!=='true'))
          const n=all('#cells [aria-pressed=true]').length
          $('#hint').textContent=n+' of '+c*r+' parts shaded.'
        }
        return cell
      }))
    }
    $('#check').onclick=()=>{
      if(solved){task=(task+1)%tasks.length;setTask();return}
      const [a,b,c,r]=tasks[task],all8=c*r,need=a*all8/b,n=all('#cells [aria-pressed=true]').length,gap=Math.abs(need-n)
      solved=n===need
      $('#hint').textContent=solved?'Yes. '+n+' of '+all8+' equal parts'+(all8===b?'.':' is the same as '+a+' over '+b+'.'):
        'You shaded '+n+' of '+all8+'. '+(n<need?'Shade ':'Clear ')+(words[gap-1]||gap)+' more.'
      if(solved)$('#check').textContent=task===tasks.length-1?'Start again':'Next task'
    }
    $('#wipe').onclick=setTask2
    function setTask2(){setTask();all('#cells button').forEach(b=>b.setAttribute('aria-pressed','false'))}

    const lessons=[
      ['Halves and quarters','Fold once, then again. Name each part.',15,'#2557ea',2,2,1,-3],
      ['Eighths','Predict the parts before you open the sheet.',15,'#ff5a3c',4,2,3,2],
      ['Same size, new name','Shade a half on three different sheets.',20,'#12805c',4,2,4,-2],
      ['Add with paper','Lay two shaded sheets side by side.',20,'#8b3fd1',4,4,5,3],
      ['How many folds?','Guess the limit, then try a sheet of newspaper.',25,'#1a1845',8,4,1,-2]
    ]
    $('#lessons').append(...lessons.map(([name,what,min,paper,c,r,on,tilt])=>{
      const el=document.createElement('article')
      el.innerHTML='<div class="face2" aria-hidden="true" style="--p:'+paper+';--c:'+c+';--r:'+r+';--a:'+tilt+'deg">'+Array.from({length:c*r},(_,i)=>'<i class="'+(i<on?'on':'')+'"></i>').join('')+'</div><h3>'+name+'</h3><p>'+what+'</p><p class="mono">'+min+' minutes</p>'
      return el
    }))
    function plan(time){
      let used=0,count=0
      all('#time button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.min===time)))
      all('#lessons article').forEach((el,i)=>{
        const fits=used+lessons[i][2]<=time&&count===i
        if(fits){used+=lessons[i][2];count++}
        el.classList.toggle('out',!fits)
      })
      $('#sum').textContent=(count===1?'One lesson':words[count-1][0].toUpperCase()+words[count-1].slice(1)+' lessons')+', '+used+' of '+time+' minutes. Bring '+count*2+' sheets for each person.'
    }
    for(const time of [30,60,100]){
      const b=document.createElement('button');b.innerHTML=time+' min<span>utes</span>';b.dataset.min=time
      b.onclick=()=>plan(time);$('#time').append(b)
    }
    sheet();setTask();plan(60)
  }
})
