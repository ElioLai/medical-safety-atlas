// Force is the resultant on the ideal end face. No pressure or failure limits.
const pressureData=s=>({area:s.diameter**2,force:s.delta*s.diameter**2})
function pressureScene(p,s){
  const {c,ring,disc,box,mark,pin,route,metal,front}=p
  const {force}=pressureData(s),r=s.diameter*.86,x=-1.53,ad=change('diameter'),ap=change('delta'),ae=change('closure')
  p.plinth(8.2,4.4,'PRESSURE   /   F')
  disc([x,.49,0],r+.26,.42,c.dark,ad,undefined,metal)
  disc([x,.78,0],r+.11,.2,c.trim,ad)
  disc([x,1.77,0],r,1.88,s.delta?c.cyan:c.case,ad,undefined,{opacity:s.delta?.15+.18*s.delta:.12})
  for(let k=0;k<=3;k++)ring([x,.89+k*.6,0],r,.026,c.steel,ad)
  for(const j of [-1,1])for(const k of [-1,1]){
    const u=x+j*.79*(r+.1),w=k*.79*(r+.1)
    disc([u,1.73,w],.06,2.5,c.steel,ae,undefined,metal)
    p.screw(u,3.08,w,.10,ae)
  }
  disc([x,2.72,0],r+.15,.12,s.closure?c.teal:c.danger,ae)
  disc([x,2.92,0],r+.31,.3,c.case,ae,undefined,metal)
  disc([x,3.09,0],r*.83,.06,c.blue,ad)
  mark([x,3.13,0],[1.15*r,.38*r],'Ø '+fix(s.diameter),'#ffffff',p.top,ad)
  // The long arrow represents resultant force, never travel of a piston.
  if(force>0){
    const end=3.43+.46*force
    route([[x,3.14,0],[x,end,0]],blue)
    for(let k of [-1,1])box([x+k*.09,end-.08,0],[.07,.29,.065],c.blue,.025,ap,[0,0,k*.69])
  }
  bodyCase(p,1.91,1.73,-.17,2.5,2.91,1.62,ap)
  bluePanel(p,1.91,2.56,.7,1.93,.65,'F  '+fix(force,2)+' ×',ad)
  disc([1.91,1.41,.83],.77,.17,c.dark,ap,front)
  disc([1.91,1.41,.94],.675,.09,c.porcelain,ap,front)
  for(let j=-5;j<=5;j++){
    const a=j*.37
    box([1.91+.57*Math.sin(a),1.41+.57*Math.cos(a),1],[.034,.135,.04],c.trim,0,ap,[0,0,-a])
  }
  const a=(s.delta-1)*1.85
  box([1.91+.225*Math.sin(a),1.41+.225*Math.cos(a),1.03],[.054,.56,.07],c.blue,.02,ap,[0,0,-a])
  disc([1.91,1.41,1.08],.085,.03,c.deep,ap,front)
  mark([1.91,1.11,1.045],[.61,.26],'Δp',c.dark,undefined,ap)
  pin([x,3.1,r*.72],'端面直径|Diameter',ad,true)
  pin([1.91,1.41,1.12],'压差|Pressure Δp',ap,true,s.delta>0)
  pin([x+.75*r,2.74,.75*r],'连接资料|Joint record',ae,false,!!s.closure)
  return [0,2.16,0]
}
add({
 key:'pressure',title:'承压部件与端盖受力|Pressure and end-cap force',clause:'9.7',short:'压力|Pressure',control:'承压端面|End face',
 question:'压差相同，直径变大时端盖受力怎样变？|At the same pressure difference, how does diameter affect force?',
 intro:'把容器端面看成两侧承受均匀压力的圆盘。先看直径怎样改变面积，再区分端面上的力和连接能承受的力。|Picture a disc under uniform pressure on each side. Relate diameter to area, then separate load from joint capacity.',
 hint:'点端面调整直径，点表盘改变压差，点连接环切换资料状态。|Tap the cap for diameter, dial for pressure difference and ring for records.',
 fields:[dial('delta','压差 Δp 倍率|Pressure difference',0,2,.25,1,' ×',[0,1,2]),dial('diameter','有效直径倍率|Effective diameter',.5,1.5,.25,1,' ×',[.5,1,1.5]),choice('closure','端盖连接资料|Joint record',['缺少|Missing','已列出|Listed'])],
 view:{yaw:.26,pitch:.39},draw:pressureScene,
 frame:s=>[[-4.11,-.23,-2.21],[4.11,3.6+.92*s.diameter**2,2.21],[0,1.86+.38*s.diameter**2,0]],
 result(s){
  const d=pressureData(s)
  return {rows:[['有效面积|Area',fix(d.area,4)+' ×'],['端面合力|Net force',fix(d.force,4)+' ×']],note:'静态均布压差，刚性平面。倍率均相对基准，不计算破裂压力。|Static uniform pressure on a rigid plane. Relative values only. No rupture model.',
   legend:'蓝线长短示意合力，连接环颜色表示资料状态。|Blue shows resultant force. Ring color tracks records.',
   effect:s.closure?'已有连接资料索引。仍要核对零件、工况与失效后果，端面合力不能单独说明强度。|A record is listed. Check part identity, conditions and failure effects before drawing any conclusion about strength.':'端面合力随压差和直径的平方变化。缺少连接资料，无法由合力推出承载能力。|Resultant force scales with pressure difference and diameter squared. Joint capacity remains unknown.',
   live:'F = Δp · πD² / 4　　F / F₀ = '+fix(s.delta)+' × '+fix(s.diameter)+'²'}
 }
})

function soundScene(p,s){
 const {c,box,disc,pin,ring,route,metal}=p
 const axis=[0,0,Math.PI/2],x=-2.52+1.42*s.distance,ar=change('distance'),aw=change('wall'),as=change('power')
 p.plinth(9.5,4.28,'DIRECT   /   I')
 bodyCase(p,-3.45,1.63,0,1.66,2.72,2.28,as)
 for(let j=0;j<2;j++)ring([-2.57+j*.08,1.78,0],.88-j*.18,.104,j?c.dark:c.trim,as,[0,Math.PI/2,0])
 disc([-2.56,1.78,0],.76,.18,c.deep,as,axis)
 p.orb([-2.43,1.78,0],[.24,.37,.37],c.cyan,as)
 bluePanel(p,-3.45,2.09,1.19,1.21,.47,fix(s.power)+' ×',as)
 vents(p,-3.95,1.16,1.21,6,as)
 for(let j=0;j<4;j++)ring([-2.07+j*.29,1.78,0],.5+j*.089,.015+s.power*.014,c.cyan,as,[0,Math.PI/2,0])
 box([.42,.32,0],[6.64,.1,.51],c.trim,.043,ar)
 for(let j=0;j<=8;j++)box([-2.52+j*.71,.285,.82],[.04,.035,j%2?.21:.43],c.trim,0,ar)
 disc([x,.49,0],.51,.25,c.dark,ar)
 disc([x,1.18,0],.084,1.29,c.steel,ar,undefined,metal)
 disc([x+.21,1.78,0],.186,.78,c.trim,ar,axis)
 disc([x,1.78,0],.256,.29,c.dark,ar,axis)
 ring([x-.15,1.78,0],.204,.043,c.cyan,ar,[0,Math.PI/2,0])
 box([x,1.03,.52],[.88,.57,.22],c.porcelain,.072,ar)
 bluePanel(p,x,1.03,.65,.78,.4,fix(s.power/s.distance**2,3),ar)
 if(s.wall){
  box([.2,1.81,-1.66],[8.08,3.04,.19],c.case,.078,aw)
  for(let j=0;j<13;j++)box([-3.42+j*.6,1.8,-1.55],[.028,2.92,.033],c.trim,0,aw)
  route([[-2.52,1.78,0],[(x-2.52)*.5,1.78,-1.56],[x,1.78,0]],c.danger,true)
 }else box([.17,.34,-1.66],[7.98,.15,.23],c.steel,.04,aw)
 route([[-2.52,1.78,0],[x,1.78,0]],blue)
 pin([-3.42,2.22,1.21],'声功率|Power',as,true)
 pin([2.26,s.wall?3.2:.38,-1.56],'反射面|Reflector',aw,true,!!s.wall)
 pin([x,.6,.07],'距离|Distance',ar,false,true)
 return [0,1.62,0]
}
add({
 key:'sound',title:'声能与观察位置|Acoustic energy and position',clause:'9.6',short:'声能|Sound',control:'点声源|Point source',
 question:'同一声源离得更远，什么量随距离平方变化？|What follows the inverse-square law here?',
 intro:'这是一个静音模型。它把声功率均匀分配到球面上，显示观察点的直达声强。墙面出现时保留直达分量，标出还缺的路径。|This silent model spreads power uniformly over a sphere. It calculates direct intensity and flags an extra path when a wall appears.',
 hint:'点声源改功率，点接收头改变距离。加上反射面后，对比直达声和总声场。|Tap the source or receiver. Add a reflector and compare the direct term with the total field.',
 fields:[dial('distance','距离倍率 r|Distance r',1,4,.5,1.5,' ×',[1,1.5,3,4]),dial('power','声功率倍率 W|Sound power W',.5,2,.5,1,' ×',[.5,1,2]),choice('wall','场景|Field',['自由场|Free field','有反射面|Reflector'])],
 view:{yaw:.50,pitch:.38},draw:soundScene,
 result(s){
  const direct=fix(s.power/s.distance**2,3)+' ×'
  return {rows:[['直达声强|Direct intensity',direct],['总声场|Total field',s.wall?'尚未知|Unknown':'仅直达|Direct only']],note:'理想各向同性点源。无频率计权、声压级或听感换算。|Ideal isotropic point source. No weighting, sound pressure level or loudness estimate.',
   legend:'蓝为直达声。橙虚线仅示意一条可能的反射路径。|Blue is direct. Orange dashes suggest one possible reflection.',
   effect:s.wall?'墙面引入另一条路径。反射强度和相位未知，不能把直达项直接当作总声场。|The reflection has unknown magnitude and phase. The direct component alone cannot describe the whole field.':'球面面积随距离平方增大，单位面积分到的声功率随之下降。|As the sphere grows with distance squared, the power per unit area falls.',live:'I = W / (4πr²)'}
 }
})


// One line of sight from an ideal point emitter. No optical power is modeled.
function lightData(s){
 const y=2+s.look/2,r=[.25,.65,1.05][s.window]
 return {y,r,passes:Math.abs(y-2)<r}
}
function opticScene(p,s){
 const {c,disc,box,ring,pin,route,metal}=p
 const axis=[0,0,Math.PI/2],a=change('look'),b=change('window'),e=change('surface')
 const {y,r,passes}=lightData(s)
 p.plinth(9.3,4.8,'LED   /   AXIS')
 bodyCase(p,-3.72,2.04,0,1.32,1.75,1.92,b)
 disc([-3.73,.84,0],.17,1.11,c.steel,b,undefined,metal)
 disc([-3.73,.42,0],.58,.26,c.dark,b)
 disc([-3.01,2,0],.65,.23,c.dark,b,axis)
 p.orb([-2.98,2,0],[.35,.4,.4],c.gold,b)
 p.mark([-3.72,2.12,1.024],[.94,.43],'LED',c.dark,undefined,b)
 vents(p,-4.1,1.58,1.018,5,b)
 for(let j of [-1,1]){
  const h=1.61-r
  box([0,2+j*(r+h/2),0],[.14,h,2.67],c.dark,.04,b)
  box([0,2+j*(r+.058),0],[.19,.115,2.2],c.cyan,.032,b)
  box([0,2,j*1.235],[.21,3.38,.26],c.steel,.06,b)
  box([0,.42,j*1.23],[.86,.28,.55],c.trim,.061,b)
 }
 const py=2+s.look
 box([3.55,2.03,0],[.15,3.55,.17],c.trim,.043,a)
 for(let k=-6;k<=6;k++)box([3.39,2+k*.25,0],[k%2?.19:.31,.035,.05],c.steel,.01,a)
 disc([3.56,.42,0],.52,.27,c.trim,a)
 disc([3.27,py,0],.33,.48,c.case,a,axis)
 ring([3.02,py,0],.29,.065,c.dark,a,[0,Math.PI/2,0])
 disc([3,py,0],.225,.055,passes?c.cyan:c.steel,a,axis)
 box([.5,.316,-1.83],[6.6,.09,.55],s.surface?c.gold:c.trim,.04,e)
 if(s.surface){
  box([.5,1.75,-1.83],[6.6,2.92,.11],c.steel,.055,e,undefined,metal)
  route([[-3,2,0],[-.16,2,-1.77]],c.danger,true)
 }
 const source=[-3,2,0],cross=[0,y,0],point=[3,py,0]
 route([source,cross],passes?blue:c.danger)
 route([cross,point],passes?blue:'#819bb6',!passes)
 pin([-3,2,0],'光阑尺寸|Aperture',b,true)
 pin([3.23,py,0],'观察点|Point',a,true,passes)
 pin([1.66,.42,-1.73],'反射面|Reflector',e,false,!!s.surface)
 return [0,1.94,0]
}
add({
 key:'light',title:'LED 与可达光路|LED line of sight',clause:'10.4',short:'光辐射|Light',control:'光路剖面|Sightline',
 question:'看不到发光点，就排除了非预期照射吗？|Does losing sight of the source rule out unintended exposure?',
 intro:'图中只追踪点光源到一个观察点的直线。中间剖面上，交点与开口的位置决定这条线是否被挡住。|Follow a single ray from a point LED to one observer. The intersection at the mask sets visibility.',
 hint:'点光阑改开口，点右侧滑块改观察高度。切换后方反射面，检查模型漏掉的路径。|Tap the aperture and the right slider. Toggle the rear reflector to flag paths outside this model.',
 fields:[choice('window','开口|Opening',['窄|Narrow','中|Medium','宽|Wide'],1),dial('look','观察点相对高度|Relative height',-1.5,1.5,.25,1,'',[0,1,1.5]),choice('surface','周围反射面|Reflector',['忽略|Ignored','存在|Present'])],
 view:{yaw:.37,pitch:.32},draw:opticScene,
 result(s){
  const d=lightData(s)
  return {rows:[['交点偏移 / 半开口|Offset / half-gap',fix(Math.abs(s.look/2),3)+' / '+fix(d.r)],['选定直线|Chosen ray',d.passes?'通过开口|Clear':'被遮挡|Blocked']],note:'薄光阑边缘按遮挡处理。仅判几何可见性，不计算辐照量。|Thin mask, edges count as blocked. Geometry only, no exposure estimate.',
   legend:'蓝为直达光路，灰虚线为被挡的延长线。橙色标出遮挡或反射线索。|Blue direct ray. Grey dashes show the blocked extension. Orange flags blocking or reflection.',
   effect:s.surface?'还有射向后方表面的光，是否经反射到达观察点取决于表面和角度。|Light also reaches the rear surface. Reflection toward the observer depends on the surface and angles.':d.passes?'所选观察点有直接视线。还需识别光谱、源强、暴露时间及实际使用场景。|This point has a direct view. Spectrum, strength, exposure duration and use still matter.':'仅这一条直线被挡。换观察位置或引入反射后需重新分析。|Only this line is blocked. Reassess other locations and reflections.'}
 }
})

function outputData(s){
 const raw=s.demand+s.drift,out=s.cap?Math.min(raw,65):raw
 return {raw,out,read:s.indicator?out:s.demand,limited:out<raw}
}
function outputScene(p,s){
 const {c,box,pin,route}=p
 const {out,read,limited}=outputData(s),a=change('demand'),b=change('drift'),e=change('cap'),f=change('indicator')
 p.plinth(9.1,4.7,'SET   /   OUT')
 const z=bodyCase(p,-1.76,1.87,0,4.33,3.14,2.48,a)
 bluePanel(p,-1.76,2.67,z,3.49,1.06,(s.indicator?'OUT  ':'SET  ')+read,f)
 dialKnob(p,-2.77,1.18,z,.52,(s.demand-50)*.041,a)
 dialKnob(p,-1.46,1.18,z,.32,s.drift*.081,b,c.trim)
 box([-.62,1.20,z+.077],[.51,.91,.16],c.dark,.08,e)
 box([-.62,1.03+.35*s.cap,z+.18],[.42,.42,.21],s.cap?c.mint:c.trim,.081,e)
 for(const k of [-1,1])box([-1.76+k*1.48,3.51,0],[.4,.16,.48],c.dark,.046,f)
 bodyCase(p,2.37,1.97,-.25,2.88,3.36,1.66,e)
 for(let j=0;j<2;j++){
  const x=1.72+j*1.3,v=j?out:s.demand,col=j?c.teal:c.blue
  box([x,2.12,.68],[.65,2.33,.15],c.case,.071,j?b:a)
  box([x,.96+v*.011,.78],[.47,v*.022,.15],col,.056,j?b:a)
  p.mark([x,.627,.673],[.86,.32],j?'OUT':'SET',c.dark,undefined,j?b:a)
  p.mark([x,.96+v*.022+.139,.89],[.76,.25],String(v),c.dark,undefined,j?b:a)
 }
 if(s.cap)box([3.03,.96+.022*65,.94],[1.05,.052,.057],c.danger,.012,e)
 route([[-.41,1.5,0],[.66,1.5,0],[.66,1.1,0],[1.05,1.1,0]],limited?c.danger:blue)
 if(s.indicator)route([[2.92,3.47,.78],[.68,3.86,1],[-.45,2.7,z+.15]],green,true)
 pin([-1.7,2.94,z+.16],'显示源|Display',f,true,!!s.indicator)
 pin([-.62,1.03+.35*s.cap,z+.269],'限幅|Limiter',e,true,!!s.cap)
 pin([-2.77,1.14,z+.22],'设定|Setting',a,false)
 pin([-1.45,1.14,z+.22],'偏移|Offset',b,false,s.drift!==0)
 return [0,1.86,0]
}
add({
 key:'output',title:'设定、显示与实际输出|Setpoint, display and output',clause:'12.1 · 12.4',short:'输出控制|Output',control:'输出链|Output chain',
 question:'面板读数正常，输出一定跟着设定走吗？|Does a matching display prove the output follows the setting?',
 intro:'左屏可选显示设定或理想反馈。右侧并排给出设定和模型实际值。偏移出现在设定之后，限幅位于输出之前。|The left screen shows the setting or ideal feedback. Right bars compare setting with model output. Offset precedes limiting.',
 hint:'点两个旋钮分别改设定和偏移。点屏幕切换反馈，再试限幅开关。|Tap knobs to change input and offset. Switch the display and try the limiter.',
 fields:[dial('demand','设定值|Setpoint',20,80,5,50,'',[20,50,80]),dial('drift','输出偏移|Output offset',-15,15,5,10,'',[-15,0,10,15]),choice('indicator','面板信息源|Display source',['设定|Setting','理想反馈|Ideal feedback']),choice('cap','示例上限 65|Example cap 65',['不启用|Off','启用|On'])],
 draw:outputScene,view:{yaw:.26,pitch:.34},
 result(s){
  const d=outputData(s)
  return {rows:[['显示 / 输出|Display / output',d.read+' / '+d.out],['输出 − 设定|Output − set',plus(d.out-s.demand)]],note:'均为虚构无量纲数值。65 仅演示限幅，不代表剂量或规范值。|Fictitious units. 65 illustrates clipping only. No dose or standard limit.',
   legend:'蓝柱为设定，绿柱为输出。橙线表示示例上限。|Blue setpoint, teal output and orange clipping level.',
   effect:(d.limited?'原始输出超过示例上限，输出被截短。|Raw output exceeded the example cap and was clipped.':s.indicator?'屏幕跟随模型输出。真实反馈链还需要独立核对精度。|Display follows the model output. A real feedback chain needs independent accuracy evidence.':'屏幕只回显设定。改变偏移后，右侧输出柱会变化，屏幕数字不跟随。|The screen echoes the setting. Offset moves the output bar without changing that display.'),live:'SET '+s.demand+' → '+d.raw+' → OUT '+d.out+'　/　LCD '+d.read}
 }
})


function alarmData(s){
 const detected=!!s.event&&!s.missed, sent=detected&&!!s.notify, visible=sent&&!s.screened
 return {detected,sent,visible}
}
function alarmScene(p,s){
 const {c,disc,box,pin,route,metal}=p
 const d=alarmData(s),a=change('event'),b=change('missed'),e=change('notify'),f=change('screened')
 p.plinth(9.5,4.41,'EVENT   /   SIGNAL')
 disc([-3.41,.49,0],.84,.42,c.dark,a)
 disc([-3.41,1.24,0],.62,1.15,c.case,a)
 disc([-3.41,1.71+s.event*.74,0],.31,1.05,c.steel,a,undefined,metal)
 disc([-3.41,2.22+s.event*.74,0],.5,.22,s.event?c.blue:c.trim,a)
 p.mark([-3.41,1.32,.638],[.79,.36],s.event?'EVT':'—',c.dark,undefined,a)
 const z=bodyCase(p,-.60,1.72,.09,2.46,2.83,1.61,b)
 bluePanel(p,-.6,2.07,z,1.83,.91,d.detected?'DET':'—',b)
 vents(p,-1.21,1,z+.032,7,b)
 box([2.1,.49,-.11],[1.69,.42,1.33],c.case,.127,e)
 disc([2.1,1.36,-.11],.15,1.41,c.trim,e)
 disc([2.1,2.18,-.11],.57,.24,c.dark,e)
 disc([2.1,2.76,-.11],.47,.96,d.sent?c.cyan:c.steel,e,undefined,d.sent?{basic:true}:{})
 disc([2.1,3.3,-.11],.50,.14,c.dark,e)
 if(d.sent)for(let j of [-1,1])for(let k of [-1,0,1])box([2.1+j*.83,2.79+k*.3,-.11],[.29,.057,.1],c.cyan,.022,e,[0,0,k*j*.48])
 box([3.14,s.screened?1.98:.37,.35],[.19,s.screened?3.43:.18,1.78],s.screened?c.trim:c.case,.061,f)
 disc([4.12,.49,.81],.35,.34,c.dark,f)
 disc([4.12,1.61,.81],.086,2.08,c.steel,f)
 p.orb([4.12,2.73,.81],[.34,.34,.34],d.visible?c.teal:c.trim,f)
 if(s.event)route([[-3.1,2.03,0],[-1.82,2.03,0]],d.detected?blue:c.danger,!d.detected)
 if(d.detected)route([[.64,2.03,0],[1.5,2.03,0],[2.07,2.4,-.11]],d.sent?blue:c.danger,!d.sent)
 if(d.sent)route([[2.1,2.8,-.11],s.screened?[3.06,2.77,.35]:[4.11,2.73,.81]],d.visible?green:c.danger,true)
 pin([-.62,2.05,z+.11],'检测|Detection',b,true,d.detected)
 pin([2.1,3.21,0],'提示|Signal',e,true,d.sent)
 pin([-3.45,1.49,.62],'事件|Event',a,false,!!s.event)
 pin([3.14,.5,1.08],'视线|View',f,false,!!s.screened)
 return [0,1.79,0]
}
add({
 key:'alarm',title:'报警条件与信息传达|Alarm condition and signal path',clause:'12.2 · 12.3',short:'报警|Alarms',control:'传达链|Signal chain',
 question:'事件发生、系统识别、信号可见，是同一件事吗？|Is detection the same as a visible signal?',
 intro:'从左往右看事件、检测、视觉提示和观察位置。画面只演示一个虚构视觉通道的逻辑，未生成报警声或标准信号。|Follow event, detection, visual output and observer. One fictitious visual channel only. No alarm tones or prescribed signals.',
 hint:'依次点左侧事件柱、中间屏幕、提示头和右侧挡片，观察路径停在哪里。|Tap the event, detector, indicator and screen to see where the chain stops.',
 fields:[choice('event','事件|Event',['无|Absent','发生|Present'],1),choice('missed','检测模型|Detection',['识别|Detect','漏检|Miss']),choice('notify','视觉信号通道|Visual channel',['不可用|Lost','可用|Available'],1),choice('screened','观察视线|Line of sight',['通畅|Clear','遮挡|Blocked'])],
 draw:alarmScene,view:{yaw:-.32,pitch:.32},
 result(s){
  const d=alarmData(s)
  return {rows:[['事件已识别|Detected',d.detected?'是|Yes':'否|No'],['视觉提示|Visual signal',d.visible?'视线可达|In view':d.sent?'已发出，受挡|Sent, blocked':'未发出|Absent']],legend:'依次观察事件、检测、提示头和观察点。色彩仅用于区分阶段。|Event, detector, indicator and observer. Colors only distinguish stages.',
   note:'未模拟优先级、音型、延迟、确认或人员响应。|No priorities, sounds, delays, acknowledgement or human response modeled.',
   effect:!s.event?'没有输入事件，无法由静止画面证明通道可用。|With no input event a quiet display says little about channel availability.':!d.detected?'事件未被识别，后续通道即使可用也收不到提示请求。|The event went undetected. Even an available channel receives no request.':!d.sent?'检测端已有记录，但没有发出视觉提示，需区分检测与信号输出。|A record exists but no visual signal was emitted. Trace the output stage separately.':!d.visible?'提示已发出，观察位置受遮挡。提示日志不能证明人能看见。|The signal is emitted but blocked. A log does not establish visibility.':'选定位置有视线，是否引起注意、是否被正确理解仍需使用情景证据。|There is a line of sight. Attention and comprehension require separate use evidence.'}
 }
})
