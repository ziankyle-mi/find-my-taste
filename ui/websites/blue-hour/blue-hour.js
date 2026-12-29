const pieces = [
  ['undertow', 'Undertow', 'Book jacket study, 2026', 'A blue wave curling into white foam'],
  ['kingfisher', 'Kingfisher', 'Two-color print, 2025', 'A kingfisher against a warm red sky'],
  ['bivouac', 'Bivouac', 'Festival poster, 2025', 'An orange tent under a shooting star']
]
let index = 0
function turn(step) {
  index = (index + step + pieces.length) % pieces.length
  const [file, name, medium, alt] = pieces[index]
  const image = document.querySelector('#piece')
  image.src = '../../../art/' + file + '.webp'
  image.alt = alt
  document.querySelector('#project-title').textContent = name
  document.querySelector('#medium').textContent = medium
  document.querySelector('#number').textContent = (index + 1) + ' / ' + pieces.length
}
turn(0)
document.querySelectorAll('.pager button').forEach((button, i) => {
  button.onclick = () => turn(i ? 1 : -1)
})
document.querySelector('#projects').onkeydown = event => {
  if (event.key === 'ArrowLeft') turn(-1)
  if (event.key === 'ArrowRight') turn(1)
}
document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => {
    button.closest('dialog')?.close()
    document.getElementById(button.dataset.open).showModal()
  }
})
const light = document.querySelector('#light')
light.onclick = () => light.setAttribute('aria-pressed', document.body.classList.toggle('dusk'))
const time = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Manila', hour:'2-digit', minute:'2-digit'})
function updateClock() {
  document.querySelector('time').textContent = time.format(new Date())
}
updateClock()
setInterval(updateClock, 10000)
