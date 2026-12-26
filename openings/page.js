// Draws the page. What runs here is what gets copied, apart from the address of the pictures and the fonts.
(()=>{
  const live='https://yoloizaac.github.io/no-more-slop/',$=s=>document.querySelector(s)
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  const fill=(text,site)=>text.replaceAll('{{site}}',site)
  const scope=(m,css)=>css.replace(/(^|[{}]\s*)([^@{}]+)\{/g,(_,a,list)=>a+list.trim().split(',').map(s=>'.open-'+m.id+' '+s.trim()).join(',')+'{')
  const style=(m,site)=>fill(`${m.fonts.map(([name,file,weight])=>`@font-face{font-family:"${name}";src:url("{{site}}${file}") format("woff2");font-weight:${weight};font-display:block}`).join('\n')}
.open-${m.id}{position:relative;letter-spacing:0;text-align:left${m.screens?`;height:${m.screens*100}vh`:''}}
.open-${m.id} *{box-sizing:border-box}
.open-${m.id} img{max-width:none}
.open-${m.id} .stage{${m.screens?'position:sticky;top:0;height:100vh':m.flow?'position:relative':'position:relative;height:100vh;height:100svh;min-height:360px'};overflow:hidden}
${scope(m,m.css)}${m.screens?`\n@media(prefers-reduced-motion:reduce){.open-${m.id}{height:100vh}}`:''}`,site)
  const runners=[
    // It follows the scroll position a little behind, so the steps of a mouse wheel do not show.
    [m=>m.screens,m=>`let now=-1,frame=0
const step=()=>{
  const box=root.getBoundingClientRect(),goal=calm?${m.rest}:Math.min(1,Math.max(0,-box.top/(box.height-stage.offsetHeight||1)))
  frame=0
  if(goal===now)return
  now=now<0||Math.abs(goal-now)<.0006?goal:now+(goal-now)*.2
  paint(now)
  if(now!==goal)frame=requestAnimationFrame(step)
}
const wake=()=>frame||=requestAnimationFrame(step)
addEventListener('scroll',wake,{passive:true})
addEventListener('resize',()=>{now=-1;wake()})
wake()
document.fonts.ready.then(()=>{now=-1;wake()})`],
    [m=>m.loop,()=>`// It only moves while people can see it.
let frame=0,last=0
const tick=now=>{frame=requestAnimationFrame(tick);draw(Math.min(.05,(now-last)/1000),now/1000);last=now}
const fit=()=>{size();if(calm)draw(9,0)}
new ResizeObserver(fit).observe(stage)
document.fonts.ready.then(fit)
if(!calm)new IntersectionObserver(v=>{cancelAnimationFrame(frame);if(v.at(-1).isIntersecting){last=performance.now();frame=requestAnimationFrame(tick)}}).observe(stage)`],
    [m=>m.begin,()=>`// It starts when it reaches the middle of the window.
const first=new IntersectionObserver(v=>{if(v.at(-1).isIntersecting){first.disconnect();document.fonts.ready.then(begin)}},{rootMargin:'-45% 0px'})
if(!calm)first.observe(stage)
root.replay=begin`],
    [m=>m.pass,()=>`addEventListener('scroll',()=>requestAnimationFrame(paint),{passive:true})
addEventListener('resize',paint)
paint()`]
  ]
  const script=(m,site)=>`(root=>{
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],stage=$('.stage')
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
${fill(m.js,site)}
${runners.filter(([has])=>has(m)).map(([,text])=>text(m)).join('\n')}
})(document.querySelector('.open-${m.id}'))`
  const code=m=>`<!-- In an empty file, put <meta name="viewport" content="width=device-width,initial-scale=1"> in the head and take the margin off the body. -->\n<section class="open-${m.id}">\n${fill(m.html,live)}\n</section>\n\n<style>\n${style(m,live)}\n</style>\n\n<script>\n${script(m,live)}\n<\/script>\n`
  const prompt=m=>`Build the opening of my website after this example: ${m.name}.\n\nUse it to: ${m.use}\nKeep this detail: ${m.see}\n\nThe example is about somebody else. Swap in my name, my subject and my own joke, and pick an object, colours and a font that belong to me. Do not keep the example's picture unless it fits. Make the big words the h1 of the page.${m.screens?' Nothing around the section may have overflow:hidden, or it will not stay in place.':''} When a device asks for less motion, show one still picture that makes sense on its own.\n\n${code(m)}`

  async function copy(button,text){
    try{await navigator.clipboard.writeText(text)}catch{
      const t=e('textarea',{value:text});document.body.append(t);t.select();document.execCommand('copy');t.remove();button.focus()
    }
    const old=button.dataset.name??=button.textContent
    button.textContent='Copied';$('#said').textContent=old+': copied'
    clearTimeout(button.wait);button.wait=setTimeout(()=>button.textContent=old,1600)
  }
  for(const m of scenes){
    // Only the first one is at the top of this page, so the pictures of the others can wait.
    const act=e('section',{className:'open-'+m.id,innerHTML:fill(m.html,'../').replaceAll('<img ',m===scenes[0]?'<img ':'<img loading="lazy" ')})
    act.setAttribute('aria-label',m.name);act.id=m.id
    const html=e('button',{textContent:'Copy code',onclick:()=>copy(html,code(m))}),ask=e('button',{textContent:'Copy prompt',onclick:()=>copy(ask,prompt(m))}),pick=e('div',{className:'pick'},html,ask)
    if((m.begin||m.again)&&!matchMedia('(prefers-reduced-motion:reduce)').matches)pick.append(e('button',{textContent:'Play again',onclick:()=>{act.scrollIntoView();act.replay()}}))
    const note=e('div',{className:'note wrap',id:m.id+'-note'},e('h2',{textContent:m.name}),e('div',{},e('p',{textContent:m.use}),e('p',{textContent:m.see}),e('p',{},'The idea comes from the site of ',e('a',{href:m.from[1],textContent:m.from[0]}),'.'),pick))
    document.head.append(e('style',{textContent:style(m,'../')}))
    $('#acts').append(act,note)
    if(m===scenes[0]){act.querySelector('.who').textContent='Ten openings people remember. Keep going.';note.after($('#jump'));$('#jump').hidden=false}
    else $('#jump div').append(e('a',{href:'#'+m.id,textContent:m.name}))
    document.body.append(e('script',{textContent:script(m,'../')}))
  }
  if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
  window.openKit={scenes,code,prompt}
})()
