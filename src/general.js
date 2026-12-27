// Evidence desks use imaginary records only. The drawings, colors and symbols
// are original teaching aids. They are not reproductions of product markings.
function dossier(p,x,y,z,code,lines,action,flag=false,w=2.4,h=3.48){
 const {c,box,mark}=p
 const tone=flag?c.danger:c.blue,top=y+h/2
 box([x,y,z],[w,h,.18],c.trim,.091,action)
 box([x,y,z+.09],[w-.15,h-.18,.096],c.porcelain,.047,action)
 box([x,top-.57,z+.154],[w-.32,.62,.04],tone,.021,action)
 mark([x,top-.57,z+.19],[w-.49,.44],code,'#ffffff',undefined,action)
 box([x,top-.04,z+.124],[w*.38,.22,.13],c.dark,.05,action)
 const base=top-1.26
 lines.forEach((str,i)=>{
  const py=base-i*.61
  mark([x,py,z+.167],[w-.6,.405],str,c.dark,undefined,action)
  box([x,py-.262,z+.154],[w-.5,.023,.022],c.case,0,action)
 })
 for(let k=0;k<3;k++)box([x+(k-1)*w*.242,y-h*.404,z+.154],[w*.188,.084,.029],k===0?tone:c.steel,.016,action)
 box([x,y-h*.5-.06,z],[w+.16,.21,.94],c.dark,.088,action)
}
function scopeScene(p,s){
 const {c,pin,box,route,disc}=p
 const a=change('alarmScope'),b=change('particular'),e=change('editionRef')
 p.plinth(9.36,4.5,'SCOPE   /   EDITION')
 dossier(p,-3,2.24,-.36,'1–8',[s.alarmScope?'ALARM':'?','SCOPE',s.alarmScope?'REVIEW':'OPEN'],a,!!s.alarmScope)
 dossier(p,3,2.24,-.36,'2–xx',['DEVICE','SCOPE',['?','IN','OUT'][s.particular]],b,!s.particular)
 consoleUnit(p,0,.24,s.editionRef?'Ed. 3.2':'Ed. ?',e,s.editionRef?'#9aede2':'#ffbd79')
 if(s.alarmScope){
  disc([0,3.45,.2],.32,.22,c.dark,a)
  disc([0,3.76,.2],.27,.46,c.cyan,a)
 }else box([0,3.33,.18],[.69,.13,.43],c.trim,.048,a)
 for(const k of [-1,1])route([[1.09*k,1.46,.81],[1.61*k,1.21,.18],[2.24*k,1.18,-.17]],(k>0?!s.particular:s.alarmScope)?c.danger:blue,true)
 pin([-2.98,3.44,-.19],'报警功能|Alarm use',a,true,!!s.alarmScope)
 pin([3.08,3.37,-.19],'专用范围|Particular',b,true,s.particular>0)
 pin([0,2.53,.99],'版本|Edition',e,false,!!s.editionRef)
 return [0,2,0]
}
add({
 key:'scope',title:'通用、并列与专用标准|General, collateral and particular standards',clause:'1–3',short:'标准范围|Scope',control:'适用性记录|Applicability',
 question:'有了通用标准，还要查什么？|What else should accompany the general standard?',
 intro:'从预期用途、产品定义和术语开始，分开核对通用标准版本、并列主题和特定产品的专用文件。本桌只举报警系统为例。|Start from intended use, product definitions and terms. Check the general edition, collateral topics and product-specific documents. This desk uses alarms as one example.',
 hint:'点左卡改变功能，点右卡更改某一候选专用文件的筛查结果。中间屏幕切换版本记录。|Tap the left card for function, right for the recorded scope decision on one candidate and center for edition evidence.',
 fields:[choice('alarmScope','产品功能|Product function',['未列报警|Unlisted','有报警系统|Alarm system'],1),choice('particular','候选专用文件范围记录|One particular scope record',['未核|Open','适用|In','不适用|Out']),choice('editionRef','引用版本|Edition record',['缺失|Missing','已标出|Listed'],1)],
 draw:scopeScene,view:{yaw:.19,pitch:.28},
 result(s){
  return {rows:[['并列主题|Collateral topic',s.alarmScope?'查 1-8|Check 1-8':'待筛查|Screen'],['专用文件|Particular',['未核定|Open','逐项比对|Compare','保留理由|Keep rationale'][s.particular]]],note:'只演示检索顺序。1-8 指 IEC 60601-1-8，2-xx 为虚构候选占位符。|Reading aid only. 1-8 means IEC 60601-1-8. 2-xx is a placeholder.',
   legend:'中间为通用标准版本，左右分别为并列主题和专用文件。|General edition in the middle. Collateral and particular records on either side.',
   effect:!s.editionRef?'版本缺失。先核对适用地区、版本、修订与规范性引用，再比较条款。|Edition missing. Identify jurisdiction, editions, amendments and normative references.':!s.particular?'专用范围尚未查清。需按预期用途和定义核对适用范围及排除项。|Particular scope is unresolved. Review intended use, definitions, scope and exclusions.':s.particular===1?'专用文件记录为适用。继续整理它对通用和并列要求的修改或补充。|A particular document was marked in scope. Trace how it modifies or supplements other requirements.':'只排除了这一候选文件。保存范围判断依据，并继续核查其他适用文件。|Only one candidate is out of scope. Keep the rationale and review other applicable documents.'}
 }
})

function planScene(p,s){
 const {c,box,disc,route,pin,mark}=p
 const a=change('variant'),b=change('condition'),e=change('performance'),f=change('basis')
 p.plinth(9.43,4.72,'RISK   /   RECORD')
 dossier(p,-3.05,2.27,-.38,'RECORD',['V1','BASE',s.basis?'EP +':'EP ?'],f,!s.basis)
 const z=bodyCase(p,0,1.66,.1,2.77,2.67,2.32,a)
 bluePanel(p,0,1.94,z,2.14,.97,s.variant?'V2':'V1',a)
 vents(p,-.92,1,z+.051,6,a)
 dialKnob(p,.78,1.02,z,.32,s.condition?.98:-.86,b)
 if(s.variant){
  box([0,3.19,0],[1.74,.41,1.35],c.dark,.1,a)
  for(let j=0;j<4;j++)box([-.54+j*.35,3.39,0],[.13,.23,1.14],c.copper,.04,a)
 }
 disc([.89,2.93,.73],.184,.51,s.condition?c.danger:c.mint,b)
 dossier(p,3.05,2.27,-.38,'REVIEW',[s.variant?'V2':'V1',s.condition?'ALT':'BASE',s.performance?'EP ?':'EP +'],e,!!s.performance)
 for(const k of [-1,1])route([[k*2.53,1.39,-.09],[k*1.58,1.46,.16],[k*1.22,1.39,1.3]],s.variant||s.condition?c.danger:blue,true)
 pin([-3,2.1,-.17],'基准记录|Reference',f,true,!!s.basis)
 pin([2.97,1.66,-.17],'功能记录|Function',e,true,!s.performance)
 pin([-.71,2,z+.15],'样机|Sample',a,false,!!s.variant)
 pin([.79,1.03,z+.22],'条件|Condition',b,false,!!s.condition)
 return [0,2.05,0]
}
add({
 key:'plan',title:'基本性能与试验条件|Essential performance and test conditions',clause:'4 · 5',short:'试验策划|Test plan',control:'记录比对|Test records',
 question:'两份结果相近，能直接沿用原结论吗？|Can similar results alone justify reusing a record?',
 intro:'左卡为 V1 基准报告，右卡为当前记录。EP 表示基本性能。本例假定风险分析已识别需观察的一项功能，+ 表示有记录，? 表示缺记录。|Left is a V1 reference and right is the current record. Risk analysis identified one essential performance (EP) function. A plus marks an entry and a question mark a gap.',
 hint:'点设备切换样机，点旋钮改条件，点两份报告分别改变基本性能记录。|Tap the device for version, knob for conditions and each card for its performance record.',
 fields:[choice('variant','当前样机|Current sample',['V1','V2']),choice('condition','当前条件|Conditions',['基准|Base','有变化|Changed']),choice('basis','基准 EP 记录|Reference EP',['缺失|Missing','列出|Listed'],1),choice('performance','当前 EP 记录|Current EP',['列出|Listed','缺失|Missing'],1)],
 draw:planScene,view:{yaw:.24,pitch:.32},
 result(s){
  return {rows:[['样机和条件|Sample and conditions',s.variant||s.condition?'有差异|Differ':'一致|Aligned'],['EP 记录|EP records',s.basis&&!s.performance?'两份列出|Both listed':'存在缺项|Incomplete']],note:'对齐记录只说明可继续审阅。EP 需从风险分析识别。|Aligned records support further review only. Identify EP through risk analysis.',
   legend:'左为基准，右为当前。橙虚线提示版本或条件差异。|Reference left, current right. Orange dashes flag sample or context differences.',
   effect:s.variant?'样机变更。核查变更涉及的危险、风险控制和既有证据的适用性。|Sample changed. Review hazards, controls and applicability of earlier evidence.':s.condition?'两份记录的条件不同，结果差别可能来自环境、负载或工作模式。|Conditions differ. Environment, loading or mode may explain differences.':s.performance||!s.basis?'样机和条件相同，基本性能证据仍有缺项。不能只看外观或是否开机。|Sample and conditions match, but essential performance evidence is missing. Power-up alone is insufficient.':'样机、条件和记录索引已对齐。还需核对功能定义、可接受范围及实际结果。|Records align. Check function definition, acceptance criteria and observed results.'}
 }
})

const opMode=v=>v?'间歇|Intermittent':'连续|Continuous'
function labelData(s){
 const aligned=s.modeLabel===s.modeDoc
 return {aligned,match:s.modeLabel===s.modeDesign&&aligned}
}
function labelScene(p,s){
 const {c,box,mark,pin,route}=p
 const a=change('modeDesign'),b=change('modeLabel'),e=change('modeDoc'),f=change('legible')
 const code=i=>i?'INT':'CONT'
 const z=bodyCase(p,-1.65,2,0,4.61,3.11,2.53,a)
 for(let k of [-1,1])box([-1.65+k*1.47,.36,.11],[.69,.21,1.82],c.dark,.065,a)
 bluePanel(p,-1.62,2.78,z,3.39,.82,'MODE   '+code(s.modeDesign),a)
 box([-2.14,1.49,z+.064],[2.61,1.12,.15],c.trim,.067,b)
 box([-2.14,1.49,z+.15],[2.44,.94,.046],c.porcelain,.027,b)
 mark([-2.14,1.71,z+.18],[2.10,.26],'SAMPLE  ·  02',s.legible?c.dark:c.case,undefined,b)
 mark([-2.14,1.31,z+.18],[2.18,.42],s.legible?code(s.modeLabel):'·   ·   ·',s.legible?c.dark:c.trim,undefined,b)
 dialKnob(p,-.19,1.52,z,.48,s.legible?.56:-1.07,f,s.legible?c.blue:c.trim)
 dossier(p,2.42,2.26,-.14,'MANUAL',['02','MODE',code(s.modeDoc)],e,s.modeDoc!==s.modeDesign,2.85)
 route([[-1.26,1.24,z+.21],[.94,1.58,1.03],[2.63,1.5,.08]],s.legible&&labelData(s).match?green:c.danger,true)
 pin([-2.12,2.85,z+.14],'设计资料|Design',a,true)
 pin([2.5,2.74,.12],'随附文件|Manual',e,true)
 pin([-2.07,1.46,z+.21],'铭牌|Marking',b,false)
 pin([-.19,1.62,z+.25],'可读性|Legibility',f,false,!!s.legible)
 return [0,2,.13]
}
add({
 key:'label',title:'分类、标识与随附文件|Classification, markings and documents',clause:'6 · 7 · 15.1',short:'分类标识|Markings',control:'工作模式|Operating mode',
 question:'铭牌与文件写法相同，就一定反映设计吗？|Can identical labels and documents still misstate the design?',
 intro:'选取工作模式作为一个分类维度。CONT 和 INT 是本课简写。把批准的设计资料、外部标识与随附文件分三处记录，再看标识能否辨认。|Mode of operation is one classification dimension. CONT and INT are lesson shorthand. Compare design records, marking and documentation, then examine readability.',
 hint:'点大屏切换设计记录，点铭牌和文件各改一项。点旋钮只改标识可读性。|Tap the display, marking or manual to edit each record. Tap the knob for legibility only.',
 fields:[choice('modeDesign','设计记录|Design',[opMode(0),opMode(1)],1),choice('modeLabel','铭牌底稿|Marking draft',[opMode(0),opMode(1)]),choice('modeDoc','随附文件|Document',[opMode(0),opMode(1)],1),choice('legible','样机标识|Sample mark',['难辨|Unclear','清晰|Clear'],1)],
 draw:labelScene,view:{yaw:.26,pitch:.27},
 result(s){
  const d=labelData(s)
  return {rows:[['底稿与文件|Draft vs document',d.aligned?'一致|Match':'不一致|Differ'],['三方内容|All three',d.match?'一致|Match':'有差异|Differ']],note:'仅比较工作模式。简写和外观均为虚构，不能用作标识模板。|One dimension only. Fictitious codes and artwork are unsuitable for product labels.',
   legend:'CONT 表示连续，INT 表示间歇。旋钮用来切换显示情景。|CONT continuous, INT intermittent. Knob changes legibility.',
   effect:!s.legible?'底稿仍可比对，样机上的信息却难以辨认。清晰度和耐久性需要独立证据。|Drafts remain comparable but the sample is hard to read. Check legibility and durability separately.':!d.aligned?'铭牌底稿与随附文件不一致。先取回对应机型的设计依据，追踪版本。|Draft and manual disagree. Retrieve the design basis and trace revisions for this model.':!d.match?'两份文字相同，却都偏离设计记录。相互抄录不能验证分类。|Both texts agree but conflict with the design. Copied statements do not validate classification.':'三方文字相符。还要检查样机实际状态、适用条件与其他分类维度。|Texts match. Check the actual sample, use conditions and other classification dimensions.'}
 }
})

function materialsData(s){
 const match=!s.formula&&!s.process
 const bio=s.patient?(s.bio&&!s.formula?'A 资料待审|Review A':s.formula&&s.bio?'需复核变更|Review change':'缺资料|Missing'):'范围待核|Check scope'
 return {match,bio}
}
function materialScene(p,s){
 const {c,box,disc,mark,pin,route}=p
 const a=change('formula'),b=change('process'),e=change('patient'),f=change('bio')
 p.plinth(9.38,4.64,'CONTACT   /   RECORD')
 const col=s.formula?c.copper:c.teal
 for(let k=0;k<3;k++){
  box([-2.36,.55+k*.38,-.26],[2.53,.34,2.07],k===2?col:k?c.steel:c.dark,.134,a)
 }
 box([-2.36,1.78+s.patient*-.29,-.26],[2.21,.182,1.75],c.porcelain,.08,e)
 mark([-2.36,1.888+s.patient*-.29,-.26],[1.8,.43],s.patient?'CONTACT':'?',c.dark,p.top,e)
 box([-2.4,.74,1.23],[1.92,.94,.26],col,.088,a)
 mark([-2.4,.76,1.37],[1.45,.56],s.formula?'MAT B':'MAT A','#ffffff',undefined,a)
 disc([-.04,.59,0],.63,.63,c.dark,b)
 disc([-.04,1.71,0],.55,1.76,c.case,b)
 disc([-.04,2.63,0],.46,.24,c.trim,b)
 disc([-.04,2.95,0],.29,.41,s.process?c.danger:c.blue,b)
 bluePanel(p,-.04,1.77,.53,.86,.65,s.process?'Y':'X',b)
 dossier(p,2.86,2.24,-.32,'FILE',['A + X','CONTACT',s.bio?'A +':'?'],f,!!s.patient&&(!s.bio||!!s.formula))
 route([[-2.27,1.37,.77],[-.24,1.21,.68],[1.89,1.19,-.113]],materialsData(s).match?blue:c.danger,true)
 pin([-2.36,1.87,-.15],'接触情景|Contact',e,true,!!s.patient)
 pin([2.78,2.76,-.11],'生物评价|Bio file',f,true,!!s.bio)
 pin([-2.48,.7,1.39],'材料|Material',a,false)
 pin([-.05,1.71,.68],'处理记录|Process',b,false)
 return [0,1.95,0]
}
add({
 key:'materials',title:'清洁相容性与生物学评价|Cleaning compatibility and biological evaluation',clause:'11.6 · 11.7',short:'材料与清洁|Materials',control:'材料变更|Material change',
 question:'外观没变，原来的接触评价就能沿用吗？|Does unchanged appearance justify reusing contact evidence?',
 intro:'资料卡只列出材料 A 配合处理 X 的相容性记录。生物学评价另有资料，关联接触对象、部位与时间。本课用代号隐藏所有实际配方与工艺。|The file covers material A with process X. Biological evaluation is separate and depends on contact type, site and duration. Codes are fictional.',
 hint:'点材料片换材料，点 X 换处理记录。点上层接触片切换情景，点右卡切换资料。|Tap material and process, then the top contact layer and the right-hand record.',
 fields:[choice('formula','材料版本|Material',['A','B']),choice('process','处理记录|Process',['X','Y']),choice('patient','患者接触|Patient contact',['未确认|Open','已识别|Identified'],1),choice('bio','A 的生物评价资料|A biological file',['缺少|Missing','列出|Listed'])],
 draw:materialScene,view:{yaw:.28,pitch:.45},
 result(s){
  const d=materialsData(s)
  return {rows:[['相容性记录|Compatibility file',d.match?'组合对应|Pair matches':'组合不符|Pair differs'],['接触评价|Contact review',d.bio]],note:'不推导清洁方法、无菌状态或生物相容性。|No cleaning instructions, sterility or biocompatibility claims.',
   legend:'左为材料与接触情景，中为处理代号，右为资料范围。|Material and contact on left, process code at center, evidence on right.',
   effect:!d.match?'旧记录只涵盖 A 与 X。材料或处理改变后，先查相容性、残留和接触风险的变更影响。|The record covers A with X. Assess changes in compatibility, residues and contact risk.':!s.patient?'接触范围未明确，不能仅凭零件名称排除直接或间接接触。|Contact is unresolved. A part name alone cannot exclude direct or indirect contact.':!s.bio?'组合与相容性记录相符，但接触评价文件仍缺失。两类证据回答的问题不同。|The pair matches the compatibility record. Contact evidence is missing and answers a different question.':'资料已列出。仍要核对成品、处理后状态、接触方式与时长。|A file exists. Check the finished article, processed state, contact type and duration.'}
 }
})
