const scenes = [
  {
    src: 'arch.webp',
    arch: true,
    lead: '— a quiet corner for curious minds',
    title: 'slow down.\nexplore more.',
    sub: 'discover ideas, stories, and more\nin a calmer space.'
  },
  {
    src: '../../site/art/aphelion.webp',
    arch: false,
    lead: '— essays & twilight field notes',
    title: 'stay longer.\nread deeper.',
    sub: 'long-form thoughts gathered without feeds,\nalerts, or noisy timelines.'
  },
  {
    src: '../../site/art/last-light.webp',
    arch: false,
    lead: '— quiet archive, updated weekly',
    title: 'after dusk.\nless noise.',
    sub: 'a small shelf of essays, sketches, and\nobservations kept offline.'
  }
]

const stories = [
  { title: 'Rooms That Hold Evening Light', note: 'Why north-facing windows slow down the pace of a late afternoon.', meta: 'Essay · 6 min' },
  { title: 'Notes on Quiet Interfaces', note: 'Removing counters, feeds, and badges until only the reading remains.', meta: 'Design · 4 min' },
  { title: 'Listening at First Dark', note: 'Short ambient walks recorded along the coast after sunset.', meta: 'Field Note · 5 min' },
  { title: 'Small Libraries', note: 'Keeping twenty books you reread instead of five hundred you skim.', meta: 'Archive · 3 min' }
]

const get = id => document.getElementById(id)
const sceneArt = get('scene-art')
const sheet = get('sheet')
const sheetSearch = get('sheet-search')
const sheetBody = get('sheet-body')
const thumbButtons = Array.from(document.querySelectorAll('.thumbs button'))
const navButtons = Array.from(document.querySelectorAll('nav button'))

let current = 0

function showScene(index) {
  current = (index + scenes.length) % scenes.length
  const s = scenes[current]
  sceneArt.src = s.src
  sceneArt.classList.toggle('is-arch', s.arch)
  document.body.classList.toggle('full-scene', !s.arch)
  get('scene-lead').textContent = s.lead
  get('scene-title').innerHTML = s.title.replace('\n', '<br>')
  get('scene-sub').innerHTML = s.sub.replace('\n', '<br>')
  thumbButtons.forEach((btn, i) => btn.setAttribute('aria-current', String(i === current)))
}

function renderStories(term = '') {
  const q = term.trim().toLowerCase()
  const list = document.createElement('div')
  list.className = 'stories'
  const hits = stories.filter(s => (s.title + ' ' + s.note + ' ' + s.meta).toLowerCase().includes(q))
  if (!hits.length) {
    const empty = document.createElement('p')
    empty.className = 'prose'
    empty.textContent = 'No matching entries.'
    sheetBody.replaceChildren(empty)
    return
  }
  for (const s of hits) {
    const row = document.createElement('article')
    row.className = 'story'
    const strong = document.createElement('strong')
    strong.textContent = s.title
    const p = document.createElement('p')
    p.textContent = s.note
    const small = document.createElement('small')
    small.textContent = s.meta
    row.append(strong, p, small)
    list.append(row)
  }
  sheetBody.replaceChildren(list)
}

function openSheet(kind) {
  sheetSearch.hidden = kind !== 'search' && kind !== 'library'
  sheetSearch.value = ''
  if (kind === 'library' || kind === 'search') {
    get('sheet-title').textContent = kind === 'search' ? 'Search' : 'Library'
    renderStories('')
  } else if (kind === 'about') {
    get('sheet-title').textContent = 'About'
    const p = document.createElement('p')
    p.className = 'prose'
    p.textContent = 'Eclipse is a quiet reading corner built for unhurried stories, field notes, and evening reflections. Everything loads locally with zero tracking.'
    sheetBody.replaceChildren(p)
  } else if (kind === 'contact') {
    get('sheet-title').textContent = 'Contact'
    const p = document.createElement('p')
    p.className = 'prose'
    p.append('Send notes, essays, or quiet links to ')
    const a = document.createElement('a')
    a.href = 'mailto:hello@eclipse.example'
    a.textContent = 'hello@eclipse.example'
    p.append(a, '.')
    sheetBody.replaceChildren(p)
  }
  if (!sheet.open) sheet.showModal()
  if (kind === 'search') sheetSearch.focus()
}

thumbButtons.forEach(btn => {
  btn.onclick = () => showScene(Number(btn.dataset.scene))
})

get('prev-scene').onclick = () => showScene(current - 1)
get('next-scene').onclick = () => showScene(current + 1)
get('scroll-next').onclick = () => showScene(current + 1)
get('start-btn').onclick = () => openSheet('library')
get('home-btn').onclick = () => {
  if (sheet.open) sheet.close()
  showScene(0)
}

document.querySelectorAll('[data-action]').forEach(btn => {
  btn.onclick = () => {
    const action = btn.dataset.action
    if (action === 'home') {
      if (sheet.open) sheet.close()
      navButtons.forEach(b => b.setAttribute('aria-current', b.dataset.action === 'home' ? 'page' : 'false'))
      return
    }
    openSheet(action)
  }
})

sheetSearch.oninput = () => renderStories(sheetSearch.value)
document.querySelector('.sheet-close').onclick = () => sheet.close()
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close() })

document.addEventListener('keydown', e => {
  if (sheet.open || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === 'ArrowRight') showScene(current + 1)
  if (e.key === 'ArrowLeft') showScene(current - 1)
  if (e.key === '/') {
    e.preventDefault()
    openSheet('search')
  }
})

showScene(0)
