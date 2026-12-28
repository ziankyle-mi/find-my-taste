// Name, genre, box color and position in the six-cover print sheet.
const games = [
  ['Ember Marsh','Survival','#21130e','0% 0%'],
  ['Salt River','Racing','#efa918','50% 0%'],
  ['Lantern Hill','Mystery','#602138','100% 0%'],
  ['Kitefall','Adventure','#e6be8a','center'],
  ['Cinder Orbit','Strategy','#f3d6a9','0% 100%'],
  ['Moss Circuit','Puzzle','#b92610','50% 100%'],
  ['Velvet Tide','Exploration','#11161b','100% 100%']
]
const el = id => document.getElementById(id)
const pad = n => String(n).padStart(2,'0')
const key = 'kitefall.later'
const later = new Set()
try {
  const saved = JSON.parse(localStorage.getItem(key))
  games.forEach(([name]) => {if (Array.isArray(saved) && saved.includes(name)) later.add(name)})
} catch { /* Private browsing may not allow persistent storage. */ }

let current = 3
function artwork(i, node = document.createElement('span')) {
  node.className = 'print'
  node.dataset.id = i
  node.style.setProperty('--tone', games[i][2])
  node.style.setProperty('--pos', games[i][3])
  return node
}

function fitTitle() {
  const title = el('title')
  const width = title.parentElement.clientWidth
  const stacked = matchMedia('(max-aspect-ratio:11/10)').matches
  title.style.fontSize = Math.min(width * (stacked ? .24 : .44),innerHeight * (stacked ? .105 : .2)) + 'px'
  title.style.transform = 'scaleX(' + Math.min(stacked ? 1 : 1.2,width / title.offsetWidth) + ')'
}

function syncLater() {
  const saved = later.has(games[current][0])
  el('save').setAttribute('aria-pressed',saved)
  el('save').querySelector('span').textContent = saved ? 'Saved for later' : 'Play later'
}

function select(index) {
  current = (index + games.length) % games.length
  const [name, genre, color] = games[current]
  el('title').textContent = name
  el('genre').textContent = genre
  el('count').textContent = pad(current + 1) + ' / ' + pad(games.length)
  el('art').setAttribute('aria-label',name + ' box art')
  artwork(current,el('art'))
  const box = document.querySelector('.box')
  box.style.setProperty('--tone',color)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    box.animate([{transform:'translateX(-4%) scale(.94)'},{transform:'none'}],{duration:260,easing:'ease-out'})
  }
  const spines = el('spines')
  spines.replaceChildren()
  games.forEach(([title,,tone], i) => {
    if (i===current) return
    const spine = document.createElement('button')
    spine.setAttribute('aria-label',title)
    spine.className = 'spine'
    spine.style.setProperty('--tone', tone)
    spine.style.setProperty('--i', spines.childElementCount)
    spine.append(artwork(i))
    spine.onclick = () => {
      const focused = spine.matches(':focus-visible')
      select(i)
      if (focused) el('play').focus()
    }
    spines.append(spine)
  })
  fitTitle()
  syncLater()
}

function catalog(savedOnly) {
  el('every').setAttribute('aria-pressed',!savedOnly)
  el('later').setAttribute('aria-pressed',savedOnly)
  el('later').textContent = 'Play later (' + later.size + ')'
  const list = el('catalog')
  list.replaceChildren()
  games.forEach(([name],i) => {
    if (savedOnly && !later.has(name)) return
    const game = document.createElement('button')
    game.append(artwork(i), name)
    game.onclick = () => {el('library').close(); select(i)}
    list.append(game)
  })
  if (!list.childElementCount) list.textContent = 'Choose “Play later” to save a game here.'
}

el('prev').onclick = () => select(current - 1)
el('next').onclick = () => select(current + 1)
el('pick').onclick = () => select(current + 1 + Math.floor(Math.random() * (games.length - 1)))
el('all').onclick = () => { catalog(false); el('library').showModal() }
el('every').onclick = () => catalog(false)
el('later').onclick = () => catalog(true)
el('save').onclick = () => {
  const name = games[current][0]
  if (later.has(name)) later.delete(name)
  else later.add(name)
  try { localStorage.setItem(key,JSON.stringify([...later])) } catch { /* Session only. */ }
  syncLater()
}
document.querySelectorAll('[data-close]').forEach(button => {
  button.onclick = () => button.closest('dialog').close()
})
document.addEventListener('keydown',e => {
  if (el('library').open || el('game').open || e.altKey || e.metaKey || e.ctrlKey) return
  if (e.key === 'ArrowLeft') select(current - 1)
  if (e.key === 'ArrowRight') select(current + 1)
})
let start
el('shelf').onpointerdown = e => { if (e.isPrimary) start = e.clientX }
el('shelf').onpointercancel = () => {start = undefined}
el('shelf').onpointerup = e => {
  if (e.isPrimary && Math.abs(e.clientX - start) > 45) select(current - Math.sign(e.clientX - start))
  start = undefined
}

// A short offline matching game uses the selected box as the card back.
let timer
function deal() {
  clearTimeout(timer)
  el('cards').replaceChildren()
  el('game-title').textContent = games[current][0]
  el('reset').textContent = 'Restart'
  const faces = games.map((_,i) => i).filter(i => i !== current)
  const deck = [...faces,...faces]
  for (let i=deck.length-1; i>0; i--) {
    const j = Math.floor(Math.random() * (i+1))
    const item = deck[i]
    deck[i] = deck[j]
    deck[j] = item
  }
  let first = null, busy = false, turns = 0, pairs = 0
  el('score').textContent = 'Turn over two cards. Find all six pairs.'
  deck.forEach((face,i) => {
    const card = document.createElement('button')
    const cover = artwork(current)
    card.append(cover)
    function turn(up) {
      artwork(up ? face : current,cover)
      card.setAttribute('aria-label', 'Card ' + (i+1) + (up ? ', ' + games[face][0] : ', face down'))
    }
    turn(false)
    card.onclick = () => {
      if (busy || first?.card === card) return
      turn(true)
      if (!first) { first = {card,face,turn}; return }
      turns++
      if (face === first.face) {
        pairs++
        first.card.disabled = card.disabled = true
        first = null
      } else {
        busy = true
        timer = setTimeout(() => {
          first.turn(false)
          turn(false)
          first = null
          busy = false
        },850)
      }
      el('score').textContent = pairs + ' / 6 pairs · ' + turns + (turns === 1 ? ' turn' : ' turns')
      if (pairs === faces.length) {
        el('score').textContent = 'All pairs found in ' + turns + ' turns.'
        el('reset').textContent = 'Play again'
        el('reset').focus()
      }
    }
    el('cards').append(card)
  })
}
el('play').onclick = () => {deal(); el('game').showModal()}
el('game').onclose = () => clearTimeout(timer)
el('reset').onclick = deal
select(current)
window.addEventListener('resize',fitTitle)
document.fonts.ready.then(fitTitle)
