// Recompute the instructional relationships independently of the UI and
// verify ordering, bilingual text and single-variable exercise contracts.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {createHash} from 'node:crypto'
const here=new URL('./',import.meta.url),preview=process.argv.includes('--preview')
const read=f=>readFileSync(new URL(f,here),'utf8').replaceAll('\r\n','\n')
const files=read('../build.py').match(/order='([^']+)'/)[1].split(' ').filter(x=>!['studio','app'].includes(x))
const html=read(preview?'preview/index.html':'../审阅/index.html')
const body=files.map(f=>{
 const txt=read('../src/'+f+'.js')
 assert(html.includes(txt),f+' source differs')
 return txt
}).join('\n')
const sha256=createHash('sha256').update(html).digest('hex')
const methods='cartData pinchData beamData pressureData impactData wireData heatData liquidData enclosureData lightData outputData alarmData pemsData systemData inductionData labelData materialsData'.split(' ')
const lib=runInNewContext(body+'\nlet en=false,lab=0,caseRun=null;const t=s=>s.split("|")[+en]??s;({library,trails,readingNotes,routes,lessons,bands,initialState,chapters,mechanisms,cases,predictions,extraCompare,correct,setLang:(v,i)=>{en=v;lab=i},'+methods.join(',')+'})',{structuredClone,document:{addEventListener(){}},window:{addEventListener(){}}})
const close=(actual,expected)=>assert(Math.abs(actual-expected)<1e-8,actual+' != '+expected)
const tests={
 stability(s){
  const d=lib.cartData(s),ang=s.slope/180*Math.PI
  close(d.projected*Math.cos(ang),s.shift*Math.cos(ang)+s.heightCG*Math.sin(ang))
  close(d.margin,s.track-d.projected)
 },
 pinch(s){const d=lib.pinchData(s);close(d.gap,Math.max(s.stop?35:0,100-s.travel));close(d.travel+d.gap,100)},
 support(s){const d=lib.beamData(s);close(d.moment,s.force*s.span);close(d.deflection*s.rigidity,d.moment*s.span*s.span)},
 pressure(s){const d=lib.pressureData(s);close(d.area,s.diameter*s.diameter);close(d.force,d.area*s.delta)},
 sound(s,spec){close(+spec.result(s).rows[0][1].split(' ')[0],+Number(s.power/(s.distance*s.distance)).toFixed(3))},
 impact(s){
  const d=lib.impactData(s)
  close(d.energy,d.kinetic+d.potential);close(d.energy,s.mass*s.drop)
  close(d.kinetic,s.mass*d.speed*d.speed);close(d.remain*s.mass,d.potential)
 },
 wiring(s){const d=lib.wireData(s);close(d.gap,Math.max(s.reserveGap-s.motion,s.clip?s.reserveGap-.35:-Infinity));assert.equal(d.touch,d.gap<=0)},
 heat(s){
  const d=lib.heatData(s),R=[2,4,1][s.vent]
  close(d.rise,s.watts*R*(1-Math.exp(-60*s.minutes/(120*R))))
  close(d.temp-s.ambient,d.rise);close(d.tau,2*R);close(d.steady,R*s.watts)
  assert(d.rise>=0&&d.rise<=d.steady)
 },
 ingress(s){assert.equal(lib.liquidData(s),s.entry?(s.lip?1:s.tray?2:3):0)},
 enclosure(s){assert.equal(lib.enclosureData(s),s.opening?(s.baffle?1:2):0)},
 light(s){assert.equal(lib.lightData(s).passes,Math.abs(s.look)<[.5,1.3,2.1][s.window])},
 output(s){
  const d=lib.outputData(s),expected=s.demand+s.drift
  close(d.out,s.cap&&expected>65?65:expected)
  close(d.read,s.indicator?d.out:s.demand)
  assert.equal(d.limited,!!s.cap&&expected>65)
 },
 alarm(s){const d=lib.alarmData(s);assert.equal(+d.detected,s.event*(1-s.missed));assert.equal(+d.sent,+d.detected*s.notify);assert.equal(+d.visible,+d.sent*(1-s.screened))},
 pems(s){
  const d=lib.pemsData(s);close(d.source,40+4*s.cycles);close(d.last,s.dropout?40:d.source);close(d.age,s.cycles*s.dropout)
  assert.equal(+d.flagged,s.dropout*s.fresh)
 },
 system(s){const d=lib.systemData(s);assert.equal(+d.host,Math.max(s.supply,s.reserve));assert.equal(+d.accessory,Math.max(s.supply,s.separate));assert.equal(+d.shared,+(!!s.link&&(!!s.supply||!!(s.reserve*s.separate))))},
 emc(s){const d=lib.inductionData(s);close(d.projection,s.area*Math.sin((90-s.angle)*Math.PI/180));close(d.voltage,s.rate*d.projection);if(s.angle===90)assert.equal(d.voltage,0)},
 scope(s,spec){assert.equal(spec.result(s).rows[1][1].split('|')[1],['Open','Compare','Keep rationale'][s.particular])},
 plan(s,spec){assert.equal(spec.result(s).rows[0][1].endsWith('Aligned'),!s.variant&&!s.condition);assert.equal(spec.result(s).rows[1][1].endsWith('listed'),!!s.basis&&!s.performance)},
 label(s){const d=lib.labelData(s);assert.equal(d.aligned,s.modeLabel===s.modeDoc);assert.equal(d.match,new Set([s.modeDesign,s.modeLabel,s.modeDoc]).size===1)},
 materials(s){assert.equal(lib.materialsData(s).match,s.process+s.formula===0)}
}
assert.equal(lib.chapters.length,17)
const links=[]
const counts={chapters:lib.chapters.length,topics:0,interactive:0,reading:0,labs:lib.routes.length,newCases:0,newPrinciples:0,newPredictions:0,stateCount:0,byKey:{}}
for(const [i,[name,lead,items]] of lib.chapters.entries())for(const [cl,key,title,question] of items){
 assert.equal(Number.parseInt(cl),i+1)
 for(const val of [name,lead,title,question])assert.equal(val.split('|').length,2)
 counts.topics++
 if(key){assert(lib.routes.includes(key),key);links.push(key);counts.interactive++}else {counts.reading++;assert(lib.readingNotes[cl]?.split("|").length===2,cl)}
}
assert.equal(new Set(links).size,counts.labs)
assert.equal(new Set(lib.routes).size,counts.labs)
assert.deepEqual([...lib.bands.flatMap(b=>b[2])].sort(),[...lib.routes].sort())
const plan={}
for(const [key,spec] of Object.entries(lib.library)){
 const {id:i,fields,initial,entries,prediction}=spec
 const values=Object.fromEntries(fields.map(f=>[f.id,f.items?f.items.map((_,i)=>i):Array.from({length:1+Math.round((f.max-f.min)/f.step)},(_,i)=>+(f.min+i*f.step).toFixed(6))]))
 const validate=s=>{
  for(const [k,v] of Object.entries(s))assert(values[k]?.includes(v),key+': '+k+'='+v)
 }
 validate(initial)
 for(const f of fields)if(f.toggle)for(const v of f.toggle)validate({[f.id]:v})
 const enumerate=(index=0,patch={})=>{
  if(index<fields.length){
   const k=fields[index].id
   for(const v of values[k]){patch[k]=v;enumerate(index+1,patch)}
  }else{
   tests[key](patch,spec)
   counts.byKey[key]=(counts.byKey[key]??0)+1;counts.stateCount++
  }
 }
 enumerate()
 for(const english of [true,false]){
  lib.setLang(english,i)
  for(const f of fields)for(const v of values[f.id]){
   const s={...initial,[f.id]:v}
   const d=spec.result(s),rows=lib.extraCompare(spec,s)
   const shown=JSON.stringify([rows,d.chart??'',d.note,d.legend,d.effect,d.live??''],(k,value)=>typeof value==='string'?value.split('|')[+english]??value:value)
   assert(!/(NaN|undefined|Infinity)/.test(shown),key+' '+shown)
   if(english)assert(!/[一-鿿]/.test(shown),key+' '+shown)
  }
 }
 if(preview&&!entries){console.log('pending',key);continue}
 assert(entries?.length>=2,key+' entries')
 const pairs=[...entries,prediction]
 function strings(x){
  if(typeof x==='string'){
   if(/[一-鿿]/.test(x)){
    assert(x.split('|').length===2&&!/[一-鿿]/.test(x.split('|')[1]),key+' '+x)
   }
  }else if(x&&typeof x==='object')Object.values(x).forEach(strings)
 }
 strings(pairs)
 const validateMatch=(start,patch,accept)=>{
  validate(start);validate(patch)
  const source={...initial,...start},goal={...source,...patch}
  assert.equal(Object.keys(patch).length,1)
  assert(!accept(source),key+' preset already matched')
  assert(accept(goal),key+' goal rejected')
  for(const k in goal)assert(!accept({...goal,[k]:values[k].find(v=>v!==goal[k])}),key+' accepted unrelated change '+k)
 }
 const choice=q=>{assert([0,1].includes(q[3])&&q[1]!==q[2]);return q[3]}
 validateMatch({},prediction[6],lib.predictions[i][2]);counts.newPredictions++
 plan[key]={i,initial,choices:fields.filter(f=>f.items).map(f=>f.id),prediction:[choice(prediction),prediction[6]],cases:entries.map((e,j)=>{
  const c=lib.cases[i][j],m=lib.mechanisms[i][j]
  assert.equal(m.preset,e.start);assert.equal(m.demo,c.task);assert.equal(m.title,c.title)
  validateMatch(c.start,e.target,c.accept)
  counts.newPrinciples++;counts.newCases++
  return [choice(e.diagnosis),choice(e.review),e.start,e.target]
 })}
}
const seen=new Set()
const trails=lib.trails.map(t=>{
 assert(t.review.length===5&&[0,1].includes(t.review[3]))
 return {review:t.review[3],steps:t.steps.map(([key,j,clue])=>{
  const i=lib.routes.indexOf(key)
  assert(lib.cases[i][j]&&clue.includes('|'))
  seen.add(key)
  return [key,i,j]
 })}
})
counts.journeys=trails.length
counts.stops=trails.reduce((n,x)=>n+x.steps.length,0)
assert.equal(seen.size,lib.routes.length)
mkdirSync(new URL('preview/',here),{recursive:true})
writeFileSync(new URL('preview/plan.json',here),JSON.stringify({sha256,plan,trails}))
if(!preview){
 mkdirSync(new URL('current/',here),{recursive:true})
 writeFileSync(new URL('current/models.json',here),JSON.stringify({sha256,counts},null,2)+'\n')
}
console.log(sha256,counts)
