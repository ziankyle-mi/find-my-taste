const get = id => document.getElementById(id)
const categories = {
  Templates: ['Website', 'Video', 'Design'],
  Skills: [],
  SFX: [],
  Animations: ['Transitions', 'Loops', 'Motion presets'],
  Inspiration: ['Websites', 'Images', 'Video'],
  Typography: ['Fonts', 'Pairings', 'Specimens'],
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

const fonts = {
  "Instrument Serif": 400,
  "Inter": 710,
  "Archivo Black": 400,
  "IBM Plex Mono": 400,
  "Newsreader": 450,
  "Barlow Condensed": 700,
  "Bodoni Moda": 470,
  "Manrope": 640,
  "Space Grotesk": 560,
  "Archivo": 780
}
const tester = get('tester')
const pairings = [
  ['Instrument Serif','Inter','Last Light','A short film · 12 minutes'],
  ['Archivo Black','IBM Plex Mono','REDLINE','Edition 01 / Heavy cotton'],
  ['Newsreader','Manrope','First Snow','A winter in the mountains of Japan'],
  ['Barlow Condensed','Space Grotesk','AFTERTASTE','Episode 04 · The cutting room'],
  ['Bodoni Moda','Archivo','Still Noon','Print series · No. 12']
]
tester.oninput = () => {
  for(const preview of document.querySelectorAll('#files [data-sample]')){
    preview.textContent = tester.value.trim() || preview.dataset.sample
  }
}
function setFace(node,family){
  node.style.fontFamily = '"'+family+'", sans-serif'
  node.style.fontWeight = fonts[family]
}
function sample(family,example='Find My Taste'){
  const text = element('span',tester.value.trim() || example)
  text.dataset.sample = example
  setFace(text,family)
  return text
}
function typeCollection(paired){
  const block = document.createElement('div')
  block.className = 'type-collection'
  const select = document.createElement('select')
  select.setAttribute('aria-label',paired?'Choose a font pairing':'Choose a type book font')
  const choices = paired ? pairings : Object.keys(fonts).map(name=>[
    name,name,'Find My Taste','Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz · 0123456789'
  ])
  for(const [name,secondary] of choices){
    select.add(new Option(paired ? name+' + '+secondary : name))
  }
  const headline = sample(choices[0][0],choices[0][2])
  const caption = document.createElement('div')
  block.append(select,headline,caption)
  select.onchange = ()=>{
    const [name,secondary,example,line] = choices[select.selectedIndex]
    headline.dataset.sample = example
    headline.textContent = tester.value.trim() || example
    setFace(headline,name)
    caption.textContent = line
    setFace(caption,secondary)
  }
  select.onchange()
  return block
}

const suite = {
  Architect:'Chooses which skills to run and in what order.',
  Context:'Finds out who the project serves and how they’ll use it.',
  Modes:'Adapts the work for a personal, school or client project.',
  Design:'Sets the visual direction, contrast and use of space.',
  Typography:'Picks fonts and adjusts their size, spacing and rhythm.',
  Humanizer:'Rewrites labels and explanations in your voice.',
  Icons:'Selects a consistent icon set and checks readability.',
  'Generative Image':'Directs photography, illustrations and other visual assets.',
  Tactile:'Makes controls feel responsive to touch and clicks.',
  'Micro Interactions':'Refines small moments like hovering, saving and opening a folder.',
  'Fluid Performance':'Checks resizing, layout shifts and animation performance.',
  Polish:'Reviews the finished layout on a phone and desktop.',
  Ship:'Checks the final files and prepares the project for release.',
  Video:'Plans the shots, pacing and export settings for a video.',
  SFX:'Creates effects and times them to a scene or interaction.',
  Grill:'Asks focused questions when a decision is holding up the work.',
  'The Journey':'Explores a sparse, late-night look for personal projects.'
}
function element(tag,text){
  const node = document.createElement(tag)
  node.textContent = text
  return node
}
const lightbox = get('preview')
let covers = []
let current = 0
function inspect(index){
  current = (index + covers.length) % covers.length
  const button = covers[current]
  get('position').textContent = (current+1)+' / '+covers.length
  get('paging').hidden = covers.length < 2
  const img = button.querySelector('img')
  const link = button.parentElement.querySelector('a')
  get('full').src = img.src
  get('full').alt = img.alt
  get('preview-title').textContent = img.alt
  get('preview-download').href = link.href
  get('preview-download').download = link.download
  if(!lightbox.open) lightbox.showModal()
}
get('previous-template').onclick = ()=>inspect(current-1)
get('next-template').onclick = ()=>inspect(current+1)
lightbox.onkeydown = e=>{
  if(e.key==='ArrowLeft')inspect(current-1)
  if(e.key==='ArrowRight')inspect(current+1)
}
get('dismiss').onclick = ()=>lightbox.close()
lightbox.onclose = ()=>{
  covers = []
  get('full').removeAttribute('src')
  get('preview-download').removeAttribute('href')
}
lightbox.onclick = e=>{if(e.target===lightbox)lightbox.close()}

function render() {
  const list = get('files')
  list.replaceChildren()
  const term = query.value.trim().toLowerCase()
  list.classList.toggle('templates',collection==='Templates' || !collection && filter==='Templates')
  for(const item of items) {
    const parts = item.category.split('/')
    if(collection && parts[0]!==collection) continue
    if(filter && !parts.includes(filter)) continue
    const isSuite = item.name==='Ziankyle Design — 17 skills.zip' && parts[0]==='Skills'
    const words=[item.name,item.description,...parts.map(label)]
    if(isSuite) words.push(...Object.keys(suite))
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
    const title = item.name.replace(/\.(zip|md)$/i,'')
    const about = document.createElement('div')
    about.append(element('h3',title))
    if(item.description)about.append(element('p',item.description))
    if(item.preview){
      const cover = document.createElement('button')
      const image = new Image()
      image.src = link.href+'/preview'
      image.alt = title
      cover.setAttribute('aria-label','Preview '+title)
      cover.onclick = ()=>{
        covers = [...list.querySelectorAll('article button')]
        inspect(covers.indexOf(cover))
      }
      cover.append(image)
      row.append(cover)
    }
    row.append(about)
    if(isSuite){
      const details = document.createElement('details')
      details.append(element('summary','See all 17 skills'))
      const group=document.createElement('dl')
      for(const [name,note] of Object.entries(suite))group.append(element('dt',name),element('dd',note))
      details.append(group)
      about.append(details)
    }
    if (item.category==='Typography/Fonts' && Object.hasOwn(fonts,title)) {
      row.className = 'font'
      row.append(sample(title))
    }
    const paired = item.category==='Typography/Pairings' && title==='Five type pairings'
    const book = item.category==='Typography/Specimens' && title==='Aftertaste type book'
    if(paired || book){
      const note = about.querySelector('p') || about.appendChild(document.createElement('p'))
      note.textContent = paired
        ? 'Choose a pairing to see the headline and caption together.'
        : 'Choose a font to compare its letters and numbers. The download includes all ten families.'
      row.append(typeCollection(paired))
    }
    link.textContent = 'Download · '+size
    link.setAttribute('aria-label','Download '+item.name)
    row.append(link)
    list.append(row)
  }
  tester.hidden = !list.querySelector('[data-sample]')
  statusLine.textContent = list.childElementCount ? '' : term ? 'No matching files.' : 'No files here yet.'
  get('first-file').hidden = Boolean(list.childElementCount || term)
}

function browse(key,subtype='') {
  if (!get('desk').hidden) deskScroll = window.scrollY
  const source = document.querySelector('.folder[data-folder="'+key+'"]')
  get('library').style.setProperty('--tone', source ? getComputedStyle(source).getPropertyValue('--tone') : '#fff0df')
  get('desk').hidden = true
  get('library').hidden = false
  get('title').textContent = label(key) || 'All files'
  collection = key
  filter = subtype
  query.value = ''
  query.placeholder = key ? 'Search '+label(key) : 'Search your library'
  const tabs = get('filters')
  tabs.replaceChildren()
  const options = key ? categories[key] : Object.keys(categories)
  tabs.hidden = options.length===0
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
get('back').onclick = home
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
  try {items=await api('files');render()}
  catch {browse('');statusLine.textContent='Could not load files. Refresh to try again.'}
}
window.onpagehide = () => {items=[];get('files').replaceChildren();query.value=''}
drawWave()
