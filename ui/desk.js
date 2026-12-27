const get = id => document.getElementById(id)
const categories = {
  Templates: ['Website', 'Video', 'Design'],
  Skills: [],
  SFX: [],
  Animations: ['Glitch & Text', 'Transitions', 'Loops', 'Motion presets'],
  Inspiration: ['Websites', 'Images', 'Video'],
  Typography: [],
  Other: []
}
const label = key => key === 'SFX' ? 'Sound FX' : key
const drawer = get('import')
const form = drawer.querySelector('form')
const notice = form.querySelector('p')
const statusLine = get('status')
const picker = get('pick')
const category = get('category')
const query = get('query')
let collection = ''
let filter = ''
let skillFolder = false
let items = []
let returnButton = get('home')
let deskScroll = 0
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let transition

// Only the chosen label travels between the stack and its folder.
function changeView(update) {
  transition?.skipTransition()
  if (reducedMotion.matches || !document.startViewTransition) {
    update()
    return
  }
  transition = document.startViewTransition(update)
}

function drawWave() {
  const canvas = get('wave')
  const ctx = canvas.getContext('2d')
  let seed = 47
  const rand = () => (seed = seed*16807%2147483647)/2147483647
  const peak = (x,center,spread) => Math.exp(-(((x-center)/spread)**2))
  for (let i=0; i<canvas.width; i+=2) {
    const x = i/canvas.width
    const h = 2 + 14*peak(x,.16,.055) + 165*peak(x,.31,.085) +
      46*peak(x,.45,.064) + 112*peak(x,.61,.048) + 43*peak(x,.74,.07) + 14*peak(x,.86,.043)
    const rise = h*(.11+.89*rand()**2)
    ctx.fillRect(i,160-rise,2,rise + h*(.12+.88*rand()**2))
  }
}

async function api(url, options={}) {
  const res = await fetch('/api/'+url,{...options, headers:{'X-Gallery':'1'}})
  if (res.status===401) location.replace('/')
  if (!res.ok) throw Error((await res.json()).detail || 'Try again.')
  return res.json()
}

const curatedFonts = [
  {
    id: 'inter',
    name: 'Inter',
    weight: 710,
    tag: 'SANS · 710',
    tracking: '-0.03em',
    file: '/fonts/inter.woff2',
    filename: 'inter.woff2',
    size: '48 KB',
    note: 'Default neo-grotesque for clean UI, dashboards, galleries, and readable body copy.'
  },
  {
    id: 'instrument-serif',
    name: 'Instrument Serif',
    weight: 400,
    tag: 'SERIF · 400',
    tracking: '-0.02em',
    file: '/stash/fonts/instrumentserif.woff2',
    filename: 'instrumentserif.woff2',
    size: '22 KB',
    note: 'Quiet editorial serif for essays, architecture portfolios, and reading rooms.'
  },
  {
    id: 'barlow-condensed',
    name: 'Barlow Condensed',
    weight: 700,
    tag: 'CONDENSED · 700',
    tracking: '-0.025em',
    file: '/stash/fonts/barlowcondensed.woff2',
    filename: 'barlowcondensed.woff2',
    size: '23 KB',
    note: 'Tall condensed grotesque for brutalist posters, exhibition titles, and bold banners.'
  },
  {
    id: 'archivo',
    name: 'Archivo',
    weight: 780,
    tag: 'SWISS · 780',
    tracking: '-0.03em',
    file: '/stash/fonts/archivo.woff2',
    filename: 'archivo.woff2',
    size: '103 KB',
    note: 'Heavy Swiss neo-grotesque for stark headlines, spatial layouts, and tight grids.'
  },
  {
    id: 'ibm-plex-mono',
    name: 'IBM Plex Mono',
    weight: 400,
    tag: 'MONO · 400',
    tracking: '0.01em',
    file: '/stash/fonts/ibmplexmono.woff2',
    filename: 'ibmplexmono.woff2',
    size: '16 KB',
    note: 'Crisp monospace for captions, coordinates, terminal states, and tabular numbers.'
  }
]
const fonts = Object.fromEntries(curatedFonts.map(f => [f.name, f.weight]))
const tester = get('tester')
tester.oninput = () => {
  const value = tester.value.trim() || 'Find My Taste'
  for(const preview of document.querySelectorAll('#files [data-sample]')){
    preview.textContent = value
  }
}
function setFace(node,family){
  node.style.fontFamily = '"'+family+'", sans-serif'
  node.style.fontWeight = fonts[family] || 400
}
function sample(family,example='Find My Taste'){
  const text = element('span',tester.value.trim() || example)
  text.dataset.sample = example
  setFace(text,family)
  return text
}

const skills = [
  ['Impeccable', 'Open source', 'Design rules and review commands that keep UI output off generic AI defaults.', 'https://github.com/pbakaus/impeccable'],
  ['Antialgorithm', 'Open source', 'Calls out the safe first idea and steers creative choices away from it.', 'https://github.com/mankidev/antialgorithm'],
  ['Taste Skill', 'Open source', 'Frontend art-direction rules and real-browser checks for sharper pages.', 'https://github.com/Leonxlnx/taste-skill'],
  ['Caveman', 'Open source', 'Cuts filler out of agent replies so fewer tokens get burned.', 'https://github.com/JuliusBrussee/caveman'],
  ['Ponytail', 'Open source', 'Pushes for the smallest code change that actually solves the job.', 'https://github.com/DietrichGebert/ponytail'],
  ['Frontend Design', 'Open source', 'Pushes interface builds away from safe AI templates toward tailored layout and type.', 'https://github.com/anthropics/skills/tree/main/skills/frontend-design'],
  ['Skill Creator', 'Open source', 'Guides writing, structuring, and testing your own reusable agent skills.', 'https://github.com/anthropics/skills/tree/main/skills/skill-creator'],
  ['Playwright', 'Open source', 'Drives a real browser from the shell to inspect pages, click through flows, and test UI.', 'https://github.com/microsoft/playwright-cli'],
  ['UI/UX Pro Max', 'Open source', 'Searchable reference of UI styles, palettes, font pairings, and component rules.', 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill'],
  ['Web Design Guidelines', 'Open source', 'Audits interface code against accessibility, focus, semantics, and UX rules.', 'https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines'],
  ['ziankyle-architect', 'Zian Kyle', 'Picks which skills to run and orders the build from start to ship.', ''],
  ['ziankyle-context', 'Zian Kyle', 'Locks down what kind of product you’re making before design starts.', ''],
  ['ziankyle-modes', 'Zian Kyle', 'Adjusts formality for personal, school, or client work.', ''],
  ['ziankyle-design', 'Zian Kyle', 'Sets the palette, space, and quiet restraint without copying old layouts.', ''],
  ['ziankyle-typography', 'Zian Kyle', 'Matches font pairing, scale, and tracking to the subject.', ''],
  ['ziankyle-humanizer', 'Zian Kyle', 'Rewrites UI copy and READMEs in a plain, direct voice with no fluff.', ''],
  ['ziankyle-icons', 'Zian Kyle', 'Picks one matching SVG icon set, or draws a clean fallback mark.', ''],
  ['ziankyle-generative-image', 'Zian Kyle', 'Directs photos, art, and mockups so they match the site’s ground and tone.', ''],
  ['ziankyle-tactile', 'Zian Kyle', 'Tunes hover, press, drag, and touch targets so controls feel immediate.', ''],
  ['ziankyle-micro-interactions', 'Zian Kyle', 'Keeps state shifts, underlines, and confirmations quick and damped.', ''],
  ['ziankyle-fluid-performance', 'Zian Kyle', 'Cuts layout shifts, heavy bundles, and sluggish transitions.', ''],
  ['ziankyle-polish', 'Zian Kyle', 'Checks the live desktop and phone renders and tightens what drifted.', ''],
  ['ziankyle-ship', 'Zian Kyle', 'Writes the README, wires favicon and meta tags, and runs final checks.', ''],
  ['ziankyle-video', 'Zian Kyle', 'Guides visual lookframes, pacing, and frame-by-frame review for video.', ''],
  ['ziankyle-sfx', 'Zian Kyle', 'Layers real CC0 recordings and Foley instead of thin synth blips.', ''],
  ['ziankyle-grill', 'Zian Kyle', 'Asks short, sharp questions until ambiguous decisions are settled.', ''],
  ['ziankyle-the-journey', 'Zian Kyle', 'Standalone late-night aesthetic inspired by GTA IV’s ambient radio mood.', '']
]
function element(tag,text){
  const node = document.createElement(tag)
  node.textContent = text
  return node
}
const lightbox = get('preview')
let covers = []
let motionItems = []
let fontItems = []
let previewKind = 'image'
let motionSlow = true
let typeUpper = false
let current = 0
let motionTimer = null
let motionTimerKind = null

const textMotions = {
  'typewriter-loop': 'design quietly.',
  'ascii-decode': 'SIGNAL // 04',
  'glitch-slice': 'OVERRIDE_09',
  'rgb-split': 'CHROMATIC',
  'terminal-type': '$ unlock --vault',
  'matrix-flicker': 'NODE 04 · LIVE'
}
const motionThumbs = {
  'typewriter-loop': 'night-before-the-exam',
  'ascii-decode': 'cantilever',
  'glitch-slice': 'redline',
  'rgb-split': 'aphelion',
  'vhs-tracking': 'last-light',
  'terminal-type': 'landing',
  'crt-turn-on': 'blue-room',
  'shutter-slit': 'offset',
  'signal-corrupt': 'capillary',
  'matrix-flicker': 'understory',
  'kinetic-snap': 'still-noon',
  'folder-lift': 'artists-luncheon',
  'crop-open': 'sea-line',
  'print-land': 'summer-evening',
  'slide-in-up': 'first-snow',
  'slide-in-left': 'last-watch',
  'fade-in': 'still-point',
  'scale-down': 'undertow',
  'float': 'aphelion',
  'blink': 'redline',
  'pulse': 'last-light'
}
const typewriterPhrases = ['design quietly.', 'cut the noise.', 'ship clean code.', 'find your taste.']
const loopingMotions = new Set(['typewriter-loop', 'glitch-slice', 'rgb-split', 'vhs-tracking', 'matrix-flicker', 'signal-corrupt'])
const fullBleedMotions = new Set(['vhs-tracking', 'crt-turn-on', 'signal-corrupt', 'shutter-slit', 'crop-open'])
const scanlineMotions = new Set(['crt-turn-on', 'vhs-tracking', 'matrix-flicker', 'ascii-decode'])

function clearMotionTimer(){
  if(motionTimer !== null){
    if(motionTimerKind === 'interval') clearInterval(motionTimer)
    else clearTimeout(motionTimer)
    motionTimer = null
    motionTimerKind = null
  }
}

function runAsciiDecode(node, target){
  clearMotionTimer()
  const glyphs = '!@#$/\\|[]{}01'
  let step = 0
  motionTimerKind = 'interval'
  motionTimer = setInterval(() => {
    node.textContent = target.split('').map((ch, i) =>
      ch === ' ' || i < step ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]
    ).join('')
    step += 0.45
    if (step >= target.length) {
      node.textContent = target
      clearMotionTimer()
    }
  }, 36)
}

function runTypewriterLoop(node, phrases){
  clearMotionTimer()
  let p = 0
  let i = 0
  let deleting = false
  node.textContent = ''
  const step = () => {
    const word = phrases[p]
    i += deleting ? -1 : 1
    node.textContent = word.slice(0, i)
    let wait = deleting ? 36 : 64 + Math.floor(Math.random() * 26)
    if (!deleting && i >= word.length) {
      deleting = true
      wait = 1350
    } else if (deleting && i <= 0) {
      deleting = false
      p = (p + 1) % phrases.length
      wait = 320
    }
    motionTimerKind = 'timeout'
    motionTimer = setTimeout(step, wait)
  }
  motionTimerKind = 'timeout'
  motionTimer = setTimeout(step, 240)
}

function playStageMotion(entry){
  clearMotionTimer()
  const { item } = entry
  const stage = get('motion-stage')
  const note = get('motion-note')
  const loop = item.category.endsWith('/Loops') || loopingMotions.has(item.id)
  const sampleText = textMotions[item.id]
  const thumbSrc = '/thumbs/' + (motionThumbs[item.id] || 'last-light') + '.webp'
  let subject
  const children = []
  if (sampleText) {
    const bg = new Image()
    bg.alt = ''
    bg.src = thumbSrc
    bg.className = 'stage-bg'
    subject = element('span', sampleText)
    subject.dataset.text = sampleText
    subject.className = 'motion-text'
    children.push(bg, subject)
  } else {
    subject = new Image()
    subject.alt = ''
    subject.src = thumbSrc
    children.push(subject)
  }
  stage.classList.toggle('passes', !loop && motionSlow && item.id !== 'ascii-decode' && item.id !== 'terminal-type')
  stage.classList.toggle('scanlines', scanlineMotions.has(item.id))
  stage.classList.toggle('has-backdrop', Boolean(sampleText))
  stage.classList.toggle('full-bleed', fullBleedMotions.has(item.id))
  stage.replaceChildren(...children)

  const paceBtn = get('motion-pace')
  const hidePace = loop || item.id === 'ascii-decode' || item.id === 'terminal-type'
  paceBtn.hidden = hidePace
  paceBtn.setAttribute('aria-pressed', String(motionSlow))
  paceBtn.textContent = motionSlow ? 'Slow ×3' : 'Original'

  if (reducedMotion.matches) {
    note.textContent = 'Reduce Motion is on. Preview paused.'
    return
  }
  subject.classList.add('at-' + item.id)
  if (item.id === 'ascii-decode') runAsciiDecode(subject, sampleText)
  if (item.id === 'typewriter-loop') {
    subject.classList.add('is-js')
    runTypewriterLoop(subject, typewriterPhrases)
  }
  note.textContent = item.description + ' · ' + (loop ? 'Looping' : hidePace ? 'Live sequence' : motionSlow ? 'Slow preview · 3 passes' : 'Original timing')
  subject.onanimationend = () => {
    note.textContent = item.description + ' · Done — press Replay or Space'
  }
  if (!subject.getAnimations().length) {
    note.textContent = 'Preview unavailable. Refresh the Vault.'
  }
}

function inspectMotion(index){
  stopPreview()
  previewKind = 'motion'
  current = (index + motionItems.length) % motionItems.length
  const entry = motionItems[current]
  get('full').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('motion-preview').hidden = false
  get('motion-controls').hidden = false
  get('position').textContent = (current + 1) + ' / ' + motionItems.length
  get('paging').hidden = motionItems.length < 2
  get('preview-title').textContent = entry.title
  get('preview-download').href = '/api/files/' + entry.item.id
  get('preview-download').download = entry.item.name
  if(!lightbox.open) lightbox.showModal()
  playStageMotion(entry)
}

function updateTypeStage(font){
  const stage = get('type-stage')
  const live = get('type-live')
  const sub = get('type-sub')
  const glyphs = get('type-glyphs')
  const text = live.value.trim() || 'Find My Taste'
  stage.classList.toggle('is-upper', typeUpper)
  setFace(live, font.name)
  setFace(sub, font.name)
  setFace(glyphs, font.name)
  live.style.letterSpacing = font.tracking
  sub.style.letterSpacing = font.tracking
  get('type-meta').textContent = font.tag + ' · TRACKING ' + font.tracking + ' · ' + font.size + ' WOFF2'
  sub.textContent = text
  glyphs.textContent = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz · 0123456789'
  get('type-note').textContent = font.note + ' · Click the headline to type your own sample'
  const caseBtn = get('type-case')
  caseBtn.setAttribute('aria-pressed', String(typeUpper))
  caseBtn.textContent = typeUpper ? 'Normal case' : 'Uppercase'
  get('type-reset').hidden = live.value === 'Find My Taste'
}

function inspectFont(index){
  stopPreview()
  clearMotionTimer()
  previewKind = 'font'
  current = (index + fontItems.length) % fontItems.length
  const font = fontItems[current]
  get('full').hidden = true
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = false
  get('type-controls').hidden = false
  get('position').textContent = (current + 1) + ' / ' + fontItems.length
  get('paging').hidden = fontItems.length < 2
  get('preview-title').textContent = font.name
  get('preview-download').href = font.file
  get('preview-download').download = font.filename
  const live = get('type-live')
  if (!lightbox.open) live.value = tester.value.trim() || 'Find My Taste'
  updateTypeStage(font)
  if(!lightbox.open) lightbox.showModal()
}

function inspect(index){
  previewKind = 'image'
  get('full').hidden = false
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  current = (index + covers.length) % covers.length
  const button = covers[current]
  get('position').textContent = (current+1)+' / '+covers.length
  get('paging').hidden = covers.length < 2
  const img = button.querySelector('img')
  const link = button.parentElement.querySelector('a')
  get('full').src = img.src
  get('full').className = img.className
  get('full').alt = img.alt
  get('preview-title').textContent = img.alt
  get('preview-download').href = link.href
  get('preview-download').download = link.download
  if(!lightbox.open) lightbox.showModal()
}
function stepPreview(delta){
  if (previewKind === 'motion') inspectMotion(current + delta)
  else if (previewKind === 'font') inspectFont(current + delta)
  else inspect(current + delta)
}
get('previous-template').onclick = ()=>stepPreview(-1)
get('next-template').onclick = ()=>stepPreview(1)
get('motion-replay').onclick = ()=>{
  if (previewKind === 'motion' && motionItems[current]) playStageMotion(motionItems[current])
}
get('motion-pace').onclick = ()=>{
  motionSlow = !motionSlow
  if (previewKind === 'motion' && motionItems[current]) playStageMotion(motionItems[current])
}
get('type-live').oninput = ()=>{
  if (previewKind === 'font' && fontItems[current]) updateTypeStage(fontItems[current])
}
get('type-case').onclick = ()=>{
  typeUpper = !typeUpper
  if (previewKind === 'font' && fontItems[current]) updateTypeStage(fontItems[current])
}
get('type-reset').onclick = ()=>{
  get('type-live').value = 'Find My Taste'
  if (previewKind === 'font' && fontItems[current]) updateTypeStage(fontItems[current])
}
lightbox.onkeydown = e=>{
  if(e.target.matches('input')) return
  if(e.key==='ArrowLeft') stepPreview(-1)
  if(e.key==='ArrowRight') stepPreview(1)
  if(e.key===' ' && previewKind==='motion' && !e.target.closest('button, a')) {
    e.preventDefault()
    if (motionItems[current]) playStageMotion(motionItems[current])
  }
}
get('dismiss').onclick = ()=>lightbox.close()
lightbox.onclose = ()=>{
  clearMotionTimer()
  covers = []
  motionItems = []
  fontItems = []
  typeUpper = false
  get('full').hidden = false
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('motion-stage').className = 'motion-stage'
  get('motion-stage').replaceChildren()
  get('full').removeAttribute('src')
  get('preview-download').removeAttribute('href')
}
lightbox.onclick = e=>{if(e.target===lightbox)lightbox.close()}

// Only trusted built-ins supply a waveform or a motion stylesheet.
let stopPreview = () => {}
let context
function demo(item, title, info) {
  const button = element('button','')
  button.className = 'demo'
  const stage = element('span','')
  stage.setAttribute('aria-hidden','true')
  button.append(stage)
  const detail = info.textContent
  const show = (playing, note = '') => {
    button.setAttribute('aria-label',(playing ? 'Stop ' : 'Play ')+title)
    button.classList.toggle('playing',playing)
    info.textContent = note || detail
  }
  show(false)
  if (item.sound) {
    stage.className = 'waveform'
    for (const height of item.peaks) {
      const bar = element('i','')
      bar.style.height = height+'%'
      stage.append(bar)
    }
  } else {
    stage.className = 'sample-frame'
    const print = new Image()
    print.alt = ''
    print.loading = 'lazy'
    print.src = '/thumbs/' + (motionThumbs[item.id] || 'last-light') + '.webp'
    stage.append(print)
    if (scanlineMotions.has(item.id)) stage.classList.add('scanlines')
    if (textMotions[item.id]) {
      stage.classList.add('has-text', 'fx-' + item.id)
      const tag = element('span', textMotions[item.id])
      tag.className = 'sample-code'
      stage.append(tag)
    }
    const badge = element('i', '')
    badge.className = 'sample-play'
    stage.append(badge)
  }

  button.onclick = async () => {
    const wasPlaying = button.classList.contains('playing')
    stopPreview()
    if (wasPlaying) return
    let source
    const stop = note => {
      if (stopPreview !== stop) return
      stopPreview = () => {}
      if (source) {
        source.onended = null
        source.stop()
        source.disconnect()
      }
      if (item.motion) stage.firstChild.className = ''
      show(false,note)
    }
    stopPreview = stop
    if (item.motion) {
      if (reducedMotion.matches) return stop('Reduce Motion is on. Preview paused.')
      const sample = stage.firstChild.cloneNode()
      sample.className = 'at-'+item.id
      stage.replaceChildren(sample)
      const loop = item.category.endsWith('/Loops')
      stage.classList.toggle('passes', !loop)
      show(true,loop ? 'Looping · Tap to stop' : 'Slow preview · 3 passes')
      sample.onanimationend = () => stop()
      if (!sample.getAnimations().length) stop('Preview unavailable. Refresh the Vault.')
      return
    }

    show(true,'Loading audio…')
    try {
      context ??= new AudioContext()
      await context.resume()
      const response = await fetch('/api/files/'+item.id+'/preview')
      if (response.status === 401) {
        location.replace('/')
        return
      }
      if (!response.ok) throw Error()
      const buffer = await context.decodeAudioData(await response.arrayBuffer())
      if (stopPreview !== stop) return
      source = context.createBufferSource()
      source.buffer = buffer
      source.connect(context.destination)
      source.onended = () => stop('Played · '+detail)
      show(true,'Playing · '+item.duration+' s')
      source.start()
    } catch {
      stop('Could not play audio. Try the download.')
    }
  }
  return button
}
reducedMotion.addEventListener('change', () => stopPreview())

function render() {
  stopPreview()
  const list = get('files')
  list.replaceChildren()
  const term = query.value.trim().toLowerCase()
  list.classList.toggle('templates',collection==='Templates' || !collection && filter==='Templates')
  const showSkills = collection==='Skills' || (!collection && (!filter || filter==='Skills'))
  const searching = Boolean(term)
  const inSuiteFolder = collection==='Skills' && skillFolder
  const suiteZip = item => item.name==='Ziankyle Design — 17 skills.zip' && item.category.split('/')[0]==='Skills'
  for(const item of items) {
    const parts = item.category.split('/')
    if(inSuiteFolder && !suiteZip(item)) continue
    if(collection==='Skills' && !skillFolder && !searching && suiteZip(item)) continue
    if(collection && parts[0]!==collection) continue
    if(filter && !parts.includes(filter)) continue
    const isSuite = suiteZip(item)
    const words=[item.name,item.title,item.sound,item.motion,item.description,...parts.map(label)]
    if(!words.join(' ').toLowerCase().includes(term)) continue
    const size = item.size<1048576 ? Math.ceil(item.size/1024)+' KB' : (item.size/1048576).toFixed(1)+' MB'
    const link = element('a',item.name)
    link.href = '/api/files/'+item.id
    link.download = item.name
    if(!item.description && !item.preview){
      link.append(element('small',parts.map(label).join(' / ')+' · '+size))
      list.append(link)
      continue
    }
    const row = document.createElement('article')
    const title = item.title || (item.motion ? item.id.replaceAll('-', ' ') : item.name.replace(/\.(zip|md|wav)$/i,''))
    const about = document.createElement('div')
    about.append(element('h3',title))
    if(item.description)about.append(element('p',item.description))
    if(item.sound || item.motion){
      row.className = 'playable'
      const info = item.sound ? item.sound+' · WAV · '+item.duration+' s' : item.motion+' · CSS · Click to preview'
      const detail = element('small', info)
      const play = demo(item, title, detail)
      if(item.motion){
        row.classList.add('motion-row')
        play.setAttribute('aria-label', 'Preview ' + title)
        play.onclick = () => {
          const all = [...list.querySelectorAll('.playable[data-motion-id]')]
          motionItems = all.map(node => ({
            item: items.find(entry => entry.id === node.dataset.motionId),
            title: node.querySelector('h3').textContent
          }))
          inspectMotion(all.indexOf(row))
        }
        row.dataset.motionId = item.id
      }
      row.append(play)
      about.append(detail)
      about.onclick = () => play.click()
    }
    if(item.url){
      const source = element('a','Open reference ↗')
      source.href = item.url
      source.target = '_blank'
      source.rel = 'noopener noreferrer'
      about.append(source)
    }
    if(item.preview){
      const cover = document.createElement('button')
      cover.className = 'cover'
      const image = new Image()
      if(item.id==='portfolio-menu') image.className = 'phone-shot'
      image.src = link.href+'/preview'
      image.alt = title
      cover.setAttribute('aria-label','Preview '+title)
      cover.onclick = ()=>{
        stopPreview()
        covers = [...list.querySelectorAll('.cover')]
        inspect(covers.indexOf(cover))
      }
      cover.append(image)
      row.append(cover)
    }
    row.append(about)
    if(isSuite){
      about.append(element('small','Private bundle · all 17 skills listed below'))
    }
    if (item.category==='Typography/Fonts' && Object.hasOwn(fonts,title)) {
      row.className = 'font'
      row.append(sample(title))
    }
    link.textContent = 'Download · '+size
    link.setAttribute('aria-label','Download '+item.name)
    row.append(link)
    list.append(row)
  }
  if(showSkills){
    const privateSkills = skills.filter(([, group]) => group === 'Zian Kyle')
    const openSkills = skills.filter(([, group]) => group === 'Open source')
    const renderSkillRow = ([name, group, note, url]) => {
      const row = document.createElement('article')
      row.className = 'skill-row'
      const about = document.createElement('div')
      about.append(element('h3', name), element('p', note))
      about.append(element('small', group === 'Open source' ? 'Open source' : 'Private · Zian Kyle'))
      row.append(about)
      const status = document.createElement('div')
      status.className = 'skill-status'
      if(url){
        const repo = element('a', 'GitHub ↗')
        repo.href = url
        repo.target = '_blank'
        repo.rel = 'noopener noreferrer'
        repo.setAttribute('aria-label', 'Open ' + name + ' on GitHub')
        status.append(repo)
      } else {
        const soon = element('span', 'Coming soon')
        soon.className = 'coming-soon'
        status.append(soon)
      }
      row.append(status)
      list.append(row)
    }
    const matches = ([name, group, note, url]) =>
      [name, group, note, url ? 'github open source' : 'private coming soon'].join(' ').toLowerCase().includes(term)

    if(inSuiteFolder){
      for(const skill of privateSkills.filter(matches)) renderSkillRow(skill)
    } else if(searching){
      for(const skill of skills.filter(matches)) renderSkillRow(skill)
    } else {
      const folderRow = document.createElement('button')
      folderRow.type = 'button'
      folderRow.className = 'skill-folder'
      const about = document.createElement('div')
      about.append(
        element('h3', 'Zian Kyle Design'),
        element('p', 'Personal design, typography, copy, motion, and shipping workflow.'),
        element('small', privateSkills.length + ' skills · Private · Coming soon')
      )
      const open = element('span', 'Open →')
      open.className = 'skill-open'
      folderRow.append(about, open)
      folderRow.onclick = () => browse('Skills', '', true)
      list.append(folderRow)
      for(const skill of openSkills) renderSkillRow(skill)
    }
  }
  const showFonts = collection==='Typography' || (!collection && (!filter || filter==='Typography'))
  if(showFonts){
    const visibleFonts = curatedFonts.filter(font =>
      [font.name, font.tag, font.note, 'typography font woff2 find my taste'].join(' ').toLowerCase().includes(term)
    )
    for(const [idx, font] of visibleFonts.entries()){
      const row = document.createElement('article')
      row.className = 'playable type-row'
      row.dataset.fontId = font.id
      const previewBtn = document.createElement('button')
      previewBtn.type = 'button'
      previewBtn.className = 'demo'
      previewBtn.setAttribute('aria-label', 'Preview ' + font.name)
      const tile = document.createElement('span')
      tile.className = 'type-tile'
      tile.setAttribute('aria-hidden', 'true')
      const badgeTag = element('span', font.tag)
      badgeTag.className = 'type-tile-tag'
      const spec = sample(font.name, 'Find My Taste')
      spec.className = 'type-tile-sample'
      spec.style.letterSpacing = font.tracking
      const alpha = element('span', 'Aa Bb Cc · 0123456789')
      alpha.className = 'type-tile-alpha'
      setFace(alpha, font.name)
      const cue = element('i', '')
      cue.className = 'type-tile-open'
      tile.append(badgeTag, spec, alpha, cue)
      previewBtn.append(tile)

      const about = document.createElement('div')
      about.append(element('h3', font.name), element('p', font.note))
      about.append(element('small', font.tag + ' · WOFF2 · Click to preview'))

      const openFont = () => {
        fontItems = visibleFonts
        inspectFont(idx)
      }
      previewBtn.onclick = openFont
      about.onclick = openFont

      const dl = element('a', 'Download · ' + font.size)
      dl.href = font.file
      dl.download = font.filename
      dl.setAttribute('aria-label', 'Download ' + font.filename)

      row.append(previewBtn, about, dl)
      list.append(row)
    }
  }
  tester.hidden = !list.querySelector('[data-sample]')
  statusLine.textContent = list.childElementCount ? '' : term ? 'No matching files.' : 'No files here yet.'
  get('first-file').hidden = Boolean(list.childElementCount || term)
}

function browse(key,subtype='',inSuite=false) {
  if (!get('desk').hidden) deskScroll = window.scrollY
  const source = document.querySelector('.folder[data-folder="'+key+'"]')
  get('library').style.setProperty('--tone', source ? getComputedStyle(source).getPropertyValue('--tone') : '#fff0df')
  get('desk').hidden = true
  get('library').hidden = false
  collection = key
  filter = subtype
  skillFolder = key === 'Skills' && inSuite
  get('title').textContent = skillFolder ? 'Zian Kyle Design' : (label(key) || 'All files')
  const back = get('back')
  back.lastChild.textContent = skillFolder ? 'Skills' : 'Folders'
  query.value = ''
  query.placeholder = skillFolder ? 'Search Zian Kyle Design' : key ? 'Search '+label(key) : 'Search your library'
  const tabs = get('filters')
  tabs.replaceChildren()
  const options = key ? categories[key] : Object.keys(categories)
  tabs.hidden = skillFolder || options.length===0
  for(const type of ['', ...options]){
    const button = document.createElement('button')
    button.textContent = label(type) || 'All'
    button.setAttribute('aria-pressed', type===filter)
    button.onclick = () => {
      if(filter===type)return
      filter = type
      for(const b of tabs.children) b.setAttribute('aria-pressed', b===button)
      render()
      if(!reducedMotion.matches) get('files').animate(
        [{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],
        {duration:160,easing:'ease-out'}
      )
    }
    tabs.append(button)
  }
  window.scrollTo(0,0)
  if(!key) query.focus()
  else get('back').focus({preventScroll:true})
  render()
}

function home() {
  stopPreview()
  if (!get('desk').hidden) return
  changeView(()=>{
    get('desk').hidden = false
    get('library').hidden = true
    window.scrollTo(0,deskScroll)
    returnButton.focus({preventScroll:true})
  })
}

for (const [key, types] of Object.entries(categories)){
  category.add(new Option(label(key),key))
  for(const type of types) category.add(new Option(label(key)+' / '+type,key+'/'+type))
}
function markFolder(button){
  returnButton.classList.remove('selected')
  returnButton = button
  button.classList.add('selected')
}
for(const folder of document.querySelectorAll('.folder')){
  folder.onclick = () => {
    markFolder(folder)
    changeView(()=>browse(folder.dataset.folder))
  }
}
get('back').onclick = () => skillFolder ? browse('Skills') : home()
get('home').onclick = () => {deskScroll=0;markFolder(get('home'));home()}
get('search').onclick = () => {markFolder(get('search')); browse('')}
query.oninput = render
get('first-file').onclick = () => get('add').click()
const fields = get('details')
function describe(){
  const kind = category.value.split('/')[0]
  fields.replaceChildren()
  if(!['Skills','Typography','Templates'].includes(kind))return
  for(const file of picker.files){
    const input = document.createElement('input')
    const cover = kind==='Templates'
    const prompt = cover?'Preview image':kind==='Skills'?'What does it do?':'Where would you use it?'
    const label = element('label',prompt+' · '+file.name)
    input.required = true
    if(cover){
      input.type = 'file'
      input.accept = 'image/png,image/jpeg,image/webp'
      label.append(element('small','JPG, PNG or WebP up to 8 MB.'))
    } else {
      input.maxLength=360
      input.pattern='.*\\S.*'
      input.placeholder='One or two short sentences'
    }
    label.append(input)
    fields.append(label)
  }
}
picker.onchange = category.onchange = describe
get('add').onclick = () => {
  const dest = collection && filter ? collection+'/'+filter : collection || filter
  category.value = get('library').hidden ? 'Templates' : dest || 'Other'
  notice.textContent = ''
  describe()
  drawer.showModal()
}
get('cancel').onclick = () => drawer.close()
drawer.oncancel = e => {if(get('save').disabled)e.preventDefault()}
form.onsubmit = async event => {
  event.preventDefault()
  const group = category.value
  const queue = [...picker.files]
  if(queue.some(file=>file.size>512*1024*1024)){
    notice.textContent = 'Files must be 512 MB or smaller.'
    return
  }
  const controls = [...form.elements]
  controls.forEach(el=>el.disabled=true)
  try {
    const inputs=fields.querySelectorAll('input')
    for(const [i,file] of queue.entries()){
      notice.textContent='Saving '+file.name
      const params = new URLSearchParams({name:file.name,category:group})
      let body=file
      const input=inputs[i]
      if(input?.type==='file'){
        body=new FormData()
        body.append('asset',file)
        body.append('preview',input.files[0])
      }else if(input)params.set('description',input.value.trim())
      const result = await api('files?'+params,{method:'POST',body})
      items.unshift({...result,name:file.name,size:file.size,category:group})
    }
    picker.value=''
    drawer.close()
    markFolder(document.querySelector('.folder[data-folder="'+group.split('/')[0]+'"]') || get('search'))
    browse(...group.split('/'))
  } catch(error) {
    notice.textContent=error.message
    render()
  } finally {
    controls.forEach(el=>el.disabled=false)
  }
}
get('lock').onclick = async () => {
  try {await api('lock',{method:'POST'}); location.replace('/')}
  catch {browse('');statusLine.textContent='Could not lock. Try again.'}
}
document.addEventListener('keydown',e=>{
  if(drawer.open || lightbox.open || e.ctrlKey || e.altKey || e.metaKey)return
  if(e.key==='Escape' && !get('library').hidden)home()
  if(e.key==='/' && !e.target.matches('input')){e.preventDefault(); get('search').click()}
})
window.onpageshow = async () => {
  try {
    items=await api('files')
    for(const item of items){
      if(!item.motion || document.getElementById('style-'+item.id)) continue
      const style = document.createElement('link')
      style.id = 'style-'+item.id
      style.rel = 'stylesheet'
      style.href = '/stash/motion/'+item.id+'.css'
      document.head.append(style)
    }
    render()
  }
  catch {browse('');statusLine.textContent='Could not load files. Refresh to try again.'}
}
window.onpagehide = () => {stopPreview();items=[];get('files').replaceChildren();query.value=''}
drawWave()
