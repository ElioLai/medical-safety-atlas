// Scoped to this optional static export. Never intercept external references.
const folder=self.registration.scope
const prefix='medical-safety-atlas@'+folder+'#'
const current=prefix+'ce56c5dc6fd35285b827e12223aa13beb9d23992e28da98aff98a916bf0eb804'
const files=['index.html','mark-192.png','mark-512.png','manifest.webmanifest'].map(file=>new URL(file,folder).href)
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(current).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys()
  await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==current).map(n=>caches.delete(n)))
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 url.hash=''
 const target=url.href===folder?files[0]:url.href
 if(!files.includes(target))return
 event.respondWith(caches.open(current).then(cache=>cache.match(target)).then(response=>response||fetch(req)))
})
