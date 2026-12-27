// Light, outputs, software, systems and evidence. All data are fictitious.
teach('light',[
 '观察点高度偏移为 1，开口从中改成窄，这条直线还能通过吗？|At a relative height of 1, will the ray pass a narrow opening?',
 '会被挡住|Blocked','仍能通过|Still passes',0,'中面交点偏移为 0.5，窄开口的半宽只有 0.25。|At the mask the offset is 0.5 but the narrow half-gap is 0.25.',
 '只把开口从中调成窄。|Change only the opening from medium to narrow.',{window:0},'灰虚线显示被挡住之后的延长线。|Grey dashes show the extension beyond the mask.'
],[
 investigation('观察位置|Viewpoint',{look:0},{look:1.5},
 '保持中等开口，只将观察点相对高度改为 1.5。|Keep the medium opening. Set only relative height to 1.5.',
 '交点偏移为 0.75，超过半开口 0.65，直线被挡。|Offset 0.75 exceeds half-gap 0.65 and the ray is blocked.',
 '同一个发光点在正面能看见，从更高处看就可能被边缘挡住。|The same point can be visible on axis and hidden higher up.',
 '点源与观察点等距于薄光阑。相似三角形给出交点偏移为高度差的一半。边缘相切按遮挡处理。|The thin mask is halfway to the observer. Similar triangles give half the height change at intersection. Grazing counts as blocked.',
 '10.4　示例只处理 LED 的一个方向，激光、扩展光源及产品专用情景要另查。|10.4 · One LED direction only. Lasers, extended sources and particular equipment require separate review.',
 ['角度变化时失去视线，哪项直接改变？|What changes when a ray loses visibility?','源的额定功率|Rated source power','交点与开口的关系|Intersection relative to opening',1,'移动观察点不改变本例发光点。|The emitter stays fixed.'],
 ['可见性之外还要核对什么？|What lies beyond visibility?','只记录看到或看不到|Record only visibility','光谱、强度、时间与可达性|Spectrum, intensity, time and access',1,'几何路径没有给出暴露量。|Geometry gives no exposure quantity.']),
 investigation('遗漏的光路|Omitted paths',{window:0},{surface:1},
 '保持窄开口与当前高度，只加入周围反射面。|Keep narrow aperture and height. Add only the reflector.',
 '原直线仍受阻，另一个方向出现橙色反射线索。|The original ray stays blocked. An orange cue appears toward another surface.',
 '看不到发光点，仍有可能接收到来自其他表面的光。|A hidden source can still illuminate other surfaces.',
 '反射方向和能量取决于角度、光谱和表面性质。图中只画射向表面的一段，未求返回观察点的光。|Reflections depend on angles, spectrum and surface properties. Only the incident leg is drawn. Returned light is unknown.',
 '10.4、4.2　将预期照射与非预期暴露分开，按真实使用姿态识别可达位置。|10.4 and 4.2 · Distinguish intended and unintended exposure for actual use positions.',
 ['直达被挡后，哪个问题仍未解决？|After blocking direct sight, what remains?','原光线能否穿过不透明边缘|Can the original ray cross an opaque edge?','有无其他光路|Other paths',1,'模型没有覆盖多次反射。|Multiple reflections are omitted.'],
 ['橙线能说明反射光一定到达观察点吗？|Does orange prove light reaches the observer?','一定到达|Yes','只说明需继续分析|It flags further review',1,'图中没有闭合反射路径。|The reflected path has not been completed.'])
])
teach('output',[
 '面板回显设定，输出有 +10 偏移。切到理想反馈后显示多少？|With setting 50 and offset +10, what does ideal feedback display?',
 '50','60',1,'反馈显示本模型的输出值。|Feedback reports the model output.',
 '只将面板信息源从设定改为理想反馈。|Change only the display source to ideal feedback.',{indicator:1},'显示从 50 变为 60，输出仍为 60。|Display moves from 50 to 60. Output stays 60.'
],[
 investigation('回显误导|Echoed setting',{drift:0},{drift:15},
 '保持设定回显，只把输出偏移从 0 调到 +15。|Keep the setting display. Change only offset to +15.',
 '面板仍显示 50，输出从 50 变为 65。|Screen stays at 50 while output rises to 65.',
 '屏幕可以准确显示请求值，却没有显示执行端的偏差。|A display can accurately echo a request while hiding the delivery error.',
 '设定 S 经过加性偏移 d 得到原始值 S+d。回显只读取 S，所以偏移变化不会反馈到屏幕。|A setting S and additive offset d yield S+d. The echo reads only S and cannot expose an offset change.',
 '12.1、12.4　核对设定、显示、实际输出的定义及参考依据。无量纲示例不能确定设备精度。|12.1 and 12.4 · Identify setpoint, indicated and actual quantities. Unitless values establish no equipment accuracy.',
 ['面板与请求一致，能排除输出偏移吗？|Display agrees with request. Is offset excluded?','先确认显示源|Check the display source','已经排除|Yes',0,'回显和输出来自不同位置。|Echo and output are taken at different stages.'],
 ['独立核对需要哪份记录？|Which record supports independent review?','只截屏|Screenshot alone','同条件设定、显示和参考输出|Matched setting, indication and reference output',1,'三者要在同一个条件下对应。|Match all three under the same conditions.']),
 investigation('限幅与误差|Clipping vs accuracy',{demand:80,indicator:1},{cap:1},
 '保留 80 的设定和理想反馈，只启用示例上限。|Keep 80 and ideal feedback. Enable only the example cap.',
 '原始值 90 被限制到 65，输出与设定之差由 +10 变为 −15。|Raw 90 clips to 65. Error relative to setting changes from +10 to −15.',
 '限制过大输出和准确跟随命令是不同目标。限幅起作用时，误差甚至可能反向。|Bounding an output and following a command serve different aims. Clipping can reverse the error sign.',
 '本例输出为 min(S+d,65)。进入饱和区后，继续增大设定也不再提高输出。65 只是演示常数。|Here output is min(S+d,65). In saturation higher commands no longer increase output. 65 is arbitrary.',
 '12.1、12.4、4.3　分别查输出风险、准确性和基本性能边界。|12.1, 12.4 and 4.3 · Review output risks, accuracy and essential performance separately.',
 ['偏移为正却出现负误差，先看什么？|Positive offset, negative error. What first?','是否进入限幅区|Check saturation','换算单位|Change units',0,'原始值在偏移之后被截短。|Clipping comes after offset.'],
 ['启用限制是否同时证明准确性？|Does enabling a cap also establish accuracy?','直接证明|Yes','仍需有效范围与误差依据|Need range and error evidence',1,'上限不会自动消除偏移。|A cap does not cancel offset.'])
])

teach('alarm',[
 '仅挡住观察位置后，检测记录会消失吗？|Block the view only. Is the detection record lost?',
 '保留检测记录|Record remains','记录消失|Record lost',0,'下游视线没有回写检测结果。|Obstructing the view does not change detection.',
 '只将观察视线改为遮挡。|Set only line of sight to blocked.',{screened:1},'事件仍被识别，提示已发出，但选定位置看不到。|Detection and output persist. The observer cannot see the signal.'
],[
 investigation('没有视觉提示|No visual signal',{missed:1},{missed:0},
 '保持事件发生、通道可用且视线通畅，只将漏检改为识别。|Keep event present, channel ready and view clear. Change only miss to detect.',
 '检测记录和下游提示同时出现。|Detection and the downstream signal appear together.',
 '一个安静的界面可能没有事件，也可能没有检测到已发生的事件。|A quiet display can mean either no event or an undetected event.',
 '本例先判断事件与检测，再判断输出通道，最后判断可见性。上游缺失会让下游看似也未工作。|Detection precedes output and visibility. An upstream absence can make the later stages look inactive.',
 '12.3、IEC 60601-1-8　从报警条件和报警信号分别找证据。此处未定义优先级、信号型式或延迟。|12.3 and IEC 60601-1-8 · Separate alarm conditions and signal evidence. Priorities, patterns and delays are outside this model.',
 ['事件已经发生，检测屏没有记录，先查哪里？|Event present but no record. Where first?','检测逻辑|Detection logic','观察点位置|Observer position',0,'观察点只影响后续可见性。|The observer only affects visibility here.'],
 ['识别后，如何区分提示未发和发出未见？|How to distinguish a missing signal from an unseen one?','只读检测日志|Read detection log only','分别看输出记录和观察条件|Check output and viewing conditions',1,'两个状态都可能造成同样的观察结果。|Both can yield the same apparent absence.']),
 investigation('提示可见性|Signal visibility',{screened:1},{screened:0},
 '保持检测与通道不变，只让观察视线恢复通畅。|Keep detector and channel unchanged. Clear only the line of sight.',
 '可见性改变。检测和信号发送记录保持不变。|Visibility changes. Detection and output records persist.',
 '系统记录“已提示”，还要从使用者的位置看提示是否到得了。|A log may say a signal was sent. Check whether it reached the intended user.',
 '模型把可见性简化为通道发出且视线无阻。现实还有环境光、角度、注意力、理解和响应。|Visibility requires an emitted signal and an open view here. Real use also involves light, angle, attention, interpretation and response.',
 '12.2、12.3、IEC 60601-1-8　将信息到达和人员理解分别复核，不从颜色推断报警优先级。|12.2, 12.3 and IEC 60601-1-8 · Review perception and comprehension separately. Colors here have no priority meaning.',
 ['日志有信号但使用者未见，先看哪处？|Logged output was unseen. Which evidence matters?','观察位置与遮挡|Viewpoint and obstruction','只看事件输入|Input only',0,'信号存在不代表到达观察位置。|Emission alone does not ensure visibility.'],
 ['视线通畅就等于能正确响应吗？|Does visibility prove correct response?','一定正确|Yes','还要有使用情景评价|Need use-context evaluation',1,'理解、判断与实际响应超出几何模型。|Understanding and response go beyond line of sight.'])
])
teach('pems',[
 '丢失后续样本 3 个周期，只开启旧值标记会怎样？|After three missed updates, what does enabling the stale flag do?',
 '立刻补回数据|Restores missing data','标出旧值，数据仍旧|Labels the held value',1,'显示策略没有改变数据链。|Presentation does not change the link.',
 '只将旧值标记从不显示改为显示。|Change only the stale flag to shown.',{fresh:1},'右屏出现 OLD，数据仍为 40，年龄仍为 3 个周期。|The screen adds OLD. Value stays 40 and age remains three ticks.'
],[
 investigation('合理的旧值|Plausible stale value',{cycles:5,dropout:1},{dropout:0},
 '保持 5 个周期，只将后续样本改为到达。|Keep five ticks and change only updates to arriving.',
 '源值为 60，显示从 40 变为 60，数据年龄归零。|Source stays 60. Display rises from 40 to 60. Age returns to zero.',
 '屏幕上有数字，不代表刚收到新数据。看时间标记才能发现一次不显眼的停更。|A plausible number can remain after updates stop. Its age reveals the gap.',
 '数据年龄是当前周期减去最后接收的样本周期。两种状态是从同一起点重算的，不模拟恢复时的缓存与乱序。|Age is current tick minus last received sample tick. Both runs start at the same origin. Recovery queues and reordering are omitted.',
 '14.6–14.11　区分可验证的旧值处理需求、实现验证和预期用途确认。|14.6–14.11 · Distinguish stale-data requirements, verification of implementation and validation for intended use.',
 ['屏幕停在某个看似合理的值，先查什么？|A plausible value is frozen. What first?','最后样本时间与接收记录|Latest sample time and receipt log','显示数值是否在量程内|Whether the value is in range',0,'相同数字可能来自重复样本或停止更新。|A repeated value may reflect real samples or stalled updates.'],
 ['代码按要求显示 OLD 后，哪项仍需确认？|The code displays OLD as specified. What remains?','只看编译是否成功|Check build success only','使用者能否识别与理解|Can the user recognize it?',1,'需求验证与使用情景确认回答不同问题。|Requirement verification and use validation answer different questions.']),
 investigation('版本变更|Revision change',{fresh:1},{revision:1},
 '保留旧值标记和丢样情景，只把 R1 切到 R2。|Keep missed samples and the flag. Change only R1 to R2.',
 '显示与年龄不变，版本资料从 R1 已列出变成 R2 待核。|Value and age are unchanged. R2 evidence is now open.',
 '一个画面表现相同，仍可能有别的状态、接口或时序被改动。|An unchanged screen can hide changes in other states, interfaces or timing.',
 '比较一个样本点只覆盖一条执行路径。变更影响分析还要追到需求、受影响模块、边界状态及回归记录。|One observed case covers one path. Trace changes to requirements, modules, boundary states and regression evidence.',
 '14.5、14.10–14.12　关联问题记录、版本、验证和确认范围。|14.5 and 14.10–14.12 · Link issues, revisions, verification and validation scope.',
 ['新版本截图一致，先核对什么？|Same screenshot after revision. What first?','改动范围和需求映射|Changes and affected requirements','当前单个样本是否一致|Whether this one sample matches',0,'截图不能代表其他执行路径。|A screenshot misses other paths.'],
 ['哪项能补齐变更证据？|Which evidence helps close the change review?','R2 对应的影响分析与回归结果|R2 impact analysis and regression results','R1 相同界面的验证记录|R1 records for a similar screen',0,'验证结果要可追溯到实际版本。|Results need traceability to the actual revision.'])
])

teach('system',[
 '主机有备用源，附件只有共同源。共同源中断后怎样？|Host has reserve, accessory relies on the bus. What follows a bus loss?',
 '主机在，组合功能中断|Host remains, combination lost','组合功能保持|Combination stays',0,'组合功能还依赖附件。|The combination also depends on the accessory.',
 '只把共同电源改为中断。|Set only common supply to lost.',{supply:0},'A 保持、B 不可用，组合功能缺少条件。|A remains, B is unavailable and the combined function is lost.'
],[
 investigation('主机仍在|Host stays on',{supply:0},{separate:1},
 '保持共同源中断，只把附件 B 的供电情景改为独立可用。|Keep common supply lost. Change only B to independent power.',
 '主机状态不变，B 恢复。在信息链可用的假设下组合功能恢复。|A remains on and B returns. The combination is available with the link up.',
 '盯着主机屏幕，可能漏掉为它提供数据的另一个部件。|A live host screen can hide loss of another unit supplying data.',
 '设 A = 共同源或备用源，B = 共同源或独立源。组合还要求信息链有效。这里假设状态瞬时变化。|A needs the common or reserve source. B needs the common or independent source. Combined operation also requires data. Transitions are instantaneous here.',
 '11.8、16.3、16.8　区分设备和系统局部中断，追踪丧失、恢复和重新初始化对性能的影响。|11.8, 16.3 and 16.8 · Trace loss, restoration and initialization effects on equipment and system performance.',
 ['主机有显示但组合功能不可用，先查什么？|Host on, combined function lost. What first?','主机本地显示是否刷新|Only local display updates','附件和信息依赖|Accessory and data dependencies',1,'整机状态不能说明其他组成部分可用。|A host alone cannot establish accessory availability.'],
 ['组合重新显示后还缺什么？|What remains after availability returns?','只要两屏亮|Both screens are lit','恢复时序、状态和有效数据|Recovery order, state and valid data',1,'本例没有复位和数据一致性模型。|Reset and data consistency are outside this model.']),
 investigation('两端都亮|Both ends alive',{separate:1},{link:0},
 '保持两端可用，只将信息链路改为中断。|Keep both units available and set only the data link to down.',
 'A 与 B 都有供电，A + B 消失。|A and B remain powered but A + B disappears.',
 '系统还包括功能联系。两个单机各自能开机，不能说明它们能继续协作。|A system includes functional connections. Power at each endpoint cannot establish cooperation.',
 '本例组合逻辑为 A ∧ B ∧ 链路。供电、传输和数据有效性是不同层次，本课只模拟前两层。|Combined logic is A AND B AND link. Power, transmission and data validity are distinct. Only the first two are modeled.',
 '16.1、16.9、14.13　按适用性查连接、网络依赖与变更影响。|16.1, 16.9 and 14.13 · Check connections, network dependencies and changes where applicable.',
 ['两端均有电，数据仍未到达，遗漏哪一项？|Powered endpoints but no data. What was missed?','主机备用电源容量|Host reserve capacity','功能连接|Functional connection',1,'组合依赖链路可用。|The combination relies on the link.'],
 ['进一步看数据是否为最新，应该关联哪个例子？|Which lesson addresses data age?','PEMS 过期数据|PEMS stale data','悬臂变形|Beam bending',0,'链路恢复时旧数据仍可能留在显示缓存。|Stale values can remain after link recovery.'])
])
teach('emc',[
 '磁场方向与环路法线成 90°，模型的磁感应项如何？|Field and loop normal at 90°. What happens to this term?',
 '最大|Maximum','为零|Zero',1,'均匀场在环面法线方向上的分量为零。|The uniform field has zero normal component.',
 '只把磁场与法线夹角调为 90°。|Set only field-to-normal angle to 90°.',{angle:90},'这一项变为零，尚未考察其他耦合。|This term becomes zero. Other coupling mechanisms remain open.'
],[
 investigation('法线夹角|Orientation',{angle:0},{angle:60},
 '保持两个倍率为 1，只将法线夹角从 0° 调为 60°。|Keep both ratios at 1. Set the angle from 0° to 60°.',
 '有效投影面积与感应电动势幅值都变成 0.5 倍。|Projected area and induced peak both become 0.5×.',
 '垂直穿过环面的磁场分量决定磁通。夹角从垂直环面的法线量起。|The field normal to the loop contributes to magnetic flux. Measure angle from the normal.',
 '均匀场与静止平面单匝环路的磁通 Φ = BA cos θ。固定姿态时 ε = −A cos θ·dB/dt。图中显示幅值，不判定极性。|For a stationary single loop in a uniform field, Φ = BA cos θ and ε = −A cos θ·dB/dt. The display shows magnitude only.',
 '17、IEC 60601-1-2　磁耦合是机理示例，评价还涉及实际端口、配置和基本性能。|17 and IEC 60601-1-2 · Magnetic coupling illustrates one mechanism. Review actual ports, configuration and essential performance.',
 ['环面与磁场平行时，法线夹角是多少？|When the field lies in the plane, what is the normal angle?','90°','0°',0,'法线垂直环面。|The normal is perpendicular to the plane.'],
 ['单项为零，能否据此给出整体抗扰度结论？|Does zero here establish immunity?','能|Yes','还需查其他耦合和性能|Need other paths and performance',1,'电场、传导与非均匀场等没有建模。|Electric, conducted and nonuniform coupling are omitted.']),
 investigation('面积变化|Loop area',{angle:0},{area:2},
 '保持夹角为 0°，只把环路面积增至 2 倍。|At 0° change only area to 2×.',
 '有效面积与感应幅值均变成 2 倍。|Effective area and induced magnitude both double.',
 '同一方向、同一场变化下，围住的面积越大，磁通变化越大。|For the same orientation and varying field, larger enclosed area increases changing flux.',
 '圆环面积为 πr²。半径随面积倍率的平方根变化。理想磁通取决于包围面积与方向，单凭导体长度不足以确定。|A = πr². The drawn radius scales with the square root of area. Wire length alone does not determine enclosed flux.',
 '17、IEC 60601-1-2　比较配置需核对实际回路和使用姿态，保留配置差异记录。|17 and IEC 60601-1-2 · Review actual loops and use positions. Preserve configuration differences.',
 ['相同线长会得到相同投影面积吗？|Does equal wire length imply equal projected area?','形状与姿态也有关|Shape and orientation matter','一定会|Always',0,'闭合路线和法线都影响投影。|Shape and normal determine projection.'],
 ['最有帮助的额外证据是什么？|Which record helps most?','一张局部放大图|A close-up alone','实际配置与性能观察记录|Configuration and performance evidence',1,'局部几何无法代表整个系统。|Local geometry cannot represent the full system.']),
 investigation('变化率|Rate of change',{angle:60,rate:1},{rate:2},
 '保持夹角 60°，只把磁场变化率幅值调为 2 倍。|At 60° set only peak field rate to 2×.',
 '投影面积仍为 0.5 倍，感应幅值从 0.5 增至 1 倍。|Projected area stays 0.5×. Induced peak rises from 0.5× to 1×.',
 '磁通大和磁通变化快是两个问题。稳定不变的磁通不会给静止环路带来这一感应项。|Large flux and fast-changing flux differ. Constant flux creates no such induced term in a stationary loop.',
 '若 B = B₀ sin(ωt)，变化率峰值为 ωB₀。示例输入变化率峰值，未分解成频率或场强试验参数。|For B = B₀ sin(ωt), peak rate is ωB₀. The input specifies only peak rate, with no test frequency or field prescription.',
 '17　复核电磁环境、设备功能、发射和抗扰度评价依据，区分机理趋势与试验记录。|17 · Review environment, functions, emissions and immunity records separately from this mechanism.',
 ['轮廓相同，哪一项能直接增大本例感应幅值？|At unchanged geometry what raises this induced term?','只换主机备用电源容量|Host reserve capacity','更大的磁场变化率|Faster field change',1,'法拉第定律取磁通对时间的导数。|Faraday’s law uses the time derivative of flux.'],
 ['能从这一幅值判断设备失去基本性能吗？|Does the induced magnitude show loss of EP?','缺响应和功能评价证据|Need response and performance evidence','能直接判断|Yes',0,'感应电动势与设备功能后果之间还有多级环节。|Several stages separate induced EMF from functional consequences.'])
])

teach('scope',[
 '候选专用文件标为适用后，通用标准版本还要保留吗？|If a particular document applies, keep the general edition?',
 '保留并逐项映射|Keep it and map changes','只留专用文件|Discard the general edition',0,'需要看适用文件之间的对应关系。|Trace how the applicable texts relate.',
 '只将候选专用文件范围记录设为适用。|Set only the candidate particular record to in scope.',{particular:1},'界面提示逐项比对，通用版本和报警并列主题仍在。|Item review appears. The general edition and alarm topic remain.'
],[
 investigation('报警并列主题|Alarm collateral',{alarmScope:0},{alarmScope:1},
 '保持候选专用文件未核，仅改为有报警系统。|Leave the particular document open. Add only an alarm system.',
 '并列主题提示查 1-8，候选专用文件范围仍未核定。|The collateral prompt names 1-8. The particular scope stays open.',
 '一种功能可以引出一个跨产品主题。产品专用文件则需要根据产品用途和范围来确认。|A feature can bring in a cross-product topic. Particular scope follows product identity and intended use.',
 '这是一张适用性关系图。报警功能触发相关并列文件的检索提示，并不自动选出适用的产品专用标准。|The feature flags a collateral search. It cannot automatically choose a product-specific standard.',
 '1.1、1.3、1.4、3 和 IEC 60601-1-8　对照适用范围、定义和专用文件的调整。|1.1, 1.3, 1.4, 3 and IEC 60601-1-8 · Cross-check scope, definitions and particular provisions.',
 ['产品增加报警系统，先补哪个检索主题？|An alarm system is added. Which topic comes first?','维持原清单直到主机换代|Wait until host revision','报警并列文件适用性|Alarm collateral scope',1,'功能变化可能引入新的适用主题。|A function can add a review topic.'],
 ['找到 1-8 后，还需做什么？|After identifying 1-8, what remains?','核查适用范围和专用文件调整|Check scope and particular changes','默认适用所有产品|Apply it indiscriminately',0,'标题只提供检索线索。|A title is only a starting point.']),
 investigation('版本不能混用|Edition mismatch',{editionRef:0,particular:1},{editionRef:1},
 '保持专用记录为适用，只把引用版本改为已标出。|Keep the particular record in scope and identify only the edition.',
 '通用标准显示 Ed. 3.2。仍需建立专用条款的对应关系。|The general edition shows Ed. 3.2. Particular mapping is still needed.',
 '同一个标准编号可能对应不同年份和修订组合。目录相近，技术内容也可能不同。|One identifier can refer to different years and amendment sets. Similar headings may hide technical differences.',
 '证据需要关联地区、版本、修订和日期状态。GB 9706.1—2020 与 IEC 第 3.2 版不能只按相同编号逐条互换。|Tie evidence to jurisdiction, edition, amendments and citation status. Do not interchange GB 9706.1—2020 and IEC Ed. 3.2 by numbering.',
 '1、2　区分通用文件本身的版本及其规范性引用。国内项目按适用国标及配套文件查差异。|1 and 2 · Distinguish the general edition from its normative references. Check national differences and supporting texts.',
 ['报告只有 IEC 60601-1 编号，缺少什么？|The report only says IEC 60601-1. What is missing?','产品型号的生产批次|Manufacturing batch of this model','年份、版本与修订|Year, edition and amendments',1,'编号本身不确定实际采用的文本。|An identifier alone cannot specify the text.'],
 ['维修后的在役检测记录能替代设计评价吗？|Can an in-service repair test replace design evaluation?','不能，需区分 IEC 62353 语境|No, distinguish IEC 62353','可以一概沿用|Yes, always',0,'先确认活动目的和评价边界。|Identify purpose and evaluation boundary.'])
])
teach('plan',[
 '样机与条件一致，当前 EP 记录缺失，可以只靠开机画面补齐吗？|Same sample and conditions but missing EP evidence. Is power-up enough?',
 '开机即足够|Yes','仍要看功能证据|Need function evidence',1,'本例已识别的功能需有对应观察。|The identified function needs its own observation.',
 '只把当前 EP 记录改为列出。|Set only the current EP record to listed.',{performance:0},'两份记录均已列出，具体观察值和判据仍待核对。|Both entries are listed. Review observations and criteria.'
],[
 investigation('样机换版|Sample change',{performance:0},{variant:1},
 '两份 EP 记录均已列出，只将当前样机改为 V2。|Both EP records listed. Change only current sample to V2.',
 '功能记录索引仍在，样机和条件一栏出现差异。|Both function entries remain. The sample comparison now differs.',
 '两张报告都有数据，并不保证对应同一台配置。|Two reports may contain data for different configurations.',
 '版本变化可能改变发热、机械载荷或软件行为。先界定变更，再建立风险控制与验证项目的对应。|A revision can affect heat, load or software behavior. Identify changes and link controls to verification.',
 '4.2、4.3、5.1–5.6　核对样本代表性、状态、条件及变更影响。|4.2, 4.3 and 5.1–5.6 · Review sample representation, state, conditions and changes.',
 ['样机从 V1 变为 V2，最先看什么？|V1 becomes V2. What first?','变更范围和受影响功能|Changes and affected functions','先看两次结果是否接近|Only compare final values',0,'版本差异需有范围依据。|Determine the scope of the change.'],
 ['两份数据看似相近，怎样复核？|Similar numbers. What should be reviewed?','只比较最大读数|Peak readings alone','配置、条件、判据与实际结果|Configuration, conditions, criteria and results',1,'数值可比性依赖上下文。|Context determines comparability.']),
 investigation('基本性能缺项|Missing EP evidence',{performance:1},{performance:0},
 '保留当前 V1 和基准条件，只把当前 EP 记录设为列出。|Keep V1 and baseline conditions. Set only current EP record to listed.',
 '索引缺项消失，但未给出功能判据和观察结果。|The index gap closes. Function criteria and actual outcomes are still absent.',
 '先问功能失去或下降会带来什么后果，再决定哪些性能需要专门观察。|Start from consequences of loss or degradation before selecting functions to monitor.',
 '本桌假定风险分析已识别一项基本性能。记录存在、满足已定义的性能范围、风险可接受是三个不同判断。|One EP item is assumed identified. Record presence, meeting a defined performance range and acceptable risk are distinct findings.',
 '4.2、4.3、5　找风险依据、性能界限、试验条件、观察项目和实际结果。|4.2, 4.3 and 5 · Trace risks, performance bounds, conditions, observations and results.',
 ['只观察到设备开机，最明显的证据缺口是什么？|Only power-up was observed. What is missing?','已识别功能的实际表现|Performance of the identified function','开机时长的统计|Startup duration statistics',0,'开机动作没有覆盖全部功能。|Startup cannot represent every function.'],
 ['EP + 能支撑哪个判断？|What does EP + support?','有对应记录索引|A record is listed','所有功能满足要求|All functions meet requirements',0,'仍需阅读内容和判据。|Read the actual content and criteria.'])
])

teach('label',[
 '铭牌底稿为连续，设计为间歇。只把文件也改为连续能消除差异吗？|Draft says continuous and design intermittent. Does changing the manual to continuous resolve it?',
 '仍与设计冲突|Still conflicts with design','已完全一致|All aligned',0,'文件和底稿可能一起偏离设计资料。|Manual and draft can share the same discrepancy.',
 '只把随附文件改为连续。|Change only the document to continuous.',{modeDoc:0},'底稿与文件相符，三方仍有差异。|Draft and manual match but one discrepancy remains.'
],[
 investigation('相同的错误|Matching error',{modeDoc:0},{modeDesign:0},
 '底稿和文件都是连续。只把设计记录情景切换为连续，观察比对结果。|Draft and manual say continuous. Switch only the simulated design record to continuous.',
 '两次底稿和文件都一致，只有后一种情景三方吻合。|Draft and manual match in both cases. All three match only in the second.',
 '两份来自同一底稿的文字可能共享一个错误。需要独立的设计依据。|Two texts derived from the same draft may share an error. Use independent design evidence.',
 '三方一致需要设计、底稿与文件全部相等。情景开关只用于比较假设，不表示可以改动正式记录消除差异。|Three-way consistency needs design, draft and manual to agree. The switch compares hypotheses and cannot resolve real records.',
 '6.6、7.2、7.9　结合具体机型、工作模式和适用信息核查。|6.6, 7.2 and 7.9 · Match model, mode of operation and applicable information.',
 ['两份文字完全一致，先找哪份独立资料？|Two texts agree. Which independent source?','对应版本的设计记录|Matching design record','相同底稿的另一份复制件|Another copy of the draft',0,'同源复制不能独立验证。|A copied text offers no independent validation.'],
 ['底稿、文件、设计已对齐，下一步看什么？|All drafts and records align. What next?','样机、可读性和实际运行依据|Sample, readability and actual operation','直接作出整机结论|Conclude for the device',0,'文字一致不代表样机也对应。|Texts do not establish specimen identity.']),
 investigation('可读性|Legibility',{modeLabel:1},{legible:0},
 '保持三方内容为间歇，只把样机标识设为难辨。|Keep all three intermittent. Set only the sample mark to unclear.',
 '底稿比对仍一致，模型铭牌已无法清楚读出。|Drafts agree but the displayed mark becomes hard to read.',
 '文字写对和使用者看得清，需要分别确认。|Correct text and readable text are separate needs.',
 '图中只切换对比度线索。实际辨认还受字体、位置、照明、磨损和使用姿态影响。|The model toggles a contrast cue. Size, position, lighting, wear and use posture also affect reading.',
 '7、15.1　核对适用标记和控制件布置的可识别性，另查耐久性证据。|7 and 15.1 · Review identification of applicable marks and controls and check durability evidence separately.',
 ['底稿无误，仍读不清，哪项证据缺失？|Correct text, hard to read. What is missing?','更多底稿|More drafts','样机可读性|Sample legibility',1,'电子底稿没有覆盖实物观察条件。|Digital artwork omits real viewing conditions.'],
 ['能从模拟淡化判断标识耐久性吗？|Does simulated fading show durability?','可以直接判定|Yes','不能，要有实际评价依据|No, need actual evidence',1,'淡化只是教学效果。|Fading is an illustrative cue.'])
])
teach('materials',[
 'A 与 X 相容性资料已列出，患者接触已识别。还缺什么？|A and X have compatibility records. Patient contact is identified. What remains?',
 '只要外观没变|Appearance alone','对应的生物学评价证据|Relevant biological evaluation',1,'相容性和接触风险关注不同后果。|Compatibility and contact risks address different consequences.',
 '只将 A 的生物评价资料改为列出。|Set only A biological file to listed.',{bio:1},'从缺资料变为 A 资料待审，仍需核对成品使用条件。|The file is now ready for review. Check finished-use conditions.'
],[
 investigation('处理变化|Process change',{bio:1},{process:1},
 '保持材料 A 和接触情景，只把处理代号 X 切到 Y。|Keep material A and contact fixed. Change only process X to Y.',
 '原相容性组合不再对应。A 的接触资料仍有索引，适用性待查。|The combination no longer matches. A contact file remains listed pending scope review.',
 '同一零件经过不同处理后，表面状态与残留可能不同。|Different processes can change surface state and residues on the same part.',
 '模型只检查材料与处理代号是否配对。相容性不会由材料名称自动传递给新处理情景。|The model matches material and process identifiers. A name alone cannot transfer evidence to a changed process.',
 '11.6、11.7　查成品材料、指定处理与接触评价的范围。此处无配方、操作方法或生物试验。|11.6 and 11.7 · Review finished materials, process and contact evidence. No recipes, process instructions or biological tests are provided.',
 ['材料名相同，旧记录为何未必可用？|Same material name. Why might the file no longer apply?','材料的代号变了|Material code changed','处理条件改变|Process changed',1,'原相容性证据仅针对 A 与 X。|The file covers A with X only.'],
 ['优先补哪组信息？|Which evidence is most useful?','处理后的成品状态和接触范围|Processed state and contact scope','只核对材料代号|Material code alone',0,'处理可能改变成品暴露情况。|Processing can change exposure.']),
 investigation('材料替换|Material change',{bio:1},{formula:1},
 '保留 X、患者接触和 A 的资料，只将材料改为 B。|Keep X, patient contact and the A file. Change only material to B.',
 '相容性组合不匹配，接触评价提示复核变更。|The compatibility pair differs and a contact change review is flagged.',
 '零件形状没改，材料改变也会影响原有资料能覆盖的范围。|Identical shape does not preserve evidence when material changes.',
 '模型把材料版本作为资料匹配键。替换后要分别看材料成分、成品状态、接触对象与时长是否仍对应。|The record is keyed by material revision. Review composition, finished state, contact type and duration after substitution.',
 '11.6、11.7、4.2　把变更影响带回风险管理，不凭文件名推断原评价适用。|11.6, 11.7 and 4.2 · Trace change effects into risk management. File names alone do not establish scope.',
 ['形状未改，材料从 A 变到 B，最先核哪项？|Shape unchanged, A becomes B. What first?','原文件涵盖的材料和条件|Material and conditions covered','只核对外形|Shape only',0,'A 的资料未自动覆盖 B。|A evidence does not automatically cover B.'],
 ['外观相同能否排除接触风险变化？|Does equal appearance exclude contact risk changes?','能|Yes','不能，仍需变更影响依据|No, review change effects',1,'外观没有说明组成或残留。|Appearance does not establish composition or residues.'])
])
