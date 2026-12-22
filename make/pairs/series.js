// Four posters. Each one starts from two styles that already share a shape.
// A control is [key, label, lowest, highest, start].
const pairSeries=(()=>{
  const entries=[
    {
      id:'maansteen',name:'Maansteen',technique:'Dutch Golden Age and Space Age',
      pair:[['DUTCH GOLDEN AGE','JOHANNES VERMEER, ABOUT 1665'],['SPACE AGE','NASA, MOON MAPPED FROM ORBIT']],
      shared:'BOTH HAVE ONE BRIGHT BALL, LIT FROM THE LEFT.',
      why:'A pearl and the Moon are the same drawing: one bright ball, lit from the left. Swap one for the other and the portrait changes scale.',
      steps:['Put the two styles side by side.','Trace what both already have: one bright ball, lit from the left.','Hang the Moon where the pearl was. The light still agrees.'],
      prompt:'Pair a Dutch Golden Age portrait with a Space Age photograph of the Moon. Find what they already share: one bright ball, lit from the left. Cut the sitter out on a black sheet and hang the Moon from the ear in place of the pearl, about ten times its size. Keep the light coming from the same side. Set the Dutch word for moonstone in heavy condensed capitals in the dark space, with short monospaced credits.',
      fields:[['Headline','MAAN\nSTEEN'],['Meaning','DUTCH FOR\nMOONSTONE'],['Painting','GIRL WITH A PEARL EARRING\nJOHANNES VERMEER\nABOUT 1665'],['Moon','MOON MAPPED BY\nLUNAR RECONNAISSANCE ORBITER\nNASA SVS 4720']],
      colours:['#f2ead9','#080909','#ff4a2b'],controls:[['moon','Moon size',10,100,46]],
      sources:[['Painting by Johannes Vermeer, public domain','https://commons.wikimedia.org/wiki/File:Meisje_met_de_parel.jpg'],['Moon map by NASA’s Scientific Visualization Studio','https://svs.gsfc.nasa.gov/4720']]
    },
    {
      id:'yudachi',name:'Yūdachi',technique:'Japanese print and Swiss design',
      pair:[['JAPANESE PRINT','UTAGAWA HIROSHIGE, 1857'],['SWISS DESIGN','PARALLEL LINES, ONE GROTESK']],
      shared:'BOTH ARE BUILT FROM PARALLEL LINES.',
      why:'Hiroshige drew rain as ruled lines. Swiss designers built letters from them. Here the same lines spell the word, then fall on the bridge.',
      steps:['Put the two styles side by side.','Trace what both already have: parallel lines.','Let the rain spell the word, then fall into the print.'],
      prompt:'Pair a Japanese woodblock print of rain with Swiss modernist design. Find what they already share: parallel lines. Rule the top half of the sheet with fine slanted lines and thicken them wherever they cross a huge condensed word, so the rain spells it. Let the same lines thin out and fall into the print below. Copy the angle of the printed rain. Use the ink blue, the paper colour and one red label.',
      fields:[['Headline','YŪ\nDACHI'],['Label','A SUDDEN\nEVENING SHOWER\n\nUTAGAWA HIROSHIGE\nSHIN-OHASHI BRIDGE\n1857'],['Kanji','夕立']],
      colours:['#f0eadc','#15304d','#d9452f'],controls:[['rain','Line weight',40,100,74]],
      sources:[['Print by Utagawa Hiroshige, Art Institute of Chicago, public domain','https://www.artic.edu/artworks/64447']]
    },
    {
      id:'cherry',name:'Cherry',technique:'Vintage type and botanical print',
      pair:[['VINTAGE TYPE','AFTER GIAMBATTISTA BODONI'],['BOTANICAL PRINT','WILLIAM HENRY PRESTELE, 1892']],
      shared:'BOTH HANG A BALL FROM A THIN STALK.',
      why:'A Bodoni r ends in a ball on a hairline. A cherry is a ball on a stalk. Put one in place of the other and the word grows its own fruit.',
      steps:['Put the two styles side by side.','Trace what both already have: a ball on a thin stalk.','Let the letters fruit, and let the leaves in between them.'],
      prompt:'Pair a high-contrast Bodoni-style typeface with a botanical painting of cherries. Find what they already share: a ball on a thin stalk. Set the word in huge lower case and replace the ball at the end of each c, r and y with a painted cherry. Turn the hairline into a green stalk. Weave the branch and leaves behind some letters and in front of others. Use one deep red, ivory type and a small caption.',
      fields:[['Word','che\nrry'],['Facts','NEWBERG, OREGON\n18 JULY 1892'],['Credit','W. H. PRESTELE\nUSDA, 1892'],['Variety','Black Republican']],
      colours:['#f2b3ab','#1a0a0d','#4d7f35'],controls:[['fruit','Cherry size',60,150,100]],
      sources:[['Watercolour by William Henry Prestele, USDA, public domain','https://commons.wikimedia.org/wiki/File:Pomological_Watercolor_POM00004651.jpg']]
    },
    {
      id:'two-thousandth',name:'1/2000',technique:'Motion study and HUD graphics',
      pair:[['MOTION STUDY','EADWEARD MUYBRIDGE, 1878'],['HUD GRAPHICS','LINES THAT MEASURE']],
      shared:'BOTH USE A LINE AS A RULER.',
      why:'Muybridge’s wires, 27 inches apart, set the columns. Type 1/60 as the exposure and the horse blurs by the distance it would have moved.',
      steps:['Put the two styles side by side.','Trace what both already have: lines that measure.','Turn the wires into the grid and read the picture off it.'],
      prompt:'Pair a Victorian motion study with HUD graphics. Find what they already share: a line used as a ruler. Print the galloping horse in black on signal yellow and run its background wires the full height of the sheet as the column grid. Set the exposure, 1/2000, as wide as the grid. Add thin red brackets with the real measurements: 27 inches between wires, about 13 inches from the ground to the lowest hoof. Finish with a strip of the other frames along the foot.',
      fields:[['Exposure','1/2000'],['Line','OF A SECOND, OR LESS. ALL FOUR HOOVES ARE OFF THE GROUND.'],['Subject','SALLIE GARDNER\nPALO ALTO TRACK\n19 JUNE 1878'],['Credit','EADWEARD\nMUYBRIDGE\nFRAME 3']],
      colours:['#ffd21c','#0d0c09','#e32a12'],controls:[],
      sources:[['Photographs by Eadweard Muybridge, public domain','https://commons.wikimedia.org/wiki/File:The_Horse_in_Motion_high_res.jpg']]
    }
  ]
  return entries.map(d=>({...d,set:'pairs',photo:d.id+'-art',crop:[]}))
})()
