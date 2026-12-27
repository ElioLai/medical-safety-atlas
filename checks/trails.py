"""End-to-end cross-topic journeys through the rendered L4 UI."""
from test import *
plan=json.loads((here/'preview/plan.json').read_text(encoding='utf8'))
assert plan['sha256']==sha
def journeys(pw,w,lang):
 name=f'{w}-{lang}-trails'
 report=dict(name=name,sha256=sha,journeys=0,stops=0,errors=[],outside=[],passed=False,captures=[])
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  touch=w<500
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,reduced_motion='reduce',
    viewport={'width':w,'height':850},is_mobile=touch,has_touch=touch,args=['--enable-unsafe-swiftshader'])
  p=c.new_page()
  p.set_default_timeout(8000)
  p.on('pageerror',lambda e:report['errors'].append(str(e)))
  p.on('console',lambda m:report['errors'].append(m.text) if m.type=='error' else None)
  p.on('request',lambda r:report['outside'].append(r.url) if r.url.startswith('http') else None)
  report['ua']=p.evaluate('navigator.userAgent')
  def hit(a,root='#study'):
   el=p.locator(f'{root} button[data-a="{a}"]')
   if touch:el.tap()
   else:el.click()
  def check():
   assert not report['outside'] and not report['errors'],report
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   if lang=='en':
    assert not p.evaluate("(/[一-鿿]/.test(document.body.innerText.replace('中文','')))"),p.locator('body').inner_text()
   if p.locator('#modal').is_visible():assert p.locator('#modal').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
  def snap(tag,full=False):
   file_name=name+'-'+tag+'.png'
   p.screenshot(path=out/file_name,full_page=full)
   report['captures'].append(file_name)
  def ops(patch):
   for k,v in patch.items():
    if k=='action':hit(v,'#controls')
    elif k in spec['choices']:hit(f'set-{k}-{v}','#controls')
    else:
     b=p.locator('#'+k)
     cur=float(b.input_value());delta=float(v)-cur
     for _ in range(round(abs(delta)/float(b.get_attribute('step')))):
      b.press('ArrowRight' if delta>0 else 'ArrowLeft')
  try:
   p.goto(file.as_uri())
   if lang=='en':hit('lang','nav')
   if touch:
    hit('menu','#heading')
    hit('path-list','#modal')
   else:hit('path-list','#heading')
   snap('list')
   check()
   for idx,tr in enumerate(plan['trails']):
    hit('path-open-'+str(idx),'#modal')
    for at,(key,i,j) in enumerate(tr['steps']):
     p.wait_for_selector('body[data-lab="'+str(i)+'"] .journey')
     assert p.locator('.journey b').inner_text().endswith(f"{at+1} / {len(tr['steps'])}")
     assert p.locator(f'#study .on[data-a=k{j}]').count()
     if i<5:
      action,q,v,_=comparisons[i][j]
      patch=dict((a.split('=') if '=' in a else ['action',a]) for a in action.split())
      spec={'choices':[]}
     else:
      spec=plan['plan'][key];q,v,_,patch=spec['cases'][j]
     if idx==0 and at==0:snap('stage',True)
     hit('q'+str(q));hit('launch')
     assert not p.locator('#verification').count()
     ops(patch)
     hit('returnStudy','#taskbar')
     hit('v'+str(1-v),'#verification')
     assert not p.locator('[data-a=path-next]').count()
     hit('v'+str(v),'#verification')
     assert p.locator('#study .completed').count()
     check()
     report['stops']+=1
     if idx==0 and at==0:
      hit('path-list','#study')
      hit('path-open-0','#modal')
     else:hit('path-next','#study')
    check()
    assert p.locator('#modal .finding').count()==len(tr['steps'])
    ans=tr['review']
    if idx==1:snap('findings')
    hit(f'path-answer-{idx}-{1-ans}','#modal')
    assert p.locator('#synthesis .retry').count()
    assert not p.locator('#modal .pathFooter b').count()
    hit(f'path-answer-{idx}-{ans}','#modal')
    assert p.locator('#synthesis .right').count() and p.locator('#modal .pathFooter b').count()
    check()
    if idx==0:snap('review')
    report['journeys']+=1
    print(name,'case',idx+1,'OK',flush=True)
    hit('path-list','#modal')
   assert report['stops']==27 and report['journeys']==7
   assert p.locator('.itineraries .row b').count()==7
   assert all(t.startswith('✓') for t in p.locator('.itineraries .row b').all_inner_texts())
   snap('done')
   hit('path-open-0','#modal')
   hit('path-redo-0-1','#modal')
   p.wait_for_selector('body .journey')
   assert p.url.endswith('#support')
   p.reload()
   p.wait_for_selector('#scene .pin')
   hit('menu','#heading');hit('path-list','#modal')
   assert all('0 /' in t for t in p.locator('.itineraries .row b').all_inner_texts())
   report['passed']=True
  except Exception as err:
   snap('FAIL',True);report['exception']=str(err);raise
  finally:
   (out/(name+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
   c.close()
with sync_playwright() as pw:
 if len(sys.argv)>1:journeys(pw,int(sys.argv[1]),sys.argv[2])
 else:
  journeys(pw,1366,'zh')
  journeys(pw,390,'en')
