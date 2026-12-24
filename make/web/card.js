siteKit.add({
  id:'card',name:'Ines and Obi',category:'Wedding',type:'Big Shoulders Stencil and Alegreya Sans',palette:['#ff5a47','#3b1046','#ffd61c'],images:[],fonts:['display','soft','warm','fat'],
  about:'Ines and Obi get married on Saturday 12 June 2027 on Ilha Figueira. How to get there, where to sleep and how to reply.',
  why:'Give people something to open. A card you unfold yourself feels like it was sent to you.',
  method:'Stand flat paper pieces on a floor sheet and let the lid pull them up. Use one light for everything, then let the visitor drag that light from the afternoon to midnight. The slider is the schedule, so reading the plan and playing with the card are the same thing.',
  tags:'wedding invitation invite marriage couple party celebration event rsvp reply schedule day map travel paper pop-up card craft cutout shadow lantern garden summer names',
  views:[
    ['The day','Open the card, then drag the sun. Shadows, sky and lanterns follow the hour and one sentence says what happens.'],
    ['Getting there','Unfold a paper map. Pick train, boat or car and the route draws itself with the times next to it.'],
    ['Reply','Write your own place card and pick a plate. After the reply the card stands on the long table.']
  ],
  html:`
<canvas id="table" aria-hidden="true"></canvas>
<header><button class="logo" data-go="0">Ines & Obi</button><nav><button data-tab data-go="0">The day</button><button data-tab data-go="1">Getting there</button><button data-tab data-go="2">Reply</button></nav></header>
<main>
<section data-view class="day">
 <h1 class="unseen" data-crop>Ines and Obi get married on Saturday 12 June 2027 on Ilha Figueira</h1>
 <div class="window" id="stage" tabindex="0" role="group" aria-label="A paper pop-up card. Enter opens and closes it. Left and right change the time, up and down fold the card."></div>
 <div class="strip"><p class="now"><strong id="clock"></strong><span id="line" aria-live="polite"></span></p>
  <div><input type="range" id="hour" min="14" max="24" step=".05" aria-label="Time of day"><div id="ticks" role="group" aria-label="The plan"></div></div>
  <div class="fold"><button class="solid" id="lid"></button><label>Open<input type="range" id="fold" min="0" max="100" aria-label="How far the card is open"></label></div></div>
</section>
<section data-view class="way" hidden>
 <div class="sheet"><h2>Three ways to the island.</h2><div class="tabs" id="ways" role="group" aria-label="How you travel"></div><ol id="legs" aria-live="polite"></ol>
  <dl><div><dt>Sleep</dt><dd>Casa Lua has 14 rooms. Say you are with Ines. The rest of us are in the school, in real beds.</dd></div><div><dt>Wear</dt><dd>Bright colours, and shoes that can stand wet grass.</dd></div><div><dt>Bring</dt><dd>A jumper for after dark. We have plenty of plates.</dd></div></dl></div>
 <div class="window" id="chart" tabindex="0" role="group" aria-label="A folded paper map. Left and right fold and unfold it."><button class="solid" id="unfold"></button></div>
</section>
<section data-view class="reply" hidden>
 <form class="sheet" id="form" novalidate><h2 id="ask">Write your place card.</h2>
  <div id="fields"><div><label class="field">Your name<input id="who" maxlength="22" autocomplete="name" aria-describedby="who-help"></label><p class="help" id="who-help" role="alert"></p></div>
  <div><fieldset><legend>What will you eat?</legend><div id="plates"></div></fieldset><p class="help" id="plate-help" role="alert"></p></div>
  <div class="pair"><fieldset><legend>Who is coming?</legend><div class="tabs" id="party"></div></fieldset>
  <div id="plus" hidden><label class="field">Their name<input id="other" maxlength="22" aria-describedby="other-help"></label><p class="help" id="other-help" role="alert"></p></div></div>
  <label class="field">A song that gets you up<input id="song" maxlength="40"></label><div class="end"><button class="solid send">Send your reply</button><div class="fine"><details><summary>Privacy</summary><p>Only Ines and Obi read the replies. They delete the list after the wedding.</p></details></div></div></div>
  <div id="done" hidden><p id="thanks" aria-live="polite"></p><p class="row"><button type="button" class="solid" id="seat">See your place</button><button type="button" class="line" id="change">Change it</button></p></div>
 </form>
 <div class="window"></div>
</section>
</main>`,
  css:`
body{--bar:clamp(56px,4.6vw,76px);--text:clamp(17px,1.32vw,22px);font:500 18px/1.3 "Alegreya Sans",sans-serif;letter-spacing:0;min-height:100svh}
#table{position:fixed;inset:0;width:100vw;height:100svh;z-index:-1}
header{height:var(--bar);padding:0 2.4vw;color:var(--on);background:var(--head)}
.logo,h2,#clock{font-family:"BS Stencil";font-weight:900;text-transform:uppercase}
.logo{font-size:clamp(28px,2.5vw,44px);line-height:1;min-height:44px}
nav button{font-weight:800;font-size:clamp(19px,1.35vw,23px)}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
section{min-height:calc(100svh - var(--bar))}
.window{position:relative;outline-offset:-6px}.window:focus-visible{outline:3px solid var(--on)}
.strip,.sheet{background:#fff;box-shadow:var(--dx) var(--dy) 0 #3b104633}
.day{display:grid;grid-template-rows:1fr auto;padding:0 2.4vw min(1.7vw,2.4svh)}
#stage,#chart{cursor:grab;touch-action:pan-y}#stage:active,#chart:active{cursor:grabbing}#stage.shut{touch-action:none}#stage{margin:0 -2.4vw}
.strip{display:grid;grid-template-columns:minmax(250px,1fr) 2.1fr 190px;gap:2.6vw;align-items:center;padding:14px 24px 12px}
.now{display:grid;gap:2px}#clock{font-size:clamp(32px,3vw,54px);line-height:.95}#line{font-size:var(--text);line-height:1.22;min-height:2.44em;text-wrap:balance}
[type=range]{appearance:none;display:block;width:100%;height:44px;margin:0;background:linear-gradient(var(--ink),var(--ink)) center/100% 4px no-repeat;cursor:grab}
[type=range]::-webkit-slider-thumb{appearance:none;width:24px;height:36px;background:#0f9a4e}
[type=range]::-moz-range-thumb{width:24px;height:36px;border:0;border-radius:0;background:#0f9a4e}
#hour{background:linear-gradient(90deg,#ffd21f 40%,#ff5a45 62%,#3b1046 72%) center/100% 8px no-repeat}
#hour::-webkit-slider-thumb{width:40px;height:40px;border-radius:50%;border:4px solid var(--ink);background:var(--sun)}
#hour::-moz-range-thumb{width:32px;height:32px;border-radius:50%;border:4px solid var(--ink);background:var(--sun)}
#ticks{position:relative;height:44px;margin:0 20px}
#ticks button{position:absolute;transform:translateX(-50%);min-height:44px;padding:0 6px;font-size:clamp(15px,1.12vw,19px);white-space:nowrap}
#ticks button:first-child{transform:translateX(-20px)}#ticks button:last-child{left:auto!important;right:-20px;transform:none}
#ticks [aria-pressed=true]{font-weight:800;text-decoration:underline 3px;text-underline-offset:5px}
.fold{display:grid;gap:4px}.fold label{display:flex;gap:12px;align-items:center}
.solid{background:var(--ink);color:#fff;font-weight:800;padding:.55em 1.1em;min-height:46px}
.line{font-weight:800;min-height:46px;text-decoration:underline;text-underline-offset:5px}
.way,.reply{display:grid;grid-template-columns:minmax(430px,41vw) 1fr;padding:0 0 min(1.7vw,2.4svh) 2.4vw}
.sheet{padding:min(2.4vw,3.4svh) min(2.8vw,4.4svh);align-self:center}
h2{font-size:min(4.7vw,8.4svh);line-height:.9;text-wrap:balance}
.tabs{display:flex;gap:6px}.tabs button{flex:1;min-height:46px;padding:0 12px;white-space:nowrap;border:2px solid var(--ink);font-weight:800}
.tabs [aria-pressed=true]{background:#0b7d3e;border-color:#0b7d3e;color:#fff}
.way .tabs{margin:min(1.6vw,2.4svh) 0 min(1.2vw,1.8svh)}
ol{list-style:none;padding:0;margin:0}li{display:grid;grid-template-columns:5.2em 1fr;gap:10px;padding:min(.42vw,.75svh) 0;font-size:var(--text);line-height:1.2}li b,dt{font-weight:800}
dl{border-top:3px solid;margin-top:min(1.1vw,1.7svh);padding-top:min(.9vw,1.3svh)}dl div{display:grid;grid-template-columns:4em 1fr;gap:10px;padding:min(.36vw,.6svh) 0;line-height:1.24;font-size:clamp(16px,1.2vw,20px)}
#unfold{position:absolute;right:2.4vw;bottom:0}
.field{display:grid;gap:4px}.field,legend,.help{font-weight:800;line-height:1.2}.field input{font-weight:500;font-size:20px;border:2px solid var(--ink);background:#fff;min-height:46px;padding:0 12px;width:100%;border-radius:0}
.field input:focus-visible{outline:3px solid #0b7d3e;outline-offset:1px}.field [aria-invalid=true]{border-color:#c0210c}
.help{color:#c0210c;font-size:16px;margin-top:4px}.help:empty{display:none}
fieldset{border:0;padding:0;margin:0;min-width:0}legend{padding:0;margin-bottom:4px}
#fields{display:grid;gap:min(1vw,1.6svh);margin-top:min(1.2vw,1.9svh)}
#plates{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#plates button{display:grid;justify-items:center;align-content:start;gap:4px;padding:6px 4px;border:2px solid #0000;font-size:16px;line-height:1.12}
#plates canvas{width:min(100%,15svh,136px)}#plates [aria-pressed=true]{border-color:var(--ink);font-weight:800}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}.end{display:flex;align-items:flex-start;gap:22px}.end .fine{flex:1}.end summary{min-height:48px}
#thanks{font-size:clamp(20px,1.7vw,28px);line-height:1.25;margin:18px 0 22px;max-width:26ch}#done .row{gap:18px}
@media(hover:hover){.solid:hover{background:#5a1d69}.tabs button:hover:not([aria-pressed=true]){background:#ffe25a}#plates button:hover{background:#eef6ff}}
@media(max-width:820px) and (orientation:portrait),(max-width:600px){
 body{--bar:56px;font-size:17px}header{padding:0 5vw}nav{gap:15px}nav button{font-size:16px}.logo{font-size:25px}
 section.day{padding:0}#stage{margin:0}.strip{grid-template-columns:1fr;gap:8px;padding:12px 5vw 10px;box-shadow:none}
 .now{grid-template-columns:auto 1fr;gap:14px;align-items:center}#clock{font-size:33px}#line{line-height:1.16;min-height:3.5em;display:grid;align-items:center}
 #ticks{height:auto;margin:0;display:flex;justify-content:space-between}#ticks button:nth-child(n){position:static;transform:none;padding:0 2px}
 .fold{grid-template-columns:auto 1fr;gap:18px;align-items:center}
 .way,.reply{display:flex;flex-direction:column-reverse;justify-content:flex-end;padding:0}.way .window,.reply .window{height:min(43svh,86vw);flex:none}
 .sheet{align-self:stretch;padding:18px 5vw 22px;box-shadow:none;flex:1}h2{font-size:min(10.4vw,7svh)}.way .tabs{margin:12px 0 8px}#unfold{right:5vw;bottom:10px}.pair{grid-template-columns:1fr}
}
@media(max-width:374px){header{padding:0 4vw}nav{gap:10px}nav button{font-size:15px}.logo{font-size:21px}#ticks button:nth-child(n){font-size:13px}}
@media(orientation:landscape) and (max-height:480px){.day{min-height:420px}.strip{padding:8px 16px;grid-template-columns:200px 1fr 150px}#line{font-size:15px}.way,.reply{grid-template-columns:minmax(360px,48vw) 1fr}.sheet{align-self:start}h2{font-size:32px}}`,
  setup:({$,all,show})=>{
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches
    const names='INES & OBI',C={table:'#ff5a47',lawn:'#16a34f',lime:'#a4d822',deep:'#06613d',lemon:'#ffd61c',coral:'#ff5442',plum:'#4b1257',sea:'#0b6fc6',sky:'#45b4f7'}
    // The plan of the day. Lines without a name have no button.
    const plan=[[14,'The boats come in. There is lemonade under the fig tree.','Boats'],[15.5,'Vows under the arch. Ten minutes, then you can clap.','Vows'],[16.75,'Cake. We know it is before dinner.','Cake'],[18.5,'Dinner at one long table. Look for the card with your name.','Dinner'],
      [20,'The sun goes down behind the arch. Everybody stops talking for a minute.'],[20.75,'Somebody lights the last lanterns.'],[21.5,'Dancing on the grass. Shoes are optional.','Dancing'],[23.4,'The last boat leaves at midnight. Obi will ring a bell.','Last boat']]
    // Hour, five sky rings from the middle out, then the sun, the sky and the ground as light, and how bright the lanterns are.
    const light=[
      [14,'bfeaff 90d9ff 5ec7fb 30aef3 158fe6',[1.32,1.27,1.16],[.38,.46,.62],[.27,.32,.26],0],
      [17,'cdeeff 9bddff 66cafa 36b0f1 178de3',[1.42,1.28,1.02],[.37,.43,.6],[.29,.32,.24],0],
      [19,'fff3a8 ffe26a b9e6ee 5fbdf0 2a8bdc',[1.9,1.36,.72],[.37,.4,.55],[.32,.27,.18],.2],
      [20.2,'ffe768 ffb03b ff6a4d c83f86 5b2f9a',[2.2,1.05,.36],[.33,.28,.5],[.28,.17,.15],.8],
      [20.95,'ff9650 ee4a6c a42c80 5c2486 2f1768',[0,0,0],[.22,.18,.42],[.14,.09,.14],1],
      [21.3,'c2457c 8a2f86 5d2688 3b1c74 22125a',[0,0,0],[.13,.11,.3],[.09,.07,.12],1],
      [22.5,'4a3a9c 392d8b 2b2377 1f1a62 15124c',[.09,.13,.33],[.09,.09,.27],[.05,.04,.09],1],
      [24,'3a3187 2d2776 221e65 191752 110f40',[.12,.18,.42],[.08,.08,.25],[.04,.04,.08],1]]
    const {sin,cos,PI}=Math,rad=PI/180,mix=(a,b,k)=>a+(b-a)*k,blend=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
    const rgb=h=>[0,2,4].map(i=>(parseInt(h.replace('#','').slice(i,i+2),16)/255)**2.2),css=v=>'rgb('+v.map(x=>Math.round(clamp(x)**.45*255))+')',rand=n=>{const x=sin(n*127.1+11.7)*43758.5;return x-Math.floor(x)},many=(n,f)=>Array.from({length:n},(_,i)=>f(i))
    const add=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>a.map(x=>x/Math.hypot(...a))

    // Scissors. They always cut the sheet c. One unit is about a centimetre, y goes up, 0 is the middle of the fold and shapes are SVG paths.
    let c
    const canvas=()=>document.createElement('canvas')
    const fill=(colour,d)=>{c.fillStyle=colour;c.fill(new Path2D(d))}
    const line=(colour,width,d)=>{c.strokeStyle=colour;c.lineWidth=width;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))}
    const oval=(colour,x,y,a,b=a)=>{c.fillStyle=colour;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()}
    const box=(colour,x,y,w,h)=>{c.fillStyle=colour;c.fillRect(x,y,w,h)},flood=colour=>box(colour,-99,-9,198,99)
    const pose=(x,y,s,turn,f)=>{c.save();c.translate(x,y);c.rotate(turn);c.scale(s,s);f();c.restore()}
    const hole=f=>{c.save();c.globalCompositeOperation='destination-out';f();c.restore()}
    const warm=(x,y,r)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffb45a');g.addColorStop(.3,'#9c5a26');g.addColorStop(1,'#000');return g}
    const loop=p=>'M'+p[0]+p.map((b,i)=>{const n=p.length,a=p[(i+n-1)%n],d=p[(i+1)%n],e=p[(i+2)%n];return 'C'+[...add(b,add(d,a,-1),1/6),...add(d,add(e,b,-1),-1/6),...d]}).join('')+'Z'
    const A='800 100px "Alegreya Sans"',H='400 100px Shrikhand'
    const word=(s,x,y,size,colour,{face='900 100px "BS Stencil"',stretch=1,left,space=0,back}={})=>{
      c.save();c.translate(x,y);c.scale(size/100,-size/100*stretch);c.font=face;c.lineJoin='round';c.lineWidth=17
      const parts=space?[...s]:[s],w=parts.map(p=>c.measureText(p).width+space),long=w.reduce((a,b)=>a+b)-space
      for(const under of back?[1,0]:[0]){let at=left?0:-long/2;c.strokeStyle=back;c.fillStyle=colour;parts.forEach((p,i)=>{c[under?'strokeText':'fillText'](p,at,0);at+=w[i]})}
      c.restore();return long*size/100
    }
    const fit=(s,width,o)=>width/word(s,0,-99,1,'#000',o)
    const FIG=loop([[-90,.5],[-52,.34],[-14,.72],[14,.4],[40,.96],[66,.46],[90,1.08],[114,.46],[140,.96],[166,.4],[194,.72],[232,.34]].map(([a,r])=>[cos(a*rad)*r,sin(a*rad)*r]))
    const fig=(colour,x,y,s,turn=0)=>pose(x,y,s,turn*rad,()=>fill(colour,FIG)),leaf=(colour,x,y,s,turn)=>pose(x,y,s,turn,()=>fill(colour,'M-1 0Q0 .62 1 0Q0-.62-1 0'))
    const bloom=(colour,x,y,s=.1)=>{many(6,i=>oval(colour,x+cos(i*1.047)*s,y+sin(i*1.047)*s,s*.78));oval(C.lemon,x,y,s*.62)}
    const spire=(x,y,h)=>pose(x,y,1,0,()=>fill(C.deep,`M-.05-.3V0C-.42 ${h*.12}-.24 ${h*.6} 0 ${h}C.24 ${h*.6} .42 ${h*.12} .05 0V-.3Z`))
    const trunk=(h,s)=>{c.save();c.scale(s,1);fill(C.plum,`M-.3 0C-.1 ${h*.3}-.24 ${h*.5}-.16 ${h}H.14C.1 ${h*.5} .12 ${h*.3} .36 0Z`);line(C.plum,.17,`M0 ${h*.62}Q.3 ${h*.86} .95 ${h*1.12}M-.05 ${h*.7}Q-.4 ${h*.9}-.9 ${h*1.16}`);c.restore()}
    const crown=(n,y,a,b,f)=>many(n,i=>{const t=i*2.4,r=Math.sqrt((i+.5)/n);f(cos(t)*r*a,y+sin(t)*r*b,i)})
    const hair=(colour,style)=>fill(colour,['M-.23 .92C-.22 1.13 .22 1.13 .23 .92C.2 .7 .12 .84 0 .86C-.12 .84-.2 .7-.23 .92','M-.19 .82C-.2 1.1 .2 1.1 .19 .82Q0 .94-.19 .82','M-.2 .78C-.22 1.12 .22 1.12 .2 .78Q-.05 .98-.2 .78','M-.19 .8C-.21 1.09 .21 1.09 .19 .8Q.05 .98-.19 .8M-.13 1.07C-.13 1.24 .13 1.24 .13 1.07C.13 .92-.13 .92-.13 1.07'][style])
    // Skin, hair, clothes, haircut, and which hand holds a glass.
    const people=[['#842','#213',C.coral,0],['#ea8','#931',C.lawn,3,1],['#532','#214',C.lemon,1],['#c85','#213',C.sky,2,-1],['#d96','#314','#fff',3,-1],['#531','#102',C.plum,1,1],['#fb9','#d62',C.lime,2],['#742','#eee',C.coral,0,1],['#b74','#214',C.sea,1],['#eb8','#521',C.lemon,2,-1],['#421','#102',C.lawn,0]]
    const guest=(x,y,s,[skin,h,cloth,style,g])=>pose(x,y,s,0,()=>{
      if(g){c.save();c.scale(g,1);line(cloth,.17,'M.26 .36Q.52 .34 .5 .66');oval(skin,.5,.72,.07);fill(C.lemon,'M.42 .98H.58L.5 .76Z');c.restore()}
      if(style===2)oval(h,0,.74,.25,.33);fill(cloth,'M-.38 0C-.4 .4-.3 .52 0 .54C.3 .52 .4 .4 .38 0Z');box(skin,-.075,.44,.15,.2);oval(skin,0,.79,.165,.2);hair(h,style)})
    const dancer=([skin,h,cloth,style],dress)=>{
      line(dress?skin:cloth,dress?.1:.19,'M-.08 .66Q-.2 .34-.34 .1M.08 .66Q.32 .5 .24 .3L.12 .1');line(C.plum,.11,'M-.36 .05H-.24M.08 .05H.2')
      line(skin,.1,dress?'M.12 1.1Q.44 1.08 .58 .96M-.12 1.1Q-.4 1.16-.48 .9':'M.12 1.1Q.44 1.12 .5 1.52M-.12 1.1Q-.42 1.14-.46 1.5')
      fill(cloth,dress?'M-.17 1.18Q0 1.24 .17 1.18Q.1 .95 .17 .86C.34 .66 .52 .52 .6 .4Q.4 .3 .24 .38Q.02 .26-.16 .36Q-.3 .26-.46 .4C-.36 .6-.2 .7-.14 .88Q-.1 1-.17 1.18':'M-.2 .62V1.1Q-.18 1.2 0 1.2Q.18 1.2 .2 1.1V.62Z')
      c.translate(.02,.56);if(style===2)oval(h,-.04,.74,.22,.28);oval(skin,0,.79,.15,.18);c.scale(.92,1);hair(h,style)}

    const el=$('#table'),gl=el.getContext('webgl2',{antialias:true,alpha:false}),sharp=gl?.getExtension('EXT_texture_filter_anisotropic'),me={name:'',other:'',plate:-1,two:false,sent:false}
    let sheets=[],P={}
    // A sheet of paper: its size, a drawing and maybe a second drawing with the light it gives.
    const sheet=(w,h,draw,o={})=>{const s={w,h,draw,c:canvas(),r:P.tall?92:108,...o};sheets.push(s);return s}
    function paint(s,k,draw,r){c=k.getContext('2d');k.width=Math.ceil(s.w*r);k.height=Math.ceil(s.h*r);c.setTransform(k.width/s.w,0,0,-k.height/s.h,k.width/2,k.height);draw()}
    function cut(s){paint(s,s.c,s.draw,s.r);if(gl){s.tex=load(s.c,s.tex);if(s.glow){const k=canvas();paint(s,k,()=>{flood('#000');s.glow()},s.fine||s.r/2);s.lit=load(k,s.lit)}}}
    function load(k,t=gl.createTexture()){
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,k);gl.generateMipmap(gl.TEXTURE_2D);return t
    }

    // The map: three ways, each a few curves. The last stretch is always by boat.
    const MW=12.8,MH=10.4,city=[-3.6,3.05],quay=[.35,4.5],isle=[3.75,6.6],small=[[2,4.4,2.7,5.5],[3,6.2,...isle]],ways=[
      {name:'Train',colour:C.coral,stop:[2,.78,2.62],path:[[-2.9,4.5,-1.7,4.2],[-.6,3.9,...quay],...small],legs:[['10.12 am','Train from Almar Central. Sit on the right for the sea.'],['11.47 am','Porto Vela. The harbour is six minutes on foot.'],['12.30 pm','The small boat, 25 minutes. It goes twice an hour.'],['12.55 pm','You are here. Take off your shoes.']]},
      {name:'Boat',colour:C.lemon,stop:[2,3.9,1.6],path:[[-3.5,1.3,-2.2,1.2],[1.8,1,3.5,2.25],[5.2,3.5,...isle]],legs:[['10.45 am','The slow boat from the city pier in Almar. No changes.'],['12.00 pm','Coffee on deck. Look left for dolphins, look right for Obi\'s uncle.'],['1.25 pm','You are here. Somebody will carry your bag.']]},
      {name:'Car',colour:C.plum,stop:[3,.78,2.62],path:[[-4.6,6,-3,7],[-1.2,8.1,-.6,6.1],[-.3,4.9,...quay],...small],legs:[['10.00 am','Drive from Almar. The hill road is slower and much better.'],['11.50 am','Park behind the fish market in Porto Vela. Free until Monday.'],['12.30 pm','The small boat, 25 minutes. The island has no cars.'],['12.55 pm','You are here. Leave the keys in your pocket.']]}]
    for(const w of ways){let a=city;w.track=[a];for(const [x,y,...b] of w.path){many(30,i=>{const s=(i+1)/30;w.track.push(blend(blend(a,[x,y],s),blend([x,y],b,s),s))});a=b}}
    // Three plates.
    const food=[
      ['Sea bream, lemon, potatoes',()=>{fill('#7fd0ff','M-1.15 0C-.6 .62 .35 .55 .72 .06L1.18 .42L1.1-.42L.72-.06C.35-.5-.6-.6-1.15 0');oval(C.plum,-.78,.08,.07);line('#3f9fdc',.05,'M-.35 .26q.14-.26 0-.52M-.05 .26q.14-.26 0-.52M.25 .26q.14-.26 0-.52');for(const [x,y] of [[-.4,.86],[.1,.98]]){oval(C.lemon,x,y,.24);oval('#fff4b0',x,y,.16)}for(const [x,y] of [[-.3,-.86],[.1,-.98],[.5,-.8]])oval('#f0b23a',x,y,.2,.16);leaf(C.lawn,.72,.74,.3,.6)}],
      ['Fig and aubergine tart',()=>{oval('#e89b3a',0,0,1.08);oval('#ffd98a',0,0,.88);crown(9,0,.72,.72,(x,y)=>{oval(C.plum,x,y,.25);oval('#ff7a6a',x,y,.16);oval('#ffd6b8',x,y,.06)});for(const a of [.4,2.3,4.4])leaf(C.lawn,cos(a)*.52,sin(a)*.52,.24,a)}],
      ['Roast chicken, green beans',()=>{fill('#d9772a','M-1 .1C-1 .85 .1 .9 .3 .2Q.5 .05 .86-.04L.8-.26Q.4-.2 .16-.24C-.3-.62-.98-.5-1 .1');oval('#fff',.95,-.02,.13);oval('#fff',.9,-.24,.13);oval('#eb9a4a',-.42,.3,.28,.18);many(6,i=>line(i%2?C.lawn:'#59b52a',.12,`M${-.55+i*.1} ${-.72-i*.05}Q${i*.1} ${-.98+i*.04} ${.55+i*.06} ${-.66-i*.06}`));oval(C.coral,.5,.68,.19);oval(C.coral,.12,.86,.19)}]]
    const dish=()=>{c.translate(0,1.7);oval('#fff',0,0,1.66);oval('#cfe3f3',0,0,1.3);oval('#f7fbff',0,0,1.23)}

    // Print and cut everything. The card is wide on a wide screen and tall on a phone.
    function press(){
      if(gl)for(const s of sheets){gl.deleteTexture(s.tex);gl.deleteTexture(s.lit)}
      sheets=[];const tall=P.tall=innerWidth<innerHeight*.9,W=P.W=tall?8.6:16.4,D=P.D=7.7,k=P.k=W/16.4,q=tall?.8:1.12,slim=tall?.66:1
      const AW=P.AW=W*(tall?.86:.7),gap=AW*.26,post=AW/2-.2,TW=W*(tall?.8:.66),TH=P.TH=.92,seats=tall?7:10
      P.FX=W/2-(tall?1.9:2.6);P.tab=sheet(.5,.5,()=>flood('#fff'),{r:16})
      const radii=[1.75,2.95,4.2,5.5].map(r=>r*q);P.rings=many(5,i=>{const r=radii[i],w=i<4?Math.min(W,r*2+.9):W;return sheet(w,i<4?Math.min(D,r*1.1+1.3):D,()=>{flood('#fff');if(i)hole(()=>oval('#000',0,.75,radii[i-1],radii[i-1]*1.08))},{r:44,fine:80,glow:i>1&&(()=>many(40,n=>{const x=(rand(n+i*50)-.5)*w,y=1.6+rand(n+i*50+9)*D;if(Math.hypot(x,(y-.75)/1.08)>radii[i-1]+.1)pose(x,y,.05+rand(n*3+i)*.09,0,()=>fill('#fff','M-1 0Q-.2 .2 0 1Q.2 .2 1 0Q.2-.2 0-1Q-.2-.2-1 0'))}))})})
      P.sun=sheet(2.2,2.2,()=>oval(C.lemon,0,1.1,1.02),{glow:()=>oval('#ff9d2e',0,1.1,1.02)})
      const face=(a,b)=>()=>{oval(a,0,.75,.66);oval(b,-.2,.9,.14);oval(b,.2,.55,.2);oval(b,.24,1.02,.08)};P.moon=sheet(1.5,1.5,face('#fffbe8','#ece2c4'),{glow:face('#cfcaae','#a8a288')})
      P.cloud=sheet(2.7,1.2,()=>fill('#fff','M-1.1 .05H1.1C1.4 .05 1.4 .47 1.1 .5C1 .62 .8 .62 .7 .55C.62 1.24-.34 1.24-.36 .74C-.6 .9-1 .8-1 .47C-1.36 .47-1.36 .05-1.1 .05'))
      P.bird=sheet(1,.6,()=>fill(C.plum,'M-.46 .4C-.3 .56-.1 .46 0 .18C.1 .46 .3 .56 .46 .4C.28 .4 .12 .28 0 .04C-.12 .28-.28 .4-.46 .4'))
      P.sea=sheet(W*.7,1.1,()=>{fill(C.sea,`M${-W} 0V.95`+many(W*2,()=>'q.5 .28 1 0').join('')+'V0Z');many(24,i=>line('#4aa7ef',.045,`M${(rand(i)-.5)*W*.7} ${.1+rand(i+40)*.66}q.12 .1 .24 0t.24 0`))})
      const ports=colour=>{for(const x of [-.32,-.08,.16])oval(colour,x,.56,.065)},ship=()=>{fill(C.coral,'M-.78 .42H.8Q.7 .08 .5 .06H-.55Q-.72 .1-.78 .42');box('#fff',-.45,.4,.8,.32);ports(C.sea);box(C.lemon,-.2,.7,.2,.3);line(C.plum,.025,'M.4 .42V1.2');fill(C.coral,'M.4 1.2L.74 1.09L.4 .98Z')}
      P.boat=sheet(1.7,1.3,ship,{glow:()=>{ports('#ffc861');oval('#ffd98a',.4,1.2,.05)}})
      const homes=[[-5,.7,1.5],[-4.3,.62,2],[-3.7,.5,1.62],[3.8,.5,1.36],[4.4,.66,1.72],[5.1,.6,1.42]],panes=(colour,p)=>{for(const [x,w,h] of homes)many(4,i=>{if(rand(x*9+i)<=p)box(colour,x*k+(i%2*2-1)*w*.22-.06,h+.12-(i>>1)*.5,.12,.24)})}
      P.town=sheet(W,3.4,()=>{fill(C.lawn,`M${-W} 0V2.2C${-6*k} 2.3 ${-4*k} 1.5 ${-2.2*k} .6V0ZM${W} 0V1.9C${6*k} 2 ${4*k} 1.3 ${2.5*k} .55V0Z`);for(const [x,w,h] of homes){box('#fff',x*k-w/2,.5,w,h);fill(C.coral,`M${x*k-w/2-.08} ${.5+h}h${w+.16}L${x*k} ${.86+h}Z`)}box('#fff',-5.7*k-.2,.6,.4,2.35);fill(C.plum,`M${-5.7*k-.26} 2.95h.52l-.26 .43Z`);panes(C.plum,1)},{glow:()=>{panes('#ffbe4d',.75);box('#ffbe4d',-5.7*k-.08,2.5,.16,.28)}})
      P.hill=sheet(W,3.7,()=>{for(const [x,y,h] of [[-7.4,1.3,2.2],[-3.3,.86,1.7],[-2.7,.7,1.25],[2.5,.62,1.4],[3.1,.8,1.95],[7.5,1.2,2.3]])spire(x*k,y,h);fill(C.lime,`M${-W} 0V1.7C${-6*k} 1.75 ${-4*k} 1.2 ${-1.7*k} .52Q0 .2 ${1.8*k} .5C${4*k} 1.1 ${6*k} 1.5 ${W} 1.5V0Z`);line('#7fbf12',.05,many(4,i=>`M${-W/2} ${1.3-i*.33}Q${-5*k} ${1.32-i*.34} ${-2.2*k} ${.42-i*.15}`).join(''))})
      P.figA=sheet(4.6,5.4,()=>{trunk(2.9,1);crown(26,3.85,1.72*slim,1.18,(x,y,i)=>fig(i%3?C.deep:'#0b7a48',x,y,.62,rand(i)*360))})
      P.figB=sheet(4.4,5.2,()=>{crown(17,3.75,1.5*slim,1.05,(x,y,i)=>{const t=rand(i+70)*360;fig(i%4===1?C.lime:C.lawn,x,y,.56,t);hole(()=>pose(x,y,1,t*rad,()=>line('#000',.03,'M0-.2V.42')))});crown(9,3.4,1.4*slim,.9,(x,y)=>{oval(C.plum,x,y,.13,.16);line(C.plum,.05,`M${x} ${y+.12}v.12`)})})
      P.lemons=sheet(4.2,5.2,()=>{trunk(2.7,.86);crown(92,3.7,1.62*slim,1.2,(x,y,i)=>leaf([C.lawn,C.deep,C.lime,C.lawn][i%4],x,y,.4,rand(i)*6.3));crown(13,3.6,1.42*slim,1,(x,y,i)=>pose(x,y,1,rand(i+5)*2,()=>{oval(C.lemon,0,0,.2,.155);oval(C.lemon,.19,0,.06,.05)}))})
      P.arch=sheet(AW+.3,3.3,()=>{
        box('#fff',-AW/2,0,AW,3.1);box('#fff',-AW/2-.1,2.98,AW+.2,.2)
        hole(()=>{const g=gap,x=(gap+.3+post)/2,r=(post-gap-.52)/2;fill('#000',`M${-g} 0V1.6C${-g} 2.5 ${-g*.55} 2.78 0 2.78C${g*.55} 2.78 ${g} 2.5 ${g} 1.6V0Z`);for(const s of [-1,1]){oval('#000',s*x,1.75,r,Math.min(1,r*1.1));box('#000',s*x-r,0,r*2,1.75);many(6,a=>leaf('#000',s*(gap+.15)+cos(a*1.047)*.13,2.62+sin(a*1.047)*.13,.1,a*1.047))}})})
      const NW=tall?8.1:11.2,big={space:7,stretch:tall?1.3:.95},title=(colour,o)=>word(names,0,.1,fit(names,NW,big),colour,{...big,...o})
      P.title=sheet(NW+.3,2.1,()=>title(C.lemon,{back:C.plum}),{glow:()=>title('#ffa51e')})
      // Lanterns on three cords, candles on the table and paper bags on the grass. Each of them is a lamp.
      const hang=[],cord=(a,b,y,n,from)=>{const at=s=>[mix(a,b,s),y-1.44*s*(1-s)];many(n,i=>hang.push([...at((i+.5)/n),(i+from)%4]));return 'M'+many(25,i=>at(i/24)).join('L')},cords=cord(-gap+.05,gap-.05,1.12,tall?3:5,0)+cord(-post+.1,-gap-.2,1.15,2,1)+cord(gap+.2,post-.1,1.15,2,2)
      const lantern=([x,y,n],colour)=>{if(n%3===0)oval(colour,x,y-.21,n?.26:.21,n?.18:.21);else fill(colour,n===1?`M${x-.14} ${y}h.28q.05-.25 0-.5h-.28q-.05 .25 0 .5`:`M${x} ${y}l.23-.24l-.23-.27l-.23 .27Z`)}
      P.strings=sheet(AW,1.25,()=>{line(C.plum,.035,cords);for(const l of hang)lantern(l,[C.lemon,C.coral,'#fff',C.lime][l[2]]);hole(()=>line('#000',.02,hang.map(([x,y])=>`M${x-.1} ${y-.17}h.2M${x-.1} ${y-.32}h.2`).join('')))},{glow:()=>{for(const l of hang)lantern(l,['#ffb52e','#ff6a3a','#ffd48a','#e6cf3a'][l[2]])}})
      const bag='M-.24 0L-.27 .62l.09-.08l.09 .08l.09-.08l.09 .08l.09-.08l.09 .08L.24 0Z';P.bag=sheet(.6,.66,()=>fill('#fff',bag),{glow:()=>fill(warm(0,.18,1.5),bag)});P.bags=tall?[-1.65,1.65]:[-2.3,2.3]
      P.halo=sheet(2,2,()=>flood('#fff'),{r:64,glow:()=>flood(warm(0,1,1))})
      P.pair=sheet(2,1.3,()=>[4,5].forEach((n,i)=>guest(i*.82-.41,0,1.05,people[n].slice(0,4))))
      P.guests=sheet(TW,1.2,()=>many(seats,i=>guest((i+.5)/seats*TW-TW/2,0,.92,people[(i+(tall?1:0))%11])))
      const n=Math.round(TW/.42),step=TW/n;P.cloth=sheet(TW,TH,()=>{fill('#fff',`M${-TW/2} ${TH}V.2`+many(n,()=>`q${step/2}-.36 ${step} 0`).join('')+`V${TH}Z`);hole(()=>many(n,i=>oval('#000',(i+.5)*step-TW/2,.26,.045)));box(C.coral,-TW/2,.45,TW,.07)})
      P.board=sheet(TW,.8,()=>{flood('#fff');box(C.lemon,-TW/2,.3,TW,.2);many(seats*2,i=>oval([C.sky,C.coral][(i>>1)%2],((i>>1)+.5)/seats*TW-TW/2,i%2?.16:.64,.17,.13))},{r:70})
      const spots=many(seats+1,i=>(i-seats/2)/seats*TW*.94),flames=spots.filter((x,i)=>i%4===0)
      P.spread=sheet(TW,1.2,()=>spots.forEach((x,i)=>pose(x,0,1,0,[
        ()=>{box('#fff',-.045,0,.09,.56);oval(C.lemon,0,.69,.05,.11)},()=>{fill(C.deep,'M-.1 0V.44L-.04 .54V.74H.04V.54L.1 .44V0Z');box('#fff',-.1,.14,.2,.16)},
        ()=>{fill(C.sky,'M-.3 .22Q0-.12 .3 .22Z');for(const [x,y] of [[-.16,.27],[.02,.3],[.17,.26],[-.06,.42]])oval(C.lemon,x,y,.11,.09)},()=>{box(C.coral,-.1,0,.2,.3);[[-.18,.56],[.16,.6],[0,.76]].forEach(([x,y],j)=>{line(C.lawn,.03,`M0 .28L${x} ${y}`);bloom(['#fff',C.coral,'#fff'][j],x,y,.07)})}][i%4])),{glow:()=>{for(const x of flames)oval('#ffd27a',x,.69,.06,.13)}})
      P.cake=sheet(1.6,1.75,()=>{[[.7,0,.42],[.52,.42,.4],[.34,.82,.36]].forEach(([r,y,h],i)=>{box(i%2?'#fff':C.coral,-r,y,r*2,h);for(let x=-r+.09;x<r-.02;x+=.173)oval(i%2?C.coral:'#fff',x,y+h-.02,.075)});for(const x of [-.14,0,.14])oval(C.plum,x,1.27,.08);line(C.lawn,.03,'M0 1.32Q.04 1.45 .12 1.52')})
      P.chairs=sheet(TW,1.2,()=>many(seats,i=>{const x=(i+.5)/seats*TW-TW/2-.27;for(const [a,b,w,h] of [[0,0,.09,1.2],[.45,0,.09,1.2],[0,.42,.54,.1],[0,.98,.54,.2],[0,.72,.54,.1]])box(C.coral,x+a,b,w,h)}))
      P.dance=(tall?[3,5,4,2]:[9,8,4,5,3,2,6]).map((n,i)=>sheet(1.5,1.9,()=>dancer(people[n],i%2===0)))
      P.near=sheet(tall?2.4:3,1.4,()=>{const w=tall?1.2:1.5;for(const [x,y,s,t,g] of [[.2,.2,.62,20,0],[1.05,.12,.5,-30,1],[.62,.62,.46,4,2],[1.6,.06,.34,-50,0]])fig([C.deep,C.lime,C.lawn][g],x-w,y,s*(tall?.8:1),t);for(const [x,y,g] of [[1.95,.4,0],[1.35,.72,1],[.18,1.02,1],[2.3,.2,1]]){const X=x*(tall?.85:1)-w;line(C.deep,.04,`M${X} 0V${y}`);bloom(g?C.coral:'#fff',X,y)}})
      P.lawn=sheet(W,D,()=>{flood(C.lawn);fill(C.lime,`M-1.5 0C-1.2 ${D*.4}-.7 ${D*.5}-.8 ${D}H.8C.7 ${D*.5} 1.2 ${D*.4} 1.5 0Z`);many(80,i=>oval([C.coral,C.lemon,'#fff',C.lime][i%4],(rand(i)-.5)*W*.96,rand(i+200)*D,.05,.035));const day=tall?'12 JUNE 2027':'SATURDAY 12 JUNE 2027',o={space:5,stretch:1.5};word(day,0,.4,fit(day,tall?5.6:8.9,o),'#fff',o)})
      P.cover=sheet(W,D,()=>{
        flood(C.plum);for(const s of [-1,1])for(const [g,x,y,z,t] of [[C.lawn,.42,.8,1.35,30],[C.lime,.33,.92,.8,-24],[C.lawn,.44,.2,1.2,140],[C.coral,.34,.09,.66,160]])fig(g,s*W*x,D*y,z,s*t)
        const o={space:6};word(names,0,D*.45,fit(names,W*(tall?.86:.64),o),C.lemon,o);word('Saturday 12 June 2027',0,D*.45-1,tall?.72:.86,'#fff',{face:A});word('Lift here',0,.34,.6,'#fff',{face:A});fill('#fff','M-.22 .96H.22L0 1.28Z')})
      // Your own card, for the reply and for the long table.
      const card=(s,who)=>()=>{flood('#fff');line(C.lawn,.07,'M-2.35 .24H2.35');fig(C.lawn,-2.2,2.36,.42,150);fig(C.lime,2.24,2.3,.36,210);const t=me[who]||s;word(t,0,.96,Math.min(1.25,fit(t,4.4,{face:H})),me[who]?C.plum:'#77638a',{face:H})}
      P.mine=sheet(5.2,2.7,card('Your name','name'));P.theirs=sheet(5.2,2.7,card('Their name','other'))
      P.flap=sheet(MW/4,MH,()=>{flood(C.plum);word('MAP',0,7,fit('MAP',2.3,{space:5}),C.lemon,{space:5});pose(0,3.7,1.35,0,ship);word('Ilha Figueira',0,1.4,.56,'#fff',{face:A})})
      P.chart=sheet(MW,MH,()=>{
        flood('#4fb9f6');many(80,i=>line('#8dd4fb',.04,`M${(rand(i+3)-.5)*MW} ${rand(i+90)*MH}q.1 .08 .2 0t.2 0`))
        for(const [colour,d] of [['#fff',.24],[C.lime,0]])fill(colour,loop([[-9,-2],[-9,13],...[[.2,12],[1.3,9.2],[.3,7.6],[1.05,5.9],[.75,4.2],[-.5,3.4],[-2.2,3.1],[-3.5,2.2],[-4.9,1.9],[-6,-1]].map(([x,y])=>[x+d,y-d])]))
        for(const [x,y,s] of [[-5,8.5,1.1],[-3.4,9.1,.8],[-1.4,9,1],[-5.6,6,.7]])pose(x,y,s,0,()=>fill(C.lawn,'M-1-.5Q-.2 .2 0 .6Q.2 .2 1-.5Z'))
        for(const [x,y,h] of [[-2.7,5.4,.7],[-2.3,5.6,.95],[-1.9,5.4,.7],[-5.2,4.6,.8],[.1,8.2,.8]])spire(x,y,h)
        for(const [colour,s] of [['#fff',1.18],[C.lawn,1]])pose(4.85,7.1,s,0,()=>fill(colour,loop([[-.95,-.5],[-.55,1.1],[.45,1.4],[.95,.2],[.55,-1],[-.35,-1.3]])))
        pose(4.9,6.7,1,0,()=>{trunk(.6,.45);for(const [x,y,t] of [[-.26,.85,20],[.28,.9,-30],[0,1.2,0]])fig(C.deep,x,y,.38,t)})
        const w=ways[way],n=Math.max(2,Math.round(w.track.length*S.drawn)),d='M'+w.track.slice(0,n).join('L');line('#fff',.32,d);line(w.colour,.18,d);for(const [x,y] of [city,quay,isle]){oval(C.plum,x,y,.23);oval('#fff',x,y,.11)}
        for(const [s,x,y,z] of [['ALMAR',-6.1,2.78,.74],['PORTO VELA',.75,3.3,.64],['ILHA FIGUEIRA',1.9,9.1,.74]])word(s,x,y,z,C.plum,{left:1,space:4})
        ;[[0,-6.1,2.2],w.stop,[w.path.length,1.92,8.4]].forEach(([j,x,y],i)=>{if(n>=j*30)word(w.legs.at(i>1?-1:i)[0],x,y,.58,C.plum,{face:A,left:1})})
      },{r:tall?64:80})
      const wheels=(...list)=>{for(const x of list){oval('#213',x,.18,.17);oval('#fff',x,.18,.07)}}
      P.rides=[sheet(2.3,1.05,()=>{fill(C.coral,'M-1.08 .16V.9H.8Q1.08 .8 1.08 .4V.16Z');for(const x of [-.9,-.45,0,.45])box('#fff',x,.46,.32,.26);wheels(-.72,-.32,.36,.76)}),P.boat,sheet(1.7,.95,()=>{fill(C.plum,'M-.78 .18V.5H-.5Q-.4 .88-.1 .88H.15Q.42 .86 .5 .5L.78 .44V.18Z');box('#bfe6ff',-.34,.52,.28,.24);box('#bfe6ff',.02,.52,.3,.24);wheels(-.44,.46)})]
      P.plate=sheet(3.4,3.4,dish,{r:80});P.meals=food.map(([,f])=>sheet(2.7,2.7,()=>{c.translate(0,1.35);f()},{r:80}))
      P.fork=sheet(.8,3.3,()=>fill(C.lemon,'M-.28 3.15V2.2Q-.28 1.86-.08 1.84V.1H.08V1.84Q.28 1.86 .28 2.2V3.15H.19V2.36H.09V3.15H-.05V2.36H-.15V3.15Z'));P.knife=sheet(.8,3.3,()=>fill(C.lemon,'M-.08 .1H.08V1.5H.12C.26 2 .26 2.9-.1 3.1V1.5H-.08Z'))
      P.napkin=sheet(2.4,3.6,()=>{flood(C.sky);line('#fff',.07,'M-1.02 .18H1.02V3.42H-1.02Z')},{r:50})
      P.glass=sheet(1.1,2.3,()=>{fill('#fff','M-.46 2.2H.46C.5 1.5 .36 1.2 .07 1.12V.2L.4 .06H-.4L-.07 .2V1.12C-.36 1.2-.5 1.5-.46 2.2');fill(C.lemon,'M-.38 1.86H.38C.36 1.5 .26 1.3 0 1.24C-.26 1.3-.36 1.5-.38 1.86')})
      P.lamps=[...hang.map(([x,y])=>[x,y+1.05,3.16,1]),...flames.map(x=>[x,TH+.75,4.42,.5]),...P.bags.map(x=>[x,.35,6.05,.45])];sheets.forEach(cut)
    }

    // What you see: the hour, how open the card is, the map, and how close you look.
    const S={hour:still?20.05:15,open:still?1:.05,map:still?1:0,drawn:0,close:0}
    let screen=0,way=0,beat=0,peek=[0,0],moving=false,quick=0,view={},size=[0,0],scale=1
    const angle=()=>mix(1.5,101,S.open)*rad,during=(a,b)=>Math.min(ease((S.hour-a)/.35),1-ease((S.hour-b)/.35)),dancing=()=>during(21.15,23.05)
    const row=(list,h)=>{let i=0;while(i<list.length-2&&h>=list[i+1][0])i++;return [list[i],list[i+1],clamp((h-list[i][0])/(list[i+1][0]-list[i][0]))]}
    function lightNow(){
      const h=screen?Math.min(S.hour,20.05):S.hour,[a,b,s]=row(light,h),v=n=>blend(a[n],b[n],s),[f,g,q]=row(h>21.1?[[21.1,-.75,.42,.62],[24,-.2,.8,.62]]:[[14,-.62,.78,.62],[16.5,-.12,.86,.7],[18.5,.5,.6,.72],[20.2,.86,.24,.5],[21,.95,.06,.34]],h)
      return {rings:a[1].split(' ').map((x,i)=>blend(rgb(x),rgb(b[1].split(' ')[i]),s)),sun:v(2),air:v(3),land:v(4),lamps:mix(a[5],b[5],s)*(screen?1:ease((S.open-.35)/.4)),L:unit(blend(f.slice(1),g.slice(1),q))}
    }
    // Every piece is a corner and two edges. A standing piece keeps the same angle as the lid, so the card folds flat.
    function scene(l){
      const out=[],a=angle(),{W,D,k,TH,tall}=P,h=S.hour,put=(s,O,U,V,o={})=>{out.push({s,O,U,V,...o})}
      const stand=(s,d,x=0,t=0,o={})=>{if(o.up<.01)return;const z=o.k||1,w=s.w*z*(o.flip||1),b=o.up===undefined?a:mix(.03,a,o.up);put(s,[x-w/2,t*sin(a)+.012,d+t*cos(a)],[w,0,0],[0,s.h*z*sin(b),s.h*z*cos(b)],{thin:.42,...o})}
      put(P.tab,[-300,-.03,80],[600,0,0],[0,0,-600],{table:1,tint:rgb(C.table)})
      if(screen===0){
        const s=clamp((h-14)/6.2),m=ease((h-21)/3),big={k:tall?1:1.12},on={lit:l.lamps}
        put(P.lawn,[-W/2,0,D],[W,0,0],[0,0,-D]);P.rings.forEach((r,i)=>stand(r,i*.13,0,0,{tint:l.rings[i],own:.3*l.lamps+.12,lit:l.lamps*ease((h-20.6)/1.5)}));put(P.tab,[-W/2,D*sin(a),.53+D*cos(a)],[W,0,0],[0,0,-.5],{tint:l.rings[1]})
        if(S.open<.7)put(P.cover,[-W/2,D*sin(a)+cos(a)*.04,D*cos(a)-sin(a)*.04],[W,0,0],[0,-D*sin(a),-D*cos(a)])
        if(h<21.4)stand(P.sun,.58,mix(-4.6*k,.3,s**1.35),mix(4.75,.52,s**2.3)+.4*sin(s*3.14)-Math.max(0,h-20.2)*2.6,{lit:.35+.5*ease((h-18)/2),thin:.8})
        if(h>20.9)stand(P.moon,.58,mix(-6.8,tall?.6:-2.7,m)*k,mix(1.2,5.7,m),{lit:.75*ease(h-21)})
        for(const [x,y,z] of [[-5.8,5.5,1],[5.5,5.65,.9],[1.1,5,.55]])stand(P.cloud,.72,x*k*(tall?.78:1)+mix(-.5,.5,(h-14)/10),y,{k:z})
        if(h<20.8)[[2.6,6.1,.75],[3.5,6.5,.55],[4.1,6.05,.42]].forEach(([x,y,z],i)=>stand(P.bird,.64,(x-(h-14)*.7+sin(h*2+i)*.3)*k,y+sin(h*3+i*2)*.12,{k:z}))
        stand(P.sea,.8);stand(P.boat,.9,mix(-7.4*k,-1.8*k,ease((h-14)/.9))+ease((h-23.4)/.6)*3.6*k,.74,{...on,k:.72});stand(P.town,1,0,0,on);stand(P.hill,1.2)
        stand(P.figA,1.42,-P.FX,0,big);stand(P.figB,1.68,.12-P.FX,0,big);stand(P.lemons,1.5,P.FX,0,big);stand(P.arch,2.78);stand(P.title,2.8,0,3.1,{lit:.8*ease((h-20.3)/.9)});stand(P.strings,3.02,0,1.3,on)
        for(const x of [-.32,.32])put(P.tab,[P.AW*x-.25,2.7*sin(a),2.78+2.7*cos(a)],[.5,0,0],[0,0,-2.2])
        stand(P.pair,3.5,0,.72,{up:during(14.9,16.35)});stand(P.guests,3.78,0,.62,{up:during(18.05,21)});stand(P.cloth,4.05);stand(P.cloth,4.85)
        put(P.board,[-P.board.w/2,TH*sin(a)+.012,4.85+TH*cos(a)],[P.board.w,0,0],[0,0,-.8]);stand(P.spread,4.4,0,TH,on);stand(P.cake,4.55,0,TH,{up:during(16.4,18.1)})
        stand(P.chairs,5.2);P.dance.forEach((s,i)=>stand(s,5.5+i%2*.3,(i-(P.dance.length-1)/2)*(tall?1.62:1.44),(i+beat)%2*.08,{up:dancing(),flip:(i+beat)%2?1:-1,own:.2}))
        for(const x of P.bags)stand(P.bag,5.95,x,0,on);for(const s of [-1,1])stand(P.near,6.15,s*(W-P.near.w)/2,0,{flip:-s})
        if(me.sent)for(const [x,s] of [[.53,P.mine],...(me.two?[[-.53,P.theirs]]:[])])put(s,[x-.52,TH*sin(a)+.02,4.74+TH*cos(a)],[1.04,0,0],[0,.54*sin(a+.25),.54*cos(a+.25)],{thin:.3})
      }
      // The map is folded in half twice. The first turn opens the front, the second one the right half.
      if(screen===1){
        const w=MW/4,e=S.map,b=PI*clamp(1-e*2),f=PI*clamp(2-e*2),z=.13*clamp(e*4-3),lift=[0,3*b,b+f,f];let x=w*(-.5-1.5*e),y=.02
        ;[z,b-z,b+f+z,f-z].forEach((t,i)=>{const X=w*cos(t),Y=w*sin(t),q=y+lift[i]*.01;put(P.chart,[x,q,MH/2],[X,Y,0],[0,0,-MH],{part:[i/4,1/4],thin:.3});x+=X;y+=Y;if(i===1&&b)put(P.flap,[x+.02*sin(t),q+Y-.02*cos(t),MH/2],[-X,-Y,0],[0,0,-MH])})
        if(e>.95){const p=ways[way].track,j=Math.round((p.length-1)*S.drawn),[x,y]=p[j],s=way===1||j>p.length-61?P.boat:P.rides[way],f=x/w+2,i=Math.floor(f);put(s,[x*cos(z)-s.w*.4,(i%2?1+i-f:f-i)*w*sin(z),MH/2-y+.1],[s.w*.8,0,0],[0,s.h*.75,-s.h*.24],{thin:.3,lit:l.lamps*.5})}
      }
      if(screen===2){
        const lay=(s,x,y,z)=>put(s,[x-s.w/2,y,z],[s.w,0,0],[0,0,-s.h]),tent=(s,x,z,k)=>{for(const d of [-1,1])put(d<0?s:P.tab,[x-2.6*k,0,z-(d+1)*.86*k],[5.2*k,0,0],[0,2.56*k,d*.86*k],{thin:.35})}
        lay(P.napkin,-3.8,0,4.6);lay(P.plate,0,.04,4.6);lay(P.fork,-3.7,.05,4.5);lay(P.knife,2.6,.02,4.5);if(me.plate>=0)lay(P.meals[me.plate],0,.14,4.25)
        put(P.glass,[3,0,.7],[1.1,0,0],[0,2.2,-.5],{thin:.5});tent(P.mine,me.two?-2.3:-.2,.1,me.two?.8:1);if(me.two)tent(P.theirs,1.4,-.5,.62)
      }
      return out
    }

    // Two passes with small programs: first the shadows as the sun sees them, then the colours.
    const vertex='#version 300 es\nin vec2 a;uniform vec3 O,U,V;uniform vec2 part;uniform mat4 P;out vec2 t;out vec3 p;void main(){t=vec2(part.x+a.x*part.y,a.y);p=O+U*a.x+V*a.y;gl_Position=P*vec4(p,1);}'
    const dark='#version 300 es\nprecision mediump float;in vec2 t;in vec3 p;uniform sampler2D map;void main(){if(texture(map,t).a<.5)discard;}'
    const bright=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
in vec2 t;in vec3 p;out vec4 o;uniform sampler2D map,glow,D,grain;uniform sampler2DShadow S;uniform mat4 Q;uniform vec4 lamp[16];uniform int taps;
uniform vec3 N,L,sun,air,land,eye,tint,under;uniform vec2 size,along;uniform float lit,lamps,thin,span,own,far,halo;
const mat2 G=mat2(-.7374,-.6755,.6755,-.7374);
float shade(vec3 w,float s){
 vec3 q=(Q*vec4(w,1)).xyz*.5+.5;vec2 e=abs(q.xy-.5),d=vec2(cos(s),sin(s));float z=0.,n=0.,k=0.;int m=min(taps,14);if(max(e.x,e.y)>.498)return 1.;
 for(int i=0;i<m;i++){d=G*d;float h=textureLod(D,q.xy+d*pow(float(i)/float(m),1.6)*.044,0.).r;if(h<min(q.z-.0006,.9999)){z+=h;n+=1.;}}
 if(n<.5)return 1.;if(n>float(m)-.5)return 0.;
 float r=clamp((q.z-z/n)*span,.0007,.04)/sqrt(float(taps));for(int i=0;i<taps;i++){d=G*d;k+=textureLod(S,vec3(q.xy+d*sqrt(float(i)+.5)*r,q.z-.0004),0.);}
 return k/float(taps);}
void main(){
 vec4 c=texture(map,t),f=texture(grain,t*size*.13),h=texture(grain,t.yx*size.yx*vec2(.045,.29));float a=clamp((c.a-.5)/max(fwidth(c.a),.004)+.5,0.,1.),cut=0.;vec3 z=vec3(0);bool day=sun.x+sun.z>.01;
 if(day)cut=clamp(c.a-texture(map,t+along).a,0.,1.);if(lit>0.)z=pow(texture(glow,t).rgb,vec3(2.2))*lit;if(halo>0.){o=vec4(z,1);return;}if(a<.02)discard;
 vec3 v=eye-p,n=N*sign(dot(N,v)),col=dot(N,v)<0.?under:pow(c.rgb/max(c.a,.01),vec3(2.2))*tint,u=normalize(cross(abs(n.y)>.9?vec3(0,0,1):vec3(0,1,0),n));n=normalize(n+.1*(f.x-.5)*u+.1*(f.y-.5)*cross(n,u));
 float spin=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),face=dot(n,L),s=day&&max(face,thin)>0.?shade(p+N*sign(dot(N,L))*.045+L*.02,6.283*spin):0.;
 vec3 l=mix(land,air,n.y*.5+.5)+sun*s*(max(face,0.)+max(-face,0.)*thin*col+cut*.35);
 float g=0.;for(int i=0;i<16&&lamps>.01;i++){vec3 d=lamp[i].xyz-p;float r=dot(d,d);g+=lamps*lamp[i].w*(.35+.65*abs(dot(n,d)/sqrt(r+.01)))/(.25+r*(.8+r*1.5));}l+=g*vec3(1.,.5,.16);z+=g*vec3(.06,.024,.006);
 z+=col*((.95+.05*f.z+.05*h.w)*l+own);if(far>0.)z*=1.-.3*smoothstep(9.,30.,length(p));z=mix(z,.72+.28*(1.-exp((.72-z)/.28)),step(.72,z));
 o=vec4(pow(max(z,0.),vec3(.4545))+(spin-.5)/255.,a);}`
    const program=f=>{
      const p=gl.createProgram(),u={p};for(const [t,s] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}
      gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return u
    }
    const SM=1536;let first,second,frame,blank
    function start(){
      first=program(dark);second=program(bright);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
      const map=gl.createTexture(),use=(n,t)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t)};use(2,map);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SM,SM,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);use(3,map)
      many(4,n=>{const s=gl.createSampler(),f=n===2?gl.NEAREST:gl.LINEAR;for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,n<2?gl.LINEAR_MIPMAP_LINEAR:f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,n>2?gl.COMPARE_REF_TO_TEXTURE:gl.NONE],...(sharp&&n<2?[[sharp.TEXTURE_MAX_ANISOTROPY_EXT,4]]:[])])gl.samplerParameteri(s,k,v);gl.bindSampler(n,s)})
      use(4,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(262144).map((_,i)=>rand(i*.37+3)*255));gl.generateMipmap(gl.TEXTURE_2D)
      frame=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,map,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
      blank=load(canvas());gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.blendFunc(gl.ONE,gl.ONE)
    }
    if(gl){start();el.addEventListener('webglcontextlost',e=>e.preventDefault());el.addEventListener('webglcontextrestored',()=>{start();press();wake()})}
    const look=(e,at)=>{const z=unit(add(e,at,-1)),x=unit(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]}
    const times=(a,b)=>many(16,i=>{const n=i&12,r=i&3;return a[r]*b[n]+a[r+4]*b[n+1]+a[r+8]*b[n+2]+a[r+12]*b[n+3]})
    const spot=(m,[x,y,z])=>{const w=m[3]*x+m[7]*y+m[11]*z+m[15];return [(m[0]*x+m[4]*y+m[8]*z+m[12])/w,(m[1]*x+m[5]*y+m[9]*z+m[13])/w]}
    const free=()=>{const b=all('[data-view]')[screen].querySelector('.window').getBoundingClientRect();return {left:b.left,top:b.top+scrollY,width:b.width,height:Math.min(b.height,el.clientHeight-b.top-scrollY)-(screen===1?54:0)}}
    // Move the camera until the paper fits the free part of the page, then put it in the middle of that part.
    function aim(){
      const b=free(),w=innerWidth,h=el.clientHeight,high=b.height,o=ease(S.open),{W,D,TH}=P,y=D*sin(angle()),z=D*cos(angle())
      const up=([mix(60,P.tall?27:21.5,o),60,40][screen]-peek[1]*3)*rad,round=peek[0]*(screen?3:7)*rad,at=[[0,D*.42*o,D*mix(.5,.42,o)],[0,0,0],[0,.8,2]][screen]
      const edge=[[[-W/2,0,D],[W/2,0,D],[-W/2,0,0],[W/2,0,0],[-W/2,y,z],[W/2,y,z]],[[-MW/2,0,-MH/2],[MW/2,0,-MH/2],[-MW/2,0,MH/2],[MW/2,0,MH/2]],[[-5.2,0,4.8],[4.2,0,4.8],[-4.6,2.7,-.8],[4.2,2.7,-.8]]][screen]
      const f=1/Math.tan(13*rad),cam=(dist,sx=0,sy=0)=>{const e=add(at,[sin(round)*cos(up),sin(up),cos(round)*cos(up)],dist),n=dist*.3,q=dist+500;return {eye:e,m:times([f*high/w,0,0,0,0,f*high/h,0,0,-sx,-sy,(q+n)/(n-q),-1,0,0,2*q*n/(n-q),0],look(e,at))}}
      let near=6,away=140,q;for(let i=0;i<18;i++){const d=(near+away)/2,s=edge.map(p=>spot(cam(d).m,p)),x=s.map(p=>p[0]),y=s.map(p=>p[1]);q=[Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)];if((q[1]-q[0])*w/2>b.width*.95||(q[3]-q[2])*h/2>high*(screen===1?.9:.95))near=d;else away=d}
      let d=away,m=[(q[0]+q[1])/2,(q[2]+q[3])/2];if(S.close&&!screen){const g=ease(S.close);d=mix(away,8.5,g);m=blend(m,spot(cam(d).m,[me.two?0:.53,TH+.2,4.7]),g)}
      view={...cam(d,(b.left+b.width/2)/w*2-1-m[0],1-(b.top+high/2)/h*2-m[1]),low:P.tall&&w<=820?h-b.top-high-(screen===1?54:0):0}
    }
    const send=(u,all)=>{for(const n in all){const v=all[n];gl[Array.isArray(v)?'uniform'+v.length+'fv':'uniform1f'](u[n],v)}}
    function draw(){
      const l=lightNow(),w=innerWidth,h=el.clientHeight,d=Math.min(2,devicePixelRatio||1,Math.sqrt(3.4e6/(w*h)))*(moving?scale:1),wood=rgb(C.table).map((x,i)=>{const g=(l.air[i]+l.sun[i]*l.L[1])*(screen?1:.72);return x*(g>.72?1-.28*Math.exp((.72-g)/.28):g)})
      document.body.style.cssText=`background:${css(wood)};--head:${S.close?css(wood):'none'};--on:${dot(wood,[.213,.715,.072])>.187?'#1d0524':'#fff'};--dx:${(-l.L[0]*16).toFixed(1)}px;--dy:${(6+l.L[1]*8).toFixed(1)}px;--sun:${S.hour<20.9?C.lemon:'#fff'}`
      l.wood=wood;if(!gl)return plain(l)
      const cw=Math.round(w*d),ch=Math.round(h*d);if(size[0]!==cw||size[1]!==ch){el.width=cw;el.height=ch;size=[cw,ch]}
      aim();const mid=[0,screen?.6:2.6,screen?.5:3.4],r=[Math.hypot(P.W/2,P.D/2,P.D/2),8.6,7.4][screen],Q=times([1/r,0,0,0,0,1/r,0,0,0,0,-.04,0,0,0,-1.4,1],look(add(mid,l.L,24),mid)),a=angle(),lamps=screen?[]:P.lamps
      const pass=(u,list)=>{for(const {s,O,U,V,part=[0,1],...x} of list)if(u===second||!x.table){
        send(u,{O,U,V,part})
        if(u===second){
          const lu=Math.hypot(...U),lv=Math.hypot(...V);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,s.lit||blank)
          send(u,{N:unit(cross(U,V)).map(n=>n*(x.flip||1)),size:[lu,lv],along:[dot(l.L,U)*.03/lu/lu,dot(l.L,V)*.03/lv/lv],tint:x.tint||[1,1,1],under:x.up===undefined?[.7,.72,.76]:rgb(C.lawn),lit:(x.lit||0)*1.25,own:x.own||0,thin:x.thin||0,far:x.table||0,halo:x.halo||0})
        }
        gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,s.tex);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}
      const list=scene(l)
      gl.useProgram(first.p);gl.uniformMatrix4fv(first.P,false,Q);gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.viewport(0,0,SM,SM);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);gl.clear(gl.DEPTH_BUFFER_BIT);pass(first,list)
      gl.useProgram(second.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cw,ch);gl.disable(gl.POLYGON_OFFSET_FILL);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.clearColor(...wood.map(x=>x**.45),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,view.low*d|0,cw,ch)
      ;['map','glow','D','S','grain'].forEach((n,i)=>gl.uniform1i(second[n],i));gl.uniformMatrix4fv(second.P,false,view.m);gl.uniformMatrix4fv(second.Q,false,Q);gl.uniform1i(second.taps,moving?9:26)
      gl.uniform4fv(second.lamp,many(16,i=>{const [x,t,z,g]=lamps[i]||[0,-90,0,0];return [x,t*sin(a),z+t*cos(a),g]}).flat())
      send(second,{L:l.L,sun:l.sun,air:l.air,land:l.land,eye:view.eye,lamps:l.lamps,span:2.1/r});pass(second,list.reverse())
      if(l.lamps<.05)return
      gl.enable(gl.BLEND);gl.depthMask(false);pass(second,lamps.map(([x,t,z,g])=>{const q=.6+g*.6;return {s:P.halo,O:[x-q,(t-q)*sin(a),z+.06+(t-q)*cos(a)],U:[q*2,0,0],V:[0,q*2*sin(a),q*2*cos(a)],lit:l.lamps*.5,halo:1}}));gl.depthMask(true);gl.disable(gl.BLEND)
    }
    // Without WebGL the same pieces are laid on top of each other, seen from the front.
    function plain(l){
      const b=free(),x=el.getContext('2d'),t=canvas();el.width=innerWidth;el.height=el.clientHeight;x.fillStyle=css(l.wood);x.fillRect(0,0,9999,9999)
      const lay=(i,X,Y,w)=>x.drawImage(i,b.left+b.width*X,b.top+b.height*Y,b.width*w,b.width*w*i.height/i.width)
      if(screen===1)return lay(P.chart.c,.06,.08,.88)
      if(screen===2){lay(P.mine.c,.1,.08,.46);if(me.two)lay(P.theirs.c,.6,.14,.3);lay(P.plate.c,.32,.5,.34);if(me.plate>=0)lay(P.meals[me.plate].c,.36,.535,.26);return}
      const u=Math.min(b.width/(P.W+1),b.height/9.4),y=b.top+b.height-2.3*u;x.fillStyle=C.lawn;x.fillRect(innerWidth/2-P.W*u/2,y-u*.4,P.W*u,u*2.6)
      for(const {s,O,U,V,tint,table} of scene(l)){if(table||V[1]<.1)continue;let i=s.c;if(tint){t.width=i.width;t.height=i.height;c=t.getContext('2d');c.drawImage(i,0,0);c.globalCompositeOperation='source-in';box(css(tint),0,0,t.width,t.height);i=t}x.drawImage(i,innerWidth/2+O[0]*u,y-(O[1]+V[1])*u*.92+O[2]*u*.36,U[0]*u,V[1]*u*.92)}
    }

    // Draw only while something changes.
    let goals={},asked=0,rest=0,last=0,late=0,busy=false,held=null,said='',seen=still
    const wake=()=>{asked||=requestAnimationFrame(tick)},stir=()=>{quick=performance.now()+160;wake()}
    function go(what,to,ms=900,then){if(still){S[what]=to;if(what==='drawn')cut(P.chart);then?.();words()}else goals[what]={from:S[what],to,t:0,ms,then};wake()}
    function tick(now){
      const dt=busy?Math.min(400,now-last):16;asked=0;last=now;if(document.hidden||!P.W)return
      if(dt>45&&++late%4===0)scale=Math.max(.45,scale*.8)
      for(const [n,g] of Object.entries(goals)){g.t+=dt;const s=clamp(g.t/g.ms);S[n]=mix(g.from,g.to,s<.5?4*s*s*s:1-(2-2*s)**3/2);if(n==='drawn')cut(P.chart);if(s===1){delete goals[n];g.then?.()}}
      busy=Object.keys(goals).length>0;moving=!still&&(busy||now<quick);words();draw();clearTimeout(rest)
      if(busy)wake();else if(moving)rest=setTimeout(wake,200);else if(!still&&!screen&&S.open>.9&&dancing()>.5)rest=setTimeout(()=>{beat++;wake()},340)
    }
    const clock=t=>{const m=Math.round(t*12)*5,h=Math.floor(m/60);return h===24?'Midnight':h%12+'.'+String(m%60).padStart(2,'0')+' pm'}
    function words(){
      const past=plan.filter(p=>p[0]<=S.hour+.001),shut=S.open<.35,text=shut?'You are invited. Lift the cover and look inside.':past.at(-1)[1],named=past.filter(p=>p[2]).at(-1)[2]
      $('#clock').textContent=shut?'12 June':clock(S.hour);if(text!==said)$('#line').textContent=said=text
      $('#hour').value=S.hour;$('#hour').setAttribute('aria-valuetext',clock(S.hour)+'. '+past.at(-1)[1]);$('#fold').value=S.open*100
      for(const b of all('#ticks button'))b.setAttribute('aria-pressed',String(!shut&&b.textContent===named))
      $('#lid').textContent=shut?'Open the card':'Close the card';$('#stage').classList.toggle('shut',shut);$('#unfold').textContent=S.map>.5?'Fold the map':'Unfold the map'
    }
    // The first time the card opens, the sun runs through the afternoon by itself.
    const back=()=>{if(S.close||goals.close)go('close',0,700)}
    const lift=(to,ms)=>{back();go('open',to?1:.05,ms||(to?1900:1300),()=>{if(to&&!seen){seen=true;go('hour',20.05,3600)}})}
    const set=(what,v,a=0,b=1)=>{delete goals[what];back();S[what]=clamp(v,a,b);words();stir()}
    const time=v=>{seen=true;if(S.open<.35&&!goals.open)go('open',1,1500);set('hour',v,14,24)}
    const button=(to,label,run)=>{const b=document.createElement('button');b.type='button';b.append(label);b.onclick=run;$(to).append(b);return b},mark=(list,n)=>all(list+' button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
    for(const [h,,name] of plan)if(name)button('#ticks',name,()=>{seen=true;back();if(S.open<.9)go('open',1,1500);go('hour',Math.min(h+.45,23.75),1300)}).style.left=(h-14)*10+'%'
    $('#lid').onclick=()=>lift(S.open<.35);$('#hour').oninput=e=>time(+e.target.value);$('#fold').oninput=e=>set('open',e.target.value/100,.03)
    const stage=$('#stage'),chart=$('#chart')
    for(const area of [stage,chart]){
      area.addEventListener('pointerdown',e=>{if(e.target===area){held={x:e.clientX,y:e.clientY,...S,way:''};area.setPointerCapture(e.pointerId);back()}})
      area.addEventListener('pointermove',e=>{
        if(!held){if(!still&&e.pointerType==='mouse'){peek=[1-e.clientX/innerWidth*2,1-e.clientY/innerHeight*2];stir()}return}
        const dx=e.clientX-held.x,dy=e.clientY-held.y;if(!held.way){if(Math.hypot(dx,dy)<6)return;held.way=area===chart?'map':S.open>.35&&Math.abs(dx)>Math.abs(dy)?'hour':'open'}
        if(held.way==='map')set('map',held.map+dx/chart.clientWidth*1.4);else if(held.way==='hour')time(held.hour+dx/innerWidth*(P.tall?11:13));else set('open',held.open-dy/stage.clientHeight*1.6,.03)
      })
      for(const n of ['pointerup','pointercancel'])area.addEventListener(n,()=>{const h=held;held=null;if(!h)return;if(area===chart)go('map',+(S.map>.5),500);else if(h.way==='open')lift(S.open>(h.open<.35?.22:.7),700);else if(!h.way&&h.open<.35)lift(true)})
      area.addEventListener('keydown',e=>{
        const n={ArrowRight:1,ArrowLeft:-1,ArrowUp:2,ArrowDown:-2,Enter:3,' ':3}[e.key];if(!n||e.target!==area)return;e.preventDefault()
        if(area===chart)go('map',n===3?+(S.map<.5):+(n>0),700);else if(n===3)lift(S.open<.35);else if(n%2)time(S.hour+n*.25);else set('open',S.open+n*.04,.03)
      })
    }

    function choose(i){way=i;mark('#ways',i);$('#legs').innerHTML=ways[i].legs.map(([t,s])=>`<li><b>${t}</b><span>${s}</span></li>`).join('');S.drawn=0;if(P.chart)go('drawn',1,1800)}
    ways.forEach((w,i)=>button('#ways',w.name,()=>{if(S.map<.9)go('map',1,1000);choose(i)}));$('#unfold').onclick=()=>go('map',+(S.map<.5),1400)
    food.forEach(([name,f],i)=>{const k=canvas();paint({w:3.4,h:3.4},k,()=>{dish();f()},80);button('#plates',name,()=>{me.plate=i;$('#plate-help').textContent='';mark('#plates',i);wake()}).prepend(k)})
    const party=n=>{me.two=!!n;$('#plus').hidden=!n;mark('#party',n);wake()};['Just me','Two of us'].forEach((s,i)=>button('#party',s,()=>party(i)))
    const tell=(id,text)=>{$(`#${id}-help`).textContent=text;$('#'+id)?.setAttribute('aria-invalid',String(!!text))}
    for(const [id,key,s] of [['who','name','mine'],['other','other','theirs']])$('#'+id).oninput=e=>{me[key]=e.target.value.trim();if(me[key])tell(id,'');cut(P[s]);wake()}
    $('#form').onsubmit=e=>{
      e.preventDefault();const wrong=[[!me.name,'who','Write your name so we can seat you.','#who'],[me.plate<0,'plate','Pick a plate.','#plates button'],[me.two&&!me.other,'other','Tell us who is coming with you.','#other']]
      for(const [bad,id,text] of wrong)tell(id,bad?text:'');const stop=wrong.find(w=>w[0]);if(stop){$(stop[3]).focus();return}
      const song=$('#song').value.trim();me.sent=true;$('#ask').textContent='Your card is on the table.';$('#thanks').textContent=`Thank you, ${me.name}${me.two?' and '+me.other:''}. ${food[me.plate][0]}${me.two?' for two':''}${song?', and we will play '+song:''}.`
      $('#fields').hidden=true;$('#done').hidden=false;$('#seat').focus();wake()
    }
    $('#change').onclick=()=>{$('#ask').textContent='Write your place card.';$('#fields').hidden=false;$('#done').hidden=true;$('#who').focus()}
    $('#seat').onclick=()=>{seen=true;S.open=1;S.hour=19.4;show(0);go('close',1,1500)}

    mark('#plates',-1);party(0);choose(0)
    const turn=()=>{const n=+document.body.dataset.screen||0;if(n===screen)return;screen=n;if(n){delete goals.close;S.close=0}if(n===1&&!still){S.map=S.drawn=0;cut(P.chart);go('map',1,1800,()=>go('drawn',1,1800))}words();wake()}
    addEventListener('resize',()=>{if(P.W&&P.tall!==innerWidth<innerHeight*.9)press();wake()});document.addEventListener('visibilitychange',wake)
    Promise.all(['900 40px "BS Stencil"',A,H].map(f=>document.fonts.load(f))).catch(()=>0).then(()=>{S.drawn=+still;press();words();wake();turn();new MutationObserver(turn).observe(document.body,{attributes:true,attributeFilter:['data-screen']});if(!still&&!screen)go('open',.17,900,()=>go('open',.05,600))})
  }
})
