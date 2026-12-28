const films = [
  ['14 May · 18:00','First Light','The first surfers out at Urbiztondo.','24 min'],
  ['14 May · 19:30','Under Glass','A water photographer follows one swell.','62 min'],
  ['15 May · 17:30','Salt Hands','Three generations sharing a shaping shed.','31 min'],
  ['15 May · 19:00','The Long Paddle','A relay along the coast of Luzon.','70 min'],
  ['16 May · 18:00','Slack Tide','A fishing village between seasons.','40 min'],
  ['16 May · 20:00','After the Break','A board repair shop stays open late.','52 min']
]
const get = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
const heading = document.querySelector('h1')
const storageKey = 'breakline-2027'
let saved = new Set()
let personal = false
try {
  const list = JSON.parse(localStorage.getItem(storageKey))
  if(Array.isArray(list)) saved = new Set(list.filter(title=>films.some(f=>f[1]===title)))
} catch { /* Keep the schedule in memory when storage is disabled. */ }

function render(){
  get('count').textContent = saved.size
  get('title').textContent = personal ? 'My schedule' : 'Film program'
  get('switch').textContent = personal ? 'Film program →' : 'My schedule →'
  const list = get('films')
  list.replaceChildren()
  if(personal && !saved.size) list.textContent = 'Save a film from the program to see it here.'
  for(const [time,title,about,length] of films){
    if(personal && !saved.has(title)) continue
    const row = document.createElement('article')
    const info = document.createElement('div')
    for(const [tag,text] of [['small',time+' · '+length],['h3',title],['p',about]]){
      const node = document.createElement(tag)
      node.textContent = text
      info.append(node)
    }
    const button = document.createElement('button')
    button.setAttribute('aria-label','Save '+title)
    function update(){
      button.textContent = saved.has(title) ? 'Saved' : '+ Save'
      button.setAttribute('aria-pressed',saved.has(title))
      get('count').textContent = saved.size
    }
    button.onclick = () => {
      if(saved.has(title)) saved.delete(title)
      else saved.add(title)
      try {localStorage.setItem(storageKey,JSON.stringify([...saved]))} catch {}
      if(personal){
        const next = row.nextElementSibling || row.previousElementSibling
        row.remove()
        if(!saved.size) render()
        const target = next ? next.querySelector('button') : get('switch')
        target.focus()
      } else update()
    }
    update()
    row.append(info,button)
    list.append(row)
  }
}
function view(mine){
  personal = mine
  render()
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  get('close').focus()
}
get('open').onclick = () => view(false)
get('saved').onclick = () => view(true)
get('switch').onclick = () => view(!personal)
get('close').onclick = () => dialog.close()
function fit(){
  heading.style.setProperty('--fit',heading.parentElement.clientWidth/heading.offsetWidth)
}
window.addEventListener('resize',fit)
document.fonts.ready.then(fit)
fit()
render()
