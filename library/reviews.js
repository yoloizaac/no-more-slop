/* Editorial scores in order: typography, composition, clarity, motion, navigation.
   Each digit is a mark out of five. See the rubric in the library and REVIEW.md. */
const collection = (() => {
  const pitchFrames = ['Opening', 'Two checks', 'Decision layer', 'Plot P-0001', 'Validation', 'Benchmark', 'Cell codes', 'Next steps', 'Appendix',
    'Cell comparison', 'Independent check', 'Code table', 'Storage', 'Queries', 'Coverage estimate', 'Cell selection', 'Missing data', 'Remaining work', 'Source link']
  const groups = ['Decks', 'Panoramas', 'Reveals', 'Scenes', 'Stories', 'Motifs']
  const dimensions = ['Typography', 'Composition', 'Clarity', 'Motion', 'Navigation']
  const top = [
    ['pack-gallery', 'Motion studies', 'Geist · Georgia', '22122', '55445', 'The contents page advertised 54 examples. It actually listed 66, with the panorama links squeezed into the last column.', 'Five chapter covers lead to 72 studies. Earlier links keep their numbers. The index searches every example and the library lists all four walks.'],
    ['v6-rubber-day', 'Rubber day', 'Alegreya Sans', '44443', '45455', 'The truck and train already carry the argument, but the opening gives no location and the appendix leaves other tags peeking round the selected card.', 'A place line anchors the dawn scene. Shorter headings leave the canopy clear. The train now assigns one of 20 codes per cell, and a selected tag has the stage to itself.'],
    ['v7-customs-desk', 'Customs desk', 'BS Stencil · Courier Prime', '45443', '45455', 'The evidence feels like real paperwork, yet the cover could belong to any case. In the appendix the map and findings compete for vertical space.', 'The file now carries P-0001 and Surat Thani. Its header uses tighter stencil lines, the validator map sits beside its findings, and the code key fits on the sheet.'],
    ['v5-swarm', 'Swarm', 'Geist · Geist Mono', '34323', '45455', 'With reduced motion, the field never formed the name. Glowing panel edges also competed with the two tiny orange cells.', 'A settled wordmark and a location line give the first frame a subject. Darker water tones, flat edges and brighter figures leave the map in front.'],
    ['v8-powers-of-ten', 'Powers of ten', 'Chakra Petch · Geist Mono', '34323', '45454', 'The camera has a clear destination, but the original still lost the title. A costly blur ran separately for every terrain tile.', 'The renderer softens the assembled map once. A visible cover, short location cues and a warm-cache label distinguish the map scale from the benchmark.'],
    ['pan-hdb', 'HDB night', 'Georgia · Geist Mono', '33212', '55455', 'The contents screen led to a single view of an estate at night. There was no second stop at which the lit window could change.', 'Kai waits for his mother to finish her shift. The window warms, the train goes quiet, and the lettering changes ink as Sengkang reaches dawn.'],
    ['pan-laundry', 'Laundry day', 'Alegreya Sans · Geist Mono', '33212', '45455', 'A caption obscured the lower windows. The rain and the lit kitchens were outside the only camera position.', 'A missing striped sock gives the eye a reason to move along three blocks. The lettering fits the sky, with the pair back together at dusk.'],
    ['pan-school', 'School afternoon', 'Geist · Alegreya Sans · Courier Prime', '33212', '45455', 'The corridor had nowhere to lead. The services wall in the drawing had been left empty for a later slide.', 'Two friends walk from class to an appointment. The office now has a door and sign at both adjoining stops. Underlined dialogue makes the speaker changes easy to follow.'],
    ['pan-street', 'Pasar street', 'BS Stencil · Alegreya Sans', '33212', '45455', 'The sample started one shop beyond the neon sign. The night market was farther down a street the viewer could not explore.', 'The first frame includes the sign. Seven views carry the conversation past the kopitiam to the market. Display lettering stays above the shop fascia.']
  ]
  const studies = [
    [1, 'Block word', 'Seven-row block alphabet', '44432', '45445', 'The apparent play button advanced the deck once the blocks had landed.', 'Replay now rebuilds the word. A warm floor gives the blocks a landing line and the button works from the keyboard.'],
    [2, 'Constellation', 'Alegreya Sans', '44342', '45454', 'The wide gap between mark and word made a short name feel slight against the star field.', 'A taller humanist face and more room between letters give the name a distinct silhouette. The navigation stays below the horizon.'],
    [3, 'Fill', 'Geist', '34342', '45445', 'A thin outline lost definition where the liquid approached the top of the letters.', 'Heavier strokes hold the liquid. A scale on the left makes the rise visible without a paragraph over the artwork.'],
    [4, 'Fold', 'Geist', '44442', '55545', 'The square paper folds finished next to a rounded default wordmark.', 'The name is printed across the entire sheet. The same strokes follow the hinges from the first close-up to the open fold.'],
    [5, 'Gift box', 'Alegreya Sans', '33332', '44445', 'The shared navy fallback swallowed the edges of the gift and the lowest confetti.', 'A warmer field separates the lid from the rays. The wider letterforms carry the same weight as the drawn outlines.'],
    [6, 'Grow', 'Alegreya Sans', '34342', '45445', 'The diagram used its bottom margin for an explanation that covered the soil texture.', 'The cutaway is visible to the edge. Softer letterforms sit on the same ground line as the stem.'],
    [7, 'Headlamp', 'Alegreya Sans', '44442', '45455', 'The caption covered the foot of the trees. The lettering felt separate from the rubber plantation pitch.', 'The lamp now reveals the same family as Rubber day. Cream letters stand apart from the cool mist.'],
    [8, 'Neon sign', 'Geist', '44342', '55454', 'The glow was stronger than the thin glass strokes, especially around the smaller letters.', 'A brighter core and slightly wider spacing keep the tubes distinct. The pavement reflection has the full lower edge.'],
    [9, 'Pixel build', 'Drawn pixel alphabet', '45442', '55455', 'The last row of trees disappeared behind the caption, flattening a carefully layered skyline.', 'The warmer horizon separates the ridges. The name stays on the pixel grid and the small character has room above it.'],
    [10, 'Plate drop', 'Alegreya Sans', '34332', '44445', 'The falling plate used a hard-coded name and its final size made it easy to miss beneath the text.', 'The word now follows the editor. Chunkier lettering keeps the bounce legible and the whole floor is visible.'],
    [11, 'Punch-print', 'Alegreya Sans · Geist Mono', '33332', '45445', 'The missing display font fell back to a thin face. Long names did not punch a convincing pattern.', 'The punch mask uses an embedded heavy face. A small admission line and a striped stub give the ticket a top and bottom.'],
    [12, 'Scan', 'Chakra Petch', '34342', '45445', 'The grid implied measurement, but the edges of the scan disappeared after the pass.', 'Four corner marks define the imaging area. A squared alphabet keeps the settled frame related to the sweep.'],
    [13, 'Split-flap board', 'Chakra Petch', '44442', '55455', 'The blank board looked suspended without a destination. The caption explained the travel reference for it.', 'An arrivals header and larger flaps supply the setting. Each name gets its own run of fitted, working slots.'],
    [14, 'Rubber stamp', 'BS Stencil', '34342', '45455', 'Smooth display lettering and a nearly level baseline weakened the impression of ink on paper.', 'Stencil cuts, a warmer paper colour and a steeper angle make the dry ink read as part of the stamp.'],
    [15, 'Surface', 'Alegreya Sans', '34342', '45445', 'A small black name floated above a much brighter pool. The waterline did most of the visual work.', 'Larger deep-green letters connect the upper and submerged copies. The moving pool tiles stay visible below.'],
    [16, 'Swarm word', 'Geist · point drawing', '44342', '45455', 'White points spread over a bright blue field lost their edges when the sample was small.', 'The darker perimeter, larger sampled name and warm mark tip keep the group readable at rest.'],
    [17, 'Terminal', 'Geist Mono', '44342', '55445', 'The prompt used a fixed pitch, then switched to a proportional name just as the cursor reached it.', 'A single monospace family links the typed command to its result. The final cursor keeps a contrasting amber fill.'],
    [18, 'Tile and stroke', 'Geist', '34332', '44445', 'The white square had little connection to the plain navy backdrop or the path drawn inside it.', 'The tile picks up a citrus accent. Corner guides make the drawing area visible before the stroke starts.'],
    [19, 'Train', 'Geist · drawn carriages', '44342', '45445', 'The horizon was doing double duty as a track and a background for the long caption.', 'The track is clear. The larger name sits higher than the train and leaves the sunset visible at the edge.'],
    [20, 'VCR play', 'Courier Prime', '32332', '45445', 'The caption covered the lower title. When the tracking settled, little remained to suggest a tape.', 'The name sits inside framing marks. Monospace timecode and scan lines keep the final frame recognisable.'],
    [21, 'Washer tumble', 'Alegreya Sans', '34432', '45455', 'The drum used a fixed name and the tag assumed the letters would fit.', 'The renderer measures the whole word before computing the flight of each letter. Even eight capital Ws land inside the stitching.'],
    [22, 'Alpine · Glacier blue', 'Geist', '33342', '45445', 'The sample headline extended almost to the sunlit ridge. The description covered the chalet.', 'First tracks sits high in the blue field with a short measure. The lift line and the chalet are clear.'],
    [23, 'Alpine · Alpenglow', 'Geist', '33342', '45455', 'The repeated line made the new light the only change between stops.', 'Pink peaks picks up the colour change in two words. Warm ivory lettering leaves the pink snow as the focal point.'],
    [24, 'Alpine · Moonrise', 'Geist', '33342', '45445', 'At night the long heading approached the moon and the caption hid the lights at the foot of the slope.', 'Last chair ends well before the moon. The lights and lift complete the story below it.'],
    [25, 'Neon rain · Dusk', 'Chakra Petch', '33342', '45445', 'Heavy white text looked pasted over a street of luminous signs.', 'The title uses a hot rim, an angular face and a short first-shift phrase related to the working street.'],
    [26, 'Neon rain · Night shift', 'Chakra Petch', '33342', '45455', 'The description masked the strongest reflections at the pavement edge.', 'Open late hangs in the sky like the counter signage. The rain and reflections are visible to the kerb.'],
    [27, 'Neon rain · After hours', 'Chakra Petch', '33342', '45445', 'The generic headline competed with the illuminated rooftop billboard.', 'Last orders finishes before the tower. The warm tube edges separate it from the blue night.'],
    [28, 'Desert road · Afternoon', 'BS Stencil', '33332', '45445', 'The wide, heavy headline pulled attention away from the long road beneath it.', 'Condensed capitals keep Westbound compact. A warm ink ties the type to the distant sand.'],
    [29, 'Desert road · Sunset', 'BS Stencil', '33332', '45455', 'The same headline described every hour and the lower note hid the passing traffic.', 'Sundown identifies the moment. Its short silhouette leaves room for the orange horizon and the evening traffic.'],
    [30, 'Desert road · Night', 'BS Stencil', '33332', '45445', 'The old text encroached on the moon and the caption cut across the fence.', 'Night haul leaves the moon and the lower road intact. Cream stencil letters remain distinct from the violet sky.'],
    [31, 'Fireflies · Twilight', 'Georgia Italic', '33332', '55445', 'The blunt sample heading fought the clearing. Repeated blur calls made the forest costly to draw.', 'A centred italic line sits between the trees. The renderer now softens grouped silhouettes so the clearing can appear sooner.'],
    [32, 'Fireflies · Moonrise', 'Georgia Italic', '33332', '55445', 'The original paragraph took up the space where the insects gather.', 'The new title follows the clearing. A single luminous dot in the place line echoes the small lights below.'],
    [33, 'Fireflies · Midnight', 'Georgia Italic', '33332', '45445', 'The dark version used almost as much bright type as the light one.', 'Two quieter words and a fine italic stroke give the moon and the owl more room.'],
    [34, 'Harbour · Dawn', 'Alegreya Sans', '33342', '45445', 'The old caption cut through the harbour wall and the boat’s wake.', 'First ferry uses the empty upper left. The wake can be followed all the way back to the pier.'],
    [35, 'Harbour · Daylight', 'Alegreya Sans', '33342', '45445', 'The generic title nearly met the sun. The lower text obscured the shallow water.', 'Compact light lettering with a blue shadow holds against the clear sky. The shoreline stays in view.'],
    [36, 'Harbour · Dusk', 'Alegreya Sans', '33342', '45455', 'The small lights on the cranes were easy to overlook below a full sentence.', 'Port lights directs attention to the cranes. The shorter line ends before the moon.'],
    [37, 'Orbit · Day side', 'Chakra Petch', '33342', '45445', 'The sample line used the same weight and spacing as the mountain scenes.', 'Wide-spaced Earthrise capitals sit in clear space above the planet. The satellite stays in its own part of the frame.'],
    [38, 'Orbit · Sunset', 'Chakra Petch', '33342', '55445', 'A paragraph hid part of the changing limb of Earth.', 'Twilight line points to the thin band of daylight. The horizon runs uninterrupted from edge to edge.'],
    [39, 'Orbit · Night side', 'Chakra Petch', '33342', '45445', 'Dark city lights could disappear beneath the caption.', 'Night pass sits high in the star field. Its pale blue location line stays separate from the orange lights below.'],
    [40, 'Pixel town · Morning', 'Seven-row block alphabet', '33342', '55455', 'A smooth display face floated over a town drawn on a square grid.', 'Bus stop borrows the alphabet from Block word. The clouds now travel beneath the last row of letters.'],
    [41, 'Pixel town · Evening', 'Seven-row block alphabet', '33342', '55455', 'The generic title and the moving clouds occupied the same part of the sky.', 'Rush hour casts a pixel shadow over the pink sky. The bus route and the shop signs stay clear.'],
    [42, 'Pixel town · Night', 'Seven-row block alphabet', '33342', '45455', 'The dark caption hid a row of small foreground details that make the town feel alive.', 'Last bus balances the moon with a short block heading. The window lights and the road are unobstructed.'],
    [43, 'Rain window · Early evening', 'Georgia Italic · Courier Prime', '33342', '45445', 'The original type had the same hard edges as the outdoor scenes, even though this view is from inside a café.', 'Window seat uses a warm italic face against the cool glass. The cup and sill remain fully visible.'],
    [44, 'Rain window · Blue hour', 'Georgia Italic · Courier Prime', '33342', '45455', 'The repeated heading left the cup at the far edge with no relation to the words.', 'One more cup points to the foreground object. The reversed sign has space to its right.'],
    [45, 'Rain window · Late evening', 'Georgia Italic · Courier Prime', '33342', '45445', 'The final café frame gave no cue that the evening was ending.', 'Closing time finishes the sequence in two words. The pale lettering stays on the darker side of the glass.'],
    [46, 'Saturday evening · Afternoon', 'Alegreya Sans', '33342', '45445', 'White type blended into the pale sky. The description covered the train.', 'Dark blue Saturday lettering sits above the skyline. The bridge and train now span the full frame.'],
    [47, 'Saturday evening · Sunset', 'Alegreya Sans', '33342', '55455', 'The long left-aligned line drew the eye away from the wheel and its reflection.', 'A centred Golden hour balances the wheel and the open sky. The train stays visible under the river.'],
    [48, 'Saturday evening · Dusk', 'Alegreya Sans', '33342', '45455', 'The text still referred to a generic world as the last train crossed the bridge.', 'Home by train gives the three views an ending. Warm type sits against the violet sky without masking the moon.'],
    [49, 'Balance', 'Geist', '43442', '55445', 'The reader had to translate a hundredth of the cost into the quantities on the scale.', 'A dark-red 1% matches the $24 and $2,400 comparison. The weight on the floor is visible again.'],
    [50, 'Conveyor', 'Geist', '44442', '45455', 'The phrase “the odd one” left the reason for the hold vague. A caption cut across the belt.', 'The line names the scan and highlights the one parcel that needs review. The belt stays visible from end to end.'],
    [51, 'Crossing', 'Alegreya Sans', '44442', '45445', 'The headline described a transaction in abstract terms above two very concrete objects.', 'Money and keys name what crosses. The second line picks up the key’s colour and the basket labels stay clear.'],
    [52, 'Magnify', 'Geist · Geist Mono', '44442', '55445', 'Both numbers had the same visual weight even though the two exceptions were the point.', 'Gold monospace type links the fault count to the lens. The full grid size stays on the next line.'],
    [53, 'Paywall bump', 'Chakra Petch', '43442', '45445', 'Two long statements gave away the punchline before the robots reached the barrier.', 'A short question gives the robots time to reach the gate. The payment word uses the shop’s yellow.'],
    [54, 'Squeeze', 'Geist', '43442', '45445', 'The old caption covered the feet of the press. The starting file size was faint.', 'The starting 48 MB is brighter and the 3 MB result gets the largest type. The press has its full base.'],
    [55, 'Strike list', 'Geist', '43442', '45445', 'The four list items were described as tools even though some were activities.', 'The title counts jobs and highlights the shared board. Removing the caption reveals the last crossed-out item.'],
    [56, 'Two accounts', 'Geist · Geist Mono', '43442', '55455', 'The records flagged a mismatch but made the audience subtract the totals.', 'The $180 difference is in the heading. Larger field labels keep the reference and account readable on both slips.'],
    [57, 'Floor plan', 'Geist · Geist Mono', '33342', '55455', 'A room labelled “a room on the drawing” gave the walking dot no destination.', 'The lines of Studio 02 become walls and acoustic panels. The desk and microphone keep their positions as the camera tilts.'],
    [58, 'Glyph swarm', 'Geist · Geist Mono', '11222', '45445', 'An undefined font variable left a minute, nearly invisible mark at the centre of the still.', 'The word uses a loaded face at a fixed design size. A lime underline clears the baselines and the pen finishes on the right.'],
    [59, 'Panorama camera', 'Georgia Italic · Geist', '34342', '45444', 'The caption hid the foreground road, removing a useful cue to depth.', 'A concise dawn heading and a route line leave the road visible. The four long walks show how this camera carries a whole sequence.'],
    [60, 'Point field', 'Point drawing · Geist Mono', '34342', '44445', 'The explanation competed with the subtitle about what a point represents.', 'The subtitle gives a single unit per point. The diagram now has a clear lower margin.'],
    [61, 'Powers of ten', 'Georgia', '33322', '45455', 'The original said to look at everything and left a tiny targeting frame unexplained.', 'A red survey pin marks the inlet. The flat contours rise into cliffs around the same bay as the camera moves closer.'],
    [62, 'Red thread', 'Alegreya Sans · Geist Mono', '22232', '45445', 'Two small floating labels said little about why they were connected.', 'A cotton tag and its wash instruction hang from the same thread. Dashed seams and eyelets put the type on fabric.'],
    [63, 'Ruler beam', 'Alegreya Sans · Courier Prime', '22332', '45445', 'The ruler sat on the lower edge behind a caption. One centred tag had nothing to balance against.', 'Two replies sit on opposite sides of the ruler. Raising the pivot leaves the eraser and the swing visible.'],
    [64, 'Stitch field', 'Geist Mono · stitch drawing', '32332', '55445', 'The old ratio block used at most 600 marks for a caption about 1,000. The wordmark used another part of the pool.', 'Twenty rows of fifty positions make the denominator countable. Exactly 941 are crosses and 59 show one diagonal.'],
    [65, 'Traveller', 'Geist', '34342', '45445', 'Once the plane stopped, its path and the reason for the broad empty field disappeared.', 'A dashed loop and two stops preserve the direction of travel even when motion is off.'],
    [66, 'Two dots', 'Alegreya Sans · Geist', '22232', '45445', 'White survey text faded into the pale sky. One dot faded above the number, and the caption covered the invitation.', 'A dark field separates the door, both points and the quoted percentage. The sample and source stay close to the number.']
  ]

  const headlines = {
    "22": "First tracks",
    "23": "Pink peaks",
    "24": "Last chair",
    "25": "Clocking in",
    "26": "Open late",
    "27": "Last orders",
    "28": "Westbound",
    "29": "Sundown",
    "30": "Night haul",
    "31": "Dusk falls",
    "32": "Firefly hour",
    "33": "A clearing",
    "34": "First ferry",
    "35": "Open water",
    "36": "Port lights",
    "37": "Earthrise",
    "38": "Twilight line",
    "39": "Night pass",
    "40": "Bus stop",
    "41": "Rush hour",
    "42": "Last bus",
    "43": "Window seat",
    "44": "One more cup",
    "45": "Closing time",
    "46": "Saturday",
    "47": "Golden hour",
    "48": "Home by train",
    "49": "The same result. 1% of the price.",
    "50": "Every parcel gets a scan. One needs a closer look.",
    "51": "Money one way. Keys the other.",
    "52": "2 faults in 10,000 cells.",
    "53": "The bot can shop. Can it pay?",
    "54": "A year of records, compressed.",
    "55": "Four jobs. One board.",
    "56": "These totals are $180 apart.",
    "57": "Just one more room.",
    "59": "First light.",
    "61": "Find the cove.",
    "62": "From loom to label.",
    "63": "How does it sound?",
    "64": "941 / 1,000",
    "65": "Write it once.",
    "66": "Who would you bring?"
  }
  const pad = n => String(n).padStart(2, '0')
  const totals = { 'pan-hdb': 13, 'pan-laundry': 13, 'pan-school': 11, 'pan-street': 7 }
  const rows = top.map(([id, title, face, before, after, finding, change]) => {
    const walk = id.startsWith('pan-')
    const group = walk ? 'Panoramas' : 'Decks'
    const count = totals[id] || (id === 'pack-gallery' ? 73 : 9)
    return { id, title, face, before, after, finding, change, group, count,
      path: walk ? 'pack-gallery/' + id : id, slide: 0, cover: 0 }
  })
  for (const [slide, title, face, before, after, finding, change] of studies) {
    const group = groups[slide <= 21 ? 2 : slide <= 48 ? 3 : slide <= 56 ? 4 : 5]
    rows.push({ id: 'study-' + pad(slide), title, face, before, after, finding, change, group,
      headline: headlines[slide], count: 1, path: 'pack-gallery', slide, cover: slide })
  }
  const marks = code => Array.from(code, Number)
  const score = code => 4 * marks(code).reduce((sum, n) => sum + n, 0)
  const grade = code => ['F', 'D', 'C', 'B', 'A'].filter((_, i) => score(code) >= [0, 60, 70, 80, 90][i]).at(-1)
  const frameKey = n => String(n).split('.').map(pad).join('-')
  function image(row, original = false, slide = row.cover) {
    const folder = row.path.split('/').pop()
    // Each published panorama contained the contents page and a single scenic frame.
    if (original && row.group === 'Panoramas') slide = 1
    return 'stills/' + (original ? 'original/' : 'current/') + folder + '/' + frameKey(slide) + '.webp'
  }
  return { rows, groups, dimensions, pitchFrames, pad, score, marks, grade, image }
})()
