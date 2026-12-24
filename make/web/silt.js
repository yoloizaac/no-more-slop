siteKit.add({
  id:'silt',name:'Silt Ceramics',category:'Shop',type:'Gelasio and Geist',palette:['#f1eee8','#312a25','#954826'],
  images:['stone','milk','reed'],fonts:['book','slant'],
  about:'Silt makes stoneware cups and vessels by hand. See the three pieces of collection no. 3.',
  why:'Move from a quiet still life to a collection and a working shortlist.',
  method:'Let the photograph carry the opening. Keep the object name and material outside the photograph on the collection page. Use the same list of pieces for both browsing and shortlisting.',
  tags:'ceramic craft pottery studio shop design home objects neutral ecommerce still life minimal retail',
  views:[
    ['Lookbook','Balance the warm clay photograph with a short serif headline and one collection link.'],
    ['Objects','Lay out three matching photographs. Let someone save an object without leaving the collection.'],
    ['Object detail','Show one item at a time, with the glaze, dimensions and saved state next to the photograph.']
  ],
  html:`
<header><button data-go="0" class="logo">Silt<sup>陶</sup></button><nav><button data-go="1" data-tab>Collection</button><button data-go="2" data-tab>Object</button><button id="list">Saved (<span>0</span>)</button></nav></header>
<main>
<section data-view class="cover two">
 <div class="intro"><div class="mono"><span class="dot"></span> Stoneware &nbsp; / &nbsp; Collection no. 3</div>
 <h1>At the<br><i>quiet table</i></h1><p>A small collection of hand-thrown cups and vessels for the first hours of the day.</p>
 <button class="action" data-go="1">View all three pieces <span>↗</span></button></div>
 <figure><img src="@stone" alt="An unglazed brown cup in sharp afternoon light"><figcaption>01 &nbsp; Teacup, umber clay</figcaption></figure>
</section>
<section data-view class="store" hidden>
 <div class="row space"><h2 id="chapter">The collection</h2><button id="everything" data-go="1">All objects</button></div>
 <div class="objects">
  <article><img src="@stone" alt="Earthen teacup in side light"><h3>Tea bowl</h3><p>Umber clay</p></article>
  <article><img src="@milk" alt="Pale porcelain vases beside a folded cloth"><h3>Pear vase</h3><p>Chalk glaze</p></article>
  <article><img src="@reed" alt="White vessel holding a single stem"><h3>Stem vessel</h3><p>Oat glaze</p></article>
 </div>
 <p id="empty" hidden>No pieces saved yet. Choose All objects and use the plus beside a piece.</p>
</section>
<section data-view class="object two" hidden>
 <figure id="detail-image"></figure>
 <div class="intro"><button class="back" data-go="1">← Collection</button><h2 id="name"></h2><p id="story"></p><dl>
  <dt>Finish</dt><dd id="glaze"></dd><dt>Height</dt><dd id="height"></dd><dt>Width</dt><dd id="width"></dd>
 </dl><button id="keep" class="action"></button></div>
</section>
</main>`,
  css:`
body{--edge:5vw;--rule:#302b213b}
header{height:clamp(73px,7vw,108px);padding:0 var(--edge);border-bottom:1px solid var(--rule)}
.logo{font:400 clamp(41px,4vw,72px)/.8 Gelasio,Georgia,serif;letter-spacing:-.092em}
.logo sup{font:500 .23em Geist;margin-left:12px;vertical-align:top}
.two{display:grid;grid-template-columns:1fr 1fr;align-items:center;min-height:calc(100svh - clamp(73px,7vw,108px))}
.intro{padding:4.3vw var(--edge);position:relative}
.dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--accent);margin-right:7px}
h1,h2,h3{font-family:Gelasio,Georgia,serif;font-weight:400;line-height:.93;letter-spacing:-.074em}
h1{font-size:8.52vw;margin:3.1vw 0 2.6vw}
h1 i{color:var(--accent);letter-spacing:-.086em}
p{font-size:clamp(16px,1.36vw,24px);max-width:33ch}
.action{display:inline-flex;gap:2.4vw;align-items:center;font-size:clamp(15px,1.24vw,21px);font-weight:540;border-bottom:1px solid;padding:6px 0;margin-top:3vw}
.action span{font-size:1.31em}.action:hover,.back:hover{color:var(--accent)}
figure{position:relative;align-self:stretch;min-height:420px}
figure img{position:absolute;inset:0;width:100%;height:100%;object-position:50% 60%}
figcaption{position:absolute;bottom:24px;left:30px;color:white;text-shadow:0 1px 8px #150b04;font-size:14px}
h2{font-size:clamp(58px,6vw,109px)}
.store{padding:3.1vw var(--edge)}
.store>.row{align-items:end}
#everything{padding:10px 0;border-bottom:1px solid}
.objects{margin-top:3.1vw;display:grid;grid-template-columns:repeat(3,1fr);gap:2vw}
article{position:relative}
article img{width:100%;height:48svh;object-position:52% 67%}
article h3{font-size:clamp(27px,2.55vw,46px);letter-spacing:-.045em;margin:15px 0 6px}
article button{font:inherit;letter-spacing:inherit;text-align:left}
article h3 button:before{content:"";position:absolute;inset:0}
article p{color:#605751;font-size:15px}
article .toggle{position:absolute;right:0;bottom:9px;border:1px solid var(--rule);border-radius:50%;width:44px;aspect-ratio:1;text-align:center;font:300 25px Geist}
article .toggle[aria-pressed=true]{background:var(--ink);color:var(--paper)}
#empty{margin:3vw 0;max-width:43ch}
.object h2{margin:3.5vw 0 2vw}.object .intro{padding-left:7vw}
dl{display:grid;grid-template-columns:1fr 1fr;margin-top:2vw}
dt,dd{padding:12px 0;border-bottom:1px solid var(--rule)}dd{text-align:right}
#keep{color:var(--accent)}
@media(max-width:730px){
 header{height:72px}.logo{font-size:39px}.logo sup{display:none}
 nav{gap:13px}nav button{font-size:13px}
 .two{display:flex;flex-direction:column}.cover{flex-direction:column-reverse;justify-content:end}
 figure{height:46svh;min-height:295px}.cover figure{flex:1 0 40svh}figure img{object-position:50% 64%}
 .intro,.object .intro{width:100%;padding:31px 6% 36px}
 h1{font-size:16vw;margin:25px 0 16px}h1 br{display:none}h1 i:before{content:" "}
 .action{margin-top:11px;gap:24px;padding:15px 0 6px}.back{min-height:44px;margin-block:-11px}h2{font-size:11vw}
 .store{padding-top:36px}.store>.row{gap:18px}#everything{font-size:13px;white-space:nowrap}
 .objects{grid-template-columns:1fr 1fr;gap:27px 14px;margin-top:27px}
 article img{height:29svh}article h3{font-size:24px;margin-top:13px}article p{font-size:14px}
 article .toggle{width:36px;right:8px;top:10px;bottom:auto;background:var(--paper);font-size:23px}
 .object h2{margin:25px 0 12px}figure#detail-image{height:36svh}
 dl{margin-top:20px}dt,dd{padding:9px 0}
}`,
  setup:({$,all,show})=>{
    const data=[
      ['A low foot and a wide rim leave space for both hands around the bowl.','7 cm','11 cm'],
      ['A rounded body tapers to a narrow mouth. The chalk glaze softens the turn at the shoulder.','22 cm','16 cm'],
      ['A slim vessel for a single stem. A pale glaze follows the ridges left by the wheel.','18 cm','8 cm']
    ]
    const held=new Set(),cards=all('.objects article')
    let chosen=0,saved=false
    function refresh(){
      $('#list span').textContent=held.size
      $('#chapter').textContent=saved?'Saved objects':'The collection'
      $('#empty').hidden=!saved||!!held.size
      $('#everything').hidden=!saved
      cards.forEach((c,i)=>{
        c.hidden=saved&&!held.has(i)
        const toggle=c.querySelector('.toggle'),on=held.has(i)
        toggle.textContent=on?'✓':'+'
        toggle.setAttribute('aria-pressed',String(on))
        toggle.setAttribute('aria-label',(on?'Remove ':'Save ')+c.querySelector('h3').textContent)
      })
      $('#keep').textContent=held.has(chosen)?'Remove from saved −':'Save this object +'
    }
    function toggle(i){if(held.has(i))held.delete(i);else held.add(i);refresh()}
    function select(i){
      chosen=i
      const c=cards[i]
      $('#name').textContent=c.querySelector('h3').textContent
      $('#detail-image').replaceChildren(c.querySelector('img').cloneNode())
      $('#glaze').textContent=c.querySelector('p').textContent
      ;['story','height','width'].forEach((key,j)=>$('#'+key).textContent=data[i][j])
      refresh()
    }
    cards.forEach((c,i)=>{
      const heading=c.querySelector('h3'),btn=document.createElement('button'),add=document.createElement('button')
      btn.textContent=heading.textContent;heading.replaceChildren(btn)
      btn.onclick=()=>{select(i);show(2)}
      add.className='toggle';add.onclick=()=>toggle(i);c.append(add)
    })
    all('[data-go="1"]').forEach(b=>b.addEventListener('click',()=>{saved=false;refresh()}))
    $('#list').onclick=()=>{saved=true;refresh();show(1)}
    $('#keep').onclick=()=>toggle(chosen)
    select(0)
  }
})
