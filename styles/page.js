// Draws the wall of phones. Each one has its own shadow root, and one time slider drives them all.
(()=>{
  const $=c=>document.querySelector(c),$$=c=>[...document.querySelectorAll(c)]
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  const still=matchMedia('(prefers-reduced-motion:reduce)'),home='https://yoloizaac.github.io/no-more-slop/'
  const order=['liquid-glass','minimalism','skeuomorphism','tactile','neubrutalism','editorial','monochrome','illustrated','dark-dashboard','three-d','full-bleed','masonry','big-type','gradient','warm-neutral','maximalism','dot-matrix','data-dense','bento']
  styles.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
  const body=s=>`<div class="s">${typeof s.html==='function'?s.html():s.html}</div>`

  let hour=14,moved=0
  const phones=new Set
  function mount(host,s){
    if(host.shadowRoot)return
    const root=host.attachShadow({mode:'open'})
    root.innerHTML=`<style>${base}\n${s.css}</style>${body(s)}`
    root.addEventListener('input',x=>{if(x.target.type==='range')set(+x.target.value)})
    root.addEventListener('click',x=>{const b=x.target.closest('[data-h]');if(b)glide(+b.dataset.h)})
    const phone={host,root,s,seen:-1,on:false};phones.add(phone);watch.observe(host);return phone
  }
  const watch=new IntersectionObserver(list=>{for(const x of list)for(const p of phones)if(p.host===x.target)p.on=x.isIntersecting})
  const near=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){near.unobserve(x.target);mount(x.target,x.target.look)}},{rootMargin:'300px'})

  let goal=null
  function set(h,mine=true){hour=clamp(h,14,22);if(mine){goal=null;playing=false}moved++}
  // Buttons slide to their hour, so the change can be followed.
  function glide(h){playing=false;if(still.matches)set(h);else goal=h}
  let playing=false,last=0,frame=0
  function loop(ms){
    const past=Math.min(60,ms-last);last=ms;frame++
    if(playing){set(hour+past/1500,false);if(hour>=22)playing=false}
    if(goal!==null){const d=goal-hour;if(Math.abs(d)<.01){hour=goal;goal=null}else hour+=d*(1-Math.exp(-past/110));moved++}
    if(loop.moved!==moved){loop.moved=moved;bar()}
    let n=0
    for(const p of phones){
      if(!p.on)continue
      const live=p.s.tick&&!still.matches&&(frame+n++)%2===0
      if(p.seen!==moved||live){p.seen=moved;paint(p.root,at(hour),(q,s)=>p.s.draw?.(q,s,still.matches?0:ms))}
    }
    requestAnimationFrame(loop)
  }
  function bar(){
    const s=at(hour),night=s.dark>.5
    document.documentElement.style.setProperty('--paper',night?'#1d1e1b':mix('#f8f7f2','#e6e6df',s.wet,'#fde6cf',s.gold*.9))
    document.documentElement.classList.toggle('night',night)
    for(const r of $$('.when input')){r.value=hour;r.setAttribute('aria-valuetext',s.time)}
    for(const t of $$('.when output'))if(t.textContent!==s.time)t.textContent=s.time
    for(const b of $$('.when i'))b.style.left=s.p*100+'%'
    $('#play').textContent=playing?'Stop':'Play the evening';$('#play').classList.toggle('on',playing)
  }
  $('#hour').oninput=x=>set(+x.target.value)
  $('#play').onclick=()=>{if(playing)playing=false;else{if(hour>21.9)hour=14;goal=null;playing=true}moved++}

  const example=s=>{
    const drawing=s.draw?String(s.draw):'draw(){}',extra=[['shots',typeof shots!=='undefined'&&shots],['glyphs',typeof glyphs!=='undefined'&&glyphs],['signs',typeof signs!=='undefined'&&signs]].filter(([k])=>new RegExp('\\b'+k+'\\b').test(drawing)).map(([k,v])=>`const ${k}=${JSON.stringify(v)}\n`).join('')
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=390">
<title>${s.name}</title>
<link rel="stylesheet" href="${home}shared/type.css">
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#ccd3da}
${base}
${s.css}
</style>
</head>
<body>
${body(s)}
<script>
const day=${JSON.stringify(day)}
const clamp=${clamp}
const mix=${mix}
const at=${at}
const paint=${paint}
${extra}const {draw}={${drawing}}
let hour=15
const still=matchMedia('(prefers-reduced-motion:reduce)').matches
const show=(ms=0)=>paint(document,at(hour),(q,s)=>draw(q,s,ms))
document.addEventListener('input',e=>{if(e.target.type==='range'){hour=+e.target.value;show()}})
document.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){hour=+b.dataset.h;show()}})
show();document.fonts.ready.then(()=>show())
${s.tick?"if(!still)requestAnimationFrame(function loop(ms){show(ms);requestAnimationFrame(loop)})\n":''}<\/script>
</body>
</html>
`.replaceAll('url(../',`url(${home}`).replaceAll(/(url\(|src="|")art\//g,`$1${home}styles/art/`).replaceAll('"../make/',`"${home}make/`)
  }
  const ask=s=>`Design my app in this style: ${s.name}.\n\nIt suits apps where: ${s.when}\n\nWhat makes it work:\n${s.rules.map(r=>'- '+r).join('\n')}\n\nWhat ruins it: ${s.ruin}\n\nColours: ${s.look.join(', ')}\nType: ${s.type}\n\nKeep my own content, features and names. Use my own pictures. Text must stay easy to read, every control must work with a keyboard, and movement must stop when a device asks for less motion.\n\nHere is a working weather screen in this style. Copy the thinking, not the weather:\n\n${example(s)}`

  // The label changes and the button keeps its width, so nothing beside it moves.
  async function copy(button,text,done){
    try{await navigator.clipboard.writeText(text)}
    catch{const t=e('textarea',{value:text});(button.closest('dialog')??document.body).append(t);t.select();document.execCommand('copy');t.remove()}
    const old=button.dataset.label??=button.textContent
    button.style.minWidth=button.offsetWidth+'px';button.textContent='Copied';clearTimeout(button.timer);button.timer=setTimeout(()=>button.textContent=old,1500)
    $('#said').textContent=done
  }

  // The wall.
  const fit=new ResizeObserver(list=>{for(const x of list)x.target.firstElementChild.style.scale=x.contentRect.width/390})
  for(const s of styles){
    const host=e('div',{className:'phone',inert:true}),open=e('button',{className:'open',onclick(){show(s)}}),box=e('div',{className:'box'},host,open)
    open.setAttribute('aria-label','Open '+s.name);host.look=s
    box.dataset.vibeSkip=''
    $('#wall').append(e('article',{id:'at-'+s.id},box,e('h2',{textContent:s.name}),e('p',{textContent:s.when})))
    fit.observe(box);near.observe(host)
  }
  const kinds=[['all','Anything'],['check','A quick answer'],['look','Pictures'],['read','Reading'],['work','Numbers'],['play','Fun']]
  $('#kinds').append(...kinds.map(([k,t])=>{const b=e('button',{textContent:t,onclick(){pick(k)}});b.dataset.k=k;return b}))
  function pick(k){
    $$('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))
    let n=0;styles.forEach(s=>{const ok=k==='all'||s.fits.includes(k);$('#at-'+s.id).hidden=!ok;n+=ok})
    $('#said').textContent=n+' styles'
  }
  pick('all');$('#said').textContent=''

  // One style, opened.
  const big=$('#big');let now=null,phone=null
  function size(){
    if(!big.open)return
    const wide=innerWidth>860,room=wide?innerHeight-48:1e4,z=Math.min(1,room/844,(wide?innerWidth*.45:big.clientWidth-36)/390)
    $('#stage').style.cssText=`width:${390*z}px;height:${844*z}px`;$('#stage').firstElementChild.style.scale=z
  }
  function show(s,push=true){
    now=s;if(phone){phones.delete(phone);watch.unobserve(phone.host)}
    const host=e('div',{className:'phone'});$('#stage').replaceChildren(host);phone=mount(host,s);phone.on=true
    $('#name').textContent=s.name;$('#when').textContent=s.when;$('#ruin').textContent=s.ruin;$('#type').textContent=s.type
    $('#rules').replaceChildren(...s.rules.map(t=>e('li',{textContent:t})))
    $('#look').replaceChildren(...s.look.map(c=>e('li',{},e('i',{style:'background:'+c}),c)))
    const n=styles.indexOf(s);$('#back').textContent='Back: '+styles.at(n-1).name;$('#next').textContent='Next: '+styles[(n+1)%styles.length].name
    if(!big.open){playing=false;moved++;big.showModal()}
    big.scrollTop=0;size();if(push)history.replaceState(null,'','#'+s.id)
  }
  const step=d=>show(styles.at((styles.indexOf(now)+d)%styles.length))
  $('#back').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
  $('#code').onclick=x=>copy(x.currentTarget,example(now),'Code copied');$('#ask').onclick=x=>copy(x.currentTarget,ask(now),'Prompt copied')
  $('#shut').onclick=()=>big.close()
  big.onclose=()=>{history.replaceState(null,'',location.pathname+location.search);$('#at-'+now.id+' .open').focus();phones.delete(phone);phone=null;$('#stage').replaceChildren()}
  addEventListener('resize',size)

  const wanted=()=>styles.find(s=>s.id===location.hash.slice(1))
  addEventListener('hashchange',()=>{const s=wanted();if(s)show(s,false)})
  document.fonts.ready.then(()=>moved++);document.fonts.addEventListener?.('loadingdone',()=>moved++)
  if(still.matches)hour=17
  requestAnimationFrame(loop)
  if(wanted()){hour=15;show(wanted(),false)}
  else if(!still.matches)setTimeout(()=>{if(!moved||!big.open&&hour===14&&goal===null){goal=17.2;moved++}},1400)
  window.styleKit={styles,example,ask,set:h=>set(h),show}
})()
