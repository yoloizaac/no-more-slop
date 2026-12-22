// One bedroom seen from the ceiling. It is kept as heights, not as a drawing: everything
// is a few rounded solids, so light from the window can bend over whoever is in bed.
// Nothing here touches the page. The result is 360 × 640 pixels. A film shows them all
// and a sheet shows 480 rows from the middle.
const nightRoom=(()=>{
  const W=360,H=640,TOP=90,N=W*H,BED=34,WALL=116
  const turn=9*Math.PI/180,C=Math.cos(turn),S=Math.sin(turn),OX=176,OY=TOP+26,CLOCK=[-139,372]
  const clamp=(t,a=0,b=1)=>t<a?a:t>b?b:t
  const mix=(a,b,t)=>a+(b-a)*t
  // Bed space: u runs across the bed, v runs from the pillow to the foot.
  const at=(u,v)=>[OX+u*C+v*S,OY-u*S+v*C]

  // Colour under white light, then how much it shines. The room tints all of it.
  const stuff={
    floor:[.44,.31,.36],plank:[.38,.26,.31],gap:[.13,.09,.12],
    frame:[.56,.40,.50],trim:[.98,.86,1],sheet:[.90,.80,.90],slip:[1,.90,1],
    wool:[.50,.24,.34],dusk:[.27,.15,.26],thread:[.95,.70,.44],
    wall:[.50,.38,.50],sill:[.86,.76,.92],slat:[.17,.12,.18],
    fur:[1,.52,.20],stripe:[.62,.27,.12],milk:[1,.86,.70],
    case:[.24,.19,.26],face:[.07,.04,.07],leaf:[.34,.62,.36],pot:[.80,.42,.30],
    book:[.66,.22,.30],page:[.95,.88,.80],glass:[.10,.12,.18,1],black:[.09,.06,.10],
    canvas:[.88,.68,.46],rubber:[.42,.16,.14],mitt:[.86,.36,.18],lead:[.34,.32,.40,.5],
    brass:[1,.66,.24,1],rivet:[1,.86,.52,1],hose:[.30,.20,.24,.5],star:[1,.42,.24],
    cream:[1,.90,.72],tan:[.80,.56,.36],umber:[.40,.22,.18],rust:[.86,.36,.18],eye:[.10,.06,.16,1],
    steel:[.66,.70,.92,1],dark:[.36,.36,.52,1],gold:[1,.72,.26,1],plume:[1,.16,.22],wine:[.72,.08,.16],hide:[.44,.24,.18],
    linen:[1,.92,.76],straw:[1,.74,.32],skin:[.95,.62,.48],mesh:[.12,.09,.13],glove:[.95,.64,.28],
    amber:[1,.58,.08,1],bee:[1,.80,.10],wing:[1,1,1],moss:[.34,.40,.28]
  }
  const names=Object.keys(stuff),ID=Object.fromEntries(names.map((n,i)=>[n,i]))
  // The last two shine with the window's own colour.
  const GLOW=names.length,DIM=GLOW+1

  function hash(x,y){
    let h=Math.imul(x,374761393)+Math.imul(y,668265263)
    h=Math.imul(h^h>>>13,1274126177)
    return ((h^h>>>16)>>>0)/4294967296
  }
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y)
    let a=x-i,b=y-j
    a*=a*(3-2*a);b*=b*(3-2*b)
    return mix(mix(hash(i,j),hash(i+1,j),a),mix(hash(i,j+1),hash(i+1,j+1),a),b)
  }
  const ridge=(x,y)=>1-Math.abs(2*noise(x,y)-1)
  // Long creases that lean one way, as if somebody had just turned over.
  function crease(u,v,lean,gap,long){
    const c=Math.cos(lean),s=Math.sin(lean),a=u*c+v*s,b=v*c-u*s
    return ridge((b+noise(u*.024+7,v*.024)*30)/gap,a/long)**3
  }

  const scenes=new Map()
  function build(who){
    if(scenes.has(who))return scenes.get(who)
    const Z=new Float32Array(N),M=new Uint8Array(N),G=new Uint8Array(N)
    let group=0,mat='',lift=0
    // Visit every pixel within r of a spot, with its own place in bed space.
    function near(u0,v0,r,fn){
      const [x,y]=at(u0,v0)
      const x0=Math.max(0,Math.floor(x-r)),x1=Math.min(W-1,Math.ceil(x+r))
      const y0=Math.max(0,Math.floor(y-r)),y1=Math.min(H-1,Math.ceil(y+r))
      for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
        const dx=i+.5-OX,dy=j+.5-OY
        fn(j*W+i,dx*C-dy*S,dx*S+dy*C)
      }
    }
    // Keep the higher surface. Parts of one group melt into each other over k pixels.
    function put(i,z,k=0){
      if(k&&G[i]===group){
        const h=Math.max(k-Math.abs(Z[i]-z),0)/k
        if(z>Z[i])M[i]=ID[mat]
        Z[i]=Math.max(z,Z[i])+h*h*k*.25
      }else if(z>Z[i]){Z[i]=z;M[i]=ID[mat];G[i]=group}
    }
    const lay=(i,m,z,k)=>{mat=m;put(i,z,k)}
    // Each end of a limb is [u, v, height of its middle, radius].
    function limb(a,b,m,{k=0,flat=1,skin}={}){
      const du=b[0]-a[0],dv=b[1]-a[1],len=Math.hypot(du,dv)||1
      near((a[0]+b[0])/2,(a[1]+b[1])/2,len/2+Math.max(a[3],b[3])+1,(i,u,v)=>{
        const t=clamp(((u-a[0])*du+(v-a[1])*dv)/(len*len)),r=mix(a[3],b[3],t)
        const pu=u-a[0]-du*t,pv=v-a[1]-dv*t,d2=pu*pu+pv*pv
        if(d2>=r*r)return
        mat=m;lift=0
        if(skin)skin(t,(pu*dv-pv*du)/(len*r),u,v)
        put(i,mix(a[2],b[2],t)+Math.sqrt(r*r-d2)*flat+lift,k)
      })
    }
    function dome(u0,v0,ru,rv,z,h,m,{k=0,lean=0,skin,pow=2}={}){
      const c=Math.cos(lean),s=Math.sin(lean)
      near(u0,v0,Math.hypot(ru,rv)+1,(i,u,v)=>{
        const a=((u-u0)*c+(v-v0)*s)/ru,b=((v-v0)*c-(u-u0)*s)/rv
        const f=1-Math.abs(a)**pow-Math.abs(b)**pow
        if(f<=0)return
        mat=m;lift=0
        if(skin)skin(a,b,u,v)
        put(i,z+h*Math.sqrt(f)+lift,k)
      })
    }
    function tube(points,r,m,o={}){
      const p=[]
      for(let i=0;i<points.length-1;i++){
        const [a,b,c,d]=[-1,0,1,2].map(n=>points[clamp(i+n,0,points.length-1)])
        for(let t=0;t<1;t+=.125)p.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))
      }
      p.push(points[points.length-1])
      let run=0
      for(let i=1;i<p.length;i++){
        const a=p[i-1],b=p[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]),from=run,q=(i-1)/(p.length-1)
        const size=o.size||(()=>1)
        limb([...a,r*size(q)],[...b,r*size(q)],m,{...o,skin:o.skin&&((t,s,u,v)=>o.skin(from+t*len,s,u,v,q))})
        run+=len
      }
    }
    // Colour what is already there, and press it up or down a little.
    function decal(u0,v0,ru,rv,m,dz=0,lean=0){
      const c=Math.cos(lean),s=Math.sin(lean),id=m===GLOW||m===DIM?m:ID[m]
      near(u0,v0,Math.max(ru,rv)+1,(i,u,v)=>{
        const a=((u-u0)*c+(v-v0)*s)/ru,b=((v-v0)*c-(u-u0)*s)/rv
        if(a*a+b*b<=1){M[i]=id;Z[i]+=dz}
      })
    }
    function mark(u0,v0,u1,v1,w,m,dz=0,only){
      const du=u1-u0,dv=v1-v0,len=Math.hypot(du,dv)||1
      near((u0+u1)/2,(v0+v1)/2,len/2+w+1,(i,u,v)=>{
        if(only!==undefined&&G[i]!==only)return
        const t=clamp(((u-u0)*du+(v-v0)*dv)/(len*len))
        if(Math.hypot(u-u0-du*t,v-v0-dv*t)<=w){M[i]=ID[m];Z[i]+=dz}
      })
    }
    function slab(u0,v0,ru,rv,z,m,{lean=0,edge,skin}={}){
      const c=Math.cos(lean),s=Math.sin(lean)
      near(u0,v0,Math.hypot(ru,rv)+1,(i,u,v)=>{
        const a=(u-u0)*c+(v-v0)*s,b=(v-v0)*c-(u-u0)*s,e=Math.min(ru-Math.abs(a),rv-Math.abs(b))
        if(e<0)return
        mat=edge&&e<1.1?edge:m;lift=0
        if(skin)skin(a,b,u,v,e)
        put(i,z+lift)
      })
    }
    const kit={near,lay,limb,dome,tube,decal,mark,slab,Z,M,G,next:()=>++group,raise:l=>{lift+=l},wear:m=>{mat=m}}
    furnish(kit)
    if(who)sleepers[who](kit)
    return keep(scenes,who,{Z,M,night:shade(Z,M),rays:new Map()},6)
  }
  function keep(map,key,value,most){
    if(map.size>=most)map.delete(map.keys().next().value)
    map.set(key,value)
    return value
  }

  function furnish({near,lay,limb,dome,mark,slab,decal,Z,M,G,next,raise,wear}){
    // Floorboards run beside the bed.
    near(0,300,900,(i,u,v)=>{
      const n=Math.floor((u+600)/23),e=(u+600)%23,j=(v+900+hash(n,3)*170)%170
      M[i]=ID[e<1||j<1?'gap':hash(n,Math.floor((v+900+hash(n,3)*170)/170))>.5?'floor':'plank']
      Z[i]=e<1||j<1?0:.8+ridge(u*.35,v*.018+n*9)*.7
    })
    // Bedside table and what is on it.
    next();slab(-140,-44,27,30,52,'frame',{edge:'trim'})
    next();slab(-128,-34,11,8,59,'book',{lean:.3,edge:'page'})
    near(-149,-53,16,(i,u,v)=>{
      const d=Math.hypot(u+149,v+53)
      if(d<15)lay(i,d<5?'black':d<6.4||d>13.8?'trim':'slip',d<5?60:88-d*1.7)
    })
    // The bed: rails, two ends, mattress.
    next();slab(0,196,98,214,22,'frame',{edge:'trim'})
    next();slab(0,404,102,7,47,'frame',{edge:'trim'})
    next();slab(0,-12,102,7,62,'frame',{edge:'trim'})
    next()
    slab(0,196,91,201,BED,'sheet',{skin:(a,b,u,v,e)=>{
      const soft=1-Math.min(1,e/8)
      raise(3.4*crease(u,v,.62,19,82)*Math.min(1,e/10)-9*soft*soft)
    }})
    next()
    // A pillow has pulled-in sides, sharp corners and a dent where the head goes.
    near(-3,42,92,(i,u,v)=>{
      const a=(u+3)*.997+(v-42)*.07,b=(v-42)*.997-(u+3)*.07
      const x=a/(72-5*(1-(b/38)**2)),y=b/(39-5*(1-(a/72)**2)),f=(1-x**4)*(1-y**4)
      if(Math.abs(x)>=1||Math.abs(y)>=1)return
      lay(i,'slip',BED+2+17*f**.45-5*Math.exp(-(u*u+(v-46)**2)/700)+2.6*crease(u,v,.25,15,60)*f)
    })
    next()
    near(20,330,150,(i,u,v)=>{
      const edge=312-u*.60+9*Math.sin(u*.085+.6)+4*Math.sin(u*.23+2),d=v-edge
      if(d<0||u<-88||u>108||v>396)return
      // The stripes ride on the folds, so they break wherever the cloth does.
      const fold=crease(u,v,-.62,21,120),s=u*.80+v*.60+fold*9+noise(u*.05,v*.05)*8,p=((s%34)+34)%34
      const drape=Math.max(0,u-88)*1.5
      lay(i,p<11?'dusk':p<13?'thread':p<24?'wool':p<25.5?'dusk':'wool',BED+3+11*Math.sqrt(Math.min(1,d/9))+7*fold-drape)
    })
    cat({limb,dome,decal,mark,next,raise,wear},-62,322)
    // An alarm clock on its back, still telling the time.
    next();slab(...CLOCK,33,17,17,'case',{edge:'trim',lean:turn})
    for(const s of [-22,22])slab(CLOCK[0]+s*C-19*S*-1,CLOCK[1]+s*S-19*C,5,2.4,14,'trim',{lean:turn})
    // Slippers and a plant fill the ends that only the film shows.
    next();for(const [u,v,t] of [[-70,452,.25],[-40,462,.05]]){
      dome(u,v,10,22,0,9,'wool',{lean:t});dome(u+3*t,v+8,6.5,11,5,3,'milk',{lean:t})
    }
    next();dome(78,-66,19,19,20,16,'pot');dome(78,-66,15,15,34,3,'dusk')
    next()
    ;[[-150,46,.9],[-112,52,.8],[-70,40,1],[-28,48,.9],[8,40,1],[50,54,.8],[96,50,1],[138,42,.9],[176,46,.8]].forEach(([deg,len,w],n)=>{
      const a=deg*Math.PI/180,mu=78+Math.cos(a)*len*.62,mv=-66+Math.sin(a)*len*.62
      dome(mu,mv,len*.48,11*w,54+n%3*5,9,'leaf',{lean:a,pow:1.7,skin:(x,y)=>raise(Math.abs(y)<.09?2:Math.sin((x*9-Math.abs(y)*5)*1.7)*.8)})
    })
    // The wall and its window, seen almost edge on. Open slats show the street.
    near(WALL+60,250,900,(i,u,v)=>{
      const s=u-WALL
      if(s<0||Z[i]>40)return
      Z[i]=s<9?46:0
      M[i]=ID[s<1.2?'trim':s<9?'sill':'wall']
      G[i]=0
      const h=46+(s-13)*2.35,vw=v-s*.32
      if(s<13||h>262||vw<-62||vw>344)return
      M[i]=ID.slat
      if(!open(h,1.2)||post(vw,2.5))return
      const row=Math.floor(s/6),col=Math.floor(vw/7)
      M[i]=hash(col,row)>.62&&((vw%7)+7)%7<4&&s%6<4?GLOW:hash(col>>2,row>>1)>.45?DIM:ID.black
    })
  }
  // Slats that stand open, by height up the wall, and the posts between the panes.
  const slats=[[58,84],[93,101],[121,129],[162,179],[208,220]]
  const open=(h,soft)=>slats.reduce((m,[a,b])=>Math.max(m,clamp(.5+Math.min(h-a,b-h)/soft)),0)
  const post=(v,w)=>[60,204].some(p=>Math.abs(v-p)<w)

  function cat({limb,dome,decal,mark,next,raise,wear},u,v){
    next()
    const coat=(a,b,x,y)=>{
      const s=Math.hypot(x-u-4,y-v+3)
      if(Math.sin(s*.75+Math.atan2(y-v,x-u)*2)>.62)wear('stripe')
      raise(.7*noise(x*.6,y*.6))
    }
    dome(u,v,26,21,BED+8,17,'fur',{k:5,lean:-.3,skin:coat})
    dome(u-8,v+4,17,15,BED+14,12,'fur',{k:5,skin:coat})
    // The tail comes round to meet the nose.
    const p=[]
    for(let t=-.4;t<2.9;t+=.3)p.push([u+Math.cos(t)*23,v+4+Math.sin(t)*19,BED+13])
    for(let i=1;i<p.length;i++)limb([...p[i-1],4.6],[...p[i],4.6],'fur',{k:3,skin:()=>{if(i%3===0||i>9)wear(i>9?'milk':'stripe')}})
    next()
    const hu=u-17,hv=v+7
    limb([hu-6,hv-4,BED+27,4],[hu-11,hv-12,BED+27,.8],'fur',{});limb([hu+5,hv-6,BED+27,4],[hu+7,hv-15,BED+27,.8],'fur',{})
    dome(hu,hv,10.5,9,BED+20,11,'fur',{lean:.2})
    dome(hu-2,hv+5,5,3.6,BED+27,4,'milk')
    mark(hu-7,hv+1,hu-3,hv+2,.7,'black');mark(hu+2,hv+1,hu+6,hv-.5,.7,'black')
    decal(hu-1.5,hv+3.6,1.2,.9,'rust')
  }

  // The same pose for everybody: one arm behind the head, one knee up.
  function person({limb,dome,next,raise,wear},{suit,mitt=suit,boot=suit,fat=1,k=9,rough=1.6,sleeve,leg,torso}){
    const b=BED,cloth=(t,s,u,v)=>raise(rough*crease(u,v,.2+Math.floor(v/60)*.5,9,34))
    const chest=torso||cloth,arm=sleeve||cloth,thigh=leg||cloth
    next()
    limb([-38,98,b+12,12*fat],[-79,68,b+17,10.5*fat],suit,{k,skin:arm})
    limb([-79,68,b+17,10.5*fat],[-36,36,b+20,8.5*fat],suit,{k,skin:arm})
    dome(-31,33,9*fat,8*fat,b+20,10,mitt)
    next()
    limb([-17,196,b+11,17*fat],[-24,266,b+10,13*fat],suit,{k,skin:thigh})
    limb([-24,266,b+10,13*fat],[-25,326,b+9,10*fat],suit,{k,skin:thigh})
    limb([-25,334,b+12,10*fat],[-37,357,b+17,8.5*fat],boot,{})
    limb([17,196,b+13,17*fat],[61,250,b+36,13*fat],suit,{k,skin:thigh})
    limb([61,250,b+36,13*fat],[22,304,b+12,10*fat],suit,{k,skin:thigh})
    limb([20,309,b+9,10*fat],[-1,328,b+8,8.5*fat],boot,{})
    next()
    limb([-34,97,b+12,15*fat],[34,97,b+12,15*fat],suit,{k,skin:chest})
    dome(0,127,41*fat,46,b+9,20*fat,suit,{k,skin:chest,pow:2.7})
    dome(0,170,34*fat,38,b+8,18*fat,suit,{k,skin:chest,pow:2.5})
    dome(0,197,36*fat,25,b+7,19*fat,suit,{k,skin:chest,pow:2.3})
    next()
    limb([39,99,b+13,12.5*fat],[67,146,b+13,10.5*fat],suit,{k,skin:arm})
    limb([67,146,b+14,10.5*fat],[22,161,b+30,8.5*fat],suit,{k,skin:arm})
    dome(12,162,11*fat,8*fat,b+30,11,mitt,{lean:-.2})
  }

  const sleepers={
    tide(kit){
      const {limb,dome,tube,decal,mark,next,raise,wear,near,lay}=kit,b=BED
      const fold=(t,s,u,v)=>raise(2.3*crease(u,v,.25+Math.floor(v/52)*.6,10,36))
      person(kit,{suit:'canvas',mitt:'mitt',boot:'lead',fat:1.12,sleeve:(t,s,u,v)=>{fold(t,s,u,v);if(t>.9&&Math.hypot(u-67,v-146)>24&&v>120)wear('rubber')},
        leg:(t,s,u,v)=>{fold(t,s,u,v);if(v>318||u<34&&v>297&&u>0)wear('rubber')},torso:fold})
      // Weighted boots with brass caps.
      for(const [u,v,a] of [[-39,359,-.5],[-5,331,-.9]]){dome(u,v,11,9,b+15,14,'brass',{lean:a});}
      mark(-36,344,-22,350,1.6,'rubber',1);mark(4,314,16,324,1.6,'rubber',1)
      // Belt, with a lead block on each side of the buckle.
      mark(-36,184,37,184,4.2,'hide',2.4)
      for(const u of [-26,-9,9,26])decal(u,184,6,6.4,'lead',3.5)
      decal(0,184,3.6,4.4,'brass',4.5)
      // The breastplate bolts down round the neck.
      next();dome(0,94,50,30,b+18,13,'brass',{pow:2.6})
      dome(0,92,43,23,b+25,13,'brass',{pow:2.5})
      dome(0,80,29,14,b+34,12,'brass')
      for(let i=0;i<9;i++){
        const a=(6+i*21)*Math.PI/180
        decal(Math.cos(a)*45.5,94+Math.sin(a)*25.6,2.6,2.6,'rivet',2.6)
      }
      next();tube([[24,30,b+34],[52,16,b+24],[80,34,b+12],[90,82,b+8],[84,140,b+8],[92,196,b+8],[88,262,b+22],[104,318,b+8],[112,372,10],[96,440,4],[120,520,4]],6.4,'hose',{skin:s=>{raise(Math.sin(s*1.45)*1.1);if(Math.sin(s*1.45)<-.55)wear('black')}})
      next();dome(0,47,31,32,b+14,36,'brass')
      dome(0,17,7,6,b+30,12,'brass')
      ring(kit,0,49,17,3.6,b+46,5,'brass')
      near(0,49,16,(i,u,v)=>{
        const d=Math.hypot(u,v-49)
        const bar=Math.abs(u)<1.2||Math.abs(v-49)<1.2
        if(d<14.5)lay(i,bar?'rivet':'glass',b+48+bar*3-d*.12)
      })
      for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;decal(Math.cos(a)*17,49+Math.sin(a)*17,1.6,1.6,'rivet',2)}
      for(const s of [-1,1]){decal(s*25,47,4.4,9.5,'rivet',2.4);decal(s*25.4,47,2.9,7.4,'glass',-1)}
      // The sea came too.
      star(kit,-66,232,17,.4);star(kit,62,214,10,1.1)
    },
    moth(kit){
      const {limb,dome,next,raise,wear}=kit,b=BED
      next();for(const s of [-1,1])wing(kit,s,8,146,'hind')
      next();for(const s of [-1,1])wing(kit,s,10,102,'fore')
      const fuzz=(t,s,u,v)=>{raise(2.2*noise(u*.55,v*.28));if(noise(u*.4,v*.2)>.66)wear('cream')}
      person(kit,{suit:'tan',mitt:'umber',boot:'umber',fat:.8,k:6,sleeve:fuzz,leg:fuzz,
        torso:(t,s,u,v)=>{
          raise(2*noise(u*.5,v*.3));if(v>140){const p=v-Math.abs(u)*.16;wear(p%16<7?'umber':'cream');raise(2.2*Math.abs(Math.sin(p*Math.PI/16)))}
        }})
      next();for(const s of [-1,1])antenna(kit,s)
      next();dome(0,50,20,22,b+16,26,'umber',{skin:(x,y,u,v)=>raise(1.6*noise(u*.6,v*.6))})
      for(const s of [-1,1]){dome(s*13,50,9.5,12,b+24,17,'eye',{lean:s*.25})}
      dome(0,63,5,5,b+36,7,'tan')
      // A fur collar, combed outwards.
      next()
      for(const [r,n,len] of [[1,17,1],[.62,13,.8]])for(let i=0;i<n;i++){
        const a=(-14+208*i/(n-1))*Math.PI/180,l=len*(.86+hash(i,r*9)*.3),z=b+34+(1-r)*16
        limb([Math.cos(a)*9,78+Math.sin(a)*5,z,7],[Math.cos(a)*41*l,82+Math.sin(a)*29*l,z-3,2.6],hash(i,4)>.75?'tan':'cream',{skin:(t,s)=>raise(Math.sin(s*7)*.7)})
      }
    },
    knight(kit){
      const {limb,dome,decal,mark,next,raise,wear}=kit,b=BED
      // Each plate slides under the next, so every edge catches the light.
      const plates=(n,gold)=>(t,s)=>{const f=t*n%1;raise(2.6*(1-f)-1.2);if(gold&&t>.02&&f<.1)wear('gold');else if(f>.93)wear('dark')}
      person(kit,{suit:'steel',mitt:'dark',boot:'steel',fat:1,k:3,sleeve:plates(3,1),leg:plates(3.01,1),
        torso:(t,s,u,v)=>{
          raise(3.4*(1-Math.min(1,Math.abs(u)/11)))
          if(v>160){const f=(v-160)/11%1;raise(2.4*(1-f));if(f<.14)wear('gold')}
        }})
      mark(-30,106,0,113,1,'gold',1);mark(30,106,0,113,1,'gold',1)
      decal(0,133,8,8,'gold',1.2);decal(3.4,130.6,6.4,6.4,'steel',-.6)
      for(const [u,v,r] of [[-39,97,20],[39,98,20]]){
        next();dome(u,v,r,r*.98,b+18,17,'steel',{skin:(x,y)=>{const q=(y+x*x*.5+1.1)*1.75,f=q%1;raise(2.2*(1-f));if(Math.hypot(x,y)>.9||f>.87)wear('gold')}})
      }
      for(const [u,v,z,r] of [[-80,67,b+20,11.5],[68,147,b+18,11.5],[-24,266,b+13,14],[61,250,b+40,14]]){
        next();dome(u,v,r,r,z,12,'steel',{skin:(x,y)=>{if(Math.hypot(x,y)>.84)wear('gold')}});decal(u,v,2,2,'rivet',2)
      }
      for(const [a,c] of [[[-26,336,b+14,9],[-40,362,b+19,3.4]],[[20,309,b+11,9],[-9,335,b+10,3.4]]]){next();limb(a,c,'steel',{skin:plates(4,0)})}
      // A sword sleeps on the other side of the bed.
      next();limb([-74,146,b+5,4.8],[-70,290,b+4,3.2],'steel',{flat:.8,skin:(t,s)=>{raise(-Math.abs(s)*1.5);wear(Math.abs(s)<.22?'dark':s<0?'trim':'steel')}})
      limb([-90,147,b+7,3],[-58,145,b+7,3],'gold');limb([-75.5,118,b+7,3.4],[-74,144,b+7,3.4],'hide',{skin:t=>raise(Math.sin(t*34)*.8)});dome(-76,112,5.6,5.6,b+7,7,'gold')
      // Plume first, helmet over it.
      next()
      const spine=q=>[4-92*q+4*q*q,25-31*Math.sin(q*2.2)+54*q*q,b+40-14*q]
      for(let n=0;n<34;n++){
        const q=.05+n/33*.95,[u,v,z]=spine(q),[u2,v2]=spine(q+.02),h=Math.hypot(u2-u,v2-v),du=(u2-u)/h,dv=(v2-v)/h
        const len=(5+16*Math.sin(Math.min(1,q*1.25)*2.5))*(.84+hash(n,5)*.32)
        for(const side of [-1,1]){
          const eu=u+(du*.62-side*dv*.86)*len,ev=v+(dv*.62+side*du*.86)*len
          limb([u,v,z-2,3.4],[eu,ev,z-6,1.5],(n+side)%3?'plume':'wine',{skin:(t,e)=>raise(1.4*Math.sin(e*4+t*9)*.5)})
        }
      }
      for(let q=0;q<1;q+=.05)limb([...spine(q),1.5],[...spine(q+.05),1.4],'rubber')
      next();dome(0,49,25,30,b+14,35,'steel',{skin:(x,y,u,v)=>{
        raise(4*(1-Math.min(1,Math.abs(u)/7)))
        if(v>43)raise(2.6)
        if(v>74)wear('dark')
      }})
      mark(-19,41.5,19,41.5,1.9,'black',-4);mark(0,20,0,36,1.6,'gold',1.4)
      for(let r=0;r<3;r++)for(let c=0;c<3;c++)for(const s of [-1,1])decal(s*(6.5+c*4.6),52+r*5+c*.9,1.2,1.2,'black',-1.5)
      for(const s of [-1,1])decal(s*21,45,3.1,3.1,'gold',2)
      mark(-15,73,15,73,1,'gold',1)
    },
    honey(kit){
      const {limb,dome,mark,next,raise,wear,near,slab,lay,Z,M}=kit,b=BED
      const fold=(t,s,u,v)=>raise(2.2*crease(u,v,.3+Math.floor(v/48)*.7,10,34))
      person(kit,{suit:'linen',mitt:'glove',boot:'moss',fat:1.08,
        sleeve:(t,s,u,v)=>{fold(t,s,u,v);if(u<50&&u>0&&v>150)wear('glove')},
        leg:(t,s,u,v)=>{fold(t,s,u,v);if(v>300||u<30&&v>286&&u>0)wear('moss')},
        torso:(t,s,u,v)=>{fold(t,s,u,v)}})
      mark(0,104,0,205,.9,'tan',1.4);mark(-28,122,-10,124,.8,'tan',.6);mark(-28,122,-27,142,.8,'tan',.6);mark(-10,124,-10,143,.8,'tan',.6);mark(-27,142,-10,143,.8,'tan',.6)
      mark(-34,183,35,183,2.4,'tan',1.6)
      // Honey first: out of the jar, across the sheet and slowly over the edge.
      const pour=[[-69,166,8],[-72,178,10],[-76,192,12],[-86,200,10],[-71,206,8],[-93,211,8],[-98,223,6],[-100.5,235,5],[-102.5,247,5.5],[-106,259,9],[-113,266,9],[-104,270,8]]
      next()
      near(-90,218,64,(i,u,v)=>{
        const f=pour.reduce((n,[x,y,r])=>n+(r*r/((u-x)**2+(v-y)**2+1))**1.6,0)
        if(f<1)return
        lay(i,'amber',(u>-90?b+1:u>-101?b+1-(-90-u)*2.9:1)+7*Math.sqrt(1-1/f))
      })
      next();limb([-62,134,b+12,13.5],[-68,160,b+12,13.5],'amber',{skin:(t,s)=>{raise(Math.abs(s)>.8?1:0);if(t<.05)wear('wing')}})
      limb([-68.6,163,b+12,10.5],[-69.4,167,b+12,10.5],'wing',{});dome(-88,146,10,10,b,7,'gold',{skin:(x,y)=>{if(Math.hypot(x,y)<.7){wear('brass');raise(-1.5)}}})
      slab(-64.5,146,9,7,b+26.5,'page',{lean:-.22});mark(-70,145,-60,143,1,'rust')
      // Face, then the veil: every other pixel is thread, so you see through it.
      next();dome(0,59,18,21,b+16,25,'skin')
      dome(0,64,3.2,5,b+37,6,'skin');mark(-12,56,-5,58,1.3,'black');mark(5,58,12,56,1.3,'black');mark(-4,71,4,71,1.3,'rust')
      near(0,66,48,(i,u,v)=>{
        const w=27+(v-40)*.26,low=93+3*Math.sin(u*.22)
        if(v<38||v>low||Math.abs(u)>w)return
        const x=i%W,y=(i-x)/W
        if(w-Math.abs(u)<1.5||low-v<2.6)lay(i,'linen',Z[i]+2)
        else if((x+y)%2)M[i]=ID.mesh
      })
      next();dome(0,34,49,11.5,b+38,9,'straw',{skin:(x,y,u,v)=>{raise(.9*Math.sin(u*1.3)*Math.sin(v*2.2));if(Math.abs(y)>.8)wear('tan')}})
      dome(0,20,25,18,b+34,20,'straw',{skin:(x,y,u,v)=>{raise(.9*Math.sin(u*1.3)*Math.sin(v*1.9));if(v>25)wear('umber')}})
      for(const [u,v,a,z] of [[-28,-4,.4,70],[-104,96,1.2,40],[-54,110,2.2,66],[25,120,-.6,78],[-12,214,.9,74],[-50,222,2.6,60],[44,190,.2,76],[-88,284,.5,58],[80,118,1.9,66],[-6,268,-.9,62],[36,338,2.8,64],[88,296,1.2,60],[-22,152,2,80]])bee(kit,u,v,a,z)
    }
  }
  function ring({near,lay},u0,v0,r,w,z,h,m){
    near(u0,v0,r+w+1,(i,u,v)=>{
      const e=(Math.hypot(u-u0,v-v0)-r)/w
      if(Math.abs(e)<1)lay(i,m,z+h*Math.sqrt(1-e*e))
    })
  }
  function star({near,lay,Z,next},u0,v0,r,lean){
    next()
    near(u0,v0,r+1,(i,u,v)=>{
      const d=Math.hypot(u-u0,v-v0),a=Math.atan2(v-v0,u-u0)+lean,p=Math.abs(((a*5/6.2832)%1+1)%1-.5)*2
      const reach=r*(.34+.66*p**2.4)
      if(d>reach)return
      const f=1-d/reach
      lay(i,'star',Math.max(Z[i],BED)+1.5+5*Math.sqrt(f)*(1-.5*d/r)+(p>.93?1.4:0)+(noise(u*1.3,v*1.3)>.72?1:0))
    })
  }
  function wing({near,lay},s,u0,v0,part){
    const fore=part==='fore'
    // Reach of the wing at each angle, from the shoulder round to the tail.
    const key=fore?[[-24,30],[-14,86],[-4,112],[8,124],[20,121],[34,113],[50,112],[64,116],[76,96],[88,34]]:[[18,40],[30,96],[42,124],[54,140],[66,152],[78,158],[88,134],[96,60]]
    near(s*(u0+50),v0+70,190,(i,uu,v)=>{
      const u=uu*s,a=Math.atan2(v-v0,u-u0)*180/Math.PI,d=Math.hypot(u-u0,v-v0)
      if(a<=key[0][0]||a>=key[key.length-1][0])return
      let n=1
      while(a>key[n][0])n++
      let t=(a-key[n-1][0])/(key[n][0]-key[n-1][0]);t*=t*(3-2*t)
      const full=mix(key[n-1][1],key[n][1],t)+1.8*Math.cos(a*.9)
      if(d>full)return
      const q=d/full,vein=Math.abs(((a+4)/11%1+1)%1-.5)*2
      const spot=fore?[u0+72,v0+30]:[u0+52,v0+92],e=Math.hypot(u-spot[0],v-spot[1])
      let m='cream'
      if(q>.965)m='umber'
      else if(q>.9)m=vein>.5?'cream':'umber'
      else if(q>.8)m='tan'
      else if(q>.755)m='umber'
      else if(q>.60&&q<.66)m='rust'
      else if(q<.30)m='tan'
      else if(q<.34)m='umber'
      if(e<15)m=e>12.4?'umber':e>9?'rust':e>6.4?'cream':e>2.4?'black':'milk'
      const over=Math.max(0,Math.abs(uu)-90)
      lay(i,m,BED+(fore?10:6)+(vein>.88&&e>15?1.1:0)+4*Math.sin(q*2.7)-over*.55)
    })
  }
  function antenna({limb},s){
    const p=[]
    for(let t=0;t<=1.001;t+=.0625)p.push([s*(7+44*t+9*Math.sin(t*3)),34-34*t+13*t*t*t,BED+38-t*8])
    for(let i=1;i<p.length;i++){
      const [u,v,z]=p[i],r=1.5-i*.05
      limb([...p[i-1],r],[...p[i],r],'cream')
      const len=9*Math.sin(Math.min(1,i/16+.12)*3)+2
      limb([u,v,z,.8],[u+s*len*.42,v-len*.9,z-3,.5],'cream');limb([u,v,z,.8],[u+s*len*.95,v+len*.34,z-3,.5],'cream')
    }
  }
  function bee({next,dome,wear},u,v,a,z){
    next()
    const c=Math.cos(a),s=Math.sin(a)
    dome(u,v,6.2,3.7,z+4,4,'bee',{lean:a,skin:x=>{if(x>.5||Math.abs(x+.02)<.17||x<-.62)wear('black')}})
    for(const k of [-1,1])dome(u-s*k*4.2+c*1.2,v+c*k*4.2+s*1.2,4.4,2.3,z+7,1,'wing',{lean:a+k*1.1})
  }

  function blur(a,r){
    const b=new Float32Array(N),o=new Float32Array(N),k=1/(2*r+1)
    for(let y=0;y<H;y++){
      let s=0
      for(let x=-r;x<=r;x++)s+=a[y*W+clamp(x,0,W-1)]
      for(let x=0;x<W;x++){b[y*W+x]=s*k;s+=a[y*W+Math.min(W-1,x+r+1)]-a[y*W+Math.max(0,x-r)]}
    }
    for(let x=0;x<W;x++){
      let s=0
      for(let y=-r;y<=r;y++)s+=b[clamp(y,0,H-1)*W+x]
      for(let y=0;y<H;y++){o[y*W+x]=s*k;s+=b[Math.min(H-1,y+r+1)*W+x]-b[Math.max(0,y-r)*W+x]}
    }
    return o
  }
  // How much of the room's own dim light each pixel gets, 0 to 1. Slopes come from the
  // heights. A step up or down gets a drawn edge instead, one pixel wide.
  function shade(Z,M){
    const out=new Float32Array(N),nx=new Float32Array(N),ny=new Float32Array(N),b1=blur(Z,4),b2=blur(Z,15)
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
      const z=Z[i],l=x?Z[i-1]:z,r=x<W-1?Z[i+1]:z,u=y?Z[i-W]:z,d=y<H-1?Z[i+W]:z
      let gx=0,gy=0
      const a=Math.abs(z-l)<5,b=Math.abs(r-z)<5,c=Math.abs(z-u)<5,e=Math.abs(d-z)<5
      if(a||b)gx=((a?z-l:0)+(b?r-z:0))/(a+b)
      if(c||e)gy=((c?z-u:0)+(e?d-z:0))/(c+e)
      nx[i]=gx;ny[i]=gy
      const k=1/Math.sqrt(1+gx*gx+gy*gy),lit=(gx*.46+gy*.54+.70)*k
      let v=.50+1.15*(lit-.70)
      v-=clamp((b1[i]-z)*.05,0,.34)+clamp((b2[i]-z)*.018,0,.40)
      if(z-l>5||z-u>5)v+=.22
      if(z-r>5||z-d>5)v-=.16
      if(l-z>4||r-z>4||u-z>4||d-z>4)v*=.34
      const g=M[i]<GLOW?stuff[names[M[i]]][3]:0
      if(g){const h=(gx*.24+gy*.28+.93)*k;v+=g*(.56*h**34-.12)}
      out[i]=v
    }
    return {out,nx,ny}
  }
  // Follow each ray back to the window: which slat it came through, and what stands in the way.
  function rays(scene,angle){
    if(scene.rays.has(angle))return scene.rays.get(angle)
    const {Z}=scene,{nx,ny}=scene.night,L=new Float32Array(N)
    const swing=15*Math.PI/180,cs=Math.cos(swing),sn=Math.sin(swing)
    const e=angle*Math.PI/180,tan=Math.tan(e),ce=Math.cos(e),se=Math.sin(e)
    // The way back to the window, in bed space and then on the page.
    const bu=cs,bv=-sn,dx=bu*C+bv*S,dy=-bu*S+bv*C
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
      const px=x+.5-OX,py=y+.5-OY,u=px*C-py*S,D=WALL-u
      if(D<=0)continue
      const v=px*S+py*C,far=D/cs,vw=v-far*sn,h=Z[i]+far*tan
      if(h>230||vw<-54||vw>340)continue
      let q=open(h,1+far*.012)
      if(!q)continue
      q*=clamp(.5+Math.min(Math.abs(vw-60)-4,Math.abs(vw-204)-4)/2.4)
      if(!q)continue
      const k=1/Math.sqrt(1+nx[i]*nx[i]+ny[i]*ny[i])
      const face=(-nx[i]*dx*ce-ny[i]*dy*ce+se)*k
      if(face<=0)continue
      let clear=1
      for(let s=1.5;s<far&&s<120;s+=s<20?1:2){
        const X=x+dx*s|0,Y=y+dy*s|0
        if(X<0||X>=W||Y<0||Y>=H)break
        const top=Z[i]+s*tan+.8
        if(top>96)break
        if(Z[Y*W+X]>top){clear=0;break}
      }
      if(clear)L[i]=q*clamp(face*1.28)*clamp(1.12-far*.0024,.3,1)
    }
    return keep(scene.rays,angle,L,4)
  }

  const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(n=>(n+.5)/16)
  const checks=[.125,.625,.875,.375]
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
  const pack=(r,g,b)=>0xff000000|clamp(b,0,255)<<16|clamp(g,0,255)<<8|clamp(r,0,255)
  const TONES=8,steps=[.07,.17,.31,.49,.70,.96,1.24,1.60]
  // Eight tones in the dark and three in the light, for every material.
  function inks(night,window){
    const n=rgb(night),w=rgb(window),all=new Uint32Array((names.length+2)*TONES*4)
    names.forEach((name,m)=>{
      const [r,g,b,gloss=0]=stuff[name],a=[r,g,b]
      for(let t=0;t<TONES;t++)for(let l=0;l<4;l++){
        const top=Math.max(0,t-5)*gloss*.22
        const p=a.map((v,j)=>{
          const dark=n[j]*steps[t]*v+(j===2?5:j?0:2)*(1-t/7)
          const cold=dark+(255*(j?j===2?1:.88:.84)-dark)*top
          if(!l)return cold
          const lit=w[j]*mix(v,1,.42)*[0,.40,.76,1.02][l]*(.86+t*.02)
          return mix(cold,lit,[0,.72,.94,1][l])
        })
        all[(m*TONES+t)*4+l]=pack(...p)
      }
    })
    for(let t=0;t<TONES;t++)for(let l=0;l<4;l++){
      all[(GLOW*TONES+t)*4+l]=pack(...w.map(v=>v*.92))
      all[(DIM*TONES+t)*4+l]=pack(...w.map((v,j)=>mix(n[j]*.2,v,.26)))
    }
    return all
  }
  // stage 0 is flat colour, 1 is dark, 2 lets the window in and 3 breaks the edges into checks.
  function paint(who,{night,window,dither=50,angle=42,clock='',lamp='#ff9b3d'},stage=3){
    const scene=build(who),out=new Uint32Array(N),{M}=scene,I=scene.night.out,L=stage>1?rays(scene,angle):null
    const all=inks(night,window),soft=stage>2?dither/100:0
    if(!stage){
      const n=rgb(night)
      const flat=names.map(name=>pack(...stuff[name].slice(0,3).map((v,j)=>v*mix(236,n[j],.34))))
      flat.push(pack(...rgb(window)),pack(...rgb(window).map((v,j)=>mix(v,n[j],.6))))
      for(let i=0;i<N;i++)out[i]=flat[M[i]]
    }else for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
      const t=I[i]*(TONES-1),f=.5+(bayer[(y&3)*4+(x&3)]-.5)*soft
      const tone=clamp(Math.floor(t+1-f),0,TONES-1)
      let l=0
      if(L&&L[i]){const g=.5+(checks[(y&1)*2+(x&1)]-.5)*soft*1.2;l=clamp(Math.floor(L[i]*3.1+1-g),0,3)}
      out[i]=all[(M[i]*TONES+tone)*4+l]
    }
    time(out,clock,lamp,stage,soft)
    return out
  }

  // A 3 × 5 alphabet, one digit for each row.
  const letters='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:.-/'
  const glyphs='75557262277174771717557117471774757711117575775717757556565674447655567464774644745575575572227111575565544447577556555575557757447557175655747177222255557555525577555255557227124702020000020070011244'
  function time(out,text,lamp,stage,soft){
    const c=rgb(lamp),chars=[...String(text).toUpperCase()].map(ch=>letters.indexOf(ch))
    const wide=chars.reduce((s,n)=>s+(n===36||n===37?2:4),-1),k=Math.max(1,Math.min(3,Math.floor(58/Math.max(1,wide))))
    const [mx,my]=at(...CLOCK).map(Math.round),x0=mx-(wide*k>>1),y0=my-(5*k>>1)
    const lit=(px,py)=>{
      let x=Math.floor((px-x0)/k)
      const y=Math.floor((py-y0)/k)
      if(y<0||y>4||x<0)return false
      for(const n of chars){
        const w=n===36||n===37?1:3
        if(x<w)return n>=0&&+glyphs[n*5+y]>>(2-(w===1?1:x))&1
        x-=w+1
        if(x<0)return false
      }
      return false
    }
    const R=78
    for(let y=Math.max(0,my-R);y<Math.min(H,my+R);y++)for(let x=Math.max(0,mx-R);x<Math.min(W,mx+R);x++){
      const i=y*W+x,ex=Math.abs(x+.5-mx),ey=Math.abs(y+.5-my)
      if(ex<30.5&&ey<14.5){out[i]=lit(x,y)?pack(...c):pack(c[0]*.13,c[1]*.09,c[2]*.12);continue}
      if(!stage)continue
      // The digits light the boards around them.
      const d=Math.hypot(Math.max(0,ex-33),Math.max(0,ey-17)),g=(1-d/40)*.62
      if(g<=0)continue
      const q=Math.floor(g*4+1-(.5+(bayer[(y&3)*4+(x&3)]-.5)*soft))/4
      if(q<=0)continue
      const o=out[i],r=o&255,gg=o>>8&255,b=o>>16&255
      out[i]=pack(r+(c[0]-r)*q*.42,gg+(c[1]-gg)*q*.42,b+(c[2]-b)*q*.42)
    }
  }
  return {W,H,TOP,paint,at,bayer,pack,turn,ID,inks}
})()
