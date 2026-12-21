// All views draw the same normalized frame. A project owns its parameters.
// The cassette is a simplified projection, not a model of a commercial product.
// Changi observations and MRT annual averages are credited in guide.js.
const fieldArt=(()=>{
const W=1600,H=900,TAU=Math.PI*2,PI=Math.PI
const sans='"Geist",Arial,sans-serif',serif='Georgia,"Times New Roman",serif',mono='"Geist Mono","Courier New",monospace'
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v)),ease=v=>(v=clamp(v),v*v*(3-2*v)),mix=(a,b,k)=>a+(b-a)*k
const smooth=(a,b,x)=>ease((x-a)/(b-a))
function rnd(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function board(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
let g
function R(x,y,w,h,c,r=0){g.fillStyle=c;if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}else g.fillRect(x,y,w,h)}
function trace(p,f,s,w=1){if(typeof p==='string')p=new Path2D(p);if(f){g.fillStyle=f;g.fill(p)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}}
function rule(x,y,u,v,s,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=s;g.lineWidth=w;g.stroke()}
function oval(x,y,rx,ry,c,s,w=1,a=0){let p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);trace(p,c,s,w)}
const dot=(x,y,r,c,s,w)=>oval(x,y,r,r,c,s,w)
function grp(x,y,angle,fn){g.save();g.translate(x,y);g.rotate(angle);fn();g.restore()}
function crop(p,fn){g.save();g.clip(typeof p==='string'?new Path2D(p):p);fn();g.restore()}
function poly(pts,fill,stroke,w=1,closed=true){let p=new Path2D;pts.forEach(([x,y])=>p.lineTo(x,y));if(closed)p.closePath();trace(p,fill,stroke,w)}
function fade(x,y,u,v,...colors){let c=g.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>c.addColorStop(i/(colors.length-1),f));return c}
function glow(x,y,r,a,b){let c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,a);c.addColorStop(1,b);return c}
function tx(txt,x,y,size,ink,weight=500,font=sans,align='left',spacing=0,limit=1550){
 g.fillStyle=ink;g.font=weight+' '+size+'px '+font;g.textAlign=align;g.textBaseline='alphabetic';g.letterSpacing=spacing+'px';g.fillText(txt,x,y,limit)
}
function big(str,x,y,w,h,ink,weight=850,font=sans,k=-9){
 g.save();g.font=weight+' 150px '+font;g.letterSpacing=k+'px';g.textAlign='left';g.textBaseline='alphabetic';let m=g.measureText(str)
 let a=Math.max(.001,m.actualBoundingBoxLeft+m.actualBoundingBoxRight),b=Math.max(.001,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)
 g.translate(x,y);g.scale(w/a,h/b);g.fillStyle=ink;g.fillText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);g.restore()
}
const grit=board(280,280)
{let c=grit.getContext('2d'),i=c.createImageData(280,280),r=rnd(566);for(let j=0;j<i.data.length;j+=4){let v=r()*255;i.data[j]=i.data[j+1]=i.data[j+2]=v;i.data[j+3]=255}c.putImageData(i,0,0)}
function grain(v=.12,mode='overlay'){g.save();g.globalCompositeOperation=mode;g.globalAlpha=v;g.fillStyle=g.createPattern(grit,'repeat');g.fillRect(0,0,W,H);g.restore()}
function two(v){return String(v).padStart(2,'0')}
const years=[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025]
const riders=[2871,3095,3122,3302,3384,2023,2100,2745,3243,3412,3490]
const wet=[21,10,9,15,23,18,9,17,18,15,24,23],rain=[499.6,60.2,161.2,204.8,226.4,245.4,36.8,85.8,122.4,147.6,407.4,234.4]
const months='January February March April May June July August September October November December'.split(' ')
const fields=[[0,6,10],[0,1,2],[3,4,5],[6,7,8],[9,10,11]]
const defaultEstimates=[2300,2550,2760,2940,3170]
function pose(canvas,i,t,opts={}){
 g=canvas.getContext('2d',{alpha:false})
 g.save()
 try{
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  g.letterSpacing='0px';g.lineCap='butt';g.lineJoin='round'
  painters[i](clamp(t),opts)
 }finally{g.restore()}
}

let shellCache
function shellPath(){
 let p=new Path2D();p.roundRect(0,0,800,505,20)
 for(let x of [232,568]){p.moveTo(x+65,239);p.arc(x,239,65,0,TAU)}
 p.roundRect(317,207,166,64,12)
 for(const x of [150,650,292,508]){p.moveTo(x+17,462);p.arc(x,462,17,0,TAU)}
 return p
}
function screw(x,y,r,a){
 dot(x,y,r+3,'#1c2024')
 dot(x,y,r,fade(x-r,y-r,x+r,y+r,'#292729','#ebe9d9','#6b6d6c','#d7d9d1'),'#85827c',1.4)
 grp(x,y,a,()=>{R(-r*.72,-r*.155,r*1.44,r*.31,'#171923');R(-r*.15,-r*.72,r*.3,r*1.44,'#171923')})
}
function makeShell(){
 const orig=g
 function plate(fn){
  const c=board(1280,808);g=c.getContext('2d');g.scale(1.6,1.6);fn();g=orig;return c
 }
 const casing=shellPath()
 const graphite='#1b2023',cream='#efeddb',hot='#ff511d'
 const face=plate(()=>{
  g.save();g.clip(casing,'evenodd')
  R(0,0,800,505,fade(0,0,820,458,'#545556','#212429','#171b20','#2c3134','#0b0d10'))
  for(let i=0;i<235;i++)rule(16,12+2*i,784,12+2*i,'#ffffff0b',.8)
  for(let i=0;i<7;i++){
   let p=new Path2D();p.roundRect(7+i*1.1,7+i*1.1,786-2.2*i,490-2.2*i,16)
   trace(p,null,i%2?'#171a1d':'#bcb7ab44',1)
  }
  R(36,36,728,343,'#090a12',23)
  R(39,39,722,335,fade(39,39,731,358,'#fffce9','#f0eedb','#d5d4c5'),21)
  R(55,55,690,90,hot,10)
  R(55,133,690,28,hot)
  R(55,160,690,10,graphite)
  tx('KINO',75,140,88,graphite,950,sans,'left',-6)
  tx('HIGH FIDELITY',365,94,19,graphite,820,mono,'left',1)
  tx('TYPE I    /    FE',365,127,18,graphite,670,mono)
  tx('60',715,141,92,graphite,850,sans,'right',-7)
  for(let i=0;i<4;i++)R(55,292+i*16,690,7,hot)
  R(55,172,690,119,graphite)
  R(156,178,488,116,'#0e1114',52)
  for(const x of [232,568]){
   dot(x,239,73,'#14191b','#77766e',1.3)
   dot(x,239,67,'#060909','#9b9d98',2.3)
  }
  R(310,202,180,72,'#080b12',13)
  for(let i=0;i<25;i++)rule(326+i*6.2,280,326+i*6.2,280+(i%6?4:8),'#eee8ce',1.5)
  tx('A',103,257,66,cream,900,sans,'center',-4)
  for(let i=0;i<5;i++)poly([[659+i*14,215],[672+i*14,215],[664+i*14,256],[651+i*14,256]],i<3?hot:cream)
  for(let i=0;i<7;i++)R(58,345+i*2,686,1,'#292f34')
  trace('M82 507L124 396Q126 388 137 388H663Q674 388 676 396L718 507Z',fade(118,380,678,497,'#545658','#1d1e23','#333638','#101314'),'#07090b',4)
  for(let i=0;i<23;i++)rule(139+i*24,398,139+i*24,427,'#dbd7c838',1.2)
  for(let x of [150,292,508,650])dot(x,462,22,'#181a1c','#848c8c',1)
  R(347,450,106,36,'#090b0c',4);R(356,460,88,14,'#3d3f3e',2)
  tx('A',231,487,20,'#a8a9a1',660,sans,'center')
  tx('1',575,487,20,'#a8a9a1',660,sans,'center')
  for(let [x,y] of fasteners)dot(x,y,12,'#101114','#a2a39b',1.2)
  grain(.15);g.restore()
  g.lineWidth=3;g.strokeStyle='#e4e5d552';g.stroke(casing)
 })
 const back=plate(()=>{
  let p=new Path2D();p.roundRect(0,0,800,505,19)
  crop(p,()=>{
   R(0,0,800,505,fade(100,0,740,490,'#6e777d','#303740','#10141c'))
   R(13,12,774,481,'#10141b',14)
   R(21,19,758,465,fade(29,19,667,460,'#2a3036','#4a5055','#2b3136'),12)
   for(let x of [232,568]){
    dot(x,239,160,'#242931','#777e7f',2)
    dot(x,239,146,'#2b3239','#111721',2)
    for(let i=0;i<22;i++)dot(x,239,62+i*3.5,null,i%2?'#171c1e':'#676d6f',.94)
    dot(x,239,63,'#11161c','#a0a3a0',2)
    dot(x,239,54,'#2a3943','#050916',4)
    for(let i=0;i<6;i++)grp(x,239,TAU*i/6,()=>R(75,-3,80,8,'#34383d',3))
   }
   for(let x of [40,720])for(let i=0;i<26;i++)R(x,81+i*11,42,4,'#11161c',2)
   for(let x of [100,171,352,465,621,698])R(x,28,6,44,'#131818')
   R(22,413,756,64,'#0c1118',14)
   for(let x of [74,174,243,288,512,557,626,726])dot(x,444,22,'#373d43','#787b7c',2)
   for(let [x,y] of fasteners)dot(x,y,12,'#101114','#979a98',2)
   grain(.21)
  })
 })
 return {face,back}
}
const fasteners=[[24,24],[776,24],[24,481],[776,481],[400,404]]
function player(t,opt){
 shellCache??=makeShell()
 const op=opt.split??smooth(.10,.69,t)
 const u=opt.wind??(.22+.53*t),roll=mix(-.206,-.59,op),tilt=mix(.195,.82,op)
 const yaw=mix(-.24,.903,op),S=mix(1.11,.847,op)
 const cx=mix(1064,1003,op),cy=mix(455,461,op)
 let ca=Math.cos(roll),sa=Math.sin(roll),cb=Math.cos(tilt),sb=Math.sin(tilt),cc=Math.cos(yaw),sc=Math.sin(yaw)
 let ax=S*(ca*cc-sa*sb*sc),ay=S*(sa*cc+ca*sb*sc),bx=-S*sa*cb,by=S*ca*cb,dx=S*(ca*sc+sa*sb*cc),dy=S*(sa*sc-ca*sb*cc)
 function pt(x,y,z){return [cx+(x-400)*ax+(y-252)*bx+dx*z,cy+(x-400)*ay+(y-252)*by+dy*z]}
 function plane(d,paint){g.save();g.transform(ax,ay,bx,by,...pt(0,0,d));paint();g.restore()}
 function shell(z,back){
  const p=shellPath()
  for(let d=-18;d<0;d+=1.55)plane(z+d,()=>{g.fillStyle=d<-16?'#5b6065':d<-11?'#0c1116':d<-9?'#222628':d<-2?'#0f1316':'#454a4c';g.fill(p,'evenodd')})
  plane(z,()=>g.drawImage(back?shellCache.back:shellCache.face,0,0,800,505))
 }
 let ink='#f9f5e9',blue='#1c33a5',accent='#ffbe71'
 R(0,0,W,H,fade(0,0,1300,980,'#162890','#2943c6','#344cbf','#111f7d'))
 R(0,0,W,H,glow(1113,209,725,'#8cb9ff4a','#91b5ff00'))
 grp(cx,cy+301,-.215,()=>{
  g.scale(1,.26)
  dot(0,0,490,glow(0,0,490,'#02051fba','#0e186800'))
 })
 grain(.105)
 const z=43+274*op
 if(op>.1){
  g.save();g.setLineDash([9,10])
  for(let [x,y] of fasteners)rule(...pt(x,y,-z),...pt(x,y,z+83*op),'#f4f6ff73',1.5)
  g.restore()
 }
 shell(-z,true)

 // Tangent from each lower guide to the outside of the wound tape.
 const bob=[232,568],length=148*148-70*70
 const radii=[Math.sqrt(70*70+length*(1-u)),Math.sqrt(70*70+length*u)]
 const side=['#0d1016','#181410','#4b3426','#191b1c']
 const ends=bob.map((x,i)=>{
  let h=(i?725:75)-x,k=425-239,d=Math.hypot(h,k)
  let a=Math.atan2(k,h)+(i?-1:1)*Math.acos((radii[i]-24)/d)
  let X=Math.cos(a),Y=Math.sin(a)
  return [[x+radii[i]*X,239+radii[i]*Y],[x+h+24*X,425+24*Y]]
 })
 for(let d=-26;d<=23;d+=1.75)plane(d,()=>{
  bob.forEach((x,i)=>{
   dot(x,239,radii[i],side[d<-23?0:d<-21?2:d<15?1:3])
   let [a,b]=ends[i]
   rule(...a,...b,'#302011',2.6)
  })
  for(let x of [75,725])dot(x,425,24,d<=20?'#878076':'#e8dfc6')
  rule(75,449,725,449,'#34241d',2.6)
 })
 plane(25,()=>{
  for(let i=0;i<2;i++){
   let x=bob[i],r=radii[i],rand=rnd(143+i)
   dot(x,239,r,'#281919','#151213',2)
   for(let j=68;j<r;j+=1.4)dot(x,239,j,null,rand()<.4?'#af795a75':'#130f0eb0',.88)
   for(let j=0;j<32;j++){
    let a=PI*.14+.016*j
    for(let dir of [0,PI])grp(x,239,a+dir,()=>rule(67,0,r-1,0,'rgba(255,206,165,'+(.16*Math.sin(PI*j/31))+')',2.6))
   }
   const angle=(i?1:-1)*(r-98)*.367
   grp(x,239,angle,()=>{
    dot(0,0,68,'#131516','#7b6959',2);dot(0,0,64,'#b8b6ab','#c7c0ab',1.5)
    dot(0,0,58,'#e6e0cc','#fffce9',2.7)
    dot(0,0,41,'#161925','#959285',4)
    for(let j=0;j<6;j++)grp(0,0,j*PI/3,()=>{
     R(27,-7,18,14,'#eee9d8',2);rule(27,6,44,6,'#8b867e',2)
     dot(46,22,4,'#75786d');dot(47,21,2,'#282720')
    })
    R(47,-6,14,12,'#fc511e',2)
   })
  }
  for(let x of [75,725]){
   dot(x,425,24,'#e6e1cf','#252024',2)
   dot(x,425,14,'#a8a398','#c7c6b6',1);screw(x,425,9,.3+t*9)
  }
  rule(75,449,725,449,'#190e0b',3)
  R(324,389,152,22,'#b1ada0',2);R(361,421,78,25,'#714431',3)
  trace('M281 395Q400 475 519 395',null,'#c99948',7)
  for(let i=0;i<9;i++){let x=88+((t*2+i/9)%1)*618;R(x,447,15,4,'#ffab5c')}
 })
 shell(z,false)
 for(let [x,y] of fasteners){
  if(op>.03){rule(...pt(x,y,z),...pt(x,y,z+64*op),'#242326',6);rule(...pt(x,y-2,z),...pt(x,y-2,z+64*op),'#b3b6ad',2)}
  plane(z+64*op+1,()=>screw(x,y,10,.9*op+.52))
 }
 tx('ANALOGUE   /   01',70,85,24,ink,600,mono,'left',1.8)
 rule(70,113,376,113,'#d7e1ff8f',1.5)
 big('Side',62,191,395,156,ink,790,sans,-10)
 big('A',63,371,231,202,ink,790,sans,-6);dot(337,550,25,ink)
 tx('Two reels.',69,708,45,ink,560,sans,'left',-1.7)
 tx('One strip of tape.',69,761,45,ink,560,sans,'left',-1.7)
 for(let j=0;j<37;j++)R(70+j*9,808,3,j%6?13:24,j/36<=u?accent:'#acb6e692')
 tx('60',424,830,25,ink,570,mono)
}

// A flower is one month. Only its petals encode rain days; the captions carry the total.
const cachePetals=new Map()
const pigment=[
 ['#19224d','#303aaf','#6b88fa','#dae4ff'],['#661821','#dc273a','#ff775c','#ffc590'],['#621234','#b63367','#f682a2','#ffdae1'],
 ['#4f2310','#d2841d','#ffb93a','#ffe776'],['#25265b','#53429e','#9377df','#ddd1ff'],['#5b2904','#df4614','#ff7b28','#ffe888']
]
function petal(c,n,v){
 const key=[c,n,v].join('/')
 if(cachePetals.has(key))return cachePetals.get(key)
 const img=board(236,372),prior=g;g=img.getContext('2d')
 g.translate(118,356);g.scale(1.55,1.55)
 let rand=rnd(736+v*33+n*307)
 const [dark,mid,bright,tip]=pigment[c]
 const a=clamp(21/n,.84,2.18),b=32*a
 const p=new Path2D()
 p.moveTo(0,0);p.bezierCurveTo(-b*.55,-56,-b*1.24,-163,-b*.72,-187)
 p.bezierCurveTo(-b*.6,-198,-b*.52,-207,-b*.32,-204)
 for(let i=0;i<7;i++)p.lineTo(-b*.32+b*.107*(i+1),-210+7*rand())
 p.bezierCurveTo(b*1.04,-203,b*1.03,-164,b*.87,-134)
 p.bezierCurveTo(b*.82,-102,b*.69,-62,0,0);p.closePath()
 groupPetal()
 function groupPetal(){
  trace(p,fade(0,-12,0,-222,dark,mid,mid,bright,tip),dark,.82)
  crop(p,()=>{
   for(let i=-36;i<=36;i++){
    const f=i/36,xx=f*b
    const ridge=new Path2D();ridge.moveTo(0,0)
    ridge.bezierCurveTo(xx*.83,-56,xx*1.46+Math.cos(f*5)*3,-133,xx*1.21+Math.sin(f*8)*4,-222)
    trace(ridge,null,(rand()<.46?dark:tip)+(rand()<.45?'61':'2f'),.5+rand()*1.1)
   }
   for(let i=0;i<165;i++){
    const h=-84-rand()*126,x=(rand()-.5)*b*2
    rule(x,h,x+.6*x*rand()*.1,h-rand()*11,i%3?dark+'61':tip+'b0',.38+.55*rand())
   }
   for(let i=0;i<300;i++)dot((rand()-.5)*2*b,-rand()*212,rand()*.75,i%2?tip+'95':dark+'60')
   R(-b,-218,2*b,220,fade(-b,-151,b,-149,dark+'b4',mid+'00',tip+'30',dark+'8d'))
  })
 }
 g=prior;cachePetals.set(key,img);return img
}
function garden(t,opt){
 const ink='#1b2820',olive='#536344',light='#f1edda'
 const paper=fade(0,0,1500,900,'#f3efdf','#ebe7d2','#f9f3e3')
 R(0,0,1600,900,paper)
 const order=fields[opt.set??0]
 const q=opt.set??0
 const bloom=smooth(0,.405,t)
 function leaf(x,y,r,angle,flip,k){
  grp(x,y,angle,()=>{
   g.scale(flip*r/200,r/200)
   const p=new Path2D('M0 0Q15 -104 133 -102Q165 -101 209 -112Q171 -50 128 -36Q61 -22 0 0Z')
   trace(p,fade(0,-42,201,-73,'#293c27','#566a31','#8d9a5e'),ink,1.6)
   crop(p,()=>{
    for(let i=2;i<81;i++){
     const z=i/82,xx=209*z,yy=-112*(z+.25*Math.sin(z*PI))
     let v=8*Math.sin(PI*z)
     const a=new Path2D();a.moveTo(xx,yy)
     a.quadraticCurveTo(xx+5,yy-22,xx+30+v,yy-72)
     a.moveTo(xx,yy);a.quadraticCurveTo(xx+15,yy+4,xx+78,yy+26)
     trace(a,null,i%5?'#1a371d9c':'#d1d595ba',i%5 ? .95 : 1.25)
    }
   })
   trace('M0 0C66 -56 141 -61 209 -112',null,'#dcc981',2.5)
   trace('M0 -2C66 -58 141 -63 209 -114',null,ink,.95)
  })
 }
 function flower(m,j,x,y,r){
  const rand=rnd(190+m*107),n=wet[m],i=q?[0,5,2,4,1,3,1,4,3,5,2,0][m]:[0,5,2][j]
  const w=Math.sin(t*5+j*1.88)*6
  let stX=x+[-20,3,15][j],stY=687,blX=x+w
  const stem=new Path2D();stem.moveTo(stX,stY)
  stem.bezierCurveTo(stX+45,598,blX-45,y+120,blX,y)
  trace(stem,null,'#26361b',8)
  trace(stem,null,'#7d8640',4)
  const spread=.85+.16*smooth(.07,.88,t)
  leaf(stX+8,660,162*spread,[-.08,-.43,.025][j],1,m)
  leaf(stX+3,623,150*spread,[.15,.1,.27][j],-1,m+1)
  leaf(stX+3,670,105*spread,.05,-1,m+2)
  grp(blX,y,[-.04,-.01,.015][j]+w*.009,()=>{
   g.scale(r/210,r/210)
   let nums=Array.from({length:n},(_,k)=>k)
   nums.sort((a,b)=>(a%2-b%2)||a-b)
   for(const k of nums){
    const a=(k+.41)*TAU/n+Math.sin(33*k)*.011
    const extra=.935+rand()*.115
    const f=opt.still?1:(.305+.695*smooth((k/n)*.63,.35+(k/n)*.63,bloom))
    grp(0,0,a+(1-f)*.25,()=>{
     g.scale(f*(.955+rand()*.06),extra*f)
     g.drawImage(petal(i,n,k%6),-118/1.55,-356/1.55,236/1.55,372/1.55)
    })
   }
   const cc=j===1?'#291a17':'#4f280b'
   dot(0,0,49,cc)
   for(let k=0;k<118;k++){
    let a=k*2.39996,rx=39+rand()*24
    const X=Math.cos(a)*rx,Y=Math.sin(a)*rx
    rule(0,0,X,Y,'#191c16',1.5)
    dot(X,Y,rand()*1.8+1.4,k%3?'#feae11':'#e78024','#3c2210',.6)
   }
   for(let k=0;k<230;k++){
    const a=k*2.39996,d=2.67*Math.sqrt(k)
    let X=Math.cos(a)*d,Y=Math.sin(a)*d
    dot(X,Y,2.85,k%3?'#ffb627':'#f39d18',cc,1)
    dot(X-.8,Y-.7,.86,'#fff7a1')
   }
  })
 }
  const quantity=opt.gauge??smooth(.54,.91,t)
 function gauge(m,j,x){
  const base=660,capacity=441,width=200,water=capacity*rain[m]/500
  const idx=q?[0,5,2,4,1,3,1,4,3,5,2,0][m]:[0,5,2][j]
  const [a,b,c,d]=pigment[idx],y=base-water
  const xr=x+width/2,xl=x-width/2,blue='#263438'
  grp(x-11,base,0,()=>{
   g.scale(1,.115);dot(0,0,215,glow(0,0,215,'#47311966','#48392000'))
  })
  oval(x,667,133,17,'#c4bfa6','#3e4738',1.6)
  oval(x,662,133,17,'#eee8d5','#4f584b',1.5)
  R(xl,196,width,466,fade(xl,0,xr,0,'#97988a','#fffef183','#b8b9ac88','#eeefe77f','#bbc1ad80','#fafcf2cc','#9da591'))
  oval(x,base,100,13,'#d3cfbb','#858b77',1.5)
  R(xl+5,y,width-10,base-y,fade(xl,0,xr,0,a,b,c,b,b,a))
  oval(x,base-1,95,11,fade(xl,0,xr,0,a,b,c,b,b,a))
  oval(x,y,95,10,c,a,2)
  oval(x,y-2,89,6,d+'a9')
  rule(xl-15,y,xl+4,y,blue,2)
  R(xl+14,198,7,459,'#fffff88f');R(xl+24,201,3,456,'#fffff894');R(xr-23,200,16,453,'#fffff840')
  rule(xl,196,xl,659,blue,2);rule(xr,196,xr,659,blue,2)
  oval(x,195,109,12,'#efeada',blue,2)
  oval(x,195,100,7,'#d7d7c4',blue,1.45)
  for(let k=0;k<=50;k++){
   const yy=base-capacity*k/50,long=k%10===0
   const pos=xl-13
   rule(pos-(long?21:k%5===0?14:7),yy,pos,yy,blue,long?2.1:1)
   if(long)tx(String(k*10),pos-28,yy+7,20,ink,570,mono,'right')
   if(k>0&&k<50)rule(xr-7,yy,xr-(long?42:k%5===0?28:17),yy,yy>y?'#fff8d8':'#3c4838',long?2:1.2)
  }
  // Use the same 0–500 mm scale on all three cylinders.
  const rand=rnd(91+m)
  for(let k=0;k<46;k++){
   let xx=xl+32+rand()*131,yy=base-2-((rand()+t*.15)%1)*(water-10)
   dot(xx,yy,.5+rand()*2.2,'#ffffff70')
  }
 }
 order.forEach((m,j)=>{
  const x=[296,800,1304][j],factor=clamp((quantity-j*.235)/.53)
  if(factor<.66)grp(x,679,0,()=>{
    g.scale(1-smooth(.04,.66,factor),1-smooth(.04,.66,factor));g.translate(-x,-679)
    flower(m,j,x,j===1?395:372,j===1?188:206)
  })
  if(factor>.32)grp(x,679,0,()=>{
    const zoom=smooth(.32,.97,factor)
    g.scale(zoom,zoom);g.translate(-x,-679);g.globalAlpha=zoom
    gauge(m,j,x)
  })
 })
 tx('Rain, in bloom.',62,105,104,ink,490,serif,'left',-5,769)
 tx('CHANGI  /  SINGAPORE     2024',1531,67,24,ink,590,mono,'right',1.1)
 tx(quantity>.5?'Monthly rainfall in millimetres':'One petal for each rainy day',1533,107,31,ink,510,sans,'right',-.7)
 rule(67,137,1533,137,ink,2)
 order.forEach((m,j)=>{
  const x=[292,800,1308][j]
  rule(x-224,707,x+224,707,ink,1.8)
  tx(months[m],x,773,55,ink,540,serif,'center',-1.8)
  tx(wet[m]+' DAYS   /   '+rain[m].toFixed(1)+' MM',x,829,25,ink,540,mono,'center',.3)
 })
 grain(.092,'multiply')
}

const plotX=i=>579+i*94,plotY=v=>575-(v-1600)*.194
function rail(t,opt){
 const paper='#f6f1e4',ink='#141e25',hot='#c3301d',blue='#184f98'
 const truth=opt.show??smooth(.32,.85,t)
 const guess=opt.asDrawn??Boolean(opt.demo)
 const points=opt.points||defaultEstimates
 R(0,0,W,H,paper)
 function train(x){
  grp(x,656,0,()=>{
   const glass=fade(0,0,0,156,'#233d4c','#162937','#081b29')
   const silver=fade(0,0,0,199,'#a4a39b','#f2f0e7','#c3c2b7','#eae7d8','#aaa99f','#777c7d')
   for(let n=0;n<4;n++){
    const head=n===0,xf=-n*913
    for(let b of [xf-808,xf-200]){
     R(b-6,159,146,41,'#141e21',6)
     for(let i=0;i<2;i++){
      dot(b+15+i*101,186,24,'#181d1c','#0a1417',2)
      dot(b+15+i*101,186,15,'#4b5350','#737874',1)
      dot(b+15+i*101,186,6,'#161c18')
     }
    }
    for(let i=0;i<6;i++){
     R(xf-654+i*71,164,65,35,'#32342d',3)
     for(let k=0;k<5;k++)rule(xf-649+i*71,176+k*3,xf-598+i*71,176+k*3,'#080e13',1.3)
    }
    for(let k=0;k<3;k++){
     R(xf-781+k*250,-7,178,21,'#545c5b',4);R(xf-773+k*250,-10,162,5,'#858983')
    }
    R(xf-913,16,55,141,'#202a2c',8)
    for(let i=0;i<5;i++)R(xf-910+i*5,19,2,133,'#414b47')
    grp(xf-890,0,0,()=>{
     const outline=head?'M1 12Q1 0 15 0H805Q839 0 851 29L880 95Q887 110 887 144L874 171H1Z':'M1 12Q1 0 15 0H874Q890 0 890 16V172H1Z'
     trace(outline,silver,ink,2)
     crop(outline,()=>{
      R(-1,24,894,108,'#ca2e1c')
      R(0,127,893,7,'#e6daca')
      R(0,134,895,10,'#af2519')
      R(0,6,895,4,'#ffffff6b')
      for(let i=0;i<5;i++)R(0,153+i*3,890,1,'#2d353664')
      const pane=(x,w)=>{
       R(x,40,w,69,ink,7)
       R(x+3,44,w-6,61,glass,5)
       R(x+6,48,w-12,3,'#ecd69b')
       R(x+5,75,w-10,2,'#415462')
       const shape=new Path2D();shape.roundRect(x+3,44,w-6,61,4)
       crop(shape,()=>{
        for(let j=0;j<4;j++)poly([[x+w*.1+49*j,39],[x+25+49*j,39],[x-9+49*j,106],[x-29+49*j,106]],'#f1f3ed18')
        if(w>96){
         for(let j=0;j<3;j++){
          let h=61+((n*7+x+j*29)%21),u=x+22+j*35
          dot(u,h,9,'#101b24');oval(u,h+28,14,20,'#101b24')
         }
         rule(x+w*.5,42,x+w*.5,110,'#060f19',4)
        }
       })
      }
      for(let j=0;j<(head?3:4);j++){
       const xx=23+219*j
       R(xx,23,94,142,'#232527',5);R(xx+2,26,90,139,'#c92716',3)
       R(xx+2,127,90,7,'#e6daca')
       R(xx+2,134,90,10,'#a5281b')
       R(xx+2,144,90,22,'#bab8ac')
       pane(xx+4,40);pane(xx+50,40)
       R(xx+46,26,3,144,'#232527')
       if(j<3||!head)pane(xx+103,106)
      }
      if(head){
       R(672,25,44,139,'#9e1c13',3);R(674,27,40,136,'#df3520',3);pane(677,34)
       R(733,37,53,75,glass,6)
       poly([[794,27],[867,28],[893,102],[811,102]],ink)
       poly([[801,34],[848,34],[876,92],[817,92]],glass)
       rule(802,36,855,36,'#fff3c481',2.5)
       R(823,119,60,14,ink,3);dot(843,126,4,'#fbe19d');dot(862,126,4,'#fff2ae')
       R(863,138,22,11,ink,2)
       R(799,148,45,10,ink,4);R(802,150,34,5,'#e1a834')
      }
      for(let j=0;j<4;j++)R(-1,12+j*3,895,1,'#50595c55')
     })
    })
   }
  })
 }
 for(let x=20;x<1600;x+=160){R(x,862,16,38,ink);rule(x,884,x+160,896,ink,2)}
 R(0,868,1600,32,ink);R(0,857,1600,7,ink)
 train(mix(1210,1575,smooth(0,1,t)))
 R(65,62,61,53,hot,6)
 trace('M78 103V74L95 91L112 74V103',null,paper,5.5)
 tx('SINGAPORE   /   MRT',148,101,25,ink,650,mono,'left',.5)
 big('Back on',59,171,382,99,ink,770,sans,-9)
 big('track?',61,294,310,98,ink,770,sans,-8)
 if(truth<.985){
  tx('When did ridership',65,492,36,ink,510,sans,'left',-1,371)
  tx('first beat 2019?',65,535,36,ink,510,sans,'left',-1,371)
 }else{
  big('2024',62,450,255,87,hot,760,sans,-7)
  tx('28,000 above 2019 per day',64,588,28,ink,550,sans,'left',-.6,385)
 }
 tx('Average daily ridership',489,96,37,ink,655,sans,'left',-1)
 tx('MILLIONS   /   LTA',1521,93,22,ink,590,mono,'right')
 const future=plotX(5)
 for(let n=2000;n<=3500;n+=500){
  const y=plotY(n)
  rule(576,y,1520,y,'#b7b5a9',1.55)
  tx((n/1000).toFixed(1),547,y+9,23,ink,520,mono,'right')
 }
 for(let i=0;i<11;i++){
  const x=plotX(i)
  rule(x,166,x,553,'#1f382a14',1)
  tx(i===0||i===10?String(years[i]):'’'+two(years[i]%100),x,593,23,ink,520,mono,'center')
 }
 g.save();g.setLineDash([7,8])
 rule(plotX(4),plotY(3384),1535,plotY(3384),ink,1.8)
 g.restore()
 tx('3.384',plotX(4)-13,plotY(3384)-24,25,ink,660,mono,'right')
 const base=riders.slice(0,6).map((d,i)=>[plotX(i),plotY(d)])
 poly(base,null,ink,8,false)
 for(const [x,y] of base)dot(x,y,7.5,paper,ink,5.5)
 const tip=[base[5],...points.map((d,j)=>[plotX(j+6),plotY(d)])]
 if(guess){
  const n=opt.demo?smooth(.015,.255,t):1
  const area=new Path2D();area.rect(future-10,113,20+470*n,460)
  crop(area,()=>{
   g.save();g.setLineDash([13,8]);poly(tip,null,blue,5,false);g.restore()
   for(let [x,y] of tip.slice(1))dot(x,y,7,blue)
  })
 }else if(truth===0){
  tx('Draw your forecast',1290,373,36,blue,530,serif,'center')
  tx('2021 – 2025',1287,416,22,blue,590,mono,'center')
 }
 if(truth>0){
  const pts=riders.slice(5).map((n,i)=>[plotX(i+5),plotY(n)])
  const ex=future+truth*(plotX(10)-future)
  let bar=new Path2D();bar.rect(future-13,117,ex-future+26,460)
  crop(bar,()=>{
   poly(pts,null,hot,8,false)
   for(let [x,y] of pts.slice(1))dot(x,y,7.5,paper,hot,6)
  })
  if(truth>.79){
   const x=plotX(9),y=plotY(3412)
   dot(x,y,18,'#c3301d28',hot,2)
   rule(x,y-18,x,y-46,hot,2)
   tx('3.412',x,y-57,24,hot,770,mono,'center')
  }
 }
 if(guess||truth>0){
  for(const [v,x,col] of [[guess?(opt.demo?'Sample':'Yours'):'',951,blue],[truth>0?'Actual':'',1112,hot]]){
   if(!v)continue
   if(col===blue){g.save();g.setLineDash([8,6])}
   rule(x,85,x+34,85,col,5)
   if(col===blue)g.restore()
   tx(v,x+46,93,24,col,635,sans)
  }
 }
 grain(.061,'multiply')
}

// A sixteen-beat phrase controls the type and the optional synthesizer.
const pitches=[0,7,12,3,0,10,7,15,5,12,8,7,3,7,10,12]
function energy(b,n,k){
 let sum=0
 for(let j=Math.floor(b)-5;j<=Math.floor(b);j++){
  const d=b-j,idx=(((j%16)+16)%16)
  const lead=(idx%k===n?1:.08)+(idx%4===0?.33:0)
  sum+=lead*(1-Math.exp(-d*29))*Math.exp(-d*1.21)
 }
 return clamp(sum)
}
function wave(t,opt){
 const green='#dafc39',night='#121311',cream='#f8f5eb'
 const str=(opt.word||'WAVE').toUpperCase()
 const b=(16*t)%16,N=str.length
 const strength=opt.amp??1
 R(0,0,1600,900,night)
 const gap=17,chart=1335,sw=(chart-gap*(N-1))/N
 const at=Math.floor(b)
 tx('SOUND',67,82,35,cream,770,sans,'left',-1.7)
 tx('CHECK',204,82,35,green,770,sans,'left',-1.7)
 tx('TYPE IN CONCERT',800,80,23,cream,530,mono,'center',2.3)
 tx((opt.bpm||120)+' BPM',1531,82,33,cream,715,mono,'right',-.8)
 rule(68,113,1532,113,'#aaa99a',1.45)
 const L=[]
 for(let j=0;j<N;j++){
  const a=energy(b,j,N),travel=Math.sin(j*1.35-b*.785)
  const rise=(.39+.67*a+.19*travel)*strength
  const dy=58+62*rise
  const x=111+(sw+gap)*j
  const y=clamp(281-85*rise+travel*35*strength,141+.095*sw,310)
  const height=Math.min(351+100*rise,780-y-dy)
  L.push({x,y,height,dx:52+39*rise,dy})
 }
 for(let j=0;j<N;j++){
  const {x,y,height,dx,dy}=L[j]
  grp(x,y,0,()=>{
   g.transform(1,-.095,.027,1,0,0)
   const offset=sw/2
   for(let k=35;k>=0;k--){
    const p=k/35
    let colour=k===0?green:k%3===0?'#a9bb58':k>=33?'#454d35':'#1d2418'
    big(str[j],offset-sw/2+p*dx,p*dy,sw,height,colour,940,sans,-3)
   }
  })
 }
 for(let j=0;j<16;j++){
  const x=69+j*91.65
  const strike=clamp(1-((b-j+16)%16)*1.13)
  const h=8+pitches[j]*3.4
  R(x,855-h,80,h,j===at?green:j<at?'#cfcebd':'#626458')
  if(j===at)R(x,845-h-5*strike,80,4,green)
 }
 grain(.082)
}

const painters=[player,garden,rail,wave]
return {pose,wet,rain,months,fields,pitches,plotX,defaultEstimates,smooth,clamp,mix}
})()
