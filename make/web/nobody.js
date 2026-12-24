siteKit.add({
  id:'nobody',name:'Nobody',category:'Fashion',type:'Archivo Condensed and Geist',palette:['#dfe4df','#17181c','#e2330d'],images:[],fonts:['tall'],
  about:'Clothes cut for nobody in particular. Watch them walk, change their colours and check the coat length for your height.',
  why:'Show clothes in motion. A walk tells you more about a coat than a flat picture does.',
  method:'Keep one figure in the middle and move the world past it. Give each word of the headline its own colour and its own outfit. Let the outfit change exactly at the colour line, so a visitor can stop halfway and compare two looks.',
  tags:'fashion clothing clothes apparel lookbook runway coat outfit style shop boutique label brand streetwear model walk scroll character portfolio',
  views:[
    ['The walk','Move the world, not the model. Walk, run or stop, and change the outfit at the colour line.'],
    ['One look','Take pieces off and change their colours on the figure. Keep the total next to it.'],
    ['Length','Ask for a height and mark the hip, knee and ankle on the drawing. Say where the hem ends in a sentence.']
  ],
  html:`
<header><button class="logo" data-go="0">Nobody</button><nav><button data-tab data-go="0">Walk</button><button data-tab data-go="1">Look</button><button data-tab data-go="2">Length</button></nav></header>
<main>
<section data-view class="walk" id="stage" tabindex="0" aria-label="Clothes walking past a headline. Use the left and right arrow keys to walk.">
 <h1 class="unseen">Nobody wears it better</h1>
 <div class="world" id="world" data-crop aria-hidden="true"></div>
 <canvas id="walker" aria-hidden="true"></canvas>
 <div class="foot"><div class="label"><p><strong id="lookName"></strong><span id="lookPrice"></span></p><button class="solid" id="open">See the pieces</button></div>
  <div class="pace" id="pace" role="group" aria-label="Pace"><button>Stand</button><button>Walk</button><button>Run</button></div></div>
</section>
<section data-view class="look" hidden>
 <div class="rail" id="rail"><span class="word" id="behind" data-art aria-hidden="true"></span><canvas id="doll" aria-hidden="true"></canvas></div>
 <div class="pieces"><div class="tabs" id="looks" role="group" aria-label="Outfit"></div><h2 id="title"></h2><div id="list"></div><p id="sum" aria-live="polite"></p></div>
</section>
<section data-view class="fit" hidden>
 <div class="ask"><h2>Cut for nobody in particular.</h2>
  <label class="tall" for="height">Your height <output id="cm"></output><input id="height" type="range" min="145" max="200" value="168"></label>
  <div class="tabs" id="cuts" role="group" aria-label="Coat length"><button>Short</button><button>Regular</button><button>Long</button></div>
  <p id="ends" aria-live="polite"></p></div>
 <div class="ruler" id="ruler"><canvas id="hang" aria-hidden="true"></canvas><div id="marks"></div></div>
</section>
</main>`,
  css:`
body{--bar:clamp(58px,5vw,84px)}
header{height:var(--bar);padding:0 3vw;background:var(--paper);position:relative;z-index:4}
.logo{font:900 clamp(32px,3.2vw,56px)/1 "Archivo Tall";text-transform:uppercase;letter-spacing:-.01em;min-height:44px}
nav button{font-weight:600}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
h2,.word{font-family:"Archivo Tall";font-weight:900;text-transform:uppercase;letter-spacing:-.01em}
.walk{position:relative;height:calc(100svh - var(--bar));min-height:420px;overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.walk:active{cursor:grabbing}.walk:focus-visible{outline:4px solid var(--ink);outline-offset:-4px}
.world{position:absolute;inset:0 auto 0 0;display:flex;will-change:transform}
.zone{position:relative;flex:none;height:100%;background:var(--bg);overflow:hidden}
.zone:after{content:"";position:absolute;inset:auto 0 0;height:17%;background:#0000001c}
.word{position:absolute;left:50%;bottom:17%;line-height:.73;white-space:nowrap;color:var(--fg);transform-origin:50% 100%}
canvas{position:absolute;pointer-events:none}
.foot{position:absolute;z-index:2;inset:auto 0 0;display:flex;justify-content:space-between;align-items:end;padding:0 3vw min(2vw,3svh);pointer-events:none}
.foot>*{pointer-events:auto}
.label{background:var(--ink);color:#fff;padding:14px 14px 14px 20px;display:flex;gap:28px;align-items:center}
.label p{font-size:clamp(15px,1.15vw,20px);line-height:1.3}.label strong{display:block;font-weight:650}
.solid{background:#fff;color:var(--ink);padding:.7em 1.1em;font-weight:650;min-height:44px;white-space:nowrap}
.solid:hover{background:var(--paper)}
.pace,.tabs{display:flex;background:#fff}
.pace button,.tabs button{padding:.7em 1.15em;min-height:48px;font-weight:620;color:var(--ink)}
.pace [aria-pressed=true],.tabs [aria-pressed=true]{background:var(--ink);color:#fff}
.pace button:hover:not([aria-pressed=true]),.tabs button:hover:not([aria-pressed=true]){background:#c9d0c9}
.look,.fit{display:grid;min-height:calc(100svh - var(--bar))}
.look{grid-template-columns:1.05fr 1fr}
.rail{position:relative;background:var(--bg,#ffc9d9);--fg:#0000001f;min-height:360px;overflow:hidden;transition:background .25s}
.rail:after{content:"";position:absolute;inset:auto 0 0;height:17%;background:#0000001c}
.rail canvas{z-index:1}
.pieces{padding:min(2.4vw,3.4svh) 4vw;display:flex;flex-direction:column;justify-content:center}
.pieces .tabs{align-self:start}
h2{font-size:min(6.2vw,11.5svh);line-height:.86;text-wrap:balance}
.pieces h2{margin:min(2vw,3svh) 0 min(1.2vw,1.8svh)}
#list>div{display:grid;grid-template-columns:1fr auto auto;gap:18px;align-items:center;border-top:2px solid var(--ink);padding:min(.7vw,1.15svh) 0;min-height:52px}
#list .name{text-align:left;font-size:clamp(18px,1.6vw,28px);font-weight:620;min-height:44px;letter-spacing:-.035em}
#list .name small{font-size:.62em;font-weight:500;letter-spacing:-.01em;margin-left:.7em;text-decoration:none;display:inline-block}
#list .off .name span{text-decoration:line-through 3px}#list .off .dots{visibility:hidden}
#list b{font-weight:600;font-size:clamp(16px,1.3vw,23px);min-width:3.2em;text-align:right}
#list .off b{opacity:.55}
.dots{display:flex;gap:2px;margin-block:-5px}.dots button{width:38px;height:44px;display:grid;place-items:center}
.dots button:before{content:"";box-sizing:border-box;width:34px;height:34px;border:2px solid #0000;padding:3px;background:var(--c) content-box}
.dots [aria-pressed=true]:before{border-color:var(--ink)}
#sum{border-top:2px solid var(--ink);padding-top:min(1vw,1.6svh);font-size:clamp(17px,1.45vw,25px);font-weight:560;line-height:1.3;min-height:3.6em;text-wrap:balance}
.fit{grid-template-columns:.9fr 1.1fr}
.ask{padding:min(2.4vw,3.4svh) 4vw;align-self:center}
.tall{display:grid;grid-template-columns:1fr auto;align-items:baseline;font-size:clamp(17px,1.45vw,25px);font-weight:600;margin:min(3vw,4.6svh) 0 min(1.4vw,2.4svh)}
#cm{font:900 clamp(38px,4.2vw,74px)/1 "Archivo Tall";letter-spacing:0}
.tall input{grid-column:1/-1;appearance:none;width:100%;height:48px;margin:0;background:linear-gradient(var(--ink),var(--ink)) center/100% 4px no-repeat;cursor:grab}
.tall input::-webkit-slider-thumb{appearance:none;width:30px;height:44px;background:var(--accent);border:0;border-radius:0}
.tall input::-moz-range-thumb{width:30px;height:44px;background:var(--accent);border:0;border-radius:0}
.fit .tabs{display:inline-flex}
#ends{margin-top:min(2.2vw,3.4svh);font-size:clamp(20px,2vw,34px);font-weight:600;line-height:1.18;letter-spacing:-.04em;max-width:20ch;min-height:3.6em;text-wrap:balance}
.ruler{position:relative;background:#ffc9d9;min-height:420px;overflow:hidden}
#marks span{position:absolute;left:0;right:0;border-top:2px dashed var(--ink);font-size:clamp(14px,1.1vw,19px);font-weight:600;padding:5px 0 0 3vw;transition:bottom .12s linear}
#marks span.hem{border-top:4px solid var(--accent);color:#a01f04;padding:0 3vw 5px 0;text-align:right;border-top:0;border-bottom:4px solid var(--accent)}
@media(max-width:820px) and (orientation:portrait){
 body{--bar:58px}header{padding:0 5vw}nav{gap:18px}nav button{font-size:15px}.logo{font-size:32px}
 .foot{flex-direction:column-reverse;align-items:stretch;padding:0}.label{padding:12px 5vw;justify-content:space-between;gap:12px}.pace{align-self:start;margin-left:5vw}
 .zone:after{height:22%}.zone .word{bottom:22%}
 .look,.fit{display:block;min-height:0}.rail{height:min(92vw,43svh);min-height:270px}
 .pieces{padding:14px 5vw 20px}.pieces .tabs button{padding:.6em .8em;font-size:14px;min-height:44px}
 h2{font-size:min(13.5vw,8svh)}.pieces h2{margin:14px 0 8px}
 #list>div{gap:12px;padding:3px 0;min-height:48px}#list .name{font-size:18px}#list .name small{display:none}.dots button{width:36px}.dots button:before{width:32px;height:32px}
 #sum{min-height:0;font-size:17px;padding-top:12px}
 .ask{padding:16px 5vw 14px}.tall{margin:14px 0 4px}#ends{margin-top:14px;font-size:20px;min-height:2.4em;max-width:none}
 .fit .tabs button{padding:.55em 1em;min-height:44px}.ruler{height:calc(100svh - 58px - 346px);min-height:380px}#marks span{padding-left:5vw}
}
@media(max-width:374px){nav{gap:12px}nav button{font-size:14px}.label p{font-size:14px}.solid{padding:.6em .8em;font-size:14px}}
@media(orientation:landscape) and (max-height:480px){.walk{min-height:300px}.label{padding:8px 8px 8px 14px}.pace button{min-height:44px}.look{min-height:520px}#ends{min-height:0;font-size:17px}h2{font-size:44px}#list>div{min-height:46px}}`,
  setup:({$,all,show})=>{
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches
    const looks=[
      {word:'Nobody',bg:'#dfe4df',fg:'#e2330d',name:'The long check coat',hat:{kind:'bucket',name:'Bucket hat',price:58,c:['#1f45d8','#17181c','#f3ead6']},
        over:{kind:'coat',name:'Long coat',price:420,hem:25,wide:1.12,pattern:'check',lining:'#e2330d',c:['#1f45d8','#0d6b4f','#5a1235']},
        top:{name:'Merino knit',price:140,c:['#f3ead6','#ffc9d9','#17181c']},
        low:{kind:'trousers',name:'Wide trousers',price:165,w:[7.2,7.4,7.4,8,8.6],c:['#f0b429','#f3ead6','#17181c']},shoe:{kind:'trainer',name:'Trainers',price:120,c:['#ffffff','#17181c','#e2330d']}},
      {word:'wears',bg:'#ffc9d9',fg:'#b0103c',name:'The green suit',hat:{kind:'shades',name:'Sunglasses',price:95,c:['#17181c','#b0103c','#1f45d8']},
        over:{kind:'jacket',name:'Two-button jacket',price:310,hem:45,wide:.96,pattern:'plain',lining:'#ffc9d9',c:['#0d6b4f','#1f45d8','#17181c']},
        top:{name:'Poplin shirt',price:90,c:['#ffffff','#bfe3ff','#ffd9a8']},
        low:{kind:'trousers',name:'Suit trousers',price:170,w:[6.8,6.2,5.6,5.3,5.2],c:['#0d6b4f','#1f45d8','#17181c']},shoe:{kind:'loafer',name:'Loafers',price:180,c:['#5a1235','#17181c','#f0b429']}},
      {word:'it',bg:'#18213c',fg:'#8fd3ff',name:'The raincoat',hat:{kind:'rain',name:'Rain hat',price:45,c:['#ffd21f','#ff7a45','#f3ead6']},
        over:{kind:'rain',name:'Raincoat',price:240,hem:38,wide:1.2,pattern:'plain',lining:'#18213c',c:['#ffd21f','#ff7a45','#f3ead6']},
        top:{name:'Striped jersey',price:70,stripe:1,c:['#ffffff','#ffc9d9','#8fd3ff']},
        low:{kind:'trousers',name:'Slim trousers',price:110,w:[6.4,5.4,4.5,4,3.8],c:['#8fd3ff','#ffffff','#b0103c']},shoe:{kind:'wellie',name:'Rain boots',price:85,c:['#e2330d','#ffd21f','#0d6b4f']}},
      {word:'better',bg:'#f4b63f',fg:'#6a143c',name:'The striped jumper',hat:{kind:'beanie',name:'Beanie',price:38,c:['#8fd3ff','#e2330d','#ffffff']},
        over:{kind:'jumper',name:'Big jumper',price:190,hem:47,wide:1.16,pattern:'stripe',lining:'#3c0a21',c:['#fff6e6','#ffc9d9','#8fd3ff']},
        top:{name:'Cotton vest',price:35,c:['#ffffff','#17181c','#ffc9d9']},
        low:{kind:'skirt',name:'Pleated skirt',price:175,hem:20,c:['#1f45d8','#0d6b4f','#6a143c']},shoe:{kind:'boot',name:'Ankle boots',price:210,c:['#17181c','#6a143c','#ffffff']}}
    ]
    const parts=['hat','over','top','low','shoe']
    for(const l of looks)for(const p of parts){l[p].pick=0;l[p].on=true}

    // One stride in ten steps for the hip, knee and ankle, in degrees. The second set is a run.
    const gait=[
      [[30,26,16,5,-5,-11,-3,16,29,33],[4,15,15,8,5,12,36,60,46,16],[0,-5,4,8,11,7,-16,-8,0,1]],
      [[38,34,20,2,-12,-8,14,36,50,47],[16,38,33,19,20,48,88,104,76,32],[4,18,18,2,-20,-22,-10,0,4,5]]
    ]
    const wave=(a,p)=>{
      p=(p%1+1)%1*10
      const i=Math.floor(p),f=p-i,g=n=>a[(i+n+10)%10],[w,x,y,z]=[g(-1),g(0),g(1),g(2)]
      return x+f*(y-w+f*(2*w-5*x+4*y-z+f*(3*(x-y)+z-w)))/2
    }
    const rad=Math.PI/180,mix=(a,b,t)=>a+(b-a)*t
    const joint=(from,angle,length)=>[from[0]+Math.sin(angle*rad)*length,from[1]+Math.cos(angle*rad)*length]
    // p is the phase of the step, go is how much of a walk it is and run mixes in the faster stride.
    function pose(p,go,run){
      const angle=(set,q,rest)=>mix(rest,mix(wave(gait[0][set],q),wave(gait[1][set],q),run),go)
      const leg=(q,rest)=>{
        const hip=angle(0,q,rest),shin=hip-angle(1,q,rest>0?3:2),toe=shin+angle(2,q,rest>0?0:6)
        const knee=joint([0,0],hip,25),ankle=joint(knee,shin,23)
        const sole=[[-3.4,3.6],[9.6,3.6]].map(([x,y])=>ankle[1]+y*Math.cos(toe*rad)-x*Math.sin(toe*rad))
        return {hip,shin,toe,knee,ankle,low:Math.max(...sole)}
      }
      const near=leg(p,4),far=leg(p+.5,-3)
      const lift=run*go*4.5*Math.max(0,Math.sin(p*4*Math.PI+.5))
      const y=-Math.max(near.low,far.low)-lift
      for(const l of [near,far]){l.top=[0,y];l.knee[1]+=y;l.ankle[1]+=y}
      const lean=mix(0,mix(3,11,run),go),up=(x,h)=>{const a=lean*rad;return [x*Math.cos(a)+h*Math.sin(a),y+x*Math.sin(a)-h*Math.cos(a)]}
      const arm=(other,rest)=>{
        const swing=mix(rest,other.hip*mix(.95,1.35,run)-mix(9,34,run),go),bend=mix(9,mix(20+other.hip*.4,84+other.hip*.5,run),go)
        const shoulder=up(0,29.5),elbow=joint(shoulder,swing,16.5),wrist=joint(elbow,swing+bend,14.5)
        return {shoulder,elbow,wrist,swing,bend}
      }
      return {near,far,up,lean,y,arms:[arm(far,-3),arm(near,5)]}
    }

    const dark=(hex,k)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*k)).join()+')'
    const smooth=(c,list,start)=>{
      if(start)c.moveTo(...list[0]);else c.lineTo(...list[0])
      for(let i=0;i<list.length-1;i++){
        const a=list[i-1]||list[i],b=list[i],d=list[i+1],e=list[i+2]||d
        c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,...d)
      }
    }
    // A sleeve or trouser leg: a line through the joints with cloth on both sides of it.
    function tube(c,line,widths){
      const side=k=>line.map((p,i)=>{
        const a=line[i-1]||p,b=line[i+1]||p,l=Math.hypot(b[0]-a[0],b[1]-a[1])||1
        return [p[0]+k*(b[1]-a[1])/l*widths[i],p[1]-k*(b[0]-a[0])/l*widths[i]]
      })
      const front=side(1),back=side(-1)
      c.beginPath();smooth(c,front,true);smooth(c,back.slice().reverse());c.closePath()
      return {front,back}
    }
    const tiles=new Map()
    function cloth(c,piece,at,angle=0,shade=1){
      const base=piece.c[piece.pick],plain=dark(base,shade)
      if(piece.pattern!=='check'&&piece.pattern!=='stripe'&&!piece.stripe)return plain
      const key=base+shade+piece.pattern
      if(!tiles.has(key)){
        const t=document.createElement('canvas'),d=t.getContext('2d');t.width=t.height=88
        d.fillStyle=plain;d.fillRect(0,0,88,88)
        if(piece.pattern==='check'){
          d.fillStyle='rgba(255,255,255,.2)';d.fillRect(0,0,88,20);d.fillRect(0,0,20,88)
          d.fillStyle=shade<.8?'#b98f2a':'#ffd66b';d.fillRect(0,52,88,5);d.fillRect(52,0,5,88)
        }else{d.fillStyle=piece.stripe?dark('#1f45d8',shade):dark('#e2330d',shade);d.fillRect(0,0,88,piece.stripe?26:40)}
        tiles.set(key,t)
      }
      const fill=c.createPattern(tiles.get(key),'repeat'),size=piece.stripe?.05:piece.pattern==='stripe'?.092:.115
      fill.setTransform(new DOMMatrix().translate(...at).rotate(angle).scale(size))
      return fill
    }
    const hollow=(c,[x,y],rx,ry,angle,colour)=>{c.fillStyle=colour;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),ry,angle*rad,0,7);c.fill()}
    const crease=(c,list,alpha=.2,width=.55)=>{c.beginPath();smooth(c,list,true);c.strokeStyle='rgba(0,0,0,'+alpha+')';c.lineWidth=width;c.lineCap='round';c.stroke()}

    function shoe(c,leg,piece,shade){
      const k=piece.kind,base=dark(piece.c[piece.pick],shade)
      c.save();c.translate(...leg.ankle);c.rotate(-leg.toe*rad)
      const high={trainer:-1.6,loafer:.2,boot:-6,wellie:-15}[k]
      if(high<-5){c.save();c.rotate((leg.toe-leg.shin)*rad);c.fillStyle=base;c.beginPath();c.moveTo(-3.5,2);c.lineTo(-3.9,high);c.lineTo(3.9,high);c.lineTo(3.4,2);c.fill();hollow(c,[0,high],3.9,1.05,0,'#0b0b0e');if(k==='wellie'){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-3.85,high+1.6,7.7,1.1)}c.restore()}
      c.fillStyle=base;c.beginPath();c.moveTo(-3.5,Math.max(high,-2.2));c.bezierCurveTo(-4.4,0,-4.4,1.6,-3.8,2.7);c.lineTo(10,2.7)
      c.bezierCurveTo(10.4,.7,8.2,-.2,6.2,-.7);c.bezierCurveTo(4.8,-1.1,3.8,-1.5,3,Math.max(high,-2.2));c.closePath();c.fill()
      if(high>-5)hollow(c,[-.2,Math.max(high,-2.2)],3.2,.85,0,'#0b0b0e')
      c.fillStyle=k==='trainer'?dark('#ffffff',shade*.96):k==='wellie'?'#0b0b0e':dark(piece.c[piece.pick],shade*.45)
      c.beginPath();c.roundRect(-4.1,2.3,14.5,k==='trainer'?1.9:1.3,.6);c.fill()
      if(k==='trainer'){c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.45;c.beginPath();c.moveTo(3.4,-1.2);c.lineTo(5.2,.2);c.moveTo(4.9,-1);c.lineTo(6.6,.4);c.moveTo(-4,2.35);c.lineTo(10.2,2.35);c.stroke()}
      if(k==='loafer'){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(2.8,-.7,2.4,1)}
      c.restore()
    }
    function trouser(c,leg,late,piece,shade){
      const w=piece.w,hem=mix(.86,1,(w[4]-3.8)/4.8),end=[mix(leg.knee[0],leg.ankle[0],hem),mix(leg.knee[1],leg.ankle[1],hem)]
      const lag=[(late.ankle[0]-leg.ankle[0])*.16*w[4]/6,(late.ankle[1]-leg.ankle[1])*.06]
      end[0]+=lag[0];end[1]+=lag[1]
      const line=[[leg.top[0],leg.top[1]-5],[mix(leg.top[0],leg.knee[0],.5),mix(leg.top[1],leg.knee[1],.5)],leg.knee,[mix(leg.knee[0],end[0],.5)+lag[0]*.2,mix(leg.knee[1],end[1],.5)],end]
      hollow(c,end,w[4]*.98,1.1,-leg.shin,'#0b0b0e')
      const {front,back}=tube(c,line,w)
      c.fillStyle=cloth(c,piece,leg.knee,-leg.hip,shade);c.fill()
      c.save();c.clip();c.fillStyle='rgba(0,0,0,.13)';c.beginPath();smooth(c,back,true);smooth(c,line.map((p,i)=>[mix(p[0],back[i][0],.35),mix(p[1],back[i][1],.35)]).reverse());c.fill();c.restore()
      crease(c,[front[1],[mix(front[2][0],back[2][0],.35),mix(front[2][1],back[2][1],.35)-2]],.16);crease(c,[back[2],[mix(back[2][0],front[2][0],.55),back[2][1]+2.4]],.2)
    }
    // How far forward and back the legs reach at one height, so cloth can hang over them.
    const reach=(q,y)=>{
      const xs=[q.near,q.far].map(l=>y<l.knee[1]?mix(l.top[0],l.knee[0],Math.max(0,(y-l.top[1])/(l.knee[1]-l.top[1]))):mix(l.knee[0],l.ankle[0],Math.min(1,(y-l.knee[1])/(l.ankle[1]-l.knee[1]||1))))
      return [Math.min(...xs),Math.max(...xs)]
    }
    function skirt(c,q,late,piece){
      const y=-piece.hem,[b,f]=reach(q,y),[b2,f2]=reach(late,y),front=Math.max(10,mix(f,f2,.3)+7.5),back=Math.min(-11,mix(b,b2,.75)-8),waist=q.up(0,4),n=11
      const top=i=>[waist[0]-6.6+13.2*i/n,waist[1]],hem=i=>[mix(back,front,i/n)+Math.sin(i*2.1)*.3,y+Math.sin(i*1.5+back*.3)*1.1+(i===0||i===n?-1:0)]
      hollow(c,[(front+back)/2,y],(front-back)/2,1.8,0,'#0b0b0e')
      for(let i=0;i<n;i++){
        c.fillStyle=dark(piece.c[piece.pick],i%2?.78:1.06);c.beginPath();c.moveTo(...top(i));c.lineTo(...top(i+1))
        const a=hem(i+1),b=hem(i);c.quadraticCurveTo(mix(top(i+1)[0],a[0],.42)+(i/n-.5)*5,mix(waist[1],a[1],.45),...a);c.lineTo(...b);c.quadraticCurveTo(mix(top(i)[0],b[0],.42)+((i-1)/n-.5)*5,mix(waist[1],b[1],.45),...top(i));c.fill()
      }
      c.fillStyle=dark(piece.c[piece.pick],.62);c.beginPath();c.roundRect(waist[0]-6.8,waist[1]-2,13.6,2.6,.5);c.fill()
    }
    function collar(c,q,piece,h){
      const U=(x,y)=>q.up(x,y),roll=!piece.stripe&&piece.name.includes('knit')
      c.fillStyle=roll?dark(piece.c[piece.pick],.94):cloth(c,piece,U(0,20),q.lean,.96);c.beginPath();smooth(c,[U(-4.5,h-6),U(-4.1,h),U(3.7,h-1.7),U(4.9,h-6.6)],true);c.closePath();c.fill()
      if(roll)crease(c,[U(-4.2,h-1.7),U(-.4,h-3.1),U(3.9,h-3.3)],.2,.5)
      hollow(c,U(-.2,h-.9),3.95,1.25,q.lean+13,dark(piece.c[piece.pick],.5))
    }
    function body(c,q,late,piece,under,inner){
      const wide=under?.86:piece.wide,y=under?q.up(0,-1)[1]:Math.min(-piece.hem,-6),long=!under&&piece.hem<40
      let front=7.6*wide,back=-7.8*wide
      if(long){const [b,f]=reach(q,y),[b2,f2]=reach(late,y);front=Math.max(9.5*wide,mix(f,f2,.35)+6.4*wide);back=Math.min(-10*wide,mix(b,b2,.8)-6.2*wide)}
      else{const lean=q.up(0,0)[0];front+=lean+(under?0:1);back+=lean-(under?0:.6)}
      const U=(x,h)=>q.up(x*wide,h),spine=[U(-3.6,35),U(-7.8,31),U(-9.3,22),U(-8.1,9)],chest=[U(8,9),U(9,20),U(7.2,29.5),U(4.4,33.6)]
      const hemBack=[back,y+(long?.6:0)],hemFront=[front,y-(long?.8:0)]
      if(!under)hollow(c,[(front+back)/2,y],(front-back)/2*.98,long?1.9:1.3,0,dark(piece.lining,.62))
      if(inner)collar(c,q,inner,piece.kind==='jacket'?39.4:piece.kind==='coat'?41:38.4)
      const path=new Path2D();smooth(path,[...spine,hemBack],true)
      path.quadraticCurveTo((front+back)/2,y+(long?2.8:1.6),...hemFront);smooth(path,[hemFront,...chest]);path.closePath()
      c.fillStyle=cloth(c,piece,q.up(0,18),q.lean);c.fill(path)
      c.save();c.clip(path)
      c.fillStyle='rgba(0,0,0,.12)';c.beginPath();smooth(c,[...spine,hemBack],true);smooth(c,[[mix(back,front,.2),y+3],U(-4,9),U(-5.4,22),U(-3.6,35)]);c.fill()
      if(!under){
        if(long){crease(c,[U(1,8),[mix(back,front,.6),mix(q.y,y,.6)],[mix(back,front,.66),y+3]],.16,.7);crease(c,[U(-5,6),[mix(back,front,.27),y+3]],.14,.7)}
        if(piece.kind==='jumper')for(const h of [3,1.7]){crease(c,[U(-10,h-2),U(10,h-2)],.2,.4)}
        else{
          const edge=[U(3.6,33),U(6.2,24),U(5,9),[front-3.2*wide,y+3]];crease(c,edge,.42,.6)
          c.fillStyle=piece.kind==='rain'?'#18213c':'#f3ead6';for(const h of piece.kind==='jacket'?[13,7]:[24,16,8]){const [x,yy]=U(4.6,h);c.beginPath();c.arc(x-1.2,yy,.72,0,7);c.fill()}
          c.save();c.translate(...U(-.5,piece.kind==='jacket'?4:2));c.rotate(q.lean*rad+.08);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-4.4,0,7.4,2.1);c.restore()
        }
        if(piece.kind==='rain'){c.fillStyle='#ffffffb8';c.beginPath();smooth(c,[U(-12,17),U(0,16),U(12,17)],true);smooth(c,[U(12,14.6),U(0,13.6),U(-12,14.6)]);c.fill()}
      }
      c.restore()
      // The empty neck shows the lining and a label.
      if(under){collar(c,q,piece,36.2);return path}
      c.fillStyle=cloth(c,piece,q.up(0,18),q.lean,.86)
      if(piece.kind==='jacket'||piece.kind==='coat'){
        const h=piece.kind==='coat'?38.4:36.6
        if(inner&&piece.kind==='jacket'){c.fillStyle=dark(inner.c[inner.pick],.97);c.beginPath();c.moveTo(...U(3.4,36.6));c.lineTo(...U(8.4,27));c.lineTo(...U(7.2,16));c.lineTo(...U(5,20));c.closePath();c.fill();c.fillStyle='#b0103c';c.beginPath();c.moveTo(...U(5.5,33));c.lineTo(...U(7.9,28.4));c.lineTo(...U(7,17.6));c.lineTo(...U(5.6,24));c.closePath();c.fill();c.fillStyle=cloth(c,piece,q.up(0,18),q.lean,.86)}
        if(!inner)hollow(c,q.up(-.4,h-1.5),4.2*wide,1.5,q.lean+16,dark(piece.lining,.75))
        c.beginPath();smooth(c,[U(-5.4,33),U(-5,h),U(-1.4,h-2.6),U(2.6,33.4)],true);smooth(c,[U(6,26.5),U(5.4,18),U(1.4,29),U(-5.4,33)]);c.fill()
        crease(c,[U(5.6,18.4),U(1.6,29),U(-5,33)],.28,.5)
        if(!inner){c.save();c.translate(...q.up(-2.4,h-1.3));c.rotate((q.lean+16)*rad);c.fillStyle='#fff';c.fillRect(0,-.5,2.4,.9);c.restore()}
      }else{
        const h=piece.kind==='jumper'?37.4:36.4;c.beginPath();smooth(c,[U(-5.6,32),U(-5,h),U(4.2,h-2.6),U(5.6,31)],true);c.closePath();c.fill()
        if(!inner)hollow(c,q.up(-.3,h-1.2),4.3*wide,1.4,q.lean+15,dark(piece.lining,.85))
        else crease(c,[U(-5,h-.2),U(-.4,h-1.9),U(4.2,h-2.7)],.3,.5)
        if(piece.kind==='rain'){c.fillStyle=cloth(c,piece,U(0,18),q.lean,.93);c.beginPath();smooth(c,[U(-4.6,35.6),U(-9.4,33.4),U(-11.6,27),U(-7.4,24.6),U(-5,29)],true);c.closePath();c.fill();crease(c,[U(-4.8,34.6),U(-7.4,31),U(-7.6,25.2)],.25,.5)}
      }
      return path
    }
    function sleeve(c,arm,piece,shade,under,on){
      const k=under?.78:piece.kind==='jumper'||piece.kind==='rain'?1.12:1,line=[[arm.shoulder[0]-.3,arm.shoulder[1]+.8],[mix(arm.shoulder[0],arm.elbow[0],.5),mix(arm.shoulder[1],arm.elbow[1],.5)],arm.elbow,[mix(arm.elbow[0],arm.wrist[0],.5),mix(arm.elbow[1],arm.wrist[1],.5)],arm.wrist]
      hollow(c,arm.wrist,4.1*k,1.25,-(arm.swing+arm.bend),dark(under?piece.c[piece.pick]:piece.lining,.45))
      if(on){c.save();c.clip(on);tube(c,line.map(([x,y])=>[x-1.5,y+.9]),[5.2,5.1,4.6,4.2,4.2].map(w=>w*k));c.fillStyle='rgba(0,0,0,.2)';c.fill();c.restore()}
      const {front,back}=tube(c,line,[5.2,5.1,4.6,4.2,4.2].map(w=>w*k))
      c.fillStyle=cloth(c,piece,arm.elbow,-arm.swing,shade);c.fill()
      c.beginPath();c.arc(arm.shoulder[0]-.3,arm.shoulder[1]+1.4,5.15*k,0,7);c.fill()
      crease(c,[[mix(front[2][0],back[2][0],.25),front[2][1]],[mix(front[2][0],back[2][0],.75),back[2][1]+.8]],.2)
      crease(c,back.slice(1),.24,.7)
      if(!under&&piece.kind!=='jumper'){const a=line[3],b=line[4];crease(c,[[mix(front[4][0],a[0],.18),mix(front[4][1],a[1],.18)],[mix(back[4][0],a[0],.18),mix(back[4][1],a[1],.18)]],.3)}
    }
    function hat(c,q,piece){
      const base=piece.c[piece.pick],k=piece.kind,U=(x,h)=>[x,-h]
      c.save();c.translate(...q.up(1.6,42));c.rotate(q.lean*.8*rad)
      const shape=(list,fill)=>{c.fillStyle=fill;c.beginPath();smooth(c,list.map(([x,h])=>U(x,h)),true);c.closePath();c.fill()}
      if(k==='bucket'||k==='rain'){
        const r=k==='rain'?[11,-12.5]:[9.6,-9.6]
        shape([[r[1],.2],[-6.6,3.6],[-5.6,9.2],[0,10.6],[5.6,9.2],[6.8,3.8],[r[0],.6],[0,-1.6]],base)
        hollow(c,[(r[0]+r[1])/2,-.1],(r[0]-r[1])/2,1.7,-1.5,dark(base,.55));crease(c,[U(-6.8,4),U(0,2.9),U(6.9,4.2)],.3,.6)
      }
      if(k==='beanie'){shape([[-7,1],[-6.6,7],[-2,11.4],[3,11],[7,6.4],[7.2,1.4]],base);shape([[-7.4,.2],[-7.4,3.8],[0,3],[7.6,4.2],[7.6,.6],[0,-.6]],dark(base,.72));hollow(c,[0,.1],7.2,1.1,-2,'#0b0b0e');c.fillStyle=base;c.beginPath();c.arc(.6,-12.4,2.1,0,7);c.fill()}
      if(k==='shades'){c.translate(0,-1.5);c.strokeStyle=base;c.lineWidth=.95;c.lineCap='round';c.beginPath();c.moveTo(6.4,-.9);c.lineTo(-3.4,-1.3);c.quadraticCurveTo(-5,-1.1,-5.6,1.6);c.stroke();shape([[3.6,2],[8.6,2.2],[9,-1],[6.5,-4],[3.8,-2.4]],base);c.fillStyle='#ffffff70';c.beginPath();c.moveTo(4.8,-1.2);c.lineTo(6.6,-1.3);c.lineTo(5.2,1.9);c.closePath();c.fill()}
      c.restore()
    }
    // Feet are at 0. One unit is a hundredth of the person who is not there.
    function dress(c,look,p,go,run,only){
      const q=pose(p,go,run),late=pose(p-.045,go,run),has=n=>look[n].on&&(!only||only.includes(n))
      const sleeved=has('over')?look.over:has('top')?look.top:null,under=!has('over')
      if(!only){c.fillStyle='rgba(0,0,0,.2)';for(const l of [q.near,q.far]){const up=Math.max(0,-l.ankle[1]-3.6);c.beginPath();c.ellipse(l.ankle[0]+3,1,Math.max(3,9-up*.22),Math.max(.5,1.5-up*.05),0,0,7);c.fill()}}
      if(sleeved)sleeve(c,q.arms[1],sleeved,.66,under)
      const tuck=look.shoe.kind==='wellie',foot=(leg,shade)=>{if(has('shoe'))shoe(c,leg,look.shoe,shade)}
      if(!tuck)foot(q.far,.68)
      if(has('low')&&look.low.kind==='trousers')trouser(c,q.far,late.far,look.low,.66)
      if(tuck)foot(q.far,.68);else foot(q.near,1)
      if(has('low')&&look.low.kind==='trousers'){trouser(c,q.near,late.near,look.low,1);if(tuck)foot(q.near,1);if(!has('over')&&!has('top')){const w=q.up(0,5.4);hollow(c,w,look.low.w[0]*.97,1.3,q.lean,'#0b0b0e')}}
      let on=null
      if(!has('low')&&tuck)foot(q.near,1)
      if(has('top')&&under)on=body(c,q,late,look.top,true)
      if(has('low')&&look.low.kind==='skirt')skirt(c,q,late,look.low)
      if(has('over'))on=body(c,q,late,look.over,false,has('top')?look.top:null)
      if(sleeved)sleeve(c,q.arms[0],sleeved,1,under,on)
      if(has('hat'))hat(c,q,look.hat)
      return q
    }
    function canvas(el,width,height){
      const d=Math.min(2,devicePixelRatio||1),w=Math.round(width*d),h=Math.round(height*d)
      if(el.width!==w||el.height!==h){el.width=w;el.height=h}
      el.style.width=width+'px';el.style.height=height+'px'
      const c=el.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,width,height)
      return c
    }

    // The walk: a loop of coloured zones, one word and one outfit in each.
    const world=$('#world'),stage=$('#stage')
    const zones=[...looks,...looks,...looks].map((l,i)=>{
      const z=document.createElement('div'),w=document.createElement('span');z.className='zone';w.className='word';w.textContent=l.word
      z.style.cssText='--bg:'+l.bg+';--fg:'+l.fg;z.append(w);world.append(z);return {z,w}
    })
    let W=0,H=0,loop=1,edges=[],X=0,speed=0,want=0,phase=still?.04:.12,face=1,current=-1,last=0,held=null
    function measure(){
      if(stage.closest('[hidden]'))return false
      const w=stage.clientWidth,h=stage.clientHeight
      if(w===W&&h===H)return true
      const keep=loop>1?X/loop:0;W=w;H=h
      const portrait=W<H,probe=100
      for(const {w:el} of zones)el.style.fontSize=probe+'px'
      const wide=zones.slice(0,4).map(({w:el})=>el.offsetWidth/probe),size=W*(portrait?1.02:.93)/wide[0]
      const tall=H*(portrait?.66:.72)/(size*.7),sizes=wide.map((w,i)=>Math.round(w*size+W*(i===2?.24:.09)))
      zones.forEach(({z,w:el},i)=>{z.style.width=sizes[i%4]+'px';el.style.fontSize=size+'px';el.style.transform='translateX(-50%) scaleY('+Math.max(1,tall).toFixed(3)+')'})
      loop=sizes.reduce((a,b)=>a+b);edges=[0];for(const s of sizes)edges.push(edges.at(-1)+s)
      X=keep?keep*loop:sizes[0]/2
      return true
    }
    function paint(){
      if(!measure())return
      const at=(X%loop+loop)%loop,mid=W/2,left=mid-at-loop
      world.style.transform='translate3d('+left.toFixed(1)+'px,0,0)'
      const S=H*(W<H?.68:.79)/104,width=Math.min(W,S*120),height=H,c=canvas($('#walker'),width,height),x0=mid-width/2
      $('#walker').style.left=x0+'px';$('#walker').style.top='0'
      const run=Math.min(1,Math.max(0,(Math.abs(speed)/S-95)/70)),go=still?.9:Math.min(1,Math.abs(speed)/S/38),ground=H*(W<H?.8:.875)
      const here=edges.findIndex((e,i)=>at>=e&&at<edges[i+1])
      for(let i=-1;i<2;i++){
        const n=(here+i+4)%4,turn=here+i<0?-loop:here+i>3?loop:0,a=edges[n]+turn-at+mid-x0,b=edges[n+1]+turn-at+mid-x0
        if(b<0||a>width)continue
        c.save();c.beginPath();c.rect(a,0,b-a,height);c.clip();c.translate(width/2,ground);c.scale(S*face,S)
        dress(c,looks[n],phase,go,run);c.restore()
      }
      if(here!==current){
        current=here;$('#lookName').textContent=looks[here].name
        $('#lookPrice').textContent='$'+parts.reduce((s,p)=>s+looks[here][p].price,0).toLocaleString('en-US')+' for five pieces'
      }
    }
    const paces=[0,58,150]
    function pace(i){want=paces[i];all('#pace button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))}
    function frame(now){
      requestAnimationFrame(frame)
      const dt=Math.min(.05,(now-last)/1000||0);last=now
      if(stage.closest('[hidden]')||document.hidden)return
      const S=H*(W<H?.68:.79)/104||1
      if(!held)speed+=((want*S*(want?face:1))-speed)*Math.min(1,dt*3.2)
      if(Math.abs(speed)<.5&&!want&&!held){if(speed===0&&W===stage.clientWidth&&H===stage.clientHeight)return;speed=0}
      X+=speed*dt;phase+=Math.abs(speed)*dt/S/(Math.abs(speed)/S>110?92:62)
      if(Math.abs(speed)>12)face=speed<0?-1:1
      paint()
    }
    const jump=n=>{measure();X=(edges[n]+edges[n+1])/2;speed=0;paint()}
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;held={x:e.clientX,t:performance.now()};stage.setPointerCapture(e.pointerId)})
    stage.addEventListener('pointermove',e=>{
      if(!held)return
      const now=performance.now(),dx=held.x-e.clientX,dt=Math.max(8,now-held.t)/1000
      held={x:e.clientX,t:now};speed=speed*.6+Math.max(-1800,Math.min(1800,dx/dt))*.4
      if(still){X+=dx;phase+=Math.abs(dx)/(H*.0075)/62;face=dx<0?-1:1;speed=0;paint()}
    })
    for(const type of ['pointerup','pointercancel'])stage.addEventListener(type,()=>{held=null})
    stage.addEventListener('wheel',e=>{if(!still)speed=Math.max(-1500,Math.min(1500,speed+(e.deltaX||e.deltaY)*2.4))},{passive:true})
    stage.addEventListener('keydown',e=>{
      const way={ArrowRight:1,ArrowLeft:-1}[e.key];if(!way||e.target!==stage)return
      e.preventDefault();if(still){X+=way*W*.09;phase+=.14;face=way;paint()}else{face=way;speed=way*Math.max(320,Math.abs(speed)*1.06)}
    })
    all('#pace button').forEach((b,i)=>b.onclick=()=>{if(still&&i){jump((current+1)%4);return}pace(i)})
    if(still){const [a,b]=all('#pace button');b.textContent='Next look';all('#pace button')[2].hidden=true;a.hidden=true}

    // Taking an outfit apart. Every change is drawn on the same empty figure.
    let look=0
    const short=['Coat','Suit','Raincoat','Jumper']
    const money=n=>'$'+n.toLocaleString('en-US'),join=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l.at(-1)
    function doll(){
      const box=$('#rail');if(box.closest('[hidden]'))return
      const w=box.clientWidth,h=box.clientHeight,c=canvas($('#doll'),w,h),S=h*.83/104,word=$('#behind')
      word.textContent=short[look];word.style.cssText='font-size:100px;transform:none';const size=100*w*.96/word.offsetWidth
      word.style.cssText='font-size:'+size+'px;transform:translateX(-50%) scaleY('+Math.max(1,h*.74/(size*.7)).toFixed(3)+')'
      $('#doll').style.inset='0';box.style.setProperty('--bg',['#e2330d','#ffc9d9','#18213c','#f4b63f'][look]);box.style.setProperty('--fg',look===2?'#ffffff1c':'#0000001f');c.translate(w/2,h*.9);c.scale(S,S);dress(c,looks[look],.06,.62,0)
    }
    function pieces(){
      const l=looks[look],on=parts.filter(p=>l[p].on)
      all('#looks button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===look)))
      $('#title').textContent=l.name;$('#list').innerHTML=''
      for(const p of parts){
        const piece=l[p],row=document.createElement('div'),name=document.createElement('button'),dots=document.createElement('div'),cost=document.createElement('b')
        row.className=piece.on?'':'off';name.className='name';name.innerHTML='<span>'+piece.name+'</span><small>'+(piece.on?'Take off':'Put on')+'</small>'
        name.setAttribute('aria-pressed',String(piece.on));name.setAttribute('aria-label',(piece.on?'Take off ':'Put on ')+piece.name.toLowerCase())
        name.onclick=()=>{piece.on=!piece.on;pieces();all('#list .name')[parts.indexOf(p)].focus()}
        dots.className='dots'
        piece.c.forEach((colour,i)=>{const d=document.createElement('button');d.style.setProperty('--c',colour);d.setAttribute('aria-label',piece.name+', colour '+(i+1));d.setAttribute('aria-pressed',String(i===piece.pick));d.onclick=()=>{piece.pick=i;pieces();all('#list .dots')[parts.indexOf(p)].children[i].focus()};dots.append(d)})
        cost.textContent=money(piece.price);row.append(name,dots,cost);$('#list').append(row)
      }
      const names=on.map((p,i)=>i?l[p].name.toLowerCase():l[p].name)
      $('#sum').textContent=on.length?join(names)+'. '+money(on.reduce((s,p)=>s+l[p].price,0))+'.':'Nothing left. That is Nobody.'
      doll();current=-1
    }
    looks.forEach((l,i)=>{const b=document.createElement('button');b.textContent=short[i];b.onclick=()=>{look=i;pieces()};$('#looks').append(b)})
    $('#open').onclick=()=>{look=Math.max(0,current);pieces();show(1)}

    // Length: the coat keeps its size and the body marks move with the height you choose.
    let cut=1
    const lengths=[86,104,122],shown=208
    function hang(){
      const tall=+$('#height').value,box=$('#ruler'),long=lengths[cut],shoulder=tall*.82,hem=shoulder-long
      $('#cm').textContent=tall+' cm';$('#height').setAttribute('aria-valuetext',tall+' centimetres')
      all('#cuts button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===cut)))
      const knee=tall*.285,ankle=tall*.045,hip=tall*.52,gap=Math.round(hem-knee),n=Math.abs(gap)
      $('#ends').textContent=hem<ankle+4?'This one touches the floor. Take a shorter length.':n<2?'The hem ends right at your knee.':hem>hip-5?'The hem ends at your hip.':'The hem ends '+n+' cm '+(gap>0?'above':'below')+' your knee.'
      if(box.closest('[hidden]'))return
      const w=box.clientWidth,h=box.clientHeight,unit=h*.93/shown,c=canvas($('#hang'),w,h),S=unit*tall/100,floor=h*.96
      $('#hang').style.inset='0'
      const coat=Object.fromEntries(parts.map(p=>[p,{...looks[0][p],on:true,pick:0}]));coat.over.hem=Math.max(3,hem/tall*100)
      c.save();c.translate(w*.52,floor);c.scale(S,S);dress(c,coat,0,0,0);c.restore()
      $('#marks').innerHTML=[['Shoulder',shoulder],['Hip',hip],['Knee',knee],['Ankle',ankle]].map(([t,y])=>'<span style="bottom:'+(h-floor+y*unit-(0)).toFixed(1)+'px;transform:translateY(100%)">'+t+'</span>').join('')+'<span class="hem" style="bottom:'+(h-floor+hem*unit).toFixed(1)+'px">Hem</span>'
    }
    $('#height').oninput=hang
    all('#cuts button').forEach((b,i)=>b.onclick=()=>{cut=i;hang()})

    const redraw=()=>{W=0;paint();doll();hang()}
    new MutationObserver(redraw).observe(document.body,{attributes:true,attributeFilter:['data-screen']})
    addEventListener('resize',redraw)
    // The words set how wide each zone is, so the loop waits for their letters.
    world.style.visibility='hidden';stage.style.background=looks[0].bg
    document.fonts.ready.then(()=>{redraw();world.style.visibility=''})
    pace(still?0:1);pieces();hang();requestAnimationFrame(frame)
  }
})
