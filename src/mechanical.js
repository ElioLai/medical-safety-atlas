// Abstract units in the mechanical scenes avoid implying standard test settings.
function cartData({slope,heightCG,shift,track}){
  const angle=rd(slope),projected=shift+heightCG*Math.tan(angle)
  return {angle,projected,margin:track-Math.abs(projected)}
}
function cartScene(p,s){
  const {c,root,box,disc,orb,ring,route,pin,mark,screw,front,top,metal}=p
  const {angle,projected,margin}=cartData(s)
  const h=s.heightCG,b=s.track,x=s.shift,base=.23+4.93*Math.sin(angle)
  const P=([u,v,w])=>[u*Math.cos(angle)+v*Math.sin(angle),base-u*Math.sin(angle)+v*Math.cos(angle),w]
  root.rotation.z=-angle;root.position.y=base
  box([0,-.16,0],[9.78,.32,4.55],c.case,.14,change('slope'))
  box([0,-.02,0],[9.61,.04,4.35],'#edf5fb',.02,change('slope'))
  for(let j=-9;j<=9;j++)box([j*.5,.01,1.97],[.025,.02,j%2===0?.31:.15],c.trim,0,change('slope'))
  box([0,1.06,0],[b*2+.6,.30,3.28],c.dark,.14,change('track'))
  box([0,1.28,0],[b*2+.57,.31,3.25],c.porcelain,.15,change('track'))
  for(const k of [-1,1]){
    for(const j of [-1,1]){
      const wx=b*k,wz=1.32*j
      disc([wx,.395,wz],.395,.29,c.deep,change('track'),front)
      disc([wx,.395,wz+.16*j],.28,.07,c.trim,change('track'),front,metal)
      disc([wx,.395,wz+.21*j],.11,.06,c.steel,change('track'),front)
      box([wx,.736,wz],[.34,.48,.34],c.steel,.066,change('track'))
    }
    box([b*k,.034,0],[.059,.052,3.83],c.teal,.02,change('track'))
    disc([k*.50,1.87,0],.213,.93,c.trim,change('heightCG'),undefined,metal)
    disc([k*.50,(h+1.62)/2,0],.147,h-1.62,c.steel,change('heightCG'),undefined,metal)
  }
  box([0,h-.24,0],[3.55,.34,1.96],c.trim,.09,change('heightCG'))
  const panelX=x*.74
  bodyCase(p,panelX,h+.74,-.15,2.34,1.86,1.24,change('shift'))
  bluePanel(p,panelX,h+.94,.524,1.80,.91,'CG  '+fix(x,1),change('shift'))
  for(let j=0;j<4;j++)box([panelX-.57+j*.31,h+.196,.54],[.19,.094,.087],j?c.trim:c.cyan,.03,change('shift'))
  box([panelX,h+1.9,-.15],[1.33,.15,.34],c.dark,.07,change('shift'))
  for(const k of [-1,1])box([panelX+.55*k,h+1.77,-.15],[.22,.35,.34],c.dark,.07,change('shift'))
  orb([x,h,0],[.18,.18,.18],c.gold,change('shift'))
  disc([projected,.035,0],.19,.051,margin<=0?c.coral:c.blue,change('slope'))
  route([P([-b,.02,0]),P([b,.02,0])],green,true)
  route([P([x,h,0]),P([projected,0,0])],margin<=0?c.coral:blue)
  pin(P([panelX,h+1.9,0]),'偏载|Offset',change('shift'),true,x>0)
  pin(P([-.48,2.21,0]),'重心高度|CG height',change('heightCG'),true)
  pin(P([-4,.03,1.31]),'倾角|Tilt',change('slope'),false,s.slope>0)
  pin(P([b,.42,1.5]),'轮距|Track',change('track'),false)
  return [0,base+(h+1.7)*.39,0]
}
add({
 key:'stability',title:'推车稳定性|Cart stability',clause:'9.4',short:'推车倾覆|Tipping',control:'重心与支承|Balance',
 question:'重力线落在哪里？|Where does the gravity line land?',
 intro:'把推车看成一块刚体。绿线连接左右轮接地点，重力线从假设的整机重心竖直向下。画面冻结在倾覆前的几何位置。|Treat the cart as a rigid body. Green spans the wheel contacts. The vertical line drops from the assumed combined center of gravity. The model freezes the pre-tip geometry.',
 hint:'点把手改变偏载，点立柱调整重心，点轮子改轮距。先记下对照，再单独调整倾角。|Tap handle for offset, post for height and wheel for track. Save a reference before changing tilt.',
 fields:[dial('slope','倾角 θ|Tilt θ',0,24,1,12,'°',[0,12,24]),dial('heightCG','重心高度 h|CG height h',2.5,5,.25,3.5,'',[2.5,3.5,5]),dial('shift','向坡下偏移 x|Downslope offset x',0,1.5,.1,.5,'',[0,.5,1.5]),dial('track','轮距的一半 b|Half-track b',1.5,3,.25,2,'',[1.5,2,3])],
 view:{yaw:.27,pitch:.21},draw:cartScene,
 frame:s=>[[-5.02,-.10,-2.28],[5.42,s.heightCG*.92+4.57,2.28],[0,s.heightCG*.46+2.17,0]],
 result(s){
   const d=cartData(s)
   return {rows:[['投影位置|Projection',fix(d.projected)],['到边界的余量|Edge margin',plus(d.margin)]],legend:'虚线为支承范围，实线为重力线。|Dashed support span and solid gravity line.',
     note:'长度均为模型单位。忽略滚动、滑移和动态载荷。|Model units. No rolling, sliding or dynamics.',
     effect:Math.abs(d.margin)<1e-8?'重力线恰好通过边界，本截面没有静态余量。|Gravity passes through the edge. No static margin remains in this section.':d.margin>0?'投影在支承范围内。增高重心或向坡下偏载，会让投影靠近外侧轮。|Projection is inside the span. On a slope, raising the center or moving downhill brings it closer to the edge.':'投影越过支承边界，重力对外侧轮产生倾覆力矩。模型不继续倾倒。|Gravity has a tipping moment about the outer contact. Motion beyond the boundary is not simulated.',
     live:'p = x + h tan θ　·　m = b − |p|'.replaceAll('|','∣')}
 }
})

function pinchData(s){
  const travel=Math.min(s.travel,s.stop?65:100)
  return {travel,gap:100-travel}
}
function pinchScene(p,s){
  const {c,plinth,box,disc,ring,mark,top,pin,route,screw}=p
  const d=pinchData(s),y=1.05+3*d.gap/100
  plinth(10,5,'TRAVEL   /   GAP')
  box([0,.66,0],[7.2,.77,3.05],c.trim,.16,change('stop'))
  box([0,.98,0],[6.96,.14,2.92],c.dark,.05,change('stop'))
  for(const k of [-1,1]){
    disc([k*2.77,3.10,-.95],.19,4.18,c.steel,change('travel'),undefined,p.metal)
    disc([k*2.77,1.22,-.95],.37,.31,c.dark,change('stop'))
    if(s.stop)box([k*2.77,1.58,-.95],[.79,1.05,.87],c.gold,.06,change('stop'))
    disc([k*2.77,y+.40,-.95],.33,.77,c.blue,change('travel'))
  }
  box([0,5.25,-.95],[6.43,.42,.95],c.case,.12,change('travel'))
  box([0,y+.42,-.25],[6.39,.82,2.38],c.porcelain,.13,change('travel'))
  box([0,y+.12,.94],[6.03,.19,.065],c.danger,.03,change('travel'))
  mark([0,y+.53,.95],[2.50,.38],'LIFT  '+d.travel+'%',c.dark,undefined,change('travel'))
  const gx=s.guard?0:-3.66
  box([gx,2.77,1.69],[s.guard?6.6:.28,3.61,.12],c.cyan,.05,change('guard'),undefined,{opacity:.29})
  if(s.guard)for(let j=0;j<9;j++)box([-3.05+j*.76,2.77,1.73],[.034,3.46,.046],c.teal,0,change('guard'))
  for(let k of [-1,1])box([gx,2.77+k*1.8,1.7],[s.guard?6.85:.52,.13,.18],c.teal,.04,change('guard'))
  route([[3.47,1.05,1.23],[3.47,y,1.23]],blue,true)
  route([[.32,1.48,2.32],[.32,1.48,s.guard?1.8:.30]],s.guard?green:c.danger)
  pin([0,y+.49,.98],'升降台|Lift',change('travel'),true)
  box([-2.14,.64,1.57],[1.06,.43,.21],s.stop?c.gold:c.dark,.072,change('stop'))
  mark([-2.14,.64,1.68],[.84,.28],'STOP',s.stop?c.deep:'#fff',undefined,change('stop'))
  pin([-2.5,.63,1.68],'限位|Stop',change('stop'),false,!!s.stop)
  pin([gx,4.56,1.72],'护罩|Guard',change('guard'),true,!!s.guard)
  return [0,2.61,0]
}
add({
 key:'pinch',title:'运动部件与夹挤|Moving parts and trapping',clause:'9.2',short:'运动夹挤|Trapping',control:'运动与可达性|Travel and access',
 question:'挡住接近路线，是否也改变了间隙？|Does blocking access change the gap?',
 intro:'这是升降机构的几何模型。橙边随上台面移动，右侧虚线表示剩余间隙。前方短线只检查一条示意接近路线。|The orange lip moves with the lift. The dashed segment is the residual gap. The short front line represents just one approach.',
 hint:'点击升降台、护罩或限位块。比较运动范围和可达性这两个不同的问题。|Tap the lift, guard or stop. Compare travel range and accessibility separately.',
 fields:[dial('travel','请求行程|Requested travel',0,100,5,75,' %',[25,75,100]),choice('stop','行程限位|Travel stop',['无|Absent','有限位|Present']),choice('guard','前侧护罩|Front guard',['敞开|Open','遮挡|Covered'])],
 draw:pinchScene,result(s){
   const d=pinchData(s)
   return {rows:[['实际行程|Travel',d.travel+' %'],['剩余间隙比|Gap remaining',d.gap+' %']],note:'限位位置为自选模型值。不模拟人体尺寸、夹力和制动距离。|Illustrative stop only. No body dimensions, force or stopping distance.',
   legend:s.guard?'前方示意路线被护罩阻挡。|Front approach blocked in this view.':'前方未设护罩 · 只示意一个方向。|Open approach · one direction only.',
   effect:(s.stop&&s.travel>65?'运动被模型限位截住。|The stop clips the requested travel. ':'实际行程跟随请求值。|The lift follows its requested travel. ').split('|')[+en]+t(s.guard?'护罩只改变前方接近路线，其他方向仍需核对。|The guard only covers the front approach. Check other directions.':'前方路线未被护罩拦截，不能仅凭间隙比判断夹挤风险。|An uncovered approach needs more than a gap ratio to assess risk.')}
 }
})

function beamData(s){return {moment:s.force*s.span,deflection:s.force*s.span**3/s.rigidity}}
function beamScene(p,s){
  const {c,box,disc,mark,plinth,pin,route,metal}=p
  const d=beamData(s)
  plinth(11.4,4.9,'SUPPORT   /   EI')
  const x0=-3.46,L=s.span*4.9,y=3.54,D=.17*d.deflection
  box([-4.11,.58,0],[2.08,.61,3.30],c.dark,.12,change('rigidity'))
  box([-4.11,2.33,0],[1.29,3.65,2.16],c.case,.16,change('rigidity'))
  for(const j of [1.12,3.72])for(const k of [-1,1])disc([-4.1+k*.35,j,1.09],.128,.14,c.trim,change('rigidity'),p.front,metal)
  mark([-4.1,2.31,1.10],[.98,.51],'EI',c.dark,undefined,change('rigidity'))
  const point=u=>[x0+L*u,y-D*u*u*(3-u)/2,0]
  const n=20
  for(let j=0;j<n;j++){
    const [x1,y1]=point(j/n),[x2,y2]=point((j+1)/n)
    box([(x1+x2)/2,(y1+y2)/2,0],[Math.hypot(x2-x1,y2-y1)+.023,.21*Math.cbrt(s.rigidity),1.31],c.steel,0,change('span'),[0,0,Math.atan2(y2-y1,x2-x1)],metal)
  }
  const x=x0+L,tip=y-D
  box([x,tip,0],[.50,.46,1.59],c.blue,.07,change('span'))
  disc([x,tip-.50,0],.095,.77,c.dark,change('force'))
  const h=.30+.47*s.force
  box([x,tip-.82-h/2,0],[1.38,h,1.51],c.gold,.1,change('force'))
  mark([x,tip-.82-h/2,.77],[1.08,.45],'F ×'+s.force,c.deep,undefined,change('force'))
  route([[x0,y,.72],[x,y,.72]],blue,true)
  route([[x,y,.72],[x,tip,.72]],c.danger)
  pin([-4.12,3.76,.9],'刚度|Stiffness',change('rigidity'),true)
  pin([x,tip,0],'悬伸|Reach',change('span'),true)
  pin([x,tip-.82-h/2,.77],'载荷|Load',change('force'),false)
  return [0,2.06,0]
}
add({
 key:'support',title:'悬臂支撑与变形|Support deflection',clause:'9.8 · 15.3',short:'支撑受力|Supports',control:'载荷与悬伸|Cantilever',
 question:'伸长支臂和加重附件，影响一样吗？|Does reach have the same effect as load?',
 intro:'灰色为简化支臂，蓝虚线是未受力时的位置。模型把变形放大，让你看清弯矩和挠度对悬伸长度的不同敏感度。|The blue dashes show the unloaded position. The magnified bend illustrates how moment and deflection respond differently to reach.',
 hint:'点击附件、蓝色滑块或支座切换倍率。基准取 1，刚度指抗弯刚度 EI。|Tap the weight, slider or support to cycle factors. EI denotes bending stiffness.',
 fields:[dial('force','端部载荷 F|End load F',.5,2,.25,1,' ×',[1,2,.5]),dial('span','悬伸长度 L|Reach L',.5,1.5,.25,1,' ×',[1,1.5,.5]),dial('rigidity','抗弯刚度 EI|Bending stiffness EI',1,3,.5,1,' ×',[1,2,3])],
 draw:beamScene,result(s){
  const d=beamData(s)
  return {rows:[['根部弯矩|Root moment',fix(d.moment,3)+' ×'],['端点挠度|Tip deflection',fix(d.deflection,3)+' ×']],legend:'虚线为未变形位置 · 挠度已放大。|Undeformed reference · magnified deflection.',
  note:'理想固定端、小变形、端点集中载荷。不是实物载荷能力。|Fixed end, small deflection and point load. No load rating.',
  effect:'弯矩随长度线性变化，端点挠度随长度的三次方变化。提高刚度只会降低此模型的挠度。|Moment scales with length. Deflection scales with its cube. Raising EI here changes only deflection.',
  live:'M / M₀ = f ℓ　·　δ / δ₀ = f ℓ³ / k'}
 }
})


// Fractions of a free-fall time. Stop at first contact and make no claim
// about the material response or about a prescribed test configuration.
function impactData(s){
 const u=s.elapsed/100,energy=s.mass*s.drop
 return {energy,kinetic:energy*u*u,potential:energy*(1-u*u),speed:Math.sqrt(s.drop)*u,remain:s.drop*(1-u*u)}
}
function impactScene(p,s){
 const {c,box,disc,mark,route,pin}=p
 const d=impactData(s),a=change('mass'),b=change('drop'),e=change('elapsed'),f=change('side')
 const y=1.11+d.remain*2.13,x=-1.7
 p.plinth(9.6,4.55,'ENERGY   /   mgh')
 box([x,.47,0],[5.06,.39,3.51],c.dark,.085,f)
 box([x,.765,0],[4.84,.2,3.27],c.steel,.055,f)
 for(let k=0;k<10;k++)box([-3.75+k*.453,.885,1.25],[.037,.051,.39],c.trim,.01,b)
 const z=bodyCase(p,x+(s.side?1.12:0),y+.985,0,2.86,1.935,1.57,a)
 bluePanel(p,x+(s.side?1.12:0),y+1.15,z,2.04,.71,fix(s.mass)+' ×',a)
 for(let k of [-1,1]){
  box([x+(s.side?1.12:0)+k*1.08,y+.132,0],[.29,.27,1.18],c.deep,.046,f)
  for(let j=0;j<=s.mass*2-1;j++)box([x+(s.side?1.12:0)-.5+j*.31,y+2.013,.09*k],[.24,.115,.14],c.copper,.018,a)
 }
 box([-3.87,3.52,-.92],[.15,5.31,.28],c.trim,.045,b)
 for(let j=0;j<=8;j++)box([-3.66,1.11+j*.5325,-.92],[j%2?.21:.42,.063,.19],c.trim,.01,b)
 const ypos=1.11+s.drop*2.13
 box([-3.73,ypos,-.91],[.63,.15,.39],c.blue,.035,b)
 if(s.elapsed)route([[-3.43,ypos,-.77],[-3.43,y,-.77]],blue,true)
 if(d.remain>0)route([[x,y,0],[x,1.11,0]],c.danger)
 disc([x,.99,0],.32,.25,c.gold,f)
 const fz=bodyCase(p,2.51,2.2,-.43,3.31,3.84,2.01,e)
 for(let j=0;j<2;j++){
  const xx=1.78+j*1.52,q=j?d.kinetic:d.potential,ht=.67*q
  box([xx,2.35,fz+.058],[.74,2.78,.136],c.case,.071,e)
  if(ht>0)box([xx,.95+ht/2,fz+.148],[.62,ht,.12],j?c.teal:c.blue,.041,e)
  mark([xx,.65,fz+.104],[.94,.4],j?'Ek':'Ep',c.dark,undefined,e)
 }
 pin([-3.73,ypos,-.91],'落差|Height',b,true)
 pin([2.61,3.64,fz+.21],'时间进度|Time',e,true,!!s.elapsed)
 pin([x,.99,.13],'接触位置|Position',f,false,!!s.side)
 pin([x+(s.side?1.12:0),y+1.21,z+.14],'质量|Mass',a,false)
 return [0,2.98,0]
}
add({
 key:'impact',title:'机械强度与冲击能量|Mechanical strength and impact energy',clause:'15.3',short:'机械冲击|Impact',control:'能量转换|Energy',
 question:'能量相同，碰到不同位置的后果一定相同吗？|Does equal energy imply equal damage at two contact locations?',
 intro:'从静止开始，观察重力势能变为动能。模型止于接触瞬间，底座上的示意触点可以对应外壳中部或边缘。|Start at rest and watch potential energy become kinetic energy. The model stops at contact with the housing near the center or edge.',
 hint:'点刻度改落差，点外壳改质量，点能量柱切换时刻。点底座切换接触位置。|Tap the scale, housing and energy bars for height, mass and time. Tap base to shift contact.',
 fields:[dial('mass','质量倍率 m|Mass m',.5,2,.5,1,' ×',[.5,1,2]),dial('drop','落差倍率 h|Height h',.5,2,.5,1.5,' ×',[.5,1,1.5,2]),dial('elapsed','占下落总时间|Time fraction',0,100,5,50,'%', [0,50,100]),choice('side','示意接触位置|Contact',['中部|Middle','近边缘|Near edge'])],
 draw:impactScene,view:{yaw:.27,pitch:.25},
 frame:s=>[[-4.82,-.23,-2.28],[4.82,Math.max(6.2,3.19+2.13*s.drop),2.28],[0,Math.max(2.98,1.52+1.065*s.drop),0]],
 result(s){
  const d=impactData(s)
  return {rows:[['势能 / 动能|Potential / kinetic',fix(d.potential,3)+' / '+fix(d.kinetic,3)],['接触前动能|Energy at contact',fix(d.energy)+' ×']],note:'相对基准能量。仅自由落体到首次接触，未模拟变形、反弹和峰值力。|Reference energy units. Free fall to first contact. No deformation, rebound or peak force.',
   legend:'蓝柱 Ep 为势能，绿柱 Ek 为动能。底座圆点是参考位置。|Blue Ep is potential, teal Ek is kinetic. Base marker shows location.',
   effect:s.side?'位置改变，能量关系不变。局部结构、载荷路径与防护完整性仍要分别检查。|Location changes without changing energy. Review local structure, load path and protection.':s.elapsed===100?'到达接触点，动能等于初始势能。不能仅凭能量判断破损程度或剩余防护。|At contact, kinetic energy equals initial potential energy. Damage and remaining protection need separate evidence.':'时间进度为一半时，仅走完四分之一路程。接触前的总机械能保持不变。|At half the fall time only one quarter of the distance is covered. Mechanical energy is conserved until contact.',live:'Ep + Ek = mgh　·　Ek / (mgh) = (t / T)²'}
 }
})

function wireData(s){
 const displacement=Math.min(s.motion,s.clip?.35:1.5)
 const gap=s.reserveGap-displacement
 return {displacement,gap,touch:gap<=1e-8}
}
function wiringScene(p,s){
 const {c,box,disc,ring,cable,mark,route,pin}=p
 const a=change('motion'),b=change('reserveGap'),e=change('clip'),f=change('liner')
 const {gap,touch,displacement}=wireData(s),y=1.8+Math.max(0,gap),hi=1.8+s.reserveGap
 p.plinth(9.52,4.65,'EDGE   /   ROUTE')
 box([0,.98,0],[.26,1.41,3.36],c.trim,.058,f)
 box([0,1.62,0],[.30,.107,3.44],c.steel,.02,f)
 if(s.liner)box([0,1.58,0],[.42,.2,1.2],c.teal,.09,f)
 for(let k of [-1,1]){
  const x=k*3.67
  box([x,1.72,0],[.94,2.88,2.48],c.case,.112,b)
  box([x,hi,0],[1.22,.72,1.22],c.dark,.105,b)
  box([x,hi,.68],[.98,.54,.18],c.blue,.063,b)
  for(let j=0;j<5;j++)box([x-.33+.17*j,1.12,1.26],[.075,.66,.068],c.trim,.026,b)
  box([k*1.47,s.clip?hi/2+.055:.38,-.44],[.23,s.clip?hi-.32:.23,.29],s.clip?c.trim:c.case,.045,e)
  if(s.clip)ring([k*1.47,hi-.15,0],.365,.091,c.teal,e,[0,Math.PI/2,0])
  else box([k*1.47,.426,0],[.59,.29,1.45],c.trim,.067,e)
 }
 const profile=[[-3.18,hi,0],[-2.5,hi,0],[-1.47,s.clip?hi-.4*displacement:hi-.55*displacement,0],[0,y,0],[1.47,s.clip?hi-.4*displacement:hi-.55*displacement,0],[2.5,hi,0],[3.18,hi,0]]
 cable(profile,.124,touch&&!s.liner?c.danger:c.blue,a)
 if(displacement>0)route([[-2.95,hi,0],[2.95,hi,0]],'#8299b1',true)
 if(touch)disc([0,1.69,0],.288,.061,s.liner?c.teal:c.danger,f)
 else route([[0,1.68,.085],[0,y-.124,.085]],green)
 pin([-3.69,hi,.72],'初始余量|Initial gap',b,true)
 pin([.15,y,0],'位移|Movement',a,true,!!s.motion)
 pin([-1.46,s.clip?hi-.3:.39,0],'约束|Restraint',e,false,!!s.clip)
 pin([0,1.63,.73],'边缘|Edge',f,false,!!s.liner)
 return [0,1.91,0]
}
add({
 key:'wiring',title:'内部布线与边缘接触|Internal wiring and edge contact',clause:'8.10 · 15.4',short:'内部布线|Wiring',control:'线束位置|Cable position',
 question:'装配时留有间隔，运动后会碰到边缘吗？|Will the wiring still clear the edge when it moves?',
 intro:'只看一段外护套和相邻结构。画面按位移包络比较几何余量，接触后停在边界。护边与约束是两个独立的假设。|Follow one jacketed section next to a structure. Compare gap with possible displacement. Motion stops at contact. Edge lining and restraint are separate assumptions.',
 hint:'点蓝线改位移需求，点端座改初始余量，点固定点和隔板选择约束与护边。|Tap cable for motion, supports for clearance, mounts for restraint and divider for lining.',
 fields:[dial('reserveGap','初始机械余量|Initial mechanical gap',.25,1.5,.25,1,'',[.25,1,1.5]),dial('motion','向下位移需求|Downward demand',0,1.5,.25,.75,'',[0,.75,1.25,1.5]),choice('clip','位置约束|Restraint',['未计|Ignored','计入|Modeled']),choice('liner','边缘界面|Edge surface',['裸边|Bare','有护边|Lined'])],
 draw:wiringScene,view:{yaw:.39,pitch:.39},
 result(s){
  const d=wireData(s)
  return {rows:[['剩余机械间隔|Mechanical gap',fix(Math.max(d.gap,0))],['边缘关系|Edge contact',d.touch?(s.liner?'接触护边|Liner':'接触裸边|Bare edge'):'未接触|Separate']],note:'模型长度。约束把位移需求限制到 0.35，护边等厚替换。数值与电气间隙无关。|Model units. Restraint caps motion at 0.35. Lining replaces equal thickness. Mechanical gap only.',
   legend:'灰虚线为初始位置，绿线表示剩余机械间隔。|Grey dashes show initial position. Green marks remaining gap.',
   effect:d.touch?s.liner?'接触仍然存在。护边改变了接触界面，需另查材料相容性与耐久性。|Contact persists. Lining changes the interface. Review compatibility and durability.':'位移需求已耗尽间隔。出现潜在磨损点，还不能从接触推断绝缘已损坏。|The gap is exhausted. Contact flags possible wear but cannot establish insulation damage.':'在所选位移下仍有余量。还要核对公差、线束保持与长期运动。|Space remains for this displacement. Check tolerances, retention and repeated motion.'}
 }
})

