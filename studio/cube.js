// 27 rigid cells share a camera. Transform the axes with the centre of
// each cell so the printed face never slides when a layer turns.
const puzzle = (() => {
  const {sin,cos,PI}=Math
  const colours=['#ff453c','#ffc73e','#a590ff','#62d5eb','#fa65aa','#ffecaa','#50d1a4','#f58547','#edeee4']
  const motifs=['record','book','plant','cap','heart','camera','coin','pad','slate','board','cat','cash']
  const axes=[[1,0,0],[0,1,0],[0,0,1]]
  const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
  const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s]
  const inv=a=>a.map(n=>-n)
  function rotation(yaw,pitch,roll) {
    const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch),cz=cos(roll),sz=sin(roll)
    return ([x,y,z])=>{
      const u=x*cy+z*sy,v=z*cy-x*sy,h=y*cx-v*sx
      return [u*cz-h*sz,u*sz+h*cz,y*sx+v*cx]
    }
  }
  const faces=[[0,1,2],[2,1,-1],[-3,1,0],[0,2,-2],[0,-3,1],[-1,1,-3]]
  // Negative axis indices use -1 for -X, -2 for -Y, -3 for -Z.
  function paint(ctx,cells,camera){
    const {distance,scale}=camera
    const eye=[0,0,distance]
    function project([x,y,z]){
      const k=scale*distance/(distance-z)
      return [x*k,y*k]
    }
    function quad(points,colour){
      ctx.beginPath()
      for(const p of points)ctx.lineTo(...p)
      ctx.closePath()
      ctx.fillStyle=colour
      ctx.fill()
    }
    const light=[-.42,-.48,.79]
    for (const cell of cells)cell.depth=dot3(cell.pos,cell.pos)-2*distance*cell.pos[2]
    cells.sort((a,b)=>b.depth-a.depth)
    for(const {pos,basis,radius,style} of cells){
      const axis=i=>i>=0?basis[i]:inv(basis[-i-1])
      const toward=add(eye,pos,-1)
      for(let i=0;i<6;i++){
        const [ix,iy,iz]=faces[i]
        const n=axis(iz)
        if(dot3(n,toward)<radius+.002)continue
        const ux=axis(ix),uy=axis(iy)
        const centre=add(pos,n,radius)
        const point=(x,y)=>project(add(add(centre,ux,x*radius),uy,y*radius))
        const corners=[point(-1,-1),point(1,-1),point(1,1),point(-1,1)]
        const {base,icon,letter}=style(i)
        quad(corners,'#16172a')
        const inset=[point(-.97,-.97),point(.97,-.97),point(.97,.97),point(-.97,.97)]
        quad(inset,base)
        ctx.save();ctx.clip()
        const o=project(centre),u=point(.5,0),v=point(0,.5)
        ctx.save()
        ctx.transform(2*(u[0]-o[0]),2*(u[1]-o[1]),2*(v[0]-o[0]),2*(v[1]-o[1]),o[0],o[1])
        if(letter){
          ctx.font='650 1.3px Geist, sans-serif';ctx.textAlign='center'
          ctx.textBaseline='middle'
          ctx.fillStyle=base==='#243ec5'?'#fff6e3':'#181824'
          ctx.scale(1/100,1/100);ctx.font='660 129px Geist,sans-serif'
          ctx.fillText(letter,0,6)
        }else if(icon){
          ctx.imageSmoothingEnabled=false
          ctx.drawImage(icons[icon],-.775,-.775,1.55,1.55)
        }
        ctx.restore()
        const luminance=dot3(n,light)
        quad(corners,'rgba(12,7,40,'+Math.max(0,.33-.43*luminance)+')')
        quad([inset[0],inset[1],point(.97,-.91),point(-.97,-.91)],'#ffffff54')
        quad([inset[1],inset[2],point(.92,.97),point(.92,-.97)],'#15113022')
        ctx.restore()
      }
    }
  }
  function cluster(ctx,{size=220,yaw=-.5,pitch=-.36,roll=0,twist=0,spread=0,spin=0,focal=9,accent,ink}) {
    const world=rotation(yaw,pitch,roll)
    const cells=[]
    for(let y=-1;y<=1;y++){
      const layer=rotation(y*twist,0,0)
      for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++){
        const id=x+1+3*(y+1)+9*(1-z)
        const direction=(id+3)*2.399963
        const jitter=[sin(direction),cos(1.7*direction),sin(1.31*direction)]
        const position=layer([x,y,z]).map((v,j)=>v*(1+spread*(1.25+.5*cos(id)))+jitter[j]*spread*.88)
        const pos=world(position)
        const local=rotation(jitter[1]*spin,jitter[2]*spin,jitter[0]*spin)
        const basis=axes.map(axis=>world(layer(local(axis))))
        cells.push({pos,basis,radius:.495,style:face=>{
          const seed=(id+face*7)
          const motif=motifs[(id+face*5)%motifs.length]
          return {base:accent && seed%6===5 ? accent : ink && seed%6===3 ? ink : colours[(seed*5+Math.floor(seed/3))%9],icon:motif}
        }})
      }
    }
    paint(ctx,cells,{distance:focal,scale:size})
  }
  function block(ctx,base,icon,letter,yaw,pitch,roll,size){
    const turn=rotation(yaw,pitch,roll)
    paint(ctx,[{pos:[0,0,0],basis:axes.map(turn),radius:.49,style:face=>({
      base:face===0?base:colours[(face*2+letter.charCodeAt(0))%colours.length],
      icon:face===0?null:icon,letter:face===0?letter:null
    })}],{distance:6,scale:size})
  }
  return {cluster,block}
})()
