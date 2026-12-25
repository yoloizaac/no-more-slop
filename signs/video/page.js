// Plays every sign and its fix from one clock, so both sides show the same moment.
(()=>{
  const $=s=>document.querySelector(s),{W,H,length,draw}=videoScenes,scale=1.5
  const e=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,near=new Set()
  let playing=!calm,time=0,last=0,audio,beat=-1
  const watch=new IntersectionObserver(list=>{for(const {isIntersecting,target} of list)isIntersecting?near.add(target):near.delete(target)},{rootMargin:'80px'})
  const paint=(row,t)=>row.views.forEach(([c,good])=>{c.setTransform(scale,0,0,scale,0,0);draw(row.id,c,t,good)})
  for(const m of videoSigns){
    const view=(good,label)=>{
      const canvas=e('canvas',{width:W*scale,height:H*scale});canvas.setAttribute('role','img');canvas.setAttribute('aria-label',(good?m.fix:m.why))
      return [canvas.getContext('2d'),good,e('figure',{},canvas,e('figcaption',{textContent:label}))]
    }
    const views=[view(false,'With the sign'),view(true,'Fixed')]
    const row=e('section',{className:'sign',id:m.id},e('div',{className:'pair'},...views.map(v=>v[2])),e('div',{className:'text'},e('h2',{textContent:m.name}),e('p',{textContent:m.why}),e('p',{textContent:m.fix})))
    row.views=views;$('#all').append(row);watch.observe(row)
  }
  const rest=()=>videoSigns.forEach(m=>paint(document.getElementById(m.id),m.at))
  // A short low thump, made here, so there is no sound file.
  function thump(){
    const now=audio.currentTime,tone=audio.createOscillator(),level=audio.createGain()
    tone.frequency.setValueAtTime(150,now);tone.frequency.exponentialRampToValueAtTime(46,now+.12)
    level.gain.setValueAtTime(.5,now);level.gain.exponentialRampToValueAtTime(.001,now+.2)
    tone.connect(level).connect(audio.destination);tone.start(now);tone.stop(now+.22)
  }
  function step(now){
    if(!playing)return
    time=(time+Math.min(.1,Math.max(0,now-last)/1000))%length;last=now
    for(const row of near)paint(row,time)
    const n=Math.floor(time*2);if(n!==beat){beat=n;if($('#sound').ariaPressed==='true')thump()}
    requestAnimationFrame(step)
  }
  const run=on=>{playing=on;$('#play').textContent=on?'Pause':'Play';if(on){last=performance.now();requestAnimationFrame(step)}}
  $('#play').onclick=()=>run(!playing)
  $('#sound').onclick=async e=>{
    const b=e.currentTarget,on=b.ariaPressed!=='true';audio??=new AudioContext();if(on)await audio.resume()
    b.ariaPressed=String(on);b.textContent=on?'Mute':'Hear the beat';if(on&&!playing)run(true)
  }
  const list='Check this video edit against ten signs of AI-made work. Look at the finished file, not at the plan. For each sign, say yes or no with the time where it happens, then fix it and check again.\n\n'+
    videoSigns.map((m,n)=>`${n+1}. ${m.name}. ${m.why}\n   Fix: ${m.fix}\n   Check: ${m.ask}`).join('\n\n')+'\n\nKeep everything I already approved exactly as it is.\n'
  $('#copy').onclick=async e=>{
    const b=e.currentTarget
    try{await navigator.clipboard.writeText(list)}catch{const t=document.createElement('textarea');t.value=list;document.body.append(t);t.select();document.execCommand('copy');t.remove();b.focus()}
    b.textContent='Copied';$('#said').textContent='All ten signs copied';clearTimeout(b.wait);b.wait=setTimeout(()=>b.textContent='Copy all ten as a check',1600)
  }
  Promise.all(['64px Shrikhand','750 64px Geist'].map(f=>document.fonts.load(f))).finally(()=>{
    rest();run(playing)
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
  })
  window.videoKit={list,rest}
})()
