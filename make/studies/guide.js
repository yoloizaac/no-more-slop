// Public references. Keep sample controls and personal inputs out of shared URLs.
const fieldGuide=(()=>{
  const items=[
    {
      "id": "tape",
      "title": "Side A",
      "format": "launch",
      "kind": "Product launch",
      "label": "The shell lifts away from an illustrated cassette, revealing two moving spools and a continuous strip of tape.",
      "key": "Drag the cover off. Follow the strip between the reels.",
      "input": "Use a product with a hidden path, such as the film in a camera or the cable inside a retractable charger. Each object needs its own drawing.",
      "borrow": "I borrowed the idea of separating working parts along a common axis from Mechanical Watch. The casing, label, reels and artwork are original. This is a simplified illustration.",
      "sources": [
        [
          "Bartosz Ciechanowski · Mechanical Watch",
          "https://ciechanow.ski/mechanical-watch/"
        ],
        [
          "Pspatial Audio · Compact Cassettes",
          "https://www.pspatialaudio.com/cassettes.htm"
        ],
        [
          "IIT Kanpur · Cassette mechanism",
          "https://home.iitk.ac.in/~amit/courses/371/adarsh/contents.html"
        ]
      ],
      "time": 0.86,
      "duration": 7,
      "tags": "mechanics exploded three dimensional 3D audio cassette reels product diagram rewind layers",
      "theme": "print",
      "moments": [
        [
          "The case",
          "Look through the two windows. Where does the tape go next?",
          0
        ],
        [
          "The path",
          "Follow the strip around the two guides as the case opens.",
          0.86
        ]
      ]
    },
    {
      "id": "rain",
      "title": "Rain, in bloom",
      "format": "explainer",
      "kind": "Data poster",
      "label": "Count rainy days in petals, then compare the rainfall in the same three months.",
      "key": "Count petals, then switch to the gauges. Try another quarter.",
      "input": "Pair orders with revenue or support calls with minutes spent. Each petal represents one event, so keep the counts small.",
      "borrow": "Dear Data uses an illustrated vocabulary for individual observations. Climagon gives weather records a physical form. The flower and cylinder drawings here use NEA observations at Changi, where a rain day means at least 0.2 mm.",
      "sources": [
        [
          "Pentagram · Dear Data",
          "https://www.pentagram.com/work/dear-data"
        ],
        [
          "Climagon · Information is Beautiful Awards",
          "https://www.informationisbeautifulawards.com/showcase/5496-climagon-papercraft-visualization-of-climate-data"
        ],
        [
          "NEA · Rain days",
          "https://data.gov.sg/datasets/d_134857f63c76d227b6fa045f31ce59c1/view"
        ],
        [
          "NEA · Monthly totals",
          "https://data.gov.sg/datasets/d_b16d06b83473fdfcc92ed9d37b66ba58/view"
        ]
      ],
      "time": 0.48,
      "duration": 8,
      "tags": "Singapore weather petals flowers rain amount calendar frequency botanical chart Changi poster",
      "theme": "linen",
      "moments": [
        [
          "Count the days",
          "Read one petal as a rain day. Compare the three months before showing the totals.",
          0.48
        ],
        [
          "Measure the rain",
          "Compare the cylinders on the same 0 to 500 mm scale. More wet days can still mean less total rain.",
          0.99
        ]
      ]
    },
    {
      "id": "mrt",
      "title": "Back on track?",
      "format": "slides",
      "kind": "Audience prediction",
      "label": "Let the room predict the missing five years of Singapore MRT ridership before the actual figures appear.",
      "key": "Draw on the empty part of the chart or adjust the five values. Then reveal the records.",
      "input": "Try this with a real benchmark, adoption curve or measured recovery. Give everyone the same baseline and keep the estimate visible when the evidence arrives.",
      "borrow": "Northwestern’s They Draw It! informed the prediction step. The graphic uses LTA’s 2015–2025 MRT series in millions of rides per day. It excludes bus and LRT trips. The train drawing is illustrative.",
      "sources": [
        [
          "Northwestern · They Draw It!",
          "https://mucollective.northwestern.edu/theydrawit/"
        ],
        [
          "Land Transport Authority · Annual ridership",
          "https://www.lta.gov.sg/content/dam/ltagov/who_we_are/statistics_and_publications/statistics/pdf/PT_Ridership_Yearly_2015-2025.pdf"
        ]
      ],
      "time": 0.12,
      "duration": 8,
      "tags": "prediction forecast estimate train data evidence LTA ridership subway Singapore recovery line chart",
      "theme": "linen",
      "moments": [
        [
          "Make a prediction",
          "Stop in 2020. Ask the audience which year they think first surpassed the 2019 daily average.",
          0.12
        ],
        [
          "Show the record",
          "Reveal 2024 and compare its 3.412 million daily rides with 3.384 million in 2019.",
          1
        ]
      ]
    },
    {
      "id": "type",
      "title": "Soundcheck",
      "format": "video",
      "kind": "Kinetic title",
      "label": "A short name becomes a concert poster. Sixteen notes drive the letters and the score underneath.",
      "key": "Type a short word and press Play. Turn on sound to hear the pattern.",
      "input": "Try a festival title, app name or chapter break. Use three to six Latin letters or digits. A still keeps the stepped letterforms.",
      "borrow": "Dinamo, COLLINS and And/Or connected type to sound for the San Francisco Symphony. Studio Dumbar used changing letter widths for INTO. This study uses an original synthesizer pattern and projected letterforms.",
      "sources": [
        [
          "Dinamo & COLLINS · San Francisco Symphony",
          "https://abcdinamo.com/custom/sf-symphony"
        ],
        [
          "And/Or · Symphony motion system",
          "https://and-or.co/work/san-francisco-symphony/"
        ],
        [
          "Studio Dumbar · INTO",
          "https://studiodumbar.com/work/into"
        ]
      ],
      "time": 0.275,
      "duration": 8,
      "tags": "music synthesizer kinetic typography sound reactive title card BPM word concert beats",
      "theme": "night",
      "moments": [
        [
          "Play the name",
          "Use the note sequence to time the letter movement. Hold the clearest silhouette for a closing title.",
          0.275
        ]
      ]
    }
  ]
  const key=i=>'field-'+items[i].id
  const params=i=>({for:'studies',study:items[i].id})
  const demo={demo:true,asDrawn:true,points:[2440,2740,2990,3140,3290]}
  function options(i,value){
    const o=value&&typeof value==='object'?value:{}
    switch(i){
      case 0:return Number.isFinite(o.wind)?{wind:fieldArt.clamp(o.wind)}:{}
      case 1:return {set:Number.isInteger(o.set)&&fieldArt.fields[o.set]?o.set:0}
      case 2:
        if(o.demo===true)return structuredClone(demo)
        if(o.asDrawn===true&&Array.isArray(o.points)&&o.points.length===5&&o.points.every(Number.isFinite)){
          return {asDrawn:true,points:o.points.map(n=>fieldArt.clamp(Math.round(n),1850,3650))}
        }
        return {}
      case 3:return {word:typeof o.word==='string'&&/^[a-z0-9]{3,6}$/i.test(o.word)?o.word.toUpperCase():'WAVE',
        bpm:Number.isFinite(o.bpm)?fieldArt.clamp(Math.round(o.bpm/5)*5,80,160):120}
      default:return {}
    }
  }
  function duration(i,settings){
    return i===3?Math.round(9600/(settings?.bpm||120))/10:items[i].duration
  }
  function shot(i,settings={},pose=items[i].time){
    const s=items[i],study=options(i,settings)
    return {title:s.title,role:s.kind,layout:'poster',art:key(i),seconds:duration(i,study),body:s.label,
      cue:s.input,voice:'',pose,study}
  }
  function sequence(i,settings={}){
    const s=items[i]
    if(s.moments.length===1)return [shot(i,settings)]
    const split=[.35,.52,.32][i]
    return s.moments.map(([title,cue,position],j)=>{
      const range=j?[split,1]:[0,split],part=range[1]-range[0]
      const pose=(position-range[0])/part
      return {...shot(i,settings,pose),range,title,cue,seconds:j?5:s.duration-5,role:j?'Reveal':'Setup'}
    })
  }
  function reference(i){
    const s=items[i]
    return {id:'story-'+s.id,format:s.format,name:s.title,project:s.title,theme:s.theme,hero:key(i),
      why:s.label,method:s.input,tags:'Motion studies '+s.tags,field:i,beats:sequence(i)}
  }
  return {items,key,params,demo,options,duration,shot,sequence,reference}
})()
