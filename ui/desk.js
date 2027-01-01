const get = id => document.getElementById(id)
const categories = {
  Templates: ['Website', 'Video', 'Design', 'Posters'],
  Skills: [],
  SFX: ['Clicks & Taps', 'Toggles & Sliders', 'Panels & Motion', 'Feedback & Alerts', 'Ambience'],
  Animations: ['Glitch & Text', 'Transitions', 'Loops', 'Motion presets'],
  Components: ['Logos', 'SVG icons', 'Navigation', 'Type effects', 'Galleries', 'Sliders', 'Loading', 'Buttons', 'Cursors', 'Inputs', 'Overlays', 'Data & Lists', 'Media'],
  Palettes: [],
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
let loading = true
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

// Private indexes can change while a running server still holds an older catalog.
async function privateIndex(path, fallback){
  const res = await fetch('/stash/'+path+'/index.json',{cache:'no-store'}).catch(()=>null)
  if(res?.status===401) location.replace('/')
  return res?.ok ? res.json().catch(()=>fallback) : fallback
}

let liveSites = {}
async function loadCatalog() {
  const [files, designs, sounds, posters, prints, websites] = await Promise.all([
    api('files'), privateIndex('designs',null), privateIndex('sfx',[]), privateIndex('posters',[]),
    privateIndex('posters/prints',[]), privateIndex('websites',{})
  ])
  liveSites = websites
  const category = 'Templates/Design'
  const catalog = files.filter(f => {
    if(f.id==='liyue' && f.category==='Templates/Website') return false
    if(designs && f.category===category && f.preview==='image/svg+xml') return false
    // A live template can be renamed or revised while the server still has its old ZIP.
    if(f.category==='Templates/Website' && Object.hasOwn(websites, f.id)){
      const [title,description] = websites[f.id]
      return f.name===title+'.zip' && f.description===description
    }
    return true
  })
  const names = new Set(catalog.map(f=>f.category+'/'+f.name.toLowerCase()))
  // The running server may predate the newest website archive.
  for(const [id,[title,description]] of Object.entries(websites).reverse()){
    const name = title+'.zip'
    if(!names.has('Templates/Website/'+name.toLowerCase())){
      catalog.unshift({
        id, name, category:'Templates/Website', preview:'image/webp', description,
        assetFile:'/stash/websites/'+encodeURIComponent(name), coverFile:'/stash/websites/'+id+'.webp'
      })
    }
  }
  for(const [id,[title,description]] of Object.entries(designs || {})){
    const name = id+'.svg'
    if(!names.has(category+'/'+name)) catalog.push({id,name,title,description,category,preview:'image/svg+xml',assetFile:'/stash/designs/'+name})
  }
  for(const sound of sounds){
    const name = sound.id+'.wav'
    const cat = 'SFX/' + (sound.group || 'Clicks & Taps')
    if(!names.has(cat+'/'+name) && !names.has('SFX/'+name)) catalog.push({
      ...sound, name, category: cat, sound: sound.origin || 'Kenney · CC0', assetFile: '/stash/sfx/'+name
    })
  }
  // Keep new prints available while the server still holds the previous catalog.
  const missingPrints = prints.filter(p => !names.has('Templates/Posters/'+p.name.toLowerCase()))
  if(missingPrints.length){
    const first = catalog.findIndex(item => item.category==='Templates/Posters')
    catalog.splice(first < 0 ? catalog.length : first, 0, ...missingPrints.map(p => ({
      ...p, category:'Templates/Posters', preview:'image/png', assetFile:'/stash/posters/prints/'+p.name
    })))
  }
  for(const poster of posters){
    const category = 'Templates/Posters'
    const local = catalog.find(f=>f.category===category && f.name===poster.name)
    if(local){
      if(local.size===poster.size) Object.assign(local,{title:poster.title,description:poster.description})
    }else if(poster.preview){
      catalog.push({...poster,category,assetFile:'/stash/posters/'+encodeURIComponent(poster.name)})
    }else if(poster.url?.startsWith('https://chatgpt.com/library?')){
      catalog.push({...poster,category,libraryLink:poster.url})
    }
  }
  return catalog
}

const typeGroups = ['Poster', 'Editorial', 'Interface', 'Mono', 'Pixel', 'Handwritten', 'On this Mac']
function bundledFont(name, group, weight, tracking, example, pair, note, size, filename, path='/stash/fonts/'){
  const slug = name.toLowerCase().replaceAll(' ','')
  return {name,group,weight,tracking,example,pair,note,filename:slug+'.woff2',file:path+(filename || slug)+'.woff2',size:size+' KB'}
}

const curatedFonts = [
  bundledFont('League Gothic','Poster',400,'0.005em','HIGH WATER','IBM Plex Mono',
    'Use tall capitals for a film title. Set the screening time in mono below it.',10),
  bundledFont('Bodoni Moda','Editorial',470,'-0.06em','Night Clerk','IBM Plex Mono',
    'Set a hotel name in tight mixed case. Keep room numbers small and evenly spaced.',49),
  bundledFont('Archivo Black','Poster',400,'-0.06em','exposure.','Space Grotesk',
    'Give a photo archive a heavy lowercase masthead. Keep the captions light.',24),
  bundledFont('Instrument Serif Italic','Editorial',400,'-0.035em','Stride','IBM Plex Mono',
    'Use italic lettering for a sense of motion, then line up frame numbers below.',21,'serif','/fonts/'),
  bundledFont('Space Grotesk','Interface',560,'-0.045em','Metro Line 02','IBM Plex Mono',
    'Use the distinctive numerals for line names and a monospaced face for arrival times.',23),
  bundledFont('Newsreader','Editorial',450,'-0.02em','The Last Page','Inter',
    'Set the opening of an essay in serif type. Use Inter for the reading controls.',144),
  bundledFont('Manrope','Interface',640,'-0.04em','lowstream','IBM Plex Mono',
    'Try this on a dark player with small, aligned timecodes.',27),
  bundledFont('Smokum','Poster',400,'0.025em','Midnight Rodeo','Archivo',
    'Use decorative wood type on a single line. Keep the date and venue simple.',18),
  bundledFont('Barlow Condensed','Poster',700,'-0.025em','NO ANSWER','IBM Plex Mono',
    'Fit a long headline into a narrow poster. Give the remaining space to the image.',23),
  bundledFont('Instrument Serif','Editorial',400,'-0.02em','Still Life','Manrope',
    'Pair a delicate exhibition title with a small sans serif for the artist and year.',22),
  bundledFont('Archivo','Interface',780,'-0.03em','Aftertaste','Newsreader',
    'Anchor a Swiss grid with a bold name and use a quieter serif for descriptions.',103),
  bundledFont('Inter','Interface',710,'-0.03em','Library','Instrument Serif',
    'Use clear labels for an archive or dashboard and a serif for featured titles.',48,'inter','/fonts/'),
  bundledFont('IBM Plex Mono','Mono',400,'0.01em','MNL  03:17','Archivo Black',
    'Align timestamps, departure codes and frame counts beneath a heavy headline.',16),
  bundledFont('Shippori Mincho','Editorial',500,'-0.02em','Quiet Garden','IBM Plex Mono',
    'Japanese literary Mincho for calm titles, botanical notes and archival spreads.',28),
  bundledFont('EB Garamond','Editorial',400,'-0.015em','Monograph IV','Inter',
    'Classical book serif for long essays, exhibition catalogues and quiet print layouts.',23),
  bundledFont('Fraunces','Editorial',400,'-0.025em','Blue Hour','Manrope',
    'Soft archival serif with warm ink curves for editorial covers and illustrated work.',34),
  bundledFont('Big Shoulders Display','Poster',800,'-0.01em','LAST TRAIN','IBM Plex Mono',
    'Tall industrial condensed capitals for urban posters, title cards and night signage.',14),
  bundledFont('Syne','Poster',700,'-0.04em','AFTERTASTE','IBM Plex Mono',
    'Wide sculptural grotesk for stark exhibition headlines and print covers.',14),
  bundledFont('Syncopate','Poster',700,'0.04em','CHASSIS 04','Space Grotesk',
    'Wide hardware lettering for industrial panels, cassette spines and minimal grids.',10),
  bundledFont('Departure Mono','Pixel',400,'0em','SIGNAL 03:17','Syne',
    'Lo-fi pixel monospace built for dark terminals, instrument overlays and retro UI.',22),
  bundledFont('Doto','Pixel',600,'0.02em','TRACK 02','Inter',
    'Dot-matrix LED display type for transit boards, hardware counters and floor indicators.',4),
  bundledFont('Silkscreen','Pixel',400,'0em','LEVEL 01','IBM Plex Mono',
    'Crisp low-resolution pixel type for tiny badges, cozy game menus and HUD labels.',3),
  bundledFont('Caveat','Handwritten',500,'0em','Notes in the margin','Inter',
    'Relaxed felt-tip handwriting for margin notes, postcard backs and sketchbook callouts.',50),
  bundledFont('Reenie Beanie','Handwritten',400,'0.01em','meet me after rain','IBM Plex Mono',
    'Loose ballpoint-pen scribble for photo captions, polaroid labels and indie zine accents.',18),
  bundledFont('La Belle Aurore','Handwritten',400,'0em','Dear Manila,','Instrument Serif',
    'Thin archival fountain-pen script for letters, diary openers and quiet editorial covers.',17),
  bundledFont('Homemade Apple','Handwritten',400,'0em','signed by hand','Manrope',
    'Personal ink signature lettering for artist marks, album liners and closing notes.',47),
  bundledFont('Kalam','Handwritten',400,'0em','Sketch 04 — draft','Space Grotesk',
    'Upright chisel-pen handwriting for architectural annotations, sticky notes and diagrams.',14)
]
const fonts = Object.fromEntries(curatedFonts.map(f => [f.name, f.weight]))
// Check exact face names locally, with bundled open-source companions when missing.
const localFonts = [
  {
    name:'DIN 1451 Condensed Bold', group:'Poster', example:'MONUMENTO', pair:'Inter', weight:700, tracking:'-0.01em',
    faces:['DIN 1451 Condensed Bold','DIN1451-CondensedBold','DIN1451Condensed-Bold'],
    related:['DIN Condensed Bold','DINCondensed-Bold'],
    fallback:{family:'Barlow Condensed', weight:700},
    note:'Condensed lettering for signage, transit numbers and poster headlines.',
    provider:'DIN 1451 family', url:'https://www.myfonts.com/collections/din-1451-font-linotype'
  },
  {
    name:'Garage Gothic', group:'Poster', example:'LAST SHOW', pair:'IBM Plex Mono', weight:400, tracking:'0.01em',
    faces:['Garage Gothic Regular','GarageGothic-Regular','Garage Gothic','GarageGothic','GarageGothic-Reg','Garage Gothic Bold','GarageGothic-Bold','Garage Gothic Black','GarageGothic-Black'],
    fallback:{family:'League Gothic', weight:400},
    note:'Compact display type for ticket stubs, gig posters and industrial labels.',
    provider:'Adobe Fonts', url:'https://fonts.adobe.com/fonts/garage-gothic'
  },
  {
    name:'Mesquite', group:'Poster', example:'Out West', pair:'Archivo', weight:400, tracking:'0.015em',
    faces:['Mesquite Std','MesquiteStd','Mesquite Std Regular','MesquiteStd-Regular','Mesquite','Mesquite Regular'],
    fallback:{family:'Smokum', weight:400},
    note:'Decorative wood type for western titles and large printed headlines.',
    provider:'Adobe Fonts', url:'https://fonts.adobe.com/fonts/mesquite'
  },
  ...[
    ['DIN Alternate Bold','Poster',700,'GATE 03','Inter','Wayfinding for station signs and boarding passes.',['DINAlternate-Bold']],
    ['Didot','Editorial',400,'After Hours','Manrope','A high-contrast cover title for an evening photo series.',['Didot Regular']],
    ['Futura Medium','Interface',500,'Platform 08','IBM Plex Mono','Geometric letters for transit maps and modernist wayfinding.',['Futura-Medium']],
    ['American Typewriter','Editorial',400,'Guest Register','League Gothic','Give a mystery story a typed note or a hotel receipt.',['AmericanTypewriter']],
    ['Rockwell Bold','Poster',700,'Night Shift','Inter','Set a short slab serif headline above a stark silhouette.',['Rockwell-Bold']],
    ['Menlo','Mono',400,'LOG  04:50','Space Grotesk','Compact text for terminal output, timecodes and system logs.',['Menlo Regular','Menlo-Regular']]
  ].map(([name,group,weight,example,pair,note,aliases])=>({
    name,group,weight,example,pair,note,faces:[name,...aliases],system:true,
    tracking:group==='Mono' ? '0em' : '-0.035em'
  }))
]

async function detectFace(font){
  if(font.family) return
  if(window.FontFace){
    for(const names of [font.faces, font.related]){
      if(!names)continue
      const name = names[0]
      try {
        const src = names.map(face=>'local("'+face+'")').join(',')
        const face = await new FontFace(name,src,{weight:String(font.weight)}).load()
        document.fonts.add(face)
        font.previewName = names===font.related ? name : font.name
        font.family = name
        fonts[name] = font.weight
        return
      } catch { /* The face is missing or browser font access is restricted. */ }
    }
  }
  if(font.fallback){
    font.family = font.fallback.family
    font.previewName = font.fallback.family
    font.openFallback = true
    fonts[font.fallback.family] = font.fallback.weight
  }
}

function fontAction(link,font){
  link.hidden = Boolean(font.system)
  if(font.system){
    for(const key of ['href','download','target','rel','aria-label']) link.removeAttribute(key)
    return
  }
  if(font.file){
    link.removeAttribute('target')
    link.removeAttribute('rel')
    link.textContent = 'Download · '+font.size
    link.href = font.file
    link.download = font.filename
    link.setAttribute('aria-label','Download '+font.filename)
  }else{
    link.removeAttribute('download')
    link.textContent = font.provider+' ↗'
    link.href = font.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.setAttribute('aria-label','View '+font.name+' on '+font.provider)
  }
}

function renderFonts(list,term,group){
  const visible = [...curatedFonts,...localFonts].filter(font=>
    (!font.system || font.family) &&
    (!group || (group==='On this Mac' ? font.family && !font.openFallback : font.group===group)) &&
    [font.name,font.previewName,font.provider,font.group,font.example,font.pair,font.note,'typography font find my taste',font.file?'woff2':'local'].join(' ').toLowerCase().includes(term))
  const available = visible.filter(f=>f.file || f.family || f.fallback)
  for(const font of visible){
    const row = document.createElement('article')
    row.className = 'type-row'
    const heading = element('h3',font.name)
    const dl = element('a','')
    fontAction(dl,font)
    const caption = element('small',font.group+' · '+font.weight)
    row.append(heading,dl,caption)
    const activeFamily = font.family || font.fallback?.family
    const previewLabel = font.previewName || font.fallback?.family
    if(!font.file){
      const status = !activeFamily ? 'No local preview. Activate the font and refresh.' :
        previewLabel===font.name ? 'Installed locally' :
        font.openFallback || !font.family ? 'Related open preview · '+previewLabel : 'Related local preview · '+previewLabel
      caption.textContent += ' · '+status
    }
    if(font.file || activeFamily){
      const button = element('button','')
      button.className = 'type-preview-btn'
      button.setAttribute('aria-label','Preview '+(previewLabel || font.name))
      const spec = sample(activeFamily || font.name,font.example)
      spec.style.letterSpacing = font.tracking
      button.append(spec)
      button.onclick = () => {
        fontItems = available
        inspectFont(available.indexOf(font))
      }
      heading.onclick = button.onclick
      row.append(button)
    }
    list.append(row)
  }
}

const tester = get('tester')
tester.oninput = () => {
  const value = tester.value.trim()
  for(const preview of document.querySelectorAll('#files [data-sample]')){
    preview.textContent = value || preview.dataset.sample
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

function element(tag,text){
  const node = document.createElement(tag)
  node.textContent = text
  return node
}
const lightbox = get('preview')
let covers = []
let motionItems = []
let fontItems = []
let skillItems = []
let paletteItems = []
let previewKind = 'image'
let motionSlow = true
let typeUpper = false
let current = 0
let motionTimer = null
let motionTimerKind = null
let skillCopyTimer = null
const paletteCopyTimers = new Map()
function resetPaletteCopy(){
  for(const timer of paletteCopyTimers.values()) clearTimeout(timer)
  paletteCopyTimers.clear()
}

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
  clearTimeout(skillCopyTimer)
  lightbox.classList.remove('is-skill')
  previewKind = 'motion'
  current = (index + motionItems.length) % motionItems.length
  const entry = motionItems[current]
  get('full').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('skill-preview').hidden = true
  get('skill-controls').hidden = true
  get('palette-preview').hidden = true
  get('palette-controls').hidden = true
  get('motion-preview').hidden = false
  get('motion-controls').hidden = false
  get('position').textContent = (current + 1) + ' / ' + motionItems.length
  get('paging').hidden = motionItems.length < 2
  get('preview-title').textContent = entry.title
  const dl = get('preview-download')
  dl.hidden = false
  dl.removeAttribute('target')
  dl.removeAttribute('rel')
  dl.textContent = 'Download'
  dl.href = '/api/files/' + entry.item.id
  dl.download = entry.item.name
  if(!lightbox.open) lightbox.showModal()
  playStageMotion(entry)
}

function updateTypeStage(font){
  const stage = get('type-stage')
  const live = get('type-live')
  const glyphs = get('type-glyphs')
  stage.classList.toggle('is-upper', typeUpper)
  setFace(live, font.family || font.name)
  setFace(glyphs, font.family || font.name)
  live.style.letterSpacing = font.tracking
  get('type-note').textContent = font.note
  const pairing = get('type-pair')
  pairing.textContent = 'Pair with '+font.pair
  setFace(pairing,font.pair)
  get('type-kind').textContent = font.group+'  /  '+font.weight+(font.system ? '  /  On this Mac' : '')
  glyphs.textContent = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz · 0123456789'
  const caseBtn = get('type-case')
  caseBtn.setAttribute('aria-pressed', String(typeUpper))
  caseBtn.textContent = typeUpper ? 'Normal case' : 'Uppercase'
  get('type-reset').hidden = live.value === font.example
}

function inspectFont(index){
  stopPreview()
  clearMotionTimer()
  clearTimeout(skillCopyTimer)
  lightbox.classList.remove('is-skill')
  previewKind = 'font'
  current = (index + fontItems.length) % fontItems.length
  const font = fontItems[current]
  get('full').hidden = true
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('skill-preview').hidden = true
  get('skill-controls').hidden = true
  get('palette-preview').hidden = true
  get('palette-controls').hidden = true
  get('type-preview').hidden = false
  get('type-controls').hidden = false
  get('position').textContent = (current + 1) + ' / ' + fontItems.length
  get('paging').hidden = fontItems.length < 2
  get('preview-title').textContent = font.previewName || font.name
  const dl = get('preview-download')
  dl.hidden = false
  fontAction(dl,font)
  const live = get('type-live')
  if (!lightbox.open) live.dataset.custom = tester.value.trim()
  live.value = live.dataset.custom || font.example
  updateTypeStage(font)
  if(!lightbox.open) lightbox.showModal()
}

function inspectSkill(index){
  stopPreview()
  clearMotionTimer()
  clearTimeout(skillCopyTimer)
  lightbox.classList.add('is-skill')
  previewKind = 'skill'
  current = (index + skillItems.length) % skillItems.length
  const skill = skillItems[current]
  get('full').hidden = true
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('palette-preview').hidden = true
  get('palette-controls').hidden = true
  get('skill-preview').hidden = false
  get('skill-controls').hidden = false
  get('position').textContent = (current + 1) + ' / ' + skillItems.length
  get('paging').hidden = skillItems.length < 2
  get('preview-title').textContent = 'Aftertaste · Skills'
  get('skill-name').textContent = skill.name
  get('skill-summary').textContent = skill.note
  const origin = !skill.source ? 'Private · Coming soon' : skill.source.startsWith('https://') ? 'GitHub' : 'Aftertaste'
  get('skill-badge').textContent = skill.topic + ' · ' + origin
  get('skill-when').textContent = skill.when
  get('skill-result').textContent = skill.result
  get('skill-prompt').textContent = skill.prompt
  const guide = skillSetupGuide(skill)
  const pathNode = get('skill-path')
  const setup = get('skill-setup')
  if (guide.code) {
    pathNode.hidden = false
    pathNode.textContent = guide.code
    setup.textContent = 'Save file, start a new chat, ask for ' + skill.name + '.'
  } else {
    pathNode.hidden = true
    pathNode.textContent = ''
    setup.textContent = guide.before
  }
  get('skill-copy').textContent = 'Copy prompt'
  const dl = get('preview-download')
  if (skill.source) {
    dl.hidden = false
    const github = skill.source.startsWith('https://')
    if (github) {
      dl.removeAttribute('download')
      dl.textContent = 'GitHub ↗'
      dl.href = skill.source
      dl.target = '_blank'
      dl.rel = 'noopener noreferrer'
      dl.setAttribute('aria-label', 'Open ' + skill.name + ' on GitHub')
    } else {
      dl.removeAttribute('target')
      dl.removeAttribute('rel')
      dl.textContent = 'Download SKILL.md'
      dl.href = '/stash/skills/' + skill.source + '/SKILL.md'
      dl.download = 'SKILL.md'
      dl.setAttribute('aria-label', 'Download ' + skill.name + ' skill')
    }
  } else {
    dl.hidden = true
    for (const attr of ['href', 'target', 'rel', 'aria-label', 'download']) dl.removeAttribute(attr)
  }
  get('skill-preview').scrollTop = 0
  if (!lightbox.open) lightbox.showModal()
}

function openSkillPreview(list, index){
  skillItems = list
  inspectSkill(index)
}

function inspectPalette(index){
  stopPreview()
  clearMotionTimer()
  clearTimeout(skillCopyTimer)
  resetPaletteCopy()
  lightbox.classList.add('is-skill')
  previewKind = 'palette'
  current = (index + paletteItems.length) % paletteItems.length
  const palette = paletteItems[current]
  get('full').hidden = true
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('skill-preview').hidden = true
  get('skill-controls').hidden = true
  get('palette-preview').hidden = false
  get('palette-controls').hidden = false
  get('position').textContent = (current + 1) + ' / ' + paletteItems.length
  get('paging').hidden = paletteItems.length < 2
  get('preview-title').textContent = 'Aftertaste · Palettes'
  get('palette-name').textContent = palette.name
  get('palette-summary').textContent = palette.note
  get('palette-badge').textContent = palette.group + ' · ' + palette.origin

  const [ground, , ink, , accent] = palette.swatches
  get('palette-specimen').replaceChildren(palettePrint(palette))
  get('palette-code').parentElement.open = false
  const inkRatio = contrastRatio(ink.hex, ground.hex)
  const accRatio = contrastRatio(accent.hex, ground.hex)
  const grade = r => r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA Large' : 'Low'
  get('palette-contrast').textContent = `Ink / Ground ${inkRatio.toFixed(1)}:1 (${grade(inkRatio)}) · Accent ${accRatio.toFixed(1)}:1`

  const swatchBox = get('palette-swatches')
  swatchBox.replaceChildren()
  for (const s of palette.swatches) {
    const btn = element('button', '')
    btn.className = 'swatch-item'
    btn.type = 'button'
    btn.setAttribute('aria-label', 'Copy ' + s.name + ' ' + s.hex)
    const block = element('i', '')
    block.className = 'swatch-chip'
    block.style.background = s.hex
    const meta = element('span', '')
    meta.className = 'swatch-meta'
    meta.append(element('b', s.role), element('em', s.name))
    const code = element('span', s.hex)
    code.className = 'swatch-hex'
    btn.append(block, meta, code)
    code.setAttribute('aria-live','polite')
    copyColor(btn,code,s.hex)
    swatchBox.append(btn)
  }

  get('palette-code').textContent = paletteCss(palette)
  get('palette-copy-css').textContent = 'Copy CSS'
  get('palette-copy-hex').textContent = 'Copy hex list'
  const dl = get('preview-download')
  dl.hidden = true
  for (const attr of ['href', 'target', 'rel', 'aria-label', 'download']) dl.removeAttribute(attr)
  get('palette-preview').scrollTop = 0
  if (!lightbox.open) lightbox.showModal()
}

function openPalettePreview(list, index){
  paletteItems = list
  inspectPalette(index)
}

function inspect(index){
  clearTimeout(skillCopyTimer)
  resetPaletteCopy()
  lightbox.classList.remove('is-skill')
  previewKind = 'image'
  get('full').hidden = false
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('skill-preview').hidden = true
  get('skill-controls').hidden = true
  get('palette-preview').hidden = true
  get('palette-controls').hidden = true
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
  const dl = get('preview-download')
  dl.hidden = false
  dl.removeAttribute('target')
  dl.removeAttribute('rel')
  dl.textContent = 'Download'
  dl.href = link.href
  dl.download = link.download
  if(!lightbox.open) lightbox.showModal()
}
function stepPreview(delta){
  if (previewKind === 'motion') inspectMotion(current + delta)
  else if (previewKind === 'font') inspectFont(current + delta)
  else if (previewKind === 'skill') inspectSkill(current + delta)
  else if (previewKind === 'palette') inspectPalette(current + delta)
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
  get('type-live').dataset.custom = get('type-live').value
  if (previewKind === 'font' && fontItems[current]) updateTypeStage(fontItems[current])
}
get('type-case').onclick = ()=>{
  typeUpper = !typeUpper
  if (previewKind === 'font' && fontItems[current]) updateTypeStage(fontItems[current])
}
get('type-reset').onclick = ()=>{
  get('type-live').dataset.custom = ''
  get('type-live').value = fontItems[current].example
  if (previewKind === 'font' && fontItems[current]) updateTypeStage(fontItems[current])
}
get('skill-copy').onclick = async ()=>{
  if (previewKind !== 'skill' || !skillItems[current]) return
  const btn = get('skill-copy')
  const wording = get('skill-prompt')
  clearTimeout(skillCopyTimer)
  try {
    await navigator.clipboard.writeText(skillItems[current].prompt)
    btn.textContent = 'Copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(wording)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    btn.textContent = 'Selected · Copy manually'
  }
  skillCopyTimer = setTimeout(()=>{ btn.textContent = 'Copy prompt' }, 2200)
}
get('palette-copy-css').onclick = async ()=>{
  if (previewKind !== 'palette' || !paletteItems[current]) return
  const btn = get('palette-copy-css')
  clearTimeout(paletteCopyTimers.get(btn))
  try {
    await navigator.clipboard.writeText(paletteCss(paletteItems[current]))
    btn.textContent = 'Copied CSS'
  } catch {
    btn.textContent = 'Copy failed'
  }
  paletteCopyTimers.set(btn, setTimeout(()=>{ btn.textContent = 'Copy CSS' }, 2000))
}
get('palette-copy-hex').onclick = async ()=>{
  if (previewKind !== 'palette' || !paletteItems[current]) return
  const btn = get('palette-copy-hex')
  clearTimeout(paletteCopyTimers.get(btn))
  try {
    await navigator.clipboard.writeText(paletteItems[current].swatches.map(s => s.hex).join(', '))
    btn.textContent = 'Copied hex'
  } catch {
    btn.textContent = 'Copy failed'
  }
  paletteCopyTimers.set(btn, setTimeout(()=>{ btn.textContent = 'Copy hex list' }, 2000))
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
  clearTimeout(skillCopyTimer)
  resetPaletteCopy()
  lightbox.classList.remove('is-skill')
  covers = []
  motionItems = []
  fontItems = []
  skillItems = []
  paletteItems = []
  typeUpper = false
  get('full').hidden = false
  get('motion-preview').hidden = true
  get('motion-controls').hidden = true
  get('type-preview').hidden = true
  get('type-controls').hidden = true
  get('skill-preview').hidden = true
  get('skill-controls').hidden = true
  get('palette-preview').hidden = true
  get('palette-controls').hidden = true
  get('motion-stage').className = 'motion-stage'
  get('motion-stage').replaceChildren()
  get('full').removeAttribute('src')
  const link = get('preview-download')
  link.hidden = false
  for(const attr of ['href','target','rel','aria-label','download']) link.removeAttribute(attr)
  link.textContent = 'Download'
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
      const response = await fetch(item.assetFile || '/api/files/'+item.id+'/preview')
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

const pendingComponents = new WeakMap()
const componentObserver = window.IntersectionObserver && new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || !entry.target.isConnected) continue
    componentObserver.unobserve(entry.target)
    pendingComponents.get(entry.target)()
    pendingComponents.delete(entry.target)
  }
}, {rootMargin: '400px'})

function componentTile(item, link) {
  const tile = document.createElement('div')
  tile.className = 'component'
  const svg = item.name.endsWith('.svg')
  if (svg) {
    const stage = document.createElement('div')
    stage.className = 'vector-stage'
    const image = new Image()
    image.alt = item.title
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(item.component)
    stage.append(image)
    tile.append(stage)
  } else {
    const slot = element('div', '')
    slot.className = 'component-preview'
    tile.append(slot)
    const mount = () => {
      const preview = document.createElement('iframe')
      preview.setAttribute('sandbox','allow-scripts')
      preview.title = 'Try ' + item.title
      preview.loading = 'lazy'
      preview.srcdoc = `<!doctype html><html lang="en"><meta charset="utf-8">
        <style>body{display:flex;align-items:center;justify-content:center;margin:0;height:100vh;color:#171612}</style>
        <body>${item.component}</body></html>`
      slot.replaceWith(preview)
    }
    if (componentObserver) {
      pendingComponents.set(slot, mount)
      componentObserver.observe(slot)
    } else mount()
  }
  const actions = document.createElement('div')
  actions.className = 'component-actions'
  const caption = svg ? 'Copy SVG' : 'Copy code'
  const copy = element('button',caption)
  copy.setAttribute('aria-live','polite')
  copy.title = caption + ' · ' + item.title
  let reset
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(item.component)
      copy.textContent = 'Copied'
      clearTimeout(reset)
      reset = setTimeout(() => copy.textContent = caption, 1500)
    } catch {
      let source = tile.querySelector('textarea')
      if (!source) {
        source = document.createElement('textarea')
        source.readOnly = true
        source.value = item.component
        source.setAttribute('aria-label','Copy selected code for ' + item.title)
        tile.append(source)
      }
      source.focus()
      source.select()
      copy.textContent = 'Select code'
    }
  }
  link.title = 'Download ' + item.name
  link.setAttribute('aria-label',link.title)
  link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>'
  actions.append(copy, link)
  tile.append(element('h3',item.title))
  if(item.description) tile.append(element('p',item.description))
  tile.append(actions)
  return tile
}

function render() {
  if (get('library').hidden) return
  const groups = new Map()
  stopPreview()
  const list = get('files')
  componentObserver?.disconnect()
  list.replaceChildren()
  const term = query.value.trim().toLowerCase()
  const sfxSections = new Map()
  if(collection==='SFX' && !filter && !term){
    for(const group of categories.SFX){
      const section = document.createElement('section')
      section.className = 'sfx-group'
      section.dataset.group = group
      const heading = element('h2', group)
      const count = element('span', '')
      heading.append(count)
      section.append(heading)
      sfxSections.set(group, {section, count, n: 0})
    }
  }
  list.classList.toggle('templates',collection==='Templates' || !collection && filter==='Templates')
  list.classList.toggle('type-library',collection==='Typography' || !collection && filter==='Typography')
  list.classList.toggle('palette-library',collection==='Palettes' || !collection && filter==='Palettes')
  list.classList.toggle('posters',collection==='Templates' && filter==='Posters')
  list.classList.toggle('designs',collection==='Templates' && filter==='Design')
  const showSkills = collection==='Skills' || (!collection && (!filter || filter==='Skills'))
  const videoTab = collection==='Templates' && filter==='Video'
  if(videoTab || (collection==='Templates' && !filter) || (!collection && (!filter || filter==='Templates'))){
    renderVideos(list,term,videoTab)
  }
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
    if(term){
      const words=[item.name,item.title,item.sound,item.motion,item.description,...parts.map(label)]
      if(!words.join(' ').toLowerCase().includes(term)) continue
    }
    const size = item.size == null ? '' : item.size<1048576 ? Math.ceil(item.size/1024)+' KB' : (item.size/1048576).toFixed(1)+' MB'
    const link = element('a',item.name)
    link.href = item.assetFile || '/api/files/'+item.id
    link.download = item.name
    if(item.libraryLink){
      const row = element('article','')
      row.className = 'poster-reference'
      link.removeAttribute('download')
      link.href = item.libraryLink
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Open in ChatGPT Library ↗'
      link.setAttribute('aria-label','Open '+item.title+' in ChatGPT Library')
      row.append(element('h3',item.title),element('p',item.description),link)
      list.append(row)
      continue
    }
    if (item.component) {
      const group = parts[1]
      if (!groups.has(group)) {
        const section = document.createElement('section')
        section.className = 'component-group'
        section.dataset.group = group
        section.classList.toggle('component-interactive', !item.name.endsWith('.svg'))
        section.append(element('h2', group))
        list.append(section)
        groups.set(group, section)
      }
      groups.get(group).append(componentTile(item, link))
      continue
    }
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
      const groupLabel = item.sound && parts[1] && (filter !== parts[1] || !collection) ? parts[1]+' · ' : ''
      const info = item.sound ? groupLabel+item.sound+' · WAV · '+item.duration+' s' : item.motion+' · CSS · Click to preview'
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
    if(item.preview){
      if(item.preview==='image/svg+xml') row.className = 'design'
      const cover = document.createElement('button')
      cover.className = 'cover'
      const image = new Image()
      image.loading = 'lazy'
      image.decoding = 'async'
      if(item.category==='Templates/Posters'){
        image.className = 'poster'
      }
      image.src = item.coverFile || item.assetFile || link.href+'/preview'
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
    link.textContent = (item.preview==='image/svg+xml' ? 'Download SVG' : 'Download') + (size ? ' · '+size : '')
    link.setAttribute('aria-label','Download '+item.name)
    if(item.category === 'Templates/Website' && Object.hasOwn(liveSites,item.id)){
      const actions = element('div','')
      actions.className = 'site-actions'
      const live = element('a','Try '+title+' ↗')
      live.href = '/stash/websites/'+item.id+'/index.html'
      live.target = '_blank'
      live.rel = 'noopener'
      actions.append(link, live)
      row.append(actions)
    }else row.append(link)
    if(item.sound && sfxSections.size && parts[1] && sfxSections.has(parts[1])){
      const bucket = sfxSections.get(parts[1])
      bucket.section.append(row)
      bucket.n += 1
    } else {
      list.append(row)
    }
  }
  for(const bucket of sfxSections.values()){
    if(!bucket.n) continue
    bucket.count.textContent = String(bucket.n)
    list.append(bucket.section)
  }
  if(showSkills) renderSkills(list,term,collection==='Skills' ? filter : '',inSuiteFolder)
  const showPalettes = collection==='Palettes' || (!collection && (!filter || filter==='Palettes'))
  if(showPalettes) renderPalettes(list,term,collection==='Palettes' ? filter : '')
  const showFonts = collection==='Typography' || (!collection && (!filter || filter==='Typography'))
  if(showFonts) renderFonts(list,term,collection==='Typography' ? filter : '')
  tester.hidden = !list.querySelector('[data-sample]')
  statusLine.textContent = list.childElementCount ? '' : loading ? 'Loading…' : term ? 'No matching files.' : 'No files here yet.'
  get('first-file').hidden = Boolean(loading || list.childElementCount || term)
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
  query.placeholder = key==='Palettes' ? 'Search by name, color or hex' : key==='Typography' ? 'Search fonts or uses' : skillFolder ? 'Search Zian Kyle Design' : key ? 'Search '+label(key) : 'Search your library'
  const tabs = get('filters')
  tabs.replaceChildren()
  const options = key==='Skills' ? skillTopics : key==='Palettes' ? paletteGroups : key==='Typography' ? typeGroups : key ? categories[key] : Object.keys(categories)
  tabs.hidden = skillFolder || options.length===0
  for(const type of ['', ...options]){
    if(type==='On this Mac' && !localFonts.some(font=>font.family && !font.openFallback)) continue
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
    componentObserver?.disconnect()
    get('files').replaceChildren()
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
for(const folder of document.querySelectorAll('button.folder')){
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
    const poster = category.value==='Templates/Posters' && ['image/webp','image/png','image/jpeg'].includes(file.type) && file.size<=8*1024*1024
    if(poster){
      fields.append(element('small',file.name+' · Uses the poster as its preview'))
      continue
    }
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
  const dest = ['Skills','Typography','Palettes'].includes(collection) ? collection : collection && filter ? collection+'/'+filter : collection || filter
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
    const inputs=fields.children
    for(const [i,file] of queue.entries()){
      notice.textContent='Saving '+file.name
      const params = new URLSearchParams({name:file.name,category:group})
      let body=file
      const input=inputs[i]?.querySelector('input')
      if(group.startsWith('Templates')){
        body=new FormData()
        body.append('asset',file)
        body.append('preview',input ? input.files[0] : file)
      }else if(input)params.set('description',input.value.trim())
      const result = await api('files?'+params,{method:'POST',body})
      const linked = items.find(i=>i.libraryLink && i.name===file.name && i.category===group)
      if(linked){
        items.splice(items.indexOf(linked),1)
        if(linked.size===file.size) Object.assign(result,{title:linked.title,description:linked.description})
      }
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
  try {window.vaultBgm?.stop(); await api('lock',{method:'POST'}); location.replace('/')}
  catch {browse('');statusLine.textContent='Could not lock. Try again.'}
}
document.addEventListener('keydown',e=>{
  if(drawer.open || lightbox.open || get('video-brief').open || e.ctrlKey || e.altKey || e.metaKey)return
  if(e.key==='Escape' && !get('library').hidden)home()
  if(e.key==='/' && !e.target.matches('input,textarea')){e.preventDefault(); get('search').click()}
})
const vaultViews = {
  '#skills':['Skills'], '#palettes':['Palettes'], '#typography':['Typography'], '#sound-fx':['SFX'], '#posters':['Templates','Posters'],
  '#videos':['Templates','Video'], '#websites':['Templates','Website']
}
function openLinkedFolder(){
  const view = vaultViews[location.hash]
  if(!view)return false
  markFolder(document.querySelector('.folder[data-folder="'+view[0]+'"]'))
  browse(...view)
  history.replaceState(null,'',location.pathname+location.search)
  return true
}
window.addEventListener('hashchange',openLinkedFolder)
window.onpageshow = async () => {
  try {
    const [catalog] = await Promise.all([loadCatalog(), ...localFonts.map(detectFace)])
    items = catalog
    loading=false
    for(const item of items){
      if(!item.motion || document.getElementById('style-'+item.id)) continue
      const style = document.createElement('link')
      style.id = 'style-'+item.id
      style.rel = 'stylesheet'
      style.href = '/stash/motion/'+item.id+'.css'
      document.head.append(style)
    }
    if(!openLinkedFolder()) render()
  }
  catch {loading=false;browse('');statusLine.textContent='Could not load files. Refresh to try again.'}
}
window.onpagehide = () => {window.vaultBgm?.stop();stopPreview();loading=true;items=[];componentObserver?.disconnect();get('files').replaceChildren();query.value=''}
drawWave()
