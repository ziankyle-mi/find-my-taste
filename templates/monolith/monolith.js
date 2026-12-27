const levels = [
  {
    elev: '+24m',
    pos: '47%',
    title: 'RAW SPACE',
    src: '../../site/art/landing.webp',
    alt: 'Monochrome brutalist concrete staircase rising to a high landing',
    location: 'Zürich · Sector 04',
    material: 'Board-formed concrete',
    year: '2026',
    note: 'Cast-in-place walls poured in 3.2 m lifts, leaving tie-rod recesses and timber grain exposed to direct northern light.'
  },
  {
    elev: '+12m',
    pos: '60%',
    title: 'CANTILEVER',
    src: '../../site/art/cantilever.webp',
    alt: 'Stacked stone, metal, and amber resin blocks balanced in raking light',
    location: 'Basel · Vault 02',
    material: 'Basalt, aluminum & copper',
    year: '2025',
    note: 'Dry-stacked mass study measuring how overhang and shadow establish balance without mechanical fasteners.'
  },
  {
    elev: '+00m',
    pos: '96%',
    title: 'THRESHOLD',
    src: '../../site/art/still-point.webp',
    alt: 'Minimal charcoal plane cut by a sharp warm aperture',
    location: 'Geneva · Plinth 01',
    material: 'Pigmented plaster & steel',
    year: '2024',
    note: 'Ground-level entry chamber calibrated to step the eye down from daylight into a matte dark volume.'
  }
]

const get = id => document.getElementById(id)
const plate = get('plate')
const title = get('title')
const needle = get('needle')
const dossier = get('dossier')
const indexSheet = get('index-sheet')
const rulerButtons = Array.from(document.querySelectorAll('.ruler button'))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

let current = 0

function render(animate = false) {
  const item = levels[current]
  title.textContent = item.title
  needle.style.top = item.pos
  plate.src = item.src
  plate.alt = item.alt
  rulerButtons.forEach((btn, i) => {
    btn.setAttribute('aria-current', String(i === current))
  })
  if (animate && !reduced.matches) {
    title.animate(
      [{ opacity: 0.35, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    )
  }
  if (dossier.open) fillDossier()
}

function fillDossier() {
  const item = levels[current]
  get('dossier-elev').textContent = item.elev
  get('dossier-title').textContent = item.title
  get('dossier-note').textContent = item.note
  get('dossier-count').textContent = '0' + (current + 1) + ' / 0' + levels.length
  const specs = get('dossier-specs')
  specs.replaceChildren()
  for (const [k, v] of [['Location', item.location], ['Material', item.material], ['Year', item.year]]) {
    const row = document.createElement('div')
    const dt = document.createElement('dt')
    dt.textContent = k
    const dd = document.createElement('dd')
    dd.textContent = v
    row.append(dt, dd)
    specs.append(row)
  }
}

function buildIndex() {
  const list = get('index-list')
  list.replaceChildren()
  levels.forEach((item, i) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.setAttribute('aria-current', String(i === current))
    const elev = document.createElement('span')
    elev.textContent = item.elev
    const name = document.createElement('strong')
    name.textContent = item.title
    const loc = document.createElement('small')
    loc.textContent = item.location
    btn.append(elev, name, loc)
    btn.onclick = () => {
      current = i
      indexSheet.close()
      render(true)
    }
    list.append(btn)
  })
}

rulerButtons.forEach(btn => {
  btn.onclick = () => {
    current = Number(btn.dataset.level)
    render(true)
  }
})

get('reset').onclick = () => {
  current = 0
  render(true)
}

get('enter').onclick = () => {
  fillDossier()
  dossier.showModal()
}

get('open-index').onclick = () => {
  buildIndex()
  indexSheet.showModal()
}

get('prev-level').onclick = () => {
  current = (current - 1 + levels.length) % levels.length
  render(true)
}

get('next-level').onclick = () => {
  current = (current + 1) % levels.length
  render(true)
}

document.querySelectorAll('.close').forEach(btn => {
  btn.onclick = () => btn.closest('dialog').close()
})

for (const dialog of [dossier, indexSheet]) {
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close()
  })
}

document.addEventListener('keydown', e => {
  if (indexSheet.open) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault()
    current = (current + 1) % levels.length
    render(true)
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault()
    current = (current - 1 + levels.length) % levels.length
    render(true)
  } else if (e.key === 'Enter' && !dossier.open && !e.target.closest('button')) {
    e.preventDefault()
    fillDossier()
    dossier.showModal()
  }
})

render(false)
