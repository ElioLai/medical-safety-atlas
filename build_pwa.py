"""Create optional local static PWA files from the review HTML. No deployment."""
from pathlib import Path
from hashlib import sha256
root=Path(__file__).resolve().parent
source=root/'src/pwa'
out=root/'构建/PWA'
out.mkdir(exist_ok=True,parents=True)
html=(root/'审阅/index.html').read_text(encoding='utf-8')
head='<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./mark-192.png"><meta name="theme-color" content="#1067d7">'
register="""<script>
if(location.protocol!=='file:'&&'serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(error=>console.warn('Offline cache unavailable',error))
}
</script>"""
assert html.count('<title>')==1 and html.count('</body>')==1
bundle={'index.html':html.replace('<title>',head+'<title>').replace('</body>',register+'</body>').encode('utf8')}
for asset in ['mark-192.png','mark-512.png','manifest.webmanifest']:
    bundle[asset]=(source/asset).read_bytes()
template=(source/'sw.js').read_bytes()
digest=sha256(b''.join(bundle.values())+template).hexdigest()
bundle['sw.js']=template.replace(b'__BUNDLE_HASH__',digest.encode('ascii'))
for name,contents in bundle.items():
    (out/name).write_bytes(contents)
print('PWA',digest)
