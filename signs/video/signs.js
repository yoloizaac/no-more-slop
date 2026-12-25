// Ten signs of an AI-made video. draw(c,t,good) paints one moment of a four second loop, with the sign or with the fix.
const videoSigns=[
{id:'off-beat',name:'Cuts that land on nothing',at:1.95,why:'The picture changes whenever the program felt like it. You hear the song and see something else.',
fix:'Put every change on a beat. With a voice, put it on the first word of the line it shows.',ask:'List every cut with its time and the beat or word it lands on. Move or remove the ones that land on nothing.'},
{id:'one-speed',name:'One speed all the way',at:1.1,why:'Things slide at a constant speed and stop dead, like a parcel on a belt.',
fix:'Start fast and land soft. The dots show where the bowl is every few frames, and they bunch up where it settles.',ask:'Name the ease and the length of every move. Nothing that travels may be linear.'},
{id:'party-tricks',name:'A new trick for every word',at:.95,why:'One spins, one bounces, one flies in. The variety means nothing, so nothing stands out.',
fix:'Give things with the same job the same entrance, a few frames apart. Keep the different one for the thing that matters.',ask:'List how each element enters. Everything with the same role shares one entrance and only the hero differs.'},
{id:'drunk-camera',name:'Zooming for no reason',at:2.45,why:'The camera drifts in and out because a still shot felt empty.',
fix:'Hold the shot. Push in once, on the word that counts, and stay there until the next cut.',ask:'For every camera move, write the word or beat that causes it. Remove a move that has no cause.'},
{id:'all-at-once',name:'Everything talks at once',at:1.6,why:'Stickers, arrows, badges and captions share one second. The eye picks none of them.',
fix:'One idea per scene, with one thing leading it.',ask:'Say what each scene is about in three words. Remove everything in it that is not that.'},
{id:'frozen',name:'Dead between the moves',at:3.2,why:'Something pops up, then three seconds of a frozen picture. It turns into a slideshow.',
fix:'Keep a little life in every shot: a slow push, some steam, a hand that moves.',ask:'Find every stretch where no pixel changes. Add one slow movement that belongs to the scene.'},
{id:'fade-fade',name:'A fade between everything',at:1.42,why:'Halfway through each fade there are two pictures and you can read neither.',
fix:'Cut. Or let the end of one move start the next, like this egg yolk that becomes the next background.',ask:'Replace every crossfade with a plain cut or with one shape that carries over into the next scene.'},
{id:'no-blur',name:'Fast but razor sharp',at:.62,why:'A real camera smears fast things. Without that they seem to jump from place to place.',
fix:'Average several moments inside each frame. The faster the move, the longer the streak.',ask:'Render at least eight moments per frame for anything that crosses the screen, then compare one moving frame with and without.'},
{id:'face-text',name:'Words over the face',at:1.3,why:'The whole sentence sits on the person who says it, at a size nobody reads in time.',
fix:'Two to four words at a time, beside or under the face, each one lit as it is said.',ask:'Check a frame from every shot. No caption may touch a face or sit under the buttons of the app.'},
{id:'stock-parts',name:'Icons instead of the real thing',at:1.5,why:'A rocket, a bulb and some sparkles on a purple gradient. It could be about anything.',
fix:'Show the thing itself. A noodle shop has noodles.',ask:'List every icon, stock clip and generated person. Replace each one with my own photo, clip or drawing, or ask me for it.'}
]
const videoScenes=(()=>{
  const W=800,H=450,red='#c8321c',cream='#fff0d2',ink='#1d1e1b',yolk='#ffb91f',green='#1e6b4a',blue='#1f3f8f'
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),part=(t,a,b)=>clamp((t-a)/(b-a)),out=p=>1-(1-p)**3,both=p=>p*p*(3-2*p)
  const fill=(c,colour)=>{c.fillStyle=colour;c.fillRect(0,0,W,H)}
  const disc=(c,x,y,r,colour)=>{c.fillStyle=colour;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()}
  const put=(c,{x=0,y=0,turn=0,size=1,alpha=1},draw)=>{c.save();c.globalAlpha*=alpha;c.translate(x,y);c.rotate(turn);c.scale(size,size);draw();c.restore()}
  const say=(c,text,x,y,size,colour=ink,align='center',font='Shrikhand')=>{c.font=(font==='Geist'?'750 ':'')+size+'px '+font;c.fillStyle=colour;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y)}
  const egg=(c,x,y,r)=>{disc(c,x,y,r,'#fffaf0');disc(c,x+r*.06,y+r*.04,r*.56,yolk)}
  function bowl(c,x,y,r,turn=0){
    put(c,{x,y,size:r/100,turn},()=>{
      disc(c,0,0,100,'#17305f');disc(c,0,0,91,cream);disc(c,0,0,82,'#d9822b')
      c.lineCap='round';c.lineWidth=7;c.strokeStyle='#ffe19a'
      for(let n=0;n<7;n++){c.beginPath();c.arc(-18+n*4,16-n*3,18+n*7,.3+n*.34,2.7+n*.4);c.stroke()}
      egg(c,34,-28,27)
      c.fillStyle='#2f8a4d';for(const [a,b] of [[-44,-34],[-28,-52],[-56,-12],[8,-62],[46,24]]){c.beginPath();c.arc(a,b,7,0,7);c.arc(a,b,3,0,7,true);c.fill()}
      c.save();c.rotate(-.62);c.fillStyle=ink;c.fillRect(-30,52,170,6);c.fillRect(-30,66,170,6);c.restore()
    })
  }
  // A blur averages whole pictures, so the bowl is drawn once and then laid over itself.
  let whole
  function smear(c,places,y,r){
    if(!whole){whole=Object.assign(document.createElement('canvas'),{width:1000,height:1000});const k=whole.getContext('2d');k.scale(2,2);bowl(k,250,250,130)}
    places.forEach((x,n)=>{c.globalAlpha=1/(n+1);const w=500*r/130;c.drawImage(whole,x-w/2,y-w/2,w,w)});c.globalAlpha=1
  }
  const steam=(c,x,y,t)=>{c.lineCap='round';c.lineWidth=11;c.strokeStyle='#fff0d266';for(let n=0;n<3;n++){c.beginPath();for(let s=0;s<=20;s++){const px=x+(n-1)*46+Math.sin(s*.38-t*2.6+n*1.7)*13,py=y-s*7;s?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}}
  // The bar under a scene: ticks are beats, or words when there are any. Dots are changes in the picture.
  function lane(c,t,ticks,dots,words){
    c.fillStyle=ink;c.fillRect(0,H-58,W,58)
    const at=s=>26+s/4*(W-52)
    ticks.forEach((s,n)=>{c.fillStyle='#fff0d2';if(words)say(c,words[n],at(s),H-29,20,t>=s?'#fff0d2':'#8f8d84','left','Geist');else c.fillRect(at(s)-1.5,H-46,3,34)})
    for(const s of dots)disc(c,at(s),H-29,8,t>=s?'#ff7a45':'#8b4a31')
    c.fillStyle='#ff7a45';c.fillRect(at(t)-1,H-58,2,58)
  }
  const cards=[c=>{fill(c,red);bowl(c,400,196,150)},c=>{fill(c,yolk);say(c,'Nine',400,196,190)},c=>{fill(c,green);egg(c,400,196,140)},c=>{fill(c,cream);say(c,'seats',400,196,190,red)}]
  function cook(c){
    fill(c,green);disc(c,400,470,190,cream);c.fillStyle='#b8733f';c.fillRect(362,270,76,70);c.beginPath();c.ellipse(400,205,82,98,0,0,7);c.fill()
    c.fillStyle='#fffaf0';c.beginPath();c.roundRect(312,62,176,84,[44,44,8,8]);c.fill();c.fillStyle=red;c.fillRect(314,132,172,18)
    disc(c,370,204,8,ink);disc(c,430,204,8,ink);c.strokeStyle=ink;c.lineWidth=6;c.lineCap='round';c.beginPath();c.arc(400,238,26,.25,2.9);c.stroke()
  }
  const scenes={
    'off-beat'(c,t,good){
      const cuts=good?[0,.5,1,1.5,2,2.5,3,3.5]:[0,.31,.86,1.63,1.92,2.7,3.27,3.71],n=cuts.filter(s=>t>=s).length-1
      put(c,{x:400,y:196,size:1+.05*(1-out(part(t,cuts[n],cuts[n]+.3)))},()=>{c.translate(-400,-196);cards[n%4](c)})
      lane(c,t,[0,.5,1,1.5,2,2.5,3,3.5],cuts)
    },
    'one-speed'(c,t,good){
      fill(c,yolk);const where=s=>{const p=part(s,.4,good?1.5:2.6);return 130+540*(good?1-(1-p)**4:p)}
      for(let s=.4;s<=Math.min(t,2.7);s+=.1)disc(c,where(s),408,8,ink)
      bowl(c,where(t),200,115,(where(t)-130)/300)
    },
    'party-tricks'(c,t,good){
      fill(c,cream);const lines=['Broth','Noodles','Egg','Spring onion']
      lines.forEach((line,n)=>{
        const p=part(t,.3+n*(good?.13:.32),.3+n*(good?.13:.32)+.6),y=84+n*92,e=out(p);if(!p)return
        if(good)return put(c,{x:52,y:y+34*(1-e),alpha:Math.min(1,p*4)},()=>say(c,line,0,0,64,ink,'left'))
        const wide=(c.font='64px Shrikhand',c.measureText(line).width/2)
        put(c,[{x:52+wide,y,turn:(1-e)*7,size:.2+e*.8},{x:52+wide,y:y-260*Math.abs(Math.cos(p*8))*(1-p)},{x:52+wide+700*(1-e),y,turn:(1-e)*.6},{x:52+wide,y,size:1+3*(1-e),alpha:e}][n],()=>say(c,line,0,0,64,[red,green,blue,'#8a2f8f'][n]))
      })
      const p=part(t,good?1.35:1.5,good?1.6:2.1),s=good?(p<.75?.6+.55*out(p/.75):1.15-.15*(p-.75)/.25):p
      if(p)put(c,{x:628,y:225,size:s,turn:good?-.1:(1-p)*-9},()=>{disc(c,0,0,118,red);say(c,'$9',0,4,104,cream)})
    },
    'drunk-camera'(c,t,good){
      const s=good?1+.15*both(part(t,1.9,2.4)):1.12+.13*Math.sin(t*3.9)+.05*Math.sin(t*7.3)
      put(c,{x:good?120:400,y:good?205:225,size:s,turn:good?0:.035*Math.sin(t*3.1)},()=>{
        c.translate(good?-120:-400,good?-205:-225);c.fillStyle=red;c.fillRect(-300,-300,1400,1100);bowl(c,575,200,135);say(c,'Nine seats.',44,165,60,cream,'left')
        if(!good||t>=2)say(c,'One pot.',44,240,60,good?yolk:cream,'left')
      })
      lane(c,t,[.5,.95,2,2.4],good?[2]:[],['Nine','seats.','One','pot.'])
    },
    'all-at-once'(c,t,good){
      if(good){fill(c,red);bowl(c,400,225,150+14*both(part(t,0,4)));return}
      fill(c,red);bowl(c,400,225,130+8*Math.sin(t*6))
      const blink=n=>(Math.floor(t*4+n)%4)>0
      if(blink(0))put(c,{x:140,y:92,turn:-.2+.08*Math.sin(t*9)},()=>{disc(c,0,0,76,yolk);say(c,'WOW',0,0,46,ink,'center','Geist')})
      if(blink(1))put(c,{x:655,y:96,turn:.16},()=>{c.fillStyle=cream;c.fillRect(-110,-38,220,76);say(c,'LIMITED!',0,2,42,red,'center','Geist')})
      if(blink(2))put(c,{x:226+18*Math.sin(t*11),y:246},()=>{c.fillStyle='#48e06a';c.beginPath();c.moveTo(0,0);c.lineTo(-62,-52);c.lineTo(-62,-20);c.lineTo(-150,-20);c.lineTo(-150,20);c.lineTo(-62,20);c.lineTo(-62,52);c.fill()})
      put(c,{x:655,y:300,size:1+.12*Math.sin(t*10)},()=>{disc(c,0,0,68,blue);say(c,'5/5',0,2,46,cream,'center','Geist')})
      c.fillStyle=ink;c.fillRect(0,372,W,54);say(c,'THE BEST NOODLES YOU WILL EVER TASTE',1500-(t*420)%1900,400,32,yolk,'center','Geist')
      if(blink(3))say(c,'Follow for more',160,335,34,cream,'center','Geist')
    },
    frozen(c,t,good){
      const p=part(t,.3,.62);fill(c,green)
      if(good){put(c,{x:400,y:235,size:1+.09*t/4},()=>{c.translate(-400,-235);steam(c,575,140,t);bowl(c,575,250,142,-.05*t/4);say(c,'Open late',46,235,68,cream,'left')});return}
      if(p){put(c,{x:575,y:250,size:out(p)},()=>bowl(c,0,0,142));put(c,{x:46,y:235,alpha:p},()=>say(c,'Open late',0,0,68,cream,'left'))}
    },
    'fade-fade'(c,t,good){
      const one=()=>{fill(c,red);egg(c,400,225,130);say(c,'Soft egg',400,404,52,cream)},two=()=>{fill(c,yolk);say(c,'Six minutes',400,225,112)}
      if(!good){one();c.save();c.globalAlpha=part(t,.8,2.1)*(1-part(t,3,4));two();c.restore();return}
      const grow=part(t,1.2,1.7)**2,back=t>3.6
      if(back||t<1.7){one();if(grow&&!back)disc(c,408,230,73+grow*430,yolk);return}
      fill(c,yolk);const e=out(part(t,1.66,2.05));put(c,{x:400,y:225+60*(1-e)},()=>say(c,'Six minutes',0,0,112))
    },
    'no-blur'(c,t,good){
      const turn=t%1.35,where=s=>-170+1140*both(part(s,.3,.86));fill(c,blue);say(c,'Next!',400,225,150,'#4668c0')
      if(!good)return bowl(c,where(Math.floor(turn*16)/16),225,120)
      smear(c,Array.from({length:16},(_,n)=>where(turn-.012+n*.0016)),225,120)
    },
    'face-text'(c,t,good){
      cook(c)
      if(!good){c.fillStyle='#000a';c.fillRect(120,160,560,112);['We only have nine seats so we cook one pot of','broth every single day and when it is finished we','close the door and go home to sleep'].forEach((line,n)=>say(c,line,400,184+n*32,23,'#fff','center','Geist'));return}
      const groups=[['Nine','seats.'],['One','pot.'],['Then','we','close.']],n=Math.min(2,Math.floor(t/1.33)),words=groups[n],now=(t-n*1.33)/1.33*words.length
      c.font='750 62px Geist';const gap=17,wide=words.map(w=>c.measureText(w).width),all=wide.reduce((a,b)=>a+b)+gap*(words.length-1);let x=400-all/2
      c.fillStyle=ink;c.beginPath();c.roundRect(x-26,352,all+52,82,12);c.fill()
      words.forEach((w,i)=>{say(c,w,x,395,62,now>=i?yolk:cream,'left','Geist');x+=wide[i]+gap})
    },
    'stock-parts'(c,t,good){
      if(good){fill(c,red);steam(c,400,110,t);bowl(c,400,270+30*(1-out(part(t,0,.6))),165,-.12+.1*t/4);return}
      const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#5b2be0');g.addColorStop(1,'#d94fc4');c.fillStyle=g;c.fillRect(0,0,W,H)
      c.strokeStyle='#fff';c.lineWidth=4;c.lineCap=c.lineJoin='round'
      const icon=(n,path)=>put(c,{x:170+n*230,y:190+9*Math.sin(t*3+n),size:5},()=>{c.lineWidth=1.7;c.translate(-12,-12);c.stroke(new Path2D(path))})
      if(typeof Path2D==='function'){icon(0,'M12 3c4 3 5 7 4 12H8C7 10 8 6 12 3ZM8 12l-4 4v4l4-3M16 12l4 4v4l-4-3M10 19l2 3 2-3M12 8v.1');icon(1,'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 2H9ZM12 3V1M3 9H1M23 9h-2');icon(2,'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4ZM20 2v4M18 4h4')}
      say(c,'Elevate your taste journey',400,340,44,'#fff','center','Geist')
    }
  }
  return {W,H,length:4,draw:(id,c,t,good)=>{c.save();c.beginPath();c.rect(0,0,W,H);c.clip();scenes[id](c,t,good);c.restore()}}
})()
