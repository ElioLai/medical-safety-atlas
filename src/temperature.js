// A single, initially equilibrated thermal node. All constants are teaching inputs.
function heatData(s,min=s.minutes){
  const R=[2,4,1][s.vent],C=120,tau=R*C/60
  const steady=s.watts*R
  const rise=steady*(-Math.expm1(-min/tau))
  return {R,C,tau,steady,rise,temp:s.ambient+rise}
}
function heatPlot(s){
  const d=heatData(s),x=m=>25+7.45*m,y=r=>81-r*1.45
  const curve=v=>Array.from({length:61},(_,i)=>[x(i/2),y(heatData(v,i/2).rise)])
  const saved=references[lab]
  const trace=saved?'<polyline id="savedHeat" points="'+curve(saved).join(' ')+'" fill="none" stroke="#7289a2" stroke-width="2.5" stroke-dasharray="5 4"/>':''
  return '<div class="plot"><div class="row"><span>ΔT · K</span>'+playbackButton()+'</div>'+
    '<svg viewBox="0 0 268 105" id="heatCurve" role="img" aria-label="'+t('温升随时间变化|Temperature rise versus time')+'">'+
    [0,20,40].map(r=>line([[25,y(r)],[249,y(r)]],'#cddde8',1)+label(11,y(r)+3,''+r,'#56748a',10)).join('')+
    [0,10,20,30].map(m=>label(x(m),98,''+m,'#56748a',10)).join('')+
    line([[25,y(d.steady)],[249,y(d.steady)]],'#c77432',1.4)+trace+line(curve(s),blue,2.6)+line([[x(s.minutes),y(0)],[x(s.minutes),y(d.rise)]],green,1.4)+
    '<circle r="4.5" cx="'+x(s.minutes)+'" cy="'+y(d.rise)+'" fill="'+green+'" stroke="#fff" stroke-width="1.5"/></svg></div>'
}
function heatModel(p,s){
  const {c,plinth,board,chip,box,disc,orb,ring,metal,front,mark,top,pin,route}=p
  const d=heatData(s)
  const hue='#'+new T.Color('#4fabe1').lerp(new T.Color('#f9ad39'),Math.min(d.rise/16,1)).lerp(new T.Color('#da422a'),Math.max(0,(d.rise-16)/32)).getHexString()
  plinth(11.4,6.25,'THERMAL   /   RC',c.danger)
  box([-.70,.55,0],[8.80,.48,4.79],c.steel,.19,change('ambient'))
  box([-.71,1.83,-2.05],[8.76,2.69,.43],c.case,.19,change('ambient'))
  board(-1.24,1,.02,6.3,3.26,change('watts'))
  for(let j=0;j<3;j++){
    disc([-3.70,1.56,-.97+j*.88],.28,.94,c.dark,change('watts'))
    disc([-3.70,2.04,-.97+j*.88],.26,.046,c.steel,change('watts'),undefined,metal)
  }
  chip(-2.46,1.12,.32,.95,1.35,change('watts'))
  box([-.32,1.35,-.08],[2.62,.42,2.27],c.copper,.09,change('watts'))
  box([-.32,1.66,-.08],[2.76,.25,2.45],hue,.075,change('watts'))
  for(let j=0;j<9;j++)box([-1.53+.303*j,2.18,-.08],[.127,.97,2.39],hue,.036,change('watts'),undefined,metal)
  box([-.51,1.62,2.20],[9.12,2.02,.43],c.porcelain,.18,change('minutes'))
  box([-.38,1.66,2.45],[2.57,1.48,.12],hue,.055,change('minutes'))
  mark([-.38,1.70,2.52],[2.16,.57],d.temp.toFixed(1)+' °C',c.deep,undefined,change('minutes'))
  bluePanel(p,-3.21,1.67,2.45,2.14,1.06,s.watts+' W',change('watts'))
  vents(p,1.52,1.67,2.43,10,change('vent'))
  const fanX=2.85
  box([fanX,2.42,-.68],[2.67,2.75,.52],c.dark,.215,change('vent'))
  ring([fanX,2.42,-.38],1.09,.093,c.trim,change('vent'),[0,0,0])
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7
    orb([fanX+.64*Math.sin(a),2.42+.64*Math.cos(a),-.34],[.23,.49,.08],s.vent===1?c.trim:c.cyan,change('vent'),[0,0,-a+.5])
  }
  disc([fanX,2.42,-.22],.32,.19,c.steel,change('vent'),front,metal)
  if(s.vent===1)for(let i=0;i<4;i++)box([fanX,1.39+i*.68,-.10],[2.62,.39,.12],c.case,.05,change('vent'))
  disc([-4.32,3.36,-2.05],.17,.85,c.dark,change('ambient'))
  orb([-4.32,3.85,-2.05],[.25,.25,.25],c.blue,change('ambient'))
  for(let j=0;j<[2,1,3][s.vent];j++)route([[2.72+j*.31,2.94,-.26],[2.39+j*.46,3.50,.06],[1.25+j*.73,3.86,.12]],green,true,true)
  if(s.watts)route([[-.35,1.66,.32],[-.35,1.92,1.57],[-.35,2.32,2.53]],c.danger,true)
  pin([-4.33,3.88,-2.05],t('环境 |Air ')+s.ambient+'°',change('ambient'),true)
  pin([fanX,2.52,-.09],'散热|Cooling',change('vent'),true,!!s.vent)
  pin([-3.18,1.63,2.58],'热耗散|Heat',change('watts'),false)
  pin([-.38,1.72,2.52],d.temp.toFixed(1)+' °C',change('minutes'),false,true)
  return [0,2.02,0]
}
add({
 key:'heat',title:'温升与表面温度|Temperature rise',clause:'11.1',short:'温升|Temperature',control:'热平衡|Thermal response',view:{pitch:.44,yaw:-.28},
 question:'环境变热和自身发热，怎样分开看？|Ambient change or self-heating?',
 intro:'本例把观察表面等效为一个热节点。壳体色块显示该节点的温升趋势，数字显示绝对温度。颜色没有合格或危险含义。|One thermal node represents the observed surface. Color shows rise and the number shows absolute temperature. Color is not a safety rating.',
 hint:'点风扇切换散热条件，点前面板选择时刻，也可以点蓝色曲线读数。橙线是本模型的稳态温升。播放会压缩时间。|Tap the fan to change cooling and the front panel or chart to select a time. Orange is the modeled steady rise. Playback compresses time.',
 fields:[choice('vent','等效散热|Cooling',['基准|Base','较弱|Weak','较强|Strong']),dial('ambient','环境温度|Ambient',15,35,1,24,' °C',[24,30,18]),dial('watts','等效发热功率|Heat input',0,12,1,6,' W',[6,9,12,0]),dial('minutes','经过时间|Elapsed time',0,30,1,10,' min',[0,5,10,30])],
 draw:heatModel,result(s){
   const d=heatData(s)
   return {chart:heatPlot(s),rows:[['温升 ΔT|Rise ΔT',d.rise.toFixed(1)+' K'],['表面温度|Surface',d.temp.toFixed(1)+' °C']],
   legend:references[lab]?(references[lab].vent===s.vent&&references[lab].watts===s.watts?'两条温升曲线重合。对照表可比较环境和表面温度。|Rise curves coincide. Check ambient and surface values in the table.':'蓝为当前温升，灰虚线为已记温升，橙线为当前稳态。|Blue current rise · dashed grey saved rise · orange current equilibrium.'):'蓝线为温升，橙线为稳态值。风扇符号表示散热条件。|Blue rise · orange asymptote · fan represents cooling.',
   note:t('等效 R = |Equivalent R = ')+d.R+' K/W　·　C = 120 J/K　·　τ = '+d.tau+' min',
   effect:t('稳态温升为 |Steady rise is ')+d.steady+' K'+t('。当前表面温度 = 环境温度 + 温升。接触对象、材料与接触时长仍须另查。|. Surface equals ambient plus rise. Review person, material and contact duration independently.'),
   live:'ΔT(t) = PR(1 − exp(−t/τ))　·　τ = RC = '+d.tau+' min'}
 }
})


// These are reachability examples, not fluid dynamics or ignition models.
function liquidData(s){
  if(!s.entry)return 0
  if(s.lip)return 1
  if(s.tray)return 2
  return 3
}
function liquidScene(p,s){
  const {c,box,plinth,board,chip,mark,orb,route,pin,top,disc}=p
  const idx=liquidData(s)
  plinth(11,5.9,'ENCLOSURE   /   SECTION')
  box([0,.56,0],[9.7,.53,4.66],c.trim,.18,change('tray'))
  box([0,2.17,-2.12],[9.68,3.44,.41],c.case,.12,change('lip'))
  box([4.64,2.17,0],[.35,3.36,4.53],c.case,.13,change('entry'))
  box([-4.64,1.76,0],[.35,2.63,4.53],c.case,.13,change('entry'))
  box([-4.64,3.48,0],[.35,.17,4.53],c.case,.06,change('entry'))
  box([-3.59,3.28,1.83],[1.17,.30,.83],s.lip?c.teal:c.trim,.057,change('lip'))
  box([1.51,2.37,1.76],[.55,.33,.44],s.tray?c.blue:c.trim,.06,change('tray'))
  board(1.51,1,.34,5.15,2.94)
  chip(.30,1.09,.50,1.45,1.28,'',idx===3?c.danger:c.dark)
  for(let j=0;j<3;j++)disc([2+j*.64,1.58,.51],.22,.98,c.dark)
  box([-2.59,3.84,0],[4.62,.35,4.51],c.porcelain,.12,change('entry'))
  box([2.51,3.84,0],[4.76,.35,4.51],c.porcelain,.12,change('entry'))
  if(!s.entry)box([-.08,3.97,0],[.63,.23,4.45],c.teal,.06,change('entry'))
  if(s.lip){
    box([.31,3.47,.01],[2.08,.16,3.21],c.teal,.044,change('lip'),[0,0,-.11])
    box([-2.45,3.38,.01],[4.09,.17,3.21],c.teal,.044,change('lip'),[0,0,.1])
  }
  if(s.tray){
    box([.09,2.42,.20],[3.05,.24,3.09],c.blue,.09,change('tray'))
    for(const k of [-1,1])box([.09+k*1.45,2.64,.2],[.16,.42,3.10],c.blue,.053,change('tray'))
    mark([.09,2.43,1.76],[1.96,.23],'TRAY','#fff')
  }
  const pts=[[ -2.15,4.56,.65],[-1.4,4.09,.65],[-.09,4.09,.65]]
  if(idx===1)pts.push([-.09,3.62,.65],[-1.82,3.53,.65],[-4.84,3.28,.65])
  if(idx>1)pts.push([-.09,3.44,.65],[.12,idx===2?2.64:1.45,.65])
  route(pts,idx===3?c.danger:blue)
  for(let i=0;i<4;i++)orb([-2.18-i*.58,4.35+i*.15,.65],[.13,.19,.13],c.cyan,change('entry'))
  pin([-.51,4.014,1.85],'接缝|Seam',change('entry'),true,!!s.entry)
  pin([-3.59,3.31,2.25],'导流|Deflector',change('lip'),true,!!s.lip)
  pin([1.51,2.41,1.98],'承液盘|Tray',change('tray'),false,!!s.tray)
  return [0,2.43,0]
}
add({
 key:'ingress',title:'液体路径与防护|Liquid paths',short:'液体进入|Ingress',clause:'11.6',control:'外壳剖面|Enclosure',
 question:'液体经过接缝后，还会遇到什么？|What lies beyond a seam?',
 intro:'沿着一条预设路线，区分阻止进入、进入后导流、内部承接三种思路。画面仅表示路径是否连通，不模拟真实液体流动。|Trace one route through entry prevention, diversion and collection. This is path logic, not fluid dynamics.',
 hint:'点接缝、导流板或承液盘的标签。前一级已经截住路线时，后一级可能不改变显示终点。|Select seam, deflector or tray. A downstream feature may not change the endpoint when an earlier one intercepts the route.',
 fields:[choice('entry','上盖接缝|Lid seam',['封闭|Closed','有开口|Open'],1),choice('lip','导流结构|Deflector',['无|Absent','向外导流|Outward']),choice('tray','内部承接|Collection',['无|Absent','有承液盘|Tray'],1)],
 draw:liquidScene,result(s){
  const i=liquidData(s)
  return {rows:[['示意终点|Endpoint',['上盖|Lid','外侧|Outside','承液盘|Tray','板区|Board'][i]],['到达板区|Reaches PCB',i===3?'路径连通|Path exists':'本路未达|Not on route']],
   note:'未计流量、积液、毛细作用或材料劣化。不能推断 IP 等级。|No flow, accumulation, capillarity or aging. No IP rating.',
   legend:'剖开外壳观察一条假设路径。|Cutaway of one assumed route.',
   effect:['封闭接缝截住这一条路径。其他开口和密封寿命仍要另查。|The closed seam stops this route. Check other openings and seal life.',
   '进入后被导向外侧，还要复核排出位置和其他暴露部件。|Flow is diverted outside. Review the exit and nearby parts.',
   '本例到达承液盘。盘的容量、溢出路线和后续安全证据仍待核对。|The tray intercepts the route. Check capacity, overflow and post-event evidence.',
   '假设路线可达板区。需评估受影响的绝缘、功能和风险，不能由路径直接断言失效。|A route to the board exists. Review insulation, functions and risk. Reach alone does not establish failure.'][i]}
 }
})
function enclosureData(s){
  return s.opening===0?0:s.baffle?1:2
}
function barrierScene(p,s){
  const {c,plinth,box,board,chip,disc,mark,route,pin}=p
  plinth(11.3,5.8,'BARRIER   /   REVIEW')
  board(-3.42,.64,.01,2.93,3.96)
  chip(-3.56,.75,.06,1.62,1.92,'',c.dark)
  box([-3.5,1.49,0],[1.45,1.07,1.44],c.gold,.12)
  mark([-3.5,1.55,.74],[1.27,.39],'ZONE A',c.dark)
  box([-.4,1.04,0],[.52,1.53,4.02],c.trim,.05,change('opening'))
  box([-.4,3.79,0],[.52,1.63,4.02],c.trim,.05,change('opening'))
  if(!s.opening)box([-.4,2.4,0],[.53,1.29,4.02],c.steel,.035,change('opening'))
  box([1.13,.38,0],[.73,.23,4.12],s.baffle?c.teal:c.trim,.087,change('baffle'))
  if(s.baffle)box([1.13,2.11,0],[.26,3.52,3.76],c.teal,.088,change('baffle'))
  const frontZ=bodyCase(p,3.68,1.41,0,2.43,2.24,2.44,change('material'))
  bluePanel(p,3.68,1.68,frontZ,1.85,.76,s.material?'FILE':'?',change('material'))
  vents(p,3.02,.84,frontZ,8,change('material'))
  const i=enclosureData(s)
  route([[-3.5,2.31,0],[[-.71,.96,3.65][i],2.31,0]],i===2?c.danger:blue,true)
  pin([-.41,3.97,1.97],'开口|Opening',change('opening'),true,!!s.opening)
  pin([1.13,.49,1.89],'挡片|Baffle',change('baffle'),false,!!s.baffle)
  pin([3.64,1.72,frontZ],'材料记录|Records',change('material'),true,!!s.material)
  return [0,2.18,0]
}
add({
 key:'enclosure',title:'防火外壳与开口|Fire enclosure review',short:'防火外壳|Fire enclosure',clause:'11.2–11.3',control:'结构审查|Enclosure review',
 question:'能看到一条直通路径，意味着什么？|What does an unobstructed route tell us?',
 intro:'橙色模块表示需要审查的区域，虚线只追踪一种几何方向。图中没有火焰、燃烧或热辐射计算。|The amber block is the area under review. Dashes trace a single geometric direction. No flame, combustion or radiant heat is modeled.',
 hint:'点开口和挡片改变直线路径。独立切换材料记录，观察几何和证据的区别。|Change opening or baffle, then toggle material records independently of geometry.',
 fields:[choice('opening','假设开口|Opening',['封闭|Closed','敞开|Open'],1),choice('baffle','局部挡片|Baffle',['无|Absent','有|Present']),choice('material','材料记录|Material record',['待补|Missing','已列出|Listed'])],
 draw:barrierScene,result(s){
  const i=enclosureData(s)
  return {rows:[['直线到达|Line ends at',['外壳|Wall','挡片|Baffle','相邻区域|Neighbor'][i]],['材料记录|Material',s.material?'已列|Listed':'待补|Missing']],
  legend:'只画几何审查线，不预测传播。|Geometric review only. No spread prediction.',
  note:'不能由挡片推断防火性能。|A baffle cannot establish fire containment.',
  effect:i===2?'直线经开口到达相邻区域。要结合适用防火要求、材料、其他通道及故障情景复核。|The line reaches a neighbor. Check applicable fire provisions, materials, other routes and faults.':'直线已被挡住。开口以外的路径、材料用途、厚度和使用条件仍需分别核对。|One line is blocked. Verify other routes, material use, thickness and conditions independently.'}
 }
})
