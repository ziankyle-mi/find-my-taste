const works = [
  {
    no: '01',
    title: 'Still Noon',
    sub: 'Study No. 01',
    year: '2026',
    src: '../../site/art/still-noon.webp',
    alt: 'A cobalt pitcher and two lemons casting long shadows',
    meta: 'Zürich · 2026 · Object Study',
    note: 'Cobalt ceramic and yellow citrus under sharp noon light, reduced to three primary tones.'
  },
  {
    no: '02',
    title: 'Redline',
    sub: 'Press Edition 02',
    year: '2026',
    src: '../../site/art/redline.webp',
    alt: 'A white racing coupe speeding past amber lights',
    meta: 'Basel · 2026 · Motion Sequence',
    note: 'Long-exposure night framing along the viaduct, calibrated to sodium-lamp amber.'
  },
  {
    no: '03',
    title: 'Cantilever',
    sub: 'Study No. 03',
    year: '2025',
    src: '../../site/art/cantilever.webp',
    alt: 'A stack of stone, glass and metal blocks',
    meta: 'Zürich · 2025 · Material Archive',
    note: 'Basalt, brushed aluminum, marble, amber resin, and oxidized copper balanced without fasteners.'
  },
  {
    no: '04',
    title: 'Landing',
    sub: 'Concrete Plate 04',
    year: '2025',
    src: '../../site/art/landing.webp',
    alt: 'A solitary figure atop concrete stairs',
    meta: 'Geneva · 2025 · Spatial Framing',
    note: 'Raw stair geometry isolating scale against overcast northern sky.'
  },
  {
    no: '05',
    title: 'Offset',
    sub: 'Print Series 05',
    year: '2024',
    src: '../../site/art/offset.webp',
    alt: 'Overlapping screenprinted squares and an orange circle',
    meta: 'Zürich · 2024 · Silkscreen',
    note: 'Overprinted geometric planes on uncoated cotton stock with deliberate misregistration.'
  },
  {
    no: '06',
    title: 'Last Watch',
    sub: 'North Point 06',
    year: '2024',
    src: '../../site/art/last-watch.webp',
    alt: 'A solitary man standing by a lighthouse at dusk',
    meta: 'Coast · 2024 · Dusk Study',
    note: 'Thick painterly dusk light against a whitewashed coastal tower.'
  }
]

const get = id => document.getElementById(id)
const apertureImg = get('aperture-img')
const apertureTag = get('aperture-tag')
const ledger = get('ledger')
const plateView = get('plate-view')
const sheet = get('sheet')
const modeButtons = Array.from(document.querySelectorAll('nav [data-mode]'))

let mode = 'works'
let selected = 2

function setVert(letters) {
  const el = get('vert')
  el.replaceChildren(...letters.split('').map(ch => {
    const s = document.createElement('span')
    s.textContent = ch
    return s
  }))
}

function buildLedger() {
  ledger.replaceChildren()
  works.forEach((work, i) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.role = 'option'
    btn.setAttribute('aria-selected', String(i === selected))
    const no = document.createElement('span')
    no.textContent = work.no
    const title = document.createElement('span')
    title.textContent = work.title.toUpperCase()
    const yr = document.createElement('span')
    yr.textContent = i === selected ? work.year + ' ●' : work.year
    btn.append(no, title, yr)
    btn.onmouseenter = () => {
      if (selected !== i) {
        selected = i
        render()
      }
    }
    btn.onclick = () => {
      selected = i
      render()
      openPlate(i)
    }
    ledger.append(btn)
  })
}

function render() {
  const inIndex = mode === 'index'
  document.body.classList.toggle('index-mode', inIndex)
  modeButtons.forEach(btn => {
    if (btn.dataset.mode === mode) btn.setAttribute('aria-current', 'page')
    else btn.removeAttribute('aria-current')
  })

  if (!inIndex) {
    setVert('OPEN')
    get('top-meta').textContent = '01. Jan. — 14. Feb. 2026'
    get('line-1').textContent = 'Corso Studio'
    get('line-2').textContent = 'Selected Works'
    get('bot-label').textContent = 'Next to Theaterstr. 12'
    get('portal-label').innerHTML = 'Enter<br>Index →'
    get('counter').textContent = '01 / 0' + works.length
    get('key-hint').hidden = true
    ledger.hidden = true
    apertureImg.hidden = true
    apertureTag.hidden = true
  } else {
    const work = works[selected]
    setVert('INDX')
    get('top-meta').textContent = 'Active — ' + work.no + ' / 0' + works.length
    get('line-1').textContent = work.title
    get('line-2').textContent = work.sub
    get('bot-label').textContent = 'Object & Material Archive'
    get('portal-label').innerHTML = 'Open<br>Plate ↗'
    get('counter').textContent = work.no + ' / 0' + works.length
    get('key-hint').hidden = false
    ledger.hidden = false
    apertureImg.src = work.src
    apertureImg.alt = work.alt
    apertureImg.hidden = false
    apertureTag.textContent = work.no + ' · ' + work.title.toUpperCase()
    apertureTag.hidden = false
    buildLedger()
  }
}

function openPlate(index) {
  selected = (index + works.length) % works.length
  const work = works[selected]
  get('plate-index').textContent = work.no + ' / 0' + works.length
  get('plate-img').src = work.src
  get('plate-img').alt = work.alt
  get('plate-title').textContent = work.title
  get('plate-meta').textContent = work.meta
  get('plate-note').textContent = work.note
  if (mode === 'index') render()
  if (!plateView.open) plateView.showModal()
}

function openSheet(kind) {
  const body = get('sheet-body')
  body.replaceChildren()
  if (kind === 'studio') {
    get('sheet-title').textContent = 'Corso Studio'
    const p = document.createElement('p')
    p.className = 'prose'
    p.textContent = 'Independent graphic and spatial design practice in Zürich 8. Built on strict grids, uncoated paper, and direct typography.'
    const details = document.createElement('div')
    details.className = 'details'
    for (const [k, v] of [['Address', 'Theaterstr. 12, Zürich 8'], ['Archive', '01 — 06 / 2024–2026'], ['Medium', 'Print, Space, Web']]) {
      const row = document.createElement('div')
      const a = document.createElement('span')
      a.textContent = k
      const b = document.createElement('span')
      b.textContent = v
      row.append(a, b)
      details.append(row)
    }
    body.append(p, details)
  } else {
    get('sheet-title').textContent = 'Contact'
    const p = document.createElement('p')
    p.className = 'prose'
    p.append('For exhibitions and commissions, write to ')
    const link = document.createElement('a')
    link.href = 'mailto:hello@corso.example'
    link.textContent = 'hello@corso.example'
    p.append(link, '.')
    const details = document.createElement('div')
    details.className = 'details'
    for (const [k, v] of [['Location', '47°22′N · 08°32′E'], ['Hours', 'Tue — Sat, 11:00 — 18:00 CET']]) {
      const row = document.createElement('div')
      const a = document.createElement('span')
      a.textContent = k
      const b = document.createElement('span')
      b.textContent = v
      row.append(a, b)
      details.append(row)
    }
    body.append(p, details)
  }
  if (!sheet.open) sheet.showModal()
}

document.querySelectorAll('[data-mode]').forEach(btn => {
  btn.onclick = () => {
    mode = btn.dataset.mode
    render()
  }
})

document.querySelectorAll('[data-sheet]').forEach(btn => {
  btn.onclick = () => openSheet(btn.dataset.sheet)
})

get('portal').onclick = () => {
  if (mode === 'works') {
    mode = 'index'
    render()
  } else {
    openPlate(selected)
  }
}

document.querySelectorAll('.close').forEach(btn => {
  btn.onclick = () => btn.closest('dialog').close()
})

get('plate-prev').onclick = () => openPlate(selected - 1)
get('plate-next').onclick = () => openPlate(selected + 1)

for (const dialog of [plateView, sheet]) {
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close()
  })
}

document.addEventListener('keydown', e => {
  if (sheet.open) return
  if (plateView.open) {
    if (e.key === 'ArrowLeft') openPlate(selected - 1)
    if (e.key === 'ArrowRight') openPlate(selected + 1)
    return
  }
  if (mode === 'index') {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      selected = (selected + 1) % works.length
      render()
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      selected = (selected - 1 + works.length) % works.length
      render()
    } else if (e.key === 'Enter' && !e.target.closest('button')) {
      e.preventDefault()
      openPlate(selected)
    } else if (e.key === 'Escape') {
      mode = 'works'
      render()
    }
  }
})

render()
