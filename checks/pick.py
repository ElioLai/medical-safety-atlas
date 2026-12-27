"""Tap the model itself at the projected anchors without pressing label buttons."""
import sys
from test import *
def verify_hits(pw,w):
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  touch=w<500
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,
    viewport={'width':w,'height':900},has_touch=touch,is_mobile=touch,args=['--enable-unsafe-swiftshader'])
  p=c.new_page()
  errs=[];results=[]
  p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(file.as_uri())
  p.set_default_timeout(6000)
  def click(a):
   p.locator(f'[data-a="{a}"]').first.click()
  def tap(pin):
   p.wait_for_function('a=>!!document.querySelector(".projected [data-a="+a+"]")',arg=pin)
   x,y=p.evaluate("""a=>{
    let i=[...document.querySelectorAll('.pin')].findIndex(b=>b.dataset.a===a)
    const rect=[...document.querySelectorAll('.projected circle[r="3.5"]')][i].getBoundingClientRect()
    return [rect.left+rect.width/2,rect.top+rect.height/2]
   }""",pin)
   if touch:p.touchscreen.tap(x,y)
   else:p.mouse.click(x,y)
   p.wait_for_timeout(110)
  targets=[
    [('explode','.pin[data-a=explode].on'),('jointPreset','#joint'),('leadPreset','#lead')],
    [('coupling','#cap'),('m2','#controls [data-a=m2].on'),('m3','#controls [data-a=m3].on'),('m1','#controls [data-a=m1].on'),('m0','#controls [data-a=m0].on')],
    [('guardA','#controls [data-a=m1].on'),('guardB','#controls [data-a=m2].on'),('support','#controls [data-a=s1].on')],
    [('m1','#controls [data-a=m1].on'),('m0','#controls [data-a=m0].on'),('signal','#controls [data-a=b1].on'),('module','#controls [data-a=r1].on')]
  ]
  for i,tests in enumerate(targets,1):
   click('menu');click('a'+str(i))
   p.wait_for_selector('.pin')
   for pin,sel in tests:
    tap(pin)
    ok=p.locator(sel).count()>0
    if sel[0]=='#' and sel in ['#joint','#lead']:ok=p.locator(sel).input_value()=='3'
    if sel=='#cap':ok=p.locator(sel).input_value()=='2'
    results.append([i,pin,ok])
    print(w,i,pin,ok,flush=True)
   click('defaults')
  c.close()
  (out/f'{w}-anchors.json').write_text(json.dumps(dict(sha256=sha,hits=results,errors=errs),indent=2),encoding='utf8')
  return all(r[-1] for r in results) and not errs
with sync_playwright() as pw:
 assert all([verify_hits(pw,int(w)) for w in sys.argv[1:] or [1366,390]])
