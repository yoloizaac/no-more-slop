const line=(key,x,y)=>day.map((d,n)=>(n?'L':'M')+x(n).toFixed(1)+' '+y(d[key]).toFixed(1)).join('')
style({
  id:'dark-dashboard',name:'Dark dashboard',fits:['work'],
  when:'Screens that stay open for hours: control rooms, trading, servers, music.',
  rules:['Panels get lighter as they come closer. No glow and no borders.','Colour is kept for data. Here amber is heat and blue is water.','One time line runs through every chart, so they can be read together.'],
  ruin:'Pure black with neon on everything. The eye has nowhere to rest.',
  look:['#0d1014','#181d24','#ffb648','#57aefc'],type:'Geist 600 with even-width figures',
  css:`.s{background:#0d1014;color:#eef2f6;padding:26px 14px;font-variant-numeric:tabular-nums}
.top{display:flex;justify-content:space-between;padding:0 8px;color:#a5b0bd}.say{padding:3px 8px 18px;font-size:33px;font-weight:650;letter-spacing:-.055em;line-height:1.1}
.c{background:#181d24;border-radius:20px;padding:16px;position:relative}
.c h3{font-size:15px;font-weight:550;color:#a5b0bd;letter-spacing:-.01em}.c b{font-weight:650;font-size:33px;letter-spacing:-.05em;line-height:1.15}.c b small{font-size:17px;letter-spacing:-.02em;font-weight:550;color:#a5b0bd}
.wide{height:326px}.wide header{display:flex;gap:26px}.wide header div:last-child b{color:#57aefc}.wide header div:first-child b{color:#ffb648}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.two .c{height:186px}
.wide svg{position:absolute;left:0;top:0}text{font-size:14px;fill:#a5b0bd;text-anchor:middle}.on{fill:#fff;font-weight:650}
.two svg{position:absolute;right:10px;top:84px}.two .low{left:0;top:auto;bottom:14px;right:auto}
.wide:has(:focus-visible){outline:3px solid #ffb648}`,
  html:()=>{
    const x=n=>34+n*36.75,yt=t=>232-(t-13)*20,yr=r=>282-r*1.15,sx=n=>14+n*18.2,low='class="low" width="176" height="66" viewBox="0 0 176 66" aria-hidden="true"'
    return `<div class="top"><span>Old Harbour</span><span data-t="time"></span></div><div class="say" data-t="say"></div>
<section class="c wide"><header><div><h3>Temperature</h3><b data-t="deg"></b></div><div><h3>Chance of rain</h3><b data-t="pct"></b></div></header><svg width="362" height="326" viewBox="0 0 362 326" aria-hidden="true">${[14,16,18].map(t=>`<path d="M20 ${yt(t)}H342" stroke="#ffffff14"/>`).join('')}${day.map((d,n)=>`<rect class="bar" x="${x(n)-11}" y="${Math.min(279,yr(d.rain))}" width="22" height="${Math.max(3,282-yr(d.rain))}" rx="4" fill="#57aefc"/><text x="${x(n)}" y="308">${d.hour-12}</text>`).join('')}<path d="${line('temp',x,yt)}" fill="none" stroke="#ffb648" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/><path class="cut" d="M0 96V286" stroke="#fff" stroke-width="1.500"/><circle class="pt" r="7" fill="#ffb648" stroke="#181d24" stroke-width="4"/></svg>${slider}</section>
<div class="two"><section class="c"><h3>Wind</h3><b><span data-t="wind"></span> <small>km/h</small></b><svg width="92" height="92" viewBox="-46 -46 92 92" aria-hidden="true"><circle r="36" fill="none" stroke="#ffffff1f" stroke-width="2"/>${[0,90,180,270].map(a=>`<path d="M0-41v9" stroke="#a5b0bd" stroke-width="2" transform="rotate(${a})"/>`).join('')}<path class="arrow" d="M0 27L-10-17 0-9 10-17Z" fill="#eef2f6"/></svg></section>
<section class="c"><h3>Tide</h3><b><span class="sea"></span> <small>m</small></b><svg ${low}><path d="${line('tide',sx,v=>66-v*16)}V66H14Z" fill="#57aefc" fill-opacity=".22"/><path d="${line('tide',sx,v=>66-v*16)}" fill="none" stroke="#57aefc" stroke-width="3" stroke-linejoin="round"/><circle class="tp" r="6" fill="#57aefc" stroke="#181d24" stroke-width="3"/></svg></section>
<section class="c"><h3>Air pressure</h3><b data-t="press"></b><svg ${low}><path d="${line('press',sx,v=>58-(v-1004)*4.4)}" fill="none" stroke="#eef2f6" stroke-width="3" stroke-linejoin="round"/><circle class="pp" r="6" fill="#eef2f6" stroke="#181d24" stroke-width="3"/></svg></section>
<section class="c"><h3>Damp in the air</h3><b class="damp"></b><svg ${low}><rect x="16" y="44" width="144" height="10" rx="5" fill="#ffffff1f"/><rect class="hum" x="16" y="44" height="10" rx="5" fill="#57aefc"/></svg></section></div>`
  },
  draw(q,s){
    const n=s.p*8,x=34+n*36.75,sx=14+n*18.2,set=(c,o)=>{for(const k in o)q(c).setAttribute(k,o[k])}
    set('.cut',{transform:`translate(${x} 0)`});set('.pt',{cx:x,cy:232-(s.heat-13)*20})
    q.all('.bar').forEach((b,k)=>b.setAttribute('fill-opacity',k===s.hour-14?1:.42));q.all('.wide text').forEach((t,k)=>t.setAttribute('class',k===s.hour-14?'on':''))
    set('.arrow',{transform:`rotate(${s.turn})`});set('.tp',{cx:sx,cy:66-s.sea*16});set('.pp',{cx:sx,cy:58-(s.weight-1004)*4.4});set('.hum',{width:s.hum*1.44})
    q('.sea').textContent=s.sea.toFixed(1);q('.damp').textContent=s.hum+'%'
  }
})
const glyphs={0:'3E5149453E',1:'00427F4000',2:'4261514946',3:'2141454B31',4:'1814127F10',5:'2745454539',6:'3C4A494930',7:'0171090503',8:'3649494936',9:'064949291E',A:'7E1111117E',B:'7F49494936',C:'3E41414122',E:'7F49494941',H:'7F0808087F',I:'00417F4100',K:'7F08142241',L:'7F40404040',M:'7F020C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',R:'7F09192946',S:'4649494931',T:'01017F0101',V:'1F2040201F','°':'0609090600','%':'2313086462'}
style({
  id:'dot-matrix',name:'Dot matrix',fits:['check','play'],
  when:'Music players, timers, transit signs, and gadgets with a bit of a memory.',
  rules:['Everything sits on one grid of dots, the pictures as well as the letters.','Dots change size to make light and shade.','Red marks now. The rest is white on black.'],
  ruin:'Long text. Dots suit a number and a word, so set the rest in plain type.',
  look:['#0a0a0a','#ffffff','#2b2b2b','#ff3b30'],type:'5 by 7 dot letters, Geist Mono',
  css:`.s{background:#0a0a0a;color:#fff;font-family:"Geist Mono",monospace;letter-spacing:-.04em}canvas{position:absolute;inset:0;width:390px;height:844px}
.t{position:absolute;left:19px;right:19px;display:flex;justify-content:space-between}
.s:has(:focus-visible){box-shadow:inset 0 0 0 3px #ff3b30}
.quiet{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}`,
  html:`<canvas width="780" height="1688" aria-hidden="true"></canvas><div class="t" style="top:22px"><span>Old Harbour</span><span data-t="time"></span></div><div class="t" style="bottom:22px"><span data-t="why"></span></div><span class="quiet" data-t="say"></span>${slider}`,
  draw(q,s,ms=0){
    const x=q('canvas').getContext('2d'),W=44,H=88,g=new Float32Array(W*H),red=new Set
    const dot=(c,r,v)=>{if(c>=0&&r>=0&&c<W&&r<H)g[r*W+c]=Math.max(g[r*W+c],v)}
    const write=(t,c,r,z=1)=>{
      for(const k of t){
        const bits=glyphs[k]
        if(bits)for(let a=0;a<5;a++)for(let d=0;d<7;d++)if(parseInt(bits.slice(a*2,a*2+2),16)>>d&1)for(let i=0;i<z;i++)for(let j=0;j<z;j++)dot(c+a*z+i,r+d*z+j,1)
        c+=(k===' '?3:6)*z
      }
    }
    // Sun, moon, sea and rain are only dot sizes.
    const cx=7+s.p*30,cy=17-Math.sin(clamp((s.h-12.6)/7)*Math.PI)*6+clamp((s.h-18)/2)*19,sun=1-s.dark
    for(let r=0;r<43;r++)for(let c=0;c<W;c++){
      const d=Math.hypot(c-cx,r-cy),m=Math.hypot(c-31,r-13),n=Math.hypot(c-34.5,r-10.5)
      let v=Math.max(clamp((9.5-d)/2.2)*sun*(1-s.wet*.72),clamp((15-d)/14)*.42*sun*(1-s.wet),s.dark*clamp(8-m)*clamp(n-6.5))
      if((c*31+r*17)%89===0&&m>10)v=Math.max(v,s.dark*(.35+.3*Math.sin(ms/500+c)))
      const cloud=Math.max(...[[8,9,6],[16,6,8],[26,7,7],[34,10,6]].map(([a,b,k])=>k-Math.hypot(c-a-s.p*50,(r-b)*1.25)))
      v=Math.max(v,clamp(cloud/3)*(.35+s.wet*.6)*clamp(s.wet*3))
      if((r*3+c*7)%23<3*s.wet&&r>12&&((r+Math.floor(c*5.3)-Math.floor(ms/45))%11+11)%11<4)v=Math.max(v,.62)
      const top=33+Math.sin(c*.52+ms/650+s.h*2)*(.5+s.blow/17)+Math.sin(c*.14-ms/900)*1.2
      if(r>top)v=r-top<1.2?.95:.28+.18*Math.sin(c*.6+r*1.4+ms/800)
      dot(c,r,v)
    }
    write(String(s.temp),0,45,2);write('°',22,45);write(s.need==='Yes'?'TAKE IT':s.need==='Maybe'?'KEEP IT':'LEAVE IT',0,62);write('RAIN',0,71);write(s.pct,W-s.pct.length*6+1,71)
    // The umbrella is open, half shut or shut.
    const wide=s.need==='Yes'?7.4:s.need==='Maybe'?4.4:1.6
    for(let r=0;r<15;r++)for(let c=0;c<15;c++){const a=(c-7)/wide,open=s.need==='No'?r<10&&Math.abs(c-7)<=Math.min(1.6,r*.4+.4):r<8&&a*a+((r-7.4)/7.4)**2<=1&&!(r===7&&Math.round(Math.abs(c-7))%3===1);if(open||c===7&&r<14||r===14&&(c===5||c===6)||r===13&&c===4)dot(29+c,45+r,1)}
    const now=Math.round(s.p*42);for(let n=0;n<9;n++)for(let r=0;r<3;r++)dot(Math.round(n*5.25),87-r,.5)
    for(let r=0;r<7;r++)for(let k=0;k<2;k++)red.add((87-r)*W+now+k)
    x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,390,844)
    for(const [colour,mine] of [['#2b2b2b',(v,n)=>v<.08&&!red.has(n)],['#ffffff',(v,n)=>v>=.08&&!red.has(n)],['#ff3b30',(v,n)=>red.has(n)]]){
      x.fillStyle=colour;x.beginPath()
      for(let n=0;n<g.length;n++)if(mine(g[n],n)){const a=20+n%W*8.14,b=66+Math.floor(n/W)*8.14,z=colour==='#2b2b2b'?1.1:colour==='#ffffff'?.9+2.7*Math.sqrt(g[n]):3.5;x.moveTo(a+z,b);x.arc(a,b,z,0,7)}
      x.fill()
    }
  },
  tick:1
})
style({
  id:'data-dense',name:'Data dense',fits:['work'],
  when:'Experts compare many numbers and hate to scroll: traders, sailors, doctors.',
  rules:['Every hour is on screen at once. Nobody has to open anything.','Figures line up on the right and all have the same width.','Shading shows the pattern first, and the exact number is still there.'],
  ruin:'Cutting the type size but keeping big gaps. Dense means tidy, not tiny.',
  look:['#ffffff','#0f1b2d','#b9d7ff','#ffd2a8'],type:'Geist 550 at 14 px with even-width figures',
  css:`.s{background:#fff;color:#0f1b2d;font-size:14px;font-weight:550;letter-spacing:-.015em;font-variant-numeric:tabular-nums;padding:16px 10px}
.top{display:flex;justify-content:space-between;align-items:baseline;padding:0 4px 9px;font-size:15px}.top strong{font-size:21px;letter-spacing:-.045em;font-weight:700}
table{border-collapse:collapse;width:100%;table-layout:fixed}th{font-weight:600;font-size:13px;text-align:right;padding:5px;border-bottom:2px solid;line-height:1.1;height:39px;vertical-align:bottom}td{text-align:right;padding:0 5px;height:41px;border-bottom:1px solid #0f1b2d1c}
td:first-child,th:first-child{text-align:left}td button{width:100%;height:40px;white-space:nowrap;letter-spacing:-.04em;text-align:left;font-weight:700}
.on td{box-shadow:inset 0 2px #0f1b2d,inset 0 -2px #0f1b2d;font-weight:750}.on td:first-child{background:#0f1b2d;color:#fff}
td svg{width:15px;display:inline}td button:focus-visible{outline:3px solid #0f1b2d;outline-offset:-3px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px;margin-top:13px}.g div{position:relative;border-top:2px solid;padding-top:5px;height:120px}.g span{display:flex;justify-content:space-between;font-size:13px}.g b{font-weight:750}.g svg{position:absolute;left:0;bottom:0}
.r{position:absolute;left:10px;right:10px;bottom:14px;height:44px}.r i{position:absolute;top:0;width:4px;height:44px;background:#0f1b2d}.r:before{content:"";position:absolute;inset:14px 0;background:repeating-linear-gradient(90deg,#0f1b2d 0 1px,#0000 1px 11.5px)}
.r:has(:focus-visible){outline:3px solid #0f1b2d}`,
  html:()=>{
    const cols=[['Temp °','temp','#ff9b45',v=>(v-14)/6],['Feels °','feels','#ff9b45',v=>(v-14)/6],['Rain %','rain','#4f9dff',v=>v/125],['Rain mm','mm','#4f9dff',v=>v/3.5],['Wind','wind','#8f8bff',v=>(v-8)/36],['Gust','gust','#8f8bff',v=>(v-8)/50],['Damp %','hum','#2fb8a6',v=>(v-60)/62]],x=n=>1+n*22
    const mini=(name,key,lo,hi)=>`<div><span>${name}<b data-m="${key}"></b></span><svg width="178" height="86" viewBox="0 0 178 68" preserveAspectRatio="none" aria-hidden="true"><path d="${line(key,x,v=>64-(v-lo)/(hi-lo)*56)}" fill="none" stroke="#0f1b2d" stroke-width="2"/><path class="cut" d="M0 0V68" stroke="#e0341b" stroke-width="2"/></svg></div>`
    return `<div class="top"><strong data-t="say"></strong><span>Old Harbour</span></div><table><thead><tr><th scope="col" style="width:50px">Hour</th>${cols.map(c=>`<th scope="col">${c[0]}</th>`).join('')}<th scope="col" style="width:36px">From</th></tr></thead><tbody>${day.map(d=>`<tr data-r="${d.hour}"><td><button data-h="${d.hour}">${d.hour-12} pm</button></td>${cols.map(([,k,colour,f])=>`<td style="background:${mix('#ffffff',colour,clamp(f(d[k])))}">${k==='mm'?d.mm.toFixed(1):d[k]}</td>`).join('')}<td><svg viewBox="-10 -10 20 20" role="img" aria-label="${d.dir} degrees"><path d="M0 9L-6-8 0-4 6-8Z" fill="#0f1b2d" transform="rotate(${d.dir})"/></svg></td></tr>`).join('')}</tbody></table><div class="g">${mini('Pressure','press',1003,1016)}${mini('Tide','tide',.8,3.7)}${mini('UV','uv',0,3.4)}${mini('Gust','gust',8,46)}</div><div class="r"><i></i>${slider}</div>`
  },
  draw(q,s){
    q.all('tr[data-r]').forEach(r=>r.className=+r.dataset.r===s.hour?'on':'');q.all('.cut').forEach(c=>c.setAttribute('transform',`translate(${1+s.p*176} 0)`))
    q.all('[data-m]').forEach(b=>b.textContent=b.dataset.m==='tide'?s.tide.toFixed(1)+' m':s[b.dataset.m]);q('.r i').style.left=s.p*366+'px'
  }
})
style({
  id:'bento',name:'Bento',fits:['check','work'],
  when:'Several small facts of different weight have to share one screen.',
  rules:['Size means importance. The answer gets the biggest box.','Each box says one thing and has its own small picture.','One gap and one corner size, used everywhere.'],
  ruin:'Equal boxes, or boxes stuffed with text. Then it is only a grid of cards.',
  look:['#e8ebf0','#2454ff','#ffcf33','#14181f'],type:'Geist 750, 600',
  css:`.s{background:#e8ebf0;color:#14181f;padding:14px;display:grid;grid-template:repeat(6,1fr)/repeat(4,1fr);gap:11px;font-weight:600}
.s>*{border-radius:26px;background:#fff;position:relative;overflow:hidden;padding:16px}
h3{font-size:16px;font-weight:600}.s b{display:block;font-weight:700;font-size:40px;letter-spacing:-.065em;line-height:1.05}
.s .say{grid-area:1/1/4/5;background:var(--c);color:var(--i);transition:background .3s}.say strong{font-weight:750;font-size:52px;line-height:.93;letter-spacing:-.07em;display:block;max-width:5em}.say p{position:absolute;left:18px;bottom:18px;max-width:9.6em;line-height:1.15;text-wrap:balance}
.say svg{position:absolute;right:0;bottom:-6px;width:226px}
.temp{grid-area:4/1/5/3}.temp b{font-size:74px;line-height:.9;margin-top:4px}
.rain{grid-area:4/3/6/5}.water{position:absolute;inset:0;background:#8fb2ff;transform-origin:50% 100%}.rain h3,.rain b{position:relative;z-index:1}
.wind{grid-area:5/1/6/3}.wind svg{position:absolute;right:12px;bottom:12px;width:58px}
.s .hrs{grid-area:6/1/7/5;padding:0;display:flex}.hrs i{flex:1;font-style:normal;z-index:1;padding-bottom:13px;display:flex;flex-direction:column;justify-content:end;align-items:center;gap:7px;font-size:16px}.hrs i:before{content:"";width:13px;border-radius:7px;background:#2454ff;height:calc(5px + var(--v)*52px)}
.hrs u{position:absolute;top:8px;bottom:8px;width:37px;border-radius:19px;background:#d3daea}
.hrs:has(:focus-visible){outline:3px solid #14181f;outline-offset:-3px}
.can{transition:transform .4s cubic-bezier(.3,1.4,.5,1);transform-origin:110px 60px;transform:scaleX(var(--open))}`,
  html:`<section class="say"><strong data-t="say"></strong><p data-t="why"></p><svg viewBox="0 0 220 220" aria-hidden="true"><path d="M110 40v124q0 24 20 24t20-22" fill="none" stroke="var(--i)" stroke-width="9" stroke-linecap="round"/><g class="can"><path d="M20 118C24 64 62 36 110 36s86 28 90 82q-15-13-30 0-15-13-30 0-15-13-30 0-15-13-30 0-15-13-30 0-15-13-30 0Z" fill="var(--i)"/><path d="M110 36c-20 20-30 48-30 82q15-13 30 0 15-13 30 0c0-34-10-62-30-82Z" fill="var(--c)" opacity=".28"/></g></svg></section>
<section class="temp"><h3 data-t="time"></h3><b data-t="deg"></b></section><section class="rain"><div class="water"></div><h3>Rain</h3><b data-t="pct"></b></section>
<section class="wind"><h3>Wind</h3><b data-t="wind"></b><svg viewBox="-30 -30 60 60" aria-hidden="true"><circle r="28" fill="#e8ebf0"/><path class="arrow" d="M0 19L-10-15 0-8 10-15Z" fill="#14181f"/></svg></section>
<section class="hrs"><u></u>${day.map(d=>`<i style="--v:${d.rain/100}">${d.hour-12}</i>`).join('')}${slider}</section>`,
  draw(q,s){
    const box=q('.s'),night=s.need==='No'&&s.dark>.5
    box.style.setProperty('--c',s.need==='Yes'?'#2454ff':s.need==='Maybe'?'#a9c1ff':night?'#14181f':'#ffcf33');box.style.setProperty('--i',s.need==='Yes'||night?'#ffffff':'#14181f');box.style.setProperty('--open',s.need==='Yes'?1:s.need==='Maybe'?.62:.13)
    q('.water').style.transform=`scaleY(${s.chance/100*.92})`
    q('.arrow').setAttribute('transform',`rotate(${s.turn})`);q('.hrs u').style.left=1.6+s.p*(362-40.2)+'px'
  }
})
