// Each reference is a sequence, with an editable example and a separate direction for each shot.
const guide=(()=>{
  const formats={slides:'PowerPoint',website:'Website design',hackathon:'Hackathon demo',explainer:'Explainer',launch:'Product launch',video:'Short video'}
  const kinds={feature:'Split page',plate:'Art and caption',spread:'Editorial cover',frame:'Caption below',poster:'Full image',type:'Type only',compare:'Storyboard pair',film:'Title over image'}
  const themes={
    linen:['Linen','#f5f0e3','#191e1b','#bb3826','Georgia'],
    signal:['Signal','#ff592e','#191914','#fff7d6','Arial'],
    night:['After dark','#0e1524','#faf4e7','#ff7348','Arial'],
    print:['Ultramarine','#1b32a4','#fff8e2','#bdf879','Arial'],
    pine:['Evergreen','#123f37','#f2f2cf','#ffbe3c','Georgia'],
    pool:['Ice','#d5f0f0','#102c46','#aa382a','Arial'],
    cinema:['Cinema','#0a0b0e','#f4f2eb','#ddac70','Georgia'],
    blush:['Rose','#f1bcce','#391b33','#8d3321','Georgia']
  }
  const library=[]
  function add(id,format,name,theme,hero,why,method,shots,extra={}){
    const beats=shots.map(([seconds,role,title,body,art,layout,cue,voice='',second=''])=>
      ({seconds,role,title,body,art,layout,cue,voice,second}))
    library.push({id,format,name,theme,hero,why,method,beats,...extra})
  }
  add('fix','hackathon','Show the fix','night','collision',
    'Reproduce one failure, run the build and show the same case passing.',
    'Keep the input and camera position identical in both runs. Leave the result visible while you say what changed. Label a simulation if you cannot run it live.',[
    [4,'Problem','A double booking','Two bands. One rehearsal room.','collision','feature','Show the two bookings on the same afternoon.','Both bands booked the same room for Friday.'],
    [6,'Reproduce','Where the times overlap','Room 02, Friday afternoon','collision','frame','Use a real failed input. Hold on the overlap so the audience can find it.','The first session ends at four. The second starts at three.'],
    [6,'Demo','Move the second session','Start it at four instead.','resolved','frame','Repeat the earlier view. Change just one field and show the response.','We move the second rehearsal into the next free slot.'],
    [5,'Proof','One room, two rehearsals','The bookings now meet at 4 pm.','resolved','feature','Bring back the original input beside the result if it helps.','The first band can finish before the next band starts.'],
    [4,'Close','Try another conflict','Choose a start time for the next run.','studio','type','Invite the judges to choose the next test.','What time should we try next?']
  ],{project:'Rehearsal room',tags:'live demo before after test proof product software screenshot'})
  add('field','slides','A field guide','linen','book',
    'Open a talk with an object, then examine one detail per slide.',
    'Keep the page edge, title position and margins fixed. Alternate a wide view with a detail. Use speaker notes for the explanation.',[
    [4,'Cover','Field notes','An afternoon by the harbour','book','spread','Open on an object your audience will see again.','The notebook starts with a question about the harbour.'],
    [8,'Context','Where to stand','Choose a spot with a clear view of the water.','study-34','frame','Show the whole setting before asking anyone to inspect a detail.','Which part of the harbour can you see from the pier?'],
    [9,'Detail','One bird in motion','Watch the beak as it enters the water.','print','feature','Bring a single detail close enough to identify.','The beak reaches the water before the wings do.'],
    [6,'Takeaway','A page from the walk','Pick a detail worth drawing again.','postcards','frame','Return to the opening object with one observation.','Which view would you keep for a second visit?']
  ],{project:'Field notes',tags:'editorial report talk research presentation book print'})
  add('parts','explainer','Take it apart','linen','cube',
    'Use a single object to explain how a system fits together.',
    'Introduce the silhouette, separate the parts and follow one marked piece. Put the pieces back in the same orientation. Avoid spinning the camera during a label change.',[
    [4,'Whole','Inside the puzzle','Start with one corner.','cube','feature','Hold the assembled shape before it moves.','Can you follow the heart on the corner?'],
    [6,'Separate','What moves together?','Each picture stays on its own block.','cube','frame','Separate one layer. Keep a familiar mark visible.','Watch the edge of the heart while the layer turns.'],
    [5,'Detail','A face has a direction','Turn one block to expose a different side.','cube','feature','Crop in and hold the new orientation.','The heart is still there, just around the corner.'],
    [5,'Resolve','Back in place','The same 27 pieces form a cube.','cube','frame','Return to the same outline and scale.','The outline returns before the pictures line up.']
  ],{project:'Inside the puzzle',tags:'3d puzzle system mechanism blocks change ii parts',source:'../change/ii/?cut=screen&at=7.167',credit:'Reference @mind.of.vighnesh'})
  add('launch','launch','The product close-up','signal','camera',
    'Turn one physical detail into a product reveal.',
    'Start on a familiar part of the product. Pull back to show the shape, then show the use. Reserve the last shot for the name and one next step.',[
    [3,'Detail','The shutter','One press.','camera','poster','Frame the part people will touch. Let its movement start the cut.','Put your finger on the shutter.'],
    [4,'Reveal','A pocket camera','A viewfinder and one dial','camera','frame','Show the entire object against a quiet field.','There is one dial under your thumb.'],
    [5,'Use','Out on a walk','Watch for colour at the water’s edge.','print','frame','Replace this drawing with a real result from your product.','Follow the bird and take the picture.'],
    [3,'Close','Iris','See the first photographs','camera','type','Let the product name sit still through the end.','See the photographs from our walk.']
  ],{project:'Iris',tags:'commercial 3d bright contrast product object camera teaser hardware'})
  add('crossing','explainer','Follow one line','linen','crossing',
    'Explain a chart by following one moving mark at a time.',
    'Start with a shared scale. Give each series one colour. Let the audience predict where the lines meet before revealing the answer.',[
    [5,'Question','Where do they pass?','Two trains leave opposite ends of the line.','crossing','poster','Introduce the endpoints before drawing the route.','Imagine two trains heading towards each other.'],
    [6,'Trace','The first train','Follow the red line out of North Pier.','crossing','frame','Follow one series. Avoid moving the axes.','Read time across the page and the stops down the side.'],
    [7,'Intersection','The crossing','Both trains reach the same point at the same time.','crossing','frame','Hold on the intersection long enough to see both tracks.','The point where the two lines cross tells us when and where they pass.'],
    [6,'Test','A later departure','What happens if one train leaves late?','crossing','feature','Change just one starting value. Keep the original scale.','Try moving one departure. Does the crossing move towards the delayed train?']
  ],{project:'Night service',tags:'diagram data diagram teaching railway chart timeline',source:'../?view=motion&study=71&time=510&angle=0'})
  add('room','slides','The cutaway','pine','studio',
    'Help a roomful of people read a plan in three dimensions.',
    'Show the footprint first. Choose a fixed landmark and keep it in view as the walls rise. Use the cutaway only where height explains something.',[
    [5,'Cover','Studio 02','A room for recording','studio','feature','Show the full subject before naming its parts.','This room needs to work for a musician and a listener.'],
    [7,'Plan','The floor plan','Locate the desk and the chair.','studio','frame','Start from above. Choose two landmarks.','Find the chair first, then look for the desk.'],
    [8,'Section','Behind the wall','The cutaway reveals a separate space.','studio','frame','Lift the walls while the furniture stays still.','Follow the desk as the wall rises behind it.'],
    [6,'Question','Where would you sit?','Trace the path from the chair to the door.','studio','feature','End on a decision the group can make together.','Would you move the chair or the desk?']
  ],{project:'Studio 02',tags:'architecture 3d design critique deck plan technical',source:'../?view=motion&study=57&time=500&angle=0'})
  add('night','hackathon','The last bus','night','study-42',
    'Start a demo with a decision someone has to make tonight.',
    'Put the viewer in a place before showing the interface. Follow one user through a single path. Close on the choice that the result makes possible.',[
    [5,'Stakes','The last bus','Mina has just finished work.','study-42','poster','Start on a person facing a deadline.','Mina is locking up. Is there still a bus home?'],
    [7,'Input','One destination','She chooses her stop.','study-41','feature','Show a single input in your working build.','She enters her stop and checks the evening service.'],
    [8,'Run','Which route still runs?','Compare departures from the same stop.','departures','frame','Show the result rather than describing your architecture.','The direct bus has gone. There is one connection left.'],
    [6,'Result','The connection','Change at the harbour.','study-36','feature','Name the action the result unlocks.','She can still change buses at the harbour.'],
    [4,'Edge case','What if she misses it?','Test the same route ten minutes later.','study-39','type','Show what the product does when there is no good result.','Now try the same trip ten minutes later.']
  ],{project:'The last bus',tags:'demo prototype user story public transit human story city'})
  add('ink','launch','A print in motion','print','print',
    'Launch a collection by showing the process behind one piece.',
    'Begin with a detail of the surface. Let the colour layers register one by one. Pull back to the whole edition only after the subject is clear.',[
    [3,'Texture','First impression','A print in three colours','print','feature','Open on a close texture.','Start with the yellow.'],
    [5,'Process','The last colour','The outline meets the ink.','print','poster','Let the offset plates settle. Keep this shot clear of type.','Now bring the colours together.'],
    [5,'Collection','On the coast','Six views from the water','postcards','frame','Expand from one image to a family of objects.','The bird belongs to a collection of coastal views.'],
    [3,'Release','Coastal prints','Explore the first edition','book','type','Keep the final instruction visible for a full breath.','See the full edition.']
  ],{project:'Coastal prints',tags:'art illustration vibrant print vivid bright campaign collection'})
  add('voice','video','A word, an object','blush','orbit',
    'Change the picture on the stressed word in a short voiceover.',
    'Keep the words on one baseline. Give each noun a physical action, then reunite the objects in the final frame. Time the cuts to the recorded words.',[
    [3,'Question','What would you keep?','','orbit','feature','Begin with a direct question.','If you moved tomorrow, what would you keep?'],
    [3,'First noun','A photograph','The day we met','camera','feature','Cut as the shutter turns.','The photograph from the day we met.'],
    [3,'Second noun','A book','Your notes in the margin','book','feature','Match the position of the previous object.','The book you wrote in.'],
    [3,'Third noun','A record','The first track on side B','record','feature','Let a groove carry the rhythm.','That first track on side B.'],
    [4,'Return','Things we keep','','orbit','frame','Bring the objects back into one composition.','I would make room for all three.']
  ],{project:'Things we keep',tags:'change kinetic typography objects voiceover reel social animation',source:'../change/?cut=screen&at=7.3',credit:'Reference @jordans.archivess'})
  add('contrast','hackathon','One awkward case','pool','study-50',
    'Show judges how your build handles an exception.',
    'Establish an ordinary case, then introduce one visible exception. Keep the output on screen and explain what still needs a person.',[
    [5,'Cover','Parcel check','Which label needs a second look?','label','feature','Introduce the item to watch.','Watch the parcel at the front of the line.'],
    [8,'Happy path','A readable label','The parcel continues down the line.','study-50','frame','Record a normal run in the working build.','With a readable label, the parcel goes straight through.'],
    [10,'Stress test','A torn label','The scanner cannot read the address.','label','frame','Change one input and keep the rest of the shot identical.','Here is the same parcel with part of the address missing.'],
    [8,'Handoff','A person checks the address','The parcel waits for review.','label','feature','Show the guardrail and the recovery action.','The parcel waits until a person can confirm the address.'],
    [5,'Close','Try a different label','What would you send down the line?','label','type','Invite a specific repeatable test.','Pick a different label and we can run it again.']
  ],{project:'Parcel check',tags:'edge case demo operations logistics prototype problem solution'})

  add('scale','slides','Zoom into the evidence','pool','relief',
    'Start with a location and show why a single detail matters.',
    'Carry one landmark across scales. Keep north consistent until an explicit turn helps the viewer see the terrain. Finish with a choice tied to that location.',[
    [4,'Cover','A sheltered cove','Choosing a landing spot','relief','film','Introduce the place without the fine labels.','We are looking for a place to land.'],
    [8,'Overview','The coastline','Start with the two headlands.','relief','frame','Keep one landmark in the same part of the frame.','Follow the line of the coast to the inlet.'],
    [8,'Detail','Inside the bay','The nearer ridge hides part of the beach.','relief','frame','Move closer and turn just far enough to see the other side.','Notice how much of the beach disappears behind the ridge.'],
    [6,'Decision','A view from the water','What would you check on the ground?','study-35','feature','End with a question the map alone cannot answer.','What else would we need to learn before landing?']
  ],{project:'A sheltered cove',tags:'place data geography map report 3d terrain decision',source:'../?view=motion&study=61&time=800&angle=25'})
  add('lamp','explainer','Move one variable','night','orrery',
    'Help someone understand cause and effect with a single change.',
    'Lock the camera. Give the viewer time to predict the next frame. Move one variable and hold the result, then return to the starting point.',[
    [4,'Question','How does an eye appear?','A lamp and four brass shapes','orrery','frame','Show the outcome before revealing its cause.','Where did the eye come from?'],
    [6,'Set-up','Four separate pieces','The shapes hang in front of a lamp.','orrery','frame','Give the audience time to inspect the parts.','There are four pieces between the lamp and the wall.'],
    [6,'Change','Move the lamp','Watch the shadows on the wall.','orrery','frame','Slide the lamp without moving the lens.','Only the light moves. Watch the edges on the wall.'],
    [5,'Result','The shadows align','The eye appears at one angle.','orrery','frame','Stop when the outline reads.','When the edges meet, we can see the eye.']
  ],{project:'Shadow clock',tags:'light physics mechanism single variable demo 3d',source:'../?view=motion&study=68&time=900&angle=0'})
  add('fold','launch','Unfold the name','print','fold',
    'Give a new name a short, recognisable entrance.',
    'Place the lettering on the moving surface. Start close, hold the complete word and make one clean cut to a use case. Choose a short word for the fold.',[
    [3,'Tease','Lumen','A summer edition','fold','poster','Open with one crease. Use the project name as the folded word.',''],
    [4,'Reveal','Lumen','Prints for the road','fold','frame','Let the complete name settle before the next cut.','Lumen is a collection of prints for the road.'],
    [5,'Example','The coast road','Take one view home.','postcards','feature','Show the name next to the product people can get.','Pick the view you want to take home.'],
    [3,'Invitation','Lumen','Choose a print','fold','type','Let the end title hold.','Choose a print.']
  ],{project:'Lumen',tags:'typography name reveal brand identity logo paper tactile'})
  add('moon','video','Paper theatre','linen','moon',
    'Give a short story depth with three moving planes.',
    'Pass a foreground edge across the cut, follow the subject and hold the horizon still. Let the nearest layer move fastest.',[
    [4,'Setting','Before dusk','The last light in the trees','study-31','frame','Establish the direction of light.','The clearing goes quiet just before dusk.'],
    [6,'Movement','A crane takes flight','','moon','poster','Move the nearest silhouettes through the frame.','A crane rises from the reeds.'],
    [5,'Distance','Across the clearing','Keep the moon in sight.','moon','frame','Let the subject pass in front of the distant moon.','For a moment the bird covers the moon.'],
    [4,'End','After dark','','study-33','frame','Return to the clearing after the subject has gone.','Then the clearing is empty again.']
  ],{project:'Paper theatre',tags:'illustration parallax narrative landscape hand drawn multiplane'})
  add('pitch','slides','Count it in cups','signal','cup-one',
    'Pitch a startup with one object the investor can count on every slide.',
    'Pick one thing your customer touches. Draw a hundred of them once, then use the same hundred for the problem, the result and the money. Say where each number came from.',[
    [5,'Cover','Same Cup','One cup, a hundred coffees','cup-one','feature','Open on the thing you sell. Let it show what makes it different.','This cup has held a hundred coffees. Most cups hold one.'],
    [8,'Problem','94 of 100 go in the bin','The six still standing came back.','cup-binned','frame','Count it yourself for a day and use that number.','We stood in three cafes for a day. Out of every hundred cups, six came back.'],
    [9,'Product','One cup, one day','Borrow it, drop it in any box, and we wash it.','cup-day','frame','Follow the same object through one ordinary day.','You borrow it at ten past eight. By four it is back on the shelf.'],
    [8,'Proof','Now 71 come back','Same cafes, eight weeks later','cup-back','frame','Repeat the problem slide exactly. Change only the result.','These are the same three cafes, eight weeks later.'],
    [8,'Money','10 cents left each time','The cafe pays 30 cents. Washing and transport cost 20.','cup-price','feature','Show what one use earns before you show a market.','Every use brings in thirty cents. Ten of them are ours to keep.'],
    [7,'Ask','We are raising $400,000','Each cup here is $4,000.','cup-ask','frame','Divide the money into the same hundred, then stop talking.','Half of it buys washing. The rest pays for people and more cups.']
  ],{project:'Same Cup',tags:'pitch startup investor funding fundraising money business seed numbers product'})
  add('review','slides','Answer first','pool','bars-all',
    'Run a business review from one chart that stays on the screen.',
    'Put the answer in the title. Keep the same bars, scale and order on every slide and change only what is coloured. End on one decision and its price.',[
    [6,'Answer','Late orders fell by half','From 19 in every 100 to about 10','bars-all','frame','Say the result before anyone has to ask for it.','Late orders fell by half this quarter. Here is every week.'],
    [8,'When','It changed in week 9','That is when the second loading door opened.','bars-turn','frame','Keep each bar where it was. Fade them and mark one date.','Nothing moved for eight weeks. Then the second door opened.'],
    [8,'Why','The queue disappeared','Wrong addresses and missing stock hardly moved.','bars-cause','frame','Split the same bars by cause. Colour one part.','Only one cause changed, and it is the one the door was meant to fix.'],
    [7,'Decision','Keep the second door?','It costs $2,600 a month. These bars are our estimate.','bars-next','frame','Ask for one answer and show what each choice does.','With one door we expect twenty late orders in a hundred. With two, eight.']
  ],{project:'Loading door',tags:'business quarterly review report data chart results update meeting decision numbers operations'})
  add('swing','slides','Guess before the test','pine','swing-guess',
    'Give a research talk or a lesson that starts with a vote.',
    'Ask the question and collect guesses while nothing moves. Run one test at a time, draw the pattern, then say where it stops being true.',[
    [6,'Question','Which one is slower?','Same string. One ball is four times heavier.','swing-guess','feature','Hold both still and take a show of hands.','Hands up if you think the heavy one swings slower.'],
    [8,'Test','The weight did nothing','Both come back every 2.0 seconds.','swing-weight','frame','Run it live if you can. Count the returns out loud.','Watch the two lines. They return together every time.'],
    [8,'Second test','Now shorten the string','A quarter of the length takes half the time.','swing-length','frame','Change one thing. Keep the same strip of paper.','The short one comes back twice for each return of the long one.'],
    [8,'Pattern','Four times longer, twice as slow','The time grows with the square root of the length.','swing-curve','frame','Put your measurements on the curve as dots.','Each dot is one string we timed. The curve is what the theory says.'],
    [8,'Limit','It breaks on big swings','From 60 degrees, each swing takes 7% longer.','swing-limit','frame','Say where your result fails before someone asks.','Pull it back too far and the rule stops working. The big swing falls behind.']
  ],{project:'Two pendulums',tags:'research talk lecture lesson science physics experiment school university teaching results data'})


  function reel(id,project,hero,name,why,method,shots){
    add(id,'video',name,'cinema',id+'-'+hero,why,method,shots.map(([n,title,cue],i)=>
      [n/30,'Shot '+(i+1),title,'',id+'-'+(i+1),'compare',cue,'',id+'-board-'+(i+1)]),
      {project,film:id,credit:'Storyboard format @3dsense',tags:'cinematic storyboard process sound design shot list sketch before after final split screen short film reel'})
  }
  reel('aphelion','Aphelion',9,'Storyboard to screen',
    'Pair the finished image with the sketch that planned it.',
    'Keep the finished shot and the drawing on the same clock. Match the direction of travel across the cut. A small circular detail in the opening becomes the shape of the final reveal.',[
    [84,'The timepiece','Move towards one object. Use a narrow strip of light to locate it.'],
    [108,'Second hand','Cut closer on the tick. Shift focus across the marked surface.'],
    [105,'The last wire','Repeat the angle of the hand with the cables. Pass the nearest pole.'],
    [87,'The aperture','Let a thin opening carry the change from amber into blue.'],
    [96,'Cold skin','Tilt up the body of the vehicle. Keep the brightest edge on one side.'],
    [81,'Ignition','Let the light reach the edge of the frame before the cut.'],
    [93,'First stage','Pull back until the trail describes the movement.'],
    [108,'The arc','Carry the bright point over the curve of the horizon.'],
    [126,'The wheel','Return to the opening circle at a different scale.'],
    [108,'First light','Let the sun rise over the edge of the planet.'],
    [120,'Aphelion','Let the score fall away before the title disappears.']
  ])
  reel('soundings','Soundings',7,'Follow a light',
    'Carry one source of light through a change of setting.',
    'Let the beam lead the eye from shot to shot. Draw the path on the board. Let the light move first and the camera follow.',[
    [90,'The lens','Start close on the working part. Time the movement to the pulse.'],
    [111,'The headland','Reveal the source of the beam against a wide horizon.'],
    [81,'At the surface','Let the nearest wave hide the horizon.'],
    [99,'Below','Look up. Keep the bright surface in view as it recedes.'],
    [108,'The search','Follow two beams as the vessel approaches.'],
    [87,'A return','Mark the first sign of a reply on the circular display.'],
    [117,'The visitor','Follow one translucent shape into the light.'],
    [102,'The bloom','Pull back and repeat the shape across the water.'],
    [105,'Soundings','Return to the horizon and let the image settle under the title.']
  ])
  library.splice(1,0,library.splice(library.findIndex(d=>d.id==='aphelion'),1)[0])
  library.splice(7,0,library.splice(library.findIndex(d=>d.id==='soundings'),1)[0])
  const originals=library.splice(0)
  for(const site of siteKit.sites){
    const theme='web-'+site.id
    // Match the website palette. Stick to the deck's supported type families
    // for native, editable headings rather than requiring a font installation.
    themes[theme]=[site.name,...site.palette,site.type.startsWith('Georgia')?'Georgia':'Arial']
    const screens=site.views.map(([title,cue],i)=>[4,'Page '+(i+1),title,'',siteKit.key(site,i),'poster',cue])
    add(site.id,'website',site.name,theme,siteKit.key(site,0),site.why,site.method,screens,
      {site,project:site.name,tags:['website',site.category,site.type,site.tags].join(' ')})
  }
  // Interleave site covers with the existing library while retaining each order.
  const websites=library.splice(0)
  originals.forEach((ref,i)=>{
    library.push(ref)
    if(i>0&&websites.length)library.push(websites.shift())
  })
  library.push(...websites)
  // Let each new study appear in its usual format and in the shared picker.
  fieldGuide.items.forEach((_,i)=>library.splice(3+i*4,0,fieldGuide.reference(i)))
  const refs=new Map(library.map(d=>[d.id,d]))
  const art=new Map()
  const live=new Map(motionProgram.map(m=>[m.id,m]))
  for(const row of collection.rows){
    const motion=row.path==='pack-gallery'?live.get(row.slide):null
    art.set(row.id,{name:row.title,group:row.group,image:'../'+collection.image(row),motion:motion?.key,
      href:'../'+row.path+'/index.html#'+row.slide,tip:row.change})
  }
  for(const s of sources){
    const id=s.id?'study-'+collection.pad(s.id):s.key
    art.set(id,{...art.get(id),name:s.name,motion:s.key,group:'Motion',image:'../studio/previews/'+s.key+'.webp',
      href:'../studio/?art='+s.key,tip:s.note||('Adjust '+s.control.toLowerCase()+' in Studio.')})
  }
  const keyOf=id=>artById.get(id)?.id?'study-'+collection.pad(artById.get(id).id):id
  const visual=id=>art.get(keyOf(id))
  for(const [id,name] of Object.entries({collision:'Room conflict',resolved:'Revised schedule',departures:'Evening timetable',label:'Parcel label'}))
    art.set(id,{name,group:'Demo',custom:id})
  for(const [id,name] of Object.entries(deckArt.names))art.set(id,{name,group:'Slides',custom:id,deck:true})
  for(const d of library.filter(d=>d.film))for(const [i,b] of d.beats.entries()){
    for(const id of [b.art,b.second])art.set(id,{name:d.project+' / '+b.title+(id===b.second?' sketch':''),group:'Film',
      film:d.film,board:id===b.second,image:'../films/'+d.film+'/'+(id===b.second?'board':'shot')+'-'+(i+1)+'.webp'})
  }
  for(const site of siteKit.sites)site.views.forEach(([title,cue],index)=>{
    for(const phone of [false,true]){
      const id=siteKit.key(site,index,phone)
      art.set(id,{name:site.name+' / '+title+' / '+(phone?'Phone':'Desktop'),
        group:'Website design',site,index,phone,image:siteKit.url(site,index,phone),tip:cue,
        backdrop:site.palette[site.inverse?.includes(index)?1:0]})
    }
  })
  for(const design of posterKit.all){
    art.set(posterKit.key(design),{name:design.name,group:'Posters',poster:design,
      image:posterKit.thumb(design),tip:design.why,backdrop:design.colours[0]})
  }
  // Fluted glass opens in its own maker, where visitors can add a photo.
  const glass=[
    ['moon','Moon','Lay ribbed glass over a photograph. Each rib bends its own strip and the craters still read as one Moon.',['#12305c','#f8f0df','#b9b3a4']],
    ['kiwi','Kiwifruit','Crop one slice until it fills the sheet. The ribs double the seeds and leave the type alone.',['#5a1533','#f8f0df','#8cc02f']],
    ['sun','Sundown','Start with a plain gradient circle and let the glass supply the texture.',['#2b1650','#f8f0df','#ff5b35']]
  ].map(([id,name,why,colours])=>({id:'glass-'+id,name,why,colours,image:'glass/'+id+'.webp',href:'glass/?subject='+id}))
  for(const g of glass)art.set(g.id,{name:g.name+' in fluted glass',group:'Posters',image:g.image,href:g.href,maker:true,tip:g.why,
    tags:'poster photo effect overlay ribbed reeded shower door',backdrop:g.colours[0]})
  directions.scenes.forEach((s,i)=>art.set(directions.key(i),{
    name:s.title,group:'Style Audition',audition:i,image:'audition/'+directions.ids[i]+'.webp',tip:s.note
  }))
  fieldGuide.items.forEach((s,i)=>art.set(fieldGuide.key(i),{
    name:s.title,group:'Motion studies',field:i,image:'studies/'+s.id+'.webp',tip:s.label,tags:s.tags
  }))
  // A portable copy resolves only the bundled artwork locally. Original links stay online.
  const bundle=window.referenceBundle
  const asset=url=>bundle?.assets[url]||url
  const link=url=>bundle?new URL(url,'https://yoloizaac.github.io/no-more-slop/make/').href:url
  for(const a of art.values())if(a.image)a.image=asset(a.image)
  return {formats,kinds,themes,library,refs,art,glass,visual,keyOf,asset,link,bundle}
})()
