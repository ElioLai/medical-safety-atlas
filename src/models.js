const builders=[null,protectiveEarth,leakage,singleFault,separation]

function protectiveEarth(p,s){
  const {c,box,disc,ring,mark,cable,pin,route,plinth,metal,screw,top,soft}=p
  const lift=s.spread?.78:0
  const jointColor=s.joint>1?c.danger:c.gold
  const leadColor=s.lead>1?c.danger:c.teal
  plinth(11.2,5.4,'PE   /   CLASS I',c.teal)
  // Cutaway shell and rolled lip. The "exploded" view offsets visible layers only.
  box([-2.7,.48,0],[5.45,.38,4.45],c.steel,.1,'explode',undefined,metal)
  box([-4.95,1.78,0],[.70,2.84,4.47],c.case,.2,'explode',undefined,metal)
  box([-2.72,1.72,-1.96],[5.16,2.72,.47],c.case,.14,'explode',undefined,metal)
  box([-2.74,3.08,-1.92],[5.1,.24,.65],c.trim,.08,'explode')
  for(let i=0;i<11;i++)box([-4.31+i*.325,2.33,-1.712],[.15,.88,.05],c.dark,.025,'explode')
  box([-3.55,1.23,-1.704],[1.44,.49,.06],c.dark,.03,'explode')
  mark([-3.55,1.23,-1.67],[1.25,.32],'CLASS I','#e6f5ff',undefined,'explode')
  for(const z of [-1.72,1.75])screw(-4.93,3.21,z,.165,'explode')
  for(const x of [-4.05,-2.45])screw(x,.68,1.71,.135,'explode')
  // Magnified joint assembly with a copper interface and a captive fastener.
  box([-.54,.66,.16],[3.08,.64,3.05],c.trim,.1,'jointPreset',undefined,metal)
  box([-.54,.99,.16],[3.04,.09,3.01],c.porcelain,.035,'jointPreset')
  const x=-.55,z=.18
  const y=1.3+lift
  disc([x,1.10+lift*.16,z],1.03,.14,jointColor,'jointPreset',undefined,metal)
  disc([x,1.2+lift*.48,z],.96,.07,s.joint>1?'#be5d29':'#f6cf86','jointPreset')
  disc([x,y,z],.85,.17,c.copper,'jointPreset',undefined,metal)
  box([.23,y,.18],[1.55,.16,.69],c.copper,.06,'jointPreset',undefined,metal)
  disc([x,y+.13+lift*.31,z],.74,.15,c.steel,'jointPreset',undefined,metal)
  ring([x,y+.22+lift*.32,z],.57,.064,c.dark,'jointPreset')
  disc([x,y+.47+lift*.65,z],.55,.47,c.steel,'jointPreset',undefined,metal,6)
  disc([x,y+.73+lift*.65,z],.28,.085,c.trim,'jointPreset',undefined,metal)
  box([x,y+.78+lift*.65,z],[.32,.022,.08],c.dark,.01,'jointPreset',[0,.55,0])
  if(s.spread)disc([x,1.98,z],.17,2.0,c.steel,'jointPreset')
  // A ribbon follows the jacket as a material cue, never a mains connection diagram.
  const linePoints=[[.82,y,.18],[1.61,y+.02,.18],[2.38,y+.71,.01],[3.40,2.22,-.43],[4.35,1.44,-.63],[4.41,.85,-.63]]
  box([1.06,y,.18],[.63,.5,.7],c.dark,.12,'leadPreset')
  cable(linePoints,.255,leadColor,'leadPreset')
  cable(linePoints.map(([a,b,d])=>[a,b,d+.219]),.088,'#f7d34d','leadPreset')
  disc([4.41,.63,-.63],.66,.67,c.dark,'leadPreset')
  disc([4.41,.97,-.63],.49,.11,c.steel,'leadPreset',undefined,metal)
  box([3.22,.34,1.3],[2.75,.14,1.12],c.dark,.068,'leadPreset')
  mark([3.22,.416,1.3],[1.94,.75],'PE','#d5fff5',top,'leadPreset')
  if(!soft)for(let i=0;i<6;i++)box([1.77+i*.4,.3,-1.86],[.23,.04,.33],c.trim,.02)
  const pts=[[-3.91,.92,-1.5],[-3.91,.73,.2],[-1.87,.74,.19],[x,1.13,.19],[x,y,.19]]
  route(pts,s.joint>1?c.danger:blue)
  route([[x,y,.19],...linePoints],s.lead>1?c.danger:green,false,true)
  pin([-3.35,2.95,-1.65],s.spread?'合拢分层|Collapse':'展开分层|Explode','explode',true,!!s.spread)
  pin([x,1.1+lift*.16,z+.96],t('接触界面|Joint')+' '+short(s.joint)+'×','jointPreset',false,s.joint!==1)
  pin([3.42,2.38,-.45],t('PE 导体|PE lead')+' '+short(s.lead)+'×','leadPreset',true,s.lead!==1)
  return [0,1.58,0]
}

function leakage(p,s){
  const {c,disc,box,orb,mark,cable,pin,route,ring,plinth,scope,front,metal,top,soft}=p
  const m=s.mode,col=i=>i===m?c.blue:c.trim
  plinth(11.6,6.55,'AC   /   PATHS')
  // Monitor, exposed touch surface and conceptual coupling plates.
  box([-3.38,.48,-.86],[3.95,.44,2.6],c.trim,.2,'m0')
  box([-3.38,2.04,-1.07],[4.04,3.16,1.64],c.porcelain,.29,'m1')
  box([-3.38,2.04,-1.6],[4.07,2.94,.35],c.case,.17,'m1')
  scope(-3.61,2.37,-.214,2.90,1.62,'#45e9d6','coupling',leakData(s).ratio,s.frequency)
  for(let i=0;i<5;i++)box([-4.64+i*.4,1.10,-.208],[.26,.2,.13],i===0?c.teal:c.trim,.06,'m1')
  disc([-2.02,1.12,-.15],.37,.23,c.dark,'m1',front,metal)
  disc([-2.02,1.12,-.025],.29,.11,col(1),'m1',front)
  ring([-2.02,1.12,.05],.25,.025,c.porcelain,'m1',[0,0,0])
  for(let i=0;i<6;i++)box([-1.343,2.84-i*.265,-1.05],[.04,.115,.76],c.dark,.02,'m1')
  const sep=.11+.61/s.caps[m]
  for(const k of [-1,1])box([-.39+k*sep/2,1.98,-.89],[.11,1.51,1.29],k<0?c.gold:c.cyan,.045,'coupling',undefined,metal)
  box([-.39,.78,-.89],[1.17,.93,1.35],c.case,.075,'coupling')
  mark([-.39,.87,-.20],[.85,.47],'C','#21405d',undefined,'coupling')
  // Body surrogate on a contoured platform. No patient likeness or real setup.
  box([3.03,.61,-.14],[3.95,.65,5.48],c.steel,.25,'m2')
  box([3.03,1,-.14],[3.8,.42,5.27],'#c8e2ef',.19,'m2')
  box([3.03,1.27,-1.98],[2.85,.36,1.44],c.porcelain,.16,'m2')
  orb([3.03,1.69,-1.93],[.65,.54,.68],'#d6ab8a','m2')
  orb([3.03,1.66,-2.25],[.66,.53,.44],c.dark,'m2')
  box([3.03,1.54,.57],[1.95,.72,3.25],'#70c5c2',.34,'m2')
  box([3.03,1.57,1.28],[2.13,.75,1.86],'#53acb5',.36,'m2')
  for(const k of [-1,1]){
    box([3.03+1.17*k,1.48,-.01],[.44,.51,1.93],'#87d3d0',.21,'m2')
    orb([3.03+1.17*k,1.47,.96],[.22,.22,.34],'#d6ab8a','m2')
    const px=3.03+.55*k,idx=k<0?2:3
    disc([px,1.94,-.43],.35,.12,c.porcelain,'m'+idx)
    disc([px,2.03,-.43],.26,.10,col(idx),'m'+idx)
    mark([px,2.09,-.43],[.39,.37],k<0?'A':'B','#fff',top,'m'+idx)
  }
  // Fixed visual branch endpoints. Each displayed route is partial, not a wiring diagram.
  const earth=[-.54,.53,2.32],pe=[-4.31,.77,1.54],body=[2.99,1.98,.31]
  box([-4.31,.53,1.54],[1.47,.5,1.06],col(0),.14,'m0')
  mark([-4.31,.79,1.54],[1.18,.66],'PE','#fff',top,'m0')
  disc([-.54,.4,2.32],.62,.26,c.dark)
  for(let i=0;i<3;i++)box([-.54,.54,2.35+i*.128],[.64-i*.175,.035,.05],c.porcelain)
  box([-.54,.54,2.15],[.052,.038,.36],c.porcelain)
  disc([-2.02,.53,1.38],.48,.51,col(1),'m1')
  mark([-2.02,.79,1.38],[.71,.36],'Z','#fff',top,'m1')
  const origin=[-.39,2.69,-.89],A=[2.48,2.15,-.43],B=[3.58,2.15,-.43]
  const curves=[
    [origin,[-.92,.68,-.02],[-2.81,.59,.58],[-4.10,.79,.63],pe,[-3.64,.71,2.5],earth],
    [origin,[-1.25,1.51,-.2],[-2.02,1.12,.08],[-2.02,.93,1.38],earth],
    [origin,[1.11,2.61,-.14],A,body,[2.15,1.56,1.78],earth],
    [A,[2.55,2,.21],body,[3.48,2,.21],B]
  ]
  const pts=curves[m]
  if(!soft)cable(pts,.037,m===3?c.teal:c.blue,'m'+m)
  route(pts,m===3?green:blue,false,true)
  pin([-.39+sep/2,2.73,-.89],'C '+short(s.caps[m])+'×','coupling',false,s.caps[m]!==1)
  pin(pe,'对地|Earth','m0',false,m===0)
  pin([-2.02,1.12,.08],'接触|Touch','m1',true,m===1)
  pin(A,'患者 A|Patient A','m2',true,m===2)
  pin(B,'辅助 A–B|Aux A–B','m3',false,m===3)
  return [0,1.76,0]
}

function singleFault(p,s){
  const {c,box,disc,mark,pin,route,plinth,scope,metal,front,top,screw,soft}=p
  const d=faultData(s)
  plinth(11.6,5.45,'NC   /   SFC')
  // Two protective screens and interchangeable bases. Motion denotes loss of function.
  box([-4.16,.56,0],[2.5,.55,3.45],c.trim,.14)
  box([-4.16,1.7,0],[2.22,2.05,2.87],c.dark,.16)
  box([-4.16,2.76,0],[2.27,.17,2.94],c.steel,.08)
  for(let i=0;i<7;i++)box([-4.94+i*.26,2.857,0],[.1,.032,1.87],c.dark,.013)
  mark([-4.16,1.84,1.44],[1.6,.49],'SOURCE','#fff')
  box([-4.16,1.33,1.44],[.72,.115,.044],c.gold,.022)
  disc([-3,1.72,0],.54,.16,c.gold,'',[0,0,Math.PI/2],metal)
  const mountFail=d.event===3
  if(s.shared){
    box([0,.5,mountFail?.22:0],[4.68,.4,3.71],mountFail?c.danger:c.trim,.1,'support')
    mark([0,.5,mountFail?2.084:1.86],[2.64,.32],'A + B','#fff',undefined,'support')
  }
  for(const k of [-1,1]){
    const a=k<0,tag=a?'A':'B',lost=a?d.a:d.b,x=k*1.43
    const action=a?'guardA':'guardB'
    const displacement=lost?.27:0
    const color=lost?c.danger:(a?c.blue:c.teal)
    if(!s.shared)box([x,.5,a&&mountFail?.22:0],[1.42,.4,3.71],a&&mountFail?c.danger:c.trim,.1,'support')
    for(const side of [-1,1])screw(x+.42,.71,1.44*side,.113,'support')
    box([x,.88,0],[.64,.46,3.14],c.dark,.08,action)
    if(!lost)box([x,1.98,displacement],[.17,2.26,2.71],color,.06,action,undefined,{opacity:lost?.23:.44})
    for(const side of [-1,1]){
      box([x,2.11,displacement+side*1.33],[.29,2.47,.16],color,.06,action)
      box([x,2.1+side*1.18,displacement],[.3,.18,2.76],color,.055,action)
    }
    box([x,2.36,displacement+1.44],[.69,.73,.115],color,.052,action)
    mark([x,2.36,displacement+1.505],[.56,.62],tag,'#fff',undefined,action)
    if(lost){
      for(const r of [-.73,.73])box([x,1.54,displacement+1.44],[.83,.135,.14],c.coral,.04,action,[0,0,r])
    }else if(!soft){
      for(let j=0;j<4;j++)box([x,1.39+j*.38,0],[.18,.026,2.18],color,.01,action)
    }
    pin([x,3.26,displacement],(a?'甲':'乙')+(lost?' · 失效':' · 在位')+'|'+tag+(lost?' · lost':' · present'),action,true,!!lost)
  }
  box([4.13,.52,-.12],[2.05,.52,2.68],c.steel,.12)
  box([4.13,1.73,-.57],[2.14,2.25,1.36],c.case,.20)
  box([4.13,2.04,.14],[1.60,1.07,.13],c.deep,.06)
  mark([4.13,2.04,.213],[1.38,.6],'EP ?',d.event?'#ffd077':'#65e3db')
  mark([4.13,1.085,.12],[1.55,.37],'REVIEW',c.dark)
  for(let i=0;i<4;i++)box([3.50+i*.42,.808,.84],[.25,.12,.3],c.trim,.04)
  pin([s.shared?0:-1.42,.58,1.83],s.shared?'共用支座|Shared mount':'独立支座|Split mounts','support',false,!!s.shared)
  const end=d.pending?[-1.43,.72,1.58]:[d.a?d.b?3.1:1.27:-1.6,1.91,0]
  if(d.pending)route([[-1.44,.76,-1.2],end],c.danger,true)
  else route([[-2.88,1.91,0],end],d.left===0?c.coral:blue,true)
  return [0,1.58,.12]
}

function separation(p,s){
  const {c,box,disc,cable,mark,pin,route,plinth,board,chip,ring,top,front,metal,soft}=p
  const d=mopData(s)
  plinth(11.9,6.8,'M O P   /   REVIEW',c.teal)
  // One isolation boundary common to both destination examples.
  board(-3.0,.56,0,4.83,5.32,'module')
  board(3.0,.56,0,4.83,5.32,'target')
  box([0,.34,0],[.83,.12,5.93],c.trim,.05)
  for(let j=0;j<13;j++)box([0,.43,-2.71+j*.45],[.09,.05,.25],c.porcelain,.01)
  for(const x of [-4.34,-3.31]){
    disc([x,1.34,-1.30],.45,1.36,c.deep,'module')
    disc([x,2.03,-1.3],.428,.048,c.steel,'module',undefined,metal)
    box([x,2.06,-1.3],[.52,.02,.055],c.trim,0,'module')
  }
  box([-3.84,1.23,.81],[1.81,1.15,1.88],c.dark,.1,'module')
  box([-3.84,1.25,.81],[1.84,.61,1.91],c.gold,.055,'module')
  for(let j=0;j<3;j++)box([-4.4+j*.57,1.83,.81],[.29,.095,1.63],c.trim,.04,'module')
  const modColor=d.aligned?c.blue:c.danger
  chip(0,.72,.79,2.69,1.68,'module',c.dark)
  box([0,1.34,.79],[2.58,.82,1.55],modColor,.105,'module')
  mark([0,1.76,.50],[2.19,.64],['MOOP','MOPP','?'][s.record],'#fff',top,'module')
  mark([0,1.36,1.577],[1.78,.45],'ISO','#fff',undefined,'module')
  // Separate accessory route has its own record, independent of the main package.
  const signal=s.parallel?(s.checked?c.teal:c.danger):c.trim
  for(const side of [-1,1]){
    box([1.66*side,.84,-1.64],[.76,.47,.94],c.dark,.064,'signal')
    for(let j=0;j<3;j++)box([side*(1.45+j*.21),1.11,-1.64],[.081,.115,.6],c.gold,.03,'signal')
  }
  if(s.parallel){
    const pts=[[-1.66,1.05,-1.64],[-1.25,1.75,-1.64],[0,1.87,-1.64],[1.25,1.75,-1.64],[1.66,1.05,-1.64]]
    for(let j=-1;j<=1;j++)cable(pts.map(([x,y,z])=>[x,y,z+j*.19]),.099,j===0?c.case:signal,'signal')
    box([0,1.87,-1.64],[.87,.66,.99],signal,.08,'signal')
    mark([0,2.21,-1.64],[.74,.62],s.checked?'SIG':'?','#fff',top,'signal')
    route(pts,signal,true,true)
  }else{
    box([0,.53,-1.64],[1.13,.18,.79],c.case,.055,'signal')
    mark([0,.63,-1.64],[.94,.64],'+ SIG',c.dark,top,'signal')
  }
  chip(2.28,.65,.57,.84,1.12,'target',c.deep)
  const op=s.mode?c.steel:c.blue,pt=s.mode?c.teal:c.steel
  box([4.04,1.28,-1.23],[1.84,1.31,1.94],c.case,.16,'m0')
  disc([4.04,2.04,-1.23],.71,.24,c.dark,'m0')
  disc([4.04,2.30,-1.23],.58,.48,op,'m0')
  box([4.04,2.55,-1.5],[.088,.035,.38],c.porcelain,.01,'m0')
  ring([4.04,1.96,-1.23],.78,.039,c.gold,'m0')
  box([4.04,1.29,1.27],[1.88,1.33,1.71],pt,.19,'m1')
  for(let i=0;i<2;i++){
    const x=3.61+i*.85
    disc([x,1.32,2.12],.284,.18,c.porcelain,'m1',front)
    disc([x,1.32,2.22],.17,.092,c.deep,'m1',front)
    disc([x,1.32,2.27],.066,.067,c.gold,'m1',front)
  }
  mark([4.04,1.97,1.27],[1.6,.63],'AP','#fff',top,'m1')
  const branch=s.mode?[4.04,1.98,1.27]:[4.04,2.56,-1.23]
  route([[-3.84,1.93,.81],[-1.55,1.78,1.40],[1.55,1.78,1.40],[2.45,1.48,.81],branch],s.mode?green:blue,true)
  pin([0,1.31,1.59],'模块资料|Module','module',false,!d.aligned)
  pin([-.55,s.parallel?2.19:.64,-1.64],s.parallel?'信号支路|Signal link':'添加支路|Add signal','signal',true,!!s.parallel)
  pin([4.04,2.57,-1.23],'操作旋钮|Operator','m0',true,!s.mode)
  pin([4.04,1.35,2.22],'患者接口|Patient','m1',false,!!s.mode)
  return [0,1.18,0]
}
