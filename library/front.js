// The wall on the first screen. Point at a bar to open it, or type what you are making and the bars change to match.
(()=>{
  const $=s=>document.querySelector(s),wall=$('.feature'),list=$('.blades'),train=$('#train'),input=$('#brief-q'),tour=$('#tour'),walk=$('#walk')
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches,narrow=matchMedia('(max-width:560px)')
  const own=[...list.children],roof=window.slopRoof
  let open=train,timer,seen=false

  function show(blade){
    if(!blade||blade===open)return
    open?.classList.remove('open');open?.querySelector('video')?.pause()
    open=blade;blade.classList.add('open')
    if(!still)blade.querySelector('video')?.play().catch(()=>{})
  }

  // A mouse opens a bar by pointing. A finger opens it with the first tap and follows the link with the second.
  let ready=false
  // Only a mouse that really moves counts, because the bars also slide under one that is resting.
  let at=''
  list.addEventListener('pointermove',e=>{
    const spot=e.clientX+' '+e.clientY
    if(e.pointerType==='touch'||spot===at)return
    at=spot;stop();show(e.target.closest('.blade'))
  })
  list.addEventListener('pointerdown',e=>{stop();ready=e.pointerType!=='touch'||e.target.closest('.blade')===open},true)
  list.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){stop();show(e.target.closest('.blade'))}})
  list.addEventListener('click',e=>{
    const blade=e.target.closest('.blade')
    if(e.detail&&!ready&&blade!==train)e.preventDefault()
    show(blade)
    if(e.target.matches('.peek'))$('#story-play').focus({preventScroll:true})
  })

  // Moving across the train scene takes it from night to morning.
  let frames
  list.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||open!==train||!e.target.closest('#train')||e.target.closest('.scene'))return
    frames??=Array.from({length:13},(_,n)=>Object.assign(new Image(),{src:'stills/sengkang/'+String(n).padStart(2,'0')+'.webp?v=2'}))
    const r=train.getBoundingClientRect(),n=String(Math.max(0,Math.min(12,Math.floor((e.clientX-r.left)/r.width*15)-1)))
    if(n!==walk.value&&frames[n].complete){walk.value=n;walk.oninput()}
  })

  // Until someone touches it, the wall opens one bar after another.
  const stop=()=>{clearInterval(timer);timer=null;tour.textContent='Play'}
  const start=()=>{
    clearInterval(timer);tour.textContent='Pause'
    timer=setInterval(()=>{
      if(!seen||document.hidden||document.querySelector('dialog[open]'))return
      const bars=[...list.children].filter(b=>b.offsetWidth)
      show(bars[(bars.indexOf(open)+1)%bars.length])
    },3400)
  }
  new IntersectionObserver(l=>seen=l[0].isIntersecting,{threshold:.4}).observe(wall)
  tour.onclick=()=>timer?stop():start()
  if(!still&&!narrow.matches){tour.hidden=false;start()}

  // Type a subject and see it on the wall. Enter still opens the full list of references.
  let ranker,docs,turn=0,wait,now=''
  const script=src=>new Promise((done,fail)=>document.head.append(Object.assign(document.createElement('script'),{src,onload:done,onerror:fail})))
  async function find(text){
    const items=await roof?.load()
    if(!items)return null
    await (ranker??=script('make/match.js'))
    docs??=items.filter(x=>x.image&&!x.deck&&!['term','sign'].includes(x.kind)).map((x,key)=>({x,key,strong:[x.name,x.label,roof.kinds[x.kind],x.more].join(' '),text:x.note}))
    const found=matcher.rank(text,docs).map(r=>docs[r.key].x)
    return found.filter((x,n)=>found.findIndex(y=>y.image===x.image)===n)
  }
  function bar(x){
    const a=Object.assign(document.createElement('a'),{className:'blade',href:x.url}),tag=Object.assign(document.createElement('span'),{className:'tag'})
    a.append(Object.assign(new Image(),{src:x.image,alt:''}),tag)
    tag.append(Object.assign(document.createElement('b'),{textContent:x.name}),({slides:'Slides',website:'Website',poster:'Poster',app:'App style',animation:'Animation',video:'Video',background:'Background'})[x.kind])
    return a
  }
  function hang(blades,first){
    open?.classList.remove('open');open?.querySelector('video')?.pause();open=null
    list.classList.remove('fresh');list.replaceChildren(...blades);void list.offsetWidth;list.classList.add('fresh')
    show(first)
  }
  async function change(){
    const text=input.value.trim(),mine=++turn
    if(!text){if(now){now='';hang(own,train)}$('#found').textContent='';return}
    stop()
    const all=await find(text).catch(()=>null)
    if(mine!==turn||!all)return
    const room=narrow.matches?6:8,best=all.slice(0,room)
    $('#found').textContent=best.length===room?'The '+room+' closest matches':best.length?best.length+(best.length===1?' close match':' close matches'):'No close match yet'
    const key=best.map(x=>x.url).join()
    if(!best.length||key===now)return
    now=key
    // The best match opens near the middle. A short list is filled up with pieces from the first wall.
    const blades=best.map(bar),links=new Set(blades.map(b=>b.href))
    const bars=[...blades,...own.filter(b=>b!==train&&!links.has(b.href))].slice(0,room)
    hang([...bars.slice(-2),...bars.slice(0,-2)],blades[0])
  }
  input.addEventListener('input',()=>{clearTimeout(wait);wait=setTimeout(change,280)})
  for(const b of document.querySelectorAll('#brief-try button'))b.onclick=()=>{input.value=b.textContent;change()}
  if(input.value)change()
})()
