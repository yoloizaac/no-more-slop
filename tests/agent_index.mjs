// Writes catalog.json, llms.txt and launch/checklist.md from the scripts that draw the library page,
// so an AI agent reads the same references a visitor sees.
//   node tests/agent_index.mjs           rebuild both files
//   node tests/agent_index.mjs --check   exit 1 if a file is out of date
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import {fileURLToPath} from 'node:url'

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const site='https://yoloizaac.github.io/no-more-slop/'
const make=site+'make/'

// Anything a drawing script touches while loading answers with this stand-in.
const blank=new Proxy(function(){},{
  get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='then'?undefined:blank,
  apply:()=>blank,construct:()=>blank,set:()=>true
})
const page={console,URL,URLSearchParams,structuredClone,performance,setTimeout,clearTimeout,TextEncoder,TextDecoder,
  document:blank,navigator:blank,Image:blank,Path2D:blank,OffscreenCanvas:blank,matchMedia:()=>blank,
  localStorage:{getItem:()=>null,setItem(){},removeItem(){}},
  location:{search:'',hash:'',pathname:'/',href:make},history:{},
  addEventListener(){},requestAnimationFrame(){},cancelAnimationFrame(){},fetch:()=>new Promise(()=>{})}
page.window=page.self=page.globalThis=page
vm.createContext(page)
const html=fs.readFileSync(path.join(root,'make/index.html'),'utf8')
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"?]+)/g)].map(m=>m[1])
const last=scripts.indexOf('catalog.js')
if(last<0)throw Error('make/index.html no longer loads catalog.js')
// The shared bar draws no references.
for(const src of scripts.slice(0,last+1).filter(s=>!s.endsWith('shared/roof.js'))){
  const file=path.join(root,'make',src)
  vm.runInContext(fs.readFileSync(file,'utf8'),page,{filename:file})
}
const {guide,siteKit,posterKit,fieldGuide}=vm.runInContext('({guide,siteKit,posterKit,fieldGuide})',page)

const missing=[]
const inside=name=>{if(!fs.existsSync(path.join(root,name)))missing.push(name);return site+name}
function picture(relative){
  if(!relative)return
  const url=new URL(relative,make)
  const file=decodeURIComponent(url.href.slice(site.length).split(/[?#]/)[0])
  if(!url.href.startsWith(site)||!fs.existsSync(path.join(root,file)))missing.push(relative)
  return url.href
}
const words=text=>[...new Set(text.toLowerCase().split(/[\s,/]+/).filter(Boolean))]
const beatImage=id=>{
  const v=guide.visual(id)
  return picture(v?.custom?'posters/'+v.custom+'.webp':v?.image)
}
function cover(d){
  if(d.site)return siteKit.url(d.site,0)
  if(d.film||d.field!=null)return guide.visual(d.hero).image
  return 'posters/'+d.id+'.webp'
}
const references=guide.library.map(d=>{
  const [,background,text,accent,font]=guide.themes[d.theme]
  const palette=d.site?{background:d.site.palette[0],text:d.site.palette[1],accent:d.site.palette[2],colours:[...d.site.palette]}:
    {background,text,accent}
  return {id:d.id,format:d.format,formatName:guide.formats[d.format],name:d.name,why:d.why,method:d.method,
    tags:words(d.site?['website',d.site.category,d.site.tags].join(' '):d.tags),
    palette,type:d.site?d.site.type:font,
    url:make+'?'+(d.field!=null?new URLSearchParams(fieldGuide.params(d.field)):'ref='+encodeURIComponent(d.id)),
    image:picture(cover(d)),
    beats:d.beats.map(b=>({seconds:Math.round(b.seconds*100)/100,role:b.role,title:b.title,layout:guide.kinds[b.layout],
      cue:b.cue,image:b.layout==='type'?undefined:beatImage(b.art)}))}
})
const posters=[...posterKit.series.flatMap(s=>s.items.map(d=>({id:d.id,name:d.name,series:s.name,why:d.why,
  url:make+'?for=poster&poster='+encodeURIComponent(d.id),image:picture(posterKit.thumb(d)),colours:[...d.colours]}))),
  ...guide.glass.map(g=>({id:g.id,name:g.name,series:'Fluted glass',why:g.why,url:make+g.href,image:picture(g.image),colours:[...g.colours]}))]
const howToUse='Choose up to three references that fit the brief and open their links. Adapt the structure, palette, type and pacing to the project. '+
  'Write with the project’s own words, facts and pictures. Never copy sample text, sample brands or logos. A brand guide takes priority over anything here. '+
  'Geist is the font of this library itself, so pick a headline font that suits the project. Before you finish, check the work against every entry in terms and in signs that suits it. For a video, also check videoSigns. For a website the public will use, also go through launch.'

const motion=vm.createContext({window:{},console})
const small=vm.runInContext(['tap','change','headline','around','fields','point'].map(f=>fs.readFileSync(path.join(root,'moves/'+f+'.js'),'utf8')).join('\n')+'\n;({groups,moves})',motion)
const {scrolls}=vm.runInContext(fs.readFileSync(path.join(root,'scroll/effects.js'),'utf8')+'\n;({scrolls})',vm.createContext({}))
const {scenes}=vm.runInContext(fs.readFileSync(path.join(root,'openings/scenes.js'),'utf8')+'\n;({scenes})',vm.createContext({}))
const looks=vm.runInContext(['kit','quiet','touch','pictures','loud','numbers'].map(f=>fs.readFileSync(path.join(root,'styles/'+f+'.js'),'utf8')).join('\n')+'\n;styles',vm.createContext({}))
const {terms,termGroups}=vm.runInContext(fs.readFileSync(path.join(root,'terms/words.js'),'utf8')+'\n;({terms,termGroups})',vm.createContext({}))
const {signs,signGroups,signFaults}=vm.runInContext(fs.readFileSync(path.join(root,'signs/words.js'),'utf8')+'\n;({signs,signGroups,signFaults})',vm.createContext({}))
const {videoSigns}=vm.runInContext(fs.readFileSync(path.join(root,'signs/video/signs.js'),'utf8')+'\n;({videoSigns})',vm.createContext({}))
const {launch,launchGroups,launchNeeds,launchText}=vm.runInContext(fs.readFileSync(path.join(root,'launch/list.js'),'utf8')+'\n;({launch,launchGroups,launchNeeds,launchText})',vm.createContext({}))
const {backgrounds,backgroundGroups}=vm.runInContext(fs.readFileSync(path.join(root,'backgrounds/words.js'),'utf8')+'\n;({backgrounds,backgroundGroups})',vm.createContext({}))
const {rows,image:still}=vm.runInContext(fs.readFileSync(path.join(root,'library/reviews.js'),'utf8')+'\n;collection',vm.createContext({}))

const line=(name,url,note)=>'- ['+name+']('+url+'): '+note
const moving=[
  ['Motion studio','motion/studio/','Five moving slides to edit and export: Fox & Owl, Still Points, Ticket Office, Selvedge and Full Circle.','fox-and-owl'],
  ['Cloth','motion/cloth/','One-page website for a wool mill.','cloth'],
  ['Plate','motion/plate/','One-page website for a studio that tunes rooms and speakers.','plate'],
  ['Poster','motion/poster/','One-page website for a street market.','poster'],
  ['Record','motion/record/','One-page website with a vinyl record visitors can drag.','record'],
  ['Site studio','motion/site/','Edit any of the four websites and download it as a single HTML file.','card']
]
const styles=looks.map(s=>({id:s.id,name:s.name,when:s.when,rules:[...s.rules],avoid:s.ruin,type:s.type,url:site+'styles/#'+s.id,image:picture('../styles/shots/'+s.id+'.webp')}))
const moves=small.moves.map(m=>{const [,group,colour]=small.groups.find(g=>g[0]===m.group);return {id:m.id,name:m.name,group,use:m.use,detail:m.see,touch:m.touch,url:site+'moves/#'+m.id,colour}})
  .concat(scrolls.map(m=>({id:m.id,name:m.name,group:'Scroll',use:m.use,detail:m.see,url:site+'scroll/#'+m.id,image:picture('../scroll/shots/'+m.id+'.webp'),colour:m.colour})))
const openings=scenes.map(m=>({id:m.id,name:m.name,use:m.use,detail:m.see,words:m.words,idea:m.from[0]+', '+m.from[1],url:site+'openings/#'+m.id,image:picture('../openings/shots/'+m.id+'.webp'),colour:m.colour}))
const templates=moving.map(([name,url,why,clip])=>({name,why,format:name==='Motion studio'?'slides':'website',url:site+url,image:picture('../motion/clips/'+clip+'.jpg')}))
const films=[['Change','change/','One question breaks into a dozen objects. Four cuts, 20 seconds.','change/shot-2.webp'],
  ['Change II','change/ii/','A puzzle breaks into 27 moving blocks. Five cuts, 23 seconds.','change/ii/shot-2.webp'],
  ['The last light','last-light/','A short film set in Sengkang at 1:14 am. 24 seconds.','last-light/window.jpg']
].map(([name,url,why,image])=>({name,why,url:site+url,image:picture('../'+image)}))
const words20=terms.map(t=>({id:t.id,name:t.name,group:termGroups.find(g=>g[0]===t.group)[1],what:t.what,check:t.check+(t.web?' '+t.web:''),code:t.code,
  suits:t.still?'websites, apps, slides, posters and video':'websites and apps',tags:words(t.also),url:site+'terms/#'+t.id,image:picture('../terms/shots/'+t.id+'.webp')}))
const signs30=signs.map(s=>({id:s.id,name:s.name,group:signGroups.find(g=>g[0]===s.group)[1],why:s.why,fix:s.fix+(s.web?' '+s.web:''),fine:s.fine,
  suits:s.still?'websites, apps, slides, posters and video':'websites and apps',tags:words(s.also),url:site+'signs/#'+s.id,image:picture('../signs/shots/'+s.id+'.webp')}))
const signsVideo=videoSigns.map(s=>({id:s.id,name:s.name,group:'Video edits',why:s.why,fix:s.fix,check:s.ask,suits:'video and animation',url:site+'signs/video/#'+s.id,image:picture('../signs/video/shots/'+s.id+'.webp')}))
const grounds22=backgrounds.map(b=>({id:b.id,name:b.name,group:backgroundGroups.find(g=>g[0]===b.group)[1],what:b.what,when:b.when,careful:b.careful,make:b.make,
  tags:words(b.also),url:site+'backgrounds/#'+b.id,code:inside('backgrounds/code/'+b.id+'.html'),image:picture('../backgrounds/shots/'+b.id+'.webp')}))
const launch42=launch.map(c=>({id:c.id,name:c.name,group:launchGroups.find(g=>g[0]===c.group)[1],needed:c.needs.length?c.needs.map(n=>launchNeeds.find(x=>x[0]===n)[1]):'every site',do:c.do,proof:c.prove,url:site+'launch/#'+c.id}))
const collection=rows.map(r=>({id:r.id,name:r.title,group:r.group,type:r.face,url:site+r.path+'/index.html#'+r.slide,image:picture('../'+still(r))}))
if(missing.length)throw Error('Files missing from the repo: '+[...new Set(missing)].join(', '))
const catalog=JSON.stringify({site,howToUse,count:references.length,references,posters,styles,moves,openings,templates,films,backgrounds:grounds22,terms:words20,signs:signs30,videoSigns:signsVideo,launch:launch42,collection},null,1)+'\n'

const llms=[
  '# No More Slop','',
  '> A free library of '+references.length+' design references and '+posters.length+' editable posters for websites, slides, demos, explainers, launches and short videos.','',
  'It is one website. The [front page]('+site+') lists everything and filters it by slides, websites, posters, app styles, animations, videos, backgrounds, design terms and AI signs.','',
  'How to use this library when you design something:','',
  '1. Read [catalog.json]('+site+'catalog.json). It has the palette, type, method, shot timings and image links for every reference, plus the posters, app styles, animations (moves), openings for a website, templates, films, backgrounds, design terms (terms), signs of AI-made work (signs, and videoSigns for video edits), checks before a website goes public (launch) and animated slides (collection).',
  '2. Choose up to three references that fit the brief. Match the format first, then the subject and mood.',
  '3. Open their links and images before you design. The pages need JavaScript, so use the image links if you cannot run it.',
  '4. Adapt the structure, palette, type and pacing to the project. Vary the choice between projects. Geist is the font of this library itself, so pick a headline font that suits the project.',
  '5. Write with the project’s own words, facts and pictures. Never copy sample text, sample brands or logos.',
  '6. Before you finish, check the work against the '+terms.length+' design terms and the '+signs.length+' signs of AI-made work at the end of this file and fix what fails. For a video, also check the '+videoSigns.length+' signs of an AI-made video.',
  '7. A website can be checked by a program too. Load '+site+'signs/check.js in the finished page and call vibeCheck(). It returns the signs and faults it found and where they are. Nothing leaves the page.',
  '8. A website should be built around one real thing from its subject, shown big and used to explain something. An apple that rots as you scroll says more about hidden decay than three cards do. Give each screen one idea, a short headline and room around it, and give the page one action.',
  '9. Before the public uses a website, work through ['+launch.length+' launch checks]('+site+'launch/checklist.md). They cover security, broken pages, privacy, search, releases, alerts and AI features. Each has a proof to see before you call it done.',
  '10. A brand guide or a specific brief takes priority over anything here.','',
  ...Object.entries(guide.formats).flatMap(([id,name])=>['## '+name,'',
    ...references.filter(r=>r.format===id).map(r=>line(r.name,r.url,r.why)),'']),
  ...posterKit.series.flatMap(s=>['## Posters: '+s.name,'',s.about,'',
    ...posters.filter(p=>p.series===s.name).map(p=>line(p.name,p.url,p.why)),'']),
  '## Posters: Fluted glass','','Three posters from one maker. Add a photo and save a poster, a slide or a story.','',
  ...posters.filter(p=>p.series==='Fluted glass').map(p=>line(p.name,p.url,p.why)),'',
  '## App styles','','One weather app drawn in '+looks.length+' styles, all showing the same facts. Open one for its rules, its colours, and the code or a prompt to copy.','',
  ...looks.map(s=>line(s.name,site+'styles/#'+s.id,s.when+' '+s.rules[0]+' Avoid: '+s.ruin)),'',
  '## Small animations','',small.moves.length+' small animations for buttons, waits, menus, forms, headlines, switches and pointers. Each has its own HTML, CSS and script to copy, and stays still for people who ask for less motion.','',
  ...small.groups.flatMap(([id,name,,note])=>['### '+name,'',note,'',...small.moves.filter(m=>m.group===id).map(m=>line(m.name,site+'moves/#'+m.id,m.use+' '+m.see+(m.touch?' Touch: '+m.touch:''))),'']),
  '## Scroll effects','',scrolls.length+' full-screen effects that run on the scroll position. Each has its own HTML, CSS and script to copy, and is one still picture for people who ask for less motion. One or two on a page is plenty.','',
  ...scrolls.map(m=>line(m.name,site+'scroll/#'+m.id,m.use+' '+m.see)),'',
  '## Openings people remember','',scenes.length+' first screens for a portfolio or a small business, each built around one joke that belongs to its owner. Each has its own HTML, CSS and script to copy, and a still picture for people who ask for less motion. The people in them are made up, apart from Albrecht Dürer. Take the idea, then use your own subject, words and object.','',
  ...openings.map(m=>line(m.name,m.url,m.use+' '+m.detail)),'',
  '## Nine moving designs','',
  'See all nine in the [gallery]('+site+'motion/).','',
  ...moving.map(([name,url,note])=>line(name,site+url,note)),'',
  '## Backgrounds','',backgrounds.length+' backgrounds, each drawn for a subject it belongs to. Open one to try your own words, colour and photo, then copy its code. The same code is a page of its own at '+site+'backgrounds/code/NAME.html, with the name that follows # in the links below. A background needs a reason, so choose the one your subject brings along.','',
  ...backgroundGroups.flatMap(([id,name])=>['### '+name,'',...backgrounds.filter(b=>b.group===id).map(b=>line(b.name,site+'backgrounds/#'+b.id,b.what+' For: '+b.when+' Careful: '+b.careful)),'']),
  '## Design terms','',terms.length+' details to check in the finished work. Each link shows the same picture without the detail and with it. Those marked for the web only suit websites and apps.','',
  ...termGroups.flatMap(([id,name])=>['### '+name,'',...words20.filter(t=>t.group===name).map(t=>line(t.name+(t.suits.includes('slides')?'':' (web)'),t.url,t.what+' '+t.check)),'']),
  '## Signs of AI-made work','',signs.length+' things that make people say a machine made this, each with what to do instead. One on its own proves nothing. Those marked for the web only show up on websites and apps.','',
  ...signGroups.flatMap(([id,name])=>['### '+name,'',...signs30.filter(s=>s.group===name).map(s=>line(s.name+(s.suits.includes('slides')?'':' (web)'),s.url,s.why+' '+s.fix+' '+s.fine)),'']),
  '### Other faults on websites','','The checker reports these too.','',...Object.values(signFaults).map(f=>'- '+f),'',
  '## Signs of an AI-made video','',videoSigns.length+' things about cuts, movement and captions that make people say an AI edited this. Each link plays the sign next to its fix. Check the finished file, not the plan.','',
  ...signsVideo.map(s=>line(s.name,s.url,s.why+' '+s.fix+' Check: '+s.check)),''
].join('\n')

const checklist='# Before a website goes public\n\nThe same list with ticks is at '+site+'launch/. Lines marked with a condition only apply to a site that does that.\n\n'+
  launchText(launchNeeds.map(n=>n[0])).replace(/^- \[ \] (.+?)\. /gm,(line,name)=>{const c=launch.find(c=>c.name===name);return c.needs.length?line+'('+c.needs.map(n=>launchNeeds.find(x=>x[0]===n)[1]).join(', or ')+'.) ':line})
const outputs={'catalog.json':catalog,'llms.txt':llms,'launch/checklist.md':checklist}
const read=file=>fs.existsSync(file)?fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'):null
if(process.argv.includes('--check')){
  const stale=Object.keys(outputs).filter(name=>read(path.join(root,name))!==outputs[name])
  if(stale.length){console.error('Out of date: '+stale.join(', ')+'. Run node tests/agent_index.mjs');process.exit(1)}
  console.log('catalog.json, llms.txt and the launch checklist match the library')
}else{
  for(const [name,text] of Object.entries(outputs)){
    fs.writeFileSync(path.join(root,name),text)
    console.log(name,Buffer.byteLength(text)+' bytes')
  }
  const counts=Object.keys(guide.formats).map(f=>f+' '+references.filter(r=>r.format===f).length)
  console.log(references.length+' references ('+counts.join(', ')+'), '+posters.length+' posters')
}
