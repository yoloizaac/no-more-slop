// Original pixel drawings. They share the same rotation and depth model on the turntable.
const icons = (() => {
  const near='#0d111d', ivory='#f7f3df', fire='#f41e10', cobalt='#2730b9'
  function tile(name,size,paint) {
    const surface=document.createElement('canvas')
    surface.width=surface.height=size
    const b=surface.getContext('2d')
    const box=(x,y,w,h,c)=>{b.fillStyle=c;b.fillRect(x,y,w,h)}
    const disk=(x,y,r,c)=>{for(let i=-r;i<=r;i++){const w=Math.round(Math.sqrt(r*r-i*i));box(x-w,y+i,w*2+1,1,c)}}
    function seg(x,y,u,v,c,w=1){
      const dist=Math.max(Math.abs(u-x),Math.abs(v-y),1)
      for(let i=0;i<=dist;i++)box(Math.round(x+(u-x)*i/dist),Math.round(y+(v-y)*i/dist),w,w,c)
    }
    function shape(c,...pts){
      for(let y=0;y<size;y++){
        const cross=[]
        for(let j=0;j<pts.length;j+=2){
          const i=(j+2)%pts.length
          if((pts[j+1]>y)!==(pts[i+1]>y))cross.push(Math.round(pts[j]+(y-pts[j+1])/(pts[i+1]-pts[j+1])*(pts[i]-pts[j])))
        }
        cross.sort((a,b)=>a-b)
        for(let i=0;i<cross.length;i+=2)box(cross[i],y,cross[i+1]-cross[i],1,c)
      }
    }
    paint(box,disk,seg,shape)
    return surface
  }
  return {
    heart:tile('heart',24,(b,d,l,p)=>{
      p('#a71316',1,6,4,3,9,3,12,6,15,3,20,3,23,6,23,12,12,23,1,12)
      p(fire,1,5,4,2,9,2,12,5,15,2,20,2,23,5,23,10,12,21,1,10)
      b(2,5,2,5,'#ff9049');b(4,4,4,2,'#ffb557');b(4,3,3,1,'#ffead4')
    }),
    cash:tile('cash',32,(b,d,l,p)=>{
      p('#245c22',1,12,11,5,31,16,31,21,21,27,1,17)
      p('#75ab25',1,11,11,5,31,16,21,23)
      p('#ace345',3,11,11,6,29,16,21,21)
      for(let i=0;i<3;i++)l(2,13+2*i,20,23+2*i,'#488e19')
      p('#ffe786',9,16,19,9,24,12,14,20,14,24,9,21)
      l(9,16,18,10,ivory);l(21,23,30,17,'#a8d54b')
    }),
    plant:tile('plant',32,(b,d,l,p)=>{
      l(15,23,15,9,'#193b33',2)
      for(let [x,y,left] of [[16,13,1],[12,17,-1],[17,20,1]]){
        p('#10493c',x,y,x+left*2,y-8,x+left*11,y-12,x+left*10,y-4,x,y+1)
        p('#21ad60',x+left,y-2,x+left*3,y-8,x+left*10,y-11,x+left*7,y-5)
        l(x+left*3,y-6,x+left*8,y-9,'#a8f357',2)
      }
      p('#18294e',6,18,26,18,23,30,9,30);p('#91b4ee',8,19,24,19,22,28,10,28)
      b(5,17,22,5,'#233a78');b(6,18,20,2,'#d4ffff');b(11,22,4,6,'#effaf9');b(20,22,3,5,'#5266a1')
    }),
    slate:tile('slate',36,(b,d,l,p)=>{
      b(3,13,30,20,'#111433');b(5,16,26,15,cobalt)
      b(4,13,28,5,'#212186')
      for(let i=0;i<4;i++){l(5+i*7,13,7+i*7,16,ivory,2);l(5+i*7,8-i,7+i*7,11-i,'#07176d',2)}
      p('#1d209a',3,8,32,2,33,8,4,14)
      for(let i=0;i<4;i++)l(4+i*7,11-i*2,7+i*7,8-i*2,ivory,2)
      b(6,20,23,1,'#b9c6f1');b(6,25,23,1,'#afb5fb')
      b(13,21,1,9,'#8485e2');b(21,21,1,4,'#8485e2');b(6,28,6,1,'#a0b1fe')
      d(5,14,1,'#edc355')
    }),
    board:tile('board',36,(b,d,l,p)=>{
      for(let x of [6,26]){b(x,19,3,8,near);d(x+1,26,3,'#810f19');d(x+1,25,2,'#fd412c');b(x,25,2,2,ivory)}
      p(near,0,13,4,16,31,16,35,12,35,17,31,21,5,21,0,18)
      b(5,15,26,4,'#41444a');b(6,19,25,1,'#d4ad80');l(1,14,4,16,'#aaa68a');l(30,16,34,13,'#aaa68a')
      for(let i of [6,9,26,29])b(i,16,1,1,ivory)
    }),
    record:tile('record',40,(b,d,l,p)=>{
      d(20,20,19,'#0b1423');d(20,20,18,'#193269')
      for(let y=0;y<40;y++)for(let x=0;x<40;x++){
        const a=Math.atan2(y-20,x-20),r=Math.hypot(x-20,y-20)
        if(r>18.8||r<7)continue
        const q=Math.abs(Math.sin(a-.7))
        b(x,y,1,1,q<.23?'#838edb':q<.47?'#435ca4':(r|0)%3===0?'#263b72':'#182d5e')
      }
      d(20,20,8,near);d(20,20,7,'#fc384e');d(20,20,5,'#de2636');d(20,20,1,ivory)
    }),
    book:tile('book',40,(b,d,l,p)=>{
      p('#922528',2,16,19,8,38,18,38,25,23,33,2,23)
      p('#ff5867',3,17,23,26,23,32,3,23)
      p('#f8e7bb',24,26,37,19,37,24,24,31)
      p('#ff2f2e',2,15,17,7,38,17,23,26)
      p('#fdf895',8,14,17,10,24,13,15,18)
      p('#d3fdf0',27,26,29,25,30,30,28,29);b(32,23,3,4,'#f05f92')
      l(3,16,22,25,'#eea696');l(4,16,4,22,'#d22a1a')
    }),
    camera:tile('camera',56,(b,d,l,p)=>{
      const silver='#bcc3cc'
      b(3,16,51,30,near);b(5,14,47,34,near);b(7,10,13,6,near);b(8,11,11,4,silver);b(11,10,2,4,ivory)
      b(23,12,7,4,'#777e87');b(5,16,47,29,'#5a5b63');b(4,16,48,9,silver)
      b(4,17,47,2,ivory);b(5,43,47,3,silver);b(6,44,44,1,'#eff3e8')
      b(7,26,7,16,'#272733');b(8,27,1,14,'#777783');b(11,27,1,14,'#777783')
      b(38,18,11,6,near);b(40,19,6,3,'#779ab9');b(41,19,2,2,ivory)
      d(28,31,13,near);d(28,31,12,silver);d(28,31,10,'#393847');d(28,31,8,near);d(28,31,6,'#a7b0bd');d(28,31,5,'#192235');d(27,30,3,'#293a5d');b(25,28,2,2,ivory)
      b(11,20,3,3,fire);b(18,20,9,1,'#515760')
    }),
    cat:tile('cat',32,(b,d,l,p)=>{
      p(near,8,6,12,10,20,10,25,5,25,16,22,20,22,27,25,28,25,30,17,30,16,22,13,27,10,29,6,27,9,20,7,13)
      l(10,20,5,21,near,3);l(5,22,3,13,near,3);l(2,13,4,9,near,2)
      b(11,13,3,4,ivory);b(19,13,3,4,ivory);b(12,14,1,3,near);b(20,14,1,3,near)
    }),
    coin:tile('coin',32,(b,d,l,p)=>{
      d(17,16,15,'#1e1723');d(16,16,13,'#e89412');d(14,16,12,'#fff65b');d(14,16,10,'#e99810');d(15,16,9,'#ffe523')
      b(13,8,4,16,'#ae6408');b(13,8,2,15,'#fffab5');b(6,9,2,10,ivory);b(8,6,3,3,ivory)
      for(let i=7;i<24;i+=3)b(27,i,2,1,'#693d0b')
    }),
    pad:tile('pad',40,(b,d,l,p)=>{
      p('#151922',2,19,6,10,13,9,16,12,24,12,28,9,35,11,39,25,37,31,32,31,26,26,14,26,8,31,2,30)
      p('#eae9dd',4,18,7,12,13,11,16,14,25,14,28,11,33,12,37,25,35,29,32,29,26,24,13,24,7,29,4,28)
      b(10,15,3,9,near);b(7,18,9,3,near);b(18,20,4,1,'#50525a')
      for(let [x,y,col] of [[26,18,'#0bbabc'],[30,15,'#edc20a'],[33,18,fire],[30,21,'#19a759']])d(x,y,1,col)
    }),
    cap:tile('cap',38,(b,d,l,p)=>{
      p(near,6,21,8,14,14,8,22,6,32,10,36,17,36,26,31,27,21,26,13,31,1,29,1,26)
      p('#e9e9e2',8,21,10,14,16,9,23,8,31,12,34,18,34,25,23,22)
      p('#b8c4c7',7,22,22,23,31,26,19,26,13,30,2,28)
      l(24,9,30,15,'#626b77');l(30,15,29,23,'#626b77');l(13,17,16,19,near);l(15,19,21,15,near)
    })
  }
})()
