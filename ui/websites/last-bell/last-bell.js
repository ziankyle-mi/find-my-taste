const heroes = [
  {name:'Lash', file:'lash', ink:'#9f6332', x:50,
    story:'A dockworker with a reputation in the Bear Pit. Give Lash a rooftop and he’ll turn the street below into a wrestling ring.',
    abilities:['Ground Strike','Grapple','Flog','Death Slam']},
  {name:'Lady Geist', file:'geist', ink:'#29765e', x:49,
    story:'The bargain that kept her young came with a hungry spirit. Lady Geist spends her own life to cast spells, then takes it back from someone else.',
    abilities:['Essence Bomb','Life Drain','Malice','Soul Exchange']},
  {name:'Celeste', file:'celeste', ink:'#795490', x:70,
    story:'A star of the Coney Island carnival with a secret under the spotlight. Celeste glides above the street, scattering knives of light.',
    abilities:['Light Eater','Dazzling Trick','Radiant Daggers','Shining Wonder']},
  {name:'Ivy', file:'ivy', ink:'#7d7444', x:64,
    story:'A stone guardian who came to life for a family in Spanish Harlem. Ivy takes wing to carry friends out of danger or drop them right into the action.',
    abilities:['Entangling Thorns','Kudzu Connection','Stone Form','Air Drop']},
  {name:'Victor', file:'victor', ink:'#42667d', x:56,
    story:'Victor woke on a mortuary table with mismatched limbs and no memory. He turns pain into power while searching for the person who put him together.',
    abilities:['Pain Battery','Jumpstart','Aura of Suffering','Shocking Reanimation']},
  {name:'The Doorman', file:'doorman', ink:'#883d37', x:40,
    story:'The Baroness Hotel employs a very particular sort of concierge. He can put a doorway almost anywhere, and some guests have trouble checking out.',
    abilities:['Call Bell','Doorway','Luggage Cart','Hotel Guest']}
]
const roster = document.querySelector('#roster')
const profile = document.querySelector('dialog')
const inspect = document.querySelector('#open')
let active = 2, viewing = false
const cards = heroes.map((hero,i)=>{
  const card = document.createElement('button')
  card.style.setProperty('--ink',hero.ink)
  card.style.setProperty('--crop',hero.x+'%')
  card.style.setProperty('--tilt',[-2.4,-1.2,-.5,.5,1.2,2.4][i]+'deg')
  card.setAttribute('aria-haspopup','dialog')
  card.innerHTML = `<span class="frame"><img src="${hero.file}.webp" alt="" draggable="false"><b>${hero.name}</b></span>`
  card.onpointerenter = e=>{if(!viewing && e.pointerType==='mouse') select(i)}
  card.onfocus = ()=>{if(!viewing && card.matches(':focus-visible')) select(i)}
  card.onclick = ()=>{select(i); openProfile()}
  roster.append(card)
  return card
})
function select(index) {
  active = (index+heroes.length)%heroes.length
  const hero = heroes[active]
  cards.forEach((card,i)=>card.setAttribute('aria-pressed',i===active))
  inspect.setAttribute('aria-label','View profile of '+hero.name)
  profile.style.setProperty('--ink',hero.ink)
  profile.querySelector('img').src = hero.file+'.webp'
  profile.querySelector('h2').textContent = hero.name
  profile.querySelector('p').textContent = hero.story
  profile.querySelector('ol').innerHTML = hero.abilities.map(a=>'<li>'+a+'</li>').join('')
  profile.querySelector('a').href = 'https://deadlock.wiki/'+hero.name.replaceAll(' ','_')
}
function openProfile(){
  viewing = true
  profile.showModal()
}
profile.onclose = ()=>{
  viewing = false
  if(cards.includes(document.activeElement)) cards[active].focus({preventScroll:true})
}
inspect.onclick = openProfile
document.querySelector('#close').onclick = ()=>profile.close()
document.querySelectorAll('[data-step]').forEach(b=>b.onclick = ()=>select(active+Number(b.dataset.step)))
document.addEventListener('keydown',e=>{
  if(e.altKey || e.ctrlKey || e.metaKey) return
  const columns = matchMedia('(max-aspect-ratio: 11/10)').matches ? 3 : 6
  const step = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[e.key]
  if(step && Math.abs(step)<heroes.length){
    e.preventDefault()
    select(active+step)
    if(cards.includes(document.activeElement)) cards[active].focus()
  }
  if(e.key==='Enter' && e.target===document.body && !profile.open) openProfile()
})
select(active)
