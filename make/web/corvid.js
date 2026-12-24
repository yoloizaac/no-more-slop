siteKit.add({
  id:'corvid',name:'Corvid',category:'Cars',type:'Archivo Condensed and Geist',palette:['#0a0a0b','#f1f0ec','#e8281c'],images:['corvid-light','corvid-paint','corvid-road'],fonts:['plate','tall'],
  about:'See the Corvid coupe under one bar of light, choose a paint and book a drive after dark in Turin, Lyon or Bremen.',
  why:'Give the visitor the light, not a slideshow. A dark shape makes them look for the lines themselves.',
  method:'Start with a black car in a black room and one bar of light. Paint the name on the wall behind it, so the same bar lights both. Then use that light to judge the paint, and let the headlamps find the figures on road signs.',
  tags:'car cars automotive vehicle motor electric coupe launch reveal configurator paint colour studio light reflection 3d webgl dark night road test drive dealer showroom motorbike',
  views:[
    ['The light','Move one bar of light over the car. Turn the car to see the rear, the side or the front.'],
    ['Paint','Change the colour under the same light. Write its name on the wall and keep the price next to the choice.'],
    ['Night road','Put each figure on the road sign people already know for it. Let the headlamps show them one at a time.']
  ],
  html:`
<header><button class="logo" data-go="0">Corvid</button><nav><button data-tab data-go="0">Light</button><button data-tab data-go="1">Paint</button><button data-tab data-go="2">Road</button></nav></header>
<main>
<div id="scene" aria-hidden="true"><canvas id="shot"></canvas><canvas id="glow"></canvas></div>
<section data-view class="room" id="stage" tabindex="0" aria-label="A black car in a dark studio. Use the arrow keys to move the light.">
 <img class="still" src="@corvid-light" alt="A black coupe from behind. One bar of light hangs over it and shows the name Corvid on the wall.">
 <h1 class="unseen" data-crop>Corvid</h1>
 <div class="foot"><div class="say"><p>Black shows nothing until light touches it.</p><button class="solid" data-go="1">Choose a paint</button></div>
  <div class="rig"><label class="slide"><span>Light</span><input id="angle" type="range" min="-25" max="98" value="26"></label><div class="tabs" id="sides" role="group" aria-label="Side of the car"><button>Rear</button><button>Side</button><button>Front</button></div></div></div>
</section>
<section data-view class="room paint" id="booth" tabindex="0" aria-label="The car in the colour you choose. Use the arrow keys to move the light." hidden>
 <img class="still" src="@corvid-paint" alt="The same coupe in blue, seen from the front, with the name of the colour on the wall.">
 <div class="foot"><div class="say"><h2 class="unseen" id="paintName" data-crop></h2><p id="about"></p></div>
  <div class="chips" id="chips" role="group" aria-label="Paint"></div>
  <div class="cost"><strong id="cost" aria-live="polite"></strong><span id="ready"></span><button class="solid" data-go="2">See it on the road</button></div></div>
</section>
<section data-view class="room road" id="drive" tabindex="0" aria-label="The car on a dark road with signs. Use the arrow keys to drive." hidden>
 <img class="still" src="@corvid-road" alt="The coupe from behind on a dark road. Its headlamps light a road sign.">
 <div class="foot"><div class="say"><h2 class="unseen" data-crop>The road at night</h2><p id="fact" aria-live="polite"></p><div class="row"><button class="solid" id="next">Next sign</button><div class="tabs" id="beams" role="group" aria-label="Headlamps"><button>Low beam</button><button>High beam</button></div></div></div>
  <div class="rig"><label class="slide"><span>Road</span><input id="road" type="range" min="0" max="356" value="0"></label><button class="line" id="open">Book a drive</button></div></div>
 <div id="book" role="group" aria-label="Book a drive" hidden><h2>Drives start after dark.</h2>
  <label>Where<select id="place"><option>Turin, north ring</option><option>Lyon, canal car park</option><option>Bremen, pier 3</option></select></label>
  <label>When<select id="hour"><option>Thursday 20:30</option><option>Friday 21:00</option><option>Saturday 21:30</option></select></label>
  <p id="booked" aria-live="polite"></p><div class="row"><button class="solid" id="confirm">Book this drive</button><button class="line" id="shut">Close</button></div><div class="fine"><details><summary>Terms</summary><p>The drive is free and takes 40 minutes. Bring a licence you have held for two years. Somebody from Corvid sits beside you.</p></details><details><summary>Privacy</summary><p>We keep your name and number until the day after the drive, then we delete them.</p></details></div></div>
</section>
</main>`,
  css:`
body{--bar:clamp(60px,5vw,84px);--red:var(--accent);font-weight:500}
header{position:absolute;z-index:4;inset:0 0 auto;height:var(--bar);padding:0 3vw}
.logo{font:850 clamp(28px,2.4vw,42px)/1 "Archivo Condensed";text-transform:uppercase;letter-spacing:0;min-height:44px}
nav button{font-weight:600;position:relative}nav button:hover,nav button[aria-current=page]{text-decoration:none}
nav button:after,.tabs button:after,.chips button:after{content:"";position:absolute;left:0;right:0;bottom:7px;height:3px;background:var(--red);transform:scaleX(0);transition:transform .25s cubic-bezier(.23,1,.32,1)}
nav [aria-current=page]:after,.tabs [aria-pressed=true]:after,.chips [aria-pressed=true]:after{transform:none}nav button:hover:not([aria-current=page]):after{transform:none;background:currentColor;opacity:.4}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
main{position:relative;min-height:100svh}
#scene{position:absolute;inset:0;overflow:hidden;background:#0a0a0b}
#scene canvas{position:absolute;inset:0;width:100%;height:100%}
#glow{filter:contrast(1.9) brightness(.8) blur(12px);mix-blend-mode:screen;opacity:.42;pointer-events:none}
.room{position:relative;height:100svh;min-height:480px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.room:active{cursor:grabbing}.room:focus-visible{outline:3px solid var(--ink);outline-offset:-5px}
.still{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.live .still{display:none}main:not(.live) :is(.slide,#sides,#beams){visibility:hidden}
.foot{position:absolute;z-index:1;inset:auto 0 0;display:flex;justify-content:space-between;align-items:end;gap:28px;padding:0 3vw min(2.2vw,3.4svh);cursor:auto}
.foot:before{content:"";position:absolute;z-index:-1;inset:-90px 0 0;background:linear-gradient(#0a0a0b00,#0a0a0bcc 75%);pointer-events:none}
.say p{font-size:clamp(20px,1.75vw,32px);font-weight:600;line-height:1.16;letter-spacing:-.035em;max-width:19ch;margin-bottom:.75em;text-wrap:balance}
.solid,.line{padding:.75em 1.25em;min-height:48px;font-weight:650;white-space:nowrap}
.solid{background:var(--ink);color:#0a0a0b}.solid:hover{background:#fff}.solid:active,.line:active{transform:scale(.98)}
.line{box-shadow:inset 0 0 0 2px #8b8b8a}.line:hover{box-shadow:inset 0 0 0 2px var(--ink)}
.rig{display:flex;align-items:center;gap:34px}
.slide{display:flex;align-items:center;gap:14px;font-weight:600}
input[type=range]{appearance:none;width:clamp(150px,16vw,290px);height:44px;margin:0;background:linear-gradient(#8b8b8a,#8b8b8a) center/100% 2px no-repeat;cursor:grab}
input[type=range]::-webkit-slider-thumb{appearance:none;width:46px;height:10px;border:0;border-radius:5px;background:#fffdf4;box-shadow:0 0 18px 3px #fff8e299}
input[type=range]::-moz-range-thumb{width:46px;height:10px;border:0;border-radius:5px;background:#fffdf4;box-shadow:0 0 18px 3px #fff8e299}
.tabs{display:flex;gap:26px}.tabs button{position:relative;min-height:48px;font-weight:600;color:#c4c3bf;white-space:nowrap}.tabs [aria-pressed=true],.tabs button:hover{color:var(--ink)}
.paint .say p{max-width:21ch;margin:0;min-height:3.48em}
.chips{display:flex;gap:clamp(10px,1.5vw,26px)}.chips button{position:relative;width:clamp(74px,8vw,132px);padding-bottom:16px;text-align:left;font-weight:600;color:#c4c3bf}
.chips i{display:block;height:clamp(40px,3.4vw,58px);margin-bottom:8px;background:var(--c);box-shadow:inset 0 0 0 1px #ffffff38}.chips [aria-pressed=true],.chips button:hover{color:var(--ink)}
.cost{display:grid;justify-items:end;text-align:right;line-height:1.3}.cost strong{font:850 clamp(32px,2.9vw,50px)/1.1 "Archivo Condensed"}.cost span{color:#c4c3bf;margin-bottom:12px}
.road .say p{max-width:none;min-height:1.16em}.road .row{gap:26px}
#book{position:absolute;z-index:3;right:3vw;bottom:min(2.2vw,3.4svh);width:min(400px,94vw);background:#1a1a1c;padding:26px;display:grid;gap:14px;cursor:auto}
#book h2{font:850 clamp(32px,2.6vw,46px)/.95 "Archivo Condensed";text-transform:uppercase;letter-spacing:0;margin-bottom:4px;text-wrap:balance}
#book label{display:grid;gap:5px;font-weight:600}#book select{min-height:48px;padding:0 12px;background:#0a0a0b;border:2px solid #8b8b8a;border-radius:0;font-weight:500}
.road:has(#book:not([hidden])) .rig{visibility:hidden}
#booked{min-height:2.7em;line-height:1.35;font-size:16px}#book .row{gap:12px}
@media(max-width:1080px){.paint .foot{flex-wrap:wrap;gap:16px 28px}.paint .say{flex:1 1 40%}.chips{order:3;flex:1 0 100%}.chips button{flex:1;width:auto}.rig{gap:22px}input[type=range]{width:150px}}
@media(max-width:820px) and (orientation:portrait){
 body{--bar:60px}header{padding:0 5vw}.logo{font-size:30px}nav{gap:22px}nav button{font-size:15px}
 .foot,.paint .foot{display:block;padding:0 5vw 18px}.say p{font-size:clamp(20px,5.6vw,30px);max-width:none;margin-bottom:12px}
 .rig{justify-content:space-between;gap:16px;margin-top:10px}.slide{flex:1}input[type=range]{width:100%;min-width:90px}.tabs{gap:18px}
 .room:not(.paint):not(.road) .solid{width:100%}
 .chips{gap:8px;margin:14px 0 10px}.chips button{font-size:14px;padding-bottom:14px}.chips i{height:42px}.cost{grid-template-columns:1fr auto;justify-items:start;text-align:left;align-items:center}.cost button{grid-area:1/2/3/3}.cost span{margin:0}
 .paint .say p{min-height:2.32em}
 .road .say p{min-height:0}.road .row{justify-content:space-between}#book{right:0;left:0;bottom:0;width:auto;padding:22px 5vw 20px}
}
@media(max-width:374px){nav{gap:15px}nav button{font-size:14px}.tabs{gap:14px}.tabs button{font-size:14px}.chips{gap:6px}.chips button{font-size:12px}.rig{gap:12px}.solid,.line{padding:.7em .9em;font-size:15px}}
@media(orientation:landscape) and (max-height:480px){.room{min-height:340px;touch-action:pan-y}.say p{font-size:18px;margin-bottom:8px}.solid,.line{min-height:44px;padding:.5em 1em}.paint .foot{flex-wrap:nowrap}.chips{order:0;flex:0 1 auto}.chips button{width:58px;flex:none;font-size:13px}.chips i{height:26px;margin-bottom:4px}.paint .say{flex:0 1 24ch}.paint .say p{font-size:15px;min-height:0}.cost strong{font-size:20px}.cost span{margin-bottom:4px}#book{padding:14px 18px;gap:8px;grid-template-columns:1fr 1fr;width:min(520px,94vw)}#book h2,#booked,#book .row{grid-column:1/-1;font-size:24px}#booked{font-size:14px;min-height:0}}`,
  setup:({$,all,show})=>{
    // ---- The car: smooth sheets pulled from small nets of points, in metres. Nose at x=0, tail at x=4.68, floor at z=0.
    const basis=t=>{const s=1-t;return [s*s*s/6,(3*t*t*t-6*t*t+4)/6,(3*s*s*s-6*s*s+4)/6,t*t*t/6]}
    const slope=t=>{const s=1-t;return [-s*s/2,(3*t*t-4*t)/2,(4*s-3*s*s)/2,t*t/2]}
    const flip=p=>[p[0],-p[1],p[2]],past=(a,b)=>a.map((v,k)=>2*v-b[k])
    // A smooth line through values that are given at a few places.
    function line(xs,ys){
      const n=xs.length,m=ys.map((_,i)=>{const a=Math.max(0,i-1),b=Math.min(n-1,i+1);return (ys[b]-ys[a])/(xs[b]-xs[a])})
      return x=>{
        let i=0;while(i<n-2&&x>xs[i+1])i++
        const h=xs[i+1]-xs[i],t=Math.min(1,Math.max(0,(x-xs[i])/h)),u=1-t
        return ys[i]*(1+2*t)*u*u+m[i]*h*t*u*u+ys[i+1]*t*t*(3-2*t)-m[i+1]*h*t*t*u
      }
    }
    // net[i][j] is pulled into a sheet. mirror says which of the four edges lie on the middle line of the car.
    function sheet(net,su,sv,mirror,out,shape){
      const n=net.length,m=net[0].length
      const at=(i,j)=>{
        if(i<0)return mirror[0]?flip(at(-i,j)):past(at(0,j),at(1,j))
        if(i>=n)return mirror[1]?flip(at(2*n-2-i,j)):past(at(n-1,j),at(n-2,j))
        if(j<0)return mirror[2]?flip(at(i,-j)):past(at(i,0),at(i,1))
        if(j>=m)return past(at(i,m-1),at(i,m-2))
        return net[i][j]
      }
      const U=(n-1)*su+1,V=(m-1)*sv+1,P=new Float32Array(U*V*3),N=new Float32Array(U*V*3),T=new Float32Array(U*V*2)
      for(let a=0;a<U;a++){
        const i=Math.min(n-2,Math.floor(a/su)),b=basis(a/su-i),d=slope(a/su-i),rows=[]
        for(let j=-1;j<=m;j++){const p=[0,0,0],q=[0,0,0];for(let k=0;k<4;k++){const c=at(i-1+k,j);for(let e=0;e<3;e++){p[e]+=b[k]*c[e];q[e]+=d[k]*c[e]}}rows.push([p,q])}
        for(let c=0;c<V;c++){
          const j=Math.min(m-2,Math.floor(c/sv)),B=basis(c/sv-j),D=slope(c/sv-j),p=[0,0,0],u=[0,0,0],v=[0,0,0],o=(a*V+c)
          for(let k=0;k<4;k++)for(let e=0;e<3;e++){p[e]+=B[k]*rows[j+k][0][e];u[e]+=B[k]*rows[j+k][1][e];v[e]+=D[k]*rows[j+k][0][e]}
          let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0];const l=(Math.hypot(x,y,z)||1)*out
          P.set(p,o*3);N.set([x/l,y/l,z/l],o*3);T.set([a/su,c/sv],o*2)
        }
      }
      const I=new Uint16Array((U-1)*(V-1)*6);let k=0
      for(let a=0;a<U-1;a++)for(let c=0;c<V-1;c++){const o=a*V+c;I[k++]=o;I[k++]=o+1;I[k++]=o+V;I[k++]=o+V;I[k++]=o+1;I[k++]=o+V+1}
      const s={P,N,T,I,U,V};if(shape)bend(s,shape,out);return s
    }
    // Move the points of a sheet, then work the normals out again from their neighbours.
    function bend(s,shape,out){
      const {P,N,U,V}=s
      for(let o=0;o<U*V;o++){const q=shape(P[o*3],P[o*3+1],P[o*3+2],N[o*3],N[o*3+1],N[o*3+2]);if(q)P.set(q,o*3)}
      const g=(a,c)=>{const o=(Math.min(U-1,Math.max(0,a))*V+Math.min(V-1,Math.max(0,c)))*3;return [P[o],P[o+1],P[o+2]]}
      for(let a=0;a<U;a++)for(let c=0;c<V;c++){
        const o=(a*V+c)*3,A=g(a-1,c),B=g(a+1,c),C=g(a,c-1),D=g(a,c+1),u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-C[0],D[1]-C[1],D[2]-C[2]]
        const x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0],l=Math.hypot(x,y,z)*out
        if(Math.abs(l)>1e-9&&a>0&&a<U-1)N.set([x/l,y/l,z/l],o)
      }
    }
    // Spin a list of [radius, side] points round an axle.
    function lathe(list,steps=72){
      const V=list.length,U=steps+1,P=new Float32Array(U*V*3),N=new Float32Array(U*V*3),T=new Float32Array(U*V*2),I=new Uint16Array(steps*(V-1)*6);let k=0
      for(let a=0;a<U;a++)for(let c=0;c<V;c++){
        const t=a/steps*2*Math.PI,[r,y]=list[c],A=list[Math.max(0,c-1)],B=list[Math.min(V-1,c+1)],dr=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dr,dy)||1,o=a*V+c
        P.set([r*Math.cos(t),y,r*Math.sin(t)],o*3);N.set([dy/l*Math.cos(t),-dr/l,dy/l*Math.sin(t)],o*3);T.set([t,r],o*2)
        if(a<steps&&c<V-1){I[k++]=o;I[k++]=o+1;I[k++]=o+V;I[k++]=o+V;I[k++]=o+1;I[k++]=o+V+1}
      }
      return {P,N,T,I,U,V}
    }
    const FX=.82,RX=3.70,WZ=.362,ARCH=.402
    function body(){
      // The outline from above, from the middle of the nose round the side to the middle of the tail.
      const X=[0,.012,.075,.24,.53,.90,1.32,1.8,2.3,2.8,3.26,3.7,4.08,4.37,4.55,4.612,4.622]
      const Y=[0,.36,.69,.89,.966,.99,.97,.946,.942,.964,1.0,1.024,1.0,.90,.68,.35,0]
      const keys=[0,2.7,5,7.7,11,13.6,16]
      // For every row: how far inside the outline, then how high, at the seven keys.
      const rows=[
        [[.42,.38,.30,.28,.30,.35,.40],[.13,.13,.13,.13,.14,.19,.22]],
        [[.12,.09,.075,.085,.08,.12,.17],[.14,.14,.14,.135,.145,.21,.24]],
        [[.045,.035,.035,.07,.035,.07,.12],[.22,.235,.27,.27,.28,.32,.34]],
        [[.012,.012,.012,.05,.012,.035,.08],[.325,.355,.42,.40,.43,.44,.46]],
        [[0,0,0,.018,0,.012,.05],[.415,.455,.57,.53,.59,.56,.57]],
        [[.008,.008,.004,.016,.003,.004,.025],[.49,.535,.685,.64,.705,.665,.67]],
        [[.042,.036,.030,.04,.028,.02,.005],[.555,.61,.775,.735,.80,.775,.765]],
        [[.125,.10,.092,.105,.09,.07,.0],[.608,.665,.838,.806,.873,.85,.84]],
        [[.26,.21,.19,.17,.19,.17,.05],[.655,.712,.873,.845,.914,.89,.884]]
      ].map(([d,z])=>[line(keys,d),line(keys,z)])
      const inner=[[1.62,0],[1.62,.14],[1.64,.28],[1.70,.40],[1.80,.48],[1.95,.53],[2.12,.56],[2.32,.57],[2.55,.575],[2.8,.57],[3.02,.56],[3.24,.53],[3.44,.47],[3.58,.38],[3.66,.27],[3.7,.14],[3.7,0]]
      const mid=line([0,.3,.7,1.1,1.6,2.2,3,3.6,4.1,4.45,4.62],[.595,.708,.785,.832,.868,.878,.882,.893,.900,.899,.89])
      const hump=(x,y,cx,wide,high)=>high*Math.exp(-(((x-cx)/wide)**2))*Math.exp(-(((Math.abs(y)-.74)/.19)**2))
      const top=(x,y)=>mid(x)-.045*(y/.9)**4+hump(x,y,.84,.52,.075)+hump(x,y,3.68,.62,.042)
      const net=X.map((x,i)=>{
        const a=Math.max(0,i-1),b=Math.min(16,i+1);let nx=-(Y[b]-Y[a]),ny=X[b]-X[a];if(i===0){nx=-1;ny=0}if(i===16){nx=1;ny=0}
        const l=Math.hypot(nx,ny);nx/=l;ny/=l
        const col=[[Math.min(4.0,Math.max(.6,x)),0,.13],...rows.map(([d,z])=>[x-nx*d(i),Y[i]-ny*d(i),z(i)])],o=col[9],q=inner[i]
        for(const w of [.28,.62]){const px=o[0]+(q[0]-o[0])*w,py=o[1]+(q[1]-o[1])*w;col.push([px,py,top(px,py)])}
        col.push([q[0],q[1],top(q[0],q[1])-.03]);return col
      })
      // The metal lifts a little round each wheel.
      const flare=(x,y,z)=>{
        if(Math.abs(y)<.6||z<.1)return
        let k=0;for(const c of [FX,RX]){const r=Math.hypot(x-c,z-WZ);k+=.012*Math.exp(-(((r-ARCH)/.045)**2))}
        return [x,y+k*Math.sign(y),z]
      }
      return sheet(net,14,7,[1,1,0],-1,flare)
    }
    function canopy(){
      const xs=[1.12,1.46,1.90,2.32,2.74,3.16,3.58,3.98,4.32,4.56],zs=[.68,.875,1.11,1.235,1.262,1.222,1.128,1.005,.895,.78]
      const wide=[.52,.70,.80,.835,.84,.815,.745,.63,.48,.30],sweep=[.62,.52,.32,.14,.04,0,-.05,-.12,-.2,-.24]
      const net=xs.map((x,i)=>{
        const h=zs[i],w=wide[i]
        return [[0,0],[.30,.002],[.56,.022],[.745,.095],[.865,.215],[.945,.34],[1,.50]].map(([k,drop])=>[x+sweep[i]*k*k,w*k,h-drop*(.55+.45*Math.min(1,(h-.6)/.6))])
      })
      return sheet(net,14,8,[0,0,1],1)
    }

    // ---- The light. Every point on the screen works out what it sees: the bar, the painted wall, the floor, or the car.
    const common=`#version 300 es
    precision highp float;precision highp int;
    uniform vec3 uEye,uA,uB;uniform vec4 uLens,uSign;uniform vec2 uTurn;uniform float uR,uPower,uWall,uFill,uGain,uLamp;uniform sampler2D uWord;
    const float FX=.82,RX=3.70,WZ=.362,ARCH=.402;
    vec3 toCar(vec3 p){return vec3(p.x*uTurn.x+p.y*uTurn.y+2.34,-p.x*uTurn.y+p.y*uTurn.x,p.z);}
    // The nearest distance from a ray to the bar, and how far along the ray that is.
    vec2 near(vec3 o,vec3 d){
      vec3 ab=uB-uA,w=o-uA;float a=dot(ab,ab),b=dot(ab,d),c=dot(ab,w),e=dot(d,w);
      float s=clamp((c-e*b)/max(a-b*b,1e-4),0.,1.),t=max(0.,s*b-e);s=clamp((c+t*b)/a,0.,1.);
      return vec2(length(w+t*d-s*ab),t);
    }
    float bar(vec3 o,vec3 d,float rough){vec2 q=near(o,d);float s=.004+rough*q.y;return (1.-smoothstep(max(0.,uR-s),uR+s,q.x))*uR/max(uR,s*.75)+.030*exp(-q.x*3.4);}
    // Two eggs stand in for the car when it blocks light.
    float blocked(vec3 p,vec3 q){
      vec3 a=toCar(p),b=toCar(q);float k=1.;
      for(int i=0;i<2;i++){
        vec3 c=i==0?vec3(2.32,0.,.50):vec3(2.7,0.,.85),r=i==0?vec3(2.40,1.02,.46):vec3(1.5,.80,.42),o=(a-c)/r,d=(b-a)/r;
        k*=smoothstep(.82,1.12,length(o+d*clamp(-dot(o,d)/dot(d,d),0.,1.)));
      }
      return k;
    }
    float lit(vec3 p,vec3 n,bool shade){
      vec3 ab=uB-uA;float len=length(ab),s=0.;vec3 ax=ab/len;
      for(int i=0;i<8;i++){
        vec3 l=uA+ab*((float(i)+.5)/8.)-p;float r2=dot(l,l),r=sqrt(r2);l/=r;float c=dot(ax,l),k=max(dot(n,l),0.)*sqrt(max(0.,1.-c*c))/(r2+.03);
        if(shade&&k>.0005)k*=blocked(p,p+l*r);
        s+=k;
      }
      return s*len/8.*2.*uR*uPower*.318;
    }
    float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}
    vec3 wall(vec3 q,float blur){
      vec2 u=vec2((q.x-uSign.x)/uSign.z,(q.z-uSign.y)/uSign.w),e=smoothstep(0.,.083,min(u,1.-u));
      float k=textureLod(uWord,vec2(u.x,1.-u.y),blur).r*uGain*e.x*e.y;
      return mix(vec3(.060,.060,.064),vec3(1.24,1.22,1.17),k)*(.86+.28*fbm(q.xz*vec2(2.1,2.6)))*(lit(q,vec3(0,-1,0),true)+uFill*.5);
    }
    vec3 sky(vec3 d){return mix(vec3(.017,.020,.028),vec3(.0018,.0021,.0042),smoothstep(-.02,.32,d.z));}
    vec3 ground(vec3 q){return vec3(.15,.15,.155)*(.8+.4*fbm(q.xy*1.7))*(lit(q,vec3(0,0,1),true)+uFill);}
    // Everything a ray can meet, apart from the car.
    vec3 room(vec3 o,vec3 d,float rough){
      vec3 c;float tw=d.y>1e-4?(uWall-o.y)/d.y:1e6,tf=d.z<-1e-4?-o.z/d.z:1e6;
      if(tf<tw&&tf<60.)c=ground(o+d*tf)*exp(-tf*.05);
      else if(tw<60.){vec3 q=o+d*tw;c=q.z<5.?wall(q,log2(1.+max(rough,.13)*tw*6144./uSign.z)):vec3(0);}
      else if(uWall>999.)c=sky(d)*3.;
      else c=vec3(.0035)+uFill*(.05+.5*smoothstep(.25,.95,d.z));
      return c+vec3(1.,.985,.95)*uPower*bar(o,d,rough);
    }
    vec3 film(vec3 c,vec2 px){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(px)-.5)/160.;}
    `
    const see='vec3 d=normalize(vec3(vC.x*uLens.x+uLens.z,1.,vC.y*uLens.y+uLens.w));'
    const roomShader=common+`
    in vec2 vC;out vec4 o4;uniform sampler2D uMirror;uniform vec2 uSize;
    void main(){
      ${see}float tw=(uWall-uEye.y)/d.y,tf=d.z<-1e-4?-uEye.z/d.z:1e6;vec3 c;
      if(tf<tw){
        // The floor is polished. It shows the car, softer the higher the part is.
        vec3 q=uEye+d*tf,r=vec3(d.xy,-d.z);c=ground(q);
        vec2 uv=gl_FragCoord.xy/uSize;float h=max(0.,textureLod(uMirror,uv,5.).a-.3)*1.43,rad=.002+.022*h,ang=hash(gl_FragCoord.xy)*6.28,lod=log2(1.+rad*uSize.y*.13);vec4 s=vec4(0);
        for(int i=0;i<16;i++){float k=sqrt((float(i)+.5)/16.)*rad;ang+=2.4;vec4 t=textureLod(uMirror,uv+vec2(cos(ang)*.6,sin(ang)*1.6)*k,lod);s+=vec4(t.rgb*exp(-max(0.,t.a-.3)*2.6),min(1.,t.a/.3));}
        s/=16.;c+=(.05+.95*pow(1.-abs(d.z),6.))*.8*(min(room(q+vec3(0,0,.001),r,.09),1.)*(1.-s.a)+s.rgb/max(1.-s.rgb,.02));
      }else c=wall(uEye+d*tw,0.);
      float g=near(uEye,d).x;c+=vec3(1.,.97,.92)*uPower*(.0001/(g*g+.004)+.0005*exp(-g*2.6));
      o4=vec4(film(c,gl_FragCoord.xy),1);
    }`
    const barShader=common+`
    in vec2 vC;out vec4 o4;
    void main(){${see}float g=near(uEye,d).x,w=fwidth(g),k=clamp((uR*.36+w*.5-g)/w,0.,1.)*min(1.,uPower*.2);o4=vec4(vec3(1.,.985,.95)*k,k);}`
    const flat=`#version 300 es
    in vec2 aC;out vec2 vC;void main(){vC=aC;gl_Position=vec4(aC,0.,1.);}`
    const carVertex=`#version 300 es
    in vec3 aP,aN;in vec2 aT;uniform vec3 uEye,uPart;uniform vec4 uLens;uniform vec2 uTurn,uSpin;uniform float uSide,uFlip;out vec3 vP,vO;centroid out vec3 vN;out vec2 vT;
    void main(){
      vec3 p=aP,n=aN;p.xz=vec2(p.x*uSpin.x-p.z*uSpin.y,p.x*uSpin.y+p.z*uSpin.x);n.xz=vec2(n.x*uSpin.x-n.z*uSpin.y,n.x*uSpin.y+n.z*uSpin.x);
      p+=uPart;p.y*=uSide;n.y*=uSide;vO=p;vT=aT;p.x-=2.34;
      vP=vec3(p.x*uTurn.x-p.y*uTurn.y,p.x*uTurn.y+p.y*uTurn.x,p.z);vN=vec3(n.x*uTurn.x-n.y*uTurn.y,n.x*uTurn.y+n.y*uTurn.x,n.z);
      vec3 d=vec3(vP.xy,vP.z*uFlip)-vec3(uEye.xy,uEye.z*uFlip);
      gl_Position=vec4((d.x-uLens.z*d.y)/uLens.x,(d.z-uLens.w*d.y)/uLens.y,(d.y*60.2-24.)/59.8,d.y);
    }`
    // uKind: 0 body, 1 glass, 2 tyre, 3 wheel, 4 the dark inside of the arch.
    const carShader=common+`
    in vec3 vP,vO;centroid in vec3 vN;in vec2 vT;out vec4 o4;uniform int uKind;uniform float uFlip;uniform vec3 uPaint,uFleck,uHue,uRim;
    float gap(float d){float w=length(fwidth(vO));return clamp((.0024+w*.5-abs(d))/w,0.,1.)*min(1.,.0052/w);}
    void main(){
      vec3 n=normalize(vN),v=normalize(uEye-vP),p=vO,glow=vec3(0),base=uPaint;bool inside=dot(n,v)<0.;if(inside)n=-n;
      float side=abs(p.y),dark=0.,rough=.006,f0=.045,shade=1.;vec3 fleck=mix(uHue,uFleck,smoothstep(.25,.85,dot(n,v)));
      float arch=min(length(p.xz-vec2(FX,WZ)),length(p.xz-vec2(RX,WZ)))-ARCH;if((uKind==0&&side>.55&&arch<0.)||(uKind==1&&p.z<.79))discard;
      if(uKind==4||(uKind==0&&inside)){o4=uFlip<0.?vec4(0.,0.,0.,.3):vec4(film(vec3(.0012),gl_FragCoord.xy),1);return;}
      if(uKind==0){
        rough+=.15*(1.-smoothstep(.01,.08,arch))*smoothstep(.7,.85,side);
        // The lower edge is plain black. Then come the thin lines between the panels.
        float sill=.228+.17*smoothstep(3.95,4.5,p.x)+.035*smoothstep(.5,.05,p.x);
        if(p.z<sill){base=vec3(.010);fleck=vec3(0);rough=.09;}
        if(side>.5&&p.z>.27&&p.z<.93){
          float front=p.x-1.44-.10*(p.z-.55),back=p.x-2.74-.67*(p.z-.28)*(p.z-.28);dark=max(gap(front),gap(back));if(front>0.&&back<0.)dark=max(dark,gap(p.z-.27));
        }
        if(p.z>.6&&p.x<1.42){float e=.60+.10*smoothstep(.1,1.2,p.x);if(p.x>.26)dark=max(dark,gap(side-e));if(side<e)dark=max(dark,gap(p.x-.26));}
        // One red line across the tail, two white ones at the nose.
        float w=fwidth(p.z),l=abs(p.z-.79);
        if(p.x>3.6){float on=smoothstep(4.12,4.17,p.x);if(l<.026&&on>0.){base=vec3(.004);fleck=vec3(0);}glow=on*uLamp*(mix(vec3(1.5,.02,.012),vec3(3.4,.34,.2),clamp(1.-l/.006,0.,1.))*clamp((.0095+w*.5-l)/w,0.,1.));glow+=uLamp*vec3(.20,.003,.002)*exp(-length(vec2(l,max(0.,4.17-p.x)))*26.);}
        l=abs(p.z-.545);if(p.x<.46)glow=vec3(1.5,1.6,1.7)*clamp((.0055+w*.5-l)/w,0.,1.)*clamp((side-.40)/fwidth(side)+.5,0.,1.)*uLamp;
      }
      if(uKind==1){
        base=vec3(.004);fleck=vec3(0);f0=.05;rough=.004;
        float i=vT.x,j=vT.y,wi=fwidth(i),wj=fwidth(j);
        dark=max((1.-smoothstep(.5,1.3,abs(j-3.12)/wj))*step(.9,i)*step(i,7.6),max((1.-smoothstep(.5,1.3,abs(i-4.45-.10*j)/wi))*step(3.12,j),max(1.-smoothstep(.5,1.3,abs(i-2.55+.05*j*j)/wi),1.-smoothstep(.5,1.3,abs(i-6.1-.04*j*j)/wi))*step(j,3.12)));
      }
      if(uKind>1){float out1=abs(dot(n,vec3(-uTurn.y,uTurn.x,0)));shade=mix(1.,smoothstep(.2,.7,out1),smoothstep(.1,.34,p.z));}
      if(uKind==2){base=vec3(.016);fleck=vec3(0);f0=.03;rough=.35;}
      if(uKind==3){
        // Twelve slots in a flat wheel.
        float r=vT.y;base=uRim*.25;fleck=uRim;f0=.30;rough=.05+.25*smoothstep(.248,.262,r);
        float k=6.28318/12.,a=vT.x+.9*(r-.1);vec2 b=abs(vec2(r-.166,(a-k*floor(a/k+.5))*r))-vec2(.074,.006+.055*(r-.06));
        float d=length(max(b,0.))+min(max(b.x,b.y),0.)-.006,hole=r<.262?clamp(.5-d/max(fwidth(d),1e-4),0.,1.):0.,ring=1.-smoothstep(.0,.004,abs(r-.056));
        dark=max(hole,ring*.7);f0=mix(f0+.4*exp(-d*d*62500.)*step(r,.262),0.,hole);base*=1.-hole;fleck*=1.-hole;
      }
      float nv=max(dot(n,v),.02),f=f0+(1.-f0)*pow(1.-nv,5.);vec3 r=reflect(-v,n);
      vec3 c=room(vP+n*.002,r,rough+.6*length(fwidth(r)))*f*shade;
      // A dim white card stands behind the camera. It gives the doors a soft shape.
      if(uKind<2){float e=(r.z+.10)/.24;c+=f*uPower*.03*exp(-e*e)*smoothstep(-.1,-.85,r.y);}
      vec2 q=near(vP,r);float a=q.x/(q.y+.25),ao=mix(.35,1.,smoothstep(.1,.7,p.z+.4*n.z))*shade;
      c+=base*(lit(vP,n,false)+uFill*.6*(.6+.4*n.z)+uPower*(uKind==3?.004:.0016))*ao+fleck*uPower*uR*(.55*exp(-a*a*20.)+.12*exp(-a*a*2.5))/(q.y+.6)*ao;
      c=mix(c,c*.05,dark)+glow;
      o4=uFlip<0.?vec4(c/(1.+c),.3+.7*clamp(vP.z/1.5,0.,1.)):vec4(film(c,gl_FragCoord.xy),1);
    }`
    // ---- The road at night. Only the headlamps light it.
    const lamps=common+`
    uniform float uGo,uHigh,uBend;
    float beam(vec3 q){
      float e=0.;
      for(int i=0;i<2;i++){
        vec3 v=q-vec3(i==0?-.7:.7,2.25,.6);if(v.y<.1)continue;float r2=dot(v,v),h=v.x/v.y,u=v.z/v.y;
        float low=exp(-h*h*4.)*((1.-smoothstep(-.012,.010,u-.012*smoothstep(0.,.12,h)))*exp(-abs(u+.01)*6.)+.010*exp(-abs(u)*3.));
        float high=exp(-h*h*18.)*exp(-u*u*90.)*1.5+exp(-h*h*3.5)*exp(-abs(u)*5.)*.30;
        e+=mix(low,low*.85+high,uHigh)/(pow(r2,.8)+4.);
      }
      return e*150.;
    }
    `
    const roadShader=lamps+`
    in vec2 vC;out vec4 o4;
    float stripe(float x,float at,float w){return clamp((.06+w*.5-abs(x-at))/w,0.,1.)*min(1.,.12/w);}
    void main(){
      ${see}vec3 c;float t=d.z<-1e-4?-uEye.z/d.z:1e6;
      vec3 night=sky(d);
      if(t<240.){
        vec3 q=uEye+d*t;float x=q.x-uBend*q.y*q.y,s=q.y+uGo,w=max(fwidth(x),.004),ws=max(fwidth(s),.01);
        float grain=mix(noise(vec2(x,s)*42.),.5,smoothstep(.012,.06,ws)),soil=fbm(vec2(x*1.3,s*.35));
        float dash=clamp((1.5-abs(fract(s/9.-.722)-.5)*9.)/ws+.5,0.,1.),paint=max(max(stripe(x,1.85,w),stripe(x,-5.55,w)),stripe(x,-1.85,w)*dash);
        float verge=x>-2.?smoothstep(2.2,2.4,x):1.-smoothstep(-6.1,-5.9,x);
        vec3 col=mix(vec3(.085,.085,.09)*(.7+.5*soil)*(.55+.9*grain),vec3(.05,.062,.03)*(.25+1.5*fbm(vec2(x,s)*mix(4.,1.2,smoothstep(.02,.2,ws)))),verge);
        col=mix(col,vec3(.8,.8,.78),paint*(.7+.3*grain)*(1.-verge));
        float r=max(1.,q.y-2.);c=col*(beam(q)*(.16+.6/r)+.010);
        // The tail lamp on the asphalt behind the car.
        float red=0.;for(int i=0;i<4;i++){vec3 l=vec3(-.75+.5*float(i),-2.3,.79)-q;float r2=dot(l,l);red+=max(0.,l.y)*l.z/(r2*r2+.02);}
        c+=col*vec3(.55,.01,.007)*red*uLamp;c*=1.-.92*(1.-smoothstep(.75,1.25,max(abs(q.x),abs(q.y)/2.35)));
        c=mix(c,vec3(.006,.007,.010),1.-exp(-t*.010));
      }else{
        // Pines against the last light.
        float x=d.x/d.y+uGo*.0002,base=.004+.034*fbm(vec2(x*4.,3.)),trees=base;
        for(int i=0;i<3;i++){float s=x*(95.+41.*float(i)),n=hash(vec2(floor(s),float(i)+2.));trees=max(trees,base+(.004+.017*n)*(1.-abs(fract(s)-.5)*2.));}
        c=mix(vec3(.0011,.0013,.0014),night,smoothstep(-.0007,.0007,d.z/d.y-trees));
      }
      c+=vec3(.95,.97,1.)*mix(.006,.020,uHigh)*exp(-abs(d.x-uBend*40.)*7.)*exp(-abs(d.z+.004)*mix(26.,11.,uHigh));
      o4=vec4(film(c,gl_FragCoord.xy),1);
    }`
    const signVertex=`#version 300 es
    in vec2 aC;uniform vec3 uEye,uAt;uniform vec2 uDim;uniform vec4 uLens;out vec2 vU;out vec3 vP;
    void main(){vU=aC*.5+.5;vP=uAt+vec3(aC.x*.5*uDim.x,0.,vU.y*uDim.y);vec3 d=vP-uEye;gl_Position=vec4((d.x-uLens.z*d.y)/uLens.x,(d.z-uLens.w*d.y)/uLens.y,(d.y*60.2-24.)/59.8,d.y);}`
    // Sheeting on a road sign sends light back to the driver. Up close its small cells show.
    const signShader=lamps+`
    in vec2 vU;in vec3 vP;out vec4 o4;uniform sampler2D uFace;uniform float uShine;
    void main(){
      vec4 t=texture(uFace,vec2(vU.x,1.-vU.y));if(t.a<.02)discard;vec3 col=pow(t.rgb/max(t.a,.01),vec3(2.2)),v=vP-vec3(0,2.25,.6);float r2=dot(v,v),h=v.x/max(v.y,1.),u=v.z/max(v.y,1.);
      float back=mix(.75/(1.+r2/420.),2./(1.+r2/2600.),uHigh)*exp(-h*h*.9-u*u*.7)*uShine;
      vec2 g=vP.xz*vec2(1.,1.1547)*26.;g.x+=.5*mod(floor(g.y),2.);vec2 e=abs(fract(g)-.5);float cell=1.-.16*smoothstep(.36,.5,max(e.x,e.y))*(1.-smoothstep(.15,.6,fwidth(vP.x)*26.));
      vec3 c=col*(back*cell+beam(vP)*.05+.008);c=mix(c,vec3(.008,.009,.012),1.-exp(-(vP.y-uEye.y)*.007));
      o4=vec4(film(c,gl_FragCoord.xy)*t.a,t.a);
    }`
    function studio(el){
      const g=el.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return null
      const make=(vs,fs)=>{
        const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}
        ;['aP','aN','aT','aC'].forEach((n,i)=>g.bindAttribLocation(p,i,n));g.linkProgram(p)
        const at={};return {p,u:n=>n in at?at[n]:at[n]=g.getUniformLocation(p,n)}
      }
      const programs={},source={room:[flat,roomShader],bar:[flat,barShader],car:[carVertex,carShader],road:[flat,roadShader],sign:[signVertex,signShader]}
      const program=n=>programs[n]||(programs[n]=make(...source[n]))
      const buffer=(i,data,size)=>{g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,size,g.FLOAT,false,0,0)}
      const solid=m=>{const v=g.createVertexArray();g.bindVertexArray(v);buffer(0,m.P,3);buffer(1,m.N,3);buffer(2,m.T,2);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,m.I,g.STATIC_DRAW);return {v,n:m.I.length}}
      const plane=list=>{const v=g.createVertexArray();g.bindVertexArray(v);buffer(3,new Float32Array(list),2);return v}
      const cover=plane([-1,-1,3,-1,-1,3]),square=plane([-1,-1,1,-1,-1,1,1,1])
      const shell=solid(body()),glass=solid(canopy())
      const tyre=solid(lathe([[.262,-.12],[.275,-.128],[.300,-.133],[.330,-.132],[.350,-.122],[.360,-.10],[.362,-.06],[.362,0],[.362,.06],[.360,.10],[.350,.122],[.330,.132],[.300,.133],[.275,.128],[.262,.12]]))
      const wheel=solid(lathe([[.273,.118],[.265,.126],[.255,.115],[.246,.098],[.2,.092],[.14,.093],[.08,.096],[.04,.099],[0,.1]])),well=solid(lathe([[ARCH,-.28],[ARCH,-.05],[ARCH,-.05]])),back=solid(lathe([[ARCH,-.1],[0,-.1]],24))
      const texture=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t}
      // A picture drawn on a canvas becomes the wall or a sign.
      const painted=(t,w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);return t}
      const word=texture(),mirror=texture(),depth=g.createRenderbuffer(),frame=g.createFramebuffer();let mw=0,mh=0
      g.bindTexture(g.TEXTURE_2D,mirror);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)
      painted(word,4,4,c=>c.fillRect(0,0,4,4))
      const set=(name,s,flip=1)=>{
        const {p,u}=program(name);g.useProgram(p);g.uniform3f(u('uEye'),s.eye[0],s.eye[1],s.eye[2]*flip);g.uniform3f(u('uA'),...s.a);g.uniform3f(u('uB'),...s.b);g.uniform4f(u('uLens'),...s.lens);g.uniform4f(u('uSign'),...s.sign)
        for(const [n,v] of [['uR',.085],['uPower',s.power],['uWall',s.wall],['uFill',s.fill],['uGain',s.ink],['uLamp',s.lamp],['uGo',s.go||0],['uHigh',s.high||0],['uBend',s.bend||0]])g.uniform1f(u(n),v)
        g.uniform2f(u('uTurn'),Math.cos(s.turn),Math.sin(s.turn));g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,word);g.uniform1i(u('uWord'),0);return u
      }
      const car=(s,flip)=>{
        const u=set('car',s,flip);g.uniform1f(u('uFlip'),flip);for(const [n,k] of [['uPaint','base'],['uFleck','fleck'],['uHue','hue'],['uRim','rim']])g.uniform3f(u(n),...s[k])
        const part=(m,kind,at=[0,0,0],spin=0)=>{g.bindVertexArray(m.v);g.uniform1i(u('uKind'),kind);g.uniform3f(u('uPart'),...at);g.uniform2f(u('uSpin'),Math.cos(spin),Math.sin(spin));for(const y of [1,-1]){g.uniform1f(u('uSide'),y);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_SHORT,0)}}
        part(shell,0);part(glass,1);for(const [x,y] of [[FX,.815],[RX,.835]]){part(tyre,2,[x,y,WZ],s.spin);part(wheel,3,[x,y,WZ],s.spin);part(well,4,[x,.94,WZ]);part(back,4,[x,.8,WZ])}
      }
      function indoors(s){
        const W=el.width,H=el.height
        if(mw!==W>>1||mh!==H>>1){
          mw=W>>1;mh=H>>1;g.bindTexture(g.TEXTURE_2D,mirror);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,mw,mh,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindRenderbuffer(g.RENDERBUFFER,depth);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,mw,mh)
          g.bindFramebuffer(g.FRAMEBUFFER,frame);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,mirror,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,depth)
        }
        // First the car upside down under the floor, for the reflection. Then the room, the car and the bar.
        g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.bindFramebuffer(g.FRAMEBUFFER,frame);g.viewport(0,0,mw,mh);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);car(s,-1)
        g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,mirror);g.generateMipmap(g.TEXTURE_2D)
        g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.DEPTH_TEST)
        const u=set('room',s);g.uniform1i(u('uMirror'),1);g.uniform2f(u('uSize'),W,H);g.bindVertexArray(cover);g.drawArrays(g.TRIANGLES,0,3)
        g.enable(g.DEPTH_TEST);car(s,1);g.disable(g.DEPTH_TEST)
        set('bar',s);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(cover);g.drawArrays(g.TRIANGLES,0,3)
      }
      function outdoors(s,things){
        g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,el.width,el.height);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT)
        set('road',s);g.bindVertexArray(cover);g.drawArrays(g.TRIANGLES,0,3)
        g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const u=set('sign',s);g.bindVertexArray(square);g.activeTexture(g.TEXTURE2);g.uniform1i(u('uFace'),2)
        for(const t of things){g.bindTexture(g.TEXTURE_2D,t.face);g.uniform3f(u('uAt'),...t.at);g.uniform2f(u('uDim'),...t.dim);g.uniform1f(u('uShine'),t.shine);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
        g.disable(g.BLEND);g.enable(g.DEPTH_TEST);car(s,1)
      }
      return {indoors,outdoors,texture,painted,word}
    }

    // ---- The page.
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches,deg=Math.PI/180,main=$('main'),shot=$('#shot'),glow=$('#glow')
    const press=(list,i)=>list.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
    const black={base:[.012,.012,.013],fleck:[.2,.2,.21],hue:[.2,.2,.21],rim:[.75,.75,.76]}
    const paints=[
      {name:'Rook',text:'Plain black with a fine grey flake. It costs nothing extra.',cost:62400,ready:'March',chip:'linear-gradient(100deg,#0c0c0d,#2e2e31 55%,#0f0f10)',...black},
      {name:'Raven',text:'Black until the light moves. Then it turns green and violet.',cost:64200,ready:'June',chip:'linear-gradient(100deg,#0b1a1c,#1c6a5c 45%,#46266e 80%,#120c1c)',...black,base:[.006,.009,.014],fleck:[.05,.95,.72],hue:[.85,.14,1.35]},
      {name:'Jay',text:'The small blue feather on the wing of a jay, made car size.',cost:63600,ready:'April',chip:'linear-gradient(100deg,#0b2a6a,#2f7de6 55%,#0d3480)',...black,base:[.022,.10,.38],fleck:[.05,.27,1.05],hue:[.04,.16,.82]},
      {name:'Magpie',text:'White below and black above. It shows every change in the light.',cost:63600,ready:'April',chip:'linear-gradient(180deg,#111113 38%,#ecebe6 38%)',...black,base:[.80,.80,.77],fleck:[.02,.02,.02],hue:[.02,.02,.02]},
      {name:'Chough',text:'Black with red wheels. The bird has red legs.',cost:63300,ready:'May',chip:'linear-gradient(180deg,#151517 62%,#d5231a 62%)',...black,rim:[3.6,.06,.035]}
    ]
    // Every number that can glide from one value to the next, and how quickly it does.
    const pace={turn:2.6,hang:2.6,wide:2.6,look:2.6,psi:7,along:7,power:5,lamp:6,ink:9,high:7},now={turn:-.62,hang:-.62,wide:6.1,look:0,psi:26,along:.2,power:20,lamp:1,ink:1,high:0},goal={...now}
    for(const k of ['base','fleck','hue','rim'])for(let i=0;i<3;i++){pace[k+i]=4;now[k+i]=goal[k+i]=black[k][i]}
    // The three views. The bar hangs still while the car turns below it, because rear and front use the same angle.
    const sides=[{turn:-.62,hang:-.62,wide:2.15,look:1.42},{turn:0,hang:0,wide:4.9,look:0},{turn:2.52,hang:-.62,wide:2.4,look:1.25}]
    const pose=[{side:0,psi:26,along:.2},{side:2,psi:32,along:-.1}]
    let S=null,screen=0,chosen=2,written='',wanted='Corvid',go=0,want=0,speed=0,W=0,H=0,fit=1,slow=0,last=0,asked=0,opening=-1,seen=false,hung=null
    const tall=()=>W<H*.86,here=()=>$('.room:not([hidden])')
    // Without WebGL, or when the browser takes it away, the still pictures show.
    function light(){try{S=studio(shot)}catch(e){S=null}main.classList.toggle('live',!!S);written='';hung=post=stud=null;signs.length=0}

    // The name on the wall. It fills its box, so a new name is painted at the same size.
    const letters={}
    function write(text){
      const font=letters.tall?'900 400px "Archivo Tall"':'850 400px "Archivo Condensed"',c=document.createElement('canvas').getContext('2d');c.font=font
      const m=c.measureText(text.toUpperCase()),l=m.actualBoundingBoxLeft,w=l+m.actualBoundingBoxRight,up=m.actualBoundingBoxAscent,h=up+m.actualBoundingBoxDescent
      letters.ratio=w/h;S.painted(S.word,3072,960,(d,a,b)=>{d.fillRect(0,0,a,b);d.fillStyle='#fff';d.font=font;d.setTransform(a/w/1.2,0,0,b/h/1.2,a/12,b/12);d.fillText(text.toUpperCase(),l,up)});written=text
    }
    const three=k=>[now[k+0],now[k+1],now[k+2]]
    function draw(sharp){
      const room=here();if(!S||document.hidden||!room)return
      W=main.clientWidth;H=room.offsetHeight;$('#scene').style.height=H+'px'
      const best=Math.min(2,devicePixelRatio||1,Math.sqrt(2.6e6/(W*H)))*sharp,w=Math.round(W*best),h=Math.round(H*best);if(shot.width!==w||shot.height!==h){shot.width=w;shot.height=h}
      const T=$('header').offsetHeight,floor=room.querySelector('.foot').offsetTop,s={base:three('base'),fleck:three('fleck'),hue:three('hue'),rim:three('rim'),lamp:now.lamp,spin:0}
      if(screen===2)road(s,T,floor);else hall(s,T,floor)
      seen=true;const q=Math.min(8,Math.sqrt(W*H/2e4));glow.width=W/q;glow.height=H/q;glow.getContext('2d').drawImage(shot,0,0,glow.width,glow.height)
    }
    function hall(s,T,floor){
      // The camera looks straight at the wall, so the name stays square. k is pixels for one metre at the car.
      const up=tall(),D=11,eye=1.05,wall=1.9,k=up?Math.min(W/now.wide,(floor-T)/2.95):Math.min(W/6.1,(floor-T)/2.66),ground=floor-(up?.3*k+Math.max(0,floor-T-2.95*k)*.34:(screen?.17:.02)*k),sky=ground-eye*k,tx=W/2/k/D
      Object.assign(s,{eye:[0,-D,eye],lens:[tx,tx*H/W,(up?now.look:0)/D,(sky-H/2)/k/D],wall,fill:.05,power:now.power,turn:now.turn})
      if(written!==wanted||letters.tall!==up){if(still||now.ink<.03||!written||letters.tall!==up){letters.tall=up;write(wanted);if(still)now.ink=1;goal.ink=1}else goal.ink=0}
      s.ink=now.ink
      // The painted board is a fifth larger than the word, so a soft reflection has an edge to fade into.
      const kw=k*D/(D+wall),top=sky-(screen?1.08:1.13)*k,high=Math.min((screen?1.08:1.32)*k,W*.92/letters.ratio*(up?1.7:1.02)),wide=Math.min(W*(up?.92:.945),high*letters.ratio*1.22)
      s.sign=[-wide*.6/kw+s.lens[2]*(D+wall),eye+(sky-top-high*1.1)/kw,wide*1.2/kw,high*1.2/kw]
      // The bar swings round the length of the car, from behind the roof to the near side.
      const f=now.hang,q=now.psi*deg,end=e=>{const l=now.along+e*1.75;return [l*Math.cos(f),l*Math.sin(f)-Math.sin(q)*1.75,.75+Math.cos(q)*1.75]}
      s.a=end(-1);s.b=end(1);S.indoors(s)
    }

    // ---- The road: one figure on every sign.
    const facts=[['Range','540 km on one charge.'],['Charging','10 to 80 percent in 18 minutes.'],['Weight','1,690 kg with the battery.'],['Length','4.62 m from nose to tail.'],['0 to 100 km/h','3.9 seconds.'],['Your turn','Book a drive at night.']]
    const signAt=i=>52+63*i,stops=facts.map((_,i)=>signAt(i)-11),signs=[];let post=null,stud=null
    function plate(c,i,hang){
      const say=(t,x,y,px,weight=650,align='center',fill='#fff')=>{c.fillStyle=fill;c.font=weight+' '+px+'px Geist';c.letterSpacing=(-px*.03).toFixed(1)+'px';c.textAlign=align;c.fillText(t,x,y)}
      const box=(x,y,w,h,r,fill,line,width)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}}
      const board=(x,y,w,h,fill)=>{box(x,y,w,h,26,fill);box(x+12,y+12,w-24,h-24,17,0,'#fff',7)}
      const ring=(x,y,r)=>{for(const [q,fill] of [[1,'#fff'],[.975,'#d8160d'],[.79,'#fff']]){c.fillStyle=fill;c.beginPath();c.arc(x,y,r*q,0,7);c.fill()}}
      const wide=i===0||i===5
      // Posts below, or an arm above when the sign hangs over the road.
      c.fillStyle='#6d7073';if(hang){c.fillRect(0,22,640,20);for(const x of wide?[150,470]:[250,370])c.fillRect(x,30,14,90)}else for(const x of wide?[130,496]:[313])c.fillRect(x,300,14,500)
      if(wide)board(20,60,600,330,'#0a5a3c');c.lineJoin='round'
      if(i===0){say('Empty',66,166,88,600,'left');say('540',470,342,170,700,'right');say('km',488,342,72,600,'left')}
      if(i===1){
        board(110,50,420,430,'#0b45a0');box(232,96,124,184,14,'#fff');c.fillRect(210,280,168,18);c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.moveTo(356,176);c.lineTo(384,176);c.lineTo(384,248);c.arc(402,248,18,Math.PI,0,true);c.lineTo(420,156);c.lineTo(392,122);c.stroke()
        c.fillStyle='#0b45a0';c.beginPath();for(const [x,y] of [[306,118],[262,200],[290,200],[280,262],[328,176],[299,176]])c.lineTo(x,y);c.fill();say('18 min',320,424,104,680)
      }
      if(i===2){ring(320,256,212);say('1.69t',320,300,128,700,'center','#111')}
      if(i===3){ring(320,256,212);say('4.62m',320,276,100,700,'center','#111');c.fillStyle='#111';c.fillRect(200,328,240,12);for(const [x,d] of [[176,1],[464,-1]]){c.beginPath();c.moveTo(x,334);c.lineTo(x+d*36,310);c.lineTo(x+d*36,358);c.fill()}}
      if(i===4){ring(320,232,190);say('100',320,288,160,700,'center','#111');box(180,436,280,104,14,'#fff');box(189,445,262,86,8,0,'#111',5);say('in 3.9 s',320,508,64,680,'center','#111')}
      if(i===5){say('Test drives',62,184,86,620,'left');say('next exit',62,326,86,620,'left');c.strokeStyle='#fff';c.lineWidth=26;c.beginPath();c.moveTo(436,336);c.lineTo(530,242);c.stroke();c.fillStyle='#fff';c.beginPath();for(const [x,y] of [[570,202],[558,296],[476,214]])c.lineTo(x,y);c.fill()}
    }
    function road(s,T,floor){
      const up=tall()
      if(hung!==up){
        hung=up;facts.forEach((_,i)=>{signs[i]=S.painted(signs[i]||S.texture(),640,up?800:620,c=>plate(c,i,up))})
        stud=stud||S.painted(S.texture(),16,16,c=>{c.fillStyle='#fff';c.fillRect(0,0,16,16)})
        post=post||S.painted(S.texture(),64,256,c=>{c.fillStyle='#e9e8e2';c.beginPath();c.roundRect(12,0,40,256,16);c.fill();c.fillStyle='#111';c.fillRect(12,34,40,64);c.fillStyle='#ff4a2c';c.fillRect(24,42,16,48)})
      }
      const D=9.4,eye=2.15,k=up?W/3.05:Math.min(W/6,(floor-T)/2.45),ground=floor-(up?.10:-.22)*k,sky=ground-eye*k,tx=W/2/k/D,far=k*D/(D+11),high=up?Math.min(5.6,(sky-T-14)/far/.8):3.5,bend=.0009*Math.sin(go*.013),off=y=>bend*y*y,things=[]
      Object.assign(s,{eye:[up?.55:1,-D,eye],lens:[tx,tx*H/W,up?0:-W*.1/k/D,(sky-H/2)/k/D],turn:-Math.PI/2,wall:1e4,fill:.1,ink:0,sign:[0,0,1,1],power:0,a:[-1,0,9],b:[1,0,9],go,high:now.high,bend,spin:-go/.362})
      for(let y=(38-go%21)%21;y<170;y+=21)for(const x of [2.8,-6.5])things.push({y,at:[x+off(y),y,0],dim:[.24,.96],face:post,shine:.8})
      for(let y=(15.5-go%9)%9+9;y<130;y+=9)things.push({y,at:[off(y)-1.85,y,0],dim:[.13,.05],face:stud,shine:2.5})
      signs.forEach((face,i)=>{const y=signAt(i)-go;if(y>-6&&y<230)things.push({y,face,shine:1,at:[(up?.55:4)+off(y),y,up?eye+(sky-T-8)/far-high*1.25:0],dim:[high,high*(up?1.25:.96875)]})})
      S.outdoors(s,things.sort((a,b)=>b.y-a.y))
    }

    // Numbers glide to their goal. When nothing moves, nothing is drawn.
    const wake=()=>{if(!asked)asked=requestAnimationFrame(tick)}
    function tick(time){
      asked=0;const gone=last?time-last:16,dt=Math.min(.2,gone/1000);last=time;let busy=!!S&&!still&&written!==wanted&&screen<2
      // A slow computer gets fewer points while things move, and the full picture when they stop.
      slow=gone>42?slow+1:0;if(slow>2&&fit>.5){fit=Math.max(.5,fit*.75);slow=0}
      if(opening>=0){
        // The first pass: the bar lights up at the nose and travels to the tail.
        opening+=dt;const t=Math.min(1,opening/4.6),e=t*t*(3-2*t);now.psi=goal.psi=36-10*e;now.along=goal.along=-3.6+3.8*e;now.power=20*Math.min(1,opening*1.6)*(opening<.5&&Math.sin(opening*70)>.2?.25:1);goal.power=20
        if(t<1)busy=true;else opening=-1
      }
      for(const k in goal){const d=goal[k]-now[k];if(Math.abs(d)<(k==='power'?.02:.0008))now[k]=goal[k];else{now[k]+=d*(1-Math.exp(-dt*pace[k]));busy=true}}
      if(screen===2){
        const v=Math.max(-36,Math.min(36,(want-go)*1.9));speed+=(v-speed)*(1-Math.exp(-dt*3.4));goal.lamp=1+Math.max(0,Math.min(.9,(Math.abs(speed)-Math.abs(v))*.12))
        if(Math.abs(want-go)<.02&&Math.abs(speed)<.05){go=want;speed=0}else{go+=speed*dt;busy=true}
        tell()
      }
      draw(busy?fit:1);if(busy)wake()
    }
    const move=()=>{if(still){for(const k in goal)now[k]=goal[k];go=want;if(screen===2)tell()}if(!asked)last=0;wake()}

    function place(){
      const p=pose[screen]||pose[0],a=sides[p.side],paint=paints[screen?chosen:0];Object.assign(goal,{turn:a.turn,hang:a.hang,wide:a.wide,look:a.look,psi:p.psi,along:p.along,power:20,lamp:1})
      for(const k of ['base','fleck','hue','rim'])paint[k].forEach((v,i)=>{goal[k+i]=v})
      wanted=screen===1?paint.name:'Corvid';press(all('#sides button'),pose[0].side);$('#angle').value=pose[0].psi;$('#angle').setAttribute('aria-valuetext',Math.round(pose[0].psi)+' degrees')
    }
    function aim(psi,along){const p=pose[screen];opening=-1;p.psi=Math.max(-25,Math.min(98,psi));p.along=Math.max(-3,Math.min(3,along));place();move()}
    $('#angle').oninput=e=>aim(+e.target.value,pose[0].along)
    all('#sides button').forEach((b,i)=>b.onclick=()=>{opening=-1;pose[0].side=i;place();move()})

    function choose(i){
      chosen=i;const p=paints[i];press(all('#chips button'),i);$('#paintName').textContent=p.name;$('#about').textContent=p.text;$('#cost').textContent='$'+p.cost.toLocaleString('en-US');$('#ready').textContent='Ready in '+p.ready
    }
    paints.forEach((p,i)=>{const b=document.createElement('button'),c=document.createElement('i');c.style.setProperty('--c',p.chip);b.append(c,p.name);b.onclick=()=>{choose(i);place();move()};$('#chips').append(b)})

    // Driving: drag, wheel, arrow keys, the slider or the button.
    let told=-1
    function tell(){
      let i=stops.findIndex(s=>go<s+9);if(i<0)i=stops.length-1
      const bar=$('#road');bar.value=bar.matches(':focus,:active')?want:go
      if(i!==told){told=i;$('#fact').innerHTML='<strong></strong> <span></span>';$('#fact strong').textContent=facts[i][0]+(i===4?':':'.');$('#fact span').textContent=facts[i][1];$('#next').textContent=i===facts.length-1?'Drive again':'Next sign'}
    }
    const drive=to=>{want=Math.max(0,Math.min(stops.at(-1),to));move()}
    $('#next').onclick=()=>{const i=stops.findIndex(s=>s>want+2);if(i<0){go=0;drive(stops[0])}else drive(stops[i])}
    $('#road').oninput=e=>drive(+e.target.value)
    const beams=i=>{goal.high=i;press(all('#beams button'),i)}
    all('#beams button').forEach((b,i)=>b.onclick=()=>{beams(i);move()})
    $('#open').onclick=()=>{$('#book').hidden=false;$('#booked').textContent='';$('#place').focus()}
    $('#shut').onclick=()=>{$('#book').hidden=true;$('#open').focus()}
    $('#book').onkeydown=e=>{if(e.key==='Escape')$('#shut').click()}
    // A form cannot be sent from a sandboxed frame, so the button does the work.
    $('#confirm').onclick=()=>{$('#booked').textContent='Booked for '+$('#hour').value+'. '+$('#place').value+'. Bring your licence.'}

    let held=null
    for(const room of all('.room')){
      room.addEventListener('pointerdown',e=>{if(e.target.closest('.foot,#book')||e.button)return;held={x:e.clientX,y:e.clientY};room.setPointerCapture(e.pointerId)})
      room.addEventListener('pointermove',e=>{
        if(!held)return
        const dx=e.clientX-held.x,dy=e.clientY-held.y;held={x:e.clientX,y:e.clientY}
        if(screen===2)drive(want-dy*.16+dx*.05);else{const p=pose[screen];aim(p.psi+dy*.24,p.along+dx/W*(tall()?2.4:6.6))}
      })
      for(const t of ['pointerup','pointercancel'])room.addEventListener(t,()=>{held=null})
      room.addEventListener('keydown',e=>{
        const x={ArrowRight:1,ArrowLeft:-1}[e.key]||0,y={ArrowDown:1,ArrowUp:-1}[e.key]||0;if(e.target!==room||!x&&!y)return
        e.preventDefault();if(screen===2)drive(want+(x-y)*5);else{const p=pose[screen];aim(p.psi+y*5,p.along+x*.25)}
      })
    }
    $('#drive').addEventListener('wheel',e=>drive(want+(e.deltaY||e.deltaX)*.07),{passive:true})
    function enter(){
      const from=screen,first=!seen;screen=Number(document.body.dataset.screen)||0;place()
      if(screen===2){want=stops[0];go=still?want:Math.max(0,want-34);speed=still?0:12;$('#book').hidden=true;told=-1;tell()}
      if(first||from===2)for(const k in goal)now[k]=goal[k]
      if(first&&!screen&&!still)opening=0
      move()
    }
    choose(2);beams(0);light()
    shot.addEventListener('webglcontextlost',e=>{e.preventDefault();S=null;main.classList.remove('live')})
    shot.addEventListener('webglcontextrestored',()=>{light();move()})
    new MutationObserver(enter).observe(document.body,{attributes:true,attributeFilter:['data-screen']})
    addEventListener('resize',wake);document.addEventListener('visibilitychange',()=>{if(!document.hidden)move()})
    Promise.all(['850 40px "Archivo Condensed"','900 40px "Archivo Tall"','650 40px Geist'].map(f=>document.fonts.load(f,'CORVID 540 km'))).then(()=>{written='';hung=null;move()})
  }
})
