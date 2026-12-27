"""A second, fresh browser profile. Exercise deep links, controls, motion and resize."""
from test import *
from io import BytesIO
from PIL import Image,ImageChops
channel='chrome' if 'chrome' in sys.argv else 'msedge'
label='edge' if channel=='msedge' else 'chrome'
report={'sha256':sha,'errors':[],'routes':[],'screen_changes':[],'widths':[]}
with tempfile.TemporaryDirectory(dir=here) as tmp,sync_playwright() as pw:
 c=pw.chromium.launch_persistent_context(tmp,channel=channel,timeout=20000,headless=True,offline=True,
   reduced_motion='reduce',viewport={'width':1180,'height':790})
 p=c.new_page()
 p.set_default_timeout(5000)
 p.on('pageerror',lambda e:report['errors'].append(str(e)))
 p.on('request',lambda r:report['errors'].append(r.url) if r.url.startswith('http') else None)
 report['ua']=p.evaluate('navigator.userAgent')
 def click(a):
  p.locator(f'button[data-a="{a}"]').first.click()
 def wait_render():
  p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
 def shot():
  wait_render()
  return Image.open(BytesIO(p.locator('.world').screenshot())).convert('RGB')
 try:
  for i,key in enumerate(['pcb','pe','leakage','sfc','mop']):
   p.goto('about:blank')
   p.goto(file.as_uri()+'#'+key)
   p.wait_for_selector(f'body[data-lab="{i}"] #read b')
   assert p.locator('#scene.pause').count()==1
   if i:
    p.wait_for_selector('.pin')
    report['backend']=p.locator('#scene').get_attribute('data-backend')
    trace=p.locator('.projected .flow').first
    assert trace.evaluate('e=>getComputedStyle(e).animationPlayState')=='paused'
    click('pause');assert trace.evaluate('e=>getComputedStyle(e).animationPlayState')=='running'
    click('pause')
    old=p.locator('.projected').inner_html()
    p.locator('#scene').press('ArrowLeft');wait_render()
    assert p.locator('.projected').inner_html()!=old
    p.locator('#scene').press('Home');wait_render()
    snap=shot()
    action=['','explode','b1','m1','signal'][i]
    click(action)
    changed=shot()
    if changed.size!=snap.size:raise AssertionError(('World size changed',i))
    diff=ImageChops.difference(snap,changed)
    count=sum(n for value,n in enumerate(diff.convert('L').histogram()) if value>=10)
    report['screen_changes'].append([key,count])
    assert count>80,('no world visual change',i,count)
    if i==2:
     # A frequency-only change must update the monitor independently of the HTML readout.
     p.locator('#frequency').press('End')
     last=shot()
     count=sum(n for value,n in enumerate(ImageChops.difference(changed,last).convert('L').histogram()) if value>=10)
     report['screen_changes'].append(['frequency',count])
     if report['backend']=='webgl':assert count>70
    for w in [320,375,430,768,844,851,960,1180]:
     p.set_viewport_size(dict(width=w,height=790));wait_render()
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(i,w,'overflow')
     assert p.evaluate("""()=>{
       const r=document.querySelector('#scene').getBoundingClientRect()
       const a=[...document.querySelectorAll('.pin')].map(el=>el.getBoundingClientRect())
       return a.every((b,i)=>b.left>=r.left-1 && b.right<=r.right+1 && b.top>=r.top-1 && b.bottom<=r.bottom+1 &&
         a.slice(i+1).every(c=>b.right<=c.left||c.right<=b.left||b.bottom<=c.top||c.bottom<=b.top))
     }"""),(i,w,'pin bounds')
     report['widths'].append([key,w])
   report['routes'].append(key)
   print(label,key,flush=True)
  click('menu')
  p.screenshot(path=out/(label+'-menu.png'))
  click('a1');p.wait_for_selector('body[data-lab="1"] .pin')
  p.go_back();p.wait_for_selector('body[data-lab="4"] .pin')
  p.go_forward();p.wait_for_selector('body[data-lab="1"] .pin')
  assert not report['errors']
  report['passed']=True
 finally:
  (out/(label+'.json')).write_text(json.dumps(report,indent=2),encoding='utf8')
  c.close()
