const $ = s => document.querySelector(s)
const planets = [
  ['Mercury',4879,57.9,1407.6,88,
   'On the planet closest to the Sun, ice may hide in the shadows of impact craters.',
   'Stand at the bottom of a deep crater near either pole and you might never see the Sun. Mercury spins almost upright, so even a low crater wall can keep sunlight off the floor all year.'],
  ['Venus',12104,108.2,5832.5,224.7,
   'Beneath a veil of golden clouds lies a surface hot enough to melt lead.',
   'Venus takes longer to turn once on its axis than to travel all the way around the Sun. Its dense atmosphere traps heat, keeping the ground hot even through the long Venusian night.'],
  ['Earth',12756,149.6,23.9,365.2,
   'Oceans cover most of our home planet, the only world known to harbor life.',
   'From space, water gives Earth two signatures. Liquid oceans reflect blue light beneath bright white clouds of suspended droplets and ice. Water moves between them as it evaporates and falls back as rain or snow.'],
  ['Mars',6792,228,24.6,687,
   'A canyon nearly 4,000 kilometers long cuts across the rusty face of Mars.',
   'Valles Marineris stretches far enough to span the United States from coast to coast. Look for a long dark scar near the equator. At its deepest point the canyon floor lies some nine kilometers below the rim.'],
  ['Jupiter',142984,778.5,9.9,4331,
   'A storm wider than Earth spins among the cloud bands of our largest planet.',
   'The Great Red Spot sits south of the equator. Neighboring bands of clouds race in opposite directions, their winds reaching thousands of kilometers below the cloud tops.'],
  ['Saturn',120536,1432,10.7,10747,
   'Billions of fragments of ice and rock form the rings of this distant gas giant.',
   'Tilt Saturn until its rings almost disappear. In places the main rings are only about ten meters thick. Look for the dark line between the two brightest bands. This gap, the Cassini Division, is about 4,700 kilometers wide.'],
  ['Uranus',51118,2867,17.2,30589,
   'This pale blue world spins on its side, giving its poles decades of sunlight.',
   'Uranus leans so far over that one pole can face the Sun for much of a season. Half an orbit later, about 42 Earth years, the opposite pole takes its turn.'],
  ['Neptune',49528,4515,16.1,59800,
   'Far from the warmth of the Sun, the fastest winds in the solar system roar.',
   'High in the atmosphere, winds sweep clouds of frozen methane along at around 2,000 kilometers an hour. Even at that speed, a cloud would need more than three Earth days to circle the equator.']
].map(([name,km,distance,hours,days,lead,details],i)=>({
  name,km,distance,hours,days,lead,details,slug:name.toLowerCase(),
  kind:i<4?'Rocky planet':i<6?'Gas giant':'Ice giant'
}))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const dialog=$('dialog'),canvas=$('#globe'),brush=canvas.getContext('2d')
const strip=$('#strip')
const sizes=[.43,.56,.62,.5,.81,1,.64,.62]
const angles=[-24,153,-125,53,-49,191,111,6]
const number=n=>n.toLocaleString('en-US')
const orbit=$('.orbits')
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
let current=5, pose, zoom=1, scene, drag, frame, settle, request=0
const longitude=()=>pose[0]-Math.floor(pose[0])

for(const [i,p] of planets.entries()){
  const pick=document.createElement('button')
  pick.className='pick'
  pick.style.setProperty('--size',sizes[i])
  pick.innerHTML='<img draggable="false" src="'+p.slug+'.webp" alt=""><span>'+p.name+'</span>'
  pick.onclick=()=>choose(i)
  strip.append(pick)
  const track=document.createElement('div')
  track.className='track'
  const scale=.2+i*.112
  track.style.setProperty('--size',scale*100+'%')
  orbit.prepend(track)
  const world=pick.cloneNode(true)
  world.className='world'
  world.style.setProperty('--radius','clamp(20px,'+sizes[i]*7+'vmin,100px)')
  const radians=angles[i]*Math.PI/180
  world.style.left=(50+50*scale*Math.cos(radians))+'%'
  world.style.top=(50+50*scale*Math.sin(radians))+'%'
  world.onclick=()=>{choose(i);$('#view').focus()}
  orbit.append(world)
}

async function unpack(src){
  const img=new Image()
  img.src=src
  await img.decode()
  const c=document.createElement('canvas')
  c.width=img.width;c.height=img.height
  const ctx=c.getContext('2d')
  ctx.drawImage(img,0,0)
  return {pixels:ctx.getImageData(0,0,img.width,img.height).data,w:img.width,rows:img.height}
}
const ringData=unpack(rings)
function paint(quick=false){
  if(!scene||$('#feature').hidden)return
  const w=canvas.clientWidth,h=canvas.clientHeight
  // Fit the projected outer ellipse when the rings turn edge-on or upright.
  const sin=Math.sin(pose[1]),x=Math.cos(pose[2]),y=Math.sin(pose[2])
  const ringWidth=2.27*Math.hypot(x,y*sin)
  const ringHeight=2.27*Math.hypot(y,x*sin)
  const radius=zoom*(current===5
    ?Math.min(.236*w,.365*h,.484*w/ringWidth,.414*h/ringHeight)
    :Math.min(.395*w,.405*h))
  // Use a smaller buffer for live dragging, then resolve the still image at full detail.
  const scale=Math.min(quick ? .9 : Math.max(1.7,devicePixelRatio),(quick?135:485)/radius)
  const width=Math.round(w*scale),height=Math.round(h*scale)
  if(!width||!height)return
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  const image=brush.createImageData(width,height)
  Globe.project(image.data,scene.surface,scene.ring,current,pose,radius*scale,width,height)
  brush.putImageData(image,0,0)
}
function drawSoon(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint(true)})
  clearTimeout(settle)
  settle=setTimeout(()=>paint(),145)
  $('#hint span').textContent='Reset view'
}
function reset(){
  pose=Globe.poses[current].slice()
  zoom=1
  $('#hint span').textContent='Drag to rotate'
  paint()
}
function center(smooth){
  const btn=strip.children[current]
  strip.scrollTo({left:btn.offsetLeft+(btn.offsetWidth-strip.clientWidth)/2,behavior:smooth&&!reduced.matches?'smooth':'instant'})
}
function system(open){
  $('#feature').hidden=open
  $('#system').hidden=!open
  $('#view span').textContent=open?'Planet view':'System view'
  $('#view').setAttribute('aria-expanded',String(open))
  if(!open)paint()
}
async function choose(index,first=false){
  const token=++request
  scene=null;drag=null
  brush.clearRect(0,0,canvas.width,canvas.height)
  current=(index+planets.length)%planets.length
  system(false)
  const p=planets[current]
  reset()
  $('#order').textContent='Planet 0'+(current+1)
  $('#kind').textContent=p.kind
  $('h1').textContent=p.name
  $('h1').classList.toggle('long',p.name.length>6)
  $('#lead').textContent=p.lead
  canvas.setAttribute('aria-label',p.name+' in 3D. Drag to turn, use W A S D to rotate, plus and minus to zoom.')
  for(const [i,btn] of [...strip.children].entries())btn.setAttribute('aria-current',String(i===current))
  center(!first)
  if(!first&&!reduced.matches)$('#story').animate([{opacity:.5,translate:'0 8px'},{}],{duration:260})
  const [surface,ring]=await Promise.all([unpack(maps[current]),ringData])
  if(token!==request)return
  scene={surface,ring:ring.pixels}
  paint()
  if(!reduced.matches)canvas.animate([{opacity:.12,scale:'.94'},{opacity:1,scale:1}],{duration:445,easing:'cubic-bezier(.16,.74,.2,1)'})
}

function turn(dx,dy){
  pose[0]=longitude()-dx*.38
  pose[1]=clamp(pose[1]-dy*1.8,-1.48,1.48)
  if(current===5)pose[2]+=dx*1.55
  drawSoon()
}
canvas.onpointerdown=e=>{
  if(e.button!==0||drag)return
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,id:e.pointerId}
}
canvas.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const size=Math.min(canvas.clientWidth,canvas.clientHeight)
  turn((e.clientX-drag.x)/size,(e.clientY-drag.y)/size)
  drag.x=e.clientX;drag.y=e.clientY
}
canvas.onlostpointercapture=()=>{drag=null}
function magnify(factor){
  zoom=clamp(zoom*factor,.72,1.75)
  drawSoon()
}
canvas.addEventListener('wheel',e=>{
  if(e.ctrlKey||!e.deltaY)return
  e.preventDefault()
  magnify(Math.exp(-clamp(e.deltaY,-100,100)*.002))
},{passive:false})
$('#hint').onclick=reset
$('#prev').onclick=()=>choose(current-1)
$('#next').onclick=()=>choose(current+1)
$('#view').onclick=()=>system($('#system').hidden)
const full=$('#screen')
full.hidden=!document.fullscreenEnabled
full.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }catch{full.hidden=true}
}
document.addEventListener('fullscreenchange',()=>{
  const on=!!document.fullscreenElement
  full.setAttribute('aria-label',on?'Exit fullscreen':'Enter fullscreen')
  full.querySelector('path').setAttribute('d',on?'M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3':'M3 9V3H9M15 3h6v6M21 15v6h-6M9 21H3v-6')
})

function panel(tag,title,copy){
  $('#article').innerHTML='<span class="tag">'+tag+'</span><h2 id="paneltitle">'+title+'</h2>'+copy
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  $('#close').focus()
}
const link=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>'
function about(){
  panel('An interactive field guide','Solar Atlas',
   '<p>Choose a world on the strip or open System view. Drag a planet to turn it. Scroll over it to zoom. Select Reset view to return to the original angle.</p>'+
   '<p>Use the arrow keys to switch planets, W A S D to turn them, + and − to zoom, and R to reset.</p>'+
   '<p>The globes are illustrations. Sizes, lighting, orientations and orbital positions are chosen for comparison. Rotation periods are given in Earth hours.</p>'+
   link('https://nssdc.gsfc.nasa.gov/planetary/factsheet/','NASA planetary data')+
   '<p>Maps, rings and sky by '+link('https://www.solarsystemscope.com/textures/','Solar System Scope')+' under '+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'. Adapted colors, clouds, projection and lighting for this atlas.</p>')
}
$('#brand').onclick=about
$('#explore').onclick=()=>{
  const p=planets[current]
  const rows=[['Equatorial diameter',number(p.km)+' km'],['Mean distance from Sun',number(p.distance)+' million km'],['One rotation',number(p.hours)+' hours'],['One orbit',number(p.days)+' Earth days']]
  panel('Planet 0'+(current+1)+' / '+p.kind,p.name,
    '<p>'+p.details+'</p><dl>'+rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+
    link('https://science.nasa.gov/'+p.slug+'/facts/','More from NASA')+'<button id="info">About this atlas &amp; sources →</button>')
  $('#info').onclick=about
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
  const key=e.key.toLowerCase()
  if(key==='escape'&&!$('#system').hidden){system(false);$('#view').focus()}
  if(key==='f'&&!full.hidden)full.click()
  if(key==='arrowright'||key==='arrowleft'){
    e.preventDefault()
    choose(current+(key==='arrowright'?1:-1))
    if(strip.contains(document.activeElement))strip.children[current].focus({preventScroll:true})
  }
  if($('#feature').hidden)return
  if(key==='r')reset()
  if(key==='+'||key==='=')magnify(1.12)
  if(key==='-')magnify(.89)
  const directions={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}
  if(Object.hasOwn(directions,key))turn(...directions[key].map(n=>n*.055))
})
let resizeTimer
addEventListener('resize',()=>{
  clearTimeout(resizeTimer)
  resizeTimer=setTimeout(()=>{center(false);paint()},95)
})
choose(5,true)
