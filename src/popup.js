const routes=['pcb','pe','leakage','sfc','mop']
function routeIndex(){
  const key=location.hash.slice(1).toLowerCase()
  const i=routes.indexOf(key)
  return i<0?routes.indexOf('stability'):i
}
const bands=[
 ['电气防护|Electrical','M13 2L4 14h7l-1 8 10-13h-8Z',['pcb','pe','leakage','mop','wiring']],
 ['机械与结构|Mechanical','M2 17h20M4 17V8h16v9M8 8V4h8v4M8 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0M18 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0',['stability','pinch','support','pressure','sound','impact']],
 ['温升与环境|Thermal','M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 10v8M18 5h3M18 9h2',['heat','ingress','enclosure','materials']],
 ['辐射与输出|Radiation & output','M2 12h4l3-7 5 14 4-10 2 3h2',['light','output','alarm']],
 ['故障与软件|Faults & PEMS','M5 5h14v14H5ZM9 9h6v6H9ZM8 2v3M16 2v3M8 19v3M16 19v3M2 8h3M2 16h3M19 8h3M19 16h3',['sfc','pems']],
 ['系统与 EMC|Systems & EMC','M8 3h8v6H8ZM12 9v4M5 16v-3h14v3M2 16h6v5H2ZM16 16h6v5h-6Z',['system','emc']],
 ['通用与标识|General','M4 3h10l6 6v12H4ZM14 3v6h6M8 12h8M8 16h6',['scope','plan','label']]
]
const oldLabels=['绝缘剖面|Insulation','保护接地|PE','漏电流|Leakage','单一故障|Single fault','防护措施|MOOP / MOPP']
const clauseLabel=i=>extensions[i]?.clause??['8.8 · 8.9','8.6','8.7','4.7 · 13','8.5'][i]
const bandIndex=()=>bands.findIndex(b=>b[2].includes(routes[lab]))
function openBand(i){
  const key=bands[i][2].find(k=>routes.includes(k))
  if(key)act('goto-'+key)
}
function atlasNav(){
  const active=bandIndex()
  $('bands').innerHTML=bands.map(([name,path],i)=>{
    icons['ico'+i]=path
    return btn('tab-'+i,name,active===i?'on':'','ico'+i)
  }).join('')
  $('tabs').innerHTML=bands[active][2].filter(k=>routes.includes(k)).map(key=>{
    const i=routes.indexOf(key)
    return btn('goto-'+key,extensions[i]?.short??oldLabels[i],lab===i?'on':'')
  }).join('')
  for(const id of ['bands','tabs']){
    const parent=$(id),item=parent.querySelector('.on')
    if(item)parent.scrollLeft=item.offsetLeft-parent.offsetLeft-(parent.clientWidth-item.offsetWidth)/2
  }
}
function directory(){
  return bands.map(([title,path,keys])=>'<section><h3>'+t(title)+'</h3>'+keys.filter(k=>routes.includes(k)).map(key=>{
    const i=routes.indexOf(key)
    const count=(cases[i]||[]).filter((_,j)=>solved.has(i+'-'+j)).length
    return '<button data-a="a'+i+'" class="entry '+(lab===i?'on':'')+'"><b>'+clauseLabel(i)+'</b><span>'+t(lessons[i][0])+'</span><small>L4　'+count+'/'+(cases[i]?.length||0)+'</small></button>'
  }).join('')+'</section>').join('')
}
function popup(which){
  const menus={menu:'实验目录|Labs',index:'条款地图|Clause guide',ref:'版本与适用范围|Editions and scope'}
  const sources=()=>refs.map(([name,desc,url])=>'<p><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+' ↗</a><br>'+t(desc)+'</p>').join('')+
    '<p class="note">'+t('章节指 IEC 60601-1 第 3.2 版。核对了目录与公开预览，未逐条核对授权全文。外链需联网。|References point to IEC 60601-1 Ed. 3.2. Catalog and public preview checked. No clause-by-clause verification of licensed text. Online links.')+'</p>'
  const modal=$('modal')
  modal.className=which
  modal.innerHTML='<div class="row modalHead"><h2 id="dialogTitle">'+t(menus[which])+'</h2>'+btn('close','关闭|Close','','close')+'</div>'+(which==='menu'?'<div class="trailInvite">'+btn('path-list','整机案例|Case studies','','book')+'<small>'+t('把多个实验连起来排查同一个问题。|Connect several labs to investigate one issue.')+'</small></div><div class="directory">'+directory()+'</div>':which==='index'?guide():sources())
  modal.setAttribute('aria-labelledby','dialogTitle')
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  if(which==='index')setupGuide()
}
