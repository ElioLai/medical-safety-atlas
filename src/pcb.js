const blue='#1169ee',green='#00806f'
const line=(pts,color,w,dash='')=>`<polyline points="${pts.join(' ')}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${dash?'class="flow" stroke-dasharray="'+dash+'"':''}/>`
const label=(x,y,s,color='#20496d',size=20)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="600" text-anchor="middle">${s}</text>`
const row=(name,v)=>'<div class="row">'+t(name)+'<b>'+v+'</b></div>'
function sectionData({gap,mode,width,height,depth,bridge}){
const a=gap/2,u=width/2,h=mode===2?height:mode===1?-depth:0
const flat=[[-a,0],[a,0]],profile=h?[[-a,0],[-u,0],[-u,h],[u,h],[u,0],[a,0]]:flat
const air=h>0?[flat[0],[-u,h],[u,h],flat[1]]:flat
const surface=h<0&&bridge?flat:profile
const distance=path=>path.slice(1).reduce((s,[x,y],i)=>s+Math.hypot(x-path[i][0],y-path[i][1]),0)
return {a,u,h,profile,air,surface,distance}
}
function pcb(){
const {gap,mode,bridge,filter}=state
const {yaw,pitch}=view
const {a,u,h,profile,air,surface,distance}=sectionData(state)
const len=path=>distance(path).toFixed(2)+' mm'
const gain=path=>'+'+Math.max(0,distance(path)-gap).toFixed(2)
$('read').innerHTML=row('电气间隙|Clearance',len(air))+row('爬电距离|Creepage',len(surface))+'<small>'+t('相比平板 · 空气 |vs flat · air ')+gain(air)+t(' / 沿面 | / surface ')+gain(surface)+' mm</small>'
$('legend').innerHTML=['<i></i>空气路径|<i></i>Air','<i></i>沿面路径|<i></i>Surface'].map((s,i)=>btn('f'+(i+1),s,filter===i+1?'on':'')).join('')+btn('f0','叠加|Both',!filter?'on':'')
$('effect').textContent=t(['平面上两条路径重合，间距增加多少，两条路径就各增加多少。|Both routes coincide. Increasing the gap adds equally to both.',
bridge?'假设槽宽不满足计入条件，计量线跨过槽口。此时加深槽不改变读数。|Assume the groove is too narrow to count. Bridging the opening removes the depth gain.':'假设槽宽满足计入条件。空气跨过槽口，沿面多走两段槽深。|Assume the width qualifies. Air crosses the opening while the surface adds twice the depth.',
'一体挡板挡住直线。空气从顶角绕行，沿面贴着两侧上行和下行。|The integral rib blocks a straight route. Air clears the top corners while the surface follows both walls.'][mode])
// Front plane z=0. Orthographic projection of the extruded section.
const p=([x,y,z=0])=>{const v=new Vector3(x,y,z-2.2).applyAxisAngle(new Vector3(0,1,0),yaw).applyAxisAngle(new Vector3(1,0,0),-pitch)
return [420+v.x*43,182-v.y*43]}
const poly=(q,c,s='#274e6933')=>`<polygon points="${q.map(p).join(' ')}" fill="${c}" stroke="${s}" stroke-width="1"/>`
const quad=(x,r,y,z=0,d=4.4)=>[[x,y,z],[r,y,z],[r,y,d],[x,y,d]]
const wall=(x,y,b)=>[[x,y],[x,b],[x,b,4.4],[x,y,4.4]]
const body=[[-7.6,0],...profile,[7.6,0],[7.6,-2.6],[-7.6,-2.6]]
let svg='<g style="filter:drop-shadow(0 14px 10px #153a6426)">'
svg+=poly(wall(yaw>0?7.6:-7.6,0,-2.6),'#316d76')
function side(i){
let x=i*a,r=i*7.6
let out=poly(quad(i*(h?u:0),r,0),'#27867e')
for(let j=0;j<4;j++){
let z=.45+j*1.03
out+=line([[i*7.5,0,z],[i*6.5,0,z],[i*6.1,0,z+.26],[i*5.6,0,z+.26]].map(p),'#7cc1a8',4)
}
out+=poly(quad(x,i*5.9,.01,0,3.78),'url(#gold)')
for(let j=0;j<3;j++){
let [cx,cy]=p([i*5.38,0,.7+j*1.1])
out+=`<ellipse cx="${cx}" cy="${cy}" rx="8" ry="${8*Math.sin(pitch)}" fill="#324b55" stroke="#ffe7af" stroke-width="2"/>`
}
return out}
let sign=yaw>0?1:-1
if(h<0)svg+=poly(quad(-u,u,h),'#519e91')+poly(wall(-sign*u,0,h),'#24666b')
svg+=side(-sign)
if(h>0)svg+=poly(wall(sign*u,0,h),'#7ca9bf')+poly(quad(-u,u,h),'#d3eaf4')
svg+=side(sign)+poly(body,'url(#board)','#477d8d')
if(h>0)svg+=poly([[-u,0],[-u,h],[u,h],[u,0]],'#adcedb')
for(let i of [-1,1]){
svg+=poly([[i*a,0],[i*5.9,0],[i*5.9,-.15],[i*a,-.15]],'#b87030')
let [x,y]=p([i*5.35,-1.52])
svg+=label(x,y,i===-1?'A':'B','#fff',28)
}
svg+='</g>'
let l=p([-a,0]),r=p([a,0])
if(filter!==2)svg+=line(air.map(p),'white',11)+line(air.map(p),blue,7)+line(air.map(p),'#b8e3ff',3,'4 16')
if(filter!==1)svg+=line(surface.map(p),'white',filter?10:8,'9 11')+line(surface.map(p),green,filter?6:5,'9 11')
for(let [x,y] of [l,r])svg+=`<circle cx="${x}" cy="${y}" r="7" stroke="#123f77" fill="white" stroke-width="3"/>`
const left=p([-a,-2.6]),right=p([a,-2.6])
const base=Math.max(left[1],right[1])+36
for(let [x,y] of [left,right])svg+=line([[x,y+4],[x,base+8]],'#7797b3',1.5)
svg+=line([[left[0],base],[right[0],base]],'#7797b3',2)
const mid=(left[0]+right[0])/2
svg+='<rect x="'+(mid-46)+'" y="'+(base-16)+'" width="92" height="33" rx="6" fill="white"/>'+label(mid,base+7,gap.toFixed(1)+' mm','#345571',22)
return svg}


