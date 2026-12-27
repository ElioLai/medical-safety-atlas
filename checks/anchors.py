"""Tap projected part positions, never the annotation buttons, in new labs."""
from test import *
from collections import Counter
plan=json.loads((here/'preview/plan.json').read_text(encoding='utf8'))
assert plan['sha256']==sha,'Run node checks/models.mjs for this build first.'
def check(pw,w,keys):
 name=f'{w}-new-anchors'
 report=dict(sha256=sha,errors=[],outside=[],hits=[],failed=[])
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  touch=w<500
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,reduced_motion='reduce',
    viewport={'width':w,'height':900},has_touch=touch,is_mobile=touch,args=['--enable-unsafe-swiftshader'])
  p=c.new_page()
  p.set_default_timeout(7500)
  p.on('pageerror',lambda e:report['errors'].append(str(e)))
  p.on('request',lambda r:report['outside'].append(r.url) if r.url.startswith('http') else None)
  report['ua']=p.evaluate('navigator.userAgent')
  def flush():
   p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
  def state():
   return p.evaluate("""()=>{
     let s={}
     for(let node of document.querySelectorAll('#controls input'))s[node.id]=+node.value
     for(let node of document.querySelectorAll('#controls button.on')){
       let [_,k,v]=node.dataset.a.split('-')
       s[k]=+v
     }
     return s
    }""")
  for key,spec in plan['plan'].items():
   if keys and key not in keys:continue
   p.goto(file.as_uri()+'#'+key)
   p.wait_for_selector('body[data-lab="'+str(spec['i'])+'"] #scene .pin')
   flush()
   pins=p.locator('#scene .pin').evaluate_all('els=>els.map(e=>e.dataset.a)')
   assert len(pins)==len(set(pins))
   for pin in pins:
    p.locator('#controls [data-a=defaults]').click()
    flush()
    before=state()
    assert before==spec['initial'],(key,before,spec['initial'])
    x,y=p.evaluate("""a=>{
      const i=[...document.querySelectorAll('.pin')].findIndex(b=>b.dataset.a===a)
      const rect=[...document.querySelectorAll('.projected circle[r="3.5"]')][i].getBoundingClientRect()
      return [rect.left+rect.width/2,rect.top+rect.height/2]
     }""",pin)
    if touch:p.touchscreen.tap(x,y)
    else:p.mouse.click(x,y)
    flush()
    after=state()
    diff=[k for k in after if before[k]!=after[k]]
    ok=diff==[pin[4:]]
    report['hits'].append([key,pin,ok])
    if not ok:
     report['failed'].append([key,pin,diff])
     print('MISS',w,key,pin,diff,flush=True)
  assert not report['errors'] and not report['outside']
  c.close()
 (out/(name+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
 print(w,'hits',len(report['hits'])-len(report['failed']),'of',len(report['hits']),flush=True)
 return not report['failed']
with sync_playwright() as pw:
 widths=[int(x) for x in sys.argv[1:] if x.isdigit()]
 keys=[x for x in sys.argv[1:] if not x.isdigit()]
 assert all([check(pw,w,keys) for w in widths or [1366,390]])
