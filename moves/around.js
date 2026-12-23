// Getting around, in an app and from the side.
const icons={
  home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>',
  find:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4zM9 11V7a3 3 0 0 1 6 0v4"/></svg>',
  me:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20.5c1-9 15-9 16 0"/></svg>'
}
const phone=`.phone{position:relative;width:206px;height:330px;box-sizing:border-box;border:7px solid var(--ink);border-radius:32px;overflow:hidden;background:#fff;color:var(--ink);font:500 14px/1.35 var(--font)}
.phone svg{display:block;width:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.phone button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}
`
const rows=(n,list=['Lamp','Stool','Rug','Clock','Bowl','Chair','Shelf','Mirror'])=>Array.from({length:n},(_,k)=>`<li><i style="background:${['#ffd21f','#ff9fc6','#19b37d','#2f57ff','#ff8a1f'][k%5]}"></i>${list[k%list.length]}</li>`).join('')
const list=`.phone ul{margin:0;padding:0 14px;list-style:none}
.phone li{display:flex;align-items:center;gap:12px;padding:9px 0;font-weight:600}
.phone li i{width:44px;height:44px;border-radius:12px}
`

move({id:'shrink',group:'app',tall:true,name:'Tab bar that steps aside',use:'Give a long list more room.',see:'It hides on the way down and returns on the first move up, wherever you are. Scroll the list.',
html:`<div class="phone"><ul>${rows(12)}</ul><nav><button aria-label="Home" aria-current="page">${icons.home}</button><button aria-label="Search">${icons.find}</button><button aria-label="Bag">${icons.bag}</button></nav></div>`,
css:phone+list+`.phone ul{height:100%;box-sizing:border-box;overflow-y:auto;padding:12px 14px 80px;scrollbar-width:none}
.phone nav{position:absolute;left:50%;bottom:12px;width:166px;height:54px;margin-left:-83px;display:flex;justify-content:space-around;align-items:center;background:var(--ink);color:#fff;border-radius:99px;overflow:hidden;transition:width .3s var(--out),margin .3s var(--out),height .3s var(--out)}
.phone nav button{min-width:44px;height:44px;display:grid;place-items:center;transition:opacity .2s}
.phone.small nav{width:58px;margin-left:-29px;height:44px}
.phone.small nav button:not([aria-current]){display:none}`,
js:`const box=$('.phone'),scroll=$('ul')
let last=0
scroll.onscroll=()=>{
  const y=scroll.scrollTop
  if(Math.abs(y-last)<6)return
  box.classList.toggle('small',y>last&&y>20)
  last=y
}
$('[aria-current]').onclick=()=>box.classList.remove('small')`,
play:({$})=>{const s=$('ul');s.scrollTo({top:190,behavior:'smooth'});setTimeout(()=>s.scrollTo({top:60,behavior:'smooth'}),1300)}})

move({id:'island',group:'app',tall:true,name:'Bar that grows into a menu',use:'Keep the main screen clear until someone asks for more.',see:'The bar itself becomes the menu. Nothing new slides in from off screen.',
html:`<div class="phone"><ul>${rows(7)}</ul><div class="isle"><button aria-expanded="false">Menu</button><nav aria-label="Main" inert><button>New in</button><button>Sale</button><button>Orders</button><button>Help</button></nav></div></div>`,
css:phone+list+`.phone ul{padding-top:12px}
.isle{position:absolute;left:10px;right:10px;bottom:10px;height:232px;border-radius:24px;background:var(--ink);color:#fff;clip-path:inset(182px 48px 0 round 25px);transition:clip-path .42s cubic-bezier(.3,1.25,.4,1)}
.isle.on{clip-path:inset(0 round 24px)}
.isle>button{position:absolute;inset:auto 0 0;height:50px;font-weight:650;font-size:16px}
.isle nav{display:grid;padding:12px 8px 0}
.isle nav button{height:42px;font-size:20px;font-weight:650;letter-spacing:-.03em;text-align:left;padding-left:14px;opacity:0;translate:0 14px;transition:.2s}
.isle.on nav button{opacity:1;translate:0 0;transition-delay:.1s}`,
js:`const isle=$('.isle'),open=$('[aria-expanded]')
open.onclick=()=>{
  const on=isle.classList.toggle('on')
  open.setAttribute('aria-expanded',on);open.textContent=on?'Close':'Menu';$('nav').inert=!on
}`,play:press('[aria-expanded]')})

move({id:'stepback',group:'app',tall:true,name:'Screen that steps back',use:'Open a drawer without losing the page behind it.',see:'The page turns a little as it leaves, so you know it is still there. Tap it to return.',
html:`<div class="phone"><nav aria-label="Main" inert><button>Home</button><button>Rooms</button><button>Orders</button><button>Settings</button></nav><div class="page"><button class="open" aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button><ul>${rows(6)}</ul></div></div>`,
css:phone+list+`.phone{background:var(--ink);perspective:600px}
.phone>nav{display:grid;align-content:center;height:100%;color:#fff;padding-left:16px;justify-items:start}
.phone>nav button{min-height:44px;font-size:19px;font-weight:650;letter-spacing:-.03em;opacity:0;translate:-16px 0;transition:.3s var(--out)}
.page{position:absolute;inset:0;background:#fff;border-radius:24px;transform-origin:100% 50%;transition:transform .5s cubic-bezier(.3,1.1,.3,1);overflow:hidden}
.open{display:grid;place-items:center;width:52px;height:52px}
.on .page{transform:translateX(56%) scale(.82) rotateY(-24deg)}
.on>nav button{opacity:1;translate:0 0}`,
js:`const box=$('.phone'),open=$('.open')
const set=on=>{box.classList.toggle('on',on);open.setAttribute('aria-expanded',on);$('nav').inert=!on}
$('.page').onclick=()=>set(!box.classList.contains('on'))
box.onkeydown=e=>{if(e.key==='Escape')set(false)}`,play:press('.open')})

move({id:'shortcuts',group:'app',tall:true,name:'Hold a tab for shortcuts',use:'Give regulars a faster way to the same places.',see:'A tap still opens the tab, so nobody has to know the trick. Hold the bag to try it.',
html:`<div class="phone"><ul>${rows(6)}</ul><div class="quick" inert><button>Last order again</button><button>Use a gift card</button><button>Track parcel</button></div><nav><button aria-label="Home">${icons.home}</button><button aria-label="Search">${icons.find}</button><button class="bag" aria-label="Bag, hold for shortcuts">${icons.bag}</button></nav></div>`,
css:phone+list+`.phone ul{padding-top:12px;transition:filter .25s,opacity .25s}
.phone nav{position:absolute;inset:auto 0 0;height:62px;display:flex;justify-content:space-around;align-items:center;background:#fff;border-top:2px solid var(--ink)}
.phone nav button{width:52px;height:52px;display:grid;place-items:center;border-radius:16px;touch-action:none;user-select:none;-webkit-user-select:none;transition:scale .4s var(--out),background .2s}
.phone nav .press{scale:.86;background:#ffd21f}
.quick{position:absolute;right:10px;bottom:72px;width:158px;display:grid;padding:6px;border-radius:18px;background:var(--ink);color:#fff;transform-origin:82% 100%;scale:.6;opacity:0;visibility:hidden;transition:.18s ease-in}
.quick button{min-height:44px;padding:0 12px;text-align:left;font-weight:600}
.on .quick{scale:1;opacity:1;visibility:visible;transition:scale .3s cubic-bezier(.2,1.3,.4,1),opacity .12s}
.on ul{filter:blur(5px);opacity:.6}`,
js:`const box=$('.phone'),bag=$('.bag')
let timer
const set=on=>{box.classList.toggle('on',on);$('.quick').inert=!on}
root.hold=()=>{bag.classList.add('press');clearTimeout(timer);timer=setTimeout(()=>{set(true);navigator.vibrate?.(8)},420)}
root.drop=()=>{bag.classList.remove('press');clearTimeout(timer)}
bag.onpointerdown=root.hold
bag.onpointerup=bag.onpointerleave=bag.onpointercancel=root.drop
bag.oncontextmenu=e=>{e.preventDefault();set(true)}
$('ul').onclick=()=>set(false)
$$('.quick button').forEach(b=>b.onclick=()=>set(false))`,
play:({root,$})=>{if($('.phone').classList.contains('on'))return $('ul').click();root.hold();setTimeout(root.drop,520)}})

move({id:'title',group:'app',tall:true,name:'Big title that folds away',use:'Say where people are, then get out of the way.',see:'The small title appears only after the big one has gone. Never show both. Scroll the list.',
html:`<div class="phone"><header>Kitchen</header><div class="scroll"><h4>Kitchen</h4><ul>${rows(10,['Kettle','Whisk','Bowl','Pan','Ladle'])}</ul></div></div>`,
css:phone+list+`.phone header{position:absolute;z-index:1;inset:0 0 auto;height:46px;display:grid;place-items:center;background:#fff;border-bottom:2px solid #0000;font-weight:650;font-size:16px;color:#0000;transition:color .2s,border-color .2s}
.phone.small header{color:var(--ink);border-color:var(--ink)}
.scroll{height:100%;overflow-y:auto;scrollbar-width:none;padding-top:46px;box-sizing:border-box}
.scroll h4{margin:0;padding:0 14px 8px;font-size:37px;line-height:1;letter-spacing:-.06em;transform-origin:14px 100%}`,
js:`const scroll=$('.scroll'),title=$('h4')
scroll.onscroll=()=>{
  const y=scroll.scrollTop
  $('.phone').classList.toggle('small',y>38)
  title.style.opacity=1-Math.max(0,y-14)/24
}`,play:({$})=>{const s=$('.scroll');s.scrollTo({top:130,behavior:'smooth'});setTimeout(()=>s.scrollTo({top:0,behavior:'smooth'}),1500)}})

move({id:'back',group:'app',tall:true,name:'Swipe back',use:'Return with the thumb instead of reaching for the corner.',see:'The page follows the finger, and the one underneath moves a third as far. Drag the page right.',
html:`<div class="phone"><ul>${rows(6)}</ul><div class="top"><div class="pic"></div><h4>Rug</h4><p>Wool, 140 by 200. Woven in one piece.</p><button>Back</button></div></div>`,
css:phone+list+`.phone ul{padding-top:12px;translate:-33% 0}
.top{position:absolute;inset:0;background:#fff;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.top:before{content:"";position:absolute;inset:0 auto 0 -3px;width:3px;background:var(--ink)}
.pic{height:140px;background:repeating-linear-gradient(0deg,#19b37d 0 14px,#fff 14px 20px,#14284f 20px 34px,#ffd21f 34px 40px)}
.top h4{margin:14px 14px 4px;font-size:30px;line-height:1;letter-spacing:-.05em}.top p{margin:0 14px}
.top button{margin:8px 4px;padding:0 10px;min-height:44px;font-weight:650;text-decoration:underline;text-underline-offset:4px}`,
js:`const top=$('.top'),under=$('ul')
let start=null,x=0,w=192
const put=v=>{x=Math.max(0,v);top.style.translate=x+'px 0';under.style.translate=(-33+33*x/w)+'% 0'}
root.settle=away=>{
  const from=x;put(away?w:0)
  const time={duration:300,easing:'cubic-bezier(.2,.9,.25,1)'}
  top.animate([{translate:from+'px 0'},{translate:x+'px 0'}],time)
  under.animate([{translate:(-33+33*from/w)+'% 0'},{translate:(-33+33*x/w)+'% 0'}],time)
}
top.onpointerdown=e=>{if(e.target.tagName==='BUTTON')return;start=e.clientX;top.setPointerCapture(e.pointerId)}
top.onpointermove=e=>{if(start!==null)put(e.clientX-start)}
top.onpointerup=top.onpointercancel=()=>{if(start===null)return;start=null;root.settle(x>w*.35)}
$('button').onclick=()=>root.settle(true)
under.onclick=()=>root.settle(false)`,play:({root})=>{root.settle(true);setTimeout(()=>root.settle(false),1200)}})

// One small window shared by the side menus.
const side=`.win{position:relative;width:290px;height:224px;border-radius:14px;overflow:hidden;background:#fff;color:var(--ink);font:600 14px/1 var(--font)}
.win button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}
.win svg{display:block;width:22px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.win nav{position:absolute;inset:0 auto 0 0;background:var(--ink);color:#fff;box-sizing:border-box}
.win nav button{display:flex;align-items:center;gap:13px;min-height:44px;width:100%;white-space:nowrap}
.body{position:absolute;inset:0;background:#fff;padding:14px}
.body h4{margin:4px 0 12px;font-size:25px;letter-spacing:-.05em}.body p{margin:0 0 8px;height:26px;border-radius:7px;background:#e3e7ec}.body p:last-child{width:62%}
`
const page='<h4>Bookings</h4><p></p><p></p><p></p>'
const links=[['home','Today'],['find','Search'],['bag','Orders'],['me','Guests']]
const nav=links.map(([i,t])=>`<button>${icons[i]}<span>${t}</span></button>`).join('')

move({id:'rail',group:'side',name:'Rail that opens on hover',use:'Tools people use all day.',see:'It opens over the page, so the work underneath never moves.',
html:`<div class="win"><div class="body">${page}</div><nav aria-label="Main">${nav}</nav></div>`,
css:side+`.win .body{padding-left:72px}
.win nav{width:148px;padding:14px 18px;clip-path:inset(0 90px 0 0);transition:clip-path .28s var(--out)}
.win nav span{opacity:0;translate:-8px 0;transition:.2s}
.win nav:hover,.win nav:focus-within,.win .on{clip-path:inset(0)}
.win nav:hover span,.win nav:focus-within span,.win .on span{opacity:1;translate:0 0}`,js:'',
play:({$})=>{$('nav').classList.add('on');setTimeout(()=>$('nav').classList.remove('on'),1300)}})

const toggle="const win=$('.win'),open=$('.open')\nopen.onclick=()=>{const on=win.classList.toggle('on');open.setAttribute('aria-expanded',on);$('nav').inert=!on}"
const burger='<button class="open" aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button>'
move({id:'push',group:'side',name:'Menu that pushes',use:'Reading and writing, where the page must stay whole.',see:'The page gets narrower instead of being covered.',
html:`<div class="win"><nav aria-label="Main" inert>${nav}</nav><div class="body">${burger}${page}</div></div>`,
css:side+`.win nav{width:138px;padding:14px 16px}
.win .body{transition:left .32s var(--out)}
.open{width:44px;height:44px;margin:-8px 0 -4px -4px;display:grid;place-items:center}
.on .body{left:138px}`,js:toggle,play:press('.open')})

move({id:'over',group:'side',name:'Menu that covers',use:'Phones, and places people rarely visit.',see:'The page behind goes dark, and pressing it closes the menu.',
html:`<div class="win"><div class="body">${burger}${page}</div><div class="shade"></div><nav aria-label="Main" inert>${nav}</nav></div>`,
css:side+`.open{width:44px;height:44px;margin:-8px 0 -4px -4px;display:grid;place-items:center}
.win nav{width:170px;padding:14px 20px;font-size:17px;translate:-101% 0;visibility:hidden;transition:translate .22s ease-in,visibility .22s}
.shade{position:absolute;inset:0;background:#000a;opacity:0;pointer-events:none;transition:opacity .22s}
.on nav{translate:0 0;visibility:visible;transition:translate .34s var(--out)}.on .shade{opacity:1;pointer-events:auto}`,
js:toggle+"\n$('.shade').onclick=open.onclick",play:({$})=>$('.win').classList.contains('on')?$('.shade').click():$('.open').click()})

move({id:'accordion',group:'side',name:'Groups that fold',use:'Many pages in a few families.',see:'Only one group is open, and the arrow turns with it. The height is a grid row, so nothing is measured.',
html:`<div class="win"><nav aria-label="Main"><button aria-expanded="true">Rooms <i></i></button><div><div><button>Attic</button><button>Garden</button></div></div><button aria-expanded="false">Money <i></i></button><div><div><button>Invoices</button><button>Refunds</button></div></div></nav><div class="body">${page}</div></div>`,
css:side+`.win nav{width:142px;padding:8px 16px}.win .body{left:142px}
.win nav>button{justify-content:space-between;font-weight:700;font-size:16px}
.win nav i{width:8px;height:8px;border:solid;border-width:0 2.5px 2.5px 0;rotate:-45deg;transition:rotate .25s}
.win nav [aria-expanded=true] i{rotate:45deg}
.win nav>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--out)}
.win nav>div>div{overflow:hidden;visibility:hidden;transition:visibility .3s}
.win nav>div button{padding-left:12px;font-weight:500}
.win nav [aria-expanded=true]+div{grid-template-rows:1fr}.win nav [aria-expanded=true]+div>div{visibility:visible}`,
js:`const heads=$$('[aria-expanded]')
heads.forEach(h=>h.onclick=()=>heads.forEach(x=>x.setAttribute('aria-expanded',x===h&&h.getAttribute('aria-expanded')!=='true')))`,
play:({$$})=>$$('[aria-expanded]').find(h=>h.getAttribute('aria-expanded')!=='true').click()})

move({id:'levels',group:'side',name:'Two levels side by side',use:'Several workspaces, each with its own pages.',see:'The second column slides out from under the first, so you can see which icon it belongs to.',
html:`<div class="win"><div class="body">${page}</div><div class="second"><button>Seats</button><button>Bills</button><button>Notes</button></div><nav aria-label="Main">${links.map(([i,t],n)=>`<button aria-label="${t}" aria-pressed="${!n}">${icons[i]}</button>`).join('')}</nav></div>`,
css:side+`.win nav{width:58px;padding:12px 7px;display:grid;align-content:start;gap:4px}
.win nav button{justify-content:center;border-radius:12px}.win nav [aria-pressed=true]{background:#fff;color:var(--ink)}
.second{position:absolute;inset:0 auto 0 58px;width:92px;background:#e3e7ec;padding:12px;box-sizing:border-box}
.second button{min-height:44px;width:100%;text-align:left;font-size:15px}
.win .body{left:150px}`,
js:`const pages=[['Seats','Bills','Notes'],['People','Rooms','Dates'],['Open','Packed','Sent'],['New','Regular','Staff']],second=$('.second')
$$('nav button').forEach((b,n)=>b.onclick=()=>{
  $$('nav button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  second.replaceChildren(...pages[n].map((t,k)=>{
    const p=document.createElement('button');p.textContent=t
    p.animate([{translate:'-24px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:260,delay:k*40,easing:'cubic-bezier(.2,.9,.25,1)',fill:'backwards'})
    return p
  }))
})`,play:({$$})=>{const b=$$('nav button'),n=b.findIndex(x=>x.getAttribute('aria-pressed')==='true');b[(n+1)%4].click()}})

move({id:'float',group:'side',name:'Dock that names things',use:'Drawing and map tools, where the canvas matters most.',see:'Names appear beside the icon after a short rest, then follow at once as you move along.',
html:`<div class="win"><svg class="map" viewBox="0 0 290 224" preserveAspectRatio="none" aria-hidden="true"><path fill="#bfe8d3" d="M0 0h290v224H0z"/><path d="M-10 170q90-70 150-30t160-90" stroke="#fff" stroke-width="22"/><path d="M190-10v244" stroke="#fff" stroke-width="10"/><circle cx="190" cy="100" r="11" fill="#ff5436" stroke="none"/></svg><nav aria-label="Tools">${nav}</nav></div>`,
css:side+`.win .map{position:absolute;width:100%;height:100%}
.win nav{inset:16px auto auto 14px;padding:6px;border-radius:18px;width:56px}
.win nav button{position:relative;justify-content:center;border-radius:12px}
.win nav button:hover,.win nav .on{background:#fff;color:var(--ink)}
.win nav span{position:absolute;left:58px;padding:9px 12px;border-radius:10px;background:var(--ink);color:#fff;opacity:0;scale:.9;translate:-6px 0;transform-origin:0 50%;pointer-events:none;transition:.15s .35s}
.win nav:hover span{transition-delay:0s}
.win nav button:hover span,.win nav button:focus-visible span,.win nav .on span{opacity:1;scale:1;translate:0 0}`,js:'',
play:({$$})=>$$('nav button').forEach((b,n)=>setTimeout(()=>{b.classList.add('on');setTimeout(()=>b.classList.remove('on'),420)},n*430))})
