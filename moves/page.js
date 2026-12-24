// Draws the page. Each example lives in its own shadow root, so what runs here is exactly what gets copied.
(()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
  const still=matchMedia('(prefers-reduced-motion:reduce)')
  const vars='--ink:#14284f;--font:Geist,system-ui,sans-serif;--out:cubic-bezier(.2,.9,.25,1);--spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)'
  const label=Object.fromEntries(groups.map(g=>[g[0],g]))
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}

  function code(m){
    const name='.move-'+m.id
    return `<div class="${name.slice(1)}">\n${m.html}\n</div>\n\n<style>\n${name}{${vars}}\n${m.css}\n@media(prefers-reduced-motion:reduce){${name} *,${name} *:before,${name} *:after{animation-duration:1ms!important;animation-delay:0s!important;transition-duration:1ms!important;transition-delay:0s!important}}\n</style>`+
      (m.js?`\n\n<script>\n(root=>{\nconst $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)]\n${m.js}\n})(document.querySelector('${name}'))\n<\/script>`:'')+'\n'
  }
  const prompt=m=>`Add this move to my project: ${m.name}.\n\nUse it to: ${m.use}\nKeep this detail: ${m.see}\n${m.touch?`On a touch screen: ${m.touch}\n`:''}\nMatch my own colours, type and components. Keep the keyboard, screen reader and reduced motion behaviour. Do not add a library for it. Here is a working example:\n\n${code(m)}`

  // The label changes and the button keeps its width, so nothing beside it moves.
  async function copy(button,text,done){
    try{await navigator.clipboard.writeText(text)}
    catch{const t=e('textarea',{value:text});document.body.append(t);t.select();document.execCommand('copy');t.remove()}
    const old=button.dataset.label??=button.textContent
    button.style.minWidth=button.offsetWidth+'px';button.textContent='Copied';clearTimeout(button.timer);button.timer=setTimeout(()=>button.textContent=old,1500)
    $('#said').textContent=done
  }

  const live=new Map()
  function mount(host,m){
    if(live.has(m.id))return
    const root=host.attachShadow({mode:'open'})
    // Shadow roots read the page font, so no file loads twice.
    root.innerHTML=`<style>:host{${vars}}[hidden]{display:none!important}button:focus-visible,input:focus-visible{outline:3px solid var(--ink);outline-offset:3px}\n${m.css}</style>${m.html}`
    const one=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
    new Function('root','$','$$',m.js)(root,one,all)
    live.set(m.id,()=>m.play?.({root,$:one,$$:all}))
  }
  const near=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){mount(x.target,x.target.move);near.unobserve(x.target);seen.observe(x.target)}},{rootMargin:'250px'})
  const seen=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){seen.unobserve(x.target);if(!still.matches)setTimeout(()=>live.get(x.target.move.id)(),500)}},{threshold:.9})

  function card(m){
    const stage=e('div',{className:'stage'+(m.tall?' tall':'')})
    stage.move=m;stage.dataset.vibeSkip=''
    const again=e('button',{textContent:'Play',onclick(){mount(stage,m);live.get(m.id)()}}),
      get=e('button',{textContent:'Copy code',onclick(){copy(get,code(m),'Code copied')}}),
      ask=e('button',{textContent:'Copy prompt',onclick(){copy(ask,prompt(m),'Prompt copied')}})
    const box=e('article',{id:m.id},stage,e('h3',{},e('a',{href:'#'+m.id,textContent:m.name})),e('p',{className:'use',textContent:m.use}),e('p',{textContent:m.see}),...m.touch?[e('p',{className:'touch'},e('b',{textContent:'Touch: '}),m.touch)]:[],e('div',{className:'do'},again,get,ask))
    box.words=[m.name,m.use,m.see,m.touch,label[m.group][1]].join(' ').toLowerCase()
    near.observe(stage)
    return box
  }
  for(const [id,name,colour,about] of groups){
    const mine=moves.filter(m=>m.group===id)
    $('#all').append(e('section',{id:'g-'+id,className:'group',style:'--stage:'+colour},e('header',{},e('h2',{textContent:name}),e('p',{textContent:about})),e('div',{className:'grid'},...mine.map(card))))
    $('#side').append(e('a',{href:'#g-'+id,textContent:name},e('i',{textContent:mine.length})))
  }
  $('#side').append(e('a',{href:'#fixes',textContent:'Screens, fixed'},e('i',{textContent:fixes.length})))

  for(const f of fixes){
    const host=e('div',{className:'screen'}),root=host.attachShadow({mode:'open'}),buttons=['Before','After'].map((t,n)=>e('button',{textContent:t,onclick:()=>set(n)}))
    root.innerHTML=`<style>:host{${vars}}*{box-sizing:border-box}.v{position:absolute;inset:0;overflow:hidden;color:var(--ink);font-family:var(--font);transition:clip-path .55s cubic-bezier(.5,0,.2,1)}.v+.v{clip-path:inset(0 0 0 100%)}.on .v+.v{clip-path:inset(0)}@media(prefers-reduced-motion:reduce){.v{transition:none}}\n${f.css}</style><main><div class="v" aria-hidden="true">${f.before}</div><div class="v" aria-hidden="true">${f.after}</div></main>`
    host.dataset.vibeSkip=''
    const set=n=>{root.querySelector('main').className=n?'on':'';buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===n));box.classList.toggle('after',!!n)}
    const box=e('article',{id:'fix-'+f.id},host,e('div',{className:'do'},...buttons),e('h3',{textContent:f.name}),e('ol',{},...f.changes.map(t=>e('li',{textContent:t}))))
    $('#fixes .pairs').append(box);set(0)
    new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){o.disconnect();setTimeout(()=>set(1),still.matches?0:900)}},{threshold:.9}).observe(host)
  }

  $('#find').oninput=()=>{
    const want=$('#find').value.toLowerCase().split(/\s+/).filter(Boolean)
    let count=0
    for(const g of $$('.group')){
      let any=false
      for(const a of g.querySelectorAll('article')){const hit=want.every(w=>a.words.includes(w));a.hidden=!hit;any||=hit;count+=hit}
      g.hidden=!any
    }
    $('#fixes').hidden=want.length>0
    $('#none').hidden=count>0
    $('#said').textContent=want.length?count+(count===1?' move':' moves'):''
  }

  // Slow motion works on every CSS and script animation, because the browser lists them all.
  let speed=1
  const pace=()=>{
    if(speed===1)return
    for(const h of $$('.stage'))h.shadowRoot?.getAnimations().forEach(a=>{if(a.playbackRate!==speed)a.playbackRate=speed})
    requestAnimationFrame(pace)
  }
  $('#slow').onclick=()=>{
    speed=speed===1?.2:1
    $('#slow').setAttribute('aria-pressed',speed!==1)
    if(speed===1)for(const h of $$('.stage'))h.shadowRoot?.getAnimations().forEach(a=>a.playbackRate=1)
    else pace()
  }

  const spy=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting)$$('#side a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+x.target.id))},{rootMargin:'-30% 0px -65%'})
  $$('.group,#fixes').forEach(g=>spy.observe(g))

  // The title performs one move for each letter.
  const acts=[
    l=>l.animate([{scale:'1.5',opacity:0,rotate:'-9deg'},{scale:1,opacity:1,rotate:'0deg'}],{duration:190,easing:'cubic-bezier(.7,0,1,.6)'}),
    l=>l.animate({rotate:['0deg','360deg']},{duration:800,easing:'cubic-bezier(.5,0,.2,1)'}),
    l=>l.animate({transform:['perspective(500px) rotateX(0)','perspective(500px) rotateX(360deg)']},{duration:700,easing:'cubic-bezier(.4,0,.2,1)'}),
    l=>l.animate({clipPath:['inset(0 100% 0 0)','inset(0 -10% 0 0)'],translate:['-18px 0','0 0']},{duration:480,easing:'cubic-bezier(.2,.9,.25,1)'}),
    l=>l.animate({transform:['skewX(0)','skewX(-22deg) translateX(18px)','skewX(9deg)','skewX(-4deg)','skewX(0)']},{duration:640,easing:'ease-out'})
  ]
  const letters=$$('#moves-title span')
  letters.forEach((l,n)=>l.onpointerenter=()=>{if(!still.matches&&!l.getAnimations().length)acts[n](l)})
  if(!still.matches)letters.forEach((l,n)=>setTimeout(()=>acts[n](l),500+n*230))

  if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
  window.moveKit={moves,groups,fixes,code,prompt}
})()
