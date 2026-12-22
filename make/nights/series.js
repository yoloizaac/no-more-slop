// Four sleepers, one room. The ceiling fan changes who is in the bed.
// A control is [key, label, lowest, highest, start].
const nightSeries=(()=>{
  const entries=[
    {
      id:'low-tide',name:'Low Tide',title:'LOW TIDE',who:'tide',face:'stencil',technique:'A diver and a leaking dream',
      why:'The helmet is the only shiny thing in the room, so the eye lands there first. The rest of the picture is three materials and one lamp outside.',
      line:'THE SEA CAME TOO',time:'01:10',next:'NEXT: MOTH SEASON 02:25',colour:'#ff9b3d',
      subject:'A deep-sea diver in a brass helmet, with an air hose trailing off the bed and a starfish on the sheet'
    },
    {
      id:'moth-season',name:'Moth Season',who:'moth',face:'swash',technique:'A moth with its wings tucked in',
      why:'The wings go under the blanket and over the edge of the bed. Letting a shape leave its frame makes the bed look small.',
      line:'LEAVE THE LIGHT ON',time:'02:25',next:'NEXT: KNIGHT OFF 03:40',colour:'#f6e7c8',
      subject:'A person-sized moth with feathered antennae, a fur collar and patterned wings spread across the bed'
    },
    {
      id:'knight-off',name:'Knight Off',who:'knight',face:'gothic',technique:'A knight on a day off',
      why:'Steel, red feather, nothing else. Each plate slides under the next, so the light finds an edge every few pixels.',
      line:'NO DRAGONS UNTIL MONDAY',time:'03:40',next:'NEXT: SLOW HONEY 05:05',colour:'#ff4d5a',
      subject:'A knight in full plate armour with a red ostrich plume, a sword laid beside them'
    },
    {
      id:'slow-honey',name:'Slow Honey',who:'honey',face:'syrup',technique:'A beekeeper and an open jar',
      why:'You see the face through every other pixel of the veil. The joke is on the left: the jar tipped over hours ago.',
      line:'THE BEES ARE STILL UP',time:'05:05',next:'NEXT: LOW TIDE 01:10',colour:'#ffc62e',
      subject:'A beekeeper in a straw hat and veil, a tipped jar pouring honey over the edge of the bed, a few bees awake'
    }
  ]
  // A project keeps 380 characters of notes. These and the credit have to fit.
  const steps=[
    'Draw the room flat, seen from the ceiling.',
    'Put someone in the bed. The room stays the same.',
    'Turn the light out. Eight tones of one purple.',
    'Let one colour in through the blinds, bent over the body.',
    'Break the soft edges into checks.',
    'Add the title at full size, so the type stays sharp.',
    'Bring in the fan. When it passes, someone else is asleep.'
  ]
  return entries.map((d,i)=>({...d,set:'nights',steps,crop:[],
    prompt:'Make a pixel art poster of one bedroom seen straight down from the ceiling, 360 × 480 pixels, enlarged with hard edges. '+d.subject+', asleep on their back with one arm behind the head and one knee up. '+
      'Build the picture from eight tones of one dark purple. Let a single acid colour in through half-open blinds, in bands that bend over the body, and blend the steps with an ordered checkerboard. '+
      'Stand the title along the left side of the bed at full resolution. Add an orange alarm clock, a sleeping cat at the foot of the bed and one blade of a ceiling fan across the top edge. '+
      'For a series, change only the sleeper, the title and the clock. Let the passing blade make the swap.',
    fields:[['Title',d.title||d.name],['Second line',d.line],['On the blade',d.next],['Clock',d.time],['Number','NIGHT '+(i+1)+' OF 4']],
    colours:[d.colour,'#8a5a88','#c8f135'],
    controls:[['fan','Fan blade',0,100,10],['lamp','Light angle',28,66,42]]
  }))
})()
