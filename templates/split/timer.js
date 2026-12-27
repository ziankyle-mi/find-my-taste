const get = id => document.getElementById(id)
const sheet = document.querySelector('dialog')
const rows = document.querySelector('tbody')
const laps = []
let base = 0
let started = null
let frame
const elapsed = () => base + (started === null ? 0 : performance.now() - started)
const pad = n => String(n).padStart(2, '0')
function format(ms) {
  const ticks = Math.floor(ms / 10)
  return pad(Math.floor(ticks / 6000)) + ':' + pad(Math.floor(ticks / 100) % 60) + '.' + pad(ticks % 100)
}
function draw() {
  const t = format(elapsed())
  get('time').textContent = t.slice(0, -3)
  get('fraction').textContent = t.slice(-3)
  if (started !== null) frame = requestAnimationFrame(draw)
}
function update() {
  const running = started !== null
  get('state').textContent = running ? 'Running' : base ? 'Paused' : 'Ready'
  get('start').textContent = running ? 'Pause' : base ? 'Resume' : 'Start'
  get('reset').disabled = running || !base
  get('lap').disabled = !running
  cancelAnimationFrame(frame)
  draw()
}
get('start').onclick = () => {
  if (started === null) started = performance.now()
  else {
    base = elapsed()
    started = null
  }
  update()
}
get('lap').onclick = () => {
  laps.push(elapsed())
  get('count').textContent = laps.length
}
get('reset').onclick = () => {
  base = laps.length = 0
  get('count').textContent = 0
  update()
}
get('history').onclick = () => {
  rows.replaceChildren()
  get('empty').hidden = !!laps.length
  document.querySelector('table').hidden = !laps.length
  const durations = laps.map((t, i) => t - (laps[i - 1] || 0))
  const best = Math.min(...durations)
  laps.forEach((t, i) => {
    const row = rows.insertRow(0)
    if (durations[i] === best) row.className = 'best'
    for (const value of [pad(i + 1), format(durations[i]), format(t)]) row.insertCell().textContent = value
  })
  sheet.showModal()
}
get('close').onclick = () => sheet.close()
