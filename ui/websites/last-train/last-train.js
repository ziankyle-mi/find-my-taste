const stops=[
  ['Carriedo','I found your ticket inside my book. You’d written the date on it.'],
  ['Doroteo Jose','We missed the first train because you wanted turon.'],
  ['Bambang','You tore the bag in half so I could hold mine.'],
  ['Tayuman','It started raining. We tried to count the red umbrellas.'],
  ['Blumentritt','At twelve you stopped counting. Your head was on my shoulder.'],
  ['Abad Santos','I let the train pass my stop. Just that once.'],
  ['R. Papa','You woke up and asked how far we were from home.'],
  ['5th Avenue','“Malapit na.” You closed your eyes again.'],
  ['Monumento','The ink is almost gone. I still use it as a bookmark.']
]
const $=id=>document.getElementById(id)
const sky=$('sky'),ticket=$('ticket'),front=ticket.innerHTML
const route=document.querySelector('nav')
let current=0,back=false,down=null,ctx,gain
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
stops.forEach(([name],i)=>{
  const button=document.createElement('button')
  button.title=name
  button.setAttribute('aria-label',name)
  button.onclick=()=>go(i)
  route.append(button)
})
function printTicket(){
  ticket.classList.toggle('back',back)
  if(back)ticket.textContent=stops[current][1]
  else ticket.innerHTML=front
}
ticket.onclick=()=>{
  back=!back
  printTicket()
  if(!reduced.matches)ticket.animate([{rotate:'y 90deg'},{rotate:'y 0deg'}],{duration:250})
}
function go(i){
  if(i<0||i>=stops.length)return
  const direction=Math.sign(i-current)
  current=i
  const progress=i/(stops.length-1)
  const narrow=sky.clientWidth/sky.clientHeight<1.35
  sky.style.backgroundPositionX=(narrow?17+66*progress:100*progress)+'%'
  document.querySelector('h1').textContent=stops[i][0]
  $('time').textContent='18:'+String(8+3*i).padStart(2,'0')+'  /  0'+(i+1)+' OF 09'
  $('prev').disabled=i===0
  $('next').textContent=i===8?'Ride again ↺':'Next stop →'
  Array.from(route.children).forEach((el,j)=>el.setAttribute('aria-current',i===j))
  printTicket()
  if(direction&&!reduced.matches){
    const bar=document.querySelector('.passing')
    bar.getAnimations().forEach(a=>a.cancel())
    bar.animate([{transform:'translateX(2600%)'},{transform:'translateX(-120%)'}],
      {delay:430,duration:370,direction:direction>0?'normal':'reverse'})
  }
}
$('prev').onclick=()=>go(current-1)
$('next').onclick=()=>go((current+1)%9)
onkeydown=e=>{
  if(e.key==='ArrowRight')go(current+1)
  if(e.key==='ArrowLeft')go(current-1)
}
const pane=document.querySelector('section')
pane.onpointerdown=e=>{if(e.target===pane){down=e.clientX;pane.setPointerCapture(e.pointerId)}}
pane.onpointercancel=()=>down=null
pane.onpointerup=e=>{
  if(down!==null&&Math.abs(e.clientX-down)>38)go(current+Math.sign(down-e.clientX))
  down=null
}
onresize=()=>go(current)
go(0)
// Low wheel rumble and paired rail joints, synthesized locally.
$('sound').onclick=async()=>{
  if(!ctx){
    ctx=new AudioContext()
    gain=ctx.createGain()
    gain.gain.value=0
    gain.connect(ctx.destination)
    const buf=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate)
    const samples=buf.getChannelData(0)
    let low=0
    for(let i=0;i<samples.length;i++){
      const t=(i/ctx.sampleRate)%.75
      low=.96*low+.04*(Math.random()*2-1)
      samples[i]=low*.62+(Math.random()-.5)*.12*(Math.exp(-t*50)+(t>.14?Math.exp(-(t-.14)*50):0))
    }
    const src=ctx.createBufferSource()
    src.buffer=buf
    src.loop=true
    src.connect(gain)
    src.start()
  }
  await ctx.resume()
  const enabled=$('sound').getAttribute('aria-pressed')!=='true'
  gain.gain.setTargetAtTime(enabled?.65:0,ctx.currentTime,.09)
  $('sound').setAttribute('aria-pressed',enabled)
  $('sound').textContent=enabled?'SOUND ON':'SOUND OFF'
}
