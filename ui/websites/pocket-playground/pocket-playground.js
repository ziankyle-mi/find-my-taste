const stage = document.querySelector('#playground')
const tray = document.querySelector('#toys')
const tools = document.querySelector('#tools')
const instruction = document.querySelector('#instruction')
const defaultCopy = instruction.innerHTML
const statusLine = document.querySelector('#status')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
// Each slot specifies center x, center y, width and tilt. Last two numbers describe the source image.
const items = [
  ['flower','Flower keychain', [18.7,25.5,19,3], [19,23,33,3],379,397],
  ['marble','Glass marble', [35,10.5,8.8,0], [49,16,16,0],304,303],
  ['cherries','Glass cherries', [82,27.5,19,0], [81,24,30,0],390,370],
  ['spring','Blue spring', [-1,68,36,16], [-3,72,46,16],356,388],
  ['die','Green die', [85.5,61,11.6,0], [76,69,21,0],320,346],
  ['yarn','Knitted ball', [21.3,80,11,0], [35,72,22,0],340,336],
  ['clip','Paper clip', [31,91.5,9.5,0], [16,90,15,0],370,356],
  ['plane','Paper airplane', [84.5,99,32,0], [92,89,38,0],391,298]
]
const toys = items.map(([file,name,wide,tall,w,h],i)=>{
  const el = document.createElement('button')
  el.className = 'toy'
  el.setAttribute('aria-label',name)
  el.title = name
  el.innerHTML = `<img src="${file}.webp" width="${w}" height="${h}" alt="" draggable="false">`
  tray.append(el)
  el.addEventListener('click',e=>{
    if(e.detail===0) toss(toys[i])
  })
  el.addEventListener('keydown',e=>{
    const dir = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]}[e.key]
    if(!dir) return
    e.preventDefault()
    const t=toys[i]
    t.vx=t.vy=t.spin=0
    t.x+=dir[0]*(e.shiftKey?50:12)
    t.y+=dir[1]*(e.shiftKey?50:12)
    stage.classList.add('used')
    tray.append(t.el)
    t.el.focus({preventScroll:true})
    bounds(t)
    paint(t)
  })
  return {el,file,wide,tall,ratio:h/w}
})

let W,H,active,magnetic=false,frame,previous
const clamp=(x,low,high)=>Math.max(low,Math.min(high,x))
function paint(t){
  t.el.style.transform=`translate3d(${t.x-t.w/2}px,${t.y-t.h/2}px,0) rotate(${t.angle}deg) scale(${t.scale})`
}
function bounds(t){
  // A cropped spring or plane can still be picked up along the edges.
  const pad=Math.min(22,t.w*.16,t.h*.16)
  const x=clamp(t.x,pad,W-pad),y=clamp(t.y,pad,H-pad)
  if(x!==t.x) t.vx*=-.58
  if(y!==t.y) t.vy*=-.58
  t.x=x
  t.y=y
}
function cancelGesture(){
  active?.toy?.el.classList.remove('held')
  if(active && tray.hasPointerCapture(active.id)) tray.releasePointerCapture(active.id)
  active=null
}
function arrange(shuffle=false){
  cancelGesture()
  cancelAnimationFrame(frame)
  frame=0
  W=stage.clientWidth
  H=stage.clientHeight
  const portrait=W<=H
  const slots=toys.map(t=>portrait?t.tall:t.wide)
  if(shuffle){
    for(let i=slots.length-1;i>0;i--){
      const j=Math.floor(Math.random()*i)
      const a=slots[j]
      slots[j]=slots[i]
      slots[i]=a
    }
  }
  toys.forEach((t,i)=>{
    let [x,y,w,angle]=slots[i]
    if(!portrait && W/H<1.4 && x>70 && y<40) y+=2
    if(!portrait && H<490 && x>70 && y<40) y+=3
    if(shuffle){
      w=Math.min(w,portrait?31:20)
      x=clamp(x,portrait?7:6,94)
      y=Math.min(y,90)
      angle=Math.random()*70-35
    }
    const size=w/100*(portrait?Math.min(W,H*.68):Math.min(W,H*1.85))
    Object.assign(t,{x:x*W/100,y:y*H/100,w:size,h:size*t.ratio,angle,scale:1,vx:0,vy:0,spin:0})
    t.el.style.width=size+'px'
    t.el.style.visibility='visible'
    paint(t)
  })
}
function start(){
  if(frame || reduced.matches) return
  previous=performance.now()
  frame=requestAnimationFrame(tick)
}
function attract(t,i,dt){
  const r=Math.min(W,H)*.19
  const a=i*2*Math.PI/toys.length
  const f=reduced.matches?1:1-Math.exp(-dt*12)
  t.scale+=(Math.min(1,r*.76/Math.max(t.w,t.h))-t.scale)*f
  t.x+=(clamp(active.x,r,W-r)+Math.cos(a)*r-t.x)*f
  t.y+=(clamp(active.y,r,H-r)+Math.sin(a)*r-t.y)*f
  paint(t)
}
function tick(now){
  const dt=clamp((now-previous)/1000,0,.033)
  previous=now
  let moving=false
  toys.forEach((t,i)=>{
    if(active?.kind==='magnet'){
      attract(t,i,dt)
      moving=true
      return
    }
    if(t===active?.toy || (!t.vx&&!t.vy&&!t.spin&&t.scale===1)) return
    t.x+=t.vx*dt
    t.y+=t.vy*dt
    t.angle+=t.spin*dt
    t.scale+=(1-t.scale)*(1-Math.exp(-dt*12))
    const drag=Math.exp(-dt*(t.file==='marble'?2.8:4.5))
    t.vx*=drag
    t.vy*=drag
    t.spin*=drag
    bounds(t)
    if(reduced.matches || (Math.hypot(t.vx,t.vy,t.spin)<3 && Math.abs(1-t.scale)<.01)){
      t.vx=t.vy=t.spin=0
      t.scale=1
    } else moving=true
    paint(t)
  })
  frame=moving?requestAnimationFrame(tick):0
}
function toss(t){
  stage.classList.add('used')
  const dir=t.x>W/2?-1:1
  const speed=Math.min(W,H)*.88
  t.vx=dir*speed
  t.vy=(t.y>H/2?-1:1)*speed*.68
  t.spin=dir*(t.file==='die'?1500:t.file==='marble'?870:240)
  if(t.file==='plane'){ t.vx=-speed*2; t.vy=-speed }
  if(t.file==='spring') t.scale=.76
  if(reduced.matches){
    t.x+=dir*24
    t.angle+=12
    t.vx=t.vy=t.spin=0
    t.scale=1
    bounds(t)
    paint(t)
  }else start()
}

tray.addEventListener('pointerdown',e=>{
  if(active || e.button!==0) return
  const toy=toys.find(t=>t.el===e.target)
  if(!magnetic && !toy) return
  e.preventDefault()
  stage.classList.add('used')
  const x=e.clientX,y=e.clientY
  active={kind:magnetic?'magnet':'drag',id:e.pointerId,x,y,startX:x,startY:y,time:e.timeStamp,moved:false}
  if(magnetic){
    if(reduced.matches) toys.forEach((t,i)=>attract(t,i,0))
    else start()
  }else{
    active.toy=toy
    toy.vx=toy.vy=toy.spin=0
    toy.el.classList.add('held')
    tray.append(toy.el)
    toy.scale=reduced.matches?1:1.045
    paint(toy)
  }
  tray.setPointerCapture(e.pointerId)
})
tray.addEventListener('pointermove',e=>{
  if(active?.id!==e.pointerId) return
  const t=active.toy
  const dx=e.clientX-active.x,dy=e.clientY-active.y
  const dt=Math.max(e.timeStamp-active.time,8)/1000
  if(Math.hypot(e.clientX-active.startX,e.clientY-active.startY)>5) active.moved=true
  Object.assign(active,{x:e.clientX,y:e.clientY,time:e.timeStamp})
  if(!t){
    if(reduced.matches) toys.forEach((toy,i)=>attract(toy,i,0))
    return
  }
  t.x+=dx
  t.y+=dy
  t.vx=clamp(.35*t.vx+.65*dx/dt,-1850,1850)
  t.vy=clamp(.35*t.vy+.65*dy/dt,-1850,1850)
  bounds(t)
  paint(t)
})
function release(e){
  if(active?.id!==e.pointerId) return
  const {toy,moved,time}=active
  cancelGesture()
  if(toy){
    if(!moved && e.type==='pointerup') return toss(toy)
    if(e.timeStamp-time>75 || e.type!=='pointerup') toy.vx=toy.vy=0
    toy.spin=toy.vx*.18
  }else{
    toys.forEach((t,i)=>{
      const a=i*2*Math.PI/toys.length
      t.vx=Math.cos(a)*W*1.05
      t.vy=Math.sin(a)*H*1.05
      t.spin=(i%2?1:-1)*230
    })
  }
  if(reduced.matches){
    if(!toy) return arrange(true)
    toy.scale=1
    toy.vx=toy.vy=toy.spin=0
    paint(toy)
  }else start()
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])tray.addEventListener(event,release)

function mode(on){
  magnetic=on
  stage.classList.toggle('magnetic',on)
  stage.classList.add('used')
  document.querySelector('#hand').setAttribute('aria-pressed',String(!on))
  document.querySelector('#magnet').setAttribute('aria-pressed',String(on))
  instruction.innerHTML=on?'Hold anywhere to gather the toys.<br>Let go to scatter them.':defaultCopy
}
let grip
const handle=tools.querySelector('.grip')
handle.onpointerdown=e=>{
  if(e.button!==0) return
  grip={x:e.clientX-tools.offsetLeft,y:e.clientY-tools.offsetTop}
  handle.setPointerCapture(e.pointerId)
}
handle.onpointermove=e=>{
  if(!grip || !handle.hasPointerCapture(e.pointerId))return
  tools.style.left=clamp(e.clientX-grip.x,4,W-tools.offsetWidth-4)+'px'
  tools.style.top=clamp(e.clientY-grip.y,4,H-tools.offsetHeight-4)+'px'
  tools.style.right='auto'
}
handle.onlostpointercapture=()=>grip=null
function reset(){
  mode(false)
  tools.removeAttribute('style')
  stage.classList.remove('used')
  arrange()
  statusLine.textContent='Original arrangement restored.'
}
const actions={
  hand:()=>mode(false),
  magnet:()=>mode(true),
  shuffle:()=>{
    stage.classList.add('used')
    arrange(true)
    statusLine.textContent='Toys shuffled.'
  },
  reset
}
for(const [id,run] of Object.entries(actions)) document.getElementById(id).onclick=run
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
  const action={g:'hand',m:'magnet',s:'shuffle',r:'reset',escape:'reset'}[e.key.toLowerCase()]
  if(action) actions[action]()
})
new ResizeObserver(()=>{
  if(W!==stage.clientWidth || H!==stage.clientHeight) reset()
}).observe(stage)
arrange()
