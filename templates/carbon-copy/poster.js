const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const word = document.querySelector('#word')
const copies = document.querySelector('#copies')
const invert = document.querySelector('#invert')
let dark = false
function printPoster() {
  const text = word.value.trim() || '…'
  const n = Number(copies.value)
  document.querySelector('output').value = n
  canvas.setAttribute('aria-label',text+' repeated '+n+' times')
  ctx.fillStyle = dark ? '#06132f' : '#b6e7ff'
  ctx.fillRect(0,0,1800,1200)
  ctx.font = '400px Block, sans-serif'
  const box = ctx.measureText(text)
  ctx.save()
  ctx.scale(1400 / box.width, 435 / (box.actualBoundingBoxAscent + box.actualBoundingBoxDescent || 300))
  for (let i=n-1;i>=0;i--) {
    const t = i / (n-1)
    ctx.save()
    ctx.setTransform(1400/box.width,0,0,ctx.getTransform().d,80+t*240,80+t*605)
    ctx.fillStyle = dark ? 'hsl(193 100% '+(91-64*t)+'%)' : 'hsl(222 100% '+(21+54*t)+'%)'
    ctx.fillText(text,0,box.actualBoundingBoxAscent)
    ctx.lineWidth = 3
    ctx.strokeStyle = dark ? '#06132f' : '#cbeeff'
    ctx.strokeText(text,0,box.actualBoundingBoxAscent)
    ctx.restore()
  }
  ctx.restore()
}
word.oninput = copies.oninput = printPoster
invert.onclick = () => {
  dark = !dark
  invert.setAttribute('aria-pressed',dark)
  printPoster()
}
document.querySelector('#save').onclick = () => {
  const link = document.createElement('a')
  link.href = canvas.toDataURL()
  link.download = 'carbon-copy.png'
  link.click()
}
document.fonts.load('400px Block').then(printPoster)
