// Six renderers share a 1600 x 900 design space. They are used by the picker,
// project player, still exports, video encoder and blind comparisons.
const directions=(()=>{
const sample={name:'Last Bowl',audience:'People looking for a late meal',problem:'The nearest place closes before you arrive.',result:'Find the stall that will still be serving.',action:'Check the walk',before:36,after:1,unit:'stalls',symbol:'bowl',colour:'#172fc6',sample:true}
const ids=['receipt','shutters','count','map','cut','scan']
const key=i=>'aud-'+ids[i]
function normalize(value){
  const str=(k,n,f='')=>String(value?.[k]??'').replace(/[\u0000-\u001f]+/g,' ').trim().slice(0,n)||f
  const count=k=>Number.isFinite(value?.[k])?Math.min(100,Math.max(0,Math.round(value[k]))):0
  const colour=/^#[0-9a-f]{6}$/i.test(value?.colour)?value.colour:sample.colour
  if(!value||value.sample===true)return {...sample,colour}
  return {sample:false,name:str('name',28,'Untitled'),audience:str('audience',64),problem:str('problem',90),
    result:str('result',90),action:str('action',44),unit:str('unit',20,'items'),before:count('before'),after:count('after'),
    symbol:['people','bowl','tiles'].includes(value.symbol)?value.symbol:'tiles',colour}
}
function tone(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 return .2126*r+.7152*g+.0722*b>.18?'#141418':'#fff9eb'
}
const PI=Math.PI,TAU=PI*2
let c,brief=sample,mask=false
const sans='"Geist",Arial,sans-serif',serif='Georgia,"Times New Roman",serif',mono='"Geist Mono",monospace',tall='"BS Stencil",Impact,Arial,sans-serif'
const limit=n=>Math.max(0,Math.min(1,n)),ease=t=>(t=limit(t),t*t*(3-2*t)),mix=(x,y,t)=>x+(y-x)*t
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function R(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function shape(path,f,stroke,sw=1){let a=typeof path==='string'?new Path2D(path):path;if(f){c.fillStyle=f;c.fill(a)}if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke(a)}}
function ellipse(x,y,rx,ry,f,s,sw=1,a=0){const p=new Path2D;p.ellipse(x,y,rx,ry,a,0,TAU);shape(p,f,s,sw)}
function circ(x,y,r,f,s,sw){ellipse(x,y,r,r,f,s,sw)}
function line(x,y,X,Y,s,sw=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=s;c.lineWidth=sw;c.stroke()}
function group(x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
function clip(path,fn){c.save();c.clip(typeof path==='string'?new Path2D(path):path);fn();c.restore()}
function text(v,x,y,size,f,weight=500,family=sans,align='left',width=1550,track=0){
 c.fillStyle=f;c.font=weight+' '+size+'px '+family;c.textAlign=align;c.textBaseline='alphabetic';c.letterSpacing=track+'px';c.fillText(v,x,y,width)
}
function type(v,x,y,w,h,f,weight=850,family=sans,track=-5){
 c.save();c.font=weight+' 150px '+family;c.letterSpacing=track+'px';c.textAlign='left';c.textBaseline='alphabetic'
 if(!v){c.restore();return}
 const m=c.measureText(v);c.translate(x,y);c.scale(w/Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));c.fillStyle=f;c.fillText(v,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);c.restore()
}
// Fit the visitor's own copy without stretching individual words to fill a box.
function block(value,x,y,w,h,size,colour,weight=710,family=sans,align='left'){
 if(!value)return
 c.save()
 let lines,step
 for(;;){
  c.font=weight+' '+size+'px '+family
  c.letterSpacing=-size*.033+'px'
  lines=[];step=size*1.035
  for(const word of value.trim().split(/\s+/)){
   const last=lines.length-1
   if(last>=0&&c.measureText(lines[last]+' '+word).width<=w)lines[last]+=' '+word
   else if(c.measureText(word).width<=w)lines.push(word)
   else{
    let piece=''
    for(const glyph of word){
     if(piece&&c.measureText(piece+glyph).width>w){lines.push(piece);piece=''}
     piece+=glyph
    }
    lines.push(piece)
   }
  }
  if(lines.length*step<=h||size<=17)break
  size=Math.floor(size*.94)
 }
 const base=y+(h-step*lines.length)*.5+size*.84
 lines.forEach((line,i)=>text(line,align==='right'?x+w:x,base+i*step,size,colour,weight,family,align,w,-size*.033))
 c.restore()
}
function fade(x,y,u,v,...stops){const g=c.createLinearGradient(x,y,u,v);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function glow(x,y,r,f){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');R(x-r,y-r,r*2,r*2,g)}
const two=n=>String(n).padStart(2,'0'),clock=n=>'00:'+two(n),paper='#fff7df'
const noise=document.createElement('canvas');noise.width=noise.height=256
{let g=noise.getContext('2d'),img=g.createImageData(256,256),rand=rng(91);for(let k=0;k<img.data.length;k+=4){img.data[k]=img.data[k+1]=img.data[k+2]=rand()*255;img.data[k+3]=255}g.putImageData(img,0,0)}
function grain(amount=.09){c.save();c.globalAlpha=amount;c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,1600,900);c.restore()}
function bowlMark(x,y,r,ink){
 group(x,y,0,()=>{c.scale(r/50,r/50);shape('M-49 -6H49Q41 30 12 33H-12Q-41 30 -49 -6M-14 36H14V42H-14Z',ink)
 for(let k of [-18,0,18])group(k,-13,0,()=>shape('M0 0C12 -15 -10 -17 1 -32',null,ink,5))})
}
function receipt(t){
 const alt=t>=.5,blue=brief.colour,fg='#162139',light=tone(blue)
 const base=blue===sample.colour?paper:light,col=blue===sample.colour?(alt?'#c9f978':'#ff9562'):light
 R(0,0,1600,900,blue)
 for(let i=0;i<22;i++)line(0,614+i*15,1600,158+i*15,'#ffffff0c',2)
 const custom=!brief.sample
 if(custom){
  seal(112,92,38,light)
  text(brief.name.toUpperCase(),175,107,38,light,780,sans,'left',630,-1.3)
  text(alt?'AFTER    /    02':'BEFORE    /    01',78,204,29,light,560,mono)
  block(alt?brief.result:brief.problem,73,230,756,393,162,light,765)
  block(brief.audience,80,647,733,85,38,light,455)
  block(brief.action,80,735,733,109,44,light,760)
 }else{
 bowlMark(115,91,43,base);text('LAST BOWL',181,107,37,base,760,sans,'left',360,-1.3)
 text('SINGAPORE    /    00:14',78,200,27,blue===sample.colour?'#c6cffe':base,520,mono)
 type(alt?'A longer':'Open now.',73,248,alt?700:765,164,base,800,sans,-10)
 type(alt?'walk wins.':'Too late.',70,445,alt?760:718,170,col,810,sans,-10)
 text(alt?'Try the stall six minutes away.':'The closest stall shuts in two minutes.',80,727,39,base,500,sans,'left',750,-1.1)
 text(alt?'You’ll have twelve minutes to order.':'It takes four to get there.',80,782,39,base,500,sans,'left',750,-1.1)
 }
 // The old ticket travels off the top of the frame while a separate sheet
 // feeds into its place. All the printed numbers stay attached to the paper.
 const feed=ease((t-.36)/.28)
 if(feed<1)ticket(false,432-feed*931,-.102+feed*.15)
 if(feed>0)ticket(true,432+(1-feed)*931,.078-(1-feed)*.16)
 function ticket(alt,y,rotation){
 group(1210,y,rotation,()=>{
   const p=new Path2D;p.moveTo(-273,-374)
   for(let x=-273;x<273;x+=14){p.lineTo(x+7,-380);p.lineTo(x+14,-374)}
   p.lineTo(273,372);for(let x=273;x> -273;x-=14){p.lineTo(x-7,378);p.lineTo(x-14,372)}p.closePath()
   c.save();c.shadowOffsetX=15;c.shadowOffsetY=24;c.shadowBlur=47;c.shadowColor='#0307268a';shape(p,'#fbf5df');c.restore()
   clip(p,()=>{R(-275,-380,550,760,fade(-274,0,274,0,'#d0c3ab55','#ffffff00','#b1a28528','#ffffff4a','#ae967638'))})
   if(custom){
     seal(0,-304,44,fg)
     text(brief.name.toUpperCase(),0,-212,42,fg,850,sans,'center',454,-1.4)
     text(alt?'AFTER':'BEFORE',0,-157,27,fg,550,mono,'center')
   }else{
   bowlMark(0,-300,44,fg)
   text(alt?'NIGHT OWL NOODLES':'HENG HENG MEE',0,-210,43,fg,800,sans,'center',468,-2)
   text(alt?'#01–32    /    002':'#01–16    /    001',0,-164,24,fg,520,mono,'center')
   }
   c.setLineDash([9,7]);line(-236,-130,236,-130,fg,2)
   const values=custom?[['START',brief.before],['END',alt?brief.after:'—'],['UNIT',brief.unit],['CHANGE',alt?signed(brief.after-brief.before):'—']]:[['LEAVE AT','00:14'],['WALK',alt?'06 MIN':'04 MIN'],['ARRIVE',alt?'00:20':'00:18'],['LAST ORDER',alt?'00:32':'00:16']]
   values.forEach(([a,b],i)=>{text(a,-231,-72+i*52,30,fg,480,mono);text(String(b),231,-72+i*52,31,fg,620,mono,'right',240)})
   line(-236,113,236,113,fg,2);c.setLineDash([])
   text(custom?'COUNT':'TIME LEFT',-230,173,29,fg,650,mono);text(custom?String(alt?brief.after:brief.before):alt?'+12 MIN':'−02 MIN',230,175,44,fg,800,mono,'right')
   const rand=rng(27);for(let x=-161;x<161;){let w=1+rand()*6;R(x,297,w,44,fg);x+=w+2+rand()*4}
   group(0,251,-.078,()=>{const sc=alt?'#106247':'#d82b16';c.strokeStyle=sc;c.lineWidth=6;c.strokeRect(-230,-44,460,88)
   text(custom?(alt?'AFTER':'BEFORE'):alt?'IN TIME':'MISSED IT',0,26,74,sc,850,sans,'center',430,-2)})
 })
 }
 grain(.13)
}

function signed(n){return n>0?'+'+n:String(n)}
function seal(x,y,r,ink){
 for(let i=0;i<12;i++)group(x,y,i*PI/6,()=>R(-r*.10,-r,r*.2,r*.65,ink))
}

function street(t){
 const midnight='#141126',ice='#ebe8ff',gold='#ffb73f',lit=n=>[.2,.6,.4,1.8,.9,.5][n]
 const count=Array.from({length:6},(_,i)=>lit(i)>t).filter(Boolean).length
 const rand=rng(78)
 R(0,0,1600,900,fade(0,0,0,900,'#151430','#403467','#272046','#17132b'))
 for(let i=0;i<31;i++){let x=i*68-20,y=112+rand()*272
  R(x,y,78,500,'#211d42');R(x+10,y-8,32,8,'#211d42');if(rand()<.4)line(x+20,y,x+20,y-47,'#211d42',2)
  for(let j=0;j<7;j++)for(let k=0;k<3;k++)if(rand()<.36)R(x+5+k*20,y+17+j*27,10,10,rand()>.8?'#ef9b5685':'#514574')}
 for(let i=0;i<96;i++)circ(rand()*1600,rand()*295,rand()*1.5,'#f5e6b196')
 glow(1230,188,267,'#e75a7777');circ(1230,188,93,'#ffc495')
 for(let i=0;i<10;i++)line(975+i*56,201+i*3,1290+i*56,201+i*3,'#54406c',2)
 text(brief.sample?clock(14+Math.floor(t*10)):two(count)+' / 06',1520,91,36,ice,600,mono,'right')
 text(brief.sample?'L A S T   B O W L    /    S T A L L S   S E R V I N G':brief.name.toUpperCase(),76,77,27,'#cec7e2',550,mono,'left',840)
 if(!brief.sample){
   const line1=count===1?brief.result:brief.problem
   block(line1,72,89,990,206,103,ice,700)
 }else type(count===1?'One left.':(['Zero','One','Two','Three','Four','Five','Six'][count])+' left.',71,121,count===3?780:638,145,ice,570,serif,-6)
 R(0,686,1600,214,fade(0,686,0,900,'#33294e','#141729'))
 for(let j=0;j<650;j++){const x=rand()*1600,y=686+rand()*213;line(x,y,x+8+rand()*63,y,'#aea6fe13',1+rand()*2)}
 const label=brief.name.toUpperCase()
 const sign=label.length<=9?label:label.split(/\s+/).map(w=>Array.from(w)[0]).slice(0,5).join('')
 const names=brief.sample?['TEH','ROTI','RICE','NOODLES','SOUP','SATAY']:['01','02','03',sign,'05','06'],inks=['#ffc352','#70caa9','#fe7066','#ff4a32','#9be9f1','#ee9bc0']
 for(let i=0;i<6;i++){
  let x=i*263+11,eff=lit(i),shut=ease((t-eff+.064)/.13),light=1-shut,ink=inks[i]
  group(x,0,0,()=>{
   R(0,343,262,346,'#191631');R(6,355,248,42,'#4c3754')
   R(12,392,238,286,'#0f1422')
   const warmth=['#f29b60','#7fc1b5','#ed8c69','#ffbc53','#cdabc7','#ff9360'][i]
   R(19,431,224,218,fade(0,430,0,650,warmth,'#85394d'))
   for(let j=0;j<6;j++)for(let k=0;k<5;k++)R(25+j*36,449+k*33,34,31,'#ffe09321')
   for(let j=0;j<4;j++){R(25+j*46,462,40,55,'#fff1b7')
    circ(45+j*46,480,10,['#ad2e31','#a56e33','#8b7840'][j%3]);for(let k=0;k<2;k++)R(32+j*46,497+k*7,22,2,'#81492d')}
   line(223,444,223,489,midnight,3);ellipse(223,502,15,20,'#da3926');ellipse(223,502,8,20,'#ff8041')
   const ar=4*Math.sin(t*10+i*3)
   circ(115+ar,545,15,midnight);ellipse(118+ar,575,26,31,midnight);line(120+ar,562,167,579,midnight,11)
   R(29,579,205,12,'#fbd991');R(29,590,205,60,'#543047');R(41,598,181,43,'#bd5936')
   for(let k=0;k<3;k++)ellipse(50+k*16,575-k*2,12,4,ice)
   if(i===3){(brief.sample?bowlMark:seal)(140,620,24,'#fff4c5');for(let k=0;k<3;k++){
    group(158+k*12,566-k*2,0,()=>shape('M0 0Q-11 -8 0 -16T0 -31',null,'#fff4cb99',3))}}
   R(12,434,238,224*shut,'#38354c')
   for(let j=1;j<shut*18;j++){R(13,434+j*12,237,2,'#59506b');R(13,437+j*12,237,3,'#242538')}
   R(11,434+224*shut,240,8,'#151425')
   R(5,357,251,72,'#211d35');R(13,364,235,57,shut>.5?'#423651':ink)
   text(names[i],130,407,44,shut>.5?'#796787':'#1b1724',880,sans,'center',212,-1)
   R(0,424,260,17,'#171424');for(let j=0;j<13;j++)R(j*20,427,19,12,j%2===0?'#56415c':'#28213f')
   R(4,441,8,247,'#302a50');R(242,441,8,247,'#16142a')
   if(light>.01){
    c.save();c.globalAlpha=light;glow(120,505,188,i===3?'#ffbd4a5c':'#ffd5602e')
    const lightRand=rng(i+9);for(let j=0;j<158;j++){let xx=lightRand()*210+40,yy=lightRand()*220;line(xx-13+yy*.25,687+yy,xx+9+yy*.25,687+yy,ink+(yy>128?'36':'78'),lightRand()*4)}
    R(23,665,215,6,'#feaa61');c.restore()
   }
   for(let k=0;k<2;k++){const a=70+k*123;line(a-12,657,a-20,703,'#141026',7);line(a+12,657,a+19,703,'#141026',7);ellipse(a,656,25,6,'#1a1529');ellipse(a,652,25,6,light>.5?'#de5743':'#49405f')}
  })
 }
 R(0,323,1600,31,'#171429');R(0,319,1600,5,'#614259')
 for(let x=0;x<1600;x+=16)line(x,315,x-7,340,'#27223b',8)
 shape('M0 277 Q400 389 805 293 Q1243 403 1600 216',null,'#090e1e',4)
 for(let i=0;i<480;i++){let x=rand()*1600,y=(rand()*1100+t*1200)%1100-130;line(x,y,x-6,y+14+rand()*29,'#cbdbff31',1.45)}
 R(61,797,853,61,'#131123');text(brief.sample?'FOOD COURT   /   ILLUSTRATIVE':brief.action,77,838,28,ice,530,mono,'left',818)
 grain(.15)
}
function topBowl(x,y,r,k,on,hero=false){
 group(x,y,k*.72,()=>{
  c.scale(r/50,r/50);const rand=rng(k+791)
  if(!on){circ(0,0,44,null,'#a697844d',2);circ(0,0,38,null,'#a6978438',1.8);line(-24,24,24,-24,'#94886d55',2);return}
  const rim=['#284f76','#a8321b','#36785c','#1e446d'][k%4]
  circ(2.6,4.8,45,'#55372435');circ(0,0,45,'#fffff0');circ(0,0,42,null,rim,2)
  circ(0,0,38,['#be5320','#773727','#db8d22'][k%3])
  for(let j=0;j<15;j++){const a=j*TAU/15;ellipse(13*Math.sin(a),13*Math.cos(a),15,20,null,j%3?'#ffb834':'#ffda75',1.9,a)}
  for(let j=0;j<5;j++)group(22,2,j*.43,()=>ellipse(0,0,5,14,'#244d2d',null,1,j*.3))
  for(let j=0;j<3;j++)ellipse(10*j-12,22-j%2*4,10,8,'#f7b183','#ad4428',1.6,j*.5)
  for(let j=0;j<6;j++)circ(rand()*29-4,rand()*26-27,2.8,'#95c242','#347644',1)
  ellipse(-15,-10,16,19,'#fffce2',null,0,.6);circ(-14,-8,10,hero?'#ff7600':'#f78812');circ(-17,-12,2,'#ffe183')
 })
}
function tally(t){
 return tallyFor(brief,t)
}
function icon(x,y,r,i,on,focus){
 if(brief.symbol==='bowl')topBowl(x,y,r,i,on)
 else{
   const tone=on?(directions.tone(brief.colour)==='#141418'?'#3a3033':brief.colour):'#d6cdbf'
   if(brief.symbol==='people'){
     circ(x,y-r*.54,r*.29,tone)
     shape('M'+(x-r*.56)+' '+(y+r*.60)+'q0 '+(-r*.78)+' '+(r*.56)+' '+(-r*.78)+'t'+(r*.56)+' '+(r*.78)+'Z',tone)
   }else{
     group(x,y,on?PI/12:0,()=>{
       R(-r*.59,-r*.59,1.18*r,1.18*r,tone)
       if(on)seal(0,0,r*.39,tone===brief.colour?directions.tone(tone):brief.colour)
     })
   }
 }
 if(focus)circ(x,y,r*1.04,null,'#df3915',3.5)
}
function bowls(t){
 const fg='#29231e',red='#d83813',left=tally(t),{before,after,unit}=brief
 const total=Math.max(1,before,after),across=Math.ceil(Math.sqrt(total)),rows=Math.ceil(total/across)
 R(0,0,1600,900,'#f4eddf')
 text(brief.sample?'FIELD NOTES     /     03':brief.name.toUpperCase(),75,81,27,fg,530,mono,'left',550)
 line(75,122,627,122,fg,2)
 type(String(left),72,175,left<10?224:left===100?550:451,287,red,500,serif,-11)
 text(brief.sample?(left===1?'stall left':'stalls left'):unit,73,554,76,fg,510,serif,'left',566,-3)
 line(75,616,627,616,fg,2)
 const status=brief.sample?(left===36?'Open at 00:14':left===1?'Open when you arrive':'Checking walking times…'):before+' → '+after+' '+unit
 text(status,75,687,40,fg,650,sans,'left',575,-1.3)
 text(brief.sample?(left===1?'Night Owl Noodles  /  6 min walk':'Each bowl represents one stall.'):brief.action,75,749,32,fg,460,sans,'left',579,-.7)
 text(brief.sample?'LAST BOWL    /    ILLUSTRATIVE DATA':'ONE MARK PER UNIT',75,841,22,fg,480,mono)
 const step=Math.min(825/across,822/rows)
 // A deterministic permutation keeps every mark in the same spot between frames.
 const order=Array.from({length:total},(_,i)=>i),rand=rng(619)
 for(let i=total-1;i>0;i--){
   const j=Math.floor(rand()*(i+1))
   ;[order[i],order[j]]=[order[j],order[i]]
 }
 for(let i=0;i<Math.max(before,after);i++){
   const x=1115+(i%across-(across-1)/2)*step,y=450+(Math.floor(i/across)-(rows-1)/2)*step
   icon(x,y,step*.46,i,order[i]<left,left===1&&order[i]===0)
 }
 if(!before&&!after){
   c.setLineDash([12,11]);c.strokeStyle='#b9ae9e';c.lineWidth=3;c.strokeRect(725,57,774,786);c.setLineDash([])
   text('NO UNITS TO PLOT',1112,467,32,'#786b5a',540,mono,'center')
 }
 grain(.098)
}

function atlas(t){
 if(!brief.sample){network(t);return}
 const blue='#0b3a37',lime='#daff60',aqua='#43caa6',fog='#afcbba'
 R(0,0,1600,900,blue)
 const left=18-Math.round(t*14),unit=65,scale=unit/Math.SQRT2
 const rand=rng(23)
 function xy(a,b){return [460+scale*(a-b),435+scale*.69*(a+b)]}
 function path(arr){return 'M'+arr.map(([a,b])=>xy(a,b).join(' ')).join('L')+'Z'}
 for(let i=-16;i<19;i++)for(let j=-18;j<17;j++){
   let inset=.105,lots=rand()>.4?2:1
   for(let l=0;l<lots;l++){
     let a=i+inset+l*(.87/lots),b=j+inset,w=.87/lots-.065,h=.80-.14*rand()
     const s=path([[a,b],[a+w,b],[a+w,b+h],[a,b+h]])
     shape(s,rand()>.14?'#24574f':'#1a664e')
   }
 }
 shape('M-40 110Q270 160 240 345T570 754T1000 804L1100 1040L-40 1070Z','#0d4d60','#76b2ba',3)
 for(let i=0;i<18;i++)shape('M-40 '+(125+i*11)+'Q'+(260-i*8)+' 177 '+(226-i*8)+' 345 T'+(570-i*12)+' '+(767+i*7)+'T965 830',null,'#5f9faa55',1.5)
 const m=Math.max(1,left)
 shape(path([[m,0],[0,m],[-m,0],[0,-m]]),'#c8fd5936',lime,4)
 for(let j=-3;j<15;j++){
   const [x,y]=xy(0,j)
   if(j===-2||j===5)line(x-720,y-497,x+780,y+538,'#7dbf945c',6)
 }
 const fits=left>=6
 const route=[[0,0],[2,0],[2,-1],[3,-1],[3,-3]]
 for(let j=1;j<route.length;j++){
   const [x,y]=xy(...route[j-1]),[u,v]=xy(...route[j])
   line(x,y,u,v,'#0e2d29',18);line(x,y,u,v,fits?lime:'#ff8867',9)
 }
 for(let [a,b,h] of [[-4,0,'04'],[4,3,'07'],[-2,-6,'08'],[6,4,'10'],[3,-3,'06']]){
    const [x,y]=xy(a,b)
    circ(x,y,29,'#143837',Number(h)<=left?lime:'#8eb2a4',3)
    text(h,x,y+9,24,Number(h)<=left?lime:'#8eb2a4',620,mono,'center')
 }
 circ(460,435,22,blue,'white',8);circ(460,435,8,'#81cdee')
 R(308,365,209,41,blue);text('YOU ARE HERE',414,394,23,paper,520,mono,'center')
 R(618,328,248,60,blue);text('NIGHT OWL',740,370,32,paper,640,sans,'center',223)
 group(174,643,.86,()=>text('C A N A L',0,0,26,'#a8d6dd',500,serif))
 circ(104,103,41,null,'#cae6ce',1.2);shape('M104 67L93 126L104 116L116 126Z',paper)
 text('N',104,47,20,paper,540,mono,'center')
 R(0,818,566,82,blue);text('01 BLOCK    /    01 MINUTE ON FOOT',53,867,24,fog,510,mono)
 R(954,0,646,900,lime)
 text('LAST ORDER     00:32',1016,93,33,blue,500,mono);line(1016,136,1540,136,blue,3)
 type(clock(32-left),1010,203,535,164,blue,730,sans,-11)
 text('Your departure',1016,435,39,blue,500,sans,'left',518,-1.2)
 text(left+' minutes left',1016,553,51,blue,640,sans,'left',510,-2)
 text('6 minutes to walk',1016,622,51,blue,640,sans,'left',510,-2)
 line(1016,686,1540,686,blue,3)
 text(fits?(left===6?'Just in time.':'You can make it.'):'Too late.',1016,804,70,blue,820,sans,'left',523,-3)
 grain(.12)
}
function network(t){
 // A marked transfer travels along one route while other branches stay in place.
 const bg='#0c302e',hi=brief.colour,ink=tone(hi),active=Math.min(2,Math.floor(t*3))
 const tags=['BEFORE','CHANGE','AFTER'],message=[brief.problem,brief.name,brief.result][active]
 R(0,0,1600,900,bg)
 const route=[[70,685],[300,685],[470,515],[470,365],[652,183],[883,183]]
 function track(pts,col,w){c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 for(let j=0;j<10;j++){
  let x=80+j*94
  track([[x,-80],[x,129],[x+146,275],[x+146,900]],'#255a53',2)
  track([[-60,x],[290,x],[430,x+140],[1010,x+140]],'#255a53',2)
 }
 track([[83,298],[310,298],[470,458],[716,458],[955,698]],'#a785fa',18)
 track([[808,-30],[808,185],[626,367],[626,700],[861,935]],'#ff714d',18)
 track(route,'#637d6f',26)
 const path=new Path2D()
 route.forEach(([x,y])=>path.lineTo(x,y))
 c.setLineDash([Math.max(1,t*1125),1500]);c.strokeStyle='#d8ff72';c.lineWidth=21;c.stroke(path);c.setLineDash([])
 for(const [i,[x,y]] of route.entries()){
   circ(x,y,23,bg,'#f6f2dc',7)
   if(i===0||i===2||i===5){
     const j=i===0?0:i===2?1:2
     R(x-28,y-97,200,51,bg)
     text(tags[j],x-18,y-61,27,active===j?'#d8ff72':paper,600,mono)
   }
 }
 R(0,0,958,78,bg)
 text('PROJECT MAP    /    '+brief.name.toUpperCase(),58,54,26,paper,550,mono,'left',832)
 R(960,0,640,900,hi)
 text(tags[active]+'    /    0'+(active+1),1011,90,30,ink,640,mono)
 line(1011,140,1549,140,ink,3)
 const count=active===1?signed(brief.after-brief.before):active===0?brief.before:brief.after
 text(String(count),1006,390,239,ink,770,sans,'left',543,-12)
 text(brief.unit,1015,466,57,ink,620,sans,'left',518,-2)
 block(message,1015,496,515,198,64,ink,650)
 line(1011,720,1549,720,ink,3)
 block(brief.action,1015,746,515,117,40,ink,510)
 grain(.12)
}
function cut(t){
 const dark='#152348',yellow='#ffcc4c',red='#fd4d2c',rand=rng(32)
 const i=Math.min(2,Math.floor(t*3)),beat=limit(t*3-i)
 const r=185+22*(1-ease(beat*4)),x=800,y=420
 if(!i){
   R(0,0,1600,900,fade(0,0,0,900,'#111a3e','#394379','#885078'))
   for(let j=0;j<125;j++){let u=rand()*1600,v=rand()*658;circ(u,v,rand()*3,'#fff8d3ac')}
   glow(x,y,330,'#fcbe7860')
   for(let j=0;j<33;j++){
     const a=j*52-12,b=621+rand()*118
     R(a,b,58,900-b,dark);if(j%4===0)R(a+20,b-44,4,45,dark)
     for(let k=0;k<4;k++)if(rand()>.35)R(a+11+k%2*24,b+20+26*Math.floor(k/2),14,12,'#ffc56699')
   }
   circ(x,y,r,yellow)
   clip('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+r*2+' 0a'+r+' '+r+' 0 1 0 -'+r*2+' 0',()=>{for(let k=0;k<20;k++)circ(x+rand()*400-200,y+rand()*400-200,rand()*45,'#f6ad4c4f')})
   for(const [u,v] of [[94,369],[874,544],[1050,308]])group(u+beat*140,v,0,()=>{
     ellipse(0,0,195,15,'#e2c0b0a0');ellipse(50,-9,105,20,'#e2c0b08a')
   })
 }else if(i===1&&!brief.sample){
   R(0,0,1600,900,brief.colour)
   const ink=tone(brief.colour)
   group(x,y,beat*.66,()=>{
    for(let j=0;j<24;j++)group(0,0,j*PI/12,()=>{
     const radius=390+68*Math.sin(beat*5+j*.45)
     R(-12,-radius,24,106,ink)
    })
    circ(0,0,267,dark)
    circ(0,0,r,yellow)
    seal(0,0,122,dark)
   })
 }else if(i===1){
   R(0,0,1600,900,'#ec5a3e')
   group(x,y,-.4+beat*.10,()=>{
    circ(20,33,751,'#60281646');circ(0,0,751,'#f7efd9');circ(0,0,717,null,dark,10)
    circ(0,0,652,'#99402a')
    for(let k=0;k<60;k++)group(0,0,TAU*k/60,()=>ellipse(0,-380-rand()*90,85+rand()*50,160+rand()*23,null,k%4?'#fbb83b':'#ec8726',10,rand()*.7-.35))
    const p=new Path2D()
    for(let j=0;j<=400;j++){let q=j*TAU/400,d=332+21*Math.sin(q*4+2)+35*Math.cos(3*q+.2)+7*Math.sin(21*q);p.lineTo(Math.cos(q)*d*1.14,Math.sin(q)*d)}
    shape(p,'#fffceb','#dfa140',15)
    circ(0,0,r+7,'#ed9622');circ(0,0,r,yellow);ellipse(-74,-70,62,24,'#fff7cfbd',null,0,-.45)
    for(let j=0;j<42;j++){const angle=rand()*TAU,distance=240+rand()*400
     group(Math.cos(angle)*distance,Math.sin(angle)*distance,rand()*TAU,()=>R(-8,-29,17,51,j%3?'#275236':'#9fb737'))}
   })
   group(1210,247,.66,()=>{R(-24,-520,17,1120,'#431d18');R(14,-520,18,1120,'#431d18')})
 }else{
  R(0,0,1600,900,'#f0e8cc')
  group(800,450,-.28,()=>{for(let j=-9;j<9;j++)for(let k=-5;k<6;k++){
    const xx=j*155,yy=k*133;R(xx,yy,138,113,rand()>.18?'#d1ceb2':'#a3b78b')
    line(xx+52,yy,xx+52,yy+103,'#f0e8cc',7)
  }})
  shape('M-60 94 Q384 183 308 600 T897 1027',null,'#74b9c7',131)
  ellipse(x,777,98,17,'#0c172252')
  group(x,y,0,()=>{
    shape('M-262 0A262 262 0 1 1 262 0 Q254 115 0 354 Q-255 113 -262 0Z',red)
    circ(0,0,r,yellow)
    const f=ease((beat-.2)/.4)
    c.globalAlpha=f;(brief.sample?bowlMark:seal)(0,0,118,dark)
  })
 }
 const names=brief.sample?['Midnight','Hungry?','Last Bowl']:[brief.problem,brief.action,brief.name]
 const bands=['01    /    MOON',brief.sample?'02    /    YOLK':'02    /    MARK','03    /    PIN']
 R(50,54,325,64,dark);text(bands[i],76,99,30,paper,580,mono)
 if(i===1)R(brief.sample?1111:823,729,brief.sample?461:749,143,dark)
 if(brief.sample)text(names[i],1534,837,82,i===2?dark:paper,750,sans,'right',640,-4)
 else block(names[i],i===1?850:918,i===1?735:691,i===1?684:616,i===1?129:165,72,i===2?dark:paper,750,sans,'right')
 grain(.12)
}

const film=document.createElement('canvas')
film.width=864;film.height=720
function printFrame(frame,canvas,data){
 const orig=c;c=canvas.getContext('2d');c.setTransform(canvas.width/864,0,0,canvas.height/720,0,0)
 const cor='#fb572e',black='#201813',white='#f8eacc'
 R(0,0,864,720,white)
 if(!data.sample){
   group(432,364,0,()=>{
    for(let i=0;i<12;i++){
     const u=TAU*i/12,reach=182+42*Math.sin(frame*PI/3+u*2)
     group(0,0,u+frame*PI/36,()=>{
       ellipse(0,-reach,49,reach*.66,i%2?black:cor)
     })
    }
    circ(0,0,125,white,black,11)
    text(Array.from(data.name)[0].toUpperCase(),0,59,174,black,830,sans,'center',150,-6)
   })
   c=orig;return
 }
 const lift=[0,65,144,202,144,65][frame]
 const x=439+lift*.19,y=338-lift
 group(x,y,-.40,()=>{
  shape('M-112 -3L382 -24L382 -7L-112 4Z',black)
  shape('M-93 18L382 24L382 45L-93 24Z',black)
 })
 for(let i=0;i<10;i++){
  const a=x-96+11*i,top=y+45-i*4
  const path=new Path2D;path.moveTo(a,top)
  for(let j=1;j<=45;j++){
   const f=j/45
   path.lineTo(a+Math.sin(f*13+frame*.75+i*.16)*17-f*65,top+(437-top)*f)
  }
  shape(path,null,i%3?black:cor,6.5)
 }
 for(let i=0;i<3;i++){
  const k=frame*1.25+i*60
  group(140+i*64,329+17*Math.cos(k),0,()=>shape('M0 0C50 -48 -54 -76 15 -147',null,cor,16))
 }
 ellipse(413,423,323,67,black)
 ellipse(413,420,314,57,cor)
 for(let i=0;i<26;i++)ellipse(418+195*Math.sin(i),419+20*Math.cos(i*3.1),84,18,null,white,5,i*.06-.8)
 shape('M85 420 C118 674 706 711 740 420 Q426 535 85 420',cor,black,9)
 shape('M290 599L542 607L531 663H313Z',black)
 shape('M122 469 Q408 562 708 469 L694 497 Q407 591 139 496Z',black)
 for(let j=0;j<6;j++){let ang=j/5;circ(224+j*76,533+43*Math.sin(PI*ang),10,white)}
 c=orig
}
let interlace,signature
function optical(t){
 const cor=brief.sample?'#fa4b25':brief.colour,black=brief.sample?'#211910':tone(brief.colour),white='#f8eacc'
 R(0,0,1600,900,cor)
 const frame=Math.round(t*11)%6
 if(!interlace||signature!==brief.sample+brief.name){
  signature=brief.sample+brief.name
  interlace=document.createElement('canvas');interlace.width=864;interlace.height=720
  const g=interlace.getContext('2d')
  for(let k=0;k<6;k++){
    printFrame(k,film,brief)
    for(let x=2*k;x<864;x+=12)g.drawImage(film,x,0,2,720,x,0,2,720)
  }
 }
 text(brief.sample?'LATE SERVICE     /     NO. 06':'MOTION PRINT     /     NO. 06',58,74,27,black,630,mono)
 if(brief.sample){
  type('LAST',55,139,572,238,black,760,tall,-1)
  type('BOWL',55,401,572,240,black,760,tall,-1)
  text('Hot until 00:32',59,747,61,black,680,sans,'left',590,-3)
 }else{
  block(brief.name.toUpperCase(),55,109,579,360,265,black,760,tall)
  line(59,492,627,492,black,3)
  block(brief.action,55,512,579,229,87,black,685)
 }
 line(59,780,627,780,black,3)
 text('SLIDE THE STRIPED SCREEN',60,837,28,black,570,mono)
 const x=686,y=87
 R(x-12,y-12,888,744,black)
 R(x,y,864,720,white)
 // Each of the 72 windows exposes only one of the six interlaced poses.
 // In the bright proof, widen each exposed strip so it reads on a small screen.
 const offset=frame*2
 c.save()
 c.imageSmoothingEnabled=false
 if(mask){
  R(x,y,864,720,'#141414')
  for(let k=offset;k<864;k+=12)c.drawImage(interlace,k,0,2,720,x+k,y,2,720)
 }else{
  for(let k=0;k<864;k+=12){
    c.drawImage(interlace,k+offset,0,2,720,x+k,y,12,720)
    R(x+k,y,2,720,'#241a1733')
  }
 }
 c.restore()
 R(x-12,y+744,888,13,black)
 R(x+offset*70,y+748,133,18,white)
 grain(.14)
}
const scenes=[
 {name:'Receipt',title:'The receipt test',place:'Hackathon opener',action:['Try farther','Try nearer'],duration:1700,initial:0,paint:receipt,read:t=>t<.5?'−2 min':'+12 min',note:'The nearer stall closes before you arrive. Print the walking time and last order on one receipt, then swap in the farther option.',brief:'Open in tight on a thermal receipt. Print departure, walking time, arrival and cut-off, then stamp the margin in large type. Pull the first receipt away and feed in a second one that changes the outcome. Put the two receipts on consecutive slides if the deck cannot animate.',input:'Two choices, a common starting point, the true cost of each, and a deadline. Show the arithmetic on screen.'},
 {name:'Shutters',title:'Last light on the block',place:'Launch film',action:['Fast-forward','Rewind'],duration:4800,initial:.14,paint:street,read:t=>clock(14+Math.floor(t*10)),note:'Time passes on a single rainy street. Roll down a shutter as each kitchen stops serving. The last sign becomes the product reveal.',brief:'Keep the camera still across a row of six food stalls on a wet night. As each stall closes, turn off its sign, dim the reflection underneath it and roll a shutter over the counter. Hold the final pool of light for the product name. Give each stall a distinct silhouette.',input:'Six real or illustrative options and a reason each one expires. One option must still work at the end.'},
 {name:'Bowls',title:'Count what survives',place:'PowerPoint proof slide',action:['Check walks','Show all 36'],duration:2800,initial:0,paint:bowls,read:t=>36-Math.round(35*ease(t))+' of 36',note:'Give every stall a bowl. Empty the ones you can’t reach, keeping the grid fixed so the audience still sees the original 36.',brief:'Build a fixed 6 × 6 array of top-down food illustrations. Let each bowl represent one stall. Replace unreachable options with pale outlines and update a single large number beside them. Finish with the one viable bowl ringed in red. Keep every position fixed as the set shrinks. Label the population and the filter.',input:'A verified list of items, a clear pass condition and a count. Use sample data if the numbers are illustrative and mark it visibly.'},
 {name:'Map',title:'A map that expires',place:'Interactive explainer',action:['Leave later','Leave earlier'],duration:4000,initial:.48,paint:atlas,read:t=>clock(14+Math.round(14*t)),note:'Delay departure and watch the reachable area shrink around you. The highlighted six-minute walk crosses the boundary when it gets too late.',brief:'Use a schematic street network with equal walking times per block, a fixed destination and an adjustable departure clock. Draw the reachable area from remaining time. Freeze the camera while the boundary contracts. Mark the exact moment the trip no longer fits. Label the travel assumptions and avoid presenting illustrative streets as real directions.',input:'One location, a last-order time and a fixed travel-time model. Carry the same example through the explainer.'},
 {name:'Match cut',title:'Moon → yolk → pin',place:'Six-second launch sting',action:['Play cuts','Start again'],duration:5800,initial:0,paint:cut,read:t=>['Moon','Yolk','Pin'][Math.min(2,Math.floor(t*3))],note:'Keep one yellow circle fixed. Hard-cut from the midnight moon to an egg in a bowl, then to a map pin. Let the viewer make the connection.',brief:'Make three full-bleed compositions, each centred on one yellow circle of exactly the same final size. Hold a moon above rooftops, cut to a golden yolk inside a bowl, then to the centre of a red map pin. Keep the circle at the same coordinates across cuts. End on the product mark and a short name.',input:'A setting, the object your customer wants and one recognisable shape from your interface.'},
 {name:'Scan print',title:'A poster you can move',place:'Booth poster or web cover',action:['Lift noodles','Play again'],duration:2800,initial:.25,paint:optical,read:t=>'Frame '+(Math.round(t*11)%6+1),note:'Drag the striped screen to lift the noodles. The bright preview widens each slit for readability. Try the mask to see the printed effect.',brief:'Sketch six key positions of one action in place, with a strong two-colour silhouette. Interlace the frames in narrow vertical strips and move a slotted mask over them. Keep the title and registration marks fixed. For physical printing, calibrate the acetate pitch on a small proof before committing to a full sheet.',input:'A short repeated action, six readable poses, and a headline that still works when the image is frozen.'}
]

const custom=[
 ['Cost of change','Turn the problem and result into two itemised receipts. Keep the units the same and show the difference.'],
 ['The last light','Close a row of possibilities one by one. Let the surviving storefront carry the product name.'],
 ['One mark per unit','Translate both counts into the same set of objects. Hold their positions so every addition or removal is visible.'],
 ['The transfer','Move a single highlight from problem to result. Each stop on the diagram introduces one step of the change.'],
 ['Moon → mark → pin','Keep one circle fixed while a moon becomes your mark and then a location pin.'],
 ['Moving monogram','Slide the screen over a six-frame interlaced monogram. Print the matching mask to try it by hand.']
]
function direction(i,data){
 const counts=data.before+' to '+data.after+' '+data.unit
 return [
  'Print the unit and the starting count first. Feed a second slip into the same position, then stamp the result. Keep the signs on the change and both totals in view. The comparison runs from '+counts+'.',
  'Keep the camera still. Close one bay at a time and switch off its reflection. Leave one sign lit for '+data.name+'. Hold the result until it can be read, then repeat the closing action.',
  'Count '+counts+' using '+data.symbol+'. Give the larger set enough space and keep every position fixed. Use a muted outline for missing items. Label the filter, then hold on the final number.',
  'Trace three stops in order. Show the initial count, then the signed change of '+signed(data.after-data.before)+' and finally the result. Treat the route as a sequence of steps. Keep distances and travel times out.',
  'Hold the yellow circle at the same point in the sky, the mark and the map. Hard-cut on the circle. Leave the last frame up until the name '+data.name+' is easy to read.',
  'Build six phases around the initial of '+data.name+'. Print the artwork and the mask at actual size. Check the 100 mm bars, align all four crosses and slide the film about 2.5 mm for a full cycle.'
 ][i]
}
function describe(i,data){
 const s=scenes[i]
 if(data.sample)return s
 return {...s,name:i===2?'Data grid':s.name,title:custom[i][0],note:custom[i][1],brief:direction(i,data),action:[['Show after','Show before'],['Close stalls','Reopen'],['Show after','Show before'],['Trace route','Go back'],['Play cuts','Play again'],['Spin mark','Play again']][i],
 read:t=>[t<.5?'Before':'After','Scene '+(1+Math.floor(t*5)),String(tallyFor(data,t))+' / '+Math.max(data.before,data.after),['Before','Change','After'][Math.min(2,Math.floor(t*3))],['Moon','Mark','Pin'][Math.min(2,Math.floor(t*3))],s.read(t)][i]}
}
function tallyFor(data,t){return data.before+Math.round((data.after-data.before)*ease(t))}
const covers=[0,.78,1,.52,.51,.25]
function draw(canvas,i,t,data=sample,striped=false){
 c=canvas.getContext('2d',{alpha:false})
 c.save()
 try{
  brief=data;mask=striped
  c.setTransform(canvas.width/1600,0,0,canvas.height/900,0,0)
  c.letterSpacing='0px';c.lineCap='butt';c.lineJoin='round'
  scenes[i].paint(limit(t))
 }finally{c.restore()}
}
function prompt(i,data){
 const s=describe(i,data)
 const ask=s.brief
 return ['Prepare a '+s.place.toLowerCase()+' for '+data.name+'.',data.audience?'Audience — '+data.audience:'',
   'Problem — '+data.problem,'Outcome — '+data.result,ask,
   data.sample?'Use illustrative data. '+s.input:'Use the supplied counts, '+data.before+' to '+data.after+' '+data.unit+'. Accent '+data.colour+'.',
   'Closing action — '+data.action,'Make the key moment readable as a static slide. Keep unsupported numbers and claims out.'].filter(Boolean).join('\n')
}
const fonts=()=>Promise.all(['700 100px Geist','500 100px "Geist Mono"','760 100px "BS Stencil"'].map(f=>document.fonts.load(f)))
return {sample,normalize,tone,scenes,ids,key,draw,describe,prompt,covers,printFrame,fonts}
})()
