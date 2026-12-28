const pairs = [
  ['Lilac','#c4b4fd','#191949'],['Poppy','#ff4c26','#26110e'],
  ['Night','#101416','#c9ff73'],['Paper','#f7f1dc','#203de4']
]
const sheet = document.getElementById('print')
const inputs = [...document.querySelectorAll('input')]
const colors = document.getElementById('colors')
let palette = 0

function draw(){
  const [loops,reach,twist] = inputs.map(field => {
    field.previousElementSibling.value = field.value
    return field.valueAsNumber
  })
  const [,paper,ink] = pairs[palette]
  document.body.style.setProperty('--sheet',paper)
  document.body.style.setProperty('--ink',ink)
  Array.from(colors.children).forEach((button,i) => button.setAttribute('aria-pressed',i===palette))
  const distance = 120 + reach * 1.7
  const curves = []
  for(let i=0;i<loops;i++){
    const t = i/loops * 360
    const tilt = t * twist / 2
    curves.push('<ellipse transform="rotate('+t+') translate('+distance+' 0) rotate('+tilt+')" rx="'+(458-distance)+'" ry="86"/>')
  }
  sheet.innerHTML = '<rect x="-500" y="-500" width="1000" height="1000" fill="'+paper+'"/>'+
    '<g fill="none" stroke="'+ink+'" stroke-width="4">'+curves.join('')+'</g>'
}
for (const [i,[name,paper,ink]] of pairs.entries()){
  const swatch = document.createElement('button')
  swatch.setAttribute('aria-label',name)
  swatch.style.background = 'linear-gradient(135deg,'+paper+' 50%,'+ink+' 50%)'
  swatch.onclick = () => {palette=i;draw()}
  colors.append(swatch)
}
inputs.forEach(field => field.oninput = draw)
document.getElementById('mix').onclick = () => {
  for(const field of inputs){
    field.value = Number(field.min) + Math.floor(Math.random()*(field.max-field.min+1))
  }
  draw()
}
document.getElementById('reset').onclick = () => {
  for(const field of inputs) field.value = field.defaultValue
  palette=0
  draw()
}
document.getElementById('save').onclick = () => {
  const blob = new Blob([new XMLSerializer().serializeToString(sheet)], {type:'image/svg+xml'})
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'orbit-'+inputs.map(field=>field.value).join('-')+'.svg'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
draw()
