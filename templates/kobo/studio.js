const works = [
  {
    no: '01',
    title: 'Concrete House',
    src: 'concrete-house.webp',
    alt: 'Board-formed concrete staircase cut by afternoon sunlight',
    meta: 'Kyoto · 2026 · Board-formed concrete',
    note: 'A single north-west aperture brings one hard slice of afternoon light across the stair hall each day.'
  },
  {
    no: '02',
    title: 'Cedar Pavilion',
    src: 'cedar-pavilion.webp',
    alt: 'Minimalist cedar pavilion overlooking a quiet pond courtyard',
    meta: 'Nara · 2025 · Hinoki cedar & stone',
    note: 'Low timber eaves frame a still water court crossed on flat granite stepping stones.'
  },
  {
    no: '03',
    title: 'Hardware Study',
    src: 'hardware-study.webp',
    alt: 'Hand-rubbed bronze door pulls mounted on charred cedar',
    meta: 'Osaka · 2024 · Cast bronze & sugi-ban',
    note: 'Custom pull bars cast in unlacquered bronze so daily touch wears a lighter path along the grip.'
  }
]

const get = id => document.getElementById(id)
const plateView = get('plate-view')
const sheet = get('sheet')
let current = 0

function openPlate(index) {
  current = (index + works.length) % works.length
  const work = works[current]
  get('plate-index').textContent = work.no + ' / 0' + works.length
  get('plate-img').src = work.src
  get('plate-img').alt = work.alt
  get('plate-title').textContent = work.title
  get('plate-meta').textContent = work.meta
  get('plate-note').textContent = work.note
  if (sheet.open) sheet.close()
  if (!plateView.open) plateView.showModal()
}

function openSheet(kind) {
  const body = get('sheet-body')
  body.replaceChildren()
  if (kind === 'index') {
    get('sheet-title').textContent = 'Index'
    const list = document.createElement('div')
    list.className = 'ledger'
    works.forEach((work, i) => {
      const btn = document.createElement('button')
      btn.type = 'button'
      const no = document.createElement('span')
      no.textContent = work.no
      const name = document.createElement('strong')
      name.textContent = work.title
      const meta = document.createElement('small')
      meta.textContent = work.meta
      btn.append(no, name, meta)
      btn.onclick = () => openPlate(i)
      list.append(btn)
    })
    body.append(list)
  } else if (kind === 'studio') {
    get('sheet-title').textContent = 'Studio'
    const p = document.createElement('p')
    p.className = 'prose'
    p.textContent = 'Kōbō is a small architectural practice focused on quiet domestic and cultural spaces. We work slowly with raw concrete, local timber, unlacquered metal, and natural daylight.'
    const details = document.createElement('div')
    details.className = 'details'
    for (const [k, v] of [['Founded', '2021'], ['Location', 'Nakagyo Ward, Kyoto'], ['Focus', 'Residential, Pavilions, Objects']]) {
      const row = document.createElement('div')
      const a = document.createElement('span')
      a.textContent = k
      const b = document.createElement('span')
      b.textContent = v
      row.append(a, b)
      details.append(row)
    }
    body.append(p, details)
  } else if (kind === 'contact') {
    get('sheet-title').textContent = 'Contact'
    const p = document.createElement('p')
    p.className = 'prose'
    p.append('For new commissions and press inquiries, write to ')
    const link = document.createElement('a')
    link.href = 'mailto:studio@kobo.example'
    link.textContent = 'studio@kobo.example'
    p.append(link, '.')
    const details = document.createElement('div')
    details.className = 'details'
    for (const [k, v] of [['Address', 'Kyoto 604-8006, Japan'], ['Hours', 'Mon — Fri, 09:00 — 18:00 JST']]) {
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

document.querySelectorAll('[data-plate]').forEach(btn => {
  btn.onclick = () => openPlate(Number(btn.dataset.plate))
})

document.querySelectorAll('[data-action]').forEach(btn => {
  btn.onclick = () => {
    const action = btn.dataset.action
    if (action === 'works') {
      if (sheet.open) sheet.close()
      if (plateView.open) plateView.close()
      return
    }
    openSheet(action)
  }
})

document.querySelectorAll('.close').forEach(btn => {
  btn.onclick = () => btn.closest('dialog').close()
})

get('plate-prev').onclick = () => openPlate(current - 1)
get('plate-next').onclick = () => openPlate(current + 1)

for (const dialog of [plateView, sheet]) {
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close()
  })
}

document.addEventListener('keydown', e => {
  if (!plateView.open) return
  if (e.key === 'ArrowLeft') openPlate(current - 1)
  if (e.key === 'ArrowRight') openPlate(current + 1)
})
