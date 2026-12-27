// One temporary reference per experiment. Restore by swapping, without persisting data.
const references=Array(5).fill(null)
const asLength=v=>v.toFixed(2)+' mm'
const multiplier=n=>short(n)+' ×'
function comparisonRows(s){
  if(extensions[lab])return extraCompare(extensions[lab],s)
  if(!lab){
    const {air,surface,distance}=sectionData(s)
    const dim=s.mode===1?s.depth:s.height
    return [
      ['结构|Shape',t(topics[0][s.mode])],
      ['间距|Gap',asLength(s.gap)],
      ['宽度|Width',s.mode?asLength(s.width):'—'],
      ['深度 / 高度|Depth / height',s.mode?asLength(dim):'—'],
      ['槽壁|Walls',s.mode===1?t(s.bridge?'跨槽|Bridged':'计入|Counted'):'—'],
      ['电气间隙|Clearance',asLength(distance(air))],
      ['爬电距离|Creepage',asLength(distance(surface))]
    ]
  }
  if(lab===1){
    const d=peData(s)
    return [['界面电阻|Joint R',multiplier(s.joint)],['导体电阻|Lead R',multiplier(s.lead)],
      ['假设电流|Current',multiplier(s.current)],['界面份额|Joint share',d.percent+'%'],
      ['总电阻比|Total R',factor(d.total)],['总压降比|Drop',factor(d.drop)]]
  }
  if(lab===2){
    const d=leakData(s)
    return [
      ['支路|Branch',t(topics[2][s.mode])],['共同频率|Frequency',multiplier(s.frequency)],
      ['所选 C|Selected C',multiplier(d.c)],
      ...d.list.map((v,i)=>[topics[2][i],factor(v)])
    ]
  }
  if(lab===3){
    const d=faultData(s)
    const guard=lost=>t(d.pending?'待追踪|Pending':lost?'失效|Lost':'在位|Present')
    return [['情景|Scenario',t(topics[3][s.mode])],['支座|Mount',t(s.shared?'共用|Shared':'独立|Split')],
      ['阶段|Stage',s.mode?t(stepLabels[s.step]):'NC'],['起始事件|Events',d.event?'1':'0'],
      ['甲|A',guard(d.a)],['乙|B',guard(d.b)]]
  }
  return [['对象|Target',mopData(s).target],['主模块|Module',t(refKinds[s.record])],
    ['信号路径|Signal',t(mopData(s).signal)],['整机条件|Conditions',t('待复核|Open')]]
}
function comparison(){
  const saved=references[lab]
  if(!saved){$('comparison').innerHTML='';return}
  const before=comparisonRows(saved),now=comparisonRows(state)
  const rows=now.map(([name,val],i)=>{
    const changed=before[i][1]!==val
    return '<tr class="'+(changed?'diff':'')+'"><th scope="row">'+t(name)+'</th><td>'+before[i][1]+'</td><td>'+(changed?'<span aria-hidden="true">→ </span>':'')+val+'</td></tr>'
  }).join('')
  const note=extensions[lab]?.result(state).note??['固定截面 · 单位 mm|Fixed section · mm','比值以两段基准等阻为前提。|Ratios assume equal baseline resistances.',
  '四条路径各自归一化，只在同一行内比较。|Separate baselines. Compare within each row only.',
  '在位只描述模型状态。|Presence describes model state only.','只比较资料范围，不对设备评级。|Claim scope only. No equipment rating.'][lab]
  $('comparison').innerHTML='<div class="row"><h2>'+t('实验对照|Compare')+'</h2><div class="group">'+btn('swap','交换|Swap')+btn('clearRef','清除|Clear','plain')+'</div></div>'+
    '<table><thead><tr><th>'+t('项目|Item')+'</th><th>'+t('已记下|Saved')+'</th><th>'+t('当前|Current')+'</th></tr></thead><tbody>'+rows+'</tbody></table><small>'+t(note)+'</small>'
}
