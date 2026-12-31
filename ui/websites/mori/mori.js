const drinks = [
  ['matcha', 'Ceremonial Matcha', '抹茶', '#223b25', '#e9ebc6', 34],
  ['latte', 'Iced Matcha Latte', '抹茶ラテ', '#c8d6a5', '#1c3c24', 48],
  ['berry', 'Strawberry Matcha', '苺抹茶', '#ecbfb7', '#572420', 42],
  ['espresso', 'Double Espresso', '珈琲', '#35251e', '#f2debb', 28]
]
const select = selector => document.querySelector(selector)
const stage = select('main')
const photos = document.querySelectorAll('figure img')
let current = 0
let gesture = null

function show(index) {
  current = (index + drinks.length) % drinks.length
  const [word, title, japanese, background, ink, size] = drinks[current]
  document.body.style.backgroundColor = background
  document.body.style.color = ink
  select('h1').style.setProperty('--size', size + 'vw')
  select('h1').textContent = word
  select('aside').textContent = japanese
  select('h2').textContent = title
  select('#num').textContent = '0' + (current + 1) + ' / 04'
  photos.forEach((photo, n) => photo.classList.toggle('active', n === current))
  document.querySelectorAll('#dots button').forEach((button, n) => {
    button.setAttribute('aria-current', String(n === current))
  })
}

drinks.forEach((drink, index) => {
  const button = document.createElement('button')
  button.setAttribute('aria-label', drink[1])
  button.onclick = () => show(index)
  select('#dots').append(button)
})
select('#next').onclick = () => show(current + 1)
select('#prev').onclick = () => show(current - 1)
document.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey) return
  if (event.key === 'ArrowRight') show(current + 1)
  if (event.key === 'ArrowLeft') show(current - 1)
})
stage.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return
  stage.setPointerCapture(event.pointerId)
  gesture = { id: event.pointerId, x: event.clientX }
}
stage.onpointerup = event => {
  if (gesture?.id !== event.pointerId) return
  const dx = event.clientX - gesture.x
  if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1))
  gesture = null
}
stage.onpointercancel = () => { gesture = null }
show(0)
