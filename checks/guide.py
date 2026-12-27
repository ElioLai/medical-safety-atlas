"""Chapter navigation, content and search across 17 chapters, offline."""
from test import *
from collections import Counter
preview='--preview' in sys.argv
root=here/('preview' if preview else 'current')
target=here/'preview/index.html' if preview else file
report=dict(sha256=hashlib.sha256(target.read_bytes()).hexdigest(),viewports=[],errors=[],outside=[])
def test_guide(pw,w,h,english,deep):
 name=str(w)+('-en' if english else '-zh')+'-guide'
 print('Guide',name,flush=True)
 result=dict(name=name)
 with tempfile.TemporaryDirectory(dir=here) as tmp:
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,viewport=dict(width=w,height=h),is_mobile=w<500,has_touch=w<500,args=['--enable-unsafe-swiftshader'])
  p=c.new_page()
  p.set_default_timeout(5000)
  p.on('pageerror',lambda e: report['errors'].append(str(e)))
  p.on('console',lambda m:report['errors'].append(m.text[:300]) if m.type=='error' else None)
  p.on('request',lambda r:report['outside'].append(r.url) if r.url.startswith(('http:','https:')) else None)
  result['browser']=p.evaluate('navigator.userAgent')
  def snap(key):
   p.screenshot(path=root/(name+'-'+key+'.png'))
  def hit(sel):
   elm=p.locator(sel)
   if w<500:elm.tap()
   else:elm.click()
  def visible():
   assert not report['errors'],report['errors']
   assert not report['outside'],report['outside']
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert p.locator('#modal').evaluate('n=>n.scrollWidth<=n.clientWidth+1')
   if english:
    assert not p.locator('#modal').evaluate('n=>/[一-鿿]/.test(n.innerText)'),p.locator('#modal').inner_text()
  p.goto(target.as_uri())
  if english:hit('nav [data-a=lang]')
  hit('#heading [data-a=menu]')
  visible()
  assert p.locator('.directory .entry').count()==25
  snap('directory')
  hit('#modal [data-a=close]')
  hit('nav [data-a=index]')
  assert p.locator('#chapterList button').count()==17
  assert p.locator('#chapterList .on').get_attribute('data-chapter')=='8'
  snap('9')
  links=[]
  counts=Counter()
  for i in range(17):
   hit(f'#chapterList [data-chapter="{i}"]')
   visible()
   assert p.locator('#chapterInfo h3').inner_text().split()[0]==str(i+1)
   assert p.locator('#chapterInfo').evaluate('n=>n.scrollWidth<=n.clientWidth+1')
   for e in p.locator('#chapterInfo article').all():
    n=e.locator('b').inner_text()
    assert int(n.split('.')[0])==i+1
    if e.locator('button[data-a]').count():
     action=e.locator('button').get_attribute('data-a')
     links.append([i,n,action])
     counts['linked']+=1
    else:
     control=e.locator('button[data-reading]')
     if w==1366 or (not preview and w==390):
      if w<500:control.tap()
      else:control.click()
      assert control.get_attribute('aria-expanded')=='true'
      assert e.locator('.readingNote').is_visible()
      assert len(e.locator('.readingNote').inner_text())>15
      visible()
      if n=='9.5':snap('notes')
      if w<500:control.tap()
      else:control.click()
      assert e.locator('.readingNote').is_hidden()
     else:assert control.count()==1
     counts['reading']+=1
  assert counts=={'linked':69,'reading':39},counts
  assert len(set(action for i,n,action in links))==25
  result['topics']=dict(counts)
  for term,n in [('9.4','9.4'),('11.1','11.1'),('8.7.3','8.7'),('14.1','14.1'),('14.10','14.10'),('第 17 章','17'),('§ 16.8','16.8'),('８．１０','8.10'),('5.5','5.5'),('9.5','9.5')]:
   p.locator('#guideQuery').fill(term)
   visible()
   labels=p.locator('#chapterInfo article b').all_inner_texts()
   assert labels==[n],(term,labels)
   if term=='11.1':snap('11-1')
  for term,key in [('推车','stability'),('PEMS','pems'),('heat','heat'),('温升','heat'),('漏电','leakage'),('MOOP','mop'),('冲击','impact'),('声能','sound'),('emc','emc')]:
   p.locator('#guideQuery').fill(term)
   if p.locator(f'#chapterInfo [data-a=goto-{key}]').count()==0:
    for i in p.locator('#chapterList button').evaluate_all('els=>els.map(e=>e.dataset.chapter)'):
     hit(f'#chapterList [data-chapter="{i}"]')
     if p.locator(f'#chapterInfo [data-a=goto-{key}]').count():break
   assert p.locator(f'#chapterInfo [data-a=goto-{key}]').count(),(term,key)
  p.locator('#guideQuery').fill('不存在 xyz')
  assert p.locator('.noTopics').count()==1
  hit('#clearSearch')
  assert p.locator('#chapterList button').count()==17
  result['queries']=20
  jumps=links if deep else [links[0],next(t for t in links if t[1]=='11.1'),links[-1]]
  for idx,(i,n,action) in enumerate(jumps):
   p.locator('#guideQuery').fill(n)
   elm=p.locator(f'#chapterInfo [data-a="{action}"]').first
   if w<500:elm.tap()
   else:elm.click()
   assert p.url.endswith('#'+action[5:]),p.url
   p.wait_for_selector('#read b')
   assert not p.locator('#modal').is_visible()
   assert p.locator('#tabs button.on').get_attribute('data-a')==action
   assert not report['errors'],report['errors']
   if idx+1<len(jumps):hit('nav [data-a=index]')
  result['jumps']=len(jumps)
  hit('nav [data-a=ref]')
  visible()
  assert p.locator('dialog a').count()==5
  snap('sources')
  c.close()
  report['viewports'].append(result)
with sync_playwright() as pw:
 test_guide(pw,1366,850,False,not preview)
 test_guide(pw,390,844,False,False)
 test_guide(pw,360,720,True,False)
 if not preview:test_guide(pw,1280,800,True,False)
(root/'guide.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('Guide OK',len(report['viewports']))
