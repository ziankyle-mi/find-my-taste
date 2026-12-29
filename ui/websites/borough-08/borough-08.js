// Trip amounts are in cents. All rides and passengers are fictional.
const rides = [
  {from:'Union Square', to:'West Pier', time:'17:06', miles:3.2, fare:1120, tip:180, image:'docks',
    alt:'Harbor cranes behind a chain-link fence at sunset',
    note:'He asked me to wait at the gate. Came back five minutes later carrying a hard hat and a cardboard box.'},
  {from:'West Pier', to:'Canal Street', time:'18:32', miles:2.6, fare:960, tip:240, image:'train',
    alt:'A train crossing the elevated tracks in the last sunlight',
    note:'She knew the train schedule by heart. I cut the engine under the tracks so she could hear her brother’s train pass.'},
  {from:'Canal Street', to:'North End', time:'20:15', miles:5.8, fare:1740, tip:260, image:'store',
    alt:'A lit corner shop reflected in a wet street at night',
    note:'The kid in the back bought two coffees. He left one on the roof for me. I made it half a block before I remembered.'},
  {from:'North End', to:'East Heights', time:'23:48', miles:4.1, fare:1320, tip:280, image:'bridge',
    alt:'A suspension bridge lit up behind the water towers',
    note:'Last fare of the night. An old couple asked me to take the long way home, across the bridge they met on.'}
]
const $ = selector => document.querySelector(selector)
const street = $('#street')
const log = $('#trips')
const ticket = $('#ticket')
const money = cents => (cents/100).toFixed(2)
const number = i => String(i+1).padStart(2,'0')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let index = 2, frame
// Each digit lights the relevant strokes of the same seven-segment display.
const segments = ['M4 2H18','M20 4V18','M20 22V36','M4 38H18','M2 22V36','M2 4V18','M4 20H18']
const lit = ['012345','12','01643','01623','5612','05623','056432','012','0123456','015623']
function digits(el,value){
  if(el.getAttribute('aria-label')===value) return
  el.setAttribute('aria-label',value)
  let offset = 0
  let glyphs = ''
  for(const char of value){
    if(char===':'||char==='.'){
      glyphs += `<circle cx="${offset+2}" cy="${char===':'?29:38}" r="2.2"/>`
      if(char===':') glyphs += `<circle cx="${offset+2}" cy="11" r="2.2"/>`
      offset+=10
    }else{
      glyphs += `<g transform="translate(${offset} 0)">`+segments.map((d,i)=>
        `<path opacity="${lit[char].includes(i)?1:.078}" d="${d}"/>`).join('')+'</g>'
      offset+=29
    }
  }
  el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 ${offset-7} 40">${glyphs}</svg>`
}
const entries = rides.map((ride,i)=>{
  const entry = document.createElement('button')
  entry.innerHTML = `<img src="${ride.image}.webp" alt=""><time>${ride.time}</time><b>${ride.to}</b><span>$${money(ride.fare)}</span>`
  entry.onclick = ()=>{ log.close(); choose(i) }
  $('#rides').append(entry)
  return entry
})
function choose(next,instant=false){
  index = (next+rides.length)%rides.length
  const r = rides[index]
  street.src = r.image+'.webp'
  street.alt = r.alt
  $('#count').textContent = 'Trip '+number(index)+' / '+number(rides.length-1)
  $('#route').textContent = 'From '+r.from
  $('#destination').textContent = r.to
  entries.forEach((entry,i)=>entry.setAttribute('aria-current',index===i))
  digits($('#time'),r.time)
  cancelAnimationFrame(frame)
  const start = performance.now()
  function count(now){
    const progress = instant || reduced.matches ? 1 : Math.min(1,Math.max(0,now-start)/530)
    const fraction = 1-(1-progress)**3
    digits($('#miles'),(r.miles*fraction).toFixed(1))
    digits($('#fare'),money(Math.round(r.fare*fraction)).padStart(5,'0'))
    if(progress<1) frame=requestAnimationFrame(count)
  }
  count(start)
}
function issue(){
  const r = rides[index]
  const rows = [['Cab','4B08'],['Trip',number(index)],['Drop-off',r.time],['From',r.from],['To',r.to],
    ['Distance',r.miles+' mi'],['Fare','$'+money(r.fare)],['Tip','$'+money(r.tip)],['Total','$'+money(r.fare+r.tip)]]
  ticket.querySelector('dl').innerHTML = rows.map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')
  ticket.querySelector('blockquote').textContent = r.note
  ticket.showModal()
}
$('#receipt').onclick = issue
$('#print').onclick = ()=>window.print()
$('#log').onclick = ()=>log.showModal()
document.querySelectorAll('[data-step]').forEach(b=>b.onclick = ()=>choose(index+Number(b.dataset.step)))
document.querySelectorAll('[data-close]').forEach(b=>b.onclick = ()=>b.closest('dialog').close())
document.addEventListener('keydown',e=>{
  if(e.altKey || e.metaKey || e.ctrlKey || log.open || ticket.open) return
  if(e.key==='ArrowLeft' || e.key==='ArrowRight'){
    e.preventDefault()
    choose(index+(e.key==='ArrowLeft'?-1:1))
  }
  if(e.key.toLowerCase()==='r') issue()
})
let startX
street.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true})
street.addEventListener('touchend',e=>{
  const travel=e.changedTouches[0].clientX-startX
  if(Math.abs(travel)>48) choose(index+(travel<0?1:-1))
})
choose(index,true)
