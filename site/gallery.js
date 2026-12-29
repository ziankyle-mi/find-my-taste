const works = [
  ['landing', 'Landing', 'A solitary figure atop concrete stairs', 88, .76, .84],
  ['last-light', 'Last Light', 'Power lines above a city in a vermilion sunset', 68, .16, .44],
  ['spin-cycle', 'Spin Cycle', 'A reader and a sleeping cat at a laundromat on a rainy night', 49, .54, .84, 'ziankyle'],
  ['kingfisher', 'Kingfisher', 'A blue kingfisher perched against a cream sun on vermilion paper', 49, .6, .76, 'ziankyle'],
  ['bivouac', 'Bivouac', 'An orange tent above the clouds under a shooting star', 50, .22, .68, 'ziankyle'],
  ['persimmon', 'Persimmon', 'Two vermilion persimmons on an ink branch before a pale blue disc on cream washi paper', 26, .68, .78, 'ziankyle'],
  ['solstice', 'Solstice', 'A solitary bird perched on a sunlit brutalist concrete cantilever in sharp midday shadow', 57, .66, .78, 'ziankyle'],
  ['breakwater', 'Breakwater', 'A white concrete seawall and vermilion ladder beside a flat cobalt midday sea', 31, .68, .80, 'ziankyle'],
  ['refraction', 'Refraction', 'A fluted glass cylinder and terracotta sphere casting sunlight caustics on travertine', 38, .66, .80, 'ziankyle'],
  ['sea-line', 'Sea Line', 'A mint-green local train beside the Japanese coast', 43, .74, .81],
  ['first-snow', 'First Snow', 'A lantern-lit inn beside a snowy Japanese mountain stream', 42, .67, .80],
  ['still-point', 'Still Point', 'A vermilion square on charcoal paper', 50, .10, .20],
  ['offset', 'Offset', 'Overlapping screenprinted squares and an orange circle', 61, .77, .82],
  ['cantilever', 'Cantilever', 'A stack of stone, glass and metal blocks', 48, .62, .83],
  ['undertow', 'Undertow', 'A cobalt blue wave breaking into foam', 42, .76, .78],
  ['understory', 'Understory', 'A white bird reflected in a mossy forest pool', 39, .48, .64],
  ['aphelion', 'Aphelion', 'An orange probe passing a lavender ringed planet', 49, .28, .87],
  ['still-noon', 'Still Noon', 'A cobalt pitcher and two lemons casting long shadows', 57, .72, .86],
  ['redline', 'Redline', 'A white racing coupe speeding past amber lights', 78, .44, .52],
  ['capillary', 'Capillary', 'Black ink and vermilion bleeding into handmade paper', 46, .79, .89],
  ["night-before-the-exam", "The Night Before the Exam", "Students at a sunlit table", 49, 0.7, 0.86, "Leonid Pasternak · 1895", 45, "https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D0%BE%D0%BD%D0%B8%D0%B4_%D0%9E._%D0%9F%D0%B0%D1%81%D1%82%D0%B5%D1%80%D0%BD%D0%B0%D0%BA_-_%D0%9D%D0%BE%D1%87%D1%8C_%D0%BD%D0%B0%D0%BA%D0%B0%D0%BD%D1%83%D0%BD%D0%B5_%D1%8D%D0%BA%D0%B7%D0%B0%D0%BC%D0%B5%D0%BD%D0%B0_(1895).jpg"],
  ["artists-luncheon", "Artists’ Luncheon at Brøndum’s Hotel", "Artists sharing a meal in a Danish hotel", 44, 0.7, 0.86, "P. S. Krøyer · 1883", 38, "https://commons.wikimedia.org/wiki/File:P.S._Kr%C3%B8yer_-_Artists%27_luncheon_at_Br%C3%B8ndum%27s_Hotel_-_Google_Art_Project.jpg"],
  ["blue-room", "Sunlight in the Blue Room", "Helga seated in a blue room by a sunlit window", 70, 0.7, 0.86, "Anna Ancher · 1891", 42, "https://commons.wikimedia.org/wiki/File:Anna_Ancher_-_Sunlight_in_the_blue_room_-_Google_Art_Project.jpg"],
  ["summer-evening", "Summer Evening on the Southern Beach", "Two figures walking beside the water at Skagen", 30, 0.7, 0.86, "P. S. Krøyer · 1893", 45, "https://commons.wikimedia.org/wiki/File:P.S._Kr%C3%B8yer_-_Summer_evening_on_Skagen%27s_Beach._Anna_Ancher_and_Marie_Kr%C3%B8yer_walking_together._-_Google_Art_Project.jpg"],
  ["last-watch", "Last Watch", "A solitary man standing by a lighthouse at dusk", 66, 0.7, 0.86, "ziankyle", 15, ""],
]
const get = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
const portrait = matchMedia('(orientation: portrait)')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const stage = get('stage')
const art = get('art')
const artPrev = get('art-prev')
const creditBox = document.querySelector('.credit')
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
let mobile = portrait.matches
let index = 1
let switchJob = 0
let idleTimer = 0
let loadTimer = 0
let currentSrc = art.getAttribute('src') || ''
let currentFocus = '68%'
let currentHorizon = '50%'
let currentFitted = false
let artAnim, prevAnim, creditAnim

const decoded = new Set()
const cache = new Map()
const MAX_CACHE = 18

const ASSET_V = '?v=4k'

function srcFor(i, isMobile = mobile) {
  const id = works[(i + works.length) % works.length][0]
  return (isMobile ? 'phone/' : 'art/') + id + '.webp' + ASSET_V
}

function preload(src) {
  if (decoded.has(src)) return Promise.resolve()
  const existing = cache.get(src)
  if (existing) {
    cache.delete(src)
    cache.set(src, existing)
    return existing.ready
  }
  const img = new Image()
  img.decoding = 'async'
  img.src = src
  const ready = (img.decode ? img.decode() : new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = reject
  })).then(() => {
    decoded.add(src)
  }).catch(() => {
    cache.delete(src)
  })
  cache.set(src, { img, ready })
  if (cache.size > MAX_CACHE) {
    const keep = new Set([currentSrc, srcFor(index, !mobile)])
    for (const key of cache.keys()) {
      if (cache.size <= MAX_CACHE) break
      if (!keep.has(key)) {
        cache.delete(key)
        decoded.delete(key)
      }
    }
  }
  return ready
}

function warmAround(i) {
  clearTimeout(idleTimer)
  preload(srcFor(i, !mobile))
  preload(srcFor(i + 1, mobile))
  preload(srcFor(i - 1, mobile))
  idleTimer = setTimeout(() => {
    preload(srcFor(i + 2, mobile))
    preload(srcFor(i - 2, mobile))
    preload(srcFor(i + 1, !mobile))
    preload(srcFor(i - 1, !mobile))
  }, 140)
}

function cancelAnims() {
  if (artAnim) { artAnim.cancel(); artAnim = null }
  if (prevAnim) { prevAnim.cancel(); prevAnim = null }
}

function applyArtwork(targetSrc, desc, focusStr, horizonStr, isFitted, dir, formatChanged, initial) {
  cancelAnims()
  clearTimeout(loadTimer)
  stage.classList.remove('loading')
  const sameSrc = targetSrc === currentSrc && isFitted === currentFitted
  const prevSrc = currentSrc
  const prevFocus = currentFocus
  const prevHorizon = currentHorizon

  stage.style.setProperty('--focus', focusStr)
  stage.style.setProperty('--horizon', horizonStr)
  stage.classList.toggle('fitted', isFitted)

  if (initial || sameSrc || reducedMotion.matches) {
    artPrev.hidden = true
    art.src = targetSrc
    art.alt = desc
  } else if (formatChanged) {
    artPrev.hidden = true
    art.src = targetSrc
    art.alt = desc
    const from = isFitted
      ? { opacity: 0, transform: 'scale(0.955) translate3d(0, 6px, 0)' }
      : { opacity: 0, transform: 'scale(1.03)' }
    artAnim = art.animate([from, { opacity: 1, transform: 'scale(1) translate3d(0, 0, 0)' }], {
      duration: 220,
      easing: EASE
    })
  } else {
    stage.style.setProperty('--focus-prev', prevFocus)
    stage.style.setProperty('--horizon-prev', prevHorizon)
    artPrev.src = prevSrc
    artPrev.hidden = false
    art.src = targetSrc
    art.alt = desc
    const shift = (dir || 1) * 14
    if (isFitted) {
      prevAnim = artPrev.animate([
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(0.985)' }
      ], { duration: 160, easing: EASE, fill: 'forwards' })
      artAnim = art.animate([
        { opacity: 0, transform: `translate3d(${shift}px, 0, 0) scale(0.985)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
      ], { duration: 200, easing: EASE })
    } else {
      prevAnim = artPrev.animate([
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        { opacity: 1, transform: `translate3d(${-(dir || 1) * 8}px, 0, 0)` }
      ], { duration: 200, easing: EASE, fill: 'forwards' })
      artAnim = art.animate([
        { opacity: 0, transform: `translate3d(${shift}px, 0, 0) scale(1.015)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
      ], { duration: 200, easing: EASE })
    }
    const doneAnim = artAnim
    doneAnim.onfinish = () => {
      if (artAnim !== doneAnim) return
      artPrev.hidden = true
      if (prevAnim) { prevAnim.cancel(); prevAnim = null }
      artAnim = null
    }
  }

  currentSrc = targetSrc
  currentFocus = focusStr
  currentHorizon = horizonStr
  currentFitted = isFitted
  warmAround(index)
}

function select(i, opts = {}) {
  const prevIndex = index
  index = (i + works.length) % works.length
  const [id,title,desc,focus,shade,base,credit='by Zian Kyle',horizon=50,source] = works[index]
  const targetSrc = (mobile ? 'phone/' : 'art/') + id + '.webp' + ASSET_V
  const isFitted = mobile !== portrait.matches
  const formatChanged = Boolean(opts.format) || (!opts.initial && isFitted !== currentFitted)
  let dir = opts.dir
  if (!dir && !opts.initial && index !== prevIndex) {
    const raw = index - prevIndex
    dir = Math.abs(raw) > works.length / 2 ? -Math.sign(raw) : Math.sign(raw)
  }

  stage.style.setProperty('--backdrop', 'url(thumbs/' + id + '.webp' + ASSET_V + ')')
  stage.style.setProperty('--shade', shade)
  stage.style.setProperty('--base', base)
  get('desktop').setAttribute('aria-pressed', !mobile)
  get('phone').setAttribute('aria-pressed', mobile)
  document.querySelector('h1').textContent = title
  creditBox.classList.toggle('painting', Boolean(source))
  const byline = get('byline')
  byline.textContent = credit
  if (source) byline.href = source
  else byline.removeAttribute('href')
  if (!opts.initial && !formatChanged && index !== prevIndex && !reducedMotion.matches) {
    if (creditAnim) creditAnim.cancel()
    creditAnim = creditBox.animate([
      { opacity: 0, transform: 'translate3d(0, 4px, 0)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0)' }
    ], { duration: 180, easing: EASE })
  }
  get('download').href = targetSrc
  get('download').download = id + (mobile ? '-phone' : '-desktop') + '.webp'
  const start = Math.max(0, Math.min(index - 1, works.length - 4))
  works.forEach((_, n) => {
    for (const list of [get('strip'), get('collection')]) {
      const button = list.children[n]
      button.setAttribute('aria-current', n === index)
      if (list.id === 'strip') button.hidden = n < start || n >= start + 4
    }
  })

  const focusStr = focus + '%'
  const horizonStr = horizon + '%'
  const job = ++switchJob
  clearTimeout(loadTimer)

  if (opts.initial) {
    if (art.getAttribute('src') === targetSrc && art.complete && art.naturalWidth > 0) decoded.add(targetSrc)
    else art.addEventListener('load', () => decoded.add(targetSrc), { once: true })
    applyArtwork(targetSrc, desc, focusStr, horizonStr, isFitted, 0, false, true)
    return
  }

  if (decoded.has(targetSrc)) {
    applyArtwork(targetSrc, desc, focusStr, horizonStr, isFitted, dir, formatChanged, false)
    return
  }

  loadTimer = setTimeout(() => {
    if (job === switchJob) stage.classList.add('loading')
  }, 90)
  preload(targetSrc).then(() => {
    if (job !== switchJob) return
    applyArtwork(targetSrc, desc, focusStr, horizonStr, isFitted, dir, formatChanged, false)
  })
}
works.forEach(([id,title,,,,,artist],i)=>{
  for (const list of [get('strip'),get('collection')]){
    const button = document.createElement('button')
    button.setAttribute('aria-label',title)
    const img = new Image()
    img.src = 'thumbs/'+id+'.webp'+ASSET_V
    img.alt = ''
    button.append(img)
    if(list.id==='collection'){
      button.append(title)
      if(artist){
        const name = document.createElement('small')
        name.textContent = artist
        button.append(name)
      }
    }
    const warm = () => preload(srcFor(i, mobile))
    button.addEventListener('pointerenter', warm, { passive: true })
    button.addEventListener('focus', warm, { passive: true })
    button.onclick = () => {dialog.close();select(i)}
    list.append(button)
  }
})
const warmToggle = targetMobile => () => preload(srcFor(index, targetMobile))
get('desktop').addEventListener('pointerenter', warmToggle(false), { passive: true })
get('desktop').addEventListener('focus', warmToggle(false), { passive: true })
get('phone').addEventListener('pointerenter', warmToggle(true), { passive: true })
get('phone').addEventListener('focus', warmToggle(true), { passive: true })
get('prev').addEventListener('pointerenter', () => preload(srcFor(index - 1, mobile)), { passive: true })
get('next').addEventListener('pointerenter', () => preload(srcFor(index + 1, mobile)), { passive: true })
get('desktop').onclick = () => {if (!mobile) return; mobile=false; select(index, { format: true })}
get('phone').onclick = () => {if (mobile) return; mobile=true; select(index, { format: true })}
get('open').onclick = () => dialog.showModal()
get('close').onclick = () => dialog.close()
get('prev').onclick = () => select(index - 1, { dir: -1 })
get('next').onclick = () => select(index + 1, { dir: 1 })
portrait.onchange = () => select(index, { format: true })
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]') || e.altKey || e.metaKey || e.ctrlKey)return
  if(e.key==='ArrowRight')select(index + 1, { dir: 1 })
  if(e.key==='ArrowLeft')select(index - 1, { dir: -1 })
})
select(index, { initial: true })

const access = get('access')
const pin = get('pin')
const message = access.querySelector('p')
function showDigits() {
  access.querySelectorAll('i').forEach((dot,i)=>{
    dot.classList.toggle('filled', i < pin.value.length)
    dot.classList.toggle('active', i === pin.value.length)
  })
}
document.querySelector('.brand').onclick = () => {
  message.textContent = ''
  pin.value = ''
  showDigits()
  access.showModal()
  pin.focus()
}
const vaultLinks = ['#art-direction','#skills','#palettes','#typography','#sound-fx','#posters','#videos','#websites']
function openVaultLink(){
  if(!vaultLinks.includes(location.hash))return
  if(!access.open) document.querySelector('.brand').click()
  fetch('/stash/skills.js',{method:'HEAD',headers:{'X-Gallery':'1'},cache:'no-store'}).then(response=>{
    if(response.ok && access.open && vaultLinks.includes(location.hash)) location.replace('/stash'+location.hash)
  }).catch(()=>{})
}
window.addEventListener('hashchange',openVaultLink)
openVaultLink()
get('cancel').onclick = () => access.close()
access.onclick = e => {if(e.target===access) access.close()}
access.onclose = () => {
  pin.value=''
  showDigits()
  if(vaultLinks.includes(location.hash)) history.replaceState(null,'',location.pathname+location.search)
}
pin.oninput = async () => {
  pin.value = pin.value.replace(/\D/g,'')
  message.textContent = ''
  showDigits()
  if(pin.value.length!==4 || pin.readOnly)return
  pin.readOnly = true
  try {
    const result = await fetch('/api/unlock',{
      method:'POST', headers:{'Content-Type':'application/json','X-Gallery':'1'},
      body:JSON.stringify({pin:pin.value})
    })
    if(result.ok && access.open){try{sessionStorage.setItem('aftertaste_bgm','1')}catch{}location.replace('/stash'+(vaultLinks.includes(location.hash)?location.hash:''));return}
    message.textContent = (await result.json()).detail
  } catch {
    message.textContent = 'Could not connect. Try again.'
  } finally {
    pin.readOnly=false
    pin.value=''
    showDigits()
    if(access.open)pin.focus()
  }
}

let startPoint
get('stage').onpointerdown = e => {
  if(!e.isPrimary)return
  startPoint = [e.clientX,e.clientY]
  e.currentTarget.setPointerCapture(e.pointerId)
}
get('stage').onpointerup = e => {
  if(!startPoint || !e.isPrimary)return
  const dx=e.clientX-startPoint[0], dy=e.clientY-startPoint[1]
  if(Math.abs(dx)>48 && Math.abs(dx)>1.6*Math.abs(dy))select(index-Math.sign(dx),{dir:-Math.sign(dx)})
  startPoint=null
}
get('stage').onpointercancel=()=>{startPoint=null}
