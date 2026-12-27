// Optional regeneration. Runtime and normal HTML builds use the checked-in IIFE.
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readFile } from 'node:fs/promises'
const dir = resolve(process.argv[2] || 'node_modules')
const component = name => resolve(dir, 'three', name)
const pkg = JSON.parse(await readFile(component('package.json'), 'utf8'))
if (pkg.version !== '0.188.0') throw Error('Use three 0.188.0')
const {rolldown} = await import(pathToFileURL(resolve(dir,'rolldown/dist/index.mjs')))
const build = await rolldown({
  input:'src/three-entry.js',
  plugins:[{
    name:'three-only',
    resolveId(id) {
      if(id==='three') return component('build/three.module.js')
      if(id.startsWith('three/addons/')) return component('examples/jsm/'+id.slice(13))
    }
  }]
})
await build.write({format:'iife',name:'T',file:'vendor/three-lab.js',minify:true})
await build.close()
