// Draws the page from words.js and scenes.js.
(()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches

  const checklist=()=>['Go through my design one detail at a time before you call it done. Fix what fails and tell me what you changed.',
    ...termGroups.flatMap(([id,name])=>['',name,...terms.filter(t=>t.group===id).map(t=>'- '+t.name+': '+t.check+(t.web?' '+t.web:''))])].join('\n')+'\n'
  const prompt=t=>`Check one detail in my project: ${t.name}.\n\nWhat it means: ${t.what}\nGet it right: ${t.check}${t.web?' '+t.web:''}\n\nFor example:\n\n${t.code}\n\nKeep my own colours, type and components. Change only what this detail needs and tell me where you changed it.\n`

  // The label changes and the button keeps its width, so nothing beside it moves.
  async function copy(button,text,done){
    try{await navigator.clipboard.writeText(text)}
    catch{const t=e('textarea',{value:text});document.body.append(t);t.select();document.execCommand('copy');t.remove()}
    const old=button.dataset.label??=button.textContent
    button.style.minWidth=button.offsetWidth+'px';button.textContent='Copied';clearTimeout(button.timer);button.timer=setTimeout(()=>button.textContent=old,1500)
    $('#said').textContent=done
  }

  let bare=false
  const cards=terms.map(t=>{
    const scene=e('div',{className:'scene'}),live=termScenes[t.id].live
    scene.dataset.vibeSkip=''
    // Pictures that only show something are skipped by screen readers, because the words below say the same. A tap flips them.
    if(!live){scene.setAttribute('aria-hidden','true');scene.onclick=()=>{clearTimeout(box.timer);show(!box.shown)}}
    else scene.style.cursor='auto'
    const pick=['Without','With'].map((name,n)=>e('button',{textContent:name,ariaLabel:name+' '+t.name.toLowerCase().replace('oklch','OKLCH'),onclick(){clearTimeout(box.timer);show(!!n)}}))
    const code=e('button',{textContent:'Copy code',onclick(){copy(code,t.code+'\n','Code copied')}}),ask=e('button',{textContent:'Copy prompt',onclick(){copy(ask,prompt(t),'Prompt copied')}})
    const box=e('article',{id:t.id,className:['line-length','progressive-disclosure'].includes(t.id)?'wide':''},scene,
      e('div',{className:'name'},e('h3',{},e('a',{href:'#'+t.id,textContent:t.name})),e('div',{className:'pick',role:'group',ariaLabel:t.name},...pick)),
      e('p',{className:'what',textContent:t.what}),...t.note?[e('p',{className:'note',textContent:t.note})]:[],e('p',{textContent:t.check+(t.web?' '+t.web:'')}),e('pre',{textContent:t.code}),
      e('div',{className:'do'},code,ask,...t.seen?[e('a',{href:'../moves/#'+t.seen[0],textContent:'In use: '+t.seen[1]})]:[]))
    let set
    const show=on=>{set??=mountTerm(scene,t.id);set(on);box.shown=on;pick.forEach((b,n)=>b.setAttribute('aria-pressed',n==on))}
    box.show=show
    box.words=[t.name,t.what,t.note,t.check,t.also,termGroups.find(g=>g[0]===t.group)[1]].join(' ').toLowerCase()
    pick.forEach((b,n)=>b.setAttribute('aria-pressed',!n))
    // Draw it a little early. Act out Without once the whole picture is on screen, then With.
    new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){o.disconnect();if(box.shown===undefined)show(still)}},{rootMargin:'300px'}).observe(scene)
    new IntersectionObserver((l,o)=>{if(!l[0].isIntersecting)return;o.disconnect();if(still||bare)return;show(false);box.timer=setTimeout(()=>show(true),termScenes[t.id].time+500)},{threshold:.92}).observe(scene)
    return box
  })

  for(const [id,name,about] of termGroups){
    const mine=cards.filter((_,n)=>terms[n].group===id)
    $('#all').append(e('section',{id:'g-'+id,className:'group'},e('header',{},e('h2',{textContent:name}),e('p',{textContent:about})),e('div',{className:'grid'},...mine)))
    $('#side').append(e('a',{href:'#g-'+id,textContent:name},e('i',{textContent:mine.length})),e('ul',{hidden:id!=='type'},...terms.filter(t=>t.group===id).map(t=>e('li',{},e('a',{href:'#'+t.id,textContent:t.name})))))
  }
  // The list on the left opens the group you are reading. Above the first group it opens that one.
  const near=new Set(),spy=new IntersectionObserver(list=>{
    for(const x of list)near[x.isIntersecting?'add':'delete'](x.target)
    const now=$$('.group').filter(g=>near.has(g)).pop()??$('.group')
    $$('#side>a').forEach(a=>{const on=a.hash==='#'+now.id;a.toggleAttribute('aria-current',on);a.nextElementSibling.hidden=!on})
  },{rootMargin:'0px 0px -60%'})
  $$('.group').forEach(g=>spy.observe(g))

  $('#find').oninput=()=>{
    const want=$('#find').value.toLowerCase().split(/\s+/).filter(Boolean);let count=0
    for(const g of $$('.group')){
      let any=false
      for(const a of g.querySelectorAll('article')){const hit=want.every(w=>a.words.includes(w));a.hidden=!hit;any||=hit;count+=hit}
      g.hidden=!any
    }
    $('#none').hidden=count>0
    $('#said').textContent=want.length?count+(count===1?' term':' terms'):''
  }
  $('#list').onclick=()=>copy($('#list'),checklist(),'Checklist copied')

  // Takes the details off this page and every picture on it. The switch stays under the pointer.
  $('#switch').onclick=()=>{
    const button=$('#switch'),top=button.getBoundingClientRect().top
    bare=!bare
    document.documentElement.classList.toggle('bare',bare)
    button.textContent=bare?'Put them back':'Take all 20 away'
    scrollBy({top:button.getBoundingClientRect().top-top,behavior:'instant'})
    for(const c of cards){clearTimeout(c.timer);if(c.shown!==undefined)c.show(!bare)}
    $('#said').textContent=bare?'All 20 details are off':'All 20 details are back'
  }

  if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
  window.termKit={terms,termGroups,checklist,prompt,cards}
})()
