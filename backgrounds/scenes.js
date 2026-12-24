// 22 backgrounds, each one drawn as a small finished layout. The page, the copied code and the saved pictures all use these drawings.
// A drawing is a shader (glsl) or a canvas function (draw). art() prepares the picture a shader reads, over() draws on top of a shader.
// Every scene is planned for a frame of 16 by 9, or 9 by 16. In a shader the short side of that frame is 1 and 0,0 is the middle. In a canvas function it is 1000.
// A box of another shape gets the largest frame that fits, and the ground runs on to the edges. So nothing falls off the side.
// ink holds the colours, all worked out from one main colour. spot says where the subject sits on a wide and on a tall card.
const backgroundKit=(()=>{
const base=new URL('.',document.currentScript.src).href
// Small helpers. The copied code gets the ones it needs.
const help={
  // The same dice every time, so a picture never changes by itself.
  dice:seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
  // Fills a box with a picture and crops what does not fit. ax and ay say which part to keep, from 0 to 1.
  cover:(g,pic,x,y,w,h,ax=.5,ay=.5)=>{
    let W=pic.naturalWidth||pic.width,H=pic.naturalHeight||pic.height;const {a,b}=g.getTransform(),fit=()=>Math.max(w/W,h/H)
    // Some browsers skip dots when they make a picture much smaller in one go, so a large one is halved first.
    while(W>1&&fit()*Math.hypot(a,b)<.5){const c=document.createElement('canvas');c.width=W=Math.ceil(W/2);c.height=H=Math.ceil(H/2);c.getContext('2d').drawImage(pic,0,0,W,H);pic=c}
    const s=fit();g.drawImage(pic,(W-w/s)*ax,(H-h/s)*ay,w/s,h/s,x,y,w,h)
  },
  // Two colours mixed, both written as #rrggbb.
  blend:(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),
  // Soft hills between 0 and 1.
  hills:(x,y)=>{
    const r=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(y),s=t=>t*t*(3-2*t),a=s(x-i),b=s(y-j)
    return (r(i,j)*(1-a)+r(i+1,j)*a)*(1-b)+(r(i,j+1)*(1-a)+r(i+1,j+1)*a)*b
  },
  // A second canvas to work on.
  sheet:(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c.getContext('2d',{willReadFrequently:true})},
  // How light each point is, from 0 to 1. A photo of your own is stretched, so its darkest part turns black and its lightest white.
  levels:(v,own)=>{
    const t=Float32Array.from({length:v.length/4},(_,n)=>(v[n*4]*.3+v[n*4+1]*.59+v[n*4+2]*.11)/255);if(!own)return t
    const all=t.slice().sort(),low=all[all.length*.03|0],high=all[all.length*.97|0];return t.map(v=>Math.min(1,Math.max(0,(v-low)/Math.max(.05,high-low))))
  },
  // The short side of the 16 by 9 frame that fits in a box.
  frame:(w,h)=>Math.min(w,h,Math.max(w,h)*.5625),
  // Where the subject sits. In a box of another shape it keeps its share of the width and the height.
  put:(spot,w,h)=>{const wide=w>h,[x,y,z]=wide?spot.wide:spot.tall,k=frame(w,h);return [x*w/k*(wide?.5625:1),y*h/k*(wide?1:.5625),z]}
}
const {dice,cover,blend,hills,sheet,levels,frame,put}=help
const chunks={
  sq:'float sq(float x){return x*x;}',
  rnd:'float rnd(vec2 p){vec3 q=fract(p.xyx*vec3(.1381,.1097,.1213));q+=dot(q,q.yzx+27.31);return fract((q.x+q.y)*q.z);}',
  noise:'float noise(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y);}',
  cloud:'float cloud(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}'
}

// Lightness 0 to 1, strength 0 to about .3 and hue 0 to 360 into #rrggbb. Strength drops until a screen can show it.
const hex=(l,c,h)=>{
  for(l=Math.min(1,Math.max(0,l));;c-=.004){
    const a=c*Math.cos(h*Math.PI/180),b=c*Math.sin(h*Math.PI/180),L=(l+.3963377774*a+.2158037573*b)**3,M=(l-.1055613458*a-.0638541728*b)**3,S=(l-.0894841775*a-1.291485548*b)**3
    const rgb=[4.0767416621*L-3.3077115913*M+.2309699292*S,-1.2684380046*L+2.6097574011*M-.3413193965*S,-.0041960863*L-.7034186147*M+1.707614701*S]
    if(c<=0||rgb.every(v=>v>-.0005&&v<1.0005))return '#'+rgb.map(v=>Math.round(255*(v<=.0031308?12.92*Math.max(v,0):1.055*Math.min(v,1)**(1/2.4)-.055)).toString(16).padStart(2,'0')).join('')
  }
}
const lch=v=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b)
  const p=1.9779984951*l-2.428592205*m+.4505937099*s,q=.0259040371*l+.7827717662*m-.808675766*s
  return [.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(p,q),(Math.atan2(q,p)*180/Math.PI+360)%360]
}
const within=(v,a,b)=>Math.min(b,Math.max(a,v))

const scenes={
felt:{colour:'#e9ae34',uses:['rnd','noise','cloud'],
  // s is 1 for a strong colour and 0 for grey, so a grey stays grey everywhere.
  inks:(l,c,h,s)=>{const b=within(l,.5,.82);return [hex(b,within(c,0,.16),h),hex(b>.62?.55:.8,.17*s,h-52),hex(b>.62?.42:.72,.1*s,h+165),hex(b>.62?.56:.8,.11*s,h+75),hex(.94,.03*s,h+5),hex(.36,.05*s,h-30),b>.62?hex(.25,.055*s,h+165):hex(.96,.02*s,h)]},
  art(g,w,h,ink){
    // The left half holds the colours. The right half says how high each piece of felt lies.
    const W=w/2,wide=W>h,u=frame(W,h)/1000,grey=v=>'rgb('+Array(3).fill(Math.round(v*255))+')'
    const rect=(x,y,a,b,r)=>i=>g.roundRect(x+i,y+i,a-2*i,b-2*i,Math.max(3,r-i)),ball=(x,y,r)=>i=>g.arc(x,y,r-i,0,7)
    const poly=(...p)=>i=>{const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length;p.forEach(([x,y],n)=>{const d=Math.hypot(x-cx,y-cy),k=(d-i*1.9)/d;g[n?'lineTo':'moveTo'](cx+(x-cx)*k,cy+(y-cy)*k)});g.closePath()}
    g.lineJoin='round'
    const half=n=>{g.save();g.beginPath();g.rect(n*W,0,W,h);g.clip();g.translate(n*W,0);g.scale(u,u);if(wide)g.translate((W/u-1778)*.4,(h/u-1000)*.72);else g.transform(.82,0,0,.82,-400,h/u*.461)}
    const piece=(shape,colour,high,thread)=>{for(const n of [0,1]){
      half(n);g.beginPath();shape(0);g.fillStyle=n?grey(high):colour;g.fill()
      if(thread){g.beginPath();shape(8);g.setLineDash([5.5,18]);g.lineWidth=22;g.strokeStyle=n?grey(high+.28):thread;g.stroke()}
      g.restore()
    }}
    for(const n of [0,1]){g.fillStyle=n?'#000':ink[0];g.fillRect(n*W,0,W,h)}
    const [,red,blue,green,cream,brown]=ink,wheel=(x,r)=>{piece(ball(x,872-r,r),brown,.62,cream);piece(ball(x,872-r,r*.36),cream,.7)}
    piece(rect(-900,868,6000,30,10),brown,.34)
    piece(ball(742,352,46),cream,.4,blue);piece(ball(832,268,62),cream,.4,blue);piece(ball(962,196,48),cream,.4,blue)
    piece(poly([596,716],[492,842],[620,842]),blue,.38,cream)
    piece(rect(664,452,74,140,8),blue,.38,cream);piece(rect(636,420,130,46,16),brown,.5)
    piece(rect(570,556,330,230,70),red,.5,cream);piece(rect(852,410,220,376,24),blue,.56,cream);piece(rect(816,372,292,56,20),red,.64,cream)
    piece(rect(904,474,116,116,14),cream,.68,blue);piece(ball(574,664,34),cream,.62,red);piece(rect(690,556,30,228,4),cream,.58);piece(rect(780,556,30,228,4),cream,.58)
    piece(rect(1066,770,110,24,6),brown,.36);piece(rect(1466,770,110,24,6),brown,.36)
    piece(poly([1206,618],[1282,478],[1358,618]),red,.4,cream);piece(ball(1420,558,62),blue,.44,cream);piece(rect(1156,606,336,180,22),green,.54,cream)
    piece(rect(1594,470,136,136,14),cream,.4,blue);piece(rect(1556,606,336,180,22),red,.54,cream)
    wheel(664,60);wheel(808,60);wheel(976,74);wheel(1236,58);wheel(1412,58);wheel(1640,58)
  },sheetSize:(w,h)=>[w*2,h],
  glsl:`vec3 flatly(vec2 u){return texture2D(pic,vec2(clamp(u.x,.001,.999)*.5,u.y)).rgb;}
float high(vec2 u){return texture2D(pic,vec2(.5+clamp(u.x,.001,.999)*.5,u.y)).r;}
vec3 paint(vec2 p){
  // Loose hairs, lying in every direction.
  float hair=0.;
  for(int i=0;i<7;i++){
    float f=float(i),a=f*.9+3.2*noise(p*4.+f*5.3);
    vec2 d=vec2(cos(a),sin(a)),q=vec2(dot(p,d),dot(p,vec2(-d.y,d.x)));
    float n=noise(vec2(q.x*34.+f*17.,q.y*300.));
    hair+=smoothstep(.68,1.,n)-smoothstep(.3,0.,n);
  }
  float lump=cloud(p*19.);
  // The hairs fray every edge a little.
  vec2 px=frame/size,u=gl_FragCoord.xy/size+(vec2(noise(p*190.),noise(p*190.+40.))-.5)*.0062*px+(vec2(noise(p*60.),noise(p*60.+9.))-.5)*.0022*px;
  vec3 c=flatly(u);
  // Light from the upper left, a soft shadow to the lower right.
  vec2 l=vec2(-.55,.83);
  float h=high(u),edge=0.,shade=0.;
  for(int i=1;i<8;i++){float f=float(i);edge+=high(u-l*f*.0019*px)-high(u+l*f*.0019*px);shade+=clamp((high(u+l*f*.0052*px)-h)*2.2-f*.03,0.,1.);}
  c*=1.+.075*hair+.34*(lump-.5);
  c*=1.-.62*(1.-exp(-shade*.55));
  return c*(1.+.15*max(edge,-1.6)*smoothstep(.02,.3,h))+.018*hair;
}`,
  words:{face:'Kettle Lane',top:'Toy library',head:'Borrow a train',foot:'Saturdays, 10 to 12',size:15.4,lead:.92,small:['Overpass',750],dark:6,
    wide:{head:[5,17,33,26,'l','t'],foot:[5,57.5,'l',24]},tall:{head:[7,11,86,26,'l','t']}}},

grass:{colour:'#3f8f3a',needs:['dice','hills','blend'],
  inks:(l,c,h,s)=>[hex(.21,.058*s,h-2),hex(.325,.092*s,h-2),hex(.425,.125*s,h-6),hex(.58,.15*s,h-15),hex(.96,.015*s,h-30)],
  spot:{wide:[889,368,262],tall:[500,1290,335]},
  draw(g,w,h,ink,pic,time,spot){
    const [cx,cy,R]=spot,d=dice(7),short=frame(w,h),q=Math.min(1.35,Math.sqrt(2.1e6/(w*h))),X=Math.round(w*q),Y=Math.round(h*q),u=short*q/1000,W=X/u,H=Y/u
    // Two hundred thousand blades. As lines that would take seconds, so they are written straight into the pixels.
    const out=new ImageData(X,Y),px=new Uint32Array(out.data.buffer),pack=v=>parseInt('ff'+v.slice(5)+v.slice(3,5)+v.slice(1,3),16)
    const ramp=Array.from({length:128},(_,n)=>{const t=n/127;return pack(t<.35?blend(ink[0],ink[1],t/.35):t<.7?blend(ink[1],ink[2],(t-.35)/.35):blend(ink[2],ink[3],(t-.7)/.3))}),chalk=Array.from({length:128},(_,n)=>pack(blend(ink[2],ink[4],Math.min(1,.45+n/150))))
    px.fill(ramp[0])
    const blade=(x,y,lean,long,tone,set)=>{
      const n=long*u,curl=(d()-.5)*.03/u;let a=x*u,b=y*u
      for(let i=0;i<n;i++){const t=i/n,c=set[Math.max(0,Math.min(127,(tone-.16+t*.34)*127|0))],k=(b|0)*X+(a|0);if(a>1&&a<X-2&&b>0&&b<Y){px[k]=c;if(t<.75)px[k+1]=c;if(t<.3&&u>.8)px[k-1]=c}a+=Math.sin(lean);b-=Math.cos(lean);lean+=curl}
    }
    // Is there line paint on this spot? A circle, a line through it and the centre mark.
    const lined=(x,y)=>{const r=Math.hypot(x-cx,y-cy);return Math.abs(r-R)<14||Math.abs(y-cy)<14||r<34}
    for(let layer=0;layer<7;layer++)for(let n=W*H/(layer<2?66:58);n>0;n--){
      const x=d()*(W+40)-20,y=d()*(H+30),band=Math.floor(x/178)&1,lean=(band?-.5:.65)+(d()-.5)*1.7
      const white=layer>2&&lined(x+(d()-.5)*8,y+(d()-.5)*8)&&d()<.95,tone=layer/6*.46+(band?.2:.02)+(hills(x/130,y/130)-.5)*.28+(d()-.5)*.3
      blade(x,y,lean,(layer<2?22:14)+d()*15,white?tone+.25:tone,white?chalk:ramp)
    }
    const c=document.createElement('canvas');c.width=X;c.height=Y;c.getContext('2d').putImageData(out,0,0);g.imageSmoothingQuality='high';g.drawImage(c,3,3,X-6,Y-6,0,0,w,h)
    // The ball, worked out dot by dot: each point belongs to the nearest of its 32 patches.
    const z=short/1000,r=84,k=(1+Math.sqrt(5))/2,five=[],six=[],size=Math.ceil(r*2*z),ball=document.createElement('canvas'),b=ball.getContext('2d'),shot=b.createImageData(ball.width=ball.height=size,size)
    for(const a of [-1,1])for(const c of [-k,k])five.push([0,a,c],[a,c,0],[c,0,a])
    for(const a of [-1,1])for(const c of [-1,1]){for(const e of [-1,1])six.push([a,c,e]);six.push([0,a/k,c*k],[a/k,c*k,0],[a*k,0,c/k])}
    const turn=v=>{const n=Math.hypot(...v),[x,y,q]=v.map(e=>e/n),A=.5,B=.42,y1=y*Math.cos(A)-q*Math.sin(A),z1=y*Math.sin(A)+q*Math.cos(A);return [x*Math.cos(B)+z1*Math.sin(B),y1,z1*Math.cos(B)-x*Math.sin(B)]},F=five.map(turn),S=six.map(turn)
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      const x=(i+.5)/size*2-1,y=(j+.5)/size*2-1,q=x*x+y*y;if(q>1)continue
      const t=Math.sqrt(1-q),near=l=>{let a=-1,c=-1;for(const v of l){const e=v[0]*x+v[1]*y+v[2]*t;if(e>a){c=a;a=e}else if(e>c)c=e}return [Math.acos(a),Math.acos(c)]},[p]=near(F),[s,s2]=near(S)
      const black=p*1.16<s,seam=!black&&Math.min(p*1.16-s,s2-s)<.045,light=Math.max(0,-.5*x-.62*y+.6*t),v=(black?26:seam?120:236)*(.42+.66*light)+light**26*46
      shot.data.set([v,v*.99,v*.95,255*Math.min(1,(1-Math.sqrt(q))*r*z)],(j*size+i)*4)
    }
    b.putImageData(shot,0,0);g.scale(z,z)
    const dark=g.createRadialGradient(cx+38,cy+50,20,cx+38,cy+50,126);dark.addColorStop(0,'#000c');dark.addColorStop(.6,'#0006');dark.addColorStop(1,'#0000');g.fillStyle=dark;g.fillRect(cx-140,cy-120,330,330)
    g.drawImage(ball,cx-r,cy-r,r*2,r*2)
    // A few blades in front, so it sits in the grass and not on top of it.
    g.lineCap='round';for(let n=0;n<170;n++){const a=d()*Math.PI,x=cx+Math.cos(a)*(r-3),y=cy+Math.sin(a)*(r-3)+12;g.lineWidth=2.4;g.strokeStyle=blend(ink[1],ink[3],d());g.beginPath();g.moveTo(x,y);g.lineTo(x+(d()-.5)*14,y-9-d()*15);g.stroke()}
  },
  words:{face:'Archivo Extra Condensed',top:'Sunday league',head:'Boots on by ten',foot:'Bring a drink and a friend',upper:true,size:21,lead:.86,small:['Overpass',750],
    wide:{head:[4,58,92,36,'c','b'],foot:[95,6.4,'r',44]},tall:{head:[7,10,86,36,'l','t']}}},

paper:{colour:'#d8b98a',photo:'rhinoceros.webp',own:true,uses:['rnd','noise','cloud'],needs:['cover'],
  inks:(l,c,h,s)=>[hex(.875,.045*s,h),hex(.58,.09*s,h-22),hex(.22,.03*s,h-20),hex(.965,.025*s,h)],
  art(g,w,h,ink,pic,own){
    g.fillStyle='#fff';g.fillRect(0,0,w,h);const wide=w>h,W=pic.naturalWidth||pic.width,H=pic.naturalHeight||pic.height
    if(own)return cover(g,pic,wide?w*.42:0,wide?0:h*.4,wide?w*.58:w,wide?h:h*.6)
    const s=frame(w,h)*(wide?1.111:1.06)/W,x=w*(wide?1.004:1.03)-W*s,y=wide?h*.52-H*s*.5:h*.915-H*s;cover(g,pic,x,y,W*s,H*s)
    const fade=g.createLinearGradient(x,0,x+W*s*.07,0);fade.addColorStop(0,'#fff');fade.addColorStop(1,'#fff0');g.fillStyle=fade;g.fillRect(x-2,y,W*s*.07+2,H*s)
  },
  glsl:`vec3 paint(vec2 p){
  vec2 u=gl_FragCoord.xy/size;
  vec3 c=ink[0];
  // Age: slow clouds, darker towards the edges.
  c=mix(c,ink[1],.20*smoothstep(.42,.75,cloud(p*1.9+4.)));
  vec2 e=(.5-abs(u-.5))*size/frame;
  float rim=min(e.x,e.y)+.035*(cloud(p*7.)-.5);
  c=mix(c,ink[1],.55*exp(-max(rim,0.)*26.)+.10*exp(-max(rim,0.)*5.));
  // Foxing: small brown spots that spread into the paper.
  for(int i=0;i<3;i++){
    float f=float(i),n=5.+f*9.;vec2 q=p*n+f*13.,k=floor(q);
    vec2 o=vec2(rnd(k+3.),rnd(k+8.))*.6+.2;float r=.03+.13*rnd(k+21.)*rnd(k+5.);
    c=mix(c,ink[1],step(.62,rnd(k+f))*.42*smoothstep(r*1.6,0.,length(fract(q)-o)+.12*(noise(p*90.)-.5)*r*6.));
  }
  // Fibres and the fine ribs of a paper mould.
  float fine=noise(p*vec2(38.,520.))+noise(p*vec2(410.,60.)+9.)-1.;
  c*=1.+.035*fine+.05*(cloud(p*60.)-.5)+.010*sin(p.y*640.);
  // It was folded twice. One side of a fold catches light and the ridge is worn.
  vec2 f=vec2(p.x-spot.x,p.y-spot.y)+.0035*vec2(noise(p.yy*9.),noise(p.xx*9.))-.0017;
  vec2 lit=exp(-abs(f)*vec2(15.,17.))*sign(f);
  c*=1.+.075*lit.x-.085*lit.y;
  float worn=max(exp(-abs(f.x)*420.),exp(-abs(f.y)*420.))*(.35+.65*noise(p*46.));
  c=mix(c,ink[3],.75*worn);
  // Ink sinks in, and flakes off along the folds.
  float d=1.-texture2D(pic,u).r;
  d*=(.86+.22*(noise(p*330.)-.5))*(1.-.85*smoothstep(.25,.8,worn));
  return mix(c,ink[2],clamp(d,0.,1.)*.93);
}`,spot:{wide:[-.31,-.02,1],tall:[.0,.09,1]},
  words:{face:'Grenze Gotisch',weight:800,top:'Print room',head:'Drawn by a man who never saw one',foot:'Albrecht Dürer, 1515',by:true,size:10.4,lead:.92,small:['Alegreya Sans Text',700],dark:2,
    wide:{head:[5,19,31,62,'l','t']},tall:{head:[7,10,86,34,'l','t']}}},

graphite:{colour:'#8b8178',uses:['sq','rnd','noise','cloud'],
  inks:(l,c,h,s)=>[hex(.17,.022*s,h),hex(.44,.035*s,h),hex(.93,.022*s,h)],
  spot:{wide:[-.43,.10,.94],tall:[-.06,-.24,.90]},
  glsl:`// How high the pan stands at q: a lip, a sloping wall, a flat base and a handle with a hole.
float pan(vec2 q){
  float r=length(q),a=atan(q.y,q.x),lip=.40+.028*(exp(-sq((a-2.35)/.13))+exp(-sq((a+.79)/.13)));
  float h=smoothstep(lip+.004,lip-.008,r)*(1.-.72*smoothstep(lip-.022,lip-.082,r));
  vec2 t=mat2(.7071,.7071,-.7071,.7071)*q;t.x-=.38;
  float wide=mix(.040,.052,smoothstep(0.,.36,t.x)),d=max(length(vec2(t.x-clamp(t.x,0.,.34),t.y))-wide,-(length(vec2((t.x-.315)*.62,t.y))-.021));
  float grip=smoothstep(.004,-.016,d)*(.86-.20*smoothstep(-.014,-.034,d)*smoothstep(.0,.04,t.x)*smoothstep(.27,.23,t.x));
  return max(h,grip*smoothstep(-.022,.004,t.x+.0*t.y));
}
vec3 paint(vec2 p){
  vec2 q=(p-spot.xy)/spot.z;
  float k=frame;
  // Sand grain at three sizes, as iron comes out of a mould.
  float grain=noise(p*430.)*.5+noise(p*190.)*.3+noise(p*75.)*.2;
  float e=.0024;
  float h=pan(q),g=.0035*grain;
  vec2 slope=vec2(pan(q+vec2(e,0.))-pan(q-vec2(e,0.)),pan(q+vec2(0.,e))-pan(q-vec2(0.,e)))/(2.*e)*.052;
  float b=.0026;
  float on=smoothstep(.02,.06,h),base=smoothstep(.325,.31,length(q));
  slope+=mix(.55,.20,base)*(vec2(noise((p+vec2(b,0.))*300.)-noise((p-vec2(b,0.))*300.),noise((p+vec2(0.,b))*300.)-noise((p-vec2(0.,b))*300.)));
  slope+=base*.075*sin(length(q)*330.)*q/max(length(q),.01);
  vec3 n=normalize(vec3(-slope,1.));
  // One low lamp at the upper left.
  vec3 lamp=normalize(vec3(-.55,1.05,.86)-vec3(p*.5,0.)),half_=normalize(lamp+vec3(0.,0.,1.));
  float near=exp(-sq(length((p-vec2(spot.x-.22,spot.y+.30))*vec2(.78,1.))*1.15));
  float lit=max(dot(n,lamp),0.),shine=pow(max(dot(n,half_),0.),26.);
  float shade=0.;for(int i=1;i<9;i++)shade+=max(0.,pan(q+vec2(-.70,.72)*float(i)*.0088)-h-float(i)*.055);
  shade=exp(-shade*.75);
  float speck=pow(rnd(floor(gl_FragCoord.xy/max(1.,k/760.))),9.);
  vec3 c=mix(ink[0]*.55,ink[1],clamp((lit*.95*(.22+1.05*near)+.015)*shade,0.,1.35)*(.50+.80*grain))*(1.-.30*on);
  c+=ink[2]*base*.10*pow(max(dot(n,half_),0.),5.)*(.25+near)*shade;
  c+=ink[2]*(shine*(.04+.95*near)*(.40+speck*2.6)*shade*(.30+.70*grain)+speck*.10*near*shade);
  return c;
}`,
  words:{face:'BS Stencil',weight:800,top:'Cast iron',head:'Better every year',foot:'Wipe it, oil it, hang it up',upper:true,size:17,lead:.86,small:['Overpass',650],
    wide:{head:[59,20,36,60,'l','t'],top:[59,6.4],foot:[59,94,'l',36]},tall:{head:[7,9,86,34,'l','t']}}},

fluted:{colour:'#f7e6b0',photo:'citrus.webp',own:true,moves:true,ratio:1.25,needs:['cover','sheet'],uses:['sq'],
  inks:(l,c,h,s)=>[hex(.93,.055*s,h),hex(.99,.012*s,h),hex(.6,.1*s,h-8),hex(.27,.07*s,h+48)],
  art(g,w,h,ink,pic,own){
    if(own)return cover(g,pic,0,0,w,h)
    const wide=w>h,s=sheet(w,h);g.fillStyle=ink[0];g.fillRect(0,0,w,h)
    // Fruit on the side without words, fading into plain light.
    cover(s,pic,wide?w*.36:0,wide?0:h*.38,wide?w*.64:w,wide?h:h*.62)
    const fade=wide?s.createLinearGradient(w*.4,0,w*.62,0):s.createLinearGradient(0,h*.4,0,h*.56);fade.addColorStop(0,'#000');fade.addColorStop(1,'#0000')
    s.globalCompositeOperation='destination-out';s.fillStyle=fade;s.fillRect(0,0,w,h);g.globalCompositeOperation='multiply';g.drawImage(s.canvas,0,0,w,h)
  },
  glsl:`vec3 paint(vec2 p){
  // Every rib is a half-round rod. It bends a wide strip of the room into its own width, back to front.
  float ribs=17.,x=p.x*ribs,u=fract(x)*2.-1.,mid=(floor(x)+.5)/ribs;
  float bend=-u*(.55+.85*u*u);
  vec2 k=frame/size;
  vec3 c=vec3(0.);
  for(int i=0;i<9;i++){
    float f=(float(i)-4.)/4.;
    vec2 at=vec2(mid+bend*2.1/ribs+f*.012+.055*sin(time*.21),p.y+f*.006);
    c+=texture2D(pic,clamp(at*k+.5,.002,.998)).rgb;
  }
  c/=9.;
  // Dark in the groove, a bright line down the rod.
  float groove=pow(abs(u),7.);
  float calm=mix(.45,1.,smoothstep(-.25,.25,p.x));
  c*=1.-.40*groove*calm;
  c=mix(c,c*ink[0],.22);
  c+=calm*(ink[1]*.24*exp(-sq((u+.42)/.13))+.09*ink[1]*exp(-sq((u-.62)/.10)));
  return c;
}`,
  words:{face:'Fredoka',weight:650,top:'Juice bar',head:'Squeezed while you wait',foot:'Two oranges, one lime',size:11.6,lead:.96,small:['Fredoka',600],dark:3,
    wide:{head:[5,20,38,60,'l','t']},tall:{head:[7,12.5,80,25,'l','t'],foot:[7,7.6]}}},

water:{colour:'#3ec4cf',moves:true,ratio:1,uses:['sq','rnd','noise'],
  inks:(l,c,h,s)=>[hex(.80,.115*s,h),hex(.93,.05*s,h),hex(.42,.10*s,h+30),hex(.60,.19,28),hex(.98,.01*s,h),hex(.25,.07*s,h+34)],
  spot:{wide:[.16,0,.40],tall:[.23,0,.19]},
  glsl:`vec3 paint(vec2 p){
  // Fourteen waves make the surface. Where they curve like a lens, the light on the floor bunches up.
  vec2 slope=vec2(0.),w=p+.05*vec2(noise(p*2.7+time*.13),noise(p*2.7+7.-time*.11));
  float xx=0.,yy=0.,xy=0.;
  for(int i=0;i<14;i++){
    float f=float(i),a=f*2.39996+.35*sin(f*1.7),k=9.+f*3.1,s=.00235/(1.+f*.27);
    vec2 d=vec2(cos(a),sin(a));
    float t=dot(w,d)*k+time*(.55+.075*f)+f*1.9;
    slope+=d*k*s*cos(t);float b=-k*k*s*sin(t);
    xx+=d.x*d.x*b;yy+=d.y*d.y*b;xy+=d.x*d.y*b;
  }
  vec3 light=vec3(0.);
  for(int i=0;i<13;i++){vec3 k=vec3(.50,.52,.545)+float(i)*.047;light+=.158/(abs((1.+k*xx)*(1.+k*yy)-k*k*xy*xy)+.125);}
  light/=13.;
  vec2 f=p+slope*.30;
  // The tiled floor with its dark lane line, seen through all that.
  vec2 q=f*15.,id=floor(q),r=abs(fract(q)-.5);
  float lane=step(abs(id.x-floor((spot.x+spot.z)*15.)),1.),grout=smoothstep(.455,.49,max(r.x,r.y));
  vec3 c=mix(ink[0]*(.93+.12*rnd(id)),ink[2]*(.9+.2*rnd(id)),lane);
  c=mix(c,mix(c,ink[1],.5),grout*.75);
  c*=.82+.62*min(light,vec3(1.2));
  c+=ink[4]*pow(clamp(light-.24,0.,1.),vec3(1.35))*.72;
  // The rope floats on top and its shadow lies on the floor.
  float shadow=smoothstep(.06,.0,abs(f.x-spot.x-.055));
  c*=1.-.30*shadow;
  vec2 s=p+slope*.055;float along=s.y*21.,unit=floor(along),v=(fract(along)-.5)*1.18,across=(s.x-spot.x)*21.;
  float cork=max(abs(across)-.52,abs(v)-.46);
  float round_=sqrt(max(0.,1.-sq(across/.62)));
  vec3 cc=mix(ink[4],ink[3],step(.5,fract(unit*.25)))*(.46+.62*round_)+.35*pow(max(0.,1.-abs(across+.22)*3.4),3.);
  c=mix(c,cc,smoothstep(.05,-.03,cork));
  // The sky, broken up by the same waves.
  vec3 n=normalize(vec3(-slope*7.,1.));
  return c+ink[4]*pow(max(0.,dot(n,normalize(vec3(-.42,.52,.80)))),70.)*.42*(1.-smoothstep(.05,-.03,cork));
}`,
  words:{face:'Overpass',weight:850,top:'Lane swimming',head:'In before sunrise',foot:'Monday to Friday, from 6 am',size:14.6,lead:.94,small:['Overpass',750],dark:5,
    wide:{head:[5,30,49,64,'l','b'],foot:[5,13,'l',50]},tall:{head:[7,12.5,59,42,'l','t'],foot:[7,7.6]}}},

lens:{colour:'#c78a4c',photo:'bradbury.webp',own:true,uses:['rnd'],needs:['cover'],
  inks:(l,c,h,s)=>[hex(.16,.022*s,h),hex(.95,.03*s,h),hex(.62,.12*s,h)],
  art(g,w,h,ink,pic){cover(g,pic,0,0,w,h,.5,.34)},sheetSize:()=>[1024,1024],
  spot:{wide:[-.40,0,.462],tall:[0,-.31,.47]},
  glsl:`vec3 shot(vec2 q,float r,float k){
  // A straight wall lands on a curve: the further from the middle, the more it is squeezed.
  float a=min(r*k,1.02)*1.19;
  return texture2D(pic,.5+.5*q/max(r,.0001)*tan(a)/tan(1.19)*.985).rgb;
}
vec3 paint(vec2 p){
  vec2 q=(p-spot.xy)/spot.z;float r=length(q),px=2./frame/spot.z;
  vec3 c=ink[0]*(1.+.12*(rnd(gl_FragCoord.xy)-.5));
  // Each colour bends a little differently, which leaves fringes near the edge.
  vec3 v=vec3(shot(q,r,1.+.008*r*r).r,shot(q,r,1.).g,shot(q,r,1.-.010*r*r).b);
  v=pow(v,vec3(.92))*1.06*(1.-.55*smoothstep(.70,1.02,r));
  c=mix(c,v,smoothstep(1.+px,1.-px,r));
  // Two faint reflections inside the barrel.
  c+=ink[2]*.55*smoothstep(.016,0.,abs(r-1.022))*(.35+.65*smoothstep(-.4,1.,dot(normalize(q),vec2(-.6,.8))));
  c+=ink[2]*.13*smoothstep(.03,0.,abs(r-1.085))*smoothstep(0.,1.,dot(normalize(q),vec2(.7,-.7)));
  return c;
}`,
  words:{face:'Archivo Condensed',weight:850,top:'Fisheye hire',head:'Fit the whole room in',foot:'By the day, film included',size:12.4,lead:.92,small:['Archivo Condensed',850],
    wide:{head:[60,20,35,58,'l','t'],top:[60,6.4],foot:[60,94,'l',36]},tall:{head:[7,9,86,27,'l','t']}}},

iridescent:{colour:'#1f5f5b',moves:true,ratio:1.25,uses:['rnd','noise','cloud'],
  inks:(l,c,h,s)=>[hex(.215,.04*s,h),hex(.13,.03*s,h+10),hex(.95,.025*s,h),hex(.45,.06*s,h)],
  spot:{wide:[.42,-.02,.425],tall:[.06,-.33,.42]},
  glsl:`// Light bounces off both sides of the film. nm is its thickness in thousandths of a millimetre, tilt how far you look from straight on.
vec3 film(float nm,float tilt){
  float inside=sqrt(1.-(1.-tilt*tilt)/1.77);
  return .5-.5*cos(4.*3.14159*1.33*nm*inside/vec3(.635,.532,.452));
}
// A window with four panes, and a long lamp.
float room(vec3 d){
  vec2 w=d.xy/max(.25,d.z+1.);
  vec2 a=w-vec2(-.36,.40);a.x+=a.y*.18;
  float win=smoothstep(.17,.15,max(abs(a.x)*1.25,abs(a.y)))*smoothstep(.010,.018,min(abs(a.x),abs(a.y)));
  vec2 b=w-vec2(.44,-.18);return win+.42*smoothstep(.10,.02,length(b*vec2(2.6,.72)));
}
vec3 bubble(vec2 q,float seed,vec3 behind){
  float r=length(q);if(r>1.)return behind;
  vec3 n=vec3(q,sqrt(1.-r*r));
  // Water sinks, so the film is thin at the top and thick below, stirred by moving air.
  vec2 s=q*.8+seed;s+=.8*vec2(noise(s*1.5+time*.05),noise(s*1.5+5.-time*.045));s+=.35*vec2(noise(s*3.1),noise(s*3.1+9.));
  float nm=.13+.36*pow(.5-.5*q.y,1.15)+.24*(cloud(s*vec2(1.1,2.1))-.42);
  vec3 c=film(max(nm,.02),n.z);c=mix(vec3(dot(c,vec3(.34))),c,.80);
  float rim=pow(1.-n.z,1.9),sheen=smoothstep(.62,.86,r)*smoothstep(1.,.93,r)*smoothstep(.25,.95,dot(normalize(q+.0001),vec2(-.75,.66))),front=room(reflect(vec3(0.,0.,-1.),n)),back=room(reflect(vec3(0.,0.,-1.),vec3(-n.xy*.86,n.z)));
  float k=smoothstep(1.,.985,r);
  vec3 out_=behind*(1.-.35*rim)+c*(.115+1.25*rim+1.25*front+.45*back+.55*sheen)+.20*front+.10*sheen;
  return mix(behind,out_,k);
}
vec3 paint(vec2 p){
  vec3 c=mix(ink[0],ink[1],smoothstep(.1,1.05,length(p-vec2(spot.x-.1,spot.y+.1))));
  c=bubble((p-spot.xy-vec2(-.545,.385))/.085,3.,c);
  c=bubble((p-spot.xy-vec2(.39,-.39))/.052,8.,c);
  c=bubble((p-spot.xy-vec2(.36,.43))/.062,14.,c);
  c=bubble((p-spot.xy)/spot.z,21.,c);
  c=bubble((p-spot.xy-vec2(-.40,-.30))/.115,33.,c);
  return c+(rnd(gl_FragCoord.xy)-.5)*.012;
}`,
  words:{face:'Bodoni Moda',weight:400,top:'Science museum',head:'How thin is a bubble?',foot:'About a hundred times thinner than a hair',size:12.2,lead:.98,small:['Alegreya Sans Text',700],light:2,
    wide:{head:[5,20,42,56,'l','t']},tall:{head:[7,9,86,26,'l','t']}}},

blurred:{colour:'#f2b21c',photo:'poppies.webp',own:true,needs:['cover','sheet'],
  inks:(l,c,h,s)=>[hex(.24,.05*s,h+42),hex(.97,.03*s,h),hex(.8,.15*s,h)],
  spot:{wide:[1300,520,318],tall:[540,1190,350]},
  draw(g,w,h,ink,pic,time,spot){
    // Shrink the photo to a few dots, then let it grow back in small steps. That is a very wide, very smooth blur.
    let s=sheet(w>h?30:17,w>h?17:30);cover(s,pic,0,0,s.canvas.width,s.canvas.height)
    while(s.canvas.width<w/3){const b=sheet(s.canvas.width*1.6,s.canvas.height*1.6);b.imageSmoothingQuality='high';b.drawImage(s.canvas,0,0,b.canvas.width,b.canvas.height);s=b}
    g.imageSmoothingQuality='high';g.drawImage(s.canvas,0,0,w,h)
    // A tint of one dark colour, so words can sit on it.
    const tint=w>h?g.createLinearGradient(0,0,w*.86,0):g.createLinearGradient(0,0,0,h*.94);tint.addColorStop(0,ink[0]+'e0');tint.addColorStop(.45,ink[0]+'9c');tint.addColorStop(w>h?1:.8,ink[0]+'14');if(w<h)tint.addColorStop(1,ink[0]+'d8');g.fillStyle=tint;g.fillRect(0,0,w,h)
    // The hand lens shows what the blur is made of.
    const u=frame(w,h)/1000,[x,y,r]=spot;g.scale(u,u)
    const dark=g.createRadialGradient(x+26,y+40,r*.9,x+26,y+40,r*1.22);dark.addColorStop(0,'#0008');dark.addColorStop(1,'#0000');g.fillStyle=dark;g.beginPath();g.arc(x+26,y+40,r*1.25,0,7);g.fill()
    g.save();g.translate(x,y);g.rotate(.72);const wood=g.createLinearGradient(0,-26,0,26);wood.addColorStop(0,'#7a4a24');wood.addColorStop(.4,'#a86a35');wood.addColorStop(1,'#4c2a12');g.fillStyle=wood;g.beginPath();g.roundRect(r+34,-26,520,52,24);g.fill();g.fillStyle='#c9c4b6';g.fillRect(r-4,-19,48,38);g.restore()
    g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();cover(g,pic,x-r*1.62,y-r,r*3.24,r*2,.62,.9)
    const glass=g.createRadialGradient(x-r*.2,y-r*.25,r*.4,x,y,r);glass.addColorStop(0,'#fff0');glass.addColorStop(.86,'#0000');glass.addColorStop(1,'#0007');g.fillStyle=glass;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
    const metal=g.createConicGradient(-.8,x,y);['#f7f4ea','#8d897c','#e9e5d8','#75715f','#fffdf5','#96917f','#f7f4ea'].forEach((c,n)=>metal.addColorStop(n/6,c));g.strokeStyle=metal;g.lineWidth=19;g.beginPath();g.arc(x,y,r+6,0,7);g.stroke()
    g.strokeStyle='#0005';g.lineWidth=2;for(const o of [-4,16]){g.beginPath();g.arc(x,y,r+o,0,7);g.stroke()}
  },
  words:{face:'Alegreya Sans',weight:800,top:'Wildflower walk',head:'Go slowly, look closely',foot:'Every Sunday until the seeds drop',size:13.4,lead:.92,small:['Alegreya Sans Text',700],light:1,
    wide:{head:[5,23,47,57,'l','b']},tall:{head:[7,9,86,28,'l','t']}}},

thermal:{colour:'#e2542c',moves:true,pace:15,ratio:1,own:true,needs:['sheet','cover','hills','blend'],
  inks:(l,c,h,s)=>[hex(.17,.05*s,h+212),hex(.31,.07*s,h+205),hex(.37,.10*s,h-10),hex(.60,.20*s,h),hex(.80,.16*s,h+33),hex(.97,.06*s,h+62)],
  draw(g,w,h,ink,pic,time,spot,state){
    // A heat camera has only a few thousand dots, so this is drawn small and enlarged.
    const wide=w>h,k=.18,u=frame(w,h)/1000,W=w/u,H=h/u,X=Math.round(W*k),Y=Math.round(H*k),s=sheet(X,Y),own=!!state.photo,z=wide?1:.93,left=wide?W-1778:W/2-1140,down=wide?H-1000:H-978
    if(own)cover(s,state.photo,0,0,X,Y)
    else{
      const fill=(v,shape)=>{v=Math.round(v*255);s.fillStyle=`rgb(${v},${v},${v})`;s.beginPath();shape();s.fill()},box=(v,x,y,a,b)=>fill(v,()=>s.rect(x,y,a,b))
      // Heat that soaks through from behind.
      const soak=(v,x,y,a,b)=>{s.save();s.globalCompositeOperation='lighter';s.translate(x,y);s.scale(a,b);const r=s.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,`rgba(255,255,255,${v})`);r.addColorStop(1,'rgba(255,255,255,0)');s.fillStyle=r;s.fillRect(-1,-1,2,2);s.restore()}
      const sky=s.createLinearGradient(0,0,0,Y);sky.addColorStop(0,'#060606');sky.addColorStop(1,'#222');s.fillStyle=sky;s.fillRect(0,0,X,Y);s.scale(k,k);s.transform(z,0,0,z,left,down)
      box(.15,-4000,900,9000,600);soak(.16,1210,905,520,60)
      box(.66,1416,170,66,200);box(.95,1406,156,86,26)
      fill(.24,()=>{s.moveTo(792,456);s.lineTo(1210,150);s.lineTo(1628,456)});soak(.62,1210,196,60,70);soak(.42,1010,372,110,52)
      box(.36,862,448,696,454);box(.56,850,440,720,13);soak(.20,1210,470,420,70)
      for(const [x,y] of [[930,520],[1330,520],[1330,712]]){soak(.34,x+80,y+178,120,46);box(.47,x-12,y-12,184,154);box(.70,x,y,76,130);box(.70,x+84,y,76,130)}
      box(.99,1330,644,160,9)
      box(.5,940,690,136,212);box(.95,936,686,8,216);box(1,936,894,144,12);soak(.35,1008,905,140,40)
      // The cat has found the warm window sill.
      fill(1,()=>{s.ellipse(1010,618,30,36,0,0,7);s.moveTo(1034,572);s.arc(1014,572,21,0,7);s.moveTo(995,562);s.lineTo(996,532);s.lineTo(1012,552);s.moveTo(1016,552);s.lineTo(1032,532);s.lineTo(1034,562);s.rect(960,646,54,9)})
      s.setTransform(1,0,0,1,0,0);const b=sheet(X/2,Y/2);b.drawImage(s.canvas,0,0,X/2,Y/2);s.imageSmoothingQuality='high';s.globalAlpha=.55;s.drawImage(b.canvas,0,0,X,Y);s.globalAlpha=1
    }
    const dots=s.getImageData(0,0,X,Y),v=dots.data,at=[0,.19,.34,.58,.80,1]
    const ramp=Array.from({length:256},(_,n)=>{const t=n/255;let i=0;while(i<4&&t>at[i+1])i++;const c=blend(ink[i],ink[i+1],(t-at[i])/(at[i+1]-at[i]));return [1,3,5].map(j=>parseInt(c.slice(j,j+2),16))})
    const cx=(1449*z+left)*k,cy=(150*z+down)*k
    for(let y=0,o=0;y<Y;y++)for(let x=0;x<X;x++,o+=4){
      let t=(v[o]*.3+v[o+1]*.59+v[o+2]*.11)/255
      // Smoke from the chimney: it widens, cools and drifts.
      if(!own&&y<cy){const up=(cy-y)/Y,mid=cx+up*X*.10+(hills(up*7-time*.7,3)-.5)*up*46,far=2.2+up*26;t+=.75*Math.exp(-(((x-mid)/far)**2))*Math.exp(-up*4.4)*(.55+.9*hills(x*.16,y*.12+time*1.6))}
      t+=(Math.abs(Math.sin(x*12.9898+y*78.233+Math.floor(time*9))*43758.5453)%1-.5)*.022
      const c=ramp[Math.max(0,Math.min(255,t*255|0))];v[o]=c[0];v[o+1]=c[1];v[o+2]=c[2]
    }
    s.putImageData(dots,0,0);g.imageSmoothingQuality='high';g.drawImage(s.canvas,0,0,w,h)
    // The key every heat picture needs.
    g.scale(u,u);if(wide)g.translate(0,H/2-500);const key=g.createLinearGradient(0,270,0,730),kx=W-(wide?86:70);at.forEach((t,n)=>key.addColorStop(1-t,ink[n]));g.fillStyle=ink[5];g.fillRect(kx-4,266,34,468);g.fillStyle=key;g.fillRect(kx,270,26,460)
    g.fillStyle=ink[5];g.font='700 34px Overpass, sans-serif';g.textAlign='right';g.fillText('Warm',kx+28,248);g.fillText('Cold',kx+28,776)
  },
  words:{face:'Geist',weight:780,top:'Home heat survey',head:'Find the leaks',foot:'Bright is where your heating gets out',size:14.4,lead:.94,small:['Overpass',650],light:5,
    wide:{head:[5,18,38,50,'l','t'],foot:[5,94,'l',34]},tall:{head:[7,9,74,24,'l','t']}}},

grainy:{colour:'#ff8d3a',uses:['sq','rnd','noise','cloud'],
  inks:(l,c,h,s)=>[hex(.87,.14*s,h+32),hex(.74,.18*s,h),hex(.54,.20*s,h-26),hex(.27,.055*s,h+108),hex(.37,.08*s,h+96),hex(.95,.05*s,h+36)],
  spot:{wide:[.44,-.17,.56],tall:[.12,-.52,.60]},
  glsl:`vec3 paint(vec2 p){
  vec2 q=(p-spot.xy)/spot.z;
  float k=frame,px=1.6/k/spot.z,a=atan(q.y,q.x),r=length(q);
  float g=rnd(floor(gl_FragCoord.xy/max(1.,k/820.)))-.5;
  // Behind the fruit: two greens that sit next to each other.
  vec3 c=mix(ink[3],ink[4],smoothstep(-.7,1.05,p.x*.55+p.y*.8+.7*(cloud(p*1.2+3.)-.5)))*(1.+.17*g);
  // Round, a little wider than tall, with a dip for the stalk.
  float R=1.+.022*cos(2.*a)-.095*exp(-sq((a-1.76)/.25))+.02*exp(-sq((a+1.45)/.25)),t=r/R;
  float z=sqrt(max(0.,1.-t*t));
  // The fold runs like a line on a globe, from the dip to the bottom.
  float fold=q.x-(.40*sqrt(max(0.,1.-q.y*q.y))-.20*q.y);
  float blush=.42+.42*dot(q,normalize(vec2(.8,-.42)))+.85*(cloud(q*1.15+6.)-.5)+.10*step(0.,fold);
  vec3 f=mix(ink[0],ink[1],smoothstep(.18,.56,blush));f=mix(f,ink[2],smoothstep(.50,.98,blush));
  float light=dot(vec3(q,z),normalize(vec3(-.55,.62,.62)));
  f*=.66+.42*smoothstep(-.35,.95,light);
  f=mix(f,ink[5],.30*pow(max(0.,light),7.));
  f*=1.-.40*exp(-max(fold,0.)*7.5)*step(0.,fold)*smoothstep(-1.02,-.55,-abs(q.y))-.16*exp(-max(-fold,0.)*26.)*step(fold,0.);
  // Fuzz: the skin turns pale where you look along it.
  f=mix(f,ink[5],.34*pow(1.-z,3.2));
  f*=1.+.24*g;
  c*=1.-.35*exp(-max(t-1.,0.)*9.)*smoothstep(.4,-.8,q.y);
  // The stalk stands in the dip, so the front of the fruit hides its foot.
  vec2 s=q-vec2(-.178,.86);float stalk=length(s-vec2(.05,.17)*clamp(dot(s,vec2(.05,.17))/.0314,0.,1.))-.026;
  c=mix(c,mix(ink[2]*.35,ink[3],.3)*(1.+.3*g),smoothstep(px,-px,stalk));
  f*=1.-.38*exp(-length((q-vec2(-.172,.90))*vec2(3.2,9.)));
  c=mix(c,f,smoothstep(1.+px,1.-px,t));
  vec2 l=q-vec2(-.13,1.01);l=vec2(l.x*.93+l.y*.37,-l.x*.37+l.y*.93);l.y-=.16*l.x*(1.-l.x);
  float along=clamp(l.x/.86,0.,1.),blade=abs(l.y)-.215*pow(sin(3.14159*pow(along,.82)),.9)*step(0.,l.x)*step(l.x,.86);
  vec3 green=mix(ink[4]*1.35,ink[0]*vec3(.62,.78,.42),.30+.25*step(0.,l.y)+.25*(cloud(l*4.)-.5))*(1.+.24*g);
  green*=1.-.22*smoothstep(.012,.0,abs(l.y))-.10*smoothstep(.10,.0,abs(fract(l.x*7.-abs(l.y)*5.)-.5))*step(.01,abs(l.y));
  return mix(c,green,smoothstep(px,-px,blade)*step(.001,l.x));
}`,
  words:{face:'Shrikhand',top:'Fruit stall',head:'Peaches by the crate',foot:'Ripe today, so eat them today',size:13.8,lead:.98,small:['Alegreya Sans Text',700],light:5,
    wide:{head:[5,18,44,58,'l','t']},tall:{head:[7,12.5,86,25,'l','t'],foot:[7,7.6]}}},

stippled:{colour:'#7a4326',own:true,uses:['rnd','noise','cloud'],needs:['cover'],
  inks:(l,c,h,s)=>[hex(.945,.028*s,h+30),hex(.36,.065*s,h),hex(.235,.045*s,h-6),hex(.55,.085*s,h+8),hex(.87,.04*s,h+24)],
  art(g,w,h,ink,pic,own){
    // White is where the powder falls, black is where the stencil keeps it off.
    if(own){cover(g,pic,0,0,w,h);g.globalCompositeOperation='saturation';g.fillStyle='#888';g.fillRect(0,0,w,h);g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(0,0,w,h);return}
    const wide=w>h,u=frame(w,h)/1000,fall=wide?g.createLinearGradient(w*.56,h*.5,w*.285,h*.56):g.createLinearGradient(w*.42,h*.36,w*.55,h*.61)
    fall.addColorStop(0,'#000');fall.addColorStop(.35,'#1c1c1c');fall.addColorStop(.7,'#8c8c8c');fall.addColorStop(1,'#fff');g.fillStyle=fall;g.fillRect(0,0,w,h)
    g.scale(u,u);g.translate(w/u*(wide?.2222:.56),h/u*(wide?.5:.7312));g.rotate(wide?-.26:.30);g.fillStyle=g.strokeStyle='#000';g.lineCap='round'
    // A fork and a spoon.
    g.beginPath();g.roundRect(-172,-30,34,470,17);g.fill();g.beginPath();g.moveTo(-225,-250);g.bezierCurveTo(-232,-90,-190,-78,-166,-22);g.lineTo(-144,-22);g.bezierCurveTo(-120,-78,-78,-90,-85,-250);g.closePath();g.fill()
    g.lineWidth=23;for(const x of [-213.5,-175,-135,-96.5]){g.beginPath();g.moveTo(x,-250);g.lineTo(x,-398);g.stroke()}
    g.beginPath();g.ellipse(120,-268,92,142,0,0,7);g.fill();g.beginPath();g.moveTo(96,-150);g.lineTo(144,-150);g.lineTo(134,-20);g.lineTo(106,-20);g.closePath();g.fill();g.beginPath();g.roundRect(103,-60,34,500,17);g.fill()
  },
  glsl:`// One layer of round grains on a loose grid. A grain lies there if the drawing wants powder at that spot.
vec2 grains(vec2 p,float n,float f,float more){
  vec2 q=p*n,i=floor(q),out_=vec2(0.),k=frame/size;
  for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){
    vec2 c=i+vec2(float(x),float(y)),o=vec2(rnd(c+f),rnd(c+f+31.7));
    float want=texture2D(pic,(c+o)/n*k+.5).r*more,r=.30+.40*rnd(c+f+77.1);
    float on=step(rnd(c+f+113.3)*.985+.008,want)*smoothstep(r,r-.30,length(q-c-o));
    if(on>out_.x)out_=vec2(on,rnd(c+f+9.4));
  }
  return out_;
}
vec3 paint(vec2 p){
  // Cream, spread with a knife.
  float smear=cloud(vec2(dot(p,vec2(.94,.34))*1.3,dot(p,vec2(-.34,.94))*6.)+3.);
  vec3 c=mix(ink[4],ink[0],smoothstep(.25,.62,smear))*(1.+.018*(noise(p*300.)-.5));
  float under=texture2D(pic,gl_FragCoord.xy/size).r;
  c=mix(c,ink[2]*1.12,smoothstep(.55,1.,under)*.86);
  for(int i=0;i<5;i++){
    float f=float(i),n=74.+f*62.;
    vec2 g=grains(p,n,f*17.3,.62+.10*f);
    vec3 cocoa=mix(ink[2],mix(ink[1],ink[3],g.y*g.y),.25+.75*g.y);
    c=mix(c,cocoa,g.x*(.80+.2*g.y));
  }
  return c;
}`,
  words:{face:'Caprasimo',top:'Tiramisu',head:'Dusted at your table',foot:'Coffee, cream and patience',size:12.6,lead:.96,small:['Alegreya Sans Text',700],dark:2,
    wide:{head:[59,19,36,58,'l','t'],top:[59,6.4],foot:[59,94,'l',37]},tall:{head:[7,12.5,80,25,'l','t'],foot:[7,7.6]}}},

blueprint:{colour:'#1d55a6',needs:['dice','sheet'],
  inks:(l,c,h,s)=>[hex(.41,.13*s,h),hex(.33,.115*s,h+4),hex(.96,.018*s,h-20),hex(.50,.13*s,h-4)],
  draw(g,w,h,ink){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H,d=dice(4),[blue,deep,white,pale]=ink;g.scale(u,u)
    // The print came out of the tray uneven. Soft stains need few dots, so they are drawn small and enlarged.
    const s=sheet(W*.12,H*.12);s.scale(.12,.12);s.fillStyle=blue;s.fillRect(0,0,W,H)
    for(let n=0;n<70;n++){const x=d()*W,y=d()*H,r=130+d()*380,t=s.createRadialGradient(x,y,0,x,y,r),c=n%2?deep:pale;t.addColorStop(0,c+'24');t.addColorStop(1,c+'00');s.fillStyle=t;s.fillRect(x-r,y-r,2*r,2*r)}
    g.imageSmoothingQuality='high';g.drawImage(s.canvas,0,0,W,H)
    // One small square is 200 mm, one large square is a metre. The boat is drawn to that scale.
    const p=wide?54:43,x0=wide?W-21*p-74:W/2-10.5*p,base=H*(wide?.405:.5442),mid=base+p*(wide?4.9:5.2)
    const line=(points,width,alpha=1,shut)=>{g.beginPath();points.forEach(([x,y],n)=>g[n?'lineTo':'moveTo'](x,y));if(shut)g.closePath();g.globalAlpha=alpha;g.lineWidth=width;g.strokeStyle=white;g.stroke();g.globalAlpha=1},span=(f,a=0,b=1)=>Array.from({length:81},(_,n)=>f(a+(b-a)*n/80))
    g.lineJoin=g.lineCap='round'
    for(let n=-Math.ceil(x0/p);x0+n*p<W;n++)line([[x0+n*p,0],[x0+n*p,H]],1.5,n%5?.2:.5)
    for(let n=-Math.ceil(base/p);base+n*p<H;n++)line([[0,base+n*p],[W,base+n*p]],1.5,n%5?.2:.5)
    // The hull in numbers. x runs from the stern, 0, to the bow, 1. Heights and widths are in squares.
    const half=x=>3.25*(x<.44?1-.42*((.44-x)/.44)**2:1-((x-.44)/.56)**2.7),top=x=>2.3+(x<.4?.42*((.4-x)/.4)**2:1.2*((x-.4)/.6)**2.2),keel=x=>x<.14?.34*((.14-x)/.14)**1.7:x>.70?1.7*((x-.70)/.30)**2.7:0,full=x=>x<.5?.40+.2*((.5-x)/.5)**2:.40+.7*((x-.5)/.5)**1.5
    const out=(x,z)=>{const t=(z-keel(x))/(top(x)-keel(x));return t<=0?0:half(x)*Math.min(1,t)**full(x)},side=(x,z)=>[x0+x*21*p,base-z*p],plan=(x,y)=>[x0+x*21*p,mid+y*p]
    // Side view, with its planks, frames and seats.
    for(let n=0;n<=10;n++)line([side(n/10,keel(n/10)),side(n/10,top(n/10))],1.7,.6)
    for(const t of [.24,.46,.66,.84])line(span(x=>side(x,keel(x)+(top(x)-keel(x))*t)),1.9,.75)
    line([...span(x=>side(x,keel(x))),...span(x=>side(x,top(x)),1,0)],4.4,1,true);line(span(x=>side(x,top(x)-.2)),1.9,.8);line([side(.015,.24),side(.0,-.34),side(.16,-.02)],3)
    for(const x of [.24,.47,.70]){const [a,b]=side(x,1.72);g.strokeStyle=white;g.lineWidth=2.4;g.setLineDash([9,7]);g.strokeRect(a-p*.32,b,p*.64,p*.17);g.setLineDash([])}
    for(const x of [.385,.60]){const [a,b]=side(x,top(x));line([[a-9,b-24],[a-9,b-8],[a,b],[a+9,b-8],[a+9,b-24]],3)}
    // From above. One half shows the seats, the other shows level slices through the water.
    line([...span(x=>plan(x,-half(x))),...span(x=>plan(x,half(x)),1,0)],4.4,1,true);line([plan(-.02,0),plan(1.03,0)],1.6,.8);line(span(x=>plan(x,-half(x)+.17),0,.975),1.9,.8)
    for(const z of [.4,.8,1.25,1.75])line(span(x=>plan(x,out(x,z))),1.9,.75)
    for(let n=1;n<10;n++)line([plan(n/10,-half(n/10)),plan(n/10,half(n/10))],1.7,.5)
    for(const x of [.24,.47,.70]){const a=half(x)-.17;line([plan(x-.022,-a),plan(x+.022,-a),plan(x+.022,0),plan(x-.022,0)],2.8,1,true)}
    // The oars.
    for(const [n,y] of [[0,mid+4.05*p],[1,mid+4.55*p]]){const a=x0+(n?wide?7.5:4.5:wide?6.5:3.5)*p;line([[a,y-3],[a+9.6*p,y-4]],2.4);line([[a,y+3],[a+9.6*p,y+4]],2.4);line([[a+9.6*p,y-4],[a+10.1*p,y-11],[a+12*p,y-12],[a+12*p,y+12],[a+10.1*p,y+11],[a+9.6*p,y+4]],2.8);line([[a,y-3],[a-14,y-5],[a-46,y-5],[a-46,y+5],[a-14,y+5],[a,y+3]],2.4)}
    // Cross sections: the stern half on the left, the bow half on the right.
    if(wide){const cx=5.6*p-10,cy=H-4.05*p;for(let n=0;n<=10;n++){const x=n===10?.985:n/10,l=n<5?-1:1;line(Array.from({length:31},(_,i)=>{const z=keel(x)+(top(x)-keel(x))*i/30;return [cx+l*out(x,z)*p,cy-z*p]}),n===5?3.6:2,n===5?1:.8)}line([[cx,cy],[cx,cy-3.6*p]],2,.7)}
    // How long it is.
    g.fillStyle=white;g.font='600 36px "Chakra Petch", sans-serif';g.textAlign='center';const tip=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.lineTo(17,-6);g.lineTo(17,6);g.fill();g.restore()},ya=base-4.45*p
    line([[x0,ya],[x0+21*p,ya]],2);tip(x0,ya,0);tip(x0+21*p,ya,Math.PI);line([side(0,2.95),[x0,ya-14]],1.6,.7);line([side(1,3.7),[x0+21*p,ya-14]],1.6,.7);g.fillStyle=blue;g.fillRect(x0+10.5*p-62,ya-24,124,44);g.fillStyle=white;g.fillText('4.2 m',x0+10.5*p,ya+12)
  },
  words:{face:'Chakra Petch',weight:600,top:'Boatyard school',head:'Build a rowing boat',foot:'One summer, two pairs of hands',size:9.6,lead:1,small:['Chakra Petch',600],light:2,
    wide:{head:[5,17,25,42,'l','t'],foot:[5,94,'l',44]},tall:{head:[7,9,86,26,'l','t']}}},

contour:{colour:'#c8432b',uses:['rnd','noise','cloud'],
  inks:(l,c,h,s)=>[hex(.50,.17*s,h),hex(.945,.03,100),hex(.80,.075,128),hex(.50,.07,55),hex(.80,.055,232),hex(.55,.10,245)],
  spot:{wide:[-.40,.12,1],tall:[.06,-.22,1]},
  glsl:`float rough(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.42;}return s;}
// The height of the land at p, between 0 and about 1.
float land(vec2 p){
  vec2 q=p-spot.xy,b=q-vec2(.33,-.42);q+=.17*vec2(rough(p*2.2)-.42,rough(p*2.2+7.)-.42);
  // Spurs run down from the top like the ribs of an umbrella, with valleys between them.
  float d=length(q*vec2(1.,1.1)),spur=.5+.5*cos(atan(q.y,q.x)*5.+5.*(rough(p*1.3+5.)-.42)+1.6*d);
  float h=.93*exp(-d*(1.45+1.15*(1.-spur)*smoothstep(0.,.22,d)))+.20*(rough(p*3.1+2.)-.42);
  // A bowl at the foot of the mountain has filled with water.
  return h-.22*exp(-dot(b,b)*38.);
}
vec3 paint(vec2 p){
  float e=.0022,h=land(p),k=frame;
  vec2 s=vec2(land(p+vec2(e,0.))-h,land(p+vec2(0.,e))-h)/e;
  float steep=length(s);
  // Green valleys, pale slopes, ice on top.
  vec3 c=mix(ink[2],ink[1],smoothstep(.14,.44,h+.04*(noise(p*26.)-.5)));
  c=mix(c,ink[2]*vec3(.84,.92,.78),.8*smoothstep(.36,.30,h+.05*(noise(p*9.)-.5))*smoothstep(.40,.47,rough(p*4.6+2.)));
  c=mix(c,vec3(.985,.99,1.),smoothstep(.655,.675,h));
  // Light from the upper left, the way maps have always done it.
  float light=dot(normalize(vec3(-s*.75,1.)),normalize(vec3(-.6,.65,.75)))/.647;
  c*=mix(vec3(.60,.63,.74),vec3(1.),clamp(.18+.80*light,0.,1.))*(1.+.10*clamp(light-1.,0.,1.));
  // A line at every step in height, a thick one at every fifth.
  float v=h*42.,near=abs(fract(v+.5)-.5)/max(steep*42.,.001),fifth=1.-step(.5,mod(floor(v+.5),5.)),wide=(.55+.85*fifth)/760.;
  vec3 tone=mix(ink[3],ink[5],smoothstep(.655,.675,h));
  c=mix(c,tone,smoothstep(wide+1./k,wide-.4/k,near)*(.55+.35*fifth));
  float lake=.115,shore=abs(h-lake)/max(steep,.02),wet=smoothstep(lake+.001,lake-.001,h);
  c=mix(c,ink[4]*(1.-.10*smoothstep(lake,lake-.10,h)),wet);
  return mix(c,ink[5],smoothstep(2.1/760.,.7/760.,shore));
}`,
  over(g,w,h,ink,time,spot){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H;g.scale(u,u)
    // The way up, and the hut at the end of it. Both stay on the same slope when the land moves.
    g.save();g.translate(W/2+spot[0]*1000-(wide?489:560),H/2-spot[1]*1000-(wide?380:1109))
    const [x,y]=wide?[330,640]:[330,1420];g.lineCap='round';g.lineJoin='round';const path=()=>{g.beginPath();if(wide){g.moveTo(690,1560);g.bezierCurveTo(640,1380,500,1130,560,1010);g.bezierCurveTo(600,930,470,900,500,830);g.bezierCurveTo(530,760,390,740,x,y)}else{g.moveTo(690,2340);g.bezierCurveTo(640,2160,500,1910,560,1790);g.bezierCurveTo(600,1710,470,1680,500,1610);g.bezierCurveTo(530,1540,390,1520,x,y)}}
    path();g.strokeStyle='#fffb';g.lineWidth=13;g.stroke();path();g.strokeStyle=ink[0];g.lineWidth=6.5;g.setLineDash([19,13]);g.stroke();g.setLineDash([])
    g.fillStyle='#fff';g.beginPath();g.arc(x,y,37,0,7);g.fill();g.strokeStyle=ink[0];g.lineWidth=6;g.stroke();g.fillStyle='#1d1e1b';g.beginPath();g.moveTo(x-22,y+1);g.lineTo(x,y-20);g.lineTo(x+22,y+1);g.lineTo(x+16,y+1);g.lineTo(x+16,y+18);g.lineTo(x+5,y+18);g.lineTo(x+5,y+6);g.lineTo(x-5,y+6);g.lineTo(x-5,y+18);g.lineTo(x-16,y+18);g.lineTo(x-16,y+1);g.closePath();g.fill();g.restore()
    // The cover of a folded map keeps the words off the lines.
    g.fillStyle=ink[0];if(wide)g.fillRect(W*.575,0,W,H);else g.fillRect(0,0,W,H*.40)
    const edge=wide?g.createLinearGradient(W*.575,0,W*.55,0):g.createLinearGradient(0,H*.40,0,H*.415);edge.addColorStop(0,'#0006');edge.addColorStop(1,'#0000');g.fillStyle=edge;if(wide)g.fillRect(W*.545,0,W*.03,H);else g.fillRect(0,H*.40,W,H*.02)
  },
  words:{face:'Alegreya Sans',weight:800,top:'Mountain hut',head:'Sleep above the trees',foot:'Beds, soup and a stove',size:13,lead:.9,small:['Alegreya Sans Text',700],
    wide:{head:[62,19,33,60,'l','t'],top:[62,6.4],foot:[62,94,'l',34]},tall:{head:[7,9,86,24,'l','t'],foot:[7,37.2]}}},

halftone:{colour:'#2fb5a4',photo:'cat.webp',own:true,needs:['sheet','cover'],
  inks:(l,c,h,s)=>{const b=within(l,.66,.86);return [hex(b,within(c,0,.14),h),hex(.19,.035*s,h+25),hex(b-.20,within(c,0,.16),h-8)]},
  draw(g,w,h,ink,pic,time,spot,state){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H,q=.4,s=sheet(W*q,H*q);s.scale(q,q);s.fillStyle='#fff';s.fillRect(0,0,W,H)
    if(state.photo)cover(s,pic,0,wide?0:H*.36,wide?W*.50:W,wide?H:H*.64);else{const a=wide?1.09:1.36;cover(s,pic,W*(wide?.0461:.17),H-pic.height*a+4,pic.width*a,pic.height*a)}
    const X=s.canvas.width,Y=s.canvas.height,v=s.getImageData(0,0,X,Y).data,dark=(x,y)=>{const i=x*q|0,j=y*q|0;if(i<0||j<0||i>=X||j>=Y)return 0;const o=(j*X+i)*4;return 1-(v[o]*.3+v[o+1]*.59+v[o+2]*.11)/255}
    // Two plates, as a printer would do it. Each has its own angle, and the dots grow where the photo is dark.
    // There are thousands of dots, so they go straight into the pixels: each pixel asks the four nearest dots how much of it they cover.
    const part=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),out=g.createImageData(w,h),px=out.data,paper=part(ink[0]);for(let o=0;o<px.length;o+=4){px[o]=paper[0];px[o+1]=paper[1];px[o+2]=paper[2];px[o+3]=255}
    const plate=(angle,step,colour,tone,shift)=>{
      const c=Math.cos(angle)/step,n=Math.sin(angle)/step,far=Math.ceil(Math.hypot(W,H)/step/2)+2,N=2*far,size=new Float32Array(N*N),[r,e,b]=part(colour)
      for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i-far+.5)*step*step,y=(j-far+.5)*step*step,v=.76*Math.sqrt(Math.max(0,Math.min(1,tone(dark(x*c-y*n+W/2,x*n+y*c+H/2)))));size[i*N+j]=v>.1?v:0}
      for(let y=0,o=0;y<h;y++)for(let x=0;x<w;x++,o+=4){
        const X=(x+.5)/u-W/2-shift,Y=(y+.5)/u-H/2-shift,a=X*c+Y*n+far-.5,b1=Y*c-X*n+far-.5,i=Math.floor(a),j=Math.floor(b1);let on=0
        for(let k=0;k<4;k++){const p=i+(k&1),q=j+(k>>1),z=size[p*N+q];if(z)on=Math.max(on,(z-Math.sqrt((a-p)**2+(b1-q)**2))*step*u+.5)}
        if(on>0){on=Math.min(1,on);px[o]+=(r-px[o])*on;px[o+1]+=(e-px[o+1])*on;px[o+2]+=(b-px[o+2])*on}
      }
    }
    plate(1.309,16,ink[2],t=>t*1.15,6);plate(.785,13.5,ink[1],t=>t*1.32-.30,0);g.putImageData(out,0,0)
  },
  words:{face:'Bodoni Moda Fat',weight:850,top:'Late at the museum',head:'Cats were here first',foot:'Egypt, 332 to 30 BCE',by:true,size:13.6,lead:.92,small:['Overpass',700],dark:1,
    wide:{head:[43,18,52,58,'l','t'],top:[43,6.4],foot:[43,94,'l',50]},tall:{head:[7,12.5,86,21,'l','t'],foot:[7,7.6]}}},

dithered:{colour:'#e9a45c',photo:'saturn.webp',own:true,needs:['sheet','cover','levels'],
  inks:(l,c,h,s)=>[hex(.17,.035*s,h-14),hex(.43,.10*s,h-12),hex(.72,.125*s,h),hex(.95,.045*s,h+20)],
  draw(g,w,h,ink,pic,time,spot,state){
    // The picture is made tiny, every dot is rounded to one of four colours, then it is enlarged without smoothing.
    const wide=w>h,dot=Math.max(2,Math.round(frame(w,h)/200)),X=Math.ceil(w/dot),Y=Math.ceil(h/dot),s=sheet(X,Y);s.fillStyle='#000';s.fillRect(0,0,X,Y)
    if(state.photo)cover(s,pic,0,0,X,Y)
    else{
      const part=v=>v-Math.floor(v);for(let n=0;n<70;n++){s.fillStyle=n%5?'#777':'#fff';s.fillRect(part(Math.sin(n*127.1)*43758.5)*X|0,part(Math.sin(n*311.7)*43758.5)*Y|0,1,1)}
      s.globalCompositeOperation='lighter';s.translate(X*(wide?.52:.5),Y*(wide?.48:.66));s.rotate(-.16);const a=frame(w,h)/dot*(wide?1.671:1.72);cover(s,pic,-a*.553,-a*.256,a,a*pic.height/pic.width);s.setTransform(1,0,0,1,0,0)
    }
    const d=s.getImageData(0,0,X,Y),v=d.data,light=levels(v,state.photo),four=ink.slice(0,4).map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)))
    for(let y=0,o=0;y<Y;y++)for(let x=0;x<X;x++,o+=4){
      // Each dot in a block of 8 by 8 waits for its own brightness before it jumps to the next colour.
      let wait=0;for(let i=0,k=16;i<3;i++,k/=4){const a=x>>i&1,b=y>>i&1;wait+=k*(2*(a^b)+b)}
      const t=light[o/4]**.72*3,c=four[Math.min(3,Math.floor(t+(wait+.5)/64))];v[o]=c[0];v[o+1]=c[1];v[o+2]=c[2]
    }
    s.putImageData(d,0,0);g.imageSmoothingEnabled=false;g.drawImage(s.canvas,0,0,X*dot,Y*dot)
  },
  words:{face:'Pixelify Sans',weight:700,top:'Stargazing club',head:'Saturn is up tonight',foot:'Bring a coat and a flask',size:12.4,lead:.92,small:['Pixelify Sans',700],light:3,
    wide:{head:[5,79,90,15,'l','b'],foot:[95,6.4,'r',44]},tall:{head:[7,9,86,26,'l','t']}}},

squares:{colour:'#f6c552',moves:true,pace:4,ratio:1.25,own:true,needs:['sheet','cover','blend','levels'],
  inks:(l,c,h,s)=>[hex(.175,.04*s,h+180),hex(.235,.05*s,h+182),hex(.29,.055*s,h+184),hex(.345,.06*s,h+186),hex(within(l,.8,.9),within(c,0,.15),h),hex(.96,.045*s,h+6)],
  draw(g,w,h,ink,pic,time,spot,state){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H,p=wide?18:19,X=Math.ceil(W/p),Y=Math.ceil(H/p);g.scale(u,u);g.fillStyle=ink[0];g.fillRect(0,0,W,H)
    const chance=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)},square=(x,y,size,colour,tall=1)=>{g.fillStyle=colour;const a=p*size;g.fillRect((x+.5)*p-a/2,(y+.5)*p-a*tall/2,a,a*tall)}
    if(state.photo){
      // Your photo: one square for each spot, larger where it is brighter.
      const s=sheet(X,Y);cover(s,state.photo,0,0,X,Y);const light=levels(s.getImageData(0,0,X,Y).data,true)
      for(let y=0;y<Y;y++)for(let x=0;x<X;x++){const t=light[y*X+x];square(x,y,.12+.8*t**.8,t>.8?ink[5]:blend(ink[3],ink[4],Math.min(1,t*1.4)))}
      return
    }
    // Three rows of buildings, the far ones first. A window is one square, and it is either on or off.
    const water=Math.round(Y*(wide?.86:.90)),cells=Array.from({length:Y},()=>[]),off=[1,2,3].map(n=>blend(ink[n],ink[0],.55)),warm=[.62,.82,1].map((t,n)=>blend(ink[n+1],ink[4],t))
    ;[[.50,.30,1,.30,3],[.33,.30,2,.38,11],[.13,.26,3,.46,23]].forEach(([low,vary,tone,share,seed],row)=>{
      const side=blend(ink[tone],ink[0],.6)
      for(let x=-Math.floor(chance(seed,1,1)*6),n=0;x<X;n++){
        const broad=6+Math.floor(chance(n,seed,2)*7),fall=wide?.25+.95*Math.min(1,Math.max(0,(x+broad/2)/X-.12)*1.35):1,top=Math.max(0,Math.round(water-water*(low+vary*chance(n,seed,3))*fall*(wide?1.12:.72))),busy=share*(.5+chance(n,seed,4))
        g.fillStyle=ink[tone];g.fillRect(x*p,top*p,broad*p,(water-top)*p);g.fillStyle=side;g.fillRect((x+broad-.3)*p,top*p,.3*p,(water-top)*p)
        for(let y=top;y<water;y++)for(let i=0;i<broad;i++){
          // A nearer building covers what was there. Its own windows leave a border of one square.
          const a=x+i;if(y===top||!i||i===broad-1){cells[y][a]=null;continue}
          const on=chance(a,y,Math.floor(time*.16+chance(a,y,seed)*40))<busy*(chance(y,n,seed)<.12?2.2:1)*(.55+.45*(y-top)/(water-top));cells[y][a]=on?chance(a,y,7)<.22?ink[5]:warm[row]:off[row]
        }
        x+=broad
      }
    })
    for(let y=0;y<water;y++)for(let x=0;x<X;x++)if(cells[y][x])square(x,y,.58,cells[y][x])
    // The river gives back what it gets, in short dashes.
    g.fillStyle=blend(ink[0],ink[1],.45);g.fillRect(0,water*p,W,H)
    for(let y=water;y<Y;y++)for(let x=0;x<X;x++){const c=cells[water-1-Math.floor((y-water)*2.1)]?.[x];if(c&&!off.includes(c)&&chance(x,y,Math.floor(time*1.4+chance(x,y,5)*3))<.72){g.globalAlpha=.62*(1-(y-water)/(Y-water)*.6);square(x+(chance(y,3,Math.floor(time*1.4))-.5)*.7,y,.92,c,.34)}}
    g.globalAlpha=1
  },
  words:{face:'Doto',weight:900,top:'Night radio',head:'Somebody is still up',foot:'Every square is a window',size:11.6,lead:1.02,small:['Overpass',700],light:5,
    wide:{head:[5,15,44,34,'l','t'],foot:[5,61.5,'l',24]},tall:{head:[7,9,86,20,'l','t'],foot:[7,33.5]}}},

mosaic:{colour:'#2a93a6',photo:'flamingo.webp',own:true,needs:['dice','sheet','cover'],
  inks:(l,c,h,s)=>[hex(.44,.085*s,h),hex(.36,.07*s,h+6),hex(.97,.02*s,h),hex(.86,.06*s,h-6),hex(.36,.08*s,h)],
  draw(g,w,h,ink,pic,time,spot,state){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H,d=dice(11),q=.25,X=Math.round(W*q),Y=Math.round(H*q),s=sheet(X,Y),own=!!state.photo
    // Where the picture goes. Its edge colours run on to the side, so the bird can stand on the right.
    if(own)cover(s,pic,wide?X*.40:0,wide?0:Y*.36,wide?X*.60:X,wide?Y:Y*.64)
    else{const k=q*(wide?1030:1173.5)/pic.height,a=pic.width*k,b=pic.height*k,x=X-a*.985,y=Y-b*.985,sky=Math.max(0,y)+1;s.drawImage(pic,0,0,3,3,0,0,x+1,sky);s.drawImage(pic,0,0,pic.width,3,x,0,a,sky);s.drawImage(pic,0,0,3,pic.height,0,y,x+1,b);cover(s,pic,x,y,a,b)}
    const v=s.getImageData(0,0,X,Y).data
    // Wet plaster, with the marks of the trowel.
    const wall=sheet(w,h);wall.scale(u,u);wall.fillStyle=ink[0];wall.fillRect(0,0,W,H)
    for(let n=0;n<240;n++){wall.save();wall.translate(d()*W,d()*H);wall.rotate(d()*.7-.35);const r=wall.createLinearGradient(0,-26,0,26),t=n%2?ink[4]:ink[3];r.addColorStop(0,t+'00');r.addColorStop(.5,t+(n%2?'38':'0f'));r.addColorStop(1,t+'00');wall.fillStyle=r;wall.fillRect(-160,-26,320,52);wall.restore()}
    const out=wall.getImageData(0,0,w,h),px=out.data,paper=[1,3,5].map(i=>parseInt(ink[3].slice(i,i+2),16))
    // One tile. There are thousands, so they go straight into the pixels: a shadow, the face, a light edge at the top and a dark one below.
    const tile=(x,y,half,turn,c)=>{
      const C=Math.cos(turn),S=Math.sin(turn),cx=x*u,cy=y*u,R=half*u,e=Math.max(1,1.7*u),k=Math.min(1,1.7*u),far=R*(C+Math.abs(S))+1,inside=(a,b)=>Math.max(0,Math.min(1,R-Math.abs(a)+.5))*Math.max(0,Math.min(1,R-Math.abs(b)+.5))
      for(let j=Math.max(0,Math.floor(cy-far));j<Math.min(h,cy+far+2.2*u);j++)for(let i=Math.max(0,Math.floor(cx-far));i<Math.min(w,cx+far+1.6*u);i++){
        const dx=i+.5-cx,dy=j+.5-cy,a=dx*C+dy*S,b=dy*C-dx*S,on=inside(a,b),o=(j*w+i)*4,dim=(1-.2*inside(a-1.6*u,b-2.2*u))*(1-on),rim=a<e-R||b<e-R?.23*k:a>R-e||b>R-e?-.2*k:0
        for(let n=0;n<3;n++)px[o+n]=px[o+n]*dim+(rim>0?c[n]+(255-c[n])*rim:c[n]*(1+rim))*on
      }
    }
    const start=wide?W*.44:H*.39,average=(x,y,z)=>{
      let r=0,e=0,b=0,n=0,low=999,high=0;const step=Math.max(1,Math.floor(z*q/7)),x1=Math.min(X,Math.ceil((x+z)*q)),y1=Math.min(Y,Math.ceil((y+z)*q))
      for(let j=Math.max(0,Math.floor(y*q));j<y1;j+=step)for(let i=Math.max(0,Math.floor(x*q));i<x1;i+=step){const o=(j*X+i)*4,t=v[o]*.45+v[o+1]*.45+v[o+2]*.1;r+=v[o];e+=v[o+1];b+=v[o+2];low=Math.min(low,t);high=Math.max(high,t);n++}
      return n?[r/n,e/n,b/n,high-low]:null
    }
    const lay=(x,y,z)=>{
      const m=average(x,y,z);if(!m)return
      // Cut a tile in four as long as there is detail inside it.
      if(z>7&&m[3]>(z>50?26:z>25?40:z>13?56:88)){for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]])lay(x+i*z/2,y+j*z/2,z/2);return}
      const from=(wide?x:y)-start,gone=d();if(from<0||from<190&&gone>.25+from/190*.85)return
      // Pale paper takes some of the plaster's colour.
      const pale=own?0:.72*Math.max(0,Math.min(1,((m[0]+m[1]+m[2])/3-168)/40))*(m[0]-m[2]<70?1:0),t=.90+d()*.2,white=d()*.3,loose=from<150?(1-from/150)*.35:0
      tile(x+z/2,y+z/2,(z-(z>7?2.6:1.5))/2,(d()-.5)*(.035+loose),m.slice(0,3).map((n,k)=>Math.min(255,n*t)*(1-pale)+(paper[k]+(255-paper[k])*white)*pale))
    }
    const big=100;for(let y=0;y<H;y+=big)for(let x=0;x<W+big;x+=big){const a=W-x-big;if((wide?a:y)+big>start)lay(a,y,big)}
    g.putImageData(out,0,0)
  },
  words:{face:'Cinzel',weight:900,top:'Tile workshop',head:'One bird, many pieces',foot:'After a plate by Audubon, 1838',by:true,size:9.6,lead:1.02,small:['Alegreya Sans Text',700],light:2,
    wide:{head:[5,19,39,56,'l','t'],foot:[5,94,'l',34]},tall:{head:[7,9,86,24,'l','t'],foot:[7,36]}}},

ascii:{colour:'#b23a20',photo:'bison.webp',own:true,moves:true,pace:13,ratio:1.5,needs:['sheet','cover','levels'],
  inks:(l,c,h,s)=>[hex(.955,.018*s,h+45),hex(.33,.11*s,h),hex(.57,.12*s,h+6),hex(.68,.04*s,h+30)],
  reads:true,
  draw(g,w,h,ink,pic,time,spot,state){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H,size=wide?20:21,font=`700 ${size}px "Courier Prime", "Courier New", monospace`,a=(g.font=font,g.measureText('M'.repeat(40)).width/40),b=size*1.03,y0=H*(wide?.33:.42),cols=Math.ceil(W/a),rows=Math.ceil((H-y0)/b),s=sheet(cols,rows)
    s.fillStyle='#fff';s.fillRect(0,0,cols,rows)
    if(state.photo)cover(s,pic,0,0,cols,rows)
    else{
      // Eadweard Muybridge took sixteen photos of one gallop. A tall card shows two moments, one above the other. The ground runs on to both sides.
      const count=wide?1:2,high=rows/count,across=high*b*178/108/a,left=(cols-across)*(wide?.62:.5)
      for(let k=0;k<count;k++){
        const n=(Math.floor(time*13)+k*6)%16,x=n%4*180+1,y=(n>>2)*110+1,top=k*high,floor=top+high*86/108,deep=high*22/108
        s.drawImage(pic,x+2,y+86,3,22,0,floor,left+1,deep);s.drawImage(pic,x+173,y+86,3,22,left+across-1,floor,cols,deep);s.drawImage(pic,x,y,178,108,left,top,across,high)
      }
    }
    const light=levels(s.getImageData(0,0,cols,rows).data,state.photo),letters=(state.headline||'Films made of letters').replace(/[^\p{L}\p{N}]/gu,'')||'LETTERS';let i=0
    g.scale(u,u);g.fillStyle=ink[0];g.fillRect(0,0,W,H)
    // Dark spots get the letters of the headline, half tones get small marks, light spots stay empty.
    const heavy=[],half=[],faint=[]
    for(let y=0;y<rows;y++){let p='',m='',f='';for(let x=0;x<cols;x++){const t=1-light[y*cols+x];p+=t>.66?letters[i++%letters.length].toUpperCase():' ';m+=t>.44&&t<=.66?letters[i++%letters.length].toLowerCase():' ';f+=t>.24&&t<=.44?(x+y)%2?':':'.':' '}heavy.push(p);half.push(m);faint.push(f)}
    for(const [list,c] of [[faint,ink[3]],[half,ink[2]],[heavy,ink[1]]]){g.fillStyle=c;list.forEach((t,y)=>{if(t.trim())g.fillText(t,0,y0+(y+.8)*b)})}
  },
  words:{face:'Courier Prime',weight:700,top:'Plain text cinema',head:'Films made of letters',foot:'Eadweard Muybridge, 1887',by:true,size:9.4,lead:1,small:['Courier Prime',700],dark:1,
    wide:{head:[5,16.5,90,24,'l','t'],foot:[95,6.4,'r',50]},tall:{head:[7,12.5,86,24,'l','t'],foot:[7,7.6]}}},

landscape:{colour:'#b8475a',moves:true,ratio:1.25,uses:['sq','rnd','noise','cloud'],
  inks:(l,c,h,s)=>[hex(.93,.045*s,h),hex(.80,.085*s,h),hex(.24,.075*s,h),hex(.975,.02*s,h)],
  spot:{wide:[.33,.10,.105],tall:[.16,.17,.11]},
  glsl:`// A row of firs: every tree is a jagged triangle of its own height.
float firs(float x,float f){
  float i=floor(x),t=0.;
  for(int n=-1;n<2;n++){float k=i+float(n),o=k+.5+.7*(rnd(vec2(k,f))-.5),high=.35+.65*rnd(vec2(k,f+4.)),d=abs(x-o);t=max(t,high*(1.-d*(1.5+.6*rnd(vec2(k,f+9.))))-.06*fract(high*(1.-d)*9.));}
  return max(t,0.);
}
vec3 paint(vec2 p){
  float px=1.3/frame;
  vec3 c=mix(ink[0],ink[1],smoothstep(-.12,.62,p.y));
  float sun=length(p-spot.xy);c=mix(c,ink[3],smoothstep(spot.z+px,spot.z-px,sun)*.92+.30*exp(-max(sun-spot.z,0.)*7.));
  float deck=-.135;
  for(int i=0;i<8;i++){
    float f=float(i),near=f/7.;
    // Far ridges are pale and smooth. Near ones are dark and carry trees.
    float line=.115-.078*f+(.055+.030*f)*(cloud(vec2(p.x*(1.15+.22*f)+f*7.3,f*3.1))-.5)*2.;
    if(i==5)line-=.10*exp(-sq((p.x-.36)/.55));
    float hill=line;if(i>3)line+=firs(p.x*(66.-6.4*f),f*13.)*(.012+.0145*(f-3.));
    float d=line-p.y;
    vec3 tone=mix(ink[1],ink[2],pow(near,.82)*.98+.02);
    // Mist gathers in the valleys, so every ridge fades towards its foot.
    tone=mix(tone,mix(ink[0],tone,.30+.5*near),(1.-exp(-max(hill-p.y,0.)*(7.5-3.2*near)))*(1.-.78*near));
    c=mix(c,tone,smoothstep(-px,px,d));
    if(i==3){
      // The viaduct, and the night train on it.
      vec3 stone=mix(ink[1],ink[2],.66);
      float a=(fract(p.x/.092)-.5)*.092,pier=smoothstep(-px,px,abs(a)-.0375),arch=length(vec2(a,p.y-deck+.054))-.0375,open_=p.y<deck-.054?1.-pier:smoothstep(px,-px,arch);
      float wall=smoothstep(px,-px,p.y-deck)*(1.-open_);
      c=mix(c,mix(stone,mix(ink[0],stone,.45),clamp((deck-p.y)*2.6,0.,.75)),wall);
      float head=mod(time*.028+1.82,3.2)-1.35,s=head-p.x,car=fract(s/.128),y=p.y-deck;
      float on=step(0.,s)*step(s,.896);
      float roof=.0335-.012*smoothstep(.022,0.,s);
      float body=on*smoothstep(-px,px,y-.003)*smoothstep(px,-px,y-roof)*step(.028,car);
      c=mix(c,ink[2]*.92,body);
      float pane=step(.10,car)*step(car,.95)*step(.24,fract(car*8.))*smoothstep(-px,px,y-.0145)*smoothstep(px,-px,y-.0250);
      c=mix(c,ink[3],pane*on*step(.028,car));
    }
  }
  return c+(rnd(gl_FragCoord.xy)-.5)*.010;
}`,
  words:{face:'Gloock',top:'Night train',head:'Asleep by the border',foot:'Cabins for two, breakfast at eight',size:9.4,lead:.98,small:['Alegreya Sans Text',700],dark:2,light:3,
    wide:{head:[8,14.5,84,24,'c','t'],top:[50,6.4,'c'],foot:[50,94,'c',70]},tall:{head:[7,8,86,22,'l','t']}}},

cloud:{colour:'#3f8fd6',moves:true,ratio:1,uses:['rnd','noise'],
  inks:(l,c,h,s)=>[hex(.56,.13*s,h+4),hex(.83,.065*s,h-10),hex(.995,.006*s,h),hex(.70,.05*s,h+12),hex(.34,.09*s,h+14),hex(.60,.17*s,h+138)],
  spot:{wide:[.53,-.30,.40],tall:[.10,-.66,.38]},
  glsl:`// Round lumps at six sizes with sharp folds between them, like a cauliflower.
float lumps(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){float n=noise(p);s+=a*(i==0?n:abs(2.*n-1.));p=mat2(1.6,1.2,-1.2,1.6)*p+2.7;a*=i<1?.5:.43;}return s;}
// One cloud: a dome of lumps on a flat foot. It drifts, and comes back on the other side.
float heap(vec2 p,vec2 c,float r,float f){
  c.x=mod(c.x+time*.007+1.7,3.4)-1.7;
  vec2 q=(p-c)/r;float low=max(0.,.12-q.y),d=.86-length(q*vec2(.74,1.02))-3.2*low*low/(low+.22);
  return d<-.62?-1.:(d+1.15*(lumps(q*1.7+f)-.40))*r;
}
float thick(vec2 p){
  float d=-1.;
  for(int i=0;i<6;i++){
    // Where each cloud is, how large, and which shape.
    vec4 k=i==0?vec4(0.,0.,spot.z,3.):i==1?vec4(-.63,-.09,.21,11.):i==2?vec4(-1.17,0.,.27,23.):i==3?vec4(.27,.66,.12,37.):i==4?vec4(-.42,.72,.09,51.):vec4(1.05,-.05,.24,64.);
    d=max(d,heap(p,spot.xy+k.xy,k.z,k.w));
  }
  return d;
}
vec3 paint(vec2 p){
  vec3 c=mix(ink[1],ink[0],smoothstep(-.55,.60,p.y));
  float d=thick(p),e=.011;if(d<-.02)return c;
  // The side of each lump that faces the sun is white, and tall lumps throw shade on the ones behind.
  vec2 g=vec2(thick(p+vec2(e,0.))-d,thick(p+vec2(0.,e))-d)/e;
  float sun=dot(normalize(vec3(-g*.85,1.)),normalize(vec3(.50,.72,.55)));
  float block=max(0.,thick(p+vec2(.029,.042))-d-.01)+max(0.,thick(p+vec2(.075,.108))-d-.02);
  float lit=(.62+.46*sun)*exp(-block*2.2),foot=smoothstep(.10,-.08,thick(p-vec2(0.,.085)));
  vec3 puff=mix(ink[3],ink[2],smoothstep(.02,.88,lit)*(1.-.62*foot));
  return mix(c,puff,smoothstep(-.006,.022,d));
}`,
  over(g,w,h,ink,time){
    const u=frame(w,h)/1000,W=w/u,H=h/u,wide=W>H;g.scale(u,u)
    const m=W/(wide?1778:1000),n=H/(wide?1000:1778),y=x=>wide?n*(118+70*(1-((x-W*.42)/(W*.62))**2))-x*.018:n*(300+52*(1-((x/m-500)/620)**2)),sway=(x,n)=>Math.sin(time*.9+x*.012+n)*9
    g.strokeStyle='#33424d';g.lineWidth=5;g.beginPath();for(let x=-20;x<=W+20;x+=20)g[x<0?'moveTo':'lineTo'](x,y(x));g.stroke()
    // One piece of washing: hangs from the line, moves at the hem, and has soft folds down from the pegs.
    const hang=(x0,x1,low,fill,n,lines)=>{
      const shape=()=>{g.beginPath();g.moveTo(x0,y(x0)-9);for(let x=x0;x<=x1;x+=10)g.lineTo(x,y(x)-9+5*Math.sin((x-x0)/(x1-x0)*Math.PI*2)**2);for(let t=0;t<=1;t+=.05)g.lineTo(x1+sway(t*300,n)*t*1.1,y(x1)+(low-y(x1))*t);for(let x=x1;x>=x0;x-=10)g.lineTo(x+sway(300,n)*1.1,low+sway(x,n)*.8+7*Math.sin(x*.021+n));for(let t=1;t>=0;t-=.05)g.lineTo(x0+sway(t*300,n)*t*1.1,y(x0)+(low-y(x0))*t);g.closePath()}
      g.save();shape();g.fillStyle=fill;g.shadowColor='#1b3a5a55';g.shadowBlur=26*u;g.shadowOffsetX=12*u;g.shadowOffsetY=16*u;g.fill();g.shadowColor='transparent';g.clip()
      if(lines)for(const [at,size,c] of lines){g.fillStyle=c;g.fillRect(x0-40,at,x1-x0+80,size)}
      for(let i=0,x=x0-30;x<x1+30;i++,x+=54+31*(i*7%4)){const f=g.createLinearGradient(x-34,0,x+34,0),lean=sway(x,n)*.6;f.addColorStop(0,'#5f7f9a00');f.addColorStop(.5,i%2?'#5f7f9a1f':'#ffffff44');f.addColorStop(1,'#5f7f9a00');g.save();g.transform(1,0,lean/600,1,0,0);g.fillStyle=f;g.fillRect(x-34,0,68,H);g.restore()}
      const under=g.createLinearGradient(0,low-60,0,low+14);under.addColorStop(0,'#5f7f9a00');under.addColorStop(1,'#5f7f9a30');g.fillStyle=under;g.fillRect(x0-40,low-60,x1-x0+80,90);g.restore()
      const count=x1-x0>500?3:2;for(let i=0;i<count;i++){const x=x0+18+(x1-x0-36)*i/(count-1);g.save();g.translate(x,y(x)-26);g.fillStyle='#c58f4e';g.beginPath();g.roundRect(-9,-14,18,60,5);g.fill();g.fillStyle='#8f6230';g.fillRect(-9,8,18,5);g.fillStyle='#e2b579';g.fillRect(-7,-12,5,56);g.restore()}
    }
    if(wide){hang(80*m,940*m,822*n,ink[2],0);hang(1085*m,1330*m,600*n,ink[2],2,[[300*n,40,ink[5]],[300*n+56,12,ink[5]],[600*n-100,12,ink[5]],[600*n-72,40,ink[5]]]);hang(1452*m,1580*m,420*n,ink[5],4,[[y(1500*m)-20,44,ink[2]]])}
    else hang(70*m,930*m,1240*n,ink[2],0)
  },
  words:{face:'Pacifico',top:'Laundry',head:'Washed and line dried',foot:'Back on your bed tomorrow',size:10.6,lead:1.12,small:['Fredoka',600],dark:4,
    wide:{head:[9.5,29,38,38,'l','t'],top:[9.5,22.4],foot:[9.5,76.5,'l',38]},tall:{head:[14,28,72,27,'l','t'],top:[14,23],foot:[14,64]}}},

painting:{colour:'#e7b98a',photo:'cliff-walk.webp',own:true,needs:['dice','sheet','cover','hills'],
  inks:(l,c,h,s)=>[hex(.86,.055*s,h),hex(.78,.065*s,h+3),hex(.98,.012*s,h),hex(.28,.055*s,h-30),hex(.63,.05*s,h-12)],
  draw(g,w,h,ink,pic){
    const wide=w>h,q=Math.min(1.25,Math.sqrt(1.9e6/(w*h))),X=Math.round(w*q),Y=Math.round(h*q),u=frame(X,Y)/1000,W=X/u,H=Y/u,d=dice(5),k=.3,sx=Math.round(W*k),sy=Math.round(H*k),s=sheet(sx,sy)
    // The part of the card that shows the view.
    const [vx,vy,vw,vh]=wide?[W*.055,H*.09,W*.50,H*.75]:[W*.09,H*.42,W*.82,H*.47];cover(s,pic,vx*k-6,vy*k-6,vw*k+12,vh*k+12,.55,.35)
    const c=s.getImageData(0,0,sx,sy).data,out=new ImageData(X,Y),px=out.data,grey=(x,y)=>{const o=(Math.max(0,Math.min(sy-1,y|0))*sx+Math.max(0,Math.min(sx-1,x|0)))*4;return (c[o]*.3+c[o+1]*.59+c[o+2]*.11)/255}
    // Big strokes first, then smaller ones only where the picture has detail. Every hair of the brush leaves its own line of paint.
    for(const [size,step,detail] of [[52,30,0],[26,14,0],[14,8.5,.03],[7.5,5.4,.075]])for(let gy=vy-step;gy<vy+vh+step;gy+=step)for(let gx=vx-step;gx<vx+vw+step;gx+=step){
      const x=gx+(d()-.5)*step*1.6,y=gy+(d()-.5)*step*1.6,a=x*k,b=y*k,e=Math.max(1.2,size*k*.3),dx=grey(a+e,b)-grey(a-e,b),dy=grey(a,b+e)-grey(a,b-e),much=Math.hypot(dx,dy);if(much<detail)continue
      const o=(Math.max(0,Math.min(sy-1,b|0))*sx+Math.max(0,Math.min(sx-1,a|0)))*4,angle=(much>.045?Math.atan2(dy,dx)+Math.PI/2:(hills(x/210,y/160)-.5)*2.4)+(d()-.5)*.5,long=size*(1.7+d()*1.7)*u,half=size*.5*u,ca=Math.cos(angle),sa=Math.sin(angle),warm=(d()-.5)*20,light=.94+d()*.13
      for(let j=-half;j<=half;j+=.72){
        const hair=light*(1+(d()-.5)*.17-.05*j/half),from=d()*long*.12*(1+Math.abs(j/half)),to=long*(1-d()*.16*(1+Math.abs(j/half)))
        const r=c[o]*hair+warm,g2=c[o+1]*hair+warm*.2,b2=c[o+2]*hair-warm*.7
        for(let i=from;i<to;i+=.8){const X1=x*u+(i-long/2)*ca-j*sa|0,Y1=y*u+(i-long/2)*sa+j*ca|0;if(X1<0||Y1<0||X1>=X||Y1>=Y)continue;const p=(Y1*X+X1)*4;px[p]=r;px[p+1]=g2;px[p+2]=b2;px[p+3]=255}
      }
    }
    // Thick paint catches the light on one side.
    const copy=new Uint8ClampedArray(px);for(let y=1;y<Y-1;y++)for(let x=1;x<X-1;x++){const p=(y*X+x)*4;if(!copy[p+3])continue;const e=(copy[p-X*4-4+1]-copy[p+X*4+4+1])*.16;px[p]+=e;px[p+1]+=e;px[p+2]+=e}
    const b=sheet(X,Y);b.putImageData(out,0,0)
    // The room: a plastered wall and an open window with a deep sill.
    const z=frame(w,h)/1000;g.fillStyle=ink[0];g.fillRect(0,0,w,h);const wall=g.createLinearGradient(w,0,0,h);wall.addColorStop(0,ink[2]+'55');wall.addColorStop(1,ink[1]+'90');g.fillStyle=wall;g.fillRect(0,0,w,h)
    g.save();g.beginPath();g.rect(vx*z,vy*z,vw*z,vh*z);g.clip();g.imageSmoothingQuality='high';g.drawImage(b.canvas,0,0,w,h);g.restore();g.scale(z,z)
    const inner=(a,b,x1,y1)=>{const s=g.createLinearGradient(vx,vy,x1,y1);s.addColorStop(0,'#1a120866');s.addColorStop(1,'#1a120800');g.fillStyle=s;g.fillRect(vx,vy,a,b)};inner(46,vh,vx+46,vy);inner(vw,40,vx,vy+40)
    const bar=(x,y,a,b)=>{g.fillStyle='#1a120838';g.fillRect(x+7,y+8,a,b);g.fillStyle=ink[2];g.fillRect(x,y,a,b);g.fillStyle=ink[4]+'66';g.fillRect(a>b?x:x+a-5,a>b?y+b-5:y,a>b?a:5,a>b?5:b)}
    const t=24;bar(vx-t,vy-t,t,vh+t);bar(vx+vw,vy-t,t,vh+t);bar(vx-t,vy-t,vw+2*t,t);bar(vx+vw/2-9,vy,18,vh);bar(vx,vy+vh*.30,vw,14)
    g.fillStyle='#1a120830';g.fillRect(vx-70,vy+vh+38,vw+160,26);g.fillStyle=ink[2];g.fillRect(vx-62,vy+vh,vw+124,44);g.fillStyle=ink[4]+'80';g.fillRect(vx-62,vy+vh+36,vw+124,8)
  },
  words:{face:'Bodoni Moda',weight:400,top:'Seaside hotel',head:'Leave the window open',foot:'View by Claude Monet, 1882',by:true,size:10.4,lead:.98,small:['Alegreya Sans Text',700],dark:3,
    wide:{head:[64,17,31,60,'l','t'],top:[64,6.4],foot:[64,94,'l',31]},tall:{head:[7,8.5,86,26,'l','t'],foot:[7,96.4]}}}
}

// Type. Every face is a file in this library.
const faces={
  'Kettle Lane':['../shared/fonts/kettle-lane-400.woff2',400],'Archivo Extra Condensed':['../shared/fonts/archivo-extra-condensed-900.woff2',900],'Archivo Condensed':['../shared/fonts/archivo-condensed-850.woff2',850],
  'Grenze Gotisch':['../shared/fonts/grenze-gotisch-800.woff2',800],'BS Stencil':['../shared/fonts/bs-stencil-var.woff2','100 900'],Overpass:['../shared/fonts/overpass-var.woff2','100 900'],Geist:['../shared/fonts/geist-var.woff2','100 900'],
  'Bodoni Moda':['../shared/fonts/bodoni-moda-400.woff2',400],'Bodoni Moda Fat':['../shared/fonts/bodoni-moda-850.woff2',850],'Alegreya Sans':['../shared/fonts/alegreya-sans-800.woff2',800],'Alegreya Sans Text':['../shared/fonts/alegreya-sans-700.woff2',700],
  Shrikhand:['../shared/fonts/shrikhand-400.woff2',400],'Chakra Petch':['../shared/fonts/chakra-petch-600.woff2',600],'Courier Prime':['../shared/fonts/courier-prime-700.woff2',700],
  Fredoka:['fonts/fredoka-650.woff2','300 700'],Gloock:['fonts/gloock-400.woff2',400],Caprasimo:['fonts/caprasimo-400.woff2',400],Cinzel:['fonts/cinzel-900.woff2',900],Pacifico:['fonts/pacifico-400.woff2',400],'Pixelify Sans':['fonts/pixelify-sans-700.woff2',700],Doto:['fonts/doto-900.woff2',900]
}
// A page may already name the same face in its own CSS without having loaded it, so both are asked for.
const added={},loadFace=([n,weight])=>(added[n]??=(()=>{const [file,range]=faces[n],f=new FontFace(n,`url("${base+file}")`,{weight:''+range});return f.load().then(()=>document.fonts.add(f))})()).then(()=>document.fonts.load(`${weight} 20px "${n}"`)).catch(()=>{})
const pictures={},loadPicture=n=>pictures[n]??=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=base+'pictures/'+n})

// One WebGL canvas draws every shader and the result is copied to the card. Browsers only allow a few of them.
let gl,programs={},later
const source=scene=>'precision highp float;\nuniform vec2 size;uniform float time;uniform vec3 ink[6],spot;uniform sampler2D pic;\n#define frame min(min(size.x,size.y),max(size.x,size.y)*.5625)\n'+[...(scene.uses??[]).map(n=>chunks[n]),scene.glsl].join('\n')+'\nvoid main(){gl_FragColor=vec4(paint((gl_FragCoord.xy-.5*size)/frame),1.);}'
function stage(){
  if(gl!==undefined)return gl
  const c=document.createElement('canvas');gl=c.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
  if(!gl)return gl=null
  const ready=()=>{programs={};later=gl.getExtension('KHR_parallel_shader_compile');gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)}
  c.addEventListener('webglcontextlost',e=>e.preventDefault());c.addEventListener('webglcontextrestored',()=>{ready();for(const m of mounts){m.texture=null;m.dirty=true}ask()})
  ready();return gl
}
// A shader can take a second to compile. That starts when a card comes near, and the page goes on while the graphics chip works on it.
function prepare(id){
  if(programs[id])return programs[id]
  const p=gl.createProgram(),parts=[[gl.VERTEX_SHADER,'attribute vec2 at;void main(){gl_Position=vec4(at,0,1);}'],[gl.FRAGMENT_SHADER,source(scenes[id])]].map(([kind,text])=>{const s=gl.createShader(kind);gl.shaderSource(s,text);gl.compileShader(s);gl.attachShader(p,s);return s})
  gl.bindAttribLocation(p,0,'at');gl.linkProgram(p);return programs[id]={p,parts}
}
const compiled=id=>{const q=prepare(id);return !!q.at||!later||gl.isContextLost()||gl.getProgramParameter(q.p,later.COMPLETION_STATUS_KHR)}
function program(id){
  const q=prepare(id);if(q.at)return q
  if(!gl.getProgramParameter(q.p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(id+': '+q.parts.map(s=>gl.getShaderInfoLog(s)).join(' '))
  q.at=Object.fromEntries(['size','time','ink','spot','pic'].map(n=>[n,gl.getUniformLocation(q.p,n)]));return q
}
const rgb=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)/255)
function shade(g,w,h,id,ink,spot,picture,own,time,keep){
  const scene=scenes[id],{p,at}=program(id),c=gl.canvas
  if(c.width<w||c.height<h){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h)}
  let texture=keep?.texture
  if(scene.art&&!texture){
    let [a,b]=(scene.sheetSize??((x,y)=>[x,y]))(w,h);const k=Math.min(1,(scene.sheetSize?2600:1500)/Math.max(a,b)),s=sheet(a*k,b*k);scene.art(s,s.canvas.width,s.canvas.height,ink,picture,own)
    texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s.canvas)
    const even=[s.canvas.width,s.canvas.height].every(n=>!(n&n-1));if(even)gl.generateMipmap(gl.TEXTURE_2D)
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,even?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)
    if(keep)keep.texture=texture
  }
  gl.useProgram(p);if(texture){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(at.pic,0)}
  gl.viewport(0,0,w,h);gl.uniform2f(at.size,w,h);gl.uniform1f(at.time,time);gl.uniform3fv(at.ink,Array.from({length:6},(_,n)=>rgb(ink[n]??'#000000')).flat());gl.uniform3fv(at.spot,spot)
  gl.drawArrays(gl.TRIANGLES,0,3);g.drawImage(c,0,c.height-h,w,h,0,0,w,h)
  if(texture&&!keep)gl.deleteTexture(texture)
}

// Words. The largest type that fits the box, broken so the lines come out even.
function fit(g,text,font,max,w,h,lead){
  g.font=font(100);const words=text.trim().split(/\s+/),long=words.map(t=>g.measureText(t).width),gap=g.measureText(' ').width,tries=new Set
  long.forEach((_,i)=>{let s=-gap;for(let j=i;j<long.length;j++){s+=gap+long[j];tries.add(s)}})
  let best
  for(const limit of tries){
    const lines=[];let row=[],sum=0,widest=0
    words.forEach((t,n)=>{if(row.length&&sum+gap+long[n]>limit+.01){lines.push(row.join(' '));row=[];sum=0}sum+=(row.length?gap:0)+long[n];widest=Math.max(widest,sum);row.push(t)});lines.push(row.join(' '))
    const size=Math.min(max,w/widest*100,h/(lines.length*lead))
    if(!best||size>best.size*1.03||size>best.size*.985&&(lines.length<best.lines.length||lines.length===best.lines.length&&widest<best.widest))best={size,lines,widest}
  }
  return best
}
const caseOf=(t,up)=>up?t.toUpperCase():t
// Lines stand close, but the tail of a letter may not touch a tall letter below it. Gives the line height that keeps them apart.
function apart(g,lines,align,lead){
  const rows=lines.map(line=>{let so='',x=g.measureText(line).width*(align==='c'?-.5:align==='r'?-1:0);return [...line].map(ch=>{const at=x+g.measureText(so).width,m=g.measureText(ch);so+=ch;return [at-m.actualBoundingBoxLeft,at+m.actualBoundingBoxRight,m.actualBoundingBoxDescent,m.actualBoundingBoxAscent]})})
  rows.slice(1).forEach((below,n)=>{for(const a of rows[n])if(a[2]>4)for(const b of below)if(a[0]<b[1]&&b[0]<a[1])lead=Math.max(lead,(a[2]+b[3]+3)/100)})
  return lead
}
function layout(g,w,h,scene,state){
  const t=scene.words,wide=w>h,at=(wide?t.wide:t.tall)??{},X=x=>x*w/100,Y=y=>y*h/100,blocks=[],one=frame(w,h)/100*(wide?16/9:1),small=(wide?3.05:4.5)*one
  const face=n=>'"'+n+'", system-ui, sans-serif',big=s=>`${t.weight??400} ${s}px ${face(t.face)}`,little=s=>`${t.small[1]} ${s}px ${face(t.small[0])}`
  const add=(kind,text,font,size,lead,lines,x,y,align)=>{
    g.font=font(size);const cap=g.measureText('H').actualBoundingBoxAscent||size*.7
    blocks.push({kind,font:font(size),align,size,lead,lines:lines.map((line,n)=>{const m=g.measureText(line).width,left=align==='c'?x-m/2:align==='r'?x-m:x,base=y+cap+n*size*lead;return {text:line,x,y:base,box:[left,base-cap,left+m,base+size*.06]}})})
  }
  const head=(state.headline?.trim()||t.head),[x,y,a,b,align='l',v='t']=at.head,f=fit(g,caseOf(head,t.upper),big,t.size*(wide?1:1.62)*one,X(a),Y(b),t.lead),lead=(g.font=big(100),apart(g,f.lines,align,t.lead)),size=Math.min(f.size,Y(b)/(f.lines.length*lead))
  const cap=(g.font=big(size),g.measureText('H').actualBoundingBoxAscent),tall=cap+(f.lines.length-1)*size*lead,top=v==='t'?Y(y):v==='b'?Y(y+b)-tall:Y(y+b/2)-tall/2
  add('head',head,big,size,lead,f.lines,align==='c'?X(x+a/2):align==='r'?X(x+a):X(x),top,align)
  const [tx,ty,ta='l']=at.top??(wide?[5,6.4]:[7,4.6]);if(t.top)add('top',t.top,little,small,1.15,[t.top],X(tx),Y(ty),ta)
  // by means the small line names who made the picture, so it goes when the picture is yours.
  if(t.foot&&!(t.by&&state.photo)){const [fx,fy,fa='l',fw=44]=at.foot??(wide?[5,94]:[7,96.4]),k=fit(g,t.foot,little,small,X(wide?fw:86),Y(30),1.15);g.font=little(small);const c=g.measureText('H').actualBoundingBoxAscent;add('foot',t.foot,little,small,1.15,k.lines,X(fx),fy<30?Y(fy):Y(fy)-c-(k.lines.length-1)*small*1.15,fa)}
  return blocks
}
// How well the words can be read at their worst spot, by the web's own contrast rule. It works on a small copy with 50 points along the short side of the frame.
// One point is a patch about half as high as the small letters, so a line behind the words counts and a single speck does not.
const glow=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},bright=(r,g,b)=>.2126*glow(r)+.7152*glow(g)+.0722*glow(b)
const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
function look(canvas,w,h){const n=50/frame(w,h),p=sheet(w*n,h*n);cover(p,canvas,0,0,p.canvas.width,p.canvas.height);return p}
function worst(seen,block,ink){
  const y=bright(...rgb(ink).map(v=>v*255));let low=99
  for(const {box} of block.lines){const [x0,y0,x1,y1]=box.map(v=>v*seen.k);for(let j=Math.max(0,Math.floor(y0));j<Math.min(seen.H,Math.ceil(y1));j++)for(let i=Math.max(0,Math.floor(x0));i<Math.min(seen.W,Math.ceil(x1));i++){const o=(j*seen.W+i)*4;low=Math.min(low,ratio(y,bright(seen.data[o],seen.data[o+1],seen.data[o+2])))}}
  return low
}
const enough=block=>block.kind==='head'?3:4.5
function choose(seen,blocks,light,dark){
  const head=blocks[0],main=worst(seen,head,light)>=worst(seen,head,dark)?light:dark
  return blocks.map(b=>{const a=worst(seen,b,main),other=main===light?dark:light,c=worst(seen,b,other);return b===head||a>=enough(b)||a>=c?{ink:main,low:a}:{ink:other,low:c}})
}
// Which side the words are on, as the line of a gradient and how far the shade has to reach. All in parts of the card.
function shelter(blocks,w,h){
  const box=blocks.flatMap(b=>b.lines.map(l=>l.box)),x0=Math.min(...box.map(b=>b[0]))/w,x1=Math.max(...box.map(b=>b[2]))/w,rows=blocks[0].lines.map(l=>l.box),y0=Math.min(...rows.map(b=>b[1]))/h,y1=Math.max(...rows.map(b=>b[3]))/h
  return w>h&&x1<.72?{line:[0,0,1,0],end:x1,side:1}:w>h&&x0>.28?{line:[1,0,0,0],end:1-x0,side:1}:y0+y1<1?{line:[0,0,0,1],end:y1}:{line:[0,1,0,0],end:1-y0}
}
// A soft shade in the scene's own colour behind the words. Only used when a photo or a colour makes them hard to read.
const shadeStops=({end,side},tone,much)=>{const a=v=>tone+Math.round(within(v,0,1)*255).toString(16).padStart(2,'0');return [[0,a(much)],[Math.min(.98,end+.03),a(much)],[Math.min(1,end+(side?.28:.2)),a(side?0:much>.5?.5:.25)],[1,a(side?0:much)]]}
function veil(g,w,h,where,tone,much){const [a,b,c,d]=where.line,s=g.createLinearGradient(a*w,b*h,c*w,d*h);for(const [at,colour] of shadeStops(where,tone,much))s.addColorStop(at,colour);g.fillStyle=s;g.fillRect(0,0,w,h)}

const colours=(scene,state)=>{const [l,c,h]=lch(state.colour??scene.colour);return scene.inks(l,c,h,Math.min(1,c/.1))}
const ready=(scene,state)=>Promise.all([scene.photo&&!state.photo?loadPicture(scene.photo):0,loadFace([scene.words.face,scene.words.weight??400]),loadFace(scene.words.small)])
// Paints the picture on g, which is w by h. keep remembers the prepared texture between frames of a moving one.
function ground(g,w,h,id,ink,photo,state,time,keep){
  const scene=scenes[id],spot=scene.spot?put(scene.spot,w,h):[0,0,1],own=!!(scene.own&&state.photo),pic=own?state.photo:photo
  g.save();if(scene.glsl)shade(g,w,h,id,ink,spot,pic,own,time,keep);else scene.draw(g,w,h,ink,pic,time,spot,state);g.restore()
  if(scene.over){g.save();scene.over(g,w,h,ink,time,spot);g.restore()}
}
// Sets the words for a finished picture: where they go, which colour can be read there, and how much shade they need.
const ruler=sheet(1,1)
function type(canvas,w,h,id,state,ink){
  const scene=scenes[id],light=ink[scene.words.light]??'#fffdf6',dark=ink[scene.words.dark]??'#15130f',blocks=layout(ruler,w,h,scene,state),where=shelter(blocks,w,h),clean=look(canvas,w,h),W=clean.canvas.width,H=clean.canvas.height,hue=lch(state.colour??scene.colour)[2]
  let much=0,tone,picks
  for(let n=0;n<8;n++){
    let p=clean;if(n){much=1-(1-much)*.7;p=sheet(W,H);p.drawImage(clean.canvas,0,0);veil(p,W,H,where,tone,much)}
    picks=choose({k:W/w,W,H,data:p.getImageData(0,0,W,H).data},blocks,light,dark)
    if(picks.every((q,i)=>q.low>=enough(blocks[i])))break
    tone??=picks[0].ink===light?hex(.17,.03,hue):hex(.95,.03,hue)
  }
  return {blocks,picks,where,much,tone,low:Math.min(...picks.map(q=>q.low))}
}
function write(g,w,h,t){
  g.save();if(t.much)veil(g,w,h,t.where,t.tone,t.much);g.textBaseline='alphabetic'
  t.blocks.forEach((b,n)=>{g.font=b.font;g.fillStyle=t.picks[n].ink;g.textAlign={l:'left',c:'center',r:'right'}[b.align];for(const l of b.lines)g.fillText(l.text,l.x,l.y)});g.restore()
}
// The finished layout at any size, for saving.
async function render(id,state,w,h){
  const scene=scenes[id],[photo]=await ready(scene,state);if(scene.glsl&&!stage())return null
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),ink=colours(scene,state);ground(g,w,h,id,ink,photo,state,state.time??scene.at??0)
  if(state.words!==false)write(g,w,h,c.type=type(c,w,h,id,state,ink));return c
}

// Cards. They draw when they come near the screen, and the moving ones run only while you can see them.
const mounts=new Set,still=matchMedia('(prefers-reduced-motion:reduce)');let asked,solo=null,last=0
const ask=()=>{asked??=requestAnimationFrame(tick)},of=host=>[...mounts].find(m=>m.host===host)
// These only say that something moved, and the tick measures where every card is. Firefox can miss a jump away and back.
const watch=new IntersectionObserver(()=>ask(),{rootMargin:'420px',threshold:[0,.35,.6]});addEventListener('scroll',ask,{passive:true})
const sizes=new ResizeObserver(l=>{for(const x of l){const m=of(x.target);if(m&&Math.abs(m.wide-x.contentRect.width)+Math.abs(m.high-x.contentRect.height)>.5){m.wide=x.contentRect.width;m.high=x.contentRect.height;m.dirty=true}}ask()})
function drawMount(m){
  const cap=m.scene.ratio??1.6,k=Math.min(devicePixelRatio||1,cap,Math.sqrt(3.4e6/(m.wide*m.high||1))),w=Math.round(m.wide*k),h=Math.round(m.high*k);if(w<8||h<8){m.dirty=m.typed=false;return}
  if(m.canvas.width!==w||m.canvas.height!==h){m.canvas.width=m.top.width=w;m.canvas.height=m.top.height=h;m.dirty=true}
  const t=performance.now(),fresh=m.dirty||m.typed
  if(m.dirty){if(m.texture)gl.deleteTexture(m.texture);m.texture=null;m.ink=colours(m.scene,m.state);m.typed=true}
  if(m.dirty||!m.typed)ground(m.g,w,h,m.id,m.ink,m.photo,m.state,m.time,m)
  if(m.typed){const g=m.top.getContext('2d');g.clearRect(0,0,w,h);m.result=m.state.words===false?null:type(m.canvas,w,h,m.id,m.state,m.ink);if(m.result)write(g,w,h,m.result)}
  m.dirty=m.typed=false;m.cost=(m.cost??0)*.7+(performance.now()-t)*.3
  if(fresh){m.count=(m.count??0)+1;m.host.dataset.drawn=m.count;m.state.onpaint?.(m)}
}
const safely=m=>{try{drawMount(m)}catch(e){m.dirty=m.typed=false;console.error(e)}}
function tick(now){
  asked=null
  for(const m of mounts){const b=m.host.getBoundingClientRect(),part=(Math.min(b.bottom,innerHeight+420)-Math.max(b.top,-420))/(b.height||1);m.far=Math.abs(b.top+b.height/2-innerHeight/2);m.near=part>0;m.seen=part>.35;if(m.near)m.load?.()}
  const list=[...mounts].filter(m=>m.near&&m.loaded&&(!solo||solo===m))
  // New words are quick, so all cards get them at once. New pictures come one at a time, nearest first.
  for(const m of list)if(m.typed&&!m.dirty)safely(m)
  const wait=list.filter(m=>m.dirty).sort((a,b)=>a.far-b.far);const next=wait.find(m=>!m.scene.glsl||compiled(m.id));if(next)safely(next)
  let runs=[]
  if(!still.matches&&!document.hidden&&!wait.length){
    runs=list.filter(m=>m.scene.moves&&m.seen&&!m.state.still&&!m.slow).sort((a,b)=>a.far-b.far).slice(0,2)
    if(now-last>30){const step=Math.min(.05,(now-last)/1000);last=now;for(const m of runs){const was=m.time,pace=m.scene.pace;m.time+=step;if(pace&&Math.floor(was*pace)===Math.floor(m.time*pace))continue;safely(m);m.frames=(m.frames??0)+1;if(m.frames>6&&m.cost>60)m.slow=true}}
  }
  if(wait.length||runs.length)ask()
}
document.addEventListener('visibilitychange',ask);still.addEventListener?.('change',ask)
function mount(host,id,options={}){
  const scene=scenes[id],box=document.createElement('div'),layer=()=>{const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%';box.append(c);return c};box.style.cssText='position:relative;width:100%;height:100%';host.replaceChildren(box)
  if(scene.glsl&&!stage()){
    // No WebGL here, so show the finished picture instead. Its typeface loads too, because the copied code has to know how wide the headline is.
    const i=new Image,none=()=>{},m={id,host,scene,flat:true,state:{...options},set:none,alone:none,stop:()=>box.remove()}
    i.alt='';i.loading='lazy';i.style.cssText='display:block;width:100%;height:100%;object-fit:cover';i.onload=()=>loadFace([scene.words.face,scene.words.weight??400]).then(()=>{m.count=1});i.src=base+'shots/'+id+'.webp';box.append(i);return m
  }
  const canvas=layer(),m={id,host,canvas,top:layer(),scene,g:canvas.getContext('2d'),wide:0,high:0,near:false,dirty:true,time:scene.at??0,state:{...options}}
  m.load=()=>{m.load=null;if(scene.glsl)prepare(id);ready(scene,{}).then(([photo])=>{m.photo=photo;m.loaded=true;ask()},()=>{host.dataset.failed=''})}
  // set({headline,colour,photo,words}) changes the card. New words leave the picture alone.
  m.set=more=>{Object.assign(m.state,more);if(!scene.reads&&Object.keys(more).every(k=>k==='headline'||k==='words'))m.typed=true;else m.dirty=true;ask()}
  // Shows only this one, or all of them again. Used for the full screen view.
  m.alone=on=>{solo=on?m:null;ask()}
  m.stop=()=>{watch.unobserve(host);sizes.unobserve(host);mounts.delete(m);if(solo===m)solo=null;if(m.texture)gl.deleteTexture(m.texture);box.remove();ask()}
  mounts.add(m);watch.observe(host);sizes.observe(host);return m
}

// The code to take away: one page that draws this background with nothing else loaded. result is what the card measured.
const site='https://yoloizaac.github.io/no-more-slop/backgrounds/',fixed=(v,n=2)=>+v.toFixed(n)
function code(id,state={},result){
  const scene=scenes[id],ink=colours(scene,state),t=scene.words,head=state.headline?.trim()||t.head,name=(typeof backgrounds==='undefined'?[]:backgrounds).find(b=>b.id===id)?.name??id,safe=v=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;'),[file,range]=faces[t.face]
  const part=k=>{const v=scene[k];if(!v)return [];const text=v.toString();return [text.startsWith(k+'(')?text:k+':'+text]},js=v=>JSON.stringify(v).replace(/"/g,"'")
  // The type grows with the section, whatever its shape.
  const size=(W,H)=>{const s=layout(ruler,W,H,scene,state)[0].size*97;return `min(${fixed(s/W,1)}cqw, ${fixed(s/H,1)}cqh)`}
  const place=(at,W,H,other)=>{const [x,y,w,h,align='l',v='t']=at.head,low=v==='b';return `left: ${x}%; ${low?'bottom: '+fixed(100-y-h)+'%':'top: '+y+'%'}; ${other&&(other.head[5]==='b')!==low?(low?'top':'bottom')+': auto; ':''}width: ${w}%; font-size: ${size(W,H)}; text-align: ${{l:'left',c:'center',r:'right'}[align]}`}
  const words=result?.picks[0].ink??ink[t.dark]??ink[t.light]??'#fffdf6',photo=scene.photo||scene.own,shade=result?.much?`\n  .ground::after { content: ""; position: absolute; inset: 0; background: linear-gradient(${{'0010':'90deg','1000':'270deg','0001':'180deg','0100':'0deg'}[result.where.line.join('')]}, ${shadeStops(result.where,result.tone,result.much).map(([at,c])=>c+' '+fixed(at*100)+'%').join(', ')}) }`:''
  const setup=[`// The colours. Change these first.\nconst ink = ${js(ink)}`,...scene.spot?[`// Where the subject sits in a wide and in a tall box.\nconst spot = { wide: ${js(scene.spot.wide)}, tall: ${js(scene.spot.tall)} }`]:[]],here=scene.spot?'put(spot, w, h)':'[0, 0, 1]'
  if(photo)setup.push((scene.photo?`// To use your own picture, put it beside this page, write its file name here and set own to true.\nconst photo = '${site}pictures/${scene.photo}', own = false`:`// Put a picture beside this page and write its file name here to draw that instead.\nconst photo = '', own = !!photo`))
  const helpers=['frame',...scene.spot?['put']:[],...scene.needs??[]].map(n=>`const ${n}=${help[n]}`),drawing='const scene={\n  '+['sheetSize','art','draw','over'].flatMap(part).join(',\n  ')+'\n}'
  const run=scene.glsl?`const box = document.querySelector('.ground'), canvas = box.querySelector('canvas'), gl = canvas.getContext('webgl', { antialias: false, depth: false })
let pic, texture, program, time = ${scene.at??0}
function start() {
  program = gl.createProgram()
  for (const [kind, text] of [[gl.VERTEX_SHADER, 'attribute vec2 at;void main(){gl_Position=vec4(at,0,1);}'], [gl.FRAGMENT_SHADER, shader]]) { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s) }
  gl.bindAttribLocation(program, 0, 'at'); gl.linkProgram(program); gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
}
const at = name => gl.getUniformLocation(program, name), rgb = v => [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16) / 255)
function draw() {
  if (!gl) return // Without WebGL the plain colour stays.
  if (!program) start()
  const k = Math.min(devicePixelRatio || 1, ${scene.ratio??1.6}), w = Math.round(box.clientWidth * k), h = Math.round(box.clientHeight * k), here = ${here}
  if (canvas.width !== w || canvas.height !== h || !canvas.ready) {
    canvas.width = w; canvas.height = h; canvas.ready = true; gl.viewport(0, 0, w, h)${scene.art?`
    // The picture the shader reads.
    const [a, b] = (scene.sheetSize ?? ((x, y) => [x, y]))(w, h), s = document.createElement('canvas'), fit = Math.min(1, ${scene.sheetSize?2600:1500} / Math.max(a, b))
    s.width = Math.round(a * fit); s.height = Math.round(b * fit); scene.art(s.getContext('2d'), s.width, s.height, ink, pic, ${photo?'own':'false'})
    texture ??= gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, texture); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, s)
    const even = !(s.width & s.width - 1 || s.height & s.height - 1); if (even) gl.generateMipmap(gl.TEXTURE_2D)
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, even ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value)`:''}
  }
  gl.uniform2f(at('size'), w, h); gl.uniform1f(at('time'), time); gl.uniform3fv(at('spot'), here)
  gl.uniform3fv(at('ink'), Array.from({ length: 6 }, (_, n) => rgb(ink[n] ?? '#000000')).flat()); gl.drawArrays(gl.TRIANGLES, 0, 3)${scene.over?`
  const front = box.querySelectorAll('canvas')[1], g = front.getContext('2d'); front.width = w; front.height = h; scene.over(g, w, h, ink, time, here)`:''}
}`:`const box = document.querySelector('.ground'), canvas = box.querySelector('canvas'), g = canvas.getContext('2d')
let pic, time = ${scene.at??0}
function draw() {
  const k = Math.min(devicePixelRatio || 1, ${scene.ratio??1.6}), w = Math.round(box.clientWidth * k), h = Math.round(box.clientHeight * k)
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  g.save(); scene.draw(g, w, h, ink, pic, time, ${here}, { photo: ${photo?'own && pic':'null'}, headline: box.textContent.trim() }); g.restore()
}`
  const load=scene.photo?`pic = new Image; pic.crossOrigin = 'anonymous'; pic.src = photo; pic.onload = () => {`:photo?`const first = async () => { if (photo) { pic = new Image; pic.src = photo; await pic.decode() }`:''
  const live=`  let wait; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(draw, 80) }).observe(box)${scene.moves?`
  // It moves only while somebody can see it, and holds still for people who ask for less motion.
  const calm = matchMedia('(prefers-reduced-motion: reduce)'); let seen = false, asked, last = 0
  const ask = () => { asked ??= requestAnimationFrame(tick) }, tick = now => { asked = null; if (!seen || calm.matches) return; if (now - last > ${scene.pace?Math.round(1000/scene.pace):30}) { time += Math.min(${scene.pace?fixed(1.5/scene.pace):.05}, (now - last) / 1000); last = now; draw() } ask() }
  new IntersectionObserver(l => { seen = l[0].isIntersecting; ask() }).observe(box)`:''}`
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(name)}</title>
<!-- ${name}, from No More Slop. ${site}#${id} -->
<style>
  /* The type on the card. Swap in your own. */
  @font-face { font-family: "${t.face}"; font-weight: ${range}; src: url(${new URL(file,site)}) }
  body { margin: 0 }
  .ground { position: relative; height: 100vh; overflow: hidden; container-type: size; background: ${ink[0]} }
  .ground canvas { position: absolute; inset: 0; width: 100%; height: 100% }${shade}
  .ground h1 { position: absolute; z-index: 1; margin: 0; color: ${words}; font: ${t.weight??400} 1px/${fixed(layout(ruler,1600,900,scene,state)[0].lead)} "${t.face}", system-ui, sans-serif;${t.upper?' text-transform: uppercase;':''} text-wrap: balance; ${place(t.wide,1600,900)} }
  @container (max-aspect-ratio: 1/1) { .ground h1 { ${place(t.tall,900,1600,t.wide)} } }
</style>
<section class="ground"><canvas aria-hidden="true"></canvas>${scene.over?'<canvas aria-hidden="true"></canvas>':''}<h1>${safe(head)}</h1></section>
<script>
${[...setup,helpers.length?'// Small helpers.\n'+helpers.join('\n'):'',Object.keys(scene).some(k=>['art','draw','over'].includes(k))?'// The drawing.\n'+drawing:'',scene.glsl?'// This part runs on the graphics chip. The short side of the frame is 1 and the middle is 0, 0.\nconst shader = `'+source(scene)+'`':'',run].filter(Boolean).join('\n')}
${load?load+'\n'+live+(scene.photo?'\n}':'\n}\nfirst()'):live.replace(/^  /gm,'')}
</script>
</html>
`
}
return {scenes,help,chunks,source,colours,render,mount,layout,code,hex,lch}
})()
const backgroundScenes=backgroundKit.scenes,mountBackground=backgroundKit.mount
