// Each lesson pairs observation, controlled comparison, mechanism and evidence review.
const lessons=[
[
'PCB 绝缘剖面|PCB insulation',
'空气能跨过凹槽，沿面路径怎么走？|Can air cross the groove while the surface path follows its walls?',
'看 A、B 两个铜区的内缘。蓝线是空气中的最短路线，绿色虚线是按当前假设计入的沿面路线。重合处用双色叠画，动画只帮助追踪路线。|Follow the inner edges of copper A and B. Blue traces the shortest air route. Green dashes trace the counted surface route. Overlap is shown in both colors. Motion guides the eye.',
'保持间距，选矩形槽，先预测槽加深时哪条线变长，再拖动槽深。切到跨槽计量，对比同一块板。|Keep the gap fixed. Predict what deepening a rectangular groove changes, then drag depth. Switch to bridging for the same board.',
'若槽壁计入，槽加深时哪条变长？|If walls count, which path grows with depth?',
'仅爬电距离|Creepage only','两条都变长|Both',
'想象把绷紧的线跨过沟，再让另一根线贴住沟底。凸起的挡板则可能挡住两条路线。|Compare a taut string across a ditch with one pressed along its floor. A raised rib can obstruct both.',
'空气击穿与沿面起痕是不同风险。矩形盲槽增加两段竖壁，底宽替代原平面上的等宽段。挡板与基材假定一体，空气绕顶角取斜线。只比较固定截面，未搜索板端、背面或接缝。|Air breakdown and surface tracking are different risks. A blind groove adds two walls and replaces equal floor width. The integral rib diverts air over its corners. The fixed section excludes end routes, seams and the rear.',
'8.9 · 核对适用图例、槽宽与规定的最小宽度 X、污染程度和例外，再决定是否计入槽壁。另查工作电压、瞬态、海拔、材料组别及防护类别。这里不设 X，也不模拟通槽。|8.9 · Check the applicable figure, groove width against minimum X, pollution degree and exceptions before counting walls. Review working voltage, transients, altitude, material group and protection. No X or through-slot is modeled.',
'改版槽更深，记录的爬电距离却没增加。最先查什么？|A deeper groove gave no recorded gain. What should you check first?',
'最小成品槽宽及计量图例|Finished minimum width and applicable figure','只看名义槽深|Nominal depth alone',
'对照公差、实际截面和计量条件。若需跨槽，继续加深无效。复核所有更短的三维路径并单独记录空气距离。|Compare tolerances, section and counting rule. Depth gives no gain when bridged. Review shorter 3D paths and record air clearance separately.'
],
[
'保护接地 PE|Protective earth',
'金属外壳靠什么限制故障电位？|What limits enclosure potential in a fault?',
'这里看 I 类设备中依赖保护接地的外壳。保护连接给可能的故障电流提供低阻抗回路。|This Class I enclosure relies on protective bonding for a low-impedance fault return.',
'切换连接状态，观察同一假设电流下的相对压降。再看漏电流实验中的对地路径。|Compare potential drop at the same assumed current. Then inspect earth leakage in the next lab.',
'相同电流下，连接电阻升高会怎样？|At fixed current, higher resistance gives…',
'电位差变小|Less voltage drop','电位差变大|More voltage drop',
'连接处也会分担电压。接地标志只能告诉你设计意图。|The bond itself can develop voltage. A ground symbol only indicates intent.',
'用简化电阻模型 U = I R。固定电流时阻值翻倍，压降翻倍。真实故障电流随整个回路变化，还要考虑保护动作。|For a resistive bond U = I R. Doubling R doubles drop at fixed I. Actual fault current depends on the entire loop and protective response.',
'8.6 · 核对保护接地与功能接地的用途、适用的部件及连接可靠性。功能接地不能仅凭名称算作安全防护。|8.6 · Review protective versus functional earth, parts covered and bond reliability. Functional earth alone gives no presumption of protection.',
'换外壳后连接记录波动，先核对哪项？|Bond records vary after a housing change. Review…',
'外壳颜色|Housing color','接触面涂层和紧固结构|Contact coating and fastening',
'对照变更图和批次记录，核实涂层是否隔开接触面。复核受影响部件的保护连接证据与对应漏电流记录。|Compare revision and lot records for an insulating finish at the joint. Recheck bond evidence and related leakage records.'
],
[
'漏电流路径|Leakage paths',
'同一台设备，观察的是哪条支路？|Which branch are we observing?',
'先找电流经过的对象。对地漏电流经过保护接地导体，接触电流涉及可触及部分，患者漏电流示例经过患者连接。|Identify the branch. Earth leakage uses the PE conductor. Touch current involves an accessible part. This patient leakage example uses a patient connection.',
'先切换路径，再调耦合。比较端点与趋势，两者回答不同问题。|Change branch first, then coupling. Compare endpoints separately from trend.',
'频率和电压固定，耦合电容增大，理想容性电流如何变化？|At fixed frequency and voltage, increasing capacitance makes ideal capacitive current…',
'增大|Rise','不变|Stay constant',
'绝缘隔开两侧，交流电场仍能通过寄生电容产生电流。|An insulating gap can still couple AC through stray capacitance.',
'单一正弦支路可用 I = 2π f C U 理解趋势。真实结果还取决于回路阻抗、频谱及测量网络。患者辅助电流关注患者连接之间且无意产生生理效应的电流。|For one sinusoidal branch, I = 2π f C U illustrates trend. Actual readings depend on impedance, spectrum and measuring network. Patient auxiliary current runs between patient connections without intended physiological effect.',
'8.7 · 区分电流定义、应用部分类型和适用 NC/SFC。图只举一种方向，未涵盖外来电压等情形。|8.7 · Identify current definition, applied part type and applicable NC/SFC. One direction only. External voltage scenarios are omitted.',
'对地记录稳定，能否据此关闭患者支路异常？|Stable earth leakage. Can a patient branch discrepancy be closed?',
'能，共用电源|Yes, same supply','不能，路径不同|No, different paths',
'核对患者连接分组、应用部分分类和测量条件，比较同一状态下的同类历史记录。|Review connection groups, applied part classification and conditions. Compare like records in the same state.'
],
[
'正常与单一故障|NC and SFC',
'一道防护失效，还剩什么？|What remains if one safeguard fails?',
'NC 表示正常状态。SFC 只引入一个起始故障，并追踪它带来的后果。图中可比较独立与共用支撑的两道屏障。|NC means normal condition. SFC introduces one initiating fault and traces its consequences. Compare separate and shared mounts for two guards.',
'依次查看 NC、甲失效、乙失效。每次切换都替换上一个故障。|Compare NC, loss of A and loss of B. Each selection replaces the last fault.',
'甲失效后，乙仍有效能直接说明整机安全吗？|Does B remaining after loss of A prove device safety?',
'不能|No','能|Yes',
'剩下一道门，仍要知道它能承受什么。|A remaining door still needs a verified rating.',
'共用材料、环境或机械支撑可能产生相关失效。由同一个故障引发的后续影响也要追踪。|Shared materials, environments or supports may create dependent failures. Trace consequential effects of the initiating fault.',
'4.7、13 · 从风险管理和适用故障条款选取情景，复核基本安全与基本性能。图中数量不代表所需防护数量。|4.7 and 13 · Select scenarios from risk management and applicable fault clauses. Review basic safety and essential performance. Counts here are illustrative.',
'两道屏障共用一个支架，先查什么？|Two barriers share one mount. Check…',
'单点损坏是否影响两道|Whether one event affects both','图上是否画了两道|Whether two are drawn',
'对照结构图和风险记录，追踪共同原因，再复核剩余屏障及基本性能证据。|Review assembly drawings and risk records for a common cause. Reassess residual protection and essential performance.'
],
[
'操作者与患者防护|MOOP and MOPP',
'保护谁，决定要找什么证据。|Who is protected determines the evidence needed.',
'MOOP 是操作者防护措施，MOPP 是患者防护措施。图中只讨论指定隔离边界。|MOOP protects the operator. MOPP protects the patient. Only one assumed isolation boundary is shown.',
'更换受保护对象，观察证据清单。再切换到已有元件资料，看看还缺什么。|Change the protected person. Compare the evidence list with component records.',
'仅有 MOOP 声明能证明满足 MOPP 吗？|Does a MOOP declaration alone establish MOPP?',
'能|Yes','不能|No',
'先画出谁可能接触哪里，再逐段查隔离。|Map who can contact each part, then review each separation.',
'患者连接可能改变人体接触条件和电流路径。隔离器件、板上间距、连接器与并行跨接支路要一起考虑。|Patient connections can alter contact conditions and current paths. Review components, board spacing, connectors and parallel branches together.',
'8.5、8.7、8.8、8.9 · 核对防护对象、所需措施数量、工作电压、绝缘证据和漏电流。图不自动分类，也不换算 MOOP 与 MOPP。|8.5, 8.7–8.9 · Verify person, required means, working voltage, insulation evidence and leakage. No automatic classification or conversion.',
'隔离模块有患者防护资料，板卡改版后先查什么？|A module has patient protection records. After board revision check…',
'模块型号相同就结束|Stop at matching part number','跨边界的走线与支路|Routing and branches across the boundary',
'检查新增铜区、连接器及耦合支路是否绕过模块。逐段复核整机隔离图、距离及患者漏电流证据。|Check new copper, connectors and coupling branches for bypasses. Revisit the equipment isolation map, spacing and patient leakage evidence.'
]]
const correct=[[0,0],[1,1],[0,1],[0,0],[1,1]]
const refs=[
['GB 9706.1—2020','医用电气设备 第1部分：基本安全和基本性能的通用要求。修改采用 IEC 60601-1:2012，须核对国内差异与专用标准。|Medical electrical equipment — General requirements for basic safety and essential performance. Modified adoption of IEC 60601-1:2012. Review national differences and particular standards.','https://std.samr.gov.cn/gb/search/gbDetailedCNF?id=A327FCEA3046B9B7E05397BE0A0A8A97'],
['IEC 60601-1 Ed. 3.2','2005 + AMD1:2012 + AMD2:2020。基本安全与基本性能通用要求，需结合适用并列及专用标准。|2005 + AMD1:2012 + AMD2:2020. General requirements for basic safety and essential performance. Check applicable collateral and particular standards.','https://webstore.iec.ch/en/publication/67497'],
['IEC 62353:2014','医用电气设备周期性测试及维修后测试。用于投入使用前、维护及维修后等安全评估，不能替代设计符合性评价。|Recurrent test and test after repair of medical electrical equipment. Covers pre-service and maintenance assessments. Does not establish design conformity.','https://webstore.iec.ch/en/publication/6913']]


const verify=[
['若槽宽证据缺失，如何记录？|How should missing width evidence be recorded?','保留两种假设，标记待核|Keep both assumptions pending review','默认计入两段槽壁|Count both walls by default','补齐最小成品宽度、图例与最短路径记录后，再更新判断。|Obtain finished minimum width, figure and shortest-path records before revising the assessment.',0],
['哪份记录更能说明变更的影响？|Which record better captures the change?','只有一个样品的照片|One photo','同部件变更前后的连接证据|Bond evidence for the same part before and after','核对部件、版本和条件的一致性，再比较差异。|Match part, revision context and conditions before comparison.',1],
['复核患者支路，应比较哪组数据？|Which records belong together?','同类应用部分与相同状态的患者漏电流|Patient leakage for matching applied part type and state','其他设备的接触电流|Touch current from another device','同名指标也要核对测量网络和状态。|Check network and state even when metric names match.',0],
['一个起始故障导致后续失效，如何处理？|One fault causes further losses. What next?','忽略后续影响|Ignore consequences','追踪因果链并复核剩余防护|Trace consequences and review remaining protection','由同一原因导致的后果仍属于本次风险分析。|Include consequences of the initiating event in the risk review.',1],
['哪一项能补齐模块之外的证据？|What extends the review beyond the module?','整机隔离图与跨边界支路记录|Equipment isolation map and crossing records','模块宣传页|Module brochure','逐段核对边界、工作条件及防护对象，记录尚未确认的项目。|Review each boundary, operating condition and protected person. Log unresolved items.',0]
]
