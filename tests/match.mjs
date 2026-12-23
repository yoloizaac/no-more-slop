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
assert.equal(find('zzzzqq').length,0)
assert.equal(find('').length,references.length)
console.log('briefs match')
