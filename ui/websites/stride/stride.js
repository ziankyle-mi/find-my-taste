const main = document.querySelector('main')
const horse = document.getElementById('horse')
const frames = document.getElementById('frames')
const film = document.getElementById('film')
const range = film.querySelector('input')
const play = document.getElementById('play')
const number = document.getElementById('number')
const rates = {walk: 6, trot: 9, gallop: 12}
let gait = 'gallop', speed = 1, timer = null

function pose(element, index) {
  element.style.setProperty('--col', index % 3)
  element.style.setProperty('--row', Math.floor(index / 3))
}

for(let i = 0; i < 12; i++){
  const thumb = document.createElement('div')
  thumb.className = 'pose'
  pose(thumb, i)
  frames.append(thumb)
}

function show(frame){
  range.value = frame
  range.setAttribute('aria-valuetext', frame + ' of 12')
  number.textContent = String(frame).padStart(2, '0')
  pose(horse, frame - 1)
  for(const [i, thumb] of Array.from(frames.children).entries()){
    thumb.classList.toggle('active', i === frame - 1)
  }
  film.style.setProperty('--cursor', (frame - .5) / 12 * 100 + '%')
}

function playback(running){
  clearInterval(timer)
  timer = running ? setInterval(() => show(Number(range.value) % 12 + 1), 1000 / (rates[gait] * speed)) : null
  play.textContent = running ? 'Pause' : 'Play'
  play.classList.toggle('playing', running)
}

for(const group of document.querySelectorAll('[role=group]')){
  for(const button of group.children){
    button.onclick = () => {
      for(const option of group.children) option.setAttribute('aria-pressed', option === button)
      if(group.id === 'gaits'){
        gait = button.value
        main.style.setProperty('--sheet', 'url(' + gait + '.webp)')
      }else speed = Number(button.value)
      playback(timer !== null)
    }
  }
}

// Map each twelfth of the strip to its thumbnail, including the outer half-cells.
function scrub(event){
  const {left, width} = range.getBoundingClientRect()
  const index = Math.floor((event.clientX - left) * 12 / width)
  show(Math.max(1, Math.min(12, index + 1)))
}

range.onpointerdown = event => {
  if(!event.isPrimary || event.button !== 0) return
  event.preventDefault()
  playback(false)
  range.focus({preventScroll:true})
  range.setPointerCapture(event.pointerId)
  scrub(event)
}
range.onpointermove = event => {
  if(range.hasPointerCapture(event.pointerId)) scrub(event)
}
range.oninput = () => {
  playback(false)
  show(Number(range.value))
}
play.onclick = () => playback(timer === null)
document.addEventListener('keydown', event => {
  if(event.altKey || event.ctrlKey || event.metaKey) return
  if(event.code === 'Space' && event.target.tagName !== 'BUTTON'){
    event.preventDefault()
    if(!event.repeat) play.click()
  }else if(event.target !== range && ['ArrowLeft','ArrowRight'].includes(event.key)){
    event.preventDefault()
    playback(false)
    show((Number(range.value) + (event.key === 'ArrowLeft' ? 10 : 0)) % 12 + 1)
  }
})
document.addEventListener('visibilitychange', () => {
  if(document.hidden) playback(false)
})
show(6)
