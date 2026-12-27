// Motion, forces, thermal and enclosure lessons. Every preset is a fresh
// comparison. The exercise accepts its target only with all other factors held.
teach('stability',[
 '推车留在同一斜面上，只抬高重心，重力线会怎样？|Same slope, higher center of gravity. Where does the line land?',
 '移向坡下|Further downhill','落点不变|Unchanged',0,
 '在坡面坐标中，高度会放大倾角造成的偏移。|In surface coordinates the height amplifies the effect of slope.',
 '只把重心高度 h 从 3.5 调到 5。|Change only CG height from 3.5 to 5.',{heightCG:5},
 '投影从 1.24 移到 1.56，余量从 0.76 降到 0.44。|Projection moves from 1.24 to 1.56. Margin drops from 0.76 to 0.44.'
],[
 investigation('斜坡与重心|Slope and CG',{slope:0},{slope:24},
 '只把倾角从 0° 调到 24°，对照重力线与外侧轮。|Change only tilt from 0° to 24°. Compare the gravity line with the outer wheel.',
 '余量从 +1.5 变到约 −0.06。重力线越过支承边界。|Margin goes from +1.5 to about −0.06. The line passes the edge.',
 '推车放在坡上，重力一直竖直向下。车体跟着坡转，重力线和车身的相对位置就变了。|Gravity stays vertical as the cart rotates with the slope. Its line moves relative to the base.',
 '截面中沿坡向下为正。重力线交点 p = x + h tan θ。与外侧轮的距离决定重力对该轮接地点的力矩方向。|Positive is downhill. The intercept is p = x + h tan θ. Its position relative to the outer contact sets the sign of the gravity moment.',
 '9.4　从使用或运输状态、附件位置和支承条件查起。示例角度与轮距仅为模型变量。|9.4 · Trace use or transport mode, accessory position and support conditions. Angles and track are model variables.',
 ['复盘图中车身没动，但余量变负。最先核对什么？|A frozen drawing shows a negative margin. Check what first?','车轮是否已开始转动|Whether a wheel has begun rolling','投影与轮接地点|Projection and contacts',1,'模型冻结在几何边界分析，不模拟实际翻倒。|The model freezes geometry before tipping.'],
 ['同一张截面图还缺什么？|What is missing from one section?','整车各方向支承与载荷配置|Whole support polygon and loads','再读一次倾角|The same angle again',0,'三维支承、多方向偏载及动态因素需另核。|Check the full footprint, offsets in other directions and dynamics.']),
 investigation('附件偏载|Accessory offset',{slope:12,shift:0},{shift:1.5},
 '保持高度、倾角和轮距不动，只将向坡下偏移改为 1.5。|Keep height, slope and track fixed. Change only offset to 1.5.',
 '投影平移 1.5，超出边界约 0.24。|Projection moves by 1.5, about 0.24 past the edge.',
 '附件从中间移到侧面，整机重心可能跟着偏移。总重量相同的两种配置，重心可以不同。|Moving a load sideways may shift the combined center even at equal total weight.',
 '多个部件的重心按质量加权。模型直接输入整机偏移 x，没有从外形或单个附件反推重心。|The combined center is mass-weighted. The model takes overall offset as input. Appearance alone cannot locate it.',
 '9.4、16.7　检查允许的附件组合及使用位置，区分单机和系统配置。|9.4 and 16.7 · Check allowed accessories and positions for both equipment and system.',
 ['附件等重，为什么余量仍可能变化？|Equal accessory mass, different margin. Why?','安装位置改变|Mount location changed','重量相等便能排除变化|Equal weight fixes margin',0,'质量相同可以有不同的力臂。|Equal mass can act at different lever arms.'],
 ['优先补哪项记录？|Which record helps most?','单独列出附件总质量|Total accessory mass only','配置清单与重心依据|Configuration and CG basis',1,'要将附件位置和质量分布对应到每种配置。|Match location and mass distribution to each configuration.']),
 investigation('支承边界|Support span',{slope:24,track:1.5},{track:3},
 '将轮距的一半从 1.5 增至 3，其他条件保持不变。|Raise half-track from 1.5 to 3 with no other changes.',
 '投影仍约为 2.06，支承边界向外移动，余量变为约 +0.94。|Projection stays near 2.06. The edge moves out and margin reaches about +0.94.',
 '移动轮接地点会改变可支承的范围，重力线可以留在原位。|The support boundary can move without moving the gravity line.',
 '在本二维模型中 m = b − ∣p∣。给定重心和坡度，增大 b 会等量增加几何余量。轮子离地或转向会改变实际支承范围。|In this section m = b − ∣p∣. At a fixed CG and slope, margin grows one-for-one with half-track. Swivel and lift-off may change real contacts.',
 '9.4　复核最不利配置下的实际接地点。静态截面未回答滑动、滚动和越障问题。|9.4 · Review real contact points in the relevant configuration. Sliding, rolling and obstacles remain open.',
 ['轮距改变时，哪一个量直接改变？|Wider track directly changes which quantity?','支承边界|Support edge','重心高度|CG height',0,'本模型将支承点与整机重心分开输入。|Contacts and CG are separate inputs.'],
 ['正余量能否排除滚动？|Does positive margin rule out rolling?','还需滚动与制动证据|Review rolling and braking','能，只有倾覆一种危险|Yes, tipping is the only hazard',0,'越过边界和沿坡移动涉及不同机制。|Tipping about an edge and motion along a slope differ.'])
])

teach('pinch',[
 '只合上前侧护罩，实际行程会缩短吗？|Will closing the front guard shorten travel?',
 '会缩短|Yes','仍是 75%|Still 75%',1,'护罩改变接近路线，位置限位才改变行程上界。|The guard changes access. A stop bounds travel.',
 '只将前侧护罩改为遮挡。|Cover the front approach only.',{guard:1},
 '前侧路线止于护罩，剩余间隙比仍为 25%。|The front approach ends at the guard. The gap remains 25%.'
],[
 investigation('请求与实际|Command vs travel',{travel:100},{stop:1},
 '保持请求行程 100%，只加入行程限位。|Keep the request at 100% and enable the stop.',
 '实际行程变为 65%，剩余间隙变为 35%。|Travel changes to 65%, leaving 35% of the original gap.',
 '控制器想走多远和机构实际能走多远，要分别看。|Requested travel and possible motion are different quantities.',
 '模型取实际行程为请求值与限位值中较小者。剩余间隙比等于 100% 减去实际行程比。|Travel is the smaller of request and stop bound. Remaining gap equals 100% minus travel.',
 '9.2　核查运动范围、停止方式和故障后的可达性。65% 仅为本例的机构假设。|9.2 · Review range, stopping behavior and access under faults. 65% is an example mechanism setting.',
 ['请求已到头，图上仍有间隙。先查什么？|Full request, residual gap. What first?','前方护罩的状态|Front guard state','机构限位|Travel stop',1,'请求可以大于受限行程。|Requested travel can exceed the limited motion.'],
 ['能用 35% 作为通用安全间隙吗？|Is 35% a general safe gap?','不能，缺实际尺寸和接近条件|No, dimensions and access are missing','能直接套用|Use it directly',0,'相对比例没有表示人体部位或暴露条件。|A ratio omits anatomy and exposure conditions.']),
 investigation('侧面接近|Side access',{guard:1,travel:75},{guard:0},
 '只将前侧护罩改为敞开，从侧面旋转观察短线与夹口。|Open only the front guard. Orbit to compare the approach and gap.',
 '前侧路线状态改变，实际行程和剩余间隙没有改变。|The front path changes while travel and residual gap stay fixed.',
 '护罩拦住一个方向，不代表每个方向都不可接近。|A cover can block one direction while others remain open.',
 '图中只相交检查一条前侧示意线。真实可达范围还依赖开口形状、接近角度、活动状态和人体尺寸。|Only one front approach is shown. Reach also depends on opening geometry, angles, motion and body dimensions.',
 '9.2、5.9　按可触及区域逐一核对。旋转视图只改变观察角度。|9.2 and 5.9 · Review accessible regions individually. Orbit changes only the view.',
 ['前方有护罩但侧向可能接近，缺什么？|Front guarded but side approach possible. What is missing?','其他方向的可达性分析|Access from other directions','最大行程的复测数据|Another maximum travel reading',0,'几何遮挡具有方向性。|Occlusion depends on direction.'],
 ['哪类图更有帮助？|Which drawing helps more?','多方向开口和运动包络|Openings and motion envelope','关闭位置的正面间隙|Front gap at full closure',0,'需要把开口和运动全程对照。|Compare access with the full motion envelope.']),
 investigation('限位失效情景|Stop unavailable',{travel:100,stop:1,guard:1},{stop:0},
 '保留前侧遮挡与 100% 请求，只将模型限位改为无。|Keep front cover and full request. Set only the virtual stop to absent.',
 '间隙从 35% 变为 0%，所示前方路线仍受阻。|Gap goes from 35% to zero. Front path remains blocked.',
 '一个措施丧失时，另一个措施可能还在，但作用对象不同。|A remaining control may serve a different purpose from a lost one.',
 '位置约束决定最小间隙，护罩控制接近。示例没有给两者设置共同失效原因。|The stop controls minimum gap. The guard controls access. No shared cause is assumed here.',
 '9.2、13.2　识别控制措施的依赖关系和一个故障的后果。故障选取依赖实物设计。|9.2 and 13.2 · Review control dependencies and consequences. Real fault selection depends on design.',
 ['限位不可用会直接改变哪一项？|Losing the stop directly changes what?','行程上界|Travel bound','护罩的形状|Guard shape',0,'这是两项独立的模型参数。|The two parameters are independent here.'],
 ['还留下什么问题？|What still needs review?','其他可达方向和共同原因|Other approaches and shared causes','已阻挡一面即可结束|Stop at a blocked front',0,'剩余措施需结合实际暴露范围复核。|The remaining measure needs exposure-specific review.'])
])
teach('support',[
 '载荷不变，悬伸变为 1.5 倍，端点挠度为多少？|With the same load at 1.5 times the reach, how much deflection?',
 '1.5 ×','3.375 ×',1,'小变形悬臂端载荷模型中，挠度与长度的三次方成正比。|Small-deflection cantilever theory gives a cubic dependence on reach.',
 '只将悬伸长度 L 调到 1.5 倍。|Change only reach L to 1.5×.',{span:1.5},'根部弯矩为 1.5 倍，端点挠度为 3.375 倍。|Moment is 1.5× and deflection is 3.375×.'
],[
 investigation('悬伸加长|Longer reach',{span:1},{span:1.5},
 '保持载荷和刚度为 1 倍，只把悬伸改到 1.5 倍。|Keep load and stiffness at 1× and extend to 1.5×.',
 '力臂增加一半，挠度却超过原来的三倍。|The lever arm grows by half but deflection more than triples.',
 '附件没有变重，移到更远处也会让支座受更大的弯矩。|An unchanged accessory farther from the support creates a larger root moment.',
 '理想悬臂受端部集中力时 M = FL，δ = FL³/(3EI)。E 是弹性模量，I 是截面二次矩。忽略梁自重。|For an ideal end load M = FL and δ = FL³/(3EI). E is elastic modulus, I second moment of area. Self-weight is omitted.',
 '9.8　复核最不利伸出位置和附件，追踪到连接件及支承系统。|9.8 · Review the critical reach and accessory combination through to joints and supports.',
 ['附件质量没变，挠度增大。首先比对什么？|Mass unchanged, deflection up. What first?','附件到支座的距离|Reach to the support','附件自身重力的变化|Change in accessory weight',0,'位置同时影响力矩和挠度。|Position changes moment and deflection.'],
 ['还能缺哪项实际证据？|Which real-world evidence may be missing?','支座与连接的实际约束|Real support and joint constraints','重复计算理想梁的挠度|Repeat the ideal beam calculation',0,'模型理想固支，实物连接可能转动或松动。|Real joints may rotate or loosen unlike a fixed end.']),
 investigation('挠度与强度|Stiffness vs strength',{force:2},{rigidity:2},
 '载荷保持 2 倍，只把抗弯刚度改为 2 倍。|Keep the 2× load and double only EI.',
 '挠度回到 1 倍，根部弯矩仍为 2 倍。|Deflection returns to 1×. Root moment remains 2×.',
 '弯得少可以来自刚度变大，不能直接据此推断根部载荷变小。|Less bending can come from higher stiffness even at the same root load.',
 '在静定悬臂中，根部弯矩由外力与力臂平衡决定。刚度进入变形关系，强度还需材料与截面应力信息。|For a statically determinate cantilever equilibrium sets root moment. Stiffness sets bending response. Strength needs stress and material data.',
 '9.8、15.3　把变形、承载和保护功能受损分开核对。|9.8 and 15.3 · Separate deflection, load capacity and effects on protective functions.',
 ['挠度回到基准就表示根部载荷也回到了基准吗？|Does baseline deflection imply baseline moment?','是|Yes','不能这样推断|No',1,'更大的 EI 抵消了载荷对挠度的影响。|Higher EI offsets load in the deflection equation.'],
 ['下一项证据是什么？|Which evidence next?','截面、材料及连接的承载依据|Section, material and joint capacity','只记挠度|Deflection alone',0,'强度不能从刚度单独得到。|Stiffness alone cannot establish strength.'])
])

teach('pressure',[
 '压差固定，直径变为一半，端面合力如何变？|At fixed Δp, what happens if diameter halves?',
 '变为四分之一|One quarter','变为一半|One half',0,'圆面积与直径平方成正比。|Circular area scales with the square of diameter.',
 '只将有效直径改为 0.5 倍。|Set only effective diameter to 0.5×.',{diameter:.5},'面积和合力都变为 0.25 倍。|Area and force both fall to 0.25×.'
],[
 investigation('有效面积|Effective area',{diameter:1},{diameter:1.5},
 '让压差保持 1 倍，只将直径改到 1.5 倍。|Keep Δp at 1×. Set diameter to 1.5×.',
 '面积与端面合力都变为 2.25 倍。|Area and net force both rise to 2.25×.',
 '压力表示单位面积上的力。更大的端面承受同样的压差，合力更大。|Pressure is force per area. The same pressure difference acts across a larger face.',
 '两侧均匀压力相减得到 Δp。对圆面积分得到 F = Δp·πD²/4。此式只描述端面合力。|Subtract uniform pressures and integrate over the circle to obtain F = Δp·πD²/4 for the end face.',
 '9.7　依据实际部件识别有效面积与载荷路径。端面模型未涉及容器壁应力。|9.7 · Identify actual effective area and load path. Vessel wall stress is outside this example.',
 ['表盘倍率不变，端盖受力增加，可能变了什么？|Same dial, more force. What changed?','有效面积|Effective area','资料齐全程度|File completeness',0,'直径变化使受压面积改变。|Diameter changes the loaded area.'],
 ['能由端面力求出整个容器能承受的压力吗？|Does end force establish vessel capacity?','直接换算即可|Convert directly','还缺结构、材料与连接资料|Need structure, material and joints',1,'合力只给出载荷的一部分。|The resultant covers one load only.']),
 investigation('连接能力|Joint capacity',{delta:2},{closure:1},
 '压差保持 2 倍，只把端盖连接资料改为已列出。|Keep Δp at 2×. Mark only the joint record as listed.',
 '合力仍为 2 倍，连接环的资料状态改变。|Force stays at 2× while the joint record changes.',
 '载荷由压差与几何决定，能承受多少则要看部件和连接。|Geometry and pressure set the applied load. Joint and component properties determine capacity.',
 '索引出现不会改变 F。即使知道总合力，连接间的载荷分配、疲劳与失效模式仍未知。|A file entry cannot change F. Load sharing, fatigue and failure modes remain unknown.',
 '9.7、4.8　检查记录是否对应实际配置、适用条件及寿命假设。|9.7 and 4.8 · Match records to configuration, conditions and life assumptions.',
 ['只有连接件资料的文件名，缺什么？|Only a joint file name is available. What is missing?','内容和适用条件|Content and scope','当前端面的合力读数|Current end force reading',0,'索引没有给出承载依据。|An index alone supplies no capacity evidence.'],
 ['优先复核哪个对应关系？|Which match matters?','外观相似即可|Appearance alone','部件版本、条件和评价依据|Part revision, conditions and evaluation',1,'型号与使用边界都需对应。|Part identity and conditions must align.'])
])
teach('sound',[
 '自由场中距离从 1.5 增至 3，直达声强是多少？|In free field, what happens when distance doubles from 1.5 to 3?',
 '原来的一半|Half','原来的四分之一|A quarter',1,'球面面积扩大到四倍。|The spherical area quadruples.',
 '只把距离倍率调到 3。|Change only the distance ratio to 3.',{distance:3},'直达声强从约 0.444 倍降至 0.111 倍。|Direct intensity falls from about 0.444× to 0.111×.'
],[
 investigation('远近位置|Distance',{distance:1},{distance:2},
 '自由场中只将距离倍率从 1 改到 2。|In free field change only distance from 1× to 2×.',
 '直达声强从 1 倍降到 0.25 倍。|Direct intensity falls from 1× to 0.25×.',
 '同一份声功率分给更大的球面，单位面积分得更少。|Fixed sound power spreads across an expanding sphere.',
 '理想点源均匀辐射时 I = W/(4πr²)。这里计算声强，未将其转换为声压级或主观响度。|Uniform radiation from a point gives I = W/(4πr²). Sound pressure level and perceived loudness are not calculated.',
 '9.6　区分声能和振动，复核距离、方向与实际环境。|9.6 · Distinguish sound from vibration. Review distance, direction and environment.',
 ['同一功率出现两种声强，先查什么？|Two intensities at the same power. Check what?','观察距离|Observation distance','接收点的主观听感|Perceived loudness',0,'距离改变球面面积。|Distance changes the area.'],
 ['声强缩小到四分之一，能断言听感也相同倍率吗？|Does perceived loudness fall to one quarter too?','不能，听感另有条件|No, perception differs','能|Yes',0,'感知还涉及频谱和听觉特性。|Perception depends on spectrum and hearing.']),
 investigation('反射路径|Reflection',{distance:2},{wall:1},
 '保持位置和声功率不变，只加入反射面。|Keep position and power fixed. Add the reflector.',
 '直达项仍为 0.25 倍，总声场改为尚未知。|Direct intensity stays at 0.25×. Total field is unresolved.',
 '墙面让声音有机会绕另一条路到达同一点。|Reflected sound can reach a point along another path.',
 '多路声压叠加依赖相对相位和反射系数。直达声强公式没有描述反射与房间效应。|Pressure superposition depends on relative phase and reflection coefficient. The direct term omits room effects.',
 '9.6　核对真实位置、周围反射条件与测量语境，不能把模型倍率当作限值。|9.6 · Review real locations, surroundings and measurement context. Ratios here are illustrative.',
 ['加入墙面后，哪个量失去确定性？|Adding a wall leaves which quantity unresolved?','直达距离|Direct distance','总声场|Total field',1,'新增路径的强度和相位没有输入。|Reflected amplitude and phase are unknown.'],
 ['实际记录需补什么？|Which record is needed?','只记录声源的型号|Source model only','环境和观察位置|Environment and observation position',1,'声场与使用环境有关。|A sound field depends on its surroundings.'])
])

teach('impact',[
 '从静止下落，时间过半，初始势能有多少已变为动能？|Halfway through a fall from rest, what fraction has become kinetic energy?',
 '四分之一|One quarter','一半|One half',0,'位移与经过时间的平方成正比。|Distance from rest grows with time squared.',
 '观察当前两柱，只将时间进度从 50% 改为 100%。|Inspect both bars and change only time from 50% to 100%.',{elapsed:100},'动能从 0.375 增至 1.5，势能降为零，刚好到达接触点。|Kinetic energy grows from 0.375 to 1.5 while potential reaches zero at contact.'
],[
 investigation('质量与能量|Mass and energy',{elapsed:100,drop:1},{mass:2},
 '在接触时刻，只将质量调为 2 倍。|At contact change only mass to 2×.',
 '接触前动能变为 2 倍，初始高度没有变化。|Energy at contact doubles at the same starting height.',
 '同样落差，质量更大的物体具有更多重力势能。|With equal height, the heavier object starts with more gravitational energy.',
 '忽略空气阻力，从静止落下时 v² = 2gh，接触前 Ek = mv²/2 = mgh。速度与质量无关，动能与质量成正比。|Ignoring air resistance, v² = 2gh and Ek = mv²/2 = mgh. Speed is independent of mass, energy scales with it.',
 '15.3　查适用结构与机械强度评价。模型倍率、接触点和画面均不定义试验条件。|15.3 · Review applicable construction and strength evidence. Ratios and geometry do not define test conditions.',
 ['同一落差下，增加质量会首先增加哪一项？|At equal height, increasing mass increases which quantity?','重力加速度|Gravitational acceleration','接触前动能|Pre-contact energy',1,'g 在本模型中固定。|Gravity is fixed here.'],
 ['能量翻倍能否推出峰值力翻倍？|Does twice the energy imply twice the peak force?','还缺变形和减速过程|Need deformation and deceleration','可以|Yes',0,'能量没有给出力随位移或时间的分布。|Energy alone supplies no force history.']),
 investigation('同能量不同位置|Location matters',{elapsed:100},{side:1},
 '保持接触时刻和质量、落差不变，改为近边缘。|At contact keep mass and height fixed. Select near-edge contact.',
 '两柱不变，参考触点移到了不同的外壳区域。|Energy bars are unchanged. The marker meets a different region of the case.',
 '同一外壳中，筋位、转角和面板对载荷的响应可能不同。|A rib, corner and broad panel can respond differently.',
 '能量约束整体做功，局部接触面积、刚度、支撑路径会影响应力分布。模型没有材料本构和碰撞求解器。|Energy constrains total work. Local contact, stiffness and load paths influence stress. No material or impact solver is used.',
 '15.3、8.5　按适用性追踪机械应力后防护和隔离状态。外观不是全部证据。|15.3 and 8.5 · Trace relevant protection and separation after mechanical stress beyond visible appearance.',
 ['能量读数一样，为什么要区分位置？|Same energy. Why distinguish location?','局部载荷路径不同|Different local load paths','不同位置的重力加速度不同|Different gravity by location',0,'结构会改变局部响应。|Structure changes the local response.'],
 ['受力后应追到哪一级？|What should review follow?','可能受影响的防护与功能|Affected protections and functions','仅看是否出现可见凹痕|Visible dents alone',0,'内部保持或隔离也可能受影响。|Internal retention or separation could be affected.'])
])
teach('wiring',[
 '初始余量为 1，位移需求增至 1.25 且没有约束，会怎样？|Initial gap 1, motion demand 1.25, no restraint. What happens?',
 '间隔仍为 1|Gap remains 1','出现接触|Contact',1,'位移需求超过初始机械余量。|Motion demand exceeds initial clearance.',
 '只把向下位移需求调到 1.25。|Set only downward demand to 1.25.',{motion:1.25},'剩余机械间隔为零，模型停止在接触位置。|Mechanical gap is zero. Motion stops at contact.'
],[
 investigation('位移包络|Motion envelope',{motion:1.5},{clip:1},
 '保持位移需求为 1.5，只让模型计入位置约束。|Keep motion demand at 1.5. Include only the modeled restraint.',
 '位移上界变为 0.35，余量从 0 恢复到 0.65。|Motion is bounded at 0.35 and the gap grows from zero to 0.65.',
 '装配图只显示一瞬间。要比较线束可能到达的位置和附近边缘。|An assembly drawing is a snapshot. Compare the possible cable positions with nearby edges.',
 '受约束位移取请求与限位的较小值，实际间隔最低为零。示例忽略变形、松弛和公差累积。|Constrained movement is the smaller of demand and bound. Gap is clipped at zero. Deformation, slack and tolerances are omitted.',
 '8.10、15.4　查线束保持、相邻部件和运动范围。这里的机械间隔不能替代 8.9 的几何审查。|8.10 and 15.4 · Review retention, neighbors and movement. Mechanical gap does not replace the 8.9 geometry review.',
 ['静态图有余量，运动时仍可能接触。遗漏了什么？|Static clearance yet possible contact. What was missed?','位移范围|Motion envelope','静止时的导体内阻|Conductor resistance at rest',0,'静态位置不能覆盖极端位移。|One position misses extreme motion.'],
 ['约束有效还要复核哪项？|Which evidence supports retention?','公差、保持和长期状态|Tolerance, retention and ageing','仅看设计代号|Design code alone',0,'位置假设需有全寿命依据。|Position assumptions need life-cycle support.']),
 investigation('接触与磨耗|Contact and wear',{motion:1.25},{liner:1},
 '保持接触位置不动，只将裸边切换为有护边。|Keep contact geometry fixed and select a lined edge.',
 '仍然接触，界面由裸边变成护边。|Contact remains but now occurs at the liner.',
 '换接触材料和彻底避免接触，是两个不同假设。|Changing the contacting material and avoiding contact address different questions.',
 '等厚替换保持边缘位置。磨耗还依赖法向力、相对滑移、材料搭配和循环历史，图中没有这些变量。|Equal thickness preserves location. Wear depends on normal force, sliding, material pair and cycle history outside the model.',
 '8.10、8.8　追踪磨损是否可能影响绝缘和防护功能。接触本身无法证明绝缘失效。|8.10 and 8.8 · Trace possible wear to insulation and protective functions. Contact alone cannot prove failure.',
 ['换了护边，为什么零间隔没有变？|Why does zero gap persist with lining?','边界位置未变|Boundary stays put','护边自动增大了位移|Lining increased motion',0,'护边在此按等厚替换。|The liner replaces equal thickness.'],
 ['哪项证据能继续排查？|Which evidence advances the review?','界面材料、磨损与保持记录|Interface, wear and retention records','装配当天的间距读数|Initial gap at assembly',0,'要结合材料及运动历史判断。|Consider both materials and motion history.'])
])

teach('heat',[
 '只把环境温度从 24 °C 改为 30 °C，同一时刻的温升如何变？|Change only ambient from 24 °C to 30 °C. What happens to rise at the same time?',
 '温升增加 6 K|Rise increases by 6 K','温升保持不变|Rise unchanged',1,'本模型热阻、功率均固定，每次都从各自环境温度开始。|Power and resistance are fixed. Both runs start at their own ambient.',
 '只将环境温度设为 30 °C，保持 10 min。|Set only ambient to 30 °C and keep 10 min.',{ambient:30},'温升仍约 11.0 K，表面从 35.0 升至 41.0 °C。|Rise stays near 11.0 K. Surface changes from 35.0 to 41.0 °C.'
],[
 investigation('环境与温升|Ambient vs rise',{ambient:24},{ambient:35},
 '只把环境温度改为 35 °C，比较两行读数和曲线。|Set only ambient to 35 °C. Compare the two readings and curve.',
 '温升仍为 11.0 K，表面约 46.0 °C。蓝色曲线没有移动。|Rise remains 11.0 K and surface reaches about 46.0 °C. The blue curve stays fixed.',
 '温升描述比环境热多少，表面温度描述这个表面有多热。比较两台机器时要先找各自的环境记录。|Rise describes how far a surface sits above ambient. Absolute temperature describes the surface itself. Compare both ambient records.',
 'ΔT = T表面 − T环境。温差 1 K 与摄氏差值 1 °C 大小相同。这里 P、R、C 固定，初始温度等于各次环境温度。|ΔT = Tsurface − Tambient. A 1 K difference equals a 1 °C difference. P, R and C stay fixed and each run starts at ambient.',
 '11.1、5.3　复核对象、部位、接触时长、环境及工作状态。示例读数不能直接对应任何温度限值。|11.1 and 5.3 · Review person, part, duration, ambient and operating state. These readings carry no standard limit.',
 ['两次表面相差 11 °C，温升相同。先比什么？|Surface differs by 11 °C at equal rise. Compare what?','环境温度|Ambient','热阻上升的比例|Ratio of thermal resistance change',0,'表面温度由环境和温升共同决定。|Ambient and rise jointly set surface temperature.'],
 ['同一温升就能判断接触后果相同吗？|Does equal rise establish equal contact consequences?','还需绝对温度、材料和时长|Need temperature, material and time','可以|Yes',0,'热传递与接触条件有关。|Heat transfer depends on contact conditions.']),
 investigation('散热变弱|Reduced cooling',{vent:0},{vent:1},
 '只将等效散热切到较弱，保留 6 W 和 10 min。|Change only cooling to weak, keeping 6 W and 10 min.',
 '稳态温升从 12 K 增至 24 K，10 min 时温升约 17.1 K。|Steady rise grows from 12 K to 24 K. At 10 min it is about 17.1 K.',
 '热量更难离开时，表面会更热。达到最终温升相同比例所花的时间也会增加。|Heat has more difficulty escaping. The surface warms more and takes longer to reach the same fraction of its final rise.',
 '热平衡 C·dΔT/dt = P − ΔT/R。稳态时 ΔT∞ = PR。热阻从 2 变为 4 K/W，时间常数 RC 从 4 变为 8 min。|Energy balance gives C·dΔT/dt = P − ΔT/R and ΔT∞ = PR. R changes from 2 to 4 K/W, so RC goes from 4 to 8 min.',
 '11.1、13　散热变化可以来自配置或故障假设。是否属于应考察的故障，取决于具体结构与适用条款。|11.1 and 13 · Reduced cooling may represent a configuration or a fault assumption. Applicability depends on the design.',
 ['功率相同，橙线升高。哪项参数增大？|Same power but higher orange line. Which parameter increased?','热阻 R|Thermal resistance','只有热容 C|Heat capacity alone',0,'稳态温升由 PR 决定，C 影响过程。|PR determines equilibrium and C affects the transient.'],
 ['换了外壳，先补什么资料？|A new housing is introduced. What first?','只看风扇外观|Fan appearance only','散热结构、负载与测点对应关系|Cooling, load and observation locations',1,'局部热点可能随结构改变。|Local hot spots may shift.']),
 investigation('何时算稳定|Approach to equilibrium',{minutes:0},{minutes:4},
 '基准散热下，只将经过时间调到 4 min。|With baseline cooling, change only elapsed time to 4 min.',
 '一个时间常数后为 7.6 K，约占稳态 12 K 的 63%。|After one time constant, rise is 7.6 K, about 63% of the 12 K equilibrium.',
 '升温开始时散热很少，曲线较陡。越接近热平衡，温度变化就越慢。|At first little heat escapes and the slope is steep. Warming slows near equilibrium.',
 'ΔT(t) = PR(1 − exp(−t/RC))。一个时间常数达到 1 − exp(−1)，并未到稳态。曲线显示的是模型时间。|ΔT(t) = PR(1 − exp(−t/RC)). One time constant reaches 1 − exp(−1), short of equilibrium. The clock is simulated.',
 '11.1　查实际工作周期、热稳定依据和温度记录。示例时长不定义标准的观察时间。|11.1 · Review duty cycle, stabilization evidence and temperature history. Model minutes do not set a test duration.',
 ['只记录早期读数，可能漏掉什么？|What could an early reading miss?','后续继续升温|Further warming','已知环境值|The known ambient value',0,'早期斜率非零。|Temperature is still changing.'],
 ['能把一个时间常数当作标准稳定判据吗？|Can one time constant serve as a standard criterion?','需查适用定义和温度历程|Review applicable criteria and history','可以直接沿用|Use it directly',0,'模型特征时间只说明响应快慢。|The time constant describes response speed only.']),
 investigation('热源与测点|Heat input',{watts:6},{watts:12},
 '只将等效发热功率改为 12 W，保持基准散热和 10 min。|Raise only heat input to 12 W at baseline cooling and 10 min.',
 '10 min 的温升从 11.0 K 增至 22.0 K，时间常数仍为 4 min。|At 10 min rise doubles from 11.0 K to 22.0 K. The time constant stays at 4 min.',
 '设备从电源取到的功率只有一部分会在所关注的部位变成热。要追问热从哪里来，又往哪里走。|Only part of input power may heat the observed part. Identify where heat originates and where it escapes.',
 '这里 P 是进入单节点的等效热功率。固定 R、C 时，任一时刻温升与 P 成正比。真实多节点结构还可能有热延迟。|P is heat input to one node. At fixed R and C, rise is proportional to P at each instant. Multiple nodes can introduce delays.',
 '11.1、4.11　区分输入信息与具体部位发热。用配置、运行模式和测点记录建立对应关系。|11.1 and 4.11 · Distinguish electrical input from local heat. Map configuration, operation and temperatures.',
 ['输入功率能直接填入局部发热模型吗？|Can rated input directly substitute for local heat?','总是可以|Always','要先弄清能量分配|First identify heat allocation',1,'机械输出、外送能量与分散损耗都会影响局部发热。|External output and distributed losses affect local heating.'],
 ['面板温度能代表所有内部部件吗？|Does a panel reading cover every internal part?','同一台机器就能代表|One device means one temperature','还要核对不同测点|Review other locations',1,'单节点没有保留空间温差。|One node cannot capture spatial gradients.'])
])

teach('ingress',[
 '在开口、无导流的情景中，去掉模型承液盘，终点在哪里？|With an open seam and no deflector, where does the modeled route end without a tray?',
 '板区|Board','上盖|Lid',0,'这条路径先经接缝，再经过原来的承接位置。|This path traverses the seam and the previous collection point.',
 '保持上盖有开口且无导流，只把内部承接改为无。|Keep seam open and no deflector. Set collection to absent.',{tray:0},'路径从盘内延伸到板区，未估算进液量。|The path extends to the board. No volume is estimated.'
],[
 investigation('先到哪一层|First interception',{tray:0},{lip:1},
 '在无承液盘的场景中，只加入向外导流。|In the scene without a tray, change only to outward deflection.',
 '终点从板区移到外侧，接缝依旧存在。|The path now ends outside. The seam remains.',
 '相同开口遇到不同的上游导流结构，液体可能先到达不同位置。|An upstream feature can divert liquid before it reaches the same opening.',
 '模型依次检查接缝、导流和承接。它只判断一条路径到达哪里，没有求流速、铺展或反弹。|The model evaluates seam, deflection and collection for one route. It omits velocity, spreading and splash.',
 '11.6　区分溢流、泼洒、泄漏和进入等情景，分别找敏感区域与后果。|11.6 · Distinguish overflow, spillage, leaks and ingress. Identify vulnerable zones for each.',
 ['开口没变，路径却改变了。先找哪项差异？|Same opening, different route. Compare what?','上游导流结构|Upstream deflector','板上器件材料|Board component material',0,'液体可以在到达内部前被引向别处。|Deflection changes the upstream route.'],
 ['本路径未到板区，是否能确定 IP 等级？|Does this dry path establish an IP rating?','可以|Yes','另需对应的外壳防护证据|Need applicable ingress evidence',1,'图中没有覆盖对应的分类和试验条件。|Classification and exposure conditions are absent.']),
 investigation('承接与密封|Collection vs seal',{entry:1,tray:1},{entry:0},
 '保留承液盘，只将上盖接缝改为封闭。|Keep the tray. Change only the seam to closed.',
 '两次都未到板区，但终点由承液盘变成了上盖。|Neither route reaches the board. The endpoint changes from tray to lid.',
 '被盘接住说明液体已经进入内部。停在上盖则是更早的一次拦截。|Collection in a tray implies entry already happened. A lid intercepts earlier.',
 '“未到板区”会合并多个状态。还要区分内部积液、溢出、毛细作用及密封老化，这些未进入路径模型。|One board outcome hides several states. Pooling, overflow, capillary action and seal ageing remain outside this model.',
 '11.6、6.3　按实物边界与标称配置查防进入记录，另评估液体引发的其他风险。|11.6 and 6.3 · Review ingress evidence for actual boundaries and configurations and trace secondary hazards.',
 ['板区观察相同，如何区分机制？|Same board result. What distinguishes the mechanism?','记录首次拦截位置|Record first interception','只记录板区|Log only board',0,'终点能区分内部承接与上盖阻断。|The endpoint distinguishes internal collection from a blocked seam.'],
 ['如果靠承液盘，还缺哪类证据？|If collection is relied on, what remains?','上盖接缝宽度一项|Only the lid seam width','容量、积液及后续路径|Capacity, pooling and further paths',1,'单条路径没有模拟积累和溢出。|One route does not model accumulation.'])
])
teach('enclosure',[
 '材料记录从缺失改为列出，直线路径会改变吗？|Does listing the material record change the geometric line?',
 '会被阻断|It blocks the line','不会|No',1,'资料状态不改变开口或挡片。|Evidence status does not modify the opening or baffle.',
 '只把材料记录切换到已列出。|Set only material record to listed.',{material:1},'直线仍到达相邻区域。|The line still reaches the neighboring region.'
],[
 investigation('开口与挡片|Opening and baffle',{opening:1,baffle:0},{baffle:1},
 '保持开口敞开，只设为有局部挡片。|Keep the opening clear. Add only a baffle.',
 '所选直线的终点由相邻区域变为挡片。|The selected line now ends at the baffle.',
 '挡片能改变一个方向的几何连通性。热气、熔滴和火焰可能遵循不同路径。|A baffle changes one line of sight. Hot gases, molten material and flame can follow different paths.',
 '这里只求直线遇到的首个障碍。热传导、对流、辐射和燃烧反应都没有被计算。|Only the first obstruction is identified. Conduction, convection, radiation and combustion are omitted.',
 '11.2、11.3　区分预防起火与防火外壳的结构审查，先查适用性和实际开口布局。|11.2 and 11.3 · Distinguish ignition prevention and enclosure construction. Review applicability and openings.',
 ['直线路径被挡，可以支持哪一项描述？|A line is blocked. Which statement is supported?','所有热传播都停止|All heat transfer stops','这一方向被遮挡|This direction is blocked',1,'模型仅有一条几何射线。|The model includes one ray.'],
 ['还应检查哪些资料？|What other evidence matters?','其他通道、材料与故障情景|Other paths, materials and faults','仅看挡片投影面积|Projected baffle area alone',0,'完整审查需结合多种机制。|Multiple mechanisms need separate review.']),
 investigation('材料追溯|Material identity',{opening:0},{material:1},
 '保持开口封闭，只将材料记录设为已列出。|Keep the opening closed. Change only the material record to listed.',
 '终点仍是外壳，记录状态改变。|The line still ends at the wall. Record status changes.',
 '拿到一份材料文件后，还要确认文件描述的等级、规格和零件与实物相符。|After finding a material file, match grade, construction and part identity.',
 '同名材料的厚度、配方和安装位置可能不同。资料索引不会计算着火或蔓延。|Thickness, formulation and placement can differ under similar names. A record index does not predict ignition or spread.',
 '11.2、11.3、4.8　把材料用途及适用条件与整机结构逐项对应。|11.2, 11.3 and 4.8 · Match material use and conditions to the assembled design.',
 ['同名材料有不同厚度记录，先做什么？|Same material name, different thickness records. What first?','默认等效|Assume equivalent','匹配实物和资料范围|Match the actual part and scope',1,'证据有其适用边界。|Evidence has a defined scope.'],
 ['几何封闭且文件已列出后，如何记录？|Closed line and file listed. How should this be recorded?','记录两个观察并保留待核项|Log both observations and open issues','给出整机防火结论|Declare containment',0,'几何与资料索引尚不足以评价防火性能。|Geometry and a file listing cannot establish fire performance.'])
])
