// Original review questions based on the published structure of IEC 60601-1
// Ed. 3.2. Entries are selected reading prompts, never normative requirements.
refs.push(
 ['IEC 60601-1-2 Ed. 4.1','2014 + AMD1:2020。电磁骚扰、发射和抗扰度的并列主题。核对基本安全与基本性能。|2014 + AMD1:2020. Collateral EMC document covering emissions and immunity in the context of basic safety and essential performance.','https://webstore.iec.ch/en/publication/67554'],
 ['IEC 60601-1-8 Ed. 2.2','2006 + AMD1:2012 + AMD2:2020。报警系统并列标准，涉及优先级、信号与控制状态。|2006 + AMD1:2012 + AMD2:2020. Collateral standard for alarm systems including priorities, signals and control states.','https://webstore.iec.ch/en/publication/67388']
)
const chapters=[
 ['范围与目的|Scope and purpose','先确定产品、预期用途和适用文件。|Identify product, intended use and applicable documents.',[
  ['1.1','scope','适用范围|Applicability','产品定义、使用者、环境和排除项能否对应？|Do product definition, users, environment and exclusions fit?'],
  ['1.2','','安全目标|Safety objectives','基本安全与基本性能各要回答什么问题？|Which questions concern basic safety and which concern essential performance?'],
  ['1.3','scope','并列标准|Collateral standards','哪些主题还需并列文件？例如报警和 EMC。|Which collateral topics such as alarms or EMC apply?'],
  ['1.4','scope','专用标准|Particular standards','专用文件怎样修改或补充通用要求？|How does a particular standard modify or supplement the general one?']
 ]],
 ['规范性引用|Normative references','同名标准可能有多个版本。|A title alone does not identify an edition.',[
  ['2','scope','引用与版本|Reference and edition','分别记录编号、是否注日期、版本和修订，按引用规则查适用文本。|Record identifier, date status, edition and amendments. Check the applicable reference rules.']
 ]],
 ['术语与定义|Terms and definitions','先给部件和功能取对名字。|Define parts and functions before assigning evidence.',[
  ['3','scope','设备、系统和人员|Equipment, systems and people','区分医用电气设备、系统、患者和操作者，再看功能连接。|Distinguish ME equipment, ME systems, patients and operators before mapping links.'],
  ['3','mop','应用部分与可触及部分|Applied and accessible parts','结合预期用途和实际接触确定边界，不能仅按位置命名。|Use intended use and contact evidence to define boundaries.']
 ]],
 ['通用要求|General requirements','从风险追到需要验证的功能。|Trace risks to functions and evidence.',[
  ['4.1','scope','要求适用性|Applicability','哪些条件触发该主题的审查？|Which conditions make the topic relevant?'],
  ['4.2','plan','风险管理|Risk management','能否从危险追到控制措施和验证资料？|Can a hazard be traced to a control and its verification evidence?'],
  ['4.3','plan','基本性能 EP|Essential performance','哪些功能的丧失或降低可能带来不可接受的风险？|Which lost or degraded functions could create unacceptable risk?'],
  ['4.4','','预期使用寿命|Expected service life','记录覆盖了哪些老化与维护假设？|Which ageing and maintenance assumptions support the record?'],
  ['4.5','','替代控制|Alternative controls','如何说明替代路径与原安全目标的关系？|How does an alternative control address the initial safety objective?'],
  ['4.6','mop','可能接触患者的部件|Potential patient contact','哪些接触没有写进部件名称？|Where might contact be overlooked by relying on labels alone?'],
  ['4.7','sfc','单一故障 SFC|Single fault','一个起始故障会带来哪些连锁后果？|What consequences can follow a single initiating fault?'],
  ['4.8','','元器件|Components','零件的额定条件与整机用途是否相符？|Do component ratings cover integration conditions?'],
  ['4.9','','高完整性元件|High-integrity components','可靠性主张的依据和适用条件是什么？|What supports the reliability claim and its conditions?'],
  ['4.10','','电源|Power source','供电假设与使用环境能否对应？|Does the supply assumption fit the use environment?'],
  ['4.11','','输入功率|Power input','输入声明对应哪个配置和工作模式？|Which configuration and mode support the input claim?']
 ]],
 ['试验通则|Test framework','结果要和样品、状态、条件放在一起读。|A result belongs with its sample and conditions.',[
  ['5.1','plan','型式试验|Type tests','区分设计评价与 IEC 62353 在役检测。|Distinguish design assessment from in-service testing under IEC 62353.'],
  ['5.2','plan','样品|Samples','报告对应哪个硬件、软件和附件版本？|Which hardware, software and accessory versions were considered?'],
  ['5.3','plan','环境条件|Ambient conditions','环境差异是否影响可比性？|Could environmental differences compromise comparison?'],
  ['5.4','plan','其他条件|Other conditions','负载和工作模式是否可追溯？|Can load and operating mode be traced?'],
  ['5.5','','供电条件|Supply conditions','所声明的电源类型和额定信息是否对应？|Do supply type and rating records align?'],
  ['5.6','','修理与修改|Repairs and modifications','试验期间有变更时，哪些结论需重看？|Which findings need review after a change during evaluation?'],
  ['5.7','','湿度预处理|Humidity conditioning','状态记录能否说明受潮影响？|Do records address moisture effects?'],
  ['5.8','','试验顺序|Order of tests','先前的应力会改变之后的样品吗？|Could earlier stress affect later observations?'],
  ['5.9','mop','应用部分、可触及部分|Applied and accessible parts','接触图与部件清单是否一致？|Does the contact map match the parts list?']
 ]],
 ['设备与系统分类|Classification','每一种分类只回答一个维度。|Each classification covers a distinct dimension.',[
  ['6.2','mop','电击防护|Electric shock','区分设备类别、防护对象和应用部分类型。|Separate equipment class, protected person and applied part type.'],
  ['6.3','ingress','防进入与 IP|Ingress and IP','外壳声明覆盖哪些面和配置？|Which faces and configurations does the enclosure claim cover?'],
  ['6.4','','灭菌方法|Sterilization','方法适用于哪些指定部件？|Which parts are covered by the stated method?'],
  ['6.5','','富氧环境|Oxygen-rich use','是否有此使用情景及其限制？|Is this use environment included or restricted?'],
  ['6.6','label','运行模式|Mode of operation','工作模式的声明和实际设计一致吗？|Does the stated mode agree with design information?']
 ]],
 ['标识与随附文件|Markings and documentation','将样机、标签底稿和说明资料对应起来。|Match the sample, artwork and instructions.',[
  ['7.2','label','外部标记和铭牌|External markings','机型、版本和运行信息能否辨认？|Can model, revision and operating information be identified?'],
  ['7.3','','内部标记|Internal markings','维护资料与内部标记能否对应？|Do service references align with internal markings?'],
  ['7.4','label','控制与仪表标识|Controls and indicators','使用者能否识别控制动作和状态？|Can a user identify control actions and state?'],
  ['7.5','','安全标志|Safety signs','标志对应哪一处剩余风险？|Which residual risk does the sign address?'],
  ['7.6','','符号|Symbols','符号来源、适用语境与解释是否完整？|Are source, context and explanation recorded?'],
  ['7.7','','导线绝缘颜色|Conductor insulation colors','颜色信息与用途分类有无冲突？|Does color information agree with intended function?'],
  ['7.8','alarm','指示灯与控制件|Indicators and controls','状态提示能否与其他信号区分？|Can states be distinguished from other signals?'],
  ['7.9','label','随附文件|Accompanying documents','使用和维护所需的信息与版本是否一致？|Do use and maintenance records refer to the correct version?']
 ]],
 ['电气危险|Electrical hazards','沿着危险源、边界和受保护对象追踪。|Trace sources, boundaries and protected people.',[
  ['8.1','sfc','基本防护原则|Protection principle','正常条件 NC 和单一故障条件 SFC 分别保留哪些措施？|Which measures remain in NC and SFC?'],
  ['8.2','','供电来源|Power sources','外部电源与内部电源的使用假设是什么？|What supply assumptions cover external and internal power?'],
  ['8.3','mop','应用部分 B、BF、CF|Applied parts B, BF, CF','应用部分类型与防护对象分别如何确定？|How are applied part type and protected person established?'],
  ['8.4','','电压、电流、能量|Voltage, current, energy','可触及对象、波形和条件对应哪类要求？|Which accessible parts, waveforms and conditions apply?'],
  ['8.5','mop','隔离与 MOOP / MOPP|Separation and MOP','主通道和并行信号路径都列出了吗？|Have both main and parallel signal paths been mapped?'],
  ['8.6','pe','保护接地 PE|Protective earthing','保护连接路径和功能接地的用途是否区分？|Can the protective path be distinguished from functional earthing?'],
  ['8.7','leakage','漏电流与患者辅助电流|Leakage and patient auxiliary current','对地、接触、患者与患者辅助电流的边界分别在哪里？|Which boundaries separate earth, touch, patient and auxiliary currents?'],
  ['8.8','pcb','绝缘与电介质强度|Insulation and dielectric strength','几何尺寸以外，还缺哪些固体绝缘证据？|Which solid-insulation evidence is missing beyond geometry?'],
  ['8.9','pcb','爬电距离、电气间隙、开槽|Creepage, clearance and grooves','实际结构与计量条件如何共同决定路径？|How do geometry and measurement assumptions affect the path?'],
  ['8.10','wiring','元件与布线|Components and wiring','移动后线束还会与边缘分开吗？|Does the harness remain clear of edges during motion?'],
  ['8.11','','网电源部分与布局|Mains parts and layout','布局、连接与机械保持资料是否对应？|Do layout, connection and retention records agree?']
 ]],
 ['机械危险|Mechanical hazards','从可到达区域、受力和能量寻找伤害路径。|Follow access, force and energy to potential harm.',[
  ['9.2','pinch','运动与夹挤|Moving parts and trapping','危险间隙和人员可达性是否分开检查？|Were gap and access considered separately?'],
  ['9.3','','表面、角和边|Surfaces, corners and edges','哪些可达边缘可能造成擦伤或割伤？|Which accessible edges could abrade or cut?'],
  ['9.4','stability','不稳定、推车倾覆|Instability and tipping','配置变化怎样影响重心投影？|How does configuration shift the gravity projection?'],
  ['9.5','','飞出部件|Expelled parts','可能飞出的部件和暴露区域在哪里？|Which parts could be ejected and which areas exposed?'],
  ['9.6','sound','声能与振动|Acoustic energy and vibration','直达声、反射和机械振动需要哪些不同证据？|What distinguishes direct sound, reflections and vibration?'],
  ['9.7','pressure','承压、液压与气压|Pressure, hydraulic and pneumatic parts','端面受力与连接强度各由什么决定？|What determines end force and joint capacity?'],
  ['9.8','support','支撑与悬臂|Support systems','载荷、力臂和刚度如何影响变形？|How do load, lever arm and stiffness affect deformation?']
 ]],

 ['非预期或过量辐射|Unwanted or excessive radiation','先辨认能量类型与暴露路径。|Identify radiation type and potential exposure paths.',[
  ['10.1','','X 射线|X-rays','哪些是预期用途，哪些是非预期暴露？|What is intended and what exposure is unintended?'],
  ['10.2','','粒子与其他辐射|Particle and other radiation','源的类别和适用产品文件是否明确？|Are the source type and relevant product documents identified?'],
  ['10.3','','微波|Microwaves','边界、开口和非预期传播由什么资料覆盖？|Which records address boundaries, openings and unintended propagation?'],
  ['10.4','light','激光与 LED|Lasers and LEDs','示例只追踪一条 LED 视线。还缺哪些光学与暴露证据？|The example traces one LED ray. What optical and exposure evidence is missing?'],
  ['10.5','','其他可见光|Other visible light','实际光源和观察位置怎样对应？|How does source location relate to observation?'],
  ['10.6','','红外 IR|Infrared','热表面与辐射暴露各有什么依据？|Which records distinguish surface heat from radiation exposure?'],
  ['10.7','','紫外 UV|Ultraviolet','正常和异常使用中可能暴露的对象有哪些？|Who might be exposed in normal and abnormal use?']
 ]],
 ['温升与其他危险|Temperatures and other hazards','分清热、火、液体、材料和供电后果。|Separate heat, fire, fluid, materials and supply loss.',[
  ['11.1','heat','温升与表面温度|Temperature rise and surface temperature','如何区分环境、温升、稳态、接触对象和时长？|How do ambient, rise, equilibrium, contact and duration differ?'],
  ['11.2','enclosure','防火|Fire prevention','潜在引燃源和防止蔓延的设计证据有何区别？|What distinguishes ignition control from containment?'],
  ['11.3','enclosure','防火外壳|Fire enclosure','开口、内部布置和材料记录是否对应？|Do openings, layout and material records align?'],
  ['11.4','','易燃麻醉剂|Flammable anaesthetics','产品预期环境是否涉及这类物质？|Does intended use include these substances?'],
  ['11.5','','易燃剂|Flammable agents','用途与相容性声明是否明确？|Are intended use and compatibility claims clear?'],
  ['11.6','ingress','溢流、泼洒、泄漏与进入|Overflow, spillage, leaks and ingress','液体可能从哪里到达敏感区？|Where could liquid reach a sensitive zone?'],
  ['11.6','materials','清洁、消毒、灭菌和相容性|Cleaning, disinfection, sterilization and compatibility','材料与处理方法变化后，原记录还覆盖吗？|Does the evidence still apply after material or process changes?'],
  ['11.7','materials','生物相容性|Biocompatibility','接触状态和生物学评价能否对应到成品？|Do contact and evaluation records represent the finished device?'],
  ['11.8','system','供电中断|Interrupted power','中断与恢复各自影响哪些功能？|Which functions are affected by loss and restoration?']
 ]],
 ['准确性、报警与危险输出|Accuracy, alarms and outputs','从设定和检测一直追到最终输出。|Trace settings and detection through to output.',[
  ['12.1','output','控制与仪表准确性|Control and instrument accuracy','显示反馈来自设定值还是实际输出？|Does the display represent a setting or the output?'],
  ['12.2','alarm','可用性|Usability','操作者能否识别提示并正确理解？|Can the operator perceive and understand the signal?'],
  ['12.3','alarm','报警系统|Alarm systems','检测、提示和人员响应的证据是否混在一起？|Are detection, annunciation and human response distinguished?'],
  ['12.4','output','危险输出防护|Hazardous output protection','输出偏移和限制作用如何区分？|How do offset and limiting actions differ?']
 ]],
 ['危险情况与故障|Hazardous situations and faults','从起始事件追到防护与功能后果。|Follow an initiating event to protections and functions.',[
  ['13.1','sfc','危险情况|Hazardous situations','哪些人可暴露于什么危险？|Who could be exposed to which hazard?'],
  ['13.2','sfc','单一故障条件 SFC|Single fault conditions','一个故障是否同时影响多个控制？|Can one event affect several controls?']
 ]],
 ['可编程系统 PEMS|Programmable systems','用一个过期数据案例串起需求、实现、验证与确认。|Use stale data to explore requirements, design, verification and validation.',[
  ['14.1','pems','系统边界|Scope','哪些可编程功能影响安全或基本性能？|Which programmable functions affect safety or essential performance?'],
  ['14.2','','文档|Documentation','能否把软件和设备版本关联起来？|Can software and device versions be linked?'],
  ['14.3','','风险管理计划|Risk plan','职责与评价活动如何分配？|How are review duties and activities assigned?'],
  ['14.4','','开发生命周期|Development life cycle','每一阶段有何可追溯输出？|Which outputs are traceable at each stage?'],
  ['14.5','','问题解决|Problem resolution','问题记录、处置与复核是否闭合？|Are issues traced through resolution and review?'],
  ['14.6','pems','风险管理过程|Risk process','旧值被误认为新值，后果是什么？|What follows if a stale value is mistaken for a new one?'],
  ['14.7','pems','需求规格|Requirements','数据失效行为是否有可验证的定义？|Is the expected stale-data behavior testable?'],
  ['14.8','pems','架构|Architecture','谁负责判断数据是否过期？|Where is freshness evaluated?'],
  ['14.9','','设计实现|Design and implementation','实现证据与需求版本是否一致？|Does implementation evidence match the requirements version?'],
  ['14.10','pems','验证|Verification','实现与规定的行为一致吗？|Does implementation match the specified behavior?'],
  ['14.11','pems','确认|Validation','真实使用场景下能否达到预期用途？|Is intended use met in its use context?'],
  ['14.12','pems','修改与回归|Change and regression','新版本有哪些受影响功能？|Which functions are affected by a new version?'],
  ['14.13','system','IT 网络|IT network','系统对外部连接有哪些依赖和变化假设？|Which external dependencies and change assumptions matter?']
 ]],
 ['设备结构|Equipment construction','检查从操作到维护的结构完整性。|Review integrity from operation through service.',[
  ['15.1','label','控制件与指示器|Control and indicator layout','标识与实际动作是否对应？|Do markings agree with control behavior?'],
  ['15.2','','可维修性|Serviceability','维修后哪些防护可能受到影响？|Which protections could be affected after service?'],
  ['15.3','impact','机械强度、跌落与冲击|Mechanical strength, drop and impact','相同能量是否意味着相同受力和损伤？|Does equal energy mean equal force and damage?'],
  ['15.4','wiring','零部件与装配|Components and assembly','保持、边缘和运动范围对线束有什么影响？|How do retention, edges and movement affect wiring?'],
  ['15.5','','变压器|Transformers','隔离声明对应什么绕组和实际使用条件？|Which windings and conditions belong to the isolation claim?']
 ]],
 ['医用电气系统|ME systems','把组合关系、环境和接口放进同一张图。|Map system combinations, use context and interfaces.',[
  ['16.1','system','系统边界|System boundary','系统由哪些设备和功能联系组成？|Which devices and functional connections form the system?'],
  ['16.2','','系统文件|Documentation','允许的组合和版本是否清楚？|Are permitted combinations and versions clear?'],
  ['16.3','system','供电依赖|Power supply','哪些端点共用同一来源？|Which endpoints share a source?'],
  ['16.4','','系统外壳|Enclosures','组合后是否出现新的可触及部位？|Does assembly expose new accessible parts?'],
  ['16.5','mop','分隔装置|Separation devices','接口是否跨越原来的防护边界？|Does an interface cross a protection boundary?'],
  ['16.6','leakage','系统漏电流|System leakage','单机例子之外，新增路径与组合状态有哪些？|What system configurations and paths go beyond the single-unit example?'],
  ['16.7','stability','系统机械危险|System mechanical hazards','新增附件是否改变质量分布？|Could an accessory shift the center of gravity?'],
  ['16.8','system','局部供电中断|Partial loss of supply','一端仍运行时，组合功能还存在吗？|Does combined operation persist if just one unit stays on?'],
  ['16.9','system','连接与布线|Connections and wiring','哪些连接变化会影响整体？|Which connection changes affect the system?']
 ]],
 ['电磁兼容 EMC|Electromagnetic compatibility','将耦合机制与发射、抗扰度及性能记录分开。|Distinguish coupling from emissions, immunity and performance records.',[
  ['17','emc','电磁骚扰与磁场耦合|Electromagnetic disturbances and coupling','环路投影怎样改变感应项？整机评价还需结合适用的 IEC 60601-1-2 和专用文件。|How does loop orientation change induced EMF? Check applicable IEC 60601-1-2 and particular documents for equipment review.']
 ]]
]

const recordLabs=new Set(['scope','plan','materials','label'])
function relatedChapters(){
 return chapters.flatMap((chapter,i)=>chapter[2].some(item=>item[1]===routes[lab])?[i]:[])
}
function guide(){
 const caption=t('搜条款或主题，例如 9.4、11.1、温升、PEMS|Search a clause or topic, e.g. 9.4, 11.1, heat, PEMS')
 return '<div class="guideSearch"><input type="search" id="guideQuery" autocomplete="off" placeholder="'+caption+'" aria-label="'+caption+'">'+
  '<button id="clearSearch">'+t('清空|Clear')+'</button></div>'+
  '<p class="guideNote">IEC 60601-1 Ed. 3.2　·　'+t('第 1–17 章的选题导航。链接指向相关示例，未列出的细则与附录请查适用原文。|Selected topics from clauses 1–17. Links open related examples. Use the applicable text for details and annexes.')+'</p>'+
  '<div class="guideMain"><div id="chapterList"></div><section id="chapterInfo" aria-live="polite"></section></div>'
}
function setupGuide(){
 let selected=Number.parseInt(clauseLabel(lab),10)-1
 const input=$('guideQuery'),list=$('chapterList'),info=$('chapterInfo')
 const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[\s·/、﹣-]/g,'')
 function fill(){
  const q=norm(input.value).replace(/^(?:第|§|clause)/,'').replace(/章$/,'')
  const number=/^\d+(\.\d+)*\.?$/.test(q)
  const tags={heat:'热 发热 稳态 过温 散热 heat 温度 烫伤',stability:'倾斜 轮距 重心 balance trolley',pinch:'挤压 手指 夹手 挤伤',leakage:'漏电 触电 leakage',mop:'隔离 moop mopp',pcb:'槽 挡板 安规距离 电气距离 空气 pcb',sfc:'nc sfc',sound:'噪音 噪声 超声 ultrasound',pressure:'气压 液压',plan:'测试 风险管理',ingress:'防水 渗水 进水 ip',wiring:'导线 线缆',materials:'清洗',light:'光路',emc:'干扰 兼容 抗扰度 immunity',impact:'摔落 drop'}
  const matches=chapters.flatMap(([name,lead,items],i)=>{
   const all=!q||(number?q===String(i+1):norm(name+' '+lead).includes(q))
   const subset=all?items:items.filter(([n,key,title,detail])=>number?(n.includes('.')&&(n===q||q.startsWith(n+'.')||q.endsWith('.')&&n.startsWith(q)))||(!n.includes('.')&&q.startsWith(n+'.')):norm([title,detail,tags[key]||'',lessons[routes.indexOf(key)]?.[0]||''].join(' ')).includes(q))
   return subset.length?[{i,name,lead,items:subset}]:[]
  })
  const entry=matches.find(v=>v.i===selected)||matches[0]
  if(entry)selected=entry.i
  list.innerHTML=matches.map(({i,name})=>'<button data-chapter="'+i+'" aria-pressed="'+(i===selected)+'" class="'+(i===selected?'on':'')+'"><b>'+(i+1)+'</b>'+t(name)+'</button>').join('')
  info.innerHTML=entry?'<h3>'+(selected+1)+'　'+t(entry.name)+'</h3><p>'+t(entry.lead)+'</p>'+entry.items.map(([n,key,title,question])=>{
    const text=key?t(recordLabs.has(key)?'资料核对|Records':'互动示例|Lab')+'  ↗':t('核对要点|Review notes')
    const ref='reading-'+n.replace('.','-')
    return '<article><b>'+n+'</b><div><strong>'+t(title)+'</strong><p>'+t(question)+'</p></div>'+(key?'<button data-a="goto-'+key+'" aria-label="'+text+' · '+t(lessons[routes.indexOf(key)][0])+'">'+text+'</button>':'<button data-reading="'+ref+'" aria-expanded="false" aria-controls="'+ref+'">'+text+'</button><div hidden class="readingNote" id="'+ref+'">'+t(readingNotes[n])+'</div>')+'</article>'
   }).join(''):'<p class="noTopics">'+t('没有匹配的选题。试试章号或更短的关键词。|No matching topic. Try a clause number or a shorter keyword.')+'</p>'
  info.scrollTop=0
  const current=list.querySelector('.on')
  if(current){
   if(list.scrollWidth>list.clientWidth)list.scrollLeft=current.offsetLeft-list.offsetLeft-20
   else if(current.offsetTop-list.offsetTop<list.scrollTop||current.offsetTop-list.offsetTop+current.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=current.offsetTop-list.offsetTop-70
  }
 }
 info.onclick=e=>{
  const btn=e.target.closest('[data-reading]')
  if(!btn)return
  const note=$(btn.dataset.reading)
  note.hidden=!note.hidden
  btn.setAttribute('aria-expanded',String(!note.hidden))
  if(!note.hidden)note.scrollIntoView({block:'nearest'})
 }
 input.oninput=fill
 list.onclick=ev=>{
  const item=ev.target.closest('[data-chapter]')
  if(item){selected=+item.dataset.chapter;fill();if(!ev.detail)list.querySelector('.on')?.focus({preventScroll:true})}
 }
 $('clearSearch').onclick=()=>{input.value='';fill();input.focus()}
 fill()
}
