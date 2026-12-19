// An illustrative time–distance diagram. Both trains take 36 minutes.
;(() => {
  const navy = '#111c27', red = '#ed4420', blue = '#154dbc', paper = '#f3f1e6'
  const stops = ['North Pier','Shipyard','Canal Street','Central','Market','Hill Road','South Pier']
  const two = n => String(n).padStart(2,'0')
  const time = t => (t<0 ? '22:' : '23:') + two(Math.floor((t+60)%60))
  const ease = x => { x=Math.max(0,Math.min(1,x));return x*x*(3-2*x) }
  const pi=Math.PI
  ;(window.MotionStudies ??= Object.create(null)).crossing = function (g) {
    function text(str,x,y,size,weight=580,color=navy,align='left',mono=false) {
      g.font=weight+' '+size+'px '+(mono?'"Geist Mono",monospace':'Geist, sans-serif')
      g.textAlign=align;g.letterSpacing=(mono?-.04:-.045)*size+'px'
      g.fillStyle=color;g.fillText(str,x,y)
    }
    function line(x,y,X,Y,color,width=2) {
      g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=width;g.strokeStyle=color;g.stroke()
    }
    function dot(x,y,r,c) {
      g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=c;g.fill()
    }
    function route(x,y,c,letter) {
      g.fillStyle=c;g.fillRect(x,y-39,50,50)
      text(letter,x+25,y,34,780,paper,'center')
    }
    function carriage(x,y,angle,c) {
      g.save();g.translate(x,y);g.rotate(angle)
      g.beginPath();g.roundRect(-82,-22,131,44,[6,23,23,6])
      g.fillStyle=c;g.fill();g.strokeStyle=paper;g.lineWidth=4;g.stroke()
      g.fillStyle=paper
      for(let j=0;j<6;j++)g.fillRect(-71+15*j,-10,10,20)
      g.beginPath();g.roundRect(23,-12,14,24,[1,14,14,1]);g.fill()
      g.restore()
    }
    return (t, view=0) => {
      const delta=Math.round(6*view), meet=18+delta/2
      const cross=meet/36
      const section=Math.floor(cross*6)
      const split=ease((t-.04)/.27)
      const minute=-6+48*ease((t-.1)/.82)
      const reveal=ease((minute-meet+2.6)/5)
      const x=m=>1000+(100+(m-18)*29.4)*split
      const y=p=>393+516*p
      g.fillStyle=paper;g.fillRect(0,0,1920,1080)
      // Masthead and key use the same letter and colour as the plotted lines.
      text('Night service',75,125,100,735)
      line(80,166,1840,166,navy,5)
      route(802,100,red,'A');text('North Pier',868,100,39)
      text('23:00',1086,100,40,650,red,'left',true)
      route(1356,100,blue,'B');text('South Pier',1421,100,39)
      text(time(delta),1648,100,40,650,blue,'left',true)
      g.save();g.globalAlpha=ease((split-.78)/.22)
      for(let j=-6;j<=42;j+=3) {
        const major=j%6===0
        line(x(j),364,x(j),946,major?'#c5c4ba':'#deded4',major?2:1.5)
        if(major)text(time(j),x(j),992,32,520,navy,'center',true)
      }
      g.restore()
      const end=1840-645*(1-split)
      for(const [j,name] of stops.entries()) {
        const Y=y(j/6)
        const selected=section===j && Math.abs(cross*6-j)<.01
        line(331,Y,end,Y,selected?'#73766d':'#a7a99f',selected?2.5:1.4)
        text(name,78,Y+14,37,selected?750:525)
        if(split<1) {
          g.save();g.globalAlpha=1-split;dot(1000,Y,17,navy);dot(1000,Y,9,paper);g.restore()
        }
      }
      const services=[
        {a:0,p:0,b:36,q:1,c:red,name:'A',dx:-33},
        {a:delta,p:1,b:36+delta,q:0,c:blue,name:'B',dx:33}
      ]
      for(const s of services) {
        const offset=(1-split)*s.dx
        const X=x(s.a)+offset, Y=y(s.p), Z=x(s.b)+offset,Q=y(s.q)
        const f=Math.max(0,Math.min(1,(minute-s.a)/36))
        const u=X+f*(Z-X), v=Y+(Q-Y)*f
        g.save()
        g.setLineDash([8,11]);g.globalAlpha=.52;line(X,Y,Z,Q,s.c,5);g.restore()
        line(X,Y,u,v,s.c,12)
        for(let j=0;j<=Math.floor(f*6);j++){
          const h=X+j*(Z-X)/6,l=Y+j*(Q-Y)/6
          dot(h,l,12,s.c);dot(h,l,4,paper)
        }
        if(f<1)carriage(u,v,Math.atan2(Q-Y,Z-X),s.c)
        else {dot(u,v,27,s.c);text(s.name,u,v+12,34,800,paper,'center')}
      }
      // Each minute of delay moves the crossing by 30 seconds in this model.
      if(reveal>0) {
        const cx=x(meet), cy=y(cross)
        g.save();g.globalAlpha=reveal
        line(cx,334,cx,cy,navy,3)
        dot(cx,cy,33*reveal,paper);dot(cx,cy,24*reveal,navy);dot(cx,cy,9*reveal,paper)
        text(time(meet)+(meet%1?':30':''),cx,305,120,780,navy,'center')
        text('Trains pass',cx-275-(meet%1?95:0),275,37,540,navy,'right')
        const place=meet===18?'at Central':(meet<18?'north of Central':'south of Central')
        text(place,cx+244+(meet%1?95:0),275,37,540,navy)
        g.restore()
      } else {
        text('Where will they pass?',960,296,86,670,navy,'center')
      }
      text('MODEL LINE',80,993,26,550,navy,'left',true)
    }
  }
})()
