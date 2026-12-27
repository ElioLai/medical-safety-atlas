// Logical information flow only. Never connect to equipment or a network.
function consoleUnit(p,x,z,label,action,color='#9aede2',powered=true,w=2.55){
 const {c,box,disc,pin}=p
 const f=bodyCase(p,x,2.24,z,w,2.18,1.1,action)
 box([x,.49,z],[w*.78,.36,1.56],c.trim,.15,action)
 disc([x,.93,z],.21,.64,c.steel,action,undefined,p.metal)
 bluePanel(p,x,2.50,f,w-.58,1.03,powered?label:'',action,color)
 for(let j=0;j<3;j++)box([x-w*.34+j*.236,1.59,f],[.164,.10,.102],j===0&&powered?c.cyan:c.trim,.037,action)
 disc([x+w*.29,1.62,f+.07],.193,.17,c.dark,action,p.front)
 disc([x+w*.29,1.62,f+.168],.132,.061,powered?c.blue:c.trim,action,p.front)
 return f
}
function pemsData(s){
 const age=s.dropout?s.cycles:0
 return {age,source:40+4*s.cycles,last:40+4*(s.cycles-age),flagged:age>0&&!!s.fresh}
}
function pemsScene(p,s){
 const {c,box,disc,mark,pin,route}=p
 const {age,source,last,flagged}=pemsData(s)
 const a=change('cycles'),b=change('dropout'),e=change('fresh'),f=change('revision')
 p.plinth(9.86,4.55,'PEMS   /   DATA')
 consoleUnit(p,-3.11,-.09,'S  '+source,a)
 const front=consoleUnit(p,3.11,-.09,flagged?'OLD  '+last:'D  '+last,e,flagged?'#ffc178':'#9aede2')
 p.board(0,.64,0,2.76,2.61,f)
 p.chip(0,.72,.24,1.12,1.14,f,s.revision?c.blue:c.dark)
 mark([0,1,.19],[.87,.51],s.revision?'R2':'R1','#fff',p.top,f)
 for(let j=0;j<4;j++)box([-.86+j*.56,.85,-.79],[.27,.24,.37],c.trim,.04,f)
 for(let j=0;j<5;j++){
  const incoming=j<s.cycles
  const col=incoming?(age?c.danger:c.mint):c.case
  const x=-1.23+j*.6
  box([x,2.38,0],[.42,.62,.31],col,.07,b)
  mark([x,2.37,.164],[.28,.41],String(j+1),incoming?'#fff':c.trim,undefined,b)
 }
 route([[-1.84,2.39,0],[-1.53,2.39,0]],blue)
 if(!age)route([[1.44,2.39,0],[1.86,2.39,0]],green)
 else route([[.99,1.59,0],[1.76,1.59,0],[1.76,2.06,0]],c.danger,true)
 if(flagged)box([3.13,1.76,front+.064],[.78,.136,.067],c.gold,.051,e)
 pin([-3.21,2.42,.59],'源数据|Samples',a,true)
 pin([3.28,2.41,.55],'旧值标记|Age flag',e,true,flagged)
 pin([-1.23,2.54,.17],'数据链路|Data link',b,false,!s.dropout)
 pin([.29,.98,.54],'程序版本|Revision',f,false,!!s.revision)
 return [0,1.69,0]
}
add({
 key:'pems',title:'可编程系统与过期数据|PEMS and stale data',clause:'14',short:'过期数据|PEMS',control:'数据时序|Data age',
 question:'显示值还在，能确认数据仍在更新吗？|Does a visible number mean data are still arriving?',
 intro:'PEMS 指可编程医用电气系统。左屏每个周期加 4，右屏保留最新到达的样本。R1 有验证记录，假设 R2 的影响分析尚未完成。|PEMS means programmable electrical medical system. The source rises by four per tick. The right display holds the last arrival. Only R1 has a sample verification record.',
 hint:'点数据链路模拟从初始时刻丢失后续样本，点右屏标记旧值，点芯片换版本。|Tap the link to drop all updates after the initial sample, right screen for the stale flag and chip for revision.',
 fields:[dial('cycles','经过的周期|Elapsed ticks',1,5,1,3,'',[1,3,5]),choice('dropout','后续样本|New samples',['到达|Arrive','丢失|Lost'],1),choice('fresh','旧值标记|Stale flag',['不显示|Hidden','显示|Shown']),choice('revision','程序版本|Revision',['R1','R2'])],
 draw:pemsScene,view:{yaw:.22,pitch:.40},
 result(s){
  const d=pemsData(s)
  return {rows:[['源 / 显示|Source / display',d.source+' / '+d.last],['数据年龄|Age',d.age+' '+t('周期|ticks')],['版本资料|Revision record',s.revision?'R2 待核|Review R2':'R1 已列出|R1 listed']],note:'纯数字样本，无临床含义。标记仅代表一种设计假设。|Abstract samples only. A stale flag is one design assumption.',
   legend:'方块对应采样周期。橙色表示新数据未到达。|Tiles track sample ticks. Orange means updates did not arrive.',
   effect:s.revision?'界面行为可能与 R1 相同。还需追踪 R2 的变更、受影响功能和回归证据。|R2 can look identical to R1. Trace changes, affected functions and regression evidence.':d.flagged?'右屏保留了旧值，并给出 OLD 提示。能否被正确理解，需要另查使用情景。|The screen labels a held value OLD. Review whether users can recognize it.':d.age?'右屏停留在初始样本，数值仍像有效数据。分开检查数据年龄和显示策略。|The initial value looks plausible after updates stop. Review data age and presentation separately.':'本周期样本已到达，两屏一致。还要分析中断与恢复时的行为。|Both screens agree for this tick. Investigate loss and recovery separately.'}
 }
})

function systemData(s){
 const host=!!s.supply||!!s.reserve
 const accessory=!!s.supply||!!s.separate
 const shared=host&&accessory&&!!s.link
 return {host,accessory,shared}
}
function systemScene(p,s){
 const {c,disc,box,route,pin,mark}=p
 const {host,accessory,shared}=systemData(s),a=change('supply'),b=change('reserve'),e=change('separate'),f=change('link')
 p.plinth(9.47,4.99,'ME   /   SYSTEM')
 consoleUnit(p,-2.56,-.44,shared?'A + B':'A',b,'#9aede2',host,2.85)
 consoleUnit(p,2.56,-.44,'B',e,'#9aede2',accessory)
 const battery=(x,label,action,on)=>{
  box([x,.73,1.17],[1.65,.9,1.09],on?c.teal:c.case,.097,action)
  for(const j of [-1,1])box([x+j*.58,1.24,1.17],[.25,.13,.28],c.steel,.036,action)
  mark([x,.73,1.726],[1.31,.45],label,on?'#fff':c.dark,undefined,action)
 }
 battery(-2.65,'A · AUX',b,s.reserve)
 battery(2.65,'B · AUX',e,s.separate)
 const z=bodyCase(p,0,.99,1.04,2.40,1.42,1.78,a)
 bluePanel(p,0,1.03,z,1.78,.69,s.supply?'BUS':'—',a)
 for(let k of [-1,1]){
  const aux=k<0?s.reserve:s.separate
  if(k<0||!s.separate)route([[k*.88,1.63,1.09],[k*1.58,1.63,.6],[k*2.03,1.39,-.05]],s.supply?blue:c.trim,!s.supply)
  if(aux)route([[k*2.64,1.21,1.19],[k*2.64,1.55,.65],[k*2.64,1.73,.17]],green,true)
 }
 box([0,2.56,-.49],[1.35,.61,.76],s.link?c.dark:c.case,.105,f)
 mark([0,2.55,-.098],[1.12,.37],s.link?'DATA':'—',s.link?'#bdf3ff':c.trim,undefined,f)
 for(const k of [-1,1])route([[k*1.38,2.5,-.4],[k*.67,2.5,-.4]],shared?green:c.trim,!shared)
 pin([-2.68,2.38,.24],'主机备用|Host reserve',b,true,!!s.reserve)
 pin([2.63,2.32,.18],'附件独立源|Own source',e,true,!!s.separate)
 pin([0,1,1.98],'共同电源|Supply',a,false,!!s.supply)
 pin([.43,2.51,-.08],'信息链|Link',f,false,shared)
 return [0,1.73,.24]
}
add({
 key:'system',title:'医用电气系统与供电中断|ME system and loss of supply',clause:'11.8 · 16',short:'系统联动|ME system',control:'系统依赖|Dependencies',
 question:'主机还有显示，组合功能一定还在吗？|If the host display is on, is the combined function available?',
 intro:'主机 A 和附件 B 通过信息通道组成一个虚拟系统。组合功能依赖两端可用和数据到达。这里只考察逻辑可用性。|Host A and accessory B form a virtual system. Combined operation requires both endpoints and their data link.',
 hint:'点 BUS 改变共同电源状态。点 A、B 各自切换供电假设，点 DATA 观察链路影响。|Tap BUS for supply state, A and B for their supply assumptions, or DATA for link availability.',
 fields:[choice('supply','共同电源|Common supply',['中断|Lost','可用|Present'],1),choice('reserve','主机 A 备用源|Host reserve',['无|None','有|Available'],1),choice('separate','附件 B 供电|B supply',['共同源|Common','独立可用|Independent']),choice('link','信息链路|Data link',['中断|Down','可用|Ready'],1)],
 draw:systemScene,view:{yaw:.21,pitch:.38},
 result(s){
  const d=systemData(s)
  return {rows:[['端点状态|Endpoints',(d.host?'A ✓':'A –')+'　'+(d.accessory?'B ✓':'B –')],['组合功能|Combined function',d.shared?'可用|Available':'缺少条件|Unavailable']],note:'仅表示模型逻辑，未计续航、切换时间、复位或接口防护。|Logic only. No runtime, switchover, reset or interface protection model.',
   legend:'蓝线为共同源，绿虚线为独立或备用源。中间为数据链。|Blue common source, dashed teal auxiliary source and central data link.',
   effect:d.shared?'两端和信息链同时可用。恢复顺序、数据有效性及基本性能仍需另证。|Both endpoints and the link are available. Review recovery, data validity and essential performance.':!d.host?'主机不可用，即使附件保持运转，组合功能仍中断。|Host unavailable. The accessory alone cannot provide the combined function.':!d.accessory?'主机仍在运行，附件已停。只看主机屏幕会漏掉系统层面的影响。|The host still runs but B is unavailable. Looking only at the host misses system consequences.':'两端有供电，信息链却中断。单机状态没有覆盖组合功能。|Both units are powered but the data link is down. Unit status alone misses the combined function.'}
 }
})


function inductionData(s){
 const projection=s.angle===90?0:s.area*Math.cos(rd(s.angle))
 return {projection,voltage:projection*s.rate}
}
function inductionScene(p,s){
 const {c,ring,disc,box,route,pin,mark,metal}=p
 const axis=[0,0,Math.PI/2],ax=change('angle'),ar=change('area'),af=change('rate')
 const {voltage}=inductionData(s),a=rd(s.angle),r=1.10*Math.sqrt(s.area),x=-.88,h=2.36
 p.plinth(10.2,5.61,'FLUX   /   EMF')
 box([-4.02,2.08,-.2],[.81,3.61,3.37],c.case,.13,af)
 for(let k=-1;k<=1;k++){
  disc([-3.54,h+.97*k,-.12],.43,.21,c.dark,af,axis)
  ring([-3.4,h+.97*k,-.12],.38,.044,c.cyan,af,[0,Math.PI/2,0])
  route([[-3.45,h+.97*k,0],[1.12,h+.97*k,0]],blue,true)
 }
 bluePanel(p,-4.02,2.14,1.51,.68,.77,'B',af)
 const loop=i=>[x-Math.sin(a)*r*Math.sin(i),h+Math.cos(a)*r*Math.sin(i),Math.cos(i)*r]
 const pts=Array.from({length:49},(_,i)=>loop(i*Math.PI/24))
 p.cable(pts,.089,c.copper,ar,metal)
 disc([x,h,0],r,.012,c.cyan,ar,[0,0,a-Math.PI/2],{opacity:.14})
 for(let k of [-1,1]){
  box([x,1.32,2.01*k],[.27,2.14,.28],c.steel,.06,ax)
  disc([x,h,k*(2+r)/2],.107,2.05-r,c.dark,ax,p.front)
  disc([x,h,k*2.1],.29,.37,c.trim,ax,p.front,metal)
 }
 dialKnob(p,x,h,2.33,.37,Math.PI/2-a,ax)
 route([[x,h,0],[x+1.62*Math.cos(a),h+1.62*Math.sin(a),0]],green)
 const z=bodyCase(p,3.16,1.74,-.16,2.76,2.85,2.27,af)
 bluePanel(p,3.16,2.54,z,2.21,.75,'E  '+voltage.toFixed(2),af)
 for(let j=0;j<9;j++){
  const bh=.15+.25*Math.min(4,voltage)*Math.abs(Math.sin(j*Math.PI*s.rate/5+.23))
  box([2.22+j*.23,1.26,z+.04],[.153,bh,.08],c.teal,.03,af)
 }
 pin([-3.97,2.52,1.5],'变化率|Field rate',af,true)
 pin(loop(1.13),'环路面积|Area',ar,true)
 pin([x,h,2.63],'法线夹角|Angle',ax,false,true)
 return [0,2.04,0]
}
add({
 key:'emc',title:'电磁兼容与磁场耦合|EMC and magnetic coupling',clause:'17',short:'磁场耦合|Magnetic coupling',control:'单匝环路|Single turn',
 question:'同一时变磁场中，转动环路会怎样？|Why does loop orientation matter in the same time-varying field?',
 intro:'铜色环路置于假想的均匀时变磁场中。每次转动后按静止姿态计算感应电动势幅值，忽略调整过程本身。|A single loop sits in a uniform time-varying field. Each position is evaluated at rest. Motion during adjustment is excluded.',
 hint:'点转轴或拖动角度滑块，改变环路法线与磁场的夹角。点铜环调整面积，点左侧场源改变磁场变化率。|Tap the pivot or use the angle slider. Tap the loop for area and the field source for rate of change.',
 fields:[dial('angle','磁场与法线夹角 θ|Field to normal θ',0,90,15,30,'°',[0,30,60,90]),dial('area','环路面积 A|Loop area A',.5,2,.25,1,' ×',[.5,1,2]),dial('rate','磁场变化率幅值|Peak field rate',.5,2,.5,1,' ×',[.5,1,2])],
 draw:inductionScene,view:{yaw:.48,pitch:.39},
 result(s){
  const d=inductionData(s)
  return {rows:[['有效投影面积|Projected area',fix(d.projection,3)+' ×'],['感应电动势幅值|Peak EMF',fix(d.voltage,3)+' ×']],legend:'蓝虚线为磁场方向，绿实线为环路法线。右屏显示相对幅值。|Blue field direction and teal loop normal. Right screen shows relative peak.',
   note:'基准为 θ = 0° 且两倍率均为 1。忽略负载、其他路径与场不均匀性。|Reference at 0° and unit ratios. No loading, other paths or non-uniform fields.',
   effect:s.angle===90?'磁场平行于环面，这一项为零。其他耦合路径和设备性能仍需评估。|The field lies in the loop plane. This term vanishes, but other paths and performance still matter.':'有效面积与 cos θ 成正比。感应电动势还取决于磁场变化率，不能由此推出整机抗扰度。|Effective area follows cos θ. Induced EMF also depends on field rate of change. Equipment immunity needs separate evidence.',live:'Φ = BA cos θ　·　ε = −dΦ/dt'}
 }
})
