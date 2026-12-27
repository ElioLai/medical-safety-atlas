// Learning state is session-local. A case only unlocks its review when the
// requested comparison is visible in the same model, with controls held fixed.
const solved=new Set()
const currentCase=()=>cases[lab][caseIndex]
const caseKey=()=>lab+'-'+caseIndex
function makeState(values){return Object.assign(initialState(lab),structuredClone(values))}
function instructions(){
  if(extensions[lab])return t(extensions[lab].hint)
  const guidance=[
    '单独点空气或沿面路径，再点叠加。拖动画面转动剖面。|Isolate the air or surface route, then overlay. Drag to rotate.',
    '点外壳展开或合拢层次，点紧固件和 PE 导体切换各自的电阻倍率。线宽随假设电流变化。分层只为看清结构。|Tap the shell to explode it. Tap fastener and lead to vary their resistances independently. Width tracks the assumed current. Separation is visual only.',
    '点 PE 块、旋钮或 A、B 标记选择路径。点两块耦合板改变本支路 C。Z 为人体等效。仪器屏幕示意正弦容性分量的幅度和频率。线宽表示相对趋势，动画只帮你追踪路径。|Select PE, knob, A or B. Tap the coupling plates to change local C. Z denotes a body model. The screen illustrates amplitude and frequency of a sinusoidal term. Width cues the relative trend. Motion helps trace the path.',
    '点甲、乙可以模拟或撤销该屏障的局部失效。点支座切换设计。在“支座事件”下比较两种设计。EP ? 表示基本性能待核。|Tap A or B to toggle a local loss. Tap the base to switch designs. Compare them for a mount event. EP ? means essential performance awaits review.',
    '点旋钮和患者接口选择对象，点中央主模块切换资料，点后方信号位置切换并行路径。蓝色与绿色区分对象，橙色提示资料待核。|Select knob or patient port. Tap the central module to change claims, or the rear link to toggle a parallel route. Blue and teal distinguish targets. Orange flags records to review.'
  ]
  return t(guidance[lab])
}
const predictions=[
  [{mode:1,depth:1,bridge:0},'将槽深从 1 调到 2 mm，保持其他条件不变。|Increase depth from 1 to 2 mm without other changes.',s=>s.mode===1&&s.depth===2&&s.width===2&&s.gap===6&&!s.bridge,'空气为 6 mm，沿面从 8 增至 10 mm。|Air stays at 6 mm. Creepage grows from 8 to 10 mm.'],
  [{},'点界面，将其电阻变为 3 倍。其他倍率保持为 1。|Tap the joint for 3× resistance. Keep other multipliers at 1.',s=>s.joint===3&&s.current===1&&s.lead===1,'一段变为 3 倍，另一段仍为 1 倍。总压降变为 2 倍。|One segment triples and the other stays fixed. Total drop doubles.'],
  [{mode:2},'只把患者支路 C 调为 2 倍。|Double only patient C.',s=>s.mode===2&&s.frequency===1&&s.caps.join(',')==='1,1,2,1','只有患者柱变为 2 倍，另外三柱保持各自基准。|Only the patient bar doubles. The other three remain at baseline.'],
  [{},'保持独立支座，仅选择甲失效，查看后果。|Keep mounts separate. Select loss A and review consequences.',s=>s.mode===1&&!s.shared&&s.step===2,'乙在位，基本性能仍待核。|B remains. Essential performance is still open.'],
  [{},'只把保护对象改为患者，保留 MOOP 声明。|Switch only to patient and keep the MOOP claim.',s=>s.mode===1&&s.record===0&&!s.parallel,'目标改变，原有声明没有明确覆盖该对象。|The original claim does not explicitly cover the new target.']
]
function liveExplanation(){
  if(extensions[lab])return liveValue(extensions[lab],state)
  const s=state
  if(!lab)return t('当前读数 · |Current readings · ')+$('read').querySelectorAll('b')[0].textContent+' / '+$('read').querySelectorAll('b')[1].textContent+t('（空气 / 沿面）| (air / surface)')
  if(lab===1)return t('总压降比|Drop ratio')+' = '+short(s.current)+' × ('+short(s.joint)+' + '+short(s.lead)+') / 2 = '+peData(s).drop.toFixed(2)+t('。三项依次为电流、界面电阻、导体电阻的倍率。|. Multipliers are current, joint resistance and lead resistance, respectively.')
  if(lab===2)return t(branchNames[s.mode])+' · '+t('固定电压下 I / I₀ = |Fixed voltage · I / I₀ = ')+short(s.frequency)+' × '+short(leakData(s).c)+' = '+short(leakData(s).ratio)+t('（频率比 × 电容比）。| (frequency ratio × capacitance ratio).')
  if(lab===3)return t(topics[3][s.mode])+' · '+t(s.shared?'共用支座|Shared mount':'独立支座|Separate mounts')+' · '+observation().effect
  return t(topics[4][s.mode])+' → '+mopData(s).target+' · '+t(refKinds[s.record])+' · '+t('信号通道|Signal route')+' '+t(mopData(s).signal)
}
function refreshExplanation(){if($('live'))$('live').textContent=liveExplanation()}
function feedback(ok,reason){
  return '<div class="answer '+(ok?'right':'retry')+'" role="status"><b>'+t(ok?'判断正确|Correct':'再想一想|Reconsider')+'</b>　'+t(reason)+'</div>'
}
function question(q,prefix,index){
  return '<p class="question">'+t(q[0])+'</p>'+group(prefix,q.slice(1,3),index)+(index<0?'':feedback(index===q[3],q[4]))
}
function taskCard(task){
  return '<div class="assignment"><span>'+t(task)+'</span>'+btn('launch',caseRun?'重新载入|Restart':'载入实验|Load scene','primary','play')+'</div>'
}
function principles(l){
  const a=mechanisms[lab][topic]
  const fields=[a.plain??l[7],a.physics??l[8],a.ref??l[9]]
  return group('h',mechanisms[lab].map(z=>z.title),topic)+
    '<div class="principles">'+fields.map((v,i)=>'<section><h3>'+t(['通俗理解|Intuition','物理机制|Mechanism','标准依据 · 查阅线索|IEC reading guide'][i])+'</h3><p>'+t(v)+'</p>'+(i===2?btn('ref','标准版本与范围|Editions and scope','plain','book'):'')+'</section>').join('')+'</div>'+
    '<div id="live" class="answer"></div>'+taskCard(a.demo)
}
function study(){
  const l=lessons[lab]
  let html=''
  if(level>=0){
    html+='<div class="levels">'+group('l',['L1 入门|L1 Basics','L2 预测|L2 Predict','L3 原理|L3 Why','L4 排查|L4 Review'],level)+'</div>'
    if(level===0)html+='<p>'+t(l[2])+'</p><p class="intro">'+instructions()+'</p>'+btn('predict','先预测，再操作|Make a prediction','primary')
    if(level===1){
      html+=question([l[4],l[5],l[6],correct[lab][0],l[8]],'q',answer)
      if(answer>=0){
        html+=taskCard(predictions[lab][1])
        if(caseRun?.matched)html+='<p class="result">'+t(predictions[lab][3])+'</p>'+btn('l2','查看原理|Explore the mechanism','primary')
      }
    }
    if(level===2)html+=principles(l)
    if(level===3){
      const current=currentCase()
      html+=pathHead()+group('k',cases[lab].map((x,i)=>(solved.has(lab+'-'+i)?'✓ ':'')+t(x.title)),caseIndex)
      html+='<h3>'+t('1　定位问题|1　Diagnose')+'</h3>'+question(current.diagnosis,'q',answer)
      if(answer>=0){
        html+='<h3>'+t('2　控制变量|2　Compare')+'</h3>'+taskCard(current.task)
        if(caseRun?.matched){
          const v=verify[lab],q=current.review||[v[0],v[1],v[2],v[4],v[3]]
          html+='<div id="verification"><p class="result">'+t(current.observation)+'</p><h3>'+t('3　复核证据|3　Verify evidence')+'</h3>'+question(q,'v',reviewed)
          if(reviewed===q[3]&&answer===current.diagnosis[3]){
            html+='<div class="row completed"><b>'+t('已完成本情景|Case completed')+'</b>'+pathCompleted()+'</div>'
          }else if(reviewed===q[3])html+='<p>'+t('请回到第 1 步，再核对诊断选择。|Revisit the diagnosis in step 1.')+'</p>'
          html+='</div>'
        }
      }
    }
  }
  $('study').innerHTML=html
  if(level===2&&$('read')?.querySelector('b'))refreshExplanation()
}
function updateTask(){
  const bar=$('taskbar')
  if(!caseRun){bar.innerHTML='';return}
  const hit=!!caseRun.accept(state)
  if(hit!==caseRun.matched){
    caseRun.matched=hit
    reviewed=-1
    study()
  }
  bar.classList.toggle('matched',hit)
  bar.innerHTML='<div><b>'+t(caseRun.title)+'</b>　'+t(caseRun.task)+'</div><div class="row">'+
    btn('returnStudy',hit&&caseRun.level===3?'已复现，去复核|Matched · verify':hit&&caseRun.level===1?'已复现，看解释|See result':'返回解说|Return',hit?'primary':'')+
    btn('finishTask','结束练习|End exercise','plain')+'</div>'
}
function launch(){
  const preset=level===2?mechanisms[lab][topic]:currentCase()
  const p=predictions[lab]
  const start=level===1?p[0]:level===2?preset.preset:preset.start
  caseRun={
    level,title:level===1?'L2 预测|L2 Predict':preset.title,matched:false,
    task:level===1?p[1]:level===2?preset.demo:preset.task,
    accept:level===1?p[2]:level===2?()=>false:preset.accept
  }
  state=makeState(start);view=initialView(lab);reviewed=-1
  render()
  $('heading').scrollIntoView()
}
function studyAction(a){
  const n=Number(a.slice(1))
  if(a==='launch')return launch()
  if(a==='predict')return studyAction('l1')
  if(a==='returnStudy'){
    level=caseRun.level
    summary();study();if(lab)describe();else pcbView()
    const focus=$('verification')||$('study')
    focus.scrollIntoView({block:'start'})
    return
  }
  if(a==='finishTask'){
    caseRun=null;reviewed=-1;study();updateTask();if(lab)describe();return
  }
  if(a==='nextCase'){caseIndex=(caseIndex+1)%cases[lab].length;caseRun=null;answer=reviewed=-1}
  else if(a[0]==='l'||a[0]==='k'||a[0]==='h'){
    if(a[0]==='l')level=n
    if(a[0]==='k'){if(caseIndex!==n)journey=null;caseIndex=n}
    if(a[0]==='h')topic=n
    caseRun=null;answer=reviewed=-1
  }else if(a[0]==='q'){answer=n;reviewed=-1}
  else if(a[0]==='v'&&caseRun?.matched){
    reviewed=n
    const c=currentCase()
    if(answer===c.diagnosis[3]&&n===(c.review?.[3]??verify[lab][4])){solved.add(caseKey());trailRecord()}
  }
  study();updateTask()
  if(lab)describe()
  if(a==='nextCase')$('study').scrollIntoView({block:'nearest'})
}
