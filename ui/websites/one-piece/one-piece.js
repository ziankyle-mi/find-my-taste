const entries = [
  ['luffy','Monkey D. Luffy','Captain',3000000000,'His straw hat is a promise to Shanks. He intends to give it back as a great pirate, with the freest life on the seas.'],
  ['zoro','Roronoa Zoro','Swordsman',1111000000,'Three swords, one promise. Zoro carries his childhood rival Kuina’s blade on his way to becoming the world’s greatest swordsman.'],
  ['nami','Nami','Navigator',366000000,'She reads a change in the air before the clouds roll in. Every island the crew visits adds another piece to her map of the world.'],
  ['usopp','Usopp','Sniper',500000000,'The stories he told in Syrup Village keep coming true. Usopp wants to earn the title he once gave himself, a brave warrior of the sea.'],
  ['sanji','Sanji','Cook',1032000000,'Sanji fights with his feet to protect the hands that feed his crew. He’s looking for the All Blue, where fish from all four seas meet.'],
  ['chopper','Tony Tony Chopper','Doctor',1000,'The Marines still think he’s a pet. This reindeer from Drum Island is working toward a cure for every disease.'],
  ['robin','Nico Robin','Archaeologist',930000000,'Robin can read the ancient writing on the Poneglyphs. She follows those stone records in search of the truth about the Void Century.'],
  ['franky','Franky','Shipwright',394000000,'He built the Thousand Sunny out of treasure wood. Now he’s aboard to see his ship make it all the way around the world.'],
  ['brook','Brook','Musician',383000000,'Brook carries a recording of his old crew’s last performance. He’s been saving it for Laboon, the whale waiting at Reverse Mountain.'],
  ['jinbe','Jinbe','Helmsman',1100000000,'A former captain of the Sun Pirates, Jinbe can steer the Sunny through a breaking wave. He dreams of peace between humans and fish-men.'],
  ['sunny','Thousand Sunny','Straw Hat ship',null,'Franky built this lion-headed ship in Water Seven. A cola-powered burst called Coup de Burst can launch the whole ship into the air.']
]
const $ = selector => document.querySelector(selector)
const cover = $('#cover')
const crew = $('#crew')
const profile = $('#profile')
const phone = matchMedia('(max-aspect-ratio: 1/1)')
const hint = $('#hint')
let active = 0
// Coordinates are percentages of the whole cover. Last pair is the image focal point.
const wide = {
  zoro:    [[0,0,29,0,29,30,0,38],50,51],
  luffy:   [[29,0,69,0,69,36,66,46,33,46,29,30],100,88],
  sanji:   [[69,0,100,0,100,29,69,36],48,50],
  nami:    [[0,38,29,30,33,46,36,46,36,61,0,69],48,46],
  robin:   [[69,36,86,32.16,86,66,63,60,63,46,66,46],37,46],
  brook:   [[86,32.16,100,29,100,71,86,66],40,45],
  usopp:   [[0,69,19,64.78,19,100,0,100],58,46],
  chopper: [[19,64.78,36,61,36,100,19,100],64,42],
  sunny:   [[36,46,63,46,63,100,36,100],62,50],
  franky:  [[63,60,82,64.96,82,100,63,100],53,50],
  jinbe:   [[82,64.96,86,66,100,71,100,100,82,100],63,50]
}
const tall = {
  zoro:    [[0,0,28,0,28,21,0,25],50,50],
  luffy:   [[28,0,72,0,72,42,28,42],63,50],
  sanji:   [[72,0,100,0,100,20,72,24],66,50],
  nami:    [[0,25,28,21,28,54,0,48],41,50],
  robin:   [[72,24,100,20,100,48,72,54],48,50],
  usopp:   [[0,48,28,54,30,54,30,75,0,79],58,50],
  sunny:   [[28,42,72,42,72,54,70,54,70,78,30,78,30,54,28,54],60,50],
  franky:  [[70,54,72,54,100,48,100,76,70,78],49,50],
  chopper: [[0,79,30,75,30,78,34,78,34,100,0,100],66,45],
  brook:   [[34,78,66,78,66,100,34,100],44,45],
  jinbe:   [[66,78,70,78,100,76,100,100,66,100],60,50]
}
function frame(button, [points,x,y]){
  const xs = points.filter((_,i)=>i%2===0)
  const ys = points.filter((_,i)=>i%2===1)
  const l=Math.min(...xs), t=Math.min(...ys)
  const w=Math.max(...xs)-l, h=Math.max(...ys)-t
  const shape=xs.map((v,i)=>((v-l)/w*100)+'% '+((ys[i]-t)/h*100)+'%').join(',')
  Object.assign(button.style,{left:l+'%',top:t+'%',width:w+'%',height:h+'%',clipPath:'polygon('+shape+')'})
  button.style.setProperty('--x',x+'%')
  button.style.setProperty('--y',y+'%')
}
const panels = entries.map(([file,name,role],i)=>{
  const tile = document.createElement('button')
  tile.className='panel '+file
  tile.setAttribute('aria-label',name+', '+role)
  tile.setAttribute('aria-haspopup','dialog')
  tile.innerHTML=`<img src="${file}.webp" alt="" draggable="false">`
  tile.onclick=()=>openProfile(i)
  cover.append(tile)
  const line=document.createElement('button')
  line.innerHTML=`<img src="${file}.webp" alt=""><b>${name}</b><span>${role}</span>`
  line.onclick=()=>openProfile(i)
  $('#members').append(line)
  return tile
})
const seams = document.createElementNS('http://www.w3.org/2000/svg','svg')
seams.setAttribute('class','seams')
seams.setAttribute('viewBox','0 0 100 100')
seams.setAttribute('preserveAspectRatio','none')
seams.setAttribute('aria-hidden','true')
cover.append(seams)
function layout(){
  const shapes = phone.matches ? tall : wide
  seams.replaceChildren()
  panels.forEach((panel,i)=>{
    const shape=shapes[entries[i][0]]
    frame(panel,shape)
    const edge=document.createElementNS(seams.namespaceURI,'polygon')
    edge.setAttribute('points',shape[0].join(' '))
    seams.append(edge)
    edge.dataset.file=entries[i][0]
  })
  highlight()
}
function highlight(){
  const focused=cover.querySelector('.panel:focus-visible')
  const target=focused || cover.querySelector('.panel:hover')
  const i=panels.indexOf(target)
  seams.querySelector('.selected')?.classList.remove('selected')
  hint.textContent=i<0?'Select a panel':entries[i][1]
  if(i<0)return
  const edge=seams.querySelector('[data-file="'+entries[i][0]+'"]')
  edge.classList.add('selected')
  seams.append(edge)
}
for(const event of ['pointerover','pointerout','focusin','focusout']) cover.addEventListener(event,highlight)
phone.addEventListener('change',layout)
layout()
function openIndex(){
  profile.close()
  crew.showModal()
}
function openProfile(i){
  active=(i+entries.length)%entries.length
  const [file,name,role,bounty,note]=entries[active]
  $('#headline').textContent=bounty?'Wanted':'Ship’s log'
  $('#still').src=file+'.webp'
  $('#role').textContent=role
  $('#name').textContent=name
  $('#note').textContent=note
  $('#amount').textContent=bounty?bounty.toLocaleString('en-US')+' berries':'Water Seven'
  $('output').textContent=String(active+1).padStart(2,'0')+' / '+entries.length
  if(!profile.open){
    crew.close()
    profile.showModal()
  }
  profile.scrollTop=0
}
$('.masthead').onclick=$('#index').onclick=$('#back').onclick=openIndex
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>openProfile(active+Number(b.dataset.step)))
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{
  if(e.target!==d)return
  const box=d.getBoundingClientRect()
  if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) d.close()
})
document.addEventListener('keydown',e=>{
  if(e.altKey || e.metaKey || e.ctrlKey) return
  if(e.key.toLowerCase()==='i' && !crew.open) openIndex()
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    const offset=e.key==='ArrowRight'?1:-1
    if(profile.open) openProfile(active+offset)
    else{
      const items=crew.open?[...$('#members').children]:panels
      const i=items.indexOf(document.activeElement)
      items[i<0?0:(i+offset+items.length)%items.length].focus()
    }
  }
})
