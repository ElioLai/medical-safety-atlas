"""Package only explicit local deliverables, verify their hashes and rebuild."""
from pathlib import Path,PurePosixPath
from hashlib import sha256
from zipfile import ZipFile,ZIP_DEFLATED
from tempfile import TemporaryDirectory
from PIL import Image
import re,os,json,subprocess,sys
root=Path(__file__).resolve().parents[1]
checks=root/'checks'
current=checks/'current'
pwa=root/'构建/PWA'
page=root/'审阅/index.html'
digest=sha256(page.read_bytes()).hexdigest()
files=[root/n for n in ('.gitignore','.gitattributes','LICENSE','README.md','build.py','build_pwa.py','vendor/THREE-LICENSE.txt','vendor/three-lab.js','审阅/index.html')]
files.extend(checks/n for n in ('test.py','workshop.py','pick.py','anchors.py','guide.py','trails.py','layout.py','cross.py',
 'edge.py','playback.py','pwa.py','icons.py','algebra.mjs','models.mjs','package.py','核验.md'))
for ext in ('*.js','*.mjs','*.css','layout.html'):
 files.extend(sorted((root/'src').glob(ext)))
for name in ['manifest.webmanifest','mark-192.png','mark-512.png','mark.svg','sw.js']:
 files.append(root/'src/pwa'/name)
for name in ['manifest.webmanifest','mark-192.png','mark-512.png','index.html','sw.js']:
 files.append(pwa/name)
base=['1366-zh-webgl','390-zh-webgl','390-en-webgl','320-en-svg']
names=base+[n+'-labs' for n in base]+['1366-anchors','390-anchors','1366-new-anchors','390-new-anchors',
 'calculations','models','chrome','edge','chrome-cross','edge-cross','1366-zh-motion','390-en-motion','1366-zh-trails',
 '390-en-trails','guide','layout','pwa']
assert len(set(names))==25
screens=[]
for n in names:
 f=current/(n+'.json')
 d=json.loads(f.read_text(encoding='utf8'))
 assert d['sha256']==digest and not d.get('errors') and not d.get('outside') and not d.get('exception'),n
 if n.endswith('anchors'):
  assert len(d['hits'])==(71 if 'new' in n else 15) and all(r[-1] for r in d['hits'])
 elif n=='models':
  m=d['counts']
  assert (m['chapters'],m['labs'],m['topics'],m['newCases'],m['stateCount'],m['stops'])==(17,25,108,45,58220,27)
 elif n=='guide':
  assert len(d['viewports'])==4 and d['viewports'][0]['jumps']==69
  for v in d['viewports']:
   assert v['queries']==20 and v['topics']==dict(linked=69,reading=39)
   screens.extend(v['name']+'-'+k+'.png' for k in ['11-1','9','directory','sources'])
   if '-zh-' in v['name']:screens.append(v['name']+'-notes.png')
 else:
  assert d['passed'],n
  if n in base:assert len(d['passes'])==11
  if n.endswith('-labs'):assert d['coverage']==dict(default=20,orbit=20,comparison=20,predictions=20,principles=45,reviews=45)
  if n.endswith('-cross'):assert len(d['measurements'])==20 and min(r['changedPixels'] for r in d['measurements'].values())>20
  if n.endswith('-trails'):assert d['stops']==27 and d['journeys']==7
  if n.endswith('-motion'):assert len(d['sequences'])==12
  if n in ['chrome','edge']:
   assert len(d['widths'])==32
   screens.append(n+'-menu.png')
  if n=='layout':assert d['checked']==700 and not d['issues']
  if n=='pwa':
   assert d['offline']==['heat','stability','pcb']
   assert all(sha256((pwa/nm).read_bytes()).hexdigest()==h for nm,h in d['files'].items())
 screens.extend(d.get('captures',[]))
 files.append(f)
assert len(set(screens))==260
for nm in sorted(screens):
 assert re.fullmatch('[a-z0-9-]+[.]png',nm) and 'fail' not in nm
 files.append(current/nm)
assert digest in (checks/'核验.md').read_text(encoding='utf8')
assert len(files)==len(set(files))
for f in files:
 assert f.resolve().is_relative_to(root) and f.is_file(),f
 if f.suffix=='.png':
  with Image.open(f) as im:im.verify()
  continue
 text=f.read_text(encoding='utf8')
 assert not re.search(r'(?i)\b[a-z]:[\\/](?:users|projects|github|software|tests|tools)[\\/]',text),f
 if f.suffix=='.md':
  for link in re.findall(r'\]\(([^)]+)\)',text):
   if not link.startswith('https://'):
    assert (f.parent/link.split('#')[0]).resolve() in files,link
 if f==page:
  assert all(v not in text for v in ['navigator.usb','navigator.serial','navigator.bluetooth','serviceWorker.register','<iframe','<script src='])
  assert (root/'vendor/THREE-LICENSE.txt').read_text(encoding='utf8') in text
  assert len(re.findall(r"['\"]https://(?:webstore[.]iec[.]ch|std[.]samr[.]gov[.]cn)",text))==5
bundle=root/'Medical-Safety-Atlas-0.3.zip'
with ZipFile(bundle,'w',compression=ZIP_DEFLATED,compresslevel=6) as z:
 for f in files:
  name=f.relative_to(root).as_posix()
  assert not PurePosixPath(name).is_absolute() and '..' not in PurePosixPath(name).parts
  z.write(f,name)
with ZipFile(bundle) as z,TemporaryDirectory(dir=checks) as tmp:
 assert z.testzip() is None
 z.extractall(tmp)
 env={**os.environ,'TEMP':tmp,'TMP':tmp,'NODE_COMPILE_CACHE':str(Path(tmp)/'node-cache')}
 def run(*args):return subprocess.run(args,cwd=tmp,env=env,capture_output=True,text=True,check=True,encoding='utf8')
 assert run(sys.executable,'-B','build.py').stdout.strip()==digest
 assert (Path(tmp)/'审阅/index.html').read_bytes()==page.read_bytes()
 run(sys.executable,'-B','build_pwa.py')
 for f in pwa.iterdir():
  if f in files:assert (Path(tmp)/'构建/PWA'/f.name).read_bytes()==f.read_bytes(),f
 for name in ['algebra','models']:
  run('node','checks/'+name+'.mjs')
print('Rebuilt and checked',len(files),'files including',len(names),'reports and',len(screens),'screens.')
print('HTML',digest)
print('ZIP',sha256(bundle.read_bytes()).hexdigest(),bundle.stat().st_size,'bytes')
