// A second series. The times point into Charles Liu's public reel, not our film.
const poemSeries=(()=>{
  const entries=[
    {
      id:'close',name:'Close',technique:'Three pelicans',frame:[500,0,1,0],
      why:"Three bills turn towards the middle. Let the centre bird interrupt the word where the O opens.",
      verse:["Three shadows fold\ninto one wake.","The tide goes out.\nThey stay."],ink:'#093d39',accent:'#4a8277',
      by:"Deborah Varrie",url:'https://unsplash.com/photos/three-white-pelicans-swim-near-rocks-in-calm-water-En2DAvTscIE'
    },
    {
      id:'gather',name:'Gather',technique:'Sunflower field',frame:[529,24,1.04,438],
      why:"Let the bouquet fill the space where a face would be. Keep enough of the first and last letters visible to read the word.",
      verse:["An armful of suns,\na sleeve full of seeds.","All the way home,\npetals in my shoes."],ink:'#514510',accent:'#857033',
      by:"Madalyn Cox",url:'https://unsplash.com/photos/person-holding-bunch-of-sunflowers-in-field-hWCP1kx-5WE'
    },
    {
      id:'muse',name:'Muse',technique:'Scarlet portrait',frame:[500,44,1.01,473],
      why:"Run the arch of the scarf through the centre letters. Pick the ink from the darker folds of the fabric.",
      verse:["She ties a small knot\nbelow her chin.","The rest of the red\ngoes where it likes."],ink:'#ac2230',accent:'#8f3934',
      by:"mahdi chaghari",url:'https://unsplash.com/photos/a-woman-with-a-red-scarf-around-her-head-fTrCeM7ikGI'
    },
    {
      id:'graze',name:'Graze',technique:'Pasture',frame:[493,237,2.09,491],
      why:"Keep the horizon low and the horse broad in the frame. The curve of its back takes the place of a straight underline.",
      verse:["The field is quiet\nabove the grass.","At ground level,\na thousand small cuts."],ink:'#36482b',accent:'#637040',
      by:"Boys in Bristol Photography",url:'https://unsplash.com/photos/a-white-horse-grazing-on-a-lush-green-field-Q8mQTxgiY-c'
    },
    {
      id:'dawn',name:'Dawn',technique:'Single rose',frame:[444,75,1.72,492],
      why:"Set the flower slightly off centre. Put the edges of the petals in front of the type, leaving the stem against a soft field.",
      verse:["In the hour before\nthe kettle sings,","a red cup opens\nalong the fence."],ink:'#b32125',accent:'#843224',
      by:"Grey Cat",url:'https://unsplash.com/photos/red-rose-in-green-garden-MzGS_QJp0qo'
    },
    {
      id:'spring',name:'Spring',technique:'Window light',frame:[523,244,1.02,484],
      why:"Let the window disappear into the paper. Keep a thin rim of sunlight around the hair where it meets the headline.",
      verse:["I moved my chair\ntowards the window.","By four, the light\nhad moved again."],ink:'#7c3723',accent:'#ab5b38',
      by:"Felicia Varzari",url:'https://unsplash.com/photos/young-woman-with-short-brown-hair-backlit-by-sun-Phz4l-BWJnY'
    },
    {
      id:'open',name:'Open',technique:'Three roses',frame:[580,9,1.47,488],
      why:"Follow the three blooms up the diagonal. Let the highest flower cross the headline and leave the other two in full colour.",
      verse:["One petal lets go.\nThe next holds on.","The bowl is full\nbefore the rain."],ink:'#ad224c',accent:'#9e4960',
      by:"Tey Lovius",url:'https://unsplash.com/photos/three-beautiful-pink-roses-blooming-in-a-garden---LiT5X4ky0'
    }
  ]
  return entries.map((d,i)=>({
    ...d,poem:true,photo:d.id+'-source',at:i?'13.90':'11.67',crop:[50,50,100],
    colours:['#f9f2e1',d.ink,d.accent],
    fields:[['Headline',d.name.toUpperCase()],['First verse',d.verse[0]],['Second verse',d.verse[1]],['Photo label','ORIGINAL']],
    steps:['Study the uncropped photograph. Leave room for a word above the subject.',
      'Dissolve the background into warm paper with a screen of dots.',
      'Set a serif word behind the foreground, split the poem in two and pin the original in the corner.'],
    prompt:'Start with the full photograph. Crop it into the lower two thirds of a vertical page. Fade into textured paper using progressively smaller dots. Place one large serif word behind the subject and keep the outline sharp. Add two short monospaced verses and a miniature of the original photograph at the top right. '+d.why
  }))
})()
