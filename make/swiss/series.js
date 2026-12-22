// Seven sheets built in printing order. Each step adds one layer to the last.
// A control is [key, label, lowest, highest, start].
const swissSeries=(()=>{
  const entries=[
    {
      id:'press-night',name:'Press Night',technique:'Ten layers, no photo',
      why:'The slanted edge stays hard until the type is set. Then it dissolves, and one gradient ties black, red and paper together.',
      steps:['Fill the sheet with warm red.','Overprint black with a slanted edge.','Set one katakana word low on the left.',
        'Add a monospaced list.','Set the headline tight in condensed type.','Add a small printer’s note.',
        'Number the sheet.','Dissolve black through red into paper.','Print grain over everything.',
        'Add a register mark, the year and two circles.'],
      prompt:'Fill the sheet with warm red and overprint black with one edge rising to the right. Place a katakana word low on the left, a five-line monospaced list above it and a three-line condensed grotesk headline at the top. Add a two-line printer’s note and a sheet number. Only then dissolve the black edge through red into cream paper with visible grain. Finish with a register mark, the year and two overlapping circles.',
      fields:[['Headline','OPEN\nPRESS\nNIGHT'],['List','FRIDAY\n18 JUNE\n18.00 TO 22.00\nDOCK STUDIO\nBRING PAPER.'],['Printer’s note','PRINTED IN WARM RED AND BLACK\nON UNCOATED STOCK.'],['Katakana','インク'],['Number','01'],['Year','2027']],
      colours:['#efe3d0','#0c0a0a','#ff3b2c'],controls:[['edge','Edge',20,80,50],['soft','Softness',5,100,50],['angle','Angle',0,60,25]]
    },
    {
      id:'blue-hour',name:'Blue Hour',technique:'Dissolve as a scale',
      why:'The gradient carries information. Left to right, it follows the sun from the horizon to 18 degrees below it.',
      steps:['Start with cool white paper.','Set one numeral far larger than everything else.','Overprint a hard bar of blue.','Turn the headline and run it up the side.',
        'Set the facts under the numeral.','Rule an axis along the foot, one mark per degree.','Dissolve paper into blue and blue into black.','Add the kanji for blue.','Print grain, then mark six degrees.'],
      prompt:'Turn a gradient into an axis. Fade cool white paper into cobalt and then black from left to right, with visible grain. Rule a scale of 18 degrees along the foot and mark the end of civil, nautical and astronomical twilight. Set one enormous condensed numeral at the top left, a vertical headline on the dark side and a short monospaced note.',
      fields:[['Headline','BLUE HOUR'],['Note','CIVIL TWILIGHT ENDS\nWHEN THE SUN IS\nSIX DEGREES BELOW\nTHE HORIZON.'],['Numeral','6°'],['Kanji','青'],['Number','02']],
      colours:['#f3f2ee','#08090f','#1a3cf0'],controls:[['edge','Edge',10,70,36],['soft','Softness',5,100,50]]
    },
    {
      id:'high-ground',name:'High Ground',technique:'Sun behind the ridge',
      why:'A flat red disc behind a gritty black and white ridge puts two kinds of printing in one glance. The mountain dissolves so type can sit on paper.',
      steps:['Start with warm paper.','Cut the ridge out of its sky.','Push the rock to hard black and white.','Slide a red disc behind the summit.','Set the headline on top.',
        'Run the kanji down the edge.','Dissolve the mountain’s foot and half the sun.','List the height and position.','Print grain, then mark the summit.'],
      prompt:'Cut a mountain ridge away from its sky and push it to gritty black and white. Slide a flat vermilion disc behind the summit. Dissolve the foot of the mountain and the lower half of the disc into warm paper with coarse grain. Set a two-line condensed headline at the top left, two kanji down the right edge and a monospaced list with the real height and coordinates.',
      fields:[['Headline','HIGH\nGROUND'],['List','GRAND TETON\n4,199 M\n43.741 N\n110.802 W'],['Credit','ANSEL ADAMS, 1942\nNATIONAL ARCHIVES'],['Kanji','高地'],['Number','03']],
      colours:['#ebe5da','#100f0e','#ff4527'],photo:'tetons',crop:[39,50,146],controls:[['sun','Sun size',90,330,215],['edge','Fade line',40,95,72]],
      sources:[['Photograph by Ansel Adams, public domain','https://commons.wikimedia.org/wiki/File:Adams_The_Tetons_and_the_Snake_River.jpg']]
    },
    {
      id:'wild-forms',name:'Wild Forms',technique:'Photograph as a negative',
      why:'Flip a plant photographed on white paper and it starts to glow. The headline inverts whatever it touches, so you can slide the plant behind it.',
      steps:['Lay the photograph over the full sheet.','Flip the tones, so white paper turns black.','Deepen the black, then slide the plant down to leave room for type.','Set the headline so it inverts whatever it crosses.','Add the kanji.',
        'Set the facts in a hairline box.','Print grain, then add the number and mark.'],
      prompt:'Take a plant photographed against plain white and flip it to a negative so the plant glows on black. Let it rise from the foot of the sheet. Set a two-line condensed headline at the top left that inverts the picture wherever they cross. Add one kanji, a hairline box with three lines of monospaced facts, coarse grain and a small register mark.',
      fields:[['Headline','WILD\nFORMS'],['Facts','ACANTHUS MOLLIS\nKARL BLOSSFELDT\nPUBLISHED 1928'],['Note','FLIPPED TO\nA NEGATIVE'],['Kanji','花'],['Number','04']],
      colours:['#f4f1ea','#070708','#ff5a36'],photo:'acanthus',crop:[42,46,134],controls:[['edge','Contrast',10,90,50]],
      sources:[['Photograph by Karl Blossfeldt, public domain','https://commons.wikimedia.org/wiki/File:Karl_Blossfeldt._Acanthus_mollis,_1928.jpg']]
    },
    {
      id:'signal',name:'Signal',technique:'Glow and a real barcode',
      why:'Coarse grain keeps the glow from looking like a screen effect. The barcode is a real Code 128. In the full-size PNG it scans as the words you type.',
      steps:['Print the sheet black.','Set the headline in the dark corner.','Run a pale strip down the right edge.','Turn the strip into brushed grey.','Light a red glow off centre.','Add the kanji and the list.','Encode the last line as a barcode.','Print grain, then number the strip.'],
      prompt:'Print the sheet black and light one off-centre glow that runs from cream through orange and red back to black, with coarse grain. Put a narrow strip of brushed grey down the right edge. Set a three-line condensed headline at the top left and a short monospaced list below. Add a working Code 128 barcode on a pale label at the foot, dark bars on light, and the sheet number on the strip.',
      fields:[['Headline','SIGNAL\nOVER\nNOISE'],['List','TURN THE GRAIN UP\nUNTIL THE COLOUR\nFEELS PRINTED.'],['Kanji','信号'],['Barcode','NO MORE SLOP 05'],['Number','05']],
      colours:['#f3e4cf','#090707','#ff2a14'],controls:[['size','Glow size',30,100,62],['across','Glow across',0,100,58],['down','Glow down',0,100,52]]
    },
    {
      id:'second-thoughts',name:'Second Thoughts',technique:'Sliced portrait',
      why:'Cut the head into bands and slide each one sideways. Keep the eye and mouth whole so the face still reads.',
      steps:['Start with pale paper.','Cut the head out and print it in black and white.','Slice it into seven bands.','Slide the bands apart.','Dissolve green up from the corner.','Set the headline over the hair.','Add the kanji for second thoughts.','List the facts, then print grain and the last marks.'],
      prompt:'Cut a sculpted head in profile away from its background and print it in black and white. Slice it into seven horizontal bands and slide them sideways by uneven amounts, leaving the eye and mouth whole. Dissolve one green from the lower corner into pale paper with visible grain. Add a two-line condensed headline, two kanji and a monospaced list.',
      fields:[['Headline','SECOND\nTHOUGHTS'],['List','HEAD OF A WOMAN\nROMAN, 100S CE\nMARBLE, 33 CM'],['Note','SEVEN SLICES,\nONE FACE'],['Kanji','再考'],['Number','06']],
      colours:['#e9e8e0','#0d0f0d','#12b45b'],photo:'marble',crop:[50,38,100],controls:[['shift','Slice shift',0,100,46],['soft','Softness',5,100,50]],
      sources:[['Marble and photograph, Cleveland Museum of Art, CC0','https://www.clevelandart.org/art/1993.228']]
    },
    {
      id:'look-twice',name:'Look Twice',technique:'A small thing, enlarged',
      why:'At this size the etched lines become the texture. The red mark sits on the pupil, so the poster looks at you before you read it.',
      steps:['Start with warm paper.','Enlarge the etching until two eyes cross the sheet.','Harden the lines to solid ink.','Let the top and bottom edges break up.','Set the headline as wide as the eyes.','Run the kanji for double take down the side.','Add the facts.','Print grain, then mark one pupil in red.'],
      prompt:'Enlarge a tiny etching until a pair of eyes runs across the full sheet. Harden the lines to solid black ink and let the top and bottom edges break up into grain. Set a two-line condensed headline above, as wide as the picture. Add three kanji, a short monospaced list with the real plate size and one red register mark centred on a pupil.',
      fields:[['Headline','LOOK\nTWICE'],['Facts','REMBRANDT, 1630\nETCHING, 73 × 61 MM\nTHIS STRIP IS 17 MM WIDE'],['Kanji','二度見'],['Number','07']],
      colours:['#f3eee4','#0b0a0a','#ff3a20'],photo:'eyes',crop:[50,50,100],controls:[['edge','Ink weight',20,80,52]],
      sources:[['Etching by Rembrandt, Cleveland Museum of Art, CC0','https://www.clevelandart.org/art/1947.487']]
    }
  ]
  return entries.map(d=>({...d,set:'swiss',crop:d.crop||[]}))
})()
