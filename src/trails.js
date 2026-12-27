// Integrated reviews combine existing L4 labs. Stages are independent
// counterfactuals, not a linked digital twin or a regulatory test sequence.
const trails=[
 {
  title:'推车多了一台附件|Adding an accessory to a cart',
  brief:'同一底座上加了侧挂附件，主机仍然能工作。哪些证据要随配置一起更新？|A new side-mounted accessory shares the cart. The host still works. Which evidence follows the new configuration?',
  steps:[
   ['stability',1,'先看附件位置如何影响整机重心。|Check how accessory position shifts the overall center of gravity.'],
   ['support',1,'附件的支臂看起来没多弯，根部受力也没变吗？|The arm looks just as stiff. Could its root load change?'],
   ['system',0,'再把附件当成独立的功能端点，核对共同供电依赖。|Treat the accessory as a separate endpoint and trace common power dependencies.'],
   ['plan',0,'把新的整机配置与原样机证据对应。|Compare the new configuration with earlier sample evidence.']
  ],
  review:['支臂变形和主机画面与原来相近，最应补齐什么？|Deflection and host display look familiar. What is missing?',
   '只补支臂挠度与主机开机记录|Only deflection and host startup','偏载、支座受力、系统依赖和新配置下的性能记录|Offset, loads, dependencies and performance in the new configuration',1,
   '相同挠度可能掩盖弯矩变化。主机有显示也可能缺失附件功能。应将证据关联到同一个装配版本。|Equal deflection can mask moment changes. A live host may lack accessory functions. Link all evidence to one assembly revision.']
 },
 {
  title:'外壳改版后温度升高|Warmer after a housing revision',
  brief:'外壳改了通风开口、导流和表面处理。新样机的热记录与旧版不同。|A revision changes ventilation, liquid diversion and surface processing. Heat records differ.',
  steps:[
   ['heat',1,'先隔离散热变化对稳态与升温速度的影响。|Isolate the thermal effect of altered cooling.'],
   ['ingress',0,'同一处外壳变化还会怎样改变液体路径？|How might the same housing revision affect a liquid route?'],
   ['enclosure',0,'单一几何遮挡可以回答防火审查中的哪一部分？|What can one blocked line tell us about a fire enclosure?'],
   ['materials',0,'最后复核处理变化与原材料资料的对应关系。|Review the new process against the earlier material evidence.']
  ],
  review:['哪种记录能保留这次改版的主要影响？|Which record preserves the key effects of this revision?',
    '同一配置的热曲线、路径、材料和处理适用性|Same-configuration heat, route, material and process evidence','一张封闭开口的照片和旧版温升曲线|A covered opening photo and the old heat curve',0,
    '一个开口可以影响散热和传播路径。资料要按配置、条件和危险类型分别留存。|One opening may affect cooling and propagation paths. Preserve evidence by configuration, conditions and hazard.']
 },
 {
  title:'患者接口新增信号通道|A new signal path at a patient port',
  brief:'接口模块保持原型号，新增一条信号通道，机壳处理和板卡也有变动。|A module is unchanged but a signal link, finish and board have changed.',
  steps:[
   ['mop',0,'找出模块资料之外的跨界路线。|Find routes beyond the module claim.'],
   ['leakage',0,'查看患者支路变动能否被对地记录发现。|Can earth-current records reveal a patient-branch change?'],
   ['pe',1,'再检查相同总压降可能掩盖的界面差异。|Look for joint differences hidden by the same total drop.'],
   ['pcb',0,'回到板级，判断槽深变化是否改变计量长度。|Return to the board and examine how groove counting affects length.']
  ],
  review:['主模块型号不变、对地数据相近，能关闭新增通道的审查吗？|Same module and similar earth readings. Can review of the new link close?',
   '可以，只要总压降也一样|Yes, if total drop is also unchanged','仍要追踪对象、跨界路径、支路与计量条件|Trace person, crossing, branch and measurement conditions',1,
   '单一总值掩盖支路差异。模块声明、整机路径和板级计量的证据范围不同。|Aggregate values hide branch differences. Module, system route and board geometry evidence have different scope.']
 },
 {
  title:'升降机构换了固定座|A revised lift mount',
  brief:'升降机构使用新固定座，线束位置和外壳局部受力也发生变化。|A new mount changes cable position and local enclosure loading.',
  steps:[
   ['pinch',2,'比较限位与护罩各自控制的危险。|Separate the roles of travel stop and guard.'],
   ['wiring',0,'追踪运动中线束的位移范围。|Trace the movement envelope of the harness.'],
   ['sfc',0,'检查多个措施是否依赖同一处固定。|Check multiple measures for a shared dependency.'],
   ['impact',1,'考虑相同能量作用在不同位置的后果。|Consider equal energy at different contact locations.']
  ],
  review:['若多项措施共用一处固定，最关键的追问是什么？|Several measures rely on one mount. What matters most?',
   '一个起因能否同时改变运动、布线和防护|Could one cause affect travel, wiring and protection together?','失效措施数是否等于独立故障数|Does a measure count equal a count of independent faults?',0,
   '要从共同起因追到所有相关后果。其他情景是单独的假设，不能随意叠加为一次故障。|Trace each consequence of the shared cause. Other scenarios are separate assumptions and must not be stacked into a single event.']
 },
 {
  title:'屏幕有值却没有新提示|A live display with no new alert',
  brief:'两端都有显示，人员反映数值长时间不变，也没有看到预期提示。|Both displays are lit. A value appears frozen and an expected signal went unseen.',
  steps:[
   ['system',1,'分开核对端点供电与信息链。|Separate endpoint supply from the information link.'],
   ['pems',0,'检查当前数字代表哪个时刻。|Check which instant the displayed number represents.'],
   ['alarm',1,'区分检测、发出提示与人员可见。|Distinguish detection, signal generation and visibility.'],
   ['output',0,'回到执行端，辨认设定回显与真实反馈。|At the output, distinguish a setting echo from feedback.']
  ],
  review:['哪组时间对应关系最能帮助还原这次问题？|Which time-aligned records best reconstruct the issue?',
   '只看界面截图与主机电源日志|Screen captures and host power logs only','样本年龄、链路状态、提示记录和独立输出观察|Data age, link state, signal log and independent output observation',1,
   '屏幕有数、数据新鲜、警示可见、输出正确需要不同证据。先对齐时间与版本。|A visible number, fresh sample, visible signal and correct output need separate evidence. Align time and revision.']
 },
 {
  title:'光学工作站换了位置|An optical workstation moves',
  brief:'工作站移到另一处，观察方向、周围反射面和线缆围成的面积都变了。|A move changes the viewing direction, reflecting surfaces and loop geometry.',
  steps:[
   ['light',0,'核对新的观察位置相对于光阑的关系。|Check the new viewing position relative to the aperture.'],
   ['sound',1,'区分房间中直达与反射的影响。|Separate direct and reflected sound.'],
   ['emc',1,'保持姿态，比较环路面积引起的感应变化。|Hold orientation fixed and compare loop area.']
  ],
  review:['源的额定资料没变，还要更新什么？|Source ratings did not change. What needs updating?',
   '位置、周围表面、环路配置及对应的功能观察|Location, nearby surfaces, loop configuration and performance observations','只核对额定资料版本|Only confirm the ratings revision',0,
   '源相同，暴露与耦合仍可随空间关系而变。三种模型分别描述不同物理量。|The same sources can produce different exposure and coupling when geometry changes. These models describe distinct quantities.']
 },
 {
  title:'带报警的承压模块换型|A new pressure module with alarms',
  brief:'新模块带有报警，工作模式说明有变更。项目组拿到了新零件的资料目录。|A replacement module has alarms and a revised operating statement. A parts file index is available.',
  steps:[
   ['scope',0,'从功能变化出发整理需要筛查的并列主题。|Use the function change to identify a collateral topic.'],
   ['pressure',1,'区分端面载荷和连接能承受的载荷。|Separate end force from joint capacity.'],
   ['label',0,'判断一致的铭牌和文件是否能代表设计。|Compare matching markings and documents with design intent.'],
   ['plan',1,'回到风险管理与基本性能记录。|Return to risk management and essential performance evidence.']
  ],
  review:['资料目录已有文件，哪一步仍不可省略？|The file index looks complete. What is still needed?',
   '只比对机型名称和文件数量|Compare model name and file count','核对适用范围、实际版本、使用条件及功能证据|Verify scope, actual revision, conditions and function evidence',1,
   '文件索引只能帮助检索。每份证据都要能追到实际配置和评价依据。|An index only aids retrieval. Trace each record to actual configuration and assessment basis.']
 }
]

const trailLog=trails.map(x=>({done:new Set(),answer:-1,finished:false}))
let journey=null
const routeEntry=([key,j])=>cases[routes.indexOf(key)][j]
const inStep=()=>journey&&level===3&&routeEntry(trails[journey.id].steps[journey.at])===currentCase()
function pathHead(){
 if(!inStep())return ''
 const {id,at}=journey,tr=trails[id]
 return '<div class="journey"><div><b>'+t(tr.title)+'　'+(at+1)+' / '+tr.steps.length+'</b><p>'+t(tr.steps[at][2])+'</p></div>'+btn('path-list','整机案例|Case list','plain','book')+'</div>'
}
function pathCompleted(){
 if(!inStep())return btn('nextCase','下一情景|Next case','primary')
 const {id,at}=journey,last=at===trails[id].steps.length-1
 return btn('path-next',last?'汇总复核|Synthesis':'下一站|Continue','primary')
}
function trailRecord(){
 if(inStep())trailLog[journey.id].done.add(journey.at)
}
function trailList(){
 return '<p class="brief">'+t('同一整机问题可以牵涉几类危险。每站分别载入一个 L4 假设，完成诊断、操作与复核，最后汇总证据。各站参数独立。进度只在本次页面内保留。|A device issue can span several hazards. Each stop loads an independent L4 example. Diagnose, compare and review before connecting the evidence. Progress lasts for the page session.')+'</p><div class="itineraries">'+trails.map(({title,brief,steps},i)=>{
  const log=trailLog[i]
  const ready=log.done.size===steps.length
  return '<section><h3><b>'+String(i+1).padStart(2,'0')+'</b>　'+t(title)+'</h3><p>'+t(brief)+'</p><small>'+steps.map(([key])=>t(extensions[routes.indexOf(key)]?.short??oldLabels[routes.indexOf(key)])).join(' → ')+'</small><div class="row"><b>'+t(log.finished?'✓ 已复核|✓ Reviewed':('已完成 |Done '))+(!log.finished?log.done.size+' / '+steps.length:'')+'</b>'+btn('path-open-'+i,ready?'查看汇总|Summary':log.done.size?'继续|Resume':'开始排查|Start')+'</div></section>'
 }).join('')+'</div>'
}
function pathReport(id){
 const tr=trails[id],log=trailLog[id],review=tr.review
 return '<p class="brief">'+t(tr.brief)+'</p>'+tr.steps.map((step,k)=>{
  const [key]=step,e=routeEntry(step),done=log.done.has(k)
  return '<section class="finding"><div><b>'+(k+1)+'　'+t(lessons[routes.indexOf(key)][0])+'</b><p>'+t(done?e.observation:step[2])+'</p></div>'+btn('path-redo-'+id+'-'+k,done?'重看|Revisit':'进入|Open')+'</section>'
 }).join('')+(log.done.size===tr.steps.length?'<div id="synthesis"><h3>'+t('综合判断|Connect the evidence')+'</h3>'+question(review,'path-answer-'+id+'-',log.answer)+'</div>':'')+
 '<div class="pathFooter">'+btn('path-list','全部整机案例|All case studies','plain','book')+(log.finished?'<b>'+t('✓ 已完成本案|✓ Case completed')+'</b>':'')+'</div>'
}
function pathPopup(id,returnToQuestion=false){
 const modal=$('modal'),list=id==null
 modal.className=list?'paths':'report'
 const title=list?'整机案例|Case studies':trails[id].title
 modal.innerHTML='<div class="row modalHead"><h2 id="dialogTitle">'+t(title)+'</h2>'+btn('close','关闭|Close','','close')+'</div>'+(list?trailList():pathReport(id))
 modal.setAttribute('aria-labelledby','dialogTitle')
 if(!modal.open)modal.showModal()
 modal.scrollTop=returnToQuestion?modal.scrollHeight:0
}
function pathGo(id,at){
 const [key,j]=trails[id].steps[at]
 act('goto-'+key)
 journey={id,at}
 caseIndex=j;level=3
 render()
 const target=$('study')
 target.scrollIntoView({block:'start'})
 target.querySelector('.journey button')?.focus({preventScroll:true})
}
function trailAction(a){
 const [,cmd,x,y]=a.split('-'),id=Number(x),k=Number(y)
 if(cmd==='list')return pathPopup()
 if(cmd==='open'){
  const at=trails[id].steps.findIndex((_,j)=>!trailLog[id].done.has(j))
  return at<0?pathPopup(id):pathGo(id,at)
 }
 if(cmd==='redo')return pathGo(id,k)
 if(cmd==='next'&&inStep()){
  const {id,at}=journey
  if(!trailLog[id].done.has(at))return
  if(at+1<trails[id].steps.length)return pathGo(id,at+1)
  return pathPopup(id)
 }
 if(cmd==='answer'&&trailLog[id].done.size===trails[id].steps.length){
  const log=trailLog[id]
  log.answer=k
  if(k===trails[id].review[3])log.finished=true
  pathPopup(id,true)
  $('synthesis').querySelector('.on')?.focus({preventScroll:true})
 }
}
