// Dimensionless ratios, illustrative hypotheses only. No limits or compliance scores.
const initialState=i=>i>=5?{...extensions[i].initial}:[
  {mode:1,gap:6,width:2,depth:1.4,height:2,bridge:0,filter:0},
  {mode:0,joint:1,lead:1,current:1,spread:0},
  {mode:0,caps:[1,1,1,1],frequency:1},
  {mode:0,shared:0,step:2},
  {mode:0,record:0,parallel:0,checked:0}
][i]
const initialView=i=>i>=5?{yaw:.29,pitch:.41,zoom:1,...extensions[i].view}:i?{yaw:[0,.34,.31,.34,-.35][i],pitch:[0,.49,.48,.46,.61][i],zoom:1}:{yaw:.32,pitch:.43,zoom:1}
const topics=[
  ['平板|Flat','矩形槽|Groove','一体挡板|Rib'],
  ['基准连接|Reference','界面电阻升高|Higher joint R'],
  ['对地|Earth','接触|Touch','患者|Patient','患者辅助|Auxiliary'],
  ['正常 NC|Normal','甲失效|Loss A','乙失效|Loss B','支座事件|Mount event'],
  ['操作者|Operator','患者|Patient']]
const branchNames=['对地漏电流|Earth leakage','接触电流|Touch current','患者漏电流|Patient leakage','患者辅助电流|Patient auxiliary current']
const branchRoutes=[
  '耦合源 → PE 导体 → 地|Coupling → PE conductor → earth',
  '可触及面 → 人体等效 → 地|Accessible surface → body model → earth',
  '连接 A → 患者等效 → 地|Connection A → patient model → earth',
  '连接 A → 患者等效 → 连接 B|Connection A → patient model → B'
]
const stepLabels=['初始状态|Initial state','起始事件|Initiating event','后果追踪|Consequences']
const refKinds=['仅 MOOP|MOOP only','仅 MOPP|MOPP only','缺资料|Unknown']
function peData(s){
  const total=s.joint+s.lead
  return {total:total/2,drop:total*s.current/2,percent:Math.round(100*s.joint/total),
          jointDrop:s.joint*s.current/2,leadDrop:s.lead*s.current/2}
}
function leakData(s){
  return {c:s.caps[s.mode],ratio:s.frequency*s.caps[s.mode],list:s.caps.map(c=>c*s.frequency)}
}
function faultData(s){
  // The mount event is one cause. Only this event can propagate to the second guard.
  const event=s.step>0?s.mode:0
  const pending=event===3 && s.step===1
  const a=event===1 || event===3 && !pending
  const b=event===2 || event===3 && !pending && !!s.shared
  return {event,a,b,pending,left:pending?null:2-Number(a)-Number(b)}
}
function mopData(s){
  return {target:s.mode?'MOPP':'MOOP',aligned:s.mode===s.record,
    signal:s.parallel?s.checked?'资料已列|Record listed':'资料缺失|No record':'无此支路|Absent'}
}
function selectMode(n){
  state.mode=n
  if(lab===1)Object.assign(state,{joint:n?3:1,lead:1,current:1})
  if(lab===3)state.step=2
}
const factor=x=>x.toFixed(2)+' ×'
const short=x=>Number(x.toFixed(2)).toString()
function observation(){
  let s=state,m=s.mode
  if(lab===1){
    const {percent,drop,jointDrop,leadDrop,total}=peData(s)
    return {
      read:row('相对总压降|Relative drop',factor(drop))+row('总电阻比|Total R ratio',factor(total))+
        '<div class="meter"><i style="width:'+percent+'%"></i></div><div class="row parts"><span>'+t('界面 |Joint ')+percent+'%</span><span>'+t('导体 |Lead ')+(100-percent)+'%</span></div><small>'+t('占总压降的比例 · 基准两段等阻|Share of drop · equal baseline resistances')+'</small>',
      effect:t('按基准总压降折算，界面占 |In units of baseline total drop, joint ')+short(jointDrop)+t('，导体占 | plus lead ')+short(leadDrop)+t('，合计 | gives ')+short(drop)+t(' 倍。| ×. ')+t(s.joint===s.lead?'两段分担相同。|Both segments contribute equally.':s.joint>s.lead?'界面贡献更大，先核对接触面证据。|The joint dominates. Review contact records first.':'导体贡献更大，需核对导体路径。|The lead dominates. Review its path.')
    }
  }
  if(lab===2){
    const d=leakData(s)
    return {
      read:row('容性分量比|Relative AC term',factor(d.ratio))+'<div class="bars">'+d.list.map((v,i)=>'<span class="'+(i===m?'active':'')+'"><i style="height:'+Math.max(1,36*v/4)+'px"></i>'+t(['地|PE','接触|Touch','患者|Pt','辅助|Aux'][i])+' '+short(v)+'</span>').join('')+'</div><small>'+t('各自基准为 1，不能比较实际电流大小。|Each baseline is 1. No absolute comparison.')+'</small>',
      effect:t(branchNames[m])+' · '+t(branchRoutes[m])+(en?'. ':'。')+
        t(m===3?'仅示例无意产生生理效应的差模容性分量，不经过地。|Only an illustrative differential capacitive term without intended physiological effect. No earth endpoint.':'只改变本支路的耦合，其他柱不动。频率是四个示例的共同变量。|Only the selected coupling changes. Frequency affects all four examples.')
    }
  }
  if(lab===3){
    const d=faultData(s)
    const desc=!d.event?'初始两道屏障都在位。只选择一个起始事件，观察其后果。|Both guards start in place. Select one event and inspect its consequences.':
       d.pending?'假设甲侧支座发生位移。进入后果追踪，看支撑结构影响了哪些屏障。|The A-side mount shifts. Advance to see which guards depend on it.':
       d.b&&d.a?'本例假设共用支座位移会带走两道屏障。起始事件仍只有一个，需追踪共同原因。|One shared mount shift displaces both guards in this example. One cause, two losses.':
       d.b?'乙失效，甲仍在位。追踪甲能否独立承担应力，再看基本性能。|B is lost. Check residual stress on A and essential performance.':
       d.event===3?'支座相互独立，本例只影响甲。乙的独立性仍须有结构证据。|Separate mounts confine the effect to A in this example. Verify the independence of B.':'甲失效，乙仍在位。不能仅凭数量判断风险是否可接受。|A is lost. B remains. Count alone cannot establish acceptable risk.'
    return {
      read:row('起始事件|Initiating events',d.event?'1 · SFC':'0 · NC')+row('在位屏障|Guards present',d.pending?t('待追踪|Pending'):d.left+' / 2')+'<small>'+t('屏障数只描述模型，不等于防护措施等级。|Model count only. No protection rating.')+'</small>',
      effect:t(desc)
    }
  }
  const d=mopData(s)
  return {
    read:row('核对目标|Review target',d.target)+'<div class="checkline">'+t('主模块|Module')+'　'+t(d.aligned?'对象一致|Target matches':s.record===2?'缺资料|No record':'对象待核|Check scope')+'</div><div class="checkline">'+t('信号支路|Signal')+'　'+t(d.signal)+'</div><small>'+t('整机工作条件和试验证据仍待复核。|Equipment conditions and tests still need review.')+'</small>',
    effect:t(s.mode?'患者连接涉及患者防护。|Review patient protection at the patient connection. ':'本例旋钮仅供操作者接触。|The knob is operator-only in this example. ')+
      t(!d.aligned?'现有模块资料未明确覆盖所选对象，不能直接换算。|The record does not explicitly cover this target. Do not convert ratings. ':s.parallel&&!s.checked?'信号通道绕过主模块，单看模块资料会漏掉一条路径。|A signal route bypasses the module. Its evidence is missing.':'即使对象一致，也要核对板上距离、工作电压和相应电流记录。|Even with a matching target, review board spacing, working voltage and relevant current records.')
  }
}
