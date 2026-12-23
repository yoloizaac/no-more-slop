// Everyday briefs should reach a sensible reference. Run with: node tests/match.mjs
import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=name=>fs.readFileSync(new URL('../'+name,import.meta.url),'utf8')
const matcher=new Function(read('make/match.js')+';return matcher')()
const {references}=JSON.parse(read('catalog.json'))
const docs=references.map(r=>({key:r,strong:[r.name,r.format,r.formatName,...r.tags].join(' '),
  text:[r.why,r.method,...r.beats.flatMap(b=>[b.title,b.role])].join(' ')}))
const find=brief=>matcher.rank(brief,docs).map(m=>m.key)
const formats={slides:['pitch deck for a fintech startup','quarterly business review','internship presentation'],
  website:['landing page for a cafe','restaurant website','portfolio'],hackathon:['hackathon demo'],
  explainer:['how photosynthesis works','explain how a machine works'],launch:['product teaser for a watch'],
  video:['storyboard','instagram reel for a gym']}
for(const [format,briefs] of Object.entries(formats))for(const brief of briefs){
  const [top]=find(brief)
  assert.equal(top?.format,format,brief+' led to '+(top?.name||'nothing'))
}
// A brief that names its subject should open the reference made for it.
const subjects={seat:['restaurant website','a site for my noodle bar','cafe booking page'],larch:['clinic booking page','dentist website','health app','hair salon website','plumber website'],
  stub:['budgeting app','personal finance dashboard','fintech landing page'],crease:['maths lesson for kids','school website'],
  gap:['charity website','volunteer sign up page','food bank website'],flat:['flat to rent','real estate listing page'],
  nobody:['fashion brand website','clothing shop','lookbook'],tray:['portfolio for an art director','photographer portfolio'],card:['wedding invitation','wedding website'],corvid:['car website','electric car launch page'],
  fifty:['camera lens website','landing page for a camera lens'],late:['candle shop','perfume launch page'],clack:['mechanical keyboard','keyboard shop'],
  lane:['gym website','swimming pool timetable','fitness app'],chair:['careers page','we are hiring'],
  pitch:['startup pitch','seed round pitch deck','pitch deck for investors','sales deck'],review:['quarterly business review','quarterly review deck'],swing:['science talk','physics lecture']}
for(const [id,briefs] of Object.entries(subjects))for(const brief of briefs){
  const [top]=find(brief)
  assert.equal(top?.id,id,brief+' led to '+(top?.name||'nothing'))
}
assert.equal(find('zzzzqq').length,0)
assert.equal(find('').length,references.length)
console.log('briefs match')
