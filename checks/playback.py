"""Exercise all time controls, pause/resume and real SVG chart clicks."""
from test import *
from math import exp
sweeps={'stability':('slope',0,24),'pinch':('travel',0,100),'support':('span',.5,1.5),'impact':('elapsed',0,100),
 'wiring':('motion',0,1.5),'pressure':('delta',0,2),'sound':('distance',1,4),'light':('look',-1.5,1.5),
 'output':('demand',20,80),'pems':('cycles',1,5),'emc':('angle',0,90),'heat':('minutes',0,30)}
def playback(pw,w,lang):
 name=f'{w}-{lang}-motion'
 report=dict(name=name,passed=False,sha256=sha,errors=[],outside=[],sequences=[],thermal=[],captures=[])
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  touch=w<500
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,reduced_motion='reduce',
      viewport={'width':w,'height':846},is_mobile=touch,has_touch=touch,args=['--enable-unsafe-swiftshader'])
  p=c.new_page()
  p.set_default_timeout(8500)
  p.on('pageerror',lambda e:report['errors'].append(str(e)))
  p.on('request',lambda r:report['outside'].append(r.url) if r.url.startswith('http') else None)
  report['ua']=p.evaluate('navigator.userAgent')
  def hit(a,root=''):
   el=p.locator(f'{root} button[data-a="{a}"]')
   if touch:el.tap()
   else:el.click()
  def snap(key):
   fname=name+'-'+key+'.png'
   p.screenshot(path=out/fname,full_page=True)
   report['captures'].append(fname)
  def val(field):return float(p.locator('#'+field).input_value())
  def wait_value(field,op,goal,timeout=9300):
   p.wait_for_function('()=>+document.querySelector("#'+field+'").value'+op+str(goal),timeout=timeout)
  def sample_time(m):
   curve=p.locator('#heatCurve')
   curve.scroll_into_view_if_needed()
   point=curve.evaluate("""(e,m)=>{const a=new DOMPoint(25+7.45*m,52).matrixTransform(e.getScreenCTM());return [a.x,a.y]}""",m)
   if touch:p.touchscreen.tap(*point)
   else:p.mouse.click(*point)
   assert val('minutes')==m,(m,val('minutes'))
   rise=12*(1-exp(-m/4))
   text=p.locator('#read b').all_inner_texts()
   assert text==[f'{rise:.1f} K',f'{24+rise:.1f} °C'],(m,text)
   report['thermal'].append([m,*text])
  try:
   p.goto(file.as_uri())
   if lang=='en':hit('lang','nav')
   for key,(field,lo,hi) in sweeps.items():
    p.goto(file.as_uri()+'#'+key)
    p.wait_for_selector('#'+field)
    if key=='heat':
     sample_time(0);sample_time(4);sample_time(10);sample_time(26)
    assert p.locator('#scene.pause').count()
    hit('runClock')
    wait_value(field,'>',lo if key!='heat' else 26)
    if key in ['stability','support','heat','impact']:
     hit('runClock')
     paused=val(field)
     assert paused<hi,(key,'pause was too late',paused)
     p.wait_for_timeout(720)
     assert val(field)==paused
     hit('runClock')
     assert val(field)>=paused
     wait_value(field,'>',paused)
    wait_value(field,'==',hi)
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    if key in ['stability','heat','impact','wiring','emc']:snap(key)
    report['sequences'].append(key)
    if key=='stability':
     hit('runClock')
     wait_value(field,'>',0)
     hit('pause','#tools')
     a=val(field)
     p.wait_for_timeout(500);assert a==val(field)
     hit('runClock');wait_value(field,'>',a)
     p.locator('#slope').press('Home')
     p.wait_for_timeout(700);assert val('slope')==0
   sample_time(0)
   hit('runClock')
   wait_value('minutes','>',0)
   hit('goto-ingress','#tabs')
   p.wait_for_selector('#controls [data-a=set-entry-1]')
   p.wait_for_timeout(920)
   assert not p.locator('#minutes').count()
   assert not p.locator('[data-a=runClock]').count()
   hit('goto-heat','#tabs')
   a=val('minutes')
   p.wait_for_timeout(650);assert val('minutes')==a
   hit('defaults','#controls')
   hit('markRef','#controls')
   assert p.locator('#savedHeat').count()==1
   a=p.locator('#savedHeat').get_attribute('points')
   p.locator('#ambient').press('End')
   assert p.locator('#read b').all_inner_texts()==['11.0 K','46.0 °C']
   assert ('重合' if lang=='zh' else 'coincide') in p.locator('#legend').inner_text()
   hit('defaults','#controls')
   hit('set-vent-1','#controls')
   assert p.locator('#read b').all_inner_texts()==['17.1 K','41.1 °C']
   assert p.locator('#comparison tr.diff').count()>=3
   assert p.locator('#savedHeat').get_attribute('points')==a
   assert p.locator('#heatCurve polyline[stroke="#1169ee"]').get_attribute('points')!=a
   snap('cooling')
   hit('clearRef','#comparison')
   assert p.locator('#savedHeat').count()==0
   hit('defaults','#controls')
   p.locator('#watts').press('Home')
   assert p.locator('#read b').all_inner_texts()==['0.0 K','24.0 °C']
   hit('defaults','#controls')
   assert not report['errors'] and not report['outside'],report
   report['passed']=True
  except Exception as err:
   report['exception']=str(err);snap('FAIL');raise
  finally:
   (out/(name+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
   c.close()
 print(name,'OK',len(report['sequences']),flush=True)
with sync_playwright() as pw:
 if len(sys.argv)>1:playback(pw,int(sys.argv[1]),sys.argv[2])
 else:
  playback(pw,1366,'zh')
  playback(pw,390,'en')
