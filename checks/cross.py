"""Manual expectations on the built file. Isolate rendered pixels from HTML
and the projected cue layer. Never invoke internal model or answer functions."""
from test import *
from io import BytesIO
from PIL import Image,ImageChops
experiments={
 'stability':('slope',['2.06','-0.06']),
 'pinch':('set-stop-1',['65 %','35 %']),
 'support':('span',['1.5 ×','3.375 ×']),
 'impact':('elapsed',['0 / 1.5','1.5 ×']),
 'wiring':('motion',['0','接触裸边']),
 'heat':('set-vent-1',['17.1 K','41.1 °C']),
 'ingress':('set-tray-0',['板区','路径连通']),
 'enclosure':('set-baffle-1',['挡片','待补']),
 'pressure':('diameter',['2.25 ×','2.25 ×']),
 'sound':('distance',['0.063 ×','仅直达']),
 'light':('set-window-0',['0.5 / 0.25','被遮挡']),
 'output':('set-indicator-1',['60 / 60','+10']),
 'alarm':('set-screened-1',['是','已发出，受挡']),
 'pems':('set-dropout-0',['52 / 52','0 周期','R1 已列出']),
 'system':('set-supply-0',['A ✓　B –','缺少条件']),
 'emc':('angle',['0 ×','0 ×']),
 'scope':('set-particular-1',['查 1-8','逐项比对']),
 'plan':('set-variant-1',['有差异','存在缺项']),
 'label':('set-modeLabel-1',['一致','一致']),
 'materials':('set-formula-1',['组合不符','缺资料'])
}
channel='msedge' if 'edge' in sys.argv else 'chrome'
name='edge' if channel=='msedge' else 'chrome'
report=dict(sha256=sha,name=name,passed=False,measurements={},outside=[],errors=[],captures=[])
with sync_playwright() as pw,tempfile.TemporaryDirectory(dir=here) as tmp:
 c=pw.chromium.launch_persistent_context(tmp,channel=channel,headless=True,offline=True,reduced_motion='reduce',
     timeout=20000,viewport=dict(width=1280,height=892))
 p=c.new_page()
 p.set_default_timeout(9000)
 p.on('pageerror',lambda e:report['errors'].append(str(e)))
 p.on('console',lambda m:report['errors'].append(m.text[:250]) if m.type=='error' else None)
 p.on('request',lambda r:report['outside'].append(r.url) if r.url.startswith('http') else None)
 report['ua']=p.evaluate('navigator.userAgent')
 def capture():
  p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
  buf=p.locator('#scene .world').screenshot(style='#scene .projected{visibility:hidden !important}')
  return Image.open(BytesIO(buf)).convert('RGB')
 try:
  p.goto(file.as_uri())
  assert not p.evaluate('navigator.onLine')
  for j,key in enumerate(['pcb','stability','heat','light','sfc','system','scope']):
   p.locator(f'#bands [data-a=tab-{j}]').click()
   p.wait_for_selector(f'#tabs button.on[data-a=goto-{key}]')
   assert p.url.endswith('#'+key)
  assert p.locator('#scene').get_attribute('data-backend')=='webgl'
  for key,(action,expected) in experiments.items():
   p.goto(file.as_uri()+'#'+key)
   p.wait_for_selector(f'#tabs button.on[data-a=goto-{key}]')
   before=capture()
   if action.startswith('set-'):
    p.locator(f'#controls [data-a={action}]').click()
   else:
    p.locator('#controls #'+action).press('End')
   after=capture()
   read=p.locator('#read b').all_text_contents()
   assert read==expected,(key,read,expected)
   assert before.size==after.size
   count=sum(n for value,n in enumerate(ImageChops.difference(before,after).convert('L').histogram()) if value>=12)
   assert count>20,(key,'no 3D change',count)
   report['measurements'][key]=dict(action=action,read=read,changedPixels=count)
   if key in ['stability','heat','pinch','light','emc']:
    file_name=f'{name}-cross-{key}.png'
    p.screenshot(path=out/file_name,full_page=True)
    report['captures'].append(file_name)
  p.goto(file.as_uri()+'#heat')
  p.wait_for_selector('#minutes')
  assert p.locator('#read b').all_text_contents()==experiments['heat'][1]
  p.reload();p.wait_for_selector('#minutes')
  assert p.locator('#read b').all_text_contents()==['11.0 K','35.0 °C']
  assert not report['errors'] and not report['outside'],report
  report['passed']=True
 except Exception as err:
  report['exception']=str(err)
  p.screenshot(path=out/(name+'-cross-FAIL.png'),full_page=True)
  raise
 finally:
  (out/(name+'-cross.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
  c.close()
print(name,len(report['measurements']),'independent readouts and isolated 3D pixel changes OK')
