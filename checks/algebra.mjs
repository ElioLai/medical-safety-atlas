// Exercise the same source files embedded by build.py, offline, with independent expectations.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {createHash} from 'node:crypto'
const here=new URL('./',import.meta.url)
const read=f=>readFileSync(new URL(f,here),'utf8')
const files=['content','state','pcb','cases','mechanisms','study']
const body=files.map(f=>read('../src/'+f+'.js')).join('\n')
const html=read('../审阅/index.html')
for(const f of files)assert(html.includes(read('../src/'+f+'.js').replaceAll('\r\n','\n')),f+' differs from HTML')
const lib=runInNewContext(body+'\n;({initialState,sectionData,peData,leakData,faultData,mopData,mechanisms,cases,predictions})',{structuredClone})
const counts={pcb:0,pe:0,leakage:0,sfc:0,mop:0,cases:0,predictions:0,demos:0}
const close=(actual,expected)=>assert(Math.abs(actual-expected)<1e-9,actual+' != '+expected)
for(let gi=40;gi<=90;gi++){
  let g=gi/10
  function check(s,a,c){
    const {air,surface,distance}=lib.sectionData({...lib.initialState(0),gap:g,...s})
    close(distance(air),a);close(distance(surface),c)
    assert(c>=a-1e-9)
    counts.pcb++
  }
  check({mode:0},g,g)
  for(let wi=5;wi<=30;wi++){
    const w=wi/10
    for(let i=2;i<=20;i++){
      for(let b=0;b<2;b++)check({width:w,depth:i/10,bridge:b},g,b?g:g+i/5)
    }
    for(let i=5;i<=30;i++)check({mode:2,width:w,height:i/10},w+Math.hypot(g-w,i/5),g+i/5)
  }
}
for(let r=2;r<=16;r++)for(let l=2;l<=16;l++)for(let i=2;i<=8;i++){
  const p=lib.peData({joint:r/4,lead:l/4,current:i/4})
  close(p.drop,i*(r+l)/32);close(p.total,(r+l)/8)
  close(p.jointDrop+p.leadDrop,p.drop)
  assert(Math.abs(p.percent-r*100/(r+l))<=.5000001)
  counts.pe++
}
for(let m=0;m<4;m++)for(let c=2;c<=8;c++)for(let f=2;f<=8;f++){
  const s=lib.initialState(2)
  s.caps[m]=c/4;s.mode=m;s.frequency=f/4
  const d=lib.leakData(s)
  close(d.ratio,c*f/16)
  for(let k=0;k<4;k++)close(d.list[k],k===m?c*f/16:f/4)
  counts.leakage++
}
for(let mode=0;mode<4;mode++)for(let step=0;step<3;step++)for(let shared=0;shared<2;shared++){
  const d=lib.faultData({mode,step,shared})
  const truth=step===0?'00':['00','10','01',step===1?'??':shared?'11':'10'][mode]
  assert.equal(d.pending,truth==='??')
  if(!d.pending){
    assert.equal(Number(d.a)+''+Number(d.b),truth)
    assert.equal(d.left,truth.split('0').length-1)
  }else assert.equal(d.left,null)
  assert.equal(d.event,step>0?mode:0)
  counts.sfc++
}
for(let mode=0;mode<2;mode++)for(let record=0;record<3;record++)
for(const [parallel,checked] of [[0,0],[1,0],[1,1]]){
  const d=lib.mopData({mode,record,parallel,checked})
  assert.equal(d.target,['MOOP','MOPP'][mode])
  assert.equal(d.aligned,record===mode)
  assert.equal(d.signal.split('|')[1],['Absent','No record','Record listed'][parallel+checked])
  counts.mop++
}
for(let i=0;i<5;i++){
  const seed=patch=>Object.assign(lib.initialState(i),structuredClone(patch))
  const [initial,,pass]=lib.predictions[i]
  assert(!pass(seed(initial)));counts.predictions++
  for(const c of lib.cases[i]){
    assert(!c.accept(seed(c.start)))
    assert(c.diagnosis.length===5)
    counts.cases++
  }
  for(const t of lib.mechanisms[i]){
    assert(t.demo.includes('|')&&t.title.includes('|'))
    counts.demos++
  }
}
const report={sha256:createHash('sha256').update(html).digest('hex'),counts,passed:true}
mkdirSync(new URL('current/',here),{recursive:true})
writeFileSync(new URL('current/calculations.json',here),JSON.stringify(report,null,2)+'\n')
console.log(report)
