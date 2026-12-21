// Paper and mask use the same 300-dpi coordinates as the printed calibration bar.
// One 2.54 mm cycle contains six 5-pixel strips. The clear slit is 3 pixels wide.
const movingPrint=(()=>{
  const width=2480,height=3508,left=160,top=640
  const ink='#201813',red='#fa4b25'
  function paint(data,overlay){
    const canvas=document.createElement('canvas')
    canvas.width=width;canvas.height=height
    const c=canvas.getContext('2d',{willReadFrequently:true})
    const rect=(x,y,w,h,f=ink)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
    const label=(s,x,y,size,font='Geist',weight=480,col=ink,w=2160)=>{
      c.fillStyle=col;c.font=weight+' '+size+'px "'+font+'"';c.fillText(s,x,y,w)
    }
    rect(0,0,width,height,'white')
    if(!overlay)rect(78,78,2324,2460,red)
    const fg=overlay?'black':ink
    label(overlay?'02    /    CLEAR FILM':'01    /    PAPER',left,175,46,'Geist Mono',700,fg)
    rect(left,209,2160,4,fg)
    label(overlay?'SLIDING MASK':data.name.toUpperCase(),left-10,444,207,'Geist',880,fg)
    if(overlay){
      for(const y of [544,2536])for(let x=80;x<2400;x+=38)rect(x,y,21,2,'black')
      label('TRIM AFTER CHECKING SCALE',left,529,30,'Geist Mono',580,'black')
      for(let x=-90;x<2250;x+=30)rect(left+x+4,top,27,1800,'black')
    }else{
      rect(left-15,top-15,2190,1830)
      const layer=document.createElement('canvas')
      layer.width=2160;layer.height=1800
      for(let n=0;n<6;n++){
        directions.printFrame(n,layer,data)
        for(let x=n*5;x<2160;x+=30)c.drawImage(layer,x,0,5,1800,left+x,top,5,1800)
      }
    }
    for(const x of [106,2374])for(const y of [586,2494]){
      rect(x-25,y-1,50,3,'black');rect(x-1,y-25,3,50,'black')
    }
    const lines=overlay?[
      'Print black ink on clear film. Check the 100 mm bar, then trim along the dashed lines.',
      'Keep all four crosses. Align them with the paper, then slide the film sideways.',
      'Each 2.54 mm of travel cycles through six poses. Keep the sheets flat against each other.',
      'Test both pages on the same printer before making a larger poster.'
    ]:[
      'Print this page on white paper and page 2 on printer-compatible clear film.',
      'Choose actual size for both pages. Both calibration bars should measure 100 mm.',
      'Line up the four crosses and slide the film slowly to the right, about 2.5 mm.',
      'If diagonal bands appear, rotate the film slightly until the stripes run vertically.'
    ]
    label(overlay?'Keep this side facing you.':data.action,left,2700,82,'Geist',720)
    lines.forEach((s,i)=>label(s,left,2811+74*i,45))
    const start=(width-3000/2.54)/2
    rect(start,3320,3000/2.54,3)
    for(let n=0;n<=10;n++)rect(start+300*n/2.54,3308,3,27)
    label('100 mm',start-200,3334,36,'Geist Mono')
    label('ACTUAL SIZE',start+1220,3334,36,'Geist Mono')
    return canvas
  }
  async function encode(canvas,mask){
    const pixels=canvas.getContext('2d').getImageData(0,0,width,height).data
    const data=new Uint8Array(width*height*(mask?1:3))
    for(let i=0,j=0;i<pixels.length;i+=4){
      data[j++]=pixels[i]
      if(!mask){data[j++]=pixels[i+1];data[j++]=pixels[i+2]}
    }
    canvas.width=canvas.height=1
    const pipe=new Blob([data]).stream().pipeThrough(new CompressionStream('deflate'))
    return new Uint8Array(await new Response(pipe).arrayBuffer())
  }
  async function pdf(data){
    const parts=[],offsets=[0],encoder=new TextEncoder()
    let offset=0
    function write(s){
      const b=typeof s==='string'?encoder.encode(s):s
      parts.push(b);offset+=b.length
    }
    function obj(...chunks){
      const i=offsets.length
      offsets.push(offset);write(i+' 0 obj\n');chunks.forEach(write);write('\nendobj\n')
    }
    write('%PDF-1.4\n')
    obj('<< /Type /Catalog /Pages 2 0 R >>')
    obj('<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>')
    for(const mask of [false,true]){
      const id=offsets.length,w=width*.24,h=height*.24
      const stream='q '+w+' 0 0 '+h+' 0 0 cm /Print Do Q'
      const raster=await encode(paint(data,mask),mask)
      obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Print '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R >>')
      obj('<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream')
      obj('<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /Device'+(mask?'Gray':'RGB')+' /BitsPerComponent 8 /Interpolate false /Filter /FlateDecode /Length '+raster.length+' >>\nstream\n',raster,'\nendstream')
    }
    const xref=offset
    write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
    for(const n of offsets.slice(1))write(String(n).padStart(10,'0')+' 00000 n \n')
    write('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
    return new Blob(parts,{type:'application/pdf'})
  }
  return {pdf}
})()
