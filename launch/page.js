// Draws the list, keeps the ticks in this browser and moves the train.
(()=>{
  const $=s=>document.querySelector(s),e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  let saved={};try{saved=JSON.parse(localStorage.getItem('slop-launch'))??{}}catch{}
  const done=new Set(saved.done),needs=new Set(saved.needs)
  const keep=()=>{try{localStorage.setItem('slop-launch',JSON.stringify({done:[...done],needs:[...needs]}))}catch{}}
  const fits=c=>!c.needs.length||c.needs.some(n=>needs.has(n))
  for(const [id,name] of launchNeeds){
    const b=e('button',{type:'button',textContent:name});b.dataset.need=id
    b.onclick=()=>{needs.has(id)?needs.delete(id):needs.add(id);show();keep()};$('#needs').append(b)
  }
  for(const [id,name,note] of launchGroups){
    const list=e('ul')
    for(const c of launch.filter(c=>c.group===id)){
      const box=e('input',{type:'checkbox',id:'tick-'+c.id,checked:done.has(c.id)})
      box.onchange=()=>{box.checked?done.add(c.id):done.delete(c.id);show();keep()}
      list.append(e('li',{id:c.id},box,e('div',{},e('h3',{},e('label',{htmlFor:box.id,textContent:c.name})),e('p',{textContent:c.do}),e('p',{},e('b',{textContent:'Proof: '}),c.prove))))
    }
    $('#all').append(e('section',{className:'group',id:'group-'+id},e('header',{},e('h2',{textContent:name}),e('p',{textContent:note})),list))
  }
  function show(){
    for(const b of document.querySelectorAll('[data-need]'))b.ariaPressed=String(needs.has(b.dataset.need))
    for(const c of launch)document.getElementById(c.id).hidden=!fits(c)
    for(const [id] of launchGroups)document.getElementById('group-'+id).hidden=!launch.some(c=>c.group===id&&fits(c))
    const mine=launch.filter(fits),ticked=mine.filter(c=>done.has(c.id)).length
    $('#count').textContent=ticked===mine.length?'All '+mine.length+' done. Off it goes':ticked+' of '+mine.length+' done'
    $('.train').style.setProperty('--go',ticked/mine.length);$('.train').classList.toggle('away',ticked===mine.length)
  }
  $('#copy').onclick=async()=>{
    const b=$('#copy'),text=launchText([...needs])
    try{await navigator.clipboard.writeText(text)}catch{const t=e('textarea',{value:text});document.body.append(t);t.select();document.execCommand('copy');t.remove();b.focus()}
    b.textContent='Copied';$('#said').textContent='List copied';clearTimeout(b.wait);b.wait=setTimeout(()=>b.textContent='Copy the list for my AI',1600)
  }
  // A link to one check has to show it, even when that kind of site is not chosen.
  function visit(){const c=launch.find(c=>c.id===location.hash.slice(1));if(!c)return;if(!fits(c)){needs.add(c.needs[0]);show()}document.getElementById(c.id).scrollIntoView()}
  show();visit();addEventListener('hashchange',visit)
})()
