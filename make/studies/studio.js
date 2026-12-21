// One player for browsing and editing. Only a shot's settings enter a project.
// Shared links always point to the public example.
const fieldStudio=(()=>{
const $=id=>desk.$('field-'+id)
const {items:titles,options,key,params,demo:demoData}=fieldGuide
const {pose,clamp,smooth,mix,fields,months,rain,wet,plotX,pitches,defaultEstimates}=fieldArt
const W=1600,H=900
const settings={quarter:0,estimate:[...defaultEstimates],guess:false,word:'WAVE',bpm:120}
const limitSeconds=i=>i===3?960/settings.bpm:titles[i].duration
const base='https://yoloizaac.github.io/no-more-slop/make/'
const dialog=$('dialog'),movie=$('movie'),video=$('video')
let version=0,edition=null,saveSequence=false
const screen=$('screen'),scrub=$('scrub'),playBtn=$('play'),statusLine=$('message')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const panels=['camera','flower','forecast','music']
let current=1,t=titles[current].time,frame,playing=false,resumable=false,queued=0,audio=null,withSound=false
let winding=null,mode='still',drag=null,ctx=null
const btn=(el,pressed)=>el.setAttribute('aria-pressed',String(!!pressed))
const create=(tag,content='',klass='')=>{
 const el=document.createElement(tag);el.textContent=content
 if(klass)el.className=klass
 return el
}
function link([name,url]){
 const a=create('a',name+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function format(v){return (v/1000).toFixed(3)+' M'}
function result(){
 const year=settings.estimate.findIndex(v=>v>3384)
 let start=''
 if(settings.guess)start=year===-1?'Your estimate stayed below the 2019 level. ':year===3?'You called it. ':'Your line crossed in '+(2021+year)+'. '
 return start+'In 2024, daily MRT ridership reached 3.412 million, up 28,000 from 2019’s average of 3.384 million.'
}
function updateGuess(){
 const i=$('year').selectedIndex
 $('value').value=settings.estimate[i]
 $('estimate').textContent=format(settings.estimate[i])
 $('value').setAttribute('aria-valuetext',(2021+i)+' estimate '+settings.estimate[i]+' thousand per day')
}
function update(){
 const value=limitSeconds(current)
 $('time').textContent=(value*t).toFixed(1)+' / '+value.toFixed(1)+'s'
 scrub.value=Math.round(t*1000)
 playBtn.textContent=playing?'Pause':resumable?'Resume':t>=.999?'Replay':'Play'
 if(current===0){
  const s=smooth(.10,.69,t)
  btn($('open'),s>.99);btn($('close'),s<.01)
  $('wind').value=Math.round(100*(winding??(.22+.53*t)))
 }
 $('weather').hidden=current!==1
 if(current===1){
  btn($('day'),t<.713);btn($('volume'),t>=.713)
  let set=fields[settings.quarter]
  if($('weather').dataset.set!==String(settings.quarter)){
   $('weather').replaceChildren(...set.map(m=>{
    const cell=create('div')
    cell.append(create('b',months[m]),create('span',wet[m]+' days'),create('span',rain[m].toFixed(1)+' mm'))
    return cell
   }))
   $('weather').dataset.set=String(settings.quarter)
  }
  screen.setAttribute('aria-label',set.map(m=>months[m]+' '+wet[m]+' rain days and '+rain[m].toFixed(1)+' millimetres').join('. '))
 }
 if(current===2){
  const revealed=t>=.85
  $('reveal').textContent=revealed?'Hide actual':'Reveal actual'
  const s=revealed?result():mode==='demo'?'The dashed blue line is an example forecast.':''
  if(statusLine.textContent!==s)statusLine.textContent=s
 }
 if(current===3){
  $('sound').textContent=withSound?'Mute':'Play with sound'
  btn($('sound'),withSound)
  $('tempo').setAttribute('aria-valuetext',settings.bpm+' beats per minute')
 }
}
function selection(i){
 if(i===0&&winding!==null)return {wind:winding}
 if(i===1)return {set:settings.quarter}
 if(i===2){
  if(settings.guess)return {points:settings.estimate,asDrawn:true}
  if(mode==='demo')return demoData
 }
 if(i===3)return {word:settings.word,bpm:settings.bpm}
 return {}
}
const activeOpt=()=>selection(current)
function paint(){pose(screen,current,t,activeOpt());update()}
function hush(){
 if(audio){
  const prev=audio;audio=null
  const now=ctx.currentTime
  prev.gain.setTargetAtTime(.0001,now,.012)
  setTimeout(()=>prev.disconnect(),120)
 }
 withSound=false
}
function stop(resume=false){
 queued++;cancelAnimationFrame(frame);hush()
 playing=false;resumable=resume
}
function arrange(from){
 const out=ctx.createGain()
 out.gain.value=.19;out.connect(ctx.destination);audio=out
 const base=ctx.currentTime+.038,step=60/settings.bpm
 function note(time,hz,end,kind,level,length){
  const osc=ctx.createOscillator(),env=ctx.createGain()
  osc.type=kind
  osc.frequency.setValueAtTime(hz,time)
  osc.frequency.exponentialRampToValueAtTime(end,time+length*.77)
  env.gain.setValueAtTime(.00001,time)
  env.gain.exponentialRampToValueAtTime(level,time+.009)
  env.gain.exponentialRampToValueAtTime(.00001,time+length)
  osc.connect(env);env.connect(out);osc.start(time);osc.stop(time+length+.02)
 }
 for(let n=from;n<16;n++){
  const when=base+(n-from)*step,hz=110*2**(pitches[n]/12)
  note(when,hz*2,hz*2,'triangle',.76,step*.96)
  note(when,hz,hz,'sine',.88,step*1.05)
  if(n%2===0)note(when,145,39,'sine',1.02,.31)
  note(when+step*.5,1046.5,880,'triangle',.18,.08)
 }
 return base
}
async function play(sound=false){
 if(playing&&!sound){stop(true);update();return}
 const from=resumable&&t<.999?t:0
 stop()
 let token=queued
 let getSeconds
 t=from;if(current===0)winding=null
 if(current===2&&!settings.guess)mode='demo'
 const seconds=limitSeconds(current)
 if(sound){
  try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)()
   await ctx.resume()
   if(token!==queued)return
   if(ctx.state!=='running')throw Error()
   const n=Math.floor(from*16),start=arrange(n);withSound=true
   t=n/16
   getSeconds=()=>Math.max(0,ctx.currentTime-start)+n/16*seconds
  }catch{
   if(token!==queued)return
   hush()
   statusLine.textContent='Audio unavailable here. The animation will play silently.'
  }
 }
 const base=performance.now()
 getSeconds??=()=>from*seconds+(performance.now()-base)/1000
 playing=true;update()
 function tick(){
  if(token!==queued)return
  t=clamp(getSeconds()/seconds)
  if(t>=1){stop();paint();return}
  paint();frame=requestAnimationFrame(tick)
 }
 tick()
}
function go(to,seconds=.72){
 const start=performance.now(),from=t
 stop()
 if(reduced||Math.abs(from-to)<.02){t=to;paint();return}
 const token=queued
 function tick(now){
  if(token!==queued)return
  const f=clamp((now-start)/(seconds*1000))
  t=mix(from,to,f)
  paint()
  if(f<1)frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}
function menu(){
 if($('designs').children.length)return
 for(const i of [1,0,2,3]){
  const s=titles[i]
  const button=create('button')
  button.id='field-pick'+i
  const image=desk.thumb(key(i),'',false)
  const label=create('span')
  label.append(create('strong',s.title),create('small',s.kind))
  button.append(image,label)
  button.onclick=()=>{pick(i);desk.route({...params(i),...(saveSequence?{tab:'sequences'}:{})},true)}
  $('designs').append(button)
 }
}
function pick(i){
 stop()
 current=i;t=titles[i].time;mode='still'
 const entry=titles[i]
 for(let n=0;n<titles.length;n++){
  $(panels[n]).hidden=n!==i
  btn($('pick'+n),n===i)
 }
 statusLine.textContent=''
 $('tip').textContent=entry.key
 $('use').textContent=entry.kind
 $('reason').textContent=entry.label
 $('who').textContent=entry.title+' · Design notes and sources'
 $('sources').replaceChildren(create('p',entry.input),create('p',entry.borrow),...entry.sources.map(link))
 $('about').open=false
 $('pair').hidden=entry.moments.length===1
 screen.setAttribute('aria-label',entry.label)
 screen.classList.toggle('draw',i===2)
 screen.classList.toggle('drag',i===0||i===1)
 if(!edition){
  document.title=entry.title+' · Motion studies · No More Slop'
  const id=saveSequence?'story-'+entry.id:key(i)
  desk.bookmark(id,saveSequence,$('bookmark'))
 }
 sync()
 paint()
}
function sync(){
 $('word').value=settings.word
 $('tempo').value=settings.bpm
 $('quarter').value=settings.quarter
 updateGuess()
}
function setPoint(n,v){
 if(!settings.guess)settings.guess=true
 settings.estimate[n]=clamp(Math.round(v),1850,3650)
 $('year').selectedIndex=n;updateGuess()
}
function moveDrawing(e,first=false){
 const rect=screen.getBoundingClientRect()
 const x=W*(e.clientX-rect.left)/rect.width,y=H*(e.clientY-rect.top)/rect.height
 if(current===2){
  if(first&&(x<plotX(5)-22||y<109||y>618))return
  stop();t=0;mode='still'
  const v=Math.round(clamp(1600+(575-y)/.194,1850,3650)/10)*10
  const i=clamp(Math.round((x-plotX(6))/94),0,4)
  if(first){
   drag={i:-1,v:2023}
   if(settings.guess)drag={i,v}
  }
  if(!drag)return
  const num=Math.abs(i-drag.i)
  for(let j=1;j<num;j++)setPoint(drag.i+j*Math.sign(i-drag.i),mix(drag.v,v,j/num))
  setPoint(i,v)
  if(drag.fresh||drag.i<0)for(let k=i+1;k<5;k++)settings.estimate[k]=v
  drag={i,v,fresh:drag.fresh||drag.i<0}
 }else if(current===0||current===1){
  stop();t=clamp(x/W)
  drag={}
 }else return
 paint()
}
screen.onpointerdown=e=>{
 if(e.isPrimary&&e.button===0&&current!==3){
  screen.setPointerCapture(e.pointerId);drag=null;moveDrawing(e,true)
 }
}
screen.onpointermove=e=>{if(drag&&screen.hasPointerCapture(e.pointerId))moveDrawing(e)}
screen.onlostpointercapture=()=>{drag=null}
$('day').onclick=()=>go(.48)
$('volume').onclick=()=>go(1)
$('quarter').onchange=e=>{stop();settings.quarter=Number(e.target.value);t=t>.72?1:.48;paint()}
$('wind').oninput=e=>{stop();winding=Number(e.target.value)/100;paint()}
$('open').onclick=()=>go(.89,1.22)
$('close').onclick=()=>go(0,1.22)
$('year').onchange=updateGuess
$('value').oninput=e=>{stop();mode='still';t=0;setPoint($('year').selectedIndex,+e.target.value);paint()}
$('reveal').onclick=()=>{mode='still';go(t>=.85 ? .08 : 1,1.22)}
$('clear').onclick=()=>{stop();mode='still';settings.guess=false;t=0;settings.estimate=[...defaultEstimates];$('year').selectedIndex=0;updateGuess();paint()}
$('word').oninput=e=>{
 const value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6)
 e.target.value=value
 if(value.length>=3){settings.word=value;statusLine.textContent='';paint()}
 else statusLine.textContent='Use 3 to 6 letters or numbers.'
}
$('word').onblur=e=>{e.target.value=settings.word;statusLine.textContent=''}
$('tempo').oninput=e=>{stop();settings.bpm=+e.target.value;paint()}
$('sound').onclick=()=>{if(withSound){hush();update()}else play(true)}
scrub.oninput=e=>{stop();t=Number(e.target.value)/1000;paint()}
playBtn.onclick=()=>play(false)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(!desk.$('studies').hidden||dialog.open)){stop(playing);update()}})
$('save').onclick=()=>{
 stop(playing);update()
 const c=create('canvas');c.width=2400;c.height=1350;pose(c,current,t,activeOpt())
 const a=create('a');a.download=titles[current].id+'-'+Math.round(t*1000)+'.png'
 c.toBlob(blob=>{
  if(!blob){statusLine.textContent='Image export is unavailable in this browser.';return}
  a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),45000)
 })
}

function openProject(beats,name=titles[current].title,theme=titles[current].theme){
 stop();update()
 project.start({version:1,name,theme,format:'wide',beats})
}
$('add').onclick=()=>openProject([fieldGuide.shot(current,activeOpt(),t)])
$('pair').onclick=()=>openProject(fieldGuide.sequence(current,activeOpt()))
$('reel').onclick=()=>{
 const shots=titles.map((_,i)=>fieldGuide.shot(i,i===2&&!settings.guess?demoData:selection(i)))
 openProject(shots,'Four motion studies','linen')
}
$('copy').onclick=()=>desk.copy(base+'?'+new URLSearchParams(params(current)),'Study link copied. Your edits stay here.')
$('prompt').onclick=()=>{
 const entry=titles[current],beats=fieldGuide.sequence(current,activeOpt())
 const prompt=[
  entry.title+' · '+entry.kind,entry.input,
  ...beats.map(b=>b.title+' ('+b.seconds+' s) · '+b.cue),
  current===3?'Use the word '+settings.word+' at '+settings.bpm+' BPM.':entry.label,
  'Study '+base+'?'+new URLSearchParams(params(current)),
  ...entry.sources.map(([name,url])=>name+' '+url)
 ]
 desk.copy(prompt.join('\n'),'Study prompt copied')
}
async function open(query,index){
 const ticket=++version
 await directions.fonts()
 if(ticket!==version)return
 menu()
 saveSequence=query.get('tab')==='sequences'||guide.refs.has(query.get('ref'))
 const i=index??titles.findIndex(s=>s.id===query.get('study'))
 pick(i>=0?i:1)
}
const launch=desk.$('open-studies')
launch.href=(guide.bundle?'#':'?')+'for=studies'
launch.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault();desk.leaveGallery({for:'studies'})
}

// An editor opens the same controls with a temporary copy of this shot.
function edit(beat,apply){
 const i=guide.visual(beat.art).field
 menu()
 edition={settings:structuredClone(settings),winding,index:current,t,mode,apply}
 const opts=options(i,beat.study)
 winding=opts.wind??null
 settings.quarter=opts.set??0
 settings.word=opts.word||'WAVE';settings.bpm=opts.bpm||120
 settings.guess=!!opts.asDrawn&&!opts.demo
 settings.estimate=opts.points||[...defaultEstimates]
 $('mount').append($('player'))
 $('heading').textContent=titles[i].title
 pick(i)
 mode=opts.demo?'demo':'still'
 t=beat.range?mix(beat.range[0],beat.range[1],beat.pose):beat.pose
 paint()
 dialog.showModal()
}
function returnPlayer(){
 if(!edition)return
 stop()
 $('slot').append($('player'))
 Object.assign(settings,edition.settings)
 winding=edition.winding;current=edition.index;t=edition.t;mode=edition.mode
 edition=null
}
$('apply').onclick=()=>{
 const next=options(current,activeOpt()),apply=edition.apply,position=t
 dialog.close();returnPlayer();apply(next,position)
}
dialog.onclose=returnPlayer

function stopFilm(){
 video.pause()
 video.removeAttribute('src')
 video.load()
}
if(guide.bundle&&!guide.bundle.motion){
 $('film').hidden=$('watch').hidden=$('deck').hidden=true
}
$('watch').onclick=()=>{
 stop();update()
 $('error').hidden=true
 video.src=$('film').getAttribute('href')
 movie.showModal()
 video.play().catch(()=>{})
}
let chapter=0
for(const entry of titles){
 const start=chapter
 const b=create('button','0:'+String(start).padStart(2,'0')+'  '+entry.title,'text-link')
 b.onclick=()=>{video.currentTime=start;video.play().catch(()=>{})}
 $('chapters').append(b)
 chapter+=entry.duration
}
video.onerror=()=>{if(movie.open)$('error').hidden=false}
movie.onclose=stopFilm
function close(){
 version++;stop()
 if(dialog.open){dialog.close();returnPlayer()}
 if(movie.open)movie.close()
}
return {open,edit,close}
})()
