// The camera and book use Change's drawing coordinates. Bind the context
// only for the synchronous draw so exports can use a different canvas.
const {sin, cos} = Math, TAU = Math.PI*2, vermilion = '#ff3313'
let g
function save(){ g.save() }
function restore(){ g.restore() }
function rect(x,y,w,h,c){ g.fillStyle=c; g.fillRect(x,y,w,h) }
function line(x,y,X,Y,c,w=1){
  g.beginPath(); g.moveTo(x,y); g.lineTo(X,Y)
  g.strokeStyle=c; g.lineWidth=w; g.stroke()
}
function dot(x,y,r,c){
  g.beginPath(); g.arc(x,y,r,0,TAU); g.fillStyle=c; g.fill()
}

const frames = {
  wide:[1920,1080], vertical:[1080,1920], square:[1080,1080], classic:[1440,1080]
}
const palettes = [
  ['Signal','#ff592e','#161719','#fff3ce'],
  ['Night','#101623','#f4f0db','#ff613a'],
  ['Ultramarine','#192eae','#fff7dd','#c5fb4a'],
  ['Newsprint','#f1ecdd','#1d2323','#d83116'],
  ['Pine','#113b33','#f0edcf','#fcbd47'],
  ['Petal','#f4bcd3','#371c29','#fe4924']
]
const faces = {
  grotesk:['690','Geist',-.038],
  serif:['italic 400','Georgia,serif',-.041],
  stencil:['740','"BS Stencil",sans-serif',-.014],
  mono:['600','"Geist Mono",monospace',-.037],
  warm:['800','"Alegreya Sans",sans-serif',-.024]
}
const sources = [
  {key:'camera',name:'Camera',control:'Rotation',title:'In plain sight.',caption:'A study of light and exposure',theme:0,font:'grotesk'},
  {key:'orbit',name:'Orbit',control:'Tilt',title:'Things we keep',caption:'An inventory in twelve objects',theme:3,font:'serif'},
  {key:'book',name:'Book',control:'Binding angle',title:'Field notes',caption:'Stories from the margins',theme:2,font:'stencil',layout:'print'},
  {key:'record',name:'Vinyl',control:'Groove depth',title:'Side B',caption:'Recorded after midnight',theme:5,font:'grotesk',layout:'rail'},
  {key:'cube',name:'Puzzle cube',control:'Separation',title:'In pieces',caption:'Twenty-seven moving parts',theme:1,font:'grotesk'},
  ...motionProgram.map((s,i)=>({...s,title:s.name,caption:s.technique,theme:[1,3,4,1,3,3,4,1,3][i],
    layout:['rail','cover','print','art','art','cover','art','rail','print'][i],
    font:['grotesk','mono','serif','grotesk','stencil','serif','mono','serif','serif'][i]}))
]
const artById = new Map(sources.map(s=>[s.key,s]))
const clamp = (n,a,b)=>Math.min(b,Math.max(a,n))
function contrast(a,b){
  function luminance(hex){
    const rgb = hex.slice(1).match(/../g).map(s=>{
      const x=parseInt(s,16)/255
      return x<=.04045? x/12.92 : ((x+.055)/1.055)**2.4
    })
    return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722
  }
  const x=luminance(a)+.05, y=luminance(b)+.05
  return Math.max(x,y)/Math.min(x,y)
}

function changeDrawing(key,phase,view,swatch) {
  const a=TAU*phase
  const {accent,ink}=swatch
  function spark(x,y,r,rot) {
    save();g.translate(x,y);g.rotate(rot);g.scale(r,r)
    g.fillStyle=accent
    g.fill(new Path2D('M0 -1 Q.05 -.09 .85 0 Q.06 .08 0 1 Q-.05 .09 -.85 0 Q-.06 -.08 0 -1Z'))
    restore()
  }
  function arc(x,y,rx,ry,rot,start,end,col,width) {
    g.beginPath();g.ellipse(x,y,rx,ry,rot,start,end)
    g.strokeStyle=col;g.lineWidth=width;g.stroke()
  }
  if(key==='cube'){
    const spread=Math.max(0,.21*(1-Math.cos(a))+.54*view)
    puzzle.cluster(g,{size:186/(1+1.55*spread),yaw:-.65+a,pitch:-.43+.15*sin(a),roll:.11*cos(a),
      twist:.39*sin(a*2),spread,spin:spread*1.24,accent})
  }else if(key==='camera'){
    const spin=.51*sin(a-.6)+.7*view
    arc(0,0,452,169,-.53,a,a+Math.PI*1.77,ink,2)
    arc(0,0,468,188,-.53,a+1.6,a+3.2,ink,2)
    solid('camera',0,17*cos(a),805,-.21+.15*sin(a),spin,.24+.19*cos(a))
    spark(238,-226,130+43*cos(2*a),-.14+.24*sin(a))
    spark(365,-123,35,.16)
  }else if(key==='book'){
    const t=.23*sin(a)+.37
    for(let i=3;i>=0;i--){
      save()
      g.translate((1.5-i)*46, (i-1.5)*(70+31*sin(a)))
      g.rotate((i-1.5)*.13)
      if(i)g.globalAlpha=.3
      solid('book',0,0,771,-.23,t+.56*view,.62+.23*cos(a),i?.52:1)
      restore()
    }
    spark(-282,-228,82,.3)
  }else if(key==='orbit'){
    const ring=['heart','cash','plant','slate','board','record','book','camera','cat','coin','pad','cap']
    const tilt=.83+view*.52+.13*cos(a)
    const k=.24*cos(a)-.18
    arc(0,0,357,357*sin(tilt),k,0,TAU,ink,1.5)
    const items=ring.map((id,i)=>{
      const z=i*TAU/ring.length+a
      const depth=sin(z)*cos(tilt)
      const scale=1/(1-depth*.42)
      return {id,depth,scale,x:cos(z)*357*scale,y:357*sin(z)*sin(tilt)*scale}
    }).sort((a,b)=>a.depth-b.depth)
    spark(0,-4,69+18*sin(a),a)
    for(const item of items) {
      save();g.rotate(k);g.translate(item.x,item.y);g.rotate(-k)
      g.imageSmoothingEnabled=false
      const r=item.scale*74
      g.drawImage(icons[item.id],-r,-r,2*r,2*r)
      restore()
    }
  }else{
    g.rotate(a)
    dot(0,0,403,'#12131b')
    for(let i=0;i<72;i++) {
      const r=143+i*3.44
      arc(0,0,r,r,0,0,TAU,i%12?'#373440':'#918889',i%12?1:2)
      const start=.18*sin(i*.08+view*2)+.03
      for(const angle of [start,start+Math.PI]){
        arc(0,0,r,r,0,angle,angle+.24+.19*view,'#d3cdb76b',2)
      }
    }
    dot(0,0,133,accent)
    for(let i=0;i<16;i++){g.rotate(TAU/16);line(48,0,119,0,ink,2+(i%3)*8)}
    dot(0,0,20,'#11121d');dot(0,0,8,swatch.paper)
  }
}

// Set the lines using actual glyph advances. Keep a long, unbroken name
// intact and fit it to the width instead of cutting off the last letter.
function typeset(text,box,face,maximum,rows,colour,progress=1){
  if(!text.trim())return
  const [x,y,w,h]=box
  const [weight,family,tracking]=face
  const words=text.trim().split(/\s+/)
  const sizeAt=n=>{g.font=weight+' '+n+'px '+family;g.letterSpacing=n*tracking+'px'}
  let lo=1, hi=maximum, lines=[]
  for(let pass=0;pass<12;pass++){
    const size=(lo+hi)*.5
    sizeAt(size)
    const test=['']
    let tooLong=false
    for(const word of words){
      const i=test.length-1
      const next=(test[i]+' '+word).trim()
      if(g.measureText(word).width>w){tooLong=true;break}
      if(g.measureText(next).width>w)test.push(word)
      else test[i]=next
    }
    if(tooLong||test.length>rows||test.length*size>h) hi=size
    else {lo=size;lines=test}
  }
  sizeAt(lo)
  g.fillStyle=colour;g.textAlign='left';g.textBaseline='alphabetic'
  for(const [i,l] of lines.entries()){
    const baseline=y+(h-lines.length*lo)*.5+lo*(i+.79)
    g.fillText(l,x,baseline+lo*(1-progress)*.075*sin(i+1))
  }
}

function makePainter(){
  let plate,paint,key
  return (canvas,state,t,moving=false)=>{
    const s=artById.get(state.art),[W,H]=frames[state.format],portrait=H>=W
    const empty=state.layout==='art',print=state.layout==='print',rail=state.layout==='rail'
    const margin=Math.min(W,H)*.065
    const v=state.view/100
    g=canvas.getContext('2d',{alpha:false})
    save()
    try{
      g.scale(canvas.width/W,canvas.height/H)
      rect(0,0,W,H,state.paper)
      const mark=()=>{line(margin,margin,W-margin,margin,state.ink,2);rect(margin,margin,Math.min(W*.27,238),9,state.accent)}
      let area=[0,0,W,H],title,caption,rows=3
      if(!empty){
        if(!rail)mark()
        if(rail){
          const high=H*(portrait?.66:.72)
          area=[0,0,W,high]
          rect(0,high,W,Math.round(H*.013),state.accent)
          title=[margin,high+H*.033,portrait?W-2*margin:W*.56,portrait?H*.19:H*.195]
          caption=portrait?[margin,H*.85,W-2*margin,H*.091]:[W*.65,high+H*.066,W*.30,H*.14]
          rows=portrait?2:1
        }else if(print){
          const start=margin*1.5,high=H*.59
          area=[margin,start,W-2*margin,high]
          title=[margin,H*.7,W-margin*2,H*.16]
          caption=[margin,H*.88,W-margin*2,H*.06]
          rows=1
        }else if(portrait){
          title=[margin,margin*1.44,W-2*margin,H*.233]
          area=[margin*.45,H*.34,W-margin*.9,H*.485]
          caption=[margin,H*.858,W-2*margin,H*.082]
          rows=2
        }else{
          title=[margin,H*.175,W*.405,H*.56]
          caption=[margin,H*.805,W*.393,H*.125]
          area=[W*.468,margin,W*.51,H-2*margin]
        }
      }
      const [x,y,width,height]=area
      const X=x+width/2,Y=y+height/2
      if(s.id){
        const w=Math.min(width,height*16/9),h=w*9/16
        const px=Math.max(320,Math.ceil(w*canvas.width/W/16)*16)
        const id=[s.key,px,s.key==='fold'?state.word:''].join('/')
        if(key!==id){
          plate=document.createElement('canvas')
          plate.width=px;plate.height=px*9/16
          paint=paintStudy(plate,s,state.word||'Lumen')
          key=id
        }
        paint(t,v,moving)
        if(!empty&&!rail){
          const offset=Math.min(w,h)*.036
          rect(X-w/2+offset,Y-h/2+offset,w,h,state.accent)
        }
        if(rail && s.key==='print' && width/height>16/9){
          // The bird is full bleed. Keep the fish at the bottom of the crop.
          const sourceHeight=plate.width*height/width
          g.drawImage(plate,0,plate.height-sourceHeight,plate.width,sourceHeight,x,y,width,height)
        }else g.drawImage(plate,X-w/2,Y-h/2,w,h)
      }else{
        paint=null;plate=null;key=null
        save();g.translate(X,Y)
        const scale=Math.min(width,height)/1000
        g.scale(scale,scale)
        changeDrawing(s.key,t,v,state)
        restore()
      }
      if(!empty){
        typeset(state.title,title,faces[state.font],print?185:Math.min(W*.19,288),rows,state.ink,t)
        typeset(state.caption,caption,['500','Geist',-.017],portrait?39:37,2,state.ink)
      }
    }finally{restore()}
  }
}
