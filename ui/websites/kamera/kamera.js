const locations = [
  ['0','Liyue Harbor','Liyue / Sea of Clouds'],
  ['spot0','Wangshu Inn','Liyue / Bishui Plain'],
  ['spot1','Qingyun Peak','Liyue / Minlin'],
  ['spot2','Narukami Shrine','Inazuma / Narukami Island'],
  ['spot3','Chinju Forest','Inazuma / Narukami Island'],
  ['1','Inazuma City','Inazuma / Narukami Island'],
  ['spot4','Avidya Forest','Sumeru / Avidya Forest'],
  ['2','Sumeru City','Sumeru / Avidya Forest'],
  ['spot5','Port Ormos','Sumeru / Ardravi Valley']
]
const $ = selector => document.querySelector(selector)
const finder = $('#finder'), scene = $('#scene'), strip = $('nav'), album = $('dialog')
const photos = $('#photos'), detail = $('#detail'), lens = [...$('#lens').children]
const sound = new Audio('assets/mech-click.wav')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (x,min,max) => Math.max(min,Math.min(x,max))
const images = {}, stops = [.5,1,2], key = 'aftertaste.kamera.v1'
let index, zoom, x, y, width, height, drag, timer, current
let shots = []
try {
  const data = JSON.parse(localStorage.getItem(key) || '[]')
  shots = data.filter(s => Object.hasOwn(scenery,s.id) && s.w>0 && s.h>0)
} catch { warn() }
function warn(){
  $('#storage').textContent='Storage unavailable. Download new photos before leaving.'
}
function count(){ $('#count').textContent = shots.length || '' }
function persist(){
  count()
  try { localStorage.setItem(key,JSON.stringify(shots)) } catch { warn() }
}
function hint(text){
  clearTimeout(timer)
  $('#hint').textContent=text
  timer=setTimeout(()=>$('#hint').textContent='Drag to frame',1800)
}
locations.forEach(([id,name],i)=>{
  const button=document.createElement('button')
  const image=images[id]=new Image()
  image.src=scenery[id]
  image.alt=name
  button.title=name
  button.append(image)
  button.onclick=()=>select(i)
  strip.append(button)
})
function centerStrip(){
  const thumb=strip.children[index]
  strip.scrollLeft=thumb.offsetLeft-strip.offsetLeft+(thumb.offsetWidth-strip.clientWidth)/2
}
function select(i){
  index=(i+locations.length)%locations.length
  const [id,name,region]=locations[index]
  scene.src=scenery[id]
  scene.alt=name
  $('h1').textContent=name
  $('#region').textContent=region
  finder.classList.toggle('light',id!=='spot1')
  Array.from(strip.children).forEach((button,j)=>button.setAttribute('aria-current',j===index))
  centerStrip()
  x=y=.5
  zoom=1
  hint('Drag to frame')
  render()
  if(!motion.matches) scene.animate([{opacity:.45},{opacity:1}],{duration:270})
}
// Center coordinates are fractions of the original image, independent of viewport size.
function render(){
  if(!scene.naturalWidth) return
  const w=finder.clientWidth,h=finder.clientHeight
  const scale=Math.max(w/scene.naturalWidth,h/scene.naturalHeight)*({0.5:1,1:1.14,2:2.28}[zoom])
  width=scale*scene.naturalWidth
  height=scale*scene.naturalHeight
  x=clamp(x,w/(2*width),1-w/(2*width))
  y=clamp(y,h/(2*height),1-h/(2*height))
  Object.assign(scene.style,{width:width+'px',height:height+'px',transform:'translate('+(w/2-width*x)+'px,'+(h/2-height*y)+'px)'})
  stops.forEach((z,i)=>lens[i+1].setAttribute('aria-pressed',z===zoom))
}
scene.onload=render
new ResizeObserver(()=>{render();centerStrip()}).observe(finder)
function changeZoom(i){
  zoom=stops[clamp(i,0,2)]
  render()
  hint(zoom+'×')
}
lens.forEach((button,i)=>button.onclick=()=>changeZoom(i===0?stops.indexOf(zoom)-1:i===4?stops.indexOf(zoom)+1:i-1))
$('#prev').onclick=()=>select(index-1)
$('#next').onclick=()=>select(index+1)
finder.onpointerdown=e=>{
  if(!e.isPrimary || e.button!==0 || e.target.closest('button')) return
  finder.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:x,cy:y}
  finder.classList.add('drag')
}
finder.onpointermove=e=>{
  if(drag?.id!==e.pointerId) return
  x=drag.cx-(e.clientX-drag.x)/width
  y=drag.cy-(e.clientY-drag.y)/height
  render()
}
finder.onlostpointercapture=()=>{drag=null;finder.classList.remove('drag')}
function capture(){
  if(!scene.complete || !scene.naturalWidth || drag) return
  render()
  const w=finder.clientWidth/width,h=finder.clientHeight/height
  shots.unshift({id:locations[index][0],left:x-w/2,top:y-h/2,w,h})
  persist()
  sound.currentTime=0
  sound.play().catch(()=>{})
  if(!motion.matches) finder.animate([{opacity:0},{opacity:.86,offset:.3},{opacity:0}],{duration:210,pseudoElement:'::after'})
  hint('Saved to travel album')
}
$('#shutter').onclick=capture
function draw(canvas,s,limit){
  const img=images[s.id]
  const sw=img.naturalWidth*s.w,sh=img.naturalHeight*s.h
  const factor=Math.min(1,limit/Math.max(sw,sh))
  canvas.width=Math.max(1,Math.round(sw*factor))
  canvas.height=Math.max(1,Math.round(sh*factor))
  canvas.getContext('2d').drawImage(img,s.left*img.naturalWidth,s.top*img.naturalHeight,sw,sh,0,0,canvas.width,canvas.height)
}
function showAlbum(){
  detail.hidden=true
  photos.hidden=false
  $('#title').textContent='Travel album'
  photos.replaceChildren()
  if(!shots.length) photos.textContent='No photos yet. Press the white shutter to take your first shot.'
  shots.forEach((shot,i)=>{
    const name=locations.find(l=>l[0]===shot.id)[1]
    const button=document.createElement('button'),canvas=document.createElement('canvas')
    button.append(canvas,name)
    photos.append(button)
    const img=images[shot.id]
    if(img.complete) draw(canvas,shot,500)
    else img.addEventListener('load',()=>draw(canvas,shot,500),{once:true})
    button.onclick=()=>{
      current=i
      $('#title').textContent=name
      photos.hidden=true
      detail.hidden=false
      $('#remove').textContent='Delete'
      const full=$('#detail canvas'),link=$('a')
      draw(full,shot,Infinity)
      link.download=name+'-'+(shots.length-i)+'.jpg'
      link.href=full.toDataURL('image/jpeg',.96)
      album.scrollTop=0
      $('#back').focus()
    }
  })
}
$('#open').onclick=()=>{showAlbum();album.showModal()}
$('#close').onclick=()=>album.close()
$('#back').onclick=()=>{showAlbum();photos.children[current]?.focus()}
$('#remove').onclick=e=>{
  if(e.target.textContent==='Delete'){e.target.textContent='Confirm delete';return}
  shots.splice(current,1)
  persist()
  showAlbum()
  $('#close').focus()
}
document.addEventListener('keydown',e=>{
  if(album.open || e.altKey || e.metaKey || e.ctrlKey) return
  if(e.key===' ' && e.target.closest('button') && e.target.matches(':focus-visible')) return
  switch(e.key){
    case '[': select(index-1);break
    case ']': select(index+1);break
    case '=': case '+': changeZoom(stops.indexOf(zoom)+1);break
    case '-': changeZoom(stops.indexOf(zoom)-1);break
    case ' ': if(!e.repeat) capture();break
    case 'ArrowLeft': x-=.025;break
    case 'ArrowRight': x+=.025;break
    case 'ArrowUp': y-=.025;break
    case 'ArrowDown': y+=.025;break
    default: return
  }
  e.preventDefault()
  render()
})
count()
select(2)
