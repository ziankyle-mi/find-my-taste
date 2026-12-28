const main = document.querySelector('main')
const floors = [...document.querySelectorAll('nav button')]
const rooms = [...document.querySelectorAll('.rooms button[value]')]
const inspect = document.getElementById('inspect')
const sound = document.getElementById('sound')
const note = document.querySelector('dialog')
const next = document.getElementById('next')
const clues = {
  1: ['Guest register', 'The last entry is in your handwriting. You checked into room 202 forty years ago tonight. In the margin you wrote, “When the phone rings upstairs, let it ring.”'],
  2: ['Room 202', 'A suitcase waits by the open door. Its tag bears your name. A folded receipt in the handle reads, “Paid in full. Collect your key at reception.”'],
  3: ['The bedside phone', 'The phone rings once. The cord lies loose on the carpet. From the receiver comes your own voice, asking for the key to 202.']
}
const visited = new Set()
let audio, arrival

// A quiet mechanical hum followed by a single elevator bell. Start only on input.
function effect(bell){
  if(sound.getAttribute('aria-pressed') !== 'true' || !window.AudioContext) return
  audio ??= new AudioContext()
  if(audio.state === 'suspended') audio.resume()
  const tone = audio.createOscillator()
  const volume = audio.createGain()
  const now = audio.currentTime
  const duration = bell ? .85 : .55
  tone.frequency.value = bell ? 910 : 72
  volume.gain.setValueAtTime(0, now)
  volume.gain.linearRampToValueAtTime(bell ? .055 : .09, now + .016)
  volume.gain.exponentialRampToValueAtTime(.0001, now + duration)
  tone.connect(volume).connect(audio.destination)
  tone.start()
  tone.stop(now + duration)
}

function select(floor){
  const room = rooms.find(button => button.value === floor)
  if(!room) return
  if(main.dataset.floor !== floor){
    clearTimeout(arrival)
    effect(false)
    arrival = setTimeout(() => effect(true), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 830)
  }
  main.dataset.floor = floor
  for(const button of floors) button.setAttribute('aria-pressed', button.value === floor)
  inspect.setAttribute('aria-label', room.getAttribute('aria-label'))
  inspect.style.setProperty('--x',room.style.getPropertyValue('--x'))
  const row = 3 - Number(floor)
  inspect.style.setProperty('--y',(row * 100 + parseFloat(room.style.getPropertyValue('--y'))) / 3 + '%')
}

function readClue(){
  const floor = main.dataset.floor
  visited.add(floor)
  const remaining = ['2','1','3'].find(id => !visited.has(id))
  document.getElementById('label').textContent = 'Floor 0' + floor + '  ·  ' + visited.size + ' / 3'
  document.getElementById('heading').textContent = clues[floor][0]
  document.getElementById('story').textContent = clues[floor][1]
  next.textContent = remaining ? 'Go to floor 0' + remaining + ' →' : 'Read the last page →'
  next.onclick = () => {
    if(remaining){
      note.close()
      select(remaining)
      inspect.focus()
    }else{
      document.getElementById('label').textContent = 'End of shift'
      document.getElementById('heading').textContent = 'The new clerk'
      document.getElementById('story').textContent = 'At dawn the man in the hallway takes your seat behind the desk. You pick up the suitcase. For the first time in forty years, the front door opens.'
      next.textContent = 'Start again ↺'
      next.onclick = () => {
        note.close()
        visited.clear()
        select('2')
        inspect.focus()
      }
    }
  }
  note.showModal()
}

for(const button of floors) button.onclick = () => select(button.value)
for(const room of rooms) room.onclick = () => {
  if(main.dataset.floor === room.value) readClue()
  else select(room.value)
}
inspect.onclick = readClue
sound.onclick = () => {
  const enabled = sound.getAttribute('aria-pressed') !== 'true'
  sound.setAttribute('aria-pressed',enabled)
  sound.querySelector('span').textContent = enabled ? 'Sound on' : 'Sound off'
  clearTimeout(arrival)
  if(enabled) effect(true)
  else if(audio) audio.suspend()
}
document.addEventListener('keydown', event => {
  if(note.open || event.ctrlKey || event.metaKey || event.altKey) return
  const direction = {ArrowUp:1,ArrowDown:-1}[event.key]
  if(!direction && !/^[123]$/.test(event.key)) return
  event.preventDefault()
  const floor = direction ? String(Math.min(3, Math.max(1, Number(main.dataset.floor) + direction))) : event.key
  select(floor)
  floors.find(button => button.value === floor).focus()
})
select('2')
