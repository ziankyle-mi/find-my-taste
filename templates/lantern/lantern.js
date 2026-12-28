const get = id => document.getElementById(id)
const modes = document.querySelectorAll('[data-min]')
const statusLine = document.querySelector('[role=status]')
const digits = [
  [31,17,17,17,17,17,31], [4,12,4,4,4,4,14], [31,1,1,31,16,16,31],
  [31,1,1,15,1,1,31], [17,17,17,31,1,1,1], [31,16,16,31,1,1,31],
  [31,16,16,31,17,17,31], [31,1,2,4,8,8,8], [31,17,17,31,17,17,31],
  [31,17,17,31,1,1,31]
]
let duration = 25 * 60000
let remaining = duration
let interval, deadline
function show() {
  const seconds = Math.ceil(remaining/1000)
  const pad = n => String(n).padStart(2,'0')
  const text = pad(Math.floor(seconds/60)) + ':' + pad(seconds%60)
  get('time').textContent = text
  document.title = text + ' · Lantern'
  let path = 'M12 1h2v2h-2zM12 4h2v2h-2z'
  Array.from(text.replace(':','')).forEach((digit,i) => {
    digits[digit].forEach((bits,y) => {
      for(let x=0;x<5;x++){
        if(bits & (16 >> x)) path += 'M'+([0,6,15,21][i]+x)+' '+y+'h1v1h-1z'
      }
    })
  })
  get('clock').innerHTML = '<path d="'+path+'"/>'
}
function stop(){
  clearInterval(interval)
  interval = null
  get('start').textContent = remaining === duration || !remaining ? 'Start' : 'Resume'
}
function tick(){
  remaining = Math.max(0,deadline-Date.now())
  show()
  if(!remaining){
    stop()
    statusLine.textContent = 'Session complete.'
    document.title = 'Time’s up · Lantern'
  }
}
get('start').onclick = () => {
  if(interval){tick();stop();return}
  statusLine.textContent = ''
  if(!remaining) remaining = duration
  deadline = Date.now()+remaining
  get('start').textContent = 'Pause'
  interval = setInterval(tick,250)
  tick()
}
get('reset').onclick = () => {
  remaining = duration
  statusLine.textContent = ''
  stop()
  show()
}
for(const mode of modes) mode.onclick = () => {
  if(mode.getAttribute('aria-pressed')==='true')return
  for(const button of modes) button.setAttribute('aria-pressed',button===mode)
  duration = Number(mode.dataset.min)*60000
  get('reset').click()
}
const rain = document.querySelector('audio')
rain.volume = .25
get('rain').onclick = async () => {
  try {
    if(rain.paused) await rain.play()
    else rain.pause()
    get('rain').textContent = rain.paused ? 'Rain off' : 'Rain on'
    get('rain').setAttribute('aria-pressed',!rain.paused)
  } catch { statusLine.textContent = 'Could not play the rain sound.' }
}
show()
