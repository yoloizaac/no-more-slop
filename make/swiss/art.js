// Seven sheets, drawn up to the step the viewer has reached.
const swissArt=(()=>{
  const {W,H,layer,block,column,rule,disc,register,rings,mix,field,tone,stamp,cover,grain,barcode}=press
  const M=56
  const fill=(c,col)=>{c.fillStyle=col;c.fillRect(0,0,W,H)}
  const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)}

  function pressNight({c,s,n,tex}){
    const [paper,ink,red]=s.colours,[title,list,note,kana,number,year]=s.text
    const a=s.angle*Math.PI/180,nx=Math.sin(a),ny=Math.cos(a),span=W*nx+H*ny,e=s.edge/100,k=s.soft/50
    if(n<7){
      fill(c,red)
      if(n>0){
        const y=x=>(e*span-x*nx)/ny
        c.fillStyle=ink;c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,y(W));c.lineTo(0,y(0));c.fill()
      }
    }else field(c,[[0,ink],[e-.16*k,ink],[e+.045*k,red],[e+.13*k,red],[Math.max(.98,e+.2*k),paper]],(x,y)=>(x*nx+y*ny)/span,.045+s.grain*.0006)
    if(n>1)block(c,kana,M-4,1052,{font:'kana',size:116,fill:ink,max:560})
    if(n>2)block(c,list,M,590,{size:35,lead:1.25,fill:paper,max:480})
    if(n>3)block(c,title,M,M+4,{font:'head',size:204,lead:.725,track:-.018,fill:paper,max:720})
    if(n>4)block(c,note,M,1204,{font:'bold',size:24,lead:1.38,fill:ink,max:560})
    if(n>5)block(c,number,W-M,M+6,{font:'bold',size:62,fill:paper,align:'right',max:200})
    if(n>7)grain(c,s.grain,tex)
    if(n>8){
      register(c,856,966,74,ink)
      block(c,year,782,1084,{font:'bold',size:29,fill:ink,max:160})
      rings(c,826,1208,48,red,ink)
    }
  }

  function blueHour({c,s,n,tex}){
    const [paper,ink,blue]=s.colours,[title,note,num,kanji,number]=s.text
    const e=s.edge/100,k=s.soft/50,at=x=>(x-M)/(W-2*M),x6=M+(W-2*M)/3
    if(n<6){
      fill(c,paper)
      if(n>1){c.fillStyle=blue;c.fillRect(M+(e+.16)*(W-2*M),0,W,H)}
    }else field(c,[[0,paper],[e-.06*k,paper],[e+.2*k,blue],[e+.3*k,blue],[Math.max(e+.4*k,.93),ink]],x=>at(x),.04+s.grain*.0006)
    if(n>0)block(c,num,M-6,M,{font:'tight',size:542,track:-.071,fill:ink,max:620})
    if(n>2){
      c.save();c.translate(W-M,H-196);c.rotate(-Math.PI/2)
      block(c,title,0,-132,{font:'head',size:192,track:-.015,fill:paper,max:H-260})
      c.restore()
    }
    if(n>3)block(c,note,M,540,{size:27,lead:1.32,fill:ink,max:420})
    if(n>4){
      const y=1226
      const col=x=>at(x)>e+.1*k&&n>5||n<6&&at(x)>e+.16?paper:ink
      for(let i=0;i<=18;i++){
        const x=M+(W-2*M)*i/18,big=i%6===0
        rule(c,x,y-(big?38:14),x,y,col(x),big?2.6:1.6)
        if(big)block(c,String(i),x,y+16,{font:'bold',size:24,fill:col(x),align:i===18?'right':i?'center':'left'})
      }
      ;['CIVIL','NAUTICAL','ASTRONOMICAL'].forEach((t,i)=>{
        const x=M+(W-2*M)*(i+.5)/3
        block(c,t,x,y-36,{size:18,fill:col(x),align:'center'})
      })
    }
    if(n>6)block(c,kanji,M-4,972,{font:'kana',size:150,fill:ink,max:420})
    if(n>7){
      grain(c,s.grain,tex)
      rule(c,x6,0,x6,1226,ink,1.4);register(c,x6,820,58,ink)
      block(c,number,W-M,M+6,{font:'bold',size:62,fill:paper,align:'right',max:200})
    }
  }

  function highGround({c,s,n,img,tex}){
    const [paper,ink,red]=s.colours,[title,list,credit,kanji,number]=s.text
    const cut=!s.custom,fade=s.edge/100*H
    fill(c,paper)
    const sx=602,sy=486,r=s.sun
    const sun=()=>{
      if(n<6){disc(c,sx,sy,r,{fill:red});return}
      stamp(c,tone(c,g=>disc(g,sx,sy,r,{fill:'#fff'}),red,red,(v,a,z,x,y,o)=>{o[1]=a*(1-smooth(-.02,.98,(y-sy+r*.12)/(r*1.12)+z*.2))}))
    }
    if(n>2&&cut)sun()
    if(n>0){
      const [x,y,w,h]=cut?(()=>{
        const k=.7*s.crop[2]/146
        return [sx-20-870*k+(39-s.crop[0])*9,566-218*k+(50-s.crop[1])*7,img.naturalWidth*k,img.naturalHeight*k]
      })():cover(img,s,0,430,W,690)
      stamp(c,tone(c,g=>{
        g.beginPath();g.rect(0,cut?0:430,W,cut?H:690);g.clip();g.drawImage(img,x,y,w,h)
      },ink,mix(paper,'#ffffff',.35),(v,a,z,px,py,o)=>{
        o[0]=n<2?v:smooth(.3,.62,v+z*.1)
        if(n>5)o[1]=a*(1-smooth(.02,.86,(py-fade+190)/250+z*.26))
      }))
      if(n>2&&!cut){c.save();c.globalCompositeOperation='multiply';sun();c.restore()}
    }
    if(n>3){c.save();c.globalCompositeOperation='multiply';block(c,title,M,M+4,{font:'head',size:204,lead:.725,track:-.018,fill:ink,max:760});c.restore()}
    if(n>4)column(c,kanji,W-M-104,M+4,{size:104,fill:ink})
    if(n>6)block(c,list,M,1056,{size:35,lead:1.25,fill:ink,max:430})
    if(n>7){
      grain(c,s.grain,tex)
      block(c,credit,430,1056,{font:'bold',size:21,lead:1.38,fill:ink,max:330})
      if(cut){
        const k=.7*s.crop[2]/146
        register(c,sx-20+(39-s.crop[0])*9-24*k,566+(50-s.crop[1])*7,62,ink)
      }
      block(c,number,W-M,1056,{font:'bold',size:62,fill:ink,align:'right',max:180})
      c.fillStyle=red;c.beginPath();c.moveTo(W-M,1230);c.lineTo(W-M-44,1230);c.lineTo(W-M-22,1190);c.fill()
    }
  }

  function wildForms({c,s,n,img,tex}){
    const [light,ink,accent]=s.colours,[title,facts,note,kanji,number]=s.text
    const mid=s.edge/100
    const [x,y,w,h]=s.custom||n<2?cover(img,s,0,0,W,H):(()=>{
      const w=1120*s.crop[2]/134,h=w*img.naturalHeight/img.naturalWidth
      return [612-w*.478+(42-s.crop[0])*9,398-h*.033+(46-s.crop[1])*9,w,h]
    })()
    fill(c,n?ink:light)
    stamp(c,tone(c,g=>g.drawImage(img,x,y,w,h),ink,light,(v,a,z,px,py,o)=>{
      const t=n?1-v:v
      o[0]=n<2?t:Math.pow(smooth(.07+mid*.12,1.02-mid*.24,t+z*.045*(t>.1?1:.4)),.94)
    }))
    if(n>2){
      c.save();c.globalCompositeOperation='difference'
      block(c,title,M,M+4,{font:'head',size:204,lead:.725,track:-.018,fill:light,max:760});c.restore()
    }
    if(n>3)column(c,kanji,W-M-116,146,{size:116,fill:light})
    if(n>4){
      const h=31.2*(press.rows(facts).length+press.rows(note).length-2)+127,top=H-M-h
      c.fillStyle=ink;c.fillRect(M,top,318,h)
      c.strokeStyle=light;c.lineWidth=1.8;c.strokeRect(M,top,318,h)
      const {bottom}=block(c,facts,M+20,top+24,{size:22,lead:1.42,fill:light,max:278})
      rule(c,M,bottom+24,M+318,bottom+24,light,1.8)
      block(c,note,M+20,bottom+48,{font:'bold',size:22,lead:1.42,fill:light,max:278})
    }
    if(n>5){
      grain(c,s.grain,tex)
      block(c,number,W-M,M+6,{font:'bold',size:62,fill:light,align:'right',max:200})
      register(c,s.custom?W-M-58:x+w*.481,s.custom?430:y+h*.033,46,accent)
    }
  }

  function signal({c,s,n,tex}){
    const [paper,ink,red]=s.colours,[title,list,kanji,code,number]=s.text
    const strip=806
    if(n<4)fill(c,ink)
    else{
      const gx=strip*s.across/100,gy=H*s.down/100,r=250+s.size*6.2
      field(c,[[0,paper],[.1,mix(paper,'#ff9a3c',.55)],[.26,mix(red,'#ff8a2a',.4)],[.44,red],[.68,mix(red,ink,.72)],[1,ink]],(x,y)=>{
        const u=(x-gx)*.88+(y-gy)*.36,v=(y-gy)*.93-(x-gx)*.34
        const d=Math.sqrt(u*u*1.5+v*v*.62)/r
        return d+.05*Math.sin(v/r*5.2+u/r*2.4)
      },.05+s.grain*.00085)
    }
    if(n>1){
      const g=layer(c.canvas.width,c.canvas.height)
      if(n<3){g.fillStyle=mix(paper,'#d9d6d0',.7);g.fillRect(0,0,g.canvas.width,g.canvas.height)}
      else field(g,[[0,'#dcdad5'],[.24,'#96948f'],[.46,'#c4c1bb'],[.74,'#35332f'],[1,'#0f0e0d']],(x,y)=>y/H*.98+.03*Math.sin(x*.05),.04+s.grain*.0006)
      const k=c.canvas.width/W
      c.drawImage(g.canvas,strip*k,0,(W-strip)*k,c.canvas.height,strip,0,W-strip,H)
    }
    if(n>0)block(c,title,M,M+4,{font:'head',size:204,lead:.725,track:-.018,fill:paper,max:strip-M-20})
    if(n>4){
      column(c,kanji,strip+(W-strip-104)/2,1052,{size:104,fill:paper})
      block(c,list,M,1000,{size:27,lead:1.34,fill:paper,max:460})
    }
    if(n>5){
      c.fillStyle=paper;c.fillRect(M,1144,510,133)
      block(c,barcode(c,code,M,1168,510,64,ink,paper),M+23,1246,{font:'bold',size:20,fill:ink,track:.06,max:464})
    }
    if(n>6){
      grain(c,s.grain,tex)
      block(c,number,W-M,M+6,{font:'bold',size:62,fill:ink,align:'right',max:130})
      register(c,(strip+W)/2,250,52,ink)
    }
  }

  function secondThoughts({c,s,n,img,tex}){
    const [paper,ink,green]=s.colours,[title,list,note,kanji,number]=s.text,k=s.soft/50
    if(n<4)fill(c,paper)
    else field(c,[[0,green],[.2,green],[.2+.52*k,paper],[1,paper]],(x,y)=>Math.hypot(x*.86,(H-y)*.62)/980,.05+s.grain*.0007)
    if(n>0){
      const box=[150,268,800,H-268]
      const place=s.custom?cover(img,s,...box):(()=>{
        const w=800*s.crop[2]/100
        return [150+(50-s.crop[0])*8,268+(38-s.crop[1])*9,w,w*img.naturalHeight/img.naturalWidth]
      })()
      const head=tone(c,g=>{
        if(s.custom){g.beginPath();g.rect(...box);g.clip()}
        g.drawImage(img,...place)
      },ink,'#fbfaf6',(v,a,z,x,y,o)=>{o[0]=smooth(.04,.93,v+z*.05)})
      const cuts=[0,392,470,640,742,880,1040,H],move=[-.4,.95,0,-.62,.5,-1,.7],q=c.canvas.width/W
      for(let i=0;i<7;i++){
        const y0=cuts[i],h=cuts[i+1]-y0,dx=n>2?move[i]*s.shift*2.4:0,gap=n===2?3:0
        c.drawImage(head,0,y0*q,c.canvas.width,(h-gap)*q,dx,y0,W,h-gap)
      }
    }
    if(n>4){c.save();c.globalCompositeOperation='multiply';block(c,title,M,M+4,{font:'head',size:204,lead:.725,track:-.018,fill:ink,max:W-2*M-150});c.restore()}
    if(n>5)block(c,kanji,M-3,1062,{font:'kana',size:94,fill:ink,max:380})
    if(n>6){
      block(c,list,M,1180,{size:25,lead:1.36,fill:ink,max:420})
      grain(c,s.grain,tex)
      block(c,number,W-M,M+6,{font:'bold',size:62,fill:ink,align:'right',max:140})
      block(c,note,M,392,{font:'bold',size:21,lead:1.38,fill:ink,max:200})
      register(c,W-M-58,212,58,ink)
    }
  }

  function lookTwice({c,s,n,img,tex}){
    const [paper,ink,red]=s.colours,[title,facts,kanji,number]=s.text
    const y0=446,h0=705
    fill(c,paper)
    if(n>0){
      const [x,y,w,h]=cover(img,s,0,y0,W,h0),mid=.38+s.edge/100*.3
      stamp(c,tone(c,g=>{g.beginPath();g.rect(0,y0,W,h0);g.clip();g.drawImage(img,x,y,w,h)},ink,paper,(v,a,z,px,py,o)=>{
        o[0]=n<2?v:smooth(mid-.06,mid+.06,v+z*.035)
        if(n>2)o[1]=a*smooth(.16,.84,Math.min((py-y0)/230,(y0+h0-py)/200)+z*.24)
      }))
    }
    if(n>3)block(c,title,M-6,M-2,{font:'head',size:262,lead:.725,track:-.02,fill:ink,max:W-2*M-140})
    if(n>4)column(c,kanji,W-M-98,M+4,{size:98,fill:ink})
    if(n>5)block(c,facts,M,1176,{size:25,lead:1.36,fill:ink,max:560})
    if(n>6){
      grain(c,s.grain,tex)
      block(c,number,W-M,1176,{font:'bold',size:62,fill:ink,align:'right',max:180})
      const [x,y,w,h]=cover(img,s,0,y0,W,h0)
      register(c,s.custom?500:x+w*.2385,s.custom?y0+h0/2:y+h*.5165,86,red)
    }
  }

  const sheets={'press-night':pressNight,'blue-hour':blueHour,'high-ground':highGround,'wild-forms':wildForms,signal,'second-thoughts':secondThoughts,'look-twice':lookTwice}
  function draw(c,d,s,img,n,tex){
    c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0)
    c.imageSmoothingQuality='high'
    sheets[d.id]({c,s,n,img,tex})
  }
  return {draw}
})()
