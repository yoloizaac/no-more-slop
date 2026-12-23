// One evening at one harbour. Every style below draws these same facts.
const day=[
  {hour:14,temp:17,feels:14,rain:90,mm:2.4,wind:28,gust:44,dir:225,hum:94,press:1004,uv:1,tide:1.1,sky:'Rain',why:'Rain until about 4 pm'},
  {hour:15,temp:17,feels:14,rain:80,mm:1.6,wind:26,gust:41,dir:230,hum:91,press:1005,uv:1,tide:1.6,sky:'Rain',why:'It stops in an hour or so'},
  {hour:16,temp:18,feels:16,rain:45,mm:.4,wind:22,gust:35,dir:245,hum:84,press:1007,uv:2,tide:2.3,sky:'Showers',why:'The last of the rain'},
  {hour:17,temp:19,feels:18,rain:10,mm:0,wind:16,gust:25,dir:268,hum:71,press:1010,uv:3,tide:3,sky:'Sun',why:'Dry for the rest of the day'},
  {hour:18,temp:18,feels:17,rain:5,mm:0,wind:12,gust:19,dir:275,hum:66,press:1012,uv:2,tide:3.4,sky:'Sun',why:'Sunny until 7:20 pm'},
  {hour:19,temp:17,feels:16,rain:0,mm:0,wind:10,gust:15,dir:290,hum:68,press:1013,uv:0,tide:3.5,sky:'Sunset',why:'The sun sets at 7:20 pm'},
  {hour:20,temp:16,feels:15,rain:0,mm:0,wind:9,gust:13,dir:312,hum:74,press:1014,uv:0,tide:3.2,sky:'Clear',why:'Dry and clear'},
  {hour:21,temp:15,feels:14,rain:0,mm:0,wind:8,gust:12,dir:318,hum:79,press:1015,uv:0,tide:2.6,sky:'Clear',why:'Dry and clear'},
  {hour:22,temp:15,feels:14,rain:10,mm:0,wind:9,gust:14,dir:335,hum:82,press:1015,uv:0,tide:1.9,sky:'Clear',why:'A small chance of rain'}
]
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n))
// mix('#000','#fff',.5,'#f00',.2) lays each colour over the last one.
const mix=(base,...more)=>{
  const read=c=>[1,3,5].map(n=>parseInt(c.slice(n,n+2),16))
  let now=read(base)
  for(let n=0;n<more.length;n+=2){const c=read(more[n]),w=clamp(more[n+1]);now=now.map((v,k)=>v+(c[k]-v)*w)}
  return '#'+now.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')
}
// Everything a style may need to know about any moment between 2 pm and 10 pm.
const at=h=>{
  const n=Math.floor(clamp(h-14,0,7.999)),part=h-14-n,a=day[n],b=day[n+1],near=day[Math.round(h)-14],s={...near,h}
  const between=k=>a[k]+(b[k]-a[k])*part
  s.heat=between('temp');s.chance=between('rain');s.blow=between('wind');s.turn=between('dir');s.weight=between('press');s.sea=between('tide')
  s.p=(h-14)/8
  s.wet=clamp((s.chance-12)/68)
  s.dark=clamp((h-18.9)/1.3)
  s.gold=clamp(1-Math.abs(h-18.9)/1.5)**2
  s.say=near.rain>60?'Take an umbrella':near.rain>20?'Keep it close':'Leave it at home'
  s.need=near.rain>60?'Yes':near.rain>20?'Maybe':'No'
  s.time=near.hour-12+' pm';s.deg=near.temp+'°';s.pct=near.rain+'%';s.kmh=near.wind+' km/h'
  return s
}
// Writes the words, buttons and sliders, then lets the style draw the rest.
const paint=(root,s,draw)=>{
  const q=c=>root.querySelector(c);q.all=c=>[...root.querySelectorAll(c)]
  const box=q('.s');for(const k of ['p','wet','dark','gold'])box.style.setProperty('--'+k,s[k].toFixed(3))
  for(const e of q.all('[data-t]'))if(e.textContent!==String(s[e.dataset.t]))e.textContent=s[e.dataset.t]
  for(const e of q.all('[data-h]'))e.setAttribute('aria-pressed',+e.dataset.h===s.hour)
  for(const e of q.all('input[type=range]')){e.value=s.h;e.setAttribute('aria-valuetext',s.time+', '+s.say)}
  draw?.(q,s)
}
const base='*{box-sizing:border-box;margin:0;padding:0}button,input{font:inherit;color:inherit;letter-spacing:inherit}button{border:0;background:none;cursor:pointer}img,svg,canvas{display:block}.s{position:relative;width:390px;height:844px;overflow:hidden;font:500 17px/1.3 Geist,system-ui,sans-serif;letter-spacing:-.02em;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}.ghost{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;touch-action:pan-y}@media(prefers-reduced-motion:reduce){*,:before,:after{transition-duration:1ms!important;animation-duration:1ms!important;animation-iteration-count:1!important}}'
const slider='<input class="ghost" type="range" min="14" max="22" step=".05" aria-label="Time of day">'
const styles=[],style=s=>styles.push(s)
