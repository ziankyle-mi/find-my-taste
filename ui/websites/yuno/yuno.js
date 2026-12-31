const entries=[
  ['Wind magic','Bell wraps Yuno in wind. Her power takes the shape of a crown and wings, letting him turn in midair as quickly as he can think.'],
  ['Hage village','Two boys left at the same church make the same promise. Each will become the Wizard King. Only one of them has magic.'],
  ['Vice captain','The Golden Dawn chose Yuno for his talent. When Zenon took their captain, Yuno had to learn how to fight for an entire squad.'],
  ['Asta & Bell','Asta is the rival who grew up beside him. Bell is the wind spirit who chose him in a dungeon. Neither gives him much peace.'],
  ['Black Clover','Yuno in Spirit Dive. Still from season two, episode two, page 172. © Yūki Tabata / Shueisha, TV Tokyo, Black Clover Production Committee.']
]
const rail=[...document.querySelectorAll('nav div button')]
const panel=document.querySelector('aside'), seal=document.querySelector('.seal')
let current=-1
function select(i){
  current=i===current?-1:i
  rail.forEach((b,n)=>b.setAttribute('aria-expanded',n===current))
  panel.hidden=current<0
  if(panel.hidden)return
  panel.querySelector('small').textContent=entries[i][0].toUpperCase()
  panel.querySelector('h1').textContent=rail[i].ariaLabel
  panel.querySelector('p').textContent=entries[i][1]
  panel.querySelector('a').hidden=i!==4
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    panel.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'})
}
rail.forEach((b,i)=>{
  b.style.setProperty('--i',i)
  b.onclick=()=>select(i)
  b.onkeydown=e=>{
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault()
      rail[(i+(e.key==='ArrowUp'?-1:1)+rail.length)%rail.length].focus()
    }
  }
})
function closePanel(){rail[current]?.focus();select(-1)}
panel.querySelector('button').onclick=closePanel
seal.onclick=()=>{
  select(-1)
  const clear=document.body.classList.toggle('clear')
  seal.setAttribute('aria-pressed',clear)
  document.querySelector('nav div').inert=clear
}
document.querySelector('img').onclick=()=>{if(current>=0)closePanel();else seal.click()}
document.onkeydown=e=>{if(e.key==='Escape'){if(current>=0)closePanel();else if(document.body.classList.contains('clear'))seal.click()}}
select(-1)
