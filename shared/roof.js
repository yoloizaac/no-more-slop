// The one header and the one search for the whole site. Load it first in the body, with src and nothing else, so make/portable.py can copy it into the offline page.
(()=>{
  const live='https://yoloizaac.github.io/no-more-slop/',src=document.currentScript?.src
  // The offline copy carries this script inside the page, so its links go to the website.
  const root=src?new URL('../',src).href:live
  const here=src?location.href.split(/[?#]/)[0].slice(root.length).replace(/index\.html$/,''):'make/'
  const kinds={slides:'Slides',website:'Websites',poster:'Posters',app:'App styles',animation:'Animations',video:'Videos',background:'Backgrounds',term:'Design terms',sign:'AI signs'}
  const formats={slides:'slides',website:'website',poster:'poster',hackathon:'video',explainer:'video',launch:'video',video:'video'}
  const host=document.createElement('no-more-slop'),shadow=host.attachShadow({mode:'open'}),$=c=>shadow.querySelector(c)
  const safe=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';')
  const glass='<svg class="glass" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>'
  shadow.innerHTML=`<style>
:host{display:block;position:relative;z-index:30;font:530 16px/1.3 Geist,system-ui,sans-serif;letter-spacing:-.025em;color:#1d1e1b;background:#f8f7f2;border-bottom:1px solid #dcdcd4;color-scheme:light}
@media print{:host{display:none}}
*{box-sizing:border-box;margin:0}a{color:inherit;text-decoration:none}button,input{font:inherit;color:inherit;letter-spacing:inherit}button{border:0;background:none;padding:0;cursor:pointer}
:focus-visible{outline:3px solid #ed582e;outline-offset:3px}[hidden]{display:none!important}
.bar{display:flex;align-items:center;height:76px;width:min(91vw,1660px);margin:auto;gap:clamp(16px,2vw,34px)}
.brand{display:flex;align-items:center;gap:12px;min-height:44px;font-size:26px;font-weight:790;letter-spacing:-.066em;white-space:nowrap;margin-right:auto}.brand svg{width:40px;fill:#e24a28}
nav{display:flex;gap:clamp(16px,2vw,34px)}
nav a{position:relative;display:flex;align-items:center;min-height:44px;white-space:nowrap;color:#55574f}
nav a:hover,nav [aria-current]{color:#1d1e1b}nav [aria-current]:after{content:"";position:absolute;bottom:3px;left:0;right:0;height:2px;background:#1d1e1b}
.glass{width:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}
.find{display:flex;align-items:center;gap:9px;height:44px;padding:0 18px 0 15px;border-radius:100px;background:#1d1e1b;color:#f8f7f2;font-size:15px;font-weight:610}.find:hover{background:#373930}
dialog{position:fixed;inset:0;margin:0 auto;top:min(9vh,80px);width:min(760px,100vw - 24px);max-width:none;max-height:min(720px,82dvh);border:0;border-radius:16px;padding:0;background:#f8f7f2;color:#1d1e1b;overflow:hidden;box-shadow:0 40px 150px #0006}
dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#151914b0}
.field{display:flex;align-items:center;gap:12px;padding:0 10px 0 22px;border-bottom:1px solid #dcdcd4;flex:none}.field .glass{width:22px}
.field input{flex:1;min-width:0;height:66px;border:0;background:none;font-size:21px;outline:none}.field input::placeholder{color:#686a64;opacity:1}.field input::-webkit-search-cancel-button{display:none}
.field button{height:44px;padding:0 14px;border-radius:100px;font-weight:610}.field button:hover{background:#e9e9e2}
.kinds{display:flex;gap:7px;padding:13px 18px 5px;overflow-x:auto;scrollbar-width:none;flex:none}.kinds button{height:40px;padding:0 15px;border-radius:100px;border:1px solid #dcdcd4;white-space:nowrap;font-size:14.5px}.kinds button:hover{border-color:#81827b}.kinds [aria-pressed=true]{background:#1d1e1b;border-color:#1d1e1b;color:#fff}
.list{overflow:auto;padding:6px 12px 14px;overscroll-behavior:contain}
.list a{display:grid;grid-template-columns:78px minmax(0,1fr) auto;gap:3px 15px;align-items:center;padding:7px 8px;border-radius:9px;min-height:60px}.list a:hover,.list a:focus-visible{background:#ebeae3}
.list i{grid-row:span 2;width:78px;height:46px;border-radius:5px;background:var(--c,#e6e5dd) 50% 12%/cover;overflow:hidden}
.list b{font-weight:650;font-size:17.5px;letter-spacing:-.04em;align-self:end;overflow-wrap:anywhere}.list span{grid-column:2/4;align-self:start;font-size:15px;font-weight:450;color:#5b5d57;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.list em{font-style:normal;font-size:14.5px;color:#5b5d57;align-self:end}
.whole i{display:grid;place-items:center;background:#1d1e1b;color:#ff9b7a;font:italic 24px/1 Georgia,serif}
.none{padding:16px 10px}
.quiet{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:1380px){.brand{font-size:22px;gap:9px}.brand svg{width:32px}.bar{gap:18px}nav{gap:18px}:host{font-size:15px}.find{width:44px;padding:0;justify-content:center}.find span{display:none}}
@media(max-width:1130px){
 .bar{height:auto;flex-wrap:wrap;gap:0;padding-top:10px}
 nav{order:3;flex:0 0 100vw;margin-inline:-4.5vw;padding-inline:4.5vw 40px;gap:clamp(14px,4vw,26px);overflow-x:auto;scrollbar-width:none;-webkit-mask:linear-gradient(90deg,#000 calc(100% - 40px),#0000);mask:linear-gradient(90deg,#000 calc(100% - 40px),#0000)}
}
@media(max-width:560px){dialog{top:12px;max-height:calc(100dvh - 24px)}.field input{font-size:18px}.list em{display:none}}
</style>
<div class="bar"><a class="brand" href="${root}"><svg viewBox="0 0 51 36" aria-hidden="true"><path d="M0 35 13 1h10L10 35zm14 0L27 1h10L24 35zm14 0L41 1h10L38 35z"/></svg>No More Slop</a>
<nav aria-label="What are you making?">${Object.entries(kinds).map(([id,name])=>`<a href="${root}?show=${id}" data-kind="${id}">${name}</a>`).join('')}</nav>
<button class="find" aria-label="Search everything">${glass}<span>Search</span></button></div>
<dialog aria-label="Search No More Slop"><div class="field">${glass}<input type="search" aria-label="Search everything" placeholder="Try wedding, felt, bento or gradient" autocomplete="off" spellcheck="false" enterkeyhint="search"><button class="shut">Close</button></div><div class="kinds" role="group" aria-label="Show only"></div><div class="list"></div><p class="quiet" role="status"></p></dialog>`

  const box=$('dialog'),input=$('input'),list=$('.list')
  let items,only='All',loading,from
  // Everything in the library as one list. The front page draws its grid from the same rows.
  const load=()=>loading??=fetch(root+'catalog.json').then(r=>r.json()).then(c=>{
    const at=u=>u&&u.replace(c.site,root)
    const item=(kind,label,x,note,more='')=>({kind,label,name:x.name,note,url:at(x.url),image:at(x.image),colour:x.colour??x.colours?.[0]??x.palette?.background,id:x.id,more,words:[kinds[kind],label,x.name,note,more].join(' ').toLowerCase()})
    return items=[
      ...c.references.map(x=>item(formats[x.format],x.format==='website'?x.type:x.formatName,x,x.why,[x.formatName,x.format,x.method,...x.tags].join(' '))),
      ...c.posters.map(x=>item('poster',x.series,x,x.why)),
      ...c.styles.map(x=>item('app',x.type,x,x.when,'screen mobile')),
      ...c.moves.map(x=>item('animation',x.group,x,x.use,'move motion')),
      ...(c.openings??[]).map(x=>item('website','Opening',x,x.use,x.detail+' '+x.words+' openings hero first screen landing homepage portfolio funny')),
      ...c.templates.map(x=>item(x.format,'Ready to edit',x,x.why,'template download')),
      ...c.films.map(x=>item('video','Short film',x,x.why)),
      ...(c.backgrounds??[]).map(x=>item('background',x.group,x,x.what,[x.when,'texture',...x.tags].join(' '))),
      ...c.terms.map(x=>item('term',x.group,x,x.what,[x.check,...x.tags].join(' '))),
      ...(c.signs??[]).map(x=>item('sign',x.group,x,x.why,[x.fix,'fix mistake',...x.tags].join(' '))),
      // These are drawn on their own page only, so a list shows the picture.
      ...(c.videoSigns??[]).map(x=>({...item('sign',x.group,x,x.why,x.fix+' fix mistake edit film cut'),still:true})),
      ...c.collection.map(x=>({...item('slides',x.group,x,'Animated slides, '+x.group.toLowerCase(),x.type+' motion animation'),deck:true}))
    ]
  }).catch(()=>{loading=null;return items=null})

  const picture=u=>`background-image:url(&quot;${safe(encodeURI(decodeURI(u)))}&quot;)`
  const row=x=>`<a href="${safe(x.url)}"${x.whole?' class="whole"':''}><i style="${x.colour?'--c:'+x.colour+';':''}${x.image?picture(x.image):''}">${x.whole?'Aa':''}</i><b>${safe(x.name)}</b><em>${kinds[x.kind]??''}</em><span>${safe(x.note)}</span></a>`
  function draw(){
    const text=input.value.trim(),ask=text.toLowerCase().split(/\s+/).filter(Boolean)
    const rank=x=>{const n=x.name.toLowerCase();return n===text.toLowerCase()?0:n.startsWith(ask[0])||kinds[x.kind].toLowerCase().startsWith(ask[0])?1:ask.every(w=>n.includes(w))?2:x.words.split(/\W+/).includes(ask[0])?3:4}
    const hits=(items??[]).filter(x=>ask.every(w=>x.words.includes(w))).map(x=>[ask.length?rank(x):0,x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
    const found=Object.keys(kinds).filter(k=>hits.some(x=>x.kind===k));if(!found.includes(only))only='All'
    $('.kinds').hidden=found.length<2
    $('.kinds').innerHTML=['All',...found].map(k=>`<button aria-pressed="${k===only}" data-k="${k}">${kinds[k]??k} ${k==='All'?hits.length:hits.filter(x=>x.kind===k).length}</button>`).join('')
    const shown=hits.filter(x=>only==='All'||x.kind===only),brief=row({whole:1,name:'Match my whole brief',note:'Get references for “'+text+'”',url:root+'make/?q='+encodeURIComponent(text)})
    if(!items)list.innerHTML=`<p class="none">${loading?'Loading':'Search needs the internet. Connect and try again.'}</p>`
    else list.innerHTML=(ask.length&&(!shown.length||ask.length>2)?brief:'')+(shown.length?shown.slice(0,60).map(row).join('')+(ask.length&&ask.length<3?brief:''):'<p class="none">Nothing has all of those words. Try one plain word, or match the whole brief.</p>')
    list.scrollTop=0;$('[role=status]').textContent=ask.length&&items?shown.length+(shown.length===1?' result':' results'):''
  }
  function open(){
    if(!box.open){from=document.activeElement;input.value='';only='All';box.showModal()}
    input.focus();if(!items)load().then(draw);draw()
  }
  $('.find').onclick=open;$('.shut').onclick=()=>box.close()
  box.onclick=e=>{if(e.target===box)box.close()}
  box.onclose=()=>from!==host&&from?.focus({preventScroll:true})
  input.oninput=draw
  $('.kinds').onclick=e=>{const b=e.target.closest('button');if(b){only=b.dataset.k;draw();$(`[data-k="${only}"]`)?.focus()}}
  box.onkeydown=e=>{
    e.stopPropagation()
    const links=[...list.querySelectorAll('a')],n=links.indexOf(shadow.activeElement)
    if(e.key==='Escape'){e.preventDefault();box.close()}
    if(e.key==='ArrowDown'){e.preventDefault();(links[n+1]??links[0])?.focus()}
    if(e.key==='ArrowUp'&&n>=0){e.preventDefault();(links[n-1]??input).focus()}
    if(e.key==='Enter'&&shadow.activeElement===input){e.preventDefault();links[0]?.click()}
  }
  // A page may already use other keys, so only Ctrl or Command with K is taken.
  addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}},true)
  // Links that stay on this page still need the panel to get out of the way.
  list.onclick=e=>{if(e.target.closest('a'))box.close()}

  function mark(){
    const q=new URLSearchParams(location.search)
    const now=!here?q.get('show')??(q.has('group')&&!q.has('view')?'slides':null):here==='make/'?formats[q.get('for')]:
      /^styles\//.test(here)?'app':/^(moves|scroll)\//.test(here)?'animation':/^make\/glass/.test(here)?'poster':/^(motion\/site|launch\/|openings\/)/.test(here)?'website':
      /^(motion\/)?studio/.test(here)?'slides':/^(change|last-light)/.test(here)?'video':/^terms\//.test(here)?'term':/^signs\//.test(here)?'sign':/^backgrounds\//.test(here)?'background':null
    for(const a of shadow.querySelectorAll('nav a')){if(a.dataset.kind===now){a.setAttribute('aria-current',here?'true':'page');$('nav').scrollLeft=a.offsetLeft-$('nav').clientWidth/2}else a.removeAttribute('aria-current')}
  }
  addEventListener('popstate',mark);addEventListener('click',()=>setTimeout(mark))
  Object.assign(host,{kinds,load,mark,nav:$('nav')});window.slopRoof=host
  // Above the body, so it spans the window on pages with a narrow body.
  if(top===window)document.body.before(host)
  mark()
})()
