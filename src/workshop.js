// Declarative controls and lesson states for IEC 60601-1 subject areas.
// The two learning paths share a reproducible state, never a regulatory verdict.
const extensions=[],library={}
const dial=(id,label,min,max,step,initial,unit='',toggle=[min,max])=>({id,label,min,max,step,initial,unit,toggle})
const choice=(id,label,items,initial=0)=>({id,label,items,initial})
const change=id=>'set-'+id
const fieldText=(f,v)=>f.items?t(f.items[v]):short(v)+t(f.unit)
function add(spec){
  const i=lessons.length
  if(routes.includes(spec.key))throw Error('Duplicate lesson '+spec.key)
  spec.initial=Object.fromEntries(spec.fields.map(f=>[f.id,f.initial]))
  spec.id=i
  extensions[i]=spec
  library[spec.key]=spec
  routes.push(spec.key)
  lessons.push([spec.title,spec.question,spec.intro])
  builders.push(spec.draw)
  references.push(null)
}
function matches(expected){
  return s=>Object.keys(expected).every(k=>s[k]===expected[k])
}
function teach(key,prediction,entries){
  const {id:i,initial}=library[key]
  Object.assign(library[key],{prediction,entries})
  const l=lessons[i], [question,a,b,right,explain,task,target,result]=prediction
  Object.assign(l,{4:question,5:a,6:b,8:explain})
  correct[i]=[right]
  predictions[i]=[{},task,matches({...initial,...target}),result]
  mechanisms[i]=entries.map(e=>concept(e.title,e.task,e.start,e.plain,e.physics,e.ref))
  cases[i]=entries.map(e=>exercise(e.title,e.start,e.task,matches({...initial,...e.start,...e.target}),e.observed,e.diagnosis,e.review))
}
function investigation(title,start,target,task,observed,plain,physics,ref,diagnosis,review){
  return {title,start,target,task,observed,plain,physics,ref,diagnosis,review}
}
function extraControls(s,spec){
  return spec.fields.map(f=>{
    if(!f.items)return range(f.id,f.label,s[f.id],f.min,f.max,f.step,f.unit)
    return '<div class="option"><h3>'+t(f.label)+'</h3>'+group('set-'+f.id+'-',f.items,s[f.id])+'</div>'
  }).join('')
}
function changeField(a){
  const [,id,choiceIndex]=a.split('-'),f=extensions[lab].fields.find(f=>f.id===id)
  if(choiceIndex!==undefined)state[id]=+choiceIndex
  else if(f.items)state[id]=(state[id]+1)%f.items.length
  else state[id]=f.toggle[(f.toggle.indexOf(state[id])+1)%f.toggle.length]
  controls();summary();updateModel()
}
function extraRead(spec,s){
  const d=spec.result(s)
  $('read').innerHTML=(d.chart||'')+d.rows.map(([label,value])=>row(label,t(value))).join('')+'<small>'+t(d.note)+'</small>'
  $('effect').textContent=t(d.effect)
  $('legend').innerHTML=(spec.key==='heat'?'':playbackButton())+'<small>'+t(d.legend)+'</small>'
}
function extraCompare(spec,s){
  return [...spec.fields.map(f=>[f.label,fieldText(f,s[f.id])]),...spec.result(s).rows.map(([a,b])=>[a,t(b)])]
}
function liveValue(spec,s){
  const d=spec.result(s)
  return d.rows.map(([a,b])=>t(a)+' '+t(b)).join('  ·  ')+'　'+t(d.live??d.effect)
}
function bluePanel(p,x,y,z,w,h,text,act='',color='#8fead9'){
  p.box([x,y,z],[w+.14,h+.14,.16],p.c.dark,.075,act)
  p.box([x,y,z+.09],[w,h,.045],p.c.deep,.02,act)
  p.mark([x,y,z+.123],[w*.88,h*.78],text,color,undefined,act)
}
function dialKnob(p,x,y,z,r,a,action,col=p.c.blue){
  p.disc([x,y,z],r*1.14,.16,p.c.deep,action,p.front)
  p.disc([x,y,z+.13],r,.24,col,action,p.front)
  p.box([x+Math.sin(a)*r*.6,y+Math.cos(a)*r*.6,z+.263],[.072,r*.54,.035],p.c.porcelain,.01,action,[0,0,-a])
}
function vents(p,x,y,z,n,a=''){
  for(let j=0;j<n;j++)p.box([x+j*.20,y,z],[.085,.52,.056],p.c.dark,.024,a)
}
function bodyCase(p,x,y,z,w,h,d,action=''){
  p.box([x,y,z],[w,h,d],p.c.case,.19,action)
  p.box([x,y,z+d*.24],[w+.04,h+.035,d*.57],p.c.porcelain,.15,action)
  return z+d*.525
}
const rd=degrees=>Math.PI*degrees/180
const fix=(v,d=2)=>Number(v.toFixed(d)).toString()
const percent=v=>fix(v*100,1)+'%'
const plus=v=>(v>0?'+':'')+fix(v)

