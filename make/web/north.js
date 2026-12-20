siteKit.add({
 id:'north',name:'North Works',category:'Portfolio',type:'Geist Bold and Big Shoulders Stencil',fonts:['display'],palette:['#fcf9ee','#201a21','#ee432c'],
 images:['bird','crane','music'],
 why:'Let people browse an illustrator’s portfolio by picture or by project name.',
 method:'Make the grid feel like a stack of physical prints. Repeat one index number and project name in the list and detail view. Keep a quiet page behind the large artwork.',
 tags:'illustration studio creative agency designer portfolio graphic branding poster collage typographic case study art',
 views:[
   ['Pinboard','Overlap three prints at different angles. Each opens a corresponding project.'],
   ['Work list','Turn the same set into a compact name and medium index with small previews.'],
   ['Case study','Show the selected print with a short note about its craft. Let the visitor advance without closing the detail.']
 ],
 html:`
<header><button data-go="0" class="logo">NW<span>✳</span></button>
<nav><button data-tab data-go="0">Wall</button><button data-tab data-go="1">Index</button><button data-tab data-go="2">Project</button></nav></header>
<main>
<section data-view class="wall">
 <h1>North<i>Works</i></h1>
 <div class="pins">
 <button><img src="@bird" alt="Kingfisher, a bright screenprint of a bird catching a fish"><span>01 &nbsp; Kingfisher</span></button>
 <button><img src="@crane" alt="Paper Moon, a crane over a red mountain"><span>02 &nbsp; Paper Moon</span></button>
 <button><img src="@music" alt="Afterbeat, lettering around a vinyl record"><span>03 &nbsp; Afterbeat</span></button>
 </div>
 <div class="foot row space"><span>Independent illustration<br>and motion studio</span><span class="mono">Selected work<br>01 — 03</span></div>
</section>
<section data-view hidden class="index"><h2>Project index</h2><div id="projects"></div></section>
<section data-view hidden class="detail">
 <figure id="art"></figure>
 <div class="copy"><div class="mono" id="material"></div><h2 id="title"></h2><p id="notes"></p>
 <div class="row space"><button data-go="1">← All projects</button><button id="next">Next work ↗</button></div></div>
</section>
</main>`,
 css:`
body{background-color:var(--paper);background-image:radial-gradient(#39292523 .68px,transparent .86px);background-size:13px 13px}
header{width:91%;margin:auto;height:clamp(69px,6.45vw,98px);border-bottom:2px solid var(--ink)}
.logo{font-size:clamp(26px,2.8vw,54px);letter-spacing:-.113em;font-weight:850;line-height:1}
.logo span{color:var(--accent);font-size:.68em;margin-left:.26em;vertical-align:top}
nav button{font-size:clamp(15px,1.3vw,25px);font-weight:630;letter-spacing:-.04em}
.wall{position:relative;min-height:max(49.8vw,calc(100svh - clamp(69px,6.45vw,98px)));isolation:isolate;overflow:hidden}
h1{font-size:15.9vw;letter-spacing:-.068em;font-weight:780;line-height:1;text-align:center;margin-top:1vw}
h1 i{font:italic 400 1.16em/.86 Georgia;letter-spacing:-.092em;color:var(--accent)}
.pins button{position:absolute;width:32.8%;top:39%;left:6%;padding:.75vw .75vw .58vw;background:white;box-shadow:.4vw 1.35vw 2.5vw #2a111e40;border:1px solid #22141c23;transform:rotate(-12deg);transition:scale .25s,translate .25s;text-align:left}
.pins button:nth-child(2){left:33%;transform:rotate(6deg);top:31%;z-index:2}
.pins button:nth-child(3){left:62%;top:41%;transform:rotate(-6deg)}
.pins button:hover,.pins button:focus-visible{z-index:4;scale:1.075;translate:0 -12px}
.pins img{width:100%}
.pins span{display:block;font:510 clamp(11px,.91vw,16px) "Geist Mono";margin-top:.55vw}
.foot{position:absolute;bottom:4%;left:4.5%;right:4.5%;font-size:clamp(16px,1.6vw,26px);font-weight:580;line-height:1.14;letter-spacing:-.04em}
.foot span+span{text-align:right;line-height:1.4}
.index{width:91%;margin:4.1vw auto}
h2{font-size:clamp(55px,7.9vw,155px);letter-spacing:-.081em;line-height:1.04;font-weight:610}
#projects{margin-top:2.8vw}
#projects button{width:100%;display:grid;grid-template-columns:7% 41% 25% 20% 7%;text-align:left;border-block-start:1px solid;align-items:center;padding:1vw 0}
#projects b{font:730 4.53vw/1 "BS Stencil";text-transform:uppercase;letter-spacing:-.01em}
#projects img{width:100%;height:9.33vw}
#projects em{font:350 3vw Geist;text-align:right}
#projects button:hover{color:var(--accent)}
.detail{display:grid;grid-template-columns:1.5fr 1fr;align-items:center;gap:5vw;padding:4vw 5vw;min-height:calc(100svh - 100px)}
.detail figure{padding:2vw;background:white;box-shadow:1vw 2.4vw 5.4vw #2717212b;transform:rotate(-4deg)}
.detail h2{font:720 8vw/.98 "BS Stencil";letter-spacing:-.026em;text-transform:uppercase;margin:2vw 0}
.detail p{font-size:clamp(17px,1.53vw,26px);max-width:30ch}
.detail button{font-weight:620}
.detail .row{margin-top:5vw;padding-top:1.6vw;border-top:1px solid}
.detail button:hover{color:var(--accent)}
@media(max-width:720px){
 .wall{min-height:max(630px,calc(100svh - 69px))}
 h1{font-size:16.1vw;margin-top:9vw}
 .pins button{width:min(65vw,35svh);top:20%;left:9%;padding:7px}
 .pins button:nth-child(2){left:29%;top:37%}
 .pins button:nth-child(3){left:12%;top:57%;z-index:3}
 .pins button:hover,.pins button:focus-visible{z-index:5}
 .foot{bottom:3%}
 .index{margin:46px auto}
 h2{font-size:13vw}
 #projects{margin-top:36px}
 #projects button{grid-template-columns:10% 49% 33% 8%;padding:24px 0}
 #projects img{height:20vw;grid-column:3;grid-row:1/3}#projects em{grid-column:4;grid-row:1/3;font-size:5.3vw}
 #projects b{font-size:8.42vw}#projects small{grid-column:2;grid-row:2;font-size:10px}
 .detail{display:block;padding:46px 7%}.detail figure{margin-bottom:46px}
 .detail h2{font-size:18vw;margin:21px 0}.detail .row{margin-top:35px;padding-top:17px}
}
`,
 setup:({$,all,show})=>{
   const projects=[
    ['Kingfisher','Screenprint','Three ink colours separate as the bird dives. The beak leads the eye to a single fish.'],
    ['Paper Moon','Paper theatre','The crane passes between the paper planes. The near branches move faster than the distant mountains.'],
    ['Afterbeat','Record sleeve','A second impression trails each letter. The needle and record give the lettering a rhythm to follow.']
   ]
   const pins=all('.pins button')
   let index=0
   function select(i){
     index=i
     $('#art').replaceChildren(pins[i].querySelector('img').cloneNode())
     $('#material').textContent='0'+(i+1)+' / '+projects[i][1]
     $('#title').textContent=projects[i][0]
     $('#notes').textContent=projects[i][2]
   }
   pins.forEach((b,i)=>{
     const link=document.createElement('button')
     link.innerHTML='<span class="mono">0'+(i+1)+'</span><b>'+projects[i][0]+'</b><small class="mono">'+projects[i][1]+'</small>'
     const arr=document.createElement('em');arr.textContent='↗'
     link.append(b.querySelector('img').cloneNode(),arr)
     $('#projects').append(link)
     link.onclick=b.onclick=()=>{select(i);show(2)}
   })
   $('#next').onclick=()=>select((index+1)%pins.length)
   select(0)
 }
})
