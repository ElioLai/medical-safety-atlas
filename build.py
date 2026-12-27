"""Build the local, dependency-free bilingual lab. No network access."""
from pathlib import Path
import sys
from hashlib import sha256
root=Path(__file__).resolve().parent
def read(f):
    return (root/f).read_text(encoding='utf-8')
order='buttons popup content mechanisms cases state pcb compare studio parts models study workshop mechanical temperature emission systems general learningA learningB reading atlas trails playback app'.split()
js=read('vendor/three-lab.js')+'\n{\nconst Vector3=T.Vector3;\n'+'\n'.join(
    f'// {f}.js\n'+read(f'src/{f}.js') for f in order
)+'\n}'
if '</script' in js.lower():
    raise ValueError('Embedded script must not close script tag')
html=read('src/layout.html').replace('/*css*/',read('src/style.css')+'\n'+read('src/atlas.css')).replace('/*app*/',js).replace('LICENSE_TEXT',read('vendor/THREE-LICENSE.txt'))
out=root/('checks/preview' if '--preview' in sys.argv else '审阅')
out.mkdir(exist_ok=True)
(out/'index.html').write_bytes(html.encode('utf-8'))
print(sha256((out/'index.html').read_bytes()).hexdigest())

