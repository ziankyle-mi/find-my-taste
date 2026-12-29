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
let mobile = portrait.matches
let index = 1
function select(i) {
  index = (i + works.length) % works.length
  const [id,title,desc,focus,shade,base,credit='by Zian Kyle',horizon=50,source] = works[index]
  const src = 'art/' + id + '.webp'
  const stage = get('stage')
  stage.style.setProperty('--backdrop','url('+src+')')
  stage.style.setProperty('--focus',focus+'%')
  stage.style.setProperty('--horizon',horizon+'%')
  stage.style.setProperty('--shade',shade)
  stage.style.setProperty('--base',base)
  stage.classList.toggle('fitted',mobile !== portrait.matches)
  get('desktop').setAttribute('aria-pressed',!mobile)
  get('phone').setAttribute('aria-pressed',mobile)
  get('art').src = mobile ? 'phone/'+id+'.webp' : src
  get('art').alt = desc
  document.querySelector('h1').textContent = title
  document.querySelector('.credit').classList.toggle('painting',Boolean(source))
  const byline = get('byline')
  byline.textContent = credit
  if(source) byline.href = source
  else byline.removeAttribute('href')
  get('download').href = get('art').src
  get('download').download = id + (mobile ? '-phone' : '-desktop') + '.webp'
  const start = Math.max(0,Math.min(index-1,works.length-4))
  works.forEach((_,n)=>{
    for (const list of [get('strip'),get('collection')]){
      const button = list.children[n]
      button.setAttribute('aria-current',n === index)
      if(list.id==='strip') button.hidden = n < start || n >= start+4
    }
  })
}
works.forEach(([id,title,,,,,artist],i)=>{
  for (const list of [get('strip'),get('collection')]){
    const button = document.createElement('button')
    button.setAttribute('aria-label',title)
    const img = new Image()
    img.src = 'thumbs/'+id+'.webp'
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
    button.onclick = () => {dialog.close();select(i)}
    list.append(button)
  }
})
get('desktop').onclick = () => {mobile=false;select(index)}
get('phone').onclick = () => {mobile=true;select(index)}
get('open').onclick = () => dialog.showModal()
get('close').onclick = () => dialog.close()
get('prev').onclick = () => select(index-1)
get('next').onclick = () => select(index+1)
portrait.onchange = () => select(index)
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]') || e.altKey || e.metaKey || e.ctrlKey)return
  if(e.key==='ArrowRight')select(index+1)
  if(e.key==='ArrowLeft')select(index-1)
})
select(index)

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
  if(Math.abs(dx)>48 && Math.abs(dx)>1.6*Math.abs(dy))select(index-Math.sign(dx))
  startPoint=null
}
get('stage').onpointercancel=()=>{startPoint=null}
