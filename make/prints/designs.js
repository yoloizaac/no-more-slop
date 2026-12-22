// The timecodes identify finished frames in the supplied @composedbyyou reel.
// The library carries new photographs and independent, editable compositions.
const posterKit=(()=>{
  const designs=[
    {
      id:'afterlight',name:'Afterlight',at:'05.77',technique:'Circle and horizon',
      why:'Leave the upper half quiet. A fine circle ties the distant figure to the small mark above it.',
      steps:['Centre the figure low in the frame.','Pull a burgundy field down to the horizon.','Add the ring, margin rules and a tiny signature.'],
      prompt:'Split the sheet exactly in half. Set the photograph below the fold with a lone figure surrounded by sky. Cross the horizon with one circular hairline and a narrow inset frame. Set a small centred monogram and three restrained groups of marginal text. Use a warm, grainy print finish.',
      fields:[['Title','AFTERLIGHT'],['Monogram','AL'],['Horizon line','The last light on the ridge'],['Closing lines','Somewhere between\nleaving and arriving']],
      colours:['#692737','#fff2db','#cd5a4a'],photo:'ridge',crop:[33,49,134],
      by:'Hristina Šatalova',url:'https://unsplash.com/photos/silhouette-of-person--wUA26evUy0'
    },
    {
      id:'night-run',name:'Night Run',at:'06.83',technique:'Interrupted grid',
      why:'Read the red gaps as words. The taxi stays whole in the centre while the edges break into tiles.',
      steps:['Crop a night photograph into a square.','Remove cells from a five-column grid.','Fit three words into the gaps and crop a giant word at the foot.'],
      prompt:'Make an intense red street poster. Use one nocturnal action photograph, cut into a five-by-five grid of square cells without moving their contents. Leave stepped gaps for a three-part headline in compact white type. Push enormous black lettering off the bottom edge. Add a right-aligned closing line across the boundary.',
      fields:[['First word','DON’T'],['Second word','EVER'],['Third word','STOP'],['Closing lines','UNTIL THERE\nIS NOTHING LEFT\nTO GIVE'],['Cropped word','FREE']],
      colours:['#c62325','#fff1df','#100d10'],photo:'taxi',crop:[52,50,100],
      by:'Simone Mascellari',url:'https://unsplash.com/photos/a-taxi-speeds-through-a-blurry-city-street-at-night-z8BTlpWMS5E'
    },
    {
      id:'ordinary-days',name:'Ordinary Days',at:'08.90',technique:'Halftone echo',
      why:'Print the same scene twice. A field of dots above the photograph brings the gesture across the table into focus.',
      steps:['Frame a table in a street café.','Repeat its occupants as a halftone in vermilion.','Scatter the same sentence across both halves.'],
      prompt:'Make a two-part editorial poster. The lower half is a candid café photograph. Above it, print an isolated high-contrast halftone echo of the people on a solid vermilion field. Thread a single lowercase italic sentence through both images with small offsets between words. Place the catalogue number across the seam.',
      fields:[['Sentence','nobody remembers the ordinary days while they are living them'],['Number','027'],['Series','HUMAN STUDY']],
      colours:['#db3b16','#fff1dc','#291707'],photo:'table',crop:[70,72,290],
      by:'MChe Lee',url:'https://unsplash.com/photos/people-sitting-at-outdoor-restaurant-table-aU7487fs_HI'
    },
    {
      id:'design-culture',name:'Design Culture',at:'09.67',technique:'Reverse type',
      why:'Set the second line in reverse. A red block, a line pattern and a few circles balance two very heavy words.',
      steps:['Divide the page into unequal bands.','Fit a condensed headline across each band.','Repeat the side note and set the red information block.'],
      prompt:'Build a Swiss typographic broadside without a photograph. Two huge condensed words should share a baseline grid, the first reversed out of black and the second printed on warm ivory. Keep the countershapes open. Use a vermilion block, a tightly ruled square and a few registration circles. Contrast the two main words with tiny reading matter.',
      fields:[['Upper line','DESIGN'],['Lower line','CULTURE'],['Side note','YOU’RE TOO\nGOOD TO NOT\nTRY.'],['Red panel','GOOD TASTE\nCOMPOUNDS.'],['Corner','IDEAS\nSHAPED.\nDETAILS\nOBSESSED.']],
      colours:['#131112','#f4e9dc','#f3120b']
    },
    {
      id:'make-space',name:'Make Space',at:'10.30',technique:'Optical overlap',
      why:'An off-centre blur pulls against the right-aligned type. The small repeat on the left keeps the sentence readable at a glance.',
      steps:['Place three thin rings and an ink cloud on warm paper.','Alternate upright and italic lines down the right edge.','Overprint the middle in red and echo the full line in miniature.'],
      prompt:'Arrange a six-line sentence down the right edge of a warm neutral poster. Alternate an upright and a slanted sans serif, tightening the middle word until letters touch. Overprint the middle lines in vermilion. Put fine circles behind the type, a soft grainy black spot off centre and a miniature repeat at left. Bracket the last word.',
      fields:[['Six lines','Make\nYour\nSpace\nFeel\nLike\n[You]'],['Top note','A HEALTHY SPACE\nMAKES YOU FOCUS'],['Lower note','ANY AMOUNT OF EFFORT\nIS STILL EFFORT.']],
      colours:['#e7dbd1','#211e1d','#ec160d']
    }
  ]
  const key=d=>'print-'+d.id
  const dir=d=>(d.set||(d.poem?'poems':'prints'))+'/'
  // The first five sheets are 2:3. Every later one is 3:4.
  const height=(d,width)=>Math.round(width*(d.poem||d.set?4/3:3/2))
  const full=d=>d.poem||d.set?1800:1600
  const sources=d=>d.sources||(d.by?[['Photo by '+d.by,d.url]]:[])
  const thumb=d=>dir(d)+d.id+'.webp'
  const photo=d=>dir(d)+d.photo+'.webp'
  const defaults=d=>({text:d.fields.map(f=>f[1]),colours:[...d.colours],crop:[...(d.crop||[])],grain:d.poem?68:d.set?50:45,
    ...Object.fromEntries((d.controls||[]).map(c=>[c[0],c[4]])),
    ...(d.poem?{level:25,fade:44,dots:5,warmth:d.id==='close'?60:12,inset:true,depth:true,strokes:[]}:{})})
  const series=[
    {id:'studies',name:'Poster studies',author:'@composedbyyou',reel:'DfGIrRLS1vb',items:designs,base:'prints/poster-studies',
      covers:['night-run','make-space'],about:'Five editable interpretations with new photography.'},
    {id:'poems',name:'Halftone poems',author:'@charles.unemployed',reel:'DhLlZLVxGcj',items:poemSeries,base:'poems/halftone-poems',
      covers:['close','dawn'],about:'Seven photographs, seven short poems.'},
    {id:'swiss',name:'Neo-Swiss posters',author:'@charles.unemployed',items:swissSeries,base:'swiss/neo-swiss-posters',
      covers:['blue-hour','signal'],about:'Seven posters, built one printed layer at a time.'},
    {id:'pairs',name:'Style pairs',author:'@charles.unemployed',items:pairSeries,base:'pairs/style-pairs',
      covers:['cherry','two-thousandth'],about:'Four posters. Each joins two styles that already share a shape.'},
    {id:'nights',name:'Pixel nights',author:'@borish.dwg',reel:'DhOmdjkxwBM',items:nightSeries,base:'nights/pixel-nights',
      covers:['low-tide','slow-honey'],about:'Four sleepers, one room. The ceiling fan changes who is in the bed.'}
  ]
  // Two of the reels came as files, so their credit opens the author’s page.
  for(const s of series)s.source='https://www.instagram.com/'+(s.reel?'reel/'+s.reel:s.author.slice(1))+'/'
  function collection(params){
    return series.find(s=>s.items.some(d=>d.id===params.get('poster'))) ||
      series.find(s=>s.reel===params.get('reel')||s.id===params.get('series')) || series[0]
  }
  return {designs,all:series.flatMap(s=>s.items),series,collection,key,thumb,photo,defaults,height,full,sources}
})()
