const $ = selector => document.querySelector(selector)
const chapters = [
  ['The Fold', 'On a broad leaf in Avidya Forest, a girl had drawn a map of the sky. Rain washed away the stars. Nahida folded the leaf along its veins, and the little map flew up to look for them.'],
  ['A Borrowed Star', 'The butterfly landed on a scholar’s desk. A drop of ink clung to its wing, bright with the reflection of his lamp. For the first time in weeks, he put down his pen and looked out the window.'],
  ['The Way Home', 'At Port Ormos, the butterfly found a thousand stars trembling in the water. It unfolded on the surface beside a sleeping boat. By morning, a girl on the quay had a new map of the sky.']
]
const thumbs = [...document.querySelectorAll('#strip [data-place]')]
const art = $('#art'), panel = $('dialog'), article = $('article')
let current = 1
function show(i){
  const home = i === null
  current = home ? 1 : (i+chapters.length)%chapters.length
  const image = thumbs[current].querySelector('img')
  if(panel.open) panel.close()
  $('main').classList.toggle('reading', !home)
  $('#cover').hidden = !home
  article.hidden = home
  art.src = home ? 'assets/dream.webp' : image.src
  art.alt = home ? 'Nahida watching a butterfly made of leaves' : image.alt
  thumbs.forEach((button,n)=>button.setAttribute('aria-current',n===current))
  if(!home){
    $('article small').textContent = image.alt
    $('article h2').textContent = chapters[current][0]
    $('article p').textContent = chapters[current][1]
    $('#continue').textContent = current===2 ? 'Return to Nahida ↺' : 'Next story →'
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    art.animate([{opacity:.55},{opacity:1}],{duration:450})
    $(home?'#cover':'article').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:360})
  }
}
thumbs.forEach((button,i)=>{
  const img = button.querySelector('img')
  const row = document.createElement('button')
  row.dataset.place = i
  row.innerHTML = '<span><small></small></span>→'
  row.prepend(img.cloneNode())
  row.querySelector('small').textContent = img.alt
  row.querySelector('span').append(chapters[i][0])
  $('#stories').append(row)
})
document.querySelectorAll('[data-place]').forEach(button=>{
  button.onclick=()=>show(Number(button.dataset.place))
})
$('#home').onclick=()=>show(null)
$('#enter').onclick=()=>{show(0);$('#continue').focus({preventScroll:true})}
$('#continue').onclick=()=>{
  if(current===2){show(null);$('#enter').focus({preventScroll:true})}
  else show(current+1)
}
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
document.querySelectorAll('[data-panel]').forEach(button=>{
  button.onclick=()=>{
    const map=button.dataset.panel==='map'
    $('#map').hidden=!map
    $('#stories').hidden=map
    $('#panelTitle').textContent=map?'Dream route':'Stories'
    panel.showModal()
  }
})
$('#close').onclick=()=>panel.close()
panel.onclick=e=>{
  if(e.target!==panel) return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) panel.close()
}
document.addEventListener('keydown', e=>{
  if(panel.open||e.ctrlKey||e.metaKey||e.altKey) return
  if(e.key==='Escape') show(null)
  if(e.key==='ArrowRight') show(current+1)
  if(e.key==='ArrowLeft') show(current-1)
})
// Filtered noise creates a soft breeze. Audio starts only on request.
let audio
function forest(){
  const context=new AudioContext()
  const buffer=context.createBuffer(1,8*context.sampleRate,context.sampleRate)
  const data=buffer.getChannelData(0)
  for(let i=0;i<data.length;i++) data[i]=2*Math.random()-1
  const wind=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain()
  wind.buffer=buffer
  wind.loop=true
  filter.type='lowpass'
  filter.frequency.value=650
  gain.gain.value=.22
  wind.connect(filter).connect(gain).connect(context.destination)
  const breeze=context.createOscillator(),depth=context.createGain()
  breeze.frequency.value=.12
  depth.gain.value=310
  breeze.connect(depth).connect(filter.frequency)
  breeze.start()
  wind.start()
  return context
}
$('#sound').onclick=async e=>{
  const button=e.currentTarget
  try{
    audio??=forest()
    if(button.getAttribute('aria-pressed')==='true') await audio.suspend()
    else await audio.resume()
    button.setAttribute('aria-pressed',audio.state==='running')
  }catch{button.textContent='Audio unavailable';button.disabled=true}
}
