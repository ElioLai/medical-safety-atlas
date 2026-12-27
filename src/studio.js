// One renderer shared by all three-dimensional benches. The scene is redrawn
// only after model, camera or viewport changes. The projected paths animate in CSS.
let studio, frameId=0
function createStudio(){
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-7,7,4,-4,.1,100)
  const root=new T.Group()
  scene.add(root)
  const canvas=document.createElement('canvas')
  let renderer,soft=false
  try {
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})
    if(!context)throw new Error('No WebGL2')
    renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
    renderer.setPixelRatio(Math.min(2,Math.max(1.35,devicePixelRatio)))
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
    renderer.shadowMap.autoUpdate=false
    renderer.setClearColor(0xffffff,0)
    canvas.addEventListener('webglcontextrestored',()=>{if(lab){studio.rebuild();paint()}})
  }catch{
    soft=true
    renderer=new T.SVGRenderer()
    renderer.setPrecision(2)
  }
  const screen=renderer.domElement
  screen.classList.add('world')
  screen.setAttribute('aria-hidden','true')
  const layer=document.createElement('div')
  layer.className='projected'
  const key=new T.DirectionalLight(0xfff5e6,soft?.68:2.05)
  key.position.set(-4,10,6)
  key.castShadow=!soft
  Object.assign(key.shadow.camera,{near:.5,far:28,left:-8,right:8,top:8,bottom:-8})
  key.shadow.mapSize.set(1024,1024)
  key.shadow.normalBias=.022
  key.shadow.bias=-.0003
  key.shadow.radius=3
  const rim=new T.DirectionalLight(0xc7e2ff,soft?.21:1.32)
  rim.position.set(6,5,-7)
  scene.add(key,rim,soft?new T.AmbientLight(0x9dadbe,1):new T.HemisphereLight(0xf7fcff,0xc6d6eb,1.85))
  if(!soft){
    const plane=new T.Mesh(new T.PlaneGeometry(35,35),new T.ShadowMaterial({color:0x305274,opacity:.13}))
    plane.rotation.x=-Math.PI/2
    plane.position.y=-.24
    plane.receiveShadow=true
    scene.add(plane)
  }
  let pins=[],paths=[],focus=[0,1,0],size=[0,0],bounds
  const ray=new T.Raycaster()
  function clear(){
    const resources=new Set()
    root.traverse(o=>{
      if(!o.isMesh)return
      resources.add(o.geometry)
      resources.add(o.material)
      if(o.material.map)resources.add(o.material.map)
    })
    root.clear()
    root.rotation.set(0,0,0);root.position.set(0,0,0)
    resources.forEach(v=>v.dispose())
    pins=[];paths=[]
  }
  function rebuild(){
    clear()
    const parts=createParts(root,soft,pins,paths)
    focus=builders[lab](parts,state)
    bounds=new T.Box3().setFromObject(root)
    // Keep a constant camera envelope during the three demonstrations where
    // the moving geometry exceeds its fixture. Camera position, direction and
    // scale stay stable for the full range of the animated input.
    const frame=extensions[lab]?.frame?.(state)
    if(frame){
      bounds=new T.Box3(new T.Vector3(...frame[0]),new T.Vector3(...frame[1]))
      focus=frame[2]
    }
    if(!soft)renderer.shadowMap.needsUpdate=true
    if(!screen.isConnected)$('scene').replaceChildren(screen,layer)
    $('scene').dataset.backend=soft?'svg':'webgl'
  }
  function pick(x,y){
    const rect=screen.getBoundingClientRect()
    if(!rect.width)return ''
    ray.setFromCamera(new T.Vector2(2*(x-rect.left)/rect.width-1,1-2*(y-rect.top)/rect.height),camera)
    const hits=ray.intersectObject(root,true)
    for(const hit of hits){
      if(hit.object.userData.ignore)continue
      return hit.object.userData.action||''
    }
    return ''
  }
  function show(){
    const box=$('scene'),w=box.clientWidth,h=box.clientHeight
    if(w<=0||h<=0)return
    if(w!==size[0]||h!==size[1]){
      size=[w,h]
      renderer.setSize(w,h,false)
    }
    const {yaw,pitch,zoom}=view
    const center=new T.Vector3(...focus)
    const delta=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))
    camera.position.copy(center).addScaledVector(delta,24)
    camera.lookAt(center)
    camera.updateMatrixWorld()
    // Orthographic extents from the actual model. Reserve space for labels above and below.
    let xr=0,yr=0
    for(const x of [bounds.min.x,bounds.max.x])
    for(const y of [bounds.min.y,bounds.max.y])
    for(const z of [bounds.min.z,bounds.max.z]){
      const v=new T.Vector3(x,y,z).applyMatrix4(camera.matrixWorldInverse)
      xr=Math.max(xr,Math.abs(v.x)); yr=Math.max(yr,Math.abs(v.y))
    }
    const scale=Math.min(w*.475/xr,(h-60)*.50/yr)*zoom
    camera.right=w/(scale*2);camera.left=-camera.right
    camera.top=h/(scale*2);camera.bottom=-camera.top
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
    if(soft)screen.style.backgroundColor='transparent'
    const project=arr=>{
      const p=new T.Vector3(...arr).project(camera)
      return [(1+p.x)*w*.5,(1-p.y)*h*.5]
    }
    const baseWidth=w<500?3:4
    const ratio=lab===1?state.current:lab===2?leakData(state).ratio:1
    const thickness=baseWidth*(.5+.5*Math.sqrt(ratio))
    const routes=paths.map(({points,color,dotted})=>{
      const pts=points.map(project)
      const point=([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+(thickness+1)+'" fill="'+color+'" stroke="white" stroke-width="1.8"/>'
      return line(pts,'#ffffffdf',thickness+2.6)+line(pts,color,thickness,dotted?'6 6':'')+
        (dotted?'':line(pts,'#efffff',thickness*.6,'3 17'))+point(pts[0])+point(pts.at(-1))
    }).join('')
    let leaders='',buttons=''
    for(const above of [true,false]){
      const items=pins.filter(p=>p.above===above).map(p=>({...p,pt:project(p.at)})).sort((a,b)=>a.pt[0]-b.pt[0])
      items.forEach((p,i)=>{
        const [px,py]=p.pt
        const slot=w/items.length
        const x=Math.round(slot*(i+.5)*.75+.25*Math.max(slot*i+slot*.33,Math.min(px,slot*i+.67*slot)))
        const y=above?18:h-18
        const bend=above?Math.min(py-5,42):Math.max(py+5,h-42)
        const coords=[[x,y],[x,bend],[px,py]]
        leaders+=line(coords,'#ffffffdb',3)+line(coords,p.active?'#1674d7':'#67839f',1.15)
        leaders+='<circle cx="'+px+'" cy="'+py+'" r="3.5" fill="'+(p.active?blue:'#5d7796')+'" stroke="white" stroke-width="1.5"/>'
        buttons+='<button data-a="'+p.action+'" class="pin '+(p.active?'on':'')+'" style="top:'+y+'px;left:'+x+'px;max-width:'+(slot-4)+'px">'+t(p.title)+'</button>'
      })
    }
    layer.innerHTML='<svg aria-hidden="true" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+routes+leaders+'</svg>'+buttons
  }
  return {rebuild,show,pick,clear,soft}
}
function paint(){
  if(!lab)return
  if(!frameId)frameId=requestAnimationFrame(()=>{frameId=0;if(lab)studio.show()})
}
new ResizeObserver(()=>{if(lab&&studio)paint()}).observe(document.getElementById('scene'))

