// Rank references against an everyday brief. Every synonym points to a word the library already uses.
const matcher=(()=>{
  const words=s=>String(s??'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(Boolean)
  const filler=new Set(words(`a an the for my our your his her their its this that these those with about from into on in at by as is are be
    make makes making made need needs want wants to of and or i im me we us you it some any please can could should would will just really
    help using use new good best cool nice great something someone thing things like what which how when where do does did build building
    create creating work works working idea project design designs designed show showing`))
  const phrases=[[/\bdemo day\b/g,'hackathon'],[/\bhow (it|this|that|they) works?\b/g,'explainer'],[/\bhow (?:an? |the )?(\w+) works?\b/g,'$1 explainer'],[/\bsocial media\b/g,'reel'],[/\breal estate\b/g,'property'],[/\bfood bank\b/g,'foodbank charity'],
    [/\bsales (?=deck|pitch|slides|presentation)/g,'pitch '],[/\b(marketing|business|project|launch) plan\b/g,'$1 strategy'],[/\bcase study\b/g,'portfolio']]
  const synonyms=new Map()
  const link=(from,to)=>{for(const w of words(from))synonyms.set(stem(w),[...new Set([...(synonyms.get(stem(w))||[]),...words(to)])])}
  function stem(w){
    if(w.length>5&&w.endsWith('ing'))w=w.slice(0,-3)
    else if(w.length>4&&w.endsWith('ed'))w=w.slice(0,-2)
    else if(w.length>4&&w.endsWith('ies'))return w.slice(0,-3)+'y'
    else if(w.length>3&&w.endsWith('s')&&!w.endsWith('ss'))w=w.slice(0,-1)
    return w
  }
  const formats=['slides','website','hackathon','explainer','launch','video']
  link('deck presentation ppt pptx powerpoint keynote slide slideshow','slides')
  link('pitch investor seed funding fundraise fundraising','slides pitch business')
  link('talk lecture seminar thesis','slides talk')
  link('business quarterly review update proposal strategy board boss manager meeting internship','slides report review')
  link('landing homepage site web webpage page online','website')
  link('portfolio creative resume cv freelancer agency','website portfolio studio agency')
  link('judge mvp hack prototype sprint','hackathon demo prototype')
  link('explain tutorial','explainer teaching')
  link('teach teacher lesson course class learn education school college student university homework','education teaching playful')
  link('kids kid child children toddler family','kids family playful')
  link('reel tiktok short vlog youtube instagram clip film movie trailer','video reel film')
  link('release announce announcement teaser unveil reveal campaign ad advert commercial','launch campaign commercial')
  link('food cafe coffee restaurant bakery bar menu kitchen dinner lunch catering chef takeaway recipe cooking','restaurant food drink shop')
  link('tea coffee snack drink beverage soda juice','drink beverage packaging')
  link('finance fintech bank banking payment money budget savings expense tax invest crypto accounting insurance wallet','finance budget money dashboard data')
  link('startup saas app application ai tool api platform tech software developer code','software saas product developer')
  link('health medical clinic hospital wellness doctor dentist nurse therapy therapist pharmacy vet','health clinic booking science')
  link('fitness gym sport workout yoga pilates swim running football training athlete','sport fitness health schedule')
  link('charity nonprofit ngo volunteer donate donation community church foundation fundraiser','charity community event')
  link('job career hiring hire recruit recruitment vacancy','jobs careers studio')
  link('salon barber spa hairdresser plumber electrician cleaner handyman repair pet dog groomer','booking appointment service')
  link('law lawyer legal solicitor accountant consultant consulting','editorial minimal')
  link('marketing','campaign business')
  link('property estate apartment flat rent rental letting realtor housing landlord','property rent architecture interior')
  link('travel hotel tour trip holiday tourism','travel hotel guide map place')
  link('music band concert podcast dj song radio','music audio festival record')
  link('fashion clothing clothes apparel lookbook tailor','fashion luxury product shop editorial')
  link('jewellery jewelry beauty watch','luxury product shop editorial')
  link('shop store ecommerce sell merch retail buy','shop ecommerce product')
  link('data chart dashboard analytics statistic stats graph metric number forecast','data chart diagram dashboard')
  link('report research findings results insight','report research data evidence')
  link('architecture architect building house home interior office','architecture interior plan')
  link('art artist gallery museum exhibition painting illustration','art museum illustration print')
  link('event conference festival party meetup','event festival schedule')
  link('wedding marriage bride groom rsvp invitation invite','wedding event schedule')
  link('car vehicle automotive motorcycle motorbike dealership','cars automotive')
  link('nature climate sustainability environment weather outdoor','nature ocean marine weather')
  link('ocean sea beach marine underwater','ocean marine water wave')
  link('game gaming fun playful colourful colorful','playful interactive colorful')
  link('photo photographer photography','photography camera')
  link('machine engine mechanism device hardware gadget robot','mechanism mechanics hardware parts system')
  link('process system step','system process parts')
  link('map location city neighbourhood neighborhood','map place city')
  link('story narrative','storytelling narrative story')
  link('brand logo identity rebrand name','brand identity logo name')
  link('transport bus train mrt commute transit','transit railway train subway')
  link('delivery parcel warehouse shipping logistics','logistics operations')
  link('compare comparison versus','comparison before after')
  link('magazine blog journal newsletter article news book','editorial journal')
  link('dark moody dramatic','dark cinematic')
  link('minimal clean simple calm','minimal neutral')
  link('luxury premium elegant fancy','luxury premium')
  link('retro vintage nostalgic','print vinyl cassette')
  link('type typography font lettering','typography type')
  link('storyboard shotlist','storyboard sketch')

  function near(a,b){
    if(Math.abs(a.length-b.length)>1||a===b)return a===b
    let i=0
    while(i<a.length&&a[i]===b[i])i++
    if(a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i))return true
    return a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)
  }
  const prepared=new WeakMap()
  function prepare(d){
    if(!prepared.has(d)){
      const strong=words(d.strong),text=[...strong,...words(d.text)]
      prepared.set(d,{key:d.key,strong,text,strongStems:new Set(strong.map(stem)),textStems:new Set(text.map(stem))})
    }
    return prepared.get(d)
  }
  const starts=(tokens,w)=>tokens.some(t=>t.startsWith(w))
  // While someone types one word, three letters are enough. Inside a brief, car should not find careers.
  let least=3
  function grade(doc,word){
    const s=stem(word)
    if(doc.strongStems.has(s))return 3
    if(word.length>=least&&starts(doc.strong,word))return 2.2
    if(doc.textStems.has(s))return 1.2
    return word.length>=least&&starts(doc.text,word)?.8:0
  }
  function rank(query,docs){
    let source=String(query??'').toLowerCase()
    const raw=words(source)
    if(!raw.length)return docs.map(d=>({key:d.key,score:0,hits:[]}))
    least=raw.length>1?4:3
    for(const [pattern,word] of phrases)source=source.replace(pattern,' '+word+' ')
    const all=[...new Set(words(source))],core=all.filter(w=>!filler.has(w))
    let terms=core.length?core:all
    const pool=docs.map(prepare)
    const expand=w=>synonyms.get(stem(w))||[]
    const known=w=>pool.some(d=>grade(d,w)||expand(w).some(x=>d.strongStems.has(stem(x))))
    // Fix one slip only when the word leads nowhere as typed.
    let vocabulary
    terms=terms.map(w=>{
      if(w.length<5||known(w))return w
      vocabulary??=[...new Set([...synonyms.keys(),...pool.flatMap(d=>d.text)])].filter(v=>v.length>3)
      return vocabulary.find(v=>near(w,v)&&known(v))||w
    })
    const rarity=new Map()
    const weight=w=>{
      if(!rarity.has(w))rarity.set(w,Math.log(1+pool.length/(1+pool.filter(d=>grade(d,w)).length)))
      return rarity.get(w)
    }
    const wanted=new Set(terms.flatMap(w=>[stem(w),...expand(w).map(stem)]).filter(w=>formats.some(f=>stem(f)===w)))
    const results=[]
    for(const doc of pool){
      const hits=new Set(),used=new Set()
      let score=0,covered=0
      for(const term of terms){
        let best=grade(doc,term)*weight(term),word=term
        for(const other of expand(term)){
          const s=stem(other),value=(doc.strongStems.has(s)?1.8:doc.textStems.has(s)?.7:0)*weight(other)
          if(value>best){best=value;word=other}
        }
        // Pitch, deck and slides all name one format, so together they count once.
        const [only,...rest]=expand(term)
        if(!rest.length&&formats.includes(only)&&doc.strongStems.has(stem(only))){best=1.8*weight(only);word=only}
        if(!best)continue
        covered++
        score+=used.has(word)?best*.2:best
        used.add(word);hits.add(word)
      }
      if(!covered)continue
      // Someone asking for a deck should see slides before a website on the same subject.
      if([...wanted].some(f=>doc.strongStems.has(f)))score+=4
      score*=.5+.5*covered/terms.length
      const exact=raw.every(w=>starts(doc.text,w)),direct=terms.every(w=>starts(doc.text,w))
      results.push({key:doc.key,score,hits:[...hits],exact:exact?2:direct?1:0})
    }
    const top=Math.max(0,...results.map(r=>r.score))
    const literal=results.some(r=>r.exact)
    // One word stays a precise search. A longer brief also brings in close relatives.
    const kept=results.filter(r=>r.exact||(!(literal&&terms.length===1)&&r.score>=top*.38))
    return kept.sort((a,b)=>b.exact-a.exact||b.score-a.score).map(r=>({key:r.key,score:Math.round((r.score+r.exact*50)*100)/100,hits:r.hits}))
  }
  return {rank}
})()
