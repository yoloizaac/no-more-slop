// Looks at a page the way the browser drew it, and reports the 30 signs of a vibe-coded site plus common faults.
// One file, no dependencies, and it sends nothing anywhere. Load it and call vibeCheck(). This library, its tests and the vibe-check skill all use this file.
// Put data-vibe-skip on anything that shows a sign on purpose, such as an example.
// A sign the whole page has on purpose goes on the html tag, as in data-vibe-keep="default-fonts" for a brand that owns its font. It is still reported, as kept.
(()=>{
const signNames=[['harsh-gradients','Harsh gradients'],['lucide-icons','Lucide icons'],['pure-white','Pure white background'],['rainbow-colouring','Rainbow colouring'],
  ['drop-shadows','Drop shadows'],['three-cards','Three feature cards in a row'],['emojis','Emojis'],['liquid-glass','Liquid glass'],['em-dashes','Em dashes'],
  ['default-fonts','Inter, Geist or Space Grotesk'],['left-stripe','Coloured left stripe'],['fake-testimonials','Fake testimonials'],['bento-grids','Bento grids'],
  ['terminal-window','Terminal window'],['not-x-its-y','“It’s not X, it’s Y”'],['checkmark-bullets','Checkmark bullets'],['pricing-tiers','Three pricing tiers'],
  ['no-demo','No real product demo'],['soft-corners','Soft corner radius'],['purple-and-black','Purple and black'],['no-skeletons','No skeleton loaders'],
  ['radial-orbs','Radial orbs'],['dot-grids','Dot grids'],['sparkle-icons','Sparkle icons'],['animated-arrows','Animated arrows'],['no-terms','No terms page'],
  ['no-privacy','No privacy policy'],['hover-animations','Hover animations'],['neon-colours','Neon colours'],['basic-pastels','Basic pastel colours']]

const near=(a,b,by=4)=>Math.abs(a-b)<=by
const turn=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b))
const plural=(n,one,many=one+'s')=>n+' '+(n===1?one:many)
// Splits a CSS list at the commas that are not inside brackets.
const parts=t=>{const out=[];let deep=0,s='';for(const c of t){if(c==='(')deep++;if(c===')')deep--;if(c===','&&!deep){out.push(s.trim());s=''}else s+=c}if(s.trim())out.push(s.trim());return out}
const price=/(?:[$€£¥₹₱฿]|\b(?:SGD|USD|EUR|GBP|RM|Rp)\s?)\s?\d/
// Names language models like to give to people who do not exist. Real people have them too, so one alone proves nothing.
const stock=/\b(Sarah (Chen|Johnson|Mitchell|Williams|Kim)|Marcus (Johnson|Chen|Rivera|Webb|Williams)|Emily (Rodriguez|Chen|Watson|Carter|Zhang)|Michael (Chen|Torres|Rodriguez)|David (Kim|Park|Chen)|Alex (Rivera|Chen|Morgan|Thompson)|Priya (Sharma|Patel)|Jessica (Lee|Martinez)|Elena (Rodriguez|Vasquez|Rossi)|Maya (Patel|Alvarez|Chen)|Daniel (Kim|Okafor)|Jane Doe|John (Doe|Smith))\b/
const pretty=/\b(supercharg\w+|unleash\w*|elevat(?:e|es|ing) your|seamless(?:ly)?|revolutioni[sz]\w+|empower\w*|effortless(?:ly)?|cutting[- ]edge|next[- ]gen\w*|game[- ]chang\w+|unlock (?:the|your)\w*|transform (?:your|the way)|to the next level|all[- ]in[- ]one|world[- ]class|built for the modern|the future of)\b/gi
// “It’s not X, it’s Y” and its relatives. Plain facts such as “We are not open on Monday. We are open on Tuesday” pass.
const sentences=[
  /\b(?:it|this|that|we|they|you)(?:[’']s|[’']re| is| are)? not (?:just|only|merely|simply|about(?! to\b)) [^.!?\n]{2,70}?(?:[,;:—–.]|\s-\s)\s*(?:it|this|that|we|they|you)(?:[’']s|[’']re| is| are)\b/i,
  /\b(?:it|this|that)(?:[’']s| is) not (?:an?|the|your|another) [^.!?\n]{2,60}?(?:[,;:—–.]|\s-\s)\s*(?:it|this|that)(?:[’']s| is) (?:an?|the|your)\b/i,
  /\b(?:isn|aren)[’']t (?:just|only|about) [^.!?\n]{2,70}?[,;:—–.]\s*(?:it|this|that|we|they)(?:[’']s|[’']re| is| are)\b/i,
  /\bisn[’']t (?:an?|the|your|another) [^.!?\n]{2,60}?[,;:—–.]\s*(?:it|this|that)(?:[’']s| is) (?:an?|the|your)\b/i,
  /\bno (?:more )?[^.!?,\n]{2,42}[.,] (?:and )?no (?:more )?[^.!?,\n]{2,42}[.,] (?:just|only)\b/i,
  /\bstop [^.!?\n]{3,50}[.!,;—–] ?start \w+ing\b/i,
  /\bdon[’']t need (?:another|more|a better) [^.!?\n]{2,50}[.,;—–] ?(?:you|we|they) need\b/i]
// Fine inside a paragraph, a tell in a headline.
const tagline=/\bnot (?:just|merely) [^.!?\n]{2,60}?[,;—–]?\s*but\b/i

function vibeCheck(doc=document){
  const win=doc?.defaultView,html=doc?.documentElement,body=doc?.body
  if(!win||!body||!html.clientWidth)throw new Error('vibeCheck needs a page that is on the screen. This one has no size.')
  const W=html.clientWidth,H=win.innerHeight||900,tall=html.scrollHeight,phone=W<700
  const skip='script,style,noscript,template,[data-vibe-skip]',english=/^(en(?![a-z])|$)/i.test(html.lang)

  const boxes=new Map,styles=new Map,said=new Map
  const box=e=>{if(!boxes.has(e))boxes.set(e,e.getBoundingClientRect());return boxes.get(e)}
  const style=e=>{if(!styles.has(e))styles.set(e,win.getComputedStyle(e));return styles.get(e)}
  const plain=e=>{if(!said.has(e))said.set(e,(e.innerText??e.textContent??'').replace(/\s+/g,' ').trim());return said.get(e)}
  const area=e=>box(e).width*box(e).height,share=e=>area(e)/(W*H)

  // Every element that can be seen. Sections that wait for a scroll script to fade in are looked at too. Closed menus and hints are not.
  const all=[body],roots=[body],late=[]
  // A slide that lies on the same spot as the one on show is not late, it waits for its turn.
  const stacked=(e,n)=>[...n.children].some(o=>o!==e&&+style(o).opacity>.5&&near(box(o).top,box(e).top)&&near(box(o).left,box(e).left))
  const walk=n=>{for(const e of n.children){
    if(e.matches(skip))continue
    if(+style(e).opacity<.05){
      if(!/static|relative|sticky/.test(style(e).position)||area(e)<W*H*.04||plain(e).length<30||stacked(e,n))continue
      late.push(e)
    }
    all.push(e);if(e.shadowRoot){roots.push(e.shadowRoot);walk(e.shadowRoot)}if(e.localName!=='svg')walk(e)
  }}
  walk(body)
  const seen=all.filter(e=>{const b=box(e);return b.width>1&&b.height>1&&b.right+win.scrollX>0&&(e.checkVisibility?.({visibilityProperty:true})??style(e).visibility!=='hidden')})
  const visible=new Set(seen)
  const kids=e=>[...e.children].filter(c=>visible.has(c)&&!/absolute|fixed/.test(style(c).position))
  const presses=e=>!!e.closest('a[href],button,input,select,textarea,label,summary,[role=button],[role=link],[role=tab],[onclick]')||style(e).cursor==='pointer'
  const icons=seen.filter(e=>e.localName==='svg'&&box(e).width<=64&&box(e).height<=64)
  // Many icon sets put the line style on the first shape and leave the svg bare.
  const drawn=e=>[e,e.querySelector('path,circle,rect,line,polyline,polygon,g')].filter(Boolean).map(style)
  const looks=(e,word)=>word.test((e.getAttribute('class')||'')+' '+(e.dataset.lucide||'')+' '+(e.dataset.icon||''))

  // Any CSS colour as red, green, blue, alpha and as OKLCH lightness, strength and hue.
  const inks=new Map;let pen
  const colour=v=>{
    if(inks.has(v))return inks.get(v)
    let r,g,b,a=1
    const usual=v.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/)
    if(usual)[r,g,b,a]=[usual[1],usual[2],usual[3],usual[4]??1].map(Number)
    else{
      // oklch(), color() and the like are painted on one pixel and read back.
      const see=v.match(/\/\s*([\d.]+)(%?)\s*\)$/);a=v==='transparent'?0:see?see[1]/(see[2]?100:1):1
      pen??=Object.assign(doc.createElement('canvas'),{width:1,height:1}).getContext('2d',{willReadFrequently:true})
      pen.fillStyle='#000';pen.fillStyle=v.replace(/\s*\/[^)]*\)$/,')');pen.fillRect(0,0,1,1);[r,g,b]=pen.getImageData(0,0,1,1).data
    }
    const [x,y,z]=[r,g,b].map(n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4)
    const l=Math.cbrt(.4122214708*x+.5363325363*y+.0514459929*z),m=Math.cbrt(.2119034982*x+.6806995451*y+.1073969566*z),s=Math.cbrt(.0883024619*x+.2817188376*y+.6299787005*z)
    const p=1.9779984951*l-2.428592205*m+.4505937099*s,q=.0259040371*l+.7827717662*m-.808675766*s
    const out={r,g,b,a,l:.2104542553*l+.793617785*m-.0040720468*s,c:Math.hypot(p,q),h:(Math.atan2(q,p)*180/Math.PI+360)%360,y:.2126*x+.7152*y+.0722*z}
    inks.set(v,out);return out
  }
  const hex=c=>'#'+[c.r,c.g,c.b].map(n=>n.toString(16).padStart(2,'0')).join('')
  const found=/(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color)\([^()]*\)|#[0-9a-f]{3,8}\b|\btransparent\b/i
  // The colours of a gradient, and the neighbours that really blend into each other. Stripes and discs with hard edges have none.
  const gradient=t=>{
    const stops=parts(t.slice(t.indexOf('(')+1,-1)).filter(x=>found.test(x)).map(x=>({...colour(x.match(found)[0]),at:x.replace(found,'').trim()}))
    const unit=v=>v.replace(/[-\d.]+/,''),soft={px:3,deg:4}
    const blends=stops.slice(1).map((b,i)=>[stops[i],b]).filter(([a,b])=>{const from=a.at.split(' ').pop(),to=b.at.split(' ')[0],n=parseFloat(to);return !from||!to||n!==0&&(unit(from)!==unit(to)||n-parseFloat(from)>(soft[unit(to)]??2))})
    return {kind:t.match(/(linear|radial|conic)/)[1],stops,blends}
  }

  // Everything that paints behind something: elements and their before and after.
  const layers=[]
  for(const e of [html,...seen])for(const p of ['','::before','::after']){
    const s=p?win.getComputedStyle(e,p):style(e)
    if(p&&/^(none|normal)$/.test(s.content))continue
    const w=p&&parseFloat(s.width)||box(e).width,h=p&&parseFloat(s.height)||box(e).height
    const gradients=s.backgroundImage.includes('gradient(')?parts(s.backgroundImage).filter(t=>/^(repeating-)?(linear|radial|conic)-gradient\(/.test(t)).map(gradient):[]
    layers.push({e,p,s,w,h,share:w*h/(W*H),gradients,fill:colour(s.backgroundColor),blur:+(s.filter.match(/blur\(([\d.]+)px/)?.[1]??0),clip:/text/.test(s.backgroundClip||s.webkitBackgroundClip||'')})
  }
  const own=new Map(layers.filter(x=>!x.p).map(x=>[x.e,x]))
  const above=e=>e.assignedSlot??e.parentElement??e.getRootNode().host
  // What the browser paints behind a page that sets no colour. It is dark on pages that ask for a dark scheme.
  const scheme=style(html).colorScheme??'',paper=colour(/dark/.test(scheme)&&(!/light/.test(scheme)||win.matchMedia('(prefers-color-scheme:dark)').matches)?'rgb(18, 18, 18)':'rgb(255, 255, 255)')
  // The colour behind an element. picture is true when an image or a gradient sits there.
  const ground=e=>{
    for(let n=e;n;n=above(n)){
      const x=own.get(n);if(!x)continue
      if(x.s.backgroundImage!=='none'&&!x.clip)return {...x.fill,picture:true}
      if(x.fill.a>.95)return x.fill
      if(x.fill.a>.05)return {...x.fill,picture:true}
    }
    return paper
  }
  // How light the page is around an element, looking through see-through layers.
  const light=e=>{for(let n=e;n;n=above(n)){const x=own.get(n);if(x?.fill.a>.5)return x.fill.l;const g=x&&!x.clip&&x.gradients.find(g=>g.stops.length&&g.stops.every(c=>c.a>.5));if(g)return g.stops.reduce((t,c)=>t+c.l,0)/g.stops.length}return paper.l}
  const shades=t=>t==='none'?[]:parts(t).filter(v=>!/inset/.test(v)).map(v=>{const n=v.replace(found,'').match(/-?[\d.]+(?=px)/g)?.map(Number)??[];return {x:n[0]??0,y:n[1]??0,blur:n[2]??0,ink:colour(v.match(found)?.[0]??'#000')}})
  const shadows=e=>shades(style(e).boxShadow).filter(x=>x.ink.a>.02&&x.blur>=6)
  const isBox=e=>{
    const s=style(e),x=own.get(e);if(!x)return false
    const line=['Top','Right','Bottom','Left'].filter(k=>parseFloat(s['border'+k+'Width'])>0&&colour(s['border'+k+'Color']).a>.05).length
    if(line>2||shadows(e).length||x.s.backgroundImage!=='none')return true
    if(x.fill.a<.03||!e.parentElement)return false
    const g=ground(e.parentElement);return x.fill.a<1||Math.hypot(x.fill.r-g.r,x.fill.g-g.g,x.fill.b-g.b)>3
  }

  // Text, joined by the block it sits in, in reading order.
  const blocks=new Map
  for(const root of roots){
    const w=doc.createTreeWalker(root,4)
    for(let n;n=w.nextNode();){
      const e=n.parentElement;if(!e||!n.data.trim()||e.closest(skip)||!visible.has(e))continue
      let b=e;while(b.parentElement&&/^(inline|contents)$/.test(style(b).display))b=b.parentElement
      blocks.set(b,(blocks.get(b)??'')+n.data)
    }
  }
  const texts=[...blocks].map(([e,t])=>({e,t:e.querySelector('br')?plain(e):t.replace(/\s+/g,' ').trim()}))
  const writers=seen.filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())),writes=new Set(writers)

  // Class names that only describe layout say nothing about a place, so they are left out.
  const utility=/^(flex|grid|block|inline|hidden|relative|absolute|fixed|sticky|container|group|font|m[xytblr]?|p[xytblr]?|w|h|text|bg|rounded|shadow|border|max|min|space|gap|items|justify|overflow|transition|col|row|z|top|left|right|bottom|inset|opacity|leading|tracking)(-|$)/
  const say=e=>{
    const name=e.localName+(e.id?'#'+e.id:'')+[...e.classList].filter(c=>/^[a-z][\w-]*$/i.test(c)&&!utility.test(c)).slice(0,1).map(c=>'.'+c).join(''),up=e.closest('section,header,footer,nav,article,aside,dialog,form')
    const t=plain(e).slice(0,60)
    return (up&&up!==e?up.localName+(up.id?'#'+up.id:up.classList[0]&&!utility.test(up.classList[0])?'.'+up.classList[0]:'')+' ':'')+name+(t?' “'+t+(plain(e).length>60?'…':'')+'”':'')
  }
  const spot=e=>{const b=box(e);return {at:say(e),box:[b.left+win.scrollX,b.top+win.scrollY,b.width,b.height].map(Math.round)}}
  const unique=l=>[...new Set(l)].filter(e=>!l.some(o=>o!==e&&o.contains(e)&&o.localName!=='body'))
  const signs=Object.fromEntries(signNames.map(([id])=>[id,null])),faults=[]
  // Files one sign. sure is false when the page cannot prove it and somebody has to answer.
  const sign=(id,why,where=[],sure=true)=>{const w=[...new Set(where)];signs[id]={why,sure,count:w.length,where:w.slice(0,6).map(spot)}}
  const fault=(id,name,why,where=[])=>{const w=[...new Set(where)];faults.push({id,name,why,count:w.length,where:w.slice(0,8).map(spot)})}
  // An app whose script stopped, or whose files did not come along, leaves a page with nothing on it.
  if(+style(body).opacity<.05||!texts.length&&!seen.some(e=>/^(img|video|canvas|svg|iframe|object|embed|input|textarea|select|button)$/.test(e.localName)||/url\(/.test(style(e).backgroundImage)))fault('blank','Nothing on the page','No words and no pictures can be seen')

  // 1 Harsh gradients. Hard-edged stripes and shading in one colour pass.
  {
    const strong=c=>c.a>.2&&c.c>.09
    const hits=layers.filter(x=>x.clip?x.gradients.some(g=>g.stops.some(c=>c.a>.2&&c.c>.06)):(x.share>.02||presses(x.e))&&!x.e.closest('[role=slider],input')&&x.gradients.some(g=>g.blends.some(([a,b])=>strong(a)&&strong(b)&&turn(a.h,b.h)>34)))
    if(hits.length)sign('harsh-gradients',hits.some(x=>x.clip)?'A gradient fills '+plural(hits.length,'part')+' of the page, text included':'Colours that sit far apart are blended in '+plural(hits.length,'place'),hits.map(x=>x.e))
  }
  // 2 Lucide icons. Feather, Tabler and Heroicons are drawn on the same grid with the same round line.
  {
    const hits=icons.filter(e=>looks(e,/\blucide\b/)||e.getAttribute('viewBox')==='0 0 24 24'&&drawn(e).some(s=>s.fill==='none'&&s.stroke!=='none'&&s.strokeLinecap==='round'&&s.strokeLinejoin==='round'&&parseFloat(s.strokeWidth)>=1.2&&parseFloat(s.strokeWidth)<=2.6))
    if(hits.length>2)sign('lucide-icons',plural(hits.length,'thin round line icon')+' from the starter set',hits)
  }
  // How much of the page is covered by wide bands that match, or by pictures.
  const cover=test=>{
    const rows=layers.filter(x=>!x.p&&x.e!==html&&x.e!==body&&box(x.e).width>=W*.9&&box(x.e).height>40&&(test(x)||x.e.matches('canvas,img,video,iframe'))).map(x=>[box(x.e).top,box(x.e).bottom]).sort((a,b)=>a[0]-b[0])
    let sum=0,end=-1e9;for(const [a,b] of rows){sum+=Math.max(0,b-Math.max(a,end));end=Math.max(end,b)}
    return sum/tall
  }
  const page=[own.get(body),own.get(html)].find(x=>x&&x.fill.a>.5)?.fill??paper
  const pagePicture=[body,html].some(e=>own.get(e)?.s.backgroundImage!=='none')
  const white=c=>!c.picture&&c.r+c.g+c.b===765
  // 3 Pure white background
  if(white(page)&&!pagePicture&&cover(x=>x.s.backgroundImage!=='none'||x.fill.a>.5&&!white(x.fill))<.5)sign('pure-white','The page is #ffffff',[seen.find(e=>/^h[1-4]$/.test(e.localName)&&white(ground(e)))??texts.find(x=>white(ground(x.e)))?.e??body])
  // 4 Rainbow colouring: icons and their tiles that each get a colour of their own. Status labels, initials, logos and code pass.
  {
    const hues=new Map,add=(c,e)=>{if(c.a>.5&&c.c>.09&&c.l>.35){const k=Math.round(c.h/40)%9;if(!hues.has(k))hues.set(k,e)}}
    for(const e of icons){
      if(e.closest('pre,code,table,a[href^="http"]')||new Set([...e.querySelectorAll('[fill]')].map(n=>n.getAttribute('fill'))).size>2)continue
      const s=drawn(e).find(s=>s.stroke!=='none')??drawn(e)[0];add(colour(s.stroke==='none'?s.fill:s.stroke),e)
      const p=e.parentElement,x=own.get(p);if(x&&box(p).width<=84&&near(box(p).width,box(p).height,6))add(x.gradients[0]?.stops[0]??x.fill,p)
    }
    if(hues.size>3)sign('rainbow-colouring',hues.size+' different colours on the icons',[...hues.values()])
  }
  // 5 Drop shadows under boxes of text and buttons. Menus, dialogs and bars that float over the page pass, and so do keys, prints and anything that lies there at an angle, which are things with a real shadow.
  {
    const worded=e=>presses(e)&&/\p{L}{3}/u.test(plain(e))&&![...e.querySelectorAll('img,svg,canvas,video')].some(m=>area(m)>area(e)*.2)
    const tilted=e=>Math.abs(style(e).transform.match(/^matrix\([^,]+, ([-\d.e]+)/)?.[1]??0)>.004
    const hits=seen.filter(e=>!/fixed|sticky/.test(style(e).position)&&!tilted(e)&&!e.closest('dialog,[role=dialog],[role=menu],[role=listbox],[popover]')&&(area(e)>6e3&&plain(e).length>40||area(e)>1500&&worded(e))&&shadows(e).some(x=>x.ink.a<.6&&x.y>0)&&light(above(e))>.5)
    if(hits.length>2)sign('drop-shadows',plural(hits.length,'box','boxes')+' with a soft shadow',hits)
  }
  // Rows of three or four equal columns, used for feature cards and for prices.
  const rowsOf=n=>seen.map(e=>({e,k:kids(e)})).filter(({k})=>{
    if(k.length<n||k.length>n*3||k.length%n)return false
    const b=k.map(box),w=b[0].width
    return w>W*.13&&w<W*.42&&b.every(r=>near(r.width,w))&&b.slice(1,n).every((r,i)=>near(r.top,b[0].top,24)&&r.left>b[i].right-4)&&(!b[n]||b[n].top>=b[0].bottom-4)
  })
  const rows=[...rowsOf(3),...rowsOf(4)],big=c=>[...c.querySelectorAll('img,video,canvas,picture,svg')].some(m=>box(m).height>120)
  const plans=/(\/|\bper )\s?(mo|month|year|yr|user|seat)\b|most popular|best value|recommended|enterprise|\bstarter\b|\bbasic\b|\bpro\b|premium|\bplans?\b/i
  const priced=rows.filter(({e,k})=>k.length<5&&!k.some(big)&&k.every(c=>c.querySelector('a,button')&&(price.test(plain(c))||/\b(free|custom)\b/i.test(plain(c))))&&k.some(c=>price.test(plain(c)))&&plans.test(plain(e)))
  // 6 Feature cards. Products with a picture, dated posts, quotes and footers pass.
  {
    const hits=rows.filter(({e,k})=>!priced.some(p=>p.e===e||p.e.contains(e))&&!e.closest('footer,nav')&&k.every(c=>{
      const t=plain(c),faces=new Set(writers.filter(w=>c.contains(w)).map(w=>style(w).fontSize+style(w).fontWeight)),icon=icons.some(i=>c.contains(i))
      return t.length>25&&t.length<420&&faces.size>1&&!/[“”]|"[^"]{30,}"/.test(t)&&!/^[★⭐]/.test(t)&&!big(c)&&(icon||k.length%3===0&&isBox(c)&&!c.querySelector('time'))
    }))
    if(hits.length)sign('three-cards',hits.map(h=>h.k.length+' equal cards').join(', '),hits.map(h=>h.e))
  }
  // 7 Emojis. Inside sentences only, they may be somebody’s own voice, so that is a question. Flags in a language menu and what a program prints pass.
  {
    const face=/\p{Emoji_Presentation}|\p{Extended_Pictographic}️/gu,bare=t=>t.replace(/\p{RI}\p{RI}/gu,'')
    const hits=texts.filter(x=>!x.e.closest('pre,code,samp')).map(x=>({...x,m:bare(x.t).match(face)??[]})).filter(x=>x.m.length),total=hits.reduce((n,x)=>n+x.m.length,0)
    const icon=x=>x.e.closest('h1,h2,h3,h4,button,a,label,nav,footer')||x.e.closest('li')&&x.t.length<40||!/\p{L}/u.test(x.t)||x.t.startsWith(x.m[0])
    if(total)sign('emojis',plural(total,'emoji')+': '+[...new Set(hits.flatMap(x=>x.m))].slice(0,8).join(' '),hits.map(x=>x.e),hits.some(icon))
  }
  // 8 Liquid glass. A bar at the top of the screen and small controls over a picture pass.
  {
    const hits=seen.filter(e=>/blur\(([2-9]|\d\d)/.test(style(e).backdropFilter||style(e).webkitBackdropFilter||'')&&(share(e)>.02||plain(e).length>20)&&!(/fixed|sticky/.test(style(e).position)&&box(e).width>W*.6&&box(e).height<130))
    if(hits.length>1||hits.some(e=>share(e)>.08))sign('liquid-glass',plural(hits.length,'see-through blurred panel'),hits)
  }
  // 9 Em dashes. Empty cells, ranges such as Mon – Fri and the dash before a name under a quote pass.
  {
    const range=/(?:\d|\b(?:am|pm|noon|mon|tue|wed|thu|fri|sat|sun|jan|feb|mar|apr|may|june?|july?|aug|sept?|oct|nov|dec)[a-z]*)\s–\s(?=[$€£¥]?\d|mon|tue|wed|thu|fri|sat|sun|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|noon|now\b|today)/gi
    const bars=t=>t.replace(range,' ').replace(/^[—–]\s?(?=.{2,60}$)/,'').match(/—|\s–\s/g)?.length??0
    const hits=texts.filter(x=>x.t.length>2&&!x.e.closest('pre,code')&&bars(x.t)),title=bars(doc.title),total=hits.reduce((n,x)=>n+bars(x.t),title)
    if(total)sign('em-dashes',plural(total,'long dash','long dashes')+(title?', '+(total===title?'in':'one of them in')+' the title of the tab':'')+(english?'':'. In this language they may be plain grammar'),hits.map(x=>x.e),english)
  }
  // 10 The three default fonts. Plain small text under a headline font somebody picked passes.
  {
    const face=e=>style(e).fontFamily.split(',')[0].replace(/["']/g,'').trim().replace(/^_+/,'').replace(/_[0-9a-z]{4,}$/i,'').replace(/[_-]/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2')
    const usual=/^(inter|geist|space grotesk)( (variable|var|sans|tight|display|fallback))*$/i
    let sum=0,mine=0,large=0,ours=0;const names=new Set,hits=[]
    for(const e of writers){
      const n=[...e.childNodes].filter(c=>c.nodeType===3).reduce((k,c)=>k+c.data.trim().length,0),px=parseFloat(style(e).fontSize),ink=e.closest('h1,h2,h3')||px>27?n*px*px:0,f=face(e)
      sum+=n;large+=ink;if(usual.test(f)){mine+=n;ours+=ink;names.add(f);hits.push(e)}
    }
    const first=hits.some(e=>e.closest('h1'))
    if(first||(large?ours/large>.4:mine/sum>.85))sign('default-fonts',[...names].join(' and ')+' sets '+(first?'the headline and ':'')+Math.round(mine/sum*100)+'% of the text',hits.sort((a,b)=>parseFloat(style(b).fontSize)-parseFloat(style(a).fontSize)).slice(0,3))
  }
  // 11 Coloured left stripe. Grey and nearly black edges, the mark beside the open page in a menu and long timelines pass.
  {
    const edge=c=>c.a>.3&&c.c>.04&&c.l>.35
    const strip=(x,parent)=>x.w>=2&&x.w<=8&&x.h>=box(parent).height*.8&&(edge(x.fill)||x.gradients.length)&&/absolute/.test(x.s.position)
    const card=e=>box(e).width>120&&box(e).height>24&&box(e).height<460&&plain(e)&&!e.closest('nav,[role=tablist],[role=menu],[role=tree],[aria-current],pre')
    const hits=seen.filter(e=>{
      const s=style(e),w=k=>parseFloat(s['border'+k+'Width'])
      return w('Left')>=2.5&&s.borderLeftStyle!=='none'&&w('Left')>w('Top')+1&&w('Left')>w('Bottom')+1&&w('Left')>w('Right')+1&&card(e)&&edge(colour(s.borderLeftColor))
    })
    for(const x of layers){
      const parent=x.p?x.e:x.e.parentElement;if(!parent||!visible.has(parent)||!strip(x,parent)||!card(parent))continue
      if(x.p?parseFloat(x.s.left)<=1:near(box(x.e).left,box(parent).left,2))hits.push(parent)
    }
    if(hits.length)sign('left-stripe',plural(new Set(hits).size,'box','boxes')+' with a coloured left edge',hits)
  }
  // 12 Testimonials nobody can check. Without a stock name or a stand-in portrait they may be real, so that is a question.
  {
    const quotes=texts.filter(x=>x.e.closest('blockquote')||/^[“"«].{30,}[”"»]\.?$/.test(x.t)).map(x=>x.e.closest('blockquote')??x.e)
    const cards=[...new Set(quotes)].map(e=>{let n=e;for(let i=0;i<3&&n.parentElement&&plain(n.parentElement).length<plain(e).length+160;i++)n=n.parentElement;return n})
    const people=texts.filter(x=>stock.test(x.t)&&x.t.length<90),faces=seen.filter(e=>e.localName==='img'&&/pravatar|randomuser|ui-avatars|dicebear|thisperson/.test(e.src))
    const stars=texts.some(x=>/[★⭐]{4,}/.test(x.t))||seen.some(e=>{const k=kids(e);return k.length===5&&k.every(c=>c.localName==='svg'&&c.innerHTML===k[0].innerHTML&&box(c).width<40)})
    const bare=cards.filter(e=>!e.querySelector('a[href^="http"]'))
    if(bare.length&&(people.length>1||people.length&&stars)||faces.length)sign('fake-testimonials',faces.length?'Portraits from a stand-in photo service':'“'+people[0].t.match(stock)[0]+'” is a name AI tools like to use, and no quote links to where it was said',[...bare,...people.map(x=>x.e),...faces])
    else if(bare.length>1||bare.length&&stars)sign('fake-testimonials',plural(bare.length,'quote')+' with'+(stars?' stars and':'')+' no link to where it was said. Did real people say this?',bare,false)
  }
  // 13 Bento grids. A wall of pictures passes.
  {
    const hits=seen.filter(e=>{
      if(!/grid/.test(style(e).display)||share(e)<.2)return false
      const k=kids(e);if(k.length<4||k.length>14||k.filter(c=>plain(c).length>10).length<3||!k.every(c=>isBox(c)&&parseFloat(style(c).borderTopLeftRadius)>=8))return false
      const w=k.map(c=>box(c).width),h=k.map(c=>box(c).height);return Math.max(...w)>Math.min(...w)*1.45||Math.max(...h)>Math.min(...h)*1.45
    })
    if(hits.length)sign('bento-grids',kids(hits[0]).length+' rounded boxes of mixed sizes in one block',hits)
  }
  // 14 Terminal window
  {
    const hits=seen.filter(e=>{
      const k=kids(e).slice(0,3);if(k.length<3||!k.every(c=>{const b=box(c);return near(b.width,b.height,1)&&b.width>=6&&b.width<=18&&parseFloat(style(c).borderTopLeftRadius)>=b.width*.4&&!plain(c)}))return false
      const [r,y,g]=k.map(c=>own.get(c).fill),lights=(r.h<45||r.h>345)&&r.c>.08&&y.h>55&&y.h<115&&y.c>.08&&g.h>125&&g.h<175&&g.c>.08
      return lights||r.a>.1&&hex(r)===hex(y)&&hex(y)===hex(g)&&!!e.parentElement.querySelector('pre,code,[class*=mono]')
    })
    if(hits.length)sign('terminal-window','A window with three round buttons',hits.map(e=>e.parentElement))
  }
  // 15 It’s not X, it’s Y
  {
    const line=t=>t.length<600&&(sentences.map(r=>t.match(r)).find(Boolean)??(t.length<120&&t.match(tagline)))?.[0]
    const hits=texts.filter(x=>line(x.t))
    if(hits.length)sign('not-x-its-y','“'+line(hits[0].t)+' …”',hits.map(x=>x.e))
  }
  // The corners of a shape made only of straight lines.
  const corners=d=>{
    const out=[];let x=0,y=0,ok=true
    for(const [,c,rest] of d.matchAll(/([a-z])([^a-z]*)/gi)){
      const n=(rest.match(/-?(?:\d+\.?\d*|\.\d+)/g)??[]).map(Number)
      if(/[ml]/i.test(c))for(let i=0;i+1<n.length;i+=2){[x,y]=c<'a'?[n[i],n[i+1]]:[x+n[i],y+n[i+1]];out.push([x,y])}
      else if(/h/i.test(c)){x=c<'a'?n[0]:x+n[0];out.push([x,y])}else if(/v/i.test(c)){y=c<'a'?n[0]:y+n[0];out.push([x,y])}
      else if(!/z/i.test(c))ok=false
    }
    return ok?out:[]
  }
  const isTick=e=>looks(e,/\bcheck|\btick/i)||[...e.querySelectorAll('path,polyline')].some(p=>{
    const c=p.localName==='path'?corners(p.getAttribute('d')??''):corners('M'+(p.getAttribute('points')??''))
    if(c.length!==3)return false
    const [a,b,z]=c[0][0]<c[2][0]?c:[c[2],c[1],c[0]];return b[1]>a[1]&&b[1]>z[1]&&a[0]<b[0]&&b[0]<z[0]&&z[0]-b[0]>(b[0]-a[0])*1.3
  })
  // 16 Checkmark bullets. Tables, lists with ticks and crosses, and boxes people can tick pass.
  {
    const first=(e,i)=>e.contains(i)&&near(box(i).left,box(e).left,24)
    const ticked=e=>/^[✓✔✅☑]/u.test(plain(e))||icons.some(i=>first(e,i)&&isTick(i)),crossed=e=>/^[✗✘✕✖❌×]/u.test(plain(e))||icons.some(i=>first(e,i)&&looks(i,/lucide-x|\b(x|cross|close|minus)\b/i))
    const hits=seen.filter(e=>{if(e.closest('table'))return false;const k=kids(e);return k.length>2&&k.filter(c=>plain(c).length>2&&plain(c).length<140&&!c.querySelector('input,button,[role=checkbox]')&&ticked(c)).length>2&&!k.some(crossed)})
    if(hits.length)sign('checkmark-bullets',plural(hits.length,'list')+' with a tick on every line',unique(hits))
  }
  // 17 Three pricing tiers. Three products or services with a price each pass.
  if(priced.length)sign('pricing-tiers',(priced[0].k.length===3?'Three':'Four')+' plans side by side'+(/most popular|best value|recommended/i.test(plain(priced[0].e))?', one marked as the favourite':''),priced.map(p=>p.e))
  // Buttons that sell something or sign somebody up on this site. “Book club”, “Order by date”, “Join our team” and /checkout in a log are none.
  const away=a=>a.matches('a[href^="tel:"],a[href^="mailto:"]')||a.matches('a[href^="http"]')&&a.host!==win.location.host
  const words=e=>plain(e)||e.value||''
  const sale=/^\W*(?:buy|(?:pre-?)?order(?! (?:by|of|history|status)\b)|book(?=\W*$| (?:now|online|in|it|this|the|an?|your|my|with|tickets?|demo|call|table|room)\b)|reserve|subscribe|register|donate|join(?! (?:us|in|our team|the team)\b)|sign up|create (?:an |your |my )?account|get started|start (?:free|for free|your|my)|try (?:\w+ )?(?:for )?free)\b|\badd to (?:cart|bag|basket)\b|(?:^|\s)check ?out\b/i
  const sells=seen.filter(e=>e.matches('a[href],button,input[type=submit]')&&!away(e)&&words(e).length<60&&sale.test(words(e)))
  // A newsletter, a gift or a list to put a name on needs no terms and nothing to show. A subscription with a price does.
  const deals=sells.filter(e=>!/\b(donate|register|newsletter|mailing list)\b/i.test(words(e))&&(!/\bsubscribe\b/i.test(words(e))||price.test(plain(e.closest('form,section,article,li,aside,div')??body))))
  // 18 No real product demo. Only asked of long pages that want something from the visitor. One screen of an app or a form passes.
  {
    const hosts=/unsplash|pexels|pixabay|placehold|picsum|placeholder|loremflickr/
    const shows=seen.filter(e=>area(e)>W*H*(phone?.05:.03)&&(e.matches('img,video,canvas,iframe,object')||e.localName==='svg'&&e.querySelectorAll('path,rect,circle,ellipse,line,polygon,polyline,text').length>23||/url\(/.test(style(e).backgroundImage)&&!/svg\+xml/.test(style(e).backgroundImage)))
    const tries=seen.filter(e=>e.matches('input[type=range],input[type=file],input[type=color],[role=slider],[draggable=true]')),picks=seen.filter(e=>e.matches('[aria-pressed],[role=radio],input[type=radio],[role=switch]'))
    const real=shows.filter(e=>!hosts.test(e.currentSrc||e.src||style(e).backgroundImage)),h1=doc.querySelector('h1')
    if(h1&&tall>H*1.4&&deals.length&&!real.length&&!tries.length&&picks.length<4)sign('no-demo',shows.length?'Only stock pictures. Nothing shows the real thing':'No picture, video or working part shows the real thing',shows.length?shows:visible.has(h1)?[h1]:[])
  }
  // 19 Soft corner radius, counted on boxes. Buttons, fields and pills are left out.
  {
    const sized=seen.filter(e=>area(e)>6e3&&Math.min(box(e).width,box(e).height)>=60&&isBox(e)&&e!==body).map(e=>({e,r:Math.round(parseFloat(style(e).borderTopLeftRadius))||0})).filter(x=>x.r<Math.min(box(x.e).width,box(x.e).height)/2-1)
    const hits=sized.filter(x=>x.r>7&&x.r<41),sizes=[...new Set(hits.map(x=>x.r))].sort((a,b)=>a-b)
    if(hits.length>5&&hits.length>=sized.length*.6)sign('soft-corners',hits.length+' of '+sized.length+' boxes have soft corners, '+(sizes.length>1?sizes[0]+' to '+sizes.at(-1):sizes[0])+' px',hits.map(x=>x.e))
  }
  // 20 Purple and black. On a light page violet may be the brand, so that is a question.
  {
    let sum=0,mine=0;const hits=[]
    const add=(c,n,e)=>{if(c.a<.25||c.c<.1)return;sum+=n;if(c.h>272&&c.h<325){mine+=n;hits.push(e)}}
    for(const x of layers){if(x.e===html||x.e.localName==='img')continue;const n=Math.min(x.share,.4)*10;if(n>.005){add(x.fill,n,x.e);for(const g of x.gradients)for(const c of g.stops)add(c,n/g.stops.length,x.e)}}
    for(const e of writers)add(colour(style(e).color),Math.min(plain(e).length,60)/200,e)
    for(const e of icons){const s=drawn(e).find(s=>s.stroke!=='none')??drawn(e)[0];add(colour(s.stroke==='none'?s.fill:s.stroke),.05,e)}
    const dark=page.l<.3||cover(x=>x.fill.a>.5&&x.fill.l<.3||x.gradients.some(g=>g.stops.every(c=>c.l<.4&&c.a>.5)))>.25||layers.some(x=>x.share>.7&&x.fill.a>.5&&x.fill.l<.22&&box(x.e).top+win.scrollY<H*.5)
    if(hits.length>2&&mine>sum*(dark?.4:.55))sign('purple-and-black','Violet carries '+Math.round(mine/sum*100)+'% of the strong colour'+(dark?', on near black':'. Is it the colour of the brand?'),hits.sort((a,b)=>area(a)-area(b)).slice(0,6),dark)
  }
  // 21 No skeleton loaders. A finished page cannot prove this, so only what is left over counts.
  {
    const ring=e=>{const s=style(e);return /spinner|loader|animate-spin|loading/i.test(e.getAttribute('class')??'')||parseFloat(s.borderTopLeftRadius)>=box(e).width*.4&&parseFloat(s.borderTopWidth)>1&&new Set([s.borderTopColor,s.borderRightColor,s.borderBottomColor]).size>1}
    const spin=seen.filter(e=>{const s=style(e);return s.animationIterationCount.includes('infinite')&&s.animationName!=='none'&&box(e).width<140&&ring(e)})
    const wait=texts.filter(x=>/^(loading|please wait)( \w+){0,3}(\.{3}|…)$|^(loading|please wait)$/i.test(x.t))
    if(spin.length||wait.length)sign('no-skeletons','A spinner or the word Loading stands in for the content',[...spin,...wait.map(x=>x.e)])
  }
  // 22 Radial orbs
  {
    const hits=layers.filter(x=>x.e!==html&&x.w>70&&(x.blur>=20&&(x.fill.a>.05&&x.fill.c>.05||x.gradients.length)||x.share>.03&&/^(auto|100% 100%|cover)/.test(x.s.backgroundSize)&&x.gradients.some(g=>g.kind==='radial'&&g.blends.some(([a,b])=>a.c>.06&&a.a>.05&&b.a<.05))))
    if(hits.length)sign('radial-orbs',plural(hits.length,'blurred glow')+' with no light source',hits.map(x=>x.e))
  }
  // 23 Dot grids and line grids used as wallpaper. Ruled paper has lines one way only and passes, and so does a small thing with holes.
  {
    const small=x=>{const n=x.s.backgroundSize.match(/[\d.]+(?=px)/g)?.map(Number);return n&&Math.max(...n)<=100&&Math.min(...n)>=4}
    const fine=g=>g.stops.length>1&&parseFloat(g.stops[0].at)<=3&&g.stops.some(c=>c.a<.05),tile=t=>/data:image\/svg/.test(t)&&/circle|rect|path/.test(t)&&!/turbulence/i.test(t)
    const hits=layers.filter(x=>x.share>.25&&small(x)&&(x.gradients.some(g=>g.kind==='radial'&&fine(g))||x.gradients.filter(fine).length>1||tile(x.s.backgroundImage))).map(x=>x.e)
    for(const e of seen)if(e.localName==='svg'&&share(e)>.1&&e.querySelector('pattern circle,pattern path,pattern line'))hits.push(e)
    if(hits.length)sign('dot-grids',plural(new Set(hits).size,'background')+' with a repeating grid',hits)
  }
  // 24 Sparkle icons. A four-pointed star reaches far along the axes, stays short in between and gets thin towards its points. A plus does not get thin.
  {
    const star=p=>{
      if(/^(M9\.813 15\.904|M9\.937 15\.5|M11\.017 2\.814|m12 3-1\.912 5\.813)/.test(p.getAttribute('d')??''))return true
      if(!/z/i.test(p.getAttribute('d')??''))return false
      try{
        const b=p.getBBox(),n=p.getTotalLength();if(b.width<4||!near(b.width,b.height,b.width*.15))return false
        const cx=b.x+b.width/2,cy=b.y+b.height/2,far=Array(8).fill(0),dots=[]
        for(let i=0;i<80;i++){const q=p.getPointAtLength(n*i/80),x=q.x-cx,y=q.y-cy,k=(Math.round(Math.atan2(y,x)/Math.PI*4)+8)%8,off=Math.abs(Math.atan2(y,x)-(k>4?k-8:k)*Math.PI/4);if(off<.2||off>6)far[k]=Math.max(far[k],Math.hypot(x,y));dots.push([Math.max(Math.abs(x),Math.abs(y)),Math.min(Math.abs(x),Math.abs(y))])}
        const axis=Math.min(far[0],far[2],far[4],far[6]),between=[far[1],far[3],far[5],far[7]]
        const thick=(from,to)=>{const l=dots.filter(d=>d[0]>axis*from&&d[0]<axis*to);return l.reduce((t,d)=>t+d[1],0)/(l.length||1)}
        return axis>b.width*.42&&between.every(r=>r<axis*.6)&&thick(.7,.92)<thick(.3,.55)*.75
      }catch{return false}
    }
    const hits=[...texts.filter(x=>/[✨✦✧❇]/u.test(x.t)).map(x=>x.e),...icons.filter(e=>looks(e,/sparkle/i)||[...e.querySelectorAll('path')].some(star))]
    if(hits.length)sign('sparkle-icons',plural(hits.length,'sparkle'),hits)
  }
  // Every hover rule that moves or grows something. A nested rule gets the selector it sits in. Style sheets from other sites cannot be read.
  const lifts=[],unread=[]
  {
    const read=(rules,inside='')=>{for(const r of rules){
      const at=r.selectorText===undefined?inside:!inside?r.selectorText:parts(r.selectorText).map(p=>p.includes('&')?p.replaceAll('&',':is('+inside+')'):':is('+inside+') '+p).join(', ')
      if(r.style&&at.includes(':hover')&&!/:not\([^)]*:hover/.test(at)){
        const s=r.style
        if(/translate|scale|rotate|matrix/.test(s.transform)||/[1-9]/.test((s.translate??'')+(s.rotate??''))||s.scale&&!/^(1|none)$/.test(s.scale)||[...s].some(k=>/^--tw-(translate|scale|rotate)/.test(k)))
          for(const p of parts(at))if(p.includes(':hover'))lifts.push(p.replace(/:hover/g,'').replace(/:(is|where)\(\)/g,'')||'*')
      }
      if(r.cssRules)read(r.cssRules,at)
    }}
    for(const root of [doc,...roots.slice(1)])for(const sheet of [...root.styleSheets,...(root.adoptedStyleSheets??[])])try{read(sheet.cssRules)}catch{unread.push(sheet.href)}
  }
  const fits=(e,rule)=>{try{return e.matches(rule)}catch{return false}},rises=new Set(seen.filter(e=>lifts.some(l=>fits(e,l))))
  // 25 Animated arrows
  {
    const tip=/[→➔➜➝⟶↗»›]/,isArrow=e=>e.localName==='svg'?looks(e,/arrow|chevron/i)||[...e.querySelectorAll('path')].some(p=>/^(M5 12h14|m12 5 7 7-7 7|m9 18 6-6-6-6|M3 12h18|M13 7l5 5|M17 8l4 4|m19 12-7 7-7-7|M12 5v14|m6 9 6 6 6-6)/.test(p.getAttribute('d')??'')):tip.test(e.textContent)&&e.textContent.trim().length<3
    const hits=seen.filter(e=>{
      if(!(e.localName==='svg'||e.children.length===0)||box(e).width>80||!isArrow(e))return false
      const s=style(e);return s.animationIterationCount.includes('infinite')&&s.animationName!=='none'||rises.has(e)&&!e.matches('a,button')
    })
    if(hits.length)sign('animated-arrows',plural(hits.length,'arrow')+' that nudge or bounce',hits)
  }
  // 26 and 27 Pages a visitor needs before handing something over. A section on the same page counts. A page to sign in passes, because its visitors agreed long ago.
  {
    const links=[...doc.querySelectorAll('a[href]'),...roots.slice(1).flatMap(r=>[...r.querySelectorAll('a[href]')])].filter(a=>!a.closest('[data-vibe-skip]'))
    const about=a=>(a.textContent+' '+a.getAttribute('href')).toLowerCase(),real=a=>!/^(#|javascript:.*|)$/.test(a.getAttribute('href').trim())
    const asks=seen.filter(e=>e.matches('input[type=email],input[type=tel],input[name*=mail i],input[name*=phone i],input[autocomplete*=name],input[autocomplete=tel],input[autocomplete=email]'))
    const counts=[...doc.scripts].filter(s=>/googletagmanager|google-analytics|gtag|posthog|plausible|hotjar|clarity\.ms|segment\.|mixpanel|fbevents|umami|vercel.*insights/.test(s.src+(s.src?'':s.textContent.slice(0,2000))))
    // A heading counts when it names the section and nothing else: “Privacy” does, “Payload privacy” is a feature. One that waits behind a tab counts too.
    const heads=[doc,...roots.slice(1)].flatMap(r=>[...r.querySelectorAll('h1,h2,h3,h4,summary')]).filter(e=>!e.closest(skip)).map(e=>e.textContent.replace(/\s+/g,' ').trim().toLowerCase())
    const names=(t,word)=>word.test(t)&&!t.replace(new RegExp(word.source,'g'),'').replace(/\b(our|your|the|a|and|of|use|service|sale|policy|notice|statement|conditions|cookies?|privacy|terms|shop|booking|rules|on|about|we|how|what|keep|collect|store|do|with|data|information|small|print)\b|[^a-z]/g,'')
    const login=seen.some(e=>e.matches('input[type=password]:not([autocomplete=new-password])')&&!sells.some(s=>e.form?.contains(s)))
    for(const [id,need,at,word,name] of login?[]:[
      ['no-terms',deals.length,deals.slice(0,2),/\bterms\b|conditions|\btos\b|\blegal\b|house rules|\bagb\b|nutzungsbedingungen|términos|termos|termini|voorwaarden|villkor|vilkår|regulamin|syarat|ketentuan|điều khoản|เงื่อนไข|ข้อกำหนด|이용약관|услови|利用規約|条款|條款/,'terms'],
      ['no-privacy',asks.length||counts.length||sells.length,asks.length?asks:sells.slice(0,2),/privacy|data protection|pdpa|your data|what we (?:keep|collect|store)|datenschutz|privatsph|confidentialité|données personnelles|privacidad|privasi|privatliv|integritet|personvern|tietosuoja|prywatno|gizlilik|конфиденциальн|riêng tư|bảo mật|เป็นส่วนตัว|ส่วนบุคคล|개인정보|プライバシー|隐私|隱私/,'privacy']]){
      const mine=links.filter(a=>word.test(about(a)))
      if(need&&!mine.some(real)&&!heads.some(t=>names(t,word)))sign(id,mine.length?'The '+name+' link goes nowhere':(name==='terms'?'People can buy, book or sign up here, and no terms are linked':'The page '+(asks.length?'asks for contact details':counts.length?'counts visitors':'takes orders')+' and links no privacy page')+(english?'':'. This check knows the word in some languages only, so look for it by hand'),mine.length?mine:at,english||!!mine.length)
    }
  }
  // 28 Hover animations
  {
    const hits=[...rises].filter(e=>area(e)>4e3&&area(e)<W*H*.8),idle=hits.filter(e=>!presses(e)&&!e.querySelector('a[href],button'))
    if(hits.length>2||idle.length)sign('hover-animations',plural(hits.length,'box','boxes')+' that lift or grow under the mouse'+(idle.length?', '+idle.length+' of them cannot be pressed':''),hits)
  }
  // 29 Neon colours: a coloured glow, or full-strength green, cyan and pink on a dark page. Tables, code and tiny lamps pass.
  {
    const loud=c=>c.a>.5&&(c.l>.62&&c.c>.25||c.l>.75&&c.c>.125&&c.h>120&&c.h<215),dark=e=>light(above(e)??e)<.35
    const glow=seen.filter(e=>area(e)>400&&[...shades(style(e).textShadow),...shades(style(e).boxShadow)].some(x=>x.blur>=12&&x.ink.c>.12&&x.ink.a>.2)&&plain(e)&&dark(e))
    const hits=seen.filter(e=>!e.closest('table,pre,code')&&(writes.has(e)&&loud(colour(style(e).color))||e!==body&&area(e)>300&&share(e)<.5&&loud(own.get(e).fill))&&dark(e))
    if(glow.length||hits.length>2)sign('neon-colours',glow.length?plural(glow.length,'part')+' with a coloured glow':plural(hits.length,'part')+' in full-strength colour on a dark page',[...glow,...hits])
  }
  // 30 Basic pastel colours, on boxes and icon tiles. Wide bands of the page, colour swatches and calendars pass.
  {
    const hues=new Map
    for(const x of layers)if(!x.p&&x.e!==html&&x.e!==body&&x.w*x.h>1200&&x.w<W*(phone?.95:.8)&&(plain(x.e).length>12||icons.some(i=>x.e.contains(i)))&&!x.e.closest('table,[role=grid]'))for(const c of [x.fill,...x.gradients.flatMap(g=>g.stops)])if(c.a>.6&&c.l>.9&&c.c>.012&&c.c<.09){const k=Math.round(c.h/45)%8;if(!hues.has(k))hues.set(k,x.e)}
    if(hues.size>2)sign('basic-pastels',hues.size+' pale tints on different boxes',[...hues.values()])
  }

  // Faults: things that are wrong whatever the page looks like.
  if(late.length)fault('hidden','Invisible until a script runs',plural(late.length,'part')+' of the page wait for a scroll script to appear. Show them from the start and let the movement be extra',late)
  // A page that cuts off its own overflow cannot be pushed sideways.
  if(html.scrollWidth>W+1&&![html,body].some(e=>/hidden|clip/.test(style(e).overflowX))){
    const held=e=>{for(let n=e.parentElement;n&&n!==html;n=n.parentElement)if(n!==body&&/auto|scroll|hidden|clip/.test(style(n).overflowX))return true;return false}
    fault('sideways','Page scrolls sideways','It is '+(html.scrollWidth-W)+' px wider than the '+W+' px screen',unique(seen.filter(e=>box(e).right+win.scrollX>W+1&&!held(e))))
  }
  const fade=e=>{let n=1;for(let p=e;p&&p!==html;p=above(p))if(!late.includes(p))n*=+style(p).opacity;return n}
  // Words that lie on each other, get cut off or break in the wrong place. The browser says where every line really is.
  {
    const odds=new Map,frames=new Map
    // Words that float over the page, stand at an angle or can turn around are where somebody put them.
    const odd=e=>{
      if(!e||e===html||e===body)return false
      if(!odds.has(e)){const s=style(e),m=s.transform.match(/^matrix\((.*)\)$/);odds.set(e,/fixed|sticky/.test(s.position)||s.transform.startsWith('matrix3d')||!!m&&Math.abs(m[1].split(',')[1])>.02||/[1-9]/.test(s.rotate??'')||s.backfaceVisibility==='hidden'||e.matches('[aria-hidden=true],select,option,textarea')||odd(above(e)))}
      return odds.get(e)
    }
    // The part of the page an element can be seen in, and what cuts it off on the left and on the right.
    const frame=e=>{
      if(!e||e===html||e===body)return {l:-win.scrollX,r:[html,body].some(n=>/hidden|clip/.test(style(n).overflowX))?W-win.scrollX:1e9,t:-1e9,b:1e9}
      if(!frames.has(e)){
        const f={...frame(above(e))},s=style(e),b=box(e)
        if(s.overflowX!=='visible'){if(b.left>f.l){f.l=b.left;f.left=e}if(b.right<f.r){f.r=b.right;f.right=e}}
        if(s.overflowY!=='visible'){f.t=Math.max(f.t,b.top);f.b=Math.min(f.b,b.bottom)}
        frames.set(e,f)
      }
      return frames.get(e)
    }
    // One entry for each line, from the top of the small letters to the foot, because tight headlines share the air above them.
    const rows=writers.filter(e=>!odd(e)&&colour(style(e).color).a>.5&&fade(e)>.5).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3&&n.data.trim()).flatMap(n=>{
      const r=doc.createRange();r.selectNodeContents(n);return [...r.getClientRects()].filter(b=>b.width>3&&b.height>3).map(b=>({e,l:b.left,r:b.right,t:b.top+b.height*.27,b:b.bottom-b.height*.24,size:parseFloat(style(e).fontSize)}))
    })).sort((a,b)=>a.t-b.t)
    const short=e=>'“'+(plain(e).length>32?plain(e).slice(0,30)+'…':plain(e))+'”'
    // A card on top of another card hides the words under it, so nothing gets mixed up.
    const hides=(e,o,x,y)=>{for(let n=e;n&&!n.contains(o);n=above(n)){const p=own.get(n),b=box(n);if(p&&(p.fill.a>.9||p.s.backgroundImage!=='none')&&b.left<=x&&b.right>=x&&b.top<=y&&b.bottom>=y)return true}return false}
    const pairs=new Map
    rows.forEach((a,i)=>{
      for(let k=i+1;k<rows.length&&rows[k].t<a.b;k++){
        const b=rows[k],l=Math.max(a.l,b.l),r=Math.min(a.r,b.r),t=Math.max(a.t,b.t),low=Math.min(a.b,b.b),x=(l+r)/2,y=(t+low)/2
        if(a.e===b.e||a.e.contains(b.e)||b.e.contains(a.e)||r-l<6||r-l<Math.min(a.r-a.l,b.r-b.l)*.12||low-t<Math.min(a.b-a.t,b.b-b.t)*.4||Math.max(a.size,b.size)>Math.min(a.size,b.size)*3)continue
        if([a,b].every(c=>{const f=frame(c.e);return x>f.l&&x<f.r&&y>f.t&&y<f.b})&&!hides(a.e,b.e,x,y)&&!hides(b.e,a.e,x,y)&&!pairs.has(b.e))pairs.set(b.e,a.e)
      }
    })
    if(pairs.size){const [b,a]=[...pairs][0];fault('overlap','Words on top of each other',plural(pairs.size,'place')+', for example '+short(a)+' and '+short(b),[...pairs.keys()])}
    // Strips that scroll, slide shows and lines that end in three dots are cut on purpose. So are letters as big as a poster.
    const long=e=>{for(let n=e;n&&n!==body;n=above(n))if(box(n).width>W*1.4||n.clientWidth&&n.scrollWidth>n.clientWidth*1.4)return true;return false}
    const cut=new Map
    for(const a of rows){
      const f=frame(a.e),left=f.l-a.l,right=a.r-f.r,over=Math.max(left,right),by=over===right?f.right:f.left
      if(over<Math.max(4,a.size*.25)||over>a.r-a.l-2||a.b<f.t||a.t>f.b||a.size>W*.22||by&&(/auto|scroll/.test(style(by).overflowX)||style(by).textOverflow==='ellipsis')||long(a.e))continue
      cut.set(a.e,Math.max(over,cut.get(a.e)??0))
    }
    if(cut.size)fault('cut-off','Words cut off at the side',plural(cut.size,'piece')+' of text, for example '+short([...cut.keys()][0])+' by '+Math.round([...cut.values()][0])+' px',[...cut.keys()])
    // The words of a headline in order, with the line each one is on. A line break somebody typed is a choice.
    const single=seen.filter(e=>/^h[1-3]$/.test(e.localName)&&!odd(e)&&parseFloat(style(e).fontSize)>=24&&plain(e).split(' ').length>3).filter(e=>{
      const walk=doc.createTreeWalker(e,5),block=n=>{let p=n.parentElement;while(p!==e&&/^inline/.test(style(p).display))p=p.parentElement;return p},lines=[];let last,hard=false
      for(let n;n=walk.nextNode();){
        if(n.nodeType===1){if(n.localName==='br')hard=true;continue}
        for(const m of n.data.matchAll(/\S+/g)){
          const r=doc.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const b=r.getBoundingClientRect();if(!b.width)continue
          if(!last||Math.abs(b.top-last.b.top)>b.height*.5)lines.push({hard:hard||!!last&&block(last.n)!==block(n),l:b.left,r:b.right,words:0});else if(last.n!==n&&!m.index&&b.left-last.b.right<b.height*.08&&!/\s$/.test(last.n.data.slice(0,last.end+1)))lines.at(-1).words--
          const line=lines.at(-1);line.l=Math.min(line.l,b.left);line.r=Math.max(line.r,b.right);line.words++;last={b,n,end:m.index+m[0].length};hard=false
        }
      }
      const end=lines.at(-1);return lines.length>1&&end.words===1&&!end.hard&&end.r-end.l<Math.max(...lines.map(x=>x.r-x.l))*.4
    })
    if(single.length)fault('lonely-word','One word alone on the last line',plural(single.length,'headline')+', for example '+short(single[0]),single)
    const split=writers.filter(e=>!odd(e)&&[...e.childNodes].some(n=>n.nodeType===3&&[...n.data.matchAll(/\d(\s+)(?:km|cm|mm|m|kg|g|ml|l|h|hrs?|min|am|pm|kWh|°C|GB|MB)\b/g)].some(m=>{
      const at=(i,j)=>{const r=doc.createRange();r.setStart(n,i);r.setEnd(n,j);return r.getBoundingClientRect()},a=at(m.index,m.index+1),b=at(m.index+1+m[1].length,m.index+2+m[1].length);return a.width&&b.width&&b.top>a.top+a.height*.5
    })))
    if(split.length)fault('split-number','A number and its unit on two lines',plural(split.length,'place')+', for example in '+short(split[0]),split)
  }
  {
    const weak=[];let worst=99
    // Text on top of a picture or a box that does not hold it: the colour behind it cannot be read from the styles.
    const floats=e=>{
      const up=new Set;for(let n=e;n;n=above(n))up.add(n)
      const b=box(e),x=(b.left+b.right)/2,y=(b.top+b.bottom)/2
      return layers.some(({e:o,p,s,w,h,fill})=>{
        if(+s.opacity<.3||!(fill.a>.05||s.backgroundImage!=='none'||!p&&o.matches('svg,img,canvas,video')))return false
        if(p)return up.has(o)&&/absolute|fixed/.test(s.position)&&w>=b.width*.9&&h>=b.height*.9
        const r=box(o);return !up.has(o)&&!e.contains(o)&&r.left<=x&&r.right>=x&&r.top<=y&&r.bottom>=y
      })
    }
    for(const e of writers){
      const s=style(e),ink=colour(s.color),g=ground(e);if(g.picture||own.get(e).clip||e.closest('[disabled],[aria-disabled=true],[aria-hidden=true]')||!/[\p{L}\p{N}]/u.test(e.textContent))continue
      const a=ink.a*fade(e);if(a<.05)continue
      const mix=k=>ink[k]*a+g[k]*(1-a),lum=a<1?colour(`rgb(${Math.round(mix('r'))}, ${Math.round(mix('g'))}, ${Math.round(mix('b'))})`).y:ink.y
      const ratio=(Math.max(lum,g.y)+.05)/(Math.min(lum,g.y)+.05),size=parseFloat(s.fontSize),large=size>=24||size>=18.6&&+s.fontWeight>=700
      if(ratio<(large?3:4.5)-.02&&!floats(e)){weak.push(e);worst=Math.min(worst,ratio)}
    }
    if(weak.length)fault('contrast','Text too faint',plural(weak.length,'piece')+' of text under the 4.5 to 1 minimum (3 to 1 for big text). Worst is '+Math.floor(worst*10)/10+' to 1',weak)
  }
  {
    // A bare # goes to the top, which is right for the logo and for “back to top”.
    const links=[...doc.querySelectorAll('a')].filter(a=>visible.has(a)),to=a=>(a.getAttribute('href')??'').trim(),there=n=>{try{n=decodeURIComponent(n)}catch{}return doc.getElementById(n)||doc.getElementsByName(n).length}
    const dead=links.filter((a,i)=>!a.hasAttribute('href')?!a.matches('[role],[name],[aria-current],[aria-disabled]')&&plain(a):/^(javascript:.*|)$/.test(to(a))||to(a)==='#'&&i&&!/\btop\b/i.test(plain(a)+a.title+(a.getAttribute('aria-label')??''))||/^#./.test(to(a))&&!/^#(top|\/|!|:~)/.test(to(a))&&!there(to(a).slice(1)))
    if(dead.length)fault('dead-links','Links that go nowhere',plural(dead.length,'link'),dead)
  }
  {
    const hits=texts.filter(x=>!x.e.closest('pre,code')&&(/lorem ipsum|\byour (company|name|text|logo|headline|product|tagline) here\b|\[(your|insert|company|name|city|number)[^\]]*\]|\bexample\.com\b|\w\.example\b|\b(jane|john) doe\b|\bacme\b|\b123 main st|\b555-\d{4}\b/i.test(x.t)||/\bTODO\b/.test(x.t)))
    if(hits.length)fault('placeholder','Placeholder text left in','“'+hits[0].t.slice(0,60)+'”',hits.map(x=>x.e))
  }
  {
    const has=q=>doc.querySelector(q),miss=[],title=doc.title.trim()
    if(!title)miss.push('a title');else if(/^(vite|react app|create next app|document|untitled|home|my app|new project|index|webpage)\b/i.test(title)&&title.length<24)miss.push('a real title (it says “'+title+'”)')
    if(!has('meta[name=description][content]:not([content=""])'))miss.push('a description')
    if(!has('meta[property="og:image"]'))miss.push('a picture for shared links')
    if(!has('link[rel~=icon]'))miss.push('a link to an icon for the tab')
    if(!html.lang)miss.push('the page language')
    if(!has('meta[name=viewport]'))miss.push('the viewport tag phones need')
    if(miss.length)fault('head','Missing from the head of the page','It lacks '+miss.join(', '))
    if(/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\D|$)/.test(has('meta[name=viewport]')?.content??''))fault('zoom','Zoom is turned off','People who need bigger text cannot pinch to zoom')
  }
  {
    const pics=seen.filter(e=>e.localName==='img'),none=pics.filter(e=>!e.hasAttribute('alt')),broken=[...doc.images].filter(e=>e.complete&&!e.naturalWidth&&e.getAttribute('src')&&!e.closest(skip)),loose=pics.filter(e=>!/^data:/.test(e.src)&&!(e.getAttribute('width')&&e.getAttribute('height'))&&style(e).aspectRatio==='auto'&&!/absolute|fixed/.test(style(e).position)&&!/px|%|vh/.test(e.style.height)&&e.naturalWidth&&near(box(e).height,box(e).width*e.naturalHeight/e.naturalWidth,3)&&area(e)>4e3)
    if(none.length)fault('alt','Pictures with no alt text',plural(none.length,'picture')+'. Describe it, or write alt="" when it is only decoration',none)
    if(broken.length)fault('broken-pictures','Pictures that do not load',broken.map(e=>e.getAttribute('src').slice(0,60)).slice(0,4).join(', '),broken)
    if(loose.length)fault('sizes','Pictures with no size',plural(loose.length,'picture')+' may push the page down when they load. Add width and height',loose)
  }
  if(phone){
    // A link that is stretched over its whole card is as big as the card.
    const wide=e=>['::before','::after'].some(p=>{const s=win.getComputedStyle(e,p);return s.position==='absolute'&&!/^(none|normal)$/.test(s.content)&&parseFloat(s.height)>=36&&parseFloat(s.width)>=24})
    const small=seen.filter(e=>e.matches('a[href],button,select,summary,[role=button],input:not([type=hidden])')&&(box(e).height<36||box(e).width<24)&&!wide(e)&&!(style(e).display==='inline'&&blocks.get(e.parentElement)?.trim())&&!e.closest('label')&&!(e.matches('[type=checkbox],[type=radio]')&&e.labels?.length)&&!e.matches('.sr-only,[class*=skip]'))
    if(small.length)fault('targets','Too small for a thumb',plural(small.length,'link or button','links or buttons')+' under 36 px high. Aim for 44',small)
  }
  {
    const heads=seen.filter(e=>/^h[1-6]$/.test(e.localName)),ones=heads.filter(e=>e.localName==='h1'),jump=heads.find((e,i)=>i&&+e.localName[1]>+heads[i-1].localName[1]+1)
    if(!ones.length&&!doc.querySelector('h1'))fault('headings','No main heading','The page has no h1')
    else if(ones.length>1)fault('headings','More than one main heading',ones.length+' h1 headings',ones)
    if(jump)fault('heading-order','A heading level is skipped',heads[heads.indexOf(jump)-1].localName+' is followed by '+jump.localName,[jump])
  }
  {
    const bare=seen.filter(e=>e.matches('input:not([type=hidden],[type=submit],[type=button],[type=reset],[type=image]),select,textarea')&&!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.title)
    if(bare.length)fault('labels','Fields with no label',plural(bare.length,'field')+(bare.some(e=>e.placeholder)?'. A placeholder disappears as soon as somebody types':'. The words beside it are not tied to it, so a screen reader stays silent'),bare)
    const mute=seen.filter(e=>e.matches('button,a[href]')&&!plain(e)&&!e.textContent.trim()&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.title&&!e.querySelector('img[alt]:not([alt=""]),[aria-label],title')&&!e.closest('[aria-hidden=true]')&&e.tabIndex>=0)
    if(mute.length)fault('names','Buttons with no name',plural(mute.length,'button or link','buttons or links')+' that a screen reader cannot announce',mute)
  }
  {
    const now=new Date().getFullYear(),years=t=>(t.match(/\b(?:19|20)\d\d\b/g)??[]).map(Number)
    const old=texts.find(x=>/©|\bcopyright\b/i.test(x.t)&&years(x.t).length&&Math.max(...years(x.t))<now&&(x.e.closest('footer,[class*=foot]')||box(x.e).top+win.scrollY>tall-900))
    if(old)fault('year','An old year at the bottom','“'+old.t.slice(0,60)+'”',[old.e])
    const tiny=texts.filter(x=>x.t.length>60&&parseFloat(style(x.e).fontSize)<(x.e.closest('footer,small,figcaption,table')?12:14)&&!x.e.closest('pre,code'))
    if(tiny.length)fault('small-text','Body text too small',plural(tiny.length,'paragraph')+' under 14 px',tiny.map(x=>x.e))
  }
  if(win.matchMedia('(prefers-reduced-motion:reduce)').matches){
    const runs=[...new Set((doc.getAnimations?.()??[]).filter(a=>a.playState==='running'&&a.effect?.getTiming().iterations===Infinity).map(a=>a.effect.target).filter(e=>e&&visible.has(e)))]
    if(runs.length)fault('motion','Still moving for people who asked for less motion',plural(runs.length,'part')+' of the page',runs)
  }
  {
    const hits=texts.filter(x=>x.t.length<160&&/\b\d[\d,.]*\s?(k|m)?\+ ?(happy |active |satisfied )?(users|customers|clients|teams|companies|downloads|projects|members|developers|flat\w+)\b|\b99\.\d+%|\b\d+x (faster|more|better|cheaper)\b|(?:^|\s)#1 (?:app|tool|choice|platform|rated|way|best|for|in)\b|\baward[- ]winning\b|\btrusted by\b/i.test(x.t))
    if(hits.length)fault('claims','Claims to prove','“'+hits[0].t.slice(0,70)+'”. Can you show where it comes from? If not, take it out',hits.map(x=>x.e))
  }
  // Four more that everybody recognises and the list of 30 leaves out.
  {
    // One of these words can be plain truth, such as seamless socks. Two different ones are advertising.
    const loud=texts.flatMap(x=>(x.t.match(pretty)??[]).map(w=>({w,e:x.e}))),kinds=[...new Set(loud.map(x=>x.w.toLowerCase()))]
    if(kinds.length>1)fault('slogans','Slogan words',kinds.slice(0,6).join(', ')+'. Say what it does instead',loud.map(x=>x.e))
    const long=texts.filter(x=>x.t.length>12&&!x.e.closest('button,a,nav,footer')),mid=long.filter(x=>style(x.e).textAlign==='center')
    if(!phone&&long.length>7&&mid.length>long.length*.7)fault('centred','Everything is centred',mid.length+' of '+long.length+' pieces of text',mid.slice(0,3).map(x=>x.e))
    const h1=seen.find(e=>e.localName==='h1'),before=h1&&h1.previousElementSibling
    if(before&&visible.has(before)&&plain(before).length<70&&box(before).height<56){const pill=[before,...before.querySelectorAll('*')].find(e=>visible.has(e)&&own.get(e)&&isBox(e)&&parseFloat(style(e).borderTopLeftRadius)>=box(e).height*.4&&plain(e));if(pill)fault('pill','A pill above the headline','“'+plain(pill)+'”. Let the headline start the page',[pill])}
    const over=seen.filter(e=>/^h[23]$/.test(e.localName)&&(p=>p&&visible.has(p)&&plain(p)&&plain(p).length<40&&parseFloat(style(p).fontSize)<16&&style(p).textTransform==='uppercase'&&parseFloat(style(p).letterSpacing)>.4)(e.previousElementSibling))
    if(over.length>2)fault('kickers','A small capital label above every heading',plural(over.length,'heading'),over.map(e=>e.previousElementSibling))
  }

  const kept=(html.dataset.vibeKeep??'').split(/[\s,]+/)
  const listed=signNames.map(([id,name],i)=>({n:i+1,id,name,...(signs[id]?{state:kept.includes(id)?'kept':signs[id].sure?'found':'ask',why:signs[id].why,count:signs[id].count,where:signs[id].where}:{state:'clear'})}))
  // unread lists style sheets from other sites. Their hover rules are the one thing this check cannot see.
  return {url:doc.URL,width:W,signs:listed,faults,unread,found:listed.filter(s=>s.state==='found').length}
}

// Numbers the places on the page itself. Each number sits in free space near what it means. Point at it, reach it with Tab or press it to see its name and its box.
// Pressing one also tells the page which sign it was, with a vibe-sign event. Call it again to redraw, or with null to clear.
vibeCheck.mark=(doc,report)=>{
  doc.querySelector('vibe-marks')?.remove();if(!report)return
  const host=doc.createElement('vibe-marks'),root=host.attachShadow({mode:'open'}),used=[],drawn=[],size=30,step=size+6,wide=doc.documentElement.clientWidth,high=Math.max(doc.documentElement.scrollHeight,size*2)
  host.setAttribute('data-vibe-skip','')
  host.style.cssText='position:absolute;inset:0 auto auto 0;width:0;height:0;z-index:2147483647'
  root.innerHTML=`<style>
i{position:absolute;border:2px solid #e24a28;border-radius:4px;pointer-events:none;box-sizing:border-box;opacity:.5}i.wide{opacity:0}
button{all:unset;position:absolute;z-index:2;box-sizing:border-box;display:flex;height:${size}px;border-radius:${size/2}px;background:#c8321a;color:#fff;font:700 15px/${size}px Arial,sans-serif;letter-spacing:0;cursor:pointer;box-shadow:0 0 0 2px #fff,0 2px 9px #0009;white-space:nowrap}
b{min-width:${size}px;text-align:center}span{display:none}
button:is(:hover,:focus){z-index:3;background:#1d1e1b}button:is(:hover,:focus) span{display:block;padding-right:13px}
.left{flex-direction:row-reverse}.left:is(:hover,:focus) span{padding:0 0 0 13px}
button:is(:hover,:focus)+i{opacity:1;border-width:3px;z-index:1}button:before{content:'';position:absolute;inset:-3px}
button:focus-visible{outline:3px solid #fff;outline-offset:3px}</style>`
  const free=([l,t])=>l>=3&&t>=3&&l+size<=wide-3&&t+size<=high-3&&!used.some(u=>Math.abs(u[0]-l)<size+5&&Math.abs(u[1]-t)<size+5)
  // Spots on the corners and edges of a box first, then steps away from its corner.
  const around=([x,y,w,h])=>{
    const l=Math.max(3,Math.min(x-size/3,wide-size-3)),t=Math.max(3,Math.min(y-size/2,high-size-3)),r=Math.max(l,Math.min(x+w-size*.7,wide-size-3)),out=[[l,t],[r,t],[l,Math.min(y+h-size/2,high-size-3)],[l,Math.min(y+h/2-size/2,high-size-3)]]
    for(let n=1;n<9;n++)out.push([l+n*step,t],[l,t+n*step],[l+n*step,t+step],[l-n*step,t],[l+n*step,t+step*2])
    return out
  }
  for(const s of report.signs)if(!/clear|kept/.test(s.state)&&s.where?.length){
    let at,spot
    for(const w of s.where){at=around(w.box).slice(0,4).find(free);if(at){spot=w;break}}
    if(!at){spot=s.where[0];at=around(spot.box).find(free)??around(spot.box)[0]}
    used.push(at)
    const [x,y,w,h]=spot.box,frame=doc.createElement('i'),tag=doc.createElement('button'),n=doc.createElement('b'),name=doc.createElement('span'),left=Math.max(0,x)
    frame.style.cssText=`left:${left}px;top:${y}px;width:${Math.max(0,Math.min(w,wide-left))}px;height:${h}px`
    n.textContent=s.n;name.textContent=s.name;tag.append(n,name);tag.setAttribute('aria-label',s.n+' '+s.name);tag.style.top=at[1]+'px'
    // Numbers in the right half open towards the left, so the name stays on the screen.
    if(at[0]>wide/2){tag.className='left';tag.style.right=-(at[0]+size)+'px'}else tag.style.left=at[0]+'px'
    tag.onclick=()=>doc.dispatchEvent(new CustomEvent('vibe-sign',{detail:s.id}));root.append(tag,frame);drawn.push({frame,box:spot.box})
  }
  // The frame of a large area would cross everything inside it, so it waits until its number is used.
  for(const {frame,box:[x,y,w,h]} of drawn)if(w>wide*.8&&h>150||used.filter(u=>u[0]+size/2>x&&u[0]+size/2<x+w&&u[1]+size/2>y&&u[1]+size/2<y+h).length>3)frame.className='wide'
  doc.documentElement.append(host)
}
vibeCheck.names=signNames
globalThis.vibeCheck=vibeCheck
})()
