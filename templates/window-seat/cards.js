const cards = [
  ['sea-line', 'Coast local', 'A green carriage on the sea wall', 'You were right about the left side.\n\nThe sea showed up between two laundry lines. Then we had it to ourselves all the way to the bend.'],
  ['last-light', 'The way home', 'Wires and rooftops in red evening light', 'I tried to draw the wires for you.\n\nBy the time I got the last pole in, the sun was gone.'],
  ['first-snow', 'Last stop', 'An inn beside a stream in the snow', 'They left my boots by the stove.\n\nThis morning a little river ran from the heel of each one to the door.']
]
const get = id => document.getElementById(id)
let index = 0
function flip(back) {
  get('letter').hidden = !back
  get('photo').hidden = back
  get('flip').textContent = back ? 'See the front' : 'Read the back'
}
function show(step) {
  index = (index + step + cards.length) % cards.length
  document.querySelectorAll('main img').forEach((img, i) => {
    img.src = '../../site/art/' + cards[(index + 2 - i) % cards.length][0] + '.webp'
  })
  const [, title, alt, note] = cards[index]
  document.querySelector('h2').textContent = title
  get('position').textContent = (index + 1) + ' / ' + cards.length
  get('letter').textContent = note
  get('photo').alt = alt
  flip(false)
  if (step && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    get('card').animate([{transform:'translateX('+ step*8 +'%) rotate(4deg)'},{transform:'none'}],{duration:240,easing:'ease-out'})
}
get('card').onclick = get('flip').onclick = () => flip(get('letter').hidden)
get('next').onclick = () => show(1)
get('prev').onclick = () => show(-1)
document.onkeydown = e => {
  if (e.key === 'ArrowLeft') show(-1)
  if (e.key === 'ArrowRight') show(1)
}
show(0)
