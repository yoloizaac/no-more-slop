// Slide pictures drawn from the theme colours, at whatever shape the slide gives them.
const deckArt=(()=>{
  const names={
    'cup-one':'A hundred marks on one cup','cup-binned':'Six cups left standing','cup-day':'One cup, one day','cup-back':'Seventy-one cups standing',
    'cup-price':'What one cup earns','cup-ask':'A hundred cups, three jobs',
    'bars-all':'Thirteen weeks','bars-turn':'Before and after week 9','bars-cause':'One cause in colour','bars-next':'Two choices, same bars',
    'swing-guess':'Two balls, one guess','swing-weight':'Heavy and light in step','swing-length':'Long string, short string','swing-curve':'Length against time','swing-limit':'A small swing and a big one'
  }
  const between=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
  const ease=x=>1-Math.pow(1-between(x),3)
  // Each picture is complete at rest. Playing it rewinds for a moment, then runs it again.
  const again=(t,delay=0,length=.25)=>t<.14?1-ease(t/.12):ease((t-.18-delay)/length)
  const hop=(t,start,length)=>Math.sin(Math.PI*between((t-start)/length))
  function mix(a,b,n){
    const [p,q]=[a,b].map(s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)))
    return '#'+p.map((v,i)=>Math.round(v+(q[i]-v)*n).toString(16).padStart(2,'0')).join('')
  }

  // Cups stand on their base line. A fallen cup lies on its side in the same place.
  function shell(c){
    c.beginPath();c.moveTo(-.34,-.86);c.lineTo(.34,-.86);c.lineTo(.255,-.05);c.quadraticCurveTo(.25,0,.2,0)
    c.lineTo(-.2,0);c.quadraticCurveTo(-.25,0,-.255,-.05);c.closePath()
  }
  function lid(c,colour){
    c.fillStyle=colour
    c.beginPath();c.roundRect(-.4,-.93,.8,.11,.035);c.fill()
    c.beginPath();c.roundRect(-.32,-1.01,.64,.1,.035);c.fill()
  }
  function cup(c,x,y,h,body,band,{fall=0,turn=0,open=false,top=body}={}){
    c.save();c.translate(x-.5*h*fall,y-.37*h*fall);c.rotate(turn+fall*Math.PI/2);c.scale(h,h)
    shell(c);c.fillStyle=body;c.fill()
    if(band){
      c.beginPath();c.moveTo(-.317,-.64);c.lineTo(.317,-.64);c.lineTo(.281,-.29);c.lineTo(-.281,-.29);c.closePath()
      c.fillStyle=band;c.fill()
    }
    if(!open)lid(c,top)
    c.restore()
  }
  // A hundred cups fill twenty columns on a wide slide and ten on a square one.
  function grid(W,H,top=0,bottom=0){
    const cols=W/H>1.4?20:10,rows=100/cols,side=W>700?64:22
    const cw=(W-side*2)/cols,rh=Math.min((H-46-top-bottom)/rows,cw*1.5),h=Math.min(cw/1.12,rh*.82)
    const y=top+(H-top-bottom-rh*rows)/2
    return {cols,rows,cw,rh,h,side,y,at:i=>{const col=Math.floor(i/rows),row=i%rows;return [side+(col+.5)*cw,y+(row+1)*rh-(rh-h)/2]}}
  }
  function toppled(g,standing){
    const {c,t,W,H,ink,accent,paper}=g,plan=grid(W,H),lost=100-standing
    for(let i=0;i<100;i++){
      const [x,y]=plan.at(i),fall=i<lost?again(t,.4*i/lost,.1):0
      cup(c,x,y,plan.h,i<lost&&fall>.5?ink:accent,i<lost&&fall>.5?mix(ink,paper,.32):ink,{fall})
    }
  }

  // The same thirteen weeks appear on every slide of the review.
  const weeks=[18,17,19,18,20,19,21,20,12,10,9,9,8],queue=[11,10,11,11,12,11,13,12,4,3,2,2,1]
  function chart(g,first=1){
    const {c,W,H,size,ink}=g,side=W>700?64:26,step=(W-side*2)/13,wide=step*.76,floor=H-70,scale=(floor-88)/22
    const box=i=>side+i*step+(step-wide)/2
    c.fillStyle=ink;c.fillRect(side,floor,W-side*2,3)
    for(const i of [0,4,8,12]){
      const label='Week '+(i+first),end=i===12
      g.say(label,end?W-side:box(i),floor+14+size,{align:end?'right':'left'})
    }
    return {side,step,wide,floor,scale,box,
      key(x,y,colour,text,dashed){
        c.fillStyle=colour;c.fillRect(x,y-size*.74,size*.84,size*.84);g.say(text,x+size*1.2,y,{weight:600})
        if(dashed){c.strokeStyle=ink;c.lineWidth=2;c.setLineDash([4,4]);c.strokeRect(x,y-size*.74,size*.84,size*.84);c.setLineDash([])}
      },
      bar(i,n,colour,from=0){c.fillStyle=colour;c.fillRect(box(i),floor-(from+n)*scale,wide,n*scale)},
      count(i,n,colour,at=n){g.say(String(n),box(i)+wide/2,floor-at*scale-10,{align:'center',colour,weight:680})}}
  }

  const period=(metres,degrees=0)=>{
    const a=degrees*Math.PI/180
    return 2*Math.PI*Math.sqrt(metres/9.81)*(1+a*a/16+11*a**4/3072)
  }
  // Every ball keeps true time. The strip beside it records each return.
  function swings(g,pair,{held=false,angle=12}={}){
    const {c,s,W,H,ink,accent,paper,size}=g,wide=W>700,big=pair.some(p=>p.angle>45)
    const room=held?{x:0,w:W,h:H}:wide?{x:36,w:W*(big?.5:.42),h:H}:{x:0,w:W,h:H*.64}
    const spots=big?[.17,.6]:[.29,.71],side=pair.map(p=>p.metres*Math.sin((p.angle||angle)*Math.PI/180))
    // One metre is the longest string that fits without either ball leaving its room.
    const metre=Math.min(room.h-48-(held?96:48),held?9999:((spots[1]-spots[0])*room.w-60)/(side[0]+side[1]),
      ...pair.map((p,n)=>(Math.min(spots[n],1-spots[n])*room.w-p.radius-20)/side[n]))
    c.fillStyle=ink;c.fillRect(room.x+(wide&&!held?28:26),44,room.w-(wide&&!held?28:52),8)
    pair.forEach((p,n)=>{
      const x=room.x+room.w*spots[n],y=48,L=p.metres*metre,T=period(p.metres,p.angle),colour=n?accent:ink,max=(p.angle||angle)*Math.PI/180
      const place=time=>{const a=held?max:max*Math.cos(2*Math.PI*time/T);return [x+L*Math.sin(a),y+L*Math.cos(a)]}
      if(held){
        c.setLineDash([3,11]);c.strokeStyle=mix(paper,ink,.55);c.lineWidth=3
        c.beginPath();c.moveTo(x,y+14);c.lineTo(x,y+L);c.stroke()
        c.beginPath();c.arc(x,y,L,Math.PI/2-max+.02,Math.PI/2+.02);c.stroke();c.setLineDash([])
      }else for(let k=5;k>0;k--){
        const [gx,gy]=place(Math.max(0,s-k*.07));c.globalAlpha=.05+.045*(5-k)
        c.fillStyle=colour;c.beginPath();c.arc(gx,gy,p.radius,0,7);c.fill()
      }
      c.globalAlpha=1
      const [bx,by]=place(s)
      c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(bx,by);c.stroke()
      c.fillStyle=colour;c.beginPath();c.arc(bx,by,p.radius,0,7);c.fill()
      if(held)g.say(p.label,bx,by+p.radius+size+10,{align:'center',weight:620})
    })
    if(held)return
    const strip=wide?{x:W*(big?.56:.48),y:70,w:W*(big?.44:.52)-64,h:H-124}:{x:26,y:H*.68,w:W-52,h:H*.32-26}
    const seconds=8,row=strip.h/pair.length,px=strip.w/seconds
    pair.forEach((p,n)=>{
      const T=period(p.metres,p.angle),mid=strip.y+row*(n+.5)+size*.62,tall=Math.min(row*.5-size*.9,58),colour=n?accent:ink
      const now=between(s,0,seconds)
      g.say(p.label,strip.x,mid-tall-size*.62,{colour,weight:640})
      for(let k=0;k*T<=seconds;k++){
        c.strokeStyle=mix(paper,ink,k*T<=now?.55:.25);c.lineWidth=2;c.setLineDash([2,8])
        c.beginPath();c.moveTo(strip.x+k*T*px,mid-tall);c.lineTo(strip.x+k*T*px,mid+tall);c.stroke()
      }
      c.setLineDash([])
      // A faint line shows the whole recording. The strong one is where the swing has reached.
      for(const [end,line,width] of [[seconds,mix(paper,colour,.34),4],[now,colour,6]]){
        c.strokeStyle=line;c.lineWidth=width;c.beginPath()
        for(let k=0;k<=240*end/seconds;k++){const time=k*seconds/240;c.lineTo(strip.x+time*px,mid-tall*Math.cos(2*Math.PI*time/T))}
        c.stroke()
      }
    })
  }

  const scenes={
    'cup-one'(g){
      const {c,t,W,H,ink,accent,paper}=g,h=H*.88,done=Math.round(100*again(t,0,.5))
      cup(c,W/2,H*.95,h,accent,null,{top:ink})
      c.save();c.translate(W/2,H*.95);c.scale(h,h);c.strokeStyle=mix(ink,paper,.06);c.lineWidth=.0085
      for(let n=0;n<done;n++){
        const group=Math.floor(n/5),mark=n%5,row=Math.floor(group/4),y=-.745+row*.137,half=.255+.085*((-y-.05)/.81)-.055
        const left=-half+group%4*(half*2/4)+.012,unit=half*2/4-.036,x=left+unit*(mark+.4)/4
        c.beginPath()
        if(mark<4){c.moveTo(x+.002*Math.sin(n*7),y);c.lineTo(x-.003*Math.cos(n*5),y+.092)}
        else{c.moveTo(left-.008,y+.074);c.lineTo(left+unit+.008,y+.016)}
        c.stroke()
      }
      c.restore()
    },
    'cup-binned':g=>toppled(g,6),
    'cup-back':g=>toppled(g,71),
    'cup-day'(g){
      const {c,t,W,H,ink,accent,paper}=g,size=Math.min(g.size,26),wide=W>700,cols=wide?4:2,side=wide?64:26,gap=wide?30:20
      const cw=(W-side*2-gap*(cols-1))/cols,ch=wide?H:H/2,h=Math.min(cw*.62,ch*.43),soft=mix(paper,ink,.2)
      const stops=[['8:10','Borrowed'],['8:45','Dropped off'],['13:30','Washed'],['16:00','On the shelf']]
      stops.forEach(([time,what],i)=>{
        const x=side+(i%cols)*(cw+gap),floor=wide?H/2+.86*h-size*1.45:Math.floor(i/2)*ch+ch-78,mid=x+cw/2,live=1-hop(t,.06+i*.16,.18)
        c.save();c.beginPath();c.rect(x,floor-ch,cw,ch*1.4);c.clip()
        if(i===0){
          // Coffee machine
          c.fillStyle=ink;c.beginPath();c.roundRect(mid-h*.62,floor-h*1.72,h*1.24,h*.42,h*.06);c.fill();c.fillRect(mid-h*.62,floor-h*1.5,h*.2,h*1.5)
          c.fillRect(mid-h*.17,floor-h*1.32,h*.34,h*.13)
          cup(c,mid+h*.05,floor,h*.92,accent,ink,{open:true})
          c.strokeStyle=ink;c.lineWidth=h*.035;c.globalAlpha=live
          for(const n of [-.07,.07]){c.beginPath();c.moveTo(mid+h*.02+n*h,floor-h*1.2);c.lineTo(mid+h*.02+n*h,floor-h*.79);c.stroke()}
          c.globalAlpha=1
        }else if(i===1){
          const w=h*1.16,top=floor-h*1.66,hole=h*.45,hy=top+h*.62
          c.fillStyle=ink;c.beginPath();c.roundRect(mid-w/2,top,w,floor-top,h*.09);c.fill()
          c.fillStyle=paper;c.beginPath();c.arc(mid,hy,hole,0,7);c.fill()
          c.save();c.beginPath();c.arc(mid,hy,hole,0,7);c.rect(mid-w,top-h,w*2,h*1.02+hy-top-h*.02);c.clip()
          cup(c,mid-h*.02,hy+h*(.2+.36*live),h*.78,accent,ink,{turn:.2});c.restore()
          c.strokeStyle=paper;c.lineWidth=h*.045;c.beginPath();c.moveTo(mid-h*.2,floor-h*.29);c.lineTo(mid+h*.2,floor-h*.29);c.stroke()
        }else if(i===2){
          c.strokeStyle=ink;c.lineWidth=h*.05;c.beginPath();c.moveTo(mid-h*.62,floor-h*.52);c.lineTo(mid+h*.62,floor-h*.52);c.stroke()
          c.save();c.translate(mid,floor-h*1.44);c.rotate(Math.PI);cup(c,0,0,h*.9,accent,ink,{open:true});c.restore()
          c.strokeStyle=ink;c.lineWidth=h*.032;c.setLineDash([h*.09,h*.07]);c.lineDashOffset=-t*h*2.4
          for(const n of [-2,-1,0,1,2]){c.beginPath();c.moveTo(mid+n*h*.05,floor-h*.07);c.quadraticCurveTo(mid+n*h*.12,floor-h*.4,mid+n*h*.27,floor-h*.46);c.stroke()}
          c.setLineDash([]);c.fillStyle=ink;c.beginPath();c.roundRect(mid-h*.2,floor-h*.1,h*.4,h*.1,h*.03);c.fill()
        }else{
          for(const n of [-1,1])for(let k=3;k>=0;k--)cup(c,mid+n*h*.6,floor-k*h*.1,h*.58,k%2?mix(paper,ink,.42):soft,null,{open:true})
          cup(c,mid,floor-(1-live)*h*.4,h*.92,accent,ink)
        }
        c.restore()
        c.fillStyle=ink;c.fillRect(x,floor,cw,6)
        g.say(time,x,floor+size*1.55,{weight:700,px:size});g.say(what,x,floor+size*2.75,{px:size})
      })
    },
    'cup-price'(g){
      const {c,t,W,H,ink,accent,paper,size}=g,wide=W>700,h=Math.min(H*.86,W*.68),x=wide?W*.36:W*.32,y=H*.94
      const parts=[[12,'washing',ink],[8,'transport',mix(ink,paper,.42)],[10,'left',accent]]
      // Each layer takes its share of the cup's area. A share of the height would flatter the widest one.
      const a=.23,b=.34,area=share=>{const k=b-a,n=share*(a+b);return (-a+Math.sqrt(a*a+k*n))/k}
      c.save();c.translate(x,y);c.scale(h,h);shell(c);c.fillStyle=mix(paper,ink,.13);c.fill();c.clip()
      let sum=0
      const levels=parts.map(([n])=>{const from=area(sum/30);sum+=n;return [from,area(sum/30)]}),slosh=.006+.05*between(t*9)*Math.exp(-t*6)
      for(let i=2;i>=0;i--){
        const top=-.86*levels[i][1]
        c.fillStyle=parts[i][2];c.beginPath();c.moveTo(-.5,.1)
        for(let k=0;k<=24;k++)c.lineTo(-.5+k/24,top+(i===2?slosh*Math.sin(k*.42+t*26):0))
        c.lineTo(.5,.1);c.fill()
      }
      c.restore()
      const edge=x+h*.4
      parts.forEach(([n,what,colour],i)=>{
        const mid=y-h*.86*(levels[i][0]+levels[i][1])/2,big=wide?58:42
        c.strokeStyle=ink;c.lineWidth=2.5;c.beginPath();c.moveTo(x+h*.24,mid);c.lineTo(edge,mid);c.stroke()
        c.fillStyle=ink;c.beginPath();c.arc(x+h*.24,mid,5,0,7);c.fillStyle=i===2?ink:accent;c.fill()
        g.say(n+'c',edge+12,mid+big*.18,{px:big,weight:720});g.say(what,edge+13,mid+big*.18+size*1.12)
      })
    },
    'cup-ask'(g){
      const {c,t,W,H,ink,accent,paper,size}=g,wide=W/H>1.4
      const jobs=[[50,'$200,000','washing',accent,ink],[30,'$120,000','the team',ink,mix(ink,paper,.32)],[20,'$80,000','more cups',mix(paper,ink,.24),mix(paper,ink,.5)]]
      if(wide){
        const plan=grid(W,H,0,size*3.4);let n=0
        for(const [count,money,what,body,band] of jobs){
          const x=plan.side+n/5*plan.cw+plan.cw*.12,base=plan.y+plan.rh*5+size*1.5
          for(let i=0;i<count;i++){const [cx,cy]=plan.at(n+i);cup(c,cx,cy-hop(t,.08+(n+i)*.006,.12)*plan.h*.3,plan.h,body,band)}
          g.say(money,x,base,{weight:700,px:size*1.3});g.say(what,x,base+size*1.2);n+=count
        }
      }else{
        const cw=(W-44)/10,rh=(H-20-3*size*1.9)/10,h=Math.min(cw/1.1,rh*.88);let y=12
        for(const [count,money,what,body,band] of jobs){
          y+=size*1.35;g.say(money,24,y,{weight:700});g.say(what,W-24,y,{align:'right'});y+=size*.4
          for(let i=0;i<count;i++)cup(c,22+(i%10+.5)*cw,y+(Math.floor(i/10)+1)*rh-rh*.06,h,body,band)
          y+=count/10*rh
        }
      }
    },
    'bars-all'(g){
      const b=chart(g)
      // The last five weeks return to the old level, then fall to where they ended.
      weeks.forEach((n,i)=>{
        const done=i<8?1:again(g.t,(i-8)*.05,.2),colour=i<8?g.ink:g.accent
        b.bar(i,19+(n-19)*done,colour);if(done>.97)b.count(i,n,colour)
      })
    },
    'bars-turn'(g){
      const {c,t,ink,accent,paper,size}=g,b=chart(g),half=b.side+8*b.step
      weeks.forEach((n,i)=>b.bar(i,n,mix(paper,ink,i<8?.26:.15)))
      const done=again(t,0,.35),line=(from,to,n,colour)=>{c.fillStyle=colour;c.fillRect(b.side+from*b.step,b.floor-n*b.scale-3,(to-from)*b.step,7)}
      line(0,8,19,ink);line(8,13,19-9.4*done,accent)
      c.strokeStyle=ink;c.lineWidth=2.5;c.setLineDash([3,9]);c.beginPath();c.moveTo(half,34);c.lineTo(half,b.floor);c.stroke();c.setLineDash([])
      g.say('Second door opens',half+12,34+size*.8,{weight:640})
      g.say('19 on average',b.side+6,b.floor-19*b.scale-size*.72-(g.W>700?26:22),{weight:700})
      if(done>.97)g.say('10 on average',g.W-b.side,b.floor-9.6*b.scale-size*.72,{weight:700,colour:accent,align:'right'})
    },
    'bars-cause'(g){
      const {c,t,ink,accent,paper,size,W}=g,b=chart(g),soft=mix(paper,ink,.24)
      weeks.forEach((n,i)=>{b.bar(i,n-queue[i],soft);const done=again(t,i*.02,.2);b.bar(i,queue[i]*done,accent,n-queue[i]);if(done>.97)b.count(i,queue[i],accent,n)})
      const x=W>700?b.box(8):b.side
      b.key(x,36,accent,'Waiting for the door');b.key(x,36+size*1.45,soft,'Address or stock')
    },
    'bars-next'(g){
      const {c,t,ink,accent,paper,size}=g,b=chart(g,14),faint=mix(paper,ink,.07)
      for(let i=0;i<13;i++){
        c.fillStyle=faint;c.fillRect(b.box(i),b.floor-20*b.scale,b.wide,20*b.scale)
        c.strokeStyle=ink;c.lineWidth=2.5;c.setLineDash([7,7]);c.strokeRect(b.box(i),b.floor-20*b.scale,b.wide,20*b.scale);c.setLineDash([])
        b.bar(i,8*again(t,i*.02,.2),accent)
      }
      const row=g.W>700
      b.key(b.box(0),row?72:36,faint,'One door: 20 late',true);b.key(row?b.box(6):b.box(0),row?72:36+size*1.45,accent,'Two doors: 8')
    },
    'swing-guess':g=>swings(g,[{metres:1,radius:21,label:'100 g'},{metres:1,radius:33.3,label:'400 g'}],{held:true,angle:17}),
    'swing-weight':g=>swings(g,[{metres:1,radius:21,label:'100 g'},{metres:1,radius:33.3,label:'400 g'}]),
    'swing-length':g=>swings(g,[{metres:1,radius:24,label:'1 m'},{metres:.25,radius:24,label:'25 cm'}]),
    'swing-limit':g=>swings(g,[{metres:1,radius:21,label:'10 degree swing',angle:10},{metres:1,radius:21,label:'60 degree swing',angle:60}]),
    'swing-curve'(g){
      const {c,t,W,H,ink,accent,paper,size}=g,wide=W>700,x0=wide?150:64,y0=H-74,w=W-x0-(wide?230:36),h=y0-54
      const px=m=>x0+m/1.1*w,py=n=>y0-n/2.3*h,grow=again(t,0,.4)
      c.fillStyle=ink;c.fillRect(x0,y0,w,3);c.fillRect(x0,54,3,h+3)
      for(const n of [1,2]){
        c.strokeStyle=mix(paper,ink,.3);c.lineWidth=2;c.setLineDash([2,9]);c.beginPath();c.moveTo(x0,py(n));c.lineTo(x0+w,py(n));c.stroke();c.setLineDash([])
        g.say(n+' s',x0-12,py(n)+size*.34,{align:'right'})
      }
      for(const m of [.25,.5,.75,1])g.say(m===1?'1 m':m*100+(m===.25?' cm':''),px(m),y0+size*1.5,{align:'center'})
      c.strokeStyle=accent;c.lineWidth=8;c.beginPath()
      for(let k=0;k<=120*grow;k++)c.lineTo(px(k/120*1.1),py(period(k/120*1.1)))
      c.stroke()
      for(const m of [.25,.5,.75,1]){c.fillStyle=ink;c.beginPath();c.arc(px(m),py(period(m)),12,0,7);c.fill()}
      g.say('1.0 s',px(.25)+22,py(1)+size*1.35,{weight:700})
      g.say('2.0 s',px(1)+(wide?22:-4),py(2)+size*1.6,{weight:700,align:wide?'left':'center'})
    }
  }

  // The time in seconds lets the pendulums run at their real speed.
  function draw(c,key,{t,seconds,width,height,paper,ink,accent}){
    const k=Math.min(width,height)/500,W=width/k,H=height/k,size=W>1100?26:W>700?30:20
    c.save()
    c.fillStyle=paper;c.fillRect(0,0,width,height)
    c.scale(k,k);c.lineCap='round';c.lineJoin='round';c.textBaseline='alphabetic'
    const say=(text,x,y,{align='left',weight=500,px=size,colour=ink}={})=>{
      c.font=weight+' '+px+'px Geist';c.textAlign=align
      c.fillStyle=colour;c.fillText(text,x,y)
    }
    scenes[key]({c,t,s:t*seconds,W,H,paper,ink,accent,size,say})
    c.restore()
  }
  return {names,draw}
})()
