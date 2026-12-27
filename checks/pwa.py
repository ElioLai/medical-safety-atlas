"""Optional local-only cache test. A short-lived loopback responder serves
five build artifacts and cannot read any other path. No browser installation."""
from test import *
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlsplit
from PIL import Image
folder=here.parent/'构建/PWA'
assets={'index.html':'text/html; charset=utf-8','manifest.webmanifest':'application/manifest+json','sw.js':'text/javascript','mark-192.png':'image/png','mark-512.png':'image/png'}
bundle={name:(folder/name).read_bytes() for name in assets}
report=dict(sha256=sha,files={name:hashlib.sha256(data).hexdigest() for name,data in bundle.items()},served=[],errors=[],outside=[],offline=[],passed=False)
manifest=json.loads(bundle['manifest.webmanifest'])
assert manifest['start_url']=='./index.html' and manifest['scope']=='./'
for n in [192,512]:
 assert Image.open(folder/f'mark-{n}.png').size==(n,n)
assert 'serviceWorker.register' not in file.read_text(encoding='utf8')
class Handler(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  path=urlsplit(self.path).path
  if path=='/atlas/':path+=''+'index.html'
  name=path.removeprefix('/atlas/')
  if not path.startswith('/atlas/') or name not in bundle:
   self.send_error(404);return
  data=bundle[name]
  report['served'].append(name)
  self.send_response(200)
  self.send_header('Content-Type',assets[name])
  self.send_header('Content-Length',str(len(data)))
  self.send_header('Cache-Control','no-store')
  self.end_headers()
  self.wfile.write(data)
with sync_playwright() as pw,tempfile.TemporaryDirectory(dir=here) as tmp:
 server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
 origin=f'http://127.0.0.1:{server.server_port}'
 url=origin+'/atlas/'
 thread=Thread(target=server.serve_forever,daemon=True)
 thread.start()
 try:
  c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,viewport=dict(width=1152,height=780),args=['--enable-unsafe-swiftshader'])
  def prepare(p):
   p.set_default_timeout(9500)
   p.on('pageerror',lambda e:report['errors'].append(str(e)))
   p.on('request',lambda req:report['outside'].append('nonlocal request') if req.url.startswith('http') and not req.url.startswith(origin+'/') else None)
  p=c.new_page()
  prepare(p)
  report['ua']=p.evaluate('navigator.userAgent')
  p.goto(url+'index.html')
  p.wait_for_selector('#scene .pin')
  p.wait_for_function('()=>navigator.serviceWorker.controller!==null')
  assert p.evaluate('()=>navigator.serviceWorker.controller.scriptURL.endsWith("/atlas/sw.js")')
  names=p.evaluate("""async()=>{let ks=await caches.keys();let c=await caches.open(ks[0]);return (await c.keys()).map(r=>new URL(r.url).pathname)}""")
  assert sorted(names)==sorted('/atlas/'+k for k in assets if k!='sw.js')
  report['cached']=names
  p.close()
 finally:
  server.shutdown();server.server_close();thread.join(5)
 assert not thread.is_alive()
 c.set_offline(True)
 before=len(report['served'])
 for suffix,key in [('index.html#heat','heat'),('#stability','stability'),('index.html#pcb','pcb')]:
  p=c.new_page()
  prepare(p)
  response=p.goto(url+suffix)
  assert response.from_service_worker
  p.wait_for_selector(f'#tabs [data-a="goto-{key}"].on')
  assert p.evaluate('navigator.onLine')==False
  if key=='heat':
   p.locator('#ambient').press('End')
   assert '46.0 °C' in p.locator('#read').inner_text()
  if key=='stability':
   p.locator('#slope').press('End')
   assert '-0.06' in p.locator('#read').inner_text()
  if key=='pcb':
   p.locator('#depth').press('End')
   assert '10.00 mm' in p.locator('#read').inner_text()
  report['offline'].append(key)
  p.close()
 assert len(report['served'])==before
 c.close()
assert not report['errors'] and not report['outside'],report
report['passed']=True
(out/'pwa.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print('Offline after loopback responder closed:',report['offline'])
