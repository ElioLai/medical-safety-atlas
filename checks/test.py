"""Offline browser regression. Targets only the local review file, no external links."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from math import hypot
import os,sys,tempfile,json,hashlib,datetime
here=Path(__file__).resolve().parent
out=here/('preview' if os.environ.get('ATLAS_PREVIEW') else 'current')
out.mkdir(exist_ok=True)
file=(out/'index.html' if os.environ.get('ATLAS_PREVIEW') else here.parent/'审阅/index.html')
sha=hashlib.sha256(file.read_bytes()).hexdigest()
os.environ['TEMP']=os.environ['TMP']=str(here)
tempfile.tempdir=str(here)

# Independent operation plans. Codes use the action names in the rendered controls.
comparisons=[
 [('b1',0,0,'b0'),('height=2',1,0,'height=1'),('gap=6',1,1,'gap=7')],
 [('joint=1',1,1,'joint=3'),('joint=1 lead=3',0,0,'lead=1'),('current=1',1,0,'current=2')],
 [('b0',1,0,'b1'),('frequency=1',0,0,'frequency=2'),('m3',1,1,'m2')],
 [('s1',0,1,'s0'),('d2',1,0,'d1'),('m2',0,1,'m1')],
 [('b1',1,0,'b0'),('m1',0,0,'m0'),('e1',0,1,'e0')]]
predict=[(0,'depth=2'),(1,'joint=3'),(0,'b1'),(0,'m1'),(1,'m1')]

def run(pw,w,h,lang,svg=False,full=True):
 name=f"{w}-{lang}-"+('svg' if svg else 'webgl')
 report=dict(name=name,sha256=sha,errors=[],outside=[],passes=[],captures=[])
 print('START',name,flush=True)
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,viewport=dict(width=w,height=h),
     is_mobile=w<=500,has_touch=w<=500,device_scale_factor=1,
     args=['--disable-webgl'] if svg else ['--enable-unsafe-swiftshader'])
  p=c.new_page()
  p.set_default_timeout(9000)
  p.on('pageerror',lambda e: report['errors'].append(str(e)))
  p.on('console',lambda m:report['errors'].append(m.text[:300]) if m.type=='error' else None)
  p.on('request',lambda r:report['outside'].append(r.url) if r.url.startswith(('http:','https:')) else None)
  report['ua']=p.evaluate('navigator.userAgent')
  def shot(label):
   path=out/(name+'-'+label+'.png')
   p.screenshot(path=path,full_page=True)
   report['captures'].append(path.name)
  def valid(step):
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(name,step,'overflow')
   assert not report['errors'],(name,step,report['errors'])
   assert not report['outside'],report['outside']
   if lang=='en':
    assert not p.evaluate("(/[一-鿿]/.test(document.body.innerText.replace('中文','')))"),('translation',name,step,p.locator('body').inner_text()[:800])
  def click(a,scope=''):
   if scope=='' and (a[0] in 'mbsder' and a[1:].isdigit()):scope='#controls'
   el=p.locator(f'{scope} [data-a="{a}"]').first
   if w<=500:el.tap()
   else:el.click()
   if a!='lang':valid(a)
  def slider(key,v):
   item=p.locator('#'+key)
   cur=float(item.input_value());step=float(item.get_attribute('step'))
   count=round((float(v)-cur)/step)
   if count==0:return
   if str(float(item.get_attribute('min')))==str(float(v)):item.press('Home')
   elif str(float(item.get_attribute('max')))==str(float(v)):item.press('End')
   else:
    for i in range(abs(count)):item.press('ArrowRight' if count>0 else 'ArrowLeft')
   assert abs(float(item.input_value())-float(v))<.001,key
   valid(key)
  def ops(plan):
   for a in plan.split():
    if '=' in a:slider(*a.split('='))
    else:click(a)
  def lab(i):
   click('menu');click('a'+str(i))
   if i:
    p.locator('.pin').first.wait_for()
    assert p.locator('#scene').get_attribute('data-backend')==('svg' if svg else 'webgl')
   assert p.locator('body').get_attribute('data-lab')==str(i)
  def reading():return p.locator('#read b').all_text_contents()
  def geometry(x,y):assert reading()==[f'{v:.2f} mm' for v in (x,y)],reading()
  def orbit(i):
   el=p.locator('#scene')
   target=p.locator('.projected') if i else el
   old=target.inner_html()
   box=el.bounding_box()
   x=box['x']+box['width']*.52;y=box['y']+box['height']*.52
   if w<=500:
    client=c.new_cdp_session(p)
    def touch(kind,dx=0):
     client.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[] if kind=='touchEnd' else [dict(x=x+dx,y=y,radiusX=2,radiusY=2)]))
    touch('touchStart');touch('touchMove',36);touch('touchMove',80);touch('touchEnd')
    client.detach()
   else:
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+120,y+30,steps=3);p.mouse.up()
   p.wait_for_timeout(100)
   assert target.inner_html()!=old,('drag',name,i)
   if i:
    click('more');click('less')
    assert p.locator('.pin').count()>=3
    if w==1366 and lang=='zh':shot('orbit'+str(i))
   click('front');click('reset')
  def passstep(k):
   report['passes'].append(k);print(name,k,flush=True)
  try:
   p.goto(file.as_uri()+'#pcb');p.wait_for_selector('#gap')
   assert not p.evaluate('navigator.onLine')
   if lang=='en':click('lang')
   geometry(6,8.8)
   click('ref');assert p.locator('dialog a').count()>=3;p.keyboard.press('Escape')
   orbit(0);click('pause')
   assert p.locator('#scene.pause').count()
   click('pause');shot('0')
   slider('depth',2);geometry(6,10)
   click('b1');geometry(6,6)
   click('m0');slider('gap',4);geometry(4,4)
   click('m2');slider('height',3);geometry(2*hypot(1,3)+2,10)
   click('f1');click('f2');click('f0')
   click('markRef');click('m0');geometry(4,4)
   click('swap');geometry(2*hypot(1,3)+2,10)
   click('clearRef');assert not p.locator('#comparison table').count()
   passstep('PCB')
   for i in range(1,5):
    lab(i);orbit(i);click('pause');click('pause')
    shot(str(i))
    ref=p.locator('#read').inner_text()
    click('markRef')
    assert p.locator('#comparison table').count()==1
    if i==1:
     click('explode','#scene');click('jointPreset','#scene')
     assert reading()==['2.00 ×','2.00 ×'],reading()
     assert '75%' in p.locator('#read').inner_text()
     click('leadPreset','#scene');assert reading()==['3.00 ×','3.00 ×']
     slider('current',.5);assert reading()==['1.50 ×','3.00 ×']
    if i==2:
     for m in range(4):
      click('m'+str(m),'#scene')
      assert p.locator(f'#controls [data-a="m{m}"].on').count()==1
      assert reading()==['1.00 ×']
      if m==2:click('b1')
     slider('frequency',2)
     assert reading()==['2.00 ×']
     click('m2');assert reading()==['4.00 ×']
     assert [x.split()[-1] for x in p.locator('.bars span').all_text_contents()]==['2','2','4','2']
    if i==3:
     click('guardA','#scene');assert reading()==['1 · SFC','1 / 2']
     click('guardB','#scene');assert reading()==['1 · SFC','1 / 2']
     click('m3');click('d0');assert reading()==['0 · NC','2 / 2']
     click('d1');assert reading()[0]=='1 · SFC' and reading()[1] in ('Pending','待追踪')
     click('d2');assert reading()==['1 · SFC','1 / 2']
     click('support','#scene');assert reading()==['1 · SFC','0 / 2']
    if i==4:
     assert reading()==['MOOP']
     click('m1','#scene');assert reading()==['MOPP']
     before=p.locator('.checkline').first.inner_text()
     click('module','#scene')
     assert before!=p.locator('.checkline').first.inner_text()
     click('signal','#scene')
     before=p.locator('.checkline').last.inner_text()
     click('e1');assert before!=p.locator('.checkline').last.inner_text()
    assert p.locator('#comparison .diff').count()>0
    alt=p.locator('#read').inner_text()
    assert ref!=alt
    if i==1:shot('compare')
    click('swap')
    assert p.locator('#read').inner_text()==ref
    click('swap')
    assert p.locator('#read').inner_text()==alt
    click('clearRef')
    shot('changed'+str(i))
    click('defaults')
    passstep('bench'+str(i))
   if full:
    for i in range(5):
     lab(i);click('study');click('l1')
     q,op=predict[i]
     click('q'+str(1-q));assert p.locator('.retry').count()
     click('q'+str(q));click('launch');ops(op)
     assert p.locator('#taskbar.matched').count()==1,('L2',i)
     click('returnStudy');assert p.locator('#study .result').count()
     click('l2','#study .levels')
     for j in range(3):
      click('h'+str(j));assert p.locator('#study h3').count()==3
      click('launch');click('returnStudy')
      assert len(p.locator('#live').inner_text())>8
      if j==1 and i>0:shot('principle'+str(i))
     click('l3')
     for j,(plan,ans,v,undo) in enumerate(comparisons[i]):
      click('k'+str(j))
      click('q'+str(1-ans));assert p.locator('.retry').count()
      click('q'+str(ans));assert p.locator('.right').count()
      click('launch')
      assert not p.locator('#verification').count(),('premature',i,j)
      ops(plan)
      assert p.locator('#verification').count(),('no verification',i,j)
      ops(undo)
      assert not p.locator('#verification').count(),('stale verification',i,j)
      ops(plan);click('returnStudy')
      click('v'+str(1-v));assert p.locator('#verification .retry').count()
      click('v'+str(v));assert p.locator('.completed').count()
      if j==1:shot('case'+str(i))
     passstep('L2+3L3+3L4 lab'+str(i))
   p.reload()
   p.wait_for_selector('.pin')
   assert p.locator('body').get_attribute('data-lab')=='4'
   assert reading()==['MOOP']
   p.goto(file.as_uri()+'#pcb');p.wait_for_selector('#gap')
   geometry(6,8.8)
   assert not report['errors'] and not report['outside'],report
   passstep('reload offline')
   report['passed']=True
  except Exception as e:
   shot('FAIL')
   report['passed']=False;report['exception']=str(e)
   raise
  finally:
   (out/(name+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
   c.close()
if __name__=='__main__':
 with sync_playwright() as pw:
  if len(sys.argv)>1:
   run(pw,int(sys.argv[1]),844,sys.argv[2],'svg' in sys.argv,'short' not in sys.argv)
  else:
   for spec in [(1366,850,'zh'),(390,844,'en'),(390,844,'zh'),(320,690,'en',True)]:
    run(pw,*spec)
