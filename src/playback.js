// One optional pass through the same discrete teaching control used by hand.
// No automatic looping. Never run in a hidden tab or after a lesson switch.
const sweeps={
 stability:['slope','演示倾斜|Run tilt',160],
 pinch:['travel','演示下降|Move lift',170],
 support:['span','演示伸长|Extend',620],
 impact:['elapsed','播放下落|Replay fall',115],
 wiring:['motion','演示位移|Move cable',420],
 heat:['minutes','播放升温|Run curve',430],
 pressure:['delta','演示受力|Show force',350],
 sound:['distance','移动观察点|Move receiver',440],
 light:['look','移动观察点|Move point',260],
 output:['demand','演示设定|Sweep input',240],
 pems:['cycles','播放周期|Run ticks',620],
 emc:['angle','转动环路|Turn loop',470]
}
let clockJob=null,held=null
function playbackButton(){
 const key=routes[lab],cfg=sweeps[key]
 if(!cfg||caseRun&&key!=='heat')return ''
 const name=clockJob?'停在此刻|Hold':held?.lab===lab?'继续演示|Resume':cfg[1]
 return btn('runClock',name,'plain',clockJob?'pause':'play')
}
function stopClock(retain=false){
 if(!clockJob&&!held)return
 if(clockJob)clearTimeout(clockJob.timer)
 held=retain&&clockJob?{lab}:null
 clockJob=null
 tools()
}
function setFrame(field,value){
 state[field.id]=value
 $(field.id).value=value
 $(field.id+'Val').textContent=display(value,field.unit)
 updateModel()
}
function runClock(){
 if(clockJob){stopClock(true);describe();return}
 const key=routes[lab],cfg=sweeps[key]
 if(!cfg||caseRun&&key!=='heat')return
 const [id,,delay]=cfg,field=extensions[lab].fields.find(f=>f.id===id)
 const first=(held?.lab===lab||key==='heat')&&state[id]<field.max?state[id]:field.min
 held=null
 const job={lab,timer:0}
 clockJob=job
 tools()
 function tick(){
  if(clockJob!==job||lab!==job.lab)return
  if(document.hidden){stopClock(true);describe();return}
  const next=Math.min(field.max,Number((state[id]+field.step).toFixed(6)))
  if(next===field.max)stopClock()
  setFrame(field,next)
  if(clockJob===job)job.timer=setTimeout(tick,delay)
 }
 setFrame(field,first)
 job.timer=setTimeout(tick,delay)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&clockJob){stopClock(true);describe()}
})
window.addEventListener('pagehide',()=>{if(clockJob){stopClock();describe()}})
