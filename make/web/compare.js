// Shared links contain only catalogue IDs, the chosen screen and display settings.
const webCompare=(()=>{
  const {$,node,listen,route,thumb,swatches}=desk
  const {sites,key}=siteKit
  const modal=$('pair-dialog'),panels=$('pair-panels')
  const narrow=matchMedia('(max-width:720px)')
  let pair=[],screen=0,phone=false,side=0

  function parse(params){
    const ids=params.get('compare')?.split(',')
    if(ids?.length!==2||ids[0]===ids[1])return null
    const selected=ids.map(id=>guide.refs.get(id)?.site)
    return selected.every(Boolean)?selected:null
  }
  function paramsFor(selected,i,mobile,b=0){
    const params=new URLSearchParams({for:'website',compare:selected.map(s=>s.id).join(','),
      screen:i+1,device:mobile?'phone':'desktop'})
    if(b)params.set('side','b')
    return params
  }
  function start(selected,i,mobile){
    const params=paramsFor(selected,i,mobile)
    if(!$('browse').hidden)desk.leaveGallery(params)
    else route(params,false,{fromSite:true,gallerySteps:(history.state?.gallerySteps||0)+1})
  }
  function pick(first,i,mobile,pool=sites,replace=-1){
    const options=$('pair-options')
    function list(a){
      $('pair-label').textContent=a?'Compare with '+a.name:'Choose the first site'
      $('pair-instructions').textContent=a?'Pick another design to see the same screen in both.':'You’ll choose a second site next.'
      options.replaceChildren(...pool.filter(site=>site!==a&&(replace<0||site!==pair[replace])).map(site=>{
        const b=node('button')
        b.dataset.site=site.id
        b.append(thumb(key(site,i),'',false),node('strong','',site.name),node('span','help',site.type))
        b.onclick=()=>{
          if(!a){list(site);options.firstChild.focus();modal.scrollTop=0;return}
          modal.close()
          if(replace>=0){
            pair[replace]=site;side=replace;paint()
          }else start([a,site],i,mobile)
        }
        return b
      }))
    }
    list(first)
    modal.showModal()
    modal.scrollTop=0
  }
  function saved(ids,mobile){
    const pool=ids.map(id=>guide.refs.get(id).site)
    if(pool.length===2)start(pool,0,mobile)
    else pick(null,0,mobile,pool)
  }
  function toggleSide(value){
    side=value
    for(const [i,b] of [...$('pair-tabs').children].entries()){
      b.setAttribute('aria-pressed',String(i===side))
      panels.children[i].hidden=narrow.matches&&i!==side
    }
    route(paramsFor(pair,screen,phone,side),true)
  }
  function paint(){
    document.title=pair.map(s=>s.name).join(' / ')+' · No More Slop'
    panels.classList.toggle('pair-phone',phone)
    for(const b of $('pair-size').children)b.setAttribute('aria-pressed',String((b.dataset.size==='phone')===phone))
    for(const [i,b] of [...$('pair-step').children].entries())b.setAttribute('aria-pressed',String(screen===i))
    $('pair-tabs').replaceChildren(...pair.map((site,i)=>{
      const b=node('button','',site.name)
      b.onclick=()=>toggleSide(i)
      return b
    }))
    panels.replaceChildren(...pair.map((site,i)=>{
      const figure=node('figure'),title=node('div','pair-title'),cap=node('figcaption')
      const img=thumb(key(site,screen,phone),site.name+' / '+site.views[screen][0],false)
      img.draggable=false
      const change=node('button','text-link','Change')
      change.setAttribute('aria-label','Change '+site.name)
      change.onclick=()=>pick(pair[1-i],screen,phone,sites,i)
      const link=node('a','',site.name)
      const params=new URLSearchParams({for:'website',ref:site.id,screen:screen+1,device:phone?'phone':'desktop'})
      link.href=(guide.bundle?'#':'?')+params
      link.onclick=e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
        e.preventDefault()
        route(params,false,{fromPair:true})
      }
      title.append(link,change)
      const meta=node('div','pair-meta')
      meta.append(swatches(site),node('span','',site.type))
      cap.append(meta,node('h3','',site.views[screen][0]),node('p','',site.views[screen][1]))
      figure.append(title,img,cap)
      return figure
    }))
    toggleSide(side)
  }
  function open(selected,params){
    pair=selected
    const requested=Number(params.get('screen'))-1
    screen=Number.isInteger(requested)&&pair.every(s=>s.views[requested])?requested:0
    phone=params.get('device')==='phone'||(!params.has('device')&&narrow.matches)
    side=params.get('side')==='b'?1:0
    paint()
  }
  narrow.addEventListener('change',()=>{if(!$('comparison').hidden)toggleSide(side)})
  for(const [i,b] of [...$('pair-step').children].entries())b.onclick=()=>{screen=i;paint()}
  for(const b of $('pair-size').children)b.onclick=()=>{phone=b.dataset.size==='phone';paint()}
  let point
  panels.onpointerdown=e=>{
    point=null
    if(!narrow.matches||!e.isPrimary||e.button!==0||!e.target.matches('img'))return
    panels.setPointerCapture(e.pointerId)
    point={x:e.clientX,y:e.clientY,id:e.pointerId}
  }
  panels.onlostpointercapture=()=>{point=null}
  panels.onpointerup=e=>{
    if(!point||point.id!==e.pointerId)return
    const dx=e.clientX-point.x,dy=e.clientY-point.y
    point=null
    if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.4))toggleSide(1-side)
  }
  listen('copy-pair',()=>{
    const url='https://yoloizaac.github.io/no-more-slop/make/?'+paramsFor(pair,screen,phone,side)
    desk.copy(url,'Comparison link copied')
  })
  function use(all){
    const [a,b]=pair
    const beats=(all?[0,1,2]:[screen]).map(i=>({
      role:'Comparison '+(i+1),title:a.name,body:b.name,seconds:6,layout:'compare',
      art:key(a,i,phone),second:key(b,i,phone),
      cue:pair.map(site=>site.name+' / '+site.views[i][0]+'. '+site.views[i][1]).join('\n')
    }))
    project.start({version:1,name:a.name+' vs '+b.name,format:'wide',theme:'linen',beats},true)
  }
  listen('pair-project',()=>use(false))
  listen('pair-all',()=>use(true))
  return {parse,open,pick,saved}
})()
