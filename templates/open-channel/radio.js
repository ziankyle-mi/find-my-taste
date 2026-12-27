const player = document.querySelector('audio')
const power = document.querySelector('#power')
const loop = document.querySelector('#loop')
const file = document.querySelector('[type=file]')
const volume = document.querySelector('[type=range]')
const statusLine = document.querySelector('#status')
const ctx = document.querySelector('canvas').getContext('2d')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let frame, local
volume.oninput = () => player.volume = volume.value / 100
volume.oninput()
function draw() {
  ctx.clearRect(0, 0, 960, 200)
  ctx.fillStyle = '#dcffbd'
  for (let i = 0; i < 120; i++) {
    const h = 3 + (player.paused ? 0 : 68 * Math.sin(i * .15 + player.currentTime * 2) ** 2 * Math.sin(i * 33) ** 2)
    ctx.fillRect(i * 8, 100 - h / 2, 3, h)
  }
  if (!player.paused && !reduced.matches) frame = requestAnimationFrame(draw)
}
function sync() {
  power.textContent = player.paused ? 'Listen' : 'Pause'
  cancelAnimationFrame(frame)
  draw()
}
player.onplay = player.onpause = reduced.onchange = sync
power.onclick = async () => {
  if (!player.paused) return player.pause()
  try { await player.play() }
  catch { statusLine.textContent = 'Choose a playable audio file.' }
}
loop.onclick = () => {
  player.loop = !player.loop
  loop.textContent = player.loop ? 'Loop on' : 'Loop off'
  loop.setAttribute('aria-pressed', player.loop)
}
document.querySelector('#pick').onclick = () => file.click()
file.onchange = () => {
  if (!file.files.length) return
  player.pause()
  if (local) URL.revokeObjectURL(local)
  const track = file.files[0]
  local = URL.createObjectURL(track)
  player.src = local
  document.querySelector('h2').textContent = track.name.replace(/\.[^.]+$/, '')
  statusLine.textContent = 'Local file'
}
draw()
