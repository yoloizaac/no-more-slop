// Step 1 shows two sources, step 2 traces what they share, step 3 is the poster.
// Each poster keeps its pictures in one image. The numbers below are places in it.
const pairArt=(()=>{
  const {W,H,layer,block,column,rule,disc,mix,rgb,tone,stamp,grain,rows,setFace}=press
  const M=56,RED='#e8391f'
  const fill=(c,col)=>{c.fillStyle=col;c.fillRect(0,0,W,H)}
  const inBox=(c,[x,y,w,h],paint)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);paint(c,w,h);c.restore()}
  function path(c,d,col,width){
    c.save();c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(d));c.restore()
  }

  const wires=[170,359,549,738,924,1109,1288]

  // ---- Steps 1 and 2: the two sources, one above the other
  const A=[M,98,W-2*M,530],B=[M,702,W-2*M,530]
  function board(c,d,n,img){
    fill(c,'#f1ece1')
    const [a,b,marks]=boards[d.id]
    ;[[a,A,0],[b,B,1]].forEach(([paint,box,i])=>{
      inBox(c,box,(g,w,h)=>{paint(g,img,w,h);if(n){g.globalAlpha=.3;g.fillStyle='#f1ece1';g.fillRect(0,0,w,h)}})
      block(c,d.pair[i][0],M,box[1]-38,{font:'bold',size:24,fill:'#14120f',max:430})
      block(c,d.pair[i][1],W-M,box[1]-35,{size:19,fill:'#14120f',align:'right',max:430})
    })
    if(!n)return
    ;[A,B].forEach((box,i)=>inBox(c,box,g=>marks[i](g)))
    block(c,d.shared,M,1264,{font:'bold',size:29,fill:RED,max:W-2*M})
  }
  const ring=(x,y,r)=>c=>{
    disc(c,x,y,r,{stroke:RED,width:6})
    for(const t of [-.34,0,.34]){
      const a=Math.PI*1.22+t,p=r+20,q=r+58
      rule(c,x+Math.cos(a)*p,y+Math.sin(a)*p,x+Math.cos(a)*q,y+Math.sin(a)*q,RED,6)
    }
  }
  const boards={
    maansteen:[
      (c,img,w,h)=>{c.fillStyle='#0c0e0d';c.fillRect(0,0,w,h);c.drawImage(img,250,470,1400,835,0,0,w,h)},
      (c,img,w,h)=>{c.fillStyle='#050505';c.fillRect(0,0,w,h);c.drawImage(img,1700,0,900,900,(w-450)/2,(h-450)/2,450,450)},
      [ring((1064-250)*888/1400,(1108-470)*888/1400,33),ring(444,265,229)]
    ],
    yudachi:[
      (c,img,w,h)=>c.drawImage(img,0,1130,1697,1013,0,0,w,h),
      (c,img,w,h)=>{
        c.fillStyle='#f8f6f0';c.fillRect(0,0,w,h);c.fillStyle='#111'
        for(let i=0;i<16;i++)c.fillRect(40+i*51.6,0,3+i*2.35,342)
        block(c,'linie',36,374,{font:'sans',size:176,track:-.05,fill:'#111'})
      },
      [c=>{for(let i=0;i<19;i++)rule(c,i*50+34,-10,i*50,540,RED,4)},c=>{for(let i=0;i<16;i++)rule(c,41.5+i*51.6+i*1.17,0,41.5+i*51.6+i*1.17,342,RED,4)}]
    ],
    cherry:[
      (c,img,w,h)=>{
        c.fillStyle='#e6d8ba';c.fillRect(0,0,w,h);rule(c,30,30,w-30,30,'#1b1512',5);rule(c,30,h-30,w-30,h-30,'#1b1512',5)
        word(c,'cry',50,350,478,{fill:'#1b1512'})
      },
      (c,img,w,h)=>{c.fillStyle='#fef8e1';c.fillRect(0,0,w,h);c.drawImage(img,330,740,1184,707,0,0,w,h)},
      [c=>{for(const b of balls('cry',50,350,478)){path(c,b.hair,RED,6);disc(c,b.x,b.y,b.r+3,{stroke:RED,width:6})}},
        c=>{
          c.scale(.75,.75);c.translate(-330,-740)
          for(const [x,y,r,d] of [[844,1040,131,'M850 960C842 860 862 780 893 690C926 600 912 548 868 545'],[668,1226,127,'M675 1160C680 1010 722 930 800 880C842 850 846 800 816 772'],[878,1350,137,'M850 1240L824 1168']]){
            disc(c,x,y,r,{stroke:RED,width:8});path(c,d,RED,8)
          }
        }]
    ],
    'two-thousandth':[
      (c,img,w,h)=>{c.drawImage(img,20,24,1310,782,0,0,w,h);c.drawImage(img,1369,24,1310,782,0,0,w,h)},
      hud,
      [c=>{for(const x of wires)rule(c,(x-20)*888/1310,12,(x-20)*888/1310,505,RED,5)},c=>{for(let i=0;i<8;i++)rule(c,64+i*108.6,60,64+i*108.6,430,RED,5)}]
    ]
  }
  function hud(c,img,w,h){
    c.fillStyle='#0a1f3c';c.fillRect(0,0,w,h)
    const ice='#d5ecff'
    for(let i=0;i<8;i++){const x=64+i*108.6;rule(c,x,60,x,430,ice,1.6);block(c,String(i*5),x,452,{size:20,fill:ice,align:'center'})}
    for(let i=0;i<=35;i++){const x=64+i*21.72;rule(c,x,430,x,i%5?420:408,ice,1.6)}
    rule(c,64,430,824.2,430,ice,2.4)
    disc(c,444,246,92,{stroke:ice,width:2.4});disc(c,444,246,5,{fill:ice})
    rule(c,316,246,404,246,ice,2.4);rule(c,484,246,572,246,ice,2.4);rule(c,444,118,444,206,ice,2.4)
    c.beginPath();c.arc(444,246,126,-.62,.62);c.strokeStyle=ice;c.lineWidth=7;c.stroke()
  }

  // ---- The Moon for a pearl
  function maansteen({c,s,img,tex}){
    const [paper,ink,accent]=s.colours,[title,meaning,painting,moon]=s.text
    fill(c,ink)
    const w=1180,h=w*1990/1700,x=-6,y=H-h+34,r=66+s.moon*1.5,cx=x+w*.628,cy=y+h*.513+r
    c.drawImage(img,0,0,1700,1990,x,y,w,h)
    const glow=c.createRadialGradient(cx,cy,r*.7,cx,cy,r*2.1)
    glow.addColorStop(0,'rgba(226,232,240,.34)');glow.addColorStop(1,'rgba(226,232,240,0)')
    c.save();c.globalCompositeOperation='screen';c.fillStyle=glow;c.fillRect(0,0,W,H);c.restore()
    c.drawImage(img,1700,0,900,900,cx-r,cy-r,r*2,r*2)
    block(c,title,M,M+4,{font:'head',size:236,lead:.725,track:-.018,fill:paper,max:W-2*M})
    block(c,meaning,W-M,M+6,{font:'bold',size:24,lead:1.36,fill:accent,align:'right',max:260})
    block(c,painting,M,1120,{size:20,lead:1.42,fill:paper,max:330})
    block(c,moon,M,1216,{size:20,lead:1.42,fill:paper,max:330})
    grain(c,s.grain,tex)
  }

  // ---- Rain that spells a word
  function yudachi({c,s,img,tex}){
    const [paper,ink,red]=s.colours,[title,label,kanji]=s.text
    const top=622,k=W/1664,sy=2616-(H-top)/k,lean=-.062,pitch=8.4
    fill(c,paper)
    c.drawImage(img,20,sy,1664,2616-sy,0,top,W,H-top)
    const w=c.canvas.width,h=c.canvas.height,g=layer(w,h),lines=rows(title).length
    g.setTransform(c.getTransform())
    block(g,title,M-4,lines>1?104:180,{font:'tight',size:Math.min(420,1150/lines),lead:.735,track:-.012,fill:'#000',max:W-2*M+8})
    const foot=g.getImageData(0,Math.round((top-4)*h/H),w,1).data
    const thin=1.1,thick=pitch*s.rain/100
    let seed=1857
    const rnd=()=>(seed=(Math.imul(seed,48271)>>>0)%2147483647)/2147483647
    // Fine lines everywhere, heavy ones only inside the letters.
    g.globalCompositeOperation='source-in';g.fillStyle=ink;g.beginPath();c.fillStyle=ink
    for(let x=-4;x<W+110;x+=pitch){
      const at=y=>x+y*lean,slab=(p,y0,y1,a,b)=>{p.moveTo(at(y0)-a/2,y0);p.lineTo(at(y0)+a/2,y0);p.lineTo(at(y1)+b/2,y1);p.lineTo(at(y1)-b/2,y1);p.closePath()}
      slab(g,0,top,thick,thick)
      const wet=foot[Math.round(at(top)*w/W)*4+3]>127
      c.beginPath();slab(c,0,top,thin,thin)
      slab(c,top,top+(wet?90+rnd()*230:60+rnd()*rnd()*620),wet?thick:thin,0);c.fill()
    }
    g.fill()
    c.save();c.beginPath();c.rect(0,0,W,top);c.clip();c.drawImage(g.canvas,0,0,W,H);c.restore()
    // The label copies the one on the print: a red slip beside a pale panel.
    const lx=W-M-88,ly=M,tall=Math.max(rows(label).length*30+32,[...kanji].length*76+36)
    c.fillStyle=paper;c.fillRect(lx-262,ly,262,tall);c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(lx-262,ly,262,tall)
    c.fillStyle=red;c.fillRect(lx,ly,88,tall);c.strokeRect(lx,ly,88,tall)
    column(c,kanji,lx+8,ly+(tall-76*[...kanji].length+4)/2,{size:72,fill:paper})
    block(c,label,lx-242,ly+24,{font:'bold',size:20,lead:1.5,fill:ink,max:226})
    grain(c,s.grain,tex)
  }

  // ---- Letters that grow cherries
  // The shipped Bodoni weight, 2000 units to the em: the ball's centre and radius, the
  // hairline that carries it, the stalk that replaces that hairline, and what to cut away.
  const terminals={
    c:[801,655,191,[[620,936],[780,934],[960,850],[990,690]],[[588,925],[690,1000],[806,990],[806,852]],[606,420,500,560]],
    r:[834,680,201,[[515,500],[520,800],[640,938],[790,938],[930,938],[1030,850],[1035,690]],[[508,600],[512,850],[600,1000],[720,1000],[800,1000],[838,970],[838,882]],[519,20,560,960]],
    y:[298,-328,189,[[648,-40],[600,-150],[540,-280],[480,-405]],[[612,16],[540,72],[330,70],[302,-130]],[-60,-560,1000,506]],
    f:[851,1257,186],j:[374,1313,208],2:[332,1049,226],3:[311,1187,198],5:[212,310,215],'?':[321,1126,198]
  }
  // Three painted cherries: centre, half width, half height, and where the stalk goes in.
  const fruit=[[843,1040,139,129,850,926],[458,1791,144,129,459,1682],[362,2190,137,131,362,2074]]
  function balls(text,x,base,size){
    setFace(press.scratch||(press.scratch=layer(8,8)),'didone',size,-.012)
    const g=press.scratch,k=size/2000,out=[]
    ;[...text].forEach((ch,i)=>{
      const t=terminals[ch]
      if(!t)return
      const ox=x+g.measureText(text.slice(0,i+1)).width-g.measureText(ch).width,p=([a,b])=>(ox+a*k).toFixed(1)+' '+(base-b*k).toFixed(1)
      const curve=v=>v?'M'+p(v[0])+'C'+v.slice(1).map(p).join(' '):''
      out.push({x:ox+t[0]*k,y:base-t[1]*k,r:t[2]*k,hair:curve(t[3]),stalk:curve(t[4]),cut:t[5]&&[ox+t[5][0]*k,base-(t[5][1]+t[5][3])*k,t[5][2]*k,t[5][3]*k]})
    })
    return out
  }
  function word(c,text,x,base,size,{fill}){
    c.save();setFace(c,'didone',size,-.012)
    c.fillStyle=c.strokeStyle=fill;c.lineWidth=size*.0055;c.lineJoin='round'
    c.fillText(text,x,base);c.strokeText(text,x,base);c.restore()
  }
  function cherry({c,s,img,tex}){
    const [ground,ink,green]=s.colours,[text,facts,credit,variety]=s.text
    fill(c,ground)
    const k=.6,px=W-1545*k+64,py=-62
    c.drawImage(img,px,py,1545*k,2370*k)
    const list=rows(text),longest=Math.max(...list.map(row=>{setFace(c,'didone',1000,-.012);return c.measureText(row).width}))
    const size=Math.min(548,900000/longest,900/list.length*1.24),x=M-20
    const g=layer(c.canvas.width,c.canvas.height),grown=[]
    g.setTransform(c.getTransform())
    list.forEach((row,i)=>{
      const base=692+i*size*.79
      word(g,row,x,base,size,{fill:ink})
      for(const b of balls(row,x,base,size)){if(b.cut)g.clearRect(...b.cut);grown.push(b)}
    })
    c.drawImage(g.canvas,0,0,W,H)
    grown.forEach((b,i)=>{
      const [fx,fy,rx,ry,sx,sy]=fruit[i%3],q=b.r*s.fruit/100*1.14/ry,dx=b.x-(fx-(fx-sx)*.6)*q,dy=b.y-fy*q
      for(const [col,wide] of [[mix(green,'#000000',.55),9.4],[green,7],[mix(green,'#fff08a',.6),2.6]])path(c,b.stalk,col,wide)
      c.save();c.beginPath();c.ellipse(dx+fx*q,dy+fy*q,rx*q,ry*q,0,0,Math.PI*2);c.clip();c.drawImage(img,dx,dy,1545*q,2370*q);c.restore()
    })
    // One of the painted cherries hangs in front of the type.
    c.save();c.beginPath();c.ellipse(px+878*k,py+1350*k,143*k,141*k,0,0,Math.PI*2);c.clip();c.drawImage(img,px,py,1545*k,2370*k);c.restore()
    block(c,credit,M,M,{font:'bold',size:20,lead:1.42,fill:ink,max:190})
    block(c,variety,M,1198,{font:'didone',size:34,fill:ink,max:206})
    block(c,facts,M,1238,{font:'bold',size:20,lead:1.42,fill:ink,max:190})
    grain(c,s.grain,tex)
  }

  // ---- A picture that measures itself
  // Average each row over the distance moved while the shutter was open.
  function smear(c,paint,far,ink){
    const [r,g,b]=rgb(ink)
    const w=c.canvas.width,h=c.canvas.height,l=layer(w,h),n=Math.max(1,Math.round(far*w/W)),half=n>>1
    l.setTransform(c.getTransform());paint(l)
    const px=l.getImageData(0,0,w,h),d=px.data,sum=new Float64Array(w+1)
    for(let y=0;y<h;y++){
      const o=y*w*4
      for(let x=0;x<w;x++)sum[x+1]=sum[x]+d[o+x*4+3]
      for(let x=0;x<w;x++){
        const p=o+x*4,a=Math.max(0,x-half),z=Math.min(w,x-half+n)
        d[p]=r;d[p+1]=g;d[p+2]=b;d[p+3]=(sum[Math.max(a,z)]-sum[a])/n
      }
    }
    l.setTransform(1,0,0,1,0,0);l.putImageData(px,0,0)
    return l.canvas
  }
  function twoThousandth({c,s,img,tex}){
    const [sheet,ink,red]=s.colours,[title,line,subject,credit]=s.text
    const k=.81,ox=-75,oy=122,sy=26,grid=wires.map(x=>ox+x*k)
    fill(c,sheet)
    // Keep the wires, numbers and dirt. Let the grey of the photograph go.
    stamp(c,tone(c,g=>g.drawImage(img,0,sy,1349,826,ox,oy,1349*k,826*k),ink,ink,(v,a,z,x,y,o)=>{
      o[1]=(1-Math.min(1,Math.max(0,(v-.12)/.46)))*Math.min(1,(oy+826*k-y)/70)
    }))
    // The mare ran a mile in 1:40, which is 633.6 inches a second.
    const part=/1\s*\/\s*(\d+)/.exec(title),inch=633.6/(part?Math.max(1,+part[1]):2000),blur=Math.min(560,inch*188*k/27)
    stamp(c,smear(c,g=>g.drawImage(img,1349,sy,1349,832,ox,oy,1349*k,832*k),blur,ink))
    for(const x of grid)rule(c,x,oy+16*k,x,1112,ink,1.3)
    const x0=grid[0],x1=grid[6]
    block(c,title,x0-6,826,{font:'tight',size:404,track:-.02,fill:ink,max:x1-x0+8})
    block(c,line,x0,1134,{font:'bold',size:30,fill:ink,max:x1-x0})
    block(c,subject,x0+12,M,{font:'bold',size:20,lead:1.3,fill:ink,max:290})
    block(c,credit,grid[5]+12,M,{size:20,lead:1.3,fill:ink,max:140})
    // Readings, all taken off the photograph.
    const tag=(str,x,y)=>{
      setFace(c,'bold',21,0);const w=c.measureText(str).width+20
      c.fillStyle=red;c.fillRect(x-w/2,y-17,w,34);block(c,str,x,y-7.4,{font:'bold',size:21,fill:sheet,align:'center'})
    }
    const span=(a,b,y)=>{rule(c,a,y,b,y,red,3.4);rule(c,a,y-13,a,y+13,red,3.4);rule(c,b,y-13,b,y+13,red,3.4)}
    span(grid[1],grid[2],330);tag('27 IN',(grid[1]+grid[2])/2,330)
    const hoof=oy+(682-sy)*k,ground=oy+(769-sy)*k,hx=664
    rule(c,ox+805*k,hoof,hx+16,hoof,red,3.4);rule(c,hx,hoof,hx,ground,red,3.4);rule(c,hx-16,ground,hx+16,ground,red,3.4)
    tag('13 IN',hx,(hoof+ground)/2)
    const nose=ox+1127*k,ny=oy+(330-sy)*k
    span(nose+16,nose+16+Math.max(4,inch*188*k/27),ny);tag('MOVED '+(inch<10?inch.toFixed(1):Math.round(inch))+' IN',nose+42,ny+40)
    // The strip: eleven frames, about 1/25 second apart.
    const cell=(x1-x0)/11
    c.drawImage(img,0,878,2698,156,x0,1190,x1-x0,(x1-x0)*156/2698)
    for(let i=0;i<11;i++)block(c,String(i+1),x0+cell*(i+.5),1258,{font:'bold',size:18,fill:i===2?red:ink,align:'center'})
    c.strokeStyle=red;c.lineWidth=3.4;c.strokeRect(x0+cell*2+2,1181,cell-4,100)
    grain(c,s.grain,tex)
  }

  const sheets={maansteen,yudachi,cherry,'two-thousandth':twoThousandth}
  function draw(c,d,s,img,n,tex){
    c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0)
    c.imageSmoothingQuality='high'
    if(n<2)board(c,d,n,img)
    else sheets[d.id]({c,s,img,tex})
  }
  return {draw}
})()
