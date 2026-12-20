// Orthographic projection with an independent body, camera back, controls,
// focus barrel and glass. The same transform places the gilt paper edges.
function solid(key,x,y,size,roll,yaw,pitch,alpha=1){
 const s=size/56,co=cos(yaw),si=sin(yaw),a=cos(pitch),b=sin(pitch)
 save();g.translate(x,y);g.rotate(roll);g.scale(s,s);g.globalAlpha*=alpha
 const q=(x,y,z)=>[co*x-si*z,y*a-b*(x*si+co*z)]
 function face(pts,col){
  g.beginPath()
  for(const p of pts)g.lineTo(...q(...p))
  g.closePath();g.fillStyle=col;g.fill();g.strokeStyle=col;g.lineWidth=.07;g.stroke()
 }
 function plane(z,fn){
  save();g.transform(co,-b*si,0,a,-si*z,-b*co*z);fn();restore()
 }
 function block(x,y,z,w,h,d,front,side,bottom){
  const l=si>0?x+w:x,t=b>0?y+h:y
  face([[l,y,z],[l,y+h,z],[l,y+h,z-d],[l,y,z-d]],side)
  face([[x,t,z],[x+w,t,z],[x+w,t,z-d],[x,t,z-d]],bottom)
  face([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],front)
 }
 if(key==='book'){
  block(-19,-12,0,37,26,1.3,'#a72119','#811423','#961420')
  block(-18.8,-11,6.5,36,24,6.2,'#faf4cd','#fab581','#f5ddad')
  for(let z=1;z<6;z+=.8)face([[-18.8,13,z],[17.2,13,z],[17.2,13,z+.16],[-18.8,13,z+.16]],'#d09677')
  block(-19,-12,7.7,37,26,1.4,'#ff3826','#b42824','#c84028')
  block(-20,-12,7.8,3.4,26,9.2,'#df2e22','#b81526','#c71822')
  plane(7.9,()=>{rect(-11,-8,16,7,'#ffe28c');rect(-9,-6,11,.7,'#f3996b');rect(-9,-4,8,.7,'#f3996b');rect(-16,-12,1,26,'#f86540')})
  block(8,12,4,3.6,5,.2,'#dc1644','#94101d','#b1162b')
  block(13,12,3,1.9,3,.1,'#69bbab','#d95988','#fa5871')
 }else{
  const metal='#bdc7d2',shadow='#42465a',ivory='#fffae7',dark='#131526'
  block(-24,-16,4,48,32,9,'#343542','#222431','#282939')
  block(-24,-16,4.3,48,8,9.5,metal,'#8e99ac','#657187')
  block(-24,13,4.3,48,3,9.5,metal,'#687386','#727e8e')
  block(-22,-20,2,11,4,5,'#9aa5bc','#627086',shadow)
  block(-19,-21,1,5,1,3,ivory,'#8496a3',metal)
  block(4,-18,2,6,2,5,metal,shadow,shadow)
  plane(4.42,()=>{
   rect(-24,-15,48,1.2,ivory);rect(-23,14,45,.63,ivory)
   rect(-22,-7,9,19,dark);for(let i=-21;i<-14;i+=1.5)rect(i,-6,.54,17,'#758096')
   rect(-18,-13,2,3,vermilion);rect(10,-14,11,5,dark)
   rect(12,-13,6,2,'#456184');rect(13,-13,2,2,ivory)
   for(let k=-23;k<23;k+=1.6)for(let j=-7;j<12;j+=1.6)rect(k,j,.24,.3,'#878697')
  })
  plane(2.1,()=>{for(let i=-21;i<-11;i+=1.5)rect(i,-20,.6,4,'#495768')})
  function drum(r,from,to,c1,c2){
   for(let j=0;j<48;j++){
    const u=TAU*j/48, v=TAU*(j+1)/48
    if(si*a*cos((u+v)/2)+b*sin((u+v)/2)<0)continue
    const p=(k,z)=>[r*cos(k),1.6+r*sin(k),z]
    face([p(u,from),p(v,from),p(v,to),p(u,to)],j%3?c2:c1)
   }
   plane(to,()=>dot(0,1.6,r,c1))
  }
  drum(13.5,4.4,6,metal,shadow);drum(12.3,6,12,dark,shadow)
  drum(11.75,12,12.75,metal,ivory);drum(10.6,12.75,14,'#1e2032','#5a6278')
  plane(14.01,()=>{
   for(let i=0;i<36;i++){const ang=i*TAU/36;line(9.2*cos(ang),1.6+9.2*sin(ang),10*cos(ang),1.6+10*sin(ang),metal,.23)}
   for(const [r,c] of [[8.5,metal],[7.7,'#101121'],[6.8,'#39446c'],[5.7,'#172039'],[3.8,'#111321']])dot(0,1.6,r,c)
   dot(-2.2,-1,1.5,'#d4e6fa');dot(.33,-2.5,.47,ivory)
  })
 }
 restore()
}
