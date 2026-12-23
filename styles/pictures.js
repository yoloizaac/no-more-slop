style({
  id:'full-bleed',name:'Full bleed',fits:['look'],
  when:'One strong picture can tell the story: travel, food, homes, fashion.',
  rules:['The picture is the interface. It changes with the answer.','Words sit where the photo is already calm and dark.','Two or three lines at most, and no boxes behind them.'],
  ruin:'A weak photo, or text laid over a busy part of it.',
  look:['#17191c','#d3121b','#cfd6da','#ffffff'],type:'Geist 700 at two sizes',
  css:`.s{background:#17191c;color:#fff}
.pic,canvas{position:absolute;inset:0;width:390px;height:844px}.pic{background-size:cover}
.shade{position:absolute;inset:auto 0 0;height:380px;background:linear-gradient(#0000,#000000b8 62%)}
.words{position:absolute;left:26px;right:26px;bottom:76px}h2{font-weight:750;font-size:56px;line-height:.92;letter-spacing:-.07em;max-width:6.4em}.words p{font-size:19px;margin-top:12px;font-weight:550}
.time{position:absolute;left:26px;right:26px;bottom:26px;display:flex;gap:6px}.time i{flex:1;height:4px;border-radius:4px;background:#ffffff59}.time .on{background:#fff}
.s:has(:focus-visible) .time{outline:3px solid #fff;outline-offset:8px;border-radius:4px}`,
  html:`<div class="pic" style="background-image:url(art/street-rain.webp)"></div><div class="pic" style="background-image:url(art/street-sun.webp)"></div><div class="pic" style="background-image:url(art/street-night.webp)"></div><canvas width="390" height="844" aria-hidden="true"></canvas><div class="shade"></div><div class="words"><h2 data-t="say"></h2><p><span data-t="time"></span>, <span data-t="deg"></span>. <span data-t="why"></span></p></div><div class="time" aria-hidden="true">${'<i></i>'.repeat(9)}</div>${slider}`,
  draw(q,s,ms=0){
    const [,b,c]=q.all('.pic');b.style.opacity=clamp((s.h-16.1)/.8);c.style.opacity=clamp((s.h-19)/.9)
    q.all('.time i').forEach((e,n)=>e.className=n+14===s.hour?'on':'')
    // Rain lands as rings on the ground and never on the umbrella.
    const x=q('canvas').getContext('2d');x.clearRect(0,0,390,844);if(s.wet<.05)return
    for(let n=0;n<70*s.wet;n++){
      const t=(ms/900+n*.618)%1,turn=Math.floor(ms/900+n*.618),px=(n*137.5+turn*83)%390,py=(n*211.3+turn*157)%844
      if(Math.hypot(px-199,py-438)<152)continue
      x.strokeStyle=`rgba(235,243,250,${(1-t)*.5})`;x.lineWidth=1.1;x.beginPath();x.ellipse(px,py,2+t*13,2+t*13,0,0,7);x.stroke()
    }
  },
  tick:1
})
const shots=[
  [14,'art/street-rain.webp',218,'Wren','50% 52%/150%'],[14,'../make/web/images/wall.webp',150,'Tam','60% 50%/cover'],[15,'../make/web/images/court.webp',178,'Ines','50% 50%/cover'],[15,'../make/web/images/hall.webp',236,'Dov','50% 62%/cover'],[16,'../make/web/images/ridge.webp',196,'Bram','50% 34%/175%'],[16,'../make/web/images/climb.webp',250,'Oona','40% 60%/cover'],[17,'../make/web/images/climb.webp',204,'Wren','60% 8%/190%'],[17,'../make/web/images/light.webp',240,'Sefa','50% 40%/cover'],[18,'art/street-sun.webp',232,'Tam','50% 50%/125%'],[18,'../make/web/images/stone.webp',206,'Ines','50% 100%/cover'],[19,'../make/web/images/dawn.webp',262,'Dov','50% 30%/cover'],[19,'../make/web/images/ridge.webp',184,'Oona','50% 45%/cover'],[20,'../make/web/images/dawn.webp',172,'Sefa','50% 92%/cover'],[20,'../make/web/images/lake.webp',222,'Bram','40% 50%/cover'],[21,'art/street-night.webp',240,'Wren','50% 52%/140%'],[21,'../make/web/images/corvid-road.webp',164,'Tam','20% 50%/cover'],[22,'../make/web/images/lake.webp',190,'Ines','78% 40%/210%'],[22,'art/street-night.webp',210,'Dov','30% 96%/170%']
]
style({
  id:'masonry',name:'Masonry',fits:['look'],
  when:'People browse pictures of many shapes and do not know what they want yet.',
  rules:['Each picture keeps its own height, and only the width is shared.','The gaps are small and equal, so the wall reads as one thing.','Text stays off the pictures except for one short tag.'],
  ruin:'Text cards of random heights. Masonry needs pictures, and order gets lost in it.',
  look:['#ffffff','#141414','#6e6e6e','#e4412c'],type:'Geist 750 and 550',
  css:`.s{background:#fff;color:#141414}
.head{position:absolute;inset:0 0 auto;height:112px;background:#fff;z-index:2;padding:30px 16px 0}h2{font-weight:750;font-size:36px;line-height:1;letter-spacing:-.065em}.head p{display:flex;justify-content:space-between;margin-top:9px;font-weight:550}
.wall{position:absolute;inset:112px 10px 0;display:flex;gap:8px}.col{flex:1;display:grid;gap:8px;align-content:start;will-change:transform}
.col i{display:block;border-radius:14px;position:relative;transition:opacity .25s;background-color:#ddd;font-style:normal}
.col i:not(.on){opacity:.42}
.col span{position:absolute;left:8px;bottom:8px;background:#fff;color:#141414;border-radius:9px;padding:4px 9px;font-size:14px;font-weight:650;opacity:0;transition:opacity .2s}.on span{opacity:1}
.drag{position:absolute;z-index:3;left:16px;right:16px;bottom:22px;height:58px;border-radius:29px;background:#141414;color:#fff;box-shadow:0 10px 24px #0004}.drag b{position:absolute;top:6px;width:76px;height:46px;border-radius:23px;background:#fff;color:#141414;display:grid;place-items:center;font-weight:700}
.drag:has(:focus-visible){outline:3px solid #141414;outline-offset:3px}`,
  html:()=>{const col=k=>`<div class="col">${shots.filter((s,n)=>n%2===k).map(s=>`<i data-at="${s[0]}" style="height:${s[2]}px;background:url(${s[1]}) ${s[4]}"><span>${s[3]}, ${s[0]-12} pm</span></i>`).join('')}</div>`;return `<div class="head"><h2 data-t="say"></h2><p><span>Seen by people nearby</span><span data-t="deg"></span></p></div><div class="wall" aria-hidden="true">${col(0)}${col(1)}</div><div class="drag"><b data-t="time"></b>${slider}</div>`},
  draw(q,s){
    q.all('.col').forEach((c,k)=>{
      const own=shots.filter((x,n)=>n%2===k),mid=n=>own.slice(0,n).reduce((a,x)=>a+x[2]+8,0)+own[n][2]/2,n=Math.min(7,Math.floor(s.h-14)),want=mid(n)+(mid(n+1)-mid(n))*(s.h-14-n),all=own.reduce((a,x)=>a+x[2]+8,0)
      c.style.transform=`translateY(${-clamp(want-(k?300:215),0,all-732+96)}px)`
    })
    q.all('.col i').forEach(e=>e.className=+e.dataset.at===s.hour?'on':'')
    q('.drag b').style.left=6+s.p*270+'px'
  }
})
