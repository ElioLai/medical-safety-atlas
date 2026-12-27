"""Operate all additional lessons via a separate offline Chrome profile.
Cases use model presets only to define the intended operations. The assertions
read the rendered controls and feedback. These tests never modify page state directly.
"""
from test import *
from collections import Counter
from io import BytesIO
from PIL import Image,ImageChops
plan=json.loads((here/'preview/plan.json').read_text(encoding='utf8'))
assert plan['sha256']==sha,'Regenerate the plan using checks/models.mjs.'
def run_workshop(pw,w,lang,svg=False,short=False,selected=None):
 touch=w<500
 height=844 if touch else 906
 name=f'{w}-{lang}-'+('svg' if svg else 'webgl')+'-labs'
 print('START',name,flush=True)
 result=dict(sha256=sha,name=name,errors=[],outside=[],passed=False,coverage=Counter(),changes={},captures=[],completed=[])
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,viewport=dict(width=w,height=height),
    has_touch=touch,is_mobile=touch,device_scale_factor=1,reduced_motion='reduce',
    args=['--disable-webgl'] if svg else ['--enable-unsafe-swiftshader'])
  p=c.new_page()
  p.set_default_timeout(9000)
  p.on('pageerror',lambda e:result['errors'].append(str(e)))
  p.on('console',lambda m:result['errors'].append(m.text[:300]) if m.type=='error' else None)
  p.on('request',lambda r:result['outside'].append(r.url) if r.url.startswith('http') else None)
  result['ua']=p.evaluate('navigator.userAgent')
  def wait():
   p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
  def shot(suffix):
   wait()
   path=out/(name+'-'+suffix+'.png')
   p.screenshot(path=path,full_page=True)
   result['captures'].append(path.name)
  def world():
   wait()
   return Image.open(BytesIO(p.locator('#scene').screenshot())).convert('RGB')
  def hit(action,where=''):
   el=p.locator(f'{where} button[data-a="{action}"]')
   if touch:el.tap()
   else:el.click()
  def data():
   return p.evaluate("""()=>{
     let s={}
     for(let node of document.querySelectorAll('#controls input'))s[node.id]=+node.value
     for(let node of document.querySelectorAll('#controls button.on')){
       let [_,k,v]=node.dataset.a.split('-')
       s[k]=+v
     }
     return s
   }""")
  def valid(step):
   assert not result['errors'] and not result['outside'],(name,step,result['errors'],result['outside'])
   issues=p.evaluate("""lang=>{
    const issues=[], body=document.body.innerText
    if(document.documentElement.scrollWidth>innerWidth+1)issues.push('horizontal overflow')
    if(lang=='en'&&/[一-鿿]/.test(body.replace('中文','')))issues.push('translation '+body.replace('中文','').match(/.{0,20}[一-鿿].{0,20}/)?.[0])
    if(/NaN|Infinity|undefined|[|]/.test(body))issues.push('invalid value '+body.match(/.{0,20}(NaN|Infinity|undefined|[|]).{0,20}/)?.[0])
    const r=document.querySelector('#scene').getBoundingClientRect()
    const a=[...document.querySelectorAll('.pin')].map(el=>el.getBoundingClientRect())
    if(!a.every((b,i)=>b.left>=r.left-1&&b.right<=r.right+1&&b.top>=r.top-1&&b.bottom<=r.bottom+1&&
      a.slice(i+1).every(c=>b.right<=c.left||c.right<=b.left||b.bottom<=c.top||c.bottom<=b.top)))issues.push('pins collide')
    for(let el of document.querySelectorAll('#controls button,#taskbar button,#study button,.pin')){
     if(el.scrollWidth>el.clientWidth+2)issues.push('clipped '+el.dataset.a+' '+el.textContent)
    }
    return issues
   }""",lang)
   assert not issues,(name,key,step,issues)
  def apply(values):
   for field,v in values.items():
    if field in spec['choices']:
     hit(f'set-{field}-{v}','#controls')
    else:
     el=p.locator('#'+field)
     step=float(el.get_attribute('step'));lo=float(el.get_attribute('min'));hi=float(el.get_attribute('max'))
     cur=float(el.input_value())
     if min(abs(lo-v),abs(hi-v))<abs(cur-v):
      el.press('Home' if abs(lo-v)<abs(hi-v) else 'End')
      cur=float(el.input_value())
     for _ in range(round(abs(cur-v)/step)):
      el.press('ArrowRight' if v>cur else 'ArrowLeft')
    assert data()[field]==v,(field,v,data())
  def orbit():
   a=p.locator('#scene')
   a.scroll_into_view_if_needed()
   old=p.locator('#scene .projected').inner_html()
   r=a.bounding_box()
   x,y=r['x']+.44*r['width'],r['y']+.46*r['height']
   if touch:
    client=c.new_cdp_session(p)
    for kind,dx in [('touchStart',0),('touchMove',32),('touchMove',93),('touchEnd',0)]:
     client.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[] if kind=='touchEnd' else [dict(x=x+dx,y=y+dx*.14,radiusX=3,radiusY=3)]))
    client.detach()
   else:
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+118,y+32,steps=4);p.mouse.up()
   wait()
   assert p.locator('#scene .projected').inner_html()!=old,'drag '+key
   hit('more','#tools');wait();hit('front','#tools');wait()
   hit('less','#tools');hit('reset','#tools');wait()
   result['coverage']['orbit']+=1

  try:
   p.goto(file.as_uri())
   p.wait_for_selector('#scene .pin')
   assert not p.evaluate('navigator.onLine')
   if lang=='en':hit('lang','nav')
   for key,spec in plan['plan'].items():
    if selected and key not in selected:continue
    i=spec['i'];initial=spec['initial']
    hit('menu','#heading');hit('a'+str(i),'#modal')
    p.wait_for_selector(f'body[data-lab="{i}"] #scene .pin')
    wait()
    assert p.locator('#scene').get_attribute('data-backend')==('svg' if svg else 'webgl')
    assert data()==initial,(key,data(),initial)
    valid('initial')
    result['coverage']['default']+=1
    if not short or key in ['heat','stability','emc','system','pems']:shot(key)
    orbit()
    old=world()
    hit('markRef','#controls')
    assert p.locator('#comparison table').count()==1
    pin=p.locator('#scene .pin').first.get_attribute('data-a')
    hit(pin,'#scene')
    after=data()
    assert after!=initial,(key,pin,after)
    assert p.locator('#comparison tr.diff').count()>=1
    wait();valid('compare')
    change=world()
    if change.size!=old.size:change=change.resize(old.size)
    diff=ImageChops.difference(old,change)
    diffcount=sum(n for v,n in enumerate(diff.convert('L').histogram()) if v>=12)
    result['changes'][key]=diffcount
    assert diffcount>25,(key,diffcount)
    hit('swap','#comparison');assert data()==initial
    hit('swap','#comparison');assert data()==after
    hit('clearRef','#comparison');hit('defaults','#controls')
    assert data()==initial
    result['coverage']['comparison']+=1
    hit('study','#summary')
    valid('intro')
    hit('predict','#study')
    q,op=spec['prediction']
    hit('q'+str(1-q),'#study')
    assert p.locator('.retry').count()==1
    hit('q'+str(q),'#study')
    assert p.locator('.right').count()==1
    hit('launch','#study')
    assert p.locator('#taskbar.matched').count()==0
    apply(op)
    assert p.locator('#taskbar.matched').count()==1,(key,'L2')
    hit('returnStudy','#taskbar');valid('prediction')
    assert p.locator('#study .result').count()==1
    result['coverage']['predictions']+=1
    hit('l2','#study .levels')
    for j,(q,v,start,goal) in enumerate(spec['cases']):
     if short and j:continue
     hit('h'+str(j),'#study')
     assert p.locator('#study .principles section').count()==3
     hit('launch','#study')
     assert data()=={**initial,**start}
     before=p.locator('#live').inner_text()
     apply(goal)
     after=p.locator('#live').inner_text()
     assert len(after)>8
     hit('returnStudy','#taskbar');valid('principle'+str(j))
     if key in ['heat','stability','emc','pems','ingress','label'] and j==0:shot(key+'-why')
     result['coverage']['principles']+=1
    hit('l3','#study .levels')
    for j,(q,v,start,goal) in enumerate(spec['cases']):
     if short and j:continue
     hit('k'+str(j),'#study')
     hit('q'+str(1-q),'#study')
     assert p.locator('#study .retry').count()==1
     hit('q'+str(q),'#study')
     assert p.locator('#study .right').count()==1
     hit('launch','#study')
     assert not p.locator('#verification').count()
     baseline={**initial,**start}
     assert data()==baseline
     apply(goal)
     assert p.locator('#verification').count()==1,(key,j,'no verification',data())
     # A change unrelated to this exercise must revoke stale verification.
     k=next(k for k in baseline if k not in goal)
     hit('set-'+k,'#scene')
     assert not p.locator('#verification').count(),(key,j,k,'stale')
     apply({k:baseline[k]})
     assert p.locator('#verification').count()==1
     hit('returnStudy','#taskbar')
     hit('v'+str(1-v),'#verification')
     assert p.locator('#verification .retry').count()==1
     assert not p.locator('.completed').count()
     hit('v'+str(v),'#verification')
     assert p.locator('.completed').count()==1
     valid('review'+str(j))
     if key in ['heat','stability','pinch','alarm','system','materials'] and j==0:shot(key+'-review')
     result['coverage']['reviews']+=1
     if j==len(spec['cases'])-1:
      hit('nextCase','#study')
      assert p.locator('#study button[data-a=k0].on').count()==1
      assert not p.locator('#verification').count()
    hit('menu','#heading')
    n=1 if short else len(spec['cases'])
    assert p.locator('#modal button[data-a=a'+str(i)+'] small').inner_text().endswith(str(n)+'/'+str(len(spec['cases'])))
    hit('close','#modal')
    result['completed'].append(key)
    print(name,key,'ok',flush=True)
   p.reload()
   p.wait_for_selector('#scene .pin')
   assert not result['errors'] and not result['outside']
   assert not p.evaluate('navigator.onLine')
   result['passed']=True
  except Exception as err:
   shot('FAIL')
   result['exception']=str(err)
   raise
  finally:
   (out/(name+'.json')).write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
   c.close()
 print(name,'PASS',result['coverage'],flush=True)
if __name__=='__main__':
 with sync_playwright() as pw:
  if len(sys.argv)>1:
   keys=[k for k in sys.argv[3:] if k not in ['svg','short']]
   run_workshop(pw,int(sys.argv[1]),sys.argv[2],'svg' in sys.argv,'short' in sys.argv,keys)
  else:
   for opts in [(1366,'zh'),(390,'zh'),(390,'en'),(320,'en',True)]:
    run_workshop(pw,*opts)
