const objects = [
  {image:'tape', name:'Pocket Stereo', year:1983, format:'Cassette', power:'2 × AA',
    text:'I found it in a shoe box with a tape still inside. Side A was blank. Side B was forty minutes of my dad trying to record a song off the radio.'},
  {image:'cd', name:'Disc Player', year:1999, format:'Compact disc', power:'2 × AA',
    text:'Anti-skip bought you about ten seconds. I learned which cracks in the pavement to step over on the way to school.'},
  {image:'sampler', name:'Beat Machine', year:1995, format:'12-bit sampler', power:'9 V DC',
    text:'The red pad is the sound of a jeepney door. The other fifteen are things I found in the kitchen.'},
  {image:'radio', name:'Kitchen Radio', year:1968, format:'AM / FM', power:'4 × C',
    text:'The dial sweeps past a pencil mark at 7:15 every morning. That’s where my grandmother used to leave it for the news.'},
  {image:'phones', name:'Foam Phones', year:1981, format:'Open-back', power:'Passive',
    text:'The orange pads have been replaced three times. You can still hear the train coming through them, even with the volume all the way up.'}
]
const shelf = document.querySelector('#shelf')
const nav = document.querySelector('nav')
const sheet = document.querySelector('dialog')
const list = document.querySelector('#list')
const article = document.querySelector('article')
const reduced = matchMedia('(prefers-reduced-motion:reduce)')
const n = objects.length
const wrap = value => ((value % n)+n)%n
const number = i => String(i+1).padStart(2,'0')
let target = 0, position = 0, animation = 0, drag, suppress = false
const slides = objects.map((item,i) => {
  const tile = document.createElement('button')
  tile.className = 'item'
  tile.tabIndex = -1
  tile.setAttribute('aria-label',item.name)
  tile.innerHTML = `<img src="${item.image}.webp" alt="" draggable="false">`
  tile.onclick = () => {
    if(suppress) return
    if(i===wrap(target)) openSheet(false)
    else moveTo(i)
  }
  shelf.append(tile)
  const mark = document.createElement('button')
  mark.innerHTML = `<span>${number(i)}</span>`
  mark.setAttribute('aria-label','Show '+item.name)
  mark.onclick = () => moveTo(i)
  nav.append(mark)
  const row = document.createElement('button')
  row.innerHTML = `<small>${number(i)}</small><img src="${item.image}.webp" alt=""><b>${item.name}</b><small>${item.year}</small>`
  row.onclick = () => { moveTo(i); sheet.close() }
  list.append(row)
  return tile
})
// Keep only the nearest copy of each object on a continuous circular track.
function distance(delta){
  return wrap(delta+n/2)-n/2
}
function render(){
  slides.forEach((tile,i) => {
    const d = distance(i-position)
    const amount = Math.min(Math.abs(d),1)
    const lean = [-9,8,-7,5,-8][i] + d*7
    tile.style.transform = `translateX(${d*100}%) scale(${1-amount*.34}) rotate(${lean}deg)`
    tile.style.opacity = Math.max(0,Math.min(1,2.1-Math.abs(d)*1.3))
    tile.style.visibility = Math.abs(d)>1.65 ? 'hidden' : 'visible'
    tile.style.zIndex = Math.round(10-amount*9)
  })
}
function snap(){
  cancelAnimationFrame(animation)
  const start = position
  const then = performance.now()
  function frame(now){
    const t = reduced.matches ? 1 : Math.min(1,(now-then)/490)
    position = start+(target-start)*(1-(1-t)**4)
    render()
    if(t<1) animation = requestAnimationFrame(frame)
  }
  animation = requestAnimationFrame(frame)
}
function moveTo(index){
  target = Math.round(target+distance(index-target))
  const i = wrap(target)
  const object = objects[i]
  document.querySelector('.caption h2').textContent = object.name
  document.querySelector('#details span').textContent = object.year+'   /   '+object.format
  for(let j=0;j<n;j++){
    nav.children[j].setAttribute('aria-current',i===j)
    list.children[j].setAttribute('aria-current',i===j)
  }
  snap()
}
function openSheet(index){
  const item = objects[wrap(target)]
  list.hidden = !index
  article.hidden = index
  document.querySelector('#sheet-title').textContent = index?'Index':item.name
  if(!index){
    article.querySelector('img').src = item.image+'.webp'
    article.querySelector('p').textContent = item.text
    article.querySelector('dl').innerHTML = ['Year','Format','Power'].map((label,i) =>
      `<div><dt>${label}</dt><dd>${[item.year,item.format,item.power][i]}</dd></div>`).join('')
  }
  sheet.showModal()
}
document.querySelector('#index').onclick = () => openSheet(true)
document.querySelector('#details').onclick = () => openSheet(false)
document.querySelector('#close').onclick = () => sheet.close()
sheet.onclick = e => {
  const box = sheet.getBoundingClientRect()
  if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) sheet.close()
}
document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => moveTo(target+Number(b.dataset.step)))
document.addEventListener('keydown',e=>{
  if(sheet.open || e.altKey || e.ctrlKey || e.metaKey) return
  if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
    e.preventDefault()
    moveTo(target+(e.key==='ArrowRight'?1:-1))
    if(nav.contains(e.target)) nav.children[wrap(target)].focus()
  } else if(e.key==='Enter' && e.target===document.body) openSheet(false)
})
shelf.onpointerdown = e => {
  if(e.button!==0 || !e.isPrimary) return
  suppress = false
  drag = {id:e.pointerId, start:e.clientX, prev:e.clientX, time:e.timeStamp, speed:0}
}
shelf.onpointermove = e => {
  if(!drag || e.pointerId!==drag.id) return
  const dx = e.clientX-drag.start
  if(!suppress && Math.abs(dx)<5) return
  if(!suppress){
    suppress = true
    drag.origin = position
    cancelAnimationFrame(animation)
    shelf.setPointerCapture(e.pointerId)
  }
  const elapsed = e.timeStamp-drag.time
  if(elapsed>0) drag.speed = .6*drag.speed+.4*(e.clientX-drag.prev)/elapsed
  drag.prev = e.clientX
  drag.time = e.timeStamp
  position = drag.origin-dx/slides[0].offsetWidth
  render()
}
shelf.onpointerup = shelf.onpointercancel = e => {
  if(!drag || drag.id!==e.pointerId) return
  if(suppress){
    const speed = e.timeStamp-drag.time<90 ? drag.speed : 0
    const coast = Math.max(-.65,Math.min(.65,speed*180/slides[0].offsetWidth))
    const travel = position - drag.origin
    let next = Math.round(position-coast)
    if(Math.abs(travel)>.2 && next===target) next += Math.sign(travel)
    moveTo(next)
  }
  drag = null
}
let wheel = 0, idle
window.addEventListener('wheel',e=>{
  if(sheet.open || e.ctrlKey || drag) return
  e.preventDefault()
  const delta = Math.abs(e.deltaX)>Math.abs(e.deltaY) ? e.deltaX : e.deltaY
  if(wheel!==null){
    wheel += delta * (e.deltaMode===0?1:32)
    if(Math.abs(wheel)>24){
      moveTo(target+Math.sign(wheel))
      wheel = null
    }
  }
  clearTimeout(idle)
  idle = setTimeout(()=>wheel=0,130)
},{passive:false})
render()
moveTo(0)
