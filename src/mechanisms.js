// Every explanation has an independently reproducible scene, in addition to the live values.
function concept(title,demo,preset,plain,physics,ref){
  return {title,demo,preset,plain,physics,ref}
}
const mechanisms=[
 [
  concept('槽壁计量|Counting a groove','同一深槽，改选跨槽计量，看哪项读数改变。|Bridge the same deep groove. Which reading changes?',{mode:1,depth:2,bridge:0}),
  concept('挡板绕行|Across a rib','拖动挡板高度，比较相对平板的两项增量。|Change rib height. Compare the two gains over a flat board.',{mode:2,gap:6,height:2,width:2},
  '想象沿面的一根细绳必须紧贴两个直角。空气中的另一根绳能走斜线，只有板顶那一段重合。|A thread on the surface follows both walls. The taut air route takes two diagonals. Only the top segment is shared.',
  '间距 g、居中挡板宽 w、高 h。沿面为 g + 2h。空气为 w + 2√[h² + ((g − w)/2)²]。越过挡板只是一种候选路线。实际板端或接缝旁可能更短。|For gap g, centered width w and height h, surface length is g + 2h and air length is w + 2√[h² + ((g − w)/2)²]. An end route or seam could be shorter.',
  '8.8、8.9 · 本图假定凸起与基材一体。独立插片的固定、界面、耐久和绝缘性能都要另找证据。对照结构图、最不利尺寸与成品记录。|8.8 and 8.9 · The rib is integral. A separate insert requires evidence for retention, interfaces, durability and insulation. Compare drawings, worst-case dimensions and finished parts.'),
  concept('尺寸与证据|Tolerances','保持同一槽深，改变槽宽，再切换计量假设。|Keep depth fixed. Vary width, then change the counting assumption.',{mode:1,width:.8,depth:1.5,bridge:1},
  '在本剖面，放宽槽口只是把原来一段板面换成同样宽的槽底。能不能计入两段侧壁才决定增量。|In this section, a wider floor replaces the same width of flat surface. Counting the sidewalls determines the gain.',
  '计入槽壁时为 g + 2d，其中 d 是深度。跨槽时为 g。宽度滑块只改变几何，软件不会推断适用的计量条件。通槽没有此处的槽底，不能套用这个式子。|Counted walls give g + 2d for depth d. Bridging gives g. The width slider changes geometry only. A through-slot lacks this floor and needs different reasoning.',
  '8.9 · 比较图纸下限和成品最窄处，查适用图例、污染程度与宽度条件，再查其他更短路径。设计目标值、样品读数与要求值须分开记录。|8.9 · Compare drawing minima and the narrowest finished point. Verify the figure, pollution degree and width conditions. Search for shorter routes. Separate targets, measurements and requirements.')
 ],
 [
  concept('两段压降|Series drops','点界面或导体，观察哪一段占比上升。|Select the joint or lead. Compare its share of the total.',{spread:1,joint:3}),
  concept('同值不同因|Same total, different causes','本例导体为 3 倍。选“界面电阻升高”，看总压降与分担比例。|This lead is at 3×. Select Higher joint R. Compare total drop and shares.',{lead:3},
  '看总数像看两段路的总时长。总时长相同，延误可能出现在不同位置。|The same total trip time can hide a delay on either leg.',
  '假设两段基准电阻相等，电流不变。界面和导体分别为 3 倍与 1 倍，或互换，总压降都为基准的 2 倍。界面占比却分别是 75% 与 25%。同一总数不足以定位原因。|With equal reference resistances at fixed current, joint and lead multipliers of 3 and 1 give the same 2× drop as 1 and 3. The joint share changes from 75% to 25%. The total alone cannot locate the cause.',
  '8.6 · 查保护连接涉及的可触及部件、连接边界和导体范围。比较同图号的装配、表面处理、导体变更和检查记录。图中占比来自模型，不能从一个总读数反推实物各段。|8.6 · Identify covered accessible parts, bond boundaries and conductor scope. Compare assembly, finish, lead revisions and inspection records. Modeled shares cannot be inferred from one total measurement.'),
  concept('电流与连接|Current and bond','只改假设电流。留意总电阻比和界面占比是否跟着变。|Vary only assumed current. Do total resistance ratio and joint share change?',{current:2},
  '保持同一条保护连接，电流变大也能让压降变大。先问两份记录的比较条件是否一致。|Higher current alone can raise the drop across the same bond. Check comparison conditions first.',
  '本例为纯电阻串联。压降随电流成正比，界面份额只由两段电阻比决定。实际故障还取决于源阻抗、其他返回路径、温升和保护响应。分层视图只移动模型，不改变拓扑。|In this series resistance model, drop scales with current. The joint share depends only on the resistance ratio. Real faults also depend on source impedance, alternate paths, heating and protective response. Exploding the model leaves topology unchanged.',
  '8.6、8.7 · 区分保护连接证据与漏电流证据。功能接地可能服务于信号或抗干扰，不能只凭符号抵扣保护措施。核对设备类别和该部件的保护设计。|8.6 and 8.7 · Separate bond evidence from leakage evidence. Functional earth may serve signals or interference control. A symbol alone gives no protective credit. Review equipment class and part-specific design.')
 ],
 [
  concept('容性耦合|Coupling','先改变患者支路 C，再改变共同频率。看有几根柱子变化。|Vary patient C, then common frequency. Count the bars that change.',{mode:2}),
  concept('对地与接触|Earth vs touch','点 PE 和旋钮，比较地之前分别经过哪些对象。|Select PE and the knob. Which object precedes earth?',{mode:1},
  '两个例子都能追踪到地。蓝色 PE 块表示保护接地导体。旋钮旁的 Z 表示人体等效。经过的对象决定你在问哪一类问题。|Both examples end at earth. PE denotes the protective conductor. Z next to the knob represents a body model. The intervening object identifies the question.',
  '触及外壳的支路与保护导体支路可能具有不同的激励和阻抗。真实支路可能互相影响。图中把四个例子拆开，各自归一化，不能相加或通过柱高判断哪一类实测值更大。|The accessible surface and PE branches may have different excitations and impedances. Real branches can interact. Our four examples are independently normalized. Do not add bars or rank actual currents by height.',
  '8.6、8.7 · 分别核对保护接地用途、所选可触及部分、设备类别、状态与测量网络。IEC 62353 下的设备漏电流记录要连同方法阅读，不能替代本课的设计证据。|8.6 and 8.7 · Verify PE function, accessible part, class, condition and measuring network. Read IEC 62353 equipment leakage records with their method. They cannot replace design evidence.'),
  concept('患者 A 与 B|Patient A and B','在患者和患者辅助间切换，找出路径的另一个端点。|Switch between patient and auxiliary. Locate the other endpoint.',{mode:3},
  '只看到患者还不够。看另一端落在地还是另一个患者连接。患者辅助电流还要考虑设计意图。|Seeing a patient is not enough. Find earth or another patient connection at the other end. Intended function matters for auxiliary current.',
  '本例患者漏电流从 A 经患者等效到地。辅助电流从 A 经患者等效到 B，假设无意产生生理效应。这里只演示一个正弦容性分量，实际患者辅助电流还可能含直流或其他分量。|Patient leakage here runs from A through the patient model to earth. Auxiliary current runs from A through the model to B with no intended physiological effect. The single AC term omits possible DC and other components.',
  '8.5、8.7 · 先查应用部分的类型和患者连接分组，再查电流定义、适用状态与测量网络。外来电压、总患者漏电流等情况需另查。示例标签 A/B 只给连接编号。|8.5 and 8.7 · Check applied part type and grouping, current definition, states and network. External voltage and total patient leakage need separate review. A/B are connection IDs only.')
 ],
 [
  concept('单一起因|One cause','保持支座事件，依次查看初始状态、起始事件和后果。|Keep the mount event selected. Compare initial state, event and consequences.',{mode:3,step:0}),
  concept('共用支撑|Shared support','只改变支撑设计，比较同一个支座事件的后果。|Change only the mount design. Compare consequences of the same event.',{mode:3,shared:1,step:2},
  '两扇门共用一个门框，门框移位可能让两扇门同时失去作用。需要追问它们是否真正独立。|Two doors in one frame may both lose their function when that frame shifts. Ask what they depend on.',
  '模型预设甲侧支座位移。独立支座只带走甲，共用支座同时影响甲和乙。选择“甲失效”仅表示甲本身的局部失效，不等同于支座位移。不能把两个无关事件随意叠加。|A simulated A-side mount displacement affects A on separate supports and both on the shared support. Loss A represents a local failure, distinct from displacement. Do not combine unrelated faults arbitrarily.',
  '4.7、13 · 结合风险记录识别故障、依赖关系及后续影响。看机械保持、环境和共享资源的证据。共用结构不自动意味着两道都失效，本课用明确假设演示一种后果。|4.7 and 13 · Review initiating faults, dependencies and downstream effects against risk records. Check retention, environment and shared resources. The shared-loss example is an explicit assumption, not a rule.'),
  concept('基本性能|Essential performance','切换甲、乙局部失效。两次剩余数量相同，受影响的部件相同吗？|Compare loss of A and B. Same count, same affected component?',{mode:1},
  '右侧 EP ? 提醒你，屏障状态只回答一部分问题。设备即使还有显示，也不能据此推断关键功能仍在允许范围内。|EP ? flags an open question. A working display alone cannot show that a critical function remains within its permitted range.',
  '先区分防电击等基本安全问题与临床功能退化带来的风险。个别功能是否属于基本性能，要看丧失或超出规定范围是否导致不可接受的风险。图中没有模拟临床功能。|Distinguish electrical safety from risks of clinical function degradation. Essential performance depends on whether loss or degradation beyond specified limits causes unacceptable risk. No clinical function is simulated.',
  '4.3、4.7、13 · 查已识别的基本性能、对应限度、故障情景及验证记录。结合适用专用标准和风险评价，分别记录剩余防护与功能证据。|4.3, 4.7 and 13 · Review identified essential performance, limits, scenarios and verification. Consult applicable particular standards and risk evaluation. Record protection and function evidence separately.')
 ],
 [
  concept('保护对象|Protected person','保留 MOOP 声明，分别点旋钮与患者接口，看资料是否对应。|Keep the MOOP record. Compare the knob and patient port.',{mode:0,record:0}),
  concept('两条跨界路径|Parallel routes','主模块资料与患者对象一致。添加信号支路，缺少什么？|Patient target matches the main record. Add a signal path. What is missing?',{mode:1,record:1},
  '电源和信号可以从不同位置跨过同一条边界。审查完主模块，还要沿着另一条路看一遍。|Power and signals may cross the same boundary at different points. Follow both routes.',
  '隔离元件处理的是其自身两侧。信号附件或屏蔽结构可能另成跨界路径。信号支路橙色表示资料缺失，不表示已经存在短路。已列资料也不代表达到要求。|The isolator covers its own sides. Accessories or shields can create other routes. Orange on a signal route flags absent evidence, not a short. A listed record does not confirm adequacy.',
  '8.5、8.7–8.9 · 逐路径核对绝缘、工作电压、距离和相应漏电流。列出连接器、配件、跨接元件和版本。模块资料不能自动覆盖这些对象。|8.5 and 8.7–8.9 · Review insulation, working voltage, spacing and relevant leakage per route. Inventory connectors, accessories, crossing components and revisions beyond the module.'),
  concept('声明的边界|Claim scope','切换三种元件资料，观察哪些项目始终待核。|Cycle through all three records. What still needs review?',{mode:1,record:2,parallel:1,checked:1},
  '资料写着保护谁，只回答了一个问题。还要核实保护的是哪一段、在什么条件下有效、整机是否有其他路径。|The named person is only one part of a claim. Identify the separation, conditions of use and every other path.',
  'MOOP 和 MOPP 描述防护对象。防护措施数量、绝缘结构和具体适用条件是另外的维度。本模型只检查资料中是否明确写出目标，不推断跨类别替代关系，也不按图数防护措施。|MOOP and MOPP identify whom the means protect. Count, construction and use conditions are separate dimensions. This model only checks explicit target wording. It does not infer substitutions or count measures from the drawing.',
  '8.5、8.8、8.9 · 确认两端电路、工作电压和使用环境是否落在元件资料范围内。用整机隔离图及成品记录核对板级实现，另查应用部分分类。|8.5, 8.8 and 8.9 · Confirm circuits, working voltage and environment against component conditions. Check board implementation with equipment diagrams and finished-product records. Review applied part classification separately.')
 ]
]
