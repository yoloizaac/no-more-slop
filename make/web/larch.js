siteKit.add({
  id:'larch',name:'Larch Lane Clinic',category:'Health',type:'Alegreya Sans and Geist',palette:['#c6ebdd','#0b3a3e','#eca67d'],images:[],fonts:['soft'],
  about:'Ask for an appointment at Larch Lane Clinic in one sentence. See the free times and what to bring.',
  why:'Ask for an appointment in one plain sentence. The three choices sit on sticking plasters inside it.',
  method:'Write the form as something a person would say. Mark each choice with the same plaster, then carry that shape through the timetable and the confirmation. Use native menus so the sentence works with a keyboard, a screen reader and a phone.',
  tags:'health medical clinic doctor hospital dentist pharmacy patient wellness care booking appointment form calendar friendly accessible service',
  views:[
    ['The sentence','Let people finish one sentence. Show how many times match while they are still choosing.'],
    ['Free times','Place each free time in its real hour. Empty space then shows how busy the day is.'],
    ['Your visit','Repeat the time at the largest size. Follow it with what to bring and how to cancel.']
  ],
  html:`
<header><button class="logo" data-go="0"><i></i>Larch Lane</button><nav><button data-tab data-go="0">Book</button><button data-tab data-go="1">Times</button><button data-tab data-go="2">Your visit</button></nav></header>
<main>
<section data-view class="ask">
 <h1><span>I need <label class="plaster"><select id="need" aria-label="What you need"></select></label></span> <span>for <label class="plaster"><select id="who" aria-label="Who it is for"></select></label></span> <span><label class="plaster"><select id="when" aria-label="When"></select></label></span></h1>
 <button class="plaster big" data-go="1"><b id="count"></b><span id="found" aria-live="polite"></span></button>
 <div class="tones"><p>Pick your plaster</p><div class="row" id="tones"></div></div>
</section>
<section data-view class="times" hidden>
 <div class="row space"><h2 id="again"></h2><button class="link" data-go="0">Change the sentence</button></div>
 <div id="week"></div>
</section>
<section data-view class="visit" hidden>
 <div><p id="what"></p><div class="plaster slot"><b id="slot"></b></div>
 <div class="row acts"><button class="solid" id="other" data-go="1">Choose another time</button><button class="link" id="cancel">Cancel this visit</button></div></div>
 <div class="bring"><h3>Bring</h3><div id="bring"></div><p>The door is on Larch Lane, next to the chemist. Ring the lower bell if you need the ramp.</p></div>
</section>
<footer><p>Sample clinic. In an emergency, call your local emergency number.</p><div class="fine"><details><summary>Terms</summary><p>Cancel by noon the day before and the visit costs nothing. If you come more than ten minutes late, we may have to give you another time.</p></details><details><summary>Privacy</summary><p>We keep your name, your number and what the visit is for. Only the clinic staff read it. Ask at the desk to see it or to have it corrected.</p></details></div></footer>
</main>`,
  css:`
body{--tone:#eca67d;--deep:#0b3a3e;min-height:100svh;display:grid;grid-template-rows:auto 1fr}
main{display:grid;grid-template-rows:1fr auto;min-width:0}
header{height:clamp(64px,6vw,98px);padding:0 4vw}
.logo{display:flex;align-items:center;gap:.45em;white-space:nowrap}
.logo,h1,h2,h3,.big b,.slot b,#what{font-family:"Alegreya Sans";font-weight:800;letter-spacing:-.035em}
.logo{font-size:clamp(23px,2.2vw,37px);min-height:44px}
.logo i{width:1.5em;height:.62em;border-radius:.3em;transform:rotate(-24deg);background:linear-gradient(90deg,#0000 32%,#fff 32% 68%,#0000 68%),var(--tone);transition:background .2s}
nav button{font-weight:600}
.ask{position:relative;padding:min(2.4vw,3.4svh) 4vw 0;overflow:hidden;min-height:min(44vw,68svh)}
h1{font-size:min(8.7vw,16.4svh);line-height:1.38}
h1 span{display:block;white-space:nowrap}
.plaster{display:inline-block;position:relative;isolation:isolate;border-radius:.36em;padding:0 .7em;transform:rotate(-1.4deg);background:radial-gradient(circle,#0b3a3e3d 0 26%,#0000 32%) 0 0/.13em .13em,var(--tone);transition:background-color .2s;box-shadow:0 .055em 0 #0b3a3e26}
.plaster:before{content:"";position:absolute;z-index:-1;inset:0 .46em;background:color-mix(in srgb,var(--tone) 26%,#fff);border-inline:.022em solid #0b3a3e1f}
h1 span:nth-child(2) .plaster{transform:rotate(1.2deg)}
h1 .plaster:after{content:"";position:absolute;pointer-events:none;right:.62em;top:50%;width:.15em;height:.15em;border:solid var(--deep);border-width:0 .045em .045em 0;transform:translateY(-70%) rotate(45deg)}
select{appearance:none;background:none;border:0;padding:0 .34em 0 0;margin:0;line-height:1.12;font-weight:800;cursor:pointer;field-sizing:content;max-width:100%;border-radius:.1em}
option{font:500 18px/1.6 Geist,Arial,sans-serif;color:#0b3a3e;background:#fff}
label.plaster:focus-within{outline:4px solid var(--deep);outline-offset:4px}select:focus-visible{outline:0}
.big{position:absolute;right:-3.2vw;bottom:min(8.4vw,13svh);width:min(48vw,88svh);height:min(16.6vw,30svh);transform:rotate(-13deg);border-radius:min(4.6vw,9svh);padding:0 min(8.4vw,15svh);display:flex;align-items:center;justify-content:center;gap:1.4vw;text-align:left;font-size:min(10vw,18svh)}
.big:before{inset:0 min(7.4vw,13.4svh)}
.big b{font-size:min(12.5vw,22.5svh);line-height:.9}
.big span{font:600 clamp(16px,min(1.75vw,3.1svh),32px)/1.2 Geist;letter-spacing:-.03em;text-wrap:balance;text-decoration:underline;text-underline-offset:.2em;text-decoration-thickness:2px}
.big:hover{transform:rotate(-13deg) translateY(-5px)}
.tones{display:flex;gap:18px;align-items:center;margin:calc(min(2vw,3svh) - 7px) 0 -7px;font-weight:600}
#tones{gap:7px}
#tones button{width:56px;height:44px;display:grid;align-items:center}
#tones button:before{content:"";box-sizing:border-box;height:30px;border-radius:15px;border:3px solid #0000;background:linear-gradient(90deg,#0000 33%,#ffffffa8 33% 67%,#0000 67%),var(--tone);background-clip:padding-box}
#tones [aria-pressed=true]:before{border-color:var(--deep)}
.times,.visit{padding:min(1.6vw,2.4svh) 4vw 2vw}
h2{font-size:min(4.6vw,8.4svh);line-height:1;text-wrap:balance}
.link{text-decoration:underline;text-underline-offset:5px;font-weight:600;min-height:44px;font-size:clamp(15px,1.2vw,21px)}
#week{display:grid;grid-template-columns:4.4em repeat(5,1fr);grid-template-rows:auto repeat(10,minmax(min(5.7svh,3.4vw),1fr));gap:0 10px;margin-top:min(1.6vw,2.6svh);font-size:clamp(14px,1.18vw,20px)}
#week p{font-weight:650;padding:0 0 9px;font-size:1.1em}
#week p.shut{opacity:.76;font-weight:500}
#week span{font-family:"Geist Mono";font-size:.88em;padding-top:.32em;opacity:.78}
#week .lunch{grid-column:2/-1;font:500 .92em Geist;opacity:.8}
#week hr{grid-column:1/-1;border:0;border-top:1px solid #0b3a3e30;margin:0;align-self:start}
#week .plaster{align-self:center;height:min(4.9svh,40px);min-height:32px;font-weight:660;border-radius:12px;transform:none;padding:0 26px;box-shadow:none;background-size:5px 5px}
#week .plaster:before{inset:0 20px}
#week .plaster:hover,#week .plaster[aria-pressed=true]{background:var(--deep);color:#fff}#week .plaster:hover:before,#week .plaster[aria-pressed=true]:before{background:var(--deep)}
.visit{min-width:0;display:grid;grid-template-columns:1.55fr 1fr;gap:6vw;align-items:center}
#what{font-size:min(3.5vw,6.2svh);line-height:1.05;max-width:22ch}
.slot{margin:min(2.6vw,4svh) 0 min(3.2vw,5svh);font-size:min(12.2vw,22svh);line-height:1.22;transform:rotate(-3deg);white-space:nowrap}
.acts{gap:22px;flex-wrap:wrap}
.solid{background:var(--deep);color:#e9fff7;border-radius:40px;padding:13px 24px;font-weight:620;font-size:clamp(15px,1.2vw,21px)}
.solid:hover{background:#17555a}
h3{font-size:clamp(28px,3vw,52px);line-height:1}
#bring{margin:14px 0 20px}
#bring label{display:flex;gap:14px;align-items:center;padding:13px 0;border-top:2px solid #0b3a3e2e;font-size:clamp(17px,1.5vw,25px);font-weight:560;cursor:pointer}
#bring input{appearance:none;flex:none;width:1.9em;height:1.05em;border-radius:.5em;border:2px solid var(--deep);margin:0;cursor:pointer}
#bring input:checked{border-color:var(--deep);background:linear-gradient(90deg,#0000 30%,#fff 30% 70%,#0000 70%),var(--tone)}
#bring input:checked+span{text-decoration:line-through 2px}
.bring p{line-height:1.45;max-width:36ch;font-size:clamp(15px,1.15vw,20px)}
footer{padding:12px 4vw 18px;font-size:clamp(13px,1vw,17px);font-weight:520;display:flex;flex-wrap:wrap;align-items:center;gap:0 32px}footer .fine{flex:1 1 130px;font-size:inherit;font-weight:inherit}
@media(max-width:760px) and (orientation:portrait){
 header{height:64px;padding:0 5vw}nav{gap:15px}nav button{font-size:14px}
 .ask{padding:min(20px,2.4svh) 5vw 0;display:flex;flex-direction:column;min-height:0}
 h1{font-size:min(13.4vw,7.8svh);line-height:1.45}h1 span:first-child .plaster{display:table;margin-left:-.06em}h1 .plaster{padding:0 .64em}h1 .plaster:before{inset:0 .42em}
 .big{position:relative;right:auto;bottom:auto;margin:auto 0 auto -1.5vw;width:93vw;height:min(41vw,22svh);transform:rotate(-7deg);border-radius:10vw;padding:0 15vw;gap:3.6vw;font-size:20vw}
 .big:before{inset:0 14vw}.big b{font-size:min(27vw,16svh)}.big span{font-size:clamp(16px,4.6vw,26px)}
 .big:hover{transform:rotate(-7deg)}
 .tones{justify-content:space-between;margin:-8px 0 -2px;gap:8px;font-size:15px;white-space:nowrap}#tones{gap:2px}#tones button{width:42px}#tones button:before{height:28px}
 .times,.visit{padding:12px 5vw 16px}.times .row{display:block}h2{font-size:clamp(29px,8.6vw,54px)}
 #week{grid-template-columns:2.3em repeat(5,1fr);gap:0 4px;grid-template-rows:auto repeat(10,minmax(44px,5.7svh));margin-top:8px;font-size:13px}
 #week p{font-size:14px;letter-spacing:-.04em}#week span{font-size:12px}#week .plaster{padding:0;height:38px;border-radius:10px;font-size:13px;letter-spacing:-.05em}#week .plaster:before{inset:0 7px}
 .visit{display:block}#what{font-size:clamp(27px,7.6vw,48px)}.slot{font-size:min(17.4vw,15svh);margin:22px 0 28px}.bring{margin-top:30px}#bring label{padding:11px 0}
 footer{padding:8px 5vw 14px;font-size:13px}
}
@media(max-width:359px){nav{gap:10px}nav button{font-size:13px}.logo{font-size:20px}.tones p{display:none}#week p{font-size:12px}#week .plaster{font-size:12px}}
@media(orientation:landscape) and (max-height:480px){.ask{min-height:270px}.tones{margin-top:4px}.tones p{display:none}#tones button{width:44px}#tones button:before{height:26px}}`,
  setup:({$,all,show})=>{
    const visits={
      'a check-up':{who:'Check-up',staff:'a nurse',minutes:20,bring:['A list of your medicines','Glasses, if you wear them']},
      'a vaccine':{who:'Vaccine',staff:'a nurse',minutes:10,bring:['Your vaccine record','A top with loose sleeves']},
      'a refill':{who:'Refill',staff:'the pharmacist',minutes:5,bring:['The empty packet','The name of your usual chemist']},
      'test results':{who:'Test results',staff:'a doctor',minutes:15,bring:['Your questions, written down','Someone to listen with you, if you like']}
    }
    const people={'my child':'Their health record book','me':'Your clinic card','my parent':'Their date of birth and address'}
    const weeks={'this week':['Mon 8','Tue 9','Wed 10','Thu 11','Fri 12'],'next week':['Mon 15','Tue 16','Wed 17','Thu 18','Fri 19'],'today':['Mon 8','Tue 9','Wed 10','Thu 11','Fri 12']}
    const fill=(id,list)=>{for(const text of list)$(id).add(new Option(text))}
    fill('#need',Object.keys(visits));fill('#who',Object.keys(people));fill('#when',['this week','next week','today'])
    let booked
    // A fixed sample timetable. The same sentence always finds the same times.
    function free(){
      const n=$('#need').selectedIndex,w=$('#when').value==='next week'?3:0,list=[]
      for(let day=0;day<5;day++)for(let hour=8;hour<18;hour++){
        if(hour===13||$('#when').value==='today'&&(day||hour<11))continue
        if((day*5+hour*3+n*7+w)%4===0||(day*3+hour+n)%11===2)list.push({day,hour,time:hour+':'+['00','20','40'][(day+hour+n)%3]})
      }
      return list
    }
    const same=(a,b)=>!!b&&a.name===b.name&&a.time===b.time&&b.need===$('#need').value
    function update(){
      const list=free(),when=$('#when').value,names=weeks[when],need=$('#need').value
      $('#count').textContent=list.length
      $('#found').textContent=(list.length===1?'free time ':'free times ')+when+' with '+visits[need].staff
      $('#again').textContent=need[0].toUpperCase()+need.slice(1)+' for '+$('#who').value+', '+when
      const week=$('#week');week.replaceChildren()
      const place=(el,row,column)=>{el.style.gridRow=row;el.style.gridColumn=column;week.append(el)}
      names.forEach((name,day)=>{
        const p=document.createElement('p');p.textContent=name
        if(when==='today'&&day)p.className='shut'
        place(p,1,day+2)
      })
      for(let hour=8;hour<18;hour++){
        const line=document.createElement('hr');place(line,hour-6,'1/-1')
        const label=document.createElement('span');label.textContent=hour;place(label,hour-6,1)
        if(hour===13){const shut=document.createElement('span');shut.className='lunch';shut.textContent='Closed for lunch';place(shut,7,'2/-1')}
      }
      for(const slot of list){
        const b=document.createElement('button')
        const pick={...slot,name:names[slot.day],need,who:$('#who').value}
        b.className='plaster';b.textContent=slot.time
        b.setAttribute('aria-label',pick.name+' at '+slot.time)
        b.setAttribute('aria-pressed',String(same(pick,booked)))
        b.onclick=()=>{booked=pick;update();visit();show(2)}
        place(b,slot.hour-6,slot.day+2)
      }
    }
    function visit(){
      const info=booked&&visits[booked.need]
      $('#what').textContent=booked?info.who+' for '+booked.who+' with '+info.staff+', '+info.minutes+' minutes':'You have no visit booked.'
      $('#slot').textContent=booked?booked.name.split(' ')[0]+' '+booked.time:'No visit'
      $('#other').textContent=booked?'Choose another time':'Find a time'
      $('#cancel').hidden=!booked;$('.bring').hidden=!booked
      $('#bring').replaceChildren(...(booked?[...info.bring,people[booked.who]]:[]).map(text=>{
        const label=document.createElement('label'),box=document.createElement('input'),name=document.createElement('span')
        box.type='checkbox';name.textContent=text;label.append(box,name);return label
      }))
    }
    for(const id of ['#need','#who','#when'])$(id).onchange=update
    $('#cancel').onclick=()=>{booked=null;update();visit()}
    ;[['Peach','#eca67d'],['Sand','#dcb98c'],['Tan','#bd8255'],['Brown','#8a5636'],['Deep brown','#5a3624']].forEach(([name,tone],i)=>{
      const b=document.createElement('button')
      b.style.setProperty('--tone',tone)
      b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(!i))
      b.onclick=()=>{
        document.body.style.setProperty('--tone',tone)
        all('#tones button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
      }
      $('#tones').append(b)
    })
    const first=free().find(s=>s.day===3)
    booked={...first,name:weeks['this week'][3],need:$('#need').value,who:$('#who').value}
    update();visit()
  }
})
