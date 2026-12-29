const $ = selector => document.querySelector(selector)
const sea = $('.sea')
const panel = $('#panel')
const range = $('#gauge input')
const auto = $('#auto')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const sources = {
  ocean:['NOAA · Ocean depths','https://oceanservice.noaa.gov/facts/oceandepth.html'],
  light:['NOAA · Ocean light zones','https://oceanexplorer.noaa.gov/ocean-fact/light-distributed/'],
  pressure:['NOAA · Water pressure','https://oceanservice.noaa.gov/facts/pressure.html'],
  life:['MBARI · Bioluminescence','https://www.mbari.org/know-your-ocean/bioluminescence/'],
  hadal:['NOAA · The hadal zone','https://oceanexplorer.noaa.gov/expedition-feature/okeanos-ex2102-features-hadalzone/'],
  peak:['Guinness World Records · Mount Everest','https://www.guinnessworldrecords.com/world-records/highest-mountain'],
  floor:['Schmidt Ocean Institute · Mariana expedition report','https://dmoserv3.whoi.edu/data_docs/Mariana_Perspectives/Bartlett-final-FK141215-cruise-report.pdf'],
  whale:['NOAA Fisheries · Humpback whale','https://www.fisheries.noaa.gov/species/humpback-whale'],
  jelly:['Monterey Bay Aquarium · Moon jelly','https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/moon-jelly'],
  turtle:['NOAA Fisheries · Green turtle','https://www.fisheries.noaa.gov/species/green-turtle'],
  squid:['MBARI · Vampire squid','https://www.mbari.org/animal/vampire-squid/'],
  angler:['MBARI · Anglerfish','https://www.mbari.org/animal/deep-sea-anglerfish/'],
  octopus:['Marine Biology · Deep-sea octopuses','https://link.springer.com/article/10.1007/s00227-020-03701-1'],
  snailfish:['University of Washington · Mariana snailfish','https://www.washington.edu/news/2017/11/28/theres-a-deeper-fish-in-the-sea/']
}

// One viewport per encounter. Compress the deep, sparsely populated stretches.
const stops = [
  {id:'whale',m:0,name:'Humpback whale',latin:'Megaptera novaeangliae',
   text:'Look at the underside of a humpback’s tail. Its markings are as distinctive as a fingerprint.',
   more:'Researchers compare photographs of these flukes to recognize individual whales across years and oceans.'},
  {id:'jelly',m:25,name:'Moon jelly',latin:'Aurelia spp.',
   text:'A fringe of tiny tentacles sweeps passing food onto the rim of the bell. The jelly carries its catch in a film of mucus.',
   more:'The floating bell is only one chapter of its life. A young jelly first attaches to a surface and grows as a little polyp.'},
  {id:'turtle',m:75,name:'Green turtle',latin:'Chelonia mydas',reverse:true,
   text:'This turtle carries its air down from the surface. Sooner or later, it has to leave the blue and climb back up for another breath.',
   more:'The green in its name comes from the color of its body fat. Its shell can be olive, gray or brown.'},
  {id:'twilight',m:200,name:'The twilight zone',label:'200 — 1,000 m',
   text:'There is still a trace of blue above you. Down here, sunlight is too faint for most photosynthesis.'},
  {id:'squid',m:750,name:'Vampire squid',latin:'Vampyroteuthis infernalis',
   text:'Those drifting specks are dinner. The vampire squid reels in marine snow with two long, sticky filaments.',
   more:'Marine snow includes dead plankton and other organic scraps. Gathering it takes little energy, a useful trick in water that holds very little oxygen.'},
  {id:'midnight',m:1000,name:'The last sunlight',label:'1,000 — 4,000 m',
   text:'Sunlight disappears. In the midnight zone, a flash might be a signal, a warning or an invitation to come closer.'},
  {id:'angler',m:2200,name:'Anglerfish',latin:'Lophiiformes',reverse:true,
   text:'A living lantern hangs over a mouthful of teeth. Bacteria inside the lure make the light that draws a meal within reach.',
   more:'The fishing rod is a modified spine from the dorsal fin. In some species, the skin absorbs so much light that the body almost vanishes around the lure.'},
  {id:'average',m:3682,name:'An ocean away',label:'3,682 m · Mean ocean depth',
   text:'In an ocean of uniform depth, you would have reached the bottom by now. Here, more than seven kilometers of water still lie beneath you.'},
  {id:'octopus',m:4800,name:'Dumbo octopus',latin:'Grimpoteuthis spp.',
   text:'The two little “ears” are fins. With slow strokes, this octopus can hover just above the seafloor.',
   more:'In the Java Trench, cameras recorded one of these octopuses at 6,957 meters. A creature this delicate can live under hundreds of atmospheres of pressure.'},
  {id:'hadal',m:6000,name:'Into the trench',label:'6,000 m and deeper',
   text:'You’ve entered the hadal zone. Most of this habitat lies in narrow trenches, separated from one another by thousands of kilometers.'},
  {id:'snailfish',m:7700,name:'Mariana snailfish',latin:'Pseudoliparis swirei',reverse:true,
   text:'At this depth, a fish can be as pale and soft as a drop of water. These tiny-eyed hunters feed on crustaceans in the trench.',
   more:'Researchers have found this scaleless fish down to about 8,000 meters in the Mariana Trench. Even here, it has a place near the top of the local food chain.'},
  {id:'everest',m:8849,name:'Deeper than Everest',label:'8,849 m · A mountain in reverse',
   text:'You’ve descended the height of Everest above sea level. Another 2,086 meters separate you from the bottom.'},
  {id:'floor',m:10935,name:'Challenger Deep'}
]
const last=stops.length-1
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
const fmt=n=>Math.round(n).toLocaleString('en-US')
const link=id=>'<a target="_blank" rel="noopener noreferrer" href="'+sources[id][1]+'">'+sources[id][0]+' ↗</a>'

// Cross sections use one vertical scale from sea level to Challenger Deep.
function profile(peak){
  const path=peak ? 'M28 14L67 72 86 62 118 95 141 98 168 122 184 115 219 161 236 159 253 198 276 151 289 159 312 120 332 124 369 74 398 81 443 14' :
    'M28 14L62 24 95 76 156 83 198 67 222 100 250 76 281 91 310 76 341 80 375 57 409 242 443 14'
  const y=peak?198:91
  return `<svg viewBox="0 0 490 265" class="diagram" aria-hidden="true">
    <defs><pattern id="hatch-${y}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0v6" stroke="currentColor" stroke-opacity=".32"/></pattern></defs>
    <path d="${path}Z" fill="url(#hatch-${y})" stroke="none"/>
    <path d="${path}" stroke-width="1.6"/>
    <path d="M28 14h415M28 242h415" opacity=".38"/>
    <path d="M28 ${y}h415" stroke-dasharray="4 5"/>
    <path d="M463 14v228m-4-228h8m-8 228h8m-8 ${y-242}h8"/>
    <circle cx="${peak?253:281}" cy="${y}" r="5" fill="currentColor"/>
    <circle cx="409" cy="242" r="4" fill="currentColor"/>
  </svg>`
}
for(const [i,s] of stops.entries()){
  if(!i || i===last) continue
  const section=document.createElement('section')
  section.id=s.id
  section.className=s.latin?(s.reverse?'reverse':'encounter'):'interlude'
  if(s.latin){
    section.innerHTML=`<div class="copy"><small>${fmt(s.m)} m · ${s.latin}</small>
      <h2>${s.name}</h2><p>${s.text}</p></div>
      <button class="art" aria-label="Field notes about ${s.name}" aria-haspopup="dialog">
        <img class="specimen" src="${s.id}.webp" alt="" decoding="async">
        <span class="spot" aria-hidden="true"><span></span></span>
      </button>`
    section.querySelector('button').onclick=()=>notes(s)
  }else{
    const diagram=s.id==='average'||s.id==='everest'?profile(s.id==='everest'):''
    section.innerHTML=`${diagram}<small>${s.label}</small><h2>${s.name}</h2><p>${s.text}</p>`
  }
  $('#finish').before(section)
}

const scale=$('#scale')
const sections=document.querySelectorAll('main section')
for(let i=0;i<=last*5;i++){
  const line=document.createElement('i')
  line.style.top=i*100/(last*5)+'%'
  if(i%5===0)line.className='long'
  scale.append(line)
}
range.max=last*100
let feet=false,step=0,travel=0,run=null,lamp=false
const measure=m=>fmt(feet?m*3.28084:m)+(feet?' ft':' m')
const zone=m=>m<200?'Sunlight zone':m<1000?'Twilight zone':m<4000?'Midnight zone':m<6000?'Abyssal zone':'Hadal zone'
const colors=[[0,34,80],[0,61,112],[0,46,95],[0,33,72],[0,22,51],[1,15,34],[1,12,27],[1,9,22],[1,8,18],[1,6,14],[1,5,11],[1,4,10],[1,3,8]]
const mix=(a,b,f)=>a+(b-a)*f

function render(){
  travel=clamp(window.scrollY/step,0,last)
  const i=Math.min(last-1,Math.floor(travel)),f=travel-i
  // Fade copy under the fixed instruments, keeping the water unobstructed.
  sections[i].style.setProperty('--shift',f*step+'px')
  sections[i+1].style.setProperty('--shift',(f-1)*step+'px')
  const m=Math.round(mix(stops[i].m,stops[i+1].m,f))
  const value=measure(m).split(' ')
  $('#depth b').textContent=value[0]
  $('#depth span').textContent=value[1]
  $('#pressure').textContent='≈ '+fmt(1+m/10.06)+' atm'
  $('#zone').textContent=zone(m)
  range.value=Math.round(travel*100)
  range.setAttribute('aria-valuetext',measure(m)+', '+zone(m))
  scale.style.setProperty('--progress',travel/last*100+'%')
  sea.style.backgroundColor='rgb('+colors[i].map((v,j)=>Math.round(mix(v,colors[i+1][j],f))).join(',')+')'
  $('#light').style.opacity=clamp(1-travel/5)*clamp(travel)*.85
  $('#beams').style.opacity=clamp((4.6-travel)*.53)*clamp(travel*2)
  $('#bed').style.opacity=clamp((travel-last+.92)/.8)
  if(reduced.matches) draw(0)
}
function pause(){
  run=null
  auto.setAttribute('aria-pressed','false')
  $('#auto path').setAttribute('d','M5 3v14l11-7Z')
  $('#auto span').textContent='Auto dive'
}
function go(i){
  pause()
  if(panel.open)panel.close()
  scrollTo({top:clamp(i,0,last)*step,behavior:reduced.matches?'instant':'smooth'})
}
function dialog(title,html){
  pause()
  $('#panel-title').textContent=title
  $('#content').innerHTML=html
  if(!panel.open)panel.showModal()
  panel.scrollTop=0
  $('#close').focus({preventScroll:true})
}
function notes(s){
  dialog(s.name,`<small>${measure(s.m)} · ${s.latin}</small>
    <img src="${s.id==='whale'?'surface':s.id}.webp" alt="${s.name}">
    <p>${s.text}</p><p>${s.more}</p>${link(s.id)}
    <button class="back">All depths ↓</button>`)
  $('.back').onclick=log
}
function log(){
  const rows=stops.map((s,i)=>`<button class="row" aria-current="${i===Math.round(travel)}"><span>${i===0?'Surface':s.name}</span><small>${measure(s.m)}</small></button>`).join('')
  dialog('Dive log',rows+`<details><summary>About this dive &amp; sources</summary>
    <p>Below is an illustrated journey by ziankyle. Each stop gets the same screen space, so the descent speeds up at depth. Animal locations are illustrative, not records of a single expedition. The wildlife and scenes are AI illustrations, shown at different scales.</p>
    <p>The dial estimates absolute pressure by adding one atmosphere per 10.06 meters. Light and color are exaggerated so you can see the animals below the reach of sunlight. The final depth is approximate.</p>
    ${Object.keys(sources).map(link).join('')}</details>`)
  panel.querySelectorAll('.row').forEach((b,i)=>b.onclick=()=>go(i))
}
$('#log').onclick=log
$('#close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel && e.clientX<panel.getBoundingClientRect().left)panel.close()}
$('#whale').onclick=()=>notes(stops[0])
$('#home').onclick=$('#ascent').onclick=()=>go(0)
$('#descend').onclick=()=>go(1)
$('#depth').onclick=()=>{feet=!feet;render()}
range.oninput=()=>{pause();scrollTo(0,step*Number(range.value)/100)}
auto.onclick=()=>{
  if(run) return pause()
  if(travel>=last-.005) scrollTo(0,0)
  const start=travel>=last-.005?0:travel
  run={from:start,to:Math.floor(start+.005)+1,time:performance.now()}
  auto.setAttribute('aria-pressed','true')
  $('#auto span').textContent='Pause'
  $('#auto path').setAttribute('d','M6 4v12M14 4v12')
}
function advance(now){
  if(!run) return
  const t=clamp((now-run.time-1200)/7400)
  const f=reduced.matches?Math.floor(t):t*t*(3-2*t)
  scrollTo(0,mix(run.from,run.to,f)*step)
  if(t===1){
    if(run.to>=last) pause()
    else run={from:run.to,to:run.to+1,time:now+1450}
  }
}
function toggleLamp(){
  lamp=!lamp
  $('#lamp').hidden=!lamp
  document.body.classList.toggle('lit',lamp)
  $('#torch').setAttribute('aria-pressed',String(lamp))
}
$('#torch').onclick=toggleLamp
function aim(e){
  if(!lamp || panel.open || e.target.closest('footer'))return
  $('#lamp').style.left=e.clientX+'px'
  $('#lamp').style.top=e.clientY+'px'
}
addEventListener('pointermove',aim,{passive:true})
addEventListener('pointerdown',aim,{passive:true})
for(const event of ['wheel','touchstart','pointerdown']){
  addEventListener(event,e=>{if(!auto.contains(e.target))pause()},{passive:true})
}
addEventListener('keydown',e=>{
  if(panel.open||e.metaKey||e.ctrlKey||e.altKey)return
  if(['ArrowUp','ArrowDown','Home','End','PageDown','PageUp',' '].includes(e.key))pause()
  if(e.key==='Escape') pause()
  if(e.key.toLowerCase()==='l')toggleLamp()
  if(e.key.toLowerCase()==='i')log()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
addEventListener('scroll',render,{passive:true})

// Marine snow is rendered at several distances, so nearby specks pass faster.
const canvas=$('canvas'),ctx=canvas.getContext('2d')
document.body.append(canvas)
canvas.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1'
const flakes=Array.from({length:420},()=>({
  x:Math.random(),y:Math.random(),z:Math.random()**2,phase:Math.random()*Math.PI*2
}))
let width,height
function resize(){
  step=$('#surface').getBoundingClientRect().height
  width=canvas.clientWidth
  height=canvas.clientHeight
  const ratio=Math.min(1.5,devicePixelRatio)
  canvas.width=Math.round(width*ratio)
  canvas.height=Math.round(height*ratio)
  ctx.setTransform(ratio,0,0,ratio,0,0)
  render()
}
function contours(){
  const reveal=clamp((travel-8)*.95)*clamp(12-travel)
  if(!reveal)return
  ctx.strokeStyle='#40899f'
  ctx.lineWidth=.9
  for(let side=0;side<2;side++){
    ctx.save()
    if(side){ctx.translate(width,height);ctx.scale(-1,-1)}
    for(let k=0;k<21;k++){
      ctx.globalAlpha=reveal*(.16-.005*k)
      ctx.beginPath()
      for(let y=0;y<=height+12;y+=9){
        const t=y/height+travel*(side?-.46:.46)+side*5
        const x=.078+Math.sin(t*4+k*.09)*.041+Math.cos(t*13+k*.118)*.025
          +Math.sin(t*23+k*.12)*.012+Math.cos(t*57+k*.2)*.003
        ctx.lineTo(width*(x+.008*k),y)
      }
      ctx.stroke()
    }
    ctx.restore()
  }
}
function shoal(time){
  const fade=clamp(travel*1.6)*clamp(3.5-travel)
  if(!fade)return
  ctx.fillStyle='#001a35'
  for(let i=0;i<43;i++){
    const p=flakes[i],x=(p.x*.48+.03+time*.018)%1.6-.25
    const y=.28+p.y*.16+Math.sin(x*7+time*.4)*.06+(1-travel)*.18
    const s=(.6+p.z*1.2)*Math.min(width/1000,1.3)
    ctx.save()
    ctx.translate(x*width,height*y)
    ctx.rotate(Math.cos(x*7+time*.4)*.22)
    ctx.scale(s,s)
    ctx.globalAlpha=(.15+.28*p.z)*fade
    const tail=1.3+Math.sin(time*7+p.phase)
    ctx.beginPath()
    ctx.moveTo(6,0)
    ctx.quadraticCurveTo(3,-3,-5,0)
    ctx.lineTo(-8,tail)
    ctx.lineTo(-8,-tail)
    ctx.lineTo(-5,0)
    ctx.quadraticCurveTo(3,3,6,0)
    ctx.fill()
    ctx.restore()
  }
}
function draw(time){
  ctx.clearRect(0,0,width,height)
  contours()
  shoal(time)
  const spark=clamp(1-Math.abs(travel-5)*.93)
  const count=Math.floor(Math.min(420,width*height/3300+100))
  for(let i=0;i<count;i++){
    const p=flakes[i],phase=p.phase
    const y=((p.y+time*(.0018+.005*p.z)-travel*(.15+.72*p.z))%1+1)%1
    const x=p.x+.008*Math.sin(time*.33+phase+y*6)
    const glow=spark && i%3===0
    const pulse=.5+.5*Math.sin(phase+time*.9)
    const size=.35+1.35*p.z
    ctx.fillStyle=glow?'#4bf2ff':'#c6ebff'
    ctx.globalAlpha=glow?spark*(.25+.65*pulse):(.11+.27*pulse)*(.4+.55*p.z)
    ctx.beginPath()
    ctx.arc(x*width,y*height,size,0,Math.PI*2)
    ctx.fill()
    if(glow){
      ctx.globalAlpha*=.12
      ctx.beginPath()
      ctx.arc(x*width,y*height,size*4,0,Math.PI*2)
      ctx.fill()
    }
  }
  ctx.globalAlpha=1
}
let lastPaint=0
function loop(time){
  advance(time)
  if(!reduced.matches && !panel.open && time-lastPaint>=1000/30){
    draw(time/1000)
    lastPaint=time
  }
  requestAnimationFrame(loop)
}
resize()
addEventListener('resize',resize)
requestAnimationFrame(loop)
