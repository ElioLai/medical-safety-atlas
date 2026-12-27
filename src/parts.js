// Model units are visual only. +Y is up, +Z faces the default viewer.
const colors={
  porcelain:'#f1f7fb',case:'#cbdbea',trim:'#8ca8c2',steel:'#a5bdd2',dark:'#28435e',
  deep:'#102b44',gold:'#e7ad53',copper:'#cf8044',board:'#147970',mint:'#61baa6',
  cyan:'#25c1e5',teal:'#05887d',blue:'#2376e4',danger:'#e37634',coral:'#d45536'
}
function createParts(root,soft,pins,paths){
  const c=colors,cache=new Map()
  const geometry=(key,create)=>{
    if(!cache.has(key))cache.set(key,create())
    return cache.get(key)
  }
  function add(g,at,col,action='',rot=[0,0,0],finish={}){
    const key=col+JSON.stringify(finish)
    let mat=cache.get(key)
    if(!mat){
      const opaque=finish.opacity==null
      const settings={color:col,transparent:!opaque,opacity:finish.opacity??1,depthWrite:opaque}
      mat=finish.basic?new T.MeshBasicMaterial(settings):new T.MeshStandardMaterial({
        ...settings,roughness:finish.roughness??.52,metalness:finish.metal??.09})
      cache.set(key,mat)
    }
    const obj=new T.Mesh(g,mat)
    obj.rotation.set(...rot)
    obj.position.set(...at)
    obj.castShadow=!soft&&!mat.transparent&&!finish.basic
    obj.receiveShadow=!soft&&!finish.basic
    obj.userData.action=action
    root.add(obj)
    return obj
  }
  const metal={metal:.42,roughness:.34}
  function box(at,dims,col,r=0,action='',rot,finish){
    const g=geometry('box'+dims+':'+r,()=>r&&!soft?new T.RoundedBoxGeometry(...dims,r>.12?3:1,r):new T.BoxGeometry(...dims,...dims.map(v=>soft?Math.ceil(v/1.22):1)))
    return add(g,at,col,action,rot,finish)
  }
  function disc(at,r,h,col,action='',rot,finish,n=32){
    const g=geometry('cyl'+[r,h,n],()=>new T.CylinderGeometry(r,r,h,soft?Math.min(n,10):n))
    return add(g,at,col,action,rot,finish)
  }
  function orb(at,scale,col,action='',rot,finish){
    const g=geometry('orb',()=>new T.SphereGeometry(1,soft?9:28,soft?6:16))
    const o=add(g,at,col,action,rot,finish)
    o.scale.set(...scale)
    return o
  }
  const front=[Math.PI/2,0,0],top=[-Math.PI/2,0,0]
  function ring(at,r,thick,col,action='',rot=top){
    const g=geometry('ring'+[r,thick],()=>new T.TorusGeometry(r,thick,soft?4:9,soft?10:44))
    return add(g,at,col,action,rot,metal)
  }
  function cable(pts,r,col,action='',finish){
    const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
    const n=soft?Math.max(pts.length*2,8):Math.max(pts.length*6,26)
    const g=new T.TubeGeometry(curve,n,r,soft?5:12,false)
    return add(g,[0,0,0],col,action,undefined,finish)
  }
  function pin(at,title,action,above=true,active=false){pins.push({at,title,action,above,active})}
  function route(pts,color=blue,dotted=false,smooth=false){
    const points=smooth?new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))).getPoints(42).map(v=>v.toArray()):pts
    paths.push({points,color,dotted})
  }
  function decal(at,dims,draw,rot=[0,0,0],action=''){
    if(soft)return
    const cvs=document.createElement('canvas')
    cvs.width=512;cvs.height=Math.max(32,Math.round(512*dims[1]/dims[0]))
    const ctx=cvs.getContext('2d')
    draw(ctx,cvs.width,cvs.height)
    const map=new T.CanvasTexture(cvs)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const obj=new T.Mesh(new T.PlaneGeometry(...dims),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
    obj.position.set(...at);obj.rotation.set(...rot);obj.userData.action=action
    obj.userData.ignore=!action
    obj.renderOrder=4
    root.add(obj)
  }
  function mark(at,dims,str,col,rot,action){
    decal(at,dims,(g,w,h)=>{
      g.fillStyle=col;g.font='bold '+Math.round(h*.78)+'px Segoe UI, sans-serif'
      g.textAlign='center';g.textBaseline='middle';g.fillText(str,w/2,h*.5,w*.99)
    },rot,action)
  }
  function screw(x,y,z,r=.11,action=''){
    disc([x,y,z],r*1.25,.036,c.trim,action)
    disc([x,y+.04,z],r,.06,c.steel,action,undefined,metal)
    if(!soft)for(const a of [-.5,1.07])box([x,y+.073,z],[r*1.33,.014,r*.27],c.dark,0,action,[0,a,0])
  }
  function plinth(w,d,code,accent=c.blue){
    for(const x of [-w/2+.65,w/2-.65])for(const z of [-d/2+.48,d/2-.48]){
      disc([x,-.125,z],.27,.21,c.dark)
      screw(x,.265,z)
    }
    box([0,.015,0],[w-.15,.20,d-.12],c.trim,.1)
    box([0,.15,0],[w,.24,d],c.porcelain,.12)
    box([0,.14,d/2],[w*.31,.26,.04],c.dark,.018)
    mark([0,.14,d/2+.024],[w*.26,.20],code,'#e5f6ff')
    box([-w*.155-.10,.14,d/2],[.11,.23,.042],accent,.02)
    for(let i=0;i<5;i++)box([w*.32+.17*i,.15,d/2],[.064,.1,.02],c.trim)
  }
  function board(x,y,z,w,d,action=''){
    box([x,y,z],[w,.16,d],c.board,.04,action)
    for(const i of [-1,1])for(const j of [-1,1]){
      const px=x+i*(w/2-.21),pz=z+j*(d/2-.21)
      disc([px,y-.135,pz],.115,.18,c.gold,action)
      if(!soft)screw(px,y+.089,pz,.08,action)
    }
    for(let j=0;j<4;j++){
      const z0=z-d*.23+d*.14*j
      box([x,y+.084,z0],[w*.79,.01,.036],c.mint,0,action)
      if(!soft)disc([x-w*.39,y+.09,z0],.055,.016,c.gold,action)
    }
  }
  function chip(x,y,z,w,d,action='',col=c.dark){
    box([x,y+.135,z],[w,.27,d],col,.045,action)
    for(let i=0;i<6;i++)for(let k of [-1,1]){
      box([x+k*w*.51,y+.048,z+d*(i-2.5)/7],[.23,.09,.07],c.steel,.009,action)
    }
    disc([x-w*.34,y+.27,z-d*.3],.05,.012,c.trim,action)
  }
  function scope(x,y,z,w,h,col,action,ratio,frequency){
    box([x,y,z],[w+.21,h+.21,.12],c.dark,.06,action)
    box([x,y,z+.065],[w,h,.026],c.deep,.013,action)
    decal([x,y,z+.081],[w,h],(g,W,H)=>{
      g.fillStyle='#10283f';g.fillRect(0,0,W,H)
      g.strokeStyle='#22445b';g.lineWidth=1.1
      for(let i=0;i<16;i++){g.beginPath();g.moveTo(W*i/16,0);g.lineTo(W*i/16,H);g.stroke()}
      for(let i=0;i<8;i++){g.beginPath();g.moveTo(0,H*i/8);g.lineTo(W,H*i/8);g.stroke()}
      g.fillStyle='#b8f5fe';g.font='bold 48px Segoe UI'
      g.fillText('I / I₀   '+ratio.toFixed(2)+' ×',25,58)
      g.strokeStyle=col;g.lineWidth=6;g.beginPath()
      // Same time and vertical scales for each normalized illustration.
      for(let i=0;i<=256;i++){
        const t=i/256
        g.lineTo(t*W,H*(.60-.086*ratio*Math.sin(4*Math.PI*t*frequency)))
      }
      g.stroke()
    },[0,0,0],action)
  }
  return {root,c,soft,metal,add,box,disc,ring,orb,cable,pin,route,decal,mark,screw,plinth,board,chip,scope,top,front}
}
