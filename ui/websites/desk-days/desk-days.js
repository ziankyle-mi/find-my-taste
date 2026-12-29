const prints = [
  ['sea-line', 'Sea Line', 'Coastal prints', 'A mint train between the hillside and the sea',
    'I rode the same stretch of track for a week to catch the moment the houses give way to the sea.'],
  ['first-snow', 'First Snow', 'Winter postcards', 'An inn beside a snow-covered mountain stream',
    'The innkeeper turned on the lanterns at four. I left the paper bare wherever the snow caught their light.'],
  ['spin-cycle', 'Spin Cycle', 'Night studies', 'A reader and a sleeping cat in a laundromat at night',
    'One wash cycle gave me thirty minutes to sketch this room. The cat slept through the whole thing.']
]
let current = 0
function showPrint(index) {
  current = (index + prints.length) % prints.length
  const [file, title, series, alt, note] = prints[current]
  const art = document.querySelector('#art')
  art.src = '../../../art/' + file + '.webp'
  art.alt = alt
  document.querySelector('h3').textContent = title
  document.querySelector('#edition').textContent = series
  document.querySelector('#note').textContent = note
  document.querySelector('#count').textContent = (current + 1) + ' / ' + prints.length
}
showPrint(0)
document.querySelectorAll('.controls button').forEach((button, i) => {
  button.onclick = () => showPrint(current + (i ? 1 : -1))
})
document.querySelectorAll('[data-project]').forEach(button => {
  button.onclick = () => {
    showPrint(Number(button.dataset.project))
    location.hash = 'work'
  }
})
document.querySelectorAll('[data-panel]').forEach(button => {
  button.onclick = () => {
    button.closest('dialog')?.close()
    document.getElementById(button.dataset.panel).showModal()
  }
})
document.addEventListener('keydown', event => {
  if (document.querySelector('dialog[open]') || document.querySelector('#work').getBoundingClientRect().top > innerHeight / 2) return
  if (event.key === 'ArrowLeft') showPrint(current - 1)
  if (event.key === 'ArrowRight') showPrint(current + 1)
})
