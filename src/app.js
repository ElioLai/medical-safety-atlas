const $=id=>document.getElementById(id)
const t=s=>s.split('|')[+en]??s
let en=false,lab=0,level=-1,answer=-1,reviewed=-1,caseIndex=0,topic=0
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let state=initialState(0),view=initialView(0),drag=null,caseRun=null
const stored=lessons.map((_,i)=>initialState(i))
const sceneBox=$('scene')
const display=(v,unit)=>unit==='mm'?v.toFixed(1)+' mm':unit==='ratio'?short(v)+' ×':short(v)+t(unit)
function range(key,name,val,min,max,step=.1,unit='mm'){
  return '<label><span class="row">'+t(name)+'<b id="'+key+'Val">'+display(val,unit)+'</b></span><input id="'+key+'" aria-label="'+t(name)+'" data-unit="'+unit+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>'
}
function ratio(key,name,val,max){return range(key,name,val,.5,max,.25,'ratio')}
function controls(){
  const s=state,m=s.mode
  let content='<div class="row"><h2>'+t(extensions[lab]?.control??['改变绝缘结构|Insulation geometry','保护连接|Protective bond','选择观察支路|Select a branch','选择起始事件|Select one event','受保护对象|Protected person'][lab])+'</h2>'+'<div class="toolsInline">'+btn('markRef',references[lab]?'重记|Save again':'记下对照|Compare','plain')+btn('defaults','还原|Restore','plain','reset')+'</div>'+'</div>'
  if(extensions[lab])content+=extraControls(s,extensions[lab])
  else {
  const selected=lab===1?(s.joint===1&&s.lead===1&&s.current===1?0:s.joint===3&&s.lead===1&&s.current===1?1:-1):m
  content+=group('m',topics[lab],selected)
  if(!lab){
    content+=range('gap','铜区间距|Copper gap',s.gap,4,9)
    if(m)content+=range('width',m===1?'槽宽|Width':'挡板宽|Rib width',s.width,.5,3)+
      (m===1?range('depth','槽深|Depth',s.depth,.2,2)+group('b',['计入槽壁|Count walls','跨槽计量|Bridge'],s.bridge):range('height','挡板高|Rib height',s.height,.5,3))
  }else if(lab===1){
    content+=ratio('joint','界面电阻|Joint resistance',s.joint,4)+ratio('lead','导体电阻|Lead resistance',s.lead,4)+ratio('current','假设电流|Assumed current',s.current,2)
  }else if(lab===2){
    content+=ratio('cap','本支路耦合 C|Branch coupling C',s.caps[m],2)+
      group('b',['基准 C|Baseline C','双倍 C|Double C'],s.caps[m]===1?0:s.caps[m]===2?1:-1)+
      ratio('frequency','共同频率 f|Common frequency f',s.frequency,2)
  }else if(lab===3){
    content+='<div><h3>'+t('支撑设计|Mount design')+'</h3>'+group('s',['独立支座|Separate','共用支座|Shared'],s.shared)+'</div>'
    content+=m?'<div><h3>'+t('事件回放|Trace event')+'</h3>'+group('d',stepLabels,s.step)+'</div>':'<p class="note">'+t('点模型中的甲或乙，或选择支座事件。每次选择都会替换上一个事件。|Select A, B or a mount event. Each selection replaces the last one.')+'</p>'
  }else{
    content+='<div><h3>'+t('主模块声明|Module record')+'</h3>'+group('r',refKinds,s.record)+'</div>'+
      '<div><h3>'+t('并行信号通道|Parallel signal route')+'</h3>'+group('b',['无此支路|Absent','有此支路|Present'],s.parallel)+'</div>'
    if(s.parallel)content+=group('e',['支路资料缺失|No record','已列出支路资料|Record listed'],s.checked)
  }
  }
  $('controls').innerHTML=content+'<div class="read" id="read" aria-live="polite"></div><section id="comparison"></section>'
}
function tools(){
  $('tools').innerHTML=btn('pause',clockJob?'暂停演示|Pause':paused?'播放标线|Run lines':'暂停标线|Stop lines','',paused&&!clockJob?'play':'pause')+
    btn('front',lab?'俯视|Top':'正视|Front','','view')+btn('reset','复位|Reset','','reset')+
    (lab?'<div class="zoom">'+btn('less','−')+btn('more','+')+'</div>':'')+'<small>'+t(lab?'拖动旋转 · 点选部件|Drag to orbit · tap parts':'拖动旋转 · 固定截面|Drag to rotate · section')+'</small>'
  sceneBox.classList.toggle('pause',paused)
  sceneBox.setAttribute('aria-label',t(lessons[lab][0])+t('，方向键旋转，Home 复位|, arrow keys to rotate, Home to reset'))
}
function describe(){
  if(!lab)return
  if(extensions[lab])return extraRead(extensions[lab],state)
  const data=observation()
  $('read').innerHTML=data.read
  $('effect').textContent=data.effect
  const s=state
  $('legend').innerHTML=[
    '',
    btn('explode',s.spread?'合拢分层|Collapse':'展开分层|Explode',s.spread?'on':'')+'<small>'+t('蓝为界面段，绿为导体段，橙为电阻上调。|Blue joint · green lead · orange raised R')+'</small>',
    '<small>'+t(branchRoutes[s.mode])+'</small>',
    '<small>'+t('虚线追踪影响范围 · 不表示电流|Dashed trace shows reach, not current')+'</small>',
    '<small>'+t('虚线追踪审查路径 · 不表示电流|Dashed trace shows review order, not current')+'</small>'
  ][lab]
}
function pcbView(){
  delete sceneBox.dataset.backend
  sceneBox.innerHTML='<svg viewBox="0 -26 840 470" role="img" aria-label="'+t(lessons[0][0])+'"><defs><linearGradient id="gold" x2=".8" y2="1"><stop stop-color="#bf762e"/><stop offset=".5" stop-color="#ffda88"/><stop offset="1" stop-color="#d99037"/></linearGradient><linearGradient id="board" x2="0" y2="1"><stop stop-color="#448e95"/><stop offset="1" stop-color="#235567"/></linearGradient></defs>'+pcb()+'</svg>'
}
function updateModel(){
  if(lab){
    studio??=createStudio()
    studio.rebuild()
    describe()
    paint()
  }else pcbView()
  comparison();updateTask()
  if(level===2)refreshExplanation()
}
function summary(){
  const title=lab===0&&state.mode!==1?(state.mode?'挡板挡住直线后，两条路径怎么走？|How does a rib divert both routes?':'没有障碍时，两条路径有什么区别？|How do the routes compare on a flat board?'):lessons[lab][1]
  $('summary').innerHTML='<div><h3>'+t(title)+'</h3><p id="effect"></p></div>'+btn('study',level<0?'组件解说|Explore':'收起解说|Close','primary','book')
}
function render(){
  document.documentElement.lang=en?'en':'zh-CN'
  document.body.dataset.lab=lab
  sceneBox.classList.toggle('three',lab!==0)
  $('nav').innerHTML=btn('index','条款地图|Guide','','menu')+btn('ref','标准依据|Sources','','book')+btn('lang','English|中文')
  atlasNav()
  $('heading').innerHTML='<div><small>IEC 60601-1　 /　 '+clauseLabel(lab)+'</small><h1>'+t(lessons[lab][0])+'</h1></div><div class="headTools">'+btn('path-list','整机案例|Cases','trailOpen','book')+btn('menu','实验目录|Labs','','menu')+'</div>'
  $('foot').innerHTML=t('仅限离线教学 · 示意模型与相对量不作合规判定。请勿据图操作真实设备。|Offline learning only. Illustrations and ratios cannot establish compliance. Never use these models to operate equipment.')
  tools();controls();summary();study();updateModel()
}
function switchLab(n){
  journey=null
  stopClock()
  stored[lab]=state
  if(studio)studio.clear()
  lab=n;state=stored[lab];view=initialView(lab);drag=null
  caseIndex=topic=0;level=answer=reviewed=-1;caseRun=null
  $('modal').close()
  render()
  window.scrollTo(0,0)
  if(sceneBox.style.cursor)sceneBox.style.cursor='grab'
}
function cameraRefresh(){
  if(lab)paint()
  else pcbView()
}
function orbit(y,p){
  view.yaw=lab?y:Math.max(-.88,Math.min(.88,y))
  view.pitch=lab?Math.max(.13,Math.min(1.565,p)):Math.max(0,Math.min(.64,p))
  cameraRefresh()
}
function zoom(factor){
  if(!lab)return
  view.zoom=Math.max(.68,Math.min(2.3,view.zoom*factor))
  paint()
}
function act(a){
  if(!a)return
  const n=Number(a.slice(1)),s=state
  if(a==='runClock')return runClock()
  if(clockJob&&a==='pause'){stopClock(true);describe();paused=true;tools();return}
  if((clockJob||held)&&!['front','less','more','reset','pause'].includes(a)){stopClock();describe()}
  if(a.startsWith('path-'))return trailAction(a)
  if(a.startsWith('set-'))return changeField(a)
  if(a.startsWith('goto-'))return act('a'+routes.indexOf(a.slice(5)))
  if(a.startsWith('tab-'))return openBand(+a.slice(4))
  if(a==='index')return popup('index')
  switch(a){
    case 'menu':case 'ref':return popup(a)
    case 'close':return $('modal').close()
    case 'lang':en=!en;return render()
    case 'pause':paused=!paused;return tools()
    case 'reset':view=initialView(lab);return cameraRefresh()
    case 'front':view.zoom=1;return orbit(0,lab?1.565:0)
    case 'more':return zoom(1.18)
    case 'less':return zoom(1/1.18)
    case 'markRef':references[lab]=structuredClone(state);break
    case 'clearRef':references[lab]=null;break
    case 'swap':if(references[lab])[state,references[lab]]=[references[lab],state];break
    case 'defaults':state=initialState(lab);break
    case 'back':return $('heading').scrollIntoView()
    case 'study':
      level=level<0?(caseRun?.level??0):-1
      if(!caseRun)answer=reviewed=-1
      summary();study();if(lab)describe();else pcbView()
      if(level>=0)$('study').scrollIntoView({block:'nearest'})
      return
    case 'explode':s.spread=1-s.spread;break
    case 'jointPreset':s.joint=s.joint===1?3:1;break
    case 'leadPreset':s.lead=s.lead===1?3:1;break
    case 'coupling':s.caps[s.mode]=s.caps[s.mode]===1?2:1;break
    case 'support':s.shared=1-s.shared;break
    case 'guardA':selectMode(s.mode===1?0:1);break
    case 'guardB':selectMode(s.mode===2?0:2);break
    case 'module':s.record=(s.record+1)%3;break
    case 'signal':s.parallel=1-s.parallel;s.checked=0;break
    case 'target':s.mode=1-s.mode;break
    default:
      if(!Number.isInteger(n))return studyAction(a)
      switch(a[0]){
        case 'a':
          if(location.hash!=='#'+routes[n])location.hash=routes[n]
          return switchLab(n)
        case 'm':selectMode(n);break
        case 'b':
          if(!lab)s.bridge=n
          if(lab===2)s.caps[s.mode]=n+1
          if(lab===4){if(n!==s.parallel)s.checked=0;s.parallel=n}
          break
        case 's':s.shared=n;break
        case 'd':s.step=n;break
        case 'r':s.record=n;break
        case 'e':s.checked=n;break
        case 'f':s.filter=n;break
        default:return studyAction(a)
      }
  }
  controls();summary();updateModel()
}
document.addEventListener('click',e=>{
  const curve=e.target.closest('#heatCurve')
  if(curve){
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(curve.getScreenCTM().inverse())
    stopClock();setFrame(library.heat.fields.find(f=>f.id==='minutes'),Math.max(0,Math.min(30,Math.round((point.x-25)/7.45))))
    return
  }
  const button=e.target.closest('button[data-a]')
  if(!button)return
  const region=button.closest('[id]'),action=button.dataset.a
  act(action)
  if(e.detail===0&&!button.isConnected&&region?.isConnected){
    requestAnimationFrame(()=>region.querySelector('[data-a="'+action+'"]')?.focus({preventScroll:true}))
  }
})
$('controls').oninput=e=>{
  stopClock()
  const {id,value,dataset}=e.target,v=Number(value)
  if(id==='cap'&&lab===2)state.caps[state.mode]=v
  else state[id]=v
  $(id+'Val').textContent=display(v,dataset.unit)
  if(lab===1||id==='cap'&&lab===2){
    const chosen=lab===1?(state.lead===1&&state.current===1?(state.joint===1?0:state.joint===3?1:-1):-1):(v===1?0:v===2?1:-1)
    for(let i=0;i<2;i++)$('controls').querySelector('[data-a="'+(lab===1?'m':'b')+i+'"]').classList.toggle('on',i===chosen)
  }
  updateModel()
}
sceneBox.onpointerdown=e=>{
  if(e.target.closest('button')||e.button!==0||drag)return
  sceneBox.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:{...view},moved:false}
}
sceneBox.onpointermove=e=>{
  if(!drag){
    if(lab&&e.pointerType==='mouse'&&!e.target.closest('button'))sceneBox.style.cursor=studio.pick(e.clientX,e.clientY)?'pointer':'grab'
    return
  }
  if(e.pointerId!==drag.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<5)return
  drag.moved=true;sceneBox.style.cursor='grabbing'
  orbit(drag.start.yaw+dx*(lab?-.008:.007),drag.start.pitch+dy*.0065)
}
sceneBox.onpointerup=e=>{
  if(!drag||e.pointerId!==drag.id)return
  const tap=lab&&!drag.moved
  drag=null;sceneBox.style.cursor='grab'
  if(tap)act(studio.pick(e.clientX,e.clientY))
}
sceneBox.onlostpointercapture=sceneBox.onpointercancel=()=>{drag=null;sceneBox.style.cursor='grab'}
sceneBox.onkeydown=e=>{
  if(e.target!==sceneBox)return
  const delta={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key]
  if(delta){e.preventDefault();orbit(view.yaw+delta[0],view.pitch+delta[1])}
  if(e.key==='Home'){e.preventDefault();act('reset')}
  if(e.key==='+'||e.key==='-')zoom(e.key==='+'?1.18:1/1.18)
}
window.addEventListener('hashchange',()=>{
  const i=routeIndex()
  if(i!==lab)switchLab(i)
})
switchLab(routeIndex())
