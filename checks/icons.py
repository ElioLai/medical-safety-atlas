"""Optional: rasterize the project's vector mark in an isolated offline browser."""
from test import *
folder=here.parent/'src/pwa'
with sync_playwright() as pw, tempfile.TemporaryDirectory(dir=here) as tmp:
 c=pw.chromium.launch_persistent_context(tmp,channel='chrome',headless=True,offline=True,device_scale_factor=1,viewport=dict(width=512,height=512))
 p=c.new_page()
 p.set_content('<style>body{margin:0}</style>'+(folder/'mark.svg').read_text(encoding='utf8'))
 for size in (192,512):
  p.set_viewport_size(dict(width=size,height=size))
  p.screenshot(path=folder/f'mark-{size}.png',omit_background=True)
 c.close()
