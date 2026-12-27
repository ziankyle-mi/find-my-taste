const glazes = [
  ['#1329af','#ef431d','#fff1d3'],
  ['#234831','#dba1ca','#fffaca'],
  ['#141212','#faaf0e','#fff9ef'],
  ['#61327f','#9ed7e8','#ffeecb']
]
const initial = [0,1,3,2, 3,2,0,1, 1,0,2,3, 2,3,1,0]
const tiles = document.querySelector('#tiles')
let turns = [...initial]
let glaze = 0
function paint(button,i) {
  const ctx = button.firstChild.getContext('2d')
  const [ink,fruit,base] = glazes[glaze]
  ctx.save()
  ctx.translate(240,240)
  ctx.rotate(turns[i] * Math.PI / 2)
  ctx.translate(-240,-240)
  ctx.fillStyle = base
  ctx.fillRect(0,0,480,480)
  function disc(x,y,r,color) {
    ctx.beginPath()
    ctx.arc(x,y,r,0,Math.PI*2)
    ctx.fillStyle = color
    ctx.fill()
  }
  for (const [r,c] of [[480,ink],[375,base],[330,ink],[225,base],[180,fruit]]) disc(480,480,r,c)
  disc(0,0,165,fruit)
  disc(0,0,63,base)
  disc(138,138,29,ink)
  ctx.restore()
  button.setAttribute('aria-label','Turn tile '+(i+1)+', currently '+turns[i]*90+' degrees')
}
for (let i=0;i<16;i++) {
  const button = document.createElement('button')
  const tile = document.createElement('canvas')
  tile.width = tile.height = 480
  button.append(tile)
  button.onclick = () => {
    turns[i] = (turns[i]+1)%4
    paint(button,i)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      tile.animate([{transform:'rotate(-90deg) scale(.86)'},{transform:'none'}],{duration:180,easing:'ease-out'})
  }
  tiles.append(button)
}
function draw() { Array.from(tiles.children).forEach(paint) }
document.querySelector('#shuffle').onclick = () => {
  turns = turns.map(() => Math.floor(Math.random()*4))
  draw()
}
document.querySelector('#palette').onclick = () => {
  glaze = (glaze+1)%glazes.length
  draw()
}
document.querySelector('#reset').onclick = () => {
  glaze = 0
  turns = [...initial]
  draw()
}
document.querySelector('#save').onclick = () => {
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = 1920
  const ctx = sheet.getContext('2d')
  tiles.querySelectorAll('canvas').forEach((tile,i) => ctx.drawImage(tile,(i%4)*480,Math.floor(i/4)*480))
  const link = document.createElement('a')
  link.href = sheet.toDataURL()
  link.download = 'kiln.png'
  link.click()
}
draw()
