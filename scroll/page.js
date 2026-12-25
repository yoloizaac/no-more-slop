// Draws the page. What runs here is what gets copied, apart from the address of the pictures.
(()=>{
  const live='https://yoloizaac.github.io/no-more-slop/',$=s=>document.querySelector(s)
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  const fill=(text,site)=>text.replaceAll('{{site}}',site)
  const scope=(m,css)=>css.replace(/(^|[{}]\s*)([^@{}]+)\{/g,(_,a,list)=>a+list.trim().split(',').map(s=>'.scroll-'+m.id+' '+s.trim()).join(',')+'{')
  const style=m=>`.scroll-${m.id}{--font:Geist,system-ui,sans-serif;position:relative;height:${m.screens*100}vh}
.scroll-${m.id} .stage{position:sticky;top:0;height:100vh;overflow:hidden}
${scope(m,m.css)}
@media(prefers-reduced-motion:reduce){.scroll-${m.id}{height:100vh}}`
  // It follows the scroll position a little behind, so the steps of a mouse wheel do not show.
  const script=(m,site)=>`(root=>{
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],stage=$('.stage')
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
${fill(m.js,site)}
let now=-1,frame=0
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
document.fonts.ready.then(()=>{now=-1;wake()})
})(document.querySelector('.scroll-${m.id}'))`
  const code=m=>`<section class="scroll-${m.id}">\n${fill(m.html,live)}\n</section>\n\n<style>\n${style(m)}\n</style>\n\n<script>\n${script(m,live)}\n<\/script>\n`
  const prompt=m=>`Add this scroll effect to my page: ${m.name}.\n\nUse it to: ${m.use}\nKeep this detail: ${m.see}\n\nMatch my own colours, font and pictures, and write the text for my subject. Nothing around the section may have overflow:hidden, or it will not stay in place. When a device asks for less motion, show one still picture that makes sense on its own.\n\n${code(m)}`

  async function copy(button,text){
    try{await navigator.clipboard.writeText(text)}catch{
      const t=e('textarea',{value:text});document.body.append(t);t.select();document.execCommand('copy');t.remove();button.focus()
    }
    const old=button.dataset.name??=button.textContent
    button.textContent='Copied';$('#said').textContent=old+': copied'
    clearTimeout(button.wait);button.wait=setTimeout(()=>button.textContent=old,1600)
  }
  for(const m of scrolls){
    const act=e('section',{className:'scroll-'+m.id,innerHTML:fill(m.html,'../')})
    act.setAttribute('aria-label',m.name)
    const html=e('button',{textContent:'Copy code',onclick:()=>copy(html,code(m))}),ask=e('button',{textContent:'Copy prompt',onclick:()=>copy(ask,prompt(m))})
    const note=e('div',{className:'note wrap',id:m.id+'-note'},e('h2',{textContent:m.name}),e('div',{},e('p',{textContent:m.use}),e('p',{textContent:m.see}),e('div',{className:'pick'},html,ask)))
    act.id=m.id
    document.head.append(e('style',{textContent:style(m)}))
    $('#acts').append(act,note)
    if(m===scrolls[0]){act.querySelector('.stage p').textContent='Eight effects that run on your scroll. Keep going.';note.after($('#jump'));$('#jump').hidden=false}
    else $('#jump div').append(e('a',{href:'#'+m.id,textContent:m.name}))
    document.body.append(e('script',{textContent:script(m,'../')}))
  }
  if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
  window.scrollKit={scrolls,code,prompt}
})()
