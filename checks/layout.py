"""Probe every lab at narrow and intermediate widths, batched inside one
isolated session. Uses the actual page, native DOM sizes and public buttons."""
from test import *
plan=json.loads((here/'preview/plan.json').read_text(encoding='utf8'))
assert plan['sha256']==sha
keys=['pcb','pe','leakage','sfc','mop',*plan['plan'].keys()]
assert len(keys)==25
widths=[320,360,390,430,600,720,768,850,851,961,1024,1081,1180,1366]
result=dict(sha256=sha,viewports=widths,keys=keys,checked=0,errors=[],issues=[],outside=[])
with sync_playwright() as pw, tempfile.TemporaryDirectory(dir=here) as tmp:
 c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,reduced_motion='reduce',viewport={'width':1024,'height':810},args=['--enable-unsafe-swiftshader'])
 p=c.new_page()
 p.set_default_timeout(8000)
 p.on('pageerror',lambda e:result['errors'].append(str(e)))
 p.on('request',lambda r:result['outside'].append(r.url) if r.url.startswith('http') else None)
 p.goto(file.as_uri())
 result['ua']=p.evaluate('navigator.userAgent')
 for lang in ['zh','en']:
  if lang=='en':p.locator('nav [data-a=lang]').click()
  for w in widths:
   p.set_viewport_size(dict(width=w,height=806))
   issues=p.evaluate("""async keys=>{
    const errors=[]
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
    for(const [idx,key] of keys.entries()){
     location.hash=key
     for(let t=0;t<20&&+document.body.dataset.lab!==idx;t++)await frame()
     await frame()
     if(+document.body.dataset.lab!==idx)errors.push([key,'navigation'])
     if(document.documentElement.scrollWidth>innerWidth+1)errors.push([key,'overflow',document.documentElement.scrollWidth])
     for(let n of document.querySelectorAll('#bands button,#tools button,#controls button,#nav button,#heading button,.pin,#read b,.headTools')){
      if(n.scrollWidth>n.clientWidth+2)errors.push([key,'clipped label',n.textContent])
     }
     let nav=document.querySelector('#nav'),logo=document.querySelector('header strong')
     if(nav.getBoundingClientRect().left<logo.getBoundingClientRect().right-1)errors.push([key,'header'])
     const r=document.querySelector('#scene').getBoundingClientRect()
     let pins=[...document.querySelectorAll('.pin')].map(n=>n.getBoundingClientRect())
     if(idx>0&&pins.length===0)errors.push([key,'missing pins'])
     if(!pins.every((p,i)=>p.left>=r.left-1&&p.right<=r.right+1&&p.top>=r.top-1&&p.bottom<=r.bottom+1&&
       pins.slice(i+1).every(q=>p.right<=q.left||q.right<=p.left||p.bottom<=q.top||q.bottom<=p.top)))errors.push([key,'pin overlap'])
     const sel=document.querySelector('#tabs .on').getBoundingClientRect(),tabs=document.querySelector('#tabs').getBoundingClientRect()
     if(sel.left<tabs.left-3||sel.right>tabs.right+3)errors.push([key,'active tab offscreen'])
    }
    return errors
   }""",keys)
   result['issues']+=[[lang,w,*e] for e in issues]
   print(lang,w,len(issues),issues[:2],flush=True)
   result['checked']+=len(keys)
 c.close()
 result['passed']=not any(result[k] for k in ['issues','outside','errors'])
 (out/'layout.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
 assert result['passed'],str(result['issues'][:12])

