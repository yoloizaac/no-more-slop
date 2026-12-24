// Draws the page from words.js and scenes.js.
(()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  const live='https://yoloizaac.github.io/no-more-slop/backgrounds/',wide=['water','thermal','ascii','landscape']
  // What the visitor chose. Empty means every card keeps its own headline, colours and picture.
  const state={headline:'',colour:null,photo:null,words:true}

  const prompt=(b,m)=>{
    const colours=backgroundKit.colours(backgroundScenes[b.id],state),words=m.result?.picks[0].ink
    return `Build this background for my page: ${b.name}.\n\nWhat it is: ${b.what}\nWhere it belongs: ${b.when}\nWhat goes wrong: ${b.careful}\nHow to build it: ${b.make}\n\nColours: ${colours.join(', ')}${words?`, with the words in ${words}`:''}.${state.headline.trim()?`\nHeadline: ${state.headline.trim()}`:''}\n\nTake the scene from my subject. If this material has nothing to do with it, say so and suggest one that does.\nMeasure the contrast at the weakest spot behind the words. Large words need 3 to 1 and small ones 4.5 to 1.\nIf it moves, stop it off screen and hold it still for people who ask for less motion.\n\nSee it working: ${live}#${b.id}\n`
  }

  // The label changes and the button keeps its width, so nothing beside it moves.
  function label(button,text,back=1500){
    const old=button.dataset.label??=button.textContent
    button.style.minWidth=button.offsetWidth+'px';button.textContent=text;clearTimeout(button.timer);if(back)button.timer=setTimeout(()=>button.textContent=old,back)
  }
  async function copy(button,text,done){
    try{await navigator.clipboard.writeText(text)}
    catch{const t=e('textarea',{value:text});document.body.append(t);t.select();document.execCommand('copy');t.remove()}
    label(button,'Copied');$('#said').textContent=done
  }
  async function save(button,b,w,h){
    if(button.busy)return
    button.busy=true;label(button,'Drawing',0);await new Promise(r=>setTimeout(r,40))
    try{
      const c=await backgroundKit.render(b.id,state,w,h),blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.94)),a=e('a',{href:URL.createObjectURL(blob),download:`${b.id}-${w}x${h}.jpg`})
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);label(button,'Saved');$('#said').textContent='Picture saved'
    }catch{label(button,'Not saved');$('#said').textContent='The picture could not be saved'}
    button.busy=false
  }

  const cards=backgrounds.map(b=>{
    const scene=e('div',{className:'scene',onclick:()=>open(b.id)}),level=e('span',{className:'level'}),own=backgroundScenes[b.id].own
    // The words below the picture say the same, so screen readers skip it.
    scene.setAttribute('aria-hidden','true')
    const code=e('button',{textContent:'Copy code',onclick(){copy(code,backgroundKit.code(b.id,state,m.result),'Code copied')}}),ask=e('button',{textContent:'Copy prompt',onclick(){copy(ask,prompt(b,m),'Prompt copied')}})
    const big=e('button',{textContent:'Save wide',title:'1920 by 1080, for screens and slides',onclick(){save(big,b,1920,1080)}}),tall=e('button',{textContent:'Save tall',title:'1080 by 1920, for phones',onclick(){save(tall,b,1080,1920)}}),fill=e('button',{textContent:'Full screen',className:'fill',onclick(){open(b.id)}})
    const box=e('article',{id:b.id,className:wide.includes(b.id)?'wide':''},scene,
      e('div',{className:'name'},e('h3',{},e('a',{href:'#'+b.id,textContent:b.name})),level),
      e('p',{className:'what',textContent:b.what}),e('p',{textContent:b.when}),e('p',{},...linked(b)),
      ...b.photo?[e('p',{className:'from'},e('a',{href:b.photo[1],textContent:b.photo[0]}))]:[],
      e('div',{className:'do'},code,ask,big,tall,fill))
    const m=mountBackground(scene,b.id,{onpaint(m){const r=m.result;level.textContent=r?`Contrast ${r.low.toFixed(1)} to 1`:'';level.title=r?.much?'With a soft shade behind the words':''}})
    // Without WebGL the card shows a finished picture, and there is nothing to save in another size.
    if(m.flat)big.hidden=tall.hidden=true
    box.mount=m;box.own=own
    box.words=[b.name,b.what,b.when,b.careful,b.also,own?'your own photo picture':'',backgroundScenes[b.id].moves?'moves moving animation':'',backgroundGroups.find(g=>g[0]===b.group)[1]].join(' ').toLowerCase()
    return box
  })
  // The number of a sign links to that sign.
  function linked(b){
    const [,before,sign,after]=b.careful.match(/^(.*?)(sign \d+)(.*)$/)??[]
    return b.sign&&sign?[before,e('a',{href:'../signs/#'+b.sign,textContent:sign}),after]:[b.careful]
  }

  for(const [id,name,about] of backgroundGroups){
    const mine=cards.filter((_,n)=>backgrounds[n].group===id)
    $('#all').append(e('section',{id:'g-'+id,className:'group'},e('header',{},e('h2',{textContent:name}),e('p',{textContent:about})),e('div',{className:'grid'},...mine)))
    $('#side').append(e('a',{href:'#g-'+id,textContent:name},e('i',{textContent:mine.length})),e('ul',{hidden:id!=='materials'},...backgrounds.filter(b=>b.group===id).map(b=>e('li',{},e('a',{href:'#'+b.id,textContent:b.name})))))
  }
  // The list on the left opens the group you are reading. Above the first group it opens that one.
  const near=new Set(),here=()=>{
    const now=$$('.group:not([hidden])').filter(g=>near.has(g)).pop()??$('.group:not([hidden])')
    $$('#side>a').forEach(a=>{const on=a.hash==='#'+now?.id;if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');a.nextElementSibling.hidden=!on})
  }
  const spy=new IntersectionObserver(list=>{for(const x of list)near[x.isIntersecting?'add':'delete'](x.target);here()},{rootMargin:'0px 0px -60%'})
  $$('.group').forEach(g=>spy.observe(g))

  // The tools. Each one changes every card.
  const change=more=>{Object.assign(state,more);for(const c of cards)c.mount.set(more);full?.set(more)}
  $('#say').oninput=()=>change({headline:$('#say').value})
  $('#dye').oninput=()=>{change({colour:$('#dye').value});$('#undye').hidden=false}
  $('#undye').onclick=()=>{change({colour:null});$('#undye').hidden=true;$('#dye').focus()}
  $('#hush').onclick=()=>{change({words:!state.words});$('#hush').textContent=state.words?'Hide words':'Show words'}
  const mine=cards.filter(c=>c.own&&!c.mount.flat);let only=false,picked=0
  $('#photo').onclick=()=>{if(!state.photo)return $('#file').click();change({photo:null});only=false;filter();note()}
  $('#file').onchange=async()=>{
    const file=$('#file').files[0];$('#file').value='';if(!file)return
    // The photo chosen last wins, also when an earlier one takes longer to open.
    const turn=++picked,url=URL.createObjectURL(file),i=new Image;i.src=url
    try{
      // A phone photo is far larger than any card, so it is made smaller here, on this device.
      // A drawing in SVG may have no size of its own.
      await i.decode();const w=i.naturalWidth||1600,h=i.naturalHeight||1000,k=Math.min(1,1600/Math.max(w,h)),c=e('canvas',{width:Math.round(w*k),height:Math.round(h*k)});c.getContext('2d').drawImage(i,0,0,c.width,c.height)
      if(turn===picked){change({photo:c});note()}
    }catch{if(turn===picked)note('This browser cannot open that file. Try a JPG or a PNG.')}
    URL.revokeObjectURL(url)
  }
  function note(problem){
    const p=$('#note');$('#photo').textContent=state.photo?'Remove photo':'Use my photo';p.hidden=!problem&&!state.photo
    // The credit belongs to the picture that was there before.
    for(const c of mine)c.querySelector('.from')?.toggleAttribute('hidden',!!state.photo)
    p.replaceChildren(problem??`Your photo is in ${mine.length} of the 22.`,...!problem&&state.photo?[e('button',{textContent:only?'Show all 22':`Show only those ${mine.length}`,onclick(){only=!only;filter();note()}})]:[])
  }
  function filter(){
    const want=$('#find').value.toLowerCase().split(/\s+/).filter(Boolean);let count=0
    for(const g of $$('.group')){
      let any=0;const link=$(`#side>a[href="#${g.id}"]`),lines=link.nextElementSibling.children
      g.querySelectorAll('article').forEach((a,n)=>{const hit=want.every(w=>a.words.includes(w))&&(!only||mine.includes(a));a.hidden=lines[n].hidden=!hit;any+=hit})
      count+=any;g.hidden=link.hidden=!any;link.lastChild.textContent=any;rows(g)
    }
    here()
    $('#none').hidden=count>0
    $('#said').textContent=want.length?count+(count===1?' background':' backgrounds'):''
  }
  // A card that would stand alone in its row gets the whole row.
  function rows(g){
    let half
    for(const a of g.querySelectorAll('article:not([hidden])')){const all=wide.includes(a.id);a.classList.toggle('wide',all);if(all)half?.classList.add('wide');half=all||half?null:a}
    half?.classList.add('wide')
  }
  $('#find').oninput=filter

  // Full screen. Arrow keys go through the cards that are on the page, Escape goes back to the last one shown.
  const dialog=$('#full');let full=null,shown,idle
  const wake=()=>{dialog.classList.remove('calm');clearTimeout(idle);idle=setTimeout(()=>dialog.classList.add('calm'),2600)}
  function put(id){
    const list=cards.filter(c=>!c.hidden),b=backgrounds.find(b=>b.id===id),host=e('div')
    shown=id;full?.stop();$('#stage').replaceChildren(host);full=mountBackground(host,id,{...state});full.alone(true)
    dialog.querySelector('b').textContent=b.name;dialog.querySelector('p span').textContent=`${list.findIndex(c=>c.id===id)+1} of ${list.length}`;
    // Save stays where it is when it cannot work, so the other buttons do not move and the arrow keys go on.
    const keep=dialog.querySelector('.save');keep.setAttribute('aria-disabled',!!full.flat);keep.title=full.flat?'Saving this one needs WebGL, and this browser has none':'';wake()
  }
  const step=by=>{const list=cards.filter(c=>!c.hidden),n=list.findIndex(c=>c.id===shown);put(list[(n+by+list.length)%list.length].id)}
  async function open(id){
    // The browser goes first, because it draws whatever filled the screen last on top.
    try{await document.documentElement.requestFullscreen?.()}catch{}
    if(!dialog.open)dialog.showModal();put(id);dialog.querySelector('.next').focus({focusVisible:false})
  }
  dialog.querySelector('.back').onclick=()=>step(-1);dialog.querySelector('.next').onclick=()=>step(1);dialog.querySelector('.shut').onclick=()=>dialog.close()
  dialog.querySelector('.save').onclick=x=>{if(full.flat)return;const up=innerHeight>innerWidth;save(x.currentTarget,backgrounds.find(b=>b.id===shown),up?1080:1920,up?1920:1080)}
  dialog.onpointermove=dialog.onpointerdown=wake
  dialog.onkeydown=x=>{wake();if(x.key==='ArrowRight'||x.key==='ArrowLeft'){x.preventDefault();step(x.key==='ArrowRight'?1:-1)}}
  dialog.onclose=()=>{clearTimeout(idle);full?.alone(false);full?.stop();full=null;$('#stage').replaceChildren();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});const c=document.getElementById(shown);c.scrollIntoView({block:'nearest',behavior:'instant'});c.querySelector('.fill').focus({preventScroll:true})}
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&dialog.open)dialog.close()})

  if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
  window.backgroundPage={cards,state,prompt,change,open}
})()
