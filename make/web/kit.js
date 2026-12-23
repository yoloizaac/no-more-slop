// A website is a group of real responsive views. The live preview and HTML
// download use the same document, including pictures, controls and type.
const siteKit=(()=>{
  const sites=[]
  const credits={
    'court':["web/images/court.webp","Miguel Picq","https://unsplash.com/photos/minimalist-concrete-courtyard-with-white-furniture-plants-and-geometric-shadows-poEga0PVyPs"],
    'wall':["web/images/wall.webp","studiopipin","https://unsplash.com/photos/modern-concrete-architecture-with-geometric-shapes-and-light-1NIED8rkWwc"],
    'hall':["web/images/hall.webp","Anastashia Nadya Angkasa","https://unsplash.com/photos/modern-architectural-passage-with-sunlight-and-shadows-XnAubvnRnYU"],
    'light':["web/images/light.webp","Kto.to. Radek","https://unsplash.com/photos/concrete-pillars-in-modern-courtyard-eSrbOAR2AXs"],
    'ridge':["web/images/ridge.webp","Maciej Marko","https://unsplash.com/photos/mountain-peaks-reflecting-in-calm-lake-NQIOEUHh3jQ"],
    'dawn':["web/images/dawn.webp","Maciej Marko","https://unsplash.com/photos/mountain-reflected-in-lake-at-golden-hour-yQjGSDzT3aU"],
    'climb':["web/images/climb.webp","Rafael Peier","https://unsplash.com/photos/sunlit-alpine-peaks-reflecting-in-a-tranquil-mountain-lake-wfCntnk7hpA"],
    'lake':["web/images/lake.webp","Anne Nicole","https://unsplash.com/photos/mountain-lake-reflection-at-sunrise-yyjjeD2VbPE"],
    'stone':["web/images/stone.webp","Jocelyn Morales","https://unsplash.com/photos/brown-ceramic-cup-on-white-ceramic-saucer-85u5oGSBJ1s"],
    'milk':["web/images/milk.webp","WARION Taipei","https://unsplash.com/photos/minimalist-photography-of-two-white-ceramic-vases-8QIAj5tHDdc"],
    'reed':["web/images/reed.webp","Kasia Sikorska","https://unsplash.com/photos/a-white-vase-sitting-on-top-of-a-white-table-71EoX-X3LNU"],
    'wave':["web/images/wave.jpg","Katsushika Hokusai","https://www.metmuseum.org/art/collection/search/45434"],
    'wave-2':["web/images/wave-2.jpg","Katsushika Hokusai","https://www.metmuseum.org/art/collection/search/56353"],
    'wave-3':["web/images/wave-3.jpg","Katsushika Hokusai","https://www.metmuseum.org/art/collection/search/36491"],
    'watch':["../films/aphelion/shot-1.webp"],
    'dial':["../films/aphelion/shot-2.webp"],
    'corvid-light':["web/images/corvid-light.webp"],
    'corvid-paint':["web/images/corvid-paint.webp"],
    'corvid-road':["web/images/corvid-road.webp"],
    'fifty-parts':["web/images/fifty-parts.webp"],
    'fifty-face':["web/images/fifty-face.webp"],
    'fifty-glow':["web/images/fifty-glow.webp"],
    'clack-parts':["web/images/clack-parts.webp"],
    'late-day':["web/images/late-day.webp"],
    'late-lid':["web/images/late-lid.webp"],
    'late-burn':["web/images/late-burn.webp"],
    'jelly':["../films/soundings/shot-7.webp"],
    'shoal':["../films/soundings/shot-8.webp"],
    'shafts':["../films/soundings/shot-4.webp"],
    'bird':["../stills/current/pack-gallery/67.webp"],
    'crane':["../stills/current/pack-gallery/72.webp"],
    'music':["../stills/current/pack-gallery/70.webp"],
    'tray-base':["web/images/tray-base.webp"],
    'tray-bounce':["web/images/tray-bounce.webp"],
    'tray-mask':["web/images/tray-mask.webp"],
    'eyes':["../stills/current/pack-gallery/68.webp"],
    'cards':["../stills/current/pack-gallery/69.webp"],
    'cove':["../stills/current/pack-gallery/61.webp"],
    'studio':["../stills/current/pack-gallery/57.webp"],
    'folded':["../stills/current/pack-gallery/04.webp"],
  }
  const fonts={
    sans:['geist-var','Geist','100 900'],
    mono:['geist-mono-var','Geist Mono','100 900'],
    display:['bs-stencil-var','BS Stencil','100 900'],
    soft:['alegreya-sans-800','Alegreya Sans','800'],
    warm:['alegreya-sans-500','Alegreya Sans','500'],
    fat:['shrikhand-400','Shrikhand','400'],
    tall:['archivo-extra-condensed-900','Archivo Tall','900'],
    plate:['archivo-condensed-850','Archivo Condensed','850'],
    slip:['courier-prime-700','Courier Prime','700'],
    typed:['courier-prime-400','Courier Prime','400'],
    grocer:['bodoni-moda-850','Bodoni Fat','850'],
    tech:['chakra-petch-700','Chakra Petch','700'],
    gothic:['grenze-gotisch-800','Grenze Gotisch','800']
  }
  const base=`
*{box-sizing:border-box}
html{font:450 16px/1.45 Geist,Arial,sans-serif}
body,h1,h2,h3,p,ul,dl,dd,figure{margin:0}
body{background:var(--paper);color:var(--ink);letter-spacing:-.02em}
[hidden]{display:none!important}
button,input,select{font:inherit;color:inherit;letter-spacing:inherit}
button{cursor:pointer;border:0;background:none;padding:0}
a{color:inherit}
button,input,select,a{touch-action:manipulation}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid currentColor;outline-offset:4px}
button:disabled{cursor:default;opacity:.45}
img,svg{display:block;max-width:100%}
img{object-fit:cover}
header,nav,.row{display:flex;align-items:center}
header,.space{justify-content:space-between}
nav{gap:clamp(14px,2.7vw,44px)}
nav button{min-height:44px;font-size:clamp(13px,1.15vw,18px)}
nav button[aria-current=page],nav button:hover{text-decoration:underline;text-underline-offset:6px}
.mono{font:500 clamp(11px,.91vw,15px)/1.45 "Geist Mono",monospace;text-transform:uppercase;letter-spacing:.055em}
.serif{font-family:Georgia,"Times New Roman",serif;font-weight:400}
.tight{line-height:.93;letter-spacing:-.065em}
@media(prefers-reduced-motion:no-preference){[data-view]:not([hidden]){animation:enter .35s ease-out both}@keyframes enter{from{opacity:.36;transform:translateY(4px)}}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`
  // This runs inside a stand-alone example. Only local buttons change its state.
  function start(first,behavior){
    const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
    const views=all('[data-view]')
    function show(index){
      if(!Number.isInteger(index)||index<0||index>=views.length)return
      for(const [n,view] of views.entries())view.hidden=n!==index
      for(const b of all('[data-tab]')){
        if(+b.dataset.go===index)b.setAttribute('aria-current','page')
        else b.removeAttribute('aria-current')
      }
      document.body.dataset.screen=index
      window.scrollTo(0,0)
      if(parent!==window)parent.postMessage({kind:'website-view',index},'*')
    }
    for(const b of all('[data-go]'))b.addEventListener('click',()=>show(+b.dataset.go))
    window.addEventListener('message',event=>{
      if(event.source===parent&&event.data?.kind==='website-choose')show(event.data.index)
    })
    behavior({$,all,show})
    const requested=Number(location.hash.slice(1))-1
    show(Number.isInteger(requested)&&views[requested]?requested:Number(document.body.dataset.start??first))
  }
  const pending=new Map()
  async function resource(path){
    const included=window.referenceBundle?.assets[path]
    if(included)return included
    if(!pending.has(path)){
      const request=fetch(path).then(r=>{
        if(!r.ok)throw Error('Could not load '+path)
        return path.endsWith('.txt')?r.text():r.blob().then(file=>new Promise((resolve,reject)=>{
          const reader=new FileReader()
          reader.onload=()=>resolve(reader.result)
          reader.onerror=reject
          reader.readAsDataURL(file)
        }))
      }).catch(err=>{pending.delete(path);throw err})
      pending.set(path,request)
    }
    return pending.get(path)
  }
  const sources=site=>site.images.map(k=>credits[k]).filter(x=>x[1])
  async function build(site,screen=0){
    const links=sources(site).map(([,artist,url])=>artist+' '+url).join('\n')
    const [faces,ofl,images]=await Promise.all([
      Promise.all(['sans','mono',...(site.fonts||[])].map(async k=>{
        const [file,family,weight]=fonts[k]
        const data=await resource('../shared/fonts/'+file+'.woff2')
        return '@font-face{font-family:"'+family+'";src:url("'+data+'") format("woff2");font-weight:'+weight+';font-display:swap}'
      })),
      resource('../shared/fonts/OFL.txt'),
      Promise.all(site.images.map(async k=>[k,await resource(credits[k][0])]))
    ])
    const assets=Object.fromEntries(images)
    const body=site.html.replace(/src="@([\w-]+)"/g,(_,key)=>{
      if(!assets[key])throw Error('Missing asset '+key)
      return 'src="'+assets[key]+'"'
    })
    const [paper,ink,accent]=site.palette
    const first=Number.isInteger(screen)&&site.views[screen]?screen:0
    return '<!doctype html>\n<html lang="en"><head>\n<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+site.name+'</title>\n<style>\n/* '+links+'\n'+ofl+' */\n'+faces.join('\n')+
      '\n:root{--paper:'+paper+';--ink:'+ink+';--accent:'+accent+'}'+base+'\n'+site.css+
      '\n</style></head>\n<body data-start="'+first+'">\n'+body+'\n<script>('+start.toString()+')('+first+','+(site.setup||function(){}).toString()+')<'+
      '/script>\n</body></html>'
  }
  function add(site){
    sites.push(site)
  }
  const key=(site,index,phone=false)=>'web-'+site.id+'-'+(index+1)+(phone?'-phone':'')
  const url=(site,index,phone=false)=>'web/screens/'+key(site,index,phone)+'.webp'
  return {add,sites,key,url,sources,build}
})()
