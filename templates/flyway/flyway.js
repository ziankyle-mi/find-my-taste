// Each row names a file, a display title, an image description and an optional credit.
const works = [
  ['landing','Landing','A lone figure at the top of concrete stairs'],
  ['last-light','Last Light','Power lines above a vermilion sunset'],
  ['sea-line','Sea Line','A mint-green train beside the coast'],
  ['first-snow','First Snow','A lantern-lit inn beside a snowy stream'],
  ['still-point','Still Point','A vermilion square on charcoal'],
  ['undertow','Undertow','A wave breaking into foam'],
  ['understory','Understory','A white bird reflected in a mossy forest pool'],
  ['offset','Offset','Screenprinted squares and an orange circle'],
  ['aphelion','Aphelion','A probe skimming the rings of a planet'],
  ['still-noon','Still Noon','A cobalt pitcher with two lemons'],
  ['cantilever','Cantilever','A stack of stone, glass and metal'],
  ['flyway','Flyway','White egret flying low over copper reflections'],
  ['capillary','Capillary','Ink bleeding into handmade paper'],
  ['night-before-the-exam','Study Night','Students around a sunlit desk','Leonid Pasternak · 1895'],
  ['artists-luncheon','Luncheon','Artists sharing a meal','P. S. Krøyer · 1883'],
  ['blue-room','Blue Room','Helga by a bedroom window','Anna Ancher · 1891'],
  ['summer-evening','Evening','Two figures walking along the beach','P. S. Krøyer · 1893'],
  ['last-watch','Last Watch','A figure by a lighthouse at dusk','ziankyle']
]
const el = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
const portrait = matchMedia('(orientation:portrait)')
const narrow = matchMedia('(max-width:920px)')
const wrap = n => (n + works.length) % works.length
const pad = n => String(n).padStart(2,'0')
let current = works.findIndex(row => row[0] === 'flyway')
let phone = portrait.matches
document.querySelector('source').remove()

function asset(slug, folder) {
  if (slug === 'flyway') return folder === 'phone' ? 'flyway-phone.webp' : 'flyway.webp'
  return '../../site/' + folder + '/' + slug + '.webp'
}

function fitTitle() {
  const title = el('title')
  const box = title.parentElement
  title.style.setProperty('--advance', box.clientHeight / (title.offsetWidth + 19))
  title.style.setProperty('--weight', Math.min(box.clientWidth / 70, box.clientHeight / 225))
}

function thumbnail(i) {
  const [slug,name] = works[i]
  const button = document.createElement('button')
  const img = new Image()
  img.alt = ''
  img.src = asset(slug,'thumbs')
  button.append(img)
  button.setAttribute('aria-label',name)
  return button
}

works.forEach(([,name], i) => {
  const button = thumbnail(i)
  button.append(pad(i+1) + '  /  ' + name)
  button.onclick = () => { dialog.close(); select(i) }
  el('collection').append(button)
})

function drawStrip() {
  const radius = Math.min(narrow.matches ? 2 : 6, Math.floor((works.length - 1) / 2))
  const strip = el('strip')
  strip.replaceChildren()
  for (let d = -radius; d <= radius; d++) {
    const i = wrap(current + d)
    const button = thumbnail(i)
    button.style.setProperty('--dip', 20 * (d / radius) ** 2 + '%')
    button.setAttribute('aria-current', d === 0)
    button.onclick = () => {
      const focused = button.matches(':focus-visible')
      select(i)
      if (focused) strip.children[radius].focus()
    }
    strip.append(button)
  }
  let ticks = ''
  const count = (radius+1)*2
  for (let n = 1; n < count; n++) {
    const t = n / count
    ticks += 'M' + 1000*t + ' ' + (2 + 72*(t-.5)**2) + 'l-2 12'
  }
  el('ticks').setAttribute('d', ticks)
}

function setFormat(isPhone) {
  phone = isPhone
  const [slug] = works[current]
  const src = asset(slug,phone ? 'phone' : 'art')
  el('desktop').setAttribute('aria-pressed',!phone)
  el('phone').setAttribute('aria-pressed',phone)
  el('stage').classList.toggle('fitted',phone !== portrait.matches)
  el('art').src = src
  el('download').href = src
  el('download').download = slug + (phone ? '-phone.webp' : '-desktop.webp')
}

function select(index) {
  current = wrap(index)
  const [,title,description,credit='by Zian Kyle'] = works[current]
  el('art').alt = description
  el('title').textContent = title
  el('credit').textContent = credit
  el('number').textContent = pad(current + 1)
  el('total').textContent = '/ ' + pad(works.length)
  Array.from(el('collection').children).forEach((button,i) => button.setAttribute('aria-current', i===current))
  setFormat(phone)
  fitTitle()
  drawStrip()
}
el('prev').onclick = () => select(current - 1)
el('next').onclick = () => select(current + 1)
el('desktop').onclick = () => setFormat(false)
el('phone').onclick = () => setFormat(true)
el('open').onclick = () => {
  dialog.showModal()
  el('collection').children[current].scrollIntoView({block:'center'})
}
el('close').onclick = () => dialog.close()
document.addEventListener('keydown', event => {
  if(dialog.open || event.altKey || event.metaKey || event.ctrlKey) return
  if(event.key === 'ArrowLeft') select(current - 1)
  if(event.key === 'ArrowRight') select(current + 1)
})
let start
el('stage').onpointerdown = e => {
  if(!e.isPrimary) return
  start = {x:e.clientX,y:e.clientY}
  e.currentTarget.setPointerCapture(e.pointerId)
}
el('stage').onpointerup = e => {
  if(!e.isPrimary || !start) return
  const dx = e.clientX - start.x
  if(Math.abs(dx) > Math.max(42,Math.abs(e.clientY - start.y)*1.5)) select(current - Math.sign(dx))
  start = null
}
el('stage').onpointercancel = () => { start=null }
portrait.onchange = () => setFormat(portrait.matches)
narrow.onchange = drawStrip
select(current)
new ResizeObserver(fitTitle).observe(document.querySelector('.caption'))
document.fonts.ready.then(fitTitle)
